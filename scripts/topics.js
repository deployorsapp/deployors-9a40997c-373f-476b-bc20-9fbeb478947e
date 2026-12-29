
(function(){try{
async function loadTopics(){
 try{
  if(typeof Deployors==='undefined')return;
  const rows=await Deployors.feed('catalog_items');
  const items=Array.isArray(rows)?rows.map(r=>r.data||r).filter(x=>typeof x.name==='string'&&x.name.trim()):[];
  if(!items.length)return;
  const list=document.getElementById('topic-list');
  list.replaceChildren();
  items.forEach(item=>{
   const button=document.createElement('button'),wrap=document.createElement('span'),name=document.createElement('b'),desc=document.createElement('small');
   button.type='button';button.className='trend';button.dataset.topic=item.name;
   name.textContent=item.name;desc.textContent=item.description||'اكتشف المنشورات';
   wrap.append(name,desc);button.append(wrap);list.append(button);
  });
 }catch(e){}
}
window.loadTopics=loadTopics;
}catch(e){console.error(e)}})();
