/* Transit charts and Prashna Kundali (Build 2026-11-17h).
   Transit: the current positions of all nine planets, computed with
   the site's own engine (Astronomy Engine plus Lahiri ayanamsa) for
   this very moment at the user's birth place, read against the natal
   chart: the house each transiting planet passes through from the
   natal lagna and from the natal Moon, and whether the transit is
   favourable by the classical gochara houses counted from the Moon.
   Prashna: a horary chart cast for the current moment at the user's
   birth place, answered the classical way: the ascendant and its
   lord, the house of the question and its lord, and the Moon. A
   verdict is given only when the factors clearly agree; otherwise
   the chart is said plainly not to give a clear answer. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_transit={en:{
 title:"Transits today",
 titleOn:"Transits on the chosen date",
 sumLabel:"Today",
 sumFav:"{fav} of the 9 transiting planets are in favourable houses from your Moon today.",
 sumNone:"None of the 9 transiting planets is in a favourable house from your Moon today.",
 sumBest:"The strongest support today comes from {planets}.",
 pickTitle:"Transits on any date",
 pickHint:"Pick a date to see the planets on that day, at your birth place.",
 pickBtn:"Show transit",
 pickToday:"Back to today",
 sumLabelOn:"On this date",
 sumFavOn:"{fav} of the 9 transiting planets are in favourable houses from your Moon on {date}.",
 sumNoneOn:"None of the 9 transiting planets is in a favourable house from your Moon on {date}.",
 sumBestOn:"The strongest support on that day comes from {planets}.",
 posOn:"Positions on {date}: ",
 lagnaOn:"Transit lagna at {place} on {date} is {sign}, lord {lord}.",
 noonNote:"Positions are read at local noon on the chosen date.",
 favTOn:"{planet} is in {sign}, the {house} house from your lagna and the {moonhouse} house from your Moon. This is a favourable transit. {area} goes well on that day.",
 unfavTOn:"{planet} is in {sign}, the {house} house from your lagna and the {moonhouse} house from your Moon. This is an unfavourable transit. {area} needs care on that day.",
 retroTOn:"{planet} is retrograde on that day, so its results come slowly, or an old matter returns.",
 favT:"{planet} is in {sign}, the {house} house from your lagna and the {moonhouse} house from your Moon. This is a favourable transit. {area} goes well now.",
 unfavT:"{planet} is in {sign}, the {house} house from your lagna and the {moonhouse} house from your Moon. This is an unfavourable transit. {area} needs care now.",
 retroT:"{planet} is retrograde, so its results come slowly, or an old matter returns.",
 sadeLabel:"Saturn: Sade Sati",
 sade1:"Saturn is passing the 12th house from your Moon. This is Sade Sati, the first phase.",
 sade2:"Saturn is passing the 1st house from your Moon, over the Moon itself. This is Sade Sati, the second phase, the peak.",
 sade3:"Saturn is passing the 2nd house from your Moon. This is Sade Sati, the third and last phase.",
 dhaiya:"Saturn is passing the {house} house from your Moon. This is Dhaiya, Saturn's two-and-a-half year transit.",
 sadeNone:"Saturn is passing the {house} house from your Moon. This is neither Sade Sati nor Dhaiya.",
 areaSun:"Authority, father, health and government work",
 areaMoon:"Mind, peace, mother and daily comfort",
 areaMars:"Courage, energy, property and disputes",
 areaMercury:"Speech, trade, study and documents",
 areaJupiter:"Wisdom, children, fortune and teachers",
 areaVenus:"Love, comfort, luxury and marriage",
 areaSaturn:"Work, patience, duty and delays",
 areaRahu:"Ambition, foreign things and sudden change",
 areaKetu:"Detachment, insight and spiritual matters",
 chartTitle:"Transit chart",
 chartHint:"The chart of the sky on the chosen date, at your birth place. Compare it with your birth chart to see which houses the planets are passing.",
 retroTitle:"Retrograde calendar",
 retroHint:"When each planet turns retrograde and direct again this year. A retrograde planet's results come slowly, or an old matter returns.",
 retroPlanet:"Planet",
 retroFrom:"Retrograde from",
 retroTo:"Direct from",
 retroNow:"Retrograde now",
 retroNone:"No retrograde period this year.",
 retroYear:"Retrograde periods in {year}",
 retroBefore:"A period marked * began before 1 January of this year.",
 noPlace:"The birth place is not stored, so the transit chart cannot be cast."
},hi:{
 title:"आज के गोचर",
 titleOn:"चुनी हुई तारीख़ का गोचर",
 sumLabel:"आज",
 sumFav:"आज चंद्र से 9 गोचर ग्रहों में से {fav} शुभ भावों में हैं।",
 sumNone:"आज चंद्र से 9 गोचर ग्रहों में से कोई भी शुभ भाव में नहीं है।",
 sumBest:"आज सबसे बड़ा सहारा {planets} से मिलता है।",
 pickTitle:"किसी भी तारीख़ का गोचर",
 pickHint:"किसी दिन के ग्रह देखने के लिए तारीख़ चुनें, आपके जन्म स्थान पर।",
 pickBtn:"गोचर देखें",
 pickToday:"आज पर वापस जाएँ",
 sumLabelOn:"इस तारीख़ को",
 sumFavOn:"{date} को चंद्र से 9 गोचर ग्रहों में से {fav} शुभ भावों में हैं।",
 sumNoneOn:"{date} को चंद्र से 9 गोचर ग्रहों में से कोई भी शुभ भाव में नहीं है।",
 sumBestOn:"उस दिन सबसे बड़ा सहारा {planets} से मिलता है।",
 posOn:"{date} की स्थितियाँ: ",
 lagnaOn:"{date} को {place} में गोचर लग्न {sign} है, स्वामी {lord}।",
 noonNote:"चुनी हुई तारीख़ के स्थानीय दोपहर की स्थितियाँ दिखाई गई हैं।",
 favTOn:"{planet} {sign} में है, लग्न से {house} भाव और चंद्र से {moonhouse} भाव में। यह शुभ गोचर है। {area} उस दिन अच्छा चलता है।",
 unfavTOn:"{planet} {sign} में है, लग्न से {house} भाव और चंद्र से {moonhouse} भाव में। यह अशुभ गोचर है। {area} में उस दिन सावधानी चाहिए।",
 retroTOn:"{planet} उस दिन वक्री है, इसलिए इसके फल धीरे आते हैं, या कोई पुराना मामला लौटता है।",
 favT:"{planet} {sign} में है, लग्न से {house} भाव और चंद्र से {moonhouse} भाव में। यह शुभ गोचर है। {area} अभी अच्छा चलता है।",
 unfavT:"{planet} {sign} में है, लग्न से {house} भाव और चंद्र से {moonhouse} भाव में। यह अशुभ गोचर है। {area} में अभी सावधानी चाहिए।",
 retroT:"{planet} वक्री है, इसलिए इसके फल धीरे आते हैं, या कोई पुराना मामला लौटता है।",
 sadeLabel:"शनि: साढ़े साती",
 sade1:"शनि आपके चंद्र से 12वें भाव से गुजर रहा है। यह साढ़े साती है, पहला चरण।",
 sade2:"शनि आपके चंद्र से पहले भाव से, चंद्र के ऊपर से गुजर रहा है। यह साढ़े साती है, दूसरा चरण, चरम।",
 sade3:"शनि आपके चंद्र से दूसरे भाव से गुजर रहा है। यह साढ़े साती है, तीसरा और अंतिम चरण।",
 dhaiya:"शनि आपके चंद्र से {house} भाव से गुजर रहा है। यह ढैया है, शनि का ढाई साल का गोचर।",
 sadeNone:"शनि आपके चंद्र से {house} भाव से गुजर रहा है। यह न साढ़े साती है, न ढैया।",
 areaSun:"अधिकार, पिता, स्वास्थ्य और सरकारी काम",
 areaMoon:"मन, शांति, माता और रोज़ का सुख",
 areaMars:"साहस, ऊर्जा, संपत्ति और विवाद",
 areaMercury:"वाणी, व्यापार, पढ़ाई और दस्तावेज़",
 areaJupiter:"ज्ञान, संतान, भाग्य और गुरु",
 areaVenus:"प्रेम, सुख, विलास और विवाह",
 areaSaturn:"काम, धैर्य, कर्तव्य और देरी",
 areaRahu:"महत्वाकांक्षा, विदेशी चीज़ें और अचानक बदलाव",
 areaKetu:"वैराग्य, अंतर्दृष्टि और आध्यात्मिक बातें",
 chartTitle:"गोचर कुंडली",
 chartHint:"चुनी हुई तारीख़ के आकाश की कुंडली, आपके जन्म स्थान पर। अपनी जन्म कुंडली से मिलाकर देखें कि ग्रह किन भावों से गुजर रहे हैं।",
 retroTitle:"वक्री कैलेंडर",
 retroHint:"इस साल कौन सा ग्रह कब वक्री होता है और कब फिर मार्गी होता है। वक्री ग्रह के फल धीरे आते हैं, या कोई पुराना मामला लौटता है।",
 retroPlanet:"ग्रह",
 retroFrom:"वक्री, से",
 retroTo:"मार्गी, से",
 retroNow:"अभी वक्री",
 retroNone:"इस साल कोई वक्री काल नहीं है।",
 retroYear:"{year} में वक्री काल",
 retroBefore:"तारांकित (*) काल इस साल के 1 जनवरी से पहले शुरू हुआ था।",
 noPlace:"जन्म स्थान सहेजा नहीं गया है, इसलिए गोचर कुंडली नहीं बनाई जा सकती।"
},bn:{
 title:"আজকের গোচর",
 titleOn:"বেছে নেওয়া তারিখের গোচর",
 sumLabel:"আজ",
 sumFav:"আজ চন্দ্র থেকে ৯টি গোচর গ্রহের মধ্যে {fav}টি শুভ ভাবে আছে।",
 sumNone:"আজ চন্দ্র থেকে ৯টি গোচর গ্রহের কোনোটিই শুভ ভাবে নেই।",
 sumBest:"আজ সবচেয়ে বড় সহায়তা আসছে {planets} থেকে।",
 pickTitle:"যেকোনো তারিখের গোচর",
 pickHint:"সেই দিনের গ্রহ দেখতে একটি তারিখ বেছে নিন, আপনার জন্মস্থানে।",
 pickBtn:"গোচর দেখুন",
 pickToday:"আজকে ফিরুন",
 sumLabelOn:"এই তারিখে",
 sumFavOn:"{date}-এ চন্দ্র থেকে ৯টি গোচর গ্রহের মধ্যে {fav}টি শুভ ভাবে আছে।",
 sumNoneOn:"{date}-এ চন্দ্র থেকে ৯টি গোচর গ্রহের কোনোটিই শুভ ভাবে নেই।",
 sumBestOn:"সেদিন সবচেয়ে বড় সহায়তা আসছে {planets} থেকে।",
 posOn:"{date}-এর অবস্থান: ",
 lagnaOn:"{date}-এ {place}-এ গোচর লগ্ন {sign}, অধিপতি {lord}।",
 noonNote:"বেছে নেওয়া তারিখের স্থানীয় দুপুরের অবস্থান দেখানো হয়েছে।",
 favTOn:"{planet} {sign}-এ আছে, লগ্ন থেকে {house} ভাবে এবং চন্দ্র থেকে {moonhouse} ভাবে। এটি শুভ গোচর। {area} সেদিন ভালো চলছে।",
 unfavTOn:"{planet} {sign}-এ আছে, লগ্ন থেকে {house} ভাবে এবং চন্দ্র থেকে {moonhouse} ভাবে। এটি অশুভ গোচর। {area}-এ সেদিন সাবধানতা দরকার।",
 retroTOn:"{planet} সেদিন বক্রী, তাই এর ফল ধীরে আসে, বা কোনো পুরনো বিষয় ফিরে আসে।",
 favT:"{planet} {sign}-এ আছে, লগ্ন থেকে {house} ভাবে এবং চন্দ্র থেকে {moonhouse} ভাবে। এটি শুভ গোচর। {area} এখন ভালো চলছে।",
 unfavT:"{planet} {sign}-এ আছে, লগ্ন থেকে {house} ভাবে এবং চন্দ্র থেকে {moonhouse} ভাবে। এটি অশুভ গোচর। {area}-এ এখন সাবধানতা দরকার।",
 retroT:"{planet} বক্রী, তাই এর ফল ধীরে আসে, বা কোনো পুরনো বিষয় ফিরে আসে।",
 sadeLabel:"শনি: সাড়ে সাতি",
 sade1:"শনি আপনার চন্দ্র থেকে ১২শ ভাব দিয়ে যাচ্ছে। এটি সাড়ে সাতি, প্রথম পর্যায়।",
 sade2:"শনি আপনার চন্দ্র থেকে ১ম ভাব দিয়ে, চন্দ্রের উপর দিয়ে যাচ্ছে। এটি সাড়ে সাতি, দ্বিতীয় পর্যায়, চরম।",
 sade3:"শনি আপনার চন্দ্র থেকে ২য় ভাব দিয়ে যাচ্ছে। এটি সাড়ে সাতি, তৃতীয় ও শেষ পর্যায়।",
 dhaiya:"শনি আপনার চন্দ্র থেকে {house} ভাব দিয়ে যাচ্ছে। এটি ঢাইয়া, শনির আড়াই বছরের গোচর।",
 sadeNone:"শনি আপনার চন্দ্র থেকে {house} ভাব দিয়ে যাচ্ছে। এটি সাড়ে সাতিও নয়, ঢাইয়াও নয়।",
 areaSun:"কর্তৃত্ব, পিতা, স্বাস্থ্য ও সরকারি কাজ",
 areaMoon:"মন, শান্তি, মা ও দৈনন্দিন সুখ",
 areaMars:"সাহস, শক্তি, সম্পত্তি ও বিবাদ",
 areaMercury:"বাক্য, ব্যবসা, পড়াশোনা ও কাগজপত্র",
 areaJupiter:"জ্ঞান, সন্তান, ভাগ্য ও গুরু",
 areaVenus:"প্রেম, সুখ, বিলাস ও বিবাহ",
 areaSaturn:"কাজ, ধৈর্য, কর্তব্য ও দেরি",
 areaRahu:"উচ্চাকাঙ্ক্ষা, বিদেশি বিষয় ও হঠাৎ পরিবর্তন",
 areaKetu:"বৈরাগ্য, অন্তর্দৃষ্টি ও আধ্যাত্মিক বিষয়",
 chartTitle:"গোচর কুণ্ডলী",
 chartHint:"বেছে নেওয়া তারিখের আকাশের কুণ্ডলী, আপনার জন্মস্থানে। আপনার জন্ম কুণ্ডলীর সঙ্গে মিলিয়ে দেখুন গ্রহগুলো কোন ভাব দিয়ে যাচ্ছে।",
 retroTitle:"বক্রী ক্যালেন্ডার",
 retroHint:"এই বছর কোন গ্রহ কখন বক্রী হয় এবং কখন আবার মার্গী হয়। বক্রী গ্রহের ফল ধীরে আসে, বা কোনো পুরনো বিষয় ফিরে আসে।",
 retroPlanet:"গ্রহ",
 retroFrom:"বক্রী, থেকে",
 retroTo:"মার্গী, থেকে",
 retroNow:"এখন বক্রী",
 retroNone:"এই বছর কোনো বক্রী কাল নেই।",
 retroYear:"{year} সালে বক্রী কাল",
 retroBefore:"তারকা চিহ্নিত (*) কাল এই বছরের ১ জানুয়ারির আগে শুরু হয়েছিল।",
 noPlace:"জন্মস্থান সংরক্ষিত নেই, তাই গোচর কুণ্ডলী তৈরি করা যাবে না।"
}};
function trT(k){
 const tbl=window.PSTR_transit; if(!tbl)return k;
 const d=tbl[lang]||tbl.en; return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function trFill(s,vars){let o=s; for(const k in vars){let v=String(vars[k]); if(lang==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];}); o=o.split("{"+k+"}").join(v);} return o;}
/* Ordinal in the current language: "11th" / "11वें" / "১১তম". */
function trOrd(n){
 if(lang==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if(lang==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 return yoOrd(n);
}
/* Classical gochara: the houses from the natal Moon in which a
   transiting planet is favourable. */
const TR_GOOD={
 Sun:[3,6,10,11], Moon:[1,3,6,7,10,11], Mars:[3,6,11],
 Mercury:[2,4,6,8,10,11], Jupiter:[2,5,7,9,11],
 Venus:[1,2,3,4,5,8,9,11,12], Saturn:[3,6,11],
 Rahu:[3,6,10,11], Ketu:[3,6,11]
};
const TR_BODIES=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
function trDateStr(d){
 try{return new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(d);}catch(e){return d.toDateString();}
}
function trTimeStr(d){
 try{return new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{hour:"numeric",minute:"2-digit"}).format(d);}catch(e){return d.toTimeString().slice(0,5);}
}
function trHouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
/* Transit on any date: a picked date (YYYY-MM-DD) is read at local
   noon at the birth place, so the transit lagna is the noon lagna.
   null means today. */
var trPickISO=null;
function trTodayISO(){const d=new Date();const p=function(n){return String(n).padStart(2,"0");};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());}
function trPickDate(iso,ch){
 const parts=String(iso).split("-"); if(parts.length!==3)return null;
 const y=+parts[0],m=+parts[1],d=+parts[2]; if(!y||m<1||m>12||d<1||d>31)return null;
 const tz=(ch&&typeof ch.tzoff==="number")?ch.tzoff:0;
 return new Date(Date.UTC(y,m-1,d)+(12-tz)*3600000);
}
/* Transit planets without a stored place: sidereal longitudes from
   the site's own engine, houses counted from the natal lagna. The
   transit lagna itself cannot be told without a place. */
