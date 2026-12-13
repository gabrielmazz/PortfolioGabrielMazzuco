"use client"

import * as React from "react"
import { Combobox, useCombobox } from "@mantine/core"
import { Check, ChevronDown, GitFork } from "lucide-react"
import { Dialog } from "@base-ui/react/dialog"
import "./ReadingMorphCard.css"
import TechnologyIconVisualizer from "../iconVisualizer/TechnologyIconVisualizer"
import type { ProjectTechnology } from "../iconVisualizer/TechnologyIconVisualizer"
import SplitText from "../titles/SplitText/SplitText"
import DocumentViewer from "../documentViewer/DocumentViewer"
import type { DocumentHighlight, DocumentSource } from "../documentViewer/DocumentViewer"
import "../documentViewer/document-viewer-portfolio.css"
import "../warpModal/warp-dialog.css"

/**
 * Reading Morph Card — one book card with two faces.
 *
 * At rest it is a dark, full-bleed painting: title and author top left, a
 * frosted "Resume Reading" pill top right, four stats along the bottom.
 * Hover it (or tab to it, or tap it) and the same card turns light: the
 * painting insets into a rounded frame that becomes a carousel of scenes from
 * the book, the title travels down under it and grows, the pill drops to the
 * bottom right as a raised light button, the stats reflow beside it, and the
 * synopsis and carousel controls settle in last.
 *
 * How the morph works: both faces are laid out for real, in flow, as hidden
 * ghost layouts inside the card. Their boxes are measured, and every live
 * layer is driven between its two boxes from one spring value. Nothing is
 * enlarged with a transform: the frame changes its width and height and the title
 * changes its font size, so pixels and glyphs stay sharp. Every piece of text
 * carries two inks with identical geometry, light and dark, clipped at the
 * frame's bottom edge: the part over the painting is light, the part on the
 * card is dark, so nothing goes grey or loses contrast mid-flight.
 * Mouse-out reverses from wherever the spring is. Under
 * prefers-reduced-motion the card switches faces instantly.
 *
 * The default scenes come from the catalog site and were generated with
 * ChatGPT for an invented book.
 */

export interface ReadingStat {
  value: string
  label: string
  /** Shown only on the dark face (the light face keeps three stats beside the button). */
  restOnly?: boolean
}

export interface ReadingScene {
  src: string
  alt: string
}

export interface ProjectVersion {
  id: string
  title: string
  author?: string
  synopsis: string
  technologies: ProjectTechnology[]
  scenes: ReadingScene[]
  link: { href: string; label: string }
}

export interface PortfolioDocumentAction {
  label: string
  document: DocumentSource
  highlight?: DocumentHighlight
}

export interface ReadingMorphCardProps {
  title?: string
  shortTitle?: string
  author?: string
  synopsis?: string
  stats?: ReadingStat[]
  technologies?: ProjectTechnology[]
  versions?: readonly ProjectVersion[]
  /** The first scene is the cover painting; the rest join it in the carousel. */
  scenes?: ReadingScene[]
  resumeLabel?: string
  onResume?: () => void
  href?: string
  /** Optional second action for opening an attached publication document. */
  documentAction?: PortfolioDocumentAction
  variant?: "reading" | "project" | "publication"
  /** Force a face: true = light, false = dark. Leave undefined for hover/focus/tap. */
  open?: boolean
  /** Card width; it never grows past its container. */
  width?: string
  /** Card height. Must be a definite length. */
  height?: string
  /** Optional font stylesheet; the app's local Geist Variable font is used by default. */
  fontHref?: string | null
  className?: string
}

const BASE = "https://kedhar-components.pages.dev/reading-morph-card/"

const DEFAULT_SCENES: ReadingScene[] = [
  { src: BASE + "scene-1.webp", alt: "A lone traveller on a wet shore before a canyon filled with glowing ember fog" },
  { src: BASE + "scene-2.webp", alt: "A lantern-bearer crossing a stone causeway over a sea of fog at dusk" },
  { src: BASE + "scene-3.webp", alt: "A small boat on a black lake under a sunken stone arch lit by ember mist" },
  { src: BASE + "scene-4.webp", alt: "A trail of lanterns across drifts of ash toward a ruined lighthouse" },
  { src: BASE + "scene-5.webp", alt: "Shafts of ember light falling into a vast sea cave" },
]

const DEFAULT_STATS: ReadingStat[] = [
  { value: "38%", label: "Progress" },
  { value: "31 min", label: "Avg. Session" },
  { value: "164", label: "Pages Read" },
  { value: "Yesterday", label: "Last Read", restOnly: true },
]

// #region motion
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Progress of x through [a, b], eased in and out. */
function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
/** One exact step of a critically damped spring: no overshoot, reversible mid-flight. */
function springStep(x: number, v: number, target: number, omega: number, dt: number) {
  const d = x - target
  const c = v + omega * d
  const e = Math.exp(-omega * dt)
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e]
}
/** Offset, in slide widths, of slide j from the carousel position s on a ring of n slides. */
function ringOffset(j: number, s: number, n: number) {
  const k = j + n * Math.round((s - j) / n)
  return k - s
}
/** Leading curve: reaches its end before p does (power 2 or 3). */
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k)
/** Clip insets for a box (top y, height h) split at the frame edge fb: [light ink bottom inset, dark ink top inset]. */
function inkCut(y: number, h: number, fb: number) {
  const cut = Math.min(Math.max(fb - y, 0), h)
  return [h - cut, cut]
}
// #endregion motion

