import PortfolioCardSection from '../../../shared/components/portfolioCardSection/PortfolioCardSection'
import { publicationEntries } from './publicationEntries'

export default function PortfolioPublications() {
	return <PortfolioCardSection id="publicacoes" title="Publicações" entries={publicationEntries} variant="publication" />
}
