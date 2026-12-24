import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {fresh} from '../src/ficha/rules.js';

const runtime=fs.readFileSync(new URL('../docs/assets/forum-runtime.js',import.meta.url),'utf8');
function codec(){
 const records=new Map();let writes=0;
 const fetch=async(url,init={})=>{
  if(init.method==='PUT'){records.set(url,init.body);writes++;return new Response('OK')}
  return records.has(url)?new Response(records.get(url)):new Response('Ausente',{status:404});
 };
 const api=vm.runInNewContext(runtime.slice(0,runtime.indexOf('/* SC_CODEC_END */'))+';ShinobiV2',{
  fetch,crypto:webcrypto,TextEncoder,TextDecoder,Blob,Response,CompressionStream,DecompressionStream,btoa,atob,URL,console
 });return {api,records,get writes(){return writes}};
}
function largeSheet(){
 const s=fresh();s.name='Teste técnico — não publicar';s.forumPost=999999;
 s.history=('Uma história com acentuação: ação, coração, 覚悟.\n').repeat(1400);
 s.jutsus=Array.from({length:180},(_,i)=>({name:'Técnica de teste '+i,rank:'B',art:'Ninjutsu',type:'Suplementar',range:'10 metros',seals:'—',cost:'—',cd:'—',requirements:'—',source:'Teste automatizado',description:('Descrição completa da técnica '+i+'. ').repeat(70)}));
 return s;
}
test('ficha curta e longa geram post curto; história e técnicas voltam sem perda',async()=>{
 const c=codec();for(const sheet of [fresh(),largeSheet()]){
  const message=await c.api.prepareForumSheet(sheet);
  assert.ok(Buffer.byteLength(message)<1200);assert.match(message,/SC_FICHA_V1:R2[a-f0-9]{64}/);
  const result=await c.api.readForumSheet(message);
  assert.equal(result.history,sheet.history);assert.deepEqual(JSON.parse(JSON.stringify(result.jutsus)),sheet.jutsus);
 }assert.equal(c.writes,2);
});
test('pedido com duas fichas grandes mantém a comparação completa fora do post',async()=>{
 const c=codec(),base=largeSheet(),proposed=structuredClone(base);
 proposed.history+='\nNova parte da história.';proposed.ryous+=1000;proposed.jutsus.reverse();
 const request={version:1,id:'teste-transport-0001',post:999999,base:c.api.encodeSheet(base),proposed:c.api.encodeSheet(proposed),reason:'Teste de atualização com os dados completos.',proofs:['https://nsc-rpg.forumeiros.com/t243-ap-kurotsuki-treinos-solo-e-missoes-rank-d#808'],created:'2026-12-24T00:00:00Z'};
 const reference=await c.api.packForumUpdate(request);assert.match(reference,/^R2[a-f0-9]{64}$/);
 const message=c.api.updateCode(request,reference);assert.ok(Buffer.byteLength(message)<12000);
 const restored=await c.api.unpackForumUpdate(reference);
 assert.equal(c.api.decodeSheet(restored.proposed).history,proposed.history);
 assert.equal(c.api.decodeSheet(restored.base).ryous,base.ryous);
 assert.equal(c.api.decodeSheet(restored.proposed).ryous,proposed.ryous);
});
test('falha ao guardar ou ler registro impede preparar uma postagem incompleta',async()=>{
 const c=codec();await assert.rejects(c.api.readForumSheet('SC_FICHA_V1:R2'+'0'.repeat(64)));
 const message=await c.api.prepareForumSheet(fresh());const key=[...c.records.keys()][0];c.records.set(key,'conteúdo incompleto');
 await assert.rejects(c.api.readForumSheet(message));
});
test('o editor de rascunhos também prepara referência curta em vez de repetir a ficha',async()=>{
 const start=runtime.indexOf('async function prepareForumSheet(raw) {'),end=runtime.indexOf('async function readForumSheet(input) {',start),c=codec();
 const prepare=vm.runInNewContext(runtime.slice(start,end)+';prepareForumSheet',{
  cleanSheet:c.api.cleanSheet,compressRecord:async()=> 'pacote completo',storeForumRecord:async()=> 'R2'+'a'.repeat(64)
 });
 for(const sheet of [fresh(),largeSheet()]){const message=await prepare(sheet);assert.match(message,/SC_FICHA_V1:R2[a-f0-9]{64}/);assert.ok(message.length<1200)}
});
test('consultas repetidas são deduplicadas; conferência de edição fica fresca; 429 pausa fila',async()=>{
 const start=runtime.indexOf('const scReadTasks='),end=runtime.indexOf('async function scOfficialSheetSource(',start);
 let calls=[];let limited=false;
 const read=vm.runInNewContext(runtime.slice(start,end)+';scFetchDocument',{
  URL,Date,Promise,Map,Number,Error,location:{origin:'https://nsc-rpg.forumeiros.com'},
  setTimeout:fn=>{fn();return 0},DOMParser:class{parseFromString(html){return {html}}},
  fetch:async url=>{calls.push(url);return limited?new Response('Pausa',{status:429,headers:{'Retry-After':'300'}}):new Response('<p>Leitura</p>')}
 });
 await Promise.all([read('/t1-exemplo'),read('/t1-exemplo')]);assert.equal(calls.length,1);
 await read('/t1-exemplo');assert.equal(calls.length,1);
 await read('/post?p=1&mode=editpost');await read('/post?p=1&mode=editpost');assert.equal(calls.length,3);
 limited=true;await assert.rejects(read('/t2-limite'));const after=calls.length;
 await assert.rejects(read('/t3-proximo'));assert.equal(calls.length,after);
});