type Box = { x: number; y: number; w: number; h: number }
type Geo = {
  frame: [Box, Box]
  title: [Box, Box]
  author: [Box, Box]
  btn: [Box, Box]
  documentBtn: [Box, Box] | null
  stats: [Box, Box][]
  dividers: Box[]
  synopsis: Box
  technologies: Box
}

const R_OUT = 22
const INSET = 7
const R_IN = R_OUT - INSET

const OMEGA = 6

const stop = (event: React.SyntheticEvent) => event.stopPropagation()

function RepositoryMenu({ title, versions, selectedId, onSelect }: {
  title: string
  versions: readonly ProjectVersion[]
  selectedId: string
  onSelect: (id: string) => void
}) {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
    onDropdownOpen: () => combobox.updateSelectedOptionIndex("active", { scrollIntoView: true }),
  })

  return (
    <div className="rmc-repository-menu" onPointerDown={stop} onPointerUp={stop} onKeyDown={stop}>
      <Combobox
        store={combobox}
        unstyled
        withinPortal={false}
        position="bottom-end"
        offset={6}
        width="18rem"
        middlewares={{ flip: false, shift: false }}
        onOptionSubmit={(id) => {
          onSelect(id)
          combobox.closeDropdown()
        }}
      >
        <Combobox.Target targetType="button" withExpandedAttribute>
          <button
            type="button"
            className="rmc-repository-menu__trigger"
            aria-label={`Escolher repositório (${title})`}
            onClick={() => combobox.toggleDropdown()}
            onBlur={() => combobox.closeDropdown()}
          >
            <GitFork aria-hidden="true" size={18} />
            <ChevronDown aria-hidden="true" size={14} />
          </button>
        </Combobox.Target>
        <Combobox.Dropdown className="rmc-repository-menu__dropdown">
          <Combobox.Options aria-label="Repositórios">
            {versions.map(({ id, title: versionTitle }) => (
              <Combobox.Option key={id} value={id} active={id === selectedId} aria-selected={id === selectedId} className="rmc-repository-menu__option">
                {versionTitle}
                {id === selectedId && <Check aria-hidden="true" size={16} />}
              </Combobox.Option>
            ))}
          </Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
    </div>
  )
}

