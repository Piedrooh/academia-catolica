/* Tolle Lege em árabe (da direita para a esquerda). Carregar depois de nucleo.js e antes de comum.js.
   Não há Bíblia católica livre em texto: as leituras mostram a referência e o link do texto usado pela Igreja. */
(function(){'use strict';
const E={
'Biblioteca Católica':'مكتبة كاثوليكيّة','Abrir menu':'افتح القائمة','Fechar menu':'أغلق القائمة','Menu':'القائمة','Início':'الرئيسيّة','Estudo':'الدراسة','Escritura':'الكتاب المقدّس','Bíblia':'الكتاب المقدّس','Evangelho do dia':'إنجيل اليوم','Oração':'الصلاة','Orações':'الصلوات','Terço':'المسبحة','Santo Terço':'المسبحة الورديّة','Leituras':'القراءات','Rezar':'المسبحة','Mais':'المزيد','Atalhos':'روابط سريعة','Caminho':'المسار','Idioma':'اللغة','Voltar':'رجوع',
'Mudar para o modo claro':'الوضع الفاتح','Mudar para o modo escuro':'الوضع الداكن','Leitura: tamanho da letra e tela limpa':'القراءة: حجم الخطّ وشاشة هادئة','Leitura':'القراءة','Tamanho da letra':'حجم الخطّ','Diminuir a letra':'تصغير الخطّ','Aumentar a letra':'تكبير الخطّ','Tela limpa para ler':'شاشة هادئة للقراءة','Sair da tela limpa':'الخروج من الشاشة الهادئة','Tentar de novo':'حاول مجدّدًا','Entendi':'فهمت',
'Hoje':'اليوم','Leituras do dia':'قراءات اليوم','Angelus':'التبشير الملائكيّ','Regina Caeli':'افرحي يا ملكة السماء','Oração da manhã':'تكريس النهار لمريم','Terço da Misericórdia':'مسبحة الرحمة الإلهيّة','Oração da noite':'السلام عليكِ أيّتها الملكة','Terço de hoje':'مسبحة اليوم','Fechar':'إغلاق','Todas as leituras da Missa':'كلّ قراءات القدّاس','Carregando…':'جارٍ التحميل…',
'Ler o Evangelho de hoje':'اقرأ إنجيل اليوم','Ler o Evangelho deste dia':'اقرأ إنجيل هذا اليوم','O texto abre no site Evangelizo, com a tradução usada pela Igreja.':'يفتح النصّ في موقع الإنجيل اليوميّ (Evangelizo)، بالترجمة الليتورجيّة.',
'Santo do dia':'قدّيس اليوم','No calendário de hoje':'في تقويم اليوم','Rezar conta por conta':'صلِّ حبّةً حبّة','Continuar de onde parou':'تابع من حيث توقّفت','Estudar':'الدراسة','Liturgia':'الليتورجيا','as do dia a dia':'صلوات كلّ يوم','conta por conta':'حبّةً حبّة','todas as leituras da Missa':'كلّ قراءات القدّاس',
'O resto da biblioteca ainda está em português.':'سائر أقسام المكتبة ما زالت بالبرتغاليّة.','Abrir em português':'افتح بالبرتغاليّة',
'verde':'أخضر','roxo':'بنفسجيّ','branco':'أبيض','vermelho':'أحمر','rosa':'ورديّ','preto':'أسود','‹ Dia anterior':'‹ اليوم السابق','Dia seguinte ›':'اليوم التالي ›','Escolher data':'اختر التاريخ','Primeira leitura':'القراءة الأولى','Salmo responsorial':'المزمور','Segunda leitura':'القراءة الثانية','Evangelho':'الإنجيل',
'As leituras seguem o calendário litúrgico.':'القراءات بحسب الطقس اللاتينيّ. للكنائس الشرقيّة الكاثوليكيّة تقاويمها الخاصّة.',
'Letra':'الخطّ',
'Sinal da Cruz':'إشارة الصليب','Segure a cruz do terço.':'خذ صليب المسبحة بيدك.','Creio':'قانون الإيمان','Ainda na cruz.':'ما زلنا على الصليب.','Pai-Nosso':'الأبانا','Na primeira conta grande.':'على الحبّة الكبيرة الأولى.','Três Ave-Marias':'السلام ثلاث مرّات','Nas três contas pequenas, pedindo mais fé, esperança e caridade.':'على الحبّات الثلاث الصغيرة، طلبًا للإيمان والرجاء والمحبّة.','Glória ao Pai':'المجد للآب','Na conta grande.':'على الحبّة الكبيرة.','Dez Ave-Marias':'السلام عشر مرّات','Ó meu Jesus':'صلاة فاطيما','A oração que Nossa Senhora ensinou em Fátima.':'الصلاة التي علّمتها العذراء في فاطيما.','Final':'الختام','Salve-Rainha':'السلام عليكِ أيّتها الملكة',
'Leitura: ':'القراءة: ','Para meditar':'للتأمّل','de 50 Ave-Marias':'من 50 سلامًا','Dezena completa':'اكتمل البيت','‹ Voltar':'‹ رجوع','Próximo ›':'التالي ›','Pular para o próximo ›':'انتقل إلى التالي ›','Terço concluído. Amém!':'انتهت المسبحة. آمين!',
'Abertura':'الافتتاح','Encerramento':'الختام','Um Pai-Nosso, dez Ave-Marias, Glória ao Pai e Ó meu Jesus.':'الأبانا مرّة، السلام عشر مرّات، المجد للآب، وصلاة فاطيما.','Rezar passo a passo':'صلِّ خطوةً خطوة','Ver os cinco mistérios':'شاهد الأسرار الخمسة',
'Orações tradicionais da Igreja no Brasil.':'الصلوات كما نشرتها مواقع كنسيّة كاثوليكيّة في لبنان ومصر والأرض المقدّسة.',
'Gozosos':'الفرح','Dolorosos':'الحزن','Gloriosos':'المجد','Luminosos':'النور','Mistérios gozosos':'أسرار الفرح','Mistérios dolorosos':'أسرار الحزن','Mistérios gloriosos':'أسرار المجد','Mistérios luminosos':'أسرار النور',
'As orações do dia a dia, o terço e o Terço da Misericórdia':'صلوات كلّ يوم والمسبحة الورديّة ومسبحة الرحمة الإلهيّة','Mistérios do terço: ':'أسرار المسبحة: ','. Ao meio-dia: ':'. عند الظهر: ','Regina Caeli (Tempo Pascal)':'افرحي يا ملكة السماء (الزمن الفصحيّ)',
'Procurar oração, por exemplo: São José':'ابحث عن صلاة، مثلًا: الملائكة','Procurar oração':'ابحث عن صلاة','Nenhuma oração com essa palavra. Tente outra, como “Maria” ou “noite”.':'لا توجد صلاة بهذه الكلمة. جرّب كلمة أخرى، مثل «مريم» أو «الروح».','Grupos de orações':'مجموعات الصلوات','Misericórdia':'الرحمة الإلهيّة',
'O Santo Terço':'المسبحة الورديّة','Rezar o terço de hoje passo a passo':'صلِّ مسبحة اليوم خطوةً خطوة','Como rezar':'كيف نصلّيها','Terço da Divina Misericórdia':'مسبحة الرحمة الإلهيّة',
'Orações tradicionais da Igreja. Os textos marcados como explicação são do Tolle Lege.':'الصلوات كما نشرتها مواقع كنسيّة كاثوليكيّة في لبنان ومصر والأرض المقدّسة. الشروح القصيرة من Tolle Lege.'};
const C=['','الأوّل','الثاني','الثالث','الرابع','الخامس'],MI={gozoso:'الفرح',doloroso:'الحزن',glorioso:'المجد',luminoso:'النور'};
const P=(E,r)=>[
 [/^Segundo São \S+, (.+)$/,(m,a)=>r(a)],[/^Evangelho: (.+)$/,(m,a)=>'الإنجيل: '+r(a)],
 [/^(.+), ano ([ABC])(?:, ano (I+) nos dias de semana)?$/,(m,a,b,c)=>a.replace(/, /g,'، ')+'، السنة '+({A:'أ',B:'ب',C:'ج'})[b]+(c?'، أيّام الأسبوع: السنة '+(c==='I'?'الأولى':'الثانية'):'')],
 [/^Também hoje: (.+)$/,(m,a)=>'اليوم أيضًا: '+a.replace(/; /g,'؛ ')],[/^Letra (\d+%)$/,(m,a)=>'الخطّ '+a],
 [/^([1-5])º mistério (\w+)$/,(m,a,b)=>'السرّ '+C[a]+' من أسرار '+MI[b]],[/^Pensando no mistério: .+$/,()=>'على الحبّات العشر الصغيرة، ونحن نتأمّل في السرّ.'],
 [/^Rezei uma Ave-Maria \((\d+) de (\d+)\)$/,(m,a,b)=>'صلّيتُ السلام ('+a+' من '+b+')'],[/^Passo (\d+) de (\d+)$/,(m,a,b)=>'الخطوة '+a+' من '+b],
 [/^Rezados na (.+?)(, os de hoje)?$/,(m,a,b)=>'تُصلّى يومَي '.replace('يومَي',/ و/.test(a)?'يومَي':'يوم')+a+(b?'، وهي أسرار اليوم':'')],[/^(.+) \(hoje\)$/,(m,a)=>(E[a]||a)+' (اليوم)'],[/^[^A-Za-z]+, [^A-Za-z]+$/,m=>m.replace(/, /g,'، ')]];
const MES=['كانون الثاني / يناير','شباط / فبراير','آذار / مارس','نيسان / أبريل','أيّار / مايو','حزيران / يونيو','تمّوز / يوليو','آب / أغسطس','أيلول / سبتمبر','تشرين الأوّل / أكتوبر','تشرين الثاني / نوفمبر','كانون الأوّل / ديسمبر'],DIA=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
window.AC_NUCLEO({E,P,escreveRef:(b,x,cf)=>(cf?'راجع ':'')+b.n+' \u2066'+x.split(';').map(p=>p.trim().replace(/(\d+)(\(\d+\))?,/g,(y,c)=>c+':').replace(/\./g,', ').replace(/–/g,'—')).join('; ')+'\u2069',
 idioma:{lang:'ar',paginas:['index.html','evangelho.html','terco.html','oracoes.html'],hora:{manha:'consagracao-a-nossa-senhora',noite:'salve-rainha'},
 leituraOficial:d=>['قراءات هذا اليوم في موقع الإنجيل اليوميّ','https://alingilalyawmi.org/AR/gospel/'+d],
 dataLonga:d=>DIA[d.getDay()]+' '+d.getDate()+' '+MES[d.getMonth()]+' '+d.getFullYear()}});
})();
