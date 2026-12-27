// A luz do vitral desce com a rolagem e acende o topo de cada nicho por onde passa
const f=document.getElementById('feixes'),n=[...document.querySelectorAll('.nicho')];
function luz(){const y=scrollY;f.style.setProperty('--r',y*0.55);const faixa=innerHeight*0.35+Math.sin(y/240)*60;
 n.forEach(el=>{const r=el.getBoundingClientRect();const d=Math.abs((r.top+r.height/2)-faixa);el.style.setProperty('--luz',Math.max(0,1-d/360).toFixed(2));});}
addEventListener('scroll',()=>requestAnimationFrame(luz),{passive:true});luz();
