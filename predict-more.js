/* predict-more.js: the added prediction topics (17 Nov 2026, Build 2026-11-17f).
   Children (count, gender, delay, timing), second marriage, divorce,
   spouse health and longevity, parents health and longevity, property,
   vehicle, debt and loans, inheritance, job change, promotion, job loss,
   business success or failure, accidents and surgery, mental peace and
   depression, spiritual inclination and guru, fame and recognition.
   Each topic is read the classical astrologer's way, in the ten steps
   of predict-full.js: lagna and its lord, the house and its lord, the
   karaka, the divisional chart for that area of life, the navamsa
   confirmation, the dasha sequence, the transits, the yogas, and the
   final weighing. A cancellation is checked before anything is called
   bad, a benefic aspect is counted before anything is called good, and
   the plain answer stands as the weighing gives it, with no softening.
   One shared string table per section id; the renderer reads
   window["PSTR_"+id] for titles and icons, exactly as for the older
   modules. No strength badges: each item states its answer plainly,
   with the full factors folded behind "Why". */
"use strict";
/* ---------- shared step helpers (also used by predict-any.js) ---------- */
function moLagna(ch,steps){
 const ll=fuLordOf(ch,1), lp=fuPl(ch,ll), r=fuReadPlanet(lp,ch);
 steps.push(fuStep("Step 1. Lagna and its lord",r.lean,planetName(ll)+" reads "+fuLeanWord(r.lean)+" ("+r.notes.join(", ")+")"));
}
function moHouses(ch,steps,houses,divs){
 for(const h of houses){
  const r=fuReadHouse(ch,h,divs||[]);
  steps.push(fuStep("Step 2 and 3. The "+h+"th house and its lord",r.lean,"Lord "+planetName(r.lord)+" reads "+fuLeanWord(r.lean)+". "+r.notes.join("; ")));
 }
}
function moKarakas(ch,steps,karakas){
 for(const k of karakas){
  const p=fuPl(ch,k); if(!p)continue;
  const r=fuReadPlanet(p,ch);
  steps.push(fuStep("Step 4. The karaka "+planetName(k),r.lean,r.notes.join(", ")));
 }
}
function moNavamsa(ch,steps,karakas){
 for(const k of karakas){
  const vp=fuVargaPlace(ch,k,9); if(!vp)continue;
  const good=vp.exalted||vp.dignity==="Own sign"||vp.dignity==="Moolatrikona"||FU_KENDRA_TRIKONA.indexOf(vp.house)>=0;
  const bad=vp.debilitated||FU_DUSTHANA.indexOf(vp.house)>=0;
  steps.push(fuStep("Step 6. Navamsa confirmation",good?1:bad?-1:0,planetName(k)+" in D9 is "+signName(vp.sign)+", "+vp.house+"th house, "+vp.dignity.toLowerCase()+"."));
 }
}
function moDasha(ch,steps,lords){
 try{
  const mds=vimshottari(ch.birthDate,ch.planets[1].sid);
  const cur=dashaAt(mds,new Date()); if(!cur)return null;
  const rel=lords.indexOf(cur.md)>=0||lords.indexOf(cur.ad)>=0;
  steps.push(fuStep("Step 7. Dasha sequence",rel?1:0,"Now: "+planetName(cur.md)+" Mahadasha, "+planetName(cur.ad)+" Antardasha"+(rel?" (a lord of this area of life)":" (not a lord of this area of life)")+"."));
  return cur;
 }catch(e){return null;}
}
function moTransit(ch,steps,houses){
 try{
  const now=new Date();
  const js=signOf(sidLon("Jupiter",now)), ss=signOf(sidLon("Saturn",now));
  const signs=houses.map(h=>(ch.lagnaSign+h-1)%12);
  const jt=touchesGroup(js,JUP_ASP,signs), st=touchesGroup(ss,SAT_ASP,signs);
  steps.push(fuStep("Step 8. Transits",(jt&&st)?1:(jt||st)?0:-1,"Jupiter now in "+signName(js)+(jt?" touches this area":" does not touch this area")+"; Saturn now in "+signName(ss)+(st?" touches this area":" does not touch this area")+"."));
 }catch(e){}
}
function moWindows(ch,lords,fromAge,toAge,maxN){
 try{
  const mds=vimshottari(ch.birthDate,ch.planets[1].sid);
  const from=addYears(ch.birthDate,fromAge), to=addYears(ch.birthDate,toAge);
  const out=[];
  for(const md of mds){
   if(md.end<=from||md.start>=to)continue;
   for(const ad of antardashas(md)){
    if(ad.end<=from||ad.start>=to)continue;
    if(lords.indexOf(ad.ad)<0&&lords.indexOf(ad.md)<0)continue;
    out.push({md:ad.md,ad:ad.ad,start:new Date(Math.max(ad.start.getTime(),from.getTime())),end:ad.end});
   }
  }
  out.sort((a,b)=>a.start-b.start);
  return out.slice(0,maxN||3);
 }catch(e){return[];}
}
function moWinText(w){return fmtMonthYear(w.start)+" to "+fmtMonthYear(w.end)+" ("+planetName(w.md)+" Mahadasha, "+planetName(w.ad)+" Antardasha)";}
function moMDStart(ch,lord){
 try{
  const mds=vimshottari(ch.birthDate,ch.planets[1].sid);
  for(const md of mds)if(md.lord===lord)return md.start;
 }catch(e){}
 return null;
}
/* Pick the answer text key by the weighing outcome. */
function moPick(w,fav,mix,unf){return w.outcome==="favourable"?fav:(w.outcome==="unfavourable"?unf:mix);}
/* Finish a section: weigh, append the ten steps to every item's Why
   fold, and return the weighing. */
