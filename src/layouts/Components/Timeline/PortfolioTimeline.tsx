import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { careerMilestones, type CareerMilestone } from './careerMilestones'
import SplitText from '../../../shared/components/titles/SplitText/SplitText'
import TechText from '../../../shared/components/titles/TechText/TechText'
import { GalleryAccordion } from '../../../shared/components/galleryAccordion/GalleryAccordion'
import {
	WarpDialog,
	WarpDialogContent,
	WarpDialogDescription,
	WarpDialogTrigger,
} from '../../../shared/components/warpModal/WarpDialog'
import './css/timeline.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const PINNED_LAYOUT = '(prefers-reduced-motion: no-preference) and (min-height: 46rem)'
const SHORT_LAYOUT = '(prefers-reduced-motion: no-preference) and (height < 46rem)'
const PROGRESS_STEPS = 100
const monthFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' })
const milestoneDateFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' })

type CareerMilestoneDialogProps = {
	milestone: CareerMilestone
	onTriggerFocus: (button: HTMLButtonElement) => void
}

function CareerMilestoneDialog({ milestone, onTriggerFocus }: CareerMilestoneDialogProps) {
	const [titleAnimationComplete, setTitleAnimationComplete] = useState(false)
	const { date, title, organization, modalDetails, images, current } = milestone

	return (
		<WarpDialog onOpenChange={open => {
			if (!open) setTitleAnimationComplete(false)
		}}>
			<WarpDialogTrigger
				className="portfolio-timeline__details-button"
				aria-label={`Ver detalhes (${title})`}
				onFocus={event => onTriggerFocus(event.currentTarget)}
			>
				Ver detalhes
			</WarpDialogTrigger>
			<WarpDialogContent
				title={
					<TechText
						text={title}
						className="warp-dialog__title-text"
						fontWeight={600}
						fontSize={150}
						intro="metrics"
						introDuration={1.5}
						color="#fff7f5"
						accentColor="#b9b8b2"
						reveal="letter"
						specks={4}
						labels={false}
						draggable={false}
						clickKick={false}
						sweep={false}
						guides={false}
						onIntroComplete={() => setTitleAnimationComplete(true)}
					/>
				}
			>
				<p
					className="portfolio-timeline__modal-meta"
					aria-hidden={!titleAnimationComplete}
				>
					{titleAnimationComplete && (
						<>
							<span>
								<SplitText
									text={organization}
									className="portfolio-timeline__modal-meta-text"
									effect="rise"
									from={{ opacity: 0, y: -18 }}
									to={{ opacity: 1, y: 0 }}
									splitType="chars"
									tag="span"
									delay={35}
									duration={0.8}
									staggerFrom="start"
									trigger="load"
									loop={false}
									mask={false}
									textAlign="left"
								/>
							</span>
							<time dateTime={date}>
								<SplitText
									text={milestoneDateFormatter.format(new Date(date))}
									className="portfolio-timeline__modal-meta-text"
									effect="rise"
									from={{ opacity: 0, y: -18 }}
									to={{ opacity: 1, y: 0 }}
									splitType="chars"
									tag="span"
									delay={35}
									duration={0.8}
									staggerFrom="start"
									trigger="load"
									loop={false}
									mask={false}
									textAlign="left"
								/>
							</time>
							{current && <span>Atual</span>}
						</>
					)}
				</p>
				<div className="portfolio-timeline__modal-copy">
					{modalDetails && (
						<WarpDialogDescription>
							{modalDetails.map(paragraph => <span key={paragraph}>{paragraph}</span>)}
						</WarpDialogDescription>
					)}
					{images?.length ? <GalleryAccordion items={images} /> : null}
				</div>
			</WarpDialogContent>
		</WarpDialog>
	)
}

