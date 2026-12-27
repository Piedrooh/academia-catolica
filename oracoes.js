(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), O=window.ORACOES;
const hoje=new Date(), dow=hoje.getDay();
const L=window.LITURGIA.dia(hoje), pascoa=L.tempo==='pascoa';
const chaveMist=[ 'gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][dow];
function oracao(o,aberta){return h('details',{class:'card',id:o.id,open:aberta||null},h('summary',null,o.titulo),
  h('div',{class:'dentro'},o.quando?h('p',{class:'aviso',style:'margin-top:0'},o.quando):null,
    h('div',{class:'oracao-txt'},o.texto),o.latim?h('div',{class:'latim'},o.latim):null,o.nota?h('p',{class:'aviso'},o.nota):null));}
const M=O.terco.misterios;
montar(app,topo([['Início','index.html'],['Orações']]),
  h('h1',null,'Orações'),
  h('p',{class:'sub'},'As orações do dia a dia, o terço e o Terço da Misericórdia'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Hoje'),
    h('p',null,'Mistérios do terço: ',h('a',{href:'#terco'},M[chaveMist].nome||chaveMist),'. Ao meio-dia: ',h('a',{href:'#'+(pascoa?'regina-caeli':'angelus')},pascoa?'Regina Caeli (Tempo Pascal)':'Angelus'),'.'))),
  O.grupos.map(g=>h('section',{class:'parte'},h('header',null,h('h2',null,g.nome)),h('div',{class:'lista-or'},g.oracoes.map(o=>oracao(o))))),
  h('section',{class:'parte',id:'terco'},h('header',null,h('h2',null,'O Santo Terço')),
    h('p',null,h('a',{class:'btn',href:'terco.html?m='+chaveMist},'Rezar o terço de hoje passo a passo')),
    h('div',{class:'card'},h('h3',null,'Como rezar'),h('ol',{class:'perg',style:'margin-top:12px'},O.terco.como.map(x=>h('li',null,x.replace(/^\d+\.\s*/,''))))),
    ['gozosos','luminosos','dolorosos','gloriosos'].map(k=>h('details',{class:'card',open:k===chaveMist||null,style:'margin-top:10px'},
      h('summary',null,(M[k].nome||k)+(k===chaveMist?' · hoje':'')),
      h('div',{class:'dentro'},h('p',{class:'aviso',style:'margin-top:0'},'Rezados na '+M[k].dias),
        M[k].lista.map(x=>h('div',{class:'art'},h('b',null,x.t),' ',x.ref?h('a',{class:'tag',href:window.REF.url(x.ref.split(';')[0])||'#'},x.ref):null,h('p',{style:'margin:4px 0 10px'},x.m))))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Terço da Divina Misericórdia')),
    h('div',{class:'card'},O.divina_misericordia.nota?h('p',{class:'aviso',style:'margin-top:0'},O.divina_misericordia.nota):null,
      h('ol',{class:'perg'},O.divina_misericordia.como.map(x=>h('li',null,x.replace(/^\d+\.\s*/,'')))),
      O.divina_misericordia.oracoes.map(o=>typeof o==='string'?h('p',{class:'oracao-txt'},o):h('div',{style:'margin-top:12px'},h('b',null,o.titulo),h('div',{class:'oracao-txt'},o.texto))))),
  h('p',{class:'fonte'},'Orações tradicionais da Igreja. Os textos marcados como explicação são da Academia Católica.'));
if(location.hash){const el=document.getElementById(location.hash.slice(1)); if(el&&el.tagName==='DETAILS'){el.open=true; el.scrollIntoView();}}
})();
