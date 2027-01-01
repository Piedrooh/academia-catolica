(function(){'use strict';
const {h,topo,dataLonga,progCIC}=window.AC, I=window.AC.ic, app=document.getElementById('app');
const total=window.INICIO.aulas, feitas=Object.keys(progCIC()).length;
const d=new Date(), L=window.LITURGIA.dia(d), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), st={nome:(window.INICIO.santos[k]||[''])[0]};
const mist=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][d.getDay()];
const EV={MAT:'São Mateus',MRK:'São Marcos',LUK:'São Lucas',JHN:'São João'};
const ev=L.leituras.evangelho, seg=window.REF.segmentos?window.REF.segmentos(ev):null, evang=(seg&&EV[seg.livro])||'';
/* evangelho do dia, com capitular e botão para abrir */
const texto=h('div',{class:'ev-texto'},'Carregando…');
if(!window.AC.semBiblia) window.REF.texto(ev).then(t=>{texto.textContent=''; const p=h('p',{class:'cap'}); let cap=null;
  t.versos.forEach((v,i)=>{ if(i){ if(v.cap!==cap) p.append(h('br')); p.append(h('sup',null,v.v)); } cap=v.cap; p.append(v.t+' ');}); texto.append(p);})
  .catch(()=>{AC.falha(texto,'Não consegui carregar o Evangelho agora. Verifique a internet.');});
const abrir=h('button',{class:'btn','aria-expanded':'false'},'Ler o Evangelho completo');
const caixa=h('section',{class:'card ev'},
  h('div',{class:'ev-cab'},h('span',{class:'ev-ic',html:I('gospel')}),h('div',null,h('div',{class:'rot'},'Evangelho do dia'),h('div',{class:'ev-ref'},(evang?'Segundo '+evang+', ':'')+ev))),
  window.AC.semBiblia?null:texto,h('div',{class:'ev-pe'},window.AC.semBiblia?h('a',{class:'btn',href:window.AC.idioma.leituraOficial(window.AC.iso(d))[1],target:'_blank',rel:'noopener'},'Ler o Evangelho de hoje'):abrir,h('a',{href:'evangelho.html'},'Todas as leituras da Missa')));
abrir.onclick=()=>{const a=caixa.classList.toggle('aberto'); abrir.setAttribute('aria-expanded',String(a)); abrir.textContent=window.AC.T(a?'Fechar':'Ler o Evangelho completo');};
/* faixa Hoje: um toque para o que se usa todo dia; a oração muda com a hora */
const pasc=L.tempo==='pascoa', ang=[pasc?'Regina Caeli':'Angelus','oracoes.html#'+(pasc?'regina-caeli':'angelus'),'praying-hands'];
/* o Angelus nas três horas (6h, 12h e 18h), a Misericórdia perto das 15h, manhã e noite no resto */
const OR={angelus:ang,manha:['Oração da manhã','oracoes.html#oracao-da-manha','praying-hands'],miseri:['Terço da Misericórdia','oracoes.html#misericordia','rosary'],noite:['Oração da noite','oracoes.html#oracao-da-noite','praying-hands']};
const hora=window.AC.idioma&&window.AC.idioma.hora; if(hora){OR.manha[1]='oracoes.html#'+hora.manha; OR.noite[1]='oracoes.html#'+hora.noite;}   /* cada língua tem a sua oração da manhã e da noite */
const horaOr=OR[window.AC.oracaoDaHora(d)];
const atalhos=h('nav',{class:'atalhos','aria-labelledby':'rot-hoje'},[['Missal do dia','missal.html','altar'],['Leituras do dia','evangelho.html','gospel'],horaOr,['Papa e notícias','noticias.html','scroll'],...(window.AC.idioma?[['Terço de hoje','terco.html?m='+mist,'rosary'],['Bíblia Sagrada','biblia.html','bible-2'],['Orações','oracoes.html','praying-hands']]:[])].filter(x=>window.AC.tem(x[1])).slice(0,4).map(([t,u,i])=>h('a',{href:u},h('span',{class:'a-ic',html:I(i)}),h('span',null,t))));
/* seções em quatro grupos, como o índice de um livro */
const G=[['Estudar',[['Catecismo','catecismo.html','bible-1',feitas?feitas+' de '+total+' aulas estudadas':total+' aulas, uma por capítulo'],['Bíblia Sagrada','biblia.html','bible-2','os 73 livros'],['Plano de leitura','plano.html','reading-1','a Bíblia em um ano'],['Compêndio','compendio.html','commandments','160 perguntas para treinar'],['Meu caderno','caderno.html','reading-2','as suas anotações']]],
 ['Rezar',[['Orações','oracoes.html','praying-hands','as do dia a dia'],['Santo Terço','terco.html','rosary','conta por conta'],['Percurso de devoção','devocoes.html','praying-hands','novenas e a devoção do mês'],['Exame de consciência','exame.html','confessional','para a confissão'],['Santos','santo.html','saint','do dia e do seu aniversário']]],
 ['Liturgia',[['Missal do dia','missal.html','altar','a Missa de cada dia e os coroinhas'],['Liturgia das Horas','horas.html','reading-1','Laudes, Vésperas e Completas do dia'],['Santa Missa','missa.html','chalice','cada parte, na forma atual e na tradicional'],['Calendário litúrgico','liturgia.html','liturgical-calendar','tempos, cores e festas'],['Leituras do dia','evangelho.html','gospel','todas as leituras da Missa']]],
 ['Igreja',[['Papa e notícias','noticias.html','scroll','o que o Papa disse hoje'],['Vaticano II','vaticano2.html','church-1','os 16 documentos'],['Doutrina Social','doutrina-social.html','heart','capítulo por capítulo'],['Direito Canônico','direito-canonico.html','scroll','os sete livros do Código'],['Papas','papas.html','st-peter','267 papas e seus documentos'],['Visitas virtuais','visitas.html','window-1','Roma em 360 graus']]]];