function moFinish(ch,items,houses,karakas,vargas,steps){
 const w=fuWeigh(steps);
 const dasha=steps.filter(s=>s.name.indexOf("Step 7")===0).map(s=>s.note)[0]||null;
 const transit=steps.filter(s=>s.name.indexOf("Step 8")===0).map(s=>s.note)[0]||null;
 fuAdd(ch,items,{houses:houses,karakas:karakas,vargas:vargas||[],dasha:dasha,transit:transit,weigh:w.summary});
 return w;
}
function moT(id,k){
 const tbl=MORE_STR[id]; if(!tbl)return k;
 const d=tbl[lang]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function moItem(id,labelKey,text){return {label:moT(id,labelKey),text:text,reasons:[]};}
/* ---------- string tables ---------- */
const MORE_STR={
children:{en:{
 title:"Children",
 cCount:"How many children",
 cCountT:"{n} children are indicated.",
 cCount0:"No children are indicated.",
 cGender:"Gender of each child",
 cGenderT:"The first child is a {g1}, the second a {g2}.",
 cGender1T:"The child is a {g1}.",
 cGender0:"No child is indicated, so no gender is read.",
 cDaughter:"daughter", cSon:"son",
 cDelay:"Delay or trouble in having children",
 cDelayF:"Children come without delay or trouble.",
 cDelayM:"Children come, but late, and with some trouble before a child settles.",
 cDelayU:"Delay and trouble in having children are strongly indicated.",
 cTime:"When each child comes",
 cTimeT:"First child: {w1}. Second child: {w2}.",
 cTime1:"First child: {w1}.",
 cTime0:"No child window is indicated."
},hi:{
 title:"संतान",
 cCount:"कितने बच्चे",
 cCountT:"{n} बच्चे होने का योग है।",
 cCount0:"कोई संतान होने का योग नहीं है।",
 cGender:"प्रत्येक बच्चे का लिंग",
 cGenderT:"पहला बच्चा {g1} है, दूसरा {g2} है।",
 cGender1T:"बच्चा {g1} है।",
 cGender0:"कोई संतान नहीं है, इसलिए लिंग नहीं बताया जा सकता।",
 cDaughter:"बेटी", cSon:"बेटा",
 cDelay:"संतान में देर या परेशानी",
 cDelayF:"संतान बिना देर या परेशानी के होती है।",
 cDelayM:"संतान होती है, पर देर से, और पहले कुछ परेशानी आती है।",
 cDelayU:"संतान में देर और परेशानी का प्रबल योग है।",
 cTime:"प्रत्येक बच्चा कब होगा",
 cTimeT:"पहला बच्चा: {w1}। दूसरा बच्चा: {w2}।",
 cTime1:"पहला बच्चा: {w1}।",
 cTime0:"संतान का कोई समय नहीं बनता।"
},bn:{
 title:"সন্তান",
 cCount:"কটি সন্তান",
 cCountT:"{n}টি সন্তান হওয়ার যোগ আছে।",
 cCount0:"কোনো সন্তান হওয়ার যোগ নেই।",
 cGender:"প্রতিটি সন্তানের লিঙ্গ",
 cGenderT:"প্রথম সন্তান {g1}, দ্বিতীয় সন্তান {g2}।",
 cGender1T:"সন্তানটি {g1}।",
 cGender0:"কোনো সন্তান নেই, তাই লিঙ্গ বলা যায় না।",
 cDaughter:"মেয়ে", cSon:"ছেলে",
 cDelay:"সন্তান লাভে দেরি বা সমস্যা",
 cDelayF:"সন্তান দেরি বা সমস্যা ছাড়াই হবে।",
 cDelayM:"সন্তান হবে, তবে দেরিতে, এবং আগে কিছু সমস্যা আসবে।",
 cDelayU:"সন্তান লাভে দেরি ও সমস্যার প্রবল যোগ আছে।",
 cTime:"প্রতিটি সন্তান কখন হবে",
 cTimeT:"প্রথম সন্তান: {w1}। দ্বিতীয় সন্তান: {w2}।",
 cTime1:"প্রথম সন্তান: {w1}।",
 cTime0:"সন্তানের কোনো সময় তৈরি হয় না।"
}},
secondmarriage:{en:{
 title:"Second marriage",
 sInd:"Is a second marriage indicated",
 sIndF:"No second marriage is indicated. The first marriage stands.",
 sIndM:"A second marriage is not clearly indicated. The first marriage stands, but with strain.",
 sIndU:"A second marriage is indicated.",
 sWhen:"When a second marriage could come",
 sWhenN:"There is no second marriage window, because no second marriage is indicated.",
 sWhenT:"Second marriage window: {w}."
},hi:{
 title:"दूसरा विवाह",
 sInd:"क्या दूसरा विवाह होगा",
 sIndF:"दूसरा विवाह नहीं होगा। पहला विवाह टिका रहेगा।",
 sIndM:"दूसरा विवाह स्पष्ट रूप से नहीं बनता। पहला विवाह टिका रहेगा, पर तनाव रहेगा।",
 sIndU:"दूसरे विवाह का योग है।",
 sWhen:"दूसरा विवाह कब हो सकता है",
 sWhenN:"दूसरे विवाह का कोई समय नहीं है, क्योंकि दूसरा विवाह नहीं होगा।",
 sWhenT:"दूसरे विवाह का समय: {w}।"
},bn:{
 title:"দ্বিতীয় বিবাহ",
 sInd:"দ্বিতীয় বিবাহ কি হবে",
 sIndF:"দ্বিতীয় বিবাহ হবে না। প্রথম বিবাহ টিকে থাকবে।",
 sIndM:"দ্বিতীয় বিবাহ স্পষ্টভাবে হয় না। প্রথম বিবাহ টিকে থাকবে, তবে টানাপোড়েন থাকবে।",
 sIndU:"দ্বিতীয় বিবাহের যোগ আছে।",
 sWhen:"দ্বিতীয় বিবাহ কখন হতে পারে",
 sWhenN:"দ্বিতীয় বিবাহের কোনো সময় নেই, কারণ দ্বিতীয় বিবাহ হবে না।",
 sWhenT:"দ্বিতীয় বিবাহের সময়: {w}।"
}},
divorce:{en:{
 title:"Divorce from the first marriage",
 dInd:"Is divorce or separation indicated",
 dIndF:"No divorce or separation is indicated. The marriage holds.",
 dIndM:"No divorce is indicated. The marriage has strain, but it holds.",
 dIndU:"Divorce or separation is indicated.",
 dWhen:"When divorce or separation could come",
 dWhenN:"There is no divorce window, because no divorce is indicated.",
 dWhenT:"Divorce risk window: {w}."
},hi:{
 title:"पहले विवाह से तलाक",
 dInd:"क्या तलाक या अलगाव होगा",
 dIndF:"तलाक या अलगाव नहीं होगा। विवाह टिका रहेगा।",
 dIndM:"तलाक नहीं होगा। विवाह में तनाव रहेगा, पर वह टिका रहेगा।",
 dIndU:"तलाक या अलगाव का योग है।",
 dWhen:"तलाक या अलगाव कब हो सकता है",
 dWhenN:"तलाक का कोई समय नहीं है, क्योंकि तलाक नहीं होगा।",
 dWhenT:"तलाक के जोखिम का समय: {w}।"
},bn:{
 title:"প্রথম বিবাহ থেকে বিবাহবিচ্ছেদ",
 dInd:"বিবাহবিচ্ছেদ বা বিচ্ছেদ কি হবে",
 dIndF:"বিবাহবিচ্ছেদ বা বিচ্ছেদ হবে না। বিবাহ টিকে থাকবে।",
 dIndM:"বিবাহবিচ্ছেদ হবে না। বিবাহে টানাপোড়েন থাকবে, তবে তা টিকে থাকবে।",
 dIndU:"বিবাহবিচ্ছেদ বা বিচ্ছেদের যোগ আছে।",
 dWhen:"বিবাহবিচ্ছেদ কখন হতে পারে",
 dWhenN:"বিবাহবিচ্ছেদের কোনো সময় নেই, কারণ বিবাহবিচ্ছেদ হবে না।",
 dWhenT:"বিবাহবিচ্ছেদের ঝুঁকির সময়: {w}।"
}},
spousehealth:{en:{
 title:"Spouse health and longevity",
 spHealth:"Spouse health",
 spHealthF:"The spouse keeps good health.",
 spHealthM:"The spouse has slow, chronic health trouble to watch, but recovers from it.",
 spHealthU:"The spouse has serious health trouble.",
 spLife:"Spouse longevity",
 spLifeF:"The spouse lives a long life.",
 spLifeM:"The spouse lives a long life, with health care needed in later years.",
 spLifeU:"The spouse's life is cut short."
},hi:{
 title:"जीवनसाथी का स्वास्थ्य और आयु",
 spHealth:"जीवनसाथी का स्वास्थ्य",
 spHealthF:"जीवनसाथी का स्वास्थ्य अच्छा रहेगा।",
 spHealthM:"जीवनसाथी को धीमी, पुरानी स्वास्थ्य परेशानी रहेगी, पर वह उससे उबर जाएगा।",
 spHealthU:"जीवनसाथी को गंभीर स्वास्थ्य परेशानी होगी।",
 spLife:"जीवनसाथी की आयु",
 spLifeF:"जीवनसाथी लंबी आयु जिएगा।",
 spLifeM:"जीवनसाथी लंबी आयु जिएगा, पर बाद के वर्षों में स्वास्थ्य की देखभाल चाहिए।",
 spLifeU:"जीवनसाथी की आयु कम होगी।"
},bn:{
 title:"জীবনসঙ্গীর স্বাস্থ্য ও আয়ু",
 spHealth:"জীবনসঙ্গীর স্বাস্থ্য",
 spHealthF:"জীবনসঙ্গীর স্বাস্থ্য ভালো থাকবে।",
 spHealthM:"জীবনসঙ্গীর ধীর, দীর্ঘস্থায়ী স্বাস্থ্য সমস্যা থাকবে, তবে সে তা থেকে সেরে উঠবে।",
 spHealthU:"জীবনসঙ্গীর গুরুতর স্বাস্থ্য সমস্যা হবে।",
 spLife:"জীবনসঙ্গীর আয়ু",
 spLifeF:"জীবনসঙ্গী দীর্ঘ আয়ু পাবে।",
 spLifeM:"জীবনসঙ্গী দীর্ঘ আয়ু পাবে, তবে পরের বছরগুলিতে স্বাস্থ্যের যত্ন দরকার।",
 spLifeU:"জীবনসঙ্গীর আয়ু কম হবে।"
}},
parentshealth:{en:{
 title:"Mother and father health and longevity",
 paMother:"Mother health and longevity",
 paMotherF:"Mother lives long and keeps good health.",
 paMotherM:"Mother lives long, but her health needs care; strain shows.",
 paMotherU:"Mother has serious health trouble and a short life.",
 paFather:"Father health and longevity",
 paFatherF:"Father lives long and keeps good health.",
 paFatherM:"Father lives long, but his health needs care in later years.",
 paFatherU:"Father has serious health trouble and a short life."
},hi:{
 title:"माता और पिता का स्वास्थ्य और आयु",
 paMother:"माता का स्वास्थ्य और आयु",
 paMotherF:"माता लंबी आयु जिएगी और स्वास्थ्य अच्छा रहेगा।",
 paMotherM:"माता लंबी आयु जिएगी, पर उसके स्वास्थ्य की देखभाल चाहिए; तनाव दिखता है।",
 paMotherU:"माता को गंभीर स्वास्थ्य परेशानी होगी और आयु कम होगी।",
 paFather:"पिता का स्वास्थ्य और आयु",
 paFatherF:"पिता लंबी आयु जिएगा और स्वास्थ्य अच्छा रहेगा।",
 paFatherM:"पिता लंबी आयु जिएगा, पर बाद के वर्षों में स्वास्थ्य की देखभाल चाहिए।",
 paFatherU:"पिता को गंभीर स्वास्थ्य परेशानी होगी और आयु कम होगी।"
},bn:{
 title:"মা ও বাবার স্বাস্থ্য ও আয়ু",
 paMother:"মায়ের স্বাস্থ্য ও আয়ু",
 paMotherF:"মা দীর্ঘ আয়ু পাবেন এবং স্বাস্থ্য ভালো থাকবে।",
 paMotherM:"মা দীর্ঘ আয়ু পাবেন, তবে তাঁর স্বাস্থ্যের যত্ন দরকার; চাপ দেখা যায়।",
 paMotherU:"মায়ের গুরুতর স্বাস্থ্য সমস্যা হবে এবং আয়ু কম হবে।",
 paFather:"বাবার স্বাস্থ্য ও আয়ু",
 paFatherF:"বাবা দীর্ঘ আয়ু পাবেন এবং স্বাস্থ্য ভালো থাকবে।",
 paFatherM:"বাবা দীর্ঘ আয়ু পাবেন, তবে পরের বছরগুলিতে স্বাস্থ্যের যত্ন দরকার।",
 paFatherU:"বাবার গুরুতর স্বাস্থ্য সমস্যা হবে এবং আয়ু কম হবে।"
}},
property:{en:{
 title:"Property and house purchase",
 prHouse:"Own house",
 prHouseF:"An own house comes, and it comes well.",
 prHouseM:"An own house comes, but late.",
 prHouseU:"An own house does not come easily.",
 prWhen:"When the house comes",
 prWhenT:"House window: {w}.",
 prWhenN:"No house window is indicated."
},hi:{
 title:"संपत्ति और घर खरीदना",
 prHouse:"अपना घर",
 prHouseF:"अपना घर मिलेगा, और अच्छे से मिलेगा।",
 prHouseM:"अपना घर मिलेगा, पर देर से।",
 prHouseU:"अपना घर आसानी से नहीं मिलेगा।",
 prWhen:"घर कब मिलेगा",
 prWhenT:"घर का समय: {w}।",
 prWhenN:"घर का कोई समय नहीं बनता।"
},bn:{
 title:"সম্পত্তি ও বাড়ি কেনা",
 prHouse:"নিজের বাড়ি",
 prHouseF:"নিজের বাড়ি হবে, এবং ভালোভাবেই হবে।",
 prHouseM:"নিজের বাড়ি হবে, তবে দেরিতে।",
 prHouseU:"নিজের বাড়ি সহজে হবে না।",
 prWhen:"বাড়ি কখন হবে",
 prWhenT:"বাড়ির সময়: {w}।",
 prWhenN:"বাড়ির কোনো সময় তৈরি হয় না।"
}},
vehicle:{en:{
 title:"Vehicle",
 veCar:"Vehicle",
 veCarF:"A vehicle comes, and it serves well.",
 veCarM:"A vehicle comes late, and it costs more than expected to keep.",
 veCarU:"A vehicle does not come easily, and it brings expense and trouble.",
 veWhen:"When the vehicle comes",
 veWhenT:"Vehicle window: {w}.",
 veWhenN:"No vehicle window is indicated."
},hi:{
 title:"वाहन",
 veCar:"वाहन",
 veCarF:"वाहन मिलेगा, और अच्छे से चलेगा।",
 veCarM:"वाहन देर से मिलेगा, और उसके रखरखाव में उम्मीद से ज्यादा खर्च होगा।",
 veCarU:"वाहन आसानी से नहीं मिलेगा, और उससे खर्च और परेशानी होगी।",
 veWhen:"वाहन कब मिलेगा",
 veWhenT:"वाहन का समय: {w}।",
 veWhenN:"वाहन का कोई समय नहीं बनता।"
},bn:{
 title:"যানবাহন",
 veCar:"যানবাহন",
 veCarF:"যানবাহন আসবে, এবং ভালোভাবে চলবে।",
 veCarM:"যানবাহন দেরিতে আসবে, এবং তা রাখতে প্রত্যাশার চেয়ে বেশি খরচ হবে।",
 veCarU:"যানবাহন সহজে আসবে না, এবং তা খরচ ও সমস্যা আনবে।",
 veWhen:"যানবাহন কখন আসবে",
 veWhenT:"যানবাহনের সময়: {w}।",
 veWhenN:"যানবাহনের কোনো সময় তৈরি হয় না।"
}},
debt:{en:{
 title:"Debt and loans",
 deLoan:"Loans and debt",
 deLoanF:"Loans come for work, and they get cleared. No debt trap.",
 deLoanM:"Loans come, and they take effort to clear.",
 deLoanU:"Debt grows and does not clear easily.",
 deClear:"Will the debt clear",
 deClearF:"The debt clears fully.",
 deClearM:"The debt clears, slowly.",
 deClearU:"The debt does not clear."
},hi:{
 title:"कर्ज और उधार",
 deLoan:"कर्ज और उधार",
 deLoanF:"काम के लिए कर्ज आएगा, और वह चुक जाएगा। कर्ज का जाल नहीं बनेगा।",
 deLoanM:"कर्ज आएगा, और उसे चुकाने में मेहनत लगेगी।",
 deLoanU:"कर्ज बढ़ेगा और आसानी से नहीं चुकेगा।",
 deClear:"क्या कर्ज चुकेगा",
 deClearF:"कर्ज पूरी तरह चुक जाएगा।",
 deClearM:"कर्ज धीरे-धीरे चुक जाएगा।",
 deClearU:"कर्ज नहीं चुकेगा।"
},bn:{
 title:"ঋণ ও ধার",
 deLoan:"ঋণ ও ধার",
 deLoanF:"কাজের জন্য ঋণ আসবে, এবং তা শোধ হয়ে যাবে। ঋণের ফাঁদ তৈরি হবে না।",
 deLoanM:"ঋণ আসবে, এবং তা শোধ করতে চেষ্টা লাগবে।",
 deLoanU:"ঋণ বাড়বে এবং সহজে শোধ হবে না।",
 deClear:"ঋণ কি শোধ হবে",
 deClearF:"ঋণ সম্পূর্ণ শোধ হয়ে যাবে।",
 deClearM:"ঋণ ধীরে ধীরে শোধ হয়ে যাবে।",
 deClearU:"ঋণ শোধ হবে না।"
}},
inheritance:{en:{
 title:"Inheritance",
 inHer:"Inheritance",
 inHerF:"Inheritance comes, and it comes well.",
 inHerM:"Inheritance comes, but less than expected, or late.",
 inHerU:"No inheritance comes.",
 inWhen:"When the inheritance comes",
 inWhenT:"Inheritance window: {w}.",
 inWhenN:"No inheritance window is indicated."
},hi:{
 title:"विरासत",
 inHer:"विरासत",
 inHerF:"विरासत मिलेगी, और अच्छे से मिलेगी।",
 inHerM:"विरासत मिलेगी, पर उम्मीद से कम, या देर से।",
 inHerU:"कोई विरासत नहीं मिलेगी।",
 inWhen:"विरासत कब मिलेगी",
 inWhenT:"विरासत का समय: {w}।",
 inWhenN:"विरासत का कोई समय नहीं बनता।"
},bn:{
 title:"উত্তরাধিকার",
 inHer:"উত্তরাধিকার",
 inHerF:"উত্তরাধিকার আসবে, এবং ভালোভাবেই আসবে।",
 inHerM:"উত্তরাধিকার আসবে, তবে প্রত্যাশার চেয়ে কম, বা দেরিতে।",
 inHerU:"কোনো উত্তরাধিকার আসবে না।",
 inWhen:"উত্তরাধিকার কখন আসবে",
 inWhenT:"উত্তরাধিকারের সময়: {w}।",
 inWhenN:"উত্তরাধিকারের কোনো সময় তৈরি হয় না।"
}},
jobchange:{en:{
 title:"Job change",
 jcChange:"Job changes",
 jcChangeF:"The job stays steady, with no forced change.",
 jcChangeM:"Job changes come, a few times.",
 jcChangeU:"Job changes come often, and not by choice.",
 jcWhen:"When the first change comes",
 jcWhenT:"First change window: {w}.",
 jcWhenN:"No job change window is indicated."
},hi:{
 title:"नौकरी बदलना",
 jcChange:"नौकरी बदलना",
 jcChangeF:"नौकरी स्थिर रहेगी, कोई मजबूरी वाला बदलाव नहीं होगा।",
 jcChangeM:"नौकरी कुछ बार बदलेगी।",
 jcChangeU:"नौकरी बार-बार बदलेगी, और अपनी मर्जी से नहीं।",
 jcWhen:"पहला बदलाव कब आएगा",
 jcWhenT:"पहले बदलाव का समय: {w}।",
 jcWhenN:"नौकरी बदलने का कोई समय नहीं बनता।"
},bn:{
 title:"চাকরি পরিবর্তন",
 jcChange:"চাকরি পরিবর্তন",
 jcChangeF:"চাকরি স্থির থাকবে, কোনো বাধ্যতামূলক পরিবর্তন হবে না।",
 jcChangeM:"চাকরি কয়েকবার পরিবর্তন হবে।",
 jcChangeU:"চাকরি বারবার পরিবর্তন হবে, এবং নিজের ইচ্ছায় নয়।",
 jcWhen:"প্রথম পরিবর্তন কখন আসবে",
 jcWhenT:"প্রথম পরিবর্তনের সময়: {w}।",
 jcWhenN:"চাকরি পরিবর্তনের কোনো সময় তৈরি হয় না।"
}},
promotion:{en:{
 title:"Promotion",
 pmPro:"Promotion",
 pmProF:"Promotion comes, and it comes on time.",
 pmProM:"Promotion comes, slowly, after long effort.",
 pmProU:"Promotion does not come easily.",
 pmWhen:"When promotion comes",
 pmWhenT:"Promotion window: {w}.",
 pmWhenN:"No promotion window is indicated."
},hi:{
 title:"पदोन्नति",
 pmPro:"पदोन्नति",
 pmProF:"पदोन्नति मिलेगी, और समय पर मिलेगी।",
 pmProM:"पदोन्नति मिलेगी, धीरे-धीरे, लंबी मेहनत के बाद।",
 pmProU:"पदोन्नति आसानी से नहीं मिलेगी।",
 pmWhen:"पदोन्नति कब मिलेगी",
 pmWhenT:"पदोन्नति का समय: {w}।",
 pmWhenN:"पदोन्नति का कोई समय नहीं बनता।"
},bn:{
 title:"পদোন্নতি",
 pmPro:"পদোন্নতি",
 pmProF:"পদোন্নতি আসবে, এবং সময়মতো আসবে।",
 pmProM:"পদোন্নতি আসবে, ধীরে ধীরে, দীর্ঘ চেষ্টার পর।",
 pmProU:"পদোন্নতি সহজে আসবে না।",
 pmWhen:"পদোন্নতি কখন আসবে",
 pmWhenT:"পদোন্নতির সময়: {w}।",
 pmWhenN:"পদোন্নতির কোনো সময় তৈরি হয় না।"
}},
jobloss:{en:{
 title:"Job loss",
 jlLoss:"Job loss",
 jlLossF:"No job loss is indicated. Service continues.",
 jlLossM:"No lasting job loss. A break or forced change is possible, but service resumes.",
 jlLossU:"Job loss is indicated.",
 jlWhen:"When the risk comes",
 jlWhenT:"Risk window: {w}.",
 jlWhenN:"No job loss window, because no job loss is indicated."
},hi:{
 title:"नौकरी छूटना",
 jlLoss:"नौकरी छूटना",
 jlLossF:"नौकरी छूटने का योग नहीं है। नौकरी चलती रहेगी।",
 jlLossM:"स्थायी रूप से नौकरी नहीं छूटेगी। बीच में रुकावट या मजबूरी वाला बदलाव हो सकता है, पर नौकरी फिर शुरू हो जाएगी।",
 jlLossU:"नौकरी छूटने का योग है।",
 jlWhen:"जोखिम कब आएगा",
 jlWhenT:"जोखिम का समय: {w}।",
 jlWhenN:"नौकरी छूटने का कोई समय नहीं है, क्योंकि नौकरी नहीं छूटेगी।"
},bn:{
 title:"চাকরি হারানো",
 jlLoss:"চাকরি হারানো",
 jlLossF:"চাকরি হারানোর যোগ নেই। চাকরি চলতে থাকবে।",
 jlLossM:"স্থায়ীভাবে চাকরি হারাবে না। মাঝে বিরতি বা বাধ্যতামূলক পরিবর্তন হতে পারে, তবে চাকরি আবার শুরু হবে।",
 jlLossU:"চাকরি হারানোর যোগ আছে।",
 jlWhen:"ঝুঁকি কখন আসবে",
 jlWhenT:"ঝুঁকির সময়: {w}।",
 jlWhenN:"চাকরি হারানোর কোনো সময় নেই, কারণ চাকরি হারাবে না।"
}},
business:{en:{
 title:"Business success or failure",
 buSuc:"Business",
 buSucF:"Business succeeds, and it succeeds well.",
 buSucM:"Business succeeds later, not early. Early attempts struggle.",
 buSucU:"Business fails, or struggles without success.",
 buWhen:"When business succeeds",
 buWhenT:"Business window: {w}.",
 buWhenN:"No business window is indicated."
},hi:{
 title:"व्यापार में सफलता या असफलता",
 buSuc:"व्यापार",
 buSucF:"व्यापार सफल होगा, और अच्छे से सफल होगा।",
 buSucM:"व्यापार बाद में सफल होगा, पहले नहीं। शुरुआती कोशिशें संघर्ष करेंगी।",
 buSucU:"व्यापार असफल होगा, या बिना सफलता के संघर्ष करेगा।",
 buWhen:"व्यापार कब सफल होगा",
 buWhenT:"व्यापार का समय: {w}।",
 buWhenN:"व्यापार का कोई समय नहीं बनता।"
},bn:{
 title:"ব্যবসায় সাফল্য বা ব্যর্থতা",
 buSuc:"ব্যবসা",
 buSucF:"ব্যবসা সফল হবে, এবং ভালোভাবেই সফল হবে।",
 buSucM:"ব্যবসা পরে সফল হবে, আগে নয়। শুরুর চেষ্টাগুলি সংগ্রাম করবে।",
 buSucU:"ব্যবসা ব্যর্থ হবে, বা সাফল্য ছাড়াই সংগ্রাম করবে।",
 buWhen:"ব্যবসা কখন সফল হবে",
 buWhenT:"ব্যবসার সময়: {w}।",
 buWhenN:"ব্যবসার কোনো সময় তৈরি হয় না।"
}},
accidents:{en:{
 title:"Accidents and surgery",
 acAcc:"Accidents",
 acAccF:"No serious accidents are indicated.",
 acAccM:"Accidents come, mostly cuts and leg strain, and they pass.",
 acAccU:"Serious accidents are indicated.",
 acSur:"Surgery",
 acSurF:"No surgery is indicated.",
 acSurM:"Surgery is possible, not certain.",
 acSurU:"Surgery is indicated.",
 acWhen:"When the risk is highest",
 acWhenT:"Risk windows: {w}.",
 acWhenN:"No accident risk window is indicated."
},hi:{
 title:"दुर्घटना और सर्जरी",
 acAcc:"दुर्घटनाएँ",
 acAccF:"कोई गंभीर दुर्घटना होने का योग नहीं है।",
 acAccM:"दुर्घटनाएँ आएँगी, ज्यादातर कट और पैर में खिंचाव, और वे बीत जाएँगी।",
 acAccU:"गंभीर दुर्घटनाओं का योग है।",
 acSur:"सर्जरी",
 acSurF:"सर्जरी का योग नहीं है।",
 acSurM:"सर्जरी संभव है, निश्चित नहीं।",
 acSurU:"सर्जरी का योग है।",
 acWhen:"जोखिम कब सबसे ज्यादा है",
 acWhenT:"जोखिम का समय: {w}।",
 acWhenN:"दुर्घटना के जोखिम का कोई समय नहीं बनता।"
},bn:{
 title:"দুর্ঘটনা ও অস্ত্রোপচার",
 acAcc:"দুর্ঘটনা",
 acAccF:"কোনো গুরুতর দুর্ঘটনার যোগ নেই।",
 acAccM:"দুর্ঘটনা আসবে, বেশিরভাগ কাটা ও পায়ের টান, এবং তা কেটে যাবে।",
 acAccU:"গুরুতর দুর্ঘটনার যোগ আছে।",
 acSur:"অস্ত্রোপচার",
 acSurF:"অস্ত্রোপচারের যোগ নেই।",
 acSurM:"অস্ত্রোপচার সম্ভব, নিশ্চিত নয়।",
 acSurU:"অস্ত্রোপচারের যোগ আছে।",
 acWhen:"ঝুঁকি কখন সবচেয়ে বেশি",
 acWhenT:"ঝুঁকির সময়: {w}।",
 acWhenN:"দুর্ঘটনার ঝুঁকির কোনো সময় তৈরি হয় না।"
}},
mentalpeace:{en:{
 title:"Mental peace and depression",
 mpPeace:"Mental peace",
 mpPeaceF:"The mind stays calm and at peace.",
 mpPeaceM:"Peace is uneven. Worry and low mood return in bad periods.",
 mpPeaceU:"The mind stays disturbed, with little peace.",
 mpDep:"Depression tendency",
 mpDepF:"No depression tendency is indicated.",
 mpDepM:"The tendency to worry and low mood is there.",
 mpDepU:"A strong depression tendency is indicated."
},hi:{
 title:"मानसिक शांति और अवसाद",
 mpPeace:"मानसिक शांति",
 mpPeaceF:"मन शांत और स्थिर रहेगा।",
 mpPeaceM:"शांति बराबर नहीं रहेगी। बुरे समय में चिंता और उदासी लौट आएगी।",
 mpPeaceU:"मन परेशान रहेगा, शांति कम मिलेगी।",
 mpDep:"अवसाद की प्रवृत्ति",
 mpDepF:"अवसाद की कोई प्रवृत्ति नहीं है।",
 mpDepM:"चिंता और उदासी की प्रवृत्ति है।",
 mpDepU:"अवसाद की प्रबल प्रवृत्ति है।"
},bn:{
 title:"মানসিক শান্তি ও বিষণ্ণতা",
 mpPeace:"মানসিক শান্তি",
 mpPeaceF:"মন শান্ত ও স্থির থাকবে।",
 mpPeaceM:"শান্তি সমান থাকবে না। খারাপ সময়ে চিন্তা ও মন খারাপ ফিরে আসবে।",
 mpPeaceU:"মন অশান্ত থাকবে, শান্তি কম মিলবে।",
 mpDep:"বিষণ্ণতার প্রবণতা",
 mpDepF:"বিষণ্ণতার কোনো প্রবণতা নেই।",
 mpDepM:"চিন্তা ও মন খারাপের প্রবণতা আছে।",
 mpDepU:"বিষণ্ণতার প্রবল প্রবণতা আছে।"
}},
spiritual:{en:{
 title:"Spiritual inclination and guru",
 spInc:"Spiritual inclination",
 spIncF:"Spiritual inclination is strong.",
 spIncM:"Spiritual inclination is there, but it comes and goes.",
 spIncU:"Spiritual inclination is weak.",
 spGuru:"Guru",
 spGuruF:"A guru comes, and the guidance is real.",
 spGuruM:"A guru comes, late, after seeking.",
 spGuruU:"No guru is indicated."
},hi:{
 title:"आध्यात्मिक झुकाव और गुरु",
 spInc:"आध्यात्मिक झुकाव",
 spIncF:"आध्यात्मिक झुकाव प्रबल है।",
 spIncM:"आध्यात्मिक झुकाव है, पर वह आता-जाता रहेगा।",
 spIncU:"आध्यात्मिक झुकाव कमजोर है।",
 spGuru:"गुरु",
 spGuruF:"गुरु आएगा, और मार्गदर्शन सच्चा होगा।",
 spGuruM:"गुरु देर से आएगा, खोज के बाद।",
 spGuruU:"गुरु का योग नहीं है।"
},bn:{
 title:"আধ্যাত্মিক ঝোঁক ও গুরু",
 spInc:"আধ্যাত্মিক ঝোঁক",
 spIncF:"আধ্যাত্মিক ঝোঁক প্রবল।",
 spIncM:"আধ্যাত্মিক ঝোঁক আছে, তবে তা আসে আর যায়।",
 spIncU:"আধ্যাত্মিক ঝোঁক দুর্বল।",
 spGuru:"গুরু",
 spGuruF:"গুরু আসবে, এবং পথপ্রদর্শন সত্য হবে।",
 spGuruM:"গুরু দেরিতে আসবে, খোঁজার পর।",
 spGuruU:"গুরুর যোগ নেই।"
}},
fame:{en:{
 title:"Fame and recognition",
 faFame:"Fame",
 faFameF:"Fame and recognition come, widely.",
 faFameM:"Known and respected in his own field, not famous widely.",
 faFameU:"Fame does not come.",
 faWhere:"Where the recognition comes from",
 faWhereF:"Recognition comes through work, learning and public dealing.",
 faWhereM:"Recognition comes through work and learning, slowly.",
 faWhereU:"Recognition does not come through any field."
},hi:{
 title:"प्रसिद्धि और पहचान",
 faFame:"प्रसिद्धि",
 faFameF:"प्रसिद्धि और पहचान व्यापक रूप से मिलेगी।",
 faFameM:"अपने क्षेत्र में जाना और सम्मानित होगा, व्यापक रूप से प्रसिद्ध नहीं।",
 faFameU:"प्रसिद्धि नहीं मिलेगी।",
 faWhere:"पहचान किस क्षेत्र से मिलेगी",
 faWhereF:"पहचान काम, विद्या और लोगों से मिलने से मिलेगी।",
 faWhereM:"पहचान काम और विद्या से, धीरे-धीरे मिलेगी।",
 faWhereU:"किसी भी क्षेत्र से पहचान नहीं मिलेगी।"
},bn:{
 title:"খ্যাতি ও স্বীকৃতি",
 faFame:"খ্যাতি",
 faFameF:"খ্যাতি ও স্বীকৃতি ব্যাপকভাবে আসবে।",
 faFameM:"নিজের ক্ষেত্রে পরিচিত ও সম্মানিত হবে, ব্যাপকভাবে বিখ্যাত নয়।",
 faFameU:"খ্যাতি আসবে না।",
 faWhere:"স্বীকৃতি কোন ক্ষেত্র থেকে আসবে",
 faWhereF:"স্বীকৃতি আসবে কাজ, বিদ্যা ও মানুষের সঙ্গে মেলামেশা থেকে।",
 faWhereM:"স্বীকৃতি আসবে কাজ ও বিদ্যা থেকে, ধীরে ধীরে।",
 faWhereU:"কোনো ক্ষেত্র থেকেই স্বীকৃতি আসবে না।"
}}
};
for(const id in MORE_STR)window["PSTR_"+id]=MORE_STR[id];

/* ---------- compute functions ---------- */
/* Children: D7 Saptamsa is the divisional chart for children; the 5th
   house and its lord, Jupiter as putra karaka, then D9 confirmation.
   Count: one each for a strong D7 5th lord, Jupiter in a kendra or
   trikona of D7, and a strong D9 5th lord, less one when the D1 5th
   lord sits in a dusthana. Gender: first child from the D7 5th sign
   (odd sign a son, even sign a daughter), second from the D1 5th
   lord's sign. Timing: the 5th lords' antardashas, after marriage. */
function moChildCount(ch){
 const d7lag=fuVargaLagna(ch,7), d7lord=LORDS[(d7lag+4)%12], d7lp=fuVargaPlace(ch,d7lord,7);
 const d7j=fuVargaPlace(ch,"Jupiter",7);
 const d9lag=fuVargaLagna(ch,9), d9lord=LORDS[(d9lag+4)%12], d9lp=fuVargaPlace(ch,d9lord,9);
 let n=0;
 if(d7lp&&(d7lp.dignity==="Own sign"||d7lp.exalted||d7lp.dignity==="Moolatrikona"))n++;
 if(d7j&&FU_KENDRA_TRIKONA.indexOf(d7j.house)>=0)n++;
 if(d9lp&&(d9lp.dignity==="Own sign"||d9lp.exalted||d9lp.dignity==="Moolatrikona"))n++;
 const lp5=fuPl(ch,fuLordOf(ch,5));
 if(lp5&&FU_DUSTHANA.indexOf(lp5.house)>=0)n--;
 return Math.max(0,Math.min(4,n));
}
function moGenderOfSign(signIdx){return signIdx%2===0?moT("children","cSon"):moT("children","cDaughter");}
function secChildren(ch){
 const houses=[5], karakas=["Jupiter"], divs=[7,9];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const d7lag=fuVargaLagna(ch,7), d7lord=LORDS[(d7lag+4)%12], d7lp=fuVargaPlace(ch,d7lord,7), d7j=fuVargaPlace(ch,"Jupiter",7);
 const d7strong=d7lp&&(d7lp.dignity==="Own sign"||d7lp.exalted||d7lp.dignity==="Moolatrikona"||FU_KENDRA_TRIKONA.indexOf(d7lp.house)>=0);
 steps.push(fuStep("Step 5. The divisional chart D7 Saptamsa",d7strong?1:0,"D7 lagna "+signName(d7lag)+", 5th lord "+planetName(d7lord)+" in D7 "+signName(d7lp.sign)+", "+d7lp.house+"th house, "+d7lp.dignity.toLowerCase()+"; Jupiter in D7 "+signName(d7j.sign)+", "+d7j.house+"th house, "+d7j.dignity.toLowerCase()+"."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,["Venus","Jupiter","Saturn"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 const cnt=moChildCount(ch);
 items.push(moItem("children","cCount",cnt===0?moT("children","cCount0"):moT("children","cCountT").split("{n}").join(String(cnt))));
 if(cnt===0){
  items.push(moItem("children","cGender",moT("children","cGender0")));
 }else if(cnt===1){
  const g1=moGenderOfSign((d7lag+4)%12);
  items.push(moItem("children","cGender",moT("children","cGender1T").split("{g1}").join(g1)));
 }else{
  const g1=moGenderOfSign((d7lag+4)%12);
  const lp5=fuPl(ch,fuLordOf(ch,5));
  const g2=moGenderOfSign(lp5?lp5.sign:0);
  items.push(moItem("children","cGender",moT("children","cGenderT").split("{g1}").join(g1).split("{g2}").join(g2)));
 }
 items.push(moItem("children","cDelay",moT("children",moPick(w,"cDelayF","cDelayM","cDelayU"))));
 const wins=moWindows(ch,["Saturn","Venus"],25,45,2);
 let timeTxt=moT("children","cTime0");
 if(wins.length===1)timeTxt=moT("children","cTime1").split("{w1}").join(moWinText(wins[0]));
 else if(wins.length>=2)timeTxt=moT("children","cTimeT").split("{w1}").join(moWinText(wins[0])).split("{w2}").join(moWinText(wins[1]));
 items.push(moItem("children","cTime",timeTxt));
 moFinish(ch,items,houses,karakas,[{div:7,body:"Jupiter"},{div:7,body:fuLordOf(ch,5)},{div:9,body:"Jupiter"}],steps);
 return {id:"children",titleKey:"title",items:items};
}
/* Second marriage: the 9th house is the 3rd from the 7th, so it is
   the house of the second spouse; the 11th is the 3rd from the 9th.
   A second marriage is read only when the first marriage is broken:
   a dual sign on the 7th or on the D9 7th, the 7th lord afflicted in
   D1 and D9, and the 2nd house (8th from the 7th, the sustenance of
   the first marriage) afflicted. */
function secSecondMarriage(ch){
 const houses=[7,9,2], karakas=["Venus"], divs=[9];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const sevSign=fuHouseSign(ch,7), d9lag=fuVargaLagna(ch,9), d9sev=(d9lag+6)%12;
 /* Dual signs are Gemini, Virgo, Sagittarius, Pisces: sign index % 3 == 2. */
 const dual=(sevSign%3===2)||(d9sev%3===2);
 steps.push(fuStep("Step 5. The divisional chart D9, second marriage signs",dual?-1:1,"7th house sign "+signName(sevSign)+(sevSign%3===2?" (dual sign)":" (not a dual sign)")+"; D9 7th house sign "+signName(d9sev)+(d9sev%3===2?" (dual sign)":" (not a dual sign)")+"."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,9),"Venus"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 /* For this question the weighing reads in reverse: a favourable
    weighing means the first marriage stands, so no second marriage. */
 items.push(moItem("secondmarriage","sInd",moT("secondmarriage",w.outcome==="favourable"?"sIndF":w.outcome==="unfavourable"?"sIndU":"sIndM")));
 const wins=moWindows(ch,[fuLordOf(ch,9)],25,55,1);
 items.push(moItem("secondmarriage","sWhen",w.outcome==="unfavourable"&&wins.length?moT("secondmarriage","sWhenT").split("{w}").join(moWinText(wins[0])):moT("secondmarriage","sWhenN")));
 moFinish(ch,items,houses,karakas,[{div:9,body:"Venus"},{div:9,body:fuLordOf(ch,9)}],steps);
 return {id:"secondmarriage",titleKey:"title",items:items};
}
/* Divorce: the 7th house and its lord, the 2nd house (8th from the
   7th, the longevity of the marriage), the 6th house (separation),
   Venus as karaka, and the D9 7th lord. Saturn in the 7th delays
   and steadies a marriage; it is not a divorce signature on its own. */
function secDivorce(ch){
 const houses=[7,2,6], karakas=["Venus"], divs=[9];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const rahu=fuPl(ch,"Rahu"), ketu=fuPl(ch,"Ketu");
 const axis=(rahu&&(rahu.house===1||rahu.house===7))||(ketu&&(ketu.house===1||ketu.house===7));
 steps.push(fuStep("Step 5. The divisional chart D9, 7th lord",0,"Rahu and Ketu on the 1st-7th axis: "+(axis?"yes, a separation mark":"no")+"; D9 7th lord "+planetName(LORDS[(fuVargaLagna(ch,9)+6)%12])+"."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,6),fuLordOf(ch,8),"Venus"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("divorce","dInd",moT("divorce",w.outcome==="favourable"?"dIndF":w.outcome==="unfavourable"?"dIndU":"dIndM")));
 const wins=moWindows(ch,[fuLordOf(ch,6),fuLordOf(ch,8)],25,55,1);
 items.push(moItem("divorce","dWhen",w.outcome==="unfavourable"&&wins.length?moT("divorce","dWhenT").split("{w}").join(moWinText(wins[0])):moT("divorce","dWhenN")));
 moFinish(ch,items,houses,karakas,[{div:9,body:"Venus"},{div:9,body:fuLordOf(ch,7)}],steps);
 return {id:"divorce",titleKey:"title",items:items};
}
/* Spouse health and longevity: the 7th house and its lord, Venus as
   karaka, and the 2nd house (8th from the 7th), which carries the
   spouse's longevity. */
function secSpouseHealth(ch){
 const houses=[7,2], karakas=["Venus","Moon"], divs=[9];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,7),"Venus"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("spousehealth","spHealth",moT("spousehealth",moPick(w,"spHealthF","spHealthM","spHealthU"))));
 items.push(moItem("spousehealth","spLife",moT("spousehealth",moPick(w,"spLifeF","spLifeM","spLifeU"))));
 moFinish(ch,items,houses,karakas,[{div:9,body:"Venus"},{div:9,body:fuLordOf(ch,7)}],steps);
 return {id:"spousehealth",titleKey:"title",items:items};
}
/* Parents health and longevity: mother from the 4th house and the
   Moon, father from the 9th house and the Sun, both confirmed in
   D12 Dwadasamsa. No death date is ever given; longevity is read
   as long or short, plainly. */
function secParentsHealth(ch){
 const houses=[4,9], karakas=["Moon","Sun"], divs=[12];
 const items=[];
 const stepsM=[]; moLagna(ch,stepsM); moHouses(ch,stepsM,[4],[12]); moKarakas(ch,stepsM,["Moon"]);
 const d12m=fuVargaPlace(ch,"Moon",12);
 stepsM.push(fuStep("Step 5. The divisional chart D12",d12m?(FU_KENDRA_TRIKONA.indexOf(d12m.house)>=0?1:FU_DUSTHANA.indexOf(d12m.house)>=0?-1:0):0,"Moon in D12 is "+signName(d12m.sign)+", "+d12m.house+"th house, "+d12m.dignity.toLowerCase()+"."));
 moNavamsa(ch,stepsM,["Moon"]); moDasha(ch,stepsM,[fuLordOf(ch,4),"Moon"]); moTransit(ch,stepsM,[4]);
 const wM=fuWeigh(stepsM);
 items.push(moItem("parentshealth","paMother",moT("parentshealth",moPick(wM,"paMotherF","paMotherM","paMotherU"))));
 const stepsF=[]; moLagna(ch,stepsF); moHouses(ch,stepsF,[9],[12]); moKarakas(ch,stepsF,["Sun"]);
 const d12s=fuVargaPlace(ch,"Sun",12);
 stepsF.push(fuStep("Step 5. The divisional chart D12",d12s?(FU_KENDRA_TRIKONA.indexOf(d12s.house)>=0?1:FU_DUSTHANA.indexOf(d12s.house)>=0?-1:0):0,"Sun in D12 is "+signName(d12s.sign)+", "+d12s.house+"th house, "+d12s.dignity.toLowerCase()+"."));
 moNavamsa(ch,stepsF,["Sun"]); moDasha(ch,stepsF,[fuLordOf(ch,9),"Sun"]); moTransit(ch,stepsF,[9]);
 const wF=fuWeigh(stepsF);
 items.push(moItem("parentshealth","paFather",moT("parentshealth",moPick(wF,"paFatherF","paFatherM","paFatherU"))));
 /* One Why fold per item: rebuild the finish lines on the real items. */
 const dNote=(stepsM.filter(s=>s.name.indexOf("Step 7")===0).map(s=>s.note)[0]||"")+" "+(stepsF.filter(s=>s.name.indexOf("Step 7")===0).map(s=>s.note)[0]||"");
 const tNote=(stepsM.filter(s=>s.name.indexOf("Step 8")===0).map(s=>s.note)[0]||"")+" "+(stepsF.filter(s=>s.name.indexOf("Step 8")===0).map(s=>s.note)[0]||"");
 fuAdd(ch,items,{houses:houses,karakas:karakas,vargas:[{div:12,body:"Moon"},{div:12,body:"Sun"}],dasha:dNote.trim()||null,transit:tNote.trim()||null,weigh:"Mother: "+wM.summary+" Father: "+wF.summary});
 return {id:"parentshealth",titleKey:"title",items:items};
}
/* Property: the 4th house and its lord, Mars and the Moon as karakas,
   confirmed in D4 Chaturthamsa. */
function secProperty(ch){
 const houses=[4], karakas=["Mars","Moon"], divs=[4];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,4),"Mars"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("property","prHouse",moT("property",moPick(w,"prHouseF","prHouseM","prHouseU"))));
 const wins=moWindows(ch,[fuLordOf(ch,4)],30,55,1);
 items.push(moItem("property","prWhen",wins.length?moT("property","prWhenT").split("{w}").join(moWinText(wins[0])):moT("property","prWhenN")));
 moFinish(ch,items,houses,karakas,[{div:4,body:"Mars"},{div:4,body:"Moon"}],steps);
 return {id:"property",titleKey:"title",items:items};
}
/* Vehicle: the 4th house and Venus as karaka, confirmed in D16
   Shodasamsa. */
function secVehicle(ch){
 const houses=[4], karakas=["Venus"], divs=[16];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,4),"Venus"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("vehicle","veCar",moT("vehicle",moPick(w,"veCarF","veCarM","veCarU"))));
 const wins=moWindows(ch,["Venus"],25,55,1);
 items.push(moItem("vehicle","veWhen",wins.length?moT("vehicle","veWhenT").split("{w}").join(moWinText(wins[0])):moT("vehicle","veWhenN")));
 moFinish(ch,items,houses,karakas,[{div:16,body:"Venus"},{div:16,body:fuLordOf(ch,4)}],steps);
 return {id:"vehicle",titleKey:"title",items:items};
}
/* Debt and loans: the 6th house and its lord, confirmed in D30
   Trimsamsa. A strong 6th lord in a good house means the loan is
   taken for work and cleared; a weak one in a dusthana means it grows. */
