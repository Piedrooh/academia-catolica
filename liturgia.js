/* Calendário litúrgico romano como celebrado no Brasil, com as referências das leituras da missa.
   Usa window.LIT_DADOS (data/liturgia-dados.js, gerado a partir do projeto litcal, licença Apache 2.0).
   API: LITURGIA.dia(Date|'AAAA-MM-DD')  ·  LITURGIA.mes(ano, mes 1-12)  ·  LITURGIA.credito */
(function(){'use strict';
const D=window.LIT_DADOS;
if(!D){console.error('LITURGIA: faltou carregar data/liturgia-dados.js');return;}
const L=D.L, R=D.regras||{};   /* regras e nomes próprios de cada idioma e país; sem eles, Brasil em português */

/* ------------------------------------------------------------ datas (números de dia, UTC) */
const MS=86400000;
const dn=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/MS);
const ymd=n=>{const t=new Date(n*MS);return [t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
const dow=n=>((n%7)+7+4)%7;               /* 0 = domingo */
const iso=n=>{const [y,m,d]=ymd(n);return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');};
function pascoa(Y){
  const a=Y%19,b=Math.floor(Y/100),c=Y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
        h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
        mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1;
  return dn(Y,mes,dia);
}

/* ------------------------------------------------------------ nomes */
const DIAS=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const TEMPOS={advento:'Tempo do Advento',natal:'Tempo do Natal',comum:'Tempo Comum',quaresma:'Tempo da Quaresma',triduo:'Tríduo Pascal',pascoa:'Tempo Pascal'};
const CORES={b:'branco',v:'vermelho',r:'roxo',o:'rosa',g:'verde',p:'preto'};
const CORNOME={verde:'Verde',roxo:'Roxo',branco:'Branco',vermelho:'Vermelho',rosa:'Rosa',preto:'Preto'};
const NOME_T={
  Advent3:'3º Domingo do Advento (Gaudete)',
  Christmas:'Natal do Senhor',
  HolyFamily:'Sagrada Família de Jesus, Maria e José',
  MaryMotherOfGod:'Solenidade de Santa Maria, Mãe de Deus',
  Christmas2:'2º Domingo depois do Natal',
  Epiphany:'Epifania do Senhor',
  BaptismLord:'Batismo do Senhor',
  AshWednesday:'Quarta-feira de Cinzas',
  ThursdayAfterAshWednesday:'Quinta-feira depois das Cinzas',
  FridayAfterAshWednesday:'Sexta-feira depois das Cinzas',
  SaturdayAfterAshWednesday:'Sábado depois das Cinzas',
  Lent4:'4º Domingo da Quaresma (Laetare)',
  PalmSun:'Domingo de Ramos da Paixão do Senhor',
  MonHolyWeek:'Segunda-feira Santa',TueHolyWeek:'Terça-feira Santa',WedHolyWeek:'Quarta-feira Santa',
  HolyThurs:'Quinta-feira Santa – Missa da Ceia do Senhor',
  GoodFri:'Sexta-feira Santa da Paixão do Senhor',
  EasterVigil:'Sábado Santo – Vigília Pascal',
  Easter:'Domingo de Páscoa da Ressurreição do Senhor',
  MonOctaveEaster:'Segunda-feira da Oitava da Páscoa',TueOctaveEaster:'Terça-feira da Oitava da Páscoa',
  WedOctaveEaster:'Quarta-feira da Oitava da Páscoa',ThuOctaveEaster:'Quinta-feira da Oitava da Páscoa',
  FriOctaveEaster:'Sexta-feira da Oitava da Páscoa',SatOctaveEaster:'Sábado da Oitava da Páscoa',
  Easter2:'2º Domingo da Páscoa (Domingo da Divina Misericórdia)',
  Ascension:'Ascensão do Senhor',
  Pentecost:'Domingo de Pentecostes',
  Trinity:'Santíssima Trindade',
  CorpusChristi:'Santíssimo Corpo e Sangue de Cristo',
  SacredHeart:'Sagrado Coração de Jesus',
  ImmaculateHeart:'Imaculado Coração da Bem-aventurada Virgem Maria',
  JesusChristEternalHighPriest:'Nosso Senhor Jesus Cristo, Sumo e Eterno Sacerdote',
  ChristKing:'Nosso Senhor Jesus Cristo, Rei do Universo'
};
Object.assign(NOME_T,D.nomesTempo||{});
if(D.tempos) Object.assign(TEMPOS,D.tempos);
if(D.cores) Object.assign(CORNOME,D.cores);
const ORD_OCT=['1º','2º','3º','4º','5º','6º','7º','8º'];
/* nomes dos dias do tempo, montados: cada idioma pode trocar em D.frases */
const F=Object.assign({
  octNatal:d=>'Dia '+d+' de dezembro, '+ORD_OCT[d-25]+' dia da Oitava do Natal',
  domingo:(t,s)=>s+'º Domingo '+{advento:'do Advento',quaresma:'da Quaresma',pascoa:'da Páscoa',comum:'do Tempo Comum'}[t],
  feria:(t,s,w)=>DIAS[w]+' da '+s+'ª Semana '+{advento:'do Advento',quaresma:'da Quaresma',pascoa:'da Páscoa',comum:'do Tempo Comum'}[t],
  dezembro:(s,w,d)=>DIAS[w]+' da '+s+'ª Semana do Advento ('+d+' de dezembro)',
  janeiro:(w,d)=>DIAS[w]+' do Tempo do Natal ('+d+' de janeiro)',
  epifania:w=>DIAS[w]+' depois da Epifania'
},D.frases||{});
function grauNome(g,domingo){
  if(D.graus) return D.graus(g,domingo);
  if(g>=6) return 'Solenidade';
  if(g>=4) return 'Festa';
  if(g===3) return 'Memória';
  if(g===2) return 'Memória facultativa';
  if(g===1) return 'Comemoração';
  return domingo?'Domingo':'Dia de semana';
}
/* posição na tabela de precedência (menor = mais alta) a partir do grau do santoral */
const RANK_G={7:2,6:3,5:5,4:7,3:10,2:12,1:12,0:13};

/* ------------------------------------------------------------ ano civil */
const CACHE={};
function ano(Y){
  if(CACHE[Y]) return CACHE[Y];
  const E=pascoa(Y);
  const natal=dn(Y,12,25);
  const adv4=natal-(dow(natal)===0?7:dow(natal));
  const adv1=adv4-21;
  const jan2=dn(Y,1,2);
  const epif=R.epifania6?dn(Y,1,6):jan2+(7-dow(jan2))%7;   /* domingo entre 2 e 8 de janeiro, ou o próprio dia 6 onde é dia santo */
  const epDia=ymd(epif)[2];
  const batismo=R.epifania6?epif+7-dow(epif):(epDia===7||epDia===8)?epif+1:epif+7;
  let sagFam=null;
  for(let d=26;d<=31;d++){const n=dn(Y,12,d);if(dow(n)===0){sagFam=n;break;}}
  if(sagFam===null) sagFam=dn(Y,12,30);
  const A={Y,E,cinzas:E-46,ramos:E-7,pent:E+49,adv1,ck:adv1-7,natal,epif,batismo,sagFam,santos:{}};
  CACHE[Y]=A;
  santoral(A);
  return A;
}

/* ------------------------------------------------------------ temporal: o dia sem os santos */
function temporal(n,A){
  const [Y,M,Dd]=ymd(n), w=dow(n), dom=w===0;
  const T=(o)=>Object.assign({domingo:dom,semana:null,grau:0,cor:'g',rank:13},o);
  const {E,cinzas,ramos,pent,adv1,ck,natal,epif,batismo,sagFam}=A;
  /* Natal (fim do ano) e Advento */
  if(n>=adv1){
    if(n>=natal){
      if(n===natal) return T({tempo:'natal',key:'Christmas',grau:7,rank:2,cor:'b'});
      if(n===sagFam) return T({tempo:'natal',key:'HolyFamily',grau:5,rank:5,cor:'b'});
      const k=Dd>=29?'ChristmasWeekdayDec'+Dd:null;
      return T({tempo:'natal',key:k,cor:'b',rank:9,
        nome:F.octNatal(Dd)});
    }
    const sem=Math.floor((n-adv1)/7)+1;
    if(dom) return T({tempo:'advento',semana:sem,key:'Advent'+sem,grau:0,rank:2,cor:sem===3?'o':'r',
      nome:NOME_T['Advent'+sem]||F.domingo('advento',sem)});
    if(M===12&&Dd>=17) return T({tempo:'advento',semana:sem,key:'AdventWeekdayDec'+Dd,cor:'r',rank:9,
      nome:F.dezembro(sem,w,Dd)});
    return T({tempo:'advento',semana:sem,key:'AdventWeekday'+sem+DAYS[w],cor:'r',
      nome:F.feria('advento',sem,w)});
  }
  /* Natal (começo do ano) */
  if(n<=batismo){
    if(M===1&&Dd===1) return T({tempo:'natal',key:'MaryMotherOfGod',grau:6,rank:3,cor:'b'});
    if(n===epif) return T({tempo:'natal',key:'Epiphany',grau:7,rank:2,cor:'b'});
    if(n===batismo) return T({tempo:'natal',key:'BaptismLord',grau:5,rank:5,cor:'b'});
    if(dom) return T({tempo:'natal',key:'Christmas2',rank:6,cor:'b'});   /* só onde a Epifania é no dia 6 */
    if(n<epif) return T({tempo:'natal',key:'ChristmasWeekdayJan'+Dd,cor:'b',
      nome:F.janeiro(w,Dd)});
    return T({tempo:'natal',key:'DayAfterEpiphany'+(R.epifania6?'Jan'+Dd:DAYS[w]),cor:'b',nome:F.epifania(w,Dd)});
  }
  /* Tempo Comum, 1ª parte */
  if(n<cinzas){
    const ref=dow(batismo)===0?batismo:batismo-1;
    const sem=Math.floor((n-ref)/7)+1;
    return comum(sem,w,dom,T);
  }
  /* Quaresma */
  if(n<ramos){
    if(n<cinzas+4){
      const k=['AshWednesday','ThursdayAfterAshWednesday','FridayAfterAshWednesday','SaturdayAfterAshWednesday'][n-cinzas];
      return T({tempo:'quaresma',key:k,cor:'r',rank:n===cinzas?2:9});
    }
    const sem=Math.floor((n-(cinzas+4))/7)+1;
    if(dom) return T({tempo:'quaresma',semana:sem,key:'Lent'+sem,rank:2,cor:sem===4?'o':'r',
      nome:NOME_T['Lent'+sem]||F.domingo('quaresma',sem)});
    return T({tempo:'quaresma',semana:sem,key:'LentWeekday'+sem+DAYS[w],cor:'r',rank:9,
      nome:F.feria('quaresma',sem,w)});
  }
  /* Semana Santa e Tríduo */
  if(n<E){
    const i=n-ramos;
    if(i===0) return T({tempo:'quaresma',key:'PalmSun',rank:2,cor:'v'});
    if(i<=3) return T({tempo:'quaresma',key:['','MonHolyWeek','TueHolyWeek','WedHolyWeek'][i],rank:2,cor:'r'});
    if(i===4) return T({tempo:'triduo',key:'HolyThurs',grau:7,rank:1,cor:'b',triduo:true});
    if(i===5) return T({tempo:'triduo',key:'GoodFri',grau:7,rank:1,cor:'v',triduo:true});
    return T({tempo:'triduo',key:'EasterVigil',grau:7,rank:1,cor:'b',triduo:true});
  }
  /* Tempo Pascal */
  if(n<=pent){
    const sem=Math.floor((n-E)/7)+1;
    if(n===E) return T({tempo:'pascoa',semana:1,key:'Easter',grau:7,rank:1,cor:'b'});
    if(n<E+7) return T({tempo:'pascoa',semana:1,key:['','MonOctaveEaster','TueOctaveEaster','WedOctaveEaster','ThuOctaveEaster','FriOctaveEaster','SatOctaveEaster'][n-E],grau:7,rank:2,cor:'b'});
    if(n===E+(R.ascensaoQuinta?39:42)) return T({tempo:'pascoa',semana:7,key:'Ascension',grau:7,rank:2,cor:'b'});
    if(n===pent) return T({tempo:'pascoa',semana:null,key:'Pentecost',grau:7,rank:2,cor:'v'});
    if(dom) return T({tempo:'pascoa',semana:sem,key:'Easter'+sem,rank:2,cor:'b',
      nome:NOME_T['Easter'+sem]||F.domingo('pascoa',sem)});
    return T({tempo:'pascoa',semana:sem,key:'EasterWeekday'+sem+DAYS[w],cor:'b',
      nome:F.feria('pascoa',sem,w)});
  }
  /* Tempo Comum, 2ª parte */
  const sem=34-Math.round((ck-(n-w))/7);
  if(n===pent+7) return T({tempo:'comum',semana:sem,key:'Trinity',grau:6,rank:3,cor:'b'});
  if(n===E+(R.corpusDomingo?63:60)) return T({tempo:'comum',semana:sem,key:'CorpusChristi',grau:6,rank:3,cor:'b'});
  if(n===E+68) return T({tempo:'comum',semana:sem,key:'SacredHeart',grau:6,rank:3,cor:'b'});
  if(n===ck) return T({tempo:'comum',semana:34,key:'ChristKing',grau:6,rank:3,cor:'b'});
  if(n===pent+4&&!R.semSacerdote) return Object.assign(comum(sem,w,dom,T),{key:'JesusChristEternalHighPriest',nome:null,grau:4,rank:8,cor:'b',festaTemporal:true});
  return comum(sem,w,dom,T);
}
function comum(sem,w,dom,T){
  if(dom) return T({tempo:'comum',semana:sem,key:'OrdSunday'+sem,rank:6,cor:'g',nome:F.domingo('comum',sem)});
  return T({tempo:'comum',semana:sem,key:'OrdWeekday'+sem+DAYS[w],cor:'g',nome:F.feria('comum',sem,w)});
}

/* ------------------------------------------------------------ santoral do ano, com as transferências */
function nomeSanto(key,Y){
  const a=D.nomesAntes[key];
  if(a&&Y<a[0]) return a[1];
  return D.nomes[key]||key;
}
function santoral(A){
  const Y=A.Y, S=A.santos;
  const put=(n,o)=>{(S[n]=S[n]||[]).push(o);};
  const domEntre=(m,d1)=>{const s=dn(Y,m,d1);return s+(7-dow(s))%7;};
  const itens=[];
  for(const [m,d,key,g0,c,desde,ate] of D.santoral){
    if(desde&&Y<desde) continue;
    if(ate&&Y>ate) continue;
    let g=g0;
    const gs=D.grauDesde[key]; if(gs&&Y>=gs[1]) g=gs[0];
    itens.push({key,grau:g,cor:c,n:dn(Y,m,d),proprioBR:(R.proprios||['NSAparecida','StJoseAnchieta','StPaulinaCoracao','MartiresNatal','StFreiGalvao']).includes(key)});
  }
  /* Brasil: solenidades levadas ao domingo */
  const mover=R.mover||{StsPeterPaulAp:domEntre(6,29),Assumption:domEntre(8,15),AllSaints:domEntre(11,1)};
  /* quando 2 de novembro cai no domingo, Todos os Santos fica no sábado, 1º de novembro, e Finados no domingo (CNBB, legislação complementar de 1984; Arquidiocese do Rio, circular 1053/2025) */
  if(mover.AllSaints===dn(Y,11,2)) mover.AllSaints=dn(Y,11,1);
  for(const it of itens){
    if(mover[it.key]!==undefined){if(it.n!==mover[it.key]) it.transferida=true; it.n=mover[it.key];}
  }
  if(D.extras) for(const x of D.extras({Y,dn,dow,itens,pent:A.pent})) itens.push(x);
  const finados=itens.find(i=>i.key==='AllSouls');
  if(finados&&mover.AllSaints===finados.n){finados.n+=1;finados.transferida=true;}
  /* celebrações móveis do santoral */
  if(Y>=1996) itens.push({key:'ImmaculateHeart',grau:3,cor:'b',n:A.E+69});
  for(const k in D.moveis){
    const [g,c,desde]=D.moveis[k];
    if(Y<desde) continue;
    if(k==='MaryMotherChurch') itens.push({key:k,grau:g,cor:c,n:A.pent+1});
  }
  /* solenidades impedidas: transferência */
  const sol=itens.filter(i=>i.grau>=6).sort((a,b)=>a.n-b.n);
  const ocupado=new Set();
  const impedido=(n)=>temporal(n,A).rank<=3||ocupado.has(n);
  for(const it of sol){
    if(impedido(it.n)){
      const t=temporal(it.n,A);
      let novo;
      if(it.key==='StJoseph'&&it.n>=A.ramos&&it.n<=A.E) novo=A.ramos-1;
      else if(it.key==='Annunciation'&&it.n>=A.ramos&&it.n<=A.E+7) novo=A.E+8;
      else if(it.key==='NativityJohnBaptist'&&t.key==='SacredHeart'&&!impedido(it.n-1)) novo=it.n-1;
      else {novo=it.n+1; while(impedido(novo)) novo++;}
      it.n=novo; it.transferida=true;
    }
    ocupado.add(it.n);
  }
  for(const it of itens) put(it.n,Object.assign({nome:nomeSanto(it.key,Y),rank:it.proprioBR&&it.grau===3?11:(it.proprioBR&&it.grau===6?4:RANK_G[it.grau])},it));
}

/* ------------------------------------------------------------ leituras */
const VAZIO={primeira:null,salmo:null,segunda:null,evangelho:null};
function porCiclo(r,ciclo){return (r&&!Array.isArray(r))?r[ciclo]:r;}
function obj(r){return r?{primeira:r[0]||null,salmo:r[1]||null,segunda:r[2]||null,evangelho:r[3]||null}:null;}
function leiturasTemporal(t,ciclo,cf){
  const k=t.key; if(!k) return null;
  if(L.T[k]) return obj(porCiclo(L.T[k],ciclo));
  if(L.W[k]) return obj(porCiclo(L.W[k],ciclo));
  const O=cf==='I'?L.O1:L.O2;
  if(O[k]) return obj(porCiclo(O[k],ciclo));
  return null;
}
const PROPRIAS={StsTimothyTitus:['primeira','salmo'],MaryMotherChurch:['primeira','salmo','evangelho'],StBarnabasAp:['primeira','salmo'],StMartha:['evangelho'],
  BeheadingJohnBaptist:['evangelho'],OurLadyOfSorrows:['evangelho'],GuardianAngels:['evangelho']};
/* no Brasil o costume é usar o conjunto próprio inteiro (leitura, salmo e Evangelho) nestas memórias: regras.conjuntoProprio */
if(R.conjuntoProprio) for(const k of R.conjuntoProprio) PROPRIAS[k]=['primeira','salmo','evangelho'];
function leiturasSanto(key,ciclo){return L.S[key]?obj(porCiclo(L.S[key],ciclo)):null;}

/* ------------------------------------------------------------ o dia */
function dia(data){
  let y,m,d;
  if(typeof data==='string'){[y,m,d]=data.split('-').map(Number);}
  else {y=data.getFullYear();m=data.getMonth()+1;d=data.getDate();}
  const n=dn(y,m,d), A=ano(y), t=temporal(n,A);
  const litAno=n>=A.adv1?y+1:y;
  const ciclo=['C','A','B'][litAno%3];
  const cicloFerial=litAno%2?'I':'II';
  const santos=(A.santos[n]||[]).slice().sort((a,b)=>a.rank-b.rank);

  /* memórias obrigatórias que coincidem */
  let obrig=santos.filter(s=>s.grau===3);
  const fac=santos.filter(s=>s.grau<=2);
  if(obrig.length>1){
    if(obrig.some(s=>s.key==='ImmaculateHeart')){fac.unshift(...obrig);obrig=[];}  /* ambas facultativas (decreto de 1998) */
    else if(obrig.some(s=>s.key==='MaryMotherChurch')){const mm=obrig.find(s=>s.key==='MaryMotherChurch');fac.unshift(...obrig.filter(s=>s!==mm));obrig=[mm];}
    else {fac.unshift(...obrig.slice(1));obrig=obrig.slice(0,1);}
  }
  const maiores=santos.filter(s=>s.grau>=4);
  const cand=maiores.concat(obrig);
  let venc=null;
  for(const s of cand){ if(s.rank<t.rank&&(!venc||s.rank<venc.rank)) venc=s; }

  let celebracao,cor,leituras,leiturasProprias=null,facultativas=[];
  const baseLeit=leiturasTemporal(t,ciclo,cicloFerial);
  if(venc){
    celebracao={key:venc.key,nome:venc.nome,grau:venc.grau,grauNome:(R.grauPorChave||{})[venc.key]||grauNome(venc.grau,t.domingo)};
    if(venc.transferida) celebracao.transferida=true;
    cor=CORES[venc.cor];
    if(venc.grau>=4){
      leituras=leiturasSanto(venc.key,ciclo)||baseLeit;
    } else {
      leituras=baseLeit;
      leiturasProprias=leiturasSanto(venc.key,ciclo);
      /* memórias em que o Lecionário manda usar a leitura própria, porque fala do santo do dia */
      if(leiturasProprias&&baseLeit&&PROPRIAS[venc.key]) leituras=Object.assign({},baseLeit,...PROPRIAS[venc.key].map(k=>({[k]:leiturasProprias[k]})));
    }
    if(venc.grau===3) facultativas=fac.filter(s=>s!==venc);
  } else {
    const nome=t.nome||NOME_T[t.key]||t.key;
    const g=t.grau;
    celebracao={key:t.key||('ChristmasOctaveDec'+d),nome,grau:g,grauNome:t.triduo?TEMPOS.triduo:grauNome(g,t.domingo)};
    cor=CORES[t.cor];
    leituras=baseLeit;
    if(t.rank===9) facultativas=obrig.concat(fac);     /* comemorações (Quaresma, 17-24/12, Oitava do Natal) */
    else if(t.rank>=13) facultativas=fac;
  }
  /* dias 26-28/12 vencidos pelo domingo da Sagrada Família ficam com as leituras dele; Oitava sem chave: leituras do Natal */
  if(!leituras) leituras=leiturasTemporal({key:'Christmas'},ciclo,cicloFerial)||Object.assign({},VAZIO);
  const out={
    iso:iso(n),
    tempo:t.tempo, tempoNome:TEMPOS[t.tempo], semana:t.semana,
    cor, corNome:CORNOME[cor],
    ciclo, cicloFerial,
    celebracao,
    facultativas:facultativas.map(s=>({key:s.key,nome:s.nome})),
    leituras,
    domingo:t.domingo
  };
  if(leiturasProprias) out.leiturasProprias=leiturasProprias;
  return out;
}
function mes(y,m){
  const out=[], dias=new Date(Date.UTC(y,m,0)).getUTCDate();
  for(let d=1;d<=dias;d++) out.push(dia(y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0')));
  return out;
}
window.LITURGIA={dia,mes,pascoa:y=>iso(pascoa(y)),credito:D.credito};
})();
