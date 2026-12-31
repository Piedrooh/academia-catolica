/* Tolle Lege: utilidades comuns. Sem dependências externas. */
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
/* modo claro (Manuscrito iluminado) e escuro (Basílica): escolha salva no aparelho; sem escolha, segue o aparelho */
function temaAtual(){try{const t=localStorage.getItem('ac-tema'); if(t==='claro'||t==='escuro') return t;}catch(e){} return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'escuro':'claro';}
function aplicarTema(t){document.documentElement.dataset.tema=t; document.querySelectorAll('meta[name=theme-color]').forEach(m=>{m.content=t==='escuro'?'#140e0b':'#efe4cc'; m.removeAttribute('media');});}
aplicarTema(temaAtual());
if(window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{try{if(!localStorage.getItem('ac-tema')) aplicarTema(temaAtual());}catch(e){}});
const ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v;}catch(e){return d;}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const CRUZ='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect class="lb" x="1.2" y="1.2" width="45.6" height="45.6" rx="3" stroke-width="2.4"/><rect class="lf" x="5" y="5" width="38" height="38" rx="1.5" stroke-width=".9"/><path class="li" d="M21.2 8.5h5.6l-1 2.2v4.6h4.2l2.4-1v6l-2.4-1h-4.2v12.7h-3.6V19.3h-4.2l-2.4 1v-6l2.4 1h4.2v-4.6z"/><path class="li" d="M24 33.4c-3.9-2.4-9.4-2.6-13.6-1.2v7.4c4.2-1.4 9.7-1.2 13.6 1.4 3.9-2.6 9.4-2.8 13.6-1.4v-7.4c-4.2-1.4-9.7-1.2-13.6 1.2z"/><path class="ll" stroke-width=".8" d="M24 33.6v7.2M13 35.2c2.8-.6 5.8-.4 8.4.6M13 37.6c2.8-.6 5.8-.4 8.4.6M35 35.2c-2.8-.6-5.8-.4-8.4.6M35 37.6c-2.8-.6-5.8-.4-8.4.6"/></svg>';
const ORN='<svg class="orn" viewBox="0 0 180 14" aria-hidden="true"><path d="M0 7h70M110 7h70" stroke="currentColor" stroke-width="1"/><path fill="currentColor" d="M88 1h4v4h4v4h-4v4h-4V9h-4V5h4z"/><circle cx="76" cy="7" r="2" fill="currentColor"/><circle cx="104" cy="7" r="2" fill="currentColor"/></svg>';
/* menu lateral: só aparecem as páginas que já existem (PAGINAS) */
const MENU=[
 ['Início',[['Início','index.html']]],
 ['Estudo',[['Catecismo','catecismo.html'],['Compêndio em perguntas','compendio.html'],['Concílio Vaticano II','vaticano2.html'],['Doutrina Social','doutrina-social.html'],['Direito Canônico','direito-canonico.html']]],
 ['Escritura',[['Bíblia','biblia.html'],['Plano de leitura','plano.html'],['Evangelho do dia','evangelho.html']]],
 ['Oração',[['Orações','oracoes.html'],['Terço','terco.html'],['Percurso de devoção','devocoes.html'],['Exame para a confissão','exame.html'],['Santo do dia','santo.html']]],
 ['Liturgia',[['Missal do dia','missal.html'],['Liturgia das Horas','horas.html'],['Calendário litúrgico','liturgia.html'],['Missa','missa.html']]],
 ['Igreja',[['Papa e notícias','noticias.html'],['Papas e documentos','papas.html'],['Visitas virtuais','visitas.html']]],
 ['Meu espaço',[['Meu caderno','caderno.html']]],
 ['Sobre o site',[['Sobre e créditos','sobre.html'],['Privacidade','privacidade.html']]]];
