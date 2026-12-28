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
const soSecao=(P.secoes||[]).filter(x=>!porPapa[x.papa]&&!(window.DOCUMENTOS&&window.DOCUMENTOS.itens.some(d=>d.p===x.papa)));
const D=(window.DOCUMENTOS&&window.DOCUMENTOS.itens)||[]; const dPorPapa={}; D.forEach(d=>(dPorPapa[d.p]=dPorPapa[d.p]||[]).push(d));
const ORDEM=['Encíclica','Exortação apostólica','Bula','Carta apostólica','Carta','Breve','Alocução','Motu proprio','Decreto','Constituição','Constituição apostólica','Documento'];
const PLU={'Encíclica':'Encíclicas','Exortação apostólica':'Exortações apostólicas','Bula':'Bulas','Carta apostólica':'Cartas apostólicas','Carta':'Cartas','Breve':'Breves','Alocução':'Alocuções','Motu proprio':'Motu proprio','Decreto':'Decretos','Constituição':'Constituições','Constituição apostólica':'Constituições apostólicas','Documento':'Outros documentos'};
const dataBR=d=>{if(!d) return ''; const m=d.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m?m[3]+'/'+m[2]+'/'+m[1]:d;};
const itemD=d=>h('li',null,h('a',{href:d.u,target:'_blank',rel:'noopener'},d.n),d.d?', '+dataBR(d.d):'',d.l?h('span',{class:'aviso'},' (original em '+d.l+')'):null);
function completa(p){const ds=dPorPapa[p]; if(!ds||!ds.length) return null; const g={}; ds.forEach(d=>(g[d.t]=g[d.t]||[]).push(d));
  const tipos=Object.keys(g).sort((a,b)=>(ORDEM.indexOf(a)+99)%99-(ORDEM.indexOf(b)+99)%99);
  return h('details',{class:'sub-lista',style:'margin-top:12px'},h('summary',null,'Lista completa do site da Santa Sé ('+ds.length+')'),
    tipos.map(t=>h('details',{style:'margin:8px 0 0 8px'},h('summary',null,(PLU[t]||t)+' ('+g[t].length+')'),h('ul',{class:'leituras'},g[t].map(itemD)))));}
const idx=n=>{const i=P.papas.findIndex(p=>p.nome===n); return i>=0?i:P.papas.findIndex(p=>p.nome.endsWith(' '+n));}; const ordemPapas=[...new Set([...Object.keys(porPapa),...Object.keys(dPorPapa)])].sort((a,b)=>idx(b)-idx(a));
const todos=p=>secao[p]?h('p',{style:'margin:12px 0 0'},h('a',{href:secao[p],target:'_blank',rel:'noopener'},'Todos os documentos de '+p+' no site da Santa Sé')):null;
montar(app,topo([['Início','index.html'],['Papas e documentos']]),
  h('h1',null,'Papas e documentos'),h('p',{class:'sub'},'Os '+P.papas.length+' papas, de São Pedro a '+A.nome+', e os documentos publicados no site da Santa Sé'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Papa atual'),h('div',{class:'data'},A.nome),
    h('p',null,A.nome_civil+(A.eleicao?', eleito em '+A.eleicao:'')+(A.lema?', lema: '+A.lema:'')),h('p',null,A.resumo),
    h('div',{class:'extras'},P.links_papa.map(l=>h('a',{href:l.url,target:'_blank',rel:'noopener'},l.t))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Documentos')),
    ordemPapas.map(papa=>[papa,porPapa[papa]||[]]).map(([papa,ds])=>h('details',{class:'card',style:'margin-bottom:12px',open:papa===A.nome||null},h('summary',null,papa+' ('+Math.max(ds.length,(dPorPapa[papa]||[]).length)+')'),
      h('div',{class:'dentro'},todos(papa),ds.length?h('div',{class:'secnome'},'Principais'):null,h('ul',{class:'leituras'},ds.map(d=>h('li',null,h('b',null,d.tipo),d.url?h('a',{href:d.url,target:'_blank',rel:'noopener'},d.titulo):d.titulo,', '+d.data,(d.lingua||d.semSite)?h('div',{class:'aviso',style:'margin:2px 0 0'},d.fonte?'Não está no site da Santa Sé; o link abre o texto em '+d.lingua+' em '+d.fonte+'.':d.lingua?'Texto em '+d.lingua+'; o site da Santa Sé não tem versão em português.':'Não está no site da Santa Sé.'):null)))),completa(papa)))),
  soSecao.length?h('details',{class:'card',style:'margin-bottom:12px'},h('summary',null,'Outros papas com documentos no site da Santa Sé ('+soSecao.length+')'),
    h('div',{class:'dentro'},h('ul',{class:'leituras'},soSecao.map(x=>h('li',null,h('a',{href:x.url,target:'_blank',rel:'noopener'},x.papa)))))):null,
  h('section',{class:'parte'},h('header',null,h('h2',null,'Linha do tempo')),h('div',{class:'ferr',style:'margin-bottom:12px'},f),h('div',{class:'card'},lista)),
  h('p',{class:'fonte'},'Ordem dos papas conforme a lista oficial da Santa Sé. Links para os documentos no site da Santa Sé (vatican.va), em português quando existe. Cada documento abre no texto original.'));
render();
})();
