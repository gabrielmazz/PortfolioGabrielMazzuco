import { useEffect, useState } from 'react'
import { isEmail, useForm } from '@mantine/form'
import portfolioLogo from '../../../assets/logo/smallLogoBlack.png'
import TechText from '../../../shared/components/titles/TechText/TechText'
import './css/contact.css'

const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const contactTitleLines = ['Uma boa ideia começa', 'com uma conversa.']
const CENTERED_CONTENT_QUERY = '(width <= 64rem)'

type ContactStatus = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'

const statusMessages: Record<ContactStatus, string> = {
	idle: '',
	sending: 'Enviando sua mensagem…',
	sent: 'Mensagem enviada. Obrigado por entrar em contato.',
	error: 'Não foi possível enviar agora. Tente novamente em instantes.',
	unconfigured: 'O envio ainda não está ativado neste portfólio.',
}

function PortfolioContact() {
	const [status, setStatus] = useState<ContactStatus>('idle')
	const [isCenteredContent, setIsCenteredContent] = useState(() =>
		typeof window !== 'undefined' && window.matchMedia(CENTERED_CONTENT_QUERY).matches,
	)
	const titleAlignment = isCenteredContent ? 'center' : 'left'

	useEffect(() => {
		const centeredContent = window.matchMedia(CENTERED_CONTENT_QUERY)
		const updateCenteredContent = () => setIsCenteredContent(centeredContent.matches)

		centeredContent.addEventListener('change', updateCenteredContent)
		return () => centeredContent.removeEventListener('change', updateCenteredContent)
	}, [])

	const form = useForm({
		mode: 'controlled',
		initialValues: {
			name: '',
			email: '',
			subject: '',
			message: '',
		},
		validateInputOnBlur: true,
		onValuesChange: () => setStatus('idle'),
		validate: {
			name: (value) => value.trim().length > 0 ? null : 'Informe seu nome.',
			email: isEmail('Informe um endereço de email válido.'),
			subject: (value) => value.trim().length > 0 ? null : 'Informe o assunto.',
			message: (value) => value.trim().length > 0 ? null : 'Escreva uma mensagem.',
		},
	})

	const { error: nameError, ...nameInputProps } = form.getInputProps('name')
	const { error: emailError, ...emailInputProps } = form.getInputProps('email')
	const { error: subjectError, ...subjectInputProps } = form.getInputProps('subject')
	const { error: messageError, ...messageInputProps } = form.getInputProps('message')

	const handleSubmit = form.onSubmit(async (values) => {
		if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
			setStatus('unconfigured')
			return
		}

		setStatus('sending')

		try {
			const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					service_id: emailJsServiceId,
					template_id: emailJsTemplateId,
					user_id: emailJsPublicKey,
					template_params: {
						name: values.name.trim(),
						email: values.email.trim(),
						subject: values.subject.trim(),
						message: values.message.trim(),
					},
				}),
			})
			if (!response.ok) throw new Error('EmailJS request failed')
			form.reset()
			setStatus('sent')
		} catch {
			setStatus('error')
		}
	})

	return (
		<section className="portfolio-contact" id="contato" aria-labelledby="contato-titulo">
			<div className="portfolio-contact__layout">
				<div className="portfolio-contact__signature">
					<span aria-hidden="true" />
					<img src={portfolioLogo} alt="Gabriel Mazzuco" />
					<span aria-hidden="true" />
				</div>

				<div className="portfolio-contact__intro">
					<h2 id="contato-titulo" aria-label="Uma boa ideia começa com uma conversa.">
						<span className="portfolio-contact__title-visual" aria-hidden="true">
							{contactTitleLines.map(line => (
								<TechText
									key={line}
									text={line}
									className="portfolio-contact__title-line"
									align={titleAlignment}
									fontWeight={600}
									fontSize={150}
									intro="metrics"
									color="#171715"
									accentColor="#908572"
									reveal="letter"
									specks={6}
									labels={false}
									draggable={false}
									clickKick={false}
									sweep={false}
									guides={false}
								/>
							))}
						</span>
					</h2>
					<p className="portfolio-contact__description">
						Conte um pouco sobre o que você está construindo, procurando ou imaginando.
						Vou ler sua mensagem e responder por email.
					</p>
					<p className="portfolio-contact__availability">
						<span aria-hidden="true" />
						Aberto a novos projetos e boas conversas
					</p>
				</div>

				<form className="portfolio-contact__form" onSubmit={handleSubmit}>
					<div className="portfolio-contact__form-heading">
						<span>Nova mensagem</span>
						<span>Para Gabriel Mazzuco</span>
					</div>

					<div className="portfolio-contact__field-grid">
						<label className="portfolio-contact__field">
							<span>Seu nome</span>
							<input
								{...nameInputProps}
								name="name"
								type="text"
								autoComplete="name"
								placeholder="Como posso te chamar?"
								aria-invalid={Boolean(nameError)}
								aria-describedby={nameError ? 'contact-name-error' : undefined}
								maxLength={100}
								required
							/>
							{nameError && <span className="portfolio-contact__field-error" id="contact-name-error">{nameError}</span>}
						</label>
						<label className="portfolio-contact__field">
							<span>Seu email</span>
							<input
								{...emailInputProps}
								name="email"
								type="email"
								autoComplete="email"
								placeholder="voce@exemplo.com"
								aria-invalid={Boolean(emailError)}
								aria-describedby={emailError ? 'contact-email-error' : undefined}
								maxLength={254}
								required
							/>
							{emailError && <span className="portfolio-contact__field-error" id="contact-email-error">{emailError}</span>}
						</label>
					</div>

					<label className="portfolio-contact__field">
						<span>Assunto</span>
						<input
							{...subjectInputProps}
							name="subject"
							type="text"
							placeholder="Sobre o que vamos conversar?"
							aria-invalid={Boolean(subjectError)}
							aria-describedby={subjectError ? 'contact-subject-error' : undefined}
							maxLength={120}
							required
						/>
						{subjectError && <span className="portfolio-contact__field-error" id="contact-subject-error">{subjectError}</span>}
					</label>

					<label className="portfolio-contact__field portfolio-contact__field--message">
						<span>Mensagem</span>
						<textarea
							{...messageInputProps}
							name="message"
							rows={5}
							placeholder="Escreva sua mensagem..."
							aria-invalid={Boolean(messageError)}
							aria-describedby={messageError ? 'contact-message-error' : undefined}
							maxLength={4000}
							required
						/>
						{messageError && <span className="portfolio-contact__field-error" id="contact-message-error">{messageError}</span>}
					</label>

					<div className="portfolio-contact__form-footer">
						<p className={`portfolio-contact__feedback portfolio-contact__feedback--${status}`} role="status" aria-live="polite">
							{statusMessages[status]}
						</p>
						<button type="submit" disabled={status === 'sending'}>
							{status === 'sending' ? 'Enviando' : 'Enviar mensagem'}
							<svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
								<path d="M3.25 8h9.5m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
							</svg>
						</button>
					</div>
				</form>
			</div>
		</section>
	)
}

export default PortfolioContact
