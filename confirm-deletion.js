'use strict';
(() => {
  // Candidate only. Enable only after explicit approval of the isolated
  // endpoint, exact origin, mailbox process, retention and privacy publication.
  const ENABLED = false;
  const BASE = null; // Replace only with approved isolated HTTPS origin + exact API path.
  const consent=document.getElementById('consent'),confirm=document.getElementById('confirm'),status=document.getElementById('status'),message=document.getElementById('message');
  const fragment=new URLSearchParams(location.hash.slice(1));
  // Keep capabilities only in memory; remove fragment from the visible URL
  // and history before doing anything else. No analytics or storage.
  history.replaceState(null,'',location.pathname);
  const request=fragment.get('request'),challenge=fragment.get('challenge');
  let busy=false,attempted=false,deleted=false;
  const say=(en,ar)=>{message.textContent=en+'\n'+ar;};
  const update=()=>{
    consent.disabled=busy||deleted;
    confirm.disabled=busy||deleted||!consent.checked;
    status.disabled=busy||deleted||!attempted;
  };
  if(window.top!==window.self||location.origin!=='https://mauyed.github.io'){say('Open the original private verification link directly.','افتح رابط التحقق الخاص الأصلي مباشرةً.');return;}
  if(!ENABLED||typeof BASE!=='string'||!/^https:\/\/[a-z0-9.-]+\/v1\/account\/external-delete$/.test(BASE)){say('Online verification is not available yet. Please contact the developer through the deletion help page.','التحقق عبر الإنترنت غير متاح بعد. يرجى التواصل مع المطور من صفحة المساعدة بشأن الحذف.');return;}
  if(!request||!challenge||fragment.getAll('request').length!==1||fragment.getAll('challenge').length!==1||
      !/^[A-Za-z0-9_-]{16,96}$/.test(request)||!/^[A-Za-z0-9_-]{43}$/.test(challenge)){
    say('Invalid verification link. Reopen the original private email or request a new link.','رابط التحقق غير صالح. افتح البريد الخاص الأصلي أو اطلب رابطاً جديداً.');return;
  }
  say('The link is ready. Nothing has been deleted.','الرابط جاهز. لم يتم حذف أي بيانات.');
  consent.addEventListener('change',update);
  async function submit(check){
    if(busy||deleted||(!check&&!consent.checked)||(check&&!attempted))return;
    busy=true;if(!check)attempted=true;update();
    say('Checking request. Please wait.','جارٍ معالجة الطلب. يرجى الانتظار.');
    try{
      const result=await fetch(BASE+(check?'/status':''),{method:'POST',headers:{'Content-Type':'application/json'},
        credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
        signal:AbortSignal.timeout(15000),body:JSON.stringify({request,challenge,...(!check?{confirm:'DELETE'}:{})})});
      if(result.status===404){
        say(check?'No confirmed deletion was found. You may retry confirmation or request a new link.':'The link is expired, invalid or no longer verified. Request a new link.',
          check?'لم يُعثر على طلب حذف مؤكد. يمكنك إعادة التأكيد أو طلب رابط جديد.':'انتهت صلاحية الرابط أو أصبح غير صالح أو غير موثّق. اطلب رابطاً جديداً.');return;
      }
      if(!result.ok)throw new Error('unavailable');
      const data=await result.json();
      if(data.status==='deleted'){deleted=true;say('Your game account deletion is confirmed.','تم تأكيد حذف حسابك في اللعبة.');}
      else if(data.status==='pending')say('Deletion is confirmed and cleanup is still in progress. Check again later.','تم تأكيد طلب الحذف ولا تزال إزالة البيانات جارية. تحقق لاحقاً.');
      else throw new Error('unavailable');
    }catch{
      say('The outcome is not confirmed. Check request status later or contact the developer; do not assume deletion succeeded.','لم تُؤكّد النتيجة. تحقق من حالة الطلب لاحقاً أو تواصل مع المطور؛ لا تفترض نجاح الحذف.');
    }finally{busy=false;update();}
  }
  confirm.addEventListener('click',()=>submit(false));
  status.addEventListener('click',()=>submit(true));
  update();
})();
