/* Academia Católica: utilidades comuns. Sem dependências externas. */
(function(){
'use strict';
function h(tag, attrs, ...kids){
  const el=document.createElement(tag);
  if(attrs) for(const k in attrs){const v=attrs[k]; if(v==null||v===false) continue;
    if(k==='class') el.className=v; else if(k==='html') el.innerHTML=v;
    else if(k.startsWith('on')) el.addEventListener(k.slice(2),v); else el.setAttribute(k,v===true?'':v);}
  for(const k of kids.flat(Infinity)){ if(k==null||k===false) continue; el.append(k.nodeType?k:document.createTextNode(String(k))); }
  return el;
}
const ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v;}catch(e){return d;}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const CRUZ='<svg class="cruz" viewBox="0 0 30 38" aria-hidden="true"><path fill="currentColor" d="M12 0h6v10h10v6H18v22h-6V16H2v-6h10z"/></svg>';
const ORN='<svg class="orn" viewBox="0 0 180 14" aria-hidden="true"><path d="M0 7h70M110 7h70" stroke="currentColor" stroke-width="1"/><path fill="currentColor" d="M88 1h4v4h4v4h-4v4h-4V9h-4V5h4z"/><circle cx="76" cy="7" r="2" fill="currentColor"/><circle cx="104" cy="7" r="2" fill="currentColor"/></svg>';
/* menu lateral: só aparecem as páginas que já existem (PAGINAS) */
const MENU=[
 ['Início',[['Início','index.html']]],
 ['Estudo',[['Catecismo','catecismo.html'],['Compêndio em perguntas','compendio.html'],['Concílio Vaticano II','vaticano2.html'],['Doutrina Social','doutrina-social.html'],['Direito Canônico','direito-canonico.html']]],
 ['Escritura',[['Bíblia','biblia.html'],['Plano de leitura','plano.html'],['Evangelho do dia','evangelho.html']]],
 ['Oração',[['Orações','oracoes.html'],['Terço','terco.html'],['Exame para a confissão','exame.html'],['Santo do dia','santo.html']]],
 ['Liturgia',[['Calendário litúrgico','liturgia.html'],['Missa','missa.html']]],
 ['Igreja',[['Papas e documentos','papas.html'],['Visitas virtuais','visitas.html']]],
 ['Meu espaço',[['Meu caderno','caderno.html']]]];
const PAGINAS=['index.html','catecismo.html','compendio.html','vaticano2.html','doutrina-social.html','direito-canonico.html','biblia.html','plano.html','evangelho.html','oracoes.html','terco.html','exame.html','santo.html','liturgia.html','missa.html','papas.html','visitas.html','caderno.html'];
function gaveta(){
  const atual=location.pathname.split('/').pop()||'index.html';
  const fundo=h('div',{class:'gaveta-fundo',onclick:()=>fechar()});
  const g=h('nav',{class:'gaveta','aria-label':'Menu',id:'gaveta'},
    h('div',{class:'gaveta-topo'},h('b',null,'Academia Católica'),h('button',{class:'fechar','aria-label':'Fechar menu',onclick:()=>fechar()},'×')),
    MENU.map(([grupo,itens])=>{const ok=itens.filter(i=>PAGINAS.includes(i[1])); if(!ok.length) return null;
      return h('div',{class:'gaveta-grupo'},grupo!=='Início'?h('div',{class:'gaveta-rot'},grupo):null,ok.map(([t,u])=>h('a',{href:u,class:u===atual?'ativo':null},t)));}));
  function fechar(){document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded','false');}
  const btn=h('button',{class:'palitos','aria-label':'Abrir menu','aria-controls':'gaveta','aria-expanded':'false',onclick:()=>{document.body.classList.add('menu-aberto'); btn.setAttribute('aria-expanded','true'); g.querySelector('a')&&g.querySelector('a').focus();},html:'<span></span><span></span><span></span>'});
  document.addEventListener('keydown',e=>{if(e.key==='Escape') fechar();});
  document.body.append(fundo,g);
  return btn;
}
function topo(migalhas){
  const t=h('header',{class:'top'},
    gaveta(),
    h('a',{class:'marca',href:'index.html',html:CRUZ+'<span><b>Academia Católica</b><small>Fé, Escritura, oração e liturgia</small></span>'}));
  const w=document.createDocumentFragment(); w.append(t);
  if(migalhas) w.append(h('nav',{class:'migalha','aria-label':'Caminho'}, migalhas.map((m,i)=>[i?' › ':'', m[1]? h('a',{href:m[1]},m[0]) : m[0]])));
  return w;
}
/* app instalável e offline */
if('serviceWorker' in navigator && location.protocol==='https:') window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
function dataLonga(d){return DIAS[d.getDay()]+', '+d.getDate()+' de '+MESES[d.getMonth()]+' de '+d.getFullYear();}
/* progresso do Catecismo */
const progCIC=()=>ler('ac-cic-feitas',{});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const deIso=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||''); return m? new Date(+m[1],+m[2]-1,+m[3]) : null;};
const CORES={verde:'#3f7a3a',roxo:'#5b2a7a',branco:'#f4f0e6',vermelho:'#a3221c',rosa:'#d98aa4',preto:'#222'};
const bolinha=c=>h('span',{class:'corlit',style:'background:'+(CORES[c]||'#ccc'),title:c});
const montar=(el,...k)=>el.append(...k.flat(Infinity).filter(x=>x!=null&&x!==false));
window.AC={iso,deIso,CORES,bolinha,montar,h,ler,gravar,topo,ORN,CRUZ,dataLonga,MESES,progCIC};
})();
