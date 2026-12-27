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
      return h('div',{class:'gaveta-grupo'},grupo!=='Início'?h('div',{class:'gaveta-rot'},grupo):null,ok.map(([t,u])=>h('a',{href:u,class:u===atual?'ativo':null},t)));}),
    instalado()?null:h('div',{class:'gaveta-grupo'},h('button',{class:'btn gaveta-app',onclick:()=>{fechar();instalar();}},'Baixar o app')));
  function fechar(){document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded','false');}
  const btn=h('button',{class:'palitos','aria-label':'Abrir menu','aria-controls':'gaveta','aria-expanded':'false',onclick:()=>{document.body.classList.add('menu-aberto'); btn.setAttribute('aria-expanded','true'); g.querySelector('a')&&g.querySelector('a').focus();},html:'<span></span><span></span><span></span>'});
  document.addEventListener('keydown',e=>{if(e.key==='Escape') fechar();});
  document.body.append(fundo,g);
  return btn;
}
/* app: instalação, barra de baixo no celular e botão de voltar dentro do app */
let pedido=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault(); pedido=e; document.documentElement.classList.add('pode-instalar');});
window.addEventListener('appinstalled',()=>{pedido=null; document.documentElement.classList.add('app-instalado');});
const instalado=()=>window.matchMedia&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches)||navigator.standalone===true;
const ehIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function aviso(titulo,passos){
  const fundo=h('div',{class:'modal-fundo',onclick:e=>{if(e.target===fundo) fundo.remove();}},
    h('div',{class:'modal card',role:'dialog','aria-modal':'true','aria-label':titulo},
      h('h3',{style:'margin-top:0'},titulo),h('ol',{class:'perg'},passos.map(x=>h('li',null,x))),
      h('p',{style:'margin:14px 0 0'},h('button',{class:'btn',onclick:()=>fundo.remove()},'Entendi'))));
  document.body.append(fundo); fundo.querySelector('button').focus();
}
async function instalar(){
  if(instalado()) return aviso('O app já está instalado',['Abra a Academia Católica pelo ícone na tela inicial do celular.']);
  if(pedido){ pedido.prompt(); const r=await pedido.userChoice.catch(()=>null); if(r&&r.outcome==='accepted'){pedido=null;} return; }
  if(ehIOS()) return aviso('Instalar no iPhone ou iPad',['Abra este site no Safari.','Toque no botão Compartilhar (o quadrado com a seta para cima).','Escolha “Adicionar à Tela de Início” e depois “Adicionar”.']);
  aviso('Instalar o app',['No Chrome do celular, toque no menu ⋮ no canto de cima.','Escolha “Instalar app” ou “Adicionar à tela inicial”.','Confirme. O ícone da Academia Católica aparece na tela inicial e funciona sem internet.']);
}
const ICB={
 ini:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
 cic:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
 bib:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 7h2v3h3v2h-3v5h-2v-5H8v-2h3z" fill="currentColor"/></svg>',
 ter:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="1.6 2"/><path d="M12 13v3M10 18h4M12 16v6" stroke="currentColor" stroke-width="1.8"/></svg>',
 mais:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8"/></svg>'};
function barraBaixo(abrirMenu){
  const atual=location.pathname.split('/').pop()||'index.html';
  const grupo={'index.html':'ini','catecismo.html':'cic','aula.html':'cic','compendio.html':'cic','biblia.html':'bib','evangelho.html':'bib','plano.html':'bib','terco.html':'ter','oracoes.html':'ter'}[atual]||'mais';
  const it=(k,t,u)=>h('a',{href:u,class:k===grupo?'ativo':null,'aria-current':k===grupo?'page':null},h('span',{html:ICB[k]}),t);
  return h('nav',{class:'barra-baixo','aria-label':'Atalhos'},it('ini','Início','index.html'),it('cic','Catecismo','catecismo.html'),it('bib','Bíblia','biblia.html'),it('ter','Rezar','terco.html'),
    h('button',{class:grupo==='mais'?'ativo':null,onclick:abrirMenu},h('span',{html:ICB.mais}),'Mais'));
}
function topo(migalhas){
  const palitos=gaveta();
  document.body.append(barraBaixo(()=>palitos.click()));
  const atual=location.pathname.split('/').pop()||'index.html';
  const voltar=instalado()&&atual!=='index.html'? h('button',{class:'voltar','aria-label':'Voltar',onclick:()=>{ if(history.length>1) history.back(); else location.href='index.html'; }},'‹'):null;
  const t=h('header',{class:'top'},
    voltar,palitos,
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
window.AC={instalar,instalado,iso,deIso,CORES,bolinha,montar,h,ler,gravar,topo,ORN,CRUZ,dataLonga,MESES,progCIC};
})();
