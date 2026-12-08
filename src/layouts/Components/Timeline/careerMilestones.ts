import timeline2021Image1 from '../../../assets/timeline/2021/2021-1.jpeg'
import timeline2021Image2 from '../../../assets/timeline/2021/2021-2.jpeg'
import timeline2022Image1 from '../../../assets/timeline/2022/2022-1.jpeg'
import timeline2022Image2 from '../../../assets/timeline/2022/2022-2.jpeg'
import timeline2023Image1 from '../../../assets/timeline/2023/2023-1.jpeg'
import timeline2024Image1 from '../../../assets/timeline/2024/2023-1.jpeg'
import timeline2024Image3 from '../../../assets/timeline/2024/2023-3.jpeg'
import timeline2024InternshipImage1 from '../../../assets/timeline/2024-2/2024-2-1.jpg'
import timeline2024InternshipImage2 from '../../../assets/timeline/2024-2/2024-2-2.jpg'
import aliareLogo from '../../../assets/timeline/2024-2/2024-2-3.png'
import timeline2025Image1 from '../../../assets/timeline/2025-2/2025-1.jpeg'
import timeline2025Image2 from '../../../assets/timeline/2025-2/2025-2.jpeg'

type CareerMilestoneImage = {
	src: string
	alt: string
	caption?: string
}

export type CareerMilestone = {
	date: string
	title: string
	organization: string
	description: string
	modalDetails?: readonly string[]
	images?: readonly CareerMilestoneImage[]
	current?: boolean
}