const css =
  ".rmc-card{position:relative;flex:none;max-width:100%;overflow:hidden;border-radius:22px;contain:layout paint;isolation:isolate;background:#fff;font-family:'Geist Variable','Inter',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;outline:none;box-shadow:0 28px 60px -24px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.06)}" +
  ".rmc-card *,.rmc-card *::before,.rmc-card *::after{box-sizing:border-box}" +
  ".rmc-card img{max-width:none}" +
  ".rmc-card:focus-visible{box-shadow:0 28px 60px -24px rgba(0,0,0,.45),0 0 0 2px #e2763f}" +
  ".rmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}" +
  ".rmc-ghost-a{padding:22px 24px 22px;container-type:inline-size}" +
  ".rmc-ghost-a .rmc-head{display:flex;align-items:center;gap:14px}" +
  ".rmc-ghost-a .rmc-headtxt{flex:1;min-width:0}" +
  ".rmc-ghost-a .rmc-gstats{margin-top:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}" +
  ".rmc-ghost-a .rmc-gstat{padding:0 10px 0 14px}" +
  ".rmc-ghost-a .rmc-gstat:first-child{padding-left:0}" +
  ".rmc-ghost-b{padding:7px;container-type:inline-size}" +
  ".rmc-ghost-b .rmc-gframe{flex:1 1 auto;min-height:96px}" +
  ".rmc-ghost-b .rmc-body{flex:none;padding:16px 12px 10px 12px}" +
  ".rmc-ghost-b .rmc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:16px}" +
  ".rmc-ghost-b .rmc-gstats{display:flex;gap:17px}" +
  ".rmc-gactions{display:flex;align-items:center;gap:8px;flex:none;margin-left:auto}" +
  ".rmc-ghost-b .rmc-gactions{margin-left:auto}" +
  ".rmc-title{display:block;width:100%;min-width:0;overflow:hidden;white-space:nowrap;line-height:1.18;letter-spacing:-.02em}" +
  ".rmc-title>.rmc-inkl,.rmc-title>.rmc-inkd{display:block;min-width:0;overflow:hidden}" +
  ".rmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:400;letter-spacing:-.02em;line-height:1.18}" +
  ".rmc-t.split-parent{display:block!important;width:100%!important;white-space:nowrap!important}" +
  ".rmc-title-version{display:block;max-width:100%;min-width:0;margin-block-start:.15em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.68em;font-weight:500;letter-spacing:-.01em}" +
  ".rmc-a{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:1.3;margin-top:3px}" +
  ".rmc-ghost-b .rmc-a{margin-top:4px}" +
  ".rmc-syn{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:13px;line-height:1.5;margin:14px 0 0;color:#76767b;font-weight:400}" +
  ".rmc-gs{display:inline-block;vertical-align:top}" +
  ".rmc-sv{display:block;font-size:16.5px;line-height:1.2;letter-spacing:-.01em;white-space:nowrap}" +
  ".rmc-sl{display:block;font-size:12px;line-height:1.3;margin-top:3px;white-space:nowrap}" +
  ".rmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:13px;line-height:1;white-space:nowrap}" +
  ".rmc-ghost-a .rmc-gbtn{height:38px;padding:0 20px}" +
  ".rmc-ghost-b .rmc-gbtn{height:42px;padding:0 20px}" +
  ".rmc-live{position:absolute;left:0;top:0;will-change:transform}" +
  ".rmc-ink>span{display:block}" +
  ".rmc-ink>.rmc-inkd{position:absolute;left:0;top:0;width:100%}" +
  ".rmc-inkl .rmc-t,.rmc-inkl .rmc-sv{color:#f6f4f0}.rmc-inkd .rmc-t,.rmc-inkd .rmc-sv{color:#141416}" +
  ".rmc-inkl .rmc-title-version{color:#f6f4f0}.rmc-inkd .rmc-title-version{color:#141416}" +
  ".rmc-inkl .rmc-a{color:rgba(246,244,240,.68)}.rmc-inkd .rmc-a{color:#2a2a2d}" +
  ".rmc-inkl .rmc-sl{color:rgba(246,244,240,.62)}.rmc-inkd .rmc-sl{color:#6a6a6f}" +
  ".rmc-div{background:rgba(255,255,255,.28)}" +
  ".rmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:#1a1c1f;z-index:0}" +
  ".rmc-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 55%;display:block;user-select:none;-webkit-user-drag:none}" +
  ".rmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(10,12,14,.55) 0%,rgba(10,12,14,0) 30%,rgba(10,12,14,0) 58%,rgba(8,10,12,.72) 100%)}" +
  ".rmc-ctl{position:absolute;inset:0;pointer-events:none}" +
  ".rmc-arrow{position:absolute;top:50%;width:30px;height:30px;margin-top:-15px;border-radius:999px;border:1px solid rgba(255,255,255,.34);background:rgba(20,20,24,.28);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;transition:background-color .2s}" +
  ".rmc-arrow:hover{background:rgba(20,20,24,.5)}" +
  ".rmc-arrow svg{width:14px;height:14px;display:block}" +
  ".rmc-dots{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:2px}" +
  ".rmc-dot{width:16px;height:16px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}" +
  ".rmc-dot::before{content:'';width:6px;height:6px;border-radius:999px;background:rgba(255,255,255,.45);transition:background-color .3s}" +
  ".rmc-dot[aria-current=true]::before{background:#fff}" +
  ".rmc-btn{position:absolute;left:0;top:0;border:0;padding:0;border-radius:999px;cursor:pointer;font:inherit;font-size:13px;line-height:1;white-space:nowrap;display:grid;place-items:center;overflow:hidden;background:none;z-index:3}" +
  ".rmc-btn>.rmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.34),inset 0 1px 0 rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}" +
  ".rmc-btn>.rmc-solid{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#f6f6f5 0%,#dedede 100%);box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px rgba(0,0,0,.06)}" +
  ".rmc-btn>.rmc-bl{position:absolute;inset:0;display:grid;place-items:center}.rmc-btn>.rmc-bl-l{color:#fbfaf8}.rmc-btn>.rmc-bl-d{color:#151517}" +
  ".rmc-btn:focus-visible,.rmc-arrow:focus-visible,.rmc-dot:focus-visible{outline:2px solid #e2763f;outline-offset:2px}" +
  ".rmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 10px 22px -8px rgba(0,0,0,.35);z-index:2}" +
  // Narrow cards: stats size to their content, and the light face puts the button on its own row.
  "@container (max-width:340px){.rmc-ghost-a .rmc-gstats{grid-template-columns:repeat(4,auto);justify-content:space-between}.rmc-ghost-a .rmc-gstat{padding:0 0 0 10px}}" +
  "@container (max-width:380px){.rmc-ghost-b .rmc-gactions{flex:1 1 100%;justify-content:flex-end;margin-left:0}}"


type Live = {
  frame: HTMLDivElement | null
  scrim: HTMLDivElement | null
  ctl: HTMLDivElement | null
  title: HTMLDivElement | null
  author: HTMLDivElement | null
  btn: HTMLButtonElement | HTMLAnchorElement | null
  documentBtn: HTMLButtonElement | null
  btnShadow: HTMLDivElement | null
  glass: HTMLSpanElement | null
  solid: HTMLSpanElement | null
  labelL: HTMLSpanElement | null
  labelD: HTMLSpanElement | null
  documentGlass: HTMLSpanElement | null
  documentSolid: HTMLSpanElement | null
  documentLabelL: HTMLSpanElement | null
  documentLabelD: HTMLSpanElement | null
  syn: HTMLParagraphElement | null
  technologies: HTMLDivElement | null
  slides: (HTMLImageElement | null)[]
  stats: (HTMLDivElement | null)[]
  dividers: (HTMLDivElement | null)[]
}

