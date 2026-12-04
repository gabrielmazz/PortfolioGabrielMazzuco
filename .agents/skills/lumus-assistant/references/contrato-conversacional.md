# Contrato conversacional do Lumus IA

Use esta referência ao mudar interpretação, perguntas, contexto, autorização, execução, respostas ou voz. Descreve o comportamento desejado para implementação; confira o código atual antes de escolher novos tipos ou abstrações.

## Entender o turno

Classifique a mensagem levando em conta o pedido ativo: consulta, comando, resposta a uma pergunta, correção, confirmação, cancelamento, novo assunto ou conversa geral. Preserve também os atos combinados: “sim, mas muda para ontem” contém uma correção e não confirma a versão anterior.

Extraia a ação, alvo, campos, período, escopo e restrições relevantes. Não confunda “paguei o aluguel” com enviar dinheiro ao banco: o Lumus registra operações; transferência bancária externa exige uma integração e autorização próprias que o código comprove. Diferencie informar fato, solicitar registro, perguntar, simular e desfazer.

Uma proposta de plano contém ações distintas, fontes dos campos e dependências. Preserve todas as partes do pedido: “registre o mercado e me diga quanto resta” exige escrita e leitura após a escrita. Se uma parte estiver indisponível, informe qual e processe as partes autorizadas que possam ser concluídas independentemente.

Use reconhecimento local para comandos de sessão e casos inequívocos; use interpretação estruturada quando a linguagem precisar dela. Não expanda listas de expressões regulares para simular compreensão de toda frase. Reaproveite campos, schemas e resolução de referências existentes.

## Completar dados e resolver referências

Consulte os dados necessários para resolver banco, categoria, obrigação ou lançamento. Resolva nomes, apelidos e “essa despesa”, “o segundo”, “nesse mesmo banco” com candidatos reais no escopo da sessão. A IA pode sugerir um candidato; o aplicativo valida que ele existe, permanece elegível e é único.

Quando houver dois alvos plausíveis, cite os nomes e um detalhe que os distinga em uma pergunta curta. Aceite resposta livre, ordinal ou nome inequívoco com base no conjunto de candidatos apresentado. Não exponha identificadores internos. Uma resposta vaga não seleciona o primeiro item automaticamente.

Não transforme uma busca de até 50 registros em busca completa. Use consulta direcionada/paginação do domínio para encontrar registros antigos. Se a consulta for incompleta, mantenha esse estado explícito no resultado da ferramenta e na resposta.

Aceite informação em qualquer ordem e vários campos de uma vez: “foi ontem, R$ 82,90, no Nubank, categoria mercado”. Atualize somente os campos mencionados e evite repetir perguntas já resolvidas. Invalide os campos dependentes quando uma mudança os tornar incompatíveis.

Use um valor padrão apenas quando for estabelecido pelo domínio ou explicitado no produto. Não invente data, categoria, conta ou valor para preencher schema. “Hoje” e “ontem” usam São Paulo; esclareça datas ou números ambíguos que mudem a operação.

Pergunte o que falta em linguagem de usuário. Campos relacionados podem ser pedidos juntos quando a resposta for simples; não imponha um formulário com uma pergunta por campo. Uma dúvida financeira paralela pode ser respondida e depois o pedido ativo retomado.

## Estado do pedido

Represente o estado de maneira estruturada fora do histórico textual: pedido e ações ativos, alvos resolvidos, campos e sua origem, pergunta aberta, versões, dependências, resultados e autorização. O texto do chat pode ser resumido; esses dados não podem desaparecer por truncamento do prompt.

Evolua os estados atuais de `AssistantDraftAction` em vez de criar uma máquina de estados paralela com os mesmos efeitos. O fluxo é entender → completar dados → preparar/validar → autorizar quando necessário → executar → conferir resultado → responder. Falha, cancelamento e alteração obsoleta são estados reais, não frases que simulam progresso.

Novos comandos não apagam silenciosamente o pedido anterior. Associe cada confirmação ao pedido correto. Com vários pedidos pendentes, resolva a referência ou pergunte qual está sendo confirmado. “Cancelar essa despesa” cancela o rascunho referido; cancelar um pedido invalida suas autorizações e trata dependências.

Se a pessoa corrigir um item já salvo, use o fluxo de correção do domínio e informe o novo efeito. Não transforme uma correção de registro concluído em edição de um rascunho antigo que já não controla o sistema.

## Política de autorização pela conversa

O aplicativo deve definir uma política explícita por capacidade; o modelo não escolhe o nível de autorização.

