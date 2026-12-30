/* Yogini Dasha, Chara Dasha (Jaimini), Sade Sati and Shani Dhaiya
   (Build 2026-11-17h). Four PRED_SECTIONS, one file, no edits to
   any existing file. All values come from the site's own engine
   (Astronomy Engine plus Lahiri ayanamsa) and the natal chart.
   Yogini Dasha: the 8 yoginis, 36 year cycle, from the birth Moon
   nakshatra, BPHS ch. 46, verses 195 to 199. Chara Dasha: the
   Jaimini sign dasha in the K.N. Rao reading, Jaimini Sutras
   Adhyaya 1 Pada 1 Sutra 28 with BPHS. Sade Sati and Dhaiya: the
   classical Saturn transits from the natal Moon, found by scanning
   Saturn's sidereal sign month by month and bisecting each sign
   entry and exit to the day. The method files record every rule
   used, including the places where schools disagree. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_yoginidasha={en:{
 title:"Yogini Dasha",
 mdNow:"Yogini Mahadasha running now",
 adNow:"Yogini Antardasha running now",
 mdNext:"Next Yogini Mahadasha",
 mdT:"{yogini} Mahadasha, ruled by {planet}, runs from {start} to {end}.",
 adT:"{yogini} Antardasha, inside {md} Mahadasha, runs from {start} to {end}.",
 mdNextT:"Next comes {yogini} Mahadasha, ruled by {planet}, from {start} to {end}."
},hi:{
 title:"योगिनी दशा",
 mdNow:"अभी चल रही योगिनी महादशा",
 adNow:"अभी चल रही योगिनी अंतर्दशा",
 mdNext:"अगली योगिनी महादशा",
 mdT:"{yogini} महादशा, स्वामी {planet}, {start} से {end} तक चलती है।",
 adT:"{yogini} अंतर्दशा, {md} महादशा के अंदर, {start} से {end} तक चलती है।",
 mdNextT:"अगली {yogini} महादशा है, स्वामी {planet}, {start} से {end} तक।"
},bn:{
 title:"যোগিনী দশা",
 mdNow:"এখন চলমান যোগিনী মহাদশা",
 adNow:"এখন চলমান যোগিনী অন্তর্দশা",
 mdNext:"পরের যোগিনী মহাদশা",
 mdT:"{yogini} মহাদশা, অধিপতি {planet}, {start} থেকে {end} পর্যন্ত চলে।",
 adT:"{yogini} অন্তর্দশা, {md} মহাদশার ভিতরে, {start} থেকে {end} পর্যন্ত চলে।",
 mdNextT:"এরপর আসছে {yogini} মহাদশা, অধিপতি {planet}, {start} থেকে {end} পর্যন্ত।"
}};
window.PSTR_charadasha={en:{
 title:"Chara Dasha (Jaimini)",
 mdNow:"Chara Mahadasha running now",
 adNow:"Chara Antardasha running now",
 mdNext:"Next Chara Mahadasha",
 mdT:"{sign} Mahadasha runs from {start} to {end}. Its lord {lord} sits in {lsign}.",
 adT:"{sign} Antardasha, inside {md} Mahadasha, runs from {start} to {end}.",
 mdNextT:"Next comes {sign} Mahadasha, from {start} to {end}. Its lord {lord} sits in {lsign}."
},hi:{
 title:"चर दशा (जैमिनी)",
 mdNow:"अभी चल रही चर महादशा",
 adNow:"अभी चल रही चर अंतर्दशा",
 mdNext:"अगली चर महादशा",
 mdT:"{sign} महादशा {start} से {end} तक चलती है। इसका स्वामी {lord} {lsign} में है।",
 adT:"{sign} अंतर्दशा, {md} महादशा के अंदर, {start} से {end} तक चलती है।",
 mdNextT:"अगली {sign} महादशा है, {start} से {end} तक। इसका स्वामी {lord} {lsign} में है।"
},bn:{
 title:"চর দশা (জৈমিনি)",
 mdNow:"এখন চলমান চর মহাদশা",
 adNow:"এখন চলমান চর অন্তর্দশা",
 mdNext:"পরের চর মহাদশা",
 mdT:"{sign} মহাদশা {start} থেকে {end} পর্যন্ত চলে। এর অধিপতি {lord} {lsign}-এ আছে।",
 adT:"{sign} অন্তর্দশা, {md} মহাদশার ভিতরে, {start} থেকে {end} পর্যন্ত চলে।",
 mdNextT:"এরপর আসছে {sign} মহাদশা, {start} থেকে {end} পর্যন্ত। এর অধিপতি {lord} {lsign}-এ আছে।"
}};
window.PSTR_sadesati={en:{
 title:"Sade Sati",
 nowLabel:"Sade Sati running now",
 notNowLabel:"Sade Sati not running now",
 meanLabel:"What this phase means",
 ph1:"first", ph2:"peak", ph3:"last",
 nowT:"Sade Sati is running now, in its {phase} phase: Saturn is in {sign}, the {house} house from your Moon, from {start} to {end}. The whole Sade Sati runs from {wstart} to {wend}.",
 notNow:"Sade Sati is not running now.",
 lastT:"The last Sade Sati ended on {end}.",
 nextT:"The next Sade Sati starts on {start}.",
 noPast:"No Sade Sati ended inside the last ten years.",
 noNext:"No Sade Sati starts inside the next ten years.",
 noneInWindow:"Sade Sati is not running now, and no Sade Sati falls inside the ten years either side of today.",
 pauseLabel:"Sade Sati paused briefly",
 pauseT:"Sade Sati is in a brief pause: Saturn has stepped out of {sign} for now and returns on {date}. The whole Sade Sati runs from {wstart} to {wend}.",
 mean1:"Classically this phase is a time of letting go: expenses, distance from home and endings, before harder work begins.",
 mean2:"Classically this is the heaviest phase: Saturn sits on the Moon itself, so duty, workload and mental pressure weigh most, and steady work here lays lasting foundations.",
 mean3:"Classically this phase eases: family, money and speech come to the front, and the results of the earlier work begin to show.",
 meanGen:"Classically Sade Sati is Saturn's seven and a half year testing time: hard work, delays and settling old accounts, with lasting foundations for those who keep at it."
},hi:{
 title:"साढ़े साती",
 nowLabel:"साढ़े साती अभी चल रही है",
 notNowLabel:"साढ़े साती अभी नहीं चल रही है",
 meanLabel:"इस चरण का अर्थ",
 ph1:"पहला", ph2:"चरम", ph3:"अंतिम",
 nowT:"साढ़े साती अभी चल रही है, अपने {phase} चरण में: शनि {sign} में है, आपके चंद्र से {house} भाव में, {start} से {end} तक। पूरी साढ़े साती {wstart} से {wend} तक चलती है।",
 notNow:"साढ़े साती अभी नहीं चल रही है।",
 lastT:"पिछली साढ़े साती {end} को समाप्त हुई थी।",
 nextT:"अगली साढ़े साती {start} को शुरू होगी।",
 noPast:"पिछले दस सालों में कोई साढ़े साती समाप्त नहीं हुई।",
 noNext:"अगले दस सालों में कोई साढ़े साती शुरू नहीं होगी।",
 noneInWindow:"साढ़े साती अभी नहीं चल रही है, और आज के दस साल आगे पीछे कोई साढ़े साती नहीं पड़ती।",
 pauseLabel:"साढ़े साती थोड़ी देर रुकी है",
 pauseT:"साढ़े साती थोड़ी देर रुकी है: शनि अभी {sign} से बाहर निकल गया है और {date} को लौटेगा। पूरी साढ़े साती {wstart} से {wend} तक चलती है।",
 mean1:"शास्त्रीय रूप से यह चरण छोड़ने का समय है: खर्च, घर से दूरी और अंत, कठिन काम शुरू होने से पहले।",
 mean2:"शास्त्रीय रूप से यह सबसे भारी चरण है: शनि चंद्र पर ही बैठा है, इसलिए कर्तव्य, काम का बोझ और मानसिक दबाव सबसे ज्यादा होता है, और यहाँ स्थिर काम स्थायी नींव रखता है।",
 mean3:"शास्त्रीय रूप से यह चरण हल्का होता है: परिवार, धन और वाणी आगे आते हैं, और पहले के काम के परिणाम दिखने लगते हैं।",
 meanGen:"शास्त्रीय रूप से साढ़े साती शनि का साढ़े सात साल का परीक्षण काल है: कठिन काम, देरी और पुराने हिसाब चुकाना, और जो लगे रहते हैं उनके लिए स्थायी नींव।"
},bn:{
 title:"সাড়ে সাতি",
 nowLabel:"সাড়ে সাতি এখন চলছে",
 notNowLabel:"সাড়ে সাতি এখন চলছে না",
 meanLabel:"এই পর্যায়ের অর্থ",
 ph1:"প্রথম", ph2:"চরম", ph3:"শেষ",
 nowT:"সাড়ে সাতি এখন চলছে, তার {phase} পর্যায়ে: শনি {sign}-এ আছে, আপনার চন্দ্র থেকে {house} ভাবে, {start} থেকে {end} পর্যন্ত। পুরো সাড়ে সাতি চলে {wstart} থেকে {wend} পর্যন্ত।",
 notNow:"সাড়ে সাতি এখন চলছে না।",
 lastT:"গত সাড়ে সাতি শেষ হয়েছিল {end} তারিখে।",
 nextT:"পরের সাড়ে সাতি শুরু হবে {start} তারিখে।",
 noPast:"গত দশ বছরে কোনো সাড়ে সাতি শেষ হয়নি।",
 noNext:"পরের দশ বছরে কোনো সাড়ে সাতি শুরু হবে না।",
 noneInWindow:"সাড়ে সাতি এখন চলছে না, এবং আজকের দশ বছর আগে পিছে কোনো সাড়ে সাতি পড়ে না।",
 pauseLabel:"সাড়ে সাতি সাময়িক বিরতিতে",
 pauseT:"সাড়ে সাতি সাময়িক বিরতিতে: শনি আপাতত {sign} থেকে বেরিয়ে গেছে এবং {date} তারিখে ফিরবে। পুরো সাড়ে সাতি চলে {wstart} থেকে {wend} পর্যন্ত।",
 mean1:"শাস্ত্রমতে এই পর্যায় ছেড়ে দেওয়ার সময়: খরচ, বাড়ি থেকে দূরত্ব ও সমাপ্তি, কঠিন কাজ শুরুর আগে।",
 mean2:"শাস্ত্রমতে এটি সবচেয়ে ভারী পর্যায়: শনি চন্দ্রের উপরেই বসে আছে, তাই কর্তব্য, কাজের বোঝা ও মানসিক চাপ সবচেয়ে বেশি, আর এখানে স্থির কাজ স্থায়ী ভিত্তি গড়ে।",
 mean3:"শাস্ত্রমতে এই পর্যায় হালকা হয়: পরিবার, অর্থ ও বাক্য সামনে আসে, এবং আগের কাজের ফল দেখা যেতে শুরু করে।",
 meanGen:"শাস্ত্রমতে সাড়ে সাতি শনির সাড়ে সাত বছরের পরীক্ষার সময়: কঠিন কাজ, দেরি ও পুরনো হিসাব মেটানো, আর যারা লেগে থাকে তাদের জন্য স্থায়ী ভিত্তি।"
}};
window.PSTR_dhaiya={en:{
 title:"Shani Dhaiya",
 nowLabel:"Dhaiya running now",
 notNowLabel:"Dhaiya not running now",
 meanLabel:"What Dhaiya means",
 nowT:"Dhaiya is running now: Saturn is in {sign}, the {house} house from your Moon, from {start} to {end}.",
 notNow:"Dhaiya is not running now.",
 lastT:"The last Dhaiya ran from {start} to {end}.",
 nextT:"The next Dhaiya runs from {start} to {end}.",
 noPast:"No Dhaiya ended inside the last ten years.",
 noNext:"No Dhaiya starts inside the next ten years.",
 noneInWindow:"Dhaiya is not running now, and no Dhaiya falls inside the ten years either side of today.",
 pauseLabel:"Dhaiya paused briefly",
 pauseT:"Dhaiya is in a brief pause: Saturn has stepped out of {sign} for now and returns on {date}. The whole Dhaiya runs from {wstart} to {wend}.",
 mean4:"Classically Saturn in the 4th from the Moon tests home, mother and comfort: delays at home and extra care needed there.",
 mean8:"Classically Saturn in the 8th from the Moon tests sudden change and joint money: delays, obstacles and care with shared resources.",
 meanGen:"Classically Dhaiya is Saturn's two and a half year testing transit: delays and extra labour in the matters of that house, eased by steady work and patience."
},hi:{
 title:"शनि ढैया",
 nowLabel:"ढैया अभी चल रही है",
 notNowLabel:"ढैया अभी नहीं चल रही है",
 meanLabel:"ढैया का अर्थ",
 nowT:"ढैया अभी चल रही है: शनि {sign} में है, आपके चंद्र से {house} भाव में, {start} से {end} तक।",
 notNow:"ढैया अभी नहीं चल रही है।",
 lastT:"पिछली ढैया {start} से {end} तक चली थी।",
 nextT:"अगली ढैया {start} से {end} तक चलेगी।",
 noPast:"पिछले दस सालों में कोई ढैया समाप्त नहीं हुई।",
 noNext:"अगले दस सालों में कोई ढैया शुरू नहीं होगी।",
 noneInWindow:"ढैया अभी नहीं चल रही है, और आज के दस साल आगे पीछे कोई ढैया नहीं पड़ती।",
 pauseLabel:"ढैया थोड़ी देर रुकी है",
 pauseT:"ढैया थोड़ी देर रुकी है: शनि अभी {sign} से बाहर निकल गया है और {date} को लौटेगा। पूरी ढैया {wstart} से {wend} तक चलती है।",
 mean4:"शास्त्रीय रूप से चंद्र से चौथे भाव में शनि घर, माता और सुख की परीक्षा लेता है: घर में देरी और वहाँ अतिरिक्त सावधानी।",
 mean8:"शास्त्रीय रूप से चंद्र से आठवें भाव में शनि अचानक बदलाव और साझा धन की परीक्षा लेता है: देरी, बाधाएँ और साझा संसाधनों में सावधानी।",
 meanGen:"शास्त्रीय रूप से ढैया शनि का ढाई साल का परीक्षण गोचर है: उस भाव के मामलों में देरी और अतिरिक्त मेहनत, जो स्थिर काम और धैर्य से हल्की होती है।"
},bn:{
 title:"শনি ঢাইয়া",
 nowLabel:"ঢাইয়া এখন চলছে",
 notNowLabel:"ঢাইয়া এখন চলছে না",
 meanLabel:"ঢাইয়ার অর্থ",
 nowT:"ঢাইয়া এখন চলছে: শনি {sign}-এ আছে, আপনার চন্দ্র থেকে {house} ভাবে, {start} থেকে {end} পর্যন্ত।",
 notNow:"ঢাইয়া এখন চলছে না।",
 lastT:"গত ঢাইয়া চলেছিল {start} থেকে {end} পর্যন্ত।",
 nextT:"পরের ঢাইয়া চলবে {start} থেকে {end} পর্যন্ত।",
 noPast:"গত দশ বছরে কোনো ঢাইয়া শেষ হয়নি।",
 noNext:"পরের দশ বছরে কোনো ঢাইয়া শুরু হবে না।",
 noneInWindow:"ঢাইয়া এখন চলছে না, এবং আজকের দশ বছর আগে পিছে কোনো ঢাইয়া পড়ে না।",
 pauseLabel:"ঢাইয়া সাময়িক বিরতিতে",
 pauseT:"ঢাইয়া সাময়িক বিরতিতে: শনি আপাতত {sign} থেকে বেরিয়ে গেছে এবং {date} তারিখে ফিরবে। পুরো ঢাইয়া চলে {wstart} থেকে {wend} পর্যন্ত।",
 mean4:"শাস্ত্রমতে চন্দ্র থেকে ৪র্থ ভাবে শনি বাড়ি, মা ও সুখের পরীক্ষা নেয়: বাড়িতে দেরি ও সেখানে অতিরিক্ত যত্ন।",
 mean8:"শাস্ত্রমতে চন্দ্র থেকে ৮ম ভাবে শনি হঠাৎ পরিবর্তন ও যৌথ অর্থের পরীক্ষা নেয়: দেরি, বাধা ও যৌথ সম্পদে সাবধানতা।",
 meanGen:"শাস্ত্রমতে ঢাইয়া শনির আড়াই বছরের পরীক্ষার গোচর: সেই ভাবের বিষয়ে দেরি ও অতিরিক্ত পরিশ্রম, যা স্থির কাজ ও ধৈর্যে হালকা হয়।"
}};
/* ---------- shared helpers ---------- */
var D2_YEAR_MS=(typeof YEAR_MS!=="undefined")?YEAR_MS:365.25*86400000;
function d2T(id,k){
 const tbl=window["PSTR_"+id]; if(!tbl)return k;
 const d=tbl[typeof lang!=="undefined"?lang:"en"]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function d2Fill(s,vars){
 let o=s;
 for(const k in vars){
  let v=String(vars[k]);
  if(typeof lang!=="undefined"&&lang==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
  o=o.split("{"+k+"}").join(v);
 }
 return o;
}
function d2FmtDate(d){
 try{return new Intl.DateTimeFormat(typeof lang!=="undefined"&&lang==="hi"?"hi-IN":typeof lang!=="undefined"&&lang==="bn"?"bn-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"}).format(d);}
 catch(e){return d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getFullYear();}
}
function d2Ord(n){
 if(typeof lang!=="undefined"&&lang==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if(typeof lang!=="undefined"&&lang==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 if(typeof yoOrd==="function")return yoOrd(n);
 var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";
}
function d2Pl(ch,body){
 if(typeof fuPl==="function"){try{const p=fuPl(ch,body); if(p)return p;}catch(e){}}
 if(!ch||!ch.planets)return null;
 for(let i=0;i<ch.planets.length;i++)if(ch.planets[i].body===body)return ch.planets[i];
 return null;
}
function d2AddYears(d,y){
 if(typeof addYears==="function"){try{return addYears(d,y);}catch(e){}}
 return new Date(d.getTime()+y*D2_YEAR_MS);
}
function d2HouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
function d2MoonSign(ch){
 if(ch.moonSign!=null)return ch.moonSign;
 const m=d2Pl(ch,"Moon");
 return m?Math.floor(m.sid/30):null;
}
function d2At(list,now){
 for(let i=0;i<list.length;i++)if(now>=list[i].start&&now<list[i].end)return {cur:list[i],idx:i};
 return null;
}
/* ---------- Yogini Dasha ---------- */
const D2_YOGINI=[
 {name:"Mangala",planet:"Moon",years:1},
 {name:"Pingala",planet:"Sun",years:2},
 {name:"Dhanya",planet:"Jupiter",years:3},
 {name:"Bhramari",planet:"Mars",years:4},
 {name:"Bhadrika",planet:"Mercury",years:5},
 {name:"Ulka",planet:"Saturn",years:6},
 {name:"Siddha",planet:"Venus",years:7},
 {name:"Sankata",planet:"Rahu",years:8}
];
const D2_YOGINI_L={
 en:["Mangala","Pingala","Dhanya","Bhramari","Bhadrika","Ulka","Siddha","Sankata"],
 hi:["मंगला","पिंगला","धन्या","भ्रामरी","भद्रिका","उल्का","सिद्धा","संकटा"],
 bn:["মঙ্গলা","পিঙ্গলা","ধন্যা","ভ্রামরী","ভদ্রিকা","উল্কা","সিদ্ধা","সংকটা"]
};
function d2YoginiName(i){
 const l=(typeof lang!=="undefined"?lang:"en");
 const arr=D2_YOGINI_L[l]||D2_YOGINI_L.en;
 return arr[i%8];
}
function d2YoginiMds(ch){
 const moon=d2Pl(ch,"Moon");
 const moonSid=moon?moon.sid:0;
 const nakIdx=Math.floor(moonSid/(40/3))%27;
 const frac=(moonSid%(40/3))/(40/3);
 const startIdx=nakIdx%8;
 const mds=[]; let cursor=new Date(ch.birthDate.getTime());
 let idx=startIdx;
 for(let i=0;i<40;i++){
  const y=D2_YOGINI[idx%8];
  const yrs=i===0?y.years*(1-frac):y.years;
  const end=d2AddYears(cursor,yrs);
  mds.push({yogini:idx%8,start:new Date(cursor.getTime()),end:end,years:yrs});
  cursor=end; idx++;
  if(cursor.getTime()>ch.birthDate.getTime()+120*D2_YEAR_MS)break;
 }
 return {mds:mds,nakIdx:nakIdx,frac:frac,startIdx:startIdx};
}
function d2YoginiAds(md){
 const total=md.end.getTime()-md.start.getTime();
 const out=[]; let cursor=new Date(md.start.getTime());
 for(let i=0;i<8;i++){
  const end=i===7?new Date(md.end.getTime()):new Date(cursor.getTime()+total/8);
  out.push({yogini:(md.yogini+i)%8,start:new Date(cursor.getTime()),end:end});
  cursor=end;
 }
 return out;
}
function computeYoginiDasha(ch){
 if(!ch||!ch.birthDate||!ch.planets)return {id:"yoginidasha",titleKey:"title",items:[]};
 const now=new Date();
 const t=d2YoginiMds(ch);
 const at=d2At(t.mds,now);
 if(!at)return {id:"yoginidasha",titleKey:"title",items:[]};
 const md=at.cur;
 const ads=d2YoginiAds(md);
 const adAt=d2At(ads,now);
 const next=t.mds[at.idx+1]||null;
 const moon=d2Pl(ch,"Moon");
 const balYears=D2_YOGINI[t.startIdx].years*(1-t.frac);
 const items=[];
 items.push({label:d2T("yoginidasha","mdNow"),
  text:d2Fill(d2T("yoginidasha","mdT"),{yogini:d2YoginiName(md.yogini),planet:planetName(D2_YOGINI[md.yogini].planet),start:d2FmtDate(md.start),end:d2FmtDate(md.end)}),
  reasons:[
   "Moon is in "+nakName(moon.nak)+", nakshatra "+(t.nakIdx+1)+" of 27, so the starting yogini is "+d2YoginiName(t.startIdx)+", index "+(t.nakIdx%8)+" of the eight, and the balance left at birth was "+balYears.toFixed(2)+" years of its "+D2_YOGINI[t.startIdx].years+" years.",
   "The 36 year cycle runs Mangala 1, Pingala 2, Dhanya 3, Bhramari 4, Bhadrika 5, Ulka 6, Siddha 7, Sankata 8 years, then repeats.",
   "This is Yogini Mahadasha number "+(at.idx+1)+" since birth."
  ]});
 if(adAt){
  const ad=adAt.cur;
  items.push({label:d2T("yoginidasha","adNow"),
   text:d2Fill(d2T("yoginidasha","adT"),{yogini:d2YoginiName(ad.yogini),md:d2YoginiName(md.yogini),start:d2FmtDate(ad.start),end:d2FmtDate(ad.end)}),
   reasons:[
    "Each Mahadasha divides into 8 equal Antardashas in the same yogini order, starting from the Mahadasha yogini itself, so this Antardasha is one eighth of the "+md.years.toFixed(2)+" year Mahadasha.",
    d2YoginiName(ad.yogini)+" is ruled by "+planetName(D2_YOGINI[ad.yogini].planet)+"."
   ]});
 }
 if(next){
  items.push({label:d2T("yoginidasha","mdNext"),
   text:d2Fill(d2T("yoginidasha","mdNextT"),{yogini:d2YoginiName(next.yogini),planet:planetName(D2_YOGINI[next.yogini].planet),start:d2FmtDate(next.start),end:d2FmtDate(next.end)}),
   reasons:[
    "After "+d2YoginiName(md.yogini)+" the cycle moves to "+d2YoginiName(next.yogini)+", ruled by "+planetName(D2_YOGINI[next.yogini].planet)+", for "+next.years.toFixed(2)+" years."
   ]});
 }
 return {id:"yoginidasha",titleKey:"title",items:items};
}
/* ---------- Chara Dasha (Jaimini, K.N. Rao reading) ---------- */
/* Movable lagna (Aries, Cancer, Libra, Capricorn): forward from the
   lagna. Fixed lagna (Taurus, Leo, Scorpio, Aquarius): backward from
   the lagna. Dual lagna (Gemini, Virgo, Sagittarius, Pisces):
   forward from the 9th sign from the lagna. A sign is movable,
   fixed or dual by sign index mod 3: 0, 1 or 2. */
function d2CharaSeq(ch){
 const lagna=ch.lagnaSign;
 const kind=lagna%3;
 let dir, start;
 if(kind===0){dir=1;start=lagna;}
 else if(kind===1){dir=-1;start=lagna;}
 else{dir=1;start=(lagna+8)%12;}
 const order=[];
 for(let i=0;i<12;i++)order.push(((start+dir*i)%12+12)%12);
 return {dir:dir,start:start,order:order,kind:kind};
}
/* Inclusive count from the sign to its lord's sign, in the direction
   of the sequence. A lord in its own sign gives 12 years. Scorpio
   and Aquarius use their single traditional lords, Mars and Saturn,
   as the site's LORDS table gives them. */
function d2CharaYears(ch,sign,dir){
 const lord=LORDS[sign];
 const p=d2Pl(ch,lord);
 if(!p)return 12;
 const ls=p.sign;
 if(ls===sign)return 12;
 let c=0, s=sign;
 for(let i=0;i<12;i++){c++; if(s===ls)break; s=(s+dir+12)%12;}
 return c;
}
function d2CharaMds(ch){
 const seq=d2CharaSeq(ch);
 const per={};
 seq.order.forEach(function(s){per[s]=d2CharaYears(ch,s,seq.dir);});
 const mds=[]; let cursor=new Date(ch.birthDate.getTime());
 let k=0;
 while(cursor.getTime()<=ch.birthDate.getTime()+120*D2_YEAR_MS){
  const s=seq.order[k%12];
  const yrs=per[s];
  const end=d2AddYears(cursor,yrs);
  mds.push({sign:s,start:new Date(cursor.getTime()),end:end,years:yrs,lord:LORDS[s]});
  cursor=end; k++;
  if(k>60)break;
 }
 return {mds:mds,seq:seq,per:per};
}
/* Twelve equal Antardashas, one per sign, in the same direction as
   the Mahadasha sequence, starting from the Mahadasha sign itself. */
function d2CharaAds(md,dir){
 const total=md.end.getTime()-md.start.getTime();
 const out=[]; let cursor=new Date(md.start.getTime());
 for(let i=0;i<12;i++){
  const s=((md.sign+dir*i)%12+12)%12;
  const end=i===11?new Date(md.end.getTime()):new Date(cursor.getTime()+total/12);
  out.push({sign:s,start:new Date(cursor.getTime()),end:end});
  cursor=end;
 }
 return out;
}
function computeCharaDasha(ch){
 if(!ch||!ch.birthDate||!ch.planets||ch.lagnaSign==null)return {id:"charadasha",titleKey:"title",items:[]};
 const now=new Date();
 const t=d2CharaMds(ch);
 const at=d2At(t.mds,now);
 if(!at)return {id:"charadasha",titleKey:"title",items:[]};
 const md=at.cur;
 const ads=d2CharaAds(md,t.seq.dir);
 const adAt=d2At(ads,now);
 const next=t.mds[at.idx+1]||null;
 const kindWord=t.seq.kind===0?"movable":t.seq.kind===1?"fixed":"dual";
 const dirWord=t.seq.dir===1?"forward":"backward";
 const mdLordPl=d2Pl(ch,md.lord);
 const items=[];
 items.push({label:d2T("charadasha","mdNow"),
  text:d2Fill(d2T("charadasha","mdT"),{sign:signName(md.sign),start:d2FmtDate(md.start),end:d2FmtDate(md.end),lord:planetName(md.lord),lsign:signName(mdLordPl.sign)}),
  reasons:[
   "The lagna is "+signName(ch.lagnaSign)+", a "+kindWord+" sign, so the sequence runs "+dirWord+(t.seq.kind===2?" from the 9th sign from the lagna, "+signName(t.seq.start):" from the lagna")+".",
   signName(md.sign)+" lasts "+md.years+" years: its lord "+planetName(md.lord)+" sits in "+signName(mdLordPl.sign)+", "+md.years+" signs "+(t.seq.dir===1?"forward":"backward")+" from "+signName(md.sign)+", counted inclusively.",
   "This is Chara Mahadasha number "+(at.idx+1)+" since birth. The first Mahadasha runs its full counted years from birth; no birth balance is applied in this reading."
  ]});
 if(adAt){
  const ad=adAt.cur;
  items.push({label:d2T("charadasha","adNow"),
   text:d2Fill(d2T("charadasha","adT"),{sign:signName(ad.sign),md:signName(md.sign),start:d2FmtDate(ad.start),end:d2FmtDate(ad.end)}),
   reasons:[
    "Each Mahadasha divides into 12 equal Antardashas, one per sign, in the same "+dirWord+" direction, starting from the Mahadasha sign itself, so this Antardasha is one twelfth of the "+md.years+" year Mahadasha.",
    signName(ad.sign)+" is the "+d2Ord(d2HouseFrom(ad.sign,ch.lagnaSign))+" house from the lagna; its lord is "+planetName(LORDS[ad.sign])+"."
   ]});
 }
 if(next){
  const nxLordPl=d2Pl(ch,next.lord);
  items.push({label:d2T("charadasha","mdNext"),
   text:d2Fill(d2T("charadasha","mdNextT"),{sign:signName(next.sign),start:d2FmtDate(next.start),end:d2FmtDate(next.end),lord:planetName(next.lord),lsign:signName(nxLordPl.sign)}),
   reasons:[
    "After "+signName(md.sign)+" the sequence moves to "+signName(next.sign)+", which lasts "+next.years+" years: its lord "+planetName(next.lord)+" sits in "+signName(nxLordPl.sign)+"."
   ]});
 }
 return {id:"charadasha",titleKey:"title",items:items};
}
/* ---------- Saturn scan shared by Sade Sati and Dhaiya ---------- */
var d2SatCache=null;
function d2SatLon(t){
 try{
  const lon=(typeof sidLon==="function")?sidLon("Saturn",t):norm360(geoLon("Saturn",t)-ayanamsa(t));
  return norm360(lon);
 }catch(e){return null;}
}
function d2SatSign(t){
 const lon=d2SatLon(t);
 return lon==null?null:Math.floor(lon/30);
}
function d2BisectBoundary(t0,t1,boundary){
 let lo=t0.getTime(), hi=t1.getTime();
 const first=d2SatLon(new Date(lo));
 if(first==null)return new Date((lo+hi)/2);
 const h0=norm180(first-boundary);
 for(let i=0;i<40&&hi-lo>3600000;i++){
  const mid=(lo+hi)/2;
  const hm=norm180(d2SatLon(new Date(mid))-boundary);
  if((hm>0)===(h0>0))lo=mid; else hi=mid;
 }
 return new Date((lo+hi)/2);
}
/* Monthly samples of Saturn's sidereal sign over ten years either
   side of today, with each sign change bisected to the day. Runs of
   the same kind merge into one period, and a short step out of a
   sign (under a year, from retrograde) does not split a period:
   Saturn steps out and back in again, and the classical reading
   counts first entry to final exit as one period. Genuinely
   separate periods are years apart, so a year long bridge cannot
   join two of them. A period that reaches the edge of the scanned
   window is marked truncated, so no date past the window is ever
   stated as the period's end. */
function d2SatScan(ch){
 const moonSign=d2MoonSign(ch);
 if(moonSign==null)return null;
 if(d2SatCache&&d2SatCache.moonSign===moonSign)return d2SatCache;
 const now=new Date();
 const start=new Date(now.getTime()-10*D2_YEAR_MS);
 const end=new Date(now.getTime()+10*D2_YEAR_MS);
 const STEP=30*86400000;
 const samples=[];
 for(let t=start.getTime();t<=end.getTime();t+=STEP){
  const s=d2SatSign(new Date(t));
  if(s!=null)samples.push({t:new Date(t),sign:s});
 }
 const endSign=d2SatSign(end);
 if(endSign!=null)samples.push({t:new Date(end.getTime()),sign:endSign});
 if(samples.length<2)return null;
 const intervals=[];
 let cur={sign:samples[0].sign,start:new Date(start.getTime())};
 for(let i=1;i<samples.length;i++){
  const prev=samples[i-1], s=samples[i];
  if(s.sign!==prev.sign){
   const fwd=s.sign===(prev.sign+1)%12;
   const bLon=fwd?(((prev.sign+1)%12)*30):(prev.sign*30);
   const cross=d2BisectBoundary(prev.t,s.t,bLon);
   intervals.push({sign:prev.sign,start:cur.start,end:cross});
   cur={sign:s.sign,start:cross};
  }
 }
 intervals.push({sign:cur.sign,start:cur.start,end:new Date(end.getTime())});
 function kindOf(house){
  if(house===12||house===1||house===2)return "sade";
  if(house===4||house===8)return "dhaiya";
  return null;
 }
 const runs=intervals.map(function(iv){
  const h=d2HouseFrom(iv.sign,moonSign);
  return {sign:iv.sign,house:h,kind:kindOf(h),start:iv.start,end:iv.end};
 });
 const periods=[];
 let curP=null, gapMs=0;
 function flush(){if(curP)periods.push(curP);curP=null;gapMs=0;}
 for(let i=0;i<runs.length;i++){
  const r=runs[i];
  if(r.kind){
   if(curP&&curP.kind===r.kind&&gapMs<365*86400000){
    curP.end=r.end; curP.signs.push(r);
   }else{
    flush();
    curP={kind:r.kind,start:r.start,end:r.end,signs:[r]};
   }
   gapMs=0;
  }else{
   if(curP){
    gapMs+=r.end.getTime()-r.start.getTime();
    if(gapMs>=365*86400000)flush();
   }
  }
 }
 flush();
 periods.forEach(function(p){
  p.truncStart=p.start.getTime()-start.getTime()<86400000;
  p.truncEnd=end.getTime()-p.end.getTime()<86400000;
 });
 const out={
  moonSign:moonSign,
  winStart:start, winEnd:end,
  sade:periods.filter(function(p){return p.kind==="sade";}),
  dhaiya:periods.filter(function(p){return p.kind==="dhaiya";})
 };
 d2SatCache=out;
 return out;
}
function d2SatNowLine(ch,scan){
 const now=new Date();
 const lon=d2SatLon(now);
 const sign=lon==null?null:Math.floor(lon/30);
 if(sign==null)return "Saturn's sidereal longitude could not be read.";
 return "Saturn is in "+signName(sign)+" "+fmtDeg(lon)+", the "+d2Ord(d2HouseFrom(sign,scan.moonSign))+" house from the natal Moon ("+signName(scan.moonSign)+").";
}
function d2ScanLine(scan){
 return "Found by scanning Saturn's sidereal sign month by month from "+d2FmtDate(scan.winStart)+" to "+d2FmtDate(scan.winEnd)+", with each sign entry and exit fixed to the day by bisection.";
}
/* Brief retrograde step outs inside one period: the gaps between its
   sign runs, in plain English. */
function d2DipLines(p){
 const out=[];
 for(let i=1;i<p.signs.length;i++){
  const prev=p.signs[i-1], nxt=p.signs[i];
  if(nxt.start.getTime()-prev.end.getTime()>86400000){
   out.push("Saturn steps out of "+signName(prev.sign)+" from "+d2FmtDate(prev.end)+" to "+d2FmtDate(nxt.start)+", then returns.");
  }
 }
 return out;
}
/* One period described with its dates, saying plainly when the
   period is cut short by the edge of the scanned window. */
function d2PeriodLine(name,p,scan){
 if(p.truncStart&&p.truncEnd)return "The "+name+" was already running at the start of the scanned window, "+d2FmtDate(scan.winStart)+", and is still running at its end, "+d2FmtDate(scan.winEnd)+".";
 if(p.truncStart)return "The "+name+" was already running at the start of the scanned window, "+d2FmtDate(scan.winStart)+", and ended on "+d2FmtDate(p.end)+".";
 if(p.truncEnd)return "The "+name+" starts on "+d2FmtDate(p.start)+" and is still running at the end of the scanned window, "+d2FmtDate(scan.winEnd)+".";
 return "The "+name+" runs from "+d2FmtDate(p.start)+" to "+d2FmtDate(p.end)+".";
}
function computeSadeSati(ch){
 if(!ch||!ch.planets)return {id:"sadesati",titleKey:"title",items:[]};
 const now=new Date();
 const scan=d2SatScan(ch);
 if(!scan)return {id:"sadesati",titleKey:"title",items:[]};
 const items=[];
 let cur=null;
 for(let i=0;i<scan.sade.length;i++)if(now>=scan.sade[i].start&&now<scan.sade[i].end)cur=scan.sade[i];
 if(cur){
  let ph=null, prevRun=null, nextRun=null;
  for(let i=0;i<cur.signs.length;i++){
   if(now>=cur.signs[i].start&&now<cur.signs[i].end)ph=cur.signs[i];
   else if(cur.signs[i].end<=now)prevRun=cur.signs[i];
   else if(cur.signs[i].start>now&&!nextRun)nextRun=cur.signs[i];
  }
  if(ph){
   const phaseKey=ph.house===12?"ph1":ph.house===1?"ph2":"ph3";
   const meanKey=ph.house===12?"mean1":ph.house===1?"mean2":"mean3";
   const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan),"Saturn entered "+signName(ph.sign)+" on "+d2FmtDate(ph.start)+" and leaves on "+d2FmtDate(ph.end)+"."].concat(d2DipLines(cur));
   if(cur.truncEnd)reasons.push("This Sade Sati is still running at the end of the scanned window, "+d2FmtDate(scan.winEnd)+"; its true end falls past the window.");
   items.push({label:d2T("sadesati","nowLabel"),
    text:d2Fill(d2T("sadesati","nowT"),{phase:d2T("sadesati",phaseKey),sign:signName(ph.sign),house:d2Ord(ph.house),start:d2FmtDate(ph.start),end:d2FmtDate(ph.end),wstart:d2FmtDate(cur.start),wend:d2FmtDate(cur.end)}),
    reasons:reasons});
   items.push({label:d2T("sadesati","meanLabel"),
    text:d2T("sadesati",meanKey),
    reasons:["The meaning follows the house Saturn transits from the Moon: the 12th, the 1st over the Moon itself, or the 2nd."]});
  }else{
   const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan)].concat(d2DipLines(cur));
   if(cur.truncEnd)reasons.push("This Sade Sati is still running at the end of the scanned window, "+d2FmtDate(scan.winEnd)+"; its true end falls past the window.");
   items.push({label:d2T("sadesati","pauseLabel"),
    text:d2Fill(d2T("sadesati","pauseT"),{sign:prevRun?signName(prevRun.sign):signName(cur.signs[0].sign),date:nextRun?d2FmtDate(nextRun.start):d2FmtDate(cur.end),wstart:d2FmtDate(cur.start),wend:d2FmtDate(cur.end)}),
    reasons:reasons});
   items.push({label:d2T("sadesati","meanLabel"),
    text:d2T("sadesati","meanGen"),
    reasons:["Sade Sati is the seven and a half year transit of Saturn through the 12th, 1st and 2nd signs from the natal Moon, about two and a half years in each."]});
  }
 }else{
  let past=null, next=null;
  for(let i=0;i<scan.sade.length;i++){
   if(scan.sade[i].end<=now)past=scan.sade[i];
   if(scan.sade[i].start>now&&!next)next=scan.sade[i];
  }
  let text=d2T("sadesati","notNow");
  if(past)text+=" "+d2Fill(d2T("sadesati","lastT"),{end:d2FmtDate(past.end)});
  else text+=" "+d2T("sadesati","noPast");
  if(next)text+=" "+d2Fill(d2T("sadesati","nextT"),{start:d2FmtDate(next.start)});
  else text+=" "+d2T("sadesati","noNext");
  if(!past&&!next)text=d2T("sadesati","noneInWindow");
  const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan)];
  if(past){reasons.push(d2PeriodLine("last Sade Sati",past,scan));reasons.push.apply(reasons,d2DipLines(past));}
  if(next){reasons.push(d2PeriodLine("next Sade Sati",next,scan));reasons.push.apply(reasons,d2DipLines(next));}
  items.push({label:d2T("sadesati","notNowLabel"),text:text,reasons:reasons});
  items.push({label:d2T("sadesati","meanLabel"),
   text:d2T("sadesati","meanGen"),
   reasons:["Sade Sati is the seven and a half year transit of Saturn through the 12th, 1st and 2nd signs from the natal Moon, about two and a half years in each."]});
 }
 return {id:"sadesati",titleKey:"title",items:items};
}
function computeDhaiya(ch){
 if(!ch||!ch.planets)return {id:"dhaiya",titleKey:"title",items:[]};
 const now=new Date();
 const scan=d2SatScan(ch);
 if(!scan)return {id:"dhaiya",titleKey:"title",items:[]};
 const items=[];
 let cur=null;
 for(let i=0;i<scan.dhaiya.length;i++)if(now>=scan.dhaiya[i].start&&now<scan.dhaiya[i].end)cur=scan.dhaiya[i];
 if(cur){
  let ph=null, prevRun=null, nextRun=null;
  for(let i=0;i<cur.signs.length;i++){
   if(now>=cur.signs[i].start&&now<cur.signs[i].end)ph=cur.signs[i];
   else if(cur.signs[i].end<=now)prevRun=cur.signs[i];
   else if(cur.signs[i].start>now&&!nextRun)nextRun=cur.signs[i];
  }
  if(ph){
   const meanKey=ph.house===4?"mean4":"mean8";
   const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan),"Saturn entered "+signName(ph.sign)+" on "+d2FmtDate(ph.start)+" and leaves on "+d2FmtDate(ph.end)+"."].concat(d2DipLines(cur));
   if(cur.truncEnd)reasons.push("This Dhaiya is still running at the end of the scanned window, "+d2FmtDate(scan.winEnd)+"; its true end falls past the window.");
   items.push({label:d2T("dhaiya","nowLabel"),
    text:d2Fill(d2T("dhaiya","nowT"),{sign:signName(ph.sign),house:d2Ord(ph.house),start:d2FmtDate(cur.start),end:d2FmtDate(cur.end)}),
    reasons:reasons});
   items.push({label:d2T("dhaiya","meanLabel"),
    text:d2T("dhaiya",meanKey),
    reasons:["Dhaiya is Saturn transiting the 4th or the 8th house from the natal Moon, about two and a half years in one sign."]});
  }else{
   const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan)].concat(d2DipLines(cur));
   if(cur.truncEnd)reasons.push("This Dhaiya is still running at the end of the scanned window, "+d2FmtDate(scan.winEnd)+"; its true end falls past the window.");
   items.push({label:d2T("dhaiya","pauseLabel"),
    text:d2Fill(d2T("dhaiya","pauseT"),{sign:prevRun?signName(prevRun.sign):signName(cur.signs[0].sign),date:nextRun?d2FmtDate(nextRun.start):d2FmtDate(cur.end),wstart:d2FmtDate(cur.start),wend:d2FmtDate(cur.end)}),
    reasons:reasons});
   items.push({label:d2T("dhaiya","meanLabel"),
    text:d2T("dhaiya","meanGen"),
    reasons:["Dhaiya is Saturn transiting the 4th or the 8th house from the natal Moon, about two and a half years in one sign."]});
  }
 }else{
  let past=null, next=null;
  for(let i=0;i<scan.dhaiya.length;i++){
   if(scan.dhaiya[i].end<=now)past=scan.dhaiya[i];
   if(scan.dhaiya[i].start>now&&!next)next=scan.dhaiya[i];
  }
  let text=d2T("dhaiya","notNow");
  if(past)text+=" "+d2Fill(d2T("dhaiya","lastT"),{start:d2FmtDate(past.start),end:d2FmtDate(past.end)});
  else text+=" "+d2T("dhaiya","noPast");
  if(next)text+=" "+d2Fill(d2T("dhaiya","nextT"),{start:d2FmtDate(next.start),end:d2FmtDate(next.end)});
  else text+=" "+d2T("dhaiya","noNext");
  if(!past&&!next)text=d2T("dhaiya","noneInWindow");
  const reasons=[d2SatNowLine(ch,scan),d2ScanLine(scan)];
  if(past){reasons.push(d2PeriodLine("last Dhaiya",past,scan));reasons.push("Saturn in "+signName(past.signs[0].sign)+", the "+d2Ord(past.signs[0].house)+" house from the Moon.");reasons.push.apply(reasons,d2DipLines(past));}
  if(next){reasons.push(d2PeriodLine("next Dhaiya",next,scan));reasons.push("Saturn in "+signName(next.signs[0].sign)+", the "+d2Ord(next.signs[0].house)+" house from the Moon.");reasons.push.apply(reasons,d2DipLines(next));}
  items.push({label:d2T("dhaiya","notNowLabel"),text:text,reasons:reasons});
  items.push({label:d2T("dhaiya","meanLabel"),
   text:d2T("dhaiya","meanGen"),
   reasons:["Dhaiya is Saturn transiting the 4th or the 8th house from the natal Moon, about two and a half years in one sign."]});
 }
 return {id:"dhaiya",titleKey:"title",items:items};
}
/* ---------- registration ---------- */
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push(
 {id:"yoginidasha",compute:computeYoginiDasha},
 {id:"charadasha",compute:computeCharaDasha},
 {id:"sadesati",compute:computeSadeSati},
 {id:"dhaiya",compute:computeDhaiya}
);
