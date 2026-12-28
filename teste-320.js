const P=['index.html','catecismo.html','catecismo.html?q=Jesus','aula.html?a=cic13','aula.html?a=cic22&aba=texto','caderno.html','biblia.html','biblia.html?l=PSA&c=118','plano.html','evangelho.html','santo.html','santo-vida.html?id=12-27-0','terco.html','oracoes.html','exame.html','liturgia.html','missa.html','missa.html?f=tradicional','vaticano2.html','vaticano2.html?m=v02','doutrina-social.html','doutrina-social.html?m=d05','direito-canonico.html','compendio.html','papas.html','visitas.html','sobre.html','privacidade.html','404.html'];
const W=+(new URLSearchParams(location.search).get('w')||320), out=[];let i=0;
function next(){ if(i>=P.length){document.getElementById('out').textContent='PRONTO w='+W+'\n'+out.join('\n');return;}
 const u=P[i++], f=document.createElement('iframe'); f.style.cssText='width:'+W+'px;height:700px;border:1px solid #ccc'; f.src=u;
 f.onload=()=>setTimeout(()=>{try{const d=f.contentDocument, sw=d.documentElement.scrollWidth; const bad=[];
   if(sw>W+1){ d.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect(); if(r.width&&r.right>W+1&&getComputedStyle(e).position!=='fixed'){const p=e.parentElement&&p2(e.parentElement); if(!p) bad.push(e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' r='+Math.round(r.right)+' "'+(e.textContent||'').trim().slice(0,40)+'"');}}); }
   function p2(el){const r=el.getBoundingClientRect(); return r.right>W+1;}
   out.push((sw>W+1?'ESTOURA ':'ok      ')+u+' sw='+sw+(bad.length?'\n    '+bad.slice(0,6).join('\n    '):''));}catch(e){out.push('ERRO '+u+' '+e.message);} f.remove(); next();},1500);
 document.getElementById('f').append(f);}
next();