function trFallbackPlanets(now){
 const out=[];
 let sunSid=null;
 TR_BODIES.forEach(function(b){
  let sid=null;
  try{sid=sidLon(b,now);}catch(e){sid=null;}
  if(sid==null)return;
  if(b==="Sun")sunSid=sid;
  const sign=Math.floor(sid/30), deg=sid%30;
  const dg=dignityOf(b,sign,deg);
  let sp=0;
  try{const p3=new Date(now.getTime()-3*3600000), n3=new Date(now.getTime()+3*3600000); sp=norm180(geoLon(b,n3)-geoLon(b,p3))/0.25;}catch(e){sp=0;}
  out.push({body:b,sid:sid,sign:sign,deg:deg,dignity:dg.dignity,exalted:dg.exalted,debilitated:dg.debilitated,retro:sp<0,combust:false,speed:sp});
 });
 if(sunSid!=null)out.forEach(function(p){
  if(p.body==="Sun")return;
  let orb=null; try{orb=COMBUST[p.body];}catch(e){}
  if(orb!=null){if(p.body==="Mercury"&&p.retro)orb=12; if(p.body==="Venus"&&p.retro)orb=8; p.combust=Math.abs(norm180(p.sid-sunSid))<orb;}
 });
 return out;
}
function computeTransit(ch){
 let now=new Date(), picked=false;
 if(trPickISO){const pd=trPickDate(trPickISO,ch); if(pd){now=pd; picked=true;}}
 const items=[];
 let tr=null, trPlanets=null, trLagna=null;
 try{
  if(ch.lat!=null&&ch.lon!=null){
   tr=computeChart({utcDate:now,lat:ch.lat,lon:ch.lon,unknown:false});
   trPlanets=tr.planets; trLagna=tr.lagnaSign;
  }
 }catch(e){tr=null;}
 if(!trPlanets)trPlanets=trFallbackPlanets(now);
 if(!trPlanets||!trPlanets.length)return {id:"transit",titleKey:picked?"titleOn":"title",items:[]};
 const dateStr=trDateStr(now);
 let favCount=0; const favNames=[], posLines=[];
 TR_BODIES.forEach(function(b){
  const tp=fuPl({planets:trPlanets},b); if(!tp)return;
  const hLagna=trHouseFrom(tp.sign,ch.lagnaSign);
  const hMoon=trHouseFrom(tp.sign,ch.moonSign);
  const good=TR_GOOD[b].indexOf(hMoon)>=0;
  if(good){favCount++; favNames.push(planetName(b));}
  posLines.push(planetName(b)+" "+signName(tp.sign)+" "+fmtDeg(tp.sid)+", "+yoOrd(hLagna)+" house from lagna, "+yoOrd(hMoon)+" from Moon"+(tp.retro?", retrograde":"")+(tp.combust?", combust":"")+".");
 });
 /* Summary first: how many planets are favourable on this date. */
 const sumText=picked
  ?((favCount>0?trFill(trT("sumFavOn"),{fav:String(favCount),date:dateStr}):trFill(trT("sumNoneOn"),{date:dateStr}))
   +(favNames.length?" "+trFill(trT("sumBestOn"),{planets:favNames.join(", ")}):""))
  :((favCount>0?trFill(trT("sumFav"),{fav:String(favCount)}):trT("sumNone"))
   +(favNames.length?" "+trFill(trT("sumBest"),{planets:favNames.join(", ")}):""));
 const sumReasons=["Transit date: "+dateStr+"."];
 if(picked)sumReasons.push(trT("noonNote"));
 if(trLagna!=null)sumReasons.push(picked
  ?trFill(trT("lagnaOn"),{place:ch.place||"the birth place",date:dateStr,sign:signName(trLagna),lord:planetName(LORDS[trLagna])})
  :"Transit lagna at "+(ch.place||"the birth place")+" now is "+signName(trLagna)+", lord "+planetName(LORDS[trLagna])+".");
 sumReasons.push((picked?trFill(trT("posOn"),{date:dateStr}):"Positions today: ")+posLines.join(" "));
 items.push({label:(picked?trT("sumLabelOn"):trT("sumLabel"))+" · "+dateStr,text:sumText,reasons:sumReasons});
 /* Sade Sati and Dhaiya: Saturn's house from the natal Moon. */
 const sat=fuPl({planets:trPlanets},"Saturn");
 if(sat){
  const hMoon=trHouseFrom(sat.sign,ch.moonSign);
  const hLagna=trHouseFrom(sat.sign,ch.lagnaSign);
  let sadeText;
  if(hMoon===12)sadeText=trT("sade1");
  else if(hMoon===1)sadeText=trT("sade2");
  else if(hMoon===2)sadeText=trT("sade3");
  else if(hMoon===4||hMoon===8)sadeText=trFill(trT("dhaiya"),{house:trOrd(hMoon)});
  else sadeText=trFill(trT("sadeNone"),{house:trOrd(hMoon)});
  items.push({label:trT("sadeLabel"),text:sadeText,reasons:[
   "Saturn is in "+signName(sat.sign)+" "+fmtDeg(sat.sid)+", "+digName(sat.dignity)+(sat.retro?", retrograde":"")+(sat.combust?", combust":"")+".",
   "That is the "+yoOrd(hLagna)+" house from the natal lagna and the "+yoOrd(hMoon)+" house from the natal Moon."
  ]});
 }
 /* One item per transiting planet. */
 TR_BODIES.forEach(function(b){
  const tp=fuPl({planets:trPlanets},b); if(!tp)return;
  const hLagna=trHouseFrom(tp.sign,ch.lagnaSign);
  const hMoon=trHouseFrom(tp.sign,ch.moonSign);
  const good=TR_GOOD[b].indexOf(hMoon)>=0;
  const vars={planet:planetName(b),sign:signName(tp.sign),house:trOrd(hLagna),moonhouse:trOrd(hMoon),area:trT("area"+b)};
  let text=trFill(trT(picked?(good?"favTOn":"unfavTOn"):(good?"favT":"unfavT")),vars);
  if(tp.retro)text+=" "+trFill(trT(picked?"retroTOn":"retroT"),{planet:planetName(b)});
  const reasons=[
   planetName(b)+" is in "+signName(tp.sign)+" "+fmtDeg(tp.sid)+", "+digName(tp.dignity)+(tp.exalted?", exalted":"")+(tp.debilitated?", debilitated":"")+(tp.retro?", retrograde":"")+(tp.combust?", combust":"")+".",
   "From the natal Moon it is in the "+yoOrd(hMoon)+" house; the classical favourable houses for "+planetName(b)+" from the Moon are "+TR_GOOD[b].map(yoOrd).join(", ")+".",
   "From the natal lagna it is in the "+yoOrd(hLagna)+" house."
  ];
  items.push({label:planetName(b)+" · "+signName(tp.sign),text:text,reasons:reasons});
 });
 return {id:"transit",titleKey:picked?"titleOn":"title",items:items};
}
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push({id:"transit",compute:computeTransit});
/* Transit on any date: date picker box at the top of the transit
   section. Picking a date re-renders the predictions with the
   transit read at local noon on that date; "Back to today" clears
   the pick. The picker is re-inserted on every render, so language
   switches keep the picked date. */
