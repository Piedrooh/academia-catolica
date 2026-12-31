/* Referências bíblicas no estilo brasileiro (Jo 3,16 · Gn 1,26-27 · 1Jo 4,8.16) para links da Bíblia da Academia. */
(function(){'use strict';
const L=window.BIBLIA_LIVROS||[];
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'');
const AB={}, EX={}; const low=s=>String(s).toLowerCase().replace(/\s+/g,'');
L.forEach(b=>{AB[norm(b.a)]=b; AB[norm(b.n)]=b; EX[low(b.a)]=b; EX[low(b.n)]=b;});
Object.assign(AB,{fp:AB.fl,sir:AB.eclo,ec:AB.ecl,jl:AB.jl,lam:AB.lm,qo:AB.ecl,ap:AB.ap,mt:AB.mt,ct:AB.ct,ex:AB.ex});
/* Salmos: as citações modernas usam a numeração hebraica; a Bíblia Figueiredo usa a da Vulgata */
function salmoVulgata(c,v){
  if(c<=8||c>=148) return c;
  if(c===9||c===10) return 9;
  if(c<=113) return c-1;
  if(c===114||c===115) return 113;
  if(c===116) return (v&&v>=10)?115:114;
  if(c<=146) return c-1;
  if(c===147) return (v&&v>=12)?147:146;
  return c;
}
/* Outras diferenças de numeração entre as citações modernas (Lecionário) e a Bíblia Figueiredo (Vulgata) */
function mapear(livro,c,v){
  if(livro==='PSA'){
    if(c===10&&v) return [9,v+21];
    if(c===115&&v) return [113,v+8];
    if(c===116&&v) return v>=10?[115,v-9]:[114,v];
    if(c===147&&v) return v>=12?[147,v-11]:[146,v];
    return [salmoVulgata(c,v),v];
  }
  if(!v) return [c,v];
  if(livro==='GEN'&&c===32) return v===1?[31,55]:[32,v-1];
  if(livro==='ISA'&&c===8&&v===23) return [9,1];
  if(livro==='ISA'&&c===9) return [9,v+1];
  if(livro==='MAL'&&c===3&&v>=19) return [4,v-18];
  if(livro==='JOL'&&c===3) return [2,v+27];
  if(livro==='JOL'&&c===4) return [3,v];
  if(livro==='ZEC'&&c===2) return v<=4?[1,v+17]:[2,v-4];
  if(livro==='MRK'&&c===9) return v===1?[8,39]:[9,v-1];
  if(livro==='MRK'&&c===4&&v===41) return [4,40];
  if(livro==='ACT'&&c===7&&v>=59&&!(window.AC_IDIOMA&&window.AC_IDIOMA.lang==='de')) return [7,v-1];
  return [c,v];
}
function parse(r){
  const m=String(r).trim().match(/^([1-3]?\s?[A-Za-zÀ-ÿ]+)\.?\s*(\d+)(?:[,:]\s*(\d+)(?:\s*[-–]\s*(\d+))?([.\d\s,-]*))?/);
  if(!m) return null;
  const b=EX[low(m[1])]||AB[norm(m[1])]; if(!b) return null;
  let c=+m[2], v=m[3]?+m[3]:null, v2=m[4]?+m[4]:null;
  if(b.caps===1&&!v){v=c;c=1;}
  /* "Is 52,13–53,12": o trecho passa para o capítulo seguinte; o link vai ao começo */
  const resto=(m[5]||'').trim(); if(v2&&/^,/.test(resto)) v2=null;
  const [c1,v1]=mapear(b.c,c,v); let w2=v2;
  if(v2){ const [c2,x2]=mapear(b.c,c,v2); w2=c2===c1?x2:null; }
  return {livro:b.c,nome:b.n,cap:c1,v:v1,v2:w2};
}
function url(r){if(window.AC&&window.AC.semBiblia) return null; const p=typeof r==='string'?parse(r):r; if(!p) return null; return 'biblia.html?l='+p.livro+'&c='+p.cap+(p.v?'&v='+p.v+(p.v2?'-'+p.v2:''):'');}
window.REF={parse,url,salmoVulgata,mapear};
})();
/* Passagem completa (para o evangelho do dia): segmentos e texto */
(function(){'use strict';
function segmentos(ref){
  const m=String(ref).trim().match(/^([1-3]?\s?[A-Za-zÀ-ÿ]+)\.?\s+(.+)$/); if(!m) return null;
  const p=window.REF.parse(m[1]+' 1'); if(!p) return null;
  const livro=p.livro, segs=[]; let cap=null;
  for(let parte of m[2].split(';')){
    parte=parte.trim().replace(/\(\d+\)/g,''); if(!parte) continue;
    const i=parte.indexOf(','); let vs;
    if(i<0){ cap=+parte.replace(/\D/g,''); segs.push({cap,de:1,ate:999}); continue; }
    cap=+parte.slice(0,i).replace(/\D/g,''); vs=parte.slice(i+1);
    vs=vs.replace(/[–—]/g,'~');
    const pedacos=[]; let buf='';
    for(const ch of vs){ if(ch==='.' && !/~\d*$/.test(buf.replace(/[a-z]/g,''))) {pedacos.push(buf);buf='';} else buf+=ch; }
    pedacos.push(buf);
    for(let pc of pedacos){
      pc=pc.replace(/[a-z]/g,'').trim(); if(!pc) continue;
      const x=pc.match(/^(\d+)~(\d+),(\d+)$/);
      if(x){ segs.push({cap,de:+x[1],ate:999}); segs.push({cap:+x[2],de:1,ate:+x[3]}); cap=+x[2]; continue; }
      const y=pc.match(/^(\d+)(?:[-~](\d+))?$/);
      if(y) segs.push({cap,de:+y[1],ate:y[2]?+y[2]:+y[1]});
    }
  }
  const out=[];
  for(const g of segs){ const [c1,d1]=window.REF.mapear(livro,g.cap,g.de); const fim=g.ate===999?null:window.REF.mapear(livro,g.cap,g.ate);
    if(!fim) out.push({cap:c1,de:d1,ate:999});
    else if(fim[0]===c1) out.push({cap:c1,de:d1,ate:fim[1]});
    else { out.push({cap:c1,de:d1,ate:999}); out.push({cap:fim[0],de:1,ate:fim[1]}); } }
  return {livro,segs:out};
}
const cache={};
async function texto(ref){
  const s=segmentos(ref); if(!s||!s.segs.length) return null;
  const j=cache[s.livro]||(cache[s.livro]=await (await fetch((window.AC_BASE||'')+'data/biblia/'+s.livro+'.json')).json());
  const out=[];
  for(const g of s.segs){ const cap=j.caps[g.cap-1]; if(!cap) continue;
    for(let v=g.de; v<=Math.min(g.ate,cap.length); v++) out.push({cap:g.cap,v,t:cap[v-1]}); }
  return {livro:s.livro,nome:j.n,versos:out};
}
window.REF.segmentos=segmentos; window.REF.texto=texto;
})();
