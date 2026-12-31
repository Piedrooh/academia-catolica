# Tolle Lege · padrões de visual

Arquivo de referência para qualquer página nova. Origem de cada escolha: **dada** (pedido do Bruno), **vista** (direção aprovada nas prévias) ou **proposta** (sugestão minha, aprovada junto com a etapa).

## Identidade
- Nome: Tolle Lege, subtítulo "Biblioteca Católica" (dada).
- Logo: cruz sobre livro aberto, em quadro com moldura dourada, sem letras (dada: nada de "TL").
- Dois modos (dada): claro = Manuscrito iluminado, escuro = Basílica. Segue o aparelho até a pessoa escolher no botão do topo.

## Cores (tokens em `estilo.css`, nunca cor solta)
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #efe4cc | #140e0b | fundo |
| `--surface` | #f7efdc | #1f1611 | cartões |
| `--ink` | #2a1d12 | #eadfc8 | texto |
| `--ink2` | #6b4f2f | #b9a888 | texto secundário |
| `--title` | #8a1c1c | #f1d58e | títulos |
| `--accent2` | #1f3f7a | #c9a24a | ícones |
| `--gold` | #c9a24a | #c9a24a | só decoração (contraste baixo) |
| `--gold-ink` | #735719 | #c9a24a | legendas pequenas (contraste ≥ 4,5) |

## Letras
- Cinzel: só títulos (h1, h2) e a marca. Nunca em rótulos pequenos.
- EB Garamond: texto, botões, abas, legendas. Legendas em itálico, em letra normal (sem caixa alta espaçada).

## Regras que valem sempre (proposta, a partir das skills de design)
- Sem rótulo pequeno em caixa alta acima de títulos.
- Sem "·" para juntar informações: usar vírgula, dois-pontos ou outra linha. Exceção: título da aba do navegador.
- Sem "›" colado no fim de links. Setas só em paginação (anterior e próximo) e no caminho do topo.
- Ousadia num lugar só: o arco (escuro) ou a moldura (claro) do início. O resto quieto.
- Início = liturgia do dia, Evangelho, santo e terço, e depois um índice em quatro grupos (Estudar, Rezar, Liturgia, Igreja). Nada de grade de cartões iguais.
- Movimento: só `transform` e `opacity`; botões com `scale(.97)` ao toque (160 ms); gaveta com a curva `--ease-drawer` (320 ms); tudo desligado com movimento reduzido.
- Toque: alvos de 44 px no mínimo.
- Nunca inventar números, depoimentos ou citações. Todo texto oficial vem por link.

## Elementos de app (27/12, pedido do Bruno: manter o visual e somar os elementos novos)
- Troca de página com View Transitions: topo e barra ficam, o conteúdo sobe 10 px e aparece (300 ms).
- Topo fixo que encolhe depois de 48 px de rolagem (some o subtítulo, logo 38 px).
- Barra de baixo com traço de 3 px na aba ativa; o traço desliza entre as páginas.
- No celular o menu é uma folha que sobe de baixo, com alça, e fecha arrastando para baixo.
- Textura granulada leve no fundo (SVG de ruído, 7% no claro e 3,5% no escuro).
- Aviso rápido (toast) quando algo é salvo; abas com traço que desliza.
- Botão "Aa" nas páginas de texto longo: tamanho da letra (90% a 135%) e tela limpa.
- "Continuar de onde parou" no início (última aula, capítulo ou documento).
- Terço com as 55 contas em círculo, que se acendem conforme a pessoa reza.
- Bruno não quis as três direções novas (pergaminho, basílica à noite, livro de horas): "a UI anterior ainda está superior".

## Correções do Bruno (registrar aqui cada uma)
- Sem a bolinha de cor litúrgica no início.
- Barra do topo de ponta a ponta no computador.
- Título do arco mais baixo, com folga em cima.

## Padrão de interface (aplicado em 27/12)

Fontes lidas: Apple HIG (Layout, Typography, Accessibility), IBM Carbon (Spacing), Microsoft Fluent 2 (Layout), Atlassian (Spacing), Ant Design (Layout). A página do Material 3 não abriu (precisa de JavaScript). Base: Apple.

