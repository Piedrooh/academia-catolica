(function(){'use strict';
const {h,montar,dataLonga}=window.AC, M=window.MISSAL, app=document.getElementById('app');
const d=new Date(), L=window.LITURGIA.dia(d), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), st=(window.SANTOS[k]||[{}])[0];
const mist=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][d.getDay()];
const seg=window.REF.segmentos(L.leituras.evangelho), evang=(seg&&M.EVANG[seg.livro])||'';
const ev=h('div',null,h('p',{class:'texto'},'Carregando o Evangelho…'));
M.textoBiblico(L.leituras.evangelho,ev,true);
const S=[['Estudo',[['Catecismo da Igreja Católica','../catecismo.html','27 aulas'],['Compêndio em perguntas','../compendio.html','160 perguntas'],['Concílio Vaticano II','../vaticano2.html','16 documentos'],['Doutrina Social da Igreja','../doutrina-social.html','14 capítulos'],['Código de Direito Canônico','../direito-canonico.html','7 livros']]],
 ['Escritura',[['Bíblia Sagrada','../biblia.html','73 livros'],['Evangelho do dia','../evangelho.html','todas as leituras'],['Plano de leitura','../plano.html','3 planos']]],
 ['Oração',[['Orações','../oracoes.html','44 orações'],['Santo Terço','../terco.html','passo a passo'],['Exame de consciência','../exame.html','para a confissão'],['Santo do dia','santo.html','407 vidas']]],
 ['Liturgia e Igreja',[['Calendário litúrgico','../liturgia.html','o ano da Igreja'],['A Santa Missa','../missa.html','atual e tradicional'],['Papas e documentos','../papas.html','267 papas'],['Visitas virtuais','../visitas.html','basílicas de Roma']]]];
let n=0;
montar(app,M.aviso(),h('div',{class:'folha'},M.cabeca(),
  h('section',{class:'dia'},h('div',{class:'data'},dataLonga(d)),h('h1',{class:'festa'},L.celebracao.nome),
    h('div',{class:'rubrica'},(L.celebracao.grauNome?L.celebracao.grauNome+' · ':'')+L.tempoNome+' · Cor litúrgica: '+L.corNome.toLowerCase())),
  h('div',{class:'orn'},'❧ ✠ ☙'),
  h('h2',{class:'titulo'},'Evangelho'),
  h('p',{class:'formula'},h('span',{class:'v'},'℣. '),'O Senhor esteja convosco. ',h('span',{class:'v'},'℟. '),'Ele está no meio de nós.'),
  h('p',{class:'formula'},h('span',{class:'r'},'✠ '),'Proclamação do Evangelho de Jesus Cristo segundo '+evang+'.',h('br'),h('span',{class:'r'},L.leituras.evangelho)),
  ev,
  h('p',{class:'resposta'},'Palavra da Salvação. ',h('b',null,'℟. '),'Glória a vós, Senhor.'),
  h('div',{class:'fecho'},h('a',{href:'../evangelho.html'},'Leituras da Missa')),
  h('div',{class:'dois'},
    h('a',{href:'santo.html'},h('div',{class:'rot'},'Santo do dia'),h('div',{class:'v'},st.nome||''),h('div',{class:'mais'},'Vida, palavras e oração')),
    h('a',{href:'../terco.html?m='+mist},h('div',{class:'rot'},'Terço de hoje'),h('div',{class:'v'},'Mistérios '+mist),h('div',{class:'mais'},'Rezar conta por conta'))),
  h('h2',{class:'titulo',id:'sumario'},'Índice'),
  h('ul',{class:'sumario'},S.map(([g,itens])=>[h('li',{class:'grupo'},g),itens.map(([t,u,q])=>{n++; return h('li',null,h('a',{href:u},h('span',{class:'n'},M.romano(n)+'.'),h('span',{class:'t'},t),h('span',{class:'pontos'}),h('span',{class:'q'},q)));})])),
  h('div',{class:'orn'},'✠'),
  h('p',{class:'pe'},'Ad maiorem Dei gloriam')),
  M.rodape('inicio.html'));
})();
