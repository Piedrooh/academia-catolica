/* Liturgia das Horas: Laudes, Vésperas e Completas do dia pelo saltério de quatro semanas.
   Salmos e cânticos da Bíblia Figueiredo (domínio público). Hinos, antífonas, leituras breves, preces e orações finais não entram. */
(function(){'use strict';
const {h,topo,iso,deIso,dataLonga,montar,ler,gravar}=window.AC, app=document.getElementById('app'), H=window.HORAS;
const q=new URLSearchParams(location.search); const D=deIso(q.get('d'))||new Date(); const ehHoje=iso(D)===iso(new Date());
const DIAS=['dom','seg','ter','qua','qui','sex','sab'], ROMANO=['','I','II','III','IV'];
const ir=n=>{const x=new Date(D); x.setDate(x.getDate()+n); return 'horas.html?d='+iso(x)+(aba?'&h='+aba:'');};
const MS=864e5, utc=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/MS;
function pascoa(a){const b=a%19,c=Math.floor(a/100),d=a%100,e=Math.floor(c/4),f=c%4,g=Math.floor((c+8)/25),i=Math.floor((c-g+1)/3),hh=(19*b+c-e-i+15)%30,k=Math.floor(d/4),l=d%4,m=(32+2*f+2*k-hh-l)%7,n=Math.floor((b+11*hh+22*m)/451),mes=Math.floor((hh+m-7*n+114)/31),dia=(hh+m-7*n+114)%31+1; return new Date(a,mes-1,dia);}
function advento1(a){const d=new Date(a,10,27); while(d.getDay()!==0) d.setDate(d.getDate()+1); return d;}
/* IGMR das Horas 133: o ciclo recomeça na Semana I no 1º domingo do Advento, no 1º domingo do Tempo Comum, no 1º domingo da Quaresma e no Domingo de Páscoa */
function semanaSalterio(d){
  const L=window.LITURGIA.dia(d);
  if(L.tempo==='comum'&&L.semana) return ((L.semana-1)%4)+1;
  const y=d.getFullYear(); let anc;
  if(L.tempo==='quaresma') anc=new Date(pascoa(y).getTime()-42*MS);
  else if(L.tempo==='pascoa'||L.tempo==='triduo') anc=pascoa(y);
  else { anc=advento1(y); if(anc>d) anc=advento1(y-1); }
  const dias=Math.round(utc(d)-utc(anc)); return ((Math.floor(dias/7)%4)+4)%4+1;
}
const L=window.LITURGIA.dia(D), C=L.celebracao, g=C.grau||0, dow=D.getDay();
const mmdd=iso(D).slice(5);
const oitavaPascoa=/OctaveEaster$|^Easter$/.test(C.key);
const proprio=g>=4||L.tempo==='triduo'||(mmdd>='12-25'&&mmdd<='12-31')||mmdd==='01-01'||oitavaPascoa;
const sem=semanaSalterio(D);
const amanha=new Date(D); amanha.setDate(amanha.getDate()+1); const semAmanha=semanaSalterio(amanha);
const S=H.semanas;
const LA=window.LITURGIA.dia(amanha), proprioAmanha=(LA.celebracao.grau||0)>=6;
/* o que se reza em cada Hora */
function itens(hora){
  if(hora==='l'&&L.tempo==='triduo') return {refs:null,nota:'No Tríduo Pascal as Laudes têm salmos próprios, que vêm do livro da Liturgia das Horas e não estão no app.'};
  if(hora==='l') return proprio?{refs:S[1].dom.l,nota:'Em solenidades, festas e nas oitavas do Natal e da Páscoa, as Laudes usam os salmos do domingo da Semana I (Instrução Geral, n. 134).'}:
    {refs:(dow===0?S[sem].dom.l:S[sem][DIAS[dow]].l)};
  if(hora==='v'){
    if(dow===6&&g<6&&!proprioAmanha) return {refs:S[semAmanha].dom.v1,nota:'No sábado à tarde se rezam as I Vésperas do domingo, da semana '+ROMANO[semAmanha]+' do saltério.'};
    if(proprio||(dow===6&&proprioAmanha)) return {refs:null,nota:'Hoje as Vésperas têm salmos próprios da celebração, que vêm do livro da Liturgia das Horas e não estão no app (Instrução Geral, n. 134).'};
    if(dow===6) return {refs:S[semAmanha].dom.v1,nota:'No sábado à tarde se rezam as I Vésperas do domingo, da semana '+ROMANO[semAmanha]+' do saltério.'};
    if(dow===0){const r=S[sem].dom.v2.slice(); if(L.tempo==='quaresma') r[2]=H.quaresmaDomV2; return {refs:r,nota:'II Vésperas do domingo.'+(L.tempo==='quaresma'?' Na Quaresma, o cântico é o da 1ª Carta de São Pedro.':'')};}
    return {refs:S[sem][DIAS[dow]].v};
  }
  return {refs:H.completas[DIAS[dow]],nota:dow===6?'No sábado, as Completas são as do domingo depois das I Vésperas.':dow===0?'No domingo, as Completas depois das II Vésperas.':null};
}
const soLink=r=>H.soLink.some(b=>r.startsWith(b+' '));
/* Tobias, Judite e Eclesiástico: a Figueiredo segue a Vulgata e numera os versículos de outro jeito; os mesmos cânticos, conferidos verso a verso com a Nova Vulgata (vatican.va) */
const FIG={'Tb 13,1-8':'Tb 13,1-10','Tb 13,8-11.13-15':'Tb 13,10-15.17-19','Jt 16,2-3.13-15':'Jt 16,2-3.15-19','Eclo 36,1-5.10-13':'Eclo 36,1-7.13-16'};
const ehSalmo=r=>/^Sl /.test(r);
/* Latim ao lado do português (Vulgata Clementina); quem quiser pode esconder */
const HL=window.HORAS_LAT; let LAT=HL?ler('ac-horas-latim',true):false;
const GLORIA='Glória ao Pai, e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.';
const latDe=v=>HL&&HL.s[v.cap]&&HL.s[v.cap][v.v];
function gloria(lat){return lat?h('div',{class:'hr-par hr-gloria'},h('p',{class:'oracao-txt'},GLORIA),h('p',{class:'hr-la',lang:'la'},HL.gloria)):h('p',{class:'oracao-txt hr-gloria'},GLORIA);}
function bloco(r){
  let tit='Cântico: '+r;
  if(ehSalmo(r)){const sg=window.REF.segmentos(r), heb=r.slice(3).split(',')[0], vg=sg&&sg.segs[0]?sg.segs[0].cap:heb, vs=r.includes(',')?', '+r.split(',').slice(1).join(','):'';
    tit='Salmo '+vg+(String(vg)!==heb?' ('+heb+')':'')+vs;}
  const url=window.REF.url(FIG[r]||r);
  const caixa=h('div',{class:'hr-item'},h('div',{class:'secnome'},tit+' ',url?h('a',{href:url,class:'aviso'},'(abrir na Bíblia)'):null));
  if(soLink(r)&&!FIG[r]){caixa.append(h('p',{class:'aviso'},'Neste livro a Bíblia Figueiredo numera os versículos de outro jeito. Abra o capítulo na Bíblia e procure o cântico.')); return caixa;}
  const rf=FIG[r]||r;
  if(FIG[r]) caixa.append(h('p',{class:'aviso'},'Na Bíblia Figueiredo, que numera os versículos de outro jeito, este cântico está em '+rf+'.'));
  const corpo=h('p',{class:'passagem'},'Carregando…'); caixa.append(corpo);
  window.REF.texto(rf).then(t=>{corpo.textContent=''; if(!t||!t.versos.length){corpo.textContent='Não foi possível abrir este texto.'; return;}
    if(LAT&&ehSalmo(r)&&t.versos.every(latDe)){
      const lista=h('div',{class:'hr-lado'}); t.versos.forEach(v=>lista.append(h('div',{class:'hr-par'},h('p',null,h('sup',null,String(v.v)),v.t),h('p',{class:'hr-la',lang:'la'},h('sup',null,String(v.v)),latDe(v)))));
      corpo.replaceWith(lista); lista.after(gloria(true)); return;}
    t.versos.forEach(v=>corpo.append(h('sup',null,String(v.v)),v.t+' '));
    corpo.after(gloria(false));
  }).catch(()=>{corpo.textContent='Sem internet para abrir este texto agora.';});
  return caixa;
}
function versiculo(r,rot){const p=h('p',{class:'passagem'},''), la=h('p',{class:'hr-la',lang:'la'},'');
  window.REF.texto(r).then(t=>{if(t&&t.versos[0]){p.textContent=t.versos[0].t; if(LAT&&latDe(t.versos[0])) la.textContent=latDe(t.versos[0]);}}).catch(()=>{});
  return h('div',{class:'hr-item'},h('div',{class:'secnome'},rot+' ('+r+')'),LAT?h('div',{class:'hr-par'},p,la):p,gloria(LAT));}
const FALTA=h('p',{class:'aviso'},'O hino, as antífonas, a leitura breve, o responsório, as preces e a oração final vêm do livro da Liturgia das Horas, cuja tradução oficial é da CNBB, e não estão no app.');
function hora(cod){
  const it=itens(cod), [lat,pt,ref]=H.cantico[cod];
  const box=h('div');
  box.append(cod==='l'?versiculo(H.intro.l,'Abertura'):versiculo(H.intro.outras,'Abertura'));
  if(cod==='l') box.append(h('p',{class:'aviso'},'Se as Laudes forem a primeira oração do dia, começa-se pelo Invitatório: ',h('a',{href:window.REF.url(H.intro.invitatorio)},'Salmo 95'),'.'));
  if(cod==='c') box.append(h('p',null,'Faça um breve ',h('a',{href:'exame.html'},'exame de consciência'),' em silêncio.'));
  if(it.nota) box.append(h('p',{class:'aviso'},it.nota));
  if(it.refs){box.append(h('h3',null,'Salmodia'));
    if(HL) box.append(h('p',null,h('button',{type:'button',class:'btn leve hr-latbtn','aria-pressed':String(LAT),onclick:()=>{LAT=!LAT; gravar('ac-horas-latim',LAT); mostrar(aba,false);}},LAT?'Esconder o latim':'Mostrar o latim ao lado')));
    it.refs.forEach(r=>box.append(bloco(r)));}
  box.append(h('h3',null,pt+' ('+lat+')'),bloco(ref));
  if(cod!=='c') box.append(h('p',null,'Reze o ',h('a',{href:'oracoes.html#pai-nosso'},'Pai-Nosso'),'.'));
  else box.append(h('p',null,'No fim, uma antífona de Nossa Senhora: ',L.tempo==='pascoa'?h('a',{href:'oracoes.html#regina-caeli'},'Regina Caeli'):h('a',{href:'oracoes.html#salve-rainha'},'Salve-Rainha'),'.'));
  box.append(FALTA.cloneNode(true));
  return box;
}
const HORAS_=[['l','Laudes','Oração da manhã'],['v','Vésperas','Oração da tarde'],['c','Completas','Antes de dormir']];
const hr=new Date().getHours();
let aba=['l','v','c'].includes(q.get('h'))?q.get('h'):(ehHoje?(hr>=4&&hr<12?'l':hr<20&&hr>=12?'v':'c'):'l');
const barra=h('div',{class:'abas',role:'tablist'},HORAS_.map(([id,n])=>h('button',{role:'tab','data-a':id,onclick:()=>mostrar(id,true)},n)));
const corpo=h('div');
function mostrar(id,url){aba=id; barra.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.a===id));
  corpo.textContent=''; const x=HORAS_.find(a=>a[0]===id); corpo.append(h('p',{class:'sub',style:'margin-top:0'},x[2]),hora(id));
  if(url){const u=new URL(location.href); u.searchParams.set('h',id); try{history.replaceState(null,'',u);}catch(e){}}
  document.querySelectorAll('a.hr-dia').forEach((a,i)=>a.href=ir(i?1:-1));}
