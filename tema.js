/* Aplica o modo salvo antes de desenhar a página, para não piscar. */
(function(){try{var t=localStorage.getItem('ac-tema');if(t==='claro'||t==='escuro')document.documentElement.dataset.tema=t;}catch(e){}})();

/* Prévia do conceito de acabamento: liga com ?conceito=1 e desliga com ?conceito=0. */
(function(){try{var q=location.search;if(q.indexOf('conceito=1')>-1)sessionStorage.setItem('ac-conceito','1');if(q.indexOf('conceito=0')>-1)sessionStorage.removeItem('ac-conceito');if(sessionStorage.getItem('ac-conceito')!=='1')return;document.addEventListener('DOMContentLoaded',function(){var l=document.createElement('link');l.rel='stylesheet';l.href='conceito.css?v=1';document.head.appendChild(l);var j=document.createElement('script');j.src='conceito.js?v=1';document.body.appendChild(j);});}catch(e){}})();
