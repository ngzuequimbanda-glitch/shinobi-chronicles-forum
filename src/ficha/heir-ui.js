import {isHeir,heirEligible,setHeritage,setHeirVertente,HEIR_RULE,HEIR_SUMMARY} from './heritage.js';
import {VERTENTES} from './rules.js';
const e=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function heirOriginHTML(s,wizard=false,readonly=false){
 const active=isHeir(s),prefix=wizard?'w':'';
 return `<div class="heir-origin wizard-auto"><h3>Herdeiro · personagem sem clã</h3>${readonly?'':`<label class="check"><input type="checkbox" data-${prefix}heir-choice ${active?'checked':''} ${heirEligible(s)?'':'disabled'}>Escolher a origem Herdeiro</label>`}<p class="hint">${heirEligible(s)?'Escolha exclusiva da criação, sem acumular heranças de clã ou outra origem hereditária.':'Disponível para personagens sem clã vinculados a Konoha, Kiri ou Suna.'}</p>${active?`<p>${e(HEIR_SUMMARY)}</p>${readonly?`<p>Vertente gratuita: <b>${e(s.heirVertente||'A escolher')}</b></p>`:`<label>Vertente gratuita de Herdeiro<select data-${prefix}heir-vertente><option value="">Escolher Vertente</option>${Object.keys(VERTENTES).map(name=>`<option value="${e(name)}" ${name===s.heirVertente?'selected':''}>${e(name)}</option>`).join('')}</select></label><p class="hint">Somente aquisição convencional. Confira afinidades, conhecimentos, pré-requisitos e dependências na regra; uma Vertente avançada não concede as anteriores.</p>`}`:''}<a href="${HEIR_RULE}" target="_blank" rel="noopener">Ler regra de Herdeiro ↗</a></div>`;
}
export function setupHeirUI({read,changed,readonly=false}){
 const root=document.createElement('div');root.id='heirOrigin';document.querySelector('#clanInfo').after(root);
 function render(){root.innerHTML=heirOriginHTML(read(),false,readonly);}
 root.addEventListener('change',event=>{const input=event.target,s=read();try{if(input.hasAttribute('data-heir-choice'))setHeritage(s,input.checked);else if(input.hasAttribute('data-heir-vertente'))setHeirVertente(s,input.value,VERTENTES);else return;changed();}catch(error){alert(error.message);render();}});
 render();return {render};
}
