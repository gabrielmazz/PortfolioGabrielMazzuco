import PortfolioCardSection from '../../../shared/components/portfolioCardSection/PortfolioCardSection'
import { projectEntries } from './projectEntries'

const projectCards = projectEntries.map(({ id, title, category, description, technologies, images, link, versions }) => ({
	id,
	title,
	author: category,
	synopsis: description,
	technologies,
	versions,
	scenes: images,
	href: link?.href,
	resumeLabel: link?.label,
}))

export default function PortfolioProjects() {
	return <PortfolioCardSection id="projetos" title="Projetos" entries={projectCards} variant="project" />
}
