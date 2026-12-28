(function(){'use strict';
const {h,topo,iso,deIso,bolinha,montar,MESES,CORES}=window.AC, app=document.getElementById('app');
const q=new URLSearchParams(location.search), hoje=new Date();
const ym=(q.get('m')||'').split('-').map(Number); const okM=ym[1]>=1&&ym[1]<=12&&ym[0]>=1600&&ym[0]<=2400; const Y=okM?ym[0]:hoje.getFullYear(), M=okM?ym[1]:hoje.getMonth()+1;
const dias=window.LITURGIA.mes(Y,M), T=window.LITURGIA.dia(hoje);
const mesLink=(y,m)=>{if(m<1){y--;m=12;} if(m>12){y++;m=1;} return 'liturgia.html?m='+y+'-'+String(m).padStart(2,'0');};
const primeiro=new Date(Y,M-1,1).getDay();
const TEMPOS=[
 ['Advento','roxo','As quatro semanas antes do Natal. Tempo de espera e preparação para a vinda de Cristo, no Natal e no fim dos tempos. No 3º domingo (Gaudete) pode-se usar o rosa.'],
 ['Natal','branco','Do Natal ao Batismo do Senhor. Celebra o nascimento de Jesus e a sua manifestação: Sagrada Família, Maria Mãe de Deus, Epifania.'],
 ['Tempo Comum','verde','As semanas entre o Natal e a Quaresma e entre Pentecostes e o Advento, 33 ou 34 ao todo. Acompanha a vida pública e os ensinamentos de Jesus.'],
 ['Quaresma','roxo','Quarenta dias de oração, jejum e caridade, da Quarta-feira de Cinzas até a Quinta-feira Santa. No 4º domingo (Laetare) pode-se usar o rosa.'],
 ['Tríduo Pascal','branco e vermelho','Da Missa da Ceia do Senhor na Quinta-feira Santa à tarde até o Domingo de Páscoa: o centro de todo o ano litúrgico.'],
 ['Tempo Pascal','branco','Cinquenta dias de alegria, do Domingo de Páscoa a Pentecostes, celebrados como um único grande domingo.']];
const CORTXT=[['branco','Festa e alegria: Natal, Páscoa, Nossa Senhora, santos que não foram mártires.'],['vermelho','Espírito Santo, Paixão e mártires: Pentecostes, Sexta-feira Santa, apóstolos.'],['verde','Esperança e crescimento: Tempo Comum.'],['roxo','Penitência e espera: Advento, Quaresma, Missas pelos falecidos.'],['rosa','Alegria no meio da espera: 3º domingo do Advento e 4º da Quaresma.'],['preto','Luto, ainda permitido nas Missas pelos falecidos.']];
const GRAUS=[['Solenidade','O grau mais alto: Páscoa, Natal, Pentecostes, Imaculada Conceição, Aparecida...'],['Festa','Celebra um mistério do Senhor, de Nossa Senhora ou um santo importante, como os apóstolos.'],['Memória','Lembrança obrigatória de um santo nos dias de semana.'],['Memória facultativa','O padre pode escolher celebrar o santo ou o dia de semana.']];
const SACR=[['Batismo','cic12','Primeiro sacramento: perdoa o pecado original e todos os pecados, faz de nós filhos de Deus e membros da Igreja. Recebido uma só vez.'],
 ['Confirmação (Crisma)','cic12','Fortalece com os dons do Espírito Santo para testemunhar a fé. Completa a graça do Batismo e também é recebida uma só vez.'],
 ['Eucaristia','cic12','O próprio Cristo, Corpo, Sangue, alma e divindade, sob as aparências do pão e do vinho. Fonte e cume da vida cristã.'],
 ['Penitência (Confissão)','cic13','Perdoa os pecados cometidos depois do Batismo. Pede exame de consciência, arrependimento, confissão ao padre, absolvição e penitência.'],
 ['Unção dos Enfermos','cic13','Dá força, paz e coragem aos doentes graves e idosos, une o sofrimento à Paixão de Cristo e pode perdoar os pecados.'],
 ['Ordem','cic14','Consagra bispos, padres e diáconos para o serviço da Igreja, em nome de Cristo, cabeça e pastor.'],
 ['Matrimônio','cic14','União de um homem e uma mulher, para toda a vida, aberta aos filhos, sinal do amor de Cristo pela Igreja.']];
montar(app,topo([['Início','index.html'],['Liturgia']]),
  h('h1',null,'Liturgia'),
  h('p',{class:'sub'},'O ano litúrgico da Igreja no Brasil, dia a dia'),
  h('div',{class:'card hoje'},h('div',null,h('div',{class:'secnome',style:'margin-top:0'},'Hoje'),
    h('div',{class:'data'},bolinha(T.cor),T.celebracao.nome),
    h('p',null,T.tempoNome+', cor '+T.corNome.toLowerCase()+', ano '+T.ciclo+'. ',h('a',{href:'evangelho.html'},'Evangelho: '+T.leituras.evangelho)))),
  h('section',{class:'parte'},h('header',null,h('h2',null,MESES[M-1].replace(/^./,c=>c.toUpperCase())+' de '+Y)),
    h('div',{class:'dianav'},h('a',{class:'btn leve',href:mesLink(Y,M-1)},'‹ Mês anterior'),h('a',{class:'btn leve',href:mesLink(Y,M+1)},'Próximo mês ›'),h('a',{href:'liturgia.html'},'Mês atual')),
    h('div',{class:'cal'},['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=>h('div',{class:'cab'},d)),
      Array.from({length:primeiro},()=>h('div')),
      dias.map((d,i)=>h('a',{href:'evangelho.html?d='+d.iso,class:(d.iso===iso(hoje)?'hoje ':'')+(d.celebracao.grau>=4?'sol':''),style:'border-top-color:'+CORES[d.cor],title:d.celebracao.nome},
        h('b',null,i+1),' ',d.celebracao.grau>=2||d.domingo?d.celebracao.nome:(d.facultativas[0]?d.facultativas[0].nome:''))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Os tempos litúrgicos')),
    h('div',{class:'grade'},TEMPOS.map(t=>h('div',{class:'card'},h('h3',null,t[0]),h('p',{class:'aviso',style:'margin-top:0'},'Cor: '+t[1]),h('p',{style:'margin:8px 0 0'},t[2]))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'As cores')),
    h('div',{class:'card'},h('ul',{class:'leituras'},CORTXT.map(c=>h('li',null,bolinha(c[0]),h('b',{style:'min-width:90px'},c[0][0].toUpperCase()+c[0].slice(1)),c[1]))))),
  h('section',{class:'parte'},h('header',null,h('h2',null,'Os graus das celebrações')),
    h('div',{class:'card'},h('ul',{class:'leituras'},GRAUS.map(g=>h('li',null,h('b',null,g[0]),g[1]))))),
  h('section',{class:'parte',id:'sacramentos'},h('header',null,h('h2',null,'Os sete sacramentos'),h('span',null,'sinais eficazes da graça, instituídos por Cristo')),
    h('div',{class:'grade'},SACR.map(s=>h('div',{class:'card'},h('h3',null,s[0]),h('p',{style:'margin:8px 0 12px'},s[2]),h('a',{href:'aula.html?a='+s[1]},'Estudar no Catecismo'))))),
  h('p',{class:'fonte'},'Calendário litúrgico do Brasil calculado pelo Tolle Lege. '+window.LITURGIA.credito));
})();
