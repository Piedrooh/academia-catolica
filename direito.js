(function(){'use strict';
const {h,topo,montar,ORN}=window.AC, app=document.getElementById('app'), C=window.CDC;
const busca=h('input',{type:'number',min:1,max:1752,placeholder:'1247',style:'width:110px','aria-label':'Número do cânon'});
const res=h('p',{class:'aviso'});
const faixa=s=>{const m=String(s).match(/(\d+)\D+(\d+)/); return m?[+m[1],+m[2]]:null;};
function achar(){const n=+busca.value; if(!(n>=1&&n<=1752)){res.textContent='Digite um número de 1 a 1752.';return;}
  const L=C.livros.find(l=>{const f=faixa(l.canones);return f&&n>=f[0]&&n<=f[1];});
  const P=L&&(L.partes||[]).filter(p=>{const f=faixa(p.canones);return f&&n>=f[0]&&n<=f[1];});
  res.textContent=''; res.append('O cânon '+n+' está no '+L.nome+' ('+L.titulo+')'+(P&&P.length?', em '+P.map(p=>p.titulo).join(' › '):'')+'. ',h('a',{href:'#'+L.id},'Ver o livro'),' · ',h('a',{href:L.url,target:'_blank',rel:'noopener'},'Abrir o Código'));}
montar(app,topo([['Início','index.html'],['Direito Canônico']]),
  h('h1',null,'Direito Canônico'),h('p',{class:'sub'},(C.titulo||'Código de Direito Canônico')+(C.ano?' · '+C.ano:'')),
  h('div',{class:'card',style:'margin-top:16px'},C.intro.map(p=>h('p',null,p)),
    h('div',{class:'ferr'},h('label',null,'Onde fica o cânon ',busca),h('button',{class:'btn leve',onclick:achar},'Procurar'),h('a',{class:'btn',href:C.url,target:'_blank',rel:'noopener'},'Código completo (PDF oficial)')),res),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Os sete livros')),
    C.livros.map(l=>h('details',{class:'card',id:l.id,style:'margin-bottom:10px'},h('summary',null,l.nome+' · '+l.titulo+'  (cân. '+l.canones+')'),
      h('div',{class:'dentro'},h('p',null,l.resumo),h('ul',null,l.pontos.map(x=>h('li',null,x))),
        l.partes&&l.partes.length?[h('div',{class:'secnome'},'Estrutura'),h('ul',{class:'leituras'},l.partes.map(p=>h('li',null,h('b',null,'cân. '+p.canones),p.titulo)))]:null,
        l.exemplos&&l.exemplos.length?[h('div',{class:'secnome'},'Na prática'),h('ul',null,l.exemplos.map(x=>h('li',null,x)))]:null,
        h('div',{class:'secnome'},'Para revisar'),h('ol',{class:'perg'},l.perguntas.map(x=>h('li',null,x))),
        h('p',null,h('a',{href:l.url,target:'_blank',rel:'noopener'},'Ler este livro no Código oficial ›')))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Cânones mais procurados')),h('div',{class:'card'},h('ul',{class:'leituras'},C.canones_famosos.map(c=>h('li',null,h('b',null,c.n),h('strong',null,c.tema+': '),c.explica))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Glossário')),h('div',{class:'card'},h('ul',{class:'leituras'},C.glossario.map(g=>h('li',null,h('b',null,g.termo),g.def))))),
  h('p',{class:'fonte'},'Texto oficial no site da Santa Sé (vatican.va). O PDF em português pode não trazer a reforma do Livro VI de 2021. Explicações escritas pela Academia Católica; não substituem orientação de um canonista.'),h('span',{html:ORN}));
if(location.hash){const el=document.getElementById(location.hash.slice(1)); if(el) el.open=true;}
})();