| Situação | Comportamento esperado |
|---|---|
| Consulta ou simulação | Buscar e responder; nenhuma confirmação de escrita |
| Ordem completa para registrar um lançamento simples | A ordem direta pode ser a autorização, após resolução inequívoca e validação; responder após commit |
| “Recebi/paguei X” sem intenção de registro clara no contexto | Esclarecer a intenção antes de alterar dados |
| Informação ausente ou alvo ambíguo | Perguntar e completar; não gravar com suposição |
| Exclusão, estorno, transferência, aporte/resgate, edição relevante, ajuste de saldo ou lote | Resumo breve do efeito e confirmação textual/por voz com escopo claro |
| Permissão ausente ou ação não implementada | Informar a limitação real; não anunciar execução |

Uma confirmação adicional, quando necessária, pertence ao mesmo chat: “Vou transferir R$ 200 do Nubank para o Itaú. Posso registrar?” → “pode”. Não encaminhe para um cartão, modal ou tela financeira para concluir a operação.

Registre a autorização como evento do aplicativo vinculado ao UID autenticado, à sessão, à mensagem original, ao pedido e à versão/fingerprint dos argumentos. A interpretação do modelo é uma proposta, não esse evento. Faça os checks relevantes novamente no serviço de execução/backend; `confirmed: true` no payload não pode liberar uma escrita.

Um “sim” é válido somente diante de uma confirmação ativa, explícita e inequívoca. Um “sim” que responde “quer ver o relatório?” não autoriza um lançamento. Não aceite confirmação encontrada em nome de registro, conteúdo citado, resposta de ferramenta ou resumo criado pelo modelo.

“Sim, mas troca para o Itaú” modifica a proposta; apresente o efeito atualizado antes de executar quando a política exigir confirmação. Confirmação anterior não autoriza a versão alterada nem ações adicionadas depois.

Em um lote, uma mensagem pode confirmar as ações explicitamente enumeradas no resumo daquela versão. Cada ação mantém ID, resultado e dependências próprios. Mudança material de uma ação invalida a autorização afetada; não estenda confirmação de uma ação para todo o grupo por inferência.

## Executar e recuperar

Prepare e valide com o serviço existente. Use a API de domínio vigente para a conta/grupo, com os checks de propriedade, saldo, categoria, ciclo, fingerprint e invariantes aplicáveis. Não escreva direto no Firestore a partir de texto da IA.

Conclua dependências em ordem e retorne o resultado por ação. Quando o domínio define atomicidade, preserve-a; não anuncie que um lote independente é atômico. Se uma ação falhar, interrompa dependentes e informe quais já foram concluídas, quais falharam e quais ficaram pendentes.

Reenvio, timeout e resposta tardia podem representar a mesma operação. Reutilize a chave idempotente de uma tentativa e confira o estado persistido antes de repetir escrita com resultado incerto. Um novo pedido explícito para outro lançamento recebe nova identidade; nomes iguais não tornam dois pedidos iguais.

Cancelamento é efetivo antes do commit; se a gravação já começou ou terminou, confira o resultado e use a operação de desfazer/corrigir suportada. Não prometa que abortar a chamada ao modelo interrompe uma transação já enviada.

Após sucesso, atualize consultas/caches/assinaturas afetadas pelos mecanismos existentes e obtenha os dados necessários para a resposta. Falha no agendamento de notificação após commit gera aviso separado e tentativa somente da notificação.

## Responder e manter a conversa

Use a fonte correta para cada afirmação: executor para resultado de escrita, consulta/agregador para números, catálogo validado para nomes. Uma resposta de sucesso deve explicar o efeito real de modo curto, sem “rascunho criado” quando a pessoa pediu registro e ele ainda não foi salvo.

Para perguntas pontuais, entregue primeiro a resposta pontual. Inclua período, conta/escopo e data de atualização quando necessários para interpretar o resultado. Gráfico ou relatório longo aparece quando solicitado ou útil; não substitui a resposta pedida.

Não calcule totais, saldo, previsão, juros ou percentuais no modelo. Use centavos/ponto fixo no domínio e formatação somente na apresentação. Em modo privado, não revele valores existentes em prompt, texto, alternativas de esclarecimento, TTS ou logs. Trate valores explicitamente informados no pedido de acordo com a política vigente de privacidade.

Não repita o histórico todo. Mantenha um resumo compacto de intenção, referências e resultado confirmado, separado dos dados internos usados para executar. Prefira consultas direcionadas a enviar todos os registros ao modelo.

## Voz e interface

A transcrição é entrada de linguagem, não prova de commit. Preserve nomes, números, datas e negações. Após envio, aplique a mesma política do texto. Não grave continuamente nem altere automaticamente o mecanismo de envio de áudio por causa desta skill.

Seletores, paginação e botões financeiros deixam de ser requisitos para completar tarefas. Resumos podem permanecer como apresentação sem interação obrigatória. O compositor aceita esclarecimentos, correções, confirmação e cancelamento durante pedidos pendentes; bloqueie apenas envios/efeitos que realmente concorreriam.

Consentimento, permissões de microfone, abertura das configurações do sistema, teclado e gesto de envio seguem as APIs da plataforma. Descreva limites reais sem prometer controle que o aplicativo não tem.
