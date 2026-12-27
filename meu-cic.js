/* Texto do Catecismo que a própria pessoa abre de um arquivo no seu aparelho.
   O arquivo é lido e guardado só neste navegador (IndexedDB); nada é enviado nem publicado. */
(function(){'use strict';
const DB='academia-catolica', ST='arquivos', CH='cic';
function abrirDB(){return new Promise((ok,erro)=>{if(!window.indexedDB) return erro(new Error('sem IndexedDB'));
  const r=indexedDB.open(DB,1); r.onupgradeneeded=()=>r.result.createObjectStore(ST); r.onsuccess=()=>ok(r.result); r.onerror=()=>erro(r.error);});}
function op(modo,fn){return abrirDB().then(db=>new Promise((ok,erro)=>{const t=db.transaction(ST,modo), s=t.objectStore(ST), r=fn(s);
  t.oncomplete=()=>ok(r&&r.result); t.onerror=()=>erro(t.error);}));}
const carregar=()=>op('readonly',s=>s.get(CH)).catch(()=>null);
const guardar=v=>op('readwrite',s=>s.put(v,CH));
const apagar=()=>op('readwrite',s=>s.delete(CH));
const TITULO=/^(CAP[IÍ]TULO|ARTIGO|PAR[AÁ]GRAFO|SEC[CÇ][AÃ]O|SE[CÇ][AÃ]O|PRIMEIRA|SEGUNDA|TERCEIRA|QUARTA|QUINTA|SEXTA|S[EÉ]TIMA|RESUMINDO|PR[OÓ]LOGO|INTRODU[CÇ][AÃ]O)\b/;
function ehTitulo(l){
  if(l.length>150) return false;
  if(TITULO.test(l)) return true;
  if(/^[IVXL]{1,5}\.\s+\S/.test(l)&&l.length<110&&!/[.;:]$/.test(l)) return true;
  const letras=l.replace(/[^A-Za-zÀ-ÿ]/g,''); if(letras.length<4) return false;
  const mai=letras.replace(/[^A-ZÀ-ÖØ-Þ]/g,'').length; return mai/letras.length>0.8;
}
function ler(texto){
  const linhas=String(texto).replace(/\r\n?/g,'\n').split('\n');
  let pars={}, esperado=1, atual=null, titulos=[], fim=false, total=0;
  const fecha=()=>{ if(atual){ atual.t=atual.t.map(b=>b.trim()).filter(Boolean); pars[atual.n]=atual; } };
  for(const bruta of linhas){
    if(fim) break;
    const l=bruta.trim();
    if(!l) { if(atual&&atual.t.length&&atual.t[atual.t.length-1]!=='') atual.t.push(''); continue; }
    if(/\.{5,}/.test(l)) { if(atual&&atual.n===2865){ fim=true; } continue; }
    if(/^\d{1,4}$/.test(l)) continue;
    if(atual&&atual.n===2865&&(/^Catecismo da Igreja Cat/i.test(l)||/[ÍI]ndice/.test(l))){ fim=true; continue; }
    const m=l.match(/^(\d{1,4})\.\s?(\S.*)$/);
    if(m){ const n=+m[1];
      if(n===1&&esperado>1&&esperado<40){ pars={}; atual=null; titulos=[]; esperado=1; }
      if(n>=esperado&&n<=esperado+3){ fecha(); atual={n,tit:titulos,t:[m[2]],rel:[]}; titulos=[]; esperado=n+1; total++; continue; }
    }
    const rel=l.match(/^\(Par[aá]grafos relacionados\s+([\d,\s]+)\)$/i);
    if(rel){ if(atual) atual.rel=rel[1].split(/[,\s]+/).filter(Boolean).map(Number); continue; }
    if(!atual) continue;
    if(ehTitulo(l)){ titulos.push(l); continue; }
    if(titulos.length===1&&/\?$/.test(titulos[0])&&!/^\d/.test(l)){ atual.t.push('',titulos[0],''); titulos=[]; }
    else if(titulos.length){ titulos.push(l); continue; }
    const t=atual.t; if(t.length&&t[t.length-1]!==''&&!/[:]$/.test(t[t.length-1])) t[t.length-1]+=' '+l; else { if(t[t.length-1]==='') t.pop(); t.push(l); }
  }
  fecha();
  const nums=Object.keys(pars).map(Number);
  const faltam=[]; for(let n=1;n<=2865;n++) if(!pars[n]) faltam.push(n);
  return {pars,total:nums.length,faltam};
}
window.MEU_CIC={carregar,guardar,apagar,ler};
})();