/* em outra língua aparecem só as seções já traduzidas; o resto fica a um toque, em português */
if(window.AC.idioma) G.forEach(g=>{g[1]=g[1].filter(x=>window.AC.tem(x[1]));});
const GT=G.filter(g=>g[1].length), santos=window.AC.idioma?[L.celebracao].concat(L.facultativas).filter(x=>/^(Sts?[A-Z]|De[A-Z]|Zh[A-Z]|OurLady|Kateri|Junipero|Juan|Marie|Miguel)/.test(x.key||'')):null;
window.AC.montar(app,topo(),
  h('section',{class:'hero'},h('div',{class:'hero-in'},
    h('div',{class:'data'},dataLonga(d)),h('h1',null,L.celebracao.nome),
    h('div',{class:'linha'},(L.celebracao.grauNome?L.celebracao.grauNome+', ':'')+L.tempoNome),
    h('div',{class:'hero-orn','aria-hidden':'true'},'✠'))),
  /* último e primeiro dia do ano: Te Deum para agradecer, Veni Creator para pedir (por enquanto só em português) */
  !window.AC.idioma&&{'12-31':1,'01-01':1}[k]?(([r,t,u])=>h('a',{class:'card continuar',href:u},h('span',{class:'c-ic',html:I('praying-hands')}),h('span',null,h('span',{class:'c-r'},r),h('span',{class:'c-t'},t))))(
    k==='12-31'?['Último dia do ano','Agradeça por '+d.getFullYear()+' com o Te Deum','oracoes.html#te-deum']:['Primeiro dia do ano','Peça a ajuda de Deus para '+d.getFullYear()+' com o Veni Creator','oracoes.html#veni-creator']):null,
  h('h2',{class:'rot-hoje',id:'rot-hoje'},'Hoje'),
  atalhos,
  caixa,
  h('div',{class:'dupla'},
    santos?(santos.length?h('a',{class:'card tile',href:'evangelho.html'},h('span',{class:'t-ic',html:I('saint')}),h('div',null,h('div',{class:'rot'},'Santo do dia'),h('div',{class:'t-v'},santos[0].nome),h('div',{class:'t-m'},'No calendário de hoje'))):null):
    h('a',{class:'card tile',href:'santo-vida.html?id='+k+'-0'},h('span',{class:'t-ic',html:I('saint')}),h('div',null,h('div',{class:'rot'},'Santo do dia'),h('div',{class:'t-v'},st.nome||''),h('div',{class:'t-m'},'Vida, palavras e oração'))),
    h('a',{class:'card tile',href:'terco.html?m='+mist},h('span',{class:'t-ic',html:I('rosary')}),h('div',null,h('div',{class:'rot'},'Terço de hoje'),h('div',{class:'t-v'},'Mistérios '+mist),h('div',{class:'t-m'},'Rezar conta por conta')))),
  (()=>{const u=window.AC.ler?window.AC.ler(window.AC.idioma?'ac-ultimo-'+window.AC.idioma.lang:'ac-ultimo',null):null;
    if(!u||typeof u.u!=='string'||typeof u.t!=='string'||!/^(aula|biblia|vaticano2|doutrina-social|direito-canonico)\.html\?[\w=&%.,:+-]*(#[\w-]*)?$/.test(u.u)) return null;
    return h('a',{class:'card continuar',href:u.u},h('span',{class:'c-ic',html:I('reading-1')}),h('span',null,h('span',{class:'c-r'},'Continuar de onde parou'),h('span',{class:'c-t'},u.t.slice(0,90))));})(),
  h('div',{class:'indice'},GT.map(([g,itens])=>h('section',{class:'card grupo'},h('h2',null,g),
    h('ul',null,itens.map(([t,u,i,q])=>h('li',null,h('a',{href:u},h('span',{class:'g-ic',html:I(i)}),h('span',null,h('span',{class:'g-t'},t),h('span',{class:'g-q'},q)))))),
    g==='Estudar'&&feitas?h('div',{class:'barra','aria-label':feitas+' de '+total+' aulas estudadas'},h('i',{style:'width:'+Math.round(feitas/total*100)+'%'})):null))),
  window.AC.idioma?h('p',{class:'aviso'},'O resto da biblioteca ainda está em português.',' ',h('a',{href:window.AC.idioma.portugues+'index.html',lang:'pt-BR'},'Abrir em português')):null,
  window.AC.idioma||window.AC.instalado()?null:h('div',{class:'card app-card'},
    h('div',null,h('h3',{style:'margin:0'},'Leve o Tolle Lege no celular'),
      h('p',{class:'aviso',style:'margin:4px 0 0'},'Instale como aplicativo: abre pelo ícone na tela inicial e funciona sem internet.')),
    h('button',{class:'btn leve',onclick:()=>window.AC.instalar()},'Baixar o app')),
  h('p',{class:'pe'},'✠ Ad maiorem Dei gloriam ✠'));
})();
