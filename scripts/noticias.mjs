// Lê o RSS em português do Vatican News e grava data/noticias.json (títulos, resumo curto, data e link).
import {writeFileSync,readFileSync} from 'node:fs';
const FEED='https://www.vaticannews.va/pt.rss.xml';
const r=await fetch(FEED,{headers:{'user-agent':'TolleLege-noticias/1.0'}});
if(!r.ok){console.error('RSS',r.status);process.exit(0);}
const xml=await r.text();
const ent=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n)).replace(/&amp;/g,'&');
const tag=(it,t)=>{const m=it.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>'));if(!m)return '';return m[1].replace(/^<!\[CDATA\[|\]\]>$/g,'').trim();};
const limpar=s=>ent(ent(s).replace(/<[^>]+>/g,' ')).replace(/Leia tudo\s*$/i,'').replace(/\s+/g,' ').trim();
const itens=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m=>{const it=m[1];
  const l=ent(tag(it,'link'));
  if(!/^https:\/\/www\.vaticannews\.va\/pt\//.test(l)) return null;
  const s=(l.match(/\/pt\/([a-z-]+)\//)||[])[1]||'';
  let d=limpar(tag(it,'description')); if(d.length>280) d=d.slice(0,277).replace(/\s\S*$/,'')+'…';
  const data=new Date(tag(it,'pubDate')); return {t:limpar(tag(it,'title')),d,l,s,data:isNaN(data)?null:data.toISOString()};}).filter(Boolean).slice(0,50);
if(!itens.length){console.error('RSS sem itens');process.exit(0);}
let antes=null; try{antes=JSON.parse(readFileSync('data/noticias.json','utf8'));}catch(e){}
if(antes&&JSON.stringify(antes.itens)===JSON.stringify(itens)){console.log('sem novidade');process.exit(0);}
writeFileSync('data/noticias.json',JSON.stringify({fonte:'Vatican News (português)',atualizado:new Date().toISOString(),itens},null,0));
console.log('itens',itens.length);
