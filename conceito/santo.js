(function(){'use strict';
const {h,montar,MESES}=window.AC, M=window.MISSAL, app=document.getElementById('app'), S=window.SANTOS;
const d=new Date(), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), s=S[k][0];
const corpo=h('div',null,h('p',null,'Carregando…'));
montar(app,M.aviso(),h('div',{class:'folha'},M.cabeca(),
  h('p',null,h('a',{class:'voltar',href:'inicio.html'},'‹ Início')),
  h('section',{class:'dia'},h('div',{class:'data'},d.getDate()+' de '+MESES[d.getMonth()]+(s.epoca?' · '+s.epoca:'')),h('h1',{class:'festa'},s.nome)),
  h('div',{class:'orn'},'❧ ✠ ☙'),corpo,h('p',{class:'pe'},'Ad maiorem Dei gloriam')),M.rodape(''));
fetch('../data/santos-vida/'+k.slice(0,2)+'.json').then(r=>r.json()).then(j=>{const p=j[k+'-0']||{}; corpo.textContent='';
  const fatos=[['Nascimento',p.nascimento],['Morte',p.morte],['Canonização',p.canonizacao],['Relíquias',p.sepultura],['Padroeiro',(p.padroeiro||[]).join(', ')],['Na arte',(p.simbolos||[]).join(', ')]].filter(x=>x[1]);
  montar(corpo,
    h('h2',{class:'titulo'},'Vida'),
    (p.vida_longa||[s.vida]).map((t,i)=>h('p',{class:'texto'+(i===0?' capitular':'')},t)),
    fatos.length?[h('h2',{class:'titulo'},'Notícia'),h('dl',{class:'fatos'},fatos.map(([a,b])=>[h('dt',null,a),h('dd',null,b)]))]:null,
    (p.frases||[]).length?[h('h2',{class:'titulo'},'Palavras'),p.frases.map(f=>[h('p',{class:'citacao'},'“'+f.texto.replace(/^[“"]|[”"]$/g,'')+'”'),h('p',{class:'fonte'},f.fonte)])]:null,
    h('h2',{class:'titulo'},'Oração'),
    h('div',{class:'oracao'},h('p',{class:'oremos'},'Oremos.'),h('p',{class:'texto'},s.oracao),h('p',{class:'resposta'},h('b',null,'℟. '),'Amém.')),
    p.para_imitar?[h('h2',{class:'titulo'},'Propósito'),h('p',{class:'texto'},h('span',{class:'r'},'❧ '),p.para_imitar)]:null);
}).catch(()=>{corpo.textContent=s.vida;});
})();