export const careerMilestones: readonly CareerMilestone[] = [
	{
		date: '2019-02',
		title: 'Início da graduação',
		organization: 'Unioeste',
		description: 'Iniciei o bacharelado em Ciência da Computação na Unioeste e dei meus primeiros passos na área de tecnologia.',
		modalDetails: [
			'Em fevereiro de 2019, comecei a graduação em Ciência da Computação na Universidade Estadual do Oeste do Paraná (Unioeste). O curso foi meu primeiro contato aprofundado com programação, lógica e fundamentos da computação. Ao longo dos semestres, ampliei minha visão sobre a área e construí a base que orientaria meus próximos passos acadêmicos e profissionais.',
		],
		images: [
			{
				src: 'https://www2.uepg.br/apiesp/wp-content/uploads/sites/260/2022/12/unioeste.jpg',
				alt: 'Campus da Universidade Estadual do Oeste do Paraná',
				caption: 'UNIOESTE'
			},
			{
				src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGHY-7skqTeWXDre7oTf2aF9yHHg2w3ysbCZfn7ZRYMC7z5-s_Fnnjkdq&s=10',
				alt: 'Prédio da Unioeste',
				caption: 'UNIOESTE'
			},
		],
	},
	{
		date: '2021-03',
		title: 'Professor de Informática para adolescentes',
		organization: 'Unioeste',
		description: 'Comecei a ensinar informática a adolescentes de Cascavel em um projeto de extensão que utilizava software livre.',
		modalDetails: [
			'Em 2021, participei de um projeto de extensão da Unioeste voltado a adolescentes de Cascavel. Nas aulas de informática, trabalhei com ferramentas de software livre e aprendi a traduzir conceitos técnicos em atividades acessíveis. A experiência tornou o ensino e a inclusão digital parte da minha trajetória em computação.',
		],
		images: [
			{
				src: timeline2021Image1,
				alt: 'Estudantes acompanham uma atividade de informática em sala de aula',
				caption: 'Informática como ferramenta de aprendizado e inclusão digital.',
			},
			{
				src: timeline2021Image2,
				alt: 'Laboratório de informática utilizado nas atividades de extensão',
				caption: 'Espaço usado nas aulas práticas do projeto.',
			},
		],
	},
	{
		date: '2022-04',
		title: 'Professor de Informática para cuidadores de idosos e adultos',
		organization: 'Unioeste',
		description: 'Ministrei aulas de informática para cuidadores de idosos e adultos em Cascavel, aproximando a tecnologia do cotidiano do cuidado.',
		modalDetails: [
			'Na Unioeste, ministrei aulas de informática para cuidadores de idosos e adultos em Cascavel. O projeto levou a aprendizagem digital a pessoas cuja rotina profissional é dedicada ao cuidado. A experiência reforçou a importância de explicar a tecnologia com clareza e respeitar diferentes ritmos de aprendizagem.',
		],
		images: [
			{
				src: timeline2022Image1,
				alt: 'Participantes reunidos durante uma atividade de extensão da Unioeste',
				caption: 'Encontro com participantes das atividades de informática.',
			},
			{
				src: timeline2022Image2,
				alt: 'Participantes em atividade prática no laboratório de informática',
				caption: 'Atividade prática de informática no laboratório da Unioeste.',
			},
		],
	},
	{
		date: '2023-08',
		title: 'Professor de Informática para adolescentes das periferias',
		organization: 'Unioeste',
		description: 'Participei de um programa de extensão que conectava informática a ações de saúde, meio ambiente e cultura para adolescentes de Cascavel.',
		modalDetails: [
			'Atuei com adolescentes de regiões periféricas de Cascavel em uma iniciativa da Unioeste voltada à formação integral. A tecnologia era uma das frentes do trabalho, em diálogo com saúde, meio ambiente e cultura. O projeto mostrou como o ensino de informática pode abrir espaço para participação, expressão e novas possibilidades.',
		],
		images: [
			{
				src: timeline2023Image1,
				alt: 'Participantes em atividade prática no laboratório de informática',
				caption: 'Aulas práticas realizadas no laboratório da Unioeste.',
			},
		],
	},
	{
		date: '2024-04',
		title: 'Apresentação de projeto de extensão',
		organization: 'Unioeste',
		description: 'Participei da apresentação de um trabalho sobre informática com software livre desenvolvido junto à Cooperativa de Saúde de Cascavel.',
		modalDetails: [
			'Participei da apresentação do trabalho “Noções Básicas de Informática utilizando Software Livre: ações desenvolvidas junto à Cooperativa de Saúde de Cascavel” no XXIII Seminário de Extensão da Unioeste e no 3º SIEPEX. O relato compartilhou a experiência de aproximar o ensino de informática das necessidades da comunidade e destacou a troca entre universidade e sociedade. O evento aconteceu em abril de 2024, em Foz do Iguaçu.',
		],
		images: [
			{
				src: timeline2024Image1,
				alt: 'Apresentação do trabalho sobre informática básica com software livre no XXIII SEU e 3º SIEPEX',
				caption: 'Apresentação do projeto de extensão na Unioeste.',
			},
			{
				src: timeline2024Image3,
				alt: 'Participantes acompanham uma aula prática em laboratório de informática',
				caption: 'Aprendizado prático com ferramentas de informática.',
			},
		],
	},
	{
		date: '2024-09',
		title: 'Estágio em desenvolvimento',
		organization: 'Aliare',
		description: 'Entrei na Aliare como estagiário de desenvolvimento enquanto cursava Ciência da Computação.',
		modalDetails: [
			'Em setembro de 2024, iniciei meu estágio em desenvolvimento de software na Aliare. Foi minha primeira experiência profissional dedicada à área, aproximando os fundamentos da graduação dos desafios de uma equipe de desenvolvimento. Em março de 2025, passei a atuar em tempo integral como assistente.',
		],
		images: [
			{
				src: timeline2024InternshipImage1,
				alt: 'Reunião remota de onboarding com a equipe da Aliare',
				caption: 'Integração com a equipe durante o onboarding.',
			},
			{
				src: timeline2024InternshipImage2,
				alt: 'Registro com colegas da equipe da Aliare',
				caption: 'Convivência e colaboração no ambiente de trabalho.',
			},
			{
				src: aliareLogo,
				alt: 'Logotipo da Aliare',
				caption: 'Aliare.',
			},
		],
	},
	{
		date: '2025-03',
		title: 'Assistente de desenvolvimento de software',
		organization: 'Aliare',
		description: 'Passei a atuar em tempo integral na Aliare como assistente de desenvolvimento de software.',
		modalDetails: [
			'Após o estágio, assumi a posição de assistente e passei a trabalhar em tempo integral. Essa mudança marcou uma nova etapa de responsabilidade no desenvolvimento de software e consolidou minha atuação profissional enquanto eu concluía a graduação.',
		],
		images: [
			{
				src: aliareLogo,
				alt: 'Logotipo da Aliare',
				caption: 'Aliare.',
			},
		],
	},
	{
		date: '2025-05',
		title: 'Conclusão do bacharelado',
		organization: 'Unioeste',
		description: 'Concluí o bacharelado em Ciência da Computação na Unioeste, após mais de seis anos de formação.',
		modalDetails: [
			'Concluí o bacharelado em Ciência da Computação em maio de 2025, após ingressar em fevereiro de 2019. Cheguei à reta final do curso já trabalhando em tempo integral na Aliare. O encerramento da graduação reuniu a base acadêmica construída na Unioeste e a prática que eu vinha desenvolvendo no mercado.',
		],
		images: [
			{
				src: timeline2025Image1,
				alt: 'Gabriel na formatura em Ciência da Computação ao lado de familiares',
				caption: 'Celebração da conclusão do bacharelado.',
			},
			{
				src: timeline2025Image2,
				alt: 'Turma de formandos de Ciência da Computação reunida na cerimônia',
				caption: 'Colegas reunidos para celebrar a graduação.',
			},
		],
	},
	{
		date: '2026-09',
		title: 'Analista de desenvolvimento',
		organization: 'Aliare',
		description: 'Assumi o cargo de analista de desenvolvimento na Aliare e sigo contribuindo para a criação e evolução de software.',
		modalDetails: [
			'Depois de iniciar na Aliare como estagiário e seguir como assistente, assumi o cargo de analista de desenvolvimento em setembro de 2026. Essa etapa dá continuidade ao meu crescimento na equipe e à trajetória que começou com a graduação e as experiências de extensão.',
		],
		images: [
			{
				src: aliareLogo,
				alt: 'Logotipo da Aliare',
				caption: 'Aliare.',
			},
		],
		current: true,
	},
]
