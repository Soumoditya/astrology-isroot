/* predict-extra1.js: Arudha Lagna and Upapada, Graha Yuddha, an
   ephemeris for any date, and a birth time rectification helper.
   All values come from the site's own maths (computeChart, geoLon,
   ayanamsa, vimshottari, dashaAt, sidLon), never from anywhere else.
   Loads after app-16g.js, varga-16g.js and predict-16m.js. No em
   dashes anywhere in this file. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_arudha={en:{
 arudhaTitle:"Arudha Lagna and Upapada",
 labArudha:"Arudha Lagna",
 labUpapada:"Upapada Lagna",
 labList:"Arudha of every house",
 arudhaT:"Your Arudha Lagna is {sign}, in the {house} house from your lagna. The world sees you through this sign, more than through your lagna itself. Its lord is {lord}, placed in {lordSign}, in the {lordHouse} house from your lagna.",
 upaT:"Your Upapada Lagna is {sign}, in the {house} house from your lagna. It shows how marriage is seen from outside, and the standing of the marriage itself. Its lord is {lord}, placed in {lordSign}, in the {lordHouse} house. In D9, {lord} is in {d9sign}, {d9dignity}.",
 listT:"{list}",
 rLagna:"Lagna is {lagna}. Its lord is {lord}.",
 rLordPlace:"{lord} sits in {lordSign}, in the {lordHouse} house from the lagna.",
 rCount:"Count from {houseSign} to {lordSign}: {count} signs. Count the same {count} forward from {lordSign} to reach {pada}.",
 rException:"{pada} falls in the {rel} house from {houseSign}, so the rule takes the 10th house from it instead: {final}.",
 rD9Arudha:"In D9, {lord} is in {d9sign}, {d9dignity}.",
 rD9Varg:"In D9, {lord} stays in {d9sign}, so it is vargottama.",
 rHouse:"The {house} house is {houseSign}. Its lord is {lord}.",
 rUpaD9:"In D9, {lord} is in {d9sign}, {d9dignity}.",
 rListRow:"A{h}: {houseSign}, lord {lord} in {lordSign}, count {count}, pada {pada}{exc}.",
 rListExc:", exception applied, 10th from the pada",
 rUpaHouse:"The 12th house is {houseSign}. Its lord is {lord}."
},hi:{
 arudhaTitle:"आरूढ़ लग्न और उपपद",
 labArudha:"आरूढ़ लग्न",
 labUpapada:"उपपद लग्न",
 labList:"हर भाव का आरूढ़",
 arudhaT:"आपका आरूढ़ लग्न {sign} है, जो लग्न से {house} भाव में है। दुनिया आपको इस राशि से देखती है, लग्न से भी अधिक। इसका स्वामी {lord} है, जो {lordSign} में, लग्न से {lordHouse} भाव में बैठा है।",
 upaT:"आपका उपपद लग्न {sign} है, जो लग्न से {house} भाव में है। यह दिखाता है कि विवाह बाहर से कैसा दिखता है, और विवाह की स्थिति कैसी है। इसका स्वामी {lord} है, जो {lordSign} में, {lordHouse} भाव में बैठा है। नवमांश में {lord} {d9sign} में है, {d9dignity}।",
 listT:"{list}",
 rLagna:"लग्न {lagna} है। इसका स्वामी {lord} है।",
 rLordPlace:"{lord} {lordSign} में बैठा है, लग्न से {lordHouse} भाव में।",
 rCount:"{houseSign} से {lordSign} तक गिनें: {count} राशियाँ। {lordSign} से उतनी ही {count} आगे गिनकर {pada} पर पहुँचते हैं।",
 rException:"{pada} {houseSign} से {rel} भाव में पड़ता है, इसलिए नियम से उसके 10वें भाव को लेते हैं: {final}।",
 rD9Arudha:"नवमांश में {lord} {d9sign} में है, {d9dignity}।",
 rD9Varg:"नवमांश में {lord} {d9sign} में ही रहता है, इसलिए वह वर्गोत्तम है।",
 rHouse:"{house} भाव {houseSign} है। इसका स्वामी {lord} है।",
 rUpaD9:"नवमांश में {lord} {d9sign} में है, {d9dignity}।",
 rListRow:"A{h}: {houseSign}, स्वामी {lord} {lordSign} में, गिनती {count}, पद {pada}{exc}।",
 rListExc:", अपवाद लागू, पद से 10वाँ भाव",
 rUpaHouse:"12वाँ भाव {houseSign} है। इसका स्वामी {lord} है।"
},bn:{
 arudhaTitle:"আরূঢ় লগ্ন ও উপপদ",
 labArudha:"আরূঢ় লগ্ন",
 labUpapada:"উপপদ লগ্ন",
 labList:"প্রতিটি ভাবের আরূঢ়",
 arudhaT:"আপনার আরূঢ় লগ্ন {sign}, যা লগ্ন থেকে {house} ভাবে আছে। পৃথিবী আপনাকে এই রাশি দিয়ে দেখে, লগ্নের চেয়েও বেশি। এর অধিপতি {lord}, {lordSign}-এ আছে, লগ্ন থেকে {lordHouse} ভাবে।",
 upaT:"আপনার উপপদ লগ্ন {sign}, যা লগ্ন থেকে {house} ভাবে আছে। এটি দেখায় বাইরে থেকে বিবাহ কেমন দেখায়, এবং বিবাহের অবস্থা কেমন। এর অধিপতি {lord}, {lordSign}-এ আছে, {lordHouse} ভাবে। নবাংশে {lord} {d9sign}-এ আছে, {d9dignity}।",
 listT:"{list}",
 rLagna:"লগ্ন {lagna}। এর অধিপতি {lord}।",
 rLordPlace:"{lord} {lordSign}-এ বসে আছে, লগ্ন থেকে {lordHouse} ভাবে।",
 rCount:"{houseSign} থেকে {lordSign} পর্যন্ত গুনুন: {count}টি রাশি। {lordSign} থেকে একই {count} এগিয়ে গুনে {pada}-তে পৌঁছানো যায়।",
 rException:"{pada} {houseSign} থেকে {rel} ভাবে পড়ে, তাই নিয়ম অনুযায়ী তার ১০ম ভাবটি নেওয়া হয়: {final}।",
 rD9Arudha:"নবাংশে {lord} {d9sign}-এ আছে, {d9dignity}।",
 rD9Varg:"নবাংশে {lord} {d9sign}-এই থাকে, তাই এটি বর্গোত্তম।",
 rHouse:"{house} ভাব {houseSign}। এর অধিপতি {lord}।",
 rUpaD9:"নবাংশে {lord} {d9sign}-এ আছে, {d9dignity}।",
 rListRow:"A{h}: {houseSign}, অধিপতি {lord} {lordSign}-এ, গণনা {count}, পদ {pada}{exc}।",
 rListExc:", ব্যতিক্রম প্রযোজ্য, পদ থেকে ১০ম ভাব",
 rUpaHouse:"১২শ ভাব {houseSign}। এর অধিপতি {lord}।"
}};
window.PSTR_yuddha={en:{
 yuddhaTitle:"Graha Yuddha, planetary war",
 labNone:"No planetary war",
 noneT:"No planetary war is present in this chart. No two of Mars, Mercury, Jupiter, Venus and Saturn sit in the same sign within 1 degree of each other.",
 warLabT:"War: {p1} and {p2}",
 warT:"{p1} and {p2} are at war in {sign}. {winner} wins the war and {loser} is defeated. The war falls in the {house} house from the lagna.",
 warNoLatT:"{p1} and {p2} are at war in {sign}. The ecliptic latitudes could not be read for this chart, so no victor is named. The war falls in the {house} house from the lagna.",
 rRule:"A war needs two of Mars, Mercury, Jupiter, Venus and Saturn in the same sign, within 1 degree of each other.",
 rPair:"{p1} and {p2} are both in {sign}, {gap} degrees apart, which is more than 1 degree, so they are not at war.",
 rNoPair:"No two of Mars, Mercury, Jupiter, Venus and Saturn share a sign at all.",
 rWarDeg:"{p1} is at {deg1} in {sign}, {p2} is at {deg2} in {sign}. The gap is {gap} degrees.",
 rWarLat:"Ecliptic latitude: {p1} {lat1} degrees, {p2} {lat2} degrees. The planet with the higher latitude wins.",
 rWarHouse:"{sign} is the {house} house from the lagna."
},hi:{
 yuddhaTitle:"ग्रह युद्ध",
 labNone:"कोई ग्रह युद्ध नहीं",
 noneT:"इस कुंडली में कोई ग्रह युद्ध नहीं है। मंगल, बुध, गुरु, शुक्र और शनि में से कोई दो एक ही राशि में 1 अंश के भीतर नहीं बैठे हैं।",
 warLabT:"युद्ध: {p1} और {p2}",
 warT:"{p1} और {p2} {sign} में युद्ध में हैं। {winner} युद्ध जीतता है और {loser} हारता है। यह युद्ध लग्न से {house} भाव में पड़ता है।",
 warNoLatT:"{p1} और {p2} {sign} में युद्ध में हैं। इस कुंडली के लिए क्रांतिक अक्षांश पढ़े नहीं जा सके, इसलिए कोई विजेता नहीं बताया गया है। यह युद्ध लग्न से {house} भाव में पड़ता है।",
 rRule:"युद्ध के लिए मंगल, बुध, गुरु, शुक्र और शनि में से दो का एक ही राशि में, 1 अंश के भीतर होना चाहिए।",
 rPair:"{p1} और {p2} दोनों {sign} में हैं, {gap} अंश की दूरी पर, जो 1 अंश से अधिक है, इसलिए वे युद्ध में नहीं हैं।",
 rNoPair:"मंगल, बुध, गुरु, शुक्र और शनि में से कोई दो एक ही राशि में बिल्कुल नहीं हैं।",
 rWarDeg:"{p1} {sign} में {deg1} पर है, {p2} {sign} में {deg2} पर है। अंतर {gap} अंश है।",
 rWarLat:"क्रांतिक अक्षांश: {p1} {lat1} अंश, {p2} {lat2} अंश। जिसका अक्षांश अधिक होता है, वह जीतता है।",
 rWarHouse:"{sign} लग्न से {house} भाव है।"
},bn:{
 yuddhaTitle:"গ্রহ যুদ্ধ",
 labNone:"কোনো গ্রহ যুদ্ধ নেই",
 noneT:"এই কুণ্ডলীতে কোনো গ্রহ যুদ্ধ নেই। মঙ্গল, বুধ, বৃহস্পতি, শুক্র ও শনির মধ্যে কোনো দুজন একই রাশিতে ১ ডিগ্রির মধ্যে বসে নেই।",
 warLabT:"যুদ্ধ: {p1} ও {p2}",
 warT:"{p1} ও {p2} {sign}-এ যুদ্ধে আছে। {winner} যুদ্ধে জেতে এবং {loser} হারে। যুদ্ধটি লগ্ন থেকে {house} ভাবে পড়ছে।",
 warNoLatT:"{p1} ও {p2} {sign}-এ যুদ্ধে আছে। এই কুণ্ডলীর জন্য ক্রান্তীয় অক্ষাংশ পড়া যায়নি, তাই কোনো বিজয়ীর নাম বলা হয়নি। যুদ্ধটি লগ্ন থেকে {house} ভাবে পড়ছে।",
 rRule:"যুদ্ধের জন্য মঙ্গল, বুধ, বৃহস্পতি, শুক্র ও শনির মধ্যে দুজনের একই রাশিতে, ১ ডিগ্রির মধ্যে থাকতে হয়।",
 rPair:"{p1} ও {p2} দুজনেই {sign}-এ আছে, {gap} ডিগ্রি দূরে, যা ১ ডিগ্রির বেশি, তাই তারা যুদ্ধে নেই।",
 rNoPair:"মঙ্গল, বুধ, বৃহস্পতি, শুক্র ও শনির মধ্যে কোনো দুজন একই রাশি ভাগ করে নেয়নি।",
 rWarDeg:"{p1} {sign}-এ {deg1}-এ আছে, {p2} {sign}-এ {deg2}-এ আছে। ব্যবধান {gap} ডিগ্রি।",
 rWarLat:"ক্রান্তীয় অক্ষাংশ: {p1} {lat1} ডিগ্রি, {p2} {lat2} ডিগ্রি। যার অক্ষাংশ বেশি, সে জেতে।",
 rWarHouse:"{sign} লগ্ন থেকে {house} ভাব।"
}};
window.PSTR_eph={en:{
 ephTitle:"Ephemeris, planets on any date",
 ephHint:"Pick a date. Positions are sidereal, Lahiri ayanamsa, at local noon at the birth place.",
 labDate:"Date",labShow:"Show positions",
 thPlanet:"Planet",thSign:"Sign",thDeg:"Degree",thNak:"Nakshatra",thState:"State",
 retro:"Retrograde",direct:"Direct",labAsc:"Ascendant",
 ephNote:"Positions at local noon at {place} on {date}.",
 ephNoPlace:"The birth place is needed for the ephemeris."
},hi:{
 ephTitle:"पंचांग, किसी भी तारीख के ग्रह",
 ephHint:"तारीख चुनें। स्थितियाँ निरयण, लाहिड़ी अयनांश से, जन्म स्थान पर स्थानीय दोपहर की हैं।",
 labDate:"तारीख",labShow:"स्थितियाँ देखें",
 thPlanet:"ग्रह",thSign:"राशि",thDeg:"अंश",thNak:"नक्षत्र",thState:"स्थिति",
 retro:"वक्री",direct:"मार्गी",labAsc:"लग्न",
 ephNote:"{place} में {date} को स्थानीय दोपहर की स्थितियाँ।",
 ephNoPlace:"पंचांग के लिए जन्म स्थान चाहिए।"
},bn:{
 ephTitle:"পঞ্জিকা, যে কোনো তারিখের গ্রহ",
 ephHint:"তারিখ বেছে নিন। অবস্থানগুলি নিরয়ণ, লাহিড়ী অয়নাংশ অনুযায়ী, জন্মস্থানে স্থানীয় দুপুরের।",
 labDate:"তারিখ",labShow:"অবস্থান দেখুন",
 thPlanet:"গ্রহ",thSign:"রাশি",thDeg:"ডিগ্রি",thNak:"নক্ষত্র",thState:"অবস্থা",
 retro:"বক্রী",direct:"মার্গী",labAsc:"লগ্ন",
 ephNote:"{place}-এ {date} তারিখে স্থানীয় দুপুরের অবস্থান।",
 ephNoPlace:"পঞ্জিকার জন্য জন্মস্থান দরকার।"
}};
window.PSTR_btr={en:{
 btrTitle:"Birth time rectification",
 btrHint:"Your birth time is uncertain. Enter dated life events, then run the check. Each candidate time, minute by minute, is scored against the events. Rectification narrows the time, it does not prove it.",
 labGiven:"Given birth time",labRough:"Rough birth time",labRange:"Search range",
 range10:"Plus or minus 10 minutes",range20:"Plus or minus 20 minutes",range30:"Plus or minus 30 minutes",
 labEvents:"Life events",labAdd:"Add event",labRun:"Run rectification",labRemove:"Remove",
 evMarriage:"Marriage",evFirstJob:"First job",evChild:"Child birth",evAccident:"Accident or injury",evHouse:"House purchase",evIllness:"Major illness",evPromotion:"Promotion",
 labEventType:"Event",labEventDate:"Date",
 btrNoEvents:"Add at least one life event with a date, then run the check.",
 btrTop:"Best matching times",
 btrScoreT:"Score {score} of {max}.",
 btrOffsetT:"{offset} minutes from the given time.",
 btrGivenTime:"The given time itself.",
 btrMatched:"Matched events: {list}.",
 btrNoMatch:"No event matched this time.",
 btrNotProof:"This narrows the birth time, it does not prove it. A time that matches past events can still be wrong.",
 btrUnknownNote:"The birth time is unknown, so the check starts from the rough time you type below.",
 evScoreT:"{ev} on {date}: {score} points."
},hi:{
 btrTitle:"जन्म समय शुद्धि",
 btrHint:"आपका जन्म समय अनिश्चित है। तारीख वाले जीवन की घटनाएँ डालें, फिर जाँच चलाएँ। हर उम्मीदवार समय, मिनट दर मिनट, घटनाओं से मिलाया जाता है। शुद्धि समय को संकुचित करती है, सिद्ध नहीं करती।",
 labGiven:"दिया गया जन्म समय",labRough:"अनुमानित जन्म समय",labRange:"खोज की सीमा",
 range10:"10 मिनट आगे या पीछे",range20:"20 मिनट आगे या पीछे",range30:"30 मिनट आगे या पीछे",
 labEvents:"जीवन की घटनाएँ",labAdd:"घटना जोड़ें",labRun:"शुद्धि चलाएँ",labRemove:"हटाएँ",
 evMarriage:"विवाह",evFirstJob:"पहली नौकरी",evChild:"संतान का जन्म",evAccident:"दुर्घटना या चोट",evHouse:"घर की खरीद",evIllness:"बड़ी बीमारी",evPromotion:"पदोन्नति",
 labEventType:"घटना",labEventDate:"तारीख",
 btrNoEvents:"कम से कम एक जीवन घटना तारीख सहित जोड़ें, फिर जाँच चलाएँ।",
 btrTop:"सबसे मेल खाने वाले समय",
 btrScoreT:"अंक {score} में से {max}।",
 btrOffsetT:"दिए गए समय से {offset} मिनट।",
 btrGivenTime:"दिया गया समय ही।",
 btrMatched:"मेल खाने वाली घटनाएँ: {list}।",
 btrNoMatch:"इस समय से कोई घटना मेल नहीं खाई।",
 btrNotProof:"इससे जन्म समय संकुचित होता है, सिद्ध नहीं होता। अतीत की घटनाओं से मेल खाने वाला समय भी गलत हो सकता है।",
 btrUnknownNote:"जन्म समय अज्ञात है, इसलिए जाँच नीचे लिखे अनुमानित समय से शुरू होती है।",
 evScoreT:"{date} को {ev}: {score} अंक।"
},bn:{
 btrTitle:"জন্ম সময় সংশোধন",
 btrHint:"আপনার জন্ম সময় অনিশ্চিত। তারিখসহ জীবনের ঘটনাগুলি লিখুন, তারপর পরীক্ষা চালান। প্রতিটি সম্ভাব্য সময়, মিনিটে মিনিটে, ঘটনাগুলির সঙ্গে মেলানো হয়। সংশোধন সময়কে সংকীর্ণ করে, প্রমাণ করে না।",
 labGiven:"দেওয়া জন্ম সময়",labRough:"আনুমানিক জন্ম সময়",labRange:"অনুসন্ধানের সীমা",
 range10:"১০ মিনিট আগে বা পরে",range20:"২০ মিনিট আগে বা পরে",range30:"৩০ মিনিট আগে বা পরে",
 labEvents:"জীবনের ঘটনা",labAdd:"ঘটনা যোগ করুন",labRun:"সংশোধন চালান",labRemove:"সরান",
 evMarriage:"বিবাহ",evFirstJob:"প্রথম চাকরি",evChild:"সন্তান জন্ম",evAccident:"দুর্ঘটনা বা আঘাত",evHouse:"বাড়ি কেনা",evIllness:"বড় অসুখ",evPromotion:"পদোন্নতি",
 labEventType:"ঘটনা",labEventDate:"তারিখ",
 btrNoEvents:"অন্তত একটি জীবনের ঘটনা তারিখসহ যোগ করুন, তারপর পরীক্ষা চালান।",
 btrTop:"সবচেয়ে ভালো মেলা সময়গুলি",
 btrScoreT:"স্কোর {score} এর মধ্যে {max}।",
 btrOffsetT:"দেওয়া সময় থেকে {offset} মিনিট।",
 btrGivenTime:"দেওয়া সময়টিই।",
 btrMatched:"মেলা ঘটনাগুলি: {list}।",
 btrNoMatch:"এই সময়ের সঙ্গে কোনো ঘটনা মেলেনি।",
 btrNotProof:"এটি জন্ম সময়কে সংকীর্ণ করে, প্রমাণ করে না। অতীতের ঘটনার সঙ্গে মেলা সময়ও ভুল হতে পারে।",
 btrUnknownNote:"জন্ম সময় অজানা, তাই পরীক্ষা নিচে লেখা আনুমানিক সময় থেকে শুরু হয়।",
 evScoreT:"{date} তারিখে {ev}: {score} পয়েন্ট।"
}};
/* ---------- shared helpers (same pattern as predict-today.js tdT) ---------- */
function exLang(){return (typeof lang!=="undefined"?lang:"en");}
function e1T(tbl,k){
 const t=window[tbl]; if(!t)return k;
 const d=t[exLang()]||t.en;
 return (d&&d[k]!=null)?d[k]:t.en[k];
}
function exFill(s,vars){
 let o=s==null?"":String(s);
 for(const k in vars){
  let v=String(vars[k]);
  if(exLang()==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
  o=o.split("{"+k+"}").join(v);
 }
 return o;
}
function exOrd(n){
 const lg=exLang();
 if(lg==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if(lg==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 const r=n%10,d=n%100;
 if(r===1&&d!==11)return n+"st";
 if(r===2&&d!==12)return n+"nd";
 if(r===3&&d!==13)return n+"rd";
 return n+"th";
}
function exPl(ch,body){
 if(!ch||!ch.planets)return null;
 for(const p of ch.planets)if(p.body===body)return p;
 return null;
}
function exHouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
function exLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function exD9Info(ch,body){
 const p=exPl(ch,body); if(!p)return {sign:null,dignity:""};
 let deg=p.deg;
 try{if(typeof vargaOf==="function")deg=vargaOf(p.sid,9).deg;}catch(e){}
 const dg=dignityOf(body,p.d9,deg);
 return {sign:p.d9,dignity:digName(dg.dignity)};
}
/* ---------- 1. Arudha Lagna and Upapada ---------- */
function exArudhaOf(ch,house){
 const houseSign=(ch.lagnaSign+house-1)%12;
 const lord=LORDS[houseSign];
 const lp=exPl(ch,lord);
 const lordSign=lp?lp.sign:houseSign;
 const count=((lordSign-houseSign+12)%12)+1;
 const rawPada=(lordSign+count-1)%12;
 let pada=rawPada, exception=false, rel=null;
 if(rawPada===houseSign||rawPada===(houseSign+6)%12){
  exception=true;
  rel=rawPada===houseSign?1:7;
  pada=(rawPada+9)%12;
 }
 return {house:house,houseSign:houseSign,lord:lord,lordSign:lordSign,count:count,rawPada:rawPada,pada:pada,exception:exception,rel:rel};
}
function computeArudha(ch){
 if(!ch||!ch.planets)return {titleKey:"arudhaTitle",items:[]};
 const a1=exArudhaOf(ch,1);
 const upa=exArudhaOf(ch,12);
 const lagnaSign=ch.lagnaSign;
 const lagnaLord=LORDS[lagnaSign];
 const a1LordPl=exPl(ch,a1.lord);
 const a1House=exHouseFrom(a1.pada,lagnaSign);
 const a1D9=exD9Info(ch,a1.lord);
 const a1Reasons=[
  exFill(e1T("PSTR_arudha","rLagna"),{lagna:signName(lagnaSign),lord:planetName(lagnaLord)}),
  exFill(e1T("PSTR_arudha","rLordPlace"),{lord:planetName(a1.lord),lordSign:signName(a1.lordSign),lordHouse:exOrd(a1LordPl?a1LordPl.house:0)}),
  exFill(e1T("PSTR_arudha","rCount"),{houseSign:signName(a1.houseSign),lordSign:signName(a1.lordSign),count:a1.count,pada:signName(a1.rawPada)}),
  a1.exception?exFill(e1T("PSTR_arudha","rException"),{pada:signName(a1.rawPada),rel:exOrd(a1.rel),houseSign:signName(a1.houseSign),final:signName(a1.pada)}):null,
  exFill(e1T("PSTR_arudha","rD9Arudha"),{lord:planetName(a1.lord),d9sign:signName(a1D9.sign),d9dignity:a1D9.dignity}),
  (a1LordPl&&a1LordPl.varg)?exFill(e1T("PSTR_arudha","rD9Varg"),{lord:planetName(a1.lord),d9sign:signName(a1D9.sign)}):null
 ].filter(Boolean);
 const upaLordPl=exPl(ch,upa.lord);
 const upaHouse=exHouseFrom(upa.pada,lagnaSign);
 const upaD9=exD9Info(ch,upa.lord);
 const upaReasons=[
  exFill(e1T("PSTR_arudha","rUpaHouse"),{houseSign:signName(upa.houseSign),lord:planetName(upa.lord)}),
  exFill(e1T("PSTR_arudha","rLordPlace"),{lord:planetName(upa.lord),lordSign:signName(upa.lordSign),lordHouse:exOrd(upaLordPl?upaLordPl.house:0)}),
  exFill(e1T("PSTR_arudha","rCount"),{houseSign:signName(upa.houseSign),lordSign:signName(upa.lordSign),count:upa.count,pada:signName(upa.rawPada)}),
  upa.exception?exFill(e1T("PSTR_arudha","rException"),{pada:signName(upa.rawPada),rel:exOrd(upa.rel),houseSign:signName(upa.houseSign),final:signName(upa.pada)}):null,
  exFill(e1T("PSTR_arudha","rUpaD9"),{lord:planetName(upa.lord),d9sign:signName(upaD9.sign),d9dignity:upaD9.dignity}),
  (upaLordPl&&upaLordPl.varg)?exFill(e1T("PSTR_arudha","rD9Varg"),{lord:planetName(upa.lord),d9sign:signName(upaD9.sign)}):null
 ].filter(Boolean);
 const listParts=[], listReasons=[];
 for(let h=2;h<=12;h++){
  const a=exArudhaOf(ch,h);
  listParts.push("A"+h+" "+signName(a.pada));
  listReasons.push(exFill(e1T("PSTR_arudha","rListRow"),{
   h:h,houseSign:signName(a.houseSign),lord:planetName(a.lord),lordSign:signName(a.lordSign),
   count:a.count,pada:signName(a.pada),exc:a.exception?e1T("PSTR_arudha","rListExc"):""
  }));
 }
 return {titleKey:"arudhaTitle",items:[
  {label:e1T("PSTR_arudha","labArudha"),
   text:exFill(e1T("PSTR_arudha","arudhaT"),{sign:signName(a1.pada),house:exOrd(a1House),lord:planetName(a1.lord),lordSign:signName(a1.lordSign),lordHouse:exOrd(a1LordPl?a1LordPl.house:0)}),
   reasons:a1Reasons},
  {label:e1T("PSTR_arudha","labUpapada"),
   text:exFill(e1T("PSTR_arudha","upaT"),{sign:signName(upa.pada),house:exOrd(upaHouse),lord:planetName(upa.lord),lordSign:signName(upa.lordSign),lordHouse:exOrd(upaLordPl?upaLordPl.house:0),d9sign:signName(upaD9.sign),d9dignity:upaD9.dignity}),
   reasons:upaReasons},
  {label:e1T("PSTR_arudha","labList"),
   text:exFill(e1T("PSTR_arudha","listT"),{list:listParts.join(", ")}),
   reasons:listReasons}
 ]};
}
/* ---------- 2. Graha Yuddha ---------- */
const EX_WAR_BODIES=["Mars","Mercury","Jupiter","Venus","Saturn"];
function exElat(body,date){
 try{return Astronomy.Ecliptic(Astronomy.GeoVector(body,date,true)).elat;}
 catch(e){return null;}
}
function computeYuddha(ch){
 if(!ch||!ch.planets||!ch.birthDate)return {titleKey:"yuddhaTitle",items:[]};
 const wars=[], samePairs=[];
 for(let i=0;i<EX_WAR_BODIES.length;i++){
  for(let j=i+1;j<EX_WAR_BODIES.length;j++){
   const b1=EX_WAR_BODIES[i], b2=EX_WAR_BODIES[j];
   const p1=exPl(ch,b1), p2=exPl(ch,b2);
   if(!p1||!p2)continue;
   if(p1.sign!==p2.sign)continue;
   const gap=Math.abs(norm180(p1.sid-p2.sid));
   if(gap<=1){
    const lat1=exElat(b1,ch.birthDate), lat2=exElat(b2,ch.birthDate);
    const winner=(lat1!=null&&lat2!=null)?(lat1>=lat2?b1:b2):null;
    wars.push({b1:b1,b2:b2,sign:p1.sign,gap:gap,lat1:lat1,lat2:lat2,winner:winner,loser:winner?(winner===b1?b2:b1):null});
   }else{
    samePairs.push({b1:b1,b2:b2,sign:p1.sign,gap:gap});
   }
  }
 }
 if(!wars.length){
  const reasons=[e1T("PSTR_yuddha","rRule")];
  if(samePairs.length){
   samePairs.forEach(function(pr){
    reasons.push(exFill(e1T("PSTR_yuddha","rPair"),{p1:planetName(pr.b1),p2:planetName(pr.b2),sign:signName(pr.sign),gap:pr.gap.toFixed(2)}));
   });
  }else{
   reasons.push(e1T("PSTR_yuddha","rNoPair"));
  }
  return {titleKey:"yuddhaTitle",items:[
   {label:e1T("PSTR_yuddha","labNone"),text:e1T("PSTR_yuddha","noneT"),reasons:reasons}
  ]};
 }
 const items=wars.map(function(w){
  const house=exHouseFrom(w.sign,ch.lagnaSign);
  const p1=exPl(ch,w.b1), p2=exPl(ch,w.b2);
  const reasons=[
   exFill(e1T("PSTR_yuddha","rWarDeg"),{p1:planetName(w.b1),p2:planetName(w.b2),deg1:fmtDeg(p1.sid),deg2:fmtDeg(p2.sid),sign:signName(w.sign),gap:w.gap.toFixed(2)}),
   (w.lat1!=null&&w.lat2!=null)?exFill(e1T("PSTR_yuddha","rWarLat"),{p1:planetName(w.b1),p2:planetName(w.b2),lat1:w.lat1.toFixed(2),lat2:w.lat2.toFixed(2)}):null,
   exFill(e1T("PSTR_yuddha","rWarHouse"),{sign:signName(w.sign),house:exOrd(house)})
  ].filter(Boolean);
  const text=w.winner
   ?exFill(e1T("PSTR_yuddha","warT"),{p1:planetName(w.b1),p2:planetName(w.b2),sign:signName(w.sign),winner:planetName(w.winner),loser:planetName(w.loser),house:exOrd(house)})
   :exFill(e1T("PSTR_yuddha","warNoLatT"),{p1:planetName(w.b1),p2:planetName(w.b2),sign:signName(w.sign),house:exOrd(house)});
  return {label:exFill(e1T("PSTR_yuddha","warLabT"),{p1:planetName(w.b1),p2:planetName(w.b2)}),text:text,reasons:reasons};
 });
 return {titleKey:"yuddhaTitle",items:items};
}
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
(function(){
 let haveA=false, haveY=false;
 for(const s of window.PRED_SECTIONS){if(s.id==="arudha")haveA=true; if(s.id==="yuddha")haveY=true;}
 if(!haveA)window.PRED_SECTIONS.push({id:"arudha",compute:computeArudha});
 if(!haveY)window.PRED_SECTIONS.push({id:"yuddha",compute:computeYuddha});
})();
/* ---------- 3. Ephemeris for any date ---------- */
let EPH_DATE=null;
function exNodeLon(date){
 const jd=2451545.0+Astronomy.MakeTime(date).tt, T=(jd-2451545.0)/36525.0;
 const dpsi=Astronomy.e_tilt(Astronomy.MakeTime(date)).dpsi/3600;
 return norm360(125.04452-1934.136261*T+0.0020708*T*T+dpsi);
}
function exSpeed(body,date){
 const p=new Date(date.getTime()-3*3600000), n=new Date(date.getTime()+3*3600000);
 return norm180(geoLon(body,n)-geoLon(body,p))/0.25;
}
function exEphRows(ch,utcNoon){
 const aya=ayanamsa(utcNoon);
 const nodeTrop=exNodeLon(utcNoon);
 const rows=[];
 const bodies=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
 for(const b of bodies){
  let sid, retro;
  if(b==="Rahu"){sid=norm360(nodeTrop-aya); retro=true;}
  else if(b==="Ketu"){sid=norm360(nodeTrop-aya+180); retro=true;}
  else{sid=norm360(geoLon(b,utcNoon)-aya); retro=exSpeed(b,utcNoon)<0;}
  rows.push({body:b,sid:sid,sign:Math.floor(sid/30),deg:sid%30,nak:NAK[Math.floor(sid/(40/3))%27],retro:retro});
 }
 let ascSid=null;
 try{
  const obs=new Astronomy.Observer(ch.lat,ch.lon,0);
  const ascTrop=ascendant(utcNoon,obs);
  if(ascTrop!=null)ascSid=norm360(ascTrop-aya);
 }catch(e){ascSid=null;}
 return {rows:rows,ascSid:ascSid};
}
function exLocalDateStr(ch){
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const loc=new Date(Date.now()+tzoff*3600000);
 return loc.toISOString().slice(0,10);
}
function exRunEphemeris(ch){
 const res=document.getElementById("ephResult");
 if(!res||!ch)return;
 const inp=document.getElementById("ephDate");
 const iso=inp?inp.value:EPH_DATE;
 if(!iso||!/^\d{4}-\d{2}-\d{2}$/.test(iso))return;
 EPH_DATE=iso;
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const parts=iso.split("-").map(Number);
 const utcNoon=new Date(Date.UTC(parts[0],parts[1]-1,parts[2],12)-tzoff*3600000);
 let out;
 try{out=exEphRows(ch,utcNoon);}catch(e){res.innerHTML='<p class="hint">'+escXml(String(e))+'</p>'; return;}
 const dateStr=iso.split("-").reverse().join("-");
 let html='<p class="hint">'+exFill(e1T("PSTR_eph","ephNote"),{place:ch.place||"",date:dateStr})+'</p>';
 if(out.ascSid!=null){
  html+='<div class="bd-list"><div class="bd-row"><div class="bd-label">'+e1T("PSTR_eph","labAsc")+'</div><div class="bd-value">'+signName(Math.floor(out.ascSid/30))+' '+fmtDeg(out.ascSid)+'</div></div></div>';
 }
 html+='<div class="twrap"><table class="eph-table"><thead><tr><th>'+e1T("PSTR_eph","thPlanet")+'</th><th>'+e1T("PSTR_eph","thSign")+'</th><th>'+e1T("PSTR_eph","thDeg")+'</th><th>'+e1T("PSTR_eph","thNak")+'</th><th>'+e1T("PSTR_eph","thState")+'</th></tr></thead><tbody>';
 for(const r of out.rows){
  html+='<tr><td><b>'+planetName(r.body)+'</b></td><td>'+signName(r.sign)+'</td><td>'+fmtDeg(r.sid)+'</td><td>'+nakName(r.nak)+'</td><td>'+(r.retro?e1T("PSTR_eph","retro"):e1T("PSTR_eph","direct"))+'</td></tr>';
 }
 html+='</tbody></table></div>';
 res.innerHTML=html;
}
window.renderEphemeris=function(ch){
 const box=document.getElementById("ephBox");
 if(!box||!ch)return;
 if(ch.lat==null||ch.lon==null){box.innerHTML='<p class="hint">'+e1T("PSTR_eph","ephNoPlace")+'</p>'; return;}
 const def=EPH_DATE||exLocalDateStr(ch);
 box.innerHTML='<div class="pred-sec"><h3><span>'+e1T("PSTR_eph","ephTitle")+'</span></h3>'
  +'<p class="hint">'+e1T("PSTR_eph","ephHint")+'</p>'
  +'<div class="any-row"><label for="ephDate" style="flex:1 1 100%;margin:0">'+e1T("PSTR_eph","labDate")+'</label>'
  +'<input id="ephDate" type="date" value="'+def+'" min="1900-01-01" max="2100-12-31">'
  +'<button id="ephBtn" type="button">'+e1T("PSTR_eph","labShow")+'</button></div>'
  +'<div id="ephResult"></div></div>';
 const btn=document.getElementById("ephBtn");
 if(btn)btn.addEventListener("click",function(){exRunEphemeris(ch);});
 const inp=document.getElementById("ephDate");
 if(inp)inp.addEventListener("change",function(){exRunEphemeris(ch);});
 exRunEphemeris(ch);
};
/* ---------- 4. Birth time rectification helper ---------- */
const BTR_TYPES=[
 {key:"marriage",houses:[7]},{key:"firstjob",houses:[10]},{key:"child",houses:[5]},
 {key:"accident",houses:[6,8]},{key:"house",houses:[4]},{key:"illness",houses:[6]},
 {key:"promotion",houses:[10]}
];
const BTR_EVKEY={marriage:"evMarriage",firstjob:"evFirstJob",child:"evChild",accident:"evAccident",house:"evHouse",illness:"evIllness",promotion:"evPromotion"};
let BTR_EVENTS=[{type:"marriage",date:""}];
let BTR_RANGE=20;
let BTR_ROUGH="12:00";
let BTR_LAST=null;
function btrEvName(key){return e1T("PSTR_btr",BTR_EVKEY[key]||"evMarriage");}
function btrReadEvents(){
 const box=document.getElementById("btrBox");
 if(!box)return;
 const rows=box.querySelectorAll("[data-btr-row]");
 if(!rows.length)return;
 const evs=[];
 rows.forEach(function(row){
  const sel=row.querySelector("select"), dt=row.querySelector('input[type="date"]');
  if(sel&&dt)evs.push({type:sel.value,date:dt.value||""});
 });
 if(evs.length)BTR_EVENTS=evs;
 const rg=document.getElementById("btrRange");
 if(rg)BTR_RANGE=parseInt(rg.value,10)||20;
 const rh=document.getElementById("btrRough");
 if(rh&&rh.value)BTR_ROUGH=rh.value;
}
function btrAspectOffsets(body){
 if(body==="Jupiter")return [0,4,6,8];
 if(body==="Saturn")return [0,2,6,9];
 if(body==="Mars")return [0,3,6,7];
 return [0,6];
}
function btrConnected(cand,lordBody,houses){
 const p=exPl(cand,lordBody); if(!p)return false;
 for(const h of houses){
  if(LORDS[(cand.lagnaSign+h-1)%12]===lordBody)return true;
  if(p.house===h)return true;
 }
 const targetSigns=houses.map(function(h){return (cand.lagnaSign+h-1)%12;});
 const touched=btrAspectOffsets(lordBody).map(function(o){return (p.sign+o)%12;});
 return targetSigns.some(function(s){return touched.indexOf(s)>=0;});
}
function btrEventScore(ch,candBirth,cand,ev,tzoff){
 const parts=ev.date.split("-").map(Number);
 const evDate=new Date(Date.UTC(parts[0],parts[1]-1,parts[2],12)-tzoff*3600000);
 const type=BTR_TYPES.find(function(x){return x.key===ev.type;})||BTR_TYPES[0];
 const houses=type.houses;
 let score=0;
 const matched=[];
 try{
  const mds=vimshottari(candBirth,cand.planets[1].sid);
  const d=dashaAt(mds,evDate);
  if(d){
   if(btrConnected(cand,d.md,houses)){score+=2; matched.push("md");}
   if(d.ad&&btrConnected(cand,d.ad,houses)){score+=2; matched.push("ad");}
  }
 }catch(e){}
 try{
  const group=houses.map(function(h){return (cand.lagnaSign+h-1)%12;});
  const jup=signOf(sidLon("Jupiter",evDate));
  const sat=signOf(sidLon("Saturn",evDate));
  const jasp=(typeof JUP_ASP!=="undefined"?JUP_ASP:[0,4,6,8]);
  const sasp=(typeof SAT_ASP!=="undefined"?SAT_ASP:[0,2,6,9]);
  const jTouch=group.some(function(g){return jasp.map(function(o){return (jup+o)%12;}).indexOf(g)>=0;});
  const sTouch=group.some(function(g){return sasp.map(function(o){return (sat+o)%12;}).indexOf(g)>=0;});
  if(jTouch){score+=1; matched.push("jup");}
  if(sTouch){score+=1; matched.push("sat");}
 }catch(e){}
 return {score:score,matched:score>=2,parts:matched};
}
function btrBaseBirth(ch){
 if(!ch.unknown&&ch.birthDate)return ch.birthDate;
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const dob=ch.dob||"2004-10-12";
 const dp=dob.split("-").map(Number);
 const tp=(BTR_ROUGH||"12:00").split(":").map(Number);
 return new Date(Date.UTC(dp[0],dp[1]-1,dp[2],tp[0]||12,tp[1]||0)-tzoff*3600000);
}
function btrLocalTime(date,tzoff){
 const loc=new Date(date.getTime()+tzoff*3600000);
 return String(loc.getUTCHours()).padStart(2,"0")+":"+String(loc.getUTCMinutes()).padStart(2,"0");
}
function btrRun(ch){
 const res=document.getElementById("btrResult");
 if(!res||!ch)return;
 btrReadEvents();
 const evs=BTR_EVENTS.filter(function(e){return e.date&&/^\d{4}-\d{2}-\d{2}$/.test(e.date);});
 if(!evs.length){res.innerHTML='<p class="hint">'+e1T("PSTR_btr","btrNoEvents")+'</p>'; BTR_LAST=null; return;}
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const base=btrBaseBirth(ch);
 const range=BTR_RANGE||20;
 const maxPer=6*evs.length;
 const scored=[];
 for(let off=-range;off<=range;off++){
  const candBirth=new Date(base.getTime()+off*60000);
  let cand=null;
  try{cand=computeChart({utcDate:candBirth,lat:ch.lat,lon:ch.lon,unknown:false});}
  catch(e){continue;}
  let total=0;
  const perEv=evs.map(function(ev){
   const s=btrEventScore(ch,candBirth,cand,ev,tzoff);
   total+=s.score;
   return {type:ev.type,date:ev.date,score:s.score,matched:s.matched};
  });
  scored.push({offset:off,time:btrLocalTime(candBirth,tzoff),total:total,perEv:perEv});
 }
 scored.sort(function(a,b){return b.total-a.total||Math.abs(a.offset)-Math.abs(b.offset);});
 BTR_LAST=scored.slice(0,3);
 btrRenderResults(ch);
}
function btrRenderResults(ch){
 const res=document.getElementById("btrResult");
 if(!res)return;
 if(!BTR_LAST||!BTR_LAST.length){res.innerHTML=""; return;}
 const maxPer=6*BTR_EVENTS.filter(function(e){return e.date;}).length;
 let html='<p class="hint">'+e1T("PSTR_btr","btrTop")+'</p>';
 BTR_LAST.forEach(function(c){
  const matched=c.perEv.filter(function(e){return e.matched;});
  const offTxt=c.offset===0
   ?e1T("PSTR_btr","btrGivenTime")
   :exFill(e1T("PSTR_btr","btrOffsetT"),{offset:(c.offset>0?"+":"")+c.offset});
  const matchTxt=matched.length
   ?exFill(e1T("PSTR_btr","btrMatched"),{list:matched.map(function(e){return btrEvName(e.type);}).join(", ")})
   :e1T("PSTR_btr","btrNoMatch");
  const reasons=c.perEv.map(function(e){
   return exFill(e1T("PSTR_btr","evScoreT"),{ev:btrEvName(e.type),date:e.date.split("-").reverse().join("-"),score:e.score});
  });
  html+='<div class="pred-item"><div class="pred-head"><span class="pred-label">'+escXml(c.time)+'</span></div>'
   +'<div class="pred-text">'+exFill(e1T("PSTR_btr","btrScoreT"),{score:c.total,max:maxPer})+' '+offTxt+'</div>'
   +'<div class="pred-text">'+matchTxt+'</div>'
   +'<details class="pred-why"><summary>'+t("predWhy")+'</summary><ul class="marr-reasons">'+reasons.map(function(r){return "<li>"+escXml(r)+"</li>";}).join("")+'</ul></details>'
   +'</div>';
 });
 html+='<p class="hint">'+e1T("PSTR_btr","btrNotProof")+'</p>';
 res.innerHTML=html;
}
window.renderBTR=function(ch){
 const box=document.getElementById("btrBox");
 if(!box||!ch)return;
 btrReadEvents();
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const given=(!ch.unknown&&ch.birthDate)?btrLocalTime(ch.birthDate,tzoff):(ch.tob&&ch.tob!=="unknown"?ch.tob:BTR_ROUGH);
 let rowsHtml="";
 BTR_EVENTS.forEach(function(ev,idx){
  const opts=BTR_TYPES.map(function(tp){
   return '<option value="'+tp.key+'"'+(tp.key===ev.type?" selected":"")+'>'+btrEvName(tp.key)+'</option>';
  }).join("");
  rowsHtml+='<div class="any-row" data-btr-row="'+idx+'">'
   +'<select aria-label="'+e1T("PSTR_btr","labEventType")+'">'+opts+'</select>'
   +'<input type="date" value="'+escXml(ev.date||"")+'" aria-label="'+e1T("PSTR_btr","labEventDate")+'" min="1900-01-01" max="2100-12-31">'
   +'<button type="button" data-btr-del="'+idx+'">'+e1T("PSTR_btr","labRemove")+'</button></div>';
 });
 const rangeOpts=[10,20,30].map(function(r){
  return '<option value="'+r+'"'+(r===BTR_RANGE?" selected":"")+'>'+e1T("PSTR_btr","range"+r)+'</option>';
 }).join("");
 box.innerHTML='<div class="pred-sec"><h3><span>'+e1T("PSTR_btr","btrTitle")+'</span></h3>'
  +'<p class="hint">'+e1T("PSTR_btr","btrHint")+'</p>'
  +'<div class="bd-list"><div class="bd-row"><div class="bd-label">'+e1T("PSTR_btr","labGiven")+'</div><div class="bd-value">'+escXml(given)+'</div></div></div>'
  +(ch.unknown?'<p class="hint">'+e1T("PSTR_btr","btrUnknownNote")+'</p><div class="any-row"><label for="btrRough" style="flex:1 1 100%;margin:0">'+e1T("PSTR_btr","labRough")+'</label><input id="btrRough" type="time" value="'+escXml(BTR_ROUGH)+'"></div>':"")
  +'<div class="any-row"><label for="btrRange" style="flex:1 1 100%;margin:0">'+e1T("PSTR_btr","labRange")+'</label><select id="btrRange">'+rangeOpts+'</select></div>'
  +'<h3 style="margin-top:16px"><span>'+e1T("PSTR_btr","labEvents")+'</span></h3>'
  +'<div id="btrRows">'+rowsHtml+'</div>'
  +'<div class="any-row"><button id="btrAdd" type="button">'+e1T("PSTR_btr","labAdd")+'</button>'
  +'<button id="btrRun" type="button">'+e1T("PSTR_btr","labRun")+'</button></div>'
  +'<div id="btrResult"></div></div>';
 const addBtn=document.getElementById("btrAdd");
 if(addBtn)addBtn.addEventListener("click",function(){btrReadEvents(); BTR_EVENTS.push({type:"marriage",date:""}); window.renderBTR(ch);});
 const runBtn=document.getElementById("btrRun");
 if(runBtn)runBtn.addEventListener("click",function(){btrRun(ch);});
 box.querySelectorAll("[data-btr-del]").forEach(function(btn){
  btn.addEventListener("click",function(){
   btrReadEvents();
   const idx=parseInt(btn.getAttribute("data-btr-del"),10);
   if(BTR_EVENTS.length>1)BTR_EVENTS.splice(idx,1);
   window.renderBTR(ch);
  });
 });
 const rg=document.getElementById("btrRange");
 if(rg)rg.addEventListener("change",function(){btrReadEvents();});
 const rh=document.getElementById("btrRough");
 if(rh)rh.addEventListener("change",function(){btrReadEvents();});
 btrRenderResults(ch);
};
