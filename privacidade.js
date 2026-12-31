(function(){'use strict';
const {h,topo,ORN}=window.AC, app=document.getElementById('app');
const sec=(t,...k)=>h('section',{class:'card texto-pagina'},h('h2',null,t),...k);
const p=t=>h('p',null,t);
const limpar=h('button',{class:'btn leve',onclick:()=>{
  if(!confirm('Apagar deste aparelho o progresso, as anotações, o aniversário, a escolha de modo e o arquivo do Catecismo?')) return;
  try{ Object.keys(localStorage).filter(k=>k.startsWith('ac-')).forEach(k=>localStorage.removeItem(k)); }catch(e){}
  try{ indexedDB.deleteDatabase('academia-catolica'); }catch(e){}
  limpar.textContent='Dados apagados deste aparelho'; limpar.disabled=true;
}},'Apagar meus dados deste aparelho');
window.AC.montar(app,topo(),
  h('nav',{class:'migalha','aria-label':'Caminho'},h('a',{href:'index.html'},'Início'),' › Privacidade'),
  h('h1',null,'Privacidade'),
  h('p',{class:'sub'},'Em resumo: o Tolle Lege não coleta nenhum dado seu'),
  sec('O que fica no seu aparelho',
    p('Algumas escolhas ficam guardadas só no seu navegador, para o site lembrar delas na próxima visita:'),
    h('ul',null,
      h('li',null,'as aulas do Catecismo que você marcou como estudadas e as suas anotações;'),
      h('li',null,'a data de aniversário que você digitou para ver o seu santo;'),
      h('li',null,'o modo claro ou escuro e outras preferências de leitura;'),
      h('li',null,'se você já viu o convite para instalar o app;'),
      h('li',null,'o arquivo do Catecismo, se você abriu um nas aulas.')),
    p('Nada disso sai do aparelho: não é enviado ao Tolle Lege nem a ninguém. Se você limpar os dados do navegador, ou usar o botão abaixo, tudo isso é apagado.'),
    h('p',null,limpar)),
  sec('O que o site não faz',
    p('Não pede cadastro, não usa cookies, não tem estatísticas de visita, anúncios nem rastreadores, e não carrega nada de outros sites.')),
  sec('Hospedagem e links',
    p('O site fica hospedado no GitHub Pages. Como todo servidor, o GitHub pode registrar dados técnicos das visitas, como o endereço IP, conforme a política de privacidade dele.'),
    p('Os links para o site da Santa Sé e de outras instituições abrem páginas que seguem as próprias regras de privacidade.')),
  h('span',{html:ORN}));
})();
