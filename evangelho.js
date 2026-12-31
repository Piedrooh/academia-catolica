(function(){'use strict';
const {h,topo,iso,deIso,bolinha,dataLonga,montar}=window.AC, app=document.getElementById('app');
const q=new URLSearchParams(location.search); const D=deIso(q.get('d'))||new Date();
const L=window.LITURGIA.dia(D);
const mover=n=>{const x=new Date(D); x.setDate(x.getDate()+n); return 'evangelho.html?d='+iso(x);};
const link=r=>{const u=window.REF.url(r); return u? h('a',{href:u},r):r;};
const ID=window.AC.idioma, semB=window.AC.semBiblia, of=ID&&ID.leituraOficial, oficial=typeof of==='function'?of(iso(D)):of;
const texto=semB?h('div',{class:'card'},h('p',{style:'margin:0 0 12px'},h('a',{class:'btn',href:oficial[1],target:'_blank',rel:'noopener'},'Ler o Evangelho deste dia')),h('p',{class:'aviso',style:'margin:0'},'O texto abre no site Evangelizo, com a tradução usada pela Igreja.')):h('div',{class:'card passagem'},'Carregando o Evangelho…');
const nomes={primeira:'Primeira leitura',salmo:'Salmo responsorial',segunda:'Segunda leitura',evangelho:'Evangelho'};
montar(app,topo([['Início','index.html'],['Evangelho do dia']]),
  h('h1',null,'Evangelho do dia'),
  h('div',{class:'dianav'},h('a',{class:'btn leve',href:mover(-1)},'‹ Dia anterior'),
    h('input',{type:'date',value:iso(D),'aria-label':'Escolher data',onchange:e=>{if(e.target.value) location.href='evangelho.html?d='+e.target.value;}}),
    h('a',{class:'btn leve',href:mover(1)},'Dia seguinte ›'), iso(D)!==iso(new Date())?h('a',{href:'evangelho.html'},'Hoje'):null),
  h('div',{class:'card'},
    h('div',{class:'secnome',style:'margin-top:0'},dataLonga(D)),
    h('h2',{style:'margin:4px 0'},L.celebracao.nome),
    h('p',{style:'margin:4px 0'},bolinha(L.cor),L.corNome+', '+L.tempoNome+', '+L.celebracao.grauNome+', ano '+L.ciclo+(L.tempo==='comum'&&!L.domingo?', ano '+L.cicloFerial+' nos dias de semana':'')),
    L.facultativas.length? h('p',{class:'aviso'},'Também hoje: '+L.facultativas.map(f=>f.nome).join('; ')):null,
    h('ul',{class:'leituras'},['primeira','salmo','segunda','evangelho'].filter(k=>L.leituras[k]).map(k=>h('li',null,h('b',null,nomes[k]),link(L.leituras[k]))))),
  h('h2',null,'Evangelho: '+L.leituras.evangelho),
  texto,
  h('p',{class:'aviso'},semB?'As leituras seguem o calendário litúrgico.':'Texto da Bíblia Figueiredo (tradução católica do séc. XVIII). Na Missa, o texto lido é o do Lecionário da CNBB, com outra tradução. As leituras seguem o calendário litúrgico do Brasil.'),
  oficial&&!semB?h('p',null,h('a',{class:'btn leve',href:oficial[1],target:'_blank',rel:'noopener'},oficial[0])):null,
  h('p',{class:'fonte'},(window.BIBLIA_CREDITO?window.BIBLIA_CREDITO+' ':'')+window.LITURGIA.credito));
if(!semB) window.REF.texto(L.leituras.evangelho).then(t=>{
  texto.textContent=''; let cap=null;
  t.versos.forEach(v=>{ if(cap!==null&&v.cap!==cap) texto.append(h('br'),h('br')); cap=v.cap; texto.append(h('sup',null,v.v),' ',v.t,' '); });
}).catch(()=>AC.falha(texto,'Não consegui carregar o texto agora. Verifique a internet.'));
})();
