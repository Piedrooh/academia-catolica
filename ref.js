/* Referências bíblicas no estilo brasileiro (Jo 3,16 · Gn 1,26-27 · 1Jo 4,8.16) para links da Bíblia da Academia. */
(function(){'use strict';
const L=window.BIBLIA_LIVROS||[];
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'');
const AB={}; L.forEach(b=>{AB[norm(b.a)]=b; AB[norm(b.n)]=b;});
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
function parse(r){
  const m=String(r).trim().match(/^([1-3]?\s?[A-Za-zÀ-ÿ]+)\.?\s*(\d+)(?:[,:]\s*(\d+)(?:\s*[-–]\s*(\d+))?([.\d\s,-]*))?/);
  if(!m) return null;
  const b=AB[norm(m[1])]; if(!b) return null;
  let c=+m[2], v=m[3]?+m[3]:null, v2=m[4]?+m[4]:null;
  if(b.caps===1&&!v){v=c;c=1;}
  if(b.c==='PSA') c=salmoVulgata(c,v);
  return {livro:b.c,nome:b.n,cap:c,v,v2};
}
function url(r){const p=typeof r==='string'?parse(r):r; if(!p) return null; return 'biblia.html?l='+p.livro+'&c='+p.cap+(p.v?'&v='+p.v+(p.v2?'-'+p.v2:''):'');}
window.REF={parse,url,salmoVulgata};
})();
