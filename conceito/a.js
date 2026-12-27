// A letra capitular em folha de ouro brilha quando aparece e a cada toque
const c=document.getElementById('cap');
const brilhar=()=>{c.classList.remove('brilha');void c.offsetWidth;c.classList.add('brilha');};
new IntersectionObserver(e=>{if(e[0].isIntersecting) setTimeout(brilhar,300);},{threshold:.6}).observe(c);
c.closest('article').addEventListener('click',brilhar);
