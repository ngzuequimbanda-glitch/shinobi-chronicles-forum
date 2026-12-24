import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const original = await fs.readFile(path.join(root, 'src/forum-runtime.original.js'), 'utf8');
let source = original;
function replaceOnce(before, after) {
  if (source.split(before).length !== 2) throw Error('Trecho de origem mudou: ' + before.slice(0, 90));
  source = source.replace(before, after);
}
function replaceBetween(start, end, replacement) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error('Função de origem ausente: ' + start);
  source = source.slice(0, a) + replacement + source.slice(b);
}

// A publicação nunca carrega a história ou o inventário completo no post.
// W guarda o registro e confere o conteúdo por leitura antes de devolver R2.
replaceBetween('async function Ha(', 'function _a(', `async function Ha(raw){
 const sheet=q(raw), packed=await Xe(sheet), reference=await W('sheet',packed);
 return '[b]Ficha de '+sheet.name.replace(/[\\[\\]]/g,'').slice(0,200)+'[/b]\\nFicha completa disponível no painel interativo. Alterações dependem da equipe.\\n\\n[code]SC_FICHA_V1:'+reference+'[/code]';
}`);
replaceOnce('return i.length>24e3?W("update",i):i}', 'return W("update",i)}');
// O editor de rascunhos tem uma segunda cópia do transporte no pacote legado.
replaceBetween('async function prepareForumSheet(raw) {', 'async function readForumSheet(input) {', `async function prepareForumSheet(raw) {
 const s=cleanSheet(raw),packed=await compressRecord(s),reference=await storeForumRecord('sheet',packed);
 return '[b]Ficha de '+s.name.replace(/[\\[\\]]/g,'').slice(0,200)+'[/b]\\nFicha completa disponível no painel interativo. Alterações dependem da equipe.\\n\\n[code]SC_FICHA_V1:'+reference+'[/code]';
}
  `);
replaceOnce('packed.startsWith("H4sI")?packed:await packForumUpdate(r)', 'packed.startsWith("R2")?packed:await packForumUpdate(r)');

// Um pedido grande recebe resumo curto; o painel mantém a comparação integral.
replaceOnce('if(y(i)>6e4)throw Error(', 'if(y(i)>12e3)throw Error(');
replaceOnce('return y(n)<=6e4?n:', 'return y(n)<=12e3?n:');

// Leituras de exibição podem usar cache. Conferências de edição permanecem frescas.
replaceBetween('async function scFetchDocument(', 'async function scOfficialSheetSource(', `
const scReadTasks=new Map(),scReadCache=new Map();let scReadQueue=Promise.resolve(),scReadBlockedUntil=0;
async function scFetchDocument(value){
 const url=new URL(value,location.origin);
 if(url.origin!==location.origin)throw Error('Endereço do fórum inválido.');
 const fresh=url.pathname==='/post'||url.pathname==='/modcp';
 const key=url.pathname+url.search,cached=scReadCache.get(key);
 if(!fresh&&cached&&Date.now()-cached.time<300000)return new DOMParser().parseFromString(cached.html,'text/html');
 if(!fresh&&scReadTasks.has(key))return new DOMParser().parseFromString(await scReadTasks.get(key),'text/html');
 const task=scReadQueue.then(async()=>{
   if(Date.now()<scReadBlockedUntil)throw Error('O fórum pediu uma pausa nas consultas. Tente novamente mais tarde.');
   const response=await fetch(url.href,{credentials:'same-origin',cache:fresh?'no-store':'default'});
   if(response.status===429){
     const raw=response.headers.get('Retry-After'),seconds=Number(raw),date=Date.parse(raw||'');
     scReadBlockedUntil=Date.now()+Math.max(60000,Number.isFinite(seconds)&&seconds>0?seconds*1000:Number.isFinite(date)?date-Date.now():60000);
     throw Error('O fórum limitou as consultas. O carregamento automático foi pausado.');
   }
   if(!response.ok)throw Error('Não foi possível consultar o registro no fórum.');
   const html=await response.text();if(!fresh)scReadCache.set(key,{html,time:Date.now()});return html;
 });
 scReadQueue=task.catch(()=>{}).then(()=>new Promise(resolve=>setTimeout(resolve,1200)));
 if(!fresh)scReadTasks.set(key,task);
 try{return new DOMParser().parseFromString(await task,'text/html');}finally{if(!fresh)scReadTasks.delete(key);}
}
`);

replaceBetween('async function scSheetIndex(){', '/* SC_POST_IDENTITY_START */', `async function scSheetIndex(){
 if(scSheetIndexTask)return scSheetIndexTask;
 if(!document.querySelector('#main-content .postbody .user,.post .sc-post-identity'))return;
 scSheetIndexTask=(async()=>{
  const cacheKey='sc-public-sheets-v3';let cached;
  try{cached=JSON.parse(sessionStorage.getItem(cacheKey)||'null')}catch{}
  if(cached&&Date.now()-cached.time<300000&&Array.isArray(cached.entries)){
   for(const [uid,list] of cached.entries){if(Number.isInteger(uid)&&Array.isArray(list)&&!scOfficialSheets.has(uid))scOfficialSheets.set(uid,list)}
   return;
  }
  const doc=await scFetchDocument('/f16-fichas');
  const urls=[...new Set(Array.from(doc.querySelectorAll('a[href^="/t"]')).map(a=>a.getAttribute('href')).filter(x=>/^\\/t\\d+-/.test(x)).map(x=>x.split('?')[0].split('#')[0]))].slice(0,50);
  for(const url of urls){if(Date.now()<scReadBlockedUntil)break;try{await scExtractSheets(await scFetchDocument(url))}catch{}}
  if(Date.now()>=scReadBlockedUntil)try{sessionStorage.setItem(cacheKey,JSON.stringify({time:Date.now(),entries:[...scOfficialSheets]}))}catch{}
 })();return scSheetIndexTask;
}
`);
replaceOnce('scSheetIndex().then(scMountPostIdentities).catch(()=>{});', "if(document.querySelector('.post .sc-post-identity'))scSheetIndex().then(scMountPostIdentities).catch(()=>{});");

source = '/* Shinobi Chronicles · migração estática v1 · origem e aprovações preservadas */\n' + source;
source += '\n' + await fs.readFile(path.join(root,'src/post-transport.js'),'utf8');
await fs.mkdir(path.join(root, 'docs/assets'), {recursive:true});
await fs.writeFile(path.join(root, 'docs/assets/forum-runtime.js'), source);
await fs.copyFile(path.join(root, 'src/account-switcher.original.js'), path.join(root,'docs/assets/account-switcher.js'));
console.log('Runtime preparado:',Buffer.byteLength(source),'bytes.');
