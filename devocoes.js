/* Percurso de devoção: a devoção de cada mês, novenas com o dia de hoje marcado, terços e coroas. O Ofício segue o livreto do Santuário Nacional de Aparecida. */
(function(){'use strict';
const {h,topo,montar,iso,MESES}=window.AC, app=document.getElementById('app'), D=window.DEVOCOES;
const q=new URLSearchParams(location.search), hoje=new Date(); hoje.setHours(12,0,0,0);
const orLink=([id,t])=>h('a',{href:id.startsWith('#t-')?'devocoes.html?aba=tercos'+id:'oracoes.html'+(id[0]==='#'?id:'#'+id)},t);
const ref=r=>{const u=window.REF.url(r); return u?h('a',{href:u},r):r;};
/* Páscoa (algoritmo de Meeus) para as novenas que dependem dela */
function pascoa(a){const b=a%19,c=Math.floor(a/100),d=a%100,e=Math.floor(c/4),f=c%4,g=Math.floor((c+8)/25),i=Math.floor((c-g+1)/3),hh=(19*b+c-e-i+15)%30,k=Math.floor(d/4),l=d%4,m=(32+2*f+2*k-hh-l)%7,n=Math.floor((b+11*hh+22*m)/451),mes=Math.floor((hh+m-7*n+114)/31),dia=(hh+m-7*n+114)%31+1; return new Date(a,mes-1,dia,12);}
function inicio(nv,ano){const r=nv.regra; if(r[0]==='data') return new Date(ano,r[1]-1,r[2],12); if(r[0]==='domingo'){const f=new Date(ano,r[1]-1,r[2],12); f.setDate(f.getDate()+(7-f.getDay())%7-(nv.n||9)); return f;} const p=pascoa(ano); p.setDate(p.getDate()+r[1]); return p;}
/* a novena deste ano, ou a do ano que vem se a deste já passou */
const nDias=nv=>nv.periodo?0:(nv.n||9);
function fimDe(nv,i){if(nv.periodo) return new Date(i.getFullYear(),nv.fimData[0]-1,nv.fimData[1],12); const f=new Date(i); f.setDate(f.getDate()+nDias(nv)-1); return f;}
function janela(nv){for(const a of [hoje.getFullYear()-1,hoje.getFullYear(),hoje.getFullYear()+1]){const i=inicio(nv,a), f=fimDe(nv,i); if(f>=hoje) return {i,f};} return null;}
const dataCurta=d=>(d.getDate()===1?'1º':d.getDate())+' de '+MESES[d.getMonth()];
const diasAte=d=>Math.round((d-hoje)/864e5);
const nvs=D.novenas.map(nv=>Object.assign({},nv,janela(nv))).sort((a,b)=>a.i-b.i);
function cartaoNovena(nv,aberta){
  const em=diasAte(nv.i), dHoje=em<=0?1-em:0;
  const st=em>0?(em===1?'Começa amanhã':'Começa em '+dataCurta(nv.i)+', daqui a '+em+' dias'):'Hoje é o '+dHoje+'º dia';
  const n=nDias(nv), ult=n?Array.from({length:3},(_,k)=>{const x=new Date(nv.i); x.setDate(x.getDate()+n-3+k); return dataCurta(x);}):null;
  const dias=nv.dias?nv.dias:Array.from({length:n},()=>null);
  return h('details',{class:'card',id:'n-'+nv.id,open:aberta||null},
    h('summary',null,nv.nome,h('span',{class:'sum-sub'},st)),
    h('div',{class:'dentro'},
      h('p',{class:'aviso',style:'margin-top:0'},nv.quando+' Em '+nv.i.getFullYear()+': de '+dataCurta(nv.i)+' a '+dataCurta(nv.f)+'.'),
      nv.periodo?h('p',null,'Para rezar: ',orLink(nv.oracao),' e ',orLink(nv.fim2),'.'):
      nv.texto?[h('p',null,'Cada dia: o Sinal da Cruz, a oração abaixo, e um Pai-Nosso, uma Ave-Maria e um Glória ao Pai.'),
        h('div',{class:'secnome'},nv.tnome),h('p',{class:'oracao-txt'},nv.texto),
        h('p',null,h('a',{href:'santo-vida.html?id='+nv.santo},'Ler a vida do santo'))]:
      h('p',null,'Cada dia: o Sinal da Cruz, a leitura do dia, um momento de silêncio com a intenção, a ',orLink(nv.oracao),', e um Pai-Nosso, uma Ave-Maria e um Glória ao Pai.'),
      ult?h('p',{class:'aviso'},'Se preferir um tríduo, que são três dias de oração, reze só nos três últimos: '+ult[0]+', '+ult[1]+' e '+ult[2]+'.'):null,
      nv.periodo?null:h('ol',{class:'dv-dias'},dias.map((d,i)=>{const dt=new Date(nv.i); dt.setDate(dt.getDate()+i); const eh=i+1===dHoje;
        return h('li',{class:eh?'hoje':null,'aria-current':eh?'date':null},h('b',null,'Dia '+(i+1)+' · '+dataCurta(dt)+(eh?' (hoje)':'')),d?h('div',null,'Leitura: ',ref(d.ref)):null,d?h('div',null,d.int):null);}))));}
const agora=nvs.filter(nv=>diasAte(nv.i)<=0), logo=nvs.filter(nv=>{const e=diasAte(nv.i); return e>0&&e<=21;});
const mesAt=D.meses[hoje.getMonth()];
const cartaoMes=(m,dest)=>h('div',{class:'card'+(dest?' dv-mes':'')},
  h('div',{class:'secnome',style:'margin-top:0'},MESES[m.m-1][0].toUpperCase()+MESES[m.m-1].slice(1)+(dest?' · este mês':'')),
  h('h3',{style:'margin:4px 0 8px'},m.n),h('p',null,m.o),
  m.festa?h('p',{class:'aviso'},'Datas: '+m.festa+'.'):null,
  h('p',{style:'margin-bottom:0'},'Para rezar: ',m.oracoes.map((o,i)=>[i?' · ':'',orLink(o)])));
const painelHoje=h('div',null,
  cartaoMes(mesAt,true),
  agora.length?[h('h2',null,'Para rezar agora'),h('div',{class:'pilha'},agora.map(nv=>cartaoNovena(nv,true)))]:null,
  logo.length?[h('h2',null,'Começa em breve'),h('div',{class:'pilha'},logo.map(nv=>cartaoNovena(nv,false)))]:null,
  !agora.length&&!logo.length?h('p',{class:'aviso'},'Nenhuma novena nas próximas três semanas. A próxima é a '+nvs[0].nome+', a partir de '+dataCurta(nvs[0].i)+'.'):null);
const painelNov=h('div',null,h('p',null,'Novena são nove dias seguidos de oração preparando uma festa; a trezena tem treze dias e o tríduo, três. Toque numa para ver os dias.'),h('div',{class:'pilha'},nvs.map(nv=>cartaoNovena(nv,false))));
const painelTer=h('div',{class:'pilha'},D.tercos.map(t=>h('div',{class:'card',id:'t-'+t.id},
  h('h3',{style:'margin-top:0'},t.nome),h('p',null,t.como),
  t.passos.length?h('ol',{class:'dv-dias'},t.passos.map(p=>h('li',null,h('b',null,p.t),p.ref?h('div',null,'Leitura: ',ref(p.ref)):null))):null,
  t.formulas&&t.formulas.length?h('div',null,t.formulas.map(f=>[h('div',{class:'secnome'},f.t),h('p',{class:'oracao-txt'},f.x)])):null,
  t.fim?h('p',null,'No fim: ',orLink(t.fim),'.'):null,
  t.link?h('a',{class:'btn leve',href:t.link[0]},t.link[1]):null)));
/* Ofício de Nossa Senhora (Ofício da Imaculada Conceição): texto tradicional, conforme o livreto do Santuário Nacional de Aparecida */
const O=D.oficio;
const painelOf=O?h('div',null,
  h('p',null,'O Ofício da Imaculada Conceição é uma oração tradicional do povo brasileiro, rezada em sete horas do dia. Pode-se rezar uma hora só, ou todas de uma vez.'),
  h('div',{class:'card'},h('div',{class:'secnome',style:'margin-top:0'},'Para começar'),O.abertura.map(t=>h('p',{class:'oracao-txt',style:'margin:0 0 6px'},t))),
  h('div',{class:'pilha'},O.horas.map(([n,q2,hino],i)=>h('details',{class:'card',id:'of-'+i},
    h('summary',null,n,h('span',{class:'sum-sub'},q2)),
    h('div',{class:'dentro'},
      i===0?h('p',{class:'oracao-txt'},O.agora):null,
      i===6?h('p',{class:'oracao-txt'},O.completas_inicio):null,
      h('p',{class:'oracao-txt'},O.sede),h('p',{class:'oracao-txt'},O.gloria),
      h('div',{class:'secnome'},'Hino'),h('p',{class:'oracao-txt'},hino+' '+O.ouvi),
      h('div',{class:'secnome'},'Oração'),h('p',{class:'oracao-txt'},O.oracao))))),
  h('div',{class:'card'},h('div',{class:'secnome',style:'margin-top:0'},'Oferecimento'),h('p',{class:'oracao-txt'},O.oferecimento)),
  h('p',{class:'fonte'},'Texto: '+O.fonte+'.')):null;
const painelMeses=h('div',{class:'pilha'},D.meses.map(m=>cartaoMes(m,m===mesAt)));
const ABAS=[['hoje','Hoje',painelHoje],['novenas','Novenas',painelNov],['tercos','Terços e coroas',painelTer],['oficio','Ofício',painelOf],['meses','Cada mês',painelMeses]];
let aba=ABAS.some(a=>a[0]===q.get('aba'))?q.get('aba'):'hoje';
const barra=h('div',{class:'abas',role:'tablist'},ABAS.map(([id,n])=>h('button',{role:'tab','data-a':id,onclick:()=>mostrar(id,true)},n)));
const corpo=h('div');
function mostrar(id,url){barra.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.a===id));
  corpo.textContent=''; corpo.append(ABAS.find(a=>a[0]===id)[2]);
  if(url){const u=new URL(location.href); if(id==='hoje') u.searchParams.delete('aba'); else u.searchParams.set('aba',id); try{history.replaceState(null,'',u);}catch(e){}}}
montar(app,topo([['Início','index.html'],['Percurso de devoção']]),
  h('h1',null,'Percurso de devoção'),
  h('p',{class:'sub'},'A devoção de cada mês, as novenas do ano, terços e coroas'),
  barra,corpo,h('p',{class:'fonte'},D.fontes));
mostrar(aba,false);
if(location.hash){const el=document.getElementById(location.hash.slice(1)); if(el){if(el.tagName==='DETAILS') el.open=true; el.scrollIntoView();}}
})();
