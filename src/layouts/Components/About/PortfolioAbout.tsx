import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import perfilImage from '../../../assets/perfil/perfilImage.jpeg'

// Importação do React Bits
import ProfileCard from '../../../shared/components/profileCard/ProfileCard'
import TechText from '../../../shared/components/titles/TechText/TechText'

// Importação do CSS no about do portfólio
import './css/about.css'

const facts = [
	{ label: 'Localização', value: 'Cascavel - PR' },
	{ label: 'Experiência', value: '7+ anos' },
	{
		label: 'Data de nascimento',
		value: <time dateTime="2000-08-01">01 de agosto de 2000</time>,
	},
]

const CENTERED_CONTENT_QUERY = '(width <= 64rem)'

function PortfolioAbout() {
	const layoutRef = useRef<HTMLDivElement>(null)
	const [isCenteredContent, setIsCenteredContent] = useState(() =>
		typeof window !== 'undefined' && window.matchMedia(CENTERED_CONTENT_QUERY).matches,
	)

	useEffect(() => {
		const centeredContent = window.matchMedia(CENTERED_CONTENT_QUERY)
		const updateCenteredContent = () => setIsCenteredContent(centeredContent.matches)

		centeredContent.addEventListener('change', updateCenteredContent)
		return () => centeredContent.removeEventListener('change', updateCenteredContent)
	}, [])

	useLayoutEffect(() => {
		const layout = layoutRef.current
		if (
			!layout ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
			!('IntersectionObserver' in window)
		) {
			return
		}

		const revealItems = Array.from(
			layout.querySelectorAll<HTMLElement>('[data-about-reveal]'),
		)
		layout.classList.add('portfolio-about__layout--reveal-ready')

		const observer = new IntersectionObserver(
			entries => {
				entries.forEach(entry => {
					if (!entry.isIntersecting) return

					entry.target.classList.add('is-visible')
					observer.unobserve(entry.target)
				})
			},
			{ rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
		)

		revealItems.forEach(item => observer.observe(item))

		return () => {
			observer.disconnect()
			layout.classList.remove('portfolio-about__layout--reveal-ready')
		}
	}, [])

	return (
		<section id="sobre" className="portfolio-about" aria-labelledby="sobre-titulo">
			<div className="portfolio-about__layout" ref={layoutRef}>
				<div className="portfolio-about__portrait" data-about-reveal="0">
					<ProfileCard
						avatarUrl={perfilImage}
						name="Gabriel Mazzuco"
						title="Desenvolvedor de software"
						theme="light"
						radius={0}
						handle="gabrielmazzuco11"
						contactText=""
						glare={0.3}
						tiltStrength={14}
						parallax={0}
						enableTilt
						intro
						showUserInfo
						enableMobileTilt
					/>

				</div>

				<div className="portfolio-about__bio" data-about-reveal="1">
					<TechText
						text="Sobre mim"
						className="portfolio-about__bio-title"
						align={isCenteredContent ? 'center' : 'left'}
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
					<p>
						Sou Gabriel Mazzuco, desenvolvedor de software Full Stack. Trabalho do
						front-end ao back-end, conectando o que as pessoas veem na tela à
						lógica que faz o software funcionar. Gosto de transformar problemas
						do dia a dia em produtos digitais simples de usar.
					</p>
				</div>

				{facts.map(({ label, value }, index) => (
					<dl
						className="portfolio-about__fact"
						data-about-reveal={index + 2}
						key={label}
					>
						<dt>{label}</dt>
						<dd>{value}</dd>
					</dl>
				))}
			</div>
		</section>
	)
}

export default PortfolioAbout
