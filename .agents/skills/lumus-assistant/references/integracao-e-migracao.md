# Integração e migração do assistente

Mapa conferido em 30/09/2026. Use para localizar responsabilidades e planejar implementação; o código e o vault vigente determinam o estado real de cada capacidade.

## Responsabilidades existentes

| Camada | Localização | O que conferir ou mudar |
|---|---|---|
| Entrada e sessão | `contexts/LumusAssistantContext.tsx` | `sendMessage`, perguntas abertas, planos, consentimento, autorização, execução, cancelamento e callbacks obsoletos |
| Tipos e validação | `types/lumusAssistant.ts`, `utils/lumusAssistantSchemas.ts`, `utils/lumusAssistant.ts` | Ações/estados, campos, referências, parser de respostas e resumo ativo |
| Prompt e ferramentas | `services/lumusAssistant/assistantPrompt.ts` | Instruções de conversa, schemas de ferramentas, argumentos e contexto mínimo |
| Loop do modelo | `services/lumusAssistant/assistantGatewayCore.ts` | Protocolo, limites, turnos válidos, chamadas de ferramenta, interrupção e indisponibilidade |
| Catálogo | `services/lumusAssistant/assistantCatalogService.ts` | Handles, resolução de alvos, escopo de escrita, fingerprints, dependências e dados não carregados |
| Execução | `services/lumusAssistant/financeCommandService.ts` | Preparação, edição e commit; consistência com APIs do domínio/razão |
| Consultas | `services/lumusAssistant/assistantReportService.ts` | Período e escopo corretos, consultas completas e métricas determinísticas |
| Plataformas | `services/lumusAssistant/assistantPlatform.web.ts`, `.native.ts`, `.expoGo.ts` | Transporte, App Check, Remote Config, limites e compatibilidade de runtime |
| UI | `screens/web/LumusAssistantScreen.web.tsx`, `screens/mobile/LumusAssistantScreen.tsx`, `components/uiverse/assistant/` | Conversa, compositor, resumos, estados observáveis, acessibilidade e áudio |
| Visual | `design-system/assistant.ts`, adaptadores em `design-system/` | Tokens, estados, contraste, densidade e apresentação por plataforma |
| Domínio/servidor | `functions/`, `backend/src/`, `utils/financialLedger.ts` e módulos financeiros existentes | Permissões reais, persistência, migração do razão e efeitos no restante do app |

## Lacunas conhecidas que precisam de migração

- As duas telas calculam `isComposerDisabled` incluindo grupos de rascunhos ativos. Isso impede enviar correção, esclarecimento, confirmação ou novo pedido pelo chat enquanto há ações pendentes. Remova essa dependência ao implementar o fluxo conversacional e mantenha proteção contra envios/execuções concorrentes.
- O caminho de pergunta aberta em `sendMessage` intercepta toda mensagem. Um parser que só entende a resposta do campo não distingue cancelamento, correção de outro campo, pergunta paralela ou novo pedido. Faça essa distinção antes de tratar a mensagem como resposta obrigatória.
- `parseAssistantQuestionAnswer` usa correspondências restritas com rótulos/valores das opções. Amplie a resolução contextual sem selecionar automaticamente um candidato ambíguo; palavras como “Nubank” numa frase maior devem funcionar quando identificarem um único banco elegível.
- Prompt, vault e testes atuais dizem que “sim” nunca executa e orientam tocar no cartão. Substitua o contrato ao implementar autorização pela conversa; atualizar só o texto do prompt deixa o executor e a interface incompatíveis.
- `executeDraft` no contexto depende de `confirming` e do ID de ação. Faça a autorização conversacional acionar o mesmo serviço validado, com versão/escopo explícitos, em vez de chamar escrita diretamente do retorno do modelo.
- Catálogo e prompt têm limites de 50 itens por coleção. Integração com todo o histórico exige consulta direcionada/paginação; remover apenas o limite do prompt aumenta contexto sem resolver custo, privacidade e pesquisa.
- Ações do assistente e APIs de domínio podem ter caminhos de persistência diferentes. Confira `financeCommandService` contra o razão vigente, especialmente registros confirmados, saldo, ajustes, Caixa e grupos migrados, antes de ampliar execução automática.

## Cobertura do aplicativo

Descubra as rotas e ações reais no vault, em `utils/navigation.ts`, nos serviços e nas telas. Para uma tarefa de integração ampla, mantenha no plano de trabalho uma matriz de área, leitura, escrita, permissão, integração existente, lacuna e cenário de aceite. A tabela abaixo orienta a busca e não promete que toda ação já está disponível.

