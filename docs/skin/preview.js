const search=document.querySelector('#searchDialog');
document.querySelectorAll('[data-search]').forEach(button=>button.addEventListener('click',()=>search.showModal()));
document.querySelector('#closeSearch').onclick=()=>search.close();
search.addEventListener('click',event=>{if(event.target===search)search.close()});
document.addEventListener('keydown',event=>{if(event.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){event.preventDefault();if(!search.open)search.showModal()}});
function showView(id){
 if(!['inicio','topico','ficha'].includes(id))return;
 document.querySelectorAll('[role=tabpanel]').forEach(panel=>panel.hidden=panel.id!==id);
 document.querySelectorAll('[data-view]').forEach(button=>{const active=button.dataset.view===id;button.setAttribute('aria-selected',active);button.tabIndex=active?0:-1});
}
document.querySelectorAll('[data-view]').forEach(button=>{
 button.onclick=()=>{showView(button.dataset.view);history.replaceState(null,'','#'+button.dataset.view)};
 button.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const buttons=[...document.querySelectorAll('[data-view]')],i=buttons.indexOf(button),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].click();buttons[next].focus()};
});
window.addEventListener('hashchange',()=>{showView(location.hash.slice(1));if(location.hash==='#locais')showView('inicio')});
showView(location.hash.slice(1)||'inicio');

const villageTabs=[...document.querySelectorAll('.world-village-tabs [role=tab]')];function selectVillage(index){villageTabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index})}villageTabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectVillage(i));tab.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();let next=event.key==='Home'?0:event.key==='End'?2:(i+(event.key==='ArrowRight'?1:2))%3;selectVillage(next);villageTabs[next].focus()})});
