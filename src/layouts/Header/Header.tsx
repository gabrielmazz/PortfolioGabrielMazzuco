// Importação da imagem do logotipo pequeno em preto
import smallLogoBlack from '../../assets/logo/smallLogoBlack.png'

// Importação dos arquivos CSS específicos para o componente Header
import './css/header.css'
import './css/structureBar.css'
import './css/brand.css'
import './css/identity.css'
import './css/navigation.css'
import './css/signature.css'

// Definição dos links de navegação do cabeçalho, labels e hrefs correspondentes
const navigationLinks = [
	{ label: 'SOBRE', href: '#sobre' },
	{ label: 'TRAJETÓRIA', href: '#trajetoria' },
	{ label: 'PROJETOS', href: '#projetos' },
	{ label: 'PUBLICAÇÕES', href: '#publicacoes' },
	{ label: 'CONTATO', href: '#contato' },
]

function HeaderPortfolio() {
	return (
		<header className="portfolio-header">
			<div className="portfolio-header__inner">

				{/* Marca e identificação */}
				<div className="portfolio-header__brand-identity">
					<span className="portfolio-header__signature-mark portfolio-header__signature-mark--left" aria-hidden="true">
						<span className="portfolio-header__signature-line" />
						<span className="portfolio-header__signature-dot" />
					</span>

					<a className="portfolio-header__brand" href="#inicio" aria-label="Início — Gabriel Mazzuco">
						<img src={smallLogoBlack} alt="" />
					</a>

					<div className="portfolio-header__identity">
						<span>PORTFÓLIO DIGITAL</span>
						<strong>GABRIEL MAZZUCO</strong>
					</div>
				</div>

				{/* Navegação principal, botões de redirecionamento */}
				<nav className="portfolio-header__navigation" aria-label="Navegação principal">
					{navigationLinks.map(({ label, href }) => (
						<a key={href} href={href}>
							{label}
						</a>
					))}
				</nav>
				
				{/* Assinatura do portfólio */}
				<div className="portfolio-header__signature" aria-hidden="true">
					<span className="portfolio-header__signature-mark portfolio-header__signature-mark--right">
						<span className="portfolio-header__signature-line" />
						<span className="portfolio-header__signature-dot" />
					</span>
				</div>
			</div>
		</header>
	)
}

export default HeaderPortfolio
