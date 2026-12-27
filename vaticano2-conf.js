window.COLECAO={id:'vat2',dados:'VATICANO2',nome:'Concílio Vaticano II',sub:'Os 16 documentos do Concílio (1962–1965), com o texto oficial e um guia de estudo',
 itens:D=>D.documentos, grupos:it=>{const g={};it.forEach(m=>{const k=m.tipo.startsWith('Constitui')?'Constituições':m.tipo.startsWith('Decreto')?'Decretos':'Declarações';(g[k]=g[k]||[]).push(m);});return Object.entries(g);},
 rot:m=>m.tipo, tit:m=>m.nome, meta:m=>m.titulo_pt+' · '+m.data,
 fonte:'Texto oficial no site da Santa Sé (vatican.va). Resumos e perguntas escritos pela Academia Católica.'};