function renderTransitPicker(ch){
 const sec=document.querySelector('.pred-sec[data-sec="transit"]');
 if(!sec)return;
 const old=sec.querySelector(".tr-picker"); if(old)old.remove();
 const box=document.createElement("div");
 box.className="any-topic tr-picker";
 box.innerHTML='<h3>'+trT("pickTitle")+'</h3><p class="hint">'+trT("pickHint")+'</p>'
  +'<div class="any-row"><input type="date" class="tr-date" value="'+(trPickISO||trTodayISO())+'" aria-label="'+trT("pickTitle")+'">'
  +'<button type="button" class="tr-show">'+trT("pickBtn")+'</button></div>'
  +(trPickISO?'<div class="any-row"><button type="button" class="tr-back">'+trT("pickToday")+'</button></div>':"");
 box.querySelector(".tr-show").addEventListener("click",function(){
  const v=box.querySelector(".tr-date").value;
  if(!v)return;
  trPickISO=v;
  try{renderPredictions(ch);}catch(e){}
  try{const el=document.querySelector('.pred-sec[data-sec="transit"]'); if(el){el.scrollIntoView(); window.scrollBy(0,-70);}}catch(e){}
 });
 const back=box.querySelector(".tr-back");
 if(back)back.addEventListener("click",function(){trPickISO=null;try{renderPredictions(ch);}catch(e){}});
 const h3=sec.querySelector("h3"); if(h3)h3.after(box); else sec.prepend(box);
}
/* ---------- Transit chart wheel for any date (Build 2026-11-20b) ---------- */
/* The transit chart is the sky on the chosen date, at the birth place,
   drawn with the same wheel as the birth chart, so the new measured
   cell layout (no overlap) applies here too. The swap follows the
   withVarga pattern: the natal chart is restored afterwards. */
