(function(){'use strict';
const {h,topo,ler}=window.AC, app=document.getElementById('app'), C=window.CIC;
const notas=ler('ac-notas',{}), todas=C.partes.flatMap(p=>p.aulas), com=todas.filter(a=>notas[a.id]);
window.AC.montar(app,topo([['Início','index.html'],['Meu caderno']]),
  h('h1',null,'Meu caderno'),
  h('p',{class:'sub'},'Suas anotações das aulas. Ficam salvas só neste aparelho.'),
  com.length? com.map(a=>h('div',{class:'card nota-item'},h('h3',null,h('a',{href:'aula.html?a='+a.id+'&aba=revisao'},'Aula '+a.n+': '+a.titulo)),h('pre',null,notas[a.id])))
   : h('div',{class:'card',style:'margin-top:16px'},'Você ainda não escreveu nada. Em cada aula, a aba “Revisão e caderno” tem um espaço para anotações.'));
})();
