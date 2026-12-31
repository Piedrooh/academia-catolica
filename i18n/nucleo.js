/* Tolle Lege: motor de tradução usado por de.js, zh.js e ar.js. Carregar antes deles.
   Cada idioma dá um dicionário (E), frases montadas (P) e o jeito de escrever uma referência bíblica (escreveRef). */
window.AC_NUCLEO=function(c){'use strict';
const E=c.E;
let porSigla=null,porNome=null;
const n=s=>s.toLowerCase().replace(/[\s.]/g,'');
function livros(){ if(porSigla||!window.BIBLIA_LIVROS) return; porSigla={}; porNome={};
  window.BIBLIA_LIVROS.forEach(b=>{porSigla[b.a]=b; porNome[n(b.n)]=b; porNome[n(b.x)]=b;});
  for(const k in c.apelidos||{}) porNome[k]=window.BIBLIA_LIVROS.find(b=>b.c===c.apelidos[k]); }
const REF=/^(cf\. )?([1-3]?[A-ZÁÉÓ][a-zóé]{1,4}) (\d[\d,.;\-–\sa-z()]*)$/;
function ref(s){ livros(); const m=REF.exec(s); if(!m||!porSigla||!porSigla[m[2]]) return null; return c.escreveRef(porSigla[m[2]],m[3],!!m[1]); }
/* o que a pessoa digita volta para a forma interna */
function digitada(v){ livros(); const m=/^\s*([1-3]?\.?\s*\p{L}[\p{L}\s.]*?)\s*(\d.*)?$/u.exec(v||''); if(!m||!porNome) return v;
  const b=porNome[n(m[1])]; return b?b.a+' '+(m[2]||'1').replace(':',','):v; }
const P=c.P(E,s=>ref(s)||s);
function t(s){
  const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s), x=m[2]; if(!x) return s;
  if(E[s]!==undefined) return E[s]; if(E[x]!==undefined) return m[1]+E[x]+m[3];
  const a=ref(x); if(a) return m[1]+a+m[3];
  for(const [re,f] of P) if(re.test(x)) return m[1]+x.replace(re,f)+m[3];
  if(window.AC_FALTA) window.AC_FALTA(x);
  return s; }
window.AC_IDIOMA=Object.assign({t,digitada,raiz:'../',portugues:'../'},c.idioma);
};
