/* Tolle Lege em alemão. Carregar depois de nucleo.js e antes de comum.js.
   Orações, Bíblia e calendário vêm prontos de de/data/, cada um da sua fonte. */
(function(){'use strict';
const E={
/* menu e topo */
'Biblioteca Católica':'Katholische Bibliothek','Abrir menu':'Menü öffnen','Fechar menu':'Menü schließen','Menu':'Menü','Início':'Startseite','Estudo':'Studium','Escritura':'Heilige Schrift','Bíblia':'Bibel','Evangelho do dia':'Evangelium des Tages','Oração':'Gebet','Orações':'Gebete','Terço':'Rosenkranz','Santo Terço':'Rosenkranz','Leituras':'Lesungen','Rezar':'Beten','Mais':'Mehr','Atalhos':'Schnellzugriff','Caminho':'Pfad','Idioma':'Sprache','Voltar':'Zurück',
'Mudar para o modo claro':'Zum hellen Modus wechseln','Mudar para o modo escuro':'Zum dunklen Modus wechseln',
'Leitura: tamanho da letra e tela limpa':'Lesen: Schriftgröße und ruhige Ansicht','Leitura':'Lesen','Tamanho da letra':'Schriftgröße','Diminuir a letra':'Schrift kleiner','Aumentar a letra':'Schrift größer','Tela limpa para ler':'Ruhige Ansicht zum Lesen','Sair da tela limpa':'Ruhige Ansicht beenden','Tentar de novo':'Noch einmal versuchen','Entendi':'Verstanden',
/* início */
'Hoje':'Heute','Leituras do dia':'Lesungen des Tages','Angelus':'Der Engel des Herrn','Regina Caeli':'Regina caeli','Oração da manhã':'Schutzengelgebet','Terço da Misericórdia':'Barmherzigkeitsrosenkranz','Oração da noite':'Sei gegrüßt, o Königin','Terço de hoje':'Rosenkranz heute','Bíblia Sagrada':'Die Bibel',
'Ler o Evangelho completo':'Das ganze Evangelium lesen','Fechar':'Schließen','Todas as leituras da Missa':'Alle Lesungen der Messe','Carregando…':'Wird geladen…','Não consegui carregar o Evangelho agora. Verifique a internet.':'Das Evangelium konnte nicht geladen werden. Bitte prüfe deine Internetverbindung.',
'Santo do dia':'Heilige des Tages','No calendário de hoje':'Im heutigen Kalender','Rezar conta por conta':'Perle für Perle beten','Continuar de onde parou':'Weiterlesen, wo du aufgehört hast',
'Estudar':'Studieren','Liturgia':'Liturgie','os 73 livros':'alle 73 Bücher','as do dia a dia':'für jeden Tag','conta por conta':'Perle für Perle','todas as leituras da Missa':'alle Lesungen der Messe',
'O resto da biblioteca ainda está em português.':'Der übrige Teil der Bibliothek ist noch auf Portugiesisch.','Abrir em português':'Auf Portugiesisch öffnen',
/* leituras */
'verde':'grün','roxo':'violett','branco':'weiß','vermelho':'rot','rosa':'rosa','preto':'schwarz',
'Carregando o Evangelho…':'Evangelium wird geladen…','‹ Dia anterior':'‹ Vorheriger Tag','Dia seguinte ›':'Nächster Tag ›','Escolher data':'Datum wählen','Primeira leitura':'Erste Lesung','Salmo responsorial':'Antwortpsalm','Segunda leitura':'Zweite Lesung','Evangelho':'Evangelium',
'Texto da Bíblia Figueiredo (tradução católica do séc. XVIII). Na Missa, o texto lido é o do Lecionário da CNBB, com outra tradução. As leituras seguem o calendário litúrgico do Brasil.':'Text der Arndt-Bibel von 1914, einer katholischen Übersetzung. In der Messe wird die Einheitsübersetzung gelesen. Die Lesungen folgen dem Kalender für das deutsche Sprachgebiet.',
'Não consegui carregar o texto agora. Verifique a internet.':'Der Text konnte nicht geladen werden. Bitte prüfe deine Internetverbindung.',
/* Bíblia */
'Os 73 livros, na tradução católica do Padre Antônio Pereira de Figueiredo':'Alle 73 Bücher in der katholischen Übersetzung von Augustin Arndt SJ (1914)','Ir para':'Gehe zu','Jo 3,16':'Joh 3,16','Ir':'Los','Letra':'Schrift','Capítulo':'Kapitel',
'Os Salmos seguem a numeração da Vulgata: o Salmo 23 de muitas Bíblias atuais é o Salmo 22 aqui. Ao digitar Sl 23, eu levo você ao salmo certo.':'Die Psalmen folgen der Zählung der Vulgata: Psalm 23 der meisten heutigen Bibeln ist hier Psalm 22. Wenn du Ps 23 eingibst, kommst du zum richtigen Psalm.',
'Não reconheci essa referência. Exemplos: Jo 3,16, Gn 1 ou Sl 22':'Diese Stelle wurde nicht erkannt. Beispiele: Joh 3,16, Gen 1 oder Ps 23',
'Antigo Testamento':'Altes Testament','Novo Testamento':'Neues Testament','Não consegui carregar este capítulo. Verifique a internet.':'Dieses Kapitel konnte nicht geladen werden. Bitte prüfe deine Internetverbindung.',
/* terço */
'Sinal da Cruz':'Kreuzzeichen','Segure a cruz do terço.':'Nimm das Kreuz des Rosenkranzes in die Hand.','Creio':'Glaubensbekenntnis','Ainda na cruz.':'Noch am Kreuz.','Pai-Nosso':'Vaterunser','Na primeira conta grande.':'An der ersten großen Perle.','Três Ave-Marias':'Drei Gegrüßet seist du, Maria','Nas três contas pequenas, pedindo mais fé, esperança e caridade.':'An den drei kleinen Perlen, mit der Bitte um Glaube, Hoffnung und Liebe.','Glória ao Pai':'Ehre sei dem Vater','Na conta grande.':'An der großen Perle.','Dez Ave-Marias':'Zehn Gegrüßet seist du, Maria','Ó meu Jesus':'Fatima-Gebet','A oração que Nossa Senhora ensinou em Fátima.':'Das Gebet, das die Muttergottes in Fatima gelehrt hat.','Final':'Abschluss','Salve-Rainha':'Sei gegrüßt, o Königin',
'Leitura: ':'Lesung: ','Para meditar':'Zur Betrachtung','Carregando a passagem…':'Bibelstelle wird geladen…','Não consegui carregar a passagem agora. Verifique a internet.':'Die Bibelstelle konnte nicht geladen werden. Bitte prüfe deine Internetverbindung.','de 50 Ave-Marias':'von 50 Ave Maria','Dezena completa':'Gesätz vollendet','‹ Voltar':'‹ Zurück','Próximo ›':'Weiter ›','Pular para o próximo ›':'Weiter zum nächsten ›','Terço concluído. Amém!':'Rosenkranz beendet. Amen!',
'Abertura':'Eröffnung','Encerramento':'Abschluss','Um Pai-Nosso, dez Ave-Marias, Glória ao Pai e Ó meu Jesus.':'Ein Vaterunser, zehn Gegrüßet seist du, Maria, das Ehre sei dem Vater und das Fatima-Gebet.','Rezar passo a passo':'Schritt für Schritt beten','Ver os cinco mistérios':'Die fünf Geheimnisse ansehen',
'Passagens da Bíblia Figueiredo. Orações tradicionais da Igreja no Brasil.':'Bibelstellen aus der Arndt-Bibel (1914). Gebete nach dem Kompendium des Katechismus der Katholischen Kirche.',
'Gozosos':'Freudenreich','Dolorosos':'Schmerzhaft','Gloriosos':'Glorreich','Luminosos':'Lichtreich','Mistérios gozosos':'Die freudenreichen Geheimnisse','Mistérios dolorosos':'Die schmerzhaften Geheimnisse','Mistérios gloriosos':'Die glorreichen Geheimnisse','Mistérios luminosos':'Die lichtreichen Geheimnisse',
/* orações */
'As orações do dia a dia, o terço e o Terço da Misericórdia':'Gebete für jeden Tag, der Rosenkranz und der Barmherzigkeitsrosenkranz','Mistérios do terço: ':'Geheimnisse des Rosenkranzes: ','. Ao meio-dia: ':'. Am Mittag: ','Regina Caeli (Tempo Pascal)':'Regina caeli (Osterzeit)',
'Procurar oração, por exemplo: São José':'Gebet suchen, zum Beispiel: Engel','Procurar oração':'Gebet suchen','Nenhuma oração com essa palavra. Tente outra, como “Maria” ou “noite”.':'Kein Gebet mit diesem Wort. Versuche ein anderes, etwa „Maria“ oder „Engel“.','Grupos de orações':'Gebetsgruppen','Misericórdia':'Barmherzigkeit',
'O Santo Terço':'Der Rosenkranz','Rezar o terço de hoje passo a passo':'Den heutigen Rosenkranz Schritt für Schritt beten','Como rezar':'So betet man','Terço da Divina Misericórdia':'Rosenkranz zur Göttlichen Barmherzigkeit',
'Orações tradicionais da Igreja. Os textos marcados como explicação são do Tolle Lege.':'Gebete nach dem Kompendium des Katechismus und nach Veröffentlichungen des Bistums Mainz. Die kurzen Hinweise stammen von Tolle Lege.'};
const MI={gozoso:'freudenreiches',doloroso:'schmerzhaftes',glorioso:'glorreiches',luminoso:'lichtreiches'};
const P=(E,r)=>[
 [/^Segundo São \S+, (.+)$/,(m,a)=>r(a)],[/^Evangelho: (.+)$/,(m,a)=>'Evangelium: '+r(a)],
 [/^(.+), ano ([ABC])(?:, ano (I+) nos dias de semana)?$/,(m,a,b,c)=>a+', Lesejahr '+b+(c?', an Wochentagen Jahr '+c:'')],
 [/^Também hoje: (.+)$/,(m,a)=>'Heute auch: '+a],[/^Letra (\d+%)$/,(m,a)=>'Schrift '+a.replace('%',' %')],[/^Continuar: (.+)$/,(m,a)=>'Weiterlesen: '+a],
 [/^(\d+) livros$/,(m,a)=>a+' Bücher'],[/^Capítulos de (.+)$/,(m,a)=>'Kapitel: '+a],[/^(.+): escolha o capítulo$/,(m,a)=>a+': Kapitel wählen'],
 [/^Capítulo (\d+)$/,(m,a)=>'Kapitel '+a],[/^‹ Cap\. (\d+)$/,(m,a)=>'‹ Kap. '+a],[/^Cap\. (\d+) ›$/,(m,a)=>'Kap. '+a+' ›'],[/^(.+), com a numeração da Vulgata$/,(m,a)=>a+', Zählung der Vulgata'],
 [/^([1-5])º mistério (\w+)$/,(m,a,b)=>a+'. '+MI[b]+' Geheimnis'],[/^Pensando no mistério: .+$/,()=>'An den zehn kleinen Perlen, in Gedanken beim Geheimnis.'],
 [/^Rezei uma Ave-Maria \((\d+) de (\d+)\)$/,(m,a,b)=>'Ein Ave Maria gebetet ('+a+' von '+b+')'],[/^Passo (\d+) de (\d+)$/,(m,a,b)=>'Schritt '+a+' von '+b],
 [/^Rezados na (.+?)(, os de hoje)?$/,(m,a,b)=>'Am '+a+(b?', die Geheimnisse von heute':'')],[/^(.+) \(hoje\)$/,(m,a)=>(E[a]||a)+' (heute)']];
const MES=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],DIA=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
window.AC_NUCLEO({E,P,
 apelidos:{psalm:'PSA',psalmen:'PSA',ps:'PSA',mk:'MRK',markus:'MRK',lukas:'LUK',matthäus:'MAT',jn:'JHN',apk:'REV',sirach:'SIR',jesussirach:'SIR',hoheslied:'SNG',prediger:'ECC',sprüche:'PRO','1mose':'GEN','2mose':'EXO','3mose':'LEV','4mose':'NUM','5mose':'DEU',röm:'ROM',jesaja:'ISA',jes:'ISA',hiob:'JOB',ijob:'JOB'},
 escreveRef:(b,x,cf)=>(cf?'vgl. ':'')+(b.c==='PSA'?'Psalm':b.n)+' '+x.replace(/(\d+)-(\d+)/g,'$1–$2').replace(/–(\d+),/g,' – $1,'),
 idioma:{lang:'de',paginas:['index.html','evangelho.html','biblia.html','terco.html','oracoes.html'],hora:{manha:'santo-anjo',noite:'salve-rainha'},
 leituraOficial:d=>['Lesungen des Tages bei Vatican News','https://www.vaticannews.va/de/tagesevangelium-und-tagesliturgie/'+d.replace(/-/g,'/')+'.html'],
 dataLonga:d=>DIA[d.getDay()]+', '+d.getDate()+'. '+MES[d.getMonth()]+' '+d.getFullYear()}});
})();
