/* Coleções em módulos (Concílio Vaticano II, Doutrina Social): lista e página de cada módulo, com link ao texto oficial. */
(function(){'use strict';
const {h,topo,ler,gravar,montar,ORN}=window.AC, app=document.getElementById('app'), K=window.COLECAO, D=window[K.dados];
const itens=K.itens(D), q=new URLSearchParams(location.search), chave='ac-feitos-'+K.id;
const feitos=ler(chave,{});
const aulasCIC=(window.CIC?window.CIC.partes.flatMap(p=>p.aulas):[]);
function linkCIC(r){const n=parseInt(String(r).replace(/[^\d-]/g,''),10); const a=aulasCIC.find(x=>n>=x.ini&&n<=x.fim);
  return a? h('a',{class:'tag',href:'aula.html?a='+a.id+'&p='+n},'Catecismo '+r) : h('span',{class:'tag'},'Catecismo '+r);}
function linkBib(b){const u=window.REF&&window.REF.url(b); return u?h('a',{class:'tag',href:u},b):h('span',{class:'tag'},b);}
function lista(){
  const n=itens.filter(m=>feitos[m.id]).length;
  montar(app,topo([['Início','index.html'],[K.nome]]),
    h('h1',null,K.nome),h('p',{class:'sub'},K.sub),
    h('div',{class:'card',style:'margin-top:16px'},(D.intro||[]).map(p=>h('p',null,p)),
      h('div',{class:'barra'},h('i',{style:'width:'+Math.round(n/itens.length*100)+'%'})),h('p',{class:'aviso'},n+' de '+itens.length+' estudados'),
      D.url?h('p',null,h('a',{href:D.url,target:'_blank',rel:'noopener'},'Texto oficial completo no site da Santa Sé')):null),
    K.grupos(itens).map(([g,ms])=>[h('div',{class:'secnome'},g),h('div',{class:'mods'},ms.map((m,i)=>
      h('a',{class:'card mod'+(feitos[m.id]?' feito':''),href:location.pathname.split('/').pop()+'?m='+m.id},
        h('span',{class:'num'},feitos[m.id]?'✓':itens.indexOf(m)+1),
        h('div',null,h('div',{class:'rot'},K.rot(m)),h('div',{class:'tit'},K.tit(m)),h('div',{class:'meta'},K.meta(m))))))]),
    h('p',{class:'fonte'},K.fonte),h('span',{html:ORN}));
}
function detalhe(m){
  const i=itens.indexOf(m), ant=itens[i-1], pro=itens[i+1], pg=location.pathname.split('/').pop();
  document.title=K.tit(m)+' · '+K.nome+' · Tolle Lege';
  const bt=h('button',{class:'btn'+(feitos[m.id]?' leve':''),onclick:()=>{const f=ler(chave,{}); if(f[m.id]) delete f[m.id]; else f[m.id]=Date.now(); gravar(chave,f); window.AC.toast(f[m.id]?'Marcado como estudado':'Marcação retirada'); bt.textContent=f[m.id]?'Estudado ✓':'Marcar como estudado'; bt.className='btn'+(f[m.id]?' leve':'');}},feitos[m.id]?'Estudado ✓':'Marcar como estudado');
  montar(app,topo([['Início','index.html'],[K.nome,pg],[K.tit(m)]]),
    h('div',{class:'secnome',style:'margin-top:0'},K.rot(m)),h('h1',null,K.tit(m)),h('p',{class:'sub'},K.meta(m)),
    h('div',{class:'ferr',style:'margin:16px 0'},h('a',{class:'btn',href:m.url,target:'_blank',rel:'noopener'},'Ler o texto oficial'),bt),
    h('article',{class:'card art'},h('h3',null,'Resumo'),h('p',null,m.resumo),h('ul',null,m.pontos.map(x=>h('li',null,x)))),
    (m.capitulos&&m.capitulos.length)?h('article',{class:'card art'},h('h3',null,'Estrutura'),h('ul',{class:'leituras'},m.capitulos.map(c=>h('li',null,h('b',null,c.numeros?'nº '+c.numeros:''),c.titulo)))):null,
    h('article',{class:'card art'},h('h3',null,'Para ligar'),h('div',{class:'bib'},(m.biblia||[]).map(linkBib),(m.catecismo||[]).map(linkCIC))),
    h('article',{class:'card art'},h('h3',null,'Perguntas para revisar'),h('ol',{class:'perg',style:'margin-top:12px'},m.perguntas.map(x=>h('li',null,x)))),
    h('div',{class:'rodape-aula'},ant?h('a',{class:'btn leve',href:pg+'?m='+ant.id},'‹ '+K.tit(ant)):h('span'),pro?h('a',{class:'btn leve',href:pg+'?m='+pro.id},K.tit(pro)+' ›'):h('a',{class:'btn leve',href:pg},'Voltar à lista')),
    h('p',{class:'fonte'},K.fonte));
}
const m=itens.find(x=>x.id===q.get('m')); if(m) detalhe(m); else lista();
})();
