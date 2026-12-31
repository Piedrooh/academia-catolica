/* Tolle Lege em chinês simplificado. Carregar depois de nucleo.js e antes de comum.js.
   Não há Bíblia católica livre em texto: as leituras mostram a referência e o link do texto usado pela Igreja. */
(function(){'use strict';
const E={
/* Missa e exame de consciência */
'Missa':'弥撒','Santa Missa':'弥撒圣祭','A Santa Missa':'弥撒圣祭','cada parte, na forma atual e na tradicional':'每一部分，现行形式和传统形式','Parte por parte':'逐步讲解','O que fazer:':'怎样参与：','Texto em latim e tradução':'拉丁文与译文','Texto da oração':'祷文全文','Diferenças entre as duas formas':'两种形式的不同','Glossário':'词汇表','Explicações do Tolle Lege. Respostas do povo conforme o Missal Romano em uso no Brasil; textos latinos do Missal de 1962.':'讲解由 Tolle Lege 编写。信友应答依照中国各堂区常用的弥撒经文；拉丁文取自1962年弥撒经书。','Exame para a confissão':'良心省察','Exame de consciência':'良心省察','para a confissão':'准备办告解','Um roteiro para se preparar para a confissão, pelos mandamentos':'依照十诫准备办告解','Privado':'隐私','Nada do que você marcar aqui é guardado, nem neste aparelho. Ao sair da página, as marcações somem.':'你在这里勾选的内容不会保存，连这台设备上也不会留下记录。离开页面后，勾选就会消失。','Como se confessar':'怎样办告解','Ato de contrição':'痛悔经','Exame':'省察','O que você marcou':'你勾选的内容','Nada disso é salvo. Ao fechar ou recarregar a página, tudo some.':'这些都不会保存。关闭或重新加载页面后，全部消失。','Perguntas escritas pelo Tolle Lege a partir dos mandamentos, como o Catecismo os explica.':'问题由 Tolle Lege 依照《天主教教理》对十诫的讲解编写。',
'Biblioteca Católica':'天主教图书馆','Abrir menu':'打开菜单','Fechar menu':'关闭菜单','Menu':'菜单','Início':'首页','Estudo':'学习','Escritura':'圣经','Bíblia':'圣经','Evangelho do dia':'每日福音','Oração':'祈祷','Orações':'经文','Terço':'玫瑰经','Santo Terço':'玫瑰经','Leituras':'读经','Rezar':'玫瑰经','Mais':'更多','Atalhos':'快捷方式','Caminho':'路径','Idioma':'语言','Voltar':'返回',
'Mudar para o modo claro':'切换到浅色模式','Mudar para o modo escuro':'切换到深色模式','Leitura: tamanho da letra e tela limpa':'阅读：字体大小和简洁页面','Leitura':'阅读','Tamanho da letra':'字体大小','Diminuir a letra':'缩小字体','Aumentar a letra':'放大字体','Tela limpa para ler':'简洁阅读页面','Sair da tela limpa':'退出简洁页面','Tentar de novo':'再试一次','Entendi':'知道了',
'Hoje':'今天','Leituras do dia':'今日读经','Angelus':'三钟经','Regina Caeli':'天皇后喜乐经','Oração da manhã':'向护守天使诵','Terço da Misericórdia':'慈悲串经','Oração da noite':'又圣母经','Terço de hoje':'今日玫瑰经','Fechar':'关闭','Todas as leituras da Missa':'弥撒全部读经','Carregando…':'加载中……',
'Ler o Evangelho de hoje':'阅读今天的福音','Ler o Evangelho deste dia':'阅读这一天的福音','O texto abre no site Evangelizo, com a tradução usada pela Igreja.':'经文在 Evangelizo 网站打开，使用思高圣经译本。',
'Santo do dia':'今日圣人','No calendário de hoje':'今天的礼仪日历','Rezar conta por conta':'一颗一颗地念','Continuar de onde parou':'继续上次的阅读','Estudar':'学习','Liturgia':'礼仪','as do dia a dia':'日常经文','conta por conta':'一颗一颗地念','todas as leituras da Missa':'弥撒全部读经',
'O resto da biblioteca ainda está em português.':'图书馆的其他部分目前只有葡萄牙文。','Abrir em português':'打开葡萄牙文版',
'verde':'绿色','roxo':'紫色','branco':'白色','vermelho':'红色','rosa':'玫瑰色','preto':'黑色','‹ Dia anterior':'‹ 前一天','Dia seguinte ›':'后一天 ›','Escolher data':'选择日期','Primeira leitura':'读经一','Salmo responsorial':'答唱咏','Segunda leitura':'读经二','Evangelho':'福音',
'As leituras seguem o calendário litúrgico.':'读经依照香港教区的礼仪日历。',
'Letra':'字体',
'Sinal da Cruz':'圣号经','Segure a cruz do terço.':'拿着念珠的十字架。','Creio':'宗徒信经','Ainda na cruz.':'仍然拿着十字架。','Pai-Nosso':'天主经','Na primeira conta grande.':'在第一颗大珠上。','Três Ave-Marias':'三遍圣母经','Nas três contas pequenas, pedindo mais fé, esperança e caridade.':'在三颗小珠上，祈求信德、望德和爱德。','Glória ao Pai':'圣三光荣颂','Na conta grande.':'在大珠上。','Dez Ave-Marias':'十遍圣母经','Ó meu Jesus':'花地玛祷词','A oração que Nossa Senhora ensinou em Fátima.':'圣母在花地玛教导的祷词。','Final':'结束','Salve-Rainha':'又圣母经',
'Leitura: ':'圣经：','Para meditar':'默想','de 50 Ave-Marias':'共五十遍圣母经','Dezena completa':'这一端念完了','‹ Voltar':'‹ 返回','Próximo ›':'下一步 ›','Pular para o próximo ›':'跳到下一步 ›','Terço concluído. Amém!':'玫瑰经念完了。阿们！',
'Abertura':'开始','Encerramento':'结束','Um Pai-Nosso, dez Ave-Marias, Glória ao Pai e Ó meu Jesus.':'一遍天主经、十遍圣母经、圣三光荣颂和花地玛祷词。','Rezar passo a passo':'一步一步地念','Ver os cinco mistérios':'查看五端奥迹',
'Orações tradicionais da Igreja no Brasil.':'经文来自梵蒂冈新闻网和香港的堂区。',
'Gozosos':'欢喜','Dolorosos':'痛苦','Gloriosos':'荣福','Luminosos':'光明','Mistérios gozosos':'欢喜五端','Mistérios dolorosos':'痛苦五端','Mistérios gloriosos':'荣福五端','Mistérios luminosos':'光明五端',
'As orações do dia a dia, o terço e o Terço da Misericórdia':'日常经文、玫瑰经和慈悲串经','Mistérios do terço: ':'玫瑰经奥迹：','. Ao meio-dia: ':'。中午：','.':'。','Regina Caeli (Tempo Pascal)':'天皇后喜乐经（复活期）',
'Procurar oração, por exemplo: São José':'查找经文，例如：天使','Procurar oração':'查找经文','Nenhuma oração com essa palavra. Tente outra, como “Maria” ou “noite”.':'没有找到。请试试别的词，例如“圣母”或“天使”。','Grupos de orações':'经文分类','Misericórdia':'慈悲串经',
'O Santo Terço':'玫瑰经','Rezar o terço de hoje passo a passo':'一步一步地念今天的玫瑰经','Como rezar':'怎样念','Terço da Divina Misericórdia':'慈悲串经',
'Orações tradicionais da Igreja. Os textos marcados como explicação são do Tolle Lege.':'经文来自梵蒂冈新闻网、香港的堂区和圣母军。简短的说明由 Tolle Lege 编写。'};
const C=['','一','二','三','四','五'],MI={gozoso:'欢喜',doloroso:'痛苦',glorioso:'荣福',luminoso:'光明'};
const P=(E,r)=>[
 [/^Segundo São \S+, (.+)$/,(m,a)=>r(a)],[/^Evangelho: (.+)$/,(m,a)=>'福音：'+r(a)],
 [/^(.+), ano ([ABC])(?:, ano (I+) nos dias de semana)?$/,(m,a,b,c)=>a.replace(/, /g,'，')+'，'+({A:'甲',B:'乙',C:'丙'})[b]+'年'+(c?'，平日读经'+(c==='I'?'单':'双')+'数年':'')],
 [/^Também hoje: (.+)$/,(m,a)=>'今天也纪念：'+a.replace(/; /g,'；')],[/^Letra (\d+%)$/,(m,a)=>'字体 '+a],
 [/^([1-5])º mistério (\w+)$/,(m,a,b)=>MI[b]+'第'+C[a]+'端'],[/^Pensando no mistério: .+$/,()=>'在十颗小珠上，同时默想奥迹。'],
 [/^Rezei uma Ave-Maria \((\d+) de (\d+)\)$/,(m,a,b)=>'念了一遍圣母经（'+a+'/'+b+'）'],[/^Passo (\d+) de (\d+)$/,(m,a,b)=>'第 '+a+' 步，共 '+b+' 步'],
 [/^Rezados na (.+?)(, os de hoje)?$/,(m,a,b)=>a+'诵念'+(b?'，今天的奥迹':'')],[/^(.+) \(hoje\)$/,(m,a)=>(E[a]||a)+'（今天）'],[/^[^A-Za-z]+, [^A-Za-z]+$/,m=>m.replace(/, /g,'，')]];
window.AC_NUCLEO({E,P,escreveRef:(b,x,cf)=>(cf?'参阅':'')+b.n+' '+x.split(';').map(p=>p.trim().replace(/(\d+)(\(\d+\))?,/g,(y,c)=>c+':').replace(/\./g,',').replace(/–/g,'—')).join('；'),
 idioma:{lang:'zh',paginas:['index.html','evangelho.html','terco.html','oracoes.html','missa.html','exame.html'],hora:{manha:'santo-anjo',noite:'salve-rainha'},
 leituraOficial:d=>['在 Evangelizo 阅读这一天的读经','https://alingilalyawmi.org/CN/gospel/'+d],
 dataLonga:d=>d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日 星期'+'日一二三四五六'[d.getDay()]}});
})();
