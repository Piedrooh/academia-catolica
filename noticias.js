/* Papa e notícias: manchetes do Vatican News em português, atualizadas por uma Action a cada 2 horas. */
(function(){'use strict';
const {h,topo,montar,ler,gravar}=window.AC, app=document.getElementById('app'), P=window.PAPAS;
const q=new URLSearchParams(location.search);
const SECAO={papa:'Papa',vaticano:'Vaticano',igreja:'Igreja',mundo:'Mundo',podcast:'Podcast',africa:'África'};
const quando=iso=>{if(!iso) return ''; const d=new Date(iso), hoje=new Date(), ontem=new Date(); ontem.setDate(hoje.getDate()-1);
  const hm=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  if(d.toDateString()===hoje.toDateString()) return 'Hoje, '+hm; if(d.toDateString()===ontem.toDateString()) return 'Ontem, '+hm;
  return d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})+', '+hm;};
const seguro=u=>/^https:\/\/www\.vaticannews\.va\/pt\//.test(u)?u:null;
const item=n=>{const u=seguro(n.l); return h('article',{class:'card noticia'},
  h('div',{class:'secnome',style:'margin-top:0'},(SECAO[n.s]||'Notícia')+' · '+quando(n.data)),
  h('h3',null,u?h('a',{href:u,target:'_blank',rel:'noopener'},n.t):n.t),
  n.d?h('p',null,n.d):null,
  u?h('a',{class:'btn leve',href:u,target:'_blank',rel:'noopener'},'Ler no Vatican News'):null);};
const papa=h('div',{class:'pilha'}), todas=h('div',{class:'pilha'}), estado=h('p',{class:'aviso'},'Carregando as notícias…');
function pintar(J,velho){
  papa.textContent=''; todas.textContent='';
  const it=(J&&Array.isArray(J.itens))?J.itens:[];
  if(!it.length){estado.textContent='As notícias ainda não chegaram. Elas são atualizadas a cada 2 horas.'; return;}
  estado.textContent=(velho?'Sem internet: mostrando as notícias guardadas. ':'')+(J.atualizado?'Atualizado: '+quando(J.atualizado)+'.':'');
  const dp=it.filter(n=>n.s==='papa'||/\b(Papa|Leão XIV)\b/.test(n.t||''));
  (dp.length?dp:[h('p',{class:'aviso'},'Nenhuma notícia do Papa nesta leva. Veja a aba Notícias.')]).forEach(n=>papa.append(n.t?item(n):n));
  it.forEach(n=>todas.append(item(n)));}
fetch('data/noticias.json?t='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok) throw 0; return r.json();})
  .then(J=>{pintar(J,false); if(J&&J.itens&&J.itens.length) gravar('ac-noticias',J);})
  .catch(()=>{const g=ler('ac-noticias',null); if(g) pintar(g,true); else window.AC.falha(estado,'Não consegui carregar as notícias agora. Verifique a internet.');});
const A=P.papa_atual;
const oficiais=h('div',{class:'card'},h('h3',{style:'margin-top:0'},'Textos oficiais de '+A.nome),
  h('p',{class:'aviso',style:'margin-top:0'},'Homilias, audiências, Angelus e documentos, em português, no site da Santa Sé.'),
  h('div',{class:'extras'},P.links_papa.slice(0,7).map(l=>h('a',{href:l.url,target:'_blank',rel:'noopener'},l.t))));
const ABAS=[['papa','Papa '+A.nome,h('div',{class:'pilha'},papa,oficiais)],['todas','Notícias do dia',todas]];
let aba=ABAS.some(a=>a[0]===q.get('aba'))?q.get('aba'):'papa';
const barra=h('div',{class:'abas',role:'tablist'},ABAS.map(([id,n])=>h('button',{role:'tab','data-a':id,onclick:()=>mostrar(id)},n)));
const corpo=h('div');
function mostrar(id){barra.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.a===id));
  corpo.textContent=''; corpo.append(ABAS.find(a=>a[0]===id)[2]);}
montar(app,topo([['Início','index.html'],['Papa e notícias']]),
  h('h1',null,'Papa e notícias'),
  h('p',{class:'sub'},'O que o Papa disse e fez, e as notícias da Igreja, pelo Vatican News'),
  estado,barra,corpo,
  h('p',{class:'fonte'},'Manchetes e resumos do Vatican News (vaticannews.va), em português, atualizados a cada 2 horas. Cada notícia abre no site do Vatican News.'));
mostrar(aba);
})();
