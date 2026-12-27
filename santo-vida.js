(function(){'use strict';
const {h,topo,montar,MESES}=window.AC, app=document.getElementById('app'), S=window.SANTOS;
const q=new URLSearchParams(location.search), hoje=new Date();
const chave=(m,d)=>String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
let id=q.get('id')||''; let k=id.slice(0,5), i=parseInt(id.slice(6),10)||0;
if(!S[k]){k=chave(hoje.getMonth()+1,hoje.getDate()); i=0;}
if(!S[k][i]) i=0;
const s=S[k][i], [mm,dd]=k.split('-').map(Number), dia=dd+' de '+MESES[mm-1];
document.title=s.nome+' · Academia Católica';
const corpo=h('div',null,h('p',{class:'aviso'},'Carregando…'));
const ant=new Date(2024,mm-1,dd-1), pro=new Date(2024,mm-1,dd+1);
const ch=d=>chave(d.getMonth()+1,d.getDate()), dt=d=>d.getDate()+' de '+MESES[d.getMonth()];
montar(app,topo([['Início','index.html'],['Santo do dia','santo.html?d='+k],[s.nome.split(',')[0]]]),
  h('div',{class:'par'},dia+(s.epoca?' · '+s.epoca:'')),
  h('h1',null,s.nome),
  S[k].length>1? h('p',{class:'sub'},'Também neste dia: ',S[k].map((o,j)=>j===i?null:h('a',{href:'santo-vida.html?id='+k+'-'+j,style:'margin-right:10px'},o.nome))):null,
  corpo,
  h('div',{class:'dianav',style:'margin-top:22px'},
    h('a',{class:'btn leve',href:'santo-vida.html?id='+ch(ant)+'-0'},'‹ '+dt(ant)),
    h('a',{class:'btn leve',href:'santo-vida.html?id='+ch(pro)+'-0'},dt(pro)+' ›'),
    h('a',{href:'santo-vida.html'},'Santo de hoje')),
  h('p',{class:'fonte'},'Vida, fatos e curiosidades escritos pela Academia Católica a partir do calendário romano, do Martirológio e das biografias conhecidas. Quando a história vem só da tradição, o texto diz isso.'));
function fato(rot,v){ if(!v||(Array.isArray(v)&&!v.length)) return null; return h('div',null,h('div',{class:'rot'},rot),h('div',{class:'v'},Array.isArray(v)?v.join(', '):v)); }
function mostrar(p){
  corpo.textContent='';
  const fatos=[fato('Nascimento',p&&p.nascimento),fato('Morte',p&&p.morte),fato('Canonização',p&&p.canonizacao),fato('Onde está hoje',p&&p.sepultura),fato('Padroeiro de',(p&&p.padroeiro&&p.padroeiro.length)?p.padroeiro:(s.padroeiro||'')),fato('Como aparece na arte',p&&p.simbolos)].filter(Boolean);
  montar(corpo,
    fatos.length? h('div',{class:'card fatos'},fatos):null,
    h('section',{class:'parte'},h('header',null,h('h2',null,'Vida')),
      h('div',{class:'card art'},(p&&p.vida_longa&&p.vida_longa.length?p.vida_longa:[s.vida]).map(t=>h('p',null,t)))),
    p&&p.frases&&p.frases.length? h('section',{class:'parte'},h('header',null,h('h2',null,'Palavras')),
      p.frases.map(f=>h('blockquote',{class:'card frase'},h('p',null,'“'+f.texto.replace(/^[“"]|[”"]$/g,'')+'”'),f.fonte?h('footer',null,f.fonte):null))):null,
    h('section',{class:'parte'},h('header',null,h('h2',null,'Oração')),
      h('div',{class:'card'},h('p',{class:'oracao-txt'},s.oracao))),
    p&&p.para_imitar? h('div',{class:'card',style:'margin-top:16px;border-left:5px solid var(--gold)'},h('div',{class:'secnome',style:'margin-top:0'},'Para imitar hoje'),h('p',null,p.para_imitar)):null,
    p&&p.curiosidades&&p.curiosidades.length? h('section',{class:'parte'},h('header',null,h('h2',null,'Curiosidades')),
      h('div',{class:'card'},h('ul',null,p.curiosidades.map(c=>h('li',null,c))))):null,
    p&&p.leituras&&p.leituras.length? h('section',{class:'parte'},h('header',null,h('h2',null,'Para ler na Bíblia')),
      h('div',{class:'card'},h('div',{class:'extras'},p.leituras.map(r=>{const u=window.REF&&window.REF.url(r); return u?h('a',{class:'tag',href:u},r):h('span',{class:'tag'},r);})))):null);
}
fetch('data/santos-vida/'+k.slice(0,2)+'.json').then(r=>r.json()).then(j=>mostrar(j[k+'-'+i])).catch(()=>mostrar(null));
})();
