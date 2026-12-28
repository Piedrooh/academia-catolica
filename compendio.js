(function(){'use strict';
const {h,topo,ler,gravar,montar}=window.AC, app=document.getElementById('app'), C=window.COMPENDIO;
const partes=[...new Set(C.quiz.map(x=>x.parte))];
const aulas=window.CIC?window.CIC.partes.flatMap(p=>p.aulas):[];
const linkCIC=r=>{const n=parseInt(String(r).replace(/[^\d]/g,' ').trim(),10); const a=aulas.find(x=>n>=x.ini&&n<=x.fim); return a?h('a',{href:'aula.html?a='+a.id+'&p='+n},'Catecismo '+r):'Catecismo '+r;};
let estado=null; const area=h('div');
const melhor=ler('ac-quiz-melhor',{});
function embaralhar(a){a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;}
function iniciar(parte,n){const base=parte==='todas'?C.quiz:C.quiz.filter(x=>x.parte===parte); estado={parte,lista:embaralhar(base).slice(0,n),i:0,acertos:0}; pergunta();}
function pergunta(){area.textContent=''; const E=estado, Q=E.lista[E.i];
  if(!Q){const pct=Math.round(E.acertos/E.lista.length*100); const k=E.parte; if(!melhor[k]||pct>melhor[k]){melhor[k]=pct; gravar('ac-quiz-melhor',melhor);}
    area.append(h('div',{class:'card'},h('h2',{style:'margin-top:0'},'Resultado: '+E.acertos+' de '+E.lista.length+' ('+pct+'%)'),h('p',null,pct>=80?'Muito bem! Você conhece bem esta parte.':pct>=50?'Bom caminho. Vale rever as aulas indicadas nas explicações.':'Vale estudar de novo as aulas do Catecismo desta parte.'),
      h('div',{class:'ferr'},h('button',{class:'btn',onclick:()=>iniciar(E.parte,E.lista.length)},'Jogar de novo'),h('button',{class:'btn leve',onclick:inicio},'Escolher outra parte')))); return;}
  const ops=Q.op.map((t,i)=>({t,i}));
  const fb=h('div');
  const botoes=ops.map(o=>h('button',{class:'opcao',onclick:()=>{if(fb.childNodes.length) return; const ok=o.i===Q.c; if(ok)E.acertos++;
      botoes.forEach((b,j)=>{b.disabled=true; if(ops[j].i===Q.c) b.classList.add('certa'); else if(b===botoes[ops.indexOf(o)]) b.classList.add('errada');});
      fb.append(h('p',{class:'aviso'},(ok?'Certo! ':'Não foi dessa vez. ')+Q.e,' ',Q.cic?linkCIC(Q.cic):''),h('button',{class:'btn',onclick:()=>{E.i++; pergunta();}},E.i+1<E.lista.length?'Próxima':'Ver resultado'));}},o.t));
  area.append(h('div',{class:'card'},h('div',{class:'secnome',style:'margin-top:0'},Q.parte+', pergunta '+(E.i+1)+' de '+E.lista.length+', '+E.acertos+' certas'),
    h('h3',{style:'margin:8px 0 12px'},Q.p),h('div',{class:'opcoes'},botoes),fb));
}
function inicio(){area.textContent='';
  area.append(h('div',{class:'grade'},[...partes,'todas'].map(p=>h('div',{class:'card'},h('h3',null,p==='todas'?'Todas as partes':p),
    h('p',{class:'aviso'},(p==='todas'?C.quiz.length:C.quiz.filter(x=>x.parte===p).length)+' perguntas'+(melhor[p]!=null?', seu melhor: '+melhor[p]+'%':'')),
    h('div',{class:'ferr'},h('button',{class:p==='todas'?'btn':'btn leve',onclick:()=>iniciar(p,10)},'10 perguntas'),h('button',{class:'btn leve',onclick:()=>iniciar(p,p==='todas'?40:20)},p==='todas'?'40':'20'))))));}
montar(app,topo([['Início','index.html'],['Compêndio em perguntas']]),
  h('h1',null,'Compêndio em perguntas'),
  h('p',{class:'sub'},'Revise o Catecismo com perguntas e respostas'),
  h('div',{class:'card',style:'margin-top:16px'},h('p',null,'O Compêndio do Catecismo, publicado em 2005, resume a fé em 598 perguntas e respostas curtas. Aqui você pode ler o texto oficial e treinar com um quiz de '+C.quiz.length+' perguntas, com a explicação e a aula do Catecismo de cada resposta.'),
    h('div',{class:'ferr'},h('a',{class:'btn leve',href:C.url,target:'_blank',rel:'noopener'},'Ler o Compêndio oficial')),
    h('ul',{class:'leituras'},C.partes.filter(p=>p.perguntas_n).map(p=>h('li',null,h('b',null,'Perguntas '+p.perguntas_n),p.titulo)))),
  h('h2',null,'Quiz'),area,
  h('p',{class:'fonte'},'Texto oficial do Compêndio no site da Santa Sé (vatican.va). Perguntas do quiz escritas pelo Tolle Lege.'));
inicio();
})();
