
// import desktopResult from '../../../assets/projects/algorithms/desktop-result.png'

// Importação da imagens do Aliare Engine
import aliareEngineLogo from '../../../assets/projects/aliareEngine/aliareEngineLogoPng.png'

// Importação do software render em Scratch
import softwareRenderScratch from '../../../assets/projects/softwareRenderScratch/softwareRenderScratch.png'
import softwareRenderScratch2 from '../../../assets/projects/softwareRenderScratch/softwareRenderScratch2.png'
import softwareRenderScratch3 from '../../../assets/projects/softwareRenderScratch/softwareRenderScratch3.png'
import softwareRenderScratch4 from '../../../assets/projects/softwareRenderScratch/softwareRenderScratch4.png'

// Importação do software render em Tkinter
import softwareRenderTkinter from '../../../assets/projects/softwareRenderTkinter/softwareRenderTkinter.png'
import softwareRenderTkinter2 from '../../../assets/projects/softwareRenderTkinter/softwareRenderTkinter2.png'
import softwareRenderTkinter3 from '../../../assets/projects/softwareRenderTkinter/softwareRenderTkinter3.png'

// Importação do Lumus Finances
import lumusFinancesImage from '../../../assets/projects/lumusFinances/lumus.png'
import lumusFinancesImage2 from '../../../assets/projects/lumusFinances/lumus2.png'

// Importação do projeto Pratify
import pratifyImage from '../../../assets/projects/pratify/logoPratify.png'

// Importação do projeto Anime Database
import animeDatabaseImage from '../../../assets/projects/animeDatabase/animeDatabase.png'
import animeDatabaseImage2 from '../../../assets/projects/animeDatabase/animeDatabase2.png'

// Importação do projeto Geo-Ops
import geoOpsImage from '../../../assets/projects/geoOps/geoOps.png'
import geoOpsImage2 from '../../../assets/projects/geoOps/geoOps2.png'
import geoOpsImage3 from '../../../assets/projects/geoOps/geoOps3.png'

// Importação do projeto de algoritmos para manipulação de imagens
// -> Freeman Chain
import freemanAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/freemanChain/freemanChain.jpeg'
import freemanAlgorithmImage2 from '../../../assets/projects/algorithmsImageProcessing/freemanChain/freemanChain2.jpg'

// -> Otsu
import otsuAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/otsu/otsu.png'
import otsuAlgorithmImage2 from '../../../assets/projects/algorithmsImageProcessing/otsu/otsu2.png'

// -> Canny
import cannyAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/canny/canny.png'

// -> Box filter
import boxFilterAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/boxFilter/boxFilter.jpeg'
import boxFilterAlgorithmImage2 from '../../../assets/projects/algorithmsImageProcessing/boxFilter/boxFilter2.jpeg'

// -> Marr-Hildreth
import marrHildrethAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/marrHildreth/marrHildreth.jpeg'
import marrHildrethAlgorithmImage2 from '../../../assets/projects/algorithmsImageProcessing/marrHildreth/marrHildreth2.jpeg'

// -> Contagem de objetos
import countingAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/countObjects/countObjects.jpg'

// -> Watershed
import watershedAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/watershed/watershed.jpeg'

// -> Intensidade
import intensityAlgorithmImage from '../../../assets/projects/algorithmsImageProcessing/intensity/intensity.jpeg'


// Importação do projeto de algoritmos para manipulação de matrizes
// -> Strassen
import strassenAlgorithmImage from '../../../assets/projects/algorithmsMatrixProcessing/strassen/strassen.jpeg'

// -> Karatsuba
import karatsubaAlgorithmImage from '../../../assets/projects/algorithmsMatrixProcessing/karatsuba/karatsuba.jpeg'

// Importação do Fuzzy Computer Score
import fuzzyAlgorithmImage from '../../../assets/projects/fuzzyComputerScore/fuzzyComputerScore.jpeg'

