(function(){'use strict';
const {h,topo,ORN,dataLonga,progCIC}=window.AC, app=document.getElementById('app');
const total=window.CIC.partes.reduce((n,p)=>n+p.aulas.length,0), feitas=Object.keys(progCIC()).length;
const ic={
 cic:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M6 8c5-2 10-2 14 1 4-3 9-3 14-1v24c-5-2-10-2-14 1-4-3-9-3-14-1z M20 9v24"/></svg>',
 bib:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="5" width="22" height="30" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M18.5 10h3v5h4v3h-4v9h-3v-9h-4v-3h4z"/></svg>',
 ev:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 12v8l6 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 or:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M20 6c-3 6-9 11-9 18a9 9 0 0 0 18 0c0-7-6-12-9-18z"/></svg>',
 st:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="20" cy="5" rx="8" ry="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 36c1-9 5-14 11-14s10 5 11 14" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 li:'<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="8" width="28" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 15h28M13 5v6M27 5v6" stroke="currentColor" stroke-width="2"/></svg>'};
function sec(k,tit,txt,href,estado,extra){
  const tag=href?'a':'div';
  return h(tag,{class:'card sec'+(href?'':' breve'),href:href||null},h('span',{html:ic[k]}),h('h3',null,tit),h('p',null,txt),extra||null,h('span',{class:'estado'},estado));
}
window.AC.montar(app,topo(),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'data'},dataLonga(new Date()).replace(/^./,c=>c.toUpperCase())),
    h('p',null,'O evangelho do dia, o santo do dia e o tempo litúrgico vão aparecer aqui.'))),
  h('div',{class:'grade'},
    sec('cic','Catecismo da Igreja Católica','O Catecismo inteiro em '+total+' aulas, uma por capítulo, com o texto oficial e um guia de estudo.','catecismo.html',
      feitas? feitas+' de '+total+' aulas concluídas':'Começar', h('div',{class:'barra'},h('i',{style:'width:'+Math.round(feitas/total*100)+'%'}))),
    sec('bib','Bíblia Sagrada','Os 73 livros, na tradução católica do Padre Antônio Pereira de Figueiredo.','biblia.html','Ler'),
    sec('ev','Evangelho do dia','A passagem de cada dia, pelo calendário litúrgico.',null,'Em breve'),
    sec('or','Orações','As orações do dia a dia, o terço e os mistérios de cada dia.',null,'Em breve'),
    sec('st','Santo do dia','A história e a oração do santo de hoje, e o santo do seu aniversário.',null,'Em breve'),
    sec('li','Liturgia','Tempo litúrgico, cor do dia, festas, partes da Missa e os sacramentos.',null,'Em breve')),
  h('p',{style:'text-align:center;margin-top:22px'},h('a',{class:'btn leve',href:'caderno.html'},'Meu caderno')),
  h('span',{html:ORN}));
})();
