import AnimatedContent from '../../../shared/components/content/AnimatedContent'
import ReadingMorphCard from '../../../shared/components/projectCard/ReadingMorphCard'
import TechText from '../../../shared/components/titles/TechText/TechText'
import { projectEntries } from './projectEntries'
import './css/projects.css'

function PortfolioProjects() {
	return (
		<section id="projetos" className="portfolio-projects" aria-labelledby="projetos-titulo">
			<div className="portfolio-projects__layout">
				<h2 id="projetos-titulo" className="sr-only">Projetos</h2>
				<div className="portfolio-projects__title" aria-hidden="true">
					<TechText
						text="Projetos"
						align="left"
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

				<ul className="portfolio-projects__grid" role="list">
					{projectEntries.map(({ id, title, category, description, technologies, images, link, versions }) => (
						<li key={id}>
							<AnimatedContent className="portfolio-projects__reveal" distance={18} duration={0.55}>
								<ReadingMorphCard
									variant="project"
									title={title}
									author={category}
									synopsis={description}
									technologies={technologies}
									versions={versions}
									stats={[]}
									scenes={images}
									width="100%"
									height="clamp(25rem, 34vw, 29rem)"
									href={link?.href}
									resumeLabel={link?.label}
								/>
							</AnimatedContent>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}

export default PortfolioProjects
