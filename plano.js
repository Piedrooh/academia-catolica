(function(){'use strict';
const {h,topo,ler,gravar,montar,iso,deIso,MESES}=window.AC, app=document.getElementById('app'), L=window.BIBLIA_LIVROS;
/* Bíblia em um ano: os 1.334 capítulos em ordem, repartidos em 365 dias */
const caps=[]; L.forEach(b=>{for(let c=1;c<=b.caps;c++) caps.push([b.c,c]);});
const PLANOS={
  ano:{nome:'Bíblia inteira em 1 ano',dias:365,lista:caps},
  nt:{nome:'Novo Testamento em 90 dias',dias:90,lista:caps.filter(([c])=>L.find(b=>b.c===c).t==='NT')},
  ev:{nome:'Os quatro Evangelhos em 30 dias',dias:30,lista:caps.filter(([c])=>['MAT','MRK','LUK','JHN'].includes(c))}};
function repartir(p){const out=[],n=p.lista.length; for(let d=0;d<p.dias;d++){out.push(p.lista.slice(Math.round(d*n/p.dias),Math.round((d+1)*n/p.dias)));} return out;}
let est=ler('ac-plano',{plano:'ano',inicio:iso(new Date(new Date().getFullYear(),0,1)),feitos:{}});
const P=PLANOS[est.plano]||PLANOS.ano, dias=repartir(P);
const ini=deIso(est.inicio)||new Date(); const hojeIdx=Math.floor((new Date().setHours(0,0,0,0)-ini.setHours(0,0,0,0))/864e5);
const nomeLivro=c=>L.find(b=>b.c===c).n;
function rotulo(lista){ // "Gênesis 1–3" ou "Gênesis 50; Êxodo 1–2"
  const g=[]; lista.forEach(([c,n])=>{const u=g[g.length-1]; if(u&&u.c===c) u.ate=n; else g.push({c,de:n,ate:n});});
  return g.map(x=>h('a',{href:'biblia.html?l='+x.c+'&c='+x.de},nomeLivro(x.c)+' '+x.de+(x.ate>x.de?'–'+x.ate:''))).reduce((a,e,i)=>i?[...a,'; ',e]:[e],[]);
}
function salvar(){gravar('ac-plano',est); window.AC.toast('Progresso salvo');}
const feitos=Object.keys(est.feitos).length;
function linhaDia(i){const d=new Date(deIso(est.inicio)); d.setDate(d.getDate()+i);
  const cb=h('input',{type:'checkbox',checked:!!est.feitos[i],'aria-label':'Dia '+(i+1)+' lido',onchange:e=>{if(e.target.checked) est.feitos[i]=1; else delete est.feitos[i]; salvar(); cont.textContent=Object.keys(est.feitos).length+' de '+P.dias+' dias lidos';}});
  return h('li',{class:i===hojeIdx?'plano-hoje':null},h('label',null,cb,' ',h('b',null,'Dia '+(i+1)),h('span',{class:'aviso'},', '+d.getDate()+' '+MESES[d.getMonth()].slice(0,3)+': ')),rotulo(dias[i]));}
const cont=h('span',null,feitos+' de '+P.dias+' dias lidos');
const sel=h('select',{'aria-label':'Plano'},Object.entries(PLANOS).map(([k,p])=>h('option',{value:k,selected:k===est.plano},p.nome)));
const dataIni=h('input',{type:'date',value:est.inicio,'aria-label':'Data de início'});
const hojeDia=hojeIdx>=0&&hojeIdx<P.dias? hojeIdx : null;
montar(app,topo([['Início','index.html'],['Bíblia','biblia.html'],['Plano de leitura']]),
  h('h1',null,'Plano de leitura'),
  h('p',{class:'sub'},P.nome+', '+P.lista.length+' capítulos'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},hojeDia!=null?'Leitura de hoje, dia '+(hojeDia+1):'Plano fora do período'),
    hojeDia!=null? h('div',{class:'data'},rotulo(dias[hojeDia])) : h('p',null,'Escolha uma nova data de início abaixo.'),
    h('p',null,cont))),
  h('div',{class:'card'},h('div',{class:'ferr'},h('label',null,'Plano ',sel),h('label',null,'Começo em ',dataIni),
    h('button',{class:'btn leve',onclick:()=>{if(sel.value!==est.plano&&Object.keys(est.feitos).length&&!confirm('Trocar de plano apaga as marcações deste plano. Continuar?')) return; if(sel.value!==est.plano) est.feitos={}; est.plano=sel.value; est.inicio=dataIni.value||est.inicio; salvar(); location.reload();}},'Salvar')),
    h('p',{class:'aviso'},'As marcações ficam salvas só neste aparelho. Os Salmos seguem a numeração da Vulgata.')),
  h('ol',{class:'plano-lista'},dias.map((_,i)=>linhaDia(i))),
  h('p',{class:'fonte'},window.BIBLIA_CREDITO));
const el=document.querySelector('.plano-hoje'); if(el) setTimeout(()=>el.scrollIntoView({block:'center'}),50);
})();
