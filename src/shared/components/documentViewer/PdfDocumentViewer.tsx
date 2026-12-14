import * as React from "react"
import type { PDFDocumentLoadingTask, PDFDocumentProxy, PDFPageProxy, RenderTask, TextLayer } from "pdfjs-dist"

import type { DocumentHighlight, DocumentSourcePage } from "./DocumentViewer"
import "./pdf-document-viewer.css"

interface PdfDocumentViewerProps {
  url: string
  title: string
  page: number
  sections: DocumentSourcePage[]
  highlight?: DocumentHighlight
  onPageChange: (page: number) => void
  onPageCount: (count: number) => void
}

type PdfPageViewport = ReturnType<PDFPageProxy["getViewport"]>

interface DocumentSectionNode {
  section: DocumentSourcePage
  children: DocumentSectionNode[]
}

function buildSectionTree(sections: DocumentSourcePage[]): DocumentSectionNode[] {
  const roots: DocumentSectionNode[] = []
  const parents: DocumentSectionNode[] = []

  sections.forEach((section) => {
    const node: DocumentSectionNode = { section, children: [] }
    const level = section.level ?? 0
    const parent = parents[level - 1]

    if (level === 0 || !parent) roots.push(node)
    else parent.children.push(node)

    parents.length = level
    parents[level] = node
  })

  return roots
}

function sectionKey(section: DocumentSourcePage) {
  return `${section.number}-${section.section ?? "page"}`
}

function hasSectionOnPage(node: DocumentSectionNode, page: number): boolean {
  return node.section.number === page || node.children.some((child) => hasSectionOnPage(child, page))
}

function sectionGroupsOnPage(nodes: DocumentSectionNode[], page: number): string[] {
  return nodes.flatMap((node) => {
    const nested = sectionGroupsOnPage(node.children, page)
    return node.children.length > 0 && hasSectionOnPage(node, page)
      ? [...nested, sectionKey(node.section)]
      : nested
  })
}

