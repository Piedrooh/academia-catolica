(function(){'use strict';
const {h,topo,ler,gravar}=window.AC, app=document.getElementById('app'), C=window.CIC;
const q=new URLSearchParams(location.search), todas=C.partes.flatMap(p=>p.aulas.map(a=>({...a,parte:p})));
const p0=parseInt(q.get('p'),10);
let i=todas.findIndex(a=>a.id===q.get('a'));
/* aula que não existe, ou parágrafo fora dela: vai para a aula que tem o parágrafo */
if(p0&&(i<0||!(p0>=todas[i].ini&&p0<=todas[i].fim))){const j=todas.findIndex(a=>p0>=a.ini&&p0<=a.fim); if(j>=0) i=j;}
if(i<0) i=0;
const A=todas[i], par=(p0>=A.ini&&p0<=A.fim)?p0:NaN;
document.title='Aula '+A.n+' · '+A.titulo+' · Tolle Lege';
const feitas=ler('ac-cic-feitas',{}), notas=ler('ac-notas',{});
let aba=q.get('aba')|| (par? 'texto':'estudo');
const urlItem=it=>it.url;
let itemAtual = par? A.itens.find(it=>par>=it.ini&&par<=it.fim) : A.itens[0];
function abrir(it){ window.open(it.url,'_blank','noopener'); }
/* O site da Santa Sé não deixa a página dele aparecer dentro de outro site; o texto abre numa aba nova.
   Quem tiver o texto do Catecismo em arquivo pode abri-lo aqui: ele fica guardado só neste aparelho (meu-cic.js). */
const M=window.MEU_CIC, painelTexto=h('div');
const aulaDo=n=>todas.find(a=>n>=a.ini&&n<=a.fim);
const limpo=t=>t.replace(/^((Artigo|Parágrafo|Introdução)[^·]*·\s*)+/,'');
function seletor(rotulo,classe){
  const msg=h('p',{class:'aviso'});
  const inp=h('input',{type:'file',accept:'.txt,text/plain',style:'display:none',onchange:async()=>{
    const f=inp.files[0]; if(!f) return;
    if(f.size>20*1024*1024){ msg.textContent='Esse arquivo é grande demais (mais de 20 MB). O texto do Catecismo tem uns 3 MB.'; return; }
    msg.textContent='Lendo o arquivo…';
    try{
      const buf=await f.arrayBuffer(); let txt=new TextDecoder('utf-8').decode(buf);
      if((txt.match(/\uFFFD/g)||[]).length>50) txt=new TextDecoder('windows-1252').decode(buf);
      const r=M.ler(txt);
      if(r.total<2000){ msg.textContent=/\.pdf$/i.test(f.name)?'Por enquanto o botão lê arquivos de texto (.txt), não PDF.':'Esse arquivo não parece ser o texto do Catecismo: encontrei só '+r.total+' parágrafos numerados.'; return; }
      await M.guardar({pars:r.pars,faltam:r.faltam,nome:f.name,data:Date.now()});
      desenharTexto();
    }catch(e){ msg.textContent='Não consegui ler esse arquivo neste aparelho.'; }
  }});
  return h('span',null,inp,h('button',{class:classe||'btn',onclick:()=>inp.click()},rotulo),msg);
}
function textoLinks(){
  return h('div',null,
    h('div',{class:'card'},h('p',{style:'margin-top:0'},'O texto oficial e completo do Catecismo abre no site da Santa Sé, numa aba nova. Cada parte abaixo leva direto ao começo dela.'),
      par? h('p',{class:'aviso'},'Você procurou o §'+par+'. Ele está na parte marcada; na página, role até o número '+par+'.'):null,
      h('ul',{class:'leituras'},A.itens.map(it=>h('li',{class:it===itemAtual&&par?'plano-hoje':null},h('b',null,'§'+it.ini+' a §'+it.fim),
        h('a',{href:it.url,target:'_blank',rel:'noopener'},it.titulo)))),
      h('p',null,h('a',{class:'btn',href:A.url,target:'_blank',rel:'noopener'},'Abrir o capítulo inteiro'))),
    M? h('div',{class:'card',style:'margin-top:16px;border-left:5px solid var(--gold)'},
      h('h3',{style:'margin-top:0'},'Tem o texto do Catecismo em arquivo?'),
      h('p',{class:'aviso'},'Abra aqui o seu arquivo de texto (.txt) e o Catecismo aparece nesta aba, parágrafo por parágrafo, em todas as aulas. O arquivo fica guardado só neste aparelho e não vai para o site.'),
      seletor('Abrir meu arquivo')):null);
}
function textoNativo(d){
  const faltam=(d.faltam||[]).filter(n=>n>=A.ini&&n<=A.fim);
  return h('div',null,
    h('div',{class:'card meu-cic'},
      h('p',{class:'aviso',style:'margin:0 0 8px'},'Texto do seu arquivo ('+d.nome+'), guardado só neste aparelho.'+(faltam.length?' Faltam no arquivo: §'+faltam.join(', §')+'.':'')),
      h('div',{class:'ferr'},seletor('Trocar arquivo','btn leve'),
        h('button',{class:'btn leve',onclick:async()=>{ if(!confirm('Tirar o arquivo deste aparelho?')) return; await M.apagar(); desenharTexto(); }},'Remover'),
        h('a',{href:A.url,target:'_blank',rel:'noopener'},'Texto no site da Santa Sé'))),
    A.itens.map(it=>h('section',{class:'parte'},
      h('header',null,h('h2',null,limpo(it.titulo)),h('span',null,'§'+it.ini+' a §'+it.fim)),
      h('div',{class:'card texto-cic'},Array.from({length:it.fim-it.ini+1},(_,k)=>it.ini+k).map(n=>{const p=d.pars[n];
        if(!p) return h('p',{class:'aviso'},'§'+n+' não está no arquivo.');
        return [p.tit.map(t=>h('div',{class:'secnome'},t)),
          h('div',{class:'par-cic',id:'p'+n},p.t.map((b,j)=>h('p',null,j===0?h('b',{class:'num'},n+' '):null,b)),
            n===2267&&/não exclui/.test(p.t.join(' '))? h('p',{class:'aviso'},'Este parágrafo foi reescrito em 2018 pelo papa Francisco: hoje o Catecismo ensina que a pena de morte é inadmissível. O seu arquivo traz o texto antigo. ',h('a',{href:A.url,target:'_blank',rel:'noopener'},'Ver o texto atual no site da Santa Sé')):null,
            p.rel&&p.rel.length? h('p',{class:'rel'},'Ver também: ',p.rel.map(r=>{const a=aulaDo(r); return a?h('a',{href:'aula.html?a='+a.id+'&p='+r},'§'+r):h('span',null,'§'+r);})):null)];})))));
}
function desenharTexto(){
  const vazio=()=>{painelTexto.textContent=''; window.AC.montar(painelTexto,textoLinks());};
  if(!M) return vazio();
  M.carregar().then(d=>{ if(!d||!d.pars) return vazio();
    painelTexto.textContent=''; window.AC.montar(painelTexto,textoNativo(d));
    if(par){ const alvo=document.getElementById('p'+par); if(alvo){ alvo.classList.add('alvo'); if(aba==='texto') setTimeout(()=>alvo.scrollIntoView({block:'center'}),60); } }
  }).catch(vazio);
}
desenharTexto();
const painelEstudo=h('div',null,A.itens.map(it=>h('article',{class:'card art'},
  h('div',{class:'par'},'§'+it.ini+' a §'+it.fim),
  h('h3',null,h('a',{href:it.url,target:'_blank',rel:'noopener'},it.titulo)),
  h('p',null,it.resumo),
  h('ul',null,it.pontos.map(x=>h('li',null,x))),
  h('div',{class:'bib'},h('span',{class:'tag'},'Na Bíblia:'),it.biblia.map(b=>{const u=window.REF&&window.REF.url(b); return u?h('a',{class:'tag',href:u,target:'_blank'},b):h('span',{class:'tag'},b);})),
  h('p',{style:'margin:12px 0 0'},h('a',{href:it.url,target:'_blank',rel:'noopener'},'Ler esta parte no texto oficial')))));
const ta=h('textarea',{placeholder:'Escreva aqui o que você aprendeu, dúvidas e propósitos. Fica salvo só neste aparelho.'},notas[A.id]||'');
let tm; ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const n=ler('ac-notas',{}); if(ta.value.trim()) n[A.id]=ta.value; else delete n[A.id]; gravar('ac-notas',n); window.AC.toast('Anotação salva no caderno');},700);});
const painelRev=h('div',null,h('div',{class:'card'},h('h3',null,'Perguntas para revisar'),
  h('ol',{class:'perg',style:'margin-top:12px'},A.itens.flatMap(it=>it.perguntas).map(x=>h('li',null,x)))),
  h('h2',null,'Minhas anotações'),ta);
