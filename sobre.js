(function(){'use strict';
const {h,topo,ORN}=window.AC, app=document.getElementById('app');
const sec=(t,...k)=>h('section',{class:'card texto-pagina'},h('h2',null,t),...k);
const p=t=>h('p',null,t);
const a=(u,t)=>h('a',{href:u,target:'_blank',rel:'noopener'},t);
window.AC.montar(app,topo(),
  h('nav',{class:'migalha','aria-label':'Caminho'},h('a',{href:'index.html'},'Início'),' › Sobre e créditos'),
  h('h1',null,'Sobre e créditos'),
  h('p',{class:'sub'},'O que é o Tolle Lege, de onde vem cada texto e como usar o site'),
  sec('O que é',
    p('O Tolle Lege é uma biblioteca católica para estudar e rezar: o Catecismo em aulas, a Bíblia, o Evangelho do dia, o Terço, as orações, os santos e a liturgia. O nome vem das palavras que levaram Santo Agostinho a abrir a Bíblia: «Toma e lê» (Confissões, livro VIII).'),
    p('O site é gratuito, não pede cadastro e funciona sem internet depois da primeira visita.')),
  sec('Uso do site',
    p('Você pode usar o Tolle Lege livremente para estudo, oração e catequese, em casa, em grupos ou na paróquia.'),
    p('Os guias de estudo, resumos e explicações foram escritos para o Tolle Lege como apoio. Eles não substituem os textos oficiais da Igreja nem a orientação de um sacerdote ou catequista. Em caso de dúvida, vale sempre o texto oficial.'),
    p('Os links para o site da Santa Sé e de outras instituições levam a páginas que seguem as regras desses sites.')),
  sec('Textos e fontes',
    h('ul',{class:'leituras'},
      h('li',null,h('b',null,'Catecismo e documentos'),'Textos oficiais da Santa Sé, abertos no próprio site (',a('https://www.vatican.va','vatican.va'),'). © Libreria Editrice Vaticana. O Tolle Lege não copia esses textos.'),
      h('li',null,h('b',null,'Bíblia'),window.BIBLIA_CREDITO||'Bíblia Figueiredo, licença CC BY 4.0.',' ',a('https://tomaele.com.br','tomaele.com.br')),
      h('li',null,h('b',null,'Calendário litúrgico'),'Calculado no próprio site, com dados do projeto Liturgical Calendar API, licença Apache 2.0.'),
      h('li',null,h('b',null,'Orações'),'Orações tradicionais da Igreja no Brasil.'),
      h('li',null,h('b',null,'Letras'),'Cinzel, EB Garamond e Cormorant Garamond, licença SIL Open Font License.'),
      h('li',null,h('b',null,'Ícones'),'Christicons (',a('https://christicons.com','christicons.com'),').'))),
  h('span',{html:ORN}));
})();
