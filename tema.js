/* Aplica o modo salvo antes de desenhar a página, para não piscar. */
(function(){try{var t=localStorage.getItem('ac-tema');if(t==='claro'||t==='escuro')document.documentElement.dataset.tema=t;}catch(e){}})();
