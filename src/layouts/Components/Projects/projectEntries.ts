import contagemResult from '../../../assets/projects/algorithms/contagem-result.jpg'
import intensidadeResult from '../../../assets/projects/algorithms/intensidade-result.jpg'
import watershedResult from '../../../assets/projects/algorithms/watershed-result.png'
import marrResult from '../../../assets/projects/algorithms/marr-result.png'
import boxResult from '../../../assets/projects/algorithms/box-result.png'
import otsuResult from '../../../assets/projects/algorithms/otsu-result.png'
import freemanResult from '../../../assets/projects/algorithms/freeman-result.png'
import desktopResult from '../../../assets/projects/algorithms/desktop-result.png'
// Importação da imagens do Aliare Engine
import aliareEngineLogo from '../../../assets/projects/aliareEngine/aliareEngineLogoPng.png'

// Importação do software render em Scratch
import scratchRenderImage from '../../../assets/projects/softwareRenderScratch/objectPlotScratch.png'
import scratchRenderImage2 from '../../../assets/projects/softwareRenderScratch/objectPlotScratch2.png'
import scratchRenderImage3 from '../../../assets/projects/softwareRenderScratch/objectPlotScratch3.png'
import scratchRenderImage4 from '../../../assets/projects/softwareRenderScratch/objectPlotScratch4.png'
import cannyResult from '../../../assets/projects/algorithms/canny-result.png'

// Importação do projeto Pratify
import pratifyImage from '../../../assets/projects/pratify/logoPratify.png'

// Importação do projeto Anime Database
import animeDatabaseImage from '../../../assets/projects/animeDatabase/animeDatabase.png'
import animeDatabaseImage2 from '../../../assets/projects/animeDatabase/animeDatabase2.png'

// Importação do projeto Geo-Ops
import geoOpsImage from '../../../assets/projects/geoOps/geoOps.png'
import geoOpsImage2 from '../../../assets/projects/geoOps/geoOps2.png'
import geoOpsImage3 from '../../../assets/projects/geoOps/geoOps3.png'

