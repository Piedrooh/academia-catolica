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
const MENU=[['Catecismo','catecismo.html'],['Bíblia','biblia.html'],['Evangelho','evangelho.html'],['Orações','oracoes.html'],['Santo do dia','santo.html'],['Liturgia','liturgia.html'],['Missa','missa.html']];
function topo(migalhas){
  const t=h('header',{class:'top'},
    h('a',{class:'marca',href:'index.html',html:CRUZ+'<span><b>Academia Católica</b><small>Fé, Escritura, oração e liturgia</small></span>'}),
    h('span',{class:'sp'}),
    h('nav',{class:'menu','aria-label':'Seções'},MENU.map(([t,u])=>h('a',{href:u,class:location.pathname.endsWith('/'+u)?'ativo':null},t))));
  const w=document.createDocumentFragment(); w.append(t);
  if(migalhas) w.append(h('nav',{class:'migalha','aria-label':'Caminho'}, migalhas.map((m,i)=>[i?' › ':'', m[1]? h('a',{href:m[1]},m[0]) : m[0]])));
  return w;
}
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
