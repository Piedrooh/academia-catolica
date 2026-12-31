/* Prévia do conceito de acabamento: selo para desligar e o dourado do logo. */
(function(){
  var d=document.documentElement;
  // na prévia o dourado roda em toda página, para dar para ver; na versão final, uma vez por dia
  d.classList.add('dourar');
  setTimeout(function(){d.classList.remove('dourar');},2200);
  var s=document.createElement('div'); s.className='selo-conceito';
  s.innerHTML='Prévia do conceito <a href="?conceito=0">Desligar</a>';
  document.body.appendChild(s);
})();
