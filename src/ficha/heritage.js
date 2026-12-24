export const HEIR_RULE='https://nsc-rpg.forumeiros.com/t145-regra-sem-cla';
export function heirEligible(s){return !s.clan?.trim()&&s.cycle!=='exile'&&['konoha','kiri','suna'].includes(s.village);}
export function isHeir(s){return s.heritage==='heir'&&heirEligible(s);}
export function setHeirVertente(s,name,available){
 if(name&&!Object.hasOwn(available,name))throw Error('Escolha uma Vertente da lista.');
 if(name&&!isHeir(s))throw Error('A Vertente gratuita exige a origem Herdeiro.');
 if(s.heirVertente)s.vertentes=s.vertentes.filter(v=>!(v.name===s.heirVertente&&v.free));
 s.heirVertente=name;
 if(name){const existing=s.vertentes.find(v=>v.name===name);if(existing)existing.free=true;else s.vertentes.push({name,free:true});}
}
export function setHeritage(s,enabled){
 if(enabled&&!heirEligible(s))throw Error('Herdeiro é exclusivo de personagens sem clã vinculados a Konoha, Kiri ou Suna.');
 if(!enabled&&s.heirVertente){s.vertentes=s.vertentes.filter(v=>!(v.name===s.heirVertente&&v.free));s.heirVertente='';}
 s.heritage=enabled?'heir':'';
}
export function heirProblems(s,available){
 const out=[];
 if(s.heritage==='heir'&&!heirEligible(s))out.push('Herdeiro não pode acumular heranças de clã e exige vínculo com Konoha, Kiri ou Suna.');
 if(isHeir(s)&&(!Object.hasOwn(available,s.heirVertente)||!s.vertentes.some(v=>v.name===s.heirVertente&&v.free)))out.push('Escolha e registre a Vertente gratuita de Herdeiro.');
 if(isHeir(s)&&s.heirVertente==='Dobra Elemental'&&!s.vertentes.some(v=>v.name==='Elemental'))out.push('A Vertente gratuita Dobra Elemental exige Elemental; Herdeiro não concede as dependências automaticamente.');
 return out;
}
export const HEIR_SUMMARY='+2 atributos e +50 Status para distribuir; 1 Vertente gratuita com requisitos; +2 espaços iniciais de jutsu; limite de 11 Compráveis (50 Talismãs cada); +1 espaço de Jutsu Restrito por graduação militar, uma vez por graduação. Poder Oculto adormecido: despertar narrativo e aprovação da staff, sem técnica ou poder concedido automaticamente.';
