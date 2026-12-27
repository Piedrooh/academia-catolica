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
const itens=todas.flatMap(a=>a.itens.map(i=>({...i,aula:a})));
const q=new URLSearchParams(location.search); let modo=q.get('ver')==='tema'?'tema':'ordem';
const caixa=h('div');
function porOrdem(){return C.partes.map(p=>{
    const grupos=[]; for(const a of p.aulas){ const g=grupos[grupos.length-1]; if(g&&g.secao===a.secao) g.aulas.push(a); else grupos.push({secao:a.secao,aulas:[a]}); }
    return h('section',{class:'parte'},
      h('header',null,h('h2',null,p.nome),h('span',null,p.sub)),
      grupos.map(g=>[g.secao?h('div',{class:'secnome'},g.secao):null, h('div',{class:'mods'}, g.aulas.map(a=>
          h('a',{class:'card mod'+(P[a.id]?' feito':''),href:'aula.html?a='+a.id},
            h('span',{class:'num'},P[a.id]?'✓':a.n),
            h('div',null,a.rotulo?h('div',{class:'rot'},a.rotulo):null,h('div',{class:'tit'},a.titulo),
              h('div',{class:'meta'},'§'+a.ini+' a §'+a.fim+' · '+(a.itens.length>1?a.itens.length+' partes':'1 parte'))))))]));
  });}
function porTema(){return (window.CIC_TEMAS||[]).map(g=>h('section',{class:'parte'},
    h('header',null,h('h2',{class:'com-ic'},h('span',{class:'hi',html:window.AC.ic(g.ic)}),g.grupo)),
    h('div',{class:'temas'},g.temas.map(t=>h('div',{class:'card tema'},
      h('h3',null,t.t),h('p',{class:'aviso'},t.d),
      h('ul',{class:'leituras'},t.f.map(([ini,fim])=>{const it=itens.find(i=>ini>=i.ini&&ini<=i.fim), a=it?it.aula:todas[0];
        return h('li',null,h('b',null,'§'+ini+' a §'+fim),h('a',{href:'aula.html?a='+a.id+'&p='+ini},'Aula '+a.n+' · '+(it?it.titulo.replace(/^((Artigo|Parágrafo|Introdução)[^·]*·\s*)+/,''):a.titulo)));})))))));}
const botoes={};
function ver(m){modo=m; caixa.textContent=''; window.AC.montar(caixa,m==='tema'?porTema():porOrdem());
  for(const k in botoes) botoes[k].setAttribute('aria-selected',String(k===m));
  history.replaceState(null,'',m==='tema'?'catecismo.html?ver=tema':'catecismo.html');}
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
  h('div',{class:'abas',role:'tablist'},[['ordem','Na ordem do Catecismo'],['tema','Por tema']].map(([k,t])=>botoes[k]=h('button',{role:'tab',onclick:()=>ver(k)},t))),
  caixa,
  h('p',{class:'fonte'},C.fonte+' O texto abre direto do site da Santa Sé; os guias de estudo são da Academia Católica.'),
  h('span',{html:ORN}));
ver(modo);
})();
