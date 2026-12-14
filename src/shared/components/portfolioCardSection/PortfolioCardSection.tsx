import AnimatedContent from '../content/AnimatedContent'
import ReadingMorphCard from '../projectCard/ReadingMorphCard'
import type { ReadingMorphCardProps } from '../projectCard/ReadingMorphCard'
import TechText from '../titles/TechText/TechText'
import './portfolio-card-section.css'

export type PortfolioCardEntry = { id: string }
	& Required<Pick<ReadingMorphCardProps, 'title' | 'author' | 'synopsis' | 'scenes'>>
	& Pick<ReadingMorphCardProps, 'shortTitle' | 'stats' | 'technologies' | 'versions' | 'href' | 'resumeLabel' | 'documentAction'>

interface PortfolioCardSectionProps {
	id: string
	title: string
	entries: readonly PortfolioCardEntry[]
	variant: 'project' | 'publication'
}

export default function PortfolioCardSection({ id, title, entries, variant }: PortfolioCardSectionProps) {
	return (
		<section
			id={id}
			className={`portfolio-card-section portfolio-card-section--${variant}`}
			aria-labelledby={`${id}-titulo`}
		>
			<div className="portfolio-card-section__layout">
				<h2 id={`${id}-titulo`} className="sr-only">{title}</h2>
				<div className="portfolio-card-section__title" aria-hidden="true">
					<TechText
						text={title}
						align="center"
						fontWeight={600}
						fontSize={150}
						intro="metrics"
						color="#171715"
						accentColor="#5d5c57"
						reveal="letter"
						specks={6}
						labels={false}
						draggable={false}
						clickKick={false}
						sweep={false}
						guides={false}
					/>
				</div>

				<ul className="portfolio-card-section__grid" role="list">
					{entries.map(({ id: entryId, ...card }) => (
						<li key={entryId}>
							<AnimatedContent className="portfolio-card-section__reveal" distance={18} duration={0.55}>
								<ReadingMorphCard
									stats={[]}
									{...card}
									variant={variant}
									width="100%"
									height="var(--portfolio-card-height)"
								/>
							</AnimatedContent>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