function withTransitChart(dateISO,ch,fn){
 if(!ch||ch.lat==null||ch.lon==null)return fn();
 const parts=dateISO.split("-").map(Number);
 if(parts.length!==3||!parts[0])return fn();
 const utcNoon=new Date(Date.UTC(parts[0],parts[1]-1,parts[2],12)-(ch.tzoff||5.5)*3600000);
 let tr=null;
 try{tr=computeChart({utcDate:utcNoon,lat:ch.lat,lon:ch.lon,unknown:false});}catch(e){tr=null;}
 if(!tr)return fn();
 const saved={current:current,currentStyle:currentStyle,chartMode:chartMode};
 current=tr; currentStyle="north"; chartMode="rasi";
 try{return fn();}
 finally{current=saved.current; currentStyle=saved.currentStyle; chartMode=saved.chartMode;}
}
window.renderTransitChart=function(ch){
 const box=document.getElementById("transitChartBox");
 if(!box||!ch)return;
 if(ch.lat==null||ch.lon==null){box.innerHTML='<p class="hint">'+trT("noPlace")+'</p>'; return;}
 const iso=trPickISO||trTodayISO();
 const svg=withTransitChart(iso,ch,function(){return chartSVGString(true);});
 box.innerHTML='<div class="any-topic"><h3>'+trT("chartTitle")+'</h3><p class="hint">'+trT("chartHint")+'</p>'
  +'<div class="any-row"><input type="date" class="tr-chart-date" value="'+iso+'" aria-label="'+trT("chartTitle")+'">'
  +'<button type="button" class="tr-chart-show">'+trT("pickBtn")+'</button></div>'
  +'<div class="chart-wrap"><div class="chart">'+svg+'</div></div></div>';
 const tCard=box.closest(".card"); if(tCard)tCard.style.display="block";
 const btn=box.querySelector(".tr-chart-show");
 if(btn)btn.addEventListener("click",function(){
  const v=box.querySelector(".tr-chart-date").value;
  if(!v)return;
  trPickISO=v;
  try{renderPredictions(ch);}catch(e){}
  window.renderTransitChart(ch);
 });
};
/* ---------- Retrograde calendar for the year (Build 2026-11-20b) ---------- */
/* Scans the year day by day, using the same speed check as the
   ephemeris (exSpeed, negative means retrograde). The scan runs from
   1 December of the previous year to 31 January of the next, so a
   period that starts before 1 January or ends after 31 December is
   still dated correctly. Only the five planets that turn retrograde
   are listed. */
