(function(){'use strict';
const {h,topo,ORN,dataLonga,progCIC}=window.AC, app=document.getElementById('app');
const total=window.CIC.partes.reduce((n,p)=>n+p.aulas.length,0), feitas=Object.keys(progCIC()).length;
const I=window.AC.ic;
const ic={cic:I('bible-1'),bib:I('bible-2'),ev:I('gospel'),or:I('praying-hands'),st:I('saint'),mi:I('chalice'),cp:I('commandments'),v2:I('church-1'),ds:I('heart'),dc:I('scroll'),pl:I('reading-1'),ex:I('confessional'),pp:I('st-peter'),vv:I('window-1'),li:I('liturgical-calendar')};
function sec(k,tit,txt,href,estado,extra){
  const tag=href?'a':'div';
  return h(tag,{class:'card sec'+(href?'':' breve'),href:href||null},h('span',{html:ic[k]}),h('h3',null,tit),h('p',null,txt),extra||null,h('span',{class:'estado'},estado));
}
window.AC.montar(app,topo(),
  (()=>{const L=window.LITURGIA.dia(new Date()), d=new Date(), k=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), st=(window.SANTOS[k]||[{}])[0];
    const mist=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][d.getDay()];
    const ev=L.leituras.evangelho, texto=h('div',{class:'passagem ev-texto'},'Carregando…'), mais=h('button',{class:'btn leve','aria-expanded':'false'},'Ler o evangelho completo');
    const caixa=h('aside',{class:'evbox'},h('div',{class:'rot'},h('span',{class:'ri',html:I('gospel')}),'Evangelho de hoje'),h('div',{class:'v'},ev),texto,
      h('div',{class:'ferr',style:'margin-top:8px'},mais,h('a',{href:'evangelho.html'},'Todas as leituras')));
    mais.onclick=()=>{const ab=caixa.classList.toggle('aberto'); mais.setAttribute('aria-expanded',String(ab)); mais.textContent=ab?'Fechar':'Ler o evangelho completo';};
    if(window.REF&&window.REF.texto) window.REF.texto(ev).then(t=>{texto.textContent=''; let cap=null;
      t.versos.forEach(v=>{ if(cap!==null&&v.cap!==cap) texto.append(h('br')); cap=v.cap; texto.append(h('sup',null,v.v),' ',v.t,' '); });})
      .catch(()=>{texto.textContent='Não consegui carregar o texto agora.';});
    return h('div',{class:'card hoje'},h('div',{class:'hoje-info'},h('div',{class:'data'},dataLonga(d).replace(/^./,c=>c.toUpperCase())),
      h('p',{style:'margin:2px 0 12px'},window.AC.bolinha(L.cor),L.celebracao.nome+' · '+L.tempoNome),
      h('div',{class:'hoje-grade'},
        h('a',{href:'santo-vida.html?id='+k+'-0'},h('div',{class:'rot'},h('span',{class:'ri',html:I('saint')}),'Santo do dia'),h('div',{class:'v'},st.nome||''),h('div',{class:'ir'},'Ver a vida completa ›')),
        h('a',{href:'terco.html?m='+mist},h('div',{class:'rot'},h('span',{class:'ri',html:I('rosary')}),'Terço de hoje'),h('div',{class:'v'},'Mistérios '+mist),h('div',{class:'ir'},'Rezar agora ›')))),
      caixa);})(),
  window.AC.instalado()?null:h('div',{class:'card app-card'},
    h('div',null,h('h3',{style:'margin:0'},'Leve a Academia Católica no celular'),
      h('p',{class:'aviso',style:'margin:4px 0 0'},'Instale como aplicativo: abre pelo ícone na tela inicial e funciona sem internet.')),
    h('button',{class:'btn',onclick:()=>window.AC.instalar()},'Baixar o app')),
  h('div',{class:'grade'},
    sec('cic','Catecismo da Igreja Católica','O Catecismo inteiro em '+total+' aulas, uma por capítulo, com o texto oficial e um guia de estudo.','catecismo.html',
      feitas? feitas+' de '+total+' aulas concluídas':'Começar', h('div',{class:'barra'},h('i',{style:'width:'+Math.round(feitas/total*100)+'%'}))),
    sec('bib','Bíblia Sagrada','Os 73 livros, na tradução católica do Padre Antônio Pereira de Figueiredo.','biblia.html','Ler'),
    sec('ev','Evangelho do dia','A passagem de cada dia, pelo calendário litúrgico do Brasil, com as outras leituras da Missa.','evangelho.html','Ler hoje'),
    sec('or','Orações','As orações do dia a dia, o terço com os mistérios de cada dia e o Terço da Misericórdia.','oracoes.html','Rezar'),
    sec('st','Santo do dia','A história e a oração do santo de hoje, e o santo do seu aniversário.','santo.html','Conhecer'),
    sec('li','Liturgia','O calendário do mês com as cores, os tempos litúrgicos, as festas e os sete sacramentos.','liturgia.html','Ver o calendário'),
    sec('cp','Compêndio em perguntas','Treine o Catecismo com 160 perguntas e respostas, com a explicação de cada uma.','compendio.html','Fazer o quiz'),
    sec('v2','Concílio Vaticano II','Os 16 documentos do Concílio, com o texto oficial e um guia de estudo.','vaticano2.html','Estudar'),
    sec('ds','Doutrina Social','O Compêndio da Doutrina Social da Igreja, capítulo por capítulo.','doutrina-social.html','Estudar'),
    sec('dc','Direito Canônico','Os sete livros do Código, os cânones mais procurados e um glossário.','direito-canonico.html','Consultar'),
    sec('pl','Plano de leitura','A Bíblia em um ano, o Novo Testamento em 90 dias ou os Evangelhos em 30.','plano.html','Ler hoje'),
    sec('ex','Exame para a confissão','Um roteiro pelos mandamentos para se preparar. Nada é salvo.','exame.html','Preparar'),
    sec('pp','Papas e documentos','Os 267 papas e as encíclicas e exortações dos últimos papas.','papas.html','Ver'),
    sec('vv','Visitas virtuais','As basílicas papais e os Museus Vaticanos em 360°.','visitas.html','Visitar'),
    sec('mi','Missa','O que é, cada parte e o que fazer nela, antes e depois, na forma atual e na tradicional.','missa.html','Entender')),
  h('p',{style:'text-align:center;margin-top:22px'},h('a',{class:'btn leve',href:'caderno.html'},'Meu caderno')),
  h('span',{html:ORN}));
})();
