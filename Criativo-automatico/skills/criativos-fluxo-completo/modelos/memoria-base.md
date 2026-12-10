# Memória: Criativos para óticas (modelo; copie para `Criativos AI\Memoria\memória.md` e vá atualizando)

> Regra: toda vez que a skill Criativo-automático for usada, ler este arquivo ANTES de executar. Se o usuário não indicar onde está a memória, perguntar o caminho; se não existir memória, prosseguir sem ela; se existir, ler primeiro e depois executar. Ao final, registrar só o que o usuário validou.

## Setup (preencher no primeiro uso)
- Setup concluído em: (data)
- Pasta-mãe: `...\Criativos AI\`
- ClickUp: lista de demandas = `<ID_DA_LISTA>`; responsável = `<ID_DO_USUARIO>`; lista de novos parceiros = `<ID_LISTA_NOVO_PARCEIRO>` (se houver)
- Flow: projeto padrão "Claude - Criativos" (link: ...); ChatGPT: projeto "Claude Criativos"
- Conta comercial usada em todas as ferramentas: (e-mail)

## Fluxo e regras gerais
- Demandas do ClickUp: filtrar por TIPO DE ARTE = IMAGEM, responsável e data de entrega do dia; vídeo é tratado à parte.
- Nunca alterar ClickUp (status, comentário, anexo) nem copiar para a raiz do cliente antes de o usuário aprovar. Aprovadas: copiar PNGs para a raiz da pasta do cliente, perguntar "atualizo o status?" e, com o sim, mover para `aprovação`.
- Pastas: `Clientes\<Cliente>\<Local - Oferta>\` com `material\` (fundos, pessoas, fontes, HTML, refs, logo) e `final\`. Versões antigas vão para `final\_versoes-antigas` (nada é apagado). Conferir variação de acento antes de criar pasta de cliente.
- Nome do arquivo: `OFERTA ARTE N - CLIENTE - DDMMAA.png`, 1080x1440. Em feedback, reenviar sempre todas as artes afetadas.
- Render: `_ferramentas\render\render.mjs 1080 1440 arte1.html out1.png arte2.html out2.png`. O gerador Node dos HTMLs fica em pasta temporária; fontes Montserrat copiadas para `material\fonts`.
- Referência de outro cliente serve só de layout; nunca copiar marca, logo ou texto.

## Ferramentas (o que funcionou)
- ClickUp: imagens de referência na descrição não baixam por curl; abrir a URL no Chrome (cai em `Downloads IA`). Usar uma aba do grupo do Chrome (`tabs_context_mcp`).
- Flow: lembra o último modo; conferir Imagem, 3:4, 2K, x2. Enviar vários prompts em sequência. Para baixar, o ícone "Baixar lote" de cada grupo gera um zip com as 2 imagens (descompactar em pasta temporária).
- ChatGPT: chat novo por pessoa, pedir PNG com fundo transparente 3:4 meio corpo; baixar via JS (fetch do blob da imagem retrato) com `a download`. Lotes longos no `browser_batch` estouram o tempo: no máximo ~2 pessoas por lote.
- Pessoas apontando: gerar apontando para um lado e posicionar a pessoa do lado oposto do texto.
- Vídeo IA: AI Studio (voz feminina "Aoede"), whisper.cpp para tempos, Playwright (overlay) + ffmpeg (seção 8 da skill).

## Preferências de design (validadas; ajuste às do seu cliente)
- Padrão Montserrat em vários pesos; nunca Archivo Black.
- Texto de localização do topo ("Atenção, [cidade] e região!"): GRANDE e bem visível (cerca de 50 px em caixa escura centralizada sob o logo), sem cobrir outros elementos; reorganizar o layout para caber.
- Logo centralizado no topo quando houver chamada grande; usar `mix-blend-mode:multiply` + brilho/contraste para sumir o fundo branco do logo.
- Evitar espaço vazio no meio da arte: descer o bloco do título/oferta para preencher; oferta com tamanho generoso.
- Título em linhas justificadas (mesma largura), palavra menor ocupando a mesma largura da maior; subtítulo centralizado ABAIXO do título.
- Condição secundária (ex.: "na compra das lentes") em letra pequena, no rodapé junto do "*Consulte condições"; destaque só para a oferta principal.
- Elementos de apoio (caixa de agendamento, pill de WhatsApp) nunca cobrem mãos/rosto da pessoa; se houver conflito, descer o elemento.
- CTA: pill com ícone do WhatsApp e "*Consulte condições" abaixo, nunca sobreposto.

## Vídeo editado a partir de takes prontos (receita)
- Só ffmpeg + whisper.cpp + legenda ASS (sem Playwright): abertura em tela cheia com chamada + cidade e áudio próprio; depois takes em ordem; fala acelerada 1.15x (atempo), 1080x1920, loudnorm -14.
- Faixa fixa no topo com "CIDADE e região!", oferta embaixo (caixa de texto no topo/meio cobre os olhos nos closes), legenda palavra a palavra em 1 linha fixa, máx. 3 palavras, com ducking de música sob a voz; silêncios >= 0,25 s cortados (respiro 0,08 s), fala sempre preservada. Títulos de cidade longos: reduzir a fonte.

## Vídeo IA narrado (receita)
- Flow: modo Vídeo > Frames, 9:16, 720p, 8 s, x1 (consome créditos por clipe; avisar antes). Clicar fora do campo de prompt pode abrir vídeo antigo; usar `find` do textbox. Download direto pelo ícone ao lado do card.
- AI Studio (generate-speech): voz Aoede, estilo amigável; rodar com Ctrl+Enter; baixar WAV. Escrever preço por extenso e conferir a pronúncia do nome do cliente.
- Layout: tarja no topo com a chamada, legenda em 1 linha, preço animado sobre clipe escurecido, tela final com logo + botão.

## Clientes trabalhados
(registre aqui, por cliente: logo, cores/IDV validadas, fonte, preferências específicas)

## Pendências / avisos
(arquivos temporários, demandas em aberto, etc.)
