
(function(){try{
const views=[...document.querySelectorAll('[data-view]')];
window.showView=function(name){const target=views.find(v=>v.dataset.view===name);if(!target)return;views.forEach(v=>v.classList.toggle('active',v===target));document.querySelectorAll('[data-go]').forEach(b=>b.classList.toggle('active',b.dataset.go===name));window.scrollTo({top:0,behavior:'smooth'});if(name==='profile'&&window.renderProfile)window.renderProfile()};
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.go==='profile')window.profileTarget=null;showView(b.dataset.go)}));
const modal=document.getElementById('info-modal'),title=document.getElementById('modal-title'),text=document.getElementById('modal-text');
function open(t,p){title.textContent=t;text.textContent=p;modal.hidden=false;document.getElementById('modal-close').focus()}
function close(){modal.hidden=true}
document.querySelectorAll('[data-open-info]').forEach(b=>b.addEventListener('click',()=>b.dataset.openInfo==='messages'?open('الرسائل','الرسائل تحتاج ربطًا بخدمة محادثات خاصة؛ لا توجد رسائل معروضة حاليًا.'):open('الإشعارات','الإشعارات تحتاج ربطًا بخدمة إشعارات؛ لا توجد إشعارات معروضة حاليًا.')));
document.querySelectorAll('[data-story]').forEach(b=>b.addEventListener('click',()=>open('قصة: '+b.dataset.story,'هذه مساحة عرض للقصة. نشر القصص ورفع محتواها يحتاجان ربطًا فعليًا.')));
document.getElementById('modal-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
document.documentElement.classList.add('js');
}catch(e){console.error(e)}})();
