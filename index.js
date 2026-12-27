(function(){'use strict';
const {h,topo,dataLonga,progCIC}=window.AC, I=window.AC.ic, app=document.getElementById('app');
const total=window.CIC.partes.reduce((n,p)=>n+p.aulas.length,0), feitas=Object.keys(progCIC()).length;
const d=new Date(), L=window.LITURGIA.dia(d), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), st=(window.SANTOS[k]||[{}])[0];
const mist=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][d.getDay()];
const EV={MAT:'São Mateus',MRK:'São Marcos',LUK:'São Lucas',JHN:'São João'};
const ev=L.leituras.evangelho, seg=window.REF.segmentos?window.REF.segmentos(ev):null, evang=(seg&&EV[seg.livro])||'';
/* evangelho do dia, com capitular e botão para abrir */
const texto=h('div',{class:'ev-texto'},'Carregando…');
window.REF.texto(ev).then(t=>{texto.textContent=''; const p=h('p',{class:'cap'}); let cap=null;
  t.versos.forEach((v,i)=>{ if(i){ if(v.cap!==cap) p.append(h('br')); p.append(h('sup',null,v.v)); } cap=v.cap; p.append(v.t+' ');}); texto.append(p);})
  .catch(()=>{texto.textContent='Não consegui carregar o texto agora.';});
const abrir=h('button',{class:'btn','aria-expanded':'false'},'Ler o Evangelho completo');
const caixa=h('section',{class:'card ev'},
  h('div',{class:'ev-cab'},h('span',{class:'ev-ic',html:I('gospel')}),h('div',null,h('div',{class:'rot'},'Evangelho do dia'),h('div',{class:'ev-ref'},(evang?'Segundo '+evang+' · ':'')+ev))),
  texto,h('div',{class:'ev-pe'},abrir,h('a',{href:'evangelho.html'},'Todas as leituras da Missa')));
abrir.onclick=()=>{const a=caixa.classList.toggle('aberto'); abrir.setAttribute('aria-expanded',String(a)); abrir.textContent=a?'Fechar':'Ler o Evangelho completo';};
/* seções */
const S=[['Catecismo','catecismo.html','bible-1',feitas?feitas+' de '+total+' aulas':total+' aulas',true],['Bíblia Sagrada','biblia.html','bible-2','73 livros'],['Orações','oracoes.html','praying-hands','do dia a dia'],['Santo Terço','terco.html','rosary','passo a passo'],
 ['Santa Missa','missa.html','chalice','atual e tradicional'],['Liturgia','liturgia.html','liturgical-calendar','o ano da Igreja'],['Exame de consciência','exame.html','confessional','para a confissão'],['Santos','santo.html','saint','santo do dia e do aniversário'],
 ['Compêndio','compendio.html','commandments','160 perguntas'],['Vaticano II','vaticano2.html','church-1','16 documentos'],['Doutrina Social','doutrina-social.html','heart','capítulo por capítulo'],['Direito Canônico','direito-canonico.html','scroll','7 livros'],
 ['Plano de leitura','plano.html','reading-1','3 planos'],['Papas','papas.html','st-peter','267 papas'],['Visitas virtuais','visitas.html','window-1','Roma em 360°'],['Meu caderno','caderno.html','reading-2','suas notas']];
window.AC.montar(app,topo(),
  h('section',{class:'hero'},h('div',{class:'hero-in'},
    h('div',{class:'data'},dataLonga(d)),h('h1',null,L.celebracao.nome),
    h('div',{class:'linha'},window.AC.bolinha(L.cor),(L.celebracao.grauNome?L.celebracao.grauNome+' · ':'')+L.tempoNome),
    h('div',{class:'hero-orn','aria-hidden':'true'},'✠'))),
  caixa,
  h('div',{class:'dupla'},
    h('a',{class:'card tile',href:'santo-vida.html?id='+k+'-0'},h('span',{class:'t-ic',html:I('saint')}),h('div',null,h('div',{class:'rot'},'Santo do dia'),h('div',{class:'t-v'},st.nome||''),h('div',{class:'t-m'},'Vida, palavras e oração ›'))),
    h('a',{class:'card tile',href:'terco.html?m='+mist},h('span',{class:'t-ic',html:I('rosary')}),h('div',null,h('div',{class:'rot'},'Terço de hoje'),h('div',{class:'t-v'},'Mistérios '+mist),h('div',{class:'t-m'},'Rezar conta por conta ›')))),
  h('h2',{class:'sec-tit'},'Para estudar e rezar'),
  h('div',{class:'secoes'},S.map(([t,u,i,q,barra])=>h('a',{class:'card secao',href:u},h('span',{class:'s-ic',html:I(i)}),h('span',{class:'s-t'},t),h('span',{class:'s-q'},q),
    barra&&feitas?h('div',{class:'barra'},h('i',{style:'width:'+Math.round(feitas/total*100)+'%'})):null))),
  window.AC.instalado()?null:h('div',{class:'card app-card'},
    h('div',null,h('h3',{style:'margin:0'},'Leve a Academia Católica no celular'),
      h('p',{class:'aviso',style:'margin:4px 0 0'},'Instale como aplicativo: abre pelo ícone na tela inicial e funciona sem internet.')),
    h('button',{class:'btn',onclick:()=>window.AC.instalar()},'Baixar o app')),
  h('p',{class:'pe'},'✠ Ad maiorem Dei gloriam ✠'));
})();