const paineis={estudo:painelEstudo,texto:painelTexto,revisao:painelRev};
const botoes={};
function mostrar(k){aba=k;for(const n in paineis){paineis[n].hidden=n!==k;botoes[n].setAttribute('aria-selected',n===k);} window.scrollTo({top:0});}
const concl=h('button',{class:'btn'+(feitas[A.id]?' leve':''),onclick:()=>{const f=ler('ac-cic-feitas',{}); if(f[A.id]) delete f[A.id]; else f[A.id]=Date.now(); gravar('ac-cic-feitas',f); window.AC.toast(f[A.id]?'Aula marcada como estudada':'Marcação retirada'); concl.textContent=f[A.id]?'Aula concluída ✓':'Marcar como concluída'; concl.className='btn'+(f[A.id]?' leve':'');}},
  feitas[A.id]?'Aula concluída ✓':'Marcar como concluída');
const ant=todas[i-1], prox=todas[i+1];
window.AC.montar(app,topo([['Início','index.html'],['Catecismo','catecismo.html'],['Aula '+A.n]]),
  h('div',{class:'secnome',style:'margin-top:0'},A.parte.nome+': '+A.parte.sub+(A.secao?', '+A.secao.split(' · ')[0]:'')),
  h('h1',null,(A.rotulo?A.rotulo+': ':'')+A.titulo),
  h('p',{class:'sub'},'Aula '+A.n+' de '+todas.length+', do §'+A.ini+' ao §'+A.fim+', em '+A.itens.length+(A.itens.length>1?' partes':' parte')),
  h('div',{class:'abas',role:'tablist'},[['estudo','Guia de estudo'],['texto','Texto oficial'],['revisao','Revisão e caderno']].map(([k,t])=>botoes[k]=h('button',{role:'tab',onclick:()=>mostrar(k)},t))),
  painelEstudo,painelTexto,painelRev,
  h('div',{class:'rodape-aula'},
    ant?h('a',{class:'btn leve',href:'aula.html?a='+ant.id},'‹ Aula '+ant.n):h('span'),
    concl,
    prox?h('a',{class:'btn leve',href:'aula.html?a='+prox.id},'Aula '+prox.n+' ›'):h('a',{class:'btn leve',href:'catecismo.html'},'Voltar ao índice')),
  h('p',{class:'fonte'},C.fonte+' Guias de estudo escritos pelo Tolle Lege.'));
mostrar(aba);
})();