// Importação do File System
import fileSystemAlgorithmImage from '../../../assets/projects/fileSystem/fileSystem.jpg'

// Importação do Eternal Light
import eternalLightAlgorithmImage from '../../../assets/projects/eternalLight/eternalLight.png'

// Importação do Fill Poly
import fillPolyAlgorithmImage from '../../../assets/projects/fillPoly/fillPoly.png'
import fillPolyAlgorithmImage2 from '../../../assets/projects/fillPoly/fillPoly2.png'


import type { ProjectTechnology } from '../../../shared/components/iconVisualizer/TechnologyIconVisualizer'
import type { ProjectVersion, ReadingScene } from '../../../shared/components/projectCard/ReadingMorphCard'

interface PortfolioProject {
	id: string
	title: string
	category: string
	description: string
	technologies: ProjectTechnology[]
	images: ReadingScene[]
	link?: { href: string; label: string }
	versions?: ProjectVersion[]
}

// Lista de projetos que serão exibidos na seção de portfólio. 
// Cada projeto é representado por uma struct que contém informações 
// como título, categoria, descrição, tecnologias utilizadas, imagens e link 
// para o código ou demonstração do projeto.



// { -> Exemplo de projeto comentado para referência
// 	id: 'portfolio-pessoal',
// 	title: 'Portfólio pessoal',
// 	category: 'Desenvolvimento web',
// 	description: 'Site que apresenta meu trabalho como desenvolvedor, com uma linha do tempo interativa da minha trajetória e uma galeria de projetos.',
// 	technologies: [{ id: 'java', label: 'Java' }],
// 	images: [
// 		{ src: portfolioHome, alt: 'Tela inicial do portfólio de Gabriel Mazzuco' },
// 		{ src: portfolioAbout, alt: 'Seção Sobre mim do portfólio' },
// 	],
// 	link: {
// 		href: 'https://github.com/gabrielmazz/PortfolioGabrielMazzuco',
// 		label: 'Ver código',
// 	},
// },
export const projectEntries: PortfolioProject[] = [

	// Projeto do Aliare Engine
	{
		id: 'aliare-engine',
		title: 'Aliare Engine',
		category: 'IDE para desenvolvimento dentro da Siagri Aliare',
		description: 'O Aliare Engine é um ambiente de desenvolvimento integrado (IDE), construído a partir do FreeMind e adaptado para centralizar, automatizar e otimizar os processos de desenvolvimento de software na Aliare. A plataforma integra funcionalidades como gerenciamento e orquestração de ambientes Docker, análise e resolução de conflitos Git, console SQL, gerenciamento de requisições HTTP/HTTPS, ferramentas de Quality Assurance (QA), visualização e edição de fluxos BPMN, além de automações e geração de recursos para o sistema SIMER. O projeto tem como objetivo simplificar operações complexas, reduzir tarefas repetitivas e aumentar a produtividade das equipes, proporcionando uma experiência de desenvolvimento mais ágil, organizada e eficiente',
		technologies: [
			{ id: 'java', label: 'Java' },
			{ id: 'spring-boot', label: 'Spring Boot' },
			{ id: 'ai', label: 'Inteligência Artificial' },
			{ id: 'http-client', label: 'HttpClient' },
			{ id: 'docker', label: 'Docker' },
			{ id: 'git', label: 'Git' },
			{ id: 'sql', label: 'SQL' },
			{ id: 'bpmn', label: 'BPMN' },
			{ id: 'qa', label: 'QA' },
			{ id: 'automation', label: 'Automação' },
		],
		images: [
			{ src: aliareEngineLogo, alt: 'Logo do Aliare Engine' }
		]
	},

	// Projeto do Lumus Finances
	{
		id: 'lumus-finances',
		title: 'Lumus Finances',
		category: 'Aplicativo de gestão financeira',
		description: 'Aplicativo mobile para gerenciamento de finanças pessoais, com funcionalidades de controle de despesas, receitas e relatórios financeiros, com relacionamento entre usuário e suas transações, permitindo uma visão clara e organizada das finanças, sendo direcionado para um controle mais eficiente e consciente dos gastos e receitas pessoais e compartilhadas.',
		technologies: [
			{ id: 'react-native', label: 'React Native' },
			{ id: 'vite', label: 'Vite' },
			{ id: 'typescript', label: 'TypeScript' },
			{ id: 'javascript', label: 'JavaScript' },
			{ id: 'firebase', label: 'Firebase' },
			{ id: 'tailwind', label: 'Tailwind' },
			{ id: 'ai', label: 'Inteligência Artificial' },
			{ id: 'api', label: 'API' },
		],
		images: [
			{ src: lumusFinancesImage, alt: 'Tela inicial do Lumus Finances' },
			{ src: lumusFinancesImage2, alt: 'Tela de transações do Lumus Finances' },
		],
		link: {
			href: 'https://github.com/gabrielmazz/finances-app',
			label: 'Ver código'
		}
	},

	// Projeto do Software Render
	{
		id: 'software-render',
		title: 'Software Render',
		category: '',
		description: '',
		technologies: [],
		images: [],
		versions: [
			{
				id: 'scratch',
				title: 'Software Render em Scratch',
				author: 'Computação Gráfica',
				synopsis: 'Primeira versão do renderizador, com visualização em wireframe e importação de modelos OBJ. Nesta versão, o programa foi desenvolvido para ser software com interface interativa e dinâmica, permitindo o usuário andar pela cena 3D e visualizar o modelo de diferentes ângulos.',
				technologies: [
					{ id: 'scratch', label: 'Scratch' },
					{ id: 'python', label: 'Python' },
					{ id: 'pygame', label: 'Pygame' },
					{ id: 'mathematics', label: 'Matemática' },
				],
				scenes: [
					{ src: softwareRenderScratch, alt: 'Exemplo de renderização 3D em Scratch' },
					{ src: softwareRenderScratch2, alt: 'Outro exemplo de renderização 3D em Scratch' },
					{ src: softwareRenderScratch3, alt: 'Mais um exemplo de renderização 3D em Scratch' },
					{ src: softwareRenderScratch4, alt: 'Exemplo final de renderização 3D em Scratch' }
				],
				link: { href: 'https://github.com/gabrielmazz/software-render-Scratch-', label: 'Ver código' },
			},
			{
				id: 'desktop',
				title: 'Software Render em Tkinter',
				author: 'Computação Gráfica',
				synopsis: 'Aplicativo em Python e Tkinter para criar sólidos por revolução de um perfil 2D e visualizá-los em wireframe. Esse foi o projeto final da disciplina de Computação Gráfica na UNIOESTE.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'tkinter', label: 'Tkinter' },
					{ id: 'shell', label: 'Shell Script' },
					{ id: 'mathematics', label: 'Matemática' }
				],
				scenes: [
					{ src: softwareRenderTkinter, alt: 'Ambiente 3D do Software Render desktop' },
					{ src: softwareRenderTkinter2, alt: 'Outro ambiente 3D do Software Render desktop' },
					{ src: softwareRenderTkinter3, alt: 'Mais um ambiente 3D do Software Render desktop' }
				],
				link: { href: 'https://github.com/gabrielmazz/software-render', label: 'Ver código' },
			},
		],
	},

	// Projeto Pratify
	{
		id: 'pratify',
		title: 'Pratify',
		category: 'Aplicativo de criação de cardápios para nutricionistas',
		description: 'O Pratify é um aplicativo desenvolvido para auxiliar nutricionistas na criação de cardápios personalizados para seus pacientes. Com uma interface intuitiva e recursos avançados, o aplicativo permite que os profissionais de nutrição selecionem alimentos, ajustem porções e criem planos alimentares de forma eficiente e prática.',
		technologies: [
			{ id: 'react-native', label: 'React Native' },
			{ id: 'vite', label: 'Vite' },
			{ id: 'typescript', label: 'TypeScript' },
			{ id: 'javascript', label: 'JavaScript' },
			{ id: 'tailwind', label: 'Tailwind' },
			{ id: 'ai', label: 'Inteligência Artificial' },
			{ id: 'csharp', label: 'C#' },
			{ id: 'docker', label: 'Docker' },
			{ id: 'shell', label: 'Shell Script' },
		],
		images: [
			{ src: pratifyImage, alt: 'Logo do Pratify' }
		],
		link: {
			href: 'https://github.com/gabrielmazz/Pratify',
			label: 'Ver código'
		}
	},

	// Projeto Anime Database
	{
		id: 'anime-database',
		title: 'Anime Database',
		category: 'Base de dados de animes',
		description: 'O Anime Database é um projeto desenvolvido para criar uma base de dados completa sobre animes, incluindo informações sobre personagens, episódios, estúdios e mais. O objetivo do projeto é fornecer uma referência abrangente para fãs de animes e desenvolvedores que desejam criar aplicativos relacionados a essa cultura.',
		technologies: [
			{ id: 'react-native', label: 'React Native' },
			{ id: 'vite', label: 'Vite' },
			{ id: 'typescript', label: 'TypeScript' },
			{ id: 'tailwind', label: 'Tailwind' },
			{ id: 'ai', label: 'Inteligência Artificial' },
			{ id: 'api', label: 'API' },
		],
		images: [
			{ src: animeDatabaseImage, alt: 'Wallpaper do Anime Database' },
			{ src: animeDatabaseImage2, alt: 'Outro wallpaper do Anime Database' }
		],
		link: {
			href: 'https://github.com/gabrielmazz/anime-database',
			label: 'Ver código'
		}
	},

	// Projeto do Eternal Light - RPG de mesa
	{
		id: 'eternal-light',
		title: 'Eternal Light - RPG de mesa',
		category: 'Inteligência Artificial',
		description: 'Este programa tem como objetivo simular um RPG de Mesa, como o Roll20 e o Dnd 5e, utilizando técnicas de inteligência artificial com máquina de estado.',
		technologies: [
			{ id: 'python', label: 'Python' },
			{ id: 'pygame', label: 'Pygame' },
			{ id: 'ai', label: 'Inteligência Artificial' },
		],
		images: [
			{ src: eternalLightAlgorithmImage, alt: 'Prévia do repositório Sistema de arquivos no GitHub' }
		],
		link: {
			href: 'https://github.com/gabrielmazz/eternal_light-rpg-de-mesa',
			label: 'Ver código'
		}
	},

	// Projeto Geo-Ops
	{
		id: 'geo-ops',
		title: 'Geo-Ops',
		category: 'Sistema de GPS dinâmico',
		description: 'O Geo-Ops é um sistema de GPS dinâmico desenvolvido para fornecer informações como um GPS em tempo real, com funcionalidades de poder selecionar rotas e visualizar sua trajetória, podendo selecionar vários pontos e o mapa se adapta entre eles para definir a melhor rota para se usar. O Geo-Ops foi uma iniciativa de projeto do PDI dentro da empresa Siagri Aliare ',
		technologies: [
			{ id: 'vue', label: 'Vue' },
			{ id: 'vite', label: 'Vite' },
			{ id: 'java', label: 'Java' },
			{ id: 'spring-boot', label: 'Spring Boot' },
			{ id: 'ai', label: 'Inteligência Artificial' },
			{ id: 'leaflet', label: 'Leaflet' },
			{ id: 'tailwind', label: 'Tailwind' },
			{ id: 'api', label: 'API' },
			{ id: 'osmr', label: 'OSMR' },
			{ id: 'openstreetmap', label: 'OpenStreetMap' },
			{ id: 'carto', label: 'CARTO' },
		],
		images: [
			{ src: geoOpsImage, alt: 'Tela inicial do Geo-Ops' },
			{ src: geoOpsImage2, alt: 'Tela de seleção de rotas do Geo-Ops' },
			{ src: geoOpsImage3, alt: 'Tela de visualização de trajetórias do Geo-Ops' }
		],
		link: {
			href: 'https://github.com/gabrielmazz/Geo-Ops/tree/main',
			label: 'Ver código'
		}
	},

	// Algoritmo do Fill Poly
	{
		id: 'fill-poly',
		title: 'Fill Poly',
		category: 'Computação gráfica',
		description: 'Aplicativo em Python para preencher polígonos e interpolar cores entre seus vértices, criando um degradê.',
		technologies: [
			{ id: 'python', label: 'Python' },
			{ id: 'tkinter', label: 'Tkinter' },
			{ id: 'mathematics', label: 'Matemática' },
			{ id: 'computer-graphics', label: 'Computação Gráfica' },
		],
		images: [
			{ src: fillPolyAlgorithmImage, alt: 'Polígono preenchido com interpolação de cores pelo algoritmo Fill Poly' },
			{ src: fillPolyAlgorithmImage2, alt: 'Vértices coloridos usados para preencher um polígono' },
		],
		link: {
			href: 'https://github.com/gabrielmazz/fill-poly-python',
			label: 'Ver código'
		}
	},

	// Projetos de algoritmos para manipulação de imagens
	{
		id: 'algoritmos-python',
		title: 'Algoritmos para manipulação de imagens',
		category: '',
		description: '',
		technologies: [],
		images: [],
		versions: [
			{
				id: 'freeman-chain',
				title: 'Cadeia de Freeman',
				author: 'Processamento de imagens',
				synopsis: 'Codifica o contorno de objetos pela sequência de direções entre pixels vizinhos.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: freemanAlgorithmImage, alt: 'Resultado do algoritmo de Cadeia de Freeman' },
					{ src: freemanAlgorithmImage2, alt: 'Outro resultado do algoritmo de Cadeia de Freeman' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-da-Cadeia-de-Freeman', label: 'Ver código' },
			},

			{
				id: 'otsu',
				title: 'Otsu',
				author: 'Processamento de imagens',
				synopsis: 'Calcula um limiar automático para separar regiões claras e escuras de uma imagem.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: otsuAlgorithmImage, alt: 'Resultado do algoritmo de Otsu' },
					{ src: otsuAlgorithmImage2, alt: 'Outro resultado do algoritmo de Otsu' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-de-Otsu', label: 'Ver código' },
			},

			{
				id: 'canny',
				title: 'Canny',
				author: 'Processamento de imagens',
				synopsis: 'Detecta bordas usando suavização, gradientes e limiares de intensidade.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: cannyAlgorithmImage, alt: 'Resultado do algoritmo de Canny' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-de-Canny', label: 'Ver código' },
			},

			{
				id: 'box-filter',
				title: 'Filtro Box',
				author: 'Processamento de imagens',
				synopsis: 'Suaviza a imagem substituindo cada pixel pela média de sua vizinhança.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: boxFilterAlgorithmImage, alt: 'Resultado do algoritmo de Filtro Box' },
					{ src: boxFilterAlgorithmImage2, alt: 'Outro resultado do algoritmo de Filtro Box' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-Filtro-Box', label: 'Ver código' },
			},

			{
				id: 'marr-hildreth',
				title: 'Marr–Hildreth',
				author: 'Processamento de imagens',
				synopsis: 'Detecta bordas a partir de cruzamentos por zero do Laplaciano da imagem suavizada.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: marrHildrethAlgorithmImage, alt: 'Resultado do algoritmo de Marr–Hildreth' },
					{ src: marrHildrethAlgorithmImage2, alt: 'Outro resultado do algoritmo de Marr–Hildreth' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-de-Marr-Hildreth', label: 'Ver código' },
			},

			{
				id: 'contagem-de-objetos',
				title: 'Contagem de objetos',
				author: 'Processamento de imagens',
				synopsis: 'Identifica regiões da imagem para contar os objetos presentes.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: countingAlgorithmImage, alt: 'Resultado do algoritmo de Contagem de objetos' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-Contar-Objeto', label: 'Ver código' },
			},

			{
				id: 'watershed',
				title: 'Watershed',
				author: 'Processamento de imagens',
				synopsis: 'Segmenta a imagem em regiões usando o princípio das bacias hidrográficas.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: watershedAlgorithmImage, alt: 'Resultado do algoritmo de Watershed' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-Watershed', label: 'Ver código' },
			},

			{
				id: 'intensidade',
				title: 'Intensidade',
				author: 'Processamento de imagens',
				synopsis: 'Processa os valores de intensidade dos pixels de uma imagem.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'image-processing', label: 'Processamento de imagens' },
					{ id: 'computer-graphics', label: 'Computação Gráfica' }
				],
				scenes: [
					{ src: intensityAlgorithmImage, alt: 'Resultado do algoritmo de Intensidade' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-de-Intensidade', label: 'Ver código' },
			},
		]
	},

	// Algoritmos de manipulações de matrizes
	{
		id: 'algoritmos-matrizes',
		title: 'Algoritmos para manipulação de matrizes',
		category: '',
		description: '',
		technologies: [],
		images: [],
		versions: [
			{
				id: 'strassen',
				title: 'Strassen',
				author: 'Projeto de Análise e Algoritmos',
				synopsis: 'Algoritmo para multiplicação de matrizes com complexidade assintótica melhor que o algoritmo padrão.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'mathematics', label: 'Matemática' },
				],
				scenes: [
					{ src: strassenAlgorithmImage, alt: 'Resultado do algoritmo de Strassen' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-Strassen', label: 'Ver código' },
			},

			{
				id: 'karatsuba',
				title: 'Karatsuba',
				author: 'Projeto de Análise e Algoritmos',
				synopsis: 'Algoritmo para multiplicação de números inteiros com complexidade assintótica melhor que o algoritmo padrão.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'mathematics', label: 'Matemática' },
				],
				scenes: [
					{ src: karatsubaAlgorithmImage, alt: 'Resultado do algoritmo de Karatsuba' }
				],
				link: { href: 'https://github.com/gabrielmazz/Algoritmo-Karatsuba', label: 'Ver código' },
			}
		]
	},

	// Algoritmo de Fuzzy Computer Score
	{
		id: 'fuzzy-computer-score',
		title: 'Sistema fuzzy para pontuação de computador',
		category: 'Inteligência artificial e lógica fuzzy',
		description: 'Sistema de inferência fuzzy que combina características de CPU e GPU para estimar uma pontuação para o computador.',
		technologies: [
			{ id: 'python', label: 'Python' },
			{ id: 'ai', label: 'Lógica Fuzzy' },
		],
		images: [
			{ src: fuzzyAlgorithmImage, alt: 'Sistema Fuzzy' }
		],
		link: {
			href: 'https://github.com/gabrielmazz/Sistema-Fuzzy---Pontuacao-sobre-um-computador',
			label: 'Ver código'
		}
	},

	// Algoritmo do Sistema de Arquivos
	{
		id: 'file-system',
		title: 'Sistema de arquivos',
		category: 'Sistemas operacionais',
		description: 'Implementação em C de um sistema de arquivos com operações acessadas por um menu e executadas sobre uma imagem de disco.',
		technologies: [{ id: 'c', label: 'C' }],
		images: [{ src: fileSystemAlgorithmImage, alt: 'Prévia do repositório Sistema de arquivos no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/sistema-de-arquivos',
			label: 'Ver código'
		}
	},

	

]