window.renderRetroCalendar=function(ch){
 const box=document.getElementById("retroBox");
 if(!box||!ch)return;
 if(typeof exSpeed!=="function"){box.innerHTML=""; return;}
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const nowLocal=new Date(Date.now()+tzoff*3600000);
 const year=nowLocal.getUTCFullYear();
 const bodies=["Mercury","Venus","Mars","Jupiter","Saturn"];
 const isoOf=function(d){return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0");};
 const fmtD=function(iso){return fmtDateText(iso);};
 let rows=[];
 for(const b of bodies){
  let periods=[], inRetro=false, startISO=null;
  const scanStart=new Date(Date.UTC(year-1,11,1,12));
  const scanEnd=new Date(Date.UTC(year+1,0,31,12));
  for(let d=new Date(scanStart);d<=scanEnd;d=new Date(d.getTime()+86400000)){
   let sp;
   try{sp=exSpeed(b,d);}catch(e){sp=0;}
   const retro=sp<0;
   if(retro&&!inRetro){inRetro=true; startISO=isoOf(d);}
   if(!retro&&inRetro){inRetro=false; periods.push({from:startISO,to:isoOf(d)});}
  }
  if(inRetro)periods.push({from:startISO,to:null});
  const yrStart=year+"-01-01", yrEnd=year+"-12-31";
  for(const p of periods){
   if(p.to&&p.to<yrStart)continue;
   if(p.from>yrEnd)continue;
   const from=p.from<yrStart?yrStart:p.from;
   const to=!p.to||p.to>yrEnd?null:p.to;
   rows.push({body:b,from:from,to:to,open:!p.to||p.to>yrEnd,startedBefore:p.from<yrStart});
  }
 }
 let html='<div class="any-topic"><h3>'+trT("retroTitle")+'</h3><p class="hint">'+trT("retroHint")+'</p>';
 html+='<p class="hint"><b>'+trFill(trT("retroYear"),{year:String(year)})+'</b></p>';
 if(!rows.length){html+='<p class="hint">'+trT("retroNone")+'</p>';}
 else{
  html+='<div class="twrap"><table class="retro-table"><thead><tr><th>'+trT("retroPlanet")+'</th><th>'+trT("retroFrom")+'</th><th>'+trT("retroTo")+'</th></tr></thead><tbody>';
  for(const r of rows){
   const todayISO=isoOf(nowLocal);
   const nowRetro=r.from<=todayISO&&(!r.to||r.to>=todayISO);
   html+='<tr><td><b>'+planetName(r.body)+'</b>'+(nowRetro?' <span class="dasha-tag">'+trT("retroNow")+'</span>':'')+'</td><td>'+fmtD(r.from)+(r.startedBefore?' *':'')+'</td><td>'+(r.to?fmtD(r.to):(r.open?'...':''))+'</td></tr>';
  }
  html+='</tbody></table></div>';
  if(rows.some(function(r){return r.startedBefore;}))html+='<p class="hint">* '+trT("retroBefore")+'</p>';
 }
 html+='</div>';
 box.innerHTML=html;
 const rCard=box.closest(".card"); if(rCard)rCard.style.display="block";
};
/* ---------- Prashna Kundali ---------- */
const PR_STR={
 title:{en:"Prashna Kundali (Ask a question)",hi:"प्रश्न कुंडली (प्रश्न पूछें)",bn:"প্রশ্ন কুণ্ডলী (প্রশ্ন করুন)"},
 hint:{en:"Pick a life area, or type your question. A chart is cast for this very moment, at your birth place, and answered the classical way: the ascendant and its lord, the house of the question and its lord, and the Moon.",hi:"कोई जीवन क्षेत्र चुनें, या अपना प्रश्न लिखें। इसी क्षण की, आपके जन्म स्थान की कुंडली बनाई जाती है, और शास्त्रीय तरीके से उत्तर दिया जाता है: लग्न और उसका स्वामी, प्रश्न का भाव और उसका स्वामी, और चंद्र।",bn:"একটি জীবনের ক্ষেত্র বেছে নিন, বা আপনার প্রশ্নটি লিখুন। এই মুহূর্তের, আপনার জন্মস্থানের কুণ্ডলী তৈরি করা হয়, এবং শাস্ত্রীয় উপায়ে উত্তর দেওয়া হয়: লগ্ন ও তার অধিপতি, প্রশ্নের ভাব ও তার অধিপতি, এবং চন্দ্র।"},
 pickPh:{en:"Pick a life area",hi:"जीवन क्षेत्र चुनें",bn:"জীবনের ক্ষেত্র বেছে নিন"},
 typePh:{en:"Or type your question...",hi:"या अपना प्रश्न लिखें...",bn:"বা আপনার প্রশ্নটি লিখুন..."},
 go:{en:"Ask",hi:"पूछें",bn:"জিজ্ঞাসা করুন"},
 stepSubject:{en:"1. Pick a life area",hi:"1. जीवन क्षेत्र चुनें",bn:"১. জীবনের ক্ষেত্র বেছে নিন"},
 stepQuestion:{en:"2. Ask your question",hi:"2. अपना प्रश्न पूछें",bn:"২. আপনার প্রশ্নটি জিজ্ঞাসা করুন"},
 stepPlace:{en:"3. Place and number (optional)",hi:"3. स्थान और संख्या (वैकल्पिक)",bn:"৩. স্থান ও সংখ্যা (ঐচ্ছিক)"},
 placePh:{en:"Place, for example Kolkata",hi:"स्थान, जैसे कोलकाता",bn:"স্থান, যেমন কলকাতা"},
 placeHint:{en:"Tap Find place after typing a place, or leave it empty to use your birth place.",hi:"स्थान लिखने के बाद Find place दबाएँ, या खाली छोड़ दें तो जन्म स्थान उपयोग होगा।",bn:"স্থান লেখার পর Find place চাপুন, বা খালি রাখলে জন্মস্থান ব্যবহার হবে।"},
 numberPh:{en:"Number 1 to 249 (optional)",hi:"संख्या 1 से 249 (वैकल्पिक)",bn:"সংখ্যা ১ থেকে ২৪৯ (ঐচ্ছিক)"},
 numberHint:{en:"A number from 1 to 249 sets the lagna by the KP method. Leave it empty to use the lagna of the moment.",hi:"1 से 249 की संख्या KP विधि से लग्न तय करती है। खाली छोड़ने पर इसी क्षण का लग्न उपयोग होगा।",bn:"১ থেকে ২৪৯-এর মধ্যে একটি সংখ্যা KP পদ্ধতিতে লগ্ন নির্ধারণ করে। খালি রাখলে এই মুহূর্তের লগ্ন ব্যবহার হবে।"},
 castBtn:{en:"Cast chart and answer",hi:"कुंडली बनाएँ और उत्तर देखें",bn:"কুণ্ডলী তৈরি করুন ও উত্তর দেখুন"},
 needQuestion:{en:"Write your question first, then cast the chart.",hi:"पहले अपना प्रश्न लिखें, फिर कुंडली बनाएँ।",bn:"আগে আপনার প্রশ্নটি লিখুন, তারপর কুণ্ডলী তৈরি করুন।"},
 needSubject:{en:"Pick a life area, or type a question the system can map to a house.",hi:"कोई जीवन क्षेत्र चुनें, या ऐसा प्रश्न लिखें जिसे किसी भाव से जोड़ा जा सके।",bn:"একটি জীবনের ক্ষেত্র বেছে নিন, বা এমন প্রশ্ন লিখুন যা কোনো ভাবের সঙ্গে মেলানো যায়।"},
 badNumber:{en:"The number must be between 1 and 249.",hi:"संख्या 1 से 249 के बीच होनी चाहिए।",bn:"সংখ্যাটি ১ থেকে ২৪৯-এর মধ্যে হতে হবে।"},
 cast:{en:"The chart could not be cast for this moment. Please try again.",hi:"इस क्षण की कुंडली नहीं बनाई जा सकी। कृपया फिर से कोशिश करें।",bn:"এই মুহূর্তের কুণ্ডলী তৈরি করা যায়নি। আবার চেষ্টা করুন।"},
 chartTitle:{en:"Prashna chart",hi:"प्रश्न कुंडली",bn:"প্রশ্ন কুণ্ডলী"},
 chartHint:{en:"The chart of this moment, at the place you chose. When you gave a number, the lagna is set by that number.",hi:"इस क्षण की कुंडली, आपके चुने स्थान पर। संख्या दी हो तो लग्न उसी से तय हुआ है।",bn:"এই মুহূর্তের কুণ্ডলী, আপনার বেছে নেওয়া স্থানে। সংখ্যা দিলে লগ্ন তা দিয়েই নির্ধারিত হয়েছে।"},
 numberLagna:{en:"Lagna by number {n}: {sign}.",hi:"संख्या {n} से लग्न: {sign}।",bn:"সংখ্যা {n} থেকে লগ্ন: {sign}।"},
 askAgain:{en:"Ask another question",hi:"दूसरा प्रश्न पूछें",bn:"আরেকটি প্রশ্ন করুন"},
 unmapped:{en:"This question cannot be mapped to any house. The prashna system cannot answer it.",hi:"इस प्रश्न को किसी भाव से नहीं जोड़ा जा सकता। प्रश्न प्रणाली इसका उत्तर नहीं दे सकती।",bn:"এই প্রশ্নটিকে কোনো ভাবের সঙ্গে মেলানো যায় না। প্রশ্ন পদ্ধতি এর উত্তর দিতে পারবে না।"},
 yes:{en:"Yes. {label} is indicated.",hi:"हाँ। {label} बनता है।",bn:"হ্যাঁ। {label} নির্দেশিত।"},
 yesSoon:{en:"Yes. {label} is indicated, and the time is near.",hi:"हाँ। {label} बनता है, और समय निकट है।",bn:"হ্যাঁ। {label} নির্দেশিত, এবং সময় কাছে।"},
 no:{en:"No. {label} is not indicated.",hi:"नहीं। {label} नहीं बनता।",bn:"না। {label} নির্দেশিত নয়।"},
 unclear:{en:"The chart does not give a clear answer on {label}.",hi:"इस कुंडली से {label} पर कोई स्पष्ट उत्तर नहीं मिलता।",bn:"এই চার্ট থেকে {label}-এর বিষয়ে কোনো স্পষ্ট উত্তর পাওয়া যায় না।"},
 castAt:{en:"Chart cast for {date}, {time}, at {place}.",hi:"कुंडली {date}, {time}, {place} के लिए बनाई गई।",bn:"কুণ্ডলী {date}, {time}, {place}-এর জন্য তৈরি।"},
 lagnaLine:{en:"Prashna lagna: {lagna}, lord {lord}. The house of the question is the {house} house, lord {hlord}.",hi:"प्रश्न लग्न: {lagna}, स्वामी {lord}। प्रश्न का भाव {house} भाव है, स्वामी {hlord}।",bn:"প্রশ্ন লগ্ন: {lagna}, অধিপতি {lord}। প্রশ্নের ভাব {house} ভাব, অধিপতি {hlord}।"},
 noPlace:{en:"The birth place is not stored, so a prashna chart cannot be cast for this moment.",hi:"जन्म स्थान सहेजा नहीं गया है, इसलिए इस क्षण की प्रश्न कुंडली नहीं बनाई जा सकती।",bn:"জন্মস্থান সংরক্ষিত নেই, তাই এই মুহূর্তের প্রশ্ন কুণ্ডলী তৈরি করা যাবে না।"}
};
function prStr(k){const d=PR_STR[k]; return (d&&(d[lang]||d.en))||k;}
let prChart=null;
function prCompute(ch,entry,pq,placeName){
 const now=new Date();
 /* Build 2026-11-28: the caller may pass an already-cast moment
    chart (place and KP number applied). Otherwise the chart is cast
    here at the birth place, as before. */
 if(!pq){
  if(ch.lat==null||ch.lon==null)return {error:"noPlace",now:now};
  try{pq=computeChart({utcDate:now,lat:ch.lat,lon:ch.lon,unknown:false});}catch(e){pq=null;}
  if(!pq||!pq.planets)return {error:"cast",now:now};
 }
 const lagna=pq.lagnaSign, l1=LORDS[lagna];
 const H=entry.houses[0];
 const lhSign=(lagna+H-1)%12, lh=LORDS[lhSign];
 const steps=[]; let forN=0, againstN=0;
 function step(score,note){steps.push({score:score,note:note}); if(score>0)forN+=score; else if(score<0)againstN+=-score;}
 function lordStrong(c,body){
  const p=fuPl(c,body); if(!p)return false;
  return p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.dignity==="Friend's sign"||[1,4,5,7,9,10].indexOf(p.house)>=0;
 }
 function lordWeak(c,body){
  const p=fuPl(c,body); if(!p)return false;
  return p.debilitated||p.combust||p.dignity==="Enemy's sign"||[6,8,12].indexOf(p.house)>=0;
 }
 /* 1. The lagna lord: a strong lagna lord says the question itself
    stands firm; a weak one says it does not. */
 const p1=fuPl(pq,l1);
 if(lordStrong(pq,l1))step(1,"The lagna lord "+planetName(l1)+" is strong: in "+signName(p1.sign)+", "+digName(p1.dignity)+", in the "+yoOrd(p1.house)+" house.");
 else if(lordWeak(pq,l1))step(-1,"The lagna lord "+planetName(l1)+" is weak: in "+signName(p1.sign)+", "+digName(p1.dignity)+", in the "+yoOrd(p1.house)+" house.");
 else step(0,"The lagna lord "+planetName(l1)+" is neither strong nor weak: in "+signName(p1.sign)+", "+digName(p1.dignity)+", in the "+yoOrd(p1.house)+" house.");
 /* 2. The lord of the house of the question. */
 const ph=fuPl(pq,lh);
 if(lordStrong(pq,lh))step(1,"The "+yoOrd(H)+" house lord "+planetName(lh)+" is strong: in "+signName(ph.sign)+", "+digName(ph.dignity)+", in the "+yoOrd(ph.house)+" house.");
 else if(lordWeak(pq,lh))step(-1,"The "+yoOrd(H)+" house lord "+planetName(lh)+" is weak: in "+signName(ph.sign)+", "+digName(ph.dignity)+", in the "+yoOrd(ph.house)+" house.");
 else step(0,"The "+yoOrd(H)+" house lord "+planetName(lh)+" is neither strong nor weak: in "+signName(ph.sign)+", "+digName(ph.dignity)+", in the "+yoOrd(ph.house)+" house.");
 /* 3. Who sits in, or aspects, the house of the question. */
 const BEN=["Jupiter","Venus","Mercury","Moon"], MAL=["Sun","Mars","Saturn","Rahu","Ketu"];
 const asps=fuAspectorsOfHouse(pq,H);
 const benAsp=asps.filter(function(a){return BEN.indexOf(a.body)>=0;});
 const malAsp=asps.filter(function(a){return MAL.indexOf(a.body)>=0;});
 if(benAsp.length&&!malAsp.length)step(1,"The "+yoOrd(H)+" house is held or aspected only by benefics: "+benAsp.map(function(a){return planetName(a.body);}).join(", ")+".");
 else if(malAsp.length&&!benAsp.length)step(-1,"The "+yoOrd(H)+" house is held or aspected only by malefics: "+malAsp.map(function(a){return planetName(a.body);}).join(", ")+".");
 else if(benAsp.length&&malAsp.length)step(0,"The "+yoOrd(H)+" house has both benefic and malefic influence: "+benAsp.map(function(a){return planetName(a.body);}).join(", ")+" and "+malAsp.map(function(a){return planetName(a.body);}).join(", ")+".");
 else step(0,"The "+yoOrd(H)+" house is empty and unaspected.");
 /* 4. The Moon: waxing and strong with benefics is good; waning,
    weak, combust, or with malefics is bad. */
 const moon=fuPl(pq,"Moon"), sun=fuPl(pq,"Sun");
 const elong=norm360(moon.sid-sun.sid);
 const waxing=elong>0&&elong<180;
 const moonBen=fuAspectorsOfPlanet(pq,"Moon").filter(function(a){return BEN.indexOf(a.body)>=0;});
 const moonMal=fuAspectorsOfPlanet(pq,"Moon").filter(function(a){return MAL.indexOf(a.body)>=0;});
 const moonStrong=lordStrong(pq,"Moon"), moonWeak=lordWeak(pq,"Moon");
 if(waxing&&moonStrong&&moonMal.length===0)step(1,"The Moon is waxing and strong in "+signName(moon.sign)+", "+digName(moon.dignity)+(moonBen.length?", with benefics: "+moonBen.map(function(a){return planetName(a.body);}).join(", "):"")+".");
 else if(!waxing&&(moonWeak||moon.combust||moonMal.length>0))step(-1,"The Moon is waning"+(moonWeak?", weak in "+signName(moon.sign)+", "+digName(moon.dignity):"")+(moon.combust?", combust":"")+(moonMal.length?", with malefics: "+moonMal.map(function(a){return planetName(a.body);}).join(", "):"")+".");
 else step(0,"The Moon is "+(waxing?"waxing":"waning")+" in "+signName(moon.sign)+", "+digName(moon.dignity)+(moon.combust?", combust":"")+".");
 /* 5. The lagna lord and the house lord joined, or apart. */
 if(yoConnected(pq,l1,lh))step(1,"The lagna lord "+planetName(l1)+" and the "+yoOrd(H)+" house lord "+planetName(lh)+" are joined: together, aspecting each other, or exchanging signs.");
 else{
  const fromLagna=trHouseFrom(ph.sign,p1.sign);
  if([6,8,12].indexOf(fromLagna)>=0)step(-1,"The "+yoOrd(H)+" house lord "+planetName(lh)+" sits in the "+yoOrd(fromLagna)+" house from the lagna lord, a dusthana, so the matter is blocked or delayed.");
  else step(0,"The lagna lord "+planetName(l1)+" and the "+yoOrd(H)+" house lord "+planetName(lh)+" are not joined.");
 }
 /* Current dasha, for timing questions: the running Mahadasha and
    Antardasha lords, read from the natal chart. */
 let dashaLine=null;
 try{
  const t=vimshottari(ch.birthDate,ch.planets[1].sid);
  const d=dashaAt(t,now);
  if(d)dashaLine="Current dasha: "+planetName(d.md)+" Mahadasha"+(d.ad?", "+planetName(d.ad)+" Antardasha":"")+".";
 }catch(e){}
 const score=forN-againstN;
 const verdict=score>=2?"yes":score<=-2?"no":"unclear";
 return {verdict:verdict,score:score,forN:forN,againstN:againstN,lagna:lagna,l1:l1,H:H,lh:lh,now:now,place:placeName||ch.place,steps:steps,dashaLine:dashaLine,timing:entry.kind==="timing"};
}
/* ---------- Prashna Kundali: the KP 1-249 number ---------- */
/* The KP 1-249 number names one sub-lord in the Vimshottari
   sequence, and the sub-lord's sign is the prashna lagna. Built
   from KP_SEQ/KP_YEARS, the same tables the KP section uses. Each
   star (13 deg 20 min) is divided among its nine sub-lords in
   proportion to their Vimshottari years out of the 120-year cycle,
   and a sub that crosses a sign boundary is split at the boundary,
   so the 249 numbers cover the zodiac exactly once, with no gaps
   and no number spanning a sign boundary. */
function prNumberSign(n){
 if(!n||n<1||n>249)return null;
 var seq=(typeof KP_SEQ!=="undefined"&&KP_SEQ)?KP_SEQ:["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
 var yrs=(typeof KP_YEARS!=="undefined"&&KP_YEARS)?KP_YEARS:{Ketu:7,Venus:20,Sun:6,Moon:10,Mars:7,Rahu:18,Jupiter:16,Saturn:19,Mercury:17};
 var starW=40/3, idx=0;
 for(var s=0;s<27;s++){
  var starStart=s*starW, acc=0;
  var startIdx=seq.indexOf(seq[s%9]);
  for(var k=0;k<9;k++){
   var sub=seq[(startIdx+k)%9];
   var w=starW*yrs[sub]/120;
   var start=starStart+acc, end=start+w;
   var sSign=Math.floor(start/30), eSign=Math.floor((end-1e-9)/30);
   if(sSign===eSign){
    idx++;
    if(n===idx)return sSign;
   }else{
    idx++;
    if(n===idx)return sSign;
    idx++;
    if(n===idx)return eSign;
   }
   acc+=w;
  }
 }
 return null;
}
/* A number-lagna replaces the moment lagna: the chart is cloned,
   the lagna and ascendant degree are set to the number's sign, and
   every planet's house is recomputed whole-sign from that lagna. */
function prApplyNumberLagna(pq,numSign){
 if(!pq||numSign==null)return pq;
 var q=Object.assign({},pq);
 q.lagnaSign=numSign;
 q.ascSid=numSign*30;
 q.planets=pq.planets.map(function(p){
  var c=Object.assign({},p);
  c.house=((p.sign-numSign+12)%12)+1;
  return c;
 });
 return q;
}
/* Render a chart wheel for a given chart object, without touching
   the natal chart on screen. Same swap pattern as the transit chart. */
function prChartSVG(pq){
 var saved={current:current,currentStyle:currentStyle,chartMode:chartMode};
 current=pq; currentStyle="north"; chartMode="rasi";
 try{return chartSVGString(true);}
 finally{current=saved.current; currentStyle=saved.currentStyle; chartMode=saved.chartMode;}
}
/* The place the user resolved with Find place. Null until resolved;
   the birth place is used while it is null. */
let prGeo=null;
async function prFindPlace(){
 const inp=document.getElementById("prashnaPlace");
 if(!inp)return;
 const q=inp.value.trim();
 if(!q)return;
 const btn=document.getElementById("prashnaFindBtn");
 if(btn)btn.disabled=true;
 try{
  const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}});
  const j=await r.json();
  if(j&&j.length){
   prGeo={lat:parseFloat(j[0].lat),lon:parseFloat(j[0].lon),name:j[0].display_name};
   inp.value=j[0].display_name;
  }else prGeo=null;
 }catch(e){prGeo=null;}
 if(btn)btn.disabled=false;
}
function prRenderResult(html){
 const res=document.getElementById("prashnaResult");
 if(res)res.innerHTML=html;
}
/* Build 2026-11-28: the flow is gated. Nothing is answered until
   the question is asked: pick a subject, type the question, then
   optional place and optional number, then cast. The chart is cast
   first and shown, then the answer. */