| Área | Capacidade a integrar ou conferir | Regra que afeta o assistente |
|---|---|---|
| Dashboard e análise | Totais, extremos, buscas, categorias e comparações | Não usar apenas os movimentos recentes para responder sobre todo o período |
| Despesas e receitas | Registrar, localizar e corrigir | Diferenciar lançamento comum de recorrência/transferência/investimento; respeitar o corte do razão |
| Recorrências e parcelas | Criar, atualizar, pagar/receber, desfazer e consultar pendências | Ciclo São Paulo, conclusão real, elegibilidade e efeitos de notificações |
| Bancos e Caixa | Criar conta, consultar movimentos, saldo e ajustes | Saldo não é edição arbitrária; saldo inicial/reconciliação/ajuste seguem o domínio |
| Transferências e saques | Registrar e desfazer quando suportado | Origem/destino corretos, atomicidade, saldo e efeitos neutros nos totais |
| Investimentos e CDI | Consultar, aportar, resgatar, sincronizar e gerir taxas | Ponto fixo, vigência, liquidez e movimentos específicos; sem cálculo inventado pelo modelo |
| Previsão de caixa | Consultar cenários e explicar premissas | Simulação não produz escrita e não promete resultado futuro |
| Categorias | Criar/alterar/reutilizar | Compatibilidade de despesa/receita/recorrência e referências dependentes |
| Preferências, notificações e navegação | Aplicar capacidades já expostas pelos serviços | Diferenças Web/mobile, permissões do SO e preferência persistida no escopo correto |
| Anotações locais | Consultar/alterar somente com integração implementada | Dados locais não ganham persistência remota por inferência |
| Perfil, usuários e relacionamentos | Auditar cobertura e autorização | Atualmente não são ferramentas financeiras do assistente; não inventar suporte ou permissão de administração |

Integração completa deve evoluir pela cobertura real e verificável dos módulos. Não crie ações de administração, envio externo ou migração financeira somente porque uma tabela as menciona. Quando o usuário solicitar ampliar uma área, implemente a API e a política necessárias antes de anunciá-la no prompt.

## Implementar uma capacidade

Rastreie o serviço de domínio existente e adapte o contrato mais simples que o exponha ao assistente. Defina entrada tipada, validação de esquema, escopo, consulta de referências, autorização, resultado e comportamento de retry. Reutilize os formatos existentes; não introduza schemas ilustrativos deste documento como obrigação de arquitetura.

O retorno precisa distinguir dados encontrados, consulta incompleta, ambiguidade, requisito ausente, permissão negada, operação concluída, falha e resultado incerto quando relevantes. A narrativa recebe somente os dados necessários para explicar esse resultado.

Após uma escrita, confira invalidação de queries/caches/assinaturas e o reflexo em Home, extrato, categorias, recorrências, investimentos e previsão conforme o domínio afetado. O chatbot anunciar sucesso enquanto o restante do app permanece desatualizado é uma integração incompleta.

## Migrar o fluxo de cliques

Entregue uma sequência coerente de fatias funcionais:

1. Habilitar respostas, correção, cancelamento e perguntas paralelas no compositor; resolver múltiplos campos e referências naturais com estado compartilhado.
2. Adicionar política e evidência de autorização conversacional ao caminho de execução validado; preservar fingerprint, sessão, idempotência e revalidação.
3. Fazer ações e consultas suportadas concluírem pelo chat, incluindo pedidos compostos e dependências. Remover os controles de seleção/revisão/paginação que viraram desnecessários e adaptar os resumos.
4. Conferir cobertura e ampliar as lacunas da tarefa solicitada usando as APIs atuais do domínio. Ajustar prompts, ferramentas, relatórios, privacidade e contexto junto com a implementação.
5. Atualizar `Arquitetura/Assistente Lumus.md`, regras do assistente e `Active Context` em `Arquitetura.md`; atualizar notas de UI e domínio afetadas. Marcar somente o comportamento entregue como vigente.

Não declare a migração terminada enquanto seletores ou botões financeiros ainda forem necessários para concluir os cenários implementados. Não altere `confirmed` ou estados de execução manualmente na tela para contornar a integração.

## Evidências e manutenção

As suítes atuais incluem `lumusAssistant.test.ts`, `lumusAssistantPreparation.test.ts`, `lumusAssistantCommand.test.ts`, `lumusAssistantGateway.test.ts`, `lumusAssistantScreens.test.ts` e `lumusAssistantTargetedReport.test.ts`, além de contratos Web/native/Expo Go/App Check. Use as relacionadas à mudança; troque expectativas do fluxo antigo quando a migração as tornar falsas.

Exercite a conversa pelo compositor nos testes de tela, em vez de usar o botão antigo como prova de conclusão. Teste o executor separadamente para idempotência, concorrência e invariantes. Em cenários de razão/grupo, use as verificações existentes de domínio/backend aplicáveis.

Depois das validações relevantes passarem, repita ou amplie somente por nova alteração, falha ou dúvida concreta. Validação com mocks não comprova conexão real ao modelo, autorização Firebase ou usabilidade em aparelho; registre a evidência obtida sem exigir ações remotas não autorizadas.
