import perfilImage from '../../assets/perfil/perfilImage.jpeg'
import AnimatedContent from '../../shared/components/content/AnimatedContent'
import ProfileCard from '../../shared/components/profileCard/ProfileCard'

const facts = [
  { label: 'Localização', value: 'Cascavel - PR' },
  { label: 'Experiência', value: '7+ anos' },
  {
    label: 'Data de nascimento',
    value: <time dateTime="2000-08-01">01 de agosto de 2000</time>,
  },
]

function PortfolioAbout() {
  return (
    <section id="sobre" className="portfolio-about" aria-labelledby="sobre-titulo">
      <AnimatedContent
        className="portfolio-about__layout"
        distance={18}
        duration={0.28}
        ease="power1.out"
        stagger={0.28}
        threshold={0.15}
        scrub="in-view"
      >
        <div className="portfolio-about__portrait">
          <ProfileCard
            avatarUrl={perfilImage}
            name="Gabriel Mazzuco"
            title=""
            theme="light"
            radius={0}
            showUserInfo={false}
            intro={false}
          />
        </div>

        <div className="portfolio-about__bio">
          <h2 id="sobre-titulo">Sobre mim</h2>
          <p>
            Sou Gabriel Mazzuco, desenvolvedor de software Full Stack. Trabalho do
            front-end ao back-end, conectando o que as pessoas veem na tela à
            lógica que faz o software funcionar. Gosto de transformar problemas
            do dia a dia em produtos digitais simples de usar.
          </p>
        </div>

        {facts.map(({ label, value }) => (
          <dl className="portfolio-about__fact" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </dl>
        ))}
      </AnimatedContent>
    </section>
  )
}

export default PortfolioAbout
