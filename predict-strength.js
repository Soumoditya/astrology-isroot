/* Chart strength, remedies and rudraksha (Build 2026-11-17h).
   Four sections: Ashtakavarga, Shadbala, Remedies, Rudraksha.
   Every value is computed from the site's own chart maths. The
   bindu tables, the six strengths, the remedy rules and the mukhi
   mapping are recorded in methods/ashtakavarga.md,
   methods/shadbala.md and methods/remedies-rudraksha.md. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_ashtakavarga={en:{
 title:"Ashtakavarga",
 tableLabel:"Sarvashtakavarga points by house",
 thHouse:"House", thSign:"Sign", thPoints:"Points", thTotal:"Total",
 strongLabel:"Strongest and weakest houses",
 avStrong:"The {house} house is the strongest, with {points} bindus.",
 avWeak:"The {house} house is the weakest, with {points} bindus.",
 avStrongRead:"Above 28 bindus, a house is strong and gives its results readily.",
 avWeakRead:"Below 25 bindus, a house is weak and gives its results with effort.",
 avAvgRead:"Between 25 and 28 bindus, a house is average.",
 avTotal:"The twelve houses add to {total} bindus.",
 avNote:"Points are counted from the lagna. A house above 28 bindus is strong, below 25 weak, and between 25 and 28 average."
},hi:{
 title:"अष्टकवर्ग",
 tableLabel:"भाव अनुसार सर्वाष्टकवर्ग अंक",
 thHouse:"भाव", thSign:"राशि", thPoints:"अंक", thTotal:"कुल",
 strongLabel:"सबसे मजबूत और सबसे कमजोर भाव",
 avStrong:"{house} भाव सबसे मजबूत है, {points} बिंदु के साथ।",
 avWeak:"{house} भाव सबसे कमजोर है, {points} बिंदु के साथ।",
 avStrongRead:"28 बिंदु से ऊपर, भाव मजबूत होता है और अपने फल आसानी से देता है।",
 avWeakRead:"25 बिंदु से नीचे, भाव कमजोर होता है और अपने फल मेहनत से देता है।",
 avAvgRead:"25 से 28 बिंदु के बीच, भाव औसत होता है।",
 avTotal:"बारह भावों का योग {total} बिंदु है।",
 avNote:"अंक लग्न से गिने जाते हैं। 28 बिंदु से ऊपर भाव मजबूत, 25 से नीचे कमजोर, और 25 से 28 के बीच औसत होता है।"
},bn:{
 title:"অষ্টকবর্গ",
 tableLabel:"ভাব অনুযায়ী সর্বাষ্টকবর্গ পয়েন্ট",
 thHouse:"ভাব", thSign:"রাশি", thPoints:"পয়েন্ট", thTotal:"মোট",
 strongLabel:"সবচেয়ে শক্তিশালী ও সবচেয়ে দুর্বল ভাব",
 avStrong:"{house} ভাব সবচেয়ে শক্তিশালী, {points} বিন্দু নিয়ে।",
 avWeak:"{house} ভাব সবচেয়ে দুর্বল, {points} বিন্দু নিয়ে।",
 avStrongRead:"২৮ বিন্দুর উপরে, ভাব শক্তিশালী হয় এবং সহজে ফল দেয়।",
 avWeakRead:"২৫ বিন্দুর নিচে, ভাব দুর্বল হয় এবং কষ্টে ফল দেয়।",
 avAvgRead:"২৫ থেকে ২৮ বিন্দুর মধ্যে, ভাব গড়পড়তা।",
 avTotal:"বারো ভাবের যোগফল {total} বিন্দু।",
 avNote:"পয়েন্ট লগ্ন থেকে গোনা হয়। ২৮ বিন্দুর উপরে ভাব শক্তিশালী, ২৫-এর নিচে দুর্বল, এবং ২৫ থেকে ২৮-এর মধ্যে গড়পড়তা।"
}};
window.PSTR_shadbala={en:{
 title:"Shadbala",
 tableLabel:"Shadbala by planet",
 thPlanet:"Planet", thRupas:"Total (rupas)", thStrongest:"Strongest bala",
 bUchcha:"Uchcha Bala", bSapta:"Saptavargaja Bala", bOjha:"Ojha-Yugma Bala",
 bKendra:"Kendra Bala", bDrekkana:"Drekkana Bala", bDig:"Dig Bala",
 strongLabel:"Strongest and weakest planets",
 sbStrong:"{planet} is the strongest planet, with {rupas} rupas.",
 sbWeak:"{planet} is the weakest planet, with {rupas} rupas.",
 sbScale:"These six balas are the five parts of Sthana Bala plus Dig Bala, and add to at most 270 virupas, or 4.5 rupas. The classical minima of 5 to 7 rupas belong to the full Shadbala, which also adds Kala, Chesta, Naisargika and Drik Bala, so they are not applied to this partial total.",
 sbNote:"Totals are in rupas. One rupa is 60 virupas. The six balas of each planet are shown in the reasons."
},hi:{
 title:"षड्बल",
 tableLabel:"ग्रह अनुसार षड्बल",
 thPlanet:"ग्रह", thRupas:"कुल (रूप)", thStrongest:"सबसे बड़ा बल",
 bUchcha:"उच्च बल", bSapta:"सप्तवर्गज बल", bOjha:"ओझा-युग्म बल",
 bKendra:"केन्द्र बल", bDrekkana:"द्रेक्काण बल", bDig:"दिग् बल",
 strongLabel:"सबसे मजबूत और सबसे कमजोर ग्रह",
 sbStrong:"{planet} सबसे मजबूत ग्रह है, {rupas} रूप के साथ।",
 sbWeak:"{planet} सबसे कमजोर ग्रह है, {rupas} रूप के साथ।",
 sbScale:"ये छह बल स्थान बल के पाँच भाग और दिग् बल हैं, और अधिकतम 270 विरूप, यानी 4.5 रूप तक जुड़ते हैं। 5 से 7 रूप के शास्त्रीय न्यूनतम पूरे षड्बल के लिए हैं, जिसमें काल, चेष्टा, नैसर्गिक और दृक् बल भी जुड़ते हैं, इसलिए वे इस आंशिक योग पर लागू नहीं होते।",
 sbNote:"कुल रूप में है। एक रूप 60 विरूप के बराबर है। हर ग्रह के छह बल कारणों में दिखाए गए हैं।"
},bn:{
 title:"ষড়বল",
 tableLabel:"গ্রহ অনুযায়ী ষড়বল",
 thPlanet:"গ্রহ", thRupas:"মোট (রূপ)", thStrongest:"সবচেয়ে বড় বল",
 bUchcha:"উচ্চ বল", bSapta:"সপ্তবর্গজ বল", bOjha:"ওঝা-যুগ্ম বল",
 bKendra:"কেন্দ্র বল", bDrekkana:"দ্রেক্কাণ বল", bDig:"দিগ্ বল",
 strongLabel:"সবচেয়ে শক্তিশালী ও সবচেয়ে দুর্বল গ্রহ",
 sbStrong:"{planet} সবচেয়ে শক্তিশালী গ্রহ, {rupas} রূপ নিয়ে।",
 sbWeak:"{planet} সবচেয়ে দুর্বল গ্রহ, {rupas} রূপ নিয়ে।",
 sbScale:"এই ছয়টি বল স্থান বলের পাঁচটি অংশ ও দিগ্ বল, এবং সব মিলিয়ে সর্বোচ্চ ২৭০ বিরূপ, অর্থাৎ ৪.৫ রূপ হয়। ৫ থেকে ৭ রূপের শাস্ত্রীয় সর্বনিম্ন পুরো ষড়বলের জন্য, যাতে কাল, চেষ্টা, নৈসর্গিক ও দৃক্ বলও যোগ হয়, তাই তা এই আংশিক যোগফলে প্রযোজ্য নয়।",
 sbNote:"মোট রূপে দেওয়া হয়েছে। এক রূপ ৬০ বিরূপের সমান। প্রতিটি গ্রহের ছয়টি বল কারণগুলিতে দেখানো হয়েছে।"
}};
window.PSTR_remedies={en:{
 title:"Remedies",
 gemWearLabel:"Gemstones to wear",
 gemTrialLabel:"Gemstone to wear only on trial",
 gemAvoidLabel:"Gemstones to avoid",
 gemWearT:"Wear {stones}.",
 gemTrialT:"Wear {stones} only on trial: wear it for a few days first. If it suits, keep it; if it does not suit, remove it.",
 gemAvoidT:"Do not wear {stones}.",
 rmWearWhy:"lord of the {house} house, strong in {sign}",
 rmTrialWhy:"lagna lord, strong in {sign}, but Saturn is a natural malefic, so trial only",
 rmAvoidDust:"lord of the {house} house",
 rmAvoidComb:"combust in {sign}",
 rmAvoidDeb:"debilitated in {sign}",
 mantraLabel:"Mantras",
 mantraT:"{planet}: {mantra}, {count}.",
 mantraCount:"108 times daily, the classical count",
 mnCombust:"combust",
 mnDebil:"debilitated",
 mnDust:"in the {house} house",
 mnDustLord:"lord of the {house} house, joined to the Moon",
 mnDustLordLag:"lord of the {house} house, joined to the lagna lord",
 charityLabel:"Charity",
 charityT:"{planet}: {daan} on {weekday}.",
 rmNone:"No remedy is shown by this chart.",
 daanSun:"wheat and jaggery", daanMoon:"rice and milk", daanMars:"red lentils",
 daanMercury:"green gram", daanJupiter:"turmeric and chickpeas",
 daanVenus:"white clothes and sugar", daanSaturn:"black sesame and iron",
 daanRahu:"coconut", daanKetu:"sesame",
 wdSun:"Sunday", wdMoon:"Monday", wdMars:"Tuesday", wdMercury:"Wednesday",
 wdJupiter:"Thursday", wdVenus:"Friday", wdSaturn:"Saturday",
 wdRahu:"Saturday", wdKetu:"Tuesday"
},hi:{
 title:"उपाय",
 gemWearLabel:"पहनने योग्य रत्न",
 gemTrialLabel:"केवल परखकर पहनने वाला रत्न",
 gemAvoidLabel:"न पहनने वाले रत्न",
 gemWearT:"{stones} पहनें।",
 gemTrialT:"{stones} केवल परखकर पहनें: पहले कुछ दिन पहनकर देखें। अगर सूट करे तो रखें, न करे तो उतार दें।",
 gemAvoidT:"{stones} न पहनें।",
 rmWearWhy:"{house} भाव का स्वामी, {sign} में बलवान",
 rmTrialWhy:"लग्न स्वामी, {sign} में बलवान, पर शनि नैसर्गिक पाप ग्रह है, इसलिए केवल परखकर",
 rmAvoidDust:"{house} भाव का स्वामी",
 rmAvoidComb:"{sign} में अस्त",
 rmAvoidDeb:"{sign} में नीच",
 mantraLabel:"मंत्र",
 mantraT:"{planet}: {mantra}, {count}।",
 mantraCount:"रोज़ 108 बार, शास्त्रीय संख्या",
 mnCombust:"अस्त",
 mnDebil:"नीच",
 mnDust:"{house} भाव में",
 mnDustLord:"{house} भाव का स्वामी, चंद्र के साथ",
 mnDustLordLag:"{house} भाव का स्वामी, लग्न स्वामी के साथ",
 charityLabel:"दान",
 charityT:"{planet}: {weekday} को {daan}।",
 rmNone:"इस कुंडली से कोई उपाय नहीं बनता।",
 daanSun:"गेहूँ और गुड़", daanMoon:"चावल और दूध", daanMars:"मसूर दाल",
 daanMercury:"मूंग", daanJupiter:"हल्दी और चने",
 daanVenus:"सफेद कपड़े और चीनी", daanSaturn:"काले तिल और लोहा",
 daanRahu:"नारियल", daanKetu:"तिल",
 wdSun:"रविवार", wdMoon:"सोमवार", wdMars:"मंगलवार", wdMercury:"बुधवार",
 wdJupiter:"गुरुवार", wdVenus:"शुक्रवार", wdSaturn:"शनिवार",
 wdRahu:"शनिवार", wdKetu:"मंगलवार"
},bn:{
 title:"প্রতিকার",
 gemWearLabel:"পরার মতো রত্ন",
 gemTrialLabel:"শুধু পরীক্ষা করে পরার রত্ন",
 gemAvoidLabel:"না পরার রত্ন",
 gemWearT:"{stones} পরুন।",
 gemTrialT:"{stones} শুধু পরীক্ষা করে পরুন: প্রথমে কয়েকদিন পরে দেখুন। মানালে রাখুন, না মানালে খুলে ফেলুন।",
 gemAvoidT:"{stones} পরবেন না।",
 rmWearWhy:"{house} ভাবের অধিপতি, {sign}-এ বলবান",
 rmTrialWhy:"লগ্নপতি, {sign}-এ বলবান, কিন্তু শনি স্বাভাবিক পাপ গ্রহ, তাই শুধু পরীক্ষা করে",
 rmAvoidDust:"{house} ভাবের অধিপতি",
 rmAvoidComb:"{sign}-এ অস্তমিত",
 rmAvoidDeb:"{sign}-এ নীচ",
 mantraLabel:"মন্ত্র",
 mantraT:"{planet}: {mantra}, {count}।",
 mantraCount:"রোজ ১০৮ বার, শাস্ত্রীয় সংখ্যা",
 mnCombust:"অস্তমিত",
 mnDebil:"নীচ",
 mnDust:"{house} ভাবে",
 mnDustLord:"{house} ভাবের অধিপতি, চন্দ্রের সঙ্গে",
 mnDustLordLag:"{house} ভাবের অধিপতি, লগ্নপতির সঙ্গে",
 charityLabel:"দান",
 charityT:"{planet}: {weekday} {daan}।",
 rmNone:"এই কুণ্ডলী থেকে কোনো প্রতিকার দেখা যায় না।",
 daanSun:"গম ও গুড়", daanMoon:"চাল ও দুধ", daanMars:"মুসুর ডাল",
 daanMercury:"মুগ", daanJupiter:"হলুদ ও ছোলা",
 daanVenus:"সাদা কাপড় ও চিনি", daanSaturn:"কালো তিল ও লোহা",
 daanRahu:"নারকেল", daanKetu:"তিল",
 wdSun:"রবিবার", wdMoon:"সোমবার", wdMars:"মঙ্গলবার", wdMercury:"বুধবার",
 wdJupiter:"বৃহস্পতিবার", wdVenus:"শুক্রবার", wdSaturn:"শনিবার",
 wdRahu:"শনিবার", wdKetu:"মঙ্গলবার"
}};
window.PSTR_rudraksha={en:{
 title:"Rudraksha",
 ruLabel:"Rudraksha to wear",
 ruMukhi:"-mukhi Rudraksha",
 ruLagna:"for the lagna lord {planet}, the ruler of the whole chart",
 ruMoon:"for the Moon, the ruler of the mind",
 ruWeak:"for {planet}, the weakest benefic lord, which needs strengthening",
 ruNone:"No rudraksha is suggested by this chart."
},hi:{
 title:"रुद्राक्ष",
 ruLabel:"पहनने योग्य रुद्राक्ष",
 ruMukhi:"-मुखी रुद्राक्ष",
 ruLagna:"लग्न स्वामी {planet} के लिए, जो पूरी कुंडली का स्वामी है",
 ruMoon:"चंद्र के लिए, जो मन का स्वामी है",
 ruWeak:"{planet} के लिए, सबसे कमजोर शुभ स्वामी, जिसे बल की जरूरत है",
 ruNone:"इस कुंडली से कोई रुद्राक्ष नहीं सुझाया जाता।"
},bn:{
 title:"রুদ্রাক্ষ",
 ruLabel:"পরার মতো রুদ্রাক্ষ",
 ruMukhi:"-মুখী রুদ্রাক্ষ",
 ruLagna:"লগ্নপতি {planet}-এর জন্য, যিনি পুরো কুণ্ডলীর অধিপতি",
 ruMoon:"চন্দ্রের জন্য, যিনি মনের অধিপতি",
 ruWeak:"{planet}-এর জন্য, সবচেয়ে দুর্বল শুভ অধিপতি, যার শক্তি দরকার",
 ruNone:"এই কুণ্ডলী থেকে কোনো রুদ্রাক্ষের পরামর্শ দেওয়া হয় না।"
}};
/* ---------- shared helpers (ps prefix: strength module only) ---------- */
function psT(id,k){
 const tbl=window["PSTR_"+id]; if(!tbl)return k;
 const d=tbl[lang]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function psDigits(s){
 s=String(s);
 if(lang==="bn")return s.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
 return s;
}
function psFill(s,vars){
 let o=s;
 for(const k in vars){o=o.split("{"+k+"}").join(psDigits(vars[k]));}
 return o;
}
function psOrd(n){
 if(lang==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if(lang==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";
}
var PS_SEVEN=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
var PS_BENEFIC=["Jupiter","Venus","Mercury","Moon"];
var PS_MALEFIC=["Sun","Mars","Saturn","Rahu","Ketu"];
function psHouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
function psLordHouses(ch,body){
 const out=[];
 for(let h=1;h<=12;h++){try{if(fuLordOf(ch,h)===body)out.push(h);}catch(e){}}
 return out;
}
function psIsDusthanaLord(ch,body){
 return psLordHouses(ch,body).some(function(h){return h===6||h===8||h===12;});
}
function psIsTrikonaLord(ch,body){
 return psLordHouses(ch,body).some(function(h){return h===1||h===5||h===9;});
}
/* Functional malefic for this lagna: lord of the 6th, 8th or 12th,
   unless the same planet also owns a trikona, in which case the
   trikona lordship outranks the dusthana lordship. */
function psFunctionalMalefic(ch,body){
 return psIsDusthanaLord(ch,body)&&!psIsTrikonaLord(ch,body);
}
/* Strong in the classical sense used by this module: exalted, own
   sign, moolatrikona, friend's sign, or standing in a kendra or
   trikona. Vargottama is noted in the reasons but does not by itself
   count as strong here. */
function psStrong(ch,body){
 const p=fuPl(ch,body); if(!p)return false;
 return p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.dignity==="Friend's sign"
  ||[1,4,5,7,9,10].indexOf(p.house)>=0;
}
function psGems(){
 return {Sun:"Ruby",Moon:"Pearl",Mars:"Red Coral",Mercury:"Emerald",Jupiter:"Yellow Sapphire",Venus:"Diamond",Saturn:"Blue Sapphire"};
}
var PS_GEMS_L={
 Sun:{hi:"माणिक्य",bn:"চুনি"}, Moon:{hi:"मोती",bn:"মুক্তো"}, Mars:{hi:"मूंगा",bn:"প্রবাল"},
 Mercury:{hi:"पन्ना",bn:"পান্না"}, Jupiter:{hi:"पुखराज",bn:"পোখরাজ"},
 Venus:{hi:"हीरा",bn:"হীরা"}, Saturn:{hi:"नीलम",bn:"নীলা"}};
function psGemName(body){
 if(lang==="en")return psGems()[body];
 const l=PS_GEMS_L[body];
 return (l&&l[lang])||psGems()[body];
}
/* ---------- Ashtakavarga ---------- */
/* BPHS ch. 66 to 72, as published in B.V. Raman, The Ashtakavarga
   System of Prediction. Each planet gives bindus counted from eight
   reference points: itself, the other six planets, and the Lagna.
   The draft tables for this module left the Lagna rows out and had
   two single entries wrong, which gave 292 bindus. The corrected
   tables below give the fixed totals Sun 48, Moon 49, Mars 39,
   Mercury 54, Jupiter 56, Venus 52, Saturn 39, total 337. The three
   corrections are recorded in methods/ashtakavarga.md. */
var PS_AV={
 Sun:{Sun:[1,2,4,7,8,9,10,11],Moon:[3,6,10,11],Mars:[1,2,4,7,8,9,10,11],Mercury:[3,5,6,9,10,11,12],Jupiter:[5,6,9,11],Venus:[6,7,12],Saturn:[1,2,4,7,8,9,10,11],Lagna:[3,4,6,10,11,12]},
 Moon:{Sun:[3,6,7,8,10,11],Moon:[1,3,6,7,10,11],Mars:[2,3,5,6,9,10,11],Mercury:[1,3,4,5,7,8,10,11],Jupiter:[1,4,7,8,10,11,12],Venus:[3,4,5,7,9,10,11],Saturn:[3,5,6,11],Lagna:[3,6,10,11]},
 Mars:{Sun:[3,5,6,10,11],Moon:[3,6,11],Mars:[1,2,4,7,8,10,11],Mercury:[3,5,6,11],Jupiter:[6,10,11,12],Venus:[6,8,11,12],Saturn:[1,4,7,8,9,10,11],Lagna:[1,3,6,10,11]},
 Mercury:{Sun:[5,6,9,11,12],Moon:[2,4,6,8,10,11],Mars:[1,2,4,7,8,9,10,11],Mercury:[1,3,5,6,9,10,11,12],Jupiter:[6,8,11,12],Venus:[1,2,3,4,5,8,9,11],Saturn:[1,2,4,7,8,9,10,11],Lagna:[1,2,4,6,8,10,11]},
 Jupiter:{Sun:[1,2,3,4,7,8,9,10,11],Moon:[2,5,7,9,11],Mars:[1,2,4,7,8,10,11],Mercury:[1,2,4,5,6,9,10,11],Jupiter:[1,2,3,4,7,8,10,11],Venus:[2,5,6,9,10,11],Saturn:[3,5,6,12],Lagna:[1,2,4,5,6,7,9,10,11]},
 Venus:{Sun:[8,11,12],Moon:[1,2,3,4,5,8,9,11,12],Mars:[3,5,6,9,11,12],Mercury:[3,5,6,9,11],Jupiter:[5,8,9,10,11],Venus:[1,2,3,4,5,8,9,10,11],Saturn:[3,4,5,8,9,10,11],Lagna:[1,2,3,4,5,8,9,11]},
 Saturn:{Sun:[1,2,4,7,8,10,11],Moon:[3,6,11],Mars:[3,5,6,10,11,12],Mercury:[6,8,9,10,11,12],Jupiter:[5,6,11,12],Venus:[6,11,12],Saturn:[3,5,6,11],Lagna:[1,3,4,6,10,11]}
};
function psAshtakavarga(ch){
 const sav={}, bav={}, bavByHouse={};
 for(let h=1;h<=12;h++)sav[h]=0;
 PS_SEVEN.forEach(function(b){bav[b]=0; bavByHouse[b]={}; for(let h=1;h<=12;h++)bavByHouse[b][h]=0;});
 const refs={};
 PS_SEVEN.forEach(function(b){const p=fuPl(ch,b); if(p)refs[b]=p.sign;});
 refs.Lagna=ch.lagnaSign;
 PS_SEVEN.forEach(function(P){
  const tab=PS_AV[P];
  for(const R in tab){
   if(refs[R]==null)continue;
   tab[R].forEach(function(n){
    const tgt=(refs[R]+n-1)%12;
    const h=psHouseFrom(tgt,ch.lagnaSign);
    sav[h]++; bav[P]++; bavByHouse[P][h]++;
   });
  }
 });
 return {sav:sav,bav:bav,bavByHouse:bavByHouse};
}
function computeAshtakavarga(ch){
 const r=psAshtakavarga(ch);
 const sav=r.sav, bav=r.bav;
 let total=0, maxH=1, minH=1;
 for(let h=1;h<=12;h++){total+=sav[h]; if(sav[h]>sav[maxH])maxH=h; if(sav[h]<sav[minH])minH=h;}
 const maxHouses=[], minHouses=[];
 for(let h=1;h<=12;h++){if(sav[h]===sav[maxH])maxHouses.push(h); if(sav[h]===sav[minH])minHouses.push(h);}
 const L=function(k){return psT("ashtakavarga",k);};
 /* Build 2026-11-28: one row per sign, one column per planet, plus
    the Total (Sarvashtakavarga). The first column carries house and
    sign together; the footer totals each planet and the grand total.
    The bindu counts themselves are unchanged. */
 let html='<div class="twrap"><table class="ashtakavarga-table"><thead><tr><th>'+L("thHouse")+'</th>'+PS_SEVEN.map(function(b){return '<th>'+planetName(b)+'</th>';}).join("")+'<th>'+L("thTotal")+'</th></tr></thead><tbody>';
 for(let h=1;h<=12;h++){
  const sign=(ch.lagnaSign+h-1)%12;
  html+='<tr><td>'+psOrd(h)+' · '+signName(sign)+'</td>'+PS_SEVEN.map(function(b){return '<td>'+psDigits(r.bavByHouse[b][h])+'</td>';}).join("")+'<td>'+(h===maxH||h===minH?'<b>'+psDigits(sav[h])+'</b>':psDigits(sav[h]))+'</td></tr>';
 }
 html+='</tbody><tfoot><tr><td><b>'+L("thTotal")+'</b></td>'+PS_SEVEN.map(function(b){return '<td><b>'+psDigits(bav[b])+'</b></td>';}).join("")+'<td><b>'+psDigits(total)+'</b></td></tr></tfoot></table></div>';
 html+='<div class="pred-text" style="margin-top:8px">'+L("avNote")+'</div>';
 const maxTxt=maxHouses.map(function(h){return psOrd(h)+' ('+signName((ch.lagnaSign+h-1)%12)+')';}).join(", ");
 const minTxt=minHouses.map(function(h){return psOrd(h)+' ('+signName((ch.lagnaSign+h-1)%12)+')';}).join(", ");
 let swText=psFill(L("avStrong"),{house:maxTxt,points:sav[maxH]});
 swText+=" "+psFill(L("avWeak"),{house:minTxt,points:sav[minH]});
 swText+=" "+(sav[maxH]>28?L("avStrongRead"):sav[maxH]>=25?L("avAvgRead"):L("avWeakRead"));
 swText+=" "+(sav[minH]<25?L("avWeakRead"):sav[minH]<=28?L("avAvgRead"):L("avStrongRead"));
 const reasons=[
  "Sarvashtakavarga total: "+total+" bindus (the fixed classical total is 337).",
  "Bhinnashtakavarga totals by planet: "+PS_SEVEN.map(function(b){return planetName(b)+" "+bav[b];}).join(", ")+".",
  "Points by house from the lagna: "+[1,2,3,4,5,6,7,8,9,10,11,12].map(function(h){return "house "+h+" "+sav[h];}).join(", ")+".",
  "Strongest house: "+maxHouses.join(", ")+" with "+sav[maxH]+" bindus. Weakest house: "+minHouses.join(", ")+" with "+sav[minH]+" bindus."
 ];
 return {id:"ashtakavarga",titleKey:"title",items:[
  {label:L("tableLabel"),text:html,reasons:reasons},
  {label:L("strongLabel"),text:swText,reasons:reasons}
 ]};
}
/* ---------- Shadbala ---------- */
var PS_SAPTA_DIVS=[[1,6],[2,2],[3,4],[7,5],[9,3],[10,1],[30,1]];
var PS_SAPTA_WT=22;
var PS_DIG_BEST={Sun:10,Mars:10,Moon:4,Venus:4,Mercury:1,Jupiter:1,Saturn:7};
/* Classical minima in rupas, for the FULL Shadbala only. They are
   recorded here for reference and shown in the reasons, but they
   are NOT applied to this module's partial total, whose maximum
   is 270 virupas (4.5 rupas). See methods/shadbala.md. */
var PS_SHAD_MIN={Sun:6.5,Moon:6,Mars:5,Mercury:7,Jupiter:6.5,Venus:5.5,Saturn:5};
function psSaptaScore(dignity){
 if(dignity==="Exalted"||dignity==="Moolatrikona"||dignity==="Own sign")return 60;
 if(dignity==="Friend's sign")return 45;
 if(dignity==="Neutral sign")return 30;
 if(dignity==="Enemy's sign")return 15;
 return 0;
}
function psShadbala(ch){
 const out={};
 PS_SEVEN.forEach(function(body){
  const p=fuPl(ch,body); if(!p)return;
  /* (a) Uchcha Bala: 60 at the exaltation point, falling by 1
     virupa for every 3 degrees away, to 0 at the debilitation point. */
  const meta=PLANETS.find(function(x){return x.name===body;});
  const exLon=meta.exalt.s*30+meta.exalt.d;
  const uchcha=60-Math.abs(norm180(p.sid-exLon))/3;
  /* (b) Saptavargaja Bala: weighted average dignity across D1, D2,
     D3, D7, D9, D10, D30, weights 6, 2, 4, 5, 3, 1, 1. */
  let saptaSum=0;
  PS_SAPTA_DIVS.forEach(function(dw){
   const div=dw[0], w=dw[1];
   let vsign, vdeg;
   if(div===1){vsign=p.sign; vdeg=p.deg;}
   else{const v=vargaOf(p.sid,div); vsign=v.sign; vdeg=v.deg;}
   const dg=dignityOf(body,vsign,vdeg);
   saptaSum+=psSaptaScore(dg.dignity)*w;
  });
  const sapta=saptaSum/PS_SAPTA_WT;
  /* (c) Ojha-Yugma Bala: 15 when D1 and D9 signs are both odd or
     both even (Vedic odd signs are Aries, Gemini, Leo, and so on). */
  const d1odd=(p.sign%2===0), d9odd=(p.d9%2===0);
  const ojha=(d1odd===d9odd)?15:0;
  /* (d) Kendra Bala: 60 in a kendra, 30 in a panaphara, 15 in an
     apoklima, counted from the lagna. */
  const kendra=[1,4,7,10].indexOf(p.house)>=0?60:[2,5,8,11].indexOf(p.house)>=0?30:15;
  /* (e) Drekkana Bala: 15 for a male planet in the 1st drekkana, a
     female planet in the 2nd, Mercury or Saturn in the 3rd. */
  const dk=Math.floor(p.deg/10);
  let drek=0;
  if((body==="Sun"||body==="Mars"||body==="Jupiter")&&dk===0)drek=15;
  else if((body==="Moon"||body==="Venus")&&dk===1)drek=15;
  else if((body==="Mercury"||body==="Saturn")&&dk===2)drek=15;
  /* (f) Dig Bala: 60 in the planet's best direction, falling
     linearly to 0 seven houses away. */
  const best=PS_DIG_BEST[body];
  const steps=Math.min(Math.abs(p.house-best),12-Math.abs(p.house-best));
  const dig=Math.max(0,60*(1-steps/7));
  const balas={uchcha:uchcha,sapta:sapta,ojha:ojha,kendra:kendra,drekkana:drek,dig:dig};
  const total=uchcha+sapta+ojha+kendra+drek+dig;
  const keys=["uchcha","sapta","ojha","kendra","drekkana","dig"];
  let sk=keys[0];
  keys.forEach(function(k){if(balas[k]>balas[sk])sk=k;});
  out[body]={balas:balas,total:total,rupas:total/60,strongest:sk};
 });
 return out;
}
function psBalaName(key){
 return psT("shadbala",{uchcha:"bUchcha",sapta:"bSapta",ojha:"bOjha",kendra:"bKendra",drekkana:"bDrekkana",dig:"bDig"}[key]);
}
function computeShadbala(ch){
 const sb=psShadbala(ch);
 const L=function(k){return psT("shadbala",k);};
 let strongest=null, weakest=null;
 PS_SEVEN.forEach(function(b){
  if(!sb[b])return;
  if(!strongest||sb[b].rupas>sb[strongest].rupas)strongest=b;
  if(!weakest||sb[b].rupas<sb[weakest].rupas)weakest=b;
 });
 let html='<div class="twrap"><table class="shadbala-table"><thead><tr><th>'+L("thPlanet")+'</th><th>'+L("thRupas")+'</th><th>'+L("thStrongest")+'</th></tr></thead><tbody>';
 const reasons=[];
 PS_SEVEN.forEach(function(b){
  if(!sb[b])return;
  const s=sb[b];
  html+='<tr><td>'+planetName(b)+'</td><td>'+psDigits(s.rupas.toFixed(2))+'</td><td>'+psBalaName(s.strongest)+'</td></tr>';
  reasons.push(planetName(b)+": "+s.rupas.toFixed(2)+" rupas ("+s.total.toFixed(1)+" virupas). Uchcha "+s.balas.uchcha.toFixed(1)+", Saptavargaja "+s.balas.sapta.toFixed(1)+", Ojha-Yugma "+s.balas.ojha.toFixed(1)+", Kendra "+s.balas.kendra.toFixed(1)+", Drekkana "+s.balas.drekkana.toFixed(1)+", Dig "+s.balas.dig.toFixed(1)+" virupas.");
 });
 html+='</tbody></table></div>';
 html+='<div class="pred-text" style="margin-top:8px">'+L("sbNote")+'</div>';
 let swText="";
 if(strongest)swText+=psFill(L("sbStrong"),{planet:planetName(strongest),rupas:sb[strongest].rupas.toFixed(2)})+" ";
 if(weakest)swText+=psFill(L("sbWeak"),{planet:planetName(weakest),rupas:sb[weakest].rupas.toFixed(2)})+" ";
 swText+=L("sbScale");
 reasons.push("Classical minima in rupas, for the full Shadbala only: Sun 6.5, Moon 6, Mars 5, Mercury 7, Jupiter 6.5, Venus 5.5, Saturn 5.");
 reasons.push("The six balas here are the five parts of Sthana Bala plus Dig Bala, maximum 270 virupas (4.5 rupas), so the full-Shadbala minima are not applied to this partial total.");
 return {id:"shadbala",titleKey:"title",items:[
  {label:L("tableLabel"),text:html,reasons:reasons},
  {label:L("strongLabel"),text:swText,reasons:reasons}
 ]};
}
/* ---------- Remedies ---------- */
var PS_MANTRAS={Sun:"Om Suryaya Namah",Moon:"Om Chandraya Namah",Mars:"Om Angarakaya Namah",Mercury:"Om Budhaya Namah",Jupiter:"Om Gurave Namah",Venus:"Om Shukraya Namah",Saturn:"Om Shanaishcharaya Namah",Rahu:"Om Rahave Namah",Ketu:"Om Ketave Namah"};
/* A planet needs a mantra when it is debilitated, combust, placed in
   a dusthana, or a dusthana lord joined to the lagna lord or the Moon
   (conjunction or graha drishti). No cancellation is applied here:
   a vargottama planet that is combust still gets its mantra. */
function psNeedsMantra(ch,body){
 const p=fuPl(ch,body); if(!p)return {need:false,why:[]};
 const why=[];
 if(p.debilitated)why.push("debil");
 if(p.combust)why.push("combust");
 if([6,8,12].indexOf(p.house)>=0)why.push("dust:"+p.house);
 if(psIsDusthanaLord(ch,body)){
  const lagLord=fuLordOf(ch,1);
  let hitsMoon=false, hitsLag=false;
  try{
   const aspMoon=fuAspectorsOfPlanet(ch,"Moon")||[];
   const aspLag=fuAspectorsOfPlanet(ch,lagLord)||[];
   hitsMoon=aspMoon.some(function(a){return a.body===body;});
   hitsLag=aspLag.some(function(a){return a.body===body;});
  }catch(e){
   const moon=fuPl(ch,"Moon"), lag=fuPl(ch,lagLord);
   hitsMoon=moon&&moon.sign===p.sign;
   hitsLag=lag&&lag.sign===p.sign;
  }
  if(hitsMoon)why.push("dustlord:moon");
  else if(hitsLag)why.push("dustlord:lagna");
 }
 return {need:why.length>0,why:why};
}
function computeRemedies(ch){
 const L=function(k){return psT("remedies",k);};
 const items=[];
 const lagnaLord=fuLordOf(ch,1);
 const gems=psGems();
 /* (a) Gemstones. Wear: lord of the 1st, 5th or 9th, strong, and a
    natural benefic or the lagna lord. Saturn as lagna lord is trial
    only. Avoid: lord of the 6th, 8th or 12th (unless it also owns a
    trikona), or a debilitated or combust natural malefic. A planet
    already in the wear list is never also listed as avoid. */
 const wear=[], trial=[], avoid=[];
 PS_SEVEN.forEach(function(body){
  const p=fuPl(ch,body); if(!p)return;
  const isTri=psIsTrikonaLord(ch,body);
  const isDust=psIsDusthanaLord(ch,body);
  if(isTri&&psStrong(ch,body)&&(PS_BENEFIC.indexOf(body)>=0||body===lagnaLord)){
   if(body==="Saturn")trial.push(body);
   else wear.push(body);
   return;
  }
  if(isDust&&!isTri){avoid.push(body); return;}
  if((p.debilitated||p.combust)&&PS_MALEFIC.indexOf(body)>=0)avoid.push(body);
 });
 if(wear.length){
  const names=wear.map(psGemName).join(", ");
  const reasons=wear.map(function(b){
   const p=fuPl(ch,b);
   const hs=psLordHouses(ch,b).filter(function(h){return h===1||h===5||h===9;});
   return psGemName(b)+" ("+planetName(b)+"): "+psFill(L("rmWearWhy"),{house:psOrd(hs[0]),sign:signName(p.sign)})+", "+digName(p.dignity)+", in the "+psOrd(p.house)+" house"+(p.varg?", vargottama":"")+".";
  });
  items.push({label:L("gemWearLabel"),text:psFill(L("gemWearT"),{stones:names}),reasons:reasons});
 }
 if(trial.length){
  const names=trial.map(psGemName).join(", ");
  const reasons=trial.map(function(b){
   const p=fuPl(ch,b);
   return psGemName(b)+" ("+planetName(b)+"): "+psFill(L("rmTrialWhy"),{sign:signName(p.sign)})+", "+digName(p.dignity)+", in the "+psOrd(p.house)+" house"+(p.varg?", vargottama":"")+".";
  });
  items.push({label:L("gemTrialLabel"),text:psFill(L("gemTrialT"),{stones:names}),reasons:reasons});
 }
 if(avoid.length){
  const names=avoid.map(psGemName).join(", ");
  const reasons=avoid.map(function(b){
   const p=fuPl(ch,b);
   const parts=[];
   const dustHouses=psLordHouses(ch,b).filter(function(h){return h===6||h===8||h===12;});
   if(dustHouses.length)parts.push(psFill(L("rmAvoidDust"),{house:psOrd(dustHouses[0])}));
   if(p.debilitated)parts.push(psFill(L("rmAvoidDeb"),{sign:signName(p.sign)}));
   if(p.combust)parts.push(psFill(L("rmAvoidComb"),{sign:signName(p.sign)}));
   return psGemName(b)+" ("+planetName(b)+"): "+parts.join(", ")+". "+planetName(b)+" is in "+signName(p.sign)+", "+digName(p.dignity)+", in the "+psOrd(p.house)+" house.";
  });
  items.push({label:L("gemAvoidLabel"),text:psFill(L("gemAvoidT"),{stones:names}),reasons:reasons});
 }
 /* (b) Mantras and (c) charity, for the same afflicted planets. */
 const afflicted=PS_SEVEN.concat(["Rahu","Ketu"]).filter(function(b){return psNeedsMantra(ch,b).need;});
 if(afflicted.length){
  const mantraText=afflicted.map(function(b){
   return psFill(L("mantraT"),{planet:planetName(b),mantra:PS_MANTRAS[b],count:L("mantraCount")});
  }).join(" ");
  const mantraReasons=afflicted.map(function(b){
   const p=fuPl(ch,b);
   const info=psNeedsMantra(ch,b);
   const bits=info.why.map(function(w){
    if(w==="combust")return L("mnCombust");
    if(w==="debil")return L("mnDebil");
    if(w.indexOf("dust:")===0)return psFill(L("mnDust"),{house:psOrd(+w.slice(5))});
    if(w==="dustlord:moon")return psFill(L("mnDustLord"),{house:psOrd(psLordHouses(ch,b).filter(function(h){return h===6||h===8||h===12;})[0])});
    if(w==="dustlord:lagna")return psFill(L("mnDustLordLag"),{house:psOrd(psLordHouses(ch,b).filter(function(h){return h===6||h===8||h===12;})[0])});
    return w;
   });
   return planetName(b)+" is in "+signName(p.sign)+", "+digName(p.dignity)+", in the "+psOrd(p.house)+" house: "+bits.join(", ")+".";
  });
  items.push({label:L("mantraLabel"),text:mantraText,reasons:mantraReasons});
  const charityText=afflicted.map(function(b){
   return psFill(L("charityT"),{planet:planetName(b),daan:psT("remedies","daan"+b),weekday:psT("remedies","wd"+b)});
  }).join(" ");
  const charityReasons=afflicted.map(function(b){
   return planetName(b)+": "+psT("remedies","daan"+b)+" on "+psT("remedies","wd"+b)+", the weekday of "+planetName(b)+".";
  });
  items.push({label:L("charityLabel"),text:charityText,reasons:charityReasons});
 }
 if(!items.length){
  items.push({label:L("title"),text:L("rmNone"),reasons:["No planet in this chart is weak or afflicted by the remedy rules, and no trikona lord qualifies for a stone."]});
 }
 return {id:"remedies",titleKey:"title",items:items};
}
/* ---------- Rudraksha ---------- */
var PS_MUKHI={Sun:1,Moon:2,Mars:3,Mercury:4,Jupiter:5,Venus:6,Saturn:7,Rahu:8,Ketu:9};
function computeRudraksha(ch){
 const L=function(k){return psT("rudraksha",k);};
 const lagnaLord=fuLordOf(ch,1);
 const picks=[];
 function addPick(body,whyKey,whyVars){
  if(!body||!PS_MUKHI[body])return;
  if(psFunctionalMalefic(ch,body))return;
  if(picks.some(function(x){return x.body===body;}))return;
  picks.push({body:body,mukhi:PS_MUKHI[body],why:psFill(L(whyKey),whyVars||{planet:planetName(body)})});
 }
 /* 1. The lagna lord's mukhi, unless the lagna lord is a functional
    malefic for this lagna. 2. The Moon's mukhi, unless the Moon is a
    functional malefic for this lagna. 3. The mukhi of the weakest
    benefic trikona lord that needs strengthening. */
 addPick(lagnaLord,"ruLagna");
 addPick("Moon","ruMoon");
 const sb=psShadbala(ch);
 let weakestLord=null;
 PS_SEVEN.forEach(function(b){
  if(PS_BENEFIC.indexOf(b)<0)return;
  if(!psIsTrikonaLord(ch,b))return;
  if(psFunctionalMalefic(ch,b))return;
  if(psStrong(ch,b))return;
  if(!sb[b])return;
  if(!weakestLord||sb[b].rupas<sb[weakestLord].rupas)weakestLord=b;
 });
 if(weakestLord)addPick(weakestLord,"ruWeak");
 const items=[];
 if(picks.length){
  const text=picks.map(function(x){
   return psDigits(x.mukhi)+psT("rudraksha","ruMukhi")+" ("+planetName(x.body)+"): "+x.why+".";
  }).join(" ");
  const reasons=picks.map(function(x){
   let r=planetName(x.body)+" rules the "+x.mukhi+"-mukhi Rudraksha.";
   if(x.body===lagnaLord)r+=" "+planetName(x.body)+" is the lagna lord, in "+signName(fuPl(ch,x.body).sign)+", "+digName(fuPl(ch,x.body).dignity)+", in the "+psOrd(fuPl(ch,x.body).house)+" house.";
   else if(x.body==="Moon")r+=" The Moon is in "+signName(fuPl(ch,"Moon").sign)+", "+digName(fuPl(ch,"Moon").dignity)+", in the "+psOrd(fuPl(ch,"Moon").house)+" house.";
   else if(sb[x.body])r+=" "+planetName(x.body)+" is the weakest benefic trikona lord, with "+sb[x.body].rupas.toFixed(2)+" rupas in Shadbala.";
   return r;
  });
  items.push({label:L("ruLabel"),text:text,reasons:reasons});
 }else{
  items.push({label:L("ruLabel"),text:L("ruNone"),reasons:["No rudraksha is suggested: the lagna lord and the Moon are functional malefics for this lagna, and no weak benefic trikona lord exists."]});
 }
 return {id:"rudraksha",titleKey:"title",items:items};
}
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push(
 {id:"ashtakavarga",compute:computeAshtakavarga},
 {id:"shadbala",compute:computeShadbala},
 {id:"remedies",compute:computeRemedies},
 {id:"rudraksha",compute:computeRudraksha}
);
