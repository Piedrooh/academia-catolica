(function(){'use strict';
const {h,topo,montar}=window.AC, app=document.getElementById('app'), O=window.ORACOES;
const ora={}; O.grupos.forEach(g=>g.oracoes.forEach(o=>ora[o.id]=o));
const M=O.terco.misterios, hoje=new Date();
const doDia=['gloriosos','gozosos','dolorosos','gloriosos','luminosos','dolorosos','gozosos'][hoje.getDay()];
const q=new URLSearchParams(location.search); let mk=M[q.get('m')]?q.get('m'):doDia;
const TXT={
 oferecimento:'Divino Jesus, nós vos oferecemos este terço que vamos rezar, meditando nos mistérios da nossa redenção. Concedei-nos, por intercessão da Virgem Maria, Mãe de Deus e nossa Mãe, as virtudes que nos são necessárias para bem rezá-lo e a graça de ganharmos as indulgências desta santa devoção.',
 fatima:'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.',
 agradecimento:'Infinitas graças vos damos, soberana Princesa, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo do vosso poderoso amparo e, para mais vos obrigar, vos saudamos com uma Salve-Rainha.'};
const T=id=>(ora[id]&&ora[id].texto)||'', D=O.terco, pula=D.pular||[], t=window.AC.T;   /* cada idioma pode pular passos e ter o seu final */
if(D.fatima) TXT.fatima=D.fatima;
const ordinal=['1º','2º','3º','4º','5º'];
const nomeCurto={gozosos:'gozoso',dolorosos:'doloroso',gloriosos:'glorioso',luminosos:'luminoso'};
const INI=window.AC.idioma?'Abertura':'Início';
function passos(){
  const P=[
    {sec:INI,tit:'Sinal da Cruz',txt:T('sinal-da-cruz'),dica:'Segure a cruz do terço.'},
    ...(pula.includes('oferecimento')?[]:[{sec:INI,tit:'Oferecimento',txt:TXT.oferecimento,dica:'Se quiser, diga também por quem ou pelo que você reza hoje.'}]),
    {sec:INI,tit:'Creio',txt:T('creio'),dica:'Ainda na cruz.'},
    {sec:INI,tit:'Pai-Nosso',txt:T('pai-nosso'),dica:'Na primeira conta grande.'},
    {sec:INI,tit:'Três Ave-Marias',txt:T('ave-maria'),conta:3,dica:'Nas três contas pequenas, pedindo mais fé, esperança e caridade.'},
    {sec:INI,tit:'Glória ao Pai',txt:T('gloria-ao-pai')}];
  M[mk].lista.forEach((m,i)=>{
    const sec=ordinal[i]+' mistério '+nomeCurto[mk];
    P.push({sec,tit:m.t.replace(/^\d+º mistério:\s*/,''),mist:m});
    P.push({sec,tit:'Pai-Nosso',txt:T('pai-nosso'),dica:'Na conta grande.',dec:i,tipo:'pn'});
    P.push({sec,tit:'Dez Ave-Marias',txt:T('ave-maria'),conta:10,dec:i,tipo:'ave',dica:m.ins&&D.insere?D.insere+'„'+m.ins+'“':'Pensando no mistério: '+m.t.replace(/^\d+º mistério:\s*/,'').toLowerCase()+'.'});
    P.push({sec,tit:'Glória ao Pai',txt:T('gloria-ao-pai')});
    P.push({sec,tit:'Ó meu Jesus',txt:TXT.fatima,dica:'A oração que Nossa Senhora ensinou em Fátima.'});
  });
  if(!pula.includes('agradecimento')) P.push({sec:'Final',tit:'Agradecimento',txt:TXT.agradecimento});
  P.push({sec:'Final',tit:'Salve-Rainha',txt:T('salve-rainha')});
  (D.final||[]).forEach(x=>P.push({sec:'Final',tit:x.tit,txt:x.txt}));
  P.push({sec:'Final',tit:'Sinal da Cruz',txt:T('sinal-da-cruz'),fim:true});
  return P;
}
let P=passos(), at=0, cont=0;
const palco=h('div'), lista=h('div',{hidden:true}), abasM={}, abasV={};
const semB=window.AC.semBiblia, passagem=r=>semB?h('span',null,r):h('a',{href:window.REF.url(r)},r);   /* sem Bíblia nesta língua: só a referência */
function textoBiblia(ref,alvo){
  if(semB){alvo.hidden=true; return;}
  window.REF.texto(ref).then(t=>{alvo.textContent=''; t.versos.forEach(v=>alvo.append(h('sup',null,v.v),' ',v.t,' '));})
    .catch(()=>AC.falha(alvo,'Não consegui carregar a passagem agora. Verifique a internet.'));
}
function contas(n,f){return h('div',{class:'contas','aria-hidden':'true'},Array.from({length:n},(_,i)=>h('i',{class:i<f?'ok':null})));}

/* o terço desenhado em círculo: cinco contas grandes e cinquenta pequenas, que se acendem conforme você reza */
let jaFeitas=0;
function anel(){
  const NS='http://www.w3.org/2000/svg', R=104, C=130, est=[];
  for(let d=0;d<5;d++){
    const pn=P.findIndex(x=>x.dec===d&&x.tipo==='pn'), av=P.findIndex(x=>x.dec===d&&x.tipo==='ave');
    est.push({g:true,ok:at>pn,agora:at===pn});
    for(let k=0;k<10;k++) est.push({g:false,ok:at>av||(at===av&&k<cont),agora:at===av&&k===cont});
  }
  const feitas=est.filter(e=>e.ok).length;
  const svg=document.createElementNS(NS,'svg'); svg.setAttribute('viewBox','0 0 260 260'); svg.setAttribute('class','anel-terco'); svg.setAttribute('aria-hidden','true');
  const fio=document.createElementNS(NS,'circle'); fio.setAttribute('cx',C); fio.setAttribute('cy',C); fio.setAttribute('r',R); fio.setAttribute('class','fio'); svg.append(fio);
  est.forEach((e,i)=>{const a=-Math.PI/2+i/est.length*Math.PI*2, c=document.createElementNS(NS,'circle');
    c.setAttribute('cx',(C+R*Math.cos(a)).toFixed(1)); c.setAttribute('cy',(C+R*Math.sin(a)).toFixed(1)); c.setAttribute('r',e.g?7:4.2);
    const n=est.slice(0,i+1).filter(x=>x.ok).length;
    c.setAttribute('class','ct'+(e.ok?' ok':'')+(e.agora?' agora':'')+(e.ok&&n>jaFeitas?' novo':'')); svg.append(c);});
  const aves=est.filter(e=>!e.g&&e.ok).length;
  const t1=document.createElementNS(NS,'text'); t1.setAttribute('x',C); t1.setAttribute('y',C+6); t1.setAttribute('text-anchor','middle'); t1.setAttribute('class','num'); t1.textContent=aves;
  const t2=document.createElementNS(NS,'text'); t2.setAttribute('x',C); t2.setAttribute('y',C+28); t2.setAttribute('text-anchor','middle'); t2.textContent=t('de 50 Ave-Marias');
  svg.append(t1,t2); jaFeitas=feitas; return svg;
}
function desenhar(){
  const p=P[at]; palco.textContent='';
  const pct=Math.round(at/(P.length-1)*100);
  const corpo=h('div',{class:'card passo'},
    h('div',{class:'secnome',style:'margin-top:0'},p.sec),
    h('h2',{style:'margin:0 0 8px'},p.tit),
    p.dica?h('p',{class:'aviso'},p.dica):null);
  if(p.mist){
    const bib=h('div',{class:'passagem'},'Carregando a passagem…');
    corpo.append(h('p',null,h('b',null,'Leitura: '),passagem(p.mist.ref)),bib,
      h('div',{class:'secnome'},'Para meditar'),h('p',null,p.mist.m));
    textoBiblia(p.mist.ref,bib);
  } else corpo.append(h('p',{class:'oracao-txt'},p.txt));
  if(p.conta){
    corpo.append(contas(p.conta,cont),
      h('button',{class:'btn',disabled:cont>=p.conta?true:null,onclick:()=>{cont++; if(cont>=p.conta){cont=0; ir(1);} else desenhar();}},
        cont>=p.conta?'Dezena completa':'Rezei uma Ave-Maria ('+(cont+1)+' de '+p.conta+')'));
  }
  montar(palco,
    anel(),
    h('div',{class:'barra',style:'margin:8px 0 16px'},h('i',{style:'width:'+pct+'%'})),
    corpo,
    h('div',{class:'dianav',style:'margin-top:16px'},
      h('button',{class:'btn leve',disabled:at===0?true:null,onclick:()=>ir(-1)},'‹ Voltar'),
      p.fim? h('a',{class:'btn',href:'index.html'},'Terço concluído. Amém!')
           : h('button',{class:'btn',onclick:()=>ir(1)},p.conta?'Pular para o próximo ›':'Próximo ›'),
      h('span',{class:'aviso'},'Passo '+(at+1)+' de '+P.length)));
}
function ir(d){at=Math.max(0,Math.min(P.length-1,at+d)); if(d) cont=0; desenhar(); palco.scrollIntoView({block:'start',behavior:'smooth'});}
function desenharLista(){
  lista.textContent='';
  montar(lista,
    h('div',{class:'card'},h('h3',null,'Abertura'),h('p',{class:'aviso'},D.abertura||'Sinal da Cruz, oferecimento, Creio, um Pai-Nosso, três Ave-Marias e Glória ao Pai.')),
    M[mk].lista.map((m,i)=>{const bib=h('div',{class:'passagem'},'Carregando…'); textoBiblia(m.ref,bib);
      return h('div',{class:'card',style:'margin-top:12px'},h('div',{class:'secnome',style:'margin-top:0'},ordinal[i]+' mistério '+nomeCurto[mk]),
        h('h3',null,m.t.replace(/^\d+º mistério:\s*/,'')),h('p',null,passagem(m.ref)),bib,
        h('p',{class:'aviso',style:'margin-top:8px'},m.m),h('p',{class:'aviso'},'Um Pai-Nosso, dez Ave-Marias, Glória ao Pai e Ó meu Jesus.'));}),
    h('div',{class:'card',style:'margin-top:12px'},h('h3',null,'Encerramento'),h('p',{class:'aviso'},D.encerramento||'Agradecimento, Salve-Rainha e Sinal da Cruz.')));
}
function trocarM(k){mk=k; P=passos(); at=0; cont=0; jaFeitas=0; for(const x in abasM) abasM[x].setAttribute('aria-selected',String(x===k));
  try{history.replaceState(null,'','terco.html?m='+k);}catch(e){} titulo.textContent=M[k].nome; dias.textContent=t('Rezados '+(M[k].dias?'na '+M[k].dias:'')+(k===doDia?', os de hoje':'')); desenhar(); desenharLista();}
function modo(v){palco.hidden=v!=='guiado'; lista.hidden=v==='guiado'; for(const x in abasV) abasV[x].setAttribute('aria-selected',String(x===v));}
const titulo=h('h1',null,M[mk].nome), dias=h('p',{class:'sub'});
montar(app,topo([['Início','index.html'],['Orações','oracoes.html'],['Terço']]),
  titulo,dias,
  h('div',{class:'abas',role:'tablist'},['gozosos','dolorosos','gloriosos','luminosos'].map(k=>abasM[k]=h('button',{role:'tab',onclick:()=>trocarM(k)},k[0].toUpperCase()+k.slice(1)+(k===doDia?' (hoje)':'')))),
  h('div',{class:'ferr',style:'margin-bottom:8px'},
    abasV.guiado=h('button',{class:'btn leve',role:'tab',onclick:()=>modo('guiado')},'Rezar passo a passo'),
    abasV.lista=h('button',{class:'btn leve',role:'tab',onclick:()=>modo('lista')},'Ver os cinco mistérios')),
  palco,lista,
  h('p',{class:'fonte'},semB?'Orações tradicionais da Igreja no Brasil.':'Passagens da Bíblia Figueiredo. Orações tradicionais da Igreja no Brasil.'));
document.addEventListener('keydown',e=>{if(palco.hidden||e.target.tagName==='INPUT')return; if(e.key==='ArrowRight')ir(1); if(e.key==='ArrowLeft')ir(-1);});
trocarM(mk); modo('guiado');
})();