// Imagens dos novos repositórios
import fileSystemImage from '../../../assets/projects/repository-previews/sistema-de-arquivos.png'
import loveLanguageImage from '../../../assets/projects/repository-previews/linguagem-do-amor.png'
import fuzzyComputerImage from '../../../assets/projects/repository-previews/sistema-fuzzy.png'
import tabuSearchImage from '../../../assets/projects/repository-previews/caixeiro-viajante.png'
import tabuGraphImage from '../../../assets/projects/repository-previews/caixeiro-viajante-grafo.png'
import fillPolyImage from '../../../assets/projects/repository-previews/fill-poly.png'
import fillPolyVerticesImage from '../../../assets/projects/repository-previews/fill-poly-vertices.png'
import binaryGeneticImage from '../../../assets/projects/repository-previews/algoritmo-genetico-binario.png'
import fat16ReaderImage from '../../../assets/projects/repository-previews/fat16.png'
import numericalMethodsImage from '../../../assets/projects/repository-previews/metodos-numericos.png'
import trapezoidImage from '../../../assets/projects/repository-previews/regra-do-trapezio.png'
import lagrangeImage from '../../../assets/projects/repository-previews/interpolacao-lagrange.png'
import newtonInterpolationImage from '../../../assets/projects/repository-previews/interpolacao-newton.png'
import matrixCacheImage from '../../../assets/projects/repository-previews/memoria-cache.png'
import parallelFibonacciImage from '../../../assets/projects/repository-previews/fibonacci-paralelizado.png'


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

	// Projeto do Software Render
	{
		id: 'software-render-scratch',
		title: 'Software Render',
		category: 'Renderização 3D e wireframe',
		description: 'Trabalho de Computação Gráfica na UNIOESTE sobre renderização de polígonos 3D. O programa permite desenhar um perfil em 2D e girá-lo em torno de um eixo para gerar e visualizar um modelo 3D em wireframe.',
		technologies: [
			{ id: 'python', label: 'Python' },
			{ id: 'computer-graphics', label: 'Computação Gráfica' },
			{ id: 'rendering-3d', label: 'Renderização 3D' },
		],
		images: [],
		versions: [
			{
				id: 'desktop',
				title: 'Software Render em Tkinter',
				author: 'Renderização 3D e wireframe',
				synopsis: 'Aplicativo em Python e Tkinter para criar sólidos por revolução de um perfil 2D e visualizá-los em wireframe.',
				technologies: [
					{ id: 'python', label: 'Python' },
					{ id: 'tkinter', label: 'Tkinter' },
					{ id: 'shell', label: 'Shell Script' }
				],
				scenes: [{ src: desktopResult, alt: 'Ambiente 3D do Software Render desktop' }],
				link: { href: 'https://github.com/gabrielmazz/software-render', label: 'Ver código' },
			},
			{
				id: 'scratch',
				title: 'Software Render em Scratch',
				author: 'Renderização 3D e wireframe',
				synopsis: 'Primeira versão do renderizador, com visualização em wireframe e importação de modelos OBJ.',
				technologies: [{ id: 'scratch', label: 'Scratch' }, { id: 'python', label: 'Python' }, { id: 'pygame', label: 'Pygame' }],
				scenes: [
					{ src: scratchRenderImage, alt: 'Exemplo de renderização 3D em Scratch' },
					{ src: scratchRenderImage2, alt: 'Outro exemplo de renderização 3D em Scratch' },
					{ src: scratchRenderImage3, alt: 'Mais um exemplo de renderização 3D em Scratch' },
					{ src: scratchRenderImage4, alt: 'Exemplo final de renderização 3D em Scratch' }
				],
				link: { href: 'https://github.com/gabrielmazz/software-render-Scratch-', label: 'Ver código' },
			},
		],
	},

	// Projetos de algoritmos para manipulação de imagens
	{
		id: 'algoritmos-python',
		title: 'Algoritmos para manipulação de imagens',
		category: 'Processamento de imagens com diferentes algoritmos de detecção de bordas, segmentação e contagem de objetos',
		description: 'Coleção de implementações em Python para detecção de bordas, segmentação de imagens, contagem de objetos e multiplicação de números e matrizes.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [],
		versions: ([
			['Algoritmo-da-Cadeia-de-Freeman', 'Cadeia de Freeman', 'Codifica o contorno de objetos pela sequência de direções entre pixels vizinhos.', freemanResult],
			['Algoritmo-de-Otsu', 'Otsu', 'Calcula um limiar automático para separar regiões claras e escuras de uma imagem.', otsuResult],
			['Algoritmo-de-Canny', 'Canny', 'Detecta bordas usando suavização, gradientes e limiares de intensidade.', cannyResult],
			['Algoritmo-Filtro-Box', 'Filtro Box', 'Suaviza a imagem substituindo cada pixel pela média de sua vizinhança.', boxResult],
			['Algoritmo-de-Marr-Hildreth', 'Marr–Hildreth', 'Detecta bordas a partir de cruzamentos por zero do Laplaciano da imagem suavizada.', marrResult],
			['Algoritmo-Contar-Objeto', 'Contagem de objetos', 'Identifica regiões da imagem para contar os objetos presentes.', contagemResult],
			['Algoritmo-de-Watershed', 'Watershed', 'Segmenta a imagem em regiões usando o princípio das bacias hidrográficas.', watershedResult],
			['Algoritmo-de-Intensidade', 'Intensidade', 'Processa os valores de intensidade dos pixels de uma imagem.', intensidadeResult],
			['Algoritmo-de-Strassen', 'Strassen', 'Multiplica matrizes usando divisão e conquista para reduzir as multiplicações entre blocos.', null],
			['Algoritmo-de-Karatsuba', 'Karatsuba', 'Multiplica inteiros por divisão e conquista para reduzir o número de multiplicações.', null],
		] as const).map(([id, title, synopsis, image], index): ProjectVersion => ({
			id,
			title,
			author: index < 8 ? 'Processamento de imagens' : 'Algoritmos de multiplicação',
			synopsis,
			technologies: [{ id: 'python', label: 'Python' }],
			scenes: image ? [{ src: image, alt: 'Resultado do algoritmo de ' + title }] : [],
			link: { href: `https://github.com/gabrielmazz/${id}`, label: 'Ver código' },
		})),
	},

	// Projeto Pratify
	{
		id: 'pratify',
		title: 'Pratify',
		category: 'Aplicativo de criação de cardápios para nutricionistas',
		description: 'O Pratify é um aplicativo desenvolvido para auxiliar nutricionistas na criação de cardápios personalizados para seus pacientes. Com uma interface intuitiva e recursos avançados, o aplicativo permite que os profissionais de nutrição selecionem alimentos, ajustem porções e criem planos alimentares de forma eficiente e prática.',
		technologies: [
			{ id: 'react-native', label: 'React Native' },
			{ id: 'typescript', label: 'TypeScript' },
			{ id: 'javascript', label: 'JavaScript' },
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
			{ id: 'python', label: 'Python' },
			{ id: 'sql', label: 'SQL' },
			{ id: 'docker', label: 'Docker' },
			{ id: 'shell', label: 'Shell Script' },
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

	// Projeto Geo-Ops
	{
		id: 'geo-ops',
		title: 'Geo-Ops',
		category: 'Sistema de GPS dinâmico',
		description: 'O Geo-Ops é um sistema de GPS dinâmico desenvolvido para fornecer informações como um GPS em tempo real, com funcionalidades de poder selecionar rotas e visualizar sua trajetória, podendo selecionar vários pontos e o mapa se adapta entre eles para definir a melhor rota para se usar. O Geo-Ops foi uma iniciativa de projeto do PDI dentro da empresa Siagri Aliare ',
		technologies: [
			{ id: 'vue', label: 'Vue' },
			{ id: 'vite', label: 'Vite' },
			{ id: 'leaflet', label: 'Leaflet' },
			{ id: 'tailwind', label: 'Tailwind' },
			{ id: 'java', label: 'Java' },
			{ id: 'spring-boot', label: 'Spring Boot' },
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

	{
		id: 'file-system',
		title: 'Sistema de arquivos',
		category: 'Sistemas operacionais',
		description: 'Implementação em C de um sistema de arquivos com operações acessadas por um menu e executadas sobre uma imagem de disco.',
		technologies: [{ id: 'c', label: 'C' }],
		images: [{ src: fileSystemImage, alt: 'Prévia do repositório Sistema de arquivos no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/sistema-de-arquivos',
			label: 'Ver código'
		}
	},
	{
		id: 'love-language-compiler',
		title: 'Linguagem do Amor',
		category: 'Linguagens e compiladores',
		description: 'Criação de uma linguagem de programação com compilador, incluindo analisadores léxico, sintático e semântico.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [{ src: loveLanguageImage, alt: 'Autômato finito usado no compilador da Linguagem do Amor' }],
		link: {
			href: 'https://github.com/gabrielmazz/linguagem-do-amor-compiladores-',
			label: 'Ver código'
		}
	},
	{
		id: 'fuzzy-computer-score',
		title: 'Sistema fuzzy para pontuação de computador',
		category: 'Inteligência artificial e lógica fuzzy',
		description: 'Sistema de inferência fuzzy que combina características de CPU e GPU para estimar uma pontuação para o computador.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [{ src: fuzzyComputerImage, alt: 'Prévia do repositório Sistema Fuzzy no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/Sistema-Fuzzy---Pontuacao-sobre-um-computador',
			label: 'Ver código'
		}
	},
	{
		id: 'tabu-search-tsp',
		title: 'Caixeiro-viajante com busca tabu',
		category: 'Otimização combinatória',
		description: 'Implementação em Python da Busca Tabu para procurar rotas de menor custo no Problema do Caixeiro Viajante.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [
			{ src: tabuSearchImage, alt: 'Saída da busca tabu com os caminhos e custos encontrados' },
			{ src: tabuGraphImage, alt: 'Grafo usado no problema do caixeiro-viajante' },
		],
		link: {
			href: 'https://github.com/gabrielmazz/Problema-do-caixeiro-viajante-com-busca-tabu',
			label: 'Ver código'
		}
	},
	{
		id: 'fill-poly',
		title: 'Fill Poly',
		category: 'Computação gráfica',
		description: 'Aplicativo em Python para preencher polígonos e interpolar cores entre seus vértices, criando um degradê.',
		technologies: [
			{ id: 'python', label: 'Python' },
			{ id: 'computer-graphics', label: 'Computação Gráfica' },
		],
		images: [
			{ src: fillPolyImage, alt: 'Polígono preenchido com interpolação de cores pelo algoritmo Fill Poly' },
			{ src: fillPolyVerticesImage, alt: 'Vértices coloridos usados para preencher um polígono' },
		],
		link: {
			href: 'https://github.com/gabrielmazz/fill-poly-python',
			label: 'Ver código'
		}
	},
	{
		id: 'binary-genetic-algorithm',
		title: 'Algoritmo genético binário',
		category: 'Otimização combinatória',
		description: 'Algoritmo genético com codificação binária, seleção por ranking, cruzamento em dois pontos, mutação por inversão e elitismo.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [{ src: binaryGeneticImage, alt: 'Prévia do repositório Algoritmo Genético Binário no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/algoritmo-genetico-binario',
			label: 'Ver código'
		}
	},
	{
		id: 'fat16-reader',
		title: 'Leitor de sistema de arquivos FAT16',
		category: 'Sistemas operacionais',
		description: 'Programa em C que lê o boot record e o diretório raiz de uma imagem FAT16 e exibe informações sobre setores, arquivos e diretórios.',
		technologies: [{ id: 'c', label: 'C' }],
		images: [{ src: fat16ReaderImage, alt: 'Prévia do repositório Leitor de sistema de arquivos FAT16 no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/Leitor-de-sistema-de-arquivos-FAT16',
			label: 'Ver código'
		}
	},
	{
		id: 'numerical-methods',
		title: 'Métodos numéricos',
		category: 'Integração e interpolação',
		description: 'Implementações para integração pelas regras de Simpson e do Trapézio e interpolação pelos métodos de Lagrange e Newton.',
		technologies: [{ id: 'python', label: 'Python' }],
		images: [{ src: numericalMethodsImage, alt: 'Prévia da implementação da Regra de Simpson no GitHub' }],
		versions: [
			{
				id: 'regra-de-simpson',
				title: 'Regra de Simpson',
				author: 'Integração numérica',
				synopsis: 'Aproxima o valor de uma integral definida usando a regra de Simpson 1/3.',
				technologies: [{ id: 'python', label: 'Python' }],
				scenes: [{ src: numericalMethodsImage, alt: 'Prévia da implementação da Regra de Simpson no GitHub' }],
				link: { href: 'https://github.com/gabrielmazz/regra_de_simpson', label: 'Ver código' },
			},
			{
				id: 'regra-do-trapezio',
				title: 'Regra do Trapézio',
				author: 'Integração numérica',
				synopsis: 'Aproxima o valor de uma integral definida somando áreas de trapézios.',
				technologies: [{ id: 'python', label: 'Python' }],
				scenes: [{ src: trapezoidImage, alt: 'Prévia da implementação da Regra do Trapézio no GitHub' }],
				link: { href: 'https://github.com/gabrielmazz/regra_do_trapezio', label: 'Ver código' },
			},
			{
				id: 'lagrange-polinomio',
				title: 'Interpolação de Lagrange',
				author: 'Interpolação polinomial',
				synopsis: 'Gera um polinômio interpolador de Lagrange a partir de pontos informados.',
				technologies: [{ id: 'python', label: 'Python' }],
				scenes: [{ src: lagrangeImage, alt: 'Prévia da implementação da Interpolação de Lagrange no GitHub' }],
				link: { href: 'https://github.com/gabrielmazz/lagrange_polinomio', label: 'Ver código' },
			},
			{
				id: 'interpolador-newton',
				title: 'Interpolação de Newton',
				author: 'Interpolação polinomial',
				synopsis: 'Gera um polinômio interpolador de Newton a partir de pontos informados.',
				technologies: [{ id: 'python', label: 'Python' }],
				scenes: [{ src: newtonInterpolationImage, alt: 'Prévia da implementação da Interpolação de Newton no GitHub' }],
				link: { href: 'https://github.com/gabrielmazz/interpolador_newton', label: 'Ver código' },
			},
		],
	},
	{
		id: 'matrix-cache',
		title: 'Memória cache e multiplicação de matrizes',
		category: 'Organização e arquitetura de computadores',
		description: 'Programa em C para comparar multiplicações de matrizes, incluindo a versão com a segunda matriz transposta, e observar os efeitos de cache.',
		technologies: [{ id: 'c', label: 'C' }],
		images: [{ src: matrixCacheImage, alt: 'Prévia do repositório Memória Cache e Multiplicação de Matrizes no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/Memoria-CACHE---Multiplicacao-de-Matrizes',
			label: 'Ver código'
		}
	},
	{
		id: 'parallel-fibonacci',
		title: 'Fibonacci recursivo paralelizado',
		category: 'Programação paralela',
		description: 'Implementação recursiva de Fibonacci em C com paralelismo usando diretivas do OpenMP.',
		technologies: [{ id: 'c', label: 'C' }],
		images: [{ src: parallelFibonacciImage, alt: 'Prévia do repositório Fibonacci recursivo paralelizado no GitHub' }],
		link: {
			href: 'https://github.com/gabrielmazz/Fibonnaci-recursivo-paralelizado',
			label: 'Ver código'
		}
	}

]
