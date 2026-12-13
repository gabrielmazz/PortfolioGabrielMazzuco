# Configuração do formulário de contato

O formulário envia os dados pelo endpoint JSON oficial do EmailJS usando `fetch` no navegador. Para ativar o envio:

1. Crie um serviço de email e um template na sua conta EmailJS.
2. No template, defina o endereço que receberá as mensagens em **To Email**. Mantenha o email de origem vinculado ao serviço e use `{{email}}` em **Reply-To** e `{{subject}}` no assunto, por exemplo: `Nova mensagem pelo portfólio — {{subject}}`.
3. Copie o HTML de [emailjs-contact-template.html](./emailjs-contact-template.html) para o conteúdo do template. Os campos esperados são `name`, `email`, `subject` e `message`.
4. Para exibir a marca no centro do email, adicione [logo.png](./logo.png) como anexo estático do template, mantendo exatamente o nome `logo.png`. O HTML referencia a imagem como `cid:logo.png`, e o Content-ID precisa corresponder ao nome do arquivo.
5. Copie `.env.example` para `.env.local` e preencha o ID do serviço, o ID do template e a chave pública da conta. Reinicie o Vite depois de salvar o arquivo.
6. Se o seu plano oferecer a opção, restrinja a origem permitida ao domínio publicado do portfólio.

O template usa a logo como imagem incorporada (`cid:logo.png`). Se sua conta não oferecer anexos estáticos, hospede `smallLogoBlack.png` em uma URL pública e substitua `cid:logo.png` por essa URL no HTML. Alguns clientes de email ocultam imagens remotas até o destinatário permitir a exibição.

Configure as mesmas três variáveis no ambiente de produção antes de gerar o build.

Use apenas a chave pública no frontend. Não coloque a chave privada em variáveis `VITE_*` ou no código enviado ao navegador.