montar(app,topo([['Início','index.html'],['Liturgia das Horas']]),
  h('h1',null,'Liturgia das Horas'),
  h('div',{class:'card hoje'},h('div',null,
    h('div',{class:'secnome',style:'margin-top:0'},ehHoje?'Hoje':'Dia escolhido'),h('div',{class:'data'},dataLonga(D)),
    h('p',null,C.nome+(C.grauNome&&C.grauNome!=='Dia de semana'?' · '+C.grauNome:'')+' · '+L.tempoNome),
    h('p',null,'Semana '+ROMANO[sem]+' do saltério'),
    h('div',{class:'extras'},h('a',{class:'hr-dia',href:ir(-1)},'‹ Dia anterior'),h('a',{class:'hr-dia',href:ir(1)},'Dia seguinte ›'),ehHoje?null:h('a',{href:'horas.html'},'Voltar para hoje')))),
  barra,corpo,
  h('p',{class:'fonte'},'Saltério de quatro semanas conforme a tabela do Liturgy Office (Conferência dos Bispos da Inglaterra e País de Gales) e o índice de catholic-resources.org; ordem das partes e regras da Instrução Geral da Liturgia das Horas (nn. 41-54, 84-92, 133-135). Salmos e cânticos da Bíblia Figueiredo, na numeração da Vulgata. Latim dos salmos: Vulgata Clementina (domínio público), transcrita de archive.sacred-texts.com; os cânticos ficam só em português.'));
mostrar(aba,false);
})();
