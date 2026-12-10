---
name: "Criativo-automático"
description: "Use para produzir criativos 1080x1440 de óticas a partir de demandas (ClickUp, Notion ou inserção manual), com Google Flow para fundos, ChatGPT para pessoas/assets sem fundo, HTML em camadas e PNG final."
---

# Criativo-automático (criativos para óticas: fluxo completo) (demanda > Flow/ChatGPT > HTML > PNG)

Fluxo validado em sessão real com óticas. Revisado em 2026-12-07 para o Windows com Node (sem Python, sem sandbox Linux).

## Primeiro uso (setup guiado, fazer uma única vez por pessoa/computador)
**Como saber se é a primeira vez:** o `memória.md` não existe ou não tem a linha `Setup concluído em`. Nesse caso conduza o passo a passo abaixo ANTES de qualquer demanda, uma etapa por vez, confirmando cada uma com o usuário. Quando terminar, registre `Setup concluído em <data>` no `memória.md`. Nas vezes seguintes pule esta seção e vá para a seção 0.

**Regras de segurança do setup:** quem digita senha, código de verificação e resolve CAPTCHA é sempre o usuário, nunca você. Não crie contas por conta própria.

### Etapa 1. Pré-requisitos no computador
1. **Google Chrome** instalado e a extensão **Claude in Chrome** ativa (o Claude controla o Chrome do usuário). Se o Chrome não estiver conectado, peça ao usuário para abrir o Chrome e ativar a extensão antes de seguir.
2. **Node.js** (versão atual). Teste com `node -v`; se faltar, instale de nodejs.org.
3. **Conector do ClickUp** ligado no Claude (só se as demandas vêm do ClickUp). Para Notion, ligue o conector do Notion.
4. Só para vídeo IA (seção 8): **ffmpeg** (`winget install Gyan.FFmpeg`), **whisper.cpp** com o modelo `large-v3-turbo-q5_0` e acesso ao Google AI Studio.
5. Opcional: `npm install -g google-font-cli` (comando `gfcli`) para baixar fontes do Google Fonts.

### Etapa 2. Pastas de organização (peça ao usuário para escolher a pasta-mãe e crie dentro dela)
```
Criativos AI\
  Clientes\            (uma subpasta por cliente: <Cliente>\<Local - Oferta>\material + final)
  Memoria\             (memória.md: copie modelos\memoria-base.md para cá)
  _ferramentas\
    render\            (copie ferramentas\render\* e rode `npm install` nessa pasta)
    fontes\            (copie ferramentas\fontes\*: Montserrat e Playfair Display)
Downloads\Downloads IA (pasta para onde o Chrome baixa os arquivos gerados; crie e use como destino)
```
- Conecte a pasta-mãe ao Claude ("adicionar pasta" no app) para ele poder gravar nela.
- Em `_ferramentas\render`, teste: `node render.mjs 1080 1440 teste.html teste.png` com um HTML simples; deve gerar um PNG 1080x1440.
- Para cada cliente novo, crie `Clientes\<Cliente>\` e guarde ali o logo oficial. Não crie cliente duplicado (confira variações de acento).

### Etapa 3. Logins no Chrome (o usuário loga; você confere)
Abra cada site numa aba do Chrome do usuário e peça que faça login com a **conta comercial da agência** (confira o e-mail no botão da conta; todos devem usar a MESMA conta):
1. **Google Flow:** `https://flow.google.com` (gera os fundos). Se pedir termos/avisos ("O que há de novo"), o usuário aceita.
2. **ChatGPT:** `https://chatgpt.com` (gera pessoas e assets com fundo transparente; plano com geração de imagem).
3. **Google AI Studio:** `https://aistudio.google.com` (só para vídeo narrado).
4. **ClickUp:** confirme que o conector funciona (um `clickup_filter_tasks` simples). Anote o **user id** do designer responsável e o **id da lista** de demandas na memória.
Se alguma ferramenta pedir login, CAPTCHA ou estiver sem créditos, pare e avise.