export default function PdfDocumentViewer({
  url,
  title,
  page,
  sections,
  highlight,
  onPageChange,
  onPageCount,
}: PdfDocumentViewerProps) {
  const pageViewport = React.useRef<HTMLDivElement>(null)
  const pageRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const textLayerRef = React.useRef<HTMLDivElement>(null)
  const renderTask = React.useRef<RenderTask | null>(null)
  const textLayerTask = React.useRef<TextLayer | null>(null)
  const renderedViewport = React.useRef<PdfPageViewport | null>(null)
  const renderedPage = React.useRef<number | null>(null)
  const pendingSection = React.useRef<DocumentSourcePage | null>(null)
  const [pdf, setPdf] = React.useState<PDFDocumentProxy | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string>()
  const [zoom, setZoom] = React.useState(1)
  const [retry, setRetry] = React.useState(0)
  const [viewportSize, setViewportSize] = React.useState({ width: 0, height: 0 })
  const [activeSectionKey, setActiveSectionKey] = React.useState("")
  const sectionTree = React.useMemo(() => buildSectionTree(sections), [sections])
  const [openSectionGroups, setOpenSectionGroups] = React.useState(
    () => new Set(sectionGroupsOnPage(sectionTree, page)),
  )

  const scrollToSection = React.useCallback((section: DocumentSourcePage, viewport: PdfPageViewport) => {
    if (section.destinationTop === undefined) return

    const container = pageViewport.current
    const pageElement = pageRef.current
    if (!container || !pageElement) return

    const [, sectionY] = viewport.convertToViewportPoint(0, section.destinationTop)
    const pageBounds = pageElement.getBoundingClientRect()
    const containerBounds = container.getBoundingClientRect()
    container.scrollTop = Math.max(
      0,
      container.scrollTop + pageBounds.top - containerBounds.top + sectionY - 24,
    )
  }, [])

  const navigateToSection = React.useCallback((section: DocumentSourcePage) => {
    pendingSection.current = section
    setActiveSectionKey(sectionKey(section))

    if (renderedPage.current === section.number && renderedViewport.current) {
      scrollToSection(section, renderedViewport.current)
      pendingSection.current = null
    }

    onPageChange(section.number)
  }, [onPageChange, scrollToSection])

  React.useEffect(() => {
    const pending = pendingSection.current
    const activeSection = pending?.number === page
      ? pending
      : sections.find((section) => section.number === page)
    setActiveSectionKey(activeSection ? sectionKey(activeSection) : "")
    setOpenSectionGroups(new Set(sectionGroupsOnPage(sectionTree, page)))
  }, [page, sections, sectionTree])

  React.useEffect(() => {
    let cancelled = false
    let loadingTask: PDFDocumentLoadingTask | undefined
    pendingSection.current = null
    renderedViewport.current = null
    renderedPage.current = null
    setPdf(null)
    setError(undefined)
    setLoading(true)

    Promise.all([
      import("pdfjs-dist"),
      import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    ])
      .then(([pdfjs, worker]) => {
        if (cancelled) return undefined
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default
        loadingTask = pdfjs.getDocument({ url })
        return loadingTask.promise
      })
      .then((document) => {
        if (!document || cancelled) return
        setPdf(document)
        setLoading(false)
        onPageCount(document.numPages)
      })
      .catch(() => {
        if (cancelled) return
        setError("Não foi possível carregar o PDF.")
        setLoading(false)
      })

    return () => {
      cancelled = true
      renderTask.current?.cancel()
      textLayerTask.current?.cancel()
      void loadingTask?.destroy()
    }
  }, [onPageCount, retry, url])

  React.useEffect(() => {
    const element = pageViewport.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setViewportSize((current) => {
        const next = { width: Math.floor(width), height: Math.floor(height) }
        return current.width === next.width && current.height === next.height ? current : next
      })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  React.useLayoutEffect(() => {
    if (!pageViewport.current) return
    pageViewport.current.scrollTop = 0
    pageViewport.current.scrollLeft = 0
  }, [page])

  React.useEffect(() => {
    const element = pageViewport.current
    if (!pdf || !element) return

    let accumulatedDelta = 0
    let isChangingPage = false
    let resetDeltaTimer = 0
    let pageChangeTimer = 0

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY === 0) return

      const hasOverflow = element.scrollHeight > element.clientHeight + 2
      const atScrollEdge = event.deltaY < 0
        ? element.scrollTop <= 1
        : element.scrollTop + element.clientHeight >= element.scrollHeight - 2
      if (hasOverflow && !atScrollEdge) return

      event.preventDefault()
      if (isChangingPage) return

      accumulatedDelta += event.deltaY
      window.clearTimeout(resetDeltaTimer)
      resetDeltaTimer = window.setTimeout(() => { accumulatedDelta = 0 }, 140)
      if (Math.abs(accumulatedDelta) < 50) return

      const direction = accumulatedDelta > 0 ? 1 : -1
      accumulatedDelta = 0
      isChangingPage = true
      onPageChange(Math.min(pdf.numPages, Math.max(1, page + direction)))
      pageChangeTimer = window.setTimeout(() => { isChangingPage = false }, 350)
    }

    element.addEventListener("wheel", onWheel, { passive: false })
    return () => {
      element.removeEventListener("wheel", onWheel)
      window.clearTimeout(resetDeltaTimer)
      window.clearTimeout(pageChangeTimer)
    }
  }, [onPageChange, page, pdf])

  React.useEffect(() => {
    const canvas = canvasRef.current
    const pageElement = pageRef.current
    const textLayerElement = textLayerRef.current
    if (!pdf || !canvas || !pageElement || !textLayerElement || viewportSize.width === 0 || viewportSize.height === 0) return

    let cancelled = false
    renderTask.current?.cancel()
    textLayerTask.current?.cancel()
    setError(undefined)

    const renderPage = async () => {
      const pdfPage = await pdf.getPage(page)
      if (cancelled) return

      const originalViewport = pdfPage.getViewport({ scale: 1 })
      const availableWidth = Math.max(viewportSize.width - 48, 1)
      const availableHeight = Math.max(viewportSize.height - 48, 1)
      const fitScale = Math.min(
        availableWidth / originalViewport.width,
        availableHeight / originalViewport.height,
      )
      const viewport = pdfPage.getViewport({ scale: fitScale * zoom })
      renderedViewport.current = viewport
      renderedPage.current = page
      const outputScale = Math.min(window.devicePixelRatio || 1, 2)
      const context = canvas.getContext("2d", { alpha: false })
      if (!context) return

      pageElement.style.width = `${Math.floor(viewport.width)}px`
      pageElement.style.height = `${Math.floor(viewport.height)}px`
      textLayerElement.style.setProperty("--scale-factor", String(viewport.scale))
      textLayerElement.style.setProperty("--total-scale-factor", String(viewport.scale))
      canvas.width = Math.floor(viewport.width * outputScale)
      canvas.height = Math.floor(viewport.height * outputScale)
      context.fillStyle = "#fff"
      context.fillRect(0, 0, canvas.width, canvas.height)
      canvas.style.width = `${Math.floor(viewport.width)}px`
      canvas.style.height = `${Math.floor(viewport.height)}px`

      const textContent = await pdfPage.getTextContent({ disableNormalization: true })
      if (cancelled) return

      textLayerElement.replaceChildren()
      const pdfjs = await import("pdfjs-dist")
      const textLayer = new pdfjs.TextLayer({
        textContentSource: textContent,
        container: textLayerElement,
        viewport,
      })
      textLayerTask.current = textLayer

      const task = pdfPage.render({
        canvas,
        viewport,
        transform: outputScale === 1 ? undefined : [outputScale, 0, 0, outputScale, 0, 0],
      })
      renderTask.current = task
      const [canvasResult, textLayerResult] = await Promise.allSettled([
        task.promise,
        textLayer.render(),
      ])
      if (canvasResult.status === "rejected") throw canvasResult.reason
      if (cancelled || textLayerResult.status === "rejected") return
      if (highlight?.page === page) {
        highlightTextLayer(textLayer.textDivs, textLayer.textContentItemsStr, highlight.quote)
      }

      const requestedSection = pendingSection.current
      if (requestedSection?.number === page) {
        scrollToSection(requestedSection, viewport)
        pendingSection.current = null
      }
    }

    void renderPage().catch((cause: unknown) => {
      if (
        !cancelled &&
        !(cause instanceof Error && ["RenderingCancelledException", "AbortException"].includes(cause.name))
      ) {
        setError("Não foi possível renderizar esta página do PDF.")
      }
    })

    return () => {
      cancelled = true
      renderTask.current?.cancel()
    }
  }, [page, pdf, viewportSize, zoom, highlight, retry, scrollToSection])

  const changeZoom = (amount: number) => setZoom((current) => Math.min(2.5, Math.max(0.5, current + amount)))
  const renderSection = (node: DocumentSectionNode): React.ReactNode => {
    const { section, children } = node
    const key = sectionKey(section)
    const current = activeSectionKey === key ? "page" : undefined
    const content = (
      <>
        <span className="document-pdf-viewer__section-heading">
          {section.section ?? `Página ${section.number}`}
        </span>
        <span className="document-pdf-viewer__section-page">Página {section.number}</span>
        <SectionExcerpt section={section} highlight={highlight} />
      </>
    )

    if (children.length === 0) {
      return (
        <button
          key={key}
          type="button"
          className="document-pdf-viewer__section"
          aria-current={current}
          onClick={() => navigateToSection(section)}
        >
          {content}
        </button>
      )
    }

    return (
      <details key={key} className="document-pdf-viewer__section-group" open={openSectionGroups.has(key)}>
        <summary
          className="document-pdf-viewer__section document-pdf-viewer__section-group-heading"
          aria-current={current}
          onClick={(event) => {
            event.preventDefault()
            setOpenSectionGroups((openGroups) => {
              const next = new Set(openGroups)
              if (next.has(key)) next.delete(key)
              else next.add(key)
              return next
            })
            navigateToSection(section)
          }}
        >
          {content}
        </summary>
        <div className="document-pdf-viewer__section-children">
          {children.map(renderSection)}
        </div>
      </details>
    )
  }

  return (
    <div className="document-pdf-viewer" aria-busy={loading}>
      {sections.length > 0 && (
        <aside className="document-pdf-viewer__sections chatcn-scroll" aria-label="Sumário do documento">
          <h2 className="document-pdf-viewer__sections-title">Seções do documento</h2>
          {sectionTree.map(renderSection)}
        </aside>
      )}

      <div className="document-pdf-viewer__reader">
        <div className="document-pdf-viewer__toolbar" aria-label="Controles do PDF">
          <span className="document-pdf-viewer__scroll-hint">Role para percorrer as páginas</span>
          <span className="document-pdf-viewer__zoom-label">Zoom</span>
          <button type="button" aria-label="Diminuir zoom" onClick={() => changeZoom(-0.25)} disabled={zoom <= 0.5}>
            −
          </button>
          <span className="document-pdf-viewer__zoom-value" aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Aumentar zoom" onClick={() => changeZoom(0.25)} disabled={zoom >= 2.5}>
            +
          </button>
          <button type="button" onClick={() => setZoom(1)}>Ajustar à página</button>
        </div>

        <div ref={pageViewport} className="document-pdf-viewer__page-viewport chatcn-scroll">
          {loading && <p className="document-pdf-viewer__status" role="status">Carregando PDF…</p>}
          {error && (
            <div className="document-pdf-viewer__status" role="alert">
              <span>{error}</span>
              <button type="button" onClick={() => setRetry((value) => value + 1)}>
                Tentar novamente
              </button>
            </div>
          )}
          <div className="document-pdf-viewer__page-frame" aria-hidden={Boolean(error)}>
            <div ref={pageRef} className="document-pdf-viewer__page">
              <canvas
                ref={canvasRef}
                className="document-pdf-viewer__canvas"
                role="img"
                aria-label={`${title}, página ${page}${pdf ? ` de ${pdf.numPages}` : ""}`}
              />
              <div
                ref={textLayerRef}
                className="textLayer document-pdf-viewer__text-layer"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function highlightTextLayer(textDivs: HTMLElement[], textItems: string[], quote: string) {
  const ranges: Array<{ start: number; end: number }> = []
  const normalizedItems = textItems.map((item) => item.replace(/\s+/g, " ").trim())
  let fullText = ""

  normalizedItems.forEach((item) => {
    if (!item) {
      ranges.push({ start: fullText.length, end: fullText.length })
      return
    }

    if (fullText) fullText += " "
    const start = fullText.length
    fullText += item
    ranges.push({ start, end: fullText.length })
  })

  const needle = quote.replace(/\s+/g, " ").trim()
  const matchAt = fullText.toLocaleLowerCase().indexOf(needle.toLocaleLowerCase())
  if (matchAt < 0) return

  const matchEnd = matchAt + needle.length
  ranges.forEach(({ start, end }, index) => {
    if (start < matchEnd && end > matchAt) textDivs[index]?.setAttribute("data-cited", "true")
  })
}

function SectionExcerpt({ section, highlight }: { section: DocumentSourcePage; highlight?: DocumentHighlight }) {
  const text = section.text.replace(/\s+/g, " ").trim()
  if (!text) return null

  const quote = highlight?.page === section.number ? highlight.quote.trim() : ""
  const matchAt = quote ? text.toLowerCase().indexOf(quote.toLowerCase()) : -1

  if (matchAt < 0) {
    return <span className="document-pdf-viewer__section-excerpt">{text}</span>
  }

  const excerptStart = Math.max(0, matchAt - 56)
  const excerptEnd = Math.min(text.length, matchAt + quote.length + 150)
  return (
    <span className="document-pdf-viewer__section-excerpt">
      {excerptStart > 0 ? "…" : ""}
      {text.slice(excerptStart, matchAt)}
      <mark>{text.slice(matchAt, matchAt + quote.length)}</mark>
      {text.slice(matchAt + quote.length, excerptEnd)}
      {excerptEnd < text.length ? "…" : ""}
    </span>
  )
}
