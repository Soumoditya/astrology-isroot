/* Yearly and monthly horoscopes (Build 2026-11-17h).
   Varshaphal: the annual chart cast for the solar return, the moment
   nearest the coming birthday when the Sun's sidereal longitude
   equals the natal Sun's sidereal longitude. The Muntha is the
   progressed lagna, one sign forward per completed year of life.
   The year lord is the strongest of the weekday lord of the return,
   the Muntha lord and the annual lagna lord. Every area is weighed
   from the ANNUAL chart only. The natal dasha machinery is never
   run on the annual chart.
   Monthly: the chart cast for the Sun's ingress into its current
   sidereal sign, read the same way, plus the Moon's current transit
   house from the natal lagna as a short term line.
   All positions come from the site's own engine (Astronomy Engine
   plus Lahiri ayanamsa). If a search fails, the section returns no
   items, so it hides instead of showing a wrong chart. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_varshaphal={en:{
 title:"Year ahead (Varshaphal)",
 returnLabel:"Solar return",
 returnT:"The Sun comes back to its birth place on {date} at {time}. The annual lagna is {lagna}, lord {lord}, {strength} in the annual chart.",
 munthaLabel:"Muntha",
 munthaT:"The Muntha falls in {sign} this year, lord {lord}, {strength} in the annual chart in the {house} house. The Muntha shows where the main push of the year lies.",
 yearLordLabel:"Lord of the year",
 yearLordT:"{lord} is the lord of the year. It stands {strength} in the annual chart, in the {house} house, and it governs {area}.",
 healthLabel:"Health this year",
 wealthLabel:"Wealth this year",
 workLabel:"Work this year",
 relLabel:"Relationships this year",
 areaGood:"Good.",
 areaMixed:"Mixed.",
 areaDiff:"Difficult.",
 healthNote:"The body is read from the lagna and its lord, and from the sixth house.",
 wealthNote:"Money is read from the second house and its lord.",
 workNote:"Work is read from the tenth house and its lord.",
 relNote:"Relationships are read from the seventh house and its lord.",
 strStrong:"strong",
 strMixed:"neither strong nor weak",
 strWeak:"weak",
 areaSun:"authority and health",
 areaMoon:"mind and peace",
 areaMars:"courage and property",
 areaMercury:"speech and trade",
 areaJupiter:"wisdom and fortune",
 areaVenus:"love and comfort",
 areaSaturn:"work and patience",
 areaRahu:"ambition and sudden change",
 areaKetu:"insight and detachment"
},hi:{
 title:"आने वाला साल (वर्षफल)",
 returnLabel:"सूर्य की वापसी",
 returnT:"सूर्य अपने जन्म स्थान पर {date} को {time} बजे लौटता है। वार्षिक लग्न {lagna} है, स्वामी {lord}, वार्षिक कुंडली में {strength}।",
 munthaLabel:"मुंथा",
 munthaT:"इस साल मुंथा {sign} में है, स्वामी {lord}, वार्षिक कुंडली में {house} भाव में {strength}। मुंथा दिखाता है कि साल का मुख्य जोर कहाँ है।",
 yearLordLabel:"वर्ष का स्वामी",
 yearLordT:"{lord} इस साल का स्वामी है। वार्षिक कुंडली में यह {house} भाव में {strength} है, और यह {area} का स्वामी है।",
 healthLabel:"इस साल स्वास्थ्य",
 wealthLabel:"इस साल धन",
 workLabel:"इस साल काम",
 relLabel:"इस साल रिश्ते",
 areaGood:"अच्छा।",
 areaMixed:"मिला-जुला।",
 areaDiff:"कठिन।",
 healthNote:"शरीर लग्न और उसके स्वामी से, और छठे भाव से देखा जाता है।",
 wealthNote:"धन दूसरे भाव और उसके स्वामी से देखा जाता है।",
 workNote:"काम दसवें भाव और उसके स्वामी से देखा जाता है।",
 relNote:"रिश्ते सातवें भाव और उसके स्वामी से देखे जाते हैं।",
 strStrong:"बलवान",
 strMixed:"न बलवान, न कमजोर",
 strWeak:"कमजोर",
 areaSun:"अधिकार और स्वास्थ्य",
 areaMoon:"मन और शांति",
 areaMars:"साहस और संपत्ति",
 areaMercury:"वाणी और व्यापार",
 areaJupiter:"ज्ञान और भाग्य",
 areaVenus:"प्रेम और सुख",
 areaSaturn:"काम और धैर्य",
 areaRahu:"महत्वाकांक्षा और अचानक बदलाव",
 areaKetu:"अंतर्दृष्टि और वैराग्य"
},bn:{
 title:"আগামী বছর (বর্ষফল)",
 returnLabel:"সূর্যের প্রত্যাবর্তন",
 returnT:"সূর্য তার জন্মস্থানে ফিরে আসে {date}, {time}। বার্ষিক লগ্ন {lagna}, অধিপতি {lord}, বার্ষিক কুণ্ডলীতে {strength}।",
 munthaLabel:"মুন্থা",
 munthaT:"এই বছর মুন্থা {sign}-এ, অধিপতি {lord}, বার্ষিক কুণ্ডলীতে {house} ভাবে {strength}। মুন্থা দেখায় বছরের মূল জোর কোথায়।",
 yearLordLabel:"বছরের অধিপতি",
 yearLordT:"{lord} এই বছরের অধিপতি। বার্ষিক কুণ্ডলীতে এটি {house} ভাবে {strength}, এবং এটি {area}-এর অধিপতি।",
 healthLabel:"এই বছর স্বাস্থ্য",
 wealthLabel:"এই বছর ধন",
 workLabel:"এই বছর কাজ",
 relLabel:"এই বছর সম্পর্ক",
 areaGood:"ভালো।",
 areaMixed:"মিশ্র।",
 areaDiff:"কঠিন।",
 healthNote:"শরীর লগ্ন ও তার অধিপতি থেকে, এবং ষষ্ঠ ভাব থেকে দেখা হয়।",
 wealthNote:"ধন দ্বিতীয় ভাব ও তার অধিপতি থেকে দেখা হয়।",
 workNote:"কাজ দশম ভাব ও তার অধিপতি থেকে দেখা হয়।",
 relNote:"সম্পর্ক সপ্তম ভাব ও তার অধিপতি থেকে দেখা হয়।",
 strStrong:"বলবান",
 strMixed:"বলবানও নয়, দুর্বলও নয়",
 strWeak:"দুর্বল",
 areaSun:"কর্তৃত্ব ও স্বাস্থ্য",
 areaMoon:"মন ও শান্তি",
 areaMars:"সাহস ও সম্পত্তি",
 areaMercury:"বাক্য ও ব্যবসা",
 areaJupiter:"জ্ঞান ও ভাগ্য",
 areaVenus:"প্রেম ও সুখ",
 areaSaturn:"কাজ ও ধৈর্য",
 areaRahu:"উচ্চাকাঙ্ক্ষা ও হঠাৎ পরিবর্তন",
 areaKetu:"অন্তর্দৃষ্টি ও বৈরাগ্য"
}};
window.PSTR_monthly={en:{
 title:"This month",
 ingressLabel:"Sun's ingress",
 ingressT:"The Sun entered {sign} on {date} at {time}. The monthly lagna is {lagna}, lord {lord}, {strength} in the monthly chart.",
 workLabel:"Work this month",
 moneyLabel:"Money this month",
 healthLabel:"Health this month",
 relLabel:"Relationships this month",
 moonLabel:"Moon this week",
 moonT:"The Moon is now in {sign}, the {house} house from your lagna. {mood}",
 moodGood:"The next few days favour steady work and rest.",
 moodMixed:"The next few days are ordinary, neither helpful nor hard.",
 moodDiff:"The next few days need care and patience.",
 areaGood:"Good.",
 areaMixed:"Mixed.",
 areaDiff:"Difficult.",
 healthNote:"The body is read from the lagna and its lord, and from the sixth house.",
 moneyNote:"Money is read from the second house and its lord.",
 workNote:"Work is read from the tenth house and its lord.",
 relNote:"Relationships are read from the seventh house and its lord.",
 strStrong:"strong",
 strMixed:"neither strong nor weak",
 strWeak:"weak"
},hi:{
 title:"इस महीना",
 ingressLabel:"सूर्य का प्रवेश",
 ingressT:"सूर्य {sign} में {date} को {time} बजे आया। मासिक लग्न {lagna} है, स्वामी {lord}, मासिक कुंडली में {strength}।",
 workLabel:"इस महीने काम",
 moneyLabel:"इस महीने धन",
 healthLabel:"इस महीने स्वास्थ्य",
 relLabel:"इस महीने रिश्ते",
 moonLabel:"इस हफ्ते चंद्र",
 moonT:"चंद्र अभी {sign} में है, आपके लग्न से {house} भाव में। {mood}",
 moodGood:"आने वाले कुछ दिन स्थिर काम और आराम के लिए अच्छे हैं।",
 moodMixed:"आने वाले कुछ दिन साधारण हैं, न मददगार, न कठिन।",
 moodDiff:"आने वाले कुछ दिनों में सावधानी और धैर्य चाहिए।",
 areaGood:"अच्छा।",
 areaMixed:"मिला-जुला।",
 areaDiff:"कठिन।",
 healthNote:"शरीर लग्न और उसके स्वामी से, और छठे भाव से देखा जाता है।",
 moneyNote:"धन दूसरे भाव और उसके स्वामी से देखा जाता है।",
 workNote:"काम दसवें भाव और उसके स्वामी से देखा जाता है।",
 relNote:"रिश्ते सातवें भाव और उसके स्वामी से देखे जाते हैं।",
 strStrong:"बलवान",
 strMixed:"न बलवान, न कमजोर",
 strWeak:"कमजोर"
},bn:{
 title:"এই মাস",
 ingressLabel:"সূর্যের প্রবেশ",
 ingressT:"সূর্য {sign}-এ প্রবেশ করেছে {date}, {time}। মাসিক লগ্ন {lagna}, অধিপতি {lord}, মাসিক কুণ্ডলীতে {strength}।",
 workLabel:"এই মাসে কাজ",
 moneyLabel:"এই মাসে ধন",
 healthLabel:"এই মাসে স্বাস্থ্য",
 relLabel:"এই মাসে সম্পর্ক",
 moonLabel:"এই সপ্তাহে চন্দ্র",
 moonT:"চন্দ্র এখন {sign}-এ আছে, আপনার লগ্ন থেকে {house} ভাবে। {mood}",
 moodGood:"আগামী কয়েক দিন স্থির কাজ ও বিশ্রামের জন্য ভালো।",
 moodMixed:"আগামী কয়েক দিন সাধারণ, না সহায়ক, না কঠিন।",
 moodDiff:"আগামী কয়েক দিনে সাবধানতা ও ধৈর্য দরকার।",
 areaGood:"ভালো।",
 areaMixed:"মিশ্র।",
 areaDiff:"কঠিন।",
 healthNote:"শরীর লগ্ন ও তার অধিপতি থেকে, এবং ষষ্ঠ ভাব থেকে দেখা হয়।",
 moneyNote:"ধন দ্বিতীয় ভাব ও তার অধিপতি থেকে দেখা হয়।",
 workNote:"কাজ দশম ভাব ও তার অধিপতি থেকে দেখা হয়।",
 relNote:"সম্পর্ক সপ্তম ভাব ও তার অধিপতি থেকে দেখা হয়।",
 strStrong:"বলবান",
 strMixed:"বলবানও নয়, দুর্বলও নয়",
 strWeak:"দুর্বল"
}};
/* ---------- helpers (yr prefix, so nothing here collides) ---------- */
function yrTbl(tbl){
 if(!tbl)return null;
 return tbl[(typeof lang!=="undefined"?lang:"en")]||tbl.en;
}
function yrT(tbl,k){
 const d=yrTbl(tbl);
 if(d&&d[k]!=null)return d[k];
 return (tbl.en&&tbl.en[k]!=null)?tbl.en[k]:k;
}
function yrFill(s,vars){
 let o=s;
 for(const k in vars){
  let v=String(vars[k]);
  if((typeof lang!=="undefined")&&lang==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
  o=o.split("{"+k+"}").join(v);
 }
 return o;
}
/* Ordinal in the current language: "11th" / "11वें" / "১১তম". */
function yrOrd(n){
 if((typeof lang!=="undefined")&&lang==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if((typeof lang!=="undefined")&&lang==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";
}
function yrOrdEn(n){var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";}
/* Format a UTC moment in the birthplace local time, using ch.tzoff.
   The shifted date is formatted as UTC, so the result never depends
   on the device timezone. */
function yrShifted(d,tzoff){return new Date(d.getTime()+(tzoff||0)*3600000);}
function yrLocale(){return (typeof lang!=="undefined")&&lang==="hi"?"hi-IN":(typeof lang!=="undefined")&&lang==="bn"?"bn-IN":"en-IN";}
function yrDateStr(d,tzoff){
 try{return new Intl.DateTimeFormat(yrLocale(),{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(yrShifted(d,tzoff));}catch(e){return d.toDateString();}
}
function yrTimeStr(d,tzoff){
 try{return new Intl.DateTimeFormat(yrLocale(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(yrShifted(d,tzoff));}catch(e){return d.toTimeString().slice(0,5);}
}
function yrWeekday(d,tzoff){
 try{return new Intl.DateTimeFormat(yrLocale(),{weekday:"long",timeZone:"UTC"}).format(yrShifted(d,tzoff));}catch(e){return "";}
}
function yrHouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
/* Dignity points for an area weighing: exalted or own sign is best,
   debilitated is worst. */
function yrDigPoints(dignity){
 if(dignity==="Exalted"||dignity==="Own sign"||dignity==="Moolatrikona")return 2;
 if(dignity==="Friend's sign")return 1;
 if(dignity==="Enemy's sign")return -1;
 if(dignity==="Debilitated")return -2;
 return 0;
}
function yrHouseAdj(house){
 if([1,4,5,7,9,10].indexOf(house)>=0)return 1;
 if([6,8,12].indexOf(house)>=0)return -1;
 return 0;
}
/* Lord strength for a named lord in a chart: dignity (0 to 5),
   kendra or trikona house (+2), dusthana house (-2), combust (-2),
   retrograde (-1). Strong is 5 or more, weak is 1 or less. */
function yrLordScore(chart,body){
 const p=fuPl(chart,body);
 if(!p)return {score:0,planet:null};
 let s=0;
 const d=p.dignity;
 if(d==="Exalted")s+=5;
 else if(d==="Own sign"||d==="Moolatrikona")s+=4;
 else if(d==="Friend's sign")s+=3;
 else if(d==="Neutral sign"||d==="No sign lordship")s+=2;
 else if(d==="Enemy's sign")s+=1;
 else if(d==="Debilitated")s+=0;
 if([1,4,5,7,9,10].indexOf(p.house)>=0)s+=2;
 else if([6,8,12].indexOf(p.house)>=0)s-=2;
 if(p.combust)s-=2;
 if(p.retro)s-=1;
 return {score:s,planet:p};
}
function yrStrengthKey(score){return score>=5?"strStrong":score<=1?"strWeak":"strMixed";}
function yrLordLine(chart,body){
 const r=yrLordScore(chart,body);
 const p=r.planet;
 if(!p)return body+" is not in the chart.";
 return body+" is in "+SIGNS[p.sign]+" "+fmtDeg(p.sid)+", "+p.dignity+", in the "+yrOrdEn(p.house)+" house"+(p.retro?", retrograde":"")+(p.combust?", combust":"")+", strength score "+r.score+".";
}
/* Weigh one life area in a chart: the house lord (dignity, house,
   combustion), the planets sitting in the house, and Jupiter and
   Saturn aspecting the house. Good needs +2 or more, difficult
   needs -2 or less, the rest is mixed. */
function yrArea(chart,house){
 const reasons=[];
 let score=0;
 const lord=fuLordOf(chart,house);
 const lp=fuPl(chart,lord);
 if(lp){
  score+=yrDigPoints(lp.dignity);
  score+=yrHouseAdj(lp.house);
  if(lp.combust)score-=1;
  reasons.push("The "+yrOrdEn(house)+" house lord "+lord+" is in "+SIGNS[lp.sign]+" "+fmtDeg(lp.sid)+", "+lp.dignity+", in the "+yrOrdEn(lp.house)+" house"+(lp.retro?", retrograde":"")+(lp.combust?", combust":"")+".");
 }else{
  reasons.push("The "+yrOrdEn(house)+" house lord "+lord+" is not in the chart.");
 }
 const occ=chart.planets.filter(function(p){return p.house===house;});
 if(occ.length){
  occ.forEach(function(p){
   const ben=["Jupiter","Venus","Mercury","Moon"].indexOf(p.body)>=0;
   score+=ben?1:-1;
   reasons.push(p.body+" sits in the "+yrOrdEn(house)+" house, in "+SIGNS[p.sign]+" "+fmtDeg(p.sid)+", "+p.dignity+(p.retro?", retrograde":"")+(p.combust?", combust":"")+".");
  });
 }else{
  reasons.push("The "+yrOrdEn(house)+" house is empty.");
 }
 let asps=[];
 try{asps=fuAspectorsOfHouse(chart,house);}catch(e){asps=[];}
 asps.forEach(function(a){
  if(a.kind!=="aspect")return;
  if(a.body==="Jupiter"){score+=1;reasons.push("Jupiter aspects the "+yrOrdEn(house)+" house.");}
  if(a.body==="Saturn"){score-=1;reasons.push("Saturn aspects the "+yrOrdEn(house)+" house.");}
 });
 const verdict=score>=2?"good":score<=-2?"difficult":"mixed";
 reasons.push("Weighing: score "+(score>=0?"+":"")+score+". Good needs +2 or more, difficult -2 or less.");
 return {score:score,verdict:verdict,reasons:reasons};
}
function yrAreaItem(chart,house,labelKey,noteKey,tbl){
 const r=yrArea(chart,house);
 const vKey=r.verdict==="good"?"areaGood":r.verdict==="difficult"?"areaDiff":"areaMixed";
 return {label:yrT(tbl,labelKey),text:yrT(tbl,vKey)+" "+yrT(tbl,noteKey),reasons:r.reasons};
}
/* ---------- solar return search ---------- */
function yrBirthParts(ch){
 const parts=(ch.dob||"").split("-");
 if(parts.length===3&&+parts[0]>1900)return {y:+parts[0],m:+parts[1],d:+parts[2]};
 if(ch.birthDate){const b=new Date(ch.birthDate);return {y:b.getUTCFullYear(),m:b.getUTCMonth()+1,d:b.getUTCDate()};}
 return null;
}
/* The moment nearest the coming birthday when the Sun's sidereal
   longitude equals the natal Sun's. Scans hourly over two days
   either side of the coming birthday at 00:00 local, then bisects
   to the minute. Returns a Date, or null when no crossing is found. */
function yrSolarReturn(ch){
 const natalSun=fuPl(ch,"Sun");
 if(!natalSun)return null;
 const bp=yrBirthParts(ch);
 if(!bp)return null;
 const tz=ch.tzoff||0;
 const nowLocal=new Date(Date.now()+tz*3600000);
 const todayLocal=Date.UTC(nowLocal.getUTCFullYear(),nowLocal.getUTCMonth(),nowLocal.getUTCDate());
 let by=nowLocal.getUTCFullYear();
 if(Date.UTC(by,bp.m-1,bp.d)<todayLocal)by+=1;
 const startMs=Date.UTC(by,bp.m-1,bp.d,0,0)-tz*3600000;
 const step=3600000;
 let prevT=startMs-48*step, prevD=null;
 try{prevD=norm180(sidLon("Sun",new Date(prevT))-natalSun.sid);}catch(e){return null;}
 for(let t=startMs-47*step;t<=startMs+48*step;t+=step){
  let d;
  try{d=norm180(sidLon("Sun",new Date(t))-natalSun.sid);}catch(e){return null;}
  if((prevD<0&&d>=0)||(prevD>0&&d<=0)){
   let lo=prevT, hi=t, loD=prevD;
   for(let i=0;i<60;i++){
    const mid=(lo+hi)/2;
    let md;
    try{md=norm180(sidLon("Sun",new Date(mid))-natalSun.sid);}catch(e){return null;}
    if((loD<0&&md<0)||(loD>0&&md>0)){lo=mid;loD=md;}else{hi=mid;}
   }
   return new Date((lo+hi)/2);
  }
  prevT=t; prevD=d;
 }
 return null;
}
/* ---------- Sun ingress search (monthly chart) ---------- */
/* The moment the Sun crossed into its current sidereal sign. Scans
   backwards from now, hourly, then bisects to the minute. */
function yrSunIngress(){
 const now=new Date();
 let curSign=null;
 try{curSign=Math.floor(sidLon("Sun",now)/30);}catch(e){return null;}
 const step=3600000;
 let prevT=now.getTime();
 for(let t=now.getTime()-step;t>=now.getTime()-40*24*step;t-=step){
  let s;
  try{s=Math.floor(sidLon("Sun",new Date(t))/30);}catch(e){return null;}
  if(s!==curSign){
   let lo=t, hi=prevT;
   for(let i=0;i<60;i++){
    const mid=(lo+hi)/2;
    let ms;
    try{ms=Math.floor(sidLon("Sun",new Date(mid))/30);}catch(e){return null;}
    if(ms===curSign)hi=mid; else lo=mid;
   }
   return {moment:new Date((lo+hi)/2),sign:curSign};
  }
  prevT=t;
 }
 return null;
}
/* ---------- Varshaphal ---------- */
const YR_WEEKDAY_LORDS=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
function computeVarshaphal(ch){
 if(!ch||ch.lat==null||ch.lon==null)return {id:"varshaphal",titleKey:"title",items:[]};
 const tbl=window.PSTR_varshaphal;
 let ret=null;
 try{ret=yrSolarReturn(ch);}catch(e){ret=null;}
 if(!ret)return {id:"varshaphal",titleKey:"title",items:[]};
 let annual=null;
 try{annual=computeChart({utcDate:ret,lat:ch.lat,lon:ch.lon,unknown:false});}catch(e){annual=null;}
 if(!annual||!annual.planets)return {id:"varshaphal",titleKey:"title",items:[]};
 const tz=ch.tzoff||0;
 const bp=yrBirthParts(ch);
 const retLocal=yrShifted(ret,tz);
 const retYear=retLocal.getUTCFullYear();
 const completedYears=bp?retYear-bp.y:0;
 const munthaSign=(ch.lagnaSign+completedYears)%12;
 const munthaLord=LORDS[munthaSign];
 const annualLagna=annual.lagnaSign;
 const annualLord=LORDS[annualLagna];
 const weekdayLord=YR_WEEKDAY_LORDS[retLocal.getUTCDay()];
 const items=[];
 /* (a) The return itself, and the annual lagna. */
 const lagnaScore=yrLordScore(annual,annualLord);
 const annualSun=fuPl(annual,"Sun");
 const retReasons=[
  "Solar return: "+yrDateStr(ret,tz)+", "+yrTimeStr(ret,tz)+" local ("+ch.place+").",
  "The natal Sun is at "+fmtDeg(fuPl(ch,"Sun").sid)+" sidereal; at the return the Sun is at "+fmtDeg(annualSun.sid)+" sidereal, in "+SIGNS[annualSun.sign]+".",
  "Annual lagna is "+SIGNS[annualLagna]+", lord "+annualLord+". "+yrLordLine(annual,annualLord)
 ];
 items.push({label:yrT(tbl,"returnLabel"),
  text:yrFill(yrT(tbl,"returnT"),{date:yrDateStr(ret,tz),time:yrTimeStr(ret,tz),lagna:signName(annualLagna),lord:planetName(annualLord),strength:yrT(tbl,yrStrengthKey(lagnaScore.score))}),
  reasons:retReasons});
 /* (b) Muntha. */
 const munthaScore=yrLordScore(annual,munthaLord);
 const munthaHouse=yrHouseFrom(munthaSign,annualLagna);
 items.push({label:yrT(tbl,"munthaLabel"),
  text:yrFill(yrT(tbl,"munthaT"),{sign:signName(munthaSign),lord:planetName(munthaLord),strength:yrT(tbl,yrStrengthKey(munthaScore.score)),house:yrOrd(munthaHouse)}),
  reasons:[
   "Completed years of life at the return: "+completedYears+". Muntha sign = natal lagna "+SIGNS[ch.lagnaSign]+" advanced "+completedYears+" signs = "+SIGNS[munthaSign]+".",
   "Muntha lord "+munthaLord+". "+yrLordLine(annual,munthaLord),
   "The Muntha falls in the "+yrOrdEn(munthaHouse)+" house of the annual chart."
  ]});
 /* (c) Year lord: strongest of the weekday lord, the Muntha lord
    and the annual lagna lord. */
 const cands=[
  {role:"weekday lord of the return ("+yrWeekday(ret,tz)+")",body:weekdayLord},
  {role:"Muntha lord",body:munthaLord},
  {role:"annual lagna lord",body:annualLord}
 ];
 let winner=null;
 cands.forEach(function(c){
  c.score=yrLordScore(annual,c.body).score;
  if(!winner||c.score>winner.score)winner=c;
 });
 const winPlanet=fuPl(annual,winner.body);
 const winHouse=winPlanet?winPlanet.house:null;
 items.push({label:yrT(tbl,"yearLordLabel"),
  text:yrFill(yrT(tbl,"yearLordT"),{lord:planetName(winner.body),strength:yrT(tbl,yrStrengthKey(winner.score)),house:winHouse!=null?yrOrd(winHouse):"",area:yrT(tbl,"area"+winner.body)}),
  reasons:cands.map(function(c){return c.body+" ("+c.role+"), strength score "+c.score+". "+yrLordLine(annual,c.body);})
   .concat(["The strongest of the three is "+winner.body+", so it is the lord of the year."])});
 /* (d) One item per area, from the annual chart only. */
 items.push(yrAreaItem(annual,1,"healthLabel","healthNote",tbl));
 items.push(yrAreaItem(annual,2,"wealthLabel","wealthNote",tbl));
 items.push(yrAreaItem(annual,10,"workLabel","workNote",tbl));
 items.push(yrAreaItem(annual,7,"relLabel","relNote",tbl));
 /* Health reads the sixth house too, so its occupants are stated. */
 const sixth=annual.planets.filter(function(p){return p.house===6;});
 const healthItem=items[items.length-4];
 if(sixth.length){
  healthItem.reasons.push("In the sixth house of the annual chart: "+sixth.map(function(p){return p.body+" in "+SIGNS[p.sign]+" "+fmtDeg(p.sid)+", "+p.dignity;}).join("; ")+".");
 }else{
  healthItem.reasons.push("The sixth house of the annual chart is empty.");
 }
 return {id:"varshaphal",titleKey:"title",items:items};
}
/* ---------- Monthly ---------- */
function computeMonthly(ch){
 if(!ch||ch.lat==null||ch.lon==null)return {id:"monthly",titleKey:"title",items:[]};
 const tbl=window.PSTR_monthly;
 let ing=null;
 try{ing=yrSunIngress();}catch(e){ing=null;}
 if(!ing)return {id:"monthly",titleKey:"title",items:[]};
 let monthly=null;
 try{monthly=computeChart({utcDate:ing.moment,lat:ch.lat,lon:ch.lon,unknown:false});}catch(e){monthly=null;}
 if(!monthly||!monthly.planets)return {id:"monthly",titleKey:"title",items:[]};
 const tz=ch.tzoff||0;
 const items=[];
 /* (a) The ingress, and the monthly lagna. */
 const mLagna=monthly.lagnaSign;
 const mLord=LORDS[mLagna];
 const mScore=yrLordScore(monthly,mLord);
 const mSun=fuPl(monthly,"Sun");
 items.push({label:yrT(tbl,"ingressLabel"),
  text:yrFill(yrT(tbl,"ingressT"),{sign:signName(ing.sign),date:yrDateStr(ing.moment,tz),time:yrTimeStr(ing.moment,tz),lagna:signName(mLagna),lord:planetName(mLord),strength:yrT(tbl,yrStrengthKey(mScore.score))}),
  reasons:[
   "Sun ingress: "+yrDateStr(ing.moment,tz)+", "+yrTimeStr(ing.moment,tz)+" local ("+ch.place+"). The Sun entered "+SIGNS[ing.sign]+" at "+fmtDeg(mSun.sid)+" sidereal.",
   "Monthly lagna is "+SIGNS[mLagna]+", lord "+mLord+". "+yrLordLine(monthly,mLord)
  ]});
 /* (b) One item per area, from the monthly chart. */
 items.push(yrAreaItem(monthly,10,"workLabel","workNote",tbl));
 items.push(yrAreaItem(monthly,2,"moneyLabel","moneyNote",tbl));
 items.push(yrAreaItem(monthly,1,"healthLabel","healthNote",tbl));
 items.push(yrAreaItem(monthly,7,"relLabel","relNote",tbl));
 /* (c) The Moon now, from the natal lagna: a short term line. */
 let moonSid=null;
 try{moonSid=sidLon("Moon",new Date());}catch(e){moonSid=null;}
 if(moonSid!=null){
  const moonSign=Math.floor(moonSid/30);
  const moonHouse=yrHouseFrom(moonSign,ch.lagnaSign);
  const moodKey=[1,4,5,7,9,10].indexOf(moonHouse)>=0?"moodGood":[6,8,12].indexOf(moonHouse)>=0?"moodDiff":"moodMixed";
  items.push({label:yrT(tbl,"moonLabel"),
   text:yrFill(yrT(tbl,"moonT"),{sign:signName(moonSign),house:yrOrd(moonHouse),mood:yrT(tbl,moodKey)}),
   reasons:[
    "The Moon is now at "+fmtDeg(moonSid)+" sidereal, in "+SIGNS[moonSign]+".",
    "From the natal lagna "+SIGNS[ch.lagnaSign]+" that is the "+yrOrdEn(moonHouse)+" house. Kendra and trikona houses are favourable, dusthana houses (6, 8, 12) are difficult, the rest are mixed.",
    "The Moon changes house about every two and a half days, so this line is for the next few days only."
   ]});
 }
 return {id:"monthly",titleKey:"title",items:items};
}
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push({id:"varshaphal",compute:computeVarshaphal});
window.PRED_SECTIONS.push({id:"monthly",compute:computeMonthly});