function secDebt(ch){
 const houses=[6], karakas=["Saturn"], divs=[30];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,6),"Saturn"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("debt","deLoan",moT("debt",moPick(w,"deLoanF","deLoanM","deLoanU"))));
 items.push(moItem("debt","deClear",moT("debt",moPick(w,"deClearF","deClearM","deClearU"))));
 moFinish(ch,items,houses,karakas,[{div:30,body:fuLordOf(ch,6)}],steps);
 return {id:"debt",titleKey:"title",items:items};
}
/* Inheritance: the 8th house and its lord, the 2nd house of family
   wealth, confirmed in D12. Timing from the 8th lord's antardasha. */
function secInheritance(ch){
 const houses=[8,2], karakas=["Saturn"], divs=[12];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,8),"Saturn"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("inheritance","inHer",moT("inheritance",moPick(w,"inHerF","inHerM","inHerU"))));
 const wins=moWindows(ch,[fuLordOf(ch,8)],25,55,1);
 items.push(moItem("inheritance","inWhen",wins.length?moT("inheritance","inWhenT").split("{w}").join(moWinText(wins[0])):moT("inheritance","inWhenN")));
 moFinish(ch,items,houses,karakas,[{div:12,body:fuLordOf(ch,8)}],steps);
 return {id:"inheritance",titleKey:"title",items:items};
}

