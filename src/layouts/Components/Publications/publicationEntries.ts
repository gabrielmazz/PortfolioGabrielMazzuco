import tccCover from '../../../assets/publication/tcc.png'
import { tccDocument } from './tccDocument'
import type { PortfolioCardEntry } from '../../../shared/components/portfolioCardSection/PortfolioCardSection'

export const publicationEntries: PortfolioCardEntry[] = [
	{
		id: 'dinamicas-digitais',
		title: 'TCC - Dinâmicas Digitais: Uma Análise Descritiva dos Impactos Sociais dos Jogos Eletrônicos na Sociedade Contemporânea',
		shortTitle: 'TCC - Dinâmicas Digitais',
		author: 'TCC em Ciência da Computação · Unioeste',
		synopsis: 'A indústria dos videogames é reconhecida como a maior no setor de entretenimento, devido ao grande número de adeptos e ao significativo montante financeiro envolvido. '
			+ 'Esse fato não apenas demonstra a viabilidade do mercado de jogos eletrônicos, mas também ressalta a necessidade de compreender adequadamente o meio para contribuir com a formação profissional. '
			+ 'Neste trabalho, buscou-se entender os motivos pelos quais as pessoas apreciam jogar videogames, explorando desde a busca por escapismo até a diversão, a competitividade e outros possíveis fatores. '
			+ 'O objetivo principal foi analisar esse fenômeno por meio da aplicação de um questionário, que permitiu a mensuração e inferência de informações relevantes. '
			+ 'Além disso, foram empregados métodos de análise que incluem estatísticas descritivas e técnicas de Aprendizado de Máquina, para obter uma compreensão mais aprofundada dos dados coletados. '
			+ 'Foram coletadas 183 respostas ao questionário, quantidade considerada satisfatória.',
		technologies: [
			{ id: 'survey', label: 'Questionário' },
			{ id: 'descriptive-statistics', label: 'Estatística descritiva' },
			{ id: 'machine-learning', label: 'Aprendizado de máquina' },
			{ id: 'person', label: 'Aprendizado de máquina' },
			{ id: 'vsbasic', label: 'VS Basic' },
			{ id: 'excel', label: 'Excel' },
			{ id: 'slides', label: 'Slides' },
			{ id: 'data-base', label: 'Database' },
			{ id: 'jogos', label: 'Jogos' },
		],
		stats: [
			{ value: 'Gabriel Alves Mazzuco', label: 'Autor' },
			{ value: 'André Luiz Brun', label: 'Orientador' },
			{ value: '183', label: 'Participantes' },
		],
		scenes: [
			{ src: tccCover, alt: 'Capa do TCC Dinâmicas Digitais' }
		],
		href: tccCover,
		resumeLabel: 'Ver capa',
		documentAction: {
			label: 'Ler publicação',
			document: tccDocument,
			highlight: {
				page: 8,
				quote: 'A indústria dos videogames é reconhecida como a maior no setor de entretenimento',
			},
		},
	},
]