### Etapa 4. Projetos nas ferramentas (para organizar tudo)
1. **Flow:** crie um projeto chamado **Claude - Criativos** (padrão da skill) e, se quiser separar por equipe/cliente, outros projetos (ex.: um por agência). Anote o link do projeto na memória.
2. **ChatGPT:** crie um projeto chamado **Claude Criativos** (barra lateral > Novo projeto); todos os chats de assets nascem dentro dele (um chat novo por asset).
3. **Flow, configuração padrão:** abra o chip de configurações ao lado do prompt e deixe Imagem, 3:4, 2K, x2.

### Etapa 5. Como usar no dia a dia (resuma ao usuário no fim do setup)
- Chame a skill (`/Criativo-automático`) e diga de onde vem a demanda e o filtro. Ex.: "pegue as demandas do ClickUp de tipo imagem, do Fulano, com data de hoje e execute".
- O Claude lê a memória, lê as demandas, gera fundos (Flow) e pessoas (ChatGPT), monta o HTML em Montserrat, renderiza os PNGs 1080x1440 e **envia para aprovação**.
- Você pede ajustes em texto (pode mandar print com marcações em vermelho); o Claude refaz e reenvia sempre todas as artes afetadas.
- Só depois de "Aprovadas" ele copia para a raiz da pasta do cliente e pergunta se atualiza o status no ClickUp (padrão: `aprovação`).
- Tudo que você validar vira memória (`memória.md`) para as próximas vezes.
- Vídeos IA narrados seguem a seção 8 e só começam com briefing e roteiro aprovados.

