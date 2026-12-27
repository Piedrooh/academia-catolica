window.COLECAO={id:'dsi',dados:'DSI',nome:'Doutrina Social da Igreja',sub:'O Compêndio da Doutrina Social da Igreja (2004), capítulo por capítulo',
 itens:D=>D.modulos, grupos:it=>{const g={};it.forEach(m=>{(g[m.parte||'']=g[m.parte||'']||[]).push(m);});return Object.entries(g);},
 rot:m=>m.parte||'', tit:m=>m.titulo, meta:m=>'nº '+m.numeros,
 fonte:'Texto oficial no site da Santa Sé (vatican.va). Resumos e perguntas escritos pela Academia Católica.'};
