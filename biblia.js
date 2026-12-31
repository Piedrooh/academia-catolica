(function(){'use strict';
const {h,topo,ler,gravar,ORN}=window.AC, app=document.getElementById('app'), L=window.BIBLIA_LIVROS;
const q=new URLSearchParams(location.search);
const livro=L.find(b=>b.c===q.get('l'));
const fonte=()=>h('p',{class:'fonte'},window.BIBLIA_CREDITO,window.AC.idioma?null:[' ',h('a',{href:'https://tomaele.com.br',target:'_blank',rel:'noopener'},'tomaele.com.br')]);
/* tocar num livro mostra os capítulos ali mesmo; livro de um capítulo só abre direto */
function abrirCaps(e,b){
  if(b.caps<2) return; e.preventDefault();
  const a=e.currentTarget, grade=a.parentNode, velho=document.querySelector('.caps-painel'), mesmo=a.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.livro[aria-expanded=true]').forEach(x=>x.setAttribute('aria-expanded','false'));
  if(velho) velho.remove(); if(mesmo) return;
  a.setAttribute('aria-expanded','true');
  const p=h('div',{class:'caps-painel',role:'region','aria-label':'Capítulos de '+b.n},
    h('div',{class:'secnome',style:'margin-top:0'},b.n+': escolha o capítulo'),
    h('div',{class:'caps-grade'},Array.from({length:b.caps},(_,i)=>h('a',{href:'biblia.html?l='+b.c+'&c='+(i+1)},String(i+1)))));
  /* o painel entra logo depois da linha do livro tocado */
  const itens=[...grade.children].filter(x=>x.classList.contains('livro')), top=a.offsetTop;
  let depois=a; itens.forEach(x=>{if(x.offsetTop===top) depois=x;});
  depois.after(p); p.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function indice(){
  const ult=ler('ac-biblia-ult',null);
  const ir=()=>{const v=document.getElementById('ref').value; const u=window.REF.url(window.AC.idioma?window.AC.idioma.digitada(v):v); if(u) location.href=u; else document.getElementById('msg').textContent=window.AC.T('Não reconheci essa referência. Exemplos: Jo 3,16, Gn 1 ou Sl 22');};
  window.AC.montar(app,topo([['Início','index.html'],['Bíblia']]),
    h('h1',null,'Bíblia Sagrada'),
    h('p',{class:'sub'},'Os 73 livros, na tradução católica do Padre Antônio Pereira de Figueiredo'),
    h('div',{class:'card',style:'margin-top:16px'},h('div',{class:'ferr'},
      ult? h('a',{class:'btn',href:'biblia.html?l='+ult.l+'&c='+ult.c},'Continuar: '+(L.find(b=>b.c===ult.l)||{}).n+' '+ult.c):null,
      h('span',{style:'flex:1'}),
      h('label',{for:'ref'},'Ir para'),
      h('input',{id:'ref',placeholder:'Jo 3,16',style:'width:170px',onkeydown:e=>{if(e.key==='Enter')ir();}}),
      h('button',{class:'btn leve',onclick:ir},'Ir')),
      h('p',{class:'aviso',id:'msg'},'Os Salmos seguem a numeração da Vulgata: o Salmo 23 de muitas Bíblias atuais é o Salmo 22 aqui. Ao digitar Sl 23, eu levo você ao salmo certo.')),
    ['AT','NT'].map(t=>{const gs=[...new Set(L.filter(b=>b.t===t).map(b=>b.g))];
      return h('section',{class:'parte'},h('header',null,h('h2',null,t==='AT'?'Antigo Testamento':'Novo Testamento'),h('span',null,L.filter(b=>b.t===t).length+' livros')),
        gs.map(g=>[h('div',{class:'secnome'},g),h('div',{class:'livros'},L.filter(b=>b.g===g).map(b=>h('a',{class:'livro',href:'biblia.html?l='+b.c+'&c=1','aria-expanded':b.caps>1?'false':null,onclick:e=>abrirCaps(e,b)},h('b',null,b.x||b.a),h('span',null,b.n))))]));}),
    fonte(),h('span',{html:ORN}));
}
async function capitulo(){
  const c=Math.min(Math.max(parseInt(q.get('c'),10)||1,1),livro.caps);
  const vs=(q.get('v')||'').split('-').map(Number); const v1=vs[0]||0, v2=vs[1]||v1;
  gravar('ac-biblia-ult',{l:livro.c,c});
  document.title=livro.n+' '+c+' · '+window.AC.T('Bíblia')+' · Tolle Lege';
  const corpo=h('div',{class:'card texto-biblico'},'Carregando…');
  const tam=ler('ac-biblia-tam',19);
  const nav=()=>h('div',{class:'rodape-aula nav-cap'},
    c>1?h('a',{class:'btn leve',href:'biblia.html?l='+livro.c+'&c='+(c-1)},'‹ Cap. '+(c-1)):h('span'),
    h('select',{'aria-label':'Capítulo',onchange:e=>location.href='biblia.html?l='+livro.c+'&c='+e.target.value},
      Array.from({length:livro.caps},(_,i)=>h('option',{value:i+1,selected:i+1===c},'Capítulo '+(i+1)))),
    c<livro.caps?h('a',{class:'btn leve',href:'biblia.html?l='+livro.c+'&c='+(c+1)},'Cap. '+(c+1)+' ›'):h('span'));
  window.AC.montar(app,topo([['Início','index.html'],['Bíblia','biblia.html'],[livro.n+' '+c]]),
    h('h1',null,livro.n+' '+c),
    h('p',{class:'sub'},livro.g+(livro.c==='PSA'?', com a numeração da Vulgata':'')),
    h('div',{class:'ferr',style:'margin:12px 0'},h('span',null,'Letra'),
      h('button',{class:'btn leve',onclick:()=>tamanho(-1)},'A−'),h('button',{class:'btn leve',onclick:()=>tamanho(1)},'A+')),
    nav(),corpo,nav(),fonte());
  function tamanho(d){const t=Math.min(28,Math.max(15,ler('ac-biblia-tam',19)+d)); gravar('ac-biblia-tam',t); corpo.style.fontSize=t+'px';}
  corpo.style.fontSize=tam+'px';
  try{
    const r=await fetch('data/biblia/'+livro.c+'.json'); const j=await r.json(); const cap=j.caps[c-1];
    corpo.textContent='';
    cap.forEach((t,i)=>{const n=i+1; const sp=h('span',{class:'vers'+(v1&&n>=v1&&n<=v2?' marcado':''),id:'v'+n},h('sup',null,n),' ',t,' ');
      corpo.append(sp);});
    if(v1){const el=document.getElementById('v'+v1); if(el) el.scrollIntoView({block:'center'});}
  }catch(e){AC.falha(corpo,'Não consegui carregar este capítulo. Verifique a internet.');}
}
if(livro) capitulo(); else indice();
})();
