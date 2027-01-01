(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), O=window.ORACOES;
const hoje=new Date(), dow=hoje.getDay();
const L=window.LITURGIA.dia(hoje), pascoa=L.tempo==='pascoa';
const chaveMist=[ 'gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][dow];
function oracao(o,aberta){return h('details',{class:'card',id:o.id,style:'scroll-margin-top:88px',open:(aberta||o.id===daHora)||null},h('summary',null,o.titulo),
  h('div',{class:'dentro'},o.quando?h('p',{class:'aviso',style:'margin-top:0'},o.quando):null,
    h('div',{class:'oracao-txt'},o.texto),o.latim?h('div',window.AC.idioma?{class:'latim',lang:'la',dir:'ltr'}:{class:'latim'},o.latim):null,o.nota?h('p',{class:'aviso'},o.nota):null));}
const M=O.terco.misterios;
/* a oração da hora fica aberta; busca e atalhos para os grupos */
const DH={angelus:pascoa?'regina-caeli':'angelus',manha:'oracao-da-manha',noite:'oracao-da-noite',miseri:null}; const hora=window.AC.idioma&&window.AC.idioma.hora; if(hora) Object.assign(DH,hora);
const daHora=DH[window.AC.oracaoDaHora(hoje)];
const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nada=h('p',{class:'aviso',hidden:true},'Nenhuma oração com essa palavra. Tente outra, como “Maria” ou “noite”.');
const filtrar=v=>{const q=sem(v.trim()); let achou=0;
  document.querySelectorAll('.lista-or details').forEach(d=>{const ok=!q||sem(d.textContent).includes(q); d.hidden=!ok; if(ok) achou++; if(q&&ok&&q.length>2) d.open=sem(d.querySelector('summary').textContent).includes(q)||d.open;});
  document.querySelectorAll('section.parte[data-grupo]').forEach(s=>{s.hidden=!!q&&!s.querySelector('.lista-or details:not([hidden])');});
  nada.hidden=!q||achou>0;};
const busca=h('div',{class:'or-busca'},
  h('input',{type:'search',placeholder:'Procurar oração, por exemplo: São José',"aria-label":'Procurar oração',oninput:e=>filtrar(e.target.value)}),
  nada,
  h('nav',{class:'or-chips','aria-label':'Grupos de orações'},O.grupos.map(g=>h('a',{href:'#g-'+g.id},g.nome)),h('a',{href:'#terco'},'Terço'),h('a',{href:'#misericordia'},'Misericórdia'),window.AC.tem('devocoes.html')?h('a',{href:'devocoes.html'},'Novenas e devoções'):null));;
montar(app,topo([['Início','index.html'],['Orações']]),
  h('h1',null,'Orações'),
  h('p',{class:'sub'},'As orações do dia a dia, o terço e o Terço da Misericórdia'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Hoje'),
    h('p',null,'Mistérios do terço: ',h('a',{href:'#terco'},M[chaveMist].nome||chaveMist),'. Ao meio-dia: ',h('a',{href:'#'+(pascoa?'regina-caeli':'angelus')},pascoa?'Regina Caeli (Tempo Pascal)':'Angelus'),'.'))),
  busca,
  O.grupos.map(g=>h('section',{class:'parte',id:'g-'+g.id,'data-grupo':g.id},h('header',null,h('h2',null,g.nome)),h('div',{class:'lista-or'},g.oracoes.map(o=>oracao(o))))),
  h('section',{class:'parte',id:'terco'},h('header',null,h('h2',null,'O Santo Terço')),
    h('p',null,h('a',{class:'btn',href:'terco.html?m='+chaveMist},'Rezar o terço de hoje passo a passo')),
    h('div',{class:'card'},h('h3',null,'Como rezar'),h('ol',{class:'perg',style:'margin-top:12px'},O.terco.como.map(x=>h('li',null,x.replace(/^\d+\.\s*/,''))))),
    ['gozosos','luminosos','dolorosos','gloriosos'].map(k=>h('details',{class:'card',open:k===chaveMist||null,style:'margin-top:12px'},
      h('summary',null,(M[k].nome||k)+(k===chaveMist?' (hoje)':'')),
      h('div',{class:'dentro'},h('p',{class:'aviso',style:'margin-top:0'},'Rezados na '+M[k].dias),
        M[k].lista.map(x=>h('div',{class:'art'},h('b',null,x.t),' ',x.ref?window.AC.semBiblia?h('span',{class:'tag'},x.ref):h('a',{class:'tag',href:window.REF.url(x.ref.split(';')[0])||'#'},x.ref):null,h('p',{style:'margin:4px 0 12px'},x.m))))))),
  h('section',{class:'parte',id:'misericordia'},h('header',null,h('h2',null,'Terço da Divina Misericórdia')),
    h('div',{class:'card'},O.divina_misericordia.nota?h('p',{class:'aviso',style:'margin-top:0'},O.divina_misericordia.nota):null,
      h('ol',{class:'perg'},O.divina_misericordia.como.map(x=>h('li',null,x.replace(/^\d+\.\s*/,'')))),
      O.divina_misericordia.oracoes.map(o=>typeof o==='string'?h('p',{class:'oracao-txt'},o):h('div',{style:'margin-top:12px'},h('b',null,o.titulo),h('div',{class:'oracao-txt'},o.texto))))),
  h('p',{class:'fonte'},'Orações tradicionais da Igreja. Os textos marcados como explicação são do Tolle Lege.'));
if(location.hash){const el=document.getElementById(decodeURIComponent(location.hash.slice(1))); if(el){if(el.tagName==='DETAILS') el.open=true; el.scrollIntoView();}}
})();
