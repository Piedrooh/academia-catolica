(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), E=window.EXAME, aulas=window.AC.tem('aula.html');   /* as aulas do Catecismo só existem em português */
const marcados=h('div',{class:'card',hidden:true});
function resumo(){const sel=[...document.querySelectorAll('.exame-q input:checked')].map(i=>i.dataset.q);
  marcados.hidden=!sel.length; marcados.textContent='';
  if(sel.length) marcados.append(h('h3',null,'O que você marcou'),h('ul',null,sel.map(s=>h('li',null,s))),h('p',{class:'aviso'},'Nada disso é salvo. Ao fechar ou recarregar a página, tudo some.'));}
montar(app,topo([['Início','index.html'],['Exame para a confissão']]),
  h('h1',null,'Exame de consciência'),
  h('p',{class:'sub'},'Um roteiro para se preparar para a confissão, pelos mandamentos'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Privado'),h('p',null,'Nada do que você marcar aqui é guardado, nem neste aparelho. Ao sair da página, as marcações somem.'))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Como se confessar')),h('div',{class:'card'},h('ol',{class:'perg'},E.passos.map(p=>h('li',null,p))),
    h('p',null,h('a',{href:'oracoes.html#ato-de-contricao'},'Ato de contrição'),aulas?h('br'):null,aulas?h('a',{href:'aula.html?a=cic13'},'O sacramento da Penitência no Catecismo'):null))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Exame')),
    E.grupos.map(g=>h('details',{class:'card',style:'margin-bottom:12px'},h('summary',null,g.t),
      h('div',{class:'dentro exame-q'},g.q.map(q=>h('label',null,h('input',{type:'checkbox','data-q':q,onchange:resumo}),h('span',null,q))),
        aulas?h('p',{class:'aviso'},h('a',{href:'aula.html?a='+g.ref},'Estudar no Catecismo')):null)))),
  marcados,
  h('p',{class:'fonte'},'Perguntas escritas pelo Tolle Lege a partir dos mandamentos, como o Catecismo os explica.'));
})();
