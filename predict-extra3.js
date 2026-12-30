/* predict-extra3.js: Ask AI astrologer, visual dasha timeline, full report PDF.
   Build 2026-11-18. All three features are computed from the site's own
   maths and the site's own computed predictions. Nothing is copied from
   anywhere else, and no outside AI service is called. The Ask box is a
   local chart-aware answerer: it matches a typed question with anyMatch
   and anyCompute from predict-any.js, and it also searches the already
   computed PRED_SECTIONS results. If no topic matches, it says so
   plainly instead of inventing an answer. The timeline reimplements
   the Vimshottari arithmetic from predict-16m.js (DASHA_SEQ order,
   DASHA_YEARS, first-period balance from the Moon's nakshatra
   fraction) extended to age 120, because vimshottari() stops after
   about 55 years. The PDF is built with jsPDF from the CDN, in
   English only, because jsPDF's built-in fonts cannot render
   Devanagari or Bengali. No em dashes anywhere in this file. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_ask={en:{
 title:"Ask the astrologer",
 hint:"Type a question about your chart, in English, Hindi or Bengali. The answer comes from your chart only.",
 ph:"Ask a question about your chart...",
 askBtn:"Ask",
 empty:"Please type a question first.",
 noAnswer:"Your chart does not give an answer to that question. Try a topic the chart covers, such as marriage, career, health, wealth, children, property or foreign travel.",
 fromPred:"From your predictions",
 why:"Why this answer"
},hi:{
 title:"ज्योतिषी से पूछें",
 hint:"अपनी कुंडली के बारे में कोई सवाल लिखें, अंग्रेज़ी, हिंदी या बंगाली में। जवाब सिर्फ आपकी कुंडली से मिलेगा।",
 ph:"अपनी कुंडली के बारे में सवाल पूछें...",
 askBtn:"पूछें",
 empty:"पहले कोई सवाल लिखें।",
 noAnswer:"आपकी कुंडली में इस सवाल का जवाब नहीं मिलता। कुंडली जिन विषयों को बताती है, उनमें से कोई पूछें, जैसे विवाह, करियर, स्वास्थ्य, धन, संतान, संपत्ति या विदेश यात्रा।",
 fromPred:"आपकी भविष्यवाणियों से",
 why:"इस जवाब का कारण"
},bn:{
 title:"জ্যোতিষীকে জিজ্ঞাসা করুন",
 hint:"আপনার চার্ট সম্পর্কে কোনো প্রশ্ন লিখুন, ইংরেজি, হিন্দি বা বাংলায়। উত্তর শুধু আপনার চার্ট থেকেই আসবে।",
 ph:"আপনার চার্ট সম্পর্কে প্রশ্ন করুন...",
 askBtn:"জিজ্ঞাসা করুন",
 empty:"আগে একটি প্রশ্ন লিখুন।",
 noAnswer:"আপনার চার্টে এই প্রশ্নের উত্তর নেই। চার্ট যেসব বিষয় বলে, তার মধ্যে কোনো একটি জিজ্ঞাসা করুন, যেমন বিবাহ, পেশা, স্বাস্থ্য, ধন, সন্তান, সম্পত্তি বা বিদেশ ভ্রমণ।",
 fromPred:"আপনার ভবিষ্যদ্বাণী থেকে",
 why:"এই উত্তরের কারণ"
}};
window.PSTR_timeline={en:{
 title:"Dasha timeline",
 hint:"Your Vimshottari dashas from birth to age 120. Tap a Mahadasha to open its Antardashas, then an Antardasha to open its Pratyantardashas.",
 now:"Now",
 mdW:"Mahadasha",
 adW:"Antardasha",
 pdW:"Pratyantardasha",
 ageT:"Age {a1} to {a2}",
 yearsT:"{n} years"
},hi:{
 title:"दशा समयरेखा",
 hint:"जन्म से 120 वर्ष की आयु तक आपकी विंशोत्तरी दशाएँ। महादशा पर टैप करें तो उसकी अंतर्दशाएँ खुलेंगी, फिर अंतर्दशा पर टैप करें तो उसकी प्रत्यंतर्दशाएँ खुलेंगी।",
 now:"अभी",
 mdW:"महादशा",
 adW:"अंतर्दशा",
 pdW:"प्रत्यंतर्दशा",
 ageT:"आयु {a1} से {a2}",
 yearsT:"{n} वर्ष"
},bn:{
 title:"দশা সময়রেখা",
 hint:"জন্ম থেকে ১২০ বছর বয়স পর্যন্ত আপনার বিংশোত্তরী দশা। মহাদশায় ট্যাপ করলে তার অন্তর্দশাগুলি খুলবে, তারপর অন্তর্দশায় ট্যাপ করলে তার প্রত্যন্তর্দশাগুলি খুলবে।",
 now:"এখন",
 mdW:"মহাদশা",
 adW:"অন্তর্দশা",
 pdW:"প্রত্যন্তর্দশা",
 ageT:"বয়স {a1} থেকে {a2}",
 yearsT:"{n} বছর"
}};
window.PSTR_report={en:{
 title:"Full report",
 hint:"Your complete horoscope as one PDF: birth details, planets, dashas, yogas and doshas, and every prediction.",
 btn:"Download full report (PDF)",
 noteEn:"The PDF is in English only, because the PDF fonts cannot show Hindi or Bengali letters.",
 ready:"Your PDF is downloading.",
 noPdf:"The PDF tool did not load, so a printable report opened instead. Use your browser print menu to save it as a PDF.",
 fail:"The report could not be made. Please try again."
},hi:{
 title:"पूरी रिपोर्ट",
 hint:"आपकी पूरी कुंडली एक PDF में: जन्म विवरण, ग्रह, दशाएँ, योग और दोष, और हर भविष्यवाणी।",
 btn:"पूरी रिपोर्ट डाउनलोड करें (PDF)",
 noteEn:"PDF सिर्फ अंग्रेज़ी में बनती है, क्योंकि PDF के अक्षर हिंदी या बंगाली नहीं दिखा सकते।",
 ready:"आपकी PDF डाउनलोड हो रही है।",
 noPdf:"PDF बनाने वाला टूल नहीं खुला, इसलिए छपने लायक रिपोर्ट खुल गई है। ब्राउज़र के प्रिंट मेनू से इसे PDF के रूप में सहेजें।",
 fail:"रिपोर्ट नहीं बन पाई। कृपया फिर से कोशिश करें।"
},bn:{
 title:"সম্পূর্ণ প্রতিবেদন",
 hint:"আপনার সম্পূর্ণ জন্মছক একটি PDF-এ: জন্মের বিবরণ, গ্রহ, দশা, যোগ ও দোষ, এবং প্রতিটি ভবিষ্যদ্বাণী।",
 btn:"সম্পূর্ণ প্রতিবেদন ডাউনলোড করুন (PDF)",
 noteEn:"PDF শুধু ইংরেজিতেই তৈরি হয়, কারণ PDF-এর অক্ষরে হিন্দি বা বাংলা দেখানো যায় না।",
 ready:"আপনার PDF ডাউনলোড হচ্ছে।",
 noPdf:"PDF তৈরির টুলটি খোলেনি, তাই ছাপার মতো প্রতিবেদন খুলে দেওয়া হয়েছে। ব্রাউজারের প্রিন্ট মেনু থেকে এটি PDF হিসেবে সংরক্ষণ করুন।",
 fail:"প্রতিবেদন তৈরি করা যায়নি। আবার চেষ্টা করুন।"
}};
/* ---------- shared helpers ---------- */
function exStr(tbl,k){
 var d=tbl[(typeof lang!=="undefined"?lang:"en")]||tbl.en;
 var v=d&&d[k]!=null?d[k]:tbl.en[k];
 return v==null?k:v;
}
function exFill(s,vars){
 var o=String(s==null?"":s);
 for(var k in vars)o=o.split("{"+k+"}").join(String(vars[k]));
 return o;
}
function exFmtDate(d){
 try{
  if(typeof moFmtDate==="function")return moFmtDate(d);
 }catch(e){}
 try{return new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"}).format(d);}
 catch(e){return d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getFullYear();}
}
function exAgeAt(birth,d){
 return Math.floor((d.getTime()-birth.getTime())/(365.25*86400000));
}
function exPlain(html){
 var div=document.createElement("div");
 div.innerHTML=html||"";
 var txt=div.textContent||"";
 return txt.replace(/\s+/g," ").trim();
}
function exWhy(){
 try{if(typeof t==="function")return t("predWhy");}catch(e){}
 return exStr(window.PSTR_ask,"why");
}
/* ---------- 1. Ask AI astrologer (local, chart-aware) ---------- */
var EX_STOP=["when","will","what","about","does","the","and","for","how","many","much","is","my","your","i","a","an","of","in","to","me","tell","please","get","got","kya","hai","ka","ki","ke","se","mera","meri","kobe","ki","amar","amake"];
function exTokens(q){
 return (q||"").toLowerCase().replace(/[?.,!;:()"'/\\]/g," ").split(/\s+/)
  .filter(function(w){return w.length>=3&&EX_STOP.indexOf(w)<0;});
}
/* Search the already computed PRED_SECTIONS results for the question.
   An item scores 3 per question word found in its label and 1 per
   question word found in its text. A label hit plus one text hit, or
   three text hits, is enough to answer from that item. */
function exSearchSections(ch,q){
 var words=exTokens(q);
 if(!words.length||!window.PRED_SECTIONS)return null;
 var best=null,bestScore=0;
 for(var s=0;s<window.PRED_SECTIONS.length;s++){
  var sec=window.PRED_SECTIONS[s];
  var res=null;
  try{res=sec.compute(ch);}catch(e){res=null;}
  if(!res||!res.items)continue;
  for(var i=0;i<res.items.length;i++){
   var it=res.items[i];
   var label=(it.label||"").toLowerCase();
   var text=exPlain(it.text||"").toLowerCase();
   var score=0;
   for(var w=0;w<words.length;w++){
    /* A short word such as "get" inside a label ("Getting family
       wealth") is not a match: label hits need a word of 4 letters
       or more, so a short verb cannot pull in an unrelated item. */
    if(words[w].length>=4&&label.indexOf(words[w])>=0)score+=3;
    else if(text.indexOf(words[w])>=0)score+=1;
   }
   if(score>bestScore){bestScore=score;best={label:it.label,text:exPlain(it.text||""),reasons:it.reasons||[],score:score};}
  }
 }
 if(best&&bestScore>=3)return best;
 return null;
}
function exAskAnswer(ch,q){
 var out={html:"",found:false};
 var entry=null;
 try{if(typeof anyMatch==="function")entry=anyMatch(q);}catch(e){entry=null;}
 var anyHtml="";
 if(entry){
  try{
   var timing=false;
   if(typeof anyIsTiming==="function")timing=anyIsTiming(q);
   else timing=/when|timing|कब|समय|কবে|সময়/.test((q||"").toLowerCase());
   var res=anyCompute(ch,entry,timing);
   var it=res&&res.items&&res.items[0];
   if(it){
    anyHtml='<div class="pred-item"><div class="pred-head"><span class="pred-label">'+escXml(it.label)+'</span></div><div class="pred-text">'+escXml(exPlain(it.text||""))+'</div>';
    if(it.reasons&&it.reasons.length){
     anyHtml+='<details class="pred-why"><summary>'+escXml(exWhy())+'</summary><ul class="marr-reasons">'+it.reasons.map(function(r){return "<li>"+escXml(exPlain(r))+"</li>";}).join("")+'</ul></details>';
    }
    anyHtml+='</div>';
   }
  }catch(e){anyHtml="";}
 }
 var sec=null;
 try{sec=exSearchSections(ch,q);}catch(e){sec=null;}
 var secHtml="";
 if(sec){
  secHtml='<div class="pred-item"><div class="pred-head"><span class="pred-label">'+escXml(exStr(window.PSTR_ask,"fromPred"))+": "+escXml(sec.label)+'</span></div><div class="pred-text">'+escXml(sec.text)+'</div>';
  if(sec.reasons&&sec.reasons.length){
   secHtml+='<details class="pred-why"><summary>'+escXml(exWhy())+'</summary><ul class="marr-reasons">'+sec.reasons.map(function(r){return "<li>"+escXml(exPlain(r))+"</li>";}).join("")+'</ul></details>';
  }
  secHtml+='</div>';
 }
 if(anyHtml||secHtml){
  /* If the any-topic answer and the section answer are the same
     text, show it once. */
  if(anyHtml&&secHtml&&sec.text&&anyHtml.indexOf(escXml(sec.text).slice(0,60))>=0)secHtml="";
  out.html=anyHtml+secHtml;
  out.found=true;
  return out;
 }
 out.html='<div class="pred-item"><div class="pred-text">'+escXml(exStr(window.PSTR_ask,"noAnswer"))+'</div></div>';
 return out;
}
window.renderAskAI=function(ch){
 var box=document.getElementById("askBox");
 if(!box||!ch)return;
 box.innerHTML='<div class="pred-sec"><h3><span>'+escXml(exStr(window.PSTR_ask,"title"))+'</span></h3>'
  +'<p class="hint">'+escXml(exStr(window.PSTR_ask,"hint"))+'</p>'
  +'<div class="any-row"><input id="exAskInput" type="text" placeholder="'+escXml(exStr(window.PSTR_ask,"ph"))+'" aria-label="'+escXml(exStr(window.PSTR_ask,"ph"))+'">'
  +'<button id="exAskBtn" type="button">'+escXml(exStr(window.PSTR_ask,"askBtn"))+'</button></div>'
  +'<div id="exAskResult"></div></div>';
 var inp=document.getElementById("exAskInput");
 var btn=document.getElementById("exAskBtn");
 var res=document.getElementById("exAskResult");
 function run(){
  var q=inp?inp.value.trim():"";
  if(!q){res.innerHTML='<div class="pred-item"><div class="pred-text">'+escXml(exStr(window.PSTR_ask,"empty"))+'</div></div>';return;}
  res.innerHTML=exAskAnswer(ch,q).html;
 }
 if(btn)btn.addEventListener("click",run);
 if(inp)inp.addEventListener("keydown",function(ev){if(ev.key==="Enter"){ev.preventDefault();run();}});
};
/* ---------- 2. Visual dasha timeline (Vimshottari to age 120) ---------- */
/* Reimplemented Vimshottari arithmetic, same as predict-16m.js and
   predict-more2.js moMds: DASHA_SEQ order, DASHA_YEARS, first period
   balance from the Moon's nakshatra fraction. Extended to age 120
   instead of stopping after about 55 years. */
function exMds120(birth,moonSid){
 var nakIdx=Math.floor(moonSid/(40/3))%27;
 var frac=(moonSid%(40/3))/(40/3);
 var startLord=DASHA_SEQ[nakIdx%9];
 var idx=DASHA_SEQ.indexOf(startLord);
 var mds=[]; var cursor=new Date(birth.getTime());
 var firstYears=DASHA_YEARS[startLord]*(1-frac);
 for(var i=0;i<16;i++){
  var lord=DASHA_SEQ[idx%9];
  var yrs=i===0?firstYears:DASHA_YEARS[lord];
  var end=addYears(cursor,yrs);
  mds.push({lord:lord,start:new Date(cursor.getTime()),end:end,years:yrs});
  cursor=end; idx++;
  if(cursor.getTime()>birth.getTime()+120*365.25*86400000)break;
 }
 return mds;
}
window.exMds120=exMds120;
var EX_DASHA_COLOR={
 Sun:{bg:"#d4a017",fg:"#1a1a1a"},Moon:{bg:"#9ca3af",fg:"#1a1a1a"},
 Mars:{bg:"#dc2626",fg:"#ffffff"},Mercury:{bg:"#16a34a",fg:"#ffffff"},
 Jupiter:{bg:"#eab308",fg:"#1a1a1a"},Venus:{bg:"#ec4899",fg:"#ffffff"},
 Saturn:{bg:"#1e3a8a",fg:"#ffffff"},Rahu:{bg:"#374151",fg:"#ffffff"},
 Ketu:{bg:"#92400e",fg:"#ffffff"}
};
/* Build 2026-11-28: a vertical timeline, not a 1200px bar. The
   current dasha sits in a highlighted Now card at the top, then
   every Mahadasha is a large tap target in birth order. Tapping a
   Mahadasha opens its Antardashas below it; tapping an Antardasha
   opens its Pratyantardashas. The current Mahadasha and Antardasha
   open by themselves. The Moon-nakshatra balance line sits under
   the heading, the same line the dasha table puts in its reasons. */
window.renderDashaTimeline=function(ch){
 var box=document.getElementById("timelineBox");
 if(!box||!ch||!ch.birthDate)return;
 var mds=exMds120(ch.birthDate,ch.planets[1].sid);
 var now=new Date();
 var curMd=null;
 for(var i=0;i<mds.length;i++)if(now>=mds[i].start&&now<mds[i].end)curMd=mds[i];
 var curAd=null, curPd=null;
 if(curMd){
  var curAds=[];
  try{curAds=antardashas(curMd);}catch(e){curAds=[];}
  for(var j=0;j<curAds.length;j++)if(now>=curAds[j].start&&now<curAds[j].end)curAd=curAds[j];
  if(curAd&&typeof moPDs==="function"){
   try{var curPds=moPDs(curAd); for(var k=0;k<curPds.length;k++)if(now>=curPds[k].start&&now<curPds[k].end)curPd=curPds[k];}catch(e){}
  }
 }
 var moonNak=ch.planets[1].nak;
 var balLine="Moon in "+moonNak+" ("+fuNakLord(moonNak)+"), so the first Mahadasha is "+planetName(DASHA_SEQ[Math.floor(ch.planets[1].sid/(40/3))%9])+", with the balance at birth.";
 /* ---- Now card ---- */
 var nowHtml="";
 if(curMd){
  nowHtml='<div class="dasha-now-card"><div class="dasha-now-tag">'+escXml(exStr(window.PSTR_timeline,"now"))+'</div>'
   +'<div class="dasha-now-main">'+escXml(planetName(curMd.lord)+" "+exStr(window.PSTR_timeline,"mdW"))+'</div>'
   +(curAd?'<div class="dasha-now-sub">'+escXml(planetName(curAd.ad)+" "+exStr(window.PSTR_timeline,"adW")+(curPd?", "+planetName(curPd.pd)+" "+exStr(window.PSTR_timeline,"pdW"):""))+'</div>':"")
   +'<div class="dasha-now-dates">'+escXml(exFmtDate(curMd.start)+" \u2013 "+exFmtDate(curMd.end))+'</div>'
   +'<div class="dasha-now-age">'+escXml(exFill(exStr(window.PSTR_timeline,"ageT"),{a1:exAgeAt(ch.birthDate,curMd.start),a2:exAgeAt(ch.birthDate,curMd.end)}))+'</div></div>';
 }
 /* ---- Mahadasha rows ---- */
 function adListHtml(md){
  var ads=[];
  try{ads=antardashas(md);}catch(e){ads=[];}
  return ads.map(function(a){
   var isCur=curAd&&curAd.md===a.md&&curAd.ad===a.ad;
   return '<div class="dasha-tl-ad'+(isCur?' dasha-tl-now':'')+'">'
    +'<button type="button" class="dasha-tl-ad-btn" data-md="'+escXml(a.md)+'" data-ad="'+escXml(a.ad)+'" aria-expanded="'+(isCur?'true':'false')+'">'
    +'<span class="dasha-tl-titles"><span class="dasha-tl-name">'+escXml(planetName(a.ad)+" "+exStr(window.PSTR_timeline,"adW"))+'</span>'
    +'<span class="dasha-tl-dates">'+escXml(exFmtDate(a.start)+" \u2013 "+exFmtDate(a.end))+'</span></span>'
    +(isCur?'<span class="dasha-tag">'+escXml(exStr(window.PSTR_timeline,"now"))+'</span>':"")
    +'<span class="dasha-tl-chev" aria-hidden="true">\u203A</span></button>'
    +'<div class="dasha-tl-pds"'+(isCur?'':' hidden')+'></div></div>';
  }).join("");
 }
 function pdListHtml(ad){
  if(typeof moPDs!=="function")return "";
  var pds=[];
  try{pds=moPDs(ad);}catch(e){pds=[];}
  if(!pds.length)return "";
  return '<ul class="dasha-tl-pd-list">'+pds.map(function(p){
   var isCur=now>=p.start&&now<p.end;
   return '<li'+(isCur?' class="dasha-tl-now"':'')+'><span class="dasha-tl-pd-name">'+escXml(planetName(p.pd)+" "+exStr(window.PSTR_timeline,"pdW"))+(isCur?' <span class="dasha-tag">'+escXml(exStr(window.PSTR_timeline,"now"))+'</span>':'')+'</span><span class="dasha-tl-pd-dates">'+escXml(exFmtDate(p.start)+" \u2013 "+exFmtDate(p.end))+'</span></li>';
  }).join("")+'</ul>';
 }
 var rowsHtml=mds.map(function(m,idx){
  var c=EX_DASHA_COLOR[m.lord]||{bg:"#888888",fg:"#ffffff"};
  var isCur=curMd===m;
  return '<div class="dasha-tl-md'+(isCur?' dasha-tl-now':'')+'">'
   +'<button type="button" class="dasha-tl-md-btn" data-idx="'+idx+'" aria-expanded="'+(isCur?'true':'false')+'">'
   +'<span class="dasha-tl-dot" style="background:'+c.bg+'"></span>'
   +'<span class="dasha-tl-titles"><span class="dasha-tl-name">'+escXml(planetName(m.lord)+" "+exStr(window.PSTR_timeline,"mdW"))+'</span>'
   +'<span class="dasha-tl-dates">'+escXml(exFmtDate(m.start)+" \u2013 "+exFmtDate(m.end))+'</span>'
   +'<span class="dasha-tl-age">'+escXml(exFill(exStr(window.PSTR_timeline,"ageT"),{a1:exAgeAt(ch.birthDate,m.start),a2:exAgeAt(ch.birthDate,m.end)})+" \u00B7 "+exFill(exStr(window.PSTR_timeline,"yearsT"),{n:Math.round(m.years*10)/10}))+'</span></span>'
   +(isCur?'<span class="dasha-tag">'+escXml(exStr(window.PSTR_timeline,"now"))+'</span>':"")
   +'<span class="dasha-tl-chev" aria-hidden="true">\u203A</span></button>'
   +'<div class="dasha-tl-ads"'+(isCur?'':' hidden')+'></div></div>';
 }).join("");
 box.innerHTML='<div class="pred-sec dasha-timeline"><h3><span>'+escXml(exStr(window.PSTR_timeline,"title"))+'</span></h3>'
  +'<p class="hint">'+escXml(balLine)+'</p>'
  +nowHtml
  +'<div class="dasha-tl-list">'+rowsHtml+'</div></div>';
 /* Fill the current Mahadasha's Antardashas, and the current
    Antardasha's Pratyantardashas, at render. */
 var list=box.querySelector(".dasha-tl-list");
 list.querySelectorAll(".dasha-tl-md.dasha-tl-now").forEach(function(mdEl){
  var m=mds[+mdEl.querySelector(".dasha-tl-md-btn").dataset.idx];
  var adsBox=mdEl.querySelector(".dasha-tl-ads");
  adsBox.innerHTML=adListHtml(m);
  var curAdPds=adsBox.querySelector(".dasha-tl-ad.dasha-tl-now .dasha-tl-pds");
  if(curAdPds&&curAd)curAdPds.innerHTML=pdListHtml(curAd);
 });
 /* One listener on the fresh list (rebuilt every render, so the
    old listener dies with the old list). Tapping a Mahadasha or
    Antardasha lazily fills and toggles its children. */
 list.addEventListener("click",function(ev){
  var mdBtn=ev.target.closest?ev.target.closest(".dasha-tl-md-btn"):null;
  if(mdBtn){
   var mdEl=mdBtn.closest(".dasha-tl-md");
   var adsBox=mdEl.querySelector(".dasha-tl-ads");
   var open=mdBtn.getAttribute("aria-expanded")==="true";
   if(!adsBox.innerHTML)adsBox.innerHTML=adListHtml(mds[+mdBtn.dataset.idx]);
   adsBox.hidden=open;
   mdBtn.setAttribute("aria-expanded",open?"false":"true");
   return;
  }
  var adBtn=ev.target.closest?ev.target.closest(".dasha-tl-ad-btn"):null;
  if(adBtn){
   var adEl=adBtn.closest(".dasha-tl-ad");
   var pdsBox=adEl.querySelector(".dasha-tl-pds");
   var open2=adBtn.getAttribute("aria-expanded")==="true";
   if(!pdsBox.innerHTML){
    var md2=mds[+adEl.closest(".dasha-tl-md").querySelector(".dasha-tl-md-btn").dataset.idx];
    var ads2=[]; try{ads2=antardashas(md2);}catch(e){}
    for(var i=0;i<ads2.length;i++)if(ads2[i].md===adBtn.dataset.md&&ads2[i].ad===adBtn.dataset.ad)pdsBox.innerHTML=pdListHtml(ads2[i]);
   }
   pdsBox.hidden=open2;
   adBtn.setAttribute("aria-expanded",open2?"false":"true");
  }
 });
};
/* ---------- 3. Full report PDF ---------- */
function exReportLines(ch){
 var lines=[];
 var moonP=ch.planets[1];
 var pada=Math.floor((moonP.sid%(40/3))/(40/12))+1;
 lines.push("FULL HOROSCOPE REPORT");
 lines.push("");
 lines.push("Birth details");
 lines.push("Date of birth: "+fmtDateText(ch.dob));
 lines.push("Time of birth: "+(ch.unknown?"Unknown":(ch.tob||"")+" local"));
 lines.push("Place of birth: "+(ch.place||""));
 lines.push("Latitude: "+ch.lat+", Longitude: "+ch.lon+", Time zone offset: UTC "+(ch.tzoff>=0?"+":"")+ch.tzoff);
 lines.push("Gender: "+(ch.gender||""));
 lines.push("Ayanamsa (Lahiri): "+ch.aya.toFixed(2)+" degrees");
 lines.push("");
 lines.push("Lagna and Moon sign");
 lines.push("Lagna: "+SIGNS[ch.lagnaSign]+" "+(ch.unknown?"":fmtDeg(ch.ascSid)));
 lines.push("Moon sign: "+SIGNS[ch.moonSign]+", Nakshatra: "+moonP.nak+" pada "+pada);
 lines.push("");
 lines.push("Planet table");
 lines.push("Planet, Sign, Degree, Nakshatra, House, Dignity");
 for(var i=0;i<ch.planets.length;i++){
  var p=ch.planets[i];
  var state=[];
  if(p.retro)state.push("retrograde");
  if(p.combust)state.push("combust");
  if(p.exalted)state.push("exalted");
  if(p.debilitated)state.push("debilitated");
  if(p.varg)state.push("vargottama");
  lines.push(p.body+", "+SIGNS[p.sign]+", "+fmtDeg(p.sid)+", "+p.nak+", House "+p.house+", "+p.dignity+(state.length?", "+state.join(", "):""));
 }
 lines.push("");
 lines.push("Vimshottari Mahadasha list");
 var mds=exMds120(ch.birthDate,ch.planets[1].sid);
 for(var j=0;j<mds.length;j++){
  lines.push(mds[j].lord+" Mahadasha: "+exFmtDate(mds[j].start)+" to "+exFmtDate(mds[j].end)+" (age "+exAgeAt(ch.birthDate,mds[j].start)+" to "+exAgeAt(ch.birthDate,mds[j].end)+")");
 }
 lines.push("");
 lines.push("Yogas and doshas");
 var yogaSec=null;
 if(window.PRED_SECTIONS){
  for(var s=0;s<window.PRED_SECTIONS.length;s++)if(window.PRED_SECTIONS[s].id==="yoga")yogaSec=window.PRED_SECTIONS[s];
 }
 if(yogaSec){
  try{
   var yr=yogaSec.compute(ch);
   if(yr&&yr.items)for(var k=0;k<yr.items.length;k++)lines.push(yr.items[k].label+": "+exPlain(yr.items[k].text||""));
  }catch(e){lines.push("Yogas and doshas could not be computed.");}
 }else{
  lines.push("Yogas and doshas are listed in the Details screen of the site.");
 }
 lines.push("");
 lines.push("Predictions");
 if(window.PRED_SECTIONS){
  for(var s2=0;s2<window.PRED_SECTIONS.length;s2++){
   var sec=window.PRED_SECTIONS[s2];
   if(sec.id==="dashatable"||sec.id==="birthdetails"||sec.id==="yoga")continue;
   var res=null;
   try{res=sec.compute(ch);}catch(e){res=null;}
   if(!res||!res.items||!res.items.length)continue;
   var title=sec.id;
   try{if(typeof predSectionTitle==="function")title=predSectionTitle(sec.id,res.titleKey||sec.titleKey);}catch(e){}
   lines.push(title);
   for(var n=0;n<res.items.length;n++){
    var it=res.items[n];
    var txt=exPlain(it.text||"");
    if(txt)lines.push(it.label+": "+txt);
   }
   lines.push("");
  }
 }
 lines.push("Calculated in the browser with Astronomy Engine and the Lahiri ayanamsa. A reading is a tendency, not a promise.");
 return lines;
}
function exPrintableHtml(ch){
 var lines=exReportLines(ch);
 var body=lines.map(function(l){
  if(!l)return "<p>&nbsp;</p>";
  if(/^[A-Z][A-Za-z ]+$/.test(l)&&l===l.toUpperCase())return "<h2>"+escXml(l)+"</h2>";
  return "<p>"+escXml(l)+"</p>";
 }).join("");
 return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>Full horoscope report</title><style>body{font-family:Georgia,serif;max-width:700px;margin:24px auto;padding:0 16px;line-height:1.6}h1{font-size:24px}h2{font-size:18px;margin-top:24px}</style></head><body><h1>Full horoscope report</h1>"+body+"</body></html>";
}
window.renderReportPDF=function(ch){
 var box=document.getElementById("reportBox");
 if(!box||!ch)return;
 box.innerHTML='<div class="pred-sec"><h3><span>'+escXml(exStr(window.PSTR_report,"title"))+'</span></h3>'
  +'<p class="hint">'+escXml(exStr(window.PSTR_report,"hint"))+'</p>'
  +'<div><button id="exPdfBtn" type="button" class="btn btn-main" style="min-height:48px">'+escXml(exStr(window.PSTR_report,"btn"))+'</button></div>'
  +'<p class="hint">'+escXml(exStr(window.PSTR_report,"noteEn"))+'</p>'
  +'<div id="exPdfStatus" aria-live="polite"></div></div>';
 var btn=document.getElementById("exPdfBtn");
 var status=document.getElementById("exPdfStatus");
 function setStatus(msg){if(status)status.innerHTML='<p class="hint">'+escXml(msg)+'</p>';}
 btn.addEventListener("click",function(){
  try{
   var lines=exReportLines(ch);
   if(window.jspdf&&window.jspdf.jsPDF){
    var doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"});
    var y=18, page=1;
    doc.setFont("helvetica","bold"); doc.setFontSize(16);
    doc.text("Full Horoscope Report",14,y); y+=10;
    doc.setFont("helvetica","normal"); doc.setFontSize(11);
    function newPage(){
     doc.text(String(page),105,287,{align:"center"});
     doc.addPage(); page++; y=18;
    }
    for(var i=0;i<lines.length;i++){
     var l=lines[i];
     if(!l){y+=4;continue;}
     var bold=/^[A-Z][A-Za-z ]+$/.test(l)&&l===l.toUpperCase();
     doc.setFont("helvetica",bold?"bold":"normal");
     doc.setFontSize(bold?13:11);
     var wrapped=doc.splitTextToSize(l,170);
     for(var w=0;w<wrapped.length;w++){
      if(y>272)newPage();
      doc.text(wrapped[w],14,y); y+=bold?8:6;
     }
     if(bold)y+=2;
    }
    doc.text(String(page),105,287,{align:"center"});
    doc.save("full-horoscope-report.pdf");
    setStatus(exStr(window.PSTR_report,"ready"));
    return;
   }
   /* Fallback: printable report view in a new window. */
   var w=window.open("","_blank");
   if(!w){setStatus(exStr(window.PSTR_report,"fail"));return;}
   w.document.write(exPrintableHtml(ch));
   w.document.close();
   setStatus(exStr(window.PSTR_report,"noPdf"));
   try{w.focus();w.print();}catch(e){}
  }catch(e){
   setStatus(exStr(window.PSTR_report,"fail"));
  }
 });
};

