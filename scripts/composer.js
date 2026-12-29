
(function(){try{
const form=document.getElementById('composer'),s=window.lamma;
form.addEventListener('submit',async e=>{e.preventDefault();const text=form.elements.text.value.trim();if(!text){setNote('composer-note','اكتب منشورك أولًا.',true);return}if(!s.user){showView('account');setNote('auth-note','سجّل الدخول لنشر فكرتك. المسودة محفوظة أثناء فتح الصفحة فقط.');return}const btn=form.querySelector('[type=submit]');btn.disabled=true;setNote('composer-note','جارٍ نشر المنشور…');try{await Deployors.save('public_posts',{name:'عضو في لَمّة',text,group:form.elements.group.value});form.elements.text.value='';setNote('composer-note','نُشر منشورك.');await refreshData()}catch(err){setNote('composer-note',errorMessage(err),true)}finally{btn.disabled=false}});
}catch(e){console.error(e)}})();
