
window.lamma={posts:[],likes:[],follows:[],user:null,demo:false,filter:'الكل',query:'',sort:'new',comments:{},openComments:new Set(),busy:false};
window.escapeText=function(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
window.demoPosts=[
{id:'demo-a',data:{name:'مساحة الأفكار',text:'ما الفكرة الصغيرة التي غيّرت طريقة عملك؟ شاركنا تجربتك.',group:'إبداع'},author:'demo-a',demo:true},
{id:'demo-b',data:{name:'مساحة المعرفة',text:'كتاب أو مقالة تستحق أن نقرأها؟ لنصنع قائمة مفيدة معًا.',group:'معرفة'},author:'demo-b',demo:true},
{id:'demo-c',data:{name:'مساحة الحياة',text:'تفاصيل اليوم البسيطة قد تكون بداية حديث جميل.',group:'حياة يومية'},author:'demo-c',demo:true}
];
window.setNote=function(id,msg,error){const el=document.getElementById(id);if(el){el.textContent=msg;el.classList.toggle('error',!!error)}};
window.errorMessage=function(e){return e&&e.message?e.message:'تعذّر الاتصال بالخدمة.'};
window.refreshData=async function(){
const s=window.lamma;setNote('feed-note','جارٍ تحميل المنشورات…');
try{
 if(typeof Deployors==='undefined')throw new Error('الخدمة غير متاحة في المعاينة.');
 const results=await Promise.all([Deployors.feed('public_posts'),Deployors.feed('public_likes'),Deployors.feed('public_follows'),Deployors.user()]);
 s.posts=Array.isArray(results[0])?results[0]:[];s.likes=Array.isArray(results[1])?results[1]:[];s.follows=Array.isArray(results[2])?results[2]:[];s.user=results[3];s.demo=false;
 setNote('feed-note',s.posts.length?'':'لا توجد منشورات بعد. كن أول من يشارك فكرة.');
}catch(e){s.posts=window.demoPosts;s.likes=[];s.follows=[];s.demo=true;setNote('feed-note','منشورات مثال للعرض. النشر بين المستخدمين يعمل بعد نشر الموقع.');}
 if(window.renderAll)window.renderAll();if(window.renderAuth)window.renderAuth();
};