1. **Espaços:** uma escala só, de 4 em 4 no começo: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80 (Carbon, Atlassian e Fluent usam a mesma base de 4/8). Nada de 5, 6, 7, 9, 10, 14, 18, 22, 26, 30… Só 1–2 px para linhas finas. Por quê: valores soltos fazem o olho achar "torto" sem saber por quê.
2. **Letras:** a escala de texto da Apple no tamanho xLarge (um passo acima do padrão, porque a EB Garamond é fina e pequena): 13, 14, 15, 17, 18, 19, 22, 24, 30, 36. Corpo do texto 19 px em todas as telas (Apple: o tamanho não muda por aparelho; quem quiser maior usa o botão Aa). Títulos grandes de abertura (50+ px) ficam como exceção decorativa. Mínimo 13 px (Apple: nunca abaixo de 11).
3. **Altura de linha:** títulos 1.2; texto de leitura 1.6 (WCAG pede ao menos 1.5); largura de leitura até 68 caracteres.
4. **Toque:** botões, abas, campos e selects com 44 px de altura no mínimo (Apple e Fluent). Etiquetas clicáveis 32 px (acima do mínimo de 28 da Apple), com 12 px entre controles com borda (Apple).
5. **Grade e margens:** celular (até 760 px) margem de 16; telas maiores margem de 24 (Material/Fluent usam 16 no compacto e 24 acima). Conteúdo centralizado com largura máxima de 1080.
6. **Contraste:** todo texto passa de 4.5:1 nos dois modos (medido: texto 13:1, texto secundário 6:1, vermelho 7:1, dourado-texto 5:1). O dourado claro (1.9:1) fica só em ornamentos. Anel de foco no vermelho (7:1), não no dourado.
7. **Cantos:** 2 px nos cartões e campos, pílula (999) nas etiquetas redondas, círculo nos ícones; os arcos da Basílica e o topo arredondado da gaveta do menu no celular são exceções.

Aplicado com tools/padrao.py no estilo.css e tools/padrao-inline.py nos estilos escritos dentro dos .js (troca cada valor pelo mais próximo da escala; empate vai para o maior). Depois, revisão à mão: alturas de linha só 1.2 (títulos), 1.6 (leitura) e 1 (ícones e capitulares); cantos 3–5 px viraram 2 px; campo de busca com 44 px.

Ao criar algo novo: use só valores da escala (as variáveis --e1 a --e9 e --alvo estão no fim do estilo.css).

## Checagem final (ThinkUI, 27/12)

Antes de dar uma tela por pronta:
1. **Quatro estados:** vazia (diz o que fazer), carregando, com erro (diz o que houve e tem "Tentar de novo") e com texto longo (nada estoura a largura em 320 px).
2. **Endereço quebrado:** parâmetro inválido cai num padrão que faz sentido, nunca em página em branco.
3. **Um elemento principal:** no máximo um botão dourado (cheio) por tela; o resto em botão leve.
4. **Olhar no ar:** passar no teste não basta; abrir a página publicada no celular e no computador.

Testes em tools/: t-estados.js (estados e endereços quebrados), t-primario.js (botões dourados por tela), t-falha.js (sem internet).

## Acabamento (31/12, aprovado pelo Bruno: "Aplicar")
Fontes: regras de Emil Kowalski, Impeccable, Taste e ThinkUI. Cores, letras e layout não mudam.
- Toque: cartões, listas e o "Continuar" afundam (`scale(.985)`, 160 ms); o título das seções que abrem ganha um fundo dourado leve.
- Mouse: o cartão não sai do lugar, ganha um contorno dourado.
- Seções que abrem e fecham deslizam (`::details-content`, 240 ms).
- Troca de página: saída com `--ease-out`, nunca ease-in.
- Terço: a conta atual fica acesa e parada (sem pulso infinito); a conta nova cresce de 0,6 a 1 (380 ms).
- Menu fechado fica `visibility:hidden` (fora do Tab).
- Momento da casa: a moldura do logo se desenha em ouro uma vez por dia (comum.js, `ac-dourado`).
- Movimento reduzido: só esmaecer, nada que se desloque.
- Navegador no tom da casa: seleção, cursor, barra de rolagem, caixinhas (`accent-color`), números tabulares.
- Títulos com `text-wrap:balance` e parágrafos com `pretty`; sem o piscar azul do toque no Android nos itens com efeito próprio; o quadro do Evangelho reserva a altura enquanto carrega; traço das abas anima só `transform` (31/12, detector Unslop).
