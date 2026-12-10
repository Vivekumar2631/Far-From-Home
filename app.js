const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const toast=(m)=>{const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)};
$("#menuBtn").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>{$$("nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");$("#nav").classList.remove("open")}));
const checks=$$(".check input");function updateProgress(){let n=checks.filter(c=>c.checked).length;$("#progressBar").style.width=(n/checks.length*100)+"%";$("#progressText").textContent=`${n} of ${checks.length} steps completed`;}checks.forEach(c=>c.addEventListener("change",updateProgress));
$$(".request").forEach(b=>b.addEventListener("click",()=>{$("#buddyMsg").textContent=`Your sample request for ${b.dataset.name} is ready. In a real service, the team would confirm availability and consent before sharing contact details.`;toast("Buddy request preview created");}));
const phrases={
 mess:["One plate of rice, please.","एक प्लेट चावल, कृपया।","Ek plate chawal, kripya."],
 shop:["How much does this cost?","यह कितने का है?","Yah kitne ka hai?"],
 hostel:["Could you please help me?","क्या आप मेरी मदद कर सकते हैं?","Kya aap meri madad kar sakte hain?"],
 transport:["Please take me to the university.","कृपया मुझे विश्वविद्यालय ले चलिए।","Kripya mujhe vishwavidyalaya le chaliye."]
};
$("#situation").addEventListener("change",e=>{let p=phrases[e.target.value];$("#phraseEn").textContent=p[0];$("#phraseHi").textContent=p[1];$("#phraseRoman").textContent=p[2]});
$("#speakBtn").addEventListener("click",()=>{if(!("speechSynthesis"in window)){toast("Speech playback is not available in this browser.");return}let u=new SpeechSynthesisUtterance($("#phraseEn").textContent);u.lang="en-US";speechSynthesis.speak(u)});
$("#foodBtn").addEventListener("click",()=>{$("#communityMsg").textContent="Try this: ask a buddy about familiar grocery shops, ingredients, dietary preferences and affordable meal options. Confirm opening hours and availability directly.";toast("Food discovery checklist opened")});
$("#eventBtn").addEventListener("click",()=>{$("#communityMsg").textContent="Try this: invite one person for tea or a shared meal, check student clubs and ask the international office about upcoming cultural events.";toast("Meet-up idea opened")});
$$(".mood-options button").forEach(b=>b.addEventListener("click",()=>{$$(".mood-options button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("#moodMsg").textContent=`You selected “${b.dataset.mood}”. This choice remains in this browser session only; it is not sent anywhere.`}));
$("#counsellorBtn").addEventListener("click",()=>{toast("Please use the official LPU counselling / student-support contact provided by your institution.");$("#moodMsg").textContent="For real support, contact the official university counselling or student-support team. This demo does not provide a direct referral."});
