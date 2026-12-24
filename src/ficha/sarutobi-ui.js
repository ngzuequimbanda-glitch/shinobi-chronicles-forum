import {NATURES,isSarutobi,sarutobiBenefits,sarutobiSummary,SARUTOBI_RULE,setSarutobiNature,applySarutobi} from './sarutobi.js';
import {derive} from './rules.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function sarutobiOriginHTML(s,{wizard=false,readonly=false,level=derive(s).level}={}){
 if(!isSarutobi(s))return '';const b=sarutobiBenefits(s,level);
 return `<div class="wizard-auto sarutobi-origin"><h3>Heranças do clã Sarutobi</h3><p>Escolha ${b.natureLimit} naturezas ao todo, incluindo Katon. Cada natureza concede três espaços exclusivos para seus jutsus.</p><div class="grid two">${NATURES.map(name=>`<label class="check"><input type="checkbox" data-${wizard?'w':''}sarutobi-nature="${esc(name)}" ${b.natures.includes(name)?'checked':''} ${readonly||name==='Katon'?'disabled':''}>${esc(name)} · +3 espaços</label>`).join('')}</div><p><b>${b.elementalSlots} espaços elementais adicionais registrados</b></p><div class="hint">${sarutobiSummary(s,level).split('\n').slice(2).map(line=>'<p>'+esc(line)+'</p>').join('')}</div><a href="${SARUTOBI_RULE}" target="_blank" rel="noopener">Ler regra Sarutobi ↗</a></div>`;
}
export function setupSarutobiUI({read,changed,readonly=false,options={}}){
 const root=document.createElement('div');root.id='sarutobiOrigin';document.querySelector('#clanInfo').after(root);
 function render(){root.innerHTML=sarutobiOriginHTML(read(),{readonly,level:derive(read(),options).level});}
 root.addEventListener('change',ev=>{const name=ev.target.dataset.sarutobiNature;if(!name||readonly)return;try{setSarutobiNature(read(),name,ev.target.checked,derive(read(),options).level);applySarutobi(read());changed();}catch(err){alert(err.message);render();}});
 render();return {render};
}
