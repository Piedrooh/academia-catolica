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