const PAGINAS=['index.html','catecismo.html','compendio.html','vaticano2.html','doutrina-social.html','direito-canonico.html','biblia.html','plano.html','evangelho.html','oracoes.html','terco.html','devocoes.html','exame.html','santo.html','liturgia.html','missal.html','horas.html','missa.html','noticias.html','papas.html','visitas.html','caderno.html','sobre.html','privacidade.html'];
function gaveta(){
  const atual=location.pathname.split('/').pop()||'index.html';
  const fundo=h('div',{class:'gaveta-fundo',onclick:()=>fechar()});
  const g=h('nav',{class:'gaveta','aria-label':'Menu',id:'gaveta'},
    h('div',{class:'alca','aria-hidden':'true'}),
    h('div',{class:'gaveta-topo'},h('b',null,'Tolle Lege'),h('button',{class:'fechar','aria-label':'Fechar menu',onclick:()=>fechar()},'×')),
    MENU.map(([grupo,itens])=>{const ok=itens.filter(i=>PAGINAS.includes(i[1])); if(!ok.length) return null;
      return h('div',{class:'gaveta-grupo'},grupo!=='Início'?h('div',{class:'gaveta-rot'},grupo):null,ok.map(([t,u])=>h('a',{href:u,class:u===atual?'ativo':null},h('span',{class:'gi',html:ic(ICMENU[u]||'cross')}),t)));}),
    instalado()?null:h('div',{class:'gaveta-grupo'},h('button',{class:'btn gaveta-app',onclick:()=>{fechar();instalar();}},'Baixar o app')));
  function fechar(){document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded','false'); g.style.transform='';}
  /* no celular o menu sobe de baixo: arraste para baixo para fechar */
  let y0=null,dy=0,t0=0;
  const folha=()=>matchMedia('(max-width:760px)').matches;
  g.addEventListener('pointerdown',e=>{if(!folha()||(g.scrollTop>0&&!e.target.closest('.alca,.gaveta-topo')))return; y0=e.clientY; dy=0; t0=Date.now();});
  g.addEventListener('pointermove',e=>{if(y0==null)return; dy=Math.max(0,e.clientY-y0); if(dy>6){g.classList.add('arrastando'); g.style.transform='translateY('+dy+'px)';}});
  const soltar=()=>{if(y0==null)return; const v=dy/Math.max(1,Date.now()-t0); g.classList.remove('arrastando'); y0=null;
    if(dy>110||v>0.6) fechar(); else g.style.transform='';};
  g.addEventListener('pointerup',soltar); g.addEventListener('pointercancel',soltar);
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
      h('p',{style:'margin:16px 0 0'},h('button',{class:'btn',onclick:()=>fundo.remove()},'Entendi'))));
  document.body.append(fundo); fundo.querySelector('button').focus();
}
async function instalar(){
  if(instalado()) return aviso('O app já está instalado',['Abra o Tolle Lege pelo ícone na tela inicial do celular.']);
  if(pedido){ pedido.prompt(); const r=await pedido.userChoice.catch(()=>null); if(r&&r.outcome==='accepted'){pedido=null;} return; }
  if(ehIOS()) return aviso('Instalar no iPhone ou iPad',['Abra este site no Safari.','Toque no botão Compartilhar (o quadrado com a seta para cima).','Escolha “Adicionar à Tela de Início” e depois “Adicionar”.']);
  aviso('Instalar o app',['No Chrome do celular, toque no menu ⋮ no canto de cima.','Escolha “Instalar app” ou “Adicionar à tela inicial”.','Confirme. O ícone do Tolle Lege aparece na tela inicial e funciona sem internet.']);
}
const ic=(n,c)=>{const v=(window.ICONES||{})[n]||''; return c? v.replace('class="ic"','class="ic '+c+'"') : v;};
const ICB={ini:()=>ic('church-2'),cic:()=>ic('bible-1'),bib:()=>ic('bible-2'),ter:()=>ic('rosary'),
 mais:()=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'};
const ICMENU={'index.html':'church-2','sobre.html':'scroll','privacidade.html':'confessional','catecismo.html':'bible-1','compendio.html':'commandments','vaticano2.html':'church-1','doutrina-social.html':'heart','direito-canonico.html':'scroll','biblia.html':'bible-2','plano.html':'reading-1','evangelho.html':'gospel','oracoes.html':'praying-hands','terco.html':'rosary','devocoes.html':'praying-hands','exame.html':'confessional','santo.html':'saint','liturgia.html':'liturgical-calendar','missa.html':'chalice','missal.html':'altar','horas.html':'reading-1','papas.html':'st-peter','noticias.html':'scroll','visitas.html':'window-1','caderno.html':'reading-2'};
function barraBaixo(abrirMenu){
  const atual=location.pathname.split('/').pop()||'index.html';
  const grupo={'index.html':'ini','catecismo.html':'cic','aula.html':'cic','compendio.html':'cic','biblia.html':'bib','evangelho.html':'bib','plano.html':'bib','terco.html':'ter','oracoes.html':'ter'}[atual]||'mais';
  const it=(k,t,u)=>h('a',{href:u,class:k===grupo?'ativo':null,'aria-current':k===grupo?'page':null},h('span',{html:ICB[k]()}),t,k===grupo?h('i',{class:'traco'}):null);
  return h('nav',{class:'barra-baixo','aria-label':'Atalhos'},it('ini','Início','index.html'),it('cic','Catecismo','catecismo.html'),it('bib','Bíblia','biblia.html'),it('ter','Rezar','terco.html'),
    h('button',{class:grupo==='mais'?'ativo':null,onclick:abrirMenu},h('span',{html:ICB.mais()}),'Mais',grupo==='mais'?h('i',{class:'traco'}):null));
}
function topo(migalhas){
  const palitos=gaveta();
  document.body.append(barraBaixo(()=>palitos.click()));
  const atual=location.pathname.split('/').pop()||'index.html';
  const voltar=instalado()&&atual!=='index.html'? h('button',{class:'voltar','aria-label':'Voltar',onclick:()=>{ if(history.length>1) history.back(); else location.href='index.html'; }},'‹'):null;
  const SOL='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const LUA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const modo=h('button',{class:'modo'});
  const pintar=()=>{const e=document.documentElement.dataset.tema==='escuro'; modo.innerHTML=e?SOL:LUA; modo.setAttribute('aria-label',e?'Mudar para o modo claro':'Mudar para o modo escuro'); modo.title=modo.getAttribute('aria-label');};
  modo.onclick=()=>{const n=document.documentElement.dataset.tema==='escuro'?'claro':'escuro'; try{localStorage.setItem('ac-tema',n);}catch(e){} aplicarTema(n); pintar();};
  pintar();
  const t=h('header',{class:'top'},
    voltar,palitos,
    h('a',{class:'marca',href:'index.html',html:CRUZ+'<span><b>Tolle Lege</b><small>Biblioteca Católica</small></span>'}),
    h('nav',{class:'top-links','aria-label':'Atalhos'},[['Catecismo','catecismo.html'],['Bíblia','biblia.html'],['Orações','oracoes.html'],['Missal do dia','missal.html'],['Santo do dia','santo.html']].map(([t,u])=>h('a',{href:u,class:u===atual?'ativo':null,'aria-current':u===atual?'page':null},t))),
    modo);
  const w=document.createDocumentFragment(); w.append(t);
  if(migalhas) w.append(h('nav',{class:'migalha','aria-label':'Caminho'}, migalhas.map((m,i)=>[i?' › ':'', m[1]? h('a',{href:m[1]},m[0]) : m[0]])));
  return w;
}

/* aviso rápido no rodapé da tela, por exemplo "Salvo no caderno" */
let caixaAviso=null,tAviso=0;
function toast(msg){
  if(!caixaAviso){caixaAviso=h('div',{class:'toast',role:'status','aria-live':'polite'}); document.body.append(caixaAviso);}
  caixaAviso.textContent=msg; caixaAviso.classList.remove('vis'); void caixaAviso.offsetWidth; caixaAviso.classList.add('vis');
  clearTimeout(tAviso); tAviso=setTimeout(()=>caixaAviso.classList.remove('vis'),2200);
}
/* abas com um traço que desliza até a escolhida */
function abasComTraco(raiz){
  (raiz||document).querySelectorAll('.abas:not([data-traco])').forEach(ab=>{
    ab.dataset.traco='1'; const ind=h('i',{class:'abas-ind','aria-hidden':'true'}); ab.append(ind);
    const pos=()=>{const b=ab.querySelector('button[aria-selected=true]'); if(!b){ind.style.opacity=0;return;}
      ind.style.opacity=1; ind.style.width=b.offsetWidth+'px'; ind.style.transform='translateX('+b.offsetLeft+'px)'; ind.style.top=(b.offsetTop+b.offsetHeight-3)+'px';};
    new MutationObserver(pos).observe(ab,{attributes:true,subtree:true,attributeFilter:['aria-selected']});
    addEventListener('resize',pos); setTimeout(pos,0); setTimeout(pos,300);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(pos);
    if(window.ResizeObserver){const ro=new ResizeObserver(pos); ro.observe(ab); ab.querySelectorAll('button').forEach(b=>ro.observe(b));}
  });
}
new MutationObserver(()=>abasComTraco()).observe(document.documentElement,{childList:true,subtree:true});
/* topo que encolhe ao rolar */
let encolhido=false;
addEventListener('scroll',()=>{const y=scrollY, e=encolhido? y>16 : y>64; if(e!==encolhido){encolhido=e; document.documentElement.classList.toggle('rolou',e);}},{passive:true});
/* modo de leitura: tamanho da letra e tela limpa, nas páginas de texto longo */
const LEITURA=['horas.html','evangelho.html','biblia.html','aula.html','santo-vida.html','oracoes.html','missa.html','missal.html','vaticano2.html','doutrina-social.html','direito-canonico.html','exame.html'];
const ESC=[0.9,1,1.1,1.2,1.35];
function aplicarEscala(i){document.documentElement.style.setProperty('--esc',ESC[i]); document.documentElement.classList.toggle('esc-mudada',ESC[i]!==1);}
function leitura(){
  const pag=location.pathname.split('/').pop()||'index.html'; if(!LEITURA.includes(pag)) return;
  let i=ler('ac-letra',1); if(!(i>=0&&i<ESC.length)) i=1; aplicarEscala(i);
  const sair=h('button',{class:'sair-leitura',onclick:()=>limpa(false)},'Sair da tela limpa');
  function limpa(v){document.documentElement.classList.toggle('tela-limpa',v); painel.hidden=true;}
  const mudar=d=>{i=Math.max(0,Math.min(ESC.length-1,i+d)); gravar('ac-letra',i); aplicarEscala(i); toast('Letra '+Math.round(ESC[i]*100)+'%');};
  const painel=h('div',{class:'leitura-painel card',hidden:true,role:'dialog','aria-label':'Leitura'},
    h('div',{class:'lp-linha'},h('span',null,'Tamanho da letra'),
      h('span',{class:'lp-bts'},h('button',{class:'btn leve','aria-label':'Diminuir a letra',onclick:()=>mudar(-1)},'A−'),h('button',{class:'btn leve','aria-label':'Aumentar a letra',onclick:()=>mudar(1)},'A+'))),
    h('button',{class:'btn',onclick:()=>limpa(true)},'Tela limpa para ler'));
  const bt=h('button',{class:'bt-leitura','aria-label':'Leitura: tamanho da letra e tela limpa',title:'Leitura',onclick:()=>{painel.hidden=!painel.hidden;}},'Aa');
  document.addEventListener('click',e=>{if(!painel.hidden&&!painel.contains(e.target)&&e.target!==bt) painel.hidden=true;});
  document.body.append(bt,painel,sair);
}
/* continuar de onde parou: guarda a última aula, capítulo ou documento aberto */
const LEMBRAR={'aula.html':1,'biblia.html':1,'vaticano2.html':1,'doutrina-social.html':1,'direito-canonico.html':1};
function lembrar(){
  const pag=location.pathname.split('/').pop(); if(!LEMBRAR[pag]||!location.search) return;
  const salvar=()=>{if(!location.search)return; const t=document.title.replace(/\s·\sTolle Lege$/,'').replace(/\s·\s/g,', ');
    gravar('ac-ultimo',{t,u:pag+location.search+location.hash,d:Date.now()});};
  setTimeout(salvar,800); addEventListener('pagehide',salvar);
}
document.addEventListener('DOMContentLoaded',()=>{leitura(); lembrar();});
if(document.readyState!=='loading'){leitura(); lembrar();}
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
const rodape=()=>h('footer',{class:'rodape'},h('a',{href:'sobre.html'},'Sobre e créditos'),h('a',{href:'privacidade.html'},'Privacidade'));
const montar=(el,...k)=>{el.append(...k.flat(Infinity).filter(x=>x!=null&&x!==false)); if(el.id==='app'&&!el.querySelector('.rodape')) el.append(rodape());};
function falha(el,msg){el.textContent='';el.append(h('span',null,msg+' '),h('button',{class:'btn',type:'button',style:'margin-top:8px',onclick:()=>location.reload()},'Tentar de novo'));}
/* oração da hora: Angelus às 6h, 12h e 18h; Misericórdia perto das 15h; manhã e noite no resto do dia */
function oracaoDaHora(d){const m=d.getHours()*60+d.getMinutes();
  if(m<5*60) return 'noite'; if(m<7*60) return 'angelus'; if(m<11*60+30) return 'manha'; if(m<14*60) return 'angelus';
  if(m<17*60+30) return 'miseri'; if(m<20*60) return 'angelus'; return 'noite';}
/* logo dourado (moldura desenhada) uma vez por dia */
(function(){try{const hoje=new Date().toDateString();if(localStorage.getItem('ac-dourado')===hoje)return;localStorage.setItem('ac-dourado',hoje);const d=document.documentElement;d.classList.add('dourar');setTimeout(()=>d.classList.remove('dourar'),2200);}catch(e){}})();
window.AC={oracaoDaHora,falha,toast,aplicarTema,temaAtual,ic,ICMENU,instalar,instalado,iso,deIso,CORES,bolinha,montar,h,ler,gravar,topo,ORN,CRUZ,dataLonga,MESES,progCIC};
})();
