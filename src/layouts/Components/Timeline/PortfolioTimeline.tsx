import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { careerMilestones } from './careerMilestones'
import TechText from '../../../shared/components/titles/TechText/TechText'
import './css/timeline.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const PINNED_LAYOUT = '(prefers-reduced-motion: no-preference) and (min-height: 38rem)'
const SHORT_LAYOUT = '(prefers-reduced-motion: no-preference) and (height < 38rem)'
const PROGRESS_STEPS = 100
const monthFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' })

function PortfolioTimeline() {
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
		const updateViewportFocus = () => {
			if (shortLayout.matches) viewport.tabIndex = 0
			else viewport.removeAttribute('tabindex')
		}
		updateViewportFocus()
		shortLayout.addEventListener('change', updateViewportFocus)

		media.add(PINNED_LAYOUT, () => {
			section.classList.add('portfolio-timeline--pinned')

			const travel = () => track.scrollWidth - viewport.clientWidth
			const updateControls = ({ progress: position }: ScrollTrigger) => {
				const percent = position * PROGRESS_STEPS
				const sliderValue = position > 0 && position < 1
					? gsap.utils.clamp(1, PROGRESS_STEPS - 1, Math.round(percent))
					: percent
				progress.value = String(sliderValue)
				progress.style.setProperty('--timeline-position', `${percent}%`)
				previous.setAttribute('aria-disabled', String(position === 0))
				next.setAttribute('aria-disabled', String(position === 1))
			}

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
				scrollTriggerRef.current = null
				section.classList.remove('portfolio-timeline--pinned')
			}
		})

		return () => {
			shortLayout.removeEventListener('change', updateViewportFocus)
			viewport.removeAttribute('tabindex')
			media.revert()
		}
	}, { scope: sectionRef })

	const seek = (position: number) => {
		const trigger = scrollTriggerRef.current
		if (!trigger) return

		const progress = gsap.utils.clamp(0, 1, position)
		trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress)
	}

	const scrollByMilestone = (direction: -1 | 1) => {
		const trigger = scrollTriggerRef.current
		const milestone = trackRef.current?.firstElementChild
		if (!trigger || !milestone) return
		if (direction === -1 && trigger.progress === 0) return
		if (direction === 1 && trigger.progress === 1) return

		const cardWidth = milestone.getBoundingClientRect().width
		seek(trigger.progress + direction * cardWidth / (trigger.end - trigger.start))
	}

	return (
		<section
			id="trajetoria"
			className="portfolio-timeline"
			aria-labelledby="trajetoria-titulo"
			ref={sectionRef}
		>
			<div className="portfolio-timeline__layout">
				<h2 id="trajetoria-titulo" className="sr-only">Minha trajetória</h2>
				<div className="portfolio-timeline__title" aria-hidden="true">
					<TechText
						text="Minha trajetória"
						className="portfolio-timeline__title-text"
						align="left"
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

				<div className="portfolio-timeline__viewport" role="group" aria-label="Marcos da carreira" ref={viewportRef}>
					<ol id="trajetoria-marcos" className="portfolio-timeline__track" ref={trackRef} role="list">
						{careerMilestones.map(({ date, title, organization, description, current }) => (
							<li key={date} className="portfolio-timeline__milestone" data-current={current ? '' : undefined}>
								<div className="portfolio-timeline__date">
									<time dateTime={date}>
										<span className="portfolio-timeline__year">{date.slice(0, 4)}</span>{' '}
										<span className="portfolio-timeline__month">
											{monthFormatter.format(new Date(date)).replace(/\.$/, '')}
										</span>
									</time>
									{current && <span className="portfolio-timeline__current">Atual</span>}
								</div>
								<div className="portfolio-timeline__details">
									<p className="portfolio-timeline__organization">{organization}</p>
									<h3>{title}</h3>
									<p className="portfolio-timeline__description">{description}</p>
								</div>
							</li>
						))}
					</ol>
				</div>

				<div className="portfolio-timeline__controls">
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
