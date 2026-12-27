(function(){'use strict';
const {h,topo,ORN,progCIC}=window.AC, app=document.getElementById('app'), C=window.CIC;
const P=progCIC(), todas=C.partes.flatMap(p=>p.aulas), feitas=todas.filter(a=>P[a.id]).length;
function ir(){
  const v=parseInt(document.getElementById('par').value,10), msg=document.getElementById('msg');
  if(!(v>=1&&v<=2865)){msg.textContent='Digite um número de 1 a 2865.';return;}
  const a=todas.find(x=>v>=x.ini&&v<=x.fim);
  location.href='aula.html?a='+a.id+'&p='+v;
}
const proximo=todas.find(a=>!P[a.id])||todas[0];
window.AC.montar(app,topo([['Início','index.html'],['Catecismo']]),
  h('h1',null,'Catecismo da Igreja Católica'),
  h('p',{class:'sub'},todas.length+' aulas, uma por capítulo, do Prólogo ao Pai-Nosso (§1 a §2865)'),
  h('div',{class:'card',style:'margin-top:16px'},
    h('div',{class:'ferr'},
      h('a',{class:'btn',href:'aula.html?a='+proximo.id},feitas?'Continuar: aula '+proximo.n:'Começar pela aula 1'),
      h('span',null,feitas+' de '+todas.length+' concluídas'),
      h('span',{style:'flex:1'}),
      h('label',{for:'par'},'Ir ao parágrafo §'),
      h('input',{id:'par',type:'number',min:1,max:2865,inputmode:'numeric',onkeydown:e=>{if(e.key==='Enter')ir();}}),
      h('button',{class:'btn leve',onclick:ir},'Ir')),
    h('div',{class:'barra'},h('i',{style:'width:'+Math.round(feitas/todas.length*100)+'%'})),
    h('p',{class:'aviso',id:'msg'}),
    h('div',{class:'extras'},h('span',{class:'tag'},'Documentos:'),C.extras.map(x=>h('a',{href:x.url,target:'_blank',rel:'noopener'},x.titulo)))),
  C.partes.map(p=>{
    const grupos=[]; for(const a of p.aulas){ const g=grupos[grupos.length-1]; if(g&&g.secao===a.secao) g.aulas.push(a); else grupos.push({secao:a.secao,aulas:[a]}); }
    return h('section',{class:'parte'},
      h('header',null,h('h2',null,p.nome),h('span',null,p.sub)),
      grupos.map(g=>[g.secao?h('div',{class:'secnome'},g.secao):null, h('div',{class:'mods'}, g.aulas.map(a=>
          h('a',{class:'card mod'+(P[a.id]?' feito':''),href:'aula.html?a='+a.id},
            h('span',{class:'num'},P[a.id]?'✓':a.n),
            h('div',null,a.rotulo?h('div',{class:'rot'},a.rotulo):null,h('div',{class:'tit'},a.titulo),
              h('div',{class:'meta'},'§'+a.ini+' a §'+a.fim+' · '+(a.itens.length>1?a.itens.length+' partes':'1 parte'))))))]));
  }),
  h('p',{class:'fonte'},C.fonte+' O texto abre direto do site da Santa Sé; os guias de estudo são da Academia Católica.'),
  h('span',{html:ORN}));
})();