function prCast(){
 if(!prChart)return;
 const sel=document.getElementById("prashnaSelect");
 const inp=document.getElementById("prashnaInput");
 const placeInp=document.getElementById("prashnaPlace");
 const numInp=document.getElementById("prashnaNumber");
 const typed=inp?inp.value.trim():"";
 if(!typed){
  prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr("needQuestion")+'</div></div>');
  if(inp)inp.focus();
  return;
 }
 let entry=(typeof anyMatch==="function"?anyMatch(typed):null);
 if(!entry&&sel&&sel.value&&typeof TOPIC_MAP!=="undefined")entry=TOPIC_MAP.find(function(e){return e.id===sel.value;})||null;
 if(!entry){
  prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr("needSubject")+'</div></div>');
  return;
 }
 let numSign=null, numVal=null;
 if(numInp&&numInp.value.trim()){
  numVal=parseInt(numInp.value.trim(),10);
  if(!numVal||numVal<1||numVal>249){
   prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr("badNumber")+'</div></div>');
   return;
  }
  numSign=prNumberSign(numVal);
 }
 let lat=prChart.lat, lon=prChart.lon, placeName=prChart.place;
 if(placeInp&&placeInp.value.trim()&&prGeo){lat=prGeo.lat; lon=prGeo.lon; placeName=prGeo.name;}
 if(lat==null||lon==null){
  prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr("noPlace")+'</div></div>');
  return;
 }
 const now=new Date();
 let pq=null;
 try{pq=computeChart({utcDate:now,lat:lat,lon:lon,unknown:false});}catch(e){pq=null;}
 if(!pq||!pq.planets){
  prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr("cast")+'</div></div>');
  return;
 }
 if(numSign!=null)pq=prApplyNumberLagna(pq,numSign);
 const out=prCompute(prChart,entry,pq,placeName);
 if(out.error){
  prRenderResult('<div class="pred-item"><div class="pred-text">'+prStr(out.error)+'</div></div>');
  return;
 }
 const label=entry.label[lang]||entry.label.en;
 let text;
 if(out.verdict==="yes")text=trFill(prStr(out.timing?"yesSoon":"yes"),{label:label});
 else if(out.verdict==="no")text=trFill(prStr("no"),{label:label});
 else text=trFill(prStr("unclear"),{label:label});
 let chartHtml="";
 try{chartHtml=prChartSVG(pq);}catch(e){chartHtml="";}
 let html='<div class="pred-item">'
  +'<div class="prashna-chart-wrap"><h3 class="prashna-chart-title">'+prStr("chartTitle")+'</h3>'
  +'<p class="hint">'+prStr("chartHint")+'</p>'
  +'<div class="chart-wrap">'+chartHtml+'</div></div>'
  +'<div class="pred-text" style="color:var(--mut,#6b6252);font-size:13.5px">'
  +trFill(prStr("castAt"),{date:trDateStr(out.now),time:trTimeStr(out.now),place:out.place||""})+"<br>"
  +trFill(prStr("lagnaLine"),{lagna:signName(out.lagna),lord:planetName(out.l1),house:trOrd(out.H),hlord:planetName(out.lh)})
  +(numVal!=null?'<br>'+trFill(prStr("numberLagna"),{n:String(numVal),sign:signName(numSign)}):"")
  +'</div>'
  +'<div class="pred-head"><span class="pred-label">'+label+'</span></div>'
  +'<div class="pred-text">'+text+'</div>';
 const reasons=out.steps.map(function(s){return (s.score>0?"+":"") + s.score + ". " + s.note;});
 if(out.dashaLine)reasons.push(out.dashaLine);
 reasons.push("Weighing: "+out.forN+" for, "+out.againstN+" against, score "+(out.score>=0?"+":"")+out.score+". Yes needs +2 or more, No needs -2 or less.");
 html+='<details class="pred-why"><summary>'+t("predWhy")+'</summary><ul class="marr-reasons">'+reasons.map(function(r){return "<li>"+r+"</li>";}).join("")+'</ul></details>';
 html+='<button type="button" class="prashna-again" id="prashnaAgain">'+prStr("askAgain")+'</button>';
 html+='</div>';
 prRenderResult(html);
 const again=document.getElementById("prashnaAgain");
 if(again)again.addEventListener("click",function(){renderPrashna(prChart);});
}
function renderPrashna(ch){
 if(ch)prChart=ch;
 const box=document.getElementById("prashnaBox");
 if(!box||!prChart)return;
 prGeo=null;
 const opts=typeof TOPIC_MAP!=="undefined"
  ?'<option value="">'+prStr("pickPh")+'</option>'+TOPIC_MAP.map(function(e){return '<option value="'+e.id+'">'+(e.label[lang]||e.label.en)+'</option>';}).join("")
  :'<option value="">'+prStr("pickPh")+'</option>';
 box.innerHTML='<div class="any-topic"><h3>'+prStr("title")+'</h3><p class="hint">'+prStr("hint")+'</p>'
  +'<div class="prashna-step"><label class="prashna-step-label" for="prashnaSelect">'+prStr("stepSubject")+'</label>'
  +'<select id="prashnaSelect" aria-label="'+prStr("pickPh")+'">'+opts+'</select></div>'
  +'<div class="prashna-step"><label class="prashna-step-label" for="prashnaInput">'+prStr("stepQuestion")+'</label>'
  +'<input id="prashnaInput" type="text" placeholder="'+prStr("typePh")+'" aria-label="'+prStr("typePh")+'"></div>'
  +'<div class="prashna-step"><span class="prashna-step-label">'+prStr("stepPlace")+'</span>'
  +'<div class="any-row"><input id="prashnaPlace" type="text" placeholder="'+prStr("placePh")+'" aria-label="'+prStr("placePh")+'">'
  +'<button id="prashnaFindBtn" type="button">'+t("findPlaceBtn")+'</button></div>'
  +'<p class="hint">'+prStr("placeHint")+'</p>'
  +'<div class="any-row"><input id="prashnaNumber" type="number" inputmode="numeric" min="1" max="249" placeholder="'+prStr("numberPh")+'" aria-label="'+prStr("numberPh")+'"></div>'
  +'<p class="hint">'+prStr("numberHint")+'</p></div>'
  +'<button id="prashnaBtn" type="button" class="prashna-cast-btn">'+prStr("castBtn")+'</button>'
  +'<div id="prashnaResult"></div></div>';
 const btn=document.getElementById("prashnaBtn");
 if(btn)btn.addEventListener("click",prCast);
 const inp=document.getElementById("prashnaInput");
 if(inp)inp.addEventListener("keydown",function(ev){if(ev.key==="Enter"){ev.preventDefault();prCast();}});
 const findBtn=document.getElementById("prashnaFindBtn");
 if(findBtn)findBtn.addEventListener("click",prFindPlace);
}
