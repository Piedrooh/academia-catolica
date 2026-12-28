(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), P=window.PAPAS;
const A=P.papa_atual; const lista=h('ol',{class:'papas'}); const f=h('input',{placeholder:'Buscar papa ou ano','aria-label':'Buscar'});
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const sec=n=>n==null?'':Math.ceil(n/100);
function render(){const t=norm(f.value).trim(); lista.textContent=''; let ult=null;
  P.papas.filter(p=>!t||norm(p.nome).includes(t)||String(p.inicio).includes(t)||norm(p.nota).includes(t)).forEach(p=>{
    const s=sec(p.inicio||p.fim); if(!t&&s!==ult){lista.append(h('li',{class:'secnome'},'Século '+(['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'][s]||s))); ult=s;}
    lista.append(h('li',{class:'papa'},h('span',{class:'pn'},p.n),h('div',null,h('b',null,p.nome),' ',h('span',{class:'aviso'},(p.aprox?'c. ':'')+(p.inicio||'?')+'–'+(p.fim||'hoje')+(p.nascimento?', '+p.nascimento:'')),p.nota?h('div',{class:'pnota'},p.nota):null)));});}
f.addEventListener('input',render);
const porPapa={}; P.documentos.forEach(d=>(porPapa[d.papa]=porPapa[d.papa]||[]).push(d));
const secao={}; (P.secoes||[]).forEach(x=>secao[x.papa]=x.url);
const soSecao=(P.secoes||[]).filter(x=>!porPapa[x.papa]);
const todos=p=>secao[p]?h('p',{style:'margin:12px 0 0'},h('a',{href:secao[p],target:'_blank',rel:'noopener'},'Todos os documentos de '+p+' no site da Santa Sé')):null;
montar(app,topo([['Início','index.html'],['Papas e documentos']]),
  h('h1',null,'Papas e documentos'),h('p',{class:'sub'},'Os '+P.papas.length+' papas, de São Pedro a '+A.nome+', e os principais documentos desde Leão XIII'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Papa atual'),h('div',{class:'data'},A.nome),
    h('p',null,A.nome_civil+(A.eleicao?', eleito em '+A.eleicao:'')+(A.lema?', lema: '+A.lema:'')),h('p',null,A.resumo),
    h('div',{class:'extras'},P.links_papa.map(l=>h('a',{href:l.url,target:'_blank',rel:'noopener'},l.t))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Documentos')),
    Object.entries(porPapa).map(([papa,ds])=>h('details',{class:'card',style:'margin-bottom:12px',open:papa===A.nome||null},h('summary',null,papa+' ('+ds.length+')'),
      h('div',{class:'dentro'},todos(papa),h('ul',{class:'leituras'},ds.map(d=>h('li',null,h('b',null,d.tipo),d.url?h('a',{href:d.url,target:'_blank',rel:'noopener'},d.titulo):d.titulo,', '+d.data,h('div',{class:'aviso',style:'margin:2px 0 0'},d.tema+(d.lingua?' Sem versão oficial em português; o link abre o texto oficial em '+d.lingua+'.':'')+(d.semSite?' Este documento não está no site da Santa Sé.':''))))))))),
  soSecao.length?h('details',{class:'card',style:'margin-bottom:12px'},h('summary',null,'Outros papas com documentos no site da Santa Sé ('+soSecao.length+')'),
    h('div',{class:'dentro'},h('ul',{class:'leituras'},soSecao.map(x=>h('li',null,h('a',{href:x.url,target:'_blank',rel:'noopener'},x.papa)))))):null,
  h('section',{class:'parte'},h('header',null,h('h2',null,'Linha do tempo')),h('div',{class:'ferr',style:'margin-bottom:12px'},f),h('div',{class:'card'},lista)),
  h('p',{class:'fonte'},'Ordem dos papas conforme a lista oficial da Santa Sé. Links para os documentos no site da Santa Sé (vatican.va), em português quando existe. Resumos escritos pelo Tolle Lege.'));
render();
})();
