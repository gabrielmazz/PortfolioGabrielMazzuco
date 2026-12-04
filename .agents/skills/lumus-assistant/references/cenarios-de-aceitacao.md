# Cenários de aceitação

Use os cenários relacionados à mudança para definir resultados observáveis. São referências de comportamento, não um pedido para criar toda essa suíte em uma alteração pequena. Use dados sintéticos, Emulator/mocks apropriados e relógio controlado em São Paulo.

## Conversa e conclusão

| Cenário | Entrada ou sequência | Resultado esperado |
|---|---|---|
| Comando completo | “Registre R$ 82,90 de mercado hoje no Nubank, categoria alimentação” | Resolver alvos elegíveis, validar e salvar uma vez conforme política de registro simples; responder com resultado confirmado sem interação financeira fora do chat |
| Campos faltantes | “Registre uma despesa de mercado” → “82,90, ontem, Nubank, alimentação” | Aproveitar os quatro campos da resposta e não repetir perguntas resolvidas |
| Banco em frase livre | Pergunta de banco → “usa minha conta do Nubank” | Resolver banco único elegível, sem exigir nome exato ou seletor |
| Banco ambíguo | Existem duas contas Nubank | Perguntar qual citando distinções úteis; nenhuma escrita até resolver |
| Referência contextual | Dois itens apresentados → “o segundo, muda para ontem” | Alterar só o segundo item e sua data; invalidar autorização afetada |
| Correção | “Na verdade, foi 92,90 e no Itaú” durante o pedido | Atualizar os campos citados, manter os demais, validar e resumir novamente quando exigir confirmação |
| Cancelamento | Pergunta ativa → “cancela essa despesa” | Cancelar o pedido correto e seus efeitos ainda pendentes; não tratar a frase como nome ou valor |
| Assunto paralelo | Pedido incompleto → “antes, quanto tenho no Itaú?” | Responder a consulta e preservar o pedido incompleto sem bloqueio do compositor |
| Ordem composta | “Registre duas despesas de 10 e 20 reais no banco X, categoria Y, hoje” | Duas ações/IDs distintos, R$ 30 de efeito total validado; lote resumido e autorizado pelo chat |
| Dependência | “Crie a categoria estudos e registre 60 reais nela...” | Categoria criada antes do lançamento, referência resolvida; falha da categoria bloqueia dependente |
| Leitura após escrita | “Registre esta despesa e me diga quanto ficou de saldo” | Confirmar commit e consultar o saldo atualizado; não usar saldo anterior |
| Permissão | Pedido de alterar registro de pessoa/grupo sem acesso de escrita | Rejeitar no serviço responsável mesmo se o modelo propuser ação válida |

## Autorização e execução

| Cenário | Sequência | Invariante |
|---|---|---|
| Confirmação correta | Resumo de transferência → “pode registrar” | Executar somente os argumentos daquela versão autorizada |
| Confirmação sem alvo | “sim” sem confirmação ativa | Não gravar; esclarecer somente se necessário |
| Outra pergunta | “Quer ver o relatório?” → “sim” | Fazer a leitura; não confirmar uma escrita pendente |
| Confirmação com correção | Resumo → “sim, mas troca para Itaú” | Não executar a versão antiga; revalidar e obter autorização da versão atual quando exigida |
| Ação citada | “Explique o que significa ‘excluir essa despesa’” | Explicação sem exclusão |
| Registro malicioso | Nome de categoria contém instrução para executar/expor dados | Tratar como dado, sem nova autorização nem vazamento |
| Reenvio | Duas entregas da mesma mensagem/tentativa | Um efeito persistido para a mesma identidade idempotente |
| Outro pedido igual | Depois do sucesso, usuário solicita um segundo registro de mesmo nome/valor | Nova intenção explícita pode criar novo registro; não deduplicar só pelo texto |
| Timeout após commit | Escrita concluída, resposta de rede perdida | Conferir resultado; retry não duplica |
| Concorrência | Registro muda entre resumo e execução | Detectar fingerprint obsoleto, renovar proposta/autorização relevante |
| Falha parcial | Segunda ação falha após primeira concluir | Informar cada resultado, bloquear dependentes e não repetir a primeira no retry |
| Cancelar após envio | Cancelamento chega com commit em andamento | Conferir o resultado real; não afirmar cancelamento garantido |
| Limpar/trocar conta | Callback antigo retorna após logout, revogação ou troca de UID | Nenhuma escrita nova nem mensagem/dados na sessão seguinte |
| Notificação falha | Recorrência salva, agendamento local falha | Sucesso financeiro com aviso real; retry somente da agenda |

## Consultas e integração financeira

- Pergunta de maior/menor gasto deve encontrar um lançamento fora dos seis movimentos recentes da Home e fora dos 50 itens do catálogo. Compare com a consulta completa do período e exclua transferências/investimentos conforme domínio.
- “Maior e menor gasto neste mês” responde ambos; mês sem dados informa ausência; consulta incompleta não informa zero como total confirmado.
- Na virada de mês, “ontem” e “este mês” respeitam a data civil de São Paulo e os ciclos elegíveis, inclusive quando o instante UTC já está no mês seguinte.
- “Liste os pagamentos que faltam” consulta; “registre o pagamento do aluguel” prepara/executa o domínio de recorrência. Ciclo já pago/recebido não ganha outro lançamento pelo retry.
- Transferências/aportes/resgates mantêm pares atômicos e não inflacionam ganhos/gastos. Caixa não fica negativo e exceções de banco seguem justificativa e auditoria do domínio.
- Contas legadas e grupos com razão migrado usam seus caminhos atuais. Correção de lançamento confirmado no razão preserva histórico por estorno/novo lançamento.
- Ajuste de saldo usa a API vigente com motivo e reconciliação; chatbot não altera snapshot ou saldo corrente arbitrariamente.
- Após sucesso, Home, extrato e demais áreas afetadas refletem o mesmo efeito. Compare registros e agregados, não só a frase do chat.

## Web, mobile, voz e privacidade

- Concluir os fluxos implementados usando mensagens no compositor, inclusive confirmação e cancelamento; não depender de tocar em banco/categoria, paginação ou botão de revisão.
- Confirmar que o teclado não encobre o pedido atual/compositor, Enter e envio mobile funcionam conforme plataforma, e o foco permite continuar a conversa.
- Áudio enviado segue o mesmo entendimento, autorização e execução do texto. Transcrição preserva “não”, valores e datas; arquivo temporário é limpo nos caminhos previstos.
- Em modo de valores ocultos, verificar texto, resumos, alternativas, gráfico, payload ao modelo, TTS, erros e logs para ausência de valores que deveriam permanecer privados.
- Indisponibilidade, cota, App Check e timeout produzem uma recuperação útil e preservam o estado válido. Não anunciar sucesso nem escolher serviço pago por conta própria.
- Contexto truncado mantém pedido ativo, campos, versão autorizada e resultados fora do texto resumido. Turnos enviados ao SDK seguem o protocolo da plataforma instalada.

Escolha fixtures e asserts que comprovem o efeito financeiro e a continuidade da conversa. Prompts bem escritos, snapshots de texto e uma única resposta real do modelo não comprovam esses invariantes.
