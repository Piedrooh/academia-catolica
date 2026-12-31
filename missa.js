(function(){'use strict';
const {h,topo,montar,ler,gravar}=window.AC, app=document.getElementById('app'), M=window.MISSA;
let forma=new URLSearchParams(location.search).get('f')||ler('ac-missa-forma','atual');
const lista=it=>h('ul',{class:'leituras'},it.map(x=>h('li',null,h('b',null,x.t),x.d)));
/* nas outras línguas o latim fica marcado como latim, da esquerda para a direita também na página em árabe */
const lat=(c,trad)=>trad&&window.AC.idioma?{class:c,lang:'la',dir:'ltr'}:{class:c};
function parte(p,trad){return h('article',{class:'card parte-missa'},h('h3',null,p.nome),
  p.o_que_e?h('p',{style:'margin:8px 0'},p.o_que_e):null,
  p.fiel?h('div',{class:'fiel'},h('b',null,'O que fazer: '),p.fiel):null,
  p.dialogo&&p.dialogo.length?h('ul',{class:'dialogo'},p.dialogo.map(d=>h('li',null,d.s?h('span',lat('s',trad),'℣. '+d.s+' '):null,d.p?h('span',lat('p',trad),'℟. '+d.p):null,d.pt?h('span',{class:'pt'},d.pt):null))):null,
  p.oracao?h('details',{style:'margin-top:8px'},h('summary',null,trad?'Texto em latim e tradução':'Texto da oração'),h('div',lat(trad?'latim':'oracao-txt',trad),p.oracao),p.oracao_pt?h('div',{class:'oracao-txt',style:'margin-top:8px'},p.oracao_pt):null):null);}
const corpo=h('div');
function mostrar(f){forma=f; gravar('ac-missa-forma',f); corpo.textContent='';
  const F=M.formas.find(x=>x.id===f)||M.formas[0];
  document.querySelectorAll('.abas button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===f));
  corpo.append(h('p',{class:'sub'},F.sub),h('p',null,F.resumo),
    ...F.ritos.map(r=>h('section',null,h('div',{class:'ritonome'},r.nome),r.partes.map(p=>parte(p,f==='tradicional')))));}
montar(app,topo([['Início','index.html'],['Missa']]),
  h('h1',null,'A Santa Missa'),
  h('section',{class:'card',style:'margin-top:16px'},h('h2',{style:'margin-top:0'},M.intro.titulo),M.intro.paragrafos.map(p=>h('p',null,p))),
  h('section',{class:'parte'},h('header',null,h('h2',null,M.antes.titulo)),h('div',{class:'card'},lista(M.antes.itens))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Parte por parte')),
    h('div',{class:'abas',role:'tablist'},M.formas.map(F=>h('button',{role:'tab','data-f':F.id,onclick:()=>mostrar(F.id)},F.nome))),corpo),
  h('section',{class:'parte'},h('header',null,h('h2',null,M.depois.titulo)),h('div',{class:'card'},lista(M.depois.itens))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Diferenças entre as duas formas')),h('div',{class:'card'},lista(M.diferencas))),
  h('section',{class:'parte',id:'glossario'},h('header',null,h('h2',null,'Glossário')),h('div',{class:'card'},lista(M.glossario))),
  h('p',{class:'fonte'},'Explicações do Tolle Lege. Respostas do povo conforme o Missal Romano em uso no Brasil; textos latinos do Missal de 1962.'));
mostrar(forma);
})();