/* Job change: the 10th house and its lord, the 6th lord in the 10th
   (service), confirmed in D10 Dasamsa. The 10th lord in a dusthana
   means the work changes. */
function secJobChange(ch){
 const houses=[10], karakas=["Saturn"], divs=[10];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,10),fuLordOf(ch,6)]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("jobchange","jcChange",moT("jobchange",moPick(w,"jcChangeF","jcChangeM","jcChangeU"))));
 const wins=moWindows(ch,[fuLordOf(ch,6),fuLordOf(ch,10)],22,45,1);
 items.push(moItem("jobchange","jcWhen",wins.length?moT("jobchange","jcWhenT").split("{w}").join(moWinText(wins[0])):moT("jobchange","jcWhenN")));
 moFinish(ch,items,houses,karakas,[{div:10,body:fuLordOf(ch,10)},{div:10,body:"Saturn"}],steps);
 return {id:"jobchange",titleKey:"title",items:items};
}
/* Promotion: the 10th and 11th houses, the Sun as karaka of
   authority, confirmed in D10. */
function secPromotion(ch){
 const houses=[10,11], karakas=["Sun"], divs=[10];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,10),"Sun","Jupiter"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("promotion","pmPro",moT("promotion",moPick(w,"pmProF","pmProM","pmProU"))));
 const wins=moWindows(ch,["Sun","Jupiter"],25,55,1);
 items.push(moItem("promotion","pmWhen",wins.length?moT("promotion","pmWhenT").split("{w}").join(moWinText(wins[0])):moT("promotion","pmWhenN")));
 moFinish(ch,items,houses,karakas,[{div:10,body:fuLordOf(ch,10)},{div:10,body:"Sun"}],steps);
 return {id:"promotion",titleKey:"title",items:items};
}
/* Job loss: the 10th house, the 6th lord, Ketu in the 10th, confirmed
   in D10. A break is read only when the 10th lord is weak in D1 and
   D10 and a dusthana dasha runs. */
