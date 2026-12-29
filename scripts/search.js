
(function(){try{
const s=window.lamma,input=document.getElementById('explore-search');
document.getElementById('global-search').addEventListener('submit',e=>{e.preventDefault();input.value=e.currentTarget.elements.q.value;s.query=input.value;showView('explore');renderAll()});
input.addEventListener('input',()=>{s.query=input.value;renderAll()});document.getElementById('sort').addEventListener('change',e=>{s.sort=e.target.value;renderAll()});
function filter(value){s.filter=value;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===value));renderAll()}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>{filter(b.dataset.topic);showView('explore')}));
}catch(e){console.error(e)}})();
