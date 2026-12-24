export const BASIC_TOOLS=['Kunai','Shuriken','Senbon','Makibishi','Kibaku Fuda','Kemuridama','Hikaridama','Kōsen (1 metro)'];
export const BAG_CAPACITY=40;
const bagInt=n=>Math.min(1000000,Math.max(0,Math.floor(Number(n)||0)));
export function cleanInventory(raw){return (Array.isArray(raw)?raw:[]).filter(x=>x&&typeof x==='object').slice(0,200).map((x,i)=>{let name=String(x.name||'').slice(0,120),kind=['basic','consumable','equipment','other'].includes(x.kind)?x.kind:'other',quantity=bagInt(x.quantity);if(kind==='basic'&&!BASIC_TOOLS.includes(name))kind='other';return {id:String(x.id||'item-'+i).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,80)||'item-'+i,name,kind,quantity,carried:Math.min(quantity,bagInt(x.carried)),description:String(x.description||'').slice(0,5000),source:String(x.source||'').slice(0,1000)};}).filter(x=>x.name);}
export function bagUsage(s){return (s.inventory||[]).filter(x=>x.kind==='basic').reduce((n,x)=>n+x.carried,0);}
export function setCarried(s,index,value){let item=s.inventory[index];if(!item)return 0;let max=item.quantity;if(item.kind==='basic')max=Math.min(max,Math.max(0,BAG_CAPACITY-bagUsage(s)+item.carried));return item.carried=Math.min(max,bagInt(value));}
export function consumeItem(s,index){let item=s.inventory[index];if(!item||item.carried<1)return false;item.carried--;item.quantity--;return true;}