function PortfolioTimeline() {
	const [horizontalTimeline, setHorizontalTimeline] = useState(() =>
		typeof window !== 'undefined' && window.matchMedia(`${PINNED_LAYOUT}, ${SHORT_LAYOUT}`).matches
	)
	const [revealedMilestones, setRevealedMilestones] = useState<Set<number>>(() => new Set())
	const [completedYears, setCompletedYears] = useState<Set<number>>(() => new Set())
	const sectionRef = useRef<HTMLElement>(null)
	const viewportRef = useRef<HTMLDivElement>(null)
	const trackRef = useRef<HTMLOListElement>(null)
	const progressRef = useRef<HTMLInputElement>(null)
	const previousRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)
	const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

	useGSAP(() => {
		const section = sectionRef.current
		const viewport = viewportRef.current
		const track = trackRef.current
		const progress = progressRef.current
		const previous = previousRef.current
		const next = nextRef.current
		if (!section || !viewport || !track || !progress || !previous || !next) return

		const media = gsap.matchMedia()
		const shortLayout = window.matchMedia(SHORT_LAYOUT)
		const horizontalLayout = window.matchMedia(`${PINNED_LAYOUT}, ${SHORT_LAYOUT}`)
		const updateViewportFocus = () => {
			// Em telas baixas, permite focar a área para percorrê-la horizontalmente pelo teclado.
			if (shortLayout.matches) viewport.tabIndex = 0
			else viewport.removeAttribute('tabindex')
			setHorizontalTimeline(horizontalLayout.matches)
		}
		updateViewportFocus()
		shortLayout.addEventListener('change', updateViewportFocus)
		horizontalLayout.addEventListener('change', updateViewportFocus)

		const observeVisibleMilestones = () => {
			if (!('IntersectionObserver' in window)) {
				setRevealedMilestones(new Set(careerMilestones.map((_, index) => index)))
				return () => { }
			}

			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (!entry.isIntersecting) return
					const index = Number((entry.target as HTMLElement).dataset.index)
					if (!Number.isInteger(index)) return

					setRevealedMilestones(current => {
						if (current.has(index)) return current
						const next = new Set(current)
						next.add(index)
						return next
					})
					observer.unobserve(entry.target)
				})
			}, { root: viewport, threshold: 0.15 })

			track.querySelectorAll<HTMLElement>('.portfolio-timeline__milestone').forEach(milestone => {
				observer.observe(milestone)
			})

			return () => observer.disconnect()
		}

		media.add(PINNED_LAYOUT, () => {
			// Com altura suficiente e sem preferência por movimento reduzido, o scroll vertical conduz a trilha horizontal.
			section.classList.add('portfolio-timeline--pinned')
			const stopObserving = observeVisibleMilestones()

			const travel = () => track.scrollWidth - viewport.clientWidth
			const updateControls = ({ progress: position }: ScrollTrigger) => {
				const percent = position * PROGRESS_STEPS
				const sliderValue = position > 0 && position < 1
					? gsap.utils.clamp(1, PROGRESS_STEPS - 1, Math.round(percent))
					: percent
				// Mantém o slider e o estado acessível dos botões sincronizados com o progresso.
				progress.value = String(sliderValue)
				progress.style.setProperty('--timeline-position', `${percent}%`)
				previous.setAttribute('aria-disabled', String(position === 0))
				next.setAttribute('aria-disabled', String(position === 1))
			}

			// A seção fica presa enquanto a trilha se move; a distância é recalculada quando o layout muda.
			const animation = gsap.to(track, {
				x: () => -travel(),
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: () => `top ${getComputedStyle(section).scrollMarginBlockStart}`,
					end: () => `+=${travel()}`,
					pin: true,
					scrub: true,
					invalidateOnRefresh: true,
					onUpdate: updateControls,
					onRefresh: updateControls,
				},
			})

			scrollTriggerRef.current = animation.scrollTrigger ?? null

			return () => {
				stopObserving()
				scrollTriggerRef.current = null
				section.classList.remove('portfolio-timeline--pinned')
			}
		})

		media.add(SHORT_LAYOUT, () => {
			const stopObserving = observeVisibleMilestones()
			return () => stopObserving()
		})

		return () => {
			shortLayout.removeEventListener('change', updateViewportFocus)
			horizontalLayout.removeEventListener('change', updateViewportFocus)
			viewport.removeAttribute('tabindex')
			media.revert()
		}
	}, { scope: sectionRef })

	const seek = (position: number) => {
		const trigger = scrollTriggerRef.current
		if (!trigger) return

		// Converte um progresso entre 0 e 1 na posição vertical correspondente do ScrollTrigger.
		const progress = gsap.utils.clamp(0, 1, position)
		trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress)
	}

	const scrollByMilestone = (direction: -1 | 1) => {
		const trigger = scrollTriggerRef.current
		const milestone = trackRef.current?.firstElementChild
		if (!trigger || !milestone) return
		if (direction === -1 && trigger.progress === 0) return
		if (direction === 1 && trigger.progress === 1) return

		// Avança ou volta uma largura de cartão, sem ultrapassar o início nem o fim da trilha.
		const cardWidth = milestone.getBoundingClientRect().width
		seek(trigger.progress + direction * cardWidth / (trigger.end - trigger.start))
	}

	const revealFocusedButton = (button: HTMLButtonElement) => {
		const trigger = scrollTriggerRef.current
		const viewport = viewportRef.current
		if (!trigger || !viewport || !button.matches(':focus-visible')) return

		const { left, right } = button.getBoundingClientRect()
		const viewportBounds = viewport.getBoundingClientRect()
		const offset = Math.max(0, right - viewportBounds.right) + Math.min(0, left - viewportBounds.left)
		if (offset !== 0) seek(trigger.progress + offset / (trigger.end - trigger.start))
	}

	return (

		// Seção de trajetória profissional com linha do tempo interativa, incluindo controles de navegação e progresso.
		<section
			id="trajetoria"
			className="portfolio-timeline"
			aria-labelledby="trajetoria-titulo"
			ref={sectionRef}
		>

			<div className="portfolio-timeline__layout">

				{/* Título da linha do tempo usando o TechText */}
				<div className="portfolio-timeline__title" aria-hidden="true">
					<TechText
						text="Minha trajetória"
						className="portfolio-timeline__title-text"
						align="center"
						fontWeight={600}
						fontSize={150}
						intro="metrics"
						color="#171715"
						accentColor="#908572"
						reveal="letter"
						specks={6}
						labels={false}
						draggable={false}
						clickKick={false}
						sweep={false}
						guides={false}
					/>
				</div>

				{/* Área de visualização da linha do tempo */}
				<div className="portfolio-timeline__viewport" role="group" aria-label="Marcos da carreira" ref={viewportRef}>
					<ol id="trajetoria-marcos" className="portfolio-timeline__track" ref={trackRef} role="list">

						{/* Marcos da trajetória, sendo um map que percorre por todos os passos dado na carreira */}
						{careerMilestones.map((milestone, index) => {
							const { date, title, organization, description, current } = milestone
							const isRevealed = !horizontalTimeline || revealedMilestones.has(index)
							const year = date.slice(0, 4)
							const month = monthFormatter.format(new Date(date)).replace(/\.$/, '')
							const animationTrigger = horizontalTimeline ? 'load' : 'view'

							return (
								<li
									key={date}
									className="portfolio-timeline__milestone"
									data-current={current ? '' : undefined}
									data-index={index}
									data-date-unrevealed={horizontalTimeline && !isRevealed ? '' : undefined}
								>
									<div className="portfolio-timeline__date">
										<time dateTime={date} aria-label={`${month} ${year}`}>
											<span className="portfolio-timeline__year">
												{isRevealed ? (
													<SplitText
														text={year}
														className="portfolio-timeline__year-text"
														splitType="chars"
														from={{ opacity: 0, y: 16 }}
														to={{ opacity: 1, y: 0 }}
														tag="span"
														effect="rise"
														delay={50}
														duration={1.25}
														staggerFrom="start"
														trigger="view"
														hoverEffect="lift"
														loop={false}
														loopDelay={1.5}
														mask={false}
														threshold={0.1}
														rootMargin="-100px"
														textAlign="center"
														onLetterAnimationComplete={() => {
															setCompletedYears(current => {
																if (current.has(index)) return current
																const next = new Set(current)
																next.add(index)
																return next
															})
														}}
													/>
												) : year}
											</span>
											<span className="portfolio-timeline__month">
												{completedYears.has(index) ? (
													<SplitText
														text={month}
														className="portfolio-timeline__month-text"
														splitType="chars"
														delay={35}
														duration={0.65}
														from={{ opacity: 0, y: 10 }}
														to={{ opacity: 1, y: 0 }}
														trigger={animationTrigger}
														tag="span"
														textAlign="left"
													/>
												) : !isRevealed ? month : null}
											</span>
										</time>
										{current && <span className="portfolio-timeline__current">Atual</span>}
									</div>
									<div className="portfolio-timeline__details">
										<p className="portfolio-timeline__organization">{organization}</p>
										<h3>{title}</h3>
										<p className="portfolio-timeline__description">{description}</p>
									<CareerMilestoneDialog
										milestone={milestone}
										onTriggerFocus={revealFocusedButton}
									/>
									</div>
								</li>
							)
						})}
					</ol>
				</div>

				{/* Controles de navegação da linha do tempo, sendo a parte de baixo da viewport */}
				<div className="portfolio-timeline__controls">

					{/* Botão para voltar um marco */}
					<button
						type="button"
						aria-label="Voltar um marco"
						aria-controls="trajetoria-marcos"
						aria-disabled="true"
						ref={previousRef}
						onClick={() => scrollByMilestone(-1)}
					>
						<span aria-hidden="true">←</span>
					</button>

					{/* Botão para avançar um marco */}
					<button
						type="button"
						aria-label="Avançar um marco"
						aria-controls="trajetoria-marcos"
						aria-disabled="false"
						ref={nextRef}
						onClick={() => scrollByMilestone(1)}
					>
						<span aria-hidden="true">→</span>
					</button>

					{/* Controle de progresso da linha do tempo */}
					<input
						type="range"
						aria-label="Posição na trajetória"
						aria-controls="trajetoria-marcos"
						min={0}
						max={PROGRESS_STEPS}
						defaultValue={0}
						ref={progressRef}
						onChange={event => seek(event.currentTarget.valueAsNumber / PROGRESS_STEPS)}
					/>

				</div>
			</div>
		</section>
	)
}

export default PortfolioTimeline
