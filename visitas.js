(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), V=window.VISITAS;
montar(app,topo([['Início','index.html'],['Visitas virtuais']]),
  h('h1',null,'Visitas virtuais'),h('p',{class:'sub'},'Entre nas basílicas papais e nos Museus Vaticanos em 360°, pelos passeios oficiais'),
  h('div',{class:'grade',style:'margin-top:16px'},V.map(v=>h('article',{class:'card'},h('div',{class:'secnome',style:'margin-top:0'},v.local||''),h('h3',null,v.nome),h('p',null,v.sobre),
    v.destaques&&v.destaques.length?[h('div',{class:'secnome'},'O que observar'),h('ul',null,v.destaques.map(d=>h('li',null,d)))]:null,
    h('p',null,h('a',{class:'btn',href:v.url,target:'_blank',rel:'noopener'},'Abrir a visita ›'))))),
  h('p',{class:'fonte'},'As visitas abrem nos sites oficiais da Santa Sé, das basílicas e dos Museus Vaticanos. Algumas estão em inglês ou italiano. Textos escritos pela Academia Católica.'));
})();
