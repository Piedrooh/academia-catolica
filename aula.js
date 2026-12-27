(function(){'use strict';
const {h,topo,ler,gravar}=window.AC, app=document.getElementById('app'), C=window.CIC;
const q=new URLSearchParams(location.search), todas=C.partes.flatMap(p=>p.aulas.map(a=>({...a,parte:p})));
let i=todas.findIndex(a=>a.id===q.get('a')); if(i<0) i=0;
const A=todas[i], par=parseInt(q.get('p'),10);
document.title='Aula '+A.n+' · '+A.titulo+' · Academia Católica';
const feitas=ler('ac-cic-feitas',{}), notas=ler('ac-notas',{});
let aba=q.get('aba')|| (par? 'texto':'estudo');
const urlItem=it=>it.url;
const iframe=h('iframe',{title:'Texto oficial do Catecismo: '+A.titulo,loading:'lazy',referrerpolicy:'strict-origin-when-cross-origin'});
let itemAtual = par? A.itens.find(it=>par>=it.ini&&par<=it.fim) : A.itens[0];
function abrir(it){ itemAtual=it; iframe.src=urlItem(it); link.href=urlItem(it); rot.textContent=it.titulo+' · §'+it.ini+' a §'+it.fim; }
const link=h('a',{class:'btn leve',target:'_blank',rel:'noopener'},'Abrir em nova aba');
const rot=h('span',null);
const painelTexto=h('div',null,
  A.itens.length>1? h('div',{class:'saltos'},A.itens.map(it=>h('button',{onclick:()=>abrir(it)},it.titulo.split(' · ')[0]+' (§'+it.ini+')'))):null,
  par? h('p',{class:'aviso'},'Você procurou o §'+par+'. Ele está nesta parte; role a página até o número '+par+'.'):null,
  h('div',{class:'leitor'},h('div',{class:'barra2'},rot,h('span',{class:'sp'}),link),iframe),
  h('p',{class:'aviso'},'Texto oficial e completo do Catecismo, aberto direto do site da Santa Sé. Se ele não aparecer aqui, use “Abrir em nova aba”.'));
const painelEstudo=h('div',null,A.itens.map(it=>h('article',{class:'card art'},
  h('div',{class:'par'},'§'+it.ini+' a §'+it.fim),
  h('h3',null,h('a',{href:'#',onclick:e=>{e.preventDefault();abrir(it);mostrar('texto');}},it.titulo)),
  h('p',null,it.resumo),
  h('ul',null,it.pontos.map(x=>h('li',null,x))),
  h('div',{class:'bib'},h('span',{class:'tag'},'Na Bíblia:'),it.biblia.map(b=>{const u=window.REF&&window.REF.url(b); return u?h('a',{class:'tag',href:u,target:'_blank'},b):h('span',{class:'tag'},b);})),
  h('p',{style:'margin:12px 0 0'},h('a',{href:'#',onclick:e=>{e.preventDefault();abrir(it);mostrar('texto');}},'Ler esta parte no Catecismo ›')))));
const ta=h('textarea',{placeholder:'Escreva aqui o que você aprendeu, dúvidas e propósitos. Fica salvo só neste aparelho.'},notas[A.id]||'');
let tm; ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const n=ler('ac-notas',{}); if(ta.value.trim()) n[A.id]=ta.value; else delete n[A.id]; gravar('ac-notas',n);},400);});
const painelRev=h('div',null,h('div',{class:'card'},h('h3',null,'Perguntas para revisar'),
  h('ol',{class:'perg',style:'margin-top:12px'},A.itens.flatMap(it=>it.perguntas).map(x=>h('li',null,x)))),
  h('h2',null,'Minhas anotações'),ta);
const paineis={estudo:painelEstudo,texto:painelTexto,revisao:painelRev};
const botoes={};
function mostrar(k){aba=k;for(const n in paineis){paineis[n].hidden=n!==k;botoes[n].setAttribute('aria-selected',n===k);} if(k==='texto'&&!iframe.src) abrir(itemAtual); window.scrollTo({top:0});}
const concl=h('button',{class:'btn'+(feitas[A.id]?' leve':''),onclick:()=>{const f=ler('ac-cic-feitas',{}); if(f[A.id]) delete f[A.id]; else f[A.id]=Date.now(); gravar('ac-cic-feitas',f); concl.textContent=f[A.id]?'Aula concluída ✓':'Marcar como concluída'; concl.className='btn'+(f[A.id]?' leve':'');}},
  feitas[A.id]?'Aula concluída ✓':'Marcar como concluída');
const ant=todas[i-1], prox=todas[i+1];
window.AC.montar(app,topo([['Início','index.html'],['Catecismo','catecismo.html'],['Aula '+A.n]]),
  h('div',{class:'secnome',style:'margin-top:0'},A.parte.nome+' · '+A.parte.sub+(A.secao?' · '+A.secao.split(' · ')[0]:'')),
  h('h1',null,(A.rotulo?A.rotulo+': ':'')+A.titulo),
  h('p',{class:'sub'},'Aula '+A.n+' de '+todas.length+' · §'+A.ini+' a §'+A.fim+' · '+A.itens.length+(A.itens.length>1?' partes':' parte')),
  h('div',{class:'abas',role:'tablist'},[['estudo','Guia de estudo'],['texto','Texto oficial'],['revisao','Revisão e caderno']].map(([k,t])=>botoes[k]=h('button',{role:'tab',onclick:()=>mostrar(k)},t))),
  painelEstudo,painelTexto,painelRev,
  h('div',{class:'rodape-aula'},
    ant?h('a',{class:'btn leve',href:'aula.html?a='+ant.id},'‹ Aula '+ant.n):h('span'),
    concl,
    prox?h('a',{class:'btn leve',href:'aula.html?a='+prox.id},'Aula '+prox.n+' ›'):h('a',{class:'btn leve',href:'catecismo.html'},'Voltar ao índice')),
  h('p',{class:'fonte'},C.fonte+' Guias de estudo escritos pela Academia Católica.'));
mostrar(aba);
})();