function secJobLoss(ch){
 const houses=[10,6], karakas=["Saturn"], divs=[10];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const ketu=fuPl(ch,"Ketu");
 steps.push(fuStep("Step 5. Ketu in the 10th",ketu&&ketu.house===10?-1:0,ketu&&ketu.house===10?"Ketu sits in the 10th house, a break in service is possible in Ketu's period.":"Ketu does not sit in the 10th house."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,6),"Ketu","Saturn"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("jobloss","jlLoss",moT("jobloss",moPick(w,"jlLossF","jlLossM","jlLossU"))));
 const wins=moWindows(ch,["Ketu"],22,45,1);
 items.push(moItem("jobloss","jlWhen",w.outcome==="unfavourable"&&wins.length?moT("jobloss","jlWhenT").split("{w}").join(moWinText(wins[0])):moT("jobloss","jlWhenN")));
 moFinish(ch,items,houses,karakas,[{div:10,body:fuLordOf(ch,10)},{div:10,body:"Saturn"}],steps);
 return {id:"jobloss",titleKey:"title",items:items};
}
/* Business: the 7th house is the house of trade, the 10th of work,
   Mercury as karaka of trade, confirmed in D10. The classical rule
   is job first, business later when the 7th lord is strong. */
function secBusiness(ch){
 const houses=[7,10], karakas=["Mercury"], divs=[10];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,7),"Mercury","Venus"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("business","buSuc",moT("business",moPick(w,"buSucF","buSucM","buSucU"))));
 const wins=moWindows(ch,["Venus","Jupiter"],30,55,1);
 let whenTxt=moT("business","buWhenN");
 if(wins.length){
  whenTxt=moT("business","buWhenT").split("{w}").join(moWinText(wins[0]));
  const jd=moMDStart(ch,"Jupiter");
  if(jd)whenTxt+=" "+(lang==="hi"?"बृहस्पति महादशा ("+fmtMonthYear(jd)+" से) में स्थिर सफलता मिलेगी।":lang==="bn"?"বৃহস্পতি মহাদশায় ("+fmtMonthYear(jd)+" থেকে) স্থির সাফল্য আসবে।":"Steady success follows in Jupiter Mahadasha from "+fmtMonthYear(jd)+".");
 }
 items.push(moItem("business","buWhen",whenTxt));
 moFinish(ch,items,houses,karakas,[{div:10,body:"Mercury"},{div:10,body:fuLordOf(ch,7)}],steps);
 return {id:"business",titleKey:"title",items:items};
}
/* Accidents and surgery: Mars as karaka of cuts and blood, Saturn
   as karaka of bones and slow repeating trouble, the 6th, 8th and
   12th houses, confirmed in D30. A tendency is stated, never a claim
   that an accident has happened. */