## 0. Início de toda sessão (obrigatório, antes de gerar qualquer coisa)
**Memória primeiro.** Toda vez que esta skill for usada, antes de fazer qualquer coisa, pergunte ao usuário onde está a memória (arquivo `memória.md`; sugestão: `Criativos AI\Memoria\`), a menos que ele já tenha indicado o caminho. Se não houver memória, prossiga normalmente. Se houver, leia-a por inteiro primeiro e só depois execute, aplicando as preferências e regras registradas. Ao final da sessão, atualize a memória com o que for novo e validado pelo usuário.

Faça estas verificações e pergunte numa única mensagem o que faltar:
1. **Pasta de saída.** Peça ao usuário para conectar a pasta onde os arquivos finais serão salvos (`request_directory` ou "adicionar pasta" no app). Sem pasta confirmada, não gere nada. Estrutura: `<Cliente>\<AAAA-MM-DD_tarefa>\` com `material\` (fundos, assets, fontes, HTML) e `final\` (só os PNGs).
2. **Origem da demanda.** Só use ClickUp se o usuário disser que a demanda vem de lá. Se disser Notion ou der o texto/arquivos na hora (inserção manual), use a seção 3 correspondente. Se não ficar claro, pergunte.
3. **Projeto do Google Flow.** Pergunte qual projeto usar. Se o usuário não indicar, use **Claude - Criativos**.
4. **Conta.** Sempre a conta comercial da agência (a mesma em todas as ferramentas; o e-mail fica no `memória.md`), no Flow e no ChatGPT. Confira o e-mail no botão da conta antes de agir; se for outra, troque pelo seletor de contas do Google ou avise o usuário. Nunca digite senha nem resolva CAPTCHA.
5. **Fontes** (seção 1) e **ferramenta de render** (`_ferramentas\render\render.mjs` + `node_modules`; se faltar, copie de `ferramentas\render` desta skill e rode `npm install`).

## 1. Fontes: escolha por contexto, sem baixar à toa
**Padrão da skill: Montserrat, em vários pesos, para títulos e para texto** (ex.: ExtraBold/Black nos títulos, SemiBold/Medium em subtítulos, Regular/Light no corpo; hierarquia pelo peso e pelo tamanho, não por trocar de família). **Nunca use Archivo Black como fonte padrão** (decisão do usuário em 2026-12-07). Só troque de família quando o cliente/briefing definir outra ou o contexto exigir de fato (ex.: assinatura manuscrita), e diga o motivo em uma linha.

**Ordem de busca (pare no primeiro que servir; só vá ao Google Fonts se nada anterior servir):**
1. Fonte definida no `memoria.md`/IDV do cliente ou no briefing; se não houver, **Montserrat** (arquivos em `ferramentas\fontes` desta skill, família completa Thin a Black com itálicos; copie só os pesos usados para o `material`).
2. Fontes já instaladas no Windows (confira com `System.Drawing.Text.InstalledFontCollection`). Hoje há: Arial, Arial Black, Lato, Impact, Georgia, Segoe UI (+ Black/Semibold), Bahnschrift, Calibri, Cambria, Candara, Constantia, Corbel, Franklin Gothic Medium, Palatino Linotype, Trebuchet MS, Verdana, Sitka, Proxima Nova Soft (4 pesos), Autography, BlackChancery.
3. Fontes que já temos em arquivo: `ferramentas\fontes` desta skill (Montserrat e Playfair Display) e a pasta de fontes da agência e as pastas `material\` de criativos anteriores (Monument Extended, Montserrat, mb/mr.otf). Copie o arquivo para o `material\` da tarefa.
4. **Só se nada acima servir:** baixe do Google Fonts com o CLI (já instalado: `gfcli`). Pode usar sem pedir autorização a cada fonte; diga em uma linha qual baixou e por quê.

**Como baixar:** `gfcli search "<nome>"` para confirmar, depois `gfcli download "<nome>" -v <pesos> -d "<pasta da tarefa>\material"`. Não use `gfcli install` (quebra no Windows). Se o `gfcli` não existir, `npm install -g google-font-cli`. Use sempre `@font-face` com caminho relativo para o arquivo em `material\`; assim não precisa instalar nada no sistema.

**Sugestões por contexto:**
| Contexto | Títulos | Corpo |
|---|---|---|
| Padrão / varejo/promoção (óticas) | Montserrat ExtraBold ou Black | Montserrat SemiBold, Medium, Regular |
| Agência/tech/moderno | Monument Extended, Montserrat ExtraBold | Montserrat, Inter |
| Premium/elegante | Playfair Display, Cormorant Garamond | Lato, Montserrat Light |
| Saúde/clínica/confiança | Poppins SemiBold, Nunito | Nunito, Open Sans |
| Festivo/infantil/popular | Baloo 2, Fredoka | Nunito |
| Assinatura/destaque manuscrito | Autography, Black Chancery, Pacifico | (não usar em corpo) |
Máximo 2 famílias por peça. Confira acentos e glifos (ç, ã, º, R$) antes de aprovar a fonte.

## 2. Agentes e custo (regras de economia)
Quem pensa usa Sonnet; quem executa o que já está decidido usa Haiku.

| Papel | Modelo | Faz | Não faz |
|---|---|---|---|
| Orquestrador (sessão principal) | o da sessão | Passa caminhos e decisões entre os agentes, fala com o usuário | Não lê a demanda, não monta HTML, não renderiza |
| Analista | **Sonnet 5.5** | Lê a demanda, filtra, escreve `briefing.md`; define conceito visual, fontes e prompts de fundo/assets; escolhe o melhor resultado do Flow/ChatGPT; revisão visual final (1 Read por arte) | Não monta HTML nem renderiza |
| Montador | **Haiku 5.5** | Lê só `briefing.md` + caminhos de assets; recorta, escreve o HTML, roda `render.mjs` com as 2 artes de uma vez, confere 1080x1440; devolve só os caminhos dos PNGs | Não decide copy, conceito nem estética |

- **Passe arquivos, não conteúdo.** Nenhum agente recebe copy, descrição da demanda ou imagens coladas no prompt; só caminhos.
- **Briefing curto:** ~300 palavras, campos fixos (cliente, oferta, localização, arte1 {título, subtítulo, CTA}, arte2 {...}, logo, referência, fontes, restrições). Se a demanda já vier nesse formato, só copie.
- **Sem subagente para tarefa pequena** (menos de ~5 chamadas): faça direto na sessão.
- **Um agente por etapa, não por arte.** As duas artes são renderizadas num único launch do navegador.
- **Correção:** o Montador corrige no máximo 2 rodadas por apontamento; na terceira o Analista assume.
- **Imagens pequenas:** screenshots com `scale` 0.4 a 0.6, `zoom` só na região que importa; prefira `find`/`read_page`/`get_page_text`.
- **Chrome em lote:** `browser_batch` para encadear digitar, enviar e esperar; um `find` por elemento, nunca varredura da página inteira.
- Não releia a skill nem o briefing a cada passo.

## 3. Coletar a demanda (conforme a origem)
Em qualquer origem, o resultado é o mesmo `briefing.md` (seção 2).

### 3a. ClickUp (só se o usuário disser que vem de lá)
- Lista de demandas de criativos e id do responsável: ver o `memória.md` (`<ID_DA_LISTA>` e `<ID_DO_USUARIO>`; descubra no setup com `clickup_get_workspace_hierarchy` e `clickup_resolve_assignees`).
- Uma chamada `clickup_filter_tasks`: status **pendente**, TIPO DE ARTE = IMAGEM. Ignorar VÍDEO e carrossel.
- Ler a descrição: OFERTA, LOCALIZAÇÃO, METODOLOGIA, #ARTE 1 e #ARTE 2 (TÍTULO, SUBTÍTULO, CTA), REFERÊNCIA (imagem).
- Cliente: campo Cliente aponta para a tarefa do cliente. Logo: campo 00 - Logotipo na tarefa do cliente; se faltar, usar Briefing - Novo Parceiro (lista `<ID_LISTA_NOVO_PARCEIRO>` na memória, se existir), coluna logotipo, e avisar o usuário antes de começar.
- Responsável e status vêm de `clickup_filter_tasks` (assignees + statuses + list_ids). A lista "Metrificação" é só controle: ignorar.
- Anexos: `clickup_get_task` com `include: ["attachments"]` → `clickup_download_task_attachment` (o id leva a extensão) e baixe a URL com `curl` na hora (uso único, ~5 min). Imagens de referência que aparecem só na descrição (não na lista de anexos) não baixam por curl (redireciona para login): navegue o Chrome até a URL do anexo e o arquivo cai em `Downloads\Downloads IA` do usuário.
- Referência de outro cliente serve só para o layout; nunca copie marca, logo ou texto dela.
- Status e demais campos: **não altere nada no ClickUp (status, comentário, anexo) enquanto o usuário não aprovar e pedir.** Aprovado e pedido, o padrão das artes entregues é `aprovação`; use outro só se o usuário indicar (a lista tem: aprovação, concluido, sem retorno).

### 3b. Notion
- Peça o link ou nome da página/banco da demanda. Use `notion-fetch` (link) ou `notion-search` (nome); em banco, `notion-query-data-sources` filtrando pelo status que o usuário indicar.
- Extraia os mesmos campos da 3a. Campo que não existir no Notion: pergunte em uma mensagem só.
- Atualizar status/comentário no Notion só se o usuário pedir.

### 3c. Inserção manual
- O briefing é o texto e os arquivos que o usuário enviou na conversa. Estruture no `briefing.md`; o que faltar entre título, subtítulo, CTA, oferta, logo e cliente, pergunte em uma mensagem só.
- Não toque em ClickUp nem Notion.

## 4. Fundos no Google Flow (Chrome, sem coordenadas)
O Flow gera **só o fundo** (cenário, objetos, faixas). Pessoas e assets recortados vêm do ChatGPT (seção 5).

Nunca clique por coordenada de pixel: use `find` ou `read_page` (filter interactive) e clique pelo `ref`. Mapeado em 2026-12-07:
- **Conta e projeto:** abra `https://flow.google.com/u/1/` (o índice `/u/N/` corresponde à conta logada; confirme o e-mail no botão "Conta do Google"). Projeto padrão: **Claude - Criativos** (link na memória); se o usuário indicar outro, ache o card por `find` "Abrir projeto" do nome. O índice `/u/N/` pode mudar: confira sempre pelo e-mail.
- **Aviso "O que há de novo":** avance a seta e clique `Começar` (fica desabilitado até avançar). Banner de alta demanda: `Dispensar banner`.
- **Campo de prompt:** textbox `O que você quer criar?`; clique, digite, confirme que o texto entrou.
- **Configurações:** o chip de configurações ao lado do prompt abre as abas **Imagem** e **Vídeo**. O Flow lembra o último modo usado: confirme que está em **Imagem** antes de gerar (em Vídeo gasta crédito errado). Defina proporção `3:4`, o modelo Nano Banana disponível (o nome muda; deixe o padrão em 2K), quantidade `x2` (confira no chip depois de clicar) e o aviso de créditos. Feche com Escape.
- **Enviar:** botão de seta ao lado do prompt (desabilitado sem texto). Espere ~30 s. Dá para enviar vários prompts em sequência sem esperar o anterior terminar.
- **Resultados e download (mapeado e testado em 2026-12-07):** cards novos no topo da grade. Abra o card (`find` pelo nome do prompt) → botão `Baixar mídia` → menu com `1K Tamanho original`, `2K Aprimorada` (use esta) e `4K Aprimorada` (desabilitada). O upscale leva ~20 s; o arquivo cai em `Downloads IA\<prompt>_<id>_2K.jpg`. Para o 2º tile, use o botão de alternar mídia no topo (`find` pelo nome do tile). Depois copie com nome claro (`fundo-A.jpg`) para `material`.
- **Download alternativo (testado):** abra o tile (card da grade) → ícone de download no topo → `2K Tamanho original` (as gerações já saem em 2K; o 4K pede "Fazer upgrade"). A faixa de miniaturas no topo da tela do tile troca entre as mídias sem voltar à grade. O arquivo cai em `Downloads IA`; copie para `material\` com nome claro.
- **Download em lote (testado 09/12/2026):** na grade, o ícone "Baixar lote" de cada grupo gera um zip com as 2 imagens; descompacte numa pasta temporária. Dá para enviar vários prompts em sequência e baixar todos depois.
- Fundo para IDV premium/escuro: descreva as cores do IDV no prompt (ex. azul-marinho profundo com detalhes dourados) e peça "large empty space for text" onde ficará o texto; produto cortado pela borda funciona como composição.
- Óculos: pedir ONE pair, exactly two temple arms folded inward flat (a primeira geração veio com 4 hastes). Fundo branco com faixa vermelha diagonal, sem texto, sem logos, sem pessoas.
- Fundo sem objetos: branco com faixa vermelha, sem objetos, pessoas ou texto.
- Prompt em inglês, termine com: `No people, no hands, no logos, no brand names, no text, no letters, no numbers.`
- Não reutilizar imagem de um cliente em outro.
- Flow pedindo login, CAPTCHA ou sem créditos: pare e avise.

## 5. Pessoas e assets sem fundo: ChatGPT
Para foto de pessoa específica sem fundo, e para qualquer asset recortado (overlays, objetos, selos, personagens), **não use chroma key no Flow**. Peça ao ChatGPT:
- Chrome em `https://chatgpt.com/`, conta comercial da agência (a registrada na memória). Se o perfil logado for outro, pare e avise.
- Projeto **Claude Criativos** na barra lateral → botão `Novo chat em Claude Criativos`; se o projeto não aparecer, use `Novo chat` normal. **Sempre uma conversa nova**, uma por asset. Para pessoa, descreva idade, estilo e pose (um "modelo mais novo" pedido na demanda entra no prompt).
- Se houver referência (model sheet, logo, foto base), anexe com `file_upload`, uma por chamada.
- Peça PNG com fundo transparente, 3:4 para pessoa (meio corpo ou corpo inteiro conforme o briefing), sem texto, sem logo, sem moldura. Uma peça por vez.
- Digite o prompt sem quebras de linha (Enter envia).
- Baixe as imagens: o botão de download do app costuma não gerar arquivo. Use `javascript_tool`: pegue o último `img` com `naturalWidth > 500`, `fetch(src, {credentials:'include'})` → blob → `<a download="nome.png">` com `click()`; o arquivo cai em `Downloads IA` (não navegue para outra página antes de terminar). Imagens repetidas vêm em pares: deduplique pelo tamanho. O PNG vem RGBA com transparência real (o "xadrez" é só o preview); confira ao renderizar sobre o fundo final.
- Se vier xadrez falso no lugar da transparência, recorte o fundo claro ligado à borda (script Node com `sharp`) e refaça a borda.
- Salve em `material\` com nome descritivo (`<cliente>-<asset>.png`). Plano B, se o ChatGPT falhar: gerar no Flow sobre verde #00FF00 e recortar por máscara (matiz 35–85, saturação ≥ 120, maior componente conectado, despill) com script Node.
- Logo branco sobre vermelho: limiar de branco, cortar bbox, pintar de branco com alfa (script Node).

## 6. Composição (HTML) e render
- Fontes: as escolhidas na seção 1, via `@font-face` relativo em `material\`.
- Quebrar título com sentido (Atenção, moradores / da Lapa e região!), nunca no meio de expressão.
- Pessoa: bloco vermelho sólido atrás, sem faixa diagonal cruzando o texto. Pessoa nunca cortada no fundo.
- Preço: uma linha. Sem caixa atrás do valor. Se o preço encobrir a armação, deslocar a imagem de fundo com top negativo.
- Texto vermelho sobre faixa vermelha fica ilegível: usar preto.
- CTA: pill centralizada, wa.png, texto em uma linha (máximo 2).
- Rodapé: faixa vermelha com logo branco centralizado.
- Manter avisos como *consulte condições.
- **IDV escuro/premium (ex. azul-marinho e dourado):** títulos em serifa (Playfair Display) e texto em Montserrat; dourado com gradiente via `background-clip:text`; caixas de oferta em gradiente dourado com texto na cor escura do IDV; CTA com contorno dourado.
- **Logo:** use a versão do arquivo que combina com o fundo. Logo de versão escura sobre fundo escuro: recorte o excesso com um wrapper `overflow:hidden` e `mix-blend-mode:lighten` (dispensa recortar o fundo). Dê posição `absolute` ao wrapper.
- **Degradê sobre foto:** use `mask-image` na própria foto para fundir com a cor do fundo; um overlay com degradê deixa emenda visível.
- **Pessoa recortada:** coloque dentro do painel com `overflow:hidden` e cantos arredondados, com a base da foto rente à base do painel (não deixe vão nem o torso escapando pelos cantos).
- **Objeto recortado (óculos etc.):** mostre inteiro; recortado em canto da arte fica estranho. Se faltar espaço, reduza o espaçamento do texto, não corte o objeto.
- **Rodapé:** confira sobreposição entre pill do WhatsApp, "*consulte condições", logo e faixa; deixe o aviso abaixo da pill, nunca por cima.
- **Modelos de gerador:** `modelos\exemplo-gerador-artes.mjs` (layout claro com pessoa/óculos, 8 artes) e `modelos\exemplo-gerador-artes-premium.mjs` (azul-marinho e dourado) são pontos de partida: copie, adapte caminhos, textos e imagens. Preferências de design validadas estão em `modelos\memoria-base.md`.
- **Render:** `node "<projeto>\_ferramentas\render\render.mjs" 1080 1440 arte1.html arte1.png arte2.html arte2.png`. Usa o Chrome instalado, abre o navegador uma vez para todas as artes, espera `document.fonts.ready` e recorta exatamente 1080x1440. Teste de 2026-12-07: 2 artes em ~1,2 s.

## 7. Entrega
- Gerar os PNGs em `final\`, nome no padrão **`OFERTA - CLIENTE - DDMMAA`** (maiúsculas, com acentos, data = dia da entrega). Ex.: `MULTIFOCAL ARTE 1 - ÓTICA TÉCNICA - 071226.png`. Quando a oferta tem mais de uma arte, acrescente `ARTE 1`/`ARTE 2` depois da oferta. Para nova versão após feedback, mova a anterior para `final\_versoes-antigas\` (nada é apagado) e salve a nova com o mesmo nome padrão.
- O Analista confere visualmente (1 Read por arte); só então enviar os 2 com SendUserFile (display render, caption curta).
- Feedback do usuário: corrigir e reenviar as duas artes, nunca só uma.
- **Pastas do cliente:** `Criativos AI\Clientes\<Cliente>\<Local - Oferta>\` com `material\` e `final\`. Depois da aprovação, copie os PNGs aprovados também para a raiz da pasta do cliente. Não crie pasta de cliente nova se já existir uma com o mesmo nome (confira variações de acento).
- Atualizar status na origem (ClickUp/Notion) só se a demanda veio de lá **e** o usuário pedir (seção 3a). Depois da aprovação, pergunte se atualiza.
- Relatório do dia ("N artes - cliente"): conte os PNGs com a data do dia nas pastas dos clientes, ignorando `_versoes-antigas`; informe vídeos à parte.
- Não apagar arquivos no PC do usuário; avise o que sobrou em pastas temporárias.

## 8. Vídeo IA (narrado, 1080x1920)
Fluxo validado para vídeo curto de anúncio. Só inicie com briefing e roteiro aprovados e sem alterar ClickUp/Drive sem pedido.
- **Roteiro:** 18–25 s de fala; oferta e preço exatamente como na demanda. Termine com o CTA falado ("clique no botão abaixo e saiba mais"); o usuário pode pedir o fim da fala num instante exato (ex. 20 s): insira pausa antes do CTA, não acelere a voz.
- **Clipes no Flow:** modo Vídeo, 9:16, 720p, 8 s, x1; modo **Frames** (Início) para animar a foto do briefing (modo Elementos abre o editor de imagem). Desligue o "Flow Agent". Anexe a foto interceptando o `click` do input de arquivo e usando `file_upload`; escolha o asset no diálogo e "Incluir no comando". Cada clipe custa créditos: avise antes. Download pelo botão nativo.
- **Clipe com fala própria:** se o usuário mandar um clipe já falado, transcreva (whisper) e escreva a narração só do que falta. Verifique todo o clipe por texto gerado dentro da imagem (nomes, telefones inventados): se houver, cubra com uma tarja de marca no overlay ou peça novo clipe sem texto.
- **Narração:** Google AI Studio (`generate-speech`, modelo TTS atual), uma voz feminina (Aoede) com estilo "locutora de anúncio, português do Brasil, tom caloroso"; baixe o WAV. Informe ao usuário qual voz usou. Se a voz do clipe do gerador for outra, avise que há diferença.
- **Tempos:** transcreva a narração com whisper.cpp (`-l pt -ml 1 -sow -ojf`) para ter o tempo de cada palavra. O whisper erra palavras como "região" (corrija só o texto exibido). Una "R$" com o valor.
- **Overlay:** HTML com função determinística `render(t)` (faixa superior com a chamada, legenda palavra a palavra em caixa alta com a palavra atual em destaque, animação de preço sobre clipe escurecido, tela final com logo oficial, oferta, botão com efeito de digitação e aviso). Renderize quadro a quadro com Playwright (`omitBackground`, 30 fps) e componha com ffmpeg: `overlay` + `loudnorm=I=-14` + `apad` até o fim. Legenda some durante o preço e na tela final. Clipes: `trim=duration=` (não `trim=0:8`), `tpad` para estender; imagens únicas com `-update 1`.
- **Logo:** só o oficial do cliente. Se não houver, use provisório e avise; não recorte logo de parede ou foto.
- **QA:** contact sheet de quadros em vários instantes e confira quebra de legenda, sobreposição, preço na hora da fala e tela final. Entregue o MP4 em `final\` com o nome padrão; mantenha a versão anterior com sufixo.
- **Ferramentas:** ffmpeg (winget `Gyan.FFmpeg`; no PATH só após reabrir o shell, senão chame pelo caminho completo) e whisper.cpp com modelo `large-v3-turbo-q5_0`.
