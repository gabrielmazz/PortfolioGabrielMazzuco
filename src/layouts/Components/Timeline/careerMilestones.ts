type CareerMilestoneImage = {
	/** Asset importado do projeto ou URL pública direta do arquivo de imagem. */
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
		description: 'Comecei o bacharelado em Ciência da Computação em Cascavel.',
		modalDetails: [
			'Iniciei minha graduação em Ciência da Computação na Universidade Estadual do Oeste do Paraná (UNIOESTE), marcando meu primeiro contato com o universo da programação, do desenvolvimento de software e do gerenciamento de sistemas. Ingressei no curso com pouco conhecimento sobre a área e uma percepção ainda limitada do que a computação representava. Ao longo da graduação, fui descobrindo a complexidade e as inúmeras possibilidades da tecnologia, desenvolvendo conhecimentos técnicos, aprimorando meu raciocínio lógico e compreendendo como transformar ideias em soluções reais por meio do software. Essa experiência foi o ponto de partida da minha trajetória profissional e da construção da minha identidade como desenvolvedor.'
		],
		images: [
			{
				src: 'https://www2.uepg.br/apiesp/wp-content/uploads/sites/260/2022/12/unioeste.jpg',
				alt: 'Imagem da Unioeste',
			},
			{
				src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGHY-7skqTeWXDre7oTf2aF9yHHg2w3ysbCZfn7ZRYMC7z5-s_Fnnjkdq&s=10',
				alt: 'Imagem da Unioeste 2'
			}
		],
	},
	{
		date: '2021-03',
		title: 'Professor de Informática para adolescentes',
		organization: 'Unioeste',
		description: 'Dei aulas de informática para adolescentes de Cascavel em um projeto de extensão com software livre.',
	},
	{
		date: '2022-04',
		title: 'Professor de Informática para cuidadores de idosos e adultos',
		organization: 'Unioeste',
		description: 'Ministrei aulas de informática para cuidadores de idosos e adultos em Cascavel',
	},
	{
		date: '2022-08',
		title: 'Professor de Informática para adolescentes das periferias',
		organization: 'Unioeste',
		description: 'Participei de um projeto para adolescentes das periferias de Cascavel que reunia saúde, meio ambiente, cultura e tecnologia.',
	},
	{
		date: '2024-09',
		title: 'Estágio em desenvolvimento',
		organization: 'Aliare',
		description: 'Entrei na Aliare como estagiário de desenvolvimento de software.',
		modalDetails: [
			'Comecei o estágio durante o bacharelado. Em março de 2025, passei a atuar em tempo integral na equipe de desenvolvimento.',
		],
	},
	{
		date: '2025-03',
		title: 'Assistente de desenvolvimento de software',
		organization: 'Aliare',
		description: 'Passei a atuar em tempo integral como assistente de desenvolvimento de software.',
	},
	{
		date: '2025-05',
		title: 'Conclusão do bacharelado',
		organization: 'Unioeste',
		description: 'Concluí a graduação em Ciência da Computação.',
		modalDetails: [
			'Foram mais de seis anos entre o início do bacharelado, em fevereiro de 2019, e a conclusão, em maio de 2025. Nos últimos meses do curso, eu já trabalhava em tempo integral na Aliare.',
		],
	},
	{
		date: '2026-09',
		title: 'Analista de desenvolvimento',
		organization: 'Aliare',
		description: 'Assumi o cargo de analista e sigo trabalhando com desenvolvimento de software.',
		modalDetails: [
			'Cheguei ao cargo de analista após passar pelo estágio e pela função de assistente de desenvolvimento na Aliare.',
		],
		current: true,
	},
]
