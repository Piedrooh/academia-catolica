/* Missal do dia: a Missa de cada data, Orações Eucarísticas, prefácios e coroinhas. Sem texto do Missal Romano. */
(function(){'use strict';
const {h,topo,iso,deIso,bolinha,dataLonga,montar}=window.AC, app=document.getElementById('app'), M=window.MISSAL;
const q=new URLSearchParams(location.search); const D=deIso(q.get('d'))||new Date(); const hoje=iso(D)===iso(new Date());
const L=window.LITURGIA.dia(D), C=L.celebracao, k=C.key, g=C.grau||0;
const DD=+iso(D).slice(8,10), MM=+iso(D).slice(5,7);
const ir=n=>{const x=new Date(D); x.setDate(x.getDate()+n); return 'missal.html?d='+iso(x);};

/* dias em que a IGMR sozinha não basta (oitavas e Tríduo): não mostramos Glória/Creio */
const OITAVA=/^(ChristmasWeekdayDec(29|30|31)|(Mon|Tue|Wed|Thu|Fri|Sat)OctaveEaster)$/;
const oitava=OITAVA.test(k);
const incerto=k==='GoodFri';
/* Finados: sem Glória; Creio só se cai no domingo, e mesmo então há duas práticas (circular 1053/2025 da Arquidiocese do Rio: reza-se, IGMR 68; folheto de Goiânia, 02/11/2025: não traz) */
const finados=k==='AllSouls';
/* Tríduo: Quinta-feira da Ceia e Vigília Pascal têm Glória e não têm Creio (Missal Romano, rubricas próprias) */
const triduoGC=(k==='HolyThurs'||k==='EasterVigil');
/* oitavas: há Glória e o Missal não traz o Creio (Missal Romano; NUAL 24) */
const gloria=incerto?null:finados?false:triduoGC?true:oitava?true:(g>=4||(L.domingo&&L.tempo!=='advento'&&L.tempo!=='quaresma'));   /* IGMR 53 */
const creio=incerto?null:finados?(L.domingo?null:false):triduoGC?false:oitava?false:(L.domingo||g>=6);                                                    /* IGMR 68 */

/* prefácios: próprio pelo título da festa; senão, pela rubrica do tempo */
const PROPRIO={Epiphany:['Epifania do Senhor'],BaptismLord:['Batismo do Senhor'],Presentation:['Apresentação do Senhor'],Annunciation:['Anunciação do Senhor'],
 Transfiguration:['Transfiguração do Senhor'],ExaltationCross:['Exaltação da Santa Cruz'],Trinity:['Santíssima Trindade'],ChristKing:['Nosso Senhor Jesus Cristo, Rei do Universo'],
 SacredHeart:['Sagrado Coração de Jesus'],Pentecost:['Pentecostes'],Ascension:['Ascensão do Senhor I','Ascensão do Senhor II','Ascensão do Senhor III'],
 StJoseph:['São José, esposo da Bem-aventurada Virgem Maria'],StJosephWorker:['São José Operário'],NativityJohnBaptist:['São João Batista'],
 StsPeterPaulAp:['São Pedro e São Paulo'],StMaryMagdalene:['Santa Maria Madalena'],MaryMotherChurch:['Maria, Mãe da Igreja'],
 Assumption:['Bem-aventurada Virgem Maria VI'],AllSouls:['Defuntos I','Defuntos II','Defuntos III','Defuntos IV','Defuntos V']};
const temporal=/^(Advent|Christmas|HolyFamily|DayAfterEpiphany|Lent|AshWednesday|(Thursday|Friday|Saturday)AfterAshWednesday|Easter|OrdWeekday|OrdSunday)/.test(k)||/^Ord/.test(k);
function prefacios(){
  if(PROPRIO[k]) return {lista:PROPRIO[k],nota:'Prefácio próprio desta celebração.',proprio:true};
  if(k==='ImmaculateConception') return {lista:['Prefácio próprio da Imaculada Conceição'],nota:'Esta solenidade tem prefácio próprio no Missal.',proprio:true};
  if(k==='HolyThurs') return {lista:['Missa do Crisma','Santíssima Eucaristia I'],nota:'De manhã, na Missa do Crisma, o prefácio do sacerdócio de Cristo. À tarde, na Missa da Ceia do Senhor, o Prefácio da Santíssima Eucaristia I.',proprio:true};
  if(k==='GoodFri') return null;
  if(k==='EasterVigil') return {lista:['Páscoa I'],nota:'Na Vigília Pascal, o Prefácio da Páscoa I, que nesta noite se diz com as palavras próprias.',proprio:true};
  const santo=!temporal;                       /* memória, festa ou solenidade de santo */
  const se=santo?'Valem quando a Missa do dia não tem prefácio próprio. ':'';
  if(L.tempo==='advento'){
    if(DD<=16||MM===11) return {lista:['Advento I','Advento I-A'],nota:'No Advento, até 16 de dezembro, em todas as Missas que não têm prefácio próprio.'};
    return {lista:['Advento II','Advento II-A'],nota:'No Advento, de 17 a 24 de dezembro, em todas as Missas que não têm prefácio próprio.'};
  }
  if(L.tempo==='natal'){
    if(k==='MaryMotherOfGod') return null;
    if(/^DayAfterEpiphany/.test(k)) return {lista:['Epifania do Senhor','Natal do Senhor I','Natal do Senhor II','Natal do Senhor III'],nota:se+'Depois da Epifania, até o sábado antes do Batismo do Senhor, pode-se dizer o Prefácio da Epifania.'};
    return {lista:['Natal do Senhor I','Natal do Senhor II','Natal do Senhor III'],nota:se+'Nas Missas do Natal e de sua oitava, e nos dias de semana do Tempo do Natal.'};
  }
  if(L.tempo==='quaresma'){
    if(k==='PalmSun') return {lista:['Paixão do Senhor III'],nota:'Prefácio próprio do Domingo de Ramos.',proprio:true};
    if(/^(Mon|Tue|Wed)HolyWeek$/.test(k)) return {lista:['Paixão do Senhor II'],nota:'Na segunda, terça e quarta-feira da Semana Santa.'};
    if(k==='AshWednesday') return {lista:['Quaresma III','Quaresma IV'],nota:'Na Quarta-feira de Cinzas, o Prefácio da Quaresma III ou IV.'};
    if(!L.domingo&&L.semana===5) return {lista:['Paixão do Senhor I'],nota:se+'Na 5ª semana da Quaresma.'};
    if(L.domingo){
      const s=L.semana;
      if(s===1) return {lista:['1º domingo da Quaresma'],nota:'Prefácio próprio deste domingo.',proprio:true};
      if(s===2) return {lista:['2º domingo da Quaresma'],nota:'Prefácio próprio deste domingo.',proprio:true};
      const ev={3:'da Samaritana',4:'do cego de nascença',5:'de Lázaro'}[s];
      if(ev) return {lista:[s+'º domingo da Quaresma','Quaresma I','Quaresma II'],nota:'O prefácio próprio deste domingo vale quando se proclama o Evangelho '+ev+'. Se não, diz-se o Prefácio da Quaresma I ou II.'};
      return {lista:['Quaresma I','Quaresma II'],nota:'Principalmente nos domingos.'};
    }
    return {lista:['Quaresma I','Quaresma II','Quaresma III','Quaresma IV','Quaresma V'],nota:se+'Os prefácios III, IV e V são para os dias de semana da Quaresma; o I e o II, principalmente para os domingos.'};
  }
  if(k==='Easter'||oitava&&L.tempo==='pascoa') return {lista:['Páscoa I'],nota:'No domingo da Páscoa e em toda a sua oitava, diz-se o Prefácio da Páscoa I.'};
  if(L.tempo==='pascoa'&&L.semana===7&&!L.domingo) return {lista:['Ascensão do Senhor I','Ascensão do Senhor II','Páscoa I','Páscoa II','Páscoa III','Páscoa IV','Páscoa V'],nota:se+'Entre a Ascensão e Pentecostes, os Prefácios da Ascensão podem ser ditos em todas as Missas que não têm prefácio próprio.'};
  if(L.tempo==='pascoa') return {lista:['Páscoa I','Páscoa II','Páscoa III','Páscoa IV','Páscoa V'],nota:se+'No tempo pascal.'};
  if(L.tempo==='comum'&&!santo){
    if(L.domingo){
      const l=['Domingos do Tempo Comum I','II','III','IV','V','VI','VII','VIII','IX','X'].map((x,i)=>i?'Domingos do Tempo Comum '+x:x);
      if(L.semana===15&&L.ciclo==='C') l.unshift('Comum VIII');
      return {lista:l,nota:L.semana===15&&L.ciclo==='C'?'O Missal recomenda especialmente o Prefácio Comum VIII neste domingo.':'Os prefácios que o Missal traz para os domingos do Tempo Comum.'};
    }
    if(L.semana===27&&D.getDay()===1) return {lista:['Comum VIII'],nota:'O Missal recomenda especialmente o Prefácio Comum VIII nesta segunda-feira.'};
    return {lista:['Comum I','Comum II','Comum III','Comum IV','Comum V','Comum VI','Comum VII','Comum VIII','Comum IX'],nota:'Nos dias de semana do Tempo Comum, diz-se um dos prefácios comuns: eles valem nas Missas sem prefácio próprio e sem prefácio do tempo.'};
  }
  if(L.tempo==='comum'&&santo&&g<4) return {lista:['Comum I','Comum II','Comum III','Comum IV','Comum V','Comum VI','Comum VII','Comum VIII','Comum IX'],nota:'Nas memórias sem prefácio próprio, também se pode dizer um dos prefácios comuns.'};
  return null;
}
/* prefácios dos santos, pela rubrica de cada um: festas e solenidades sem próprio; nas memórias, podem ser ditos */
function dosSantos(){
  if(!(window.LIT_DADOS&&window.LIT_DADOS.nomes[k])||PROPRIO[k]||k==='ImmaculateConception') return null;
  const n=(C.nome||'').toLowerCase(), l=[];
  if(/nossa senhora|virgem maria|maria, mãe|nome de maria|coração.*maria/.test(n)) l.push('Bem-aventurada Virgem Maria I','Bem-aventurada Virgem Maria II');
  else{
    if(/apóstol|evangelista/.test(n)) l.push('Apóstolos I','Apóstolos II');
    if(/mártir/.test(n)) l.push('Santos Mártires I','Santos Mártires II');
    if(/papa|bispo|presbítero|abade/.test(n)&&!/mártir/.test(n)) l.push('Santos Pastores I','Santos Pastores II');
    if(/virgem|religios/.test(n)&&!/mártir/.test(n)) l.push('Santas Virgens e Religiosos');
    if(/doutor/.test(n)) l.push('Santos Doutores da Igreja I','Santos Doutores da Igreja II');
    if(/anjo|arcanjo/.test(n)) l.push('Anjos');
    l.push('Santos I','Santos II');
  }
  return {lista:l,nota:g>=4?'Nas solenidades e festas de santos que não têm prefácio próprio.':'Nas memórias, estes prefácios podem ser ditos.'};
}
const PS=dosSantos();
const SUB={}; M.prefacios.forEach(([,l])=>l.forEach(([t,s])=>SUB[t]=s));
const P=prefacios();

/* Oração Eucarística: o que a IGMR 365 indica para o dia */
function oe(){
  if(k==='HolyThurs') return 'Na Missa da Ceia, se for usada a Oração Eucarística I, ela tem partes próprias para este dia.';
  if(L.tempo==='triduo') return null;
  if(L.domingo) return 'Aos domingos, a I (Cânon Romano) e a III são as mais indicadas'+(L.tempo==='comum'&&!(P&&P.proprio)?'; nos domingos do Tempo Comum, também a IV':'')+'.';
  if(g>=4) return 'Nos dias de festa, a III é preferível. A I pode ser usada sempre.';
  return 'Nos dias de semana, a II é a mais indicada. A I pode ser usada sempre.';
}

const sim=v=>v===null?null:h('b',null,v?'Sim':'Não');
const linha=(rot,val,nota)=>val===null?null:h('div',{class:'mx-linha'},h('span',{class:'mx-rot'},rot),h('span',{class:'mx-val'},val,nota?h('small',null,nota):null));
const nomes={primeira:'1ª leitura',salmo:'Salmo',segunda:'2ª leitura',evangelho:'Evangelho'};

const painelDia=h('div',null,
  h('div',{class:'dianav mx-nav'},
    h('a',{class:'btn leve',href:ir(-1)},'‹ Ontem'),
    hoje?null:h('a',{class:'btn leve',href:'missal.html'},'Hoje'),
    h('a',{class:'btn leve',href:ir(1)},'Amanhã ›')),
  h('label',{class:'mx-data'},'Outra data ',h('input',{type:'date',value:iso(D),onchange:e=>{if(e.target.value) location.href='missal.html?d='+e.target.value;}})),
  h('div',{class:'card mx-dia'},
    h('div',{class:'secnome',style:'margin-top:0'},dataLonga(D)),
    h('h2',null,C.nome),
    h('p',null,bolinha(L.cor),'Cor ',h('b',null,L.corNome.toLowerCase()),' · ',[k==='AllSouls'?'Comemoração':C.grauNome,L.tempoNome].filter((x,i,a)=>a.indexOf(x)===i).join(' · ')),
    linha('Glória',sim(gloria)),
    linha('Creio',finados&&L.domingo?h('b',null,'Depende da diocese'):sim(creio)),
    incerto?h('p',{class:'aviso'},k==='GoodFri'?'Na Sexta-feira da Paixão não se celebra a Missa: a Igreja faz a Celebração da Paixão do Senhor.':''):null,
    finados?h('p',{class:'aviso'},(L.domingo?'Em Finados não se diz o Glória. Quando o dia cai num domingo, a Arquidiocese do Rio de Janeiro manda rezar o Creio (IGMR 68), mas há lugares que não o rezam; siga a orientação da sua diocese.':'Em Finados não se diz o Glória nem o Creio.')+' O prefácio é um dos cinco dos Defuntos.'):null,
    k==='HolyThurs'?h('p',{class:'aviso'},'Na Missa da Ceia do Senhor, tocam-se os sinos durante o Glória. Depois eles ficam em silêncio até o Glória da Vigília Pascal.'):null,
    k==='EasterVigil'?h('p',{class:'aviso'},'De dia não há Missa. Na Vigília Pascal, à noite, há Glória com os sinos, conforme o costume do lugar, e o Creio é omitido.'):null,
    k==='Easter'?h('p',{class:'aviso'},'Nas Missas com o povo, pode-se renovar as promessas do Batismo depois da homilia; nesse caso, não se diz o Creio.'):null,
    oitava?h('p',{class:'aviso'},'Dia da oitava: há Glória, e o Missal não traz o Creio.'+(L.tempo==='pascoa'?' A sequência pascal pode ser dita ou cantada, à escolha.':'')):null,
    P?linha('Prefácio',h('span',null,h('ul',{class:'mx-lista'},P.lista.map(t=>h('li',null,h('b',null,t),SUB[t]?' · '+SUB[t]:''))))):null,
    P?h('p',{class:'aviso'},P.nota):null,
    PS?linha('Prefácio dos santos',h('span',null,h('ul',{class:'mx-lista'},PS.lista.map(t=>h('li',null,h('b',null,t),SUB[t]?' · '+SUB[t]:''))))):null,
    PS?h('p',{class:'aviso'},PS.nota):null,
    oe()?linha('Oração Eucarística',oe()):null,
    L.facultativas.length?h('p',{class:'aviso'},'Também pode ser celebrado hoje: '+L.facultativas.map(f=>f.nome).join('; ')+'.'):null),
  h('div',{class:'card'},
    h('h3',{style:'margin-top:0'},'Leituras'),
    h('ul',{class:'leituras'},['primeira','salmo','segunda','evangelho'].filter(x=>L.leituras[x]).map(x=>h('li',null,h('b',null,nomes[x]),L.leituras[x]))),
    h('a',{class:'btn',href:'evangelho.html?d='+iso(D)},'Ler as leituras')),
  h('div',{class:'card'},
    h('h3',{style:'margin-top:0'},'Antífonas e guia de quem serve'),
    h('p',null,'A Escola de Liturgia publica, para cada dia, as antífonas da Missa, o que muda na celebração e um guia para quem serve no altar.'),
    h('a',{class:'btn leve',href:'https://escoladeliturgia.com.br/liturgia/'+iso(D).split('-').reverse().join('-')+'/',target:'_blank',rel:'noopener'},'Abrir o dia na Escola de Liturgia')),
  h('p',{class:'aviso'},'Glória e Creio pela Instrução Geral do Missal Romano (nn. 53 e 68); a Missa pode ter Glória também em celebrações especiais mais solenes. As orações próprias do dia (coleta, oferendas e depois da comunhão) estão no Missal.'));

const painelOE=h('div',null,
  h('p',null,'O Missal Romano (3ª edição típica, Brasil) traz estas Orações Eucarísticas. O sacerdote escolhe uma delas para cada Missa.'),
  M.oes.map(o=>h('div',{class:'card mx-oe'},h('h3',null,o.n),o.sub?h('p',{class:'aviso',style:'margin-top:0'},o.sub):null,
    o.uso?h('p',null,o.uso):null,h('p',null,h('b',null,'Prefácio: '),o.pref),o.fonte?h('p',{class:'aviso'},o.fonte):null)));

const painelPref=h('div',null,
  h('p',null,'Os prefácios do Missal Romano, por grupo. Na aba “O dia”, aparecem os que cabem em cada data.'),
  M.prefacios.map(([gr,l])=>h('details',{class:'card mx-grupo'},h('summary',null,gr,h('span',{class:'aviso'},' '+l.length)),
    h('ul',{class:'mx-lista'},l.map(([t,s])=>h('li',null,h('b',null,t),' · '+s))))));

const painelCor=h('div',null,
  h('p',null,'Por que servir, a diferença para o acólito e o que o coroinha faz em cada parte da Missa. O nome de cada objeto está no ',h('a',{href:'missa.html#glossario'},'glossário da aba Missa'),'.'),
  M.coroinhasIntro.map(c=>h('div',{class:'card mx-passo'},h('h3',null,c.t),c.p.map(t=>h('p',null,t)),h('p',{class:'aviso'},c.f))),
  h('h2',null,'Passo a passo na Missa'),
  M.coroinhas.map((c,i)=>h('div',{class:'card mx-passo'},h('h3',null,(i+1)+'. '+c.t),c.p.map(t=>h('p',null,t)),h('p',{class:'aviso'},c.f))));

const ABAS=[['dia','O dia',painelDia],['oes','Orações Eucarísticas',painelOE],['prefacios','Prefácios',painelPref],['coroinhas','Coroinhas',painelCor]];
let aba=ABAS.some(a=>a[0]===q.get('aba'))?q.get('aba'):'dia';
const barra=h('div',{class:'abas',role:'tablist'},ABAS.map(([id,n])=>h('button',{role:'tab','data-a':id,onclick:()=>mostrar(id,true)},n)));
const corpo=h('div');
function mostrar(id,url){aba=id; barra.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.a===id));
  corpo.textContent=''; corpo.append(ABAS.find(a=>a[0]===id)[2]);
  if(url){const u=new URL(location.href); if(id==='dia') u.searchParams.delete('aba'); else u.searchParams.set('aba',id); try{history.replaceState(null,'',u);}catch(e){}}}
document.body.classList.add('letra-grande');
montar(app,topo([['Início','index.html'],['Missal do dia']]),
  h('h1',null,'Missal do dia'),
  h('p',{class:'sub'},'A Missa de cada dia, as Orações Eucarísticas, os prefácios e a formação dos coroinhas'),
  barra,corpo,
  h('p',{class:'fonte'},M.fontes+' '+window.LITURGIA.credito));
mostrar(aba,false);
})();
