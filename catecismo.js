(function(){'use strict';
const {h,topo,ORN,progCIC}=window.AC, app=document.getElementById('app'), C=window.CIC;
const P=progCIC(), todas=C.partes.flatMap(p=>p.aulas), feitas=todas.filter(a=>P[a.id]).length;
function ir(){
  const v=parseInt(document.getElementById('par').value,10), msg=document.getElementById('msg');
  if(!(v>=1&&v<=2865)){msg.textContent='Digite um número de 1 a 2865.';return;}
  const a=todas.find(x=>v>=x.ini&&v<=x.fim);
  location.href='aula.html?a='+a.id+'&p='+v;
}
const proximo=todas.find(a=>!P[a.id])||todas[0];
const itens=todas.flatMap(a=>a.itens.map(i=>({...i,aula:a})));
const q=new URLSearchParams(location.search); let modo=q.get('ver')==='tema'?'tema':'ordem';
const caixa=h('div');
function porOrdem(){return C.partes.map(p=>{
    const grupos=[]; for(const a of p.aulas){ const g=grupos[grupos.length-1]; if(g&&g.secao===a.secao) g.aulas.push(a); else grupos.push({secao:a.secao,aulas:[a]}); }
    return h('section',{class:'parte'},
      h('header',null,h('h2',null,p.nome),h('span',null,p.sub)),
      grupos.map(g=>[g.secao?h('div',{class:'secnome'},g.secao):null, h('div',{class:'mods'}, g.aulas.map(a=>
          h('a',{class:'card mod'+(P[a.id]?' feito':''),href:'aula.html?a='+a.id},
            h('span',{class:'num'},P[a.id]?'✓':a.n),
            h('div',null,a.rotulo?h('div',{class:'rot'},a.rotulo):null,h('div',{class:'tit'},a.titulo),
              h('div',{class:'meta'},'§'+a.ini+' a §'+a.fim+', '+(a.itens.length>1?a.itens.length+' partes':'1 parte'))))))]));
  });}
function porTema(){return (window.CIC_TEMAS||[]).map(g=>h('section',{class:'parte'},
    h('header',null,h('h2',{class:'com-ic'},h('span',{class:'hi',html:window.AC.ic(g.ic)}),g.grupo)),
    h('div',{class:'temas'},g.temas.map(t=>h('div',{class:'card tema'},
      h('h3',null,t.t),h('p',{class:'aviso'},t.d),
      h('ul',{class:'leituras'},t.f.map(([ini,fim])=>{const it=itens.find(i=>ini>=i.ini&&ini<=i.fim), a=it?it.aula:todas[0];
        return h('li',null,h('b',null,'§'+ini+' a §'+fim),h('a',{href:'aula.html?a='+a.id+'&p='+ini},'Aula '+a.n+': '+(it?it.titulo.replace(/^((Artigo|Parágrafo|Introdução)[^·]*·\s*)+/,''):a.titulo)));})))))));}

/* busca por palavra: nos guias das aulas, nos temas e, se a pessoa abriu o próprio arquivo, no texto completo */
const sem=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function mapa(t){const o=String(t); let n='', ix=[]; for(let i=0;i<o.length;i++){const c=sem(o[i]); for(const x of c){n+=x; ix.push(i);}} return {o,n,ix};}
function trecho(m,palavras,tam){ // devolve nós com <mark> no trecho em volta da primeira ocorrência
  let p0=-1; for(const w of palavras){const k=m.n.indexOf(w); if(k>=0&&(p0<0||k<p0)) p0=k;}
  if(p0<0) return [m.o.slice(0,tam)+(m.o.length>tam?'…':'')];
  const ini=Math.max(0,m.ix[p0]-Math.round(tam*0.35)), fim=Math.min(m.o.length,ini+tam);
  const marcas=[]; for(const w of palavras){let k=m.n.indexOf(w); while(k>=0){const a=m.ix[k], b=m.ix[k+w.length-1]+1; if(a>=ini&&b<=fim) marcas.push([a,b]); k=m.n.indexOf(w,k+w.length);}}
  marcas.sort((x,y)=>x[0]-y[0]); const out=[ini>0?'…':'']; let pos=ini;
  for(const [a,b] of marcas){ if(a<pos) continue; out.push(m.o.slice(pos,a), h('mark',null,m.o.slice(a,b))); pos=b; }
  out.push(m.o.slice(pos,fim)+(fim<m.o.length?'…':'')); return out;
}
const idxGuias=itens.map(i=>({i,m:mapa([i.titulo,i.resumo||'',(i.pontos||[]).join(' ')].join(' — '))}));
const idxTemas=(window.CIC_TEMAS||[]).flatMap(g=>g.temas.map(t=>({t,g,m:mapa(t.t+' — '+t.d)})));
let idxTexto=null, temArquivo=false;
if(window.MEU_CIC) window.MEU_CIC.carregar().then(d=>{ if(!d||!d.pars) return; temArquivo=true;
  idxTexto=Object.values(d.pars).map(p=>({n:p.n,m:mapa(p.t.join(' '))})).sort((a,b)=>a.n-b.n); if(campo.value.trim()) buscar(); }).catch(()=>{});
const aulaDe=n=>todas.find(x=>n>=x.ini&&n<=x.fim)||todas[0];
const resultados=h('div',{class:'busca-res','aria-live':'polite'});
let tBusca=0;
function buscar(){
  const q=campo.value.trim(); resultados.textContent='';
  const palavras=sem(q).split(/\s+/).filter(w=>w.length>=2);
  if(q.length<3||!palavras.length){ resultados.hidden=true; caixa.hidden=false; abasEl.hidden=false; return; }
  resultados.hidden=false; caixa.hidden=true; abasEl.hidden=true;
  const casa=m=>palavras.every(w=>m.n.includes(w));
  const conta=m=>palavras.reduce((s,w)=>s+m.n.split(w).length-1,0);
  const rTexto=idxTexto? idxTexto.filter(x=>casa(x.m)) : [];
  const rTemas=idxTemas.filter(x=>casa(x.m));
  const rGuias=idxGuias.filter(x=>casa(x.m)).sort((a,b)=>conta(b.m)-conta(a.m));
  const total=rTexto.length+rTemas.length+rGuias.length;
  const blocos=[h('p',{class:'busca-tot'},total? (rTexto.length? rTexto.length+(rTexto.length===1?' parágrafo':' parágrafos')+' do Catecismo, ':'')+rGuias.length+' nos guias e '+rTemas.length+' nos temas' : 'Nada encontrado para “'+q+'”. Tente outra palavra ou sem acento.')];
  if(rTexto.length){
    let mostrar=30; const lista=h('ul',{class:'busca-lista'});
    const pinta=()=>{lista.textContent=''; rTexto.slice(0,mostrar).forEach(x=>{const a=aulaDe(x.n);
      lista.append(h('li',null,h('a',{href:'aula.html?a='+a.id+'&p='+x.n},h('b',null,'§'+x.n),h('span',{class:'b-aula'},'Aula '+a.n),h('span',{class:'b-tr'},trecho(x.m,palavras,220)))));});
      mais.hidden=mostrar>=rTexto.length; mais.textContent='Mostrar mais ('+(rTexto.length-mostrar)+')';};
    const mais=h('button',{class:'btn leve',onclick:()=>{mostrar+=30; pinta();}});
    blocos.push(h('section',{class:'card busca-bloco'},h('h3',null,'No texto do Catecismo'),lista,mais)); pinta();
  }
  if(rTemas.length) blocos.push(h('section',{class:'card busca-bloco'},h('h3',null,'Nos temas'),h('ul',{class:'busca-lista'},rTemas.map(x=>{const [ini,fim]=x.t.f[0], a=aulaDe(ini);
    return h('li',null,h('a',{href:'aula.html?a='+a.id+'&p='+ini},h('b',null,x.t.t),h('span',{class:'b-aula'},x.g.grupo),h('span',{class:'b-tr'},'§'+x.t.f.map(f=>f[0]+' a '+f[1]).join(', §'))));}))));
  if(rGuias.length) blocos.push(h('section',{class:'card busca-bloco'},h('h3',null,'Nos guias das aulas'),h('ul',{class:'busca-lista'},rGuias.slice(0,40).map(x=>
    h('li',null,h('a',{href:'aula.html?a='+x.i.aula.id+'&p='+x.i.ini},h('b',null,'§'+x.i.ini+' a §'+x.i.fim),h('span',{class:'b-aula'},'Aula '+x.i.aula.n+': '+x.i.titulo.replace(/^((Artigo|Parágrafo|Introdução)[^·]*·\s*)+/,'')),h('span',{class:'b-tr'},trecho(x.m,palavras,200))))))));
  if(!temArquivo) blocos.push(h('p',{class:'aviso'},'A busca no texto completo, parágrafo por parágrafo, aparece depois que você abre o seu arquivo do Catecismo em qualquer aula, na aba Texto oficial.'));
  window.AC.montar(resultados,blocos);
}
const campo=h('input',{type:'search',id:'busca',placeholder:'Procurar uma palavra, por exemplo: aborto',autocomplete:'off',enterkeyhint:'search',
  oninput:()=>{clearTimeout(tBusca); tBusca=setTimeout(buscar,220);},onkeydown:e=>{if(e.key==='Enter'){clearTimeout(tBusca); buscar(); campo.blur();}}});
const limpar=h('button',{class:'btn leve',type:'button','aria-label':'Limpar a busca',onclick:()=>{campo.value=''; buscar(); campo.focus();}},'Limpar');
const buscaEl=h('div',{class:'busca',role:'search'},h('label',{for:'busca',class:'busca-rot'},'Procurar no Catecismo'),h('div',{class:'busca-linha'},campo,limpar));
let abasEl;
const botoes={};
function ver(m){modo=m; caixa.textContent=''; window.AC.montar(caixa,m==='tema'?porTema():porOrdem());
  for(const k in botoes) botoes[k].setAttribute('aria-selected',String(k===m));
  history.replaceState(null,'',m==='tema'?'catecismo.html?ver=tema':'catecismo.html');}
window.AC.montar(app,topo([['Início','index.html'],['Catecismo']]),
  h('h1',null,'Catecismo da Igreja Católica'),
  h('p',{class:'sub'},todas.length+' aulas, uma por capítulo, do Prólogo ao Pai-Nosso (§1 a §2865)'),
  h('div',{class:'card',style:'margin-top:16px'},
    h('div',{class:'ferr'},
      h('a',{class:'btn',href:'aula.html?a='+proximo.id},feitas?'Continuar: aula '+proximo.n:'Começar pela aula 1'),
      h('span',null,feitas+' de '+todas.length+' concluídas'),
      h('span',{style:'flex:1'}),
      h('label',{for:'par'},'Ir ao parágrafo §'),
      h('input',{id:'par',type:'number',min:1,max:2865,inputmode:'numeric',onkeydown:e=>{if(e.key==='Enter')ir();}}),
      h('button',{class:'btn leve',onclick:ir},'Ir')),
    h('div',{class:'barra'},h('i',{style:'width:'+Math.round(feitas/todas.length*100)+'%'})),
    h('p',{class:'aviso',id:'msg'}),
    h('div',{class:'extras'},h('span',{class:'tag'},'Documentos:'),C.extras.map(x=>h('a',{href:x.url,target:'_blank',rel:'noopener'},x.titulo)))),
  buscaEl,
  abasEl=h('div',{class:'abas',role:'tablist'},[['ordem','Na ordem do Catecismo'],['tema','Por tema']].map(([k,t])=>botoes[k]=h('button',{role:'tab',onclick:()=>ver(k)},t))),
  resultados,
  caixa,
  h('p',{class:'fonte'},C.fonte+' O texto abre direto do site da Santa Sé; os guias de estudo são do Tolle Lege.'),
  h('span',{html:ORN}));
ver(modo);
resultados.hidden=true;
const qb=q.get('q'); if(qb){campo.value=qb.slice(0,80); buscar();}
})();
