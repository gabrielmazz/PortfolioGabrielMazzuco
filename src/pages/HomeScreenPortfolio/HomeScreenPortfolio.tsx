// Importação do React e seus complementos
import { useEffect, useState } from 'react'

// Importação do React Bits
import TechText from '../../shared/components/titles/TechText/TechText'
import SplitText from '../../shared/components/titles/SplitText/SplitText'

// Importação dos componentes de Layout
import HeaderPortfolio from '../../layouts/Header/Header'
import PortfolioAbout from '../../layouts/Components/About/PortfolioAbout'
import PortfolioTimeline from '../../layouts/Components/Timeline/PortfolioTimeline'

// Importação do Background do React Bits
import AeroShards from '../../layouts/Backgrounds/AeroShards'

// Importação do CSS usado na tela principal do portfólio
import '../../App.css'

const COMPACT_BACKGROUND_QUERY = '(max-width: 760px), (pointer: coarse)'
const MOBILE_TITLE_QUERY = '(max-width: 600px)'

function useCompactBackground() {
	const [isCompact, setIsCompact] = useState(() =>
		typeof window !== 'undefined' && window.matchMedia(COMPACT_BACKGROUND_QUERY).matches,
	)

	useEffect(() => {
		const query = window.matchMedia(COMPACT_BACKGROUND_QUERY)
		const update = () => setIsCompact(query.matches)

		update()
		query.addEventListener('change', update)
		return () => query.removeEventListener('change', update)
	}, [])

	return isCompact
}

function HomeScreenPortfolio() {

	const isCompactBackground = useCompactBackground()
	const [webGpuFailed, setWebGpuFailed] = useState(false)
	const [showName, setShowName] = useState(false)
	const [showDescription, setShowDescription] = useState(false)

	useEffect(() => {
		const query = window.matchMedia(MOBILE_TITLE_QUERY)
		const showMobileName = () => {
			if (query.matches) setShowName(true)
		}

		showMobileName()
		query.addEventListener('change', showMobileName)
		return () => query.removeEventListener('change', showMobileName)
	}, [])

	return (
		<>
			<div
				className={`portfolio-background-fallback${webGpuFailed ? ' portfolio-background-fallback--static' : ''}`}
				aria-hidden="true"
			/>

			{/* Background da tela, usando o React Bits */}
			<AeroShards
				className="portfolio-background"
				shardColor="#514e47"
				accentColor="#908572"
				lightMode
				count={isCompactBackground ? 520 : 1000}
				dpr={isCompactBackground ? 1 : 1.5}
				mouseInteraction={!isCompactBackground}
				pulseOnClick={!isCompactBackground}
				holdToGather={!isCompactBackground}
				depthOfField={0.6}
				grain={0.04}
				vignette={0.18}
				onError={error => {
					console.warn('AeroShards não iniciou; usando o background estático.', error)
					setWebGpuFailed(true)
				}}
			/>
			<main className="portfolio-app" id="inicio">
				<HeaderPortfolio />
				<div className="portfolio-intro">
					{/* Seção de apresentação */}
					<section className="portfolio-hero" aria-label="Apresentação">
						<div className="portfolio-hero__name-slot" aria-live="polite">
							{showName && (
								<h2 className="portfolio-hero__subtitle">
									<SplitText
										text="Olá, meu nome é Gabriel Mazzuco"
										className="font-semibold text-center"
										effect="rise"
										splitType="chars"
										delay={45}
										duration={1.25}
										staggerFrom="edges"
										trigger="load"
										hoverEffect="lift"
										loop={false}
										mask={false}
										threshold={0.1}
										rootMargin="-100px"
										textAlign="center"
										tag="span"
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
										onLetterAnimationComplete={() => setShowDescription(true)}
									/>
								</h2>
							)}
						</div>

						<h1 className="portfolio-hero__title" aria-label="Desenvolvedor de software Full Stack">
							<div className="portfolio-hero__title-desktop" aria-hidden="true">
								<TechText
									text="Desenvolvedor de software Full Stack"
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
									onIntroComplete={() => setShowName(true)}
								/>
							</div>
							<div className="portfolio-hero__title-mobile" aria-hidden="true">
								<span>Desenvolvedor de software</span>
								<span>Full Stack</span>
							</div>
						</h1>

						<div className="portfolio-hero__description-slot" aria-live="polite">
							{showDescription && (
								<SplitText
									text="Crio soluções digitais com código, clareza e propósito."
									className="portfolio-hero__description"
									effect="rise"
									from={{ opacity: 0, y: -18 }}
									to={{ opacity: 1, y: 0 }}
									splitType="chars"
									delay={35}
									duration={0.9}
									staggerFrom="start"
									trigger="load"
									mask={false}
									threshold={0.1}
									rootMargin="-100px"
									textAlign="center"
									tag="p"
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
								/>
							)}
						</div>
					</section>
				</div>
				<PortfolioAbout />
				<PortfolioTimeline />
			</main>
		</>
	)
}

export default HomeScreenPortfolio
