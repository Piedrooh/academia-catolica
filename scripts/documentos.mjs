// Lê as listas de documentos dos papas no site da Santa Sé (vatican.va) e grava data/documentos.json.
// Cada item: papa, tipo, título como o site mostra, data, link (português quando há) e a língua do link.
import {writeFileSync} from 'node:fs';
const B='https://www.vatican.va/content/';
const MOD=[['leo-xiv','Leão XIV'],['francesco','Francisco'],['benedict-xvi','Bento XVI'],['john-paul-ii','São João Paulo II'],['john-paul-i','João Paulo I'],['paul-vi','São Paulo VI'],['john-xxiii','São João XXIII'],['pius-xii','Pio XII'],['pius-xi','Pio XI'],['benedict-xv','Bento XV'],['pius-x','São Pio X'],['leo-xiii','Leão XIII']];
const ANT=[['pius-ix','Pio IX'],['gregorius-xvi','Gregório XVI'],['pius-viii','Pio VIII'],['leo-xii','Leão XII'],['pius-vii','Pio VII'],['pius-vi','Pio VI'],['clemens-xiv','Clemente XIV'],['clemens-xiii','Clemente XIII'],['benedictus-xiv','Bento XIV'],['eugenius-iv','Eugênio IV'],['clemens-vi','Clemente VI'],['benedictus-xii','Bento XII'],['urbanus-iv','Urbano IV'],['innocentius-iv','Inocêncio IV'],['gregorius-ix','Gregório IX']];
const TIPOS=[['encyclicals','Encíclica'],['apost_exhortations','Exortação apostólica'],['apost_constitutions','Constituição apostólica'],['bulls','Bula'],['apost_letters','Carta apostólica'],['motu_proprio','Motu proprio']];
const LING=['pt','en','es','it','fr','de','la'], NOME={pt:'português',en:'inglês',es:'espanhol',it:'italiano',fr:'francês',de:'alemão',la:'latim'};
const PREF=[[/^(enciclica|encyclica|epistola-encyclica|lettera-enciclica)/,'Encíclica'],[/^(bolla|bulla)/,'Bula'],[/^breve/,'Breve'],[/^(constitutio|costituzione)/,'Constituição'],[/^(litterae-apostolicae|lettera-apostolica)/,'Carta apostólica'],[/^(allocuzione|allocutio)/,'Alocução'],[/^(epistola|epistula|lettera)/,'Carta'],[/^motu-proprio/,'Motu proprio'],[/^decret/,'Decreto']];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function pegar(u){for(let t=0;t<3;t++){try{const r=await fetch(u,{headers:{'user-agent':'TolleLege-documentos/1.0'}}); if(r.status===404) return null; if(r.ok) return await r.text();}catch(e){} await sleep(2000);} return null;}
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n));
const txt=s=>ent(s.replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
function data8(slug){const m=slug.match(/(\d{8})/); if(!m) return null; const s=m[1]; const a=+s.slice(0,4), b=+s.slice(4,8);
  if(a>=1200&&a<=2100&&+s.slice(4,6)>=1&&+s.slice(4,6)<=12) return s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8);
  if(b>=1200&&b<=2100) return s.slice(4,8)+'-'+s.slice(2,4)+'-'+s.slice(0,2); return null;}
function ano(slug){const m=slug.match(/(1[2-9]\d\d|20\d\d)/); return m?m[1]:null;}
const links=(html,re)=>{const r=[]; for(const m of html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)){let h=m[1]; if(h.startsWith('/')) h='https://www.vatican.va'+h; h=h.replace(/^http:/,'https:').replace('//w2.','//www.'); const d=h.match(re); if(d) r.push({h,d,t:txt(m[2])});} return r;};
function juntar(docs,chave,l,h,t){const o=docs[chave]=docs[chave]||{links:{},titulos:{}}; if(!o.links[l]||h.endsWith('.html')) o.links[l]=h; if(t.length>3&&!/^(PDF|HTML|[A-Z]{2})$/.test(t)) o.titulos[l]=t;}
const out=[], log=[];
function fechar(docs,pn,tipoFn){let n=0; for(const [slug,o] of Object.entries(docs)){const l=LING.find(x=>o.links[x]); if(!l) continue;
  out.push({papa:pn,tipo:tipoFn(slug),titulo:o.titulos.pt||o.titulos[l]||Object.values(o.titulos)[0]||slug,data:data8(slug)||ano(slug),url:o.links[l],lingua:l==='pt'?null:NOME[l]}); n++;} return n;}
for(const [p,pn] of MOD) for(const [t,tn] of TIPOS){
  const vistos=new Set(), docs={}; const fila=[B+p+'/pt/'+t+'.index.html',B+p+'/pt/'+t+'.html'];
  const reDoc=new RegExp('^https://www\\.vatican\\.va/content/'+p+'/([a-z]{2})/'+t+'/(?:documents/)?(?:\\d{4}/)?(?:documents/)?([^/#?]+?)\\.(?:html|pdf)$');
  const rePag=new RegExp('^https://www\\.vatican\\.va/content/'+p+'/pt/'+t+'(?:\\.index)?(?:\\.\\d+)?\\.html$|^https://www\\.vatican\\.va/content/'+p+'/pt/'+t+'/\\d{4}(?:\\.index)?\\.html$');
  while(fila.length){const u=fila.shift(); if(vistos.has(u)) continue; vistos.add(u); const html=await pegar(u); await sleep(350); if(!html) continue;
    for(const x of links(html,reDoc)){const [,l,slug]=x.d; juntar(docs,slug.replace(/_(pt|en|es|it|fr|de|la)$/,''),l,x.h,x.t);}
    for(const x of links(html,rePag)) if(!vistos.has(x.h)) fila.push(x.h);}
  log.push(pn+' · '+tn+': '+fechar(docs,pn,()=>tn));}
for(const [p,pn] of ANT){
  const docs={}; const html=await pegar(B+p+'/pt.html'); await sleep(350); if(!html){log.push(pn+': sem página'); continue;}
  const reDoc=new RegExp('^https://www\\.vatican\\.va/content/'+p+'/([a-z]{2})/documents/([^/#?]+?)\\.(?:html|pdf)$');
  for(const x of links(html,reDoc)){const [,l,slug]=x.d; juntar(docs,slug,l,x.h,x.t);}
  log.push(pn+': '+fechar(docs,pn,slug=>{const s=slug.replace(/^\d{8}-/,''); const f=PREF.find(([r])=>r.test(s)); return f?f[1]:'Documento';}));}
out.sort((a,b)=>(b.data||'').localeCompare(a.data||''));
writeFileSync('data/documentos.json',JSON.stringify({fonte:'Site da Santa Sé (vatican.va)',lido:new Date().toISOString(),log,itens:out}));
console.log(log.join('\n')); console.log('total',out.length);
