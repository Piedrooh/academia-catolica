(function(){'use strict';
const {h,topo}=window.AC, app=document.getElementById('app');
window.AC.montar(app,topo(),
  h('section',{class:'hero'},h('div',{class:'hero-in'},
    h('h1',null,'Página não encontrada'),
    h('p',{class:'linha'},'Este endereço não existe no Tolle Lege. Talvez o link tenha mudado.'))),
  h('div',{class:'card',style:'text-align:center'},
    h('p',{style:'margin-top:0'},'Para onde você quer ir?'),
    h('div',{class:'ferr',style:'justify-content:center'},
      h('a',{class:'btn',href:'index.html'},'Ir ao início'),
      h('a',{class:'btn leve',href:'catecismo.html'},'Catecismo'),
      h('a',{class:'btn leve',href:'biblia.html'},'Bíblia'))));
})();
