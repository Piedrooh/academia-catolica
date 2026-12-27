(function(){'use strict';
const {h,montar,dataLonga,ic}=window.AC, app=document.getElementById('app');
const d=new Date(), L=window.LITURGIA.dia(d), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), st=(window.SANTOS[k]||[{}])[0];
const mist=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][d.getDay()];
const EV={MAT:'São Mateus',MRK:'São Marcos',LUK:'São Lucas',JHN:'São João'};
const seg=window.REF.segmentos(L.leituras.evangelho), evang=(seg&&EV[seg.livro])||'';
const tema=document.body.dataset.tema;
const texto=h('div',{class:'ev-texto'},'Carregando…');
window.REF.texto(L.leituras.evangelho).then(t=>{texto.textContent=''; const p=h('p',{class:'cap'}); t.versos.forEach((v,i)=>{ if(i) p.append(h('sup',null,v.v)); p.append(v.t+' ');}); texto.append(p);}).catch(()=>texto.textContent='');
const abrir=h('button',{class:'ev-abrir'},'Ler o Evangelho completo');
const caixa=h('section',{class:'ev'},h('div',{class:'ev-cab'},h('span',{class:'ev-ic',html:ic('gospel')}),h('div',null,h('div',{class:'rot'},'Evangelho do dia'),h('div',{class:'ev-ref'},'Segundo '+evang+' · '+L.leituras.evangelho))),texto,h('div',{class:'ev-pe'},abrir,h('a',{href:'../evangelho.html'},'Todas as leituras')));
abrir.onclick=()=>{const a=caixa.classList.toggle('aberto'); abrir.textContent=a?'Fechar':'Ler o Evangelho completo';};
const S=[['Catecismo','../catecismo.html','bible-1','27 aulas'],['Bíblia Sagrada','../biblia.html','bible-2','73 livros'],['Orações','../oracoes.html','praying-hands','44 orações'],['Santo Terço','../terco.html','rosary','passo a passo'],
 ['Santa Missa','../missa.html','chalice','atual e tradicional'],['Liturgia','../liturgia.html','liturgical-calendar','o ano da Igreja'],['Exame de consciência','../exame.html','confessional','para a confissão'],['Santos','santo.html','saint','407 vidas'],
 ['Compêndio','../compendio.html','commandments','160 perguntas'],['Vaticano II','../vaticano2.html','church-1','16 documentos'],['Doutrina Social','../doutrina-social.html','heart','14 capítulos'],['Direito Canônico','../direito-canonico.html','scroll','7 livros'],
 ['Plano de leitura','../plano.html','reading-1','3 planos'],['Papas','../papas.html','st-peter','267 papas'],['Visitas virtuais','../visitas.html','window-1','Roma em 360°'],['Meu caderno','../caderno.html','reading-2','suas notas']];
const nomes={basilica:'Basílica',iluminado:'Manuscrito iluminado',mosaico:'Mosaico'};
montar(app,
  h('div',{class:'previa'},'Prévia: ',['basilica','iluminado','mosaico'].map(t=>h('a',{href:t+'.html',class:t===tema?'atual':null},nomes[t])),h('a',{href:'../index.html'},'site atual')),
  h('header',{class:'topo'},h('a',{href:'#',class:'marca'},h('span',{class:'cruz'},'✠'),h('span',null,'Academia Católica')),h('nav',{class:'topo-nav'},h('a',{href:'../catecismo.html'},'Catecismo'),h('a',{href:'../biblia.html'},'Bíblia'),h('a',{href:'../oracoes.html'},'Orações'),h('a',{href:'../liturgia.html'},'Liturgia'))),
  h('section',{class:'hero'},h('div',{class:'hero-in'},
    h('div',{class:'data'},dataLonga(d)),h('h1',null,L.celebracao.nome),
    h('div',{class:'linha'},h('span',{class:'cor cor-'+L.cor}),(L.celebracao.grauNome?L.celebracao.grauNome+' · ':'')+L.tempoNome),
    h('div',{class:'orn'},'✠'))),
  h('main',{class:'corpo'},
    caixa,
    h('div',{class:'dupla'},
      h('a',{class:'tile',href:'santo.html'},h('span',{class:'t-ic',html:ic('saint')}),h('div',null,h('div',{class:'rot'},'Santo do dia'),h('div',{class:'t-v'},st.nome||''),h('div',{class:'t-m'},'Vida, palavras e oração ›'))),
      h('a',{class:'tile',href:'../terco.html?m='+mist},h('span',{class:'t-ic',html:ic('rosary')}),h('div',null,h('div',{class:'rot'},'Terço de hoje'),h('div',{class:'t-v'},'Mistérios '+mist),h('div',{class:'t-m'},'Rezar conta por conta ›')))),
    h('h2',{class:'sec-tit'},h('span',null,'Para estudar e rezar')),
    h('div',{class:'secoes'},S.map(([t,u,i,q])=>h('a',{class:'secao',href:u},h('span',{class:'s-ic',html:ic(i)}),h('span',{class:'s-t'},t),h('span',{class:'s-q'},q)))),
    h('p',{class:'pe'},'✠ Ad maiorem Dei gloriam ✠')),
  h('nav',{class:'baixo'},h('a',{href:'#',class:'ativo'},h('span',{html:ic('church-2')}),'Início'),h('a',{href:'../catecismo.html'},h('span',{html:ic('bible-1')}),'Catecismo'),h('a',{href:'../biblia.html'},h('span',{html:ic('bible-2')}),'Bíblia'),h('a',{href:'../terco.html'},h('span',{html:ic('rosary')}),'Terço'),h('a',{href:'../oracoes.html'},h('span',{html:ic('praying-hands')}),'Orações')));
})();