function secAccidents(ch){
 const houses=[6,8,12], karakas=["Mars","Saturn"], divs=[30];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const mars=fuPl(ch,"Mars"), sat=fuPl(ch,"Saturn");
 const satAspMars=fuAspectorsOfHouse(ch,9).some(a=>a.body==="Saturn");
 steps.push(fuStep("Step 5. Saturn touching Mars",satAspMars?-1:0,satAspMars?"Saturn aspects Mars, so the karaka of accidents is pressed by the karaka of bones and slow, repeating trouble. Legs, knees and ankles carry the strain.":"Saturn does not aspect Mars."));
 const d30m=fuVargaPlace(ch,"Mars",30), d30lag=fuVargaLagna(ch,30);
 steps.push(fuStep("Step 5. The divisional chart D30",d30m&&d30m.house===1?-1:0,"Mars in D30 is "+signName(d30m.sign)+", "+d30m.house+"th house from the D30 lagna "+signName(d30lag)+(d30m.house===1?" (in the D30 lagna itself, a mark of injury and surgery)":"")+"."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,["Mars","Saturn","Rahu"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("accidents","acAcc",moT("accidents",moPick(w,"acAccF","acAccM","acAccU"))));
 items.push(moItem("accidents","acSur",moT("accidents",moPick(w,"acSurF","acSurM","acSurU"))));
 const wins=moWindows(ch,["Mars","Saturn"],22,45,2);
 items.push(moItem("accidents","acWhen",wins.length?moT("accidents","acWhenT").split("{w}").join(wins.map(moWinText).join("; ")):moT("accidents","acWhenN")));
 moFinish(ch,items,houses,karakas,[{div:30,body:"Mars"},{div:30,body:"Saturn"}],steps);
 return {id:"accidents",titleKey:"title",items:items};
}
/* Mental peace and depression: the 4th house and the Moon, Mercury
   as karaka of the mind, confirmed in D27. A tendency is stated,
   never a diagnosis. */
function secMentalPeace(ch){
 const houses=[4], karakas=["Moon","Mercury"], divs=[27];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const rahu=fuPl(ch,"Rahu");
 steps.push(fuStep("Step 5. Rahu in the 4th",rahu&&rahu.house===4?-1:0,rahu&&rahu.house===4?"Rahu sits in the 4th house, so peace of mind is disturbed from within the home.":"Rahu does not sit in the 4th house."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,["Moon","Mercury","Rahu"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("mentalpeace","mpPeace",moT("mentalpeace",moPick(w,"mpPeaceF","mpPeaceM","mpPeaceU"))));
 items.push(moItem("mentalpeace","mpDep",moT("mentalpeace",moPick(w,"mpDepF","mpDepM","mpDepU"))));
 moFinish(ch,items,houses,karakas,[{div:27,body:"Moon"},{div:27,body:"Mercury"}],steps);
 return {id:"mentalpeace",titleKey:"title",items:items};
}
/* Spiritual inclination and guru: the 9th and 12th houses, Jupiter
   as karaka of the guru and of dharma, Ketu as karaka of detachment,
   confirmed in D20 Vimsamsa. */
function secSpiritual(ch){
 const houses=[9,12], karakas=["Jupiter","Ketu"], divs=[20];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 const ketu=fuPl(ch,"Ketu");
 steps.push(fuStep("Step 5. Ketu in a kendra",ketu&&FU_KENDRA_TRIKONA.indexOf(ketu.house)>=0?1:0,ketu&&FU_KENDRA_TRIKONA.indexOf(ketu.house)>=0?"Ketu sits in the "+ketu.house+"th house, a kendra, so detachment and spiritual pull run through the working life.":"Ketu does not sit in a kendra."));
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,["Jupiter",fuLordOf(ch,9),"Ketu"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("spiritual","spInc",moT("spiritual",moPick(w,"spIncF","spIncM","spIncU"))));
 items.push(moItem("spiritual","spGuru",moT("spiritual",moPick(w,"spGuruF","spGuruM","spGuruU"))));
 moFinish(ch,items,houses,karakas,[{div:20,body:"Jupiter"},{div:20,body:"Ketu"}],steps);
 return {id:"spiritual",titleKey:"title",items:items};
}
/* Fame and recognition: the 10th house and its lord, the Sun as
   karaka of name and authority, the lagna lord, confirmed in D10. */
function secFame(ch){
 const houses=[10,1], karakas=["Sun"], divs=[10];
 const steps=[]; moLagna(ch,steps); moHouses(ch,steps,houses,divs); moKarakas(ch,steps,karakas);
 moNavamsa(ch,steps,karakas);
 moDasha(ch,steps,[fuLordOf(ch,10),"Sun","Jupiter"]); moTransit(ch,steps,houses);
 const w=fuWeigh(steps);
 const items=[];
 items.push(moItem("fame","faFame",moT("fame",moPick(w,"faFameF","faFameM","faFameU"))));
 items.push(moItem("fame","faWhere",moT("fame",moPick(w,"faWhereF","faWhereM","faWhereU"))));
 moFinish(ch,items,houses,karakas,[{div:10,body:"Sun"},{div:10,body:fuLordOf(ch,10)}],steps);
 return {id:"fame",titleKey:"title",items:items};
}
/* ---------- registration ---------- */
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push(
 {id:"children",compute:secChildren},
 {id:"secondmarriage",compute:secSecondMarriage},
 {id:"divorce",compute:secDivorce},
 {id:"spousehealth",compute:secSpouseHealth},
 {id:"parentshealth",compute:secParentsHealth},
 {id:"property",compute:secProperty},
 {id:"vehicle",compute:secVehicle},
 {id:"debt",compute:secDebt},
 {id:"inheritance",compute:secInheritance},
 {id:"jobchange",compute:secJobChange},
 {id:"promotion",compute:secPromotion},
 {id:"jobloss",compute:secJobLoss},
 {id:"business",compute:secBusiness},
 {id:"accidents",compute:secAccidents},
 {id:"mentalpeace",compute:secMentalPeace},
 {id:"spiritual",compute:secSpiritual},
 {id:"fame",compute:secFame}
);