export default function ReadingMorphCard({
  title: defaultTitle = "Cinderwake",
  shortTitle = defaultTitle,
  author: defaultAuthor = "by Tamsin Ardell",
  synopsis: defaultSynopsis = "Sent to carry the last lantern across the ash coast, a ferrywoman follows a light that burns inside the fog itself, toward a shore that remembers everyone who failed to cross, and keeps their names in the tide for whoever comes next.",
  stats = DEFAULT_STATS,
  technologies: defaultTechnologies = [],
  versions = [],
  scenes: defaultScenes = DEFAULT_SCENES,
  resumeLabel: defaultResumeLabel = "Resume Reading",
  onResume,
  href: defaultHref,
  documentAction,
  variant = "reading",
  open,
  width = "460px",
  height = "544px",
  fontHref = null,
  className,
}: ReadingMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const ghostA = React.useRef<HTMLDivElement>(null)
  const ghostB = React.useRef<HTMLDivElement>(null)
  const live = React.useRef<Live>({
    frame: null, scrim: null, ctl: null, title: null, author: null, btn: null, documentBtn: null, btnShadow: null,
    glass: null, solid: null, labelL: null, labelD: null,
    documentGlass: null, documentSolid: null, documentLabelL: null, documentLabelD: null,
    syn: null, technologies: null, slides: [], stats: [], dividers: [],
  })
  const geo = React.useRef<Geo | null>(null)
  const anim = React.useRef({ m: 0, mv: 0, s: 0, sv: 0, raf: 0, last: 0, reduced: false })
  const target = React.useRef({ m: 0, s: 0 })

  const [hovered, setHovered] = React.useState(false)
  const [focusOpen, setFocusOpen] = React.useState(false)
  const [tapped, setTapped] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const [selectedVersionId, setSelectedVersionId] = React.useState<string>()
  const [documentOpen, setDocumentOpen] = React.useState(false)
  const suppressHoverRef = React.useRef(false)
  const openedWithMouseRef = React.useRef(false)
  const isOpen = open ?? (!documentOpen && (hovered || focusOpen || tapped))
  const isPortfolioCard = variant !== "reading"
  const isPublication = variant === "publication"
  const selectedVersion = variant === "project" ? versions.find((version) => version.id === selectedVersionId) ?? versions[0] : undefined
  const versionTitle = selectedVersion?.title === defaultTitle ? undefined : selectedVersion?.title
  const title = versionTitle ? `${defaultTitle} · ${versionTitle}` : defaultTitle
  const author = selectedVersion?.author ?? defaultAuthor
  const synopsis = selectedVersion?.synopsis ?? defaultSynopsis
  const technologies = selectedVersion?.technologies ?? defaultTechnologies
  const scenes = selectedVersion?.scenes ?? defaultScenes
  const resumeLabel = selectedVersion?.link.label ?? defaultResumeLabel
  const href = selectedVersion?.link.href ?? defaultHref
  const showTechnologies = isPortfolioCard && technologies.length > 0
  const n = Math.max(scenes.length, 1)
  const hasAction = !isPortfolioCard || Boolean(href || onResume)
  const hasAnyAction = hasAction || Boolean(documentAction)
  const shownStats = stats.filter((s) => !s.restOnly)

  // ---- draw one frame from the current spring values ----------------------
  const draw = React.useCallback(() => {
    const g = geo.current
    const L = live.current
    const card = cardRef.current
    if (!g || !card) return
    const { s } = anim.current
    // The spring is shaped through a smoothstep, so both ends land without a long tail.
    // The frame leads a little, text more and the button most, so everything is
    // clear of the frame's edge before the synopsis and controls arrive.
    const m = seg(anim.current.m, 0, 1)
    const mf = lead(m, 1.5)
    const mt = lead(m, 2.4)
    const mb = lead(m, 3)
    const at = (p: [Box, Box], k: number) => ({
      x: lerp(p[0].x, p[1].x, k), y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k), h: lerp(p[0].h, p[1].h, k),
    })
    const place = (el: HTMLElement, b: Box) => { el.style.transform = "translate3d(" + b.x + "px," + b.y + "px,0)" }
    const ink = (el: HTMLElement, b: Box, fb: number) => {
      const c = inkCut(b.y, b.h, fb)
      const l = el.children[0] as HTMLElement
      const d = el.children[1] as HTMLElement
      if (l) l.style.clipPath = "inset(0 -40px " + c[0] + "px -40px)"
      if (d) d.style.clipPath = "inset(" + c[1] + "px -40px 0 -40px)"
    }

    const f = at(g.frame, mf)
    const fb = f.y + f.h
    if (L.frame) {
      place(L.frame, f)
      L.frame.style.width = f.w + "px"
      L.frame.style.height = f.h + "px"
      L.frame.style.borderRadius = isPortfolioCard ? "0" : lerp(R_OUT + 1, R_IN, mf) + "px"
      if (isPortfolioCard) L.frame.style.setProperty("--rmc-cover", String(1 - mf))
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.5))
    const ctl = seg(m, 0.9, 1)
    if (L.ctl) {
      L.ctl.style.opacity = String(ctl)
      L.ctl.style.pointerEvents = ctl > 0.6 ? "auto" : "none"
    }
    L.slides.forEach((img, j) => {
      if (!img) return
      const o = ringOffset(j, s, n)
      const near = Math.abs(o) < 0.999
      img.style.transform = "translate3d(" + (near ? o * f.w : 2 * f.w) + "px,0,0)"
      img.style.visibility = near ? "visible" : "hidden"
    })

    const t = at(g.title, mt)
    if (L.title) {
      place(L.title, t)
      L.title.style.width = t.w + 1 + "px"
      L.title.style.fontSize = lerp(25, 29, mt) + "px"
      ink(L.title, t, fb)
    }
    const a = at(g.author, mt)
    if (L.author) {
      place(L.author, a)
      L.author.style.width = a.w + 1 + "px"
      ink(L.author, a, fb)
    }
    const updateAction = (
      el: HTMLElement | null,
      box: Box | null,
      glass: HTMLSpanElement | null,
      solid: HTMLSpanElement | null,
      labelL: HTMLSpanElement | null,
      labelD: HTMLSpanElement | null,
    ) => {
      if (!box) return undefined
      const cut = inkCut(box.y, box.h, fb)
      if (el) {
        place(el, box)
        el.style.width = box.w + "px"
        el.style.height = box.h + "px"
      }
      const top = "inset(0 0 " + cut[0] + "px 0)"
      const bottom = "inset(" + cut[1] + "px 0 0 0)"
      if (glass) glass.style.clipPath = top
      if (labelL) labelL.style.clipPath = top
      if (solid) solid.style.clipPath = bottom
      if (labelD) labelD.style.clipPath = bottom
      return cut
    }
    const b = at(g.btn, mb)
    const cut = updateAction(L.btn, b, L.glass, L.solid, L.labelL, L.labelD)
    if (L.btnShadow && cut) {
      place(L.btnShadow, b)
      L.btnShadow.style.width = b.w + "px"
      L.btnShadow.style.height = b.h + "px"
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1))
    }
    const documentBox = g.documentBtn ? at(g.documentBtn, mb) : null
    updateAction(L.documentBtn, documentBox, L.documentGlass, L.documentSolid, L.documentLabelL, L.documentLabelD)

    g.stats.forEach((p, i) => {
      const el = L.stats[i]
      if (!el) return
      const r = at(p, m)
      place(el, r)
      if (isPortfolioCard) el.style.width = r.w + 1 + "px"
      el.style.opacity = String(stats[i] && stats[i].restOnly ? 1 - seg(m, 0, 0.25) : 1)
      ink(el, r, fb)
    })
    g.dividers.forEach((d, i) => {
      const el = L.dividers[i]
      if (!el) return
      place(el, d)
      el.style.height = d.h + "px"
      el.style.opacity = String(1 - seg(m, 0, 0.2))
    })
    const syn = seg(m, 0.84, 1)
    if (L.syn) {
      L.syn.style.transform = "translate3d(" + g.synopsis.x + "px," + (g.synopsis.y + (1 - syn) * 8) + "px,0)"
      L.syn.style.width = g.synopsis.w + "px"
      L.syn.style.height = g.synopsis.h + "px"
      L.syn.style.opacity = String(syn)
    }
    if (L.technologies) {
      const reveal = seg(m, 0.86, 1)
      L.technologies.style.transform = "translate3d(" + g.technologies.x + "px," + (g.technologies.y + (1 - reveal) * 6) + "px,0)"
      L.technologies.style.width = g.technologies.w + "px"
      L.technologies.style.opacity = String(reveal)
      L.technologies.style.pointerEvents = reveal > 0.6 ? "auto" : "none"
    }
  }, [isPortfolioCard, n, stats])

  // ---- measure both ghost faces ---------------------------------------------
  const measure = React.useCallback(() => {
    const card = cardRef.current
    const A = ghostA.current
    const B = ghostB.current
    if (!card || !A || !B) return
    const cr = card.getBoundingClientRect()
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 }
      const q = el.getBoundingClientRect()
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height }
    }
    const q = (root: HTMLElement, sel: string) => root.querySelector(sel)
    const qa = (root: HTMLElement, sel: string) => Array.prototype.slice.call(root.querySelectorAll(sel)) as Element[]
    const statsA = qa(A, ".rmc-gs").map(r)
    const statsBEls = qa(B, ".rmc-gs").map(r)
    let bi = 0
    const pairs: [Box, Box][] = statsA.map((sa, i) => {
      if (stats[i] && stats[i].restOnly) {
        const prev = statsBEls[Math.max(bi - 1, 0)] || sa
        const prevA = statsA[Math.max(i - 1, 0)]
        return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }]
      }
      const sb = statsBEls[bi++] || sa
      return [sa, sb]
    })
    const dividers = qa(A, ".rmc-gdiv").map(r)
    geo.current = {
      // At rest the frame overhangs the card by 1px, so no card colour shows at its rounded edge.
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, ".rmc-gframe"))],
      title: [r(q(A, ".rmc-title")), r(q(B, ".rmc-title"))],
      author: [r(q(A, ".rmc-a")), r(q(B, ".rmc-a"))],
      btn: [r(q(A, ".rmc-gbtn")), r(q(B, ".rmc-gbtn"))],
      documentBtn: documentAction
        ? [r(q(A, ".rmc-gdocbtn")), r(q(B, ".rmc-gdocbtn"))]
        : null,
      stats: pairs,
      dividers,
      synopsis: r(q(B, ".rmc-syn")),
      technologies: r(q(B, ".rmc-technologies")),
    }
    draw()
  }, [draw, documentAction, stats])

  // ---- spring loop ------------------------------------------------------------
  const kick = React.useCallback(() => {
    const st = anim.current
    if (st.raf) return
    st.last = 0
    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60
      st.last = now
      const tg = target.current
      if (st.reduced) {
        st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt)
        st.m = mm[0]; st.mv = mm[1]
        const ss = springStep(st.s, st.sv, tg.s, 7.5, dt)
        st.s = ss[0]; st.sv = ss[1]
      }
      const settled =
        Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3 && Math.abs(st.s - tg.s) < 5e-4 && Math.abs(st.sv) < 5e-3
      if (settled) {
        st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0
      }
      draw()
      st.raf = settled ? 0 : requestAnimationFrame(step)
    }
    st.raf = requestAnimationFrame(step)
  }, [draw])

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0
    kick()
  }, [isOpen, kick, measure])

  React.useEffect(() => {
    target.current.s = index
    kick()
  }, [index, kick])

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => { anim.current.reduced = mq.matches }
    onMq()
    mq.addEventListener("change", onMq)
    // An initial face that is already open starts there, without a morph.
    if (open) { anim.current.m = 1; target.current.m = 1 }
    measure()
    // Re-measure whenever the card or any ghost box changes size: a resize, or the webfont arriving.
    const ro = new ResizeObserver(() => measure())
    if (cardRef.current) ro.observe(cardRef.current)
    for (const gh of [ghostA.current, ghostB.current]) {
    if (gh) gh.querySelectorAll(".rmc-title,.rmc-t,.rmc-a,.rmc-gbtn,.rmc-gs,.rmc-syn,.rmc-technologies,.rmc-gframe").forEach((el) => ro.observe(el))
    }
    let alive = true
    const onFonts = () => { if (alive) measure() }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onFonts)
    if (document.fonts) document.fonts.addEventListener("loadingdone", onFonts)
    const st = anim.current
    return () => {
      alive = false
      ro.disconnect()
      if (document.fonts) document.fonts.removeEventListener("loadingdone", onFonts)
      mq.removeEventListener("change", onMq)
      if (st.raf) cancelAnimationFrame(st.raf)
      st.raf = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure])

  React.useLayoutEffect(() => {
    if (selectedVersion) measure()
  }, [measure, selectedVersion])

  // A tap outside closes a tapped-open card.
  React.useEffect(() => {
    if (!tapped) return
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) setTapped(false)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [tapped])

  const go = (d: number) => setIndex((i) => i + d)
  const goTo = (j: number) =>
    setIndex((i) => {
      const cur = ((i % n) + n) % n
      let d = j - cur
      if (d > n / 2) d -= n
      if (d < -n / 2) d += n
      return i + d
    })
  const current = ((index % n) + n) % n

  const L = live.current
  const statBlock = (s: ReadingStat) => (
    <>
      <span className="rmc-sv">{s.value}</span>
      <span className="rmc-sl">{s.label}</span>
    </>
  )
  const displayedTitle = isOpen ? defaultTitle : shortTitle
  const titleText = isPublication ? (
    <span className="rmc-t">{displayedTitle}</span>
  ) : (
    <SplitText
      text={displayedTitle}
      className="rmc-t"
      splitType="chars"
      from={{ opacity: 0, y: 16 }}
      to={{ opacity: 1, y: 0 }}
      tag="span"
      delay={35}
      duration={0.65}
      trigger="view"
      textAlign="left"
    />
  )

  const actionLayers = (
    <>
      <span className="rmc-glass" ref={(el) => { L.glass = el }} />
      <span className="rmc-solid" ref={(el) => { L.solid = el }} />
      <span className="rmc-bl rmc-bl-l" ref={(el) => { L.labelL = el }}>{resumeLabel}</span>
      <span className="rmc-bl rmc-bl-d" ref={(el) => { L.labelD = el }} aria-hidden="true">{resumeLabel}</span>
    </>
  )

  const documentActionLayers = documentAction ? (
    <>
      <span className="rmc-glass" ref={(el) => { L.documentGlass = el }} />
      <span className="rmc-solid" ref={(el) => { L.documentSolid = el }} />
      <span className="rmc-bl rmc-bl-l" ref={(el) => { L.documentLabelL = el }}>{documentAction.label}</span>
      <span className="rmc-bl rmc-bl-d" ref={(el) => { L.documentLabelD = el }} aria-hidden="true">{documentAction.label}</span>
    </>
  ) : null

  return (
    <div
      ref={cardRef}
      className={[
        "rmc-card",
        isPortfolioCard && "rmc-card--portfolio",
        variant === "project" && "rmc-card--project",
        isPublication && "rmc-card--publication",
        selectedVersion && "rmc-card--with-repositories",
        className,
      ].filter(Boolean).join(" ")}
      style={{ width, height }}
      data-aero-shards-ignore
      tabIndex={0}
      role="group"
      aria-roledescription={{ reading: "book card", project: "projeto", publication: "publicação" }[variant]}
      aria-label={title + ", " + author}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !suppressHoverRef.current) setHovered(true)
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && suppressHoverRef.current && !documentOpen) {
          suppressHoverRef.current = false
          setHovered(true)
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(false)
          if (!documentOpen) suppressHoverRef.current = false
        }
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") return
        if ((e.target as Element).closest("a, button")) return
        if (isPortfolioCard && (e.target === live.current.syn || (e.target as Element).closest(".rmc-technologies"))) return
        setTapped((v) => !v)
      }}
      onFocus={(e) => {
        if (!suppressHoverRef.current && (e.target as Element).matches(":focus-visible")) {
          setFocusOpen(true)
        }
      }}
      onBlur={(e) => {
        if (!cardRef.current || !cardRef.current.contains(e.relatedTarget as Node)) setFocusOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (
            live.current.ctl?.contains(e.target as Node) ||
            e.target === live.current.syn ||
            live.current.technologies?.contains(e.target as Node)
          ) cardRef.current?.focus()
          setFocusOpen(false)
          setHovered(false)
          setTapped(false)
          return
        }
        if (isPortfolioCard && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault()
          setFocusOpen(true)
        }
        if (!isOpen || n < 2 || e.target !== e.currentTarget) return
        if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
      }}
    >
      <style href="reading-morph-card" precedence="default">{css}</style>
      {fontHref ? <link rel="stylesheet" href={fontHref} /> : null}
      {selectedVersion && (
        <RepositoryMenu
          title={defaultTitle}
          versions={versions}
          selectedId={selectedVersion.id}
          onSelect={(id) => {
            if (id === selectedVersion.id) return
            anim.current.s = 0
            anim.current.sv = 0
            target.current.s = 0
            setIndex(0)
            setSelectedVersionId(id)
          }}
        />
      )}

      {/* Ghost faces: laid out for real, never shown, measured for the morph. */}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-title" style={{ fontSize: 25 }}>
              <span className="rmc-t">{shortTitle}</span>
            </span>
            <span className="rmc-a">{author}</span>
          </div>
          {hasAnyAction && <div className="rmc-gactions">
            {hasAction && <span className="rmc-gbtn">{resumeLabel}</span>}
            {documentAction && <span className="rmc-gbtn rmc-gdocbtn">{documentAction.label}</span>}
          </div>}
        </div>
        <div className="rmc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: "relative" }}>
              {i > 0 ? <span className="rmc-gdiv" style={{ position: "absolute", left: 0, top: 2, bottom: 2, width: 1 }} /> : null}
              <div className="rmc-gstat"><span className="rmc-gs">{statBlock(s)}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-title" style={{ fontSize: 29 }}>
            <span className="rmc-t">{defaultTitle}</span>
            {versionTitle && <span className="rmc-title-version">· {versionTitle}</span>}
          </span>
          <span className="rmc-a">{author}</span>
          <p className="rmc-syn">{synopsis}</p>
          {showTechnologies && (
            <div className="rmc-technologies">
              <TechnologyIconVisualizer technologies={technologies} disabled />
            </div>
          )}
          {(shownStats.length > 0 || hasAnyAction) && <div className="rmc-foot">
            <div className="rmc-gstats">
              {shownStats.map((s, i) => (
                <div key={i} className="rmc-gstat"><span className="rmc-gs">{statBlock(s)}</span></div>
              ))}
            </div>
            {hasAnyAction && <div className="rmc-gactions">
              {hasAction && <span className="rmc-gbtn">{resumeLabel}</span>}
              {documentAction && <span className="rmc-gbtn rmc-gdocbtn">{documentAction.label}</span>}
            </div>}
          </div>}
        </div>
      </div>

      {/* Live layers. */}
      <div className="rmc-frame" ref={(el) => { L.frame = el }}>
        {scenes.map((sc, j) => (
          <img
            key={sc.src + j}
            ref={(el) => { L.slides[j] = el }}
            className="rmc-slide"
            src={sc.src}
            alt={j === current ? sc.alt : ""}
            aria-hidden={j === current ? undefined : true}
            width={1536}
            height={1024}
            loading={isPortfolioCard ? "lazy" : "eager"}
            decoding="async"
            draggable={false}
            style={{ maxWidth: "none", width: "100%", height: "100%" }}
          />
        ))}
        <div className="rmc-scrim" ref={(el) => { L.scrim = el }} />
        {n > 1 && <div className="rmc-ctl" ref={(el) => { L.ctl = el }} style={{ opacity: 0 }} inert={!isOpen}>
          <button type="button" className="rmc-arrow" style={{ left: 10 }} aria-label={isPortfolioCard ? "Imagem anterior" : "Previous scene"} onClick={() => go(-1)} onPointerUp={stop}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3.5 5.5 8l4.5 4.5" /></svg>
          </button>
          <button type="button" className="rmc-arrow" style={{ right: 10 }} aria-label={isPortfolioCard ? "Próxima imagem" : "Next scene"} onClick={() => go(1)} onPointerUp={stop}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
          <div className="rmc-dots">
            {scenes.map((_, j) => (
              <button
                key={j}
                type="button"
                className="rmc-dot"
                aria-label={isPortfolioCard ? `Mostrar imagem ${j + 1} de ${n}` : `Show scene ${j + 1} of ${n}`}
                aria-current={j === current ? "true" : "false"}
                onClick={() => goTo(j)}
                onPointerUp={stop}
              />
            ))}
          </div>
        </div>}
      </div>

      <div
        className="rmc-live rmc-title rmc-ink"
        ref={(el) => { L.title = el }}
        style={{ zIndex: 2 }}
        role={isPortfolioCard ? "heading" : undefined}
        aria-level={isPortfolioCard ? 3 : undefined}
        aria-label={isPublication ? title : undefined}
      >
        <span className="rmc-inkl">
          {titleText}
          {isOpen && versionTitle && <span className="rmc-title-version">· {versionTitle}</span>}
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          {titleText}
          {isOpen && versionTitle && <span className="rmc-title-version">· {versionTitle}</span>}
        </span>
      </div>
      <div className="rmc-live rmc-ink" ref={(el) => { L.author = el }} style={{ zIndex: 2 }}>
        <span className="rmc-inkl"><span className="rmc-a" style={{ marginTop: 0 }}>{author}</span></span>
        <span className="rmc-inkd" aria-hidden="true"><span className="rmc-a" style={{ marginTop: 0 }}>{author}</span></span>
      </div>
      <p
        className="rmc-live rmc-syn"
        ref={(el) => { L.syn = el }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
        tabIndex={isPortfolioCard && isOpen ? 0 : undefined}
        inert={isPortfolioCard && !isOpen}
      >
        {synopsis}
      </p>
      {showTechnologies && (
        <div
          aria-hidden={!isOpen}
          className="rmc-live rmc-technologies"
          inert={!isOpen}
          ref={(el) => { L.technologies = el }}
          style={{ opacity: 0, zIndex: 2 }}
        >
          <TechnologyIconVisualizer technologies={technologies} />
        </div>
      )}
      {stats.map((s, i) => (
        <div key={i} className="rmc-live rmc-ink" ref={(el) => { L.stats[i] = el }} style={{ zIndex: 2 }}>
          <span className="rmc-inkl">{statBlock(s)}</span>
          <span className="rmc-inkd" aria-hidden="true">{statBlock(s)}</span>
        </div>
      ))}
      {stats.slice(1).map((_, i) => (
        <div key={i} className="rmc-live rmc-div" ref={(el) => { L.dividers[i] = el }} style={{ width: 1, zIndex: 2 }} aria-hidden="true" />
      ))}
      {hasAction && <>
        <div className="rmc-btnshadow" ref={(el) => { L.btnShadow = el }} aria-hidden="true" />
        {href ? (
          <a className="rmc-btn" href={href} aria-label={`${resumeLabel} (${title})`} ref={(el) => { L.btn = el }}>
            {actionLayers}
          </a>
        ) : (
          <button type="button" className="rmc-btn" ref={(el) => { L.btn = el }} onClick={onResume}>
            {actionLayers}
          </button>
        )}
      </>}
      {documentAction && (
        <Dialog.Root
          open={documentOpen}
          onOpenChange={(nextOpen) => {
            setDocumentOpen(nextOpen)
            if (nextOpen) {
              suppressHoverRef.current = openedWithMouseRef.current
              setHovered(false)
              setFocusOpen(false)
              setTapped(false)
            }
            openedWithMouseRef.current = false
          }}
        >
          <Dialog.Trigger
            type="button"
            className="rmc-btn rmc-document-btn"
            aria-label={`${documentAction.label} (${title})`}
            ref={(el: HTMLElement | null) => { L.documentBtn = el as HTMLButtonElement | null }}
            onPointerDown={(event) => {
              openedWithMouseRef.current = event.pointerType === "mouse"
            }}
            onKeyDown={() => {
              openedWithMouseRef.current = false
            }}
          >
            {documentActionLayers}
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="warp-dialog__backdrop document-dialog__backdrop" />
            <Dialog.Viewport className="warp-dialog__viewport document-dialog__viewport">
              <Dialog.Popup className="warp-dialog__popup document-dialog__popup">
                <Dialog.Title className="document-dialog__accessible-title">{documentAction.document.title}</Dialog.Title>
                <DocumentViewer
                  document={documentAction.document}
                  highlight={documentAction.highlight}
                  onClose={() => setDocumentOpen(false)}
                  className="portfolio-document-viewer"
                />
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </div>
  )
}
