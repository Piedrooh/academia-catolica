(function(){'use strict';
const {h,topo,ler,gravar,montar,MESES}=window.AC, app=document.getElementById('app'), S=window.SANTOS;
const q=new URLSearchParams(location.search); const hoje=new Date();
const chave=(m,d)=>String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
let k=q.get('d'); if(!S[k]) k=chave(hoje.getMonth()+1,hoje.getDate());
const [mm,dd]=k.split('-').map(Number);
const titulo=(m,d)=>d+' de '+MESES[m-1];
const aniv=ler('ac-aniversario',null);
function cartao(s,i){const u='santo-vida.html?id='+k+'-'+i; return h('article',{class:'card art'},
  h('div',{class:'par'},s.epoca||''),h('h3',null,h('a',{href:u},s.nome)),
  s.padroeiro?h('p',{class:'aviso',style:'margin-top:2px'},'Padroeiro: '+s.padroeiro):null,
  h('p',null,s.vida),
  h('div',{class:'secnome'},'Oração'),h('p',{class:'oracao-txt'},s.oracao),
  h('p',null,h('a',{class:'btn',href:u},'Ver a vida completa')));}
const ant=new Date(2024,mm-1,dd-1), pro=new Date(2024,mm-1,dd+1);
const inp=h('input',{type:'date','aria-label':'Data do aniversário',value:aniv?('2000-'+aniv):''});
montar(app,topo([['Início','index.html'],['Santo do dia']]),
  h('h1',null,k===chave(hoje.getMonth()+1,hoje.getDate())?'Santo do dia':'Santo de '+titulo(mm,dd)),
  h('p',{class:'sub'},titulo(mm,dd)),
  h('div',{class:'dianav'},
    h('a',{class:'btn leve',href:'santo.html?d='+chave(ant.getMonth()+1,ant.getDate())},'‹ '+titulo(ant.getMonth()+1,ant.getDate())),
    h('a',{class:'btn leve',href:'santo.html?d='+chave(pro.getMonth()+1,pro.getDate())},titulo(pro.getMonth()+1,pro.getDate())+' ›'),
    h('a',{href:'santo.html'},'Hoje')),
  S[k].map((s,i)=>cartao(s,i)),
  h('div',{class:'card',style:'margin-top:24px'},
    h('h3',null,'O santo do seu aniversário'),
    h('p',{class:'aviso'},'Coloque a data do seu aniversário (o ano não importa) para ver o santo que a Igreja celebra nesse dia.'),
    h('div',{class:'ferr',style:'margin-top:10px'},inp,
      h('button',{class:'btn',onclick:()=>{const v=inp.value; if(!v) return; const c=v.slice(5); gravar('ac-aniversario',c); location.href='santo.html?d='+c;}},'Ver o meu santo'),
      aniv? h('a',{href:'santo-vida.html?id='+aniv+'-0'},'Seu santo: '+(S[aniv]||[{}])[0].nome):null)),
  h('p',{class:'fonte'},'Histórias e orações escritas pela Academia Católica a partir do calendário romano e do Martirológio. A data de um santo costuma ser a da sua morte, o seu “nascimento para o céu”.'));
})();
