/* Tolle Lege em inglês dos Estados Unidos. Carregar antes de comum.js nas páginas da pasta en/.
   Os textos do site continuam escritos em português nos arquivos comuns; aqui fica a tradução de cada um.
   Orações, Bíblia e calendário não passam por aqui: vêm prontos de en/data/, cada um da sua fonte. */
(function(){'use strict';
const E={
/* Missa e exame de consciência */
'Missa':'Mass','Santa Missa':'Holy Mass','A Santa Missa':'The Holy Mass','cada parte, na forma atual e na tradicional':'each part, current and traditional','Parte por parte':'Part by part','O que fazer:':'What to do:','Texto em latim e tradução':'Latin text and translation','Texto da oração':'Text of the prayer','Diferenças entre as duas formas':'Differences between the two forms','Glossário':'Glossary','Explicações do Tolle Lege. Respostas do povo conforme o Missal Romano em uso no Brasil; textos latinos do Missal de 1962.':'Explanations by Tolle Lege. The people’s responses follow the Roman Missal used in the United States; Latin texts from the 1962 Missal.','Exame para a confissão':'Examination of conscience','Exame de consciência':'Examination of conscience','para a confissão':'for confession','Um roteiro para se preparar para a confissão, pelos mandamentos':'A guide to prepare for confession, following the commandments','Privado':'Private','Nada do que você marcar aqui é guardado, nem neste aparelho. Ao sair da página, as marcações somem.':'Nothing you mark here is saved, not even on this device. When you leave the page, the marks disappear.','Como se confessar':'How to go to confession','Ato de contrição':'Act of Contrition','Exame':'Examination','O que você marcou':'What you marked','Nada disso é salvo. Ao fechar ou recarregar a página, tudo some.':'None of this is saved. When you close or reload the page, it all disappears.','Perguntas escritas pelo Tolle Lege a partir dos mandamentos, como o Catecismo os explica.':'Questions written by Tolle Lege from the commandments, as the Catechism explains them.',
/* menu e topo */
'Biblioteca Católica':'Catholic Library','Abrir menu':'Open menu','Fechar menu':'Close menu','Menu':'Menu','Início':'Home','Estudo':'Study','Escritura':'Scripture','Bíblia':'Bible','Evangelho do dia':'Gospel of the day','Oração':'Prayer','Orações':'Prayers','Terço':'Rosary','Santo Terço':'Rosary','Leituras':'Readings','Rezar':'Pray','Mais':'More','Atalhos':'Shortcuts','Caminho':'Breadcrumb','Idioma':'Language','Voltar':'Back',
'Mudar para o modo claro':'Switch to light mode','Mudar para o modo escuro':'Switch to dark mode',
'Leitura: tamanho da letra e tela limpa':'Reading: text size and simple view','Leitura':'Reading','Tamanho da letra':'Text size','Diminuir a letra':'Smaller text','Aumentar a letra':'Larger text','Tela limpa para ler':'Simple view for reading','Sair da tela limpa':'Exit simple view','Tentar de novo':'Try again','Entendi':'Got it',
/* início */
'Hoje':'Today','Leituras do dia':'Readings of the day','Angelus':'The Angelus','Regina Caeli':'Regina Caeli','Oração da manhã':'Morning Offering','Terço da Misericórdia':'Divine Mercy Chaplet','Oração da noite':'Hail, Holy Queen','Terço de hoje':'Today’s Rosary','Bíblia Sagrada':'Holy Bible',
'Ler o Evangelho completo':'Read the full Gospel','Fechar':'Close','Todas as leituras da Missa':'All the Mass readings','Carregando…':'Loading…','Não consegui carregar o Evangelho agora. Verifique a internet.':'I couldn’t load the Gospel just now. Please check your internet.',
'Santo do dia':'Saint of the day','No calendário de hoje':'On today’s calendar','Rezar conta por conta':'Pray bead by bead','Continuar de onde parou':'Continue where you left off',
'Estudar':'Study','Liturgia':'Liturgy','os 73 livros':'all 73 books','as do dia a dia':'for every day','conta por conta':'bead by bead','todas as leituras da Missa':'all the Mass readings',
'O resto da biblioteca ainda está em português.':'The rest of the library is still in Portuguese.','Abrir em português':'Open in Portuguese',
/* leituras */
'verde':'green','roxo':'violet','branco':'white','vermelho':'red','rosa':'rose','preto':'black',
'Carregando o Evangelho…':'Loading the Gospel…','‹ Dia anterior':'‹ Previous day','Dia seguinte ›':'Next day ›','Escolher data':'Choose a date','Primeira leitura':'First reading','Salmo responsorial':'Responsorial Psalm','Segunda leitura':'Second reading','Evangelho':'Gospel',
'Texto da Bíblia Figueiredo (tradução católica do séc. XVIII). Na Missa, o texto lido é o do Lecionário da CNBB, com outra tradução. As leituras seguem o calendário litúrgico do Brasil.':'Text from the Douay-Rheims Bible, a traditional Catholic translation. At Mass in the United States the Lectionary uses another translation. The readings follow the calendar of the dioceses of the United States.',
'Não consegui carregar o texto agora. Verifique a internet.':'I couldn’t load the text just now. Please check your internet.',
/* Bíblia */
'Os 73 livros, na tradução católica do Padre Antônio Pereira de Figueiredo':'All 73 books, in the Douay-Rheims Catholic translation','Ir para':'Go to','Jo 3,16':'John 3:16','Ir':'Go','Letra':'Text size','Capítulo':'Chapter',
'Os Salmos seguem a numeração da Vulgata: o Salmo 23 de muitas Bíblias atuais é o Salmo 22 aqui. Ao digitar Sl 23, eu levo você ao salmo certo.':'The Psalms follow the Vulgate numbering: Psalm 23 in most Bibles today is Psalm 22 here. If you type Psalm 23, you are taken to the right psalm.',
'Não reconheci essa referência. Exemplos: Jo 3,16, Gn 1 ou Sl 22':'I didn’t recognize that reference. Examples: John 3:16, Genesis 1 or Psalm 23',
'Antigo Testamento':'Old Testament','Novo Testamento':'New Testament','Não consegui carregar este capítulo. Verifique a internet.':'I couldn’t load this chapter. Please check your internet.',
/* terço */
'Sinal da Cruz':'Sign of the Cross','Segure a cruz do terço.':'Hold the crucifix.','Creio':'Apostles’ Creed','Ainda na cruz.':'Still on the crucifix.','Pai-Nosso':'Our Father','Na primeira conta grande.':'On the first large bead.','Três Ave-Marias':'Three Hail Marys','Nas três contas pequenas, pedindo mais fé, esperança e caridade.':'On the three small beads, asking for faith, hope and charity.','Glória ao Pai':'Glory Be','Na conta grande.':'On the large bead.','Dez Ave-Marias':'Ten Hail Marys','Ó meu Jesus':'Fatima Prayer','A oração que Nossa Senhora ensinou em Fátima.':'The prayer that Our Lady taught at Fatima.','Final':'Closing','Salve-Rainha':'Hail, Holy Queen',
'Leitura: ':'Reading: ','Para meditar':'For meditation','Carregando a passagem…':'Loading the passage…','Não consegui carregar a passagem agora. Verifique a internet.':'I couldn’t load the passage just now. Please check your internet.','de 50 Ave-Marias':'of 50 Hail Marys','Dezena completa':'Decade complete','‹ Voltar':'‹ Back','Próximo ›':'Next ›','Pular para o próximo ›':'Skip to the next step ›','Terço concluído. Amém!':'Rosary complete. Amen!',
'Abertura':'Opening','Encerramento':'Closing','Um Pai-Nosso, dez Ave-Marias, Glória ao Pai e Ó meu Jesus.':'One Our Father, ten Hail Marys, the Glory Be and the Fatima Prayer.','Rezar passo a passo':'Pray step by step','Ver os cinco mistérios':'See the five mysteries',
'Passagens da Bíblia Figueiredo. Orações tradicionais da Igreja no Brasil.':'Passages from the Douay-Rheims Bible. Prayers as published by the Holy See and the U.S. bishops.',
'Gozosos':'Joyful','Dolorosos':'Sorrowful','Gloriosos':'Glorious','Luminosos':'Luminous','Mistérios gozosos':'Joyful Mysteries','Mistérios dolorosos':'Sorrowful Mysteries','Mistérios gloriosos':'Glorious Mysteries','Mistérios luminosos':'Luminous Mysteries',
/* orações */
'As orações do dia a dia, o terço e o Terço da Misericórdia':'Everyday prayers, the Rosary and the Divine Mercy Chaplet','Mistérios do terço: ':'Mysteries of the Rosary: ','. Ao meio-dia: ':'. At noon: ','Regina Caeli (Tempo Pascal)':'Regina Caeli (Easter Time)',
'Procurar oração, por exemplo: São José':'Search prayers, for example: Saint Joseph','Procurar oração':'Search prayers','Nenhuma oração com essa palavra. Tente outra, como “Maria” ou “noite”.':'No prayer with that word. Try another, such as “Mary” or “angel”.','Grupos de orações':'Prayer groups','Misericórdia':'Divine Mercy',
'O Santo Terço':'The Holy Rosary','Rezar o terço de hoje passo a passo':'Pray today’s Rosary step by step','Como rezar':'How to pray it','Terço da Divina Misericórdia':'Divine Mercy Chaplet',
'Orações tradicionais da Igreja. Os textos marcados como explicação são do Tolle Lege.':'Prayers as published by the Holy See and the United States bishops. The short notes are by Tolle Lege.'};
const N=['','First','Second','Third','Fourth','Fifth'], MI={gozoso:'Joyful',doloroso:'Sorrowful',glorioso:'Glorious',luminoso:'Luminous'};
const EVS={'São Mateus':'Matthew','São Marcos':'Mark','São Lucas':'Luke','São João':'John'};
/* referências: "Jo 3,16-18.20" vira "John 3:16-18, 20" */
let porSigla=null,porNome=null;
function livros(){ if(porSigla||!window.BIBLIA_LIVROS) return; porSigla={}; porNome={};
  const n=s=>s.toLowerCase().replace(/[\s.]/g,'');
  window.BIBLIA_LIVROS.forEach(b=>{porSigla[b.a]=b; porNome[n(b.n)]=b; porNome[n(b.x)]=b;});
  const x={psalm:'PSA',ps:'PSA','1sam':'1SA','2sam':'2SA','1thess':'1TH','2thess':'2TH','1tim':'1TI','2tim':'2TI','1pet':'1PE','2pet':'2PE',josh:'JOS',judg:'JDG',ezek:'EZK',zech:'ZEC',eccles:'ECC',apocalypse:'REV',rev:'REV',jn:'JHN',jgs:'JDG',josue:'JOS',ecclesiasticus:'SIR',mt:'MAT',matt:'MAT',mk:'MRK',lk:'LUK',gen:'GEN',isa:'ISA',songofsolomon:'SNG',tobias:'TOB',prov:'PRO',deut:'DEU',exod:'EXO',jas:'JAS'};
  for(const k in x) porNome[k]=window.BIBLIA_LIVROS.find(b=>b.c===x[k]); }
const REF=/^(cf\. )?([1-3]?[A-ZÁÉÓ][a-zóé]{1,4}) (\d[\d,.;\-–\sa-z()]*)$/;
function ref(s){ livros(); const m=REF.exec(s); if(!m||!porSigla||!porSigla[m[2]]) return null;
  const b=porSigla[m[2]], nome=b.c==='PSA'?'Psalm':b.n;
  const corpo=m[3].split(';').map(p=>{p=p.trim(); return p.replace(/(\d+)(\(\d+\))?,/g,(x,c)=>c+':').replace(/\./g,', ').replace(/–/g,'—');}).join('; ');
  return (m[1]||'')+nome+' '+corpo; }
/* o que a pessoa digita ("John 3:16") volta para a forma interna */
function digitada(v){ livros(); const m=/^\s*([1-3]?\s*[A-Za-z][A-Za-z\s.]*?)\s*(\d.*)?$/.exec(v||''); if(!m) return v;
  const b=porNome[m[1].toLowerCase().replace(/[\s.]/g,'')]; return b?b.a+' '+(m[2]||'1').replace(':',','):v; }
const r=s=>ref(s)||s;
const P=[
 [/^Segundo (São \S+), (.+)$/,(m,a,b)=>'From '+r(b)],
 [/^Evangelho: (.+)$/,(m,a)=>'Gospel: '+r(a)],
 [/^(.+), ano ([ABC])(?:, ano (I+) nos dias de semana)?$/,(m,a,b,c)=>a+', Year '+b+(c?', weekday Year '+c:'')],
 [/^Também hoje: (.+)$/,(m,a)=>'Also today: '+a],
 [/^Letra (\d+%)$/,(m,a)=>'Text '+a],
 [/^Continuar: (.+)$/,(m,a)=>'Continue: '+a],
 [/^(\d+) livros$/,(m,a)=>a+' books'],
 [/^Capítulos de (.+)$/,(m,a)=>'Chapters of '+a],[/^(.+): escolha o capítulo$/,(m,a)=>a+': choose a chapter'],
 [/^Capítulo (\d+)$/,(m,a)=>'Chapter '+a],[/^‹ Cap\. (\d+)$/,(m,a)=>'‹ Ch. '+a],[/^Cap\. (\d+) ›$/,(m,a)=>'Ch. '+a+' ›'],
 [/^(.+), com a numeração da Vulgata$/,(m,a)=>a+', with the Vulgate numbering'],
 [/^([1-5])º mistério (\w+)$/,(m,a,b)=>N[a]+' '+MI[b]+' Mystery'],
 [/^Pensando no mistério: .+$/,()=>'On the ten small beads, thinking about the mystery.'],
 [/^Rezei uma Ave-Maria \((\d+) de (\d+)\)$/,(m,a,b)=>'I prayed a Hail Mary ('+a+' of '+b+')'],
 [/^Passo (\d+) de (\d+)$/,(m,a,b)=>'Step '+a+' of '+b],
 [/^Rezados na (.+?)(, os de hoje)?$/,(m,a,b)=>'Prayed on '+a+(b?', today’s mysteries':'')],
 [/^(.+) \(hoje\)$/,(m,a)=>(E[a]||a)+' (today)']];
function t(s){
  const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s), x=m[2]; if(!x) return s;
  if(E[s]!==undefined) return E[s]; if(E[x]!==undefined) return m[1]+E[x]+m[3];
  const a=ref(x); if(a) return m[1]+a+m[3];
  for(const [re,f] of P) if(re.test(x)) return m[1]+x.replace(re,f)+m[3];
  if(window.AC_FALTA) window.AC_FALTA(x);
  return s; }
const MES=['January','February','March','April','May','June','July','August','September','October','November','December'],DIA=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
window.AC_IDIOMA={lang:'en',hora:{manha:'oracao-da-manha',noite:'salve-rainha'},t,digitada,raiz:'../',portugues:'../',
 paginas:['index.html','evangelho.html','biblia.html','terco.html','oracoes.html','missa.html','exame.html'],
 leituraOficial:['Official Mass readings (USCCB)','https://bible.usccb.org/'],
 dataLonga:d=>DIA[d.getDay()]+', '+MES[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()};
})();
