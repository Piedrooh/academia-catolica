window.AC_BASE='../';
(function(){'use strict';
const {h,montar,dataLonga,MESES}=window.AC;
const EVANG={MAT:'São Mateus',MRK:'São Marcos',LUK:'São Lucas',JHN:'São João'};
const romano=n=>['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII'][n-1];
function cabeca(){return h('header',{class:'cabeca'},h('div',{class:'fios'}),
  h('a',{href:'inicio.html',class:'nome'},h('span',{class:'cruz'},'✠'),'Academia Católica',h('span',{class:'cruz'},'✠')),
  h('div',{class:'lema'},'Fé, Escritura, oração e liturgia'),h('div',{class:'fios2'}));}
function rodape(atual){const it=(t,u)=>h('a',{href:u,class:u===atual?'ativo':null},t);
  return h('footer',{class:'rodape'},h('nav',null,it('Início','inicio.html'),it('Catecismo','../catecismo.html'),it('Bíblia','../biblia.html'),it('Terço','../terco.html'),it('Índice','inicio.html#sumario')));}
function aviso(){return h('div',{class:'aviso-conceito'},'Prévia do conceito tradicional · ',h('a',{href:'../index.html'},'voltar ao site atual'));}
function textoBiblico(ref,alvo,capitular){
  window.REF.texto(ref).then(t=>{alvo.textContent=''; let cap=null; const p=h('p',{class:'texto'+(capitular?' capitular':'')});
    t.versos.forEach((v,i)=>{ if(cap!==null&&v.cap!==cap) p.append(' '); cap=v.cap; if(i) p.append(h('sup',null,v.v)); p.append(v.t+' '); });
    alvo.append(p);}).catch(()=>alvo.textContent='Não consegui carregar o texto agora.');
}
window.MISSAL={cabeca,rodape,aviso,textoBiblico,EVANG,romano};
})();
