/* predict-extra2.js: Lal Kitab, KP system, lucky numbers/colours/days,
   favourable directions, and sunrise/sunset/moonrise/moonset.
   Loads AFTER app-16g.js, predict-16m.js and predict-all.js.
   Every value comes from computeChart, geoLon, ayanamsa, the dasha
   helpers, or Astronomy Engine. No em dashes anywhere in this file.
   User-facing strings are in en, hi and bn. */
"use strict";
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
/* ---------- shared string helpers ---------- */
function exT(id,k){
 const tbl=window["PSTR_"+id]; if(!tbl)return k;
 const d=tbl[(typeof lang!=="undefined"?lang:"en")]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function exFill(s,vars){
 let o=s==null?"":String(s);
 for(const k in vars){
  let v=String(vars[k]);
  if((typeof lang!=="undefined"?lang:"en")==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
  o=o.split("{"+k+"}").join(v);
 }
 return o;
}
function exOrd(n){
 const lg=(typeof lang!=="undefined"?lang:"en");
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
function exLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function exHousesOf(ch,body){
 const out=[];
 for(let h=1;h<=12;h++)if(exLordOf(ch,h)===body)out.push(h);
 return out;
}
function exList(items){
 if(!items.length)return "";
 if(items.length===1)return items[0];
 return items.slice(0,-1).join(", ")+" "+exT("lalkitab","andWord")+" "+items[items.length-1];
}
/* Weekday and direction names are localised here, not by Intl, so the
   same words appear in all three languages of the string tables. */
const EX_WEEKDAY={en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
 hi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],
 bn:["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"]};
const EX_DIRKEY={Sun:"dirEast",Venus:"dirSE",Mars:"dirSouth",Rahu:"dirSW",Saturn:"dirWest",Moon:"dirNW",Mercury:"dirNorth",Jupiter:"dirNE"};
const EX_PLANET_NUM={Sun:1,Moon:2,Mars:9,Mercury:5,Jupiter:3,Venus:6,Saturn:8,Rahu:4,Ketu:7};
const EX_PLANET_COLOUR_KEY={Sun:"colCopper",Moon:"colWhite",Mars:"colRed",Mercury:"colGreen",Jupiter:"colYellow",Venus:"colWhite",Saturn:"colBlack",Rahu:"colSmoky",Ketu:"colMixed"};
const EX_PLANET_WEEKDAY={Sun:0,Moon:1,Mars:2,Mercury:3,Jupiter:4,Venus:5,Saturn:6};
function exWeekdayName(body){
 const lg=(typeof lang!=="undefined"?lang:"en");
 return (EX_WEEKDAY[lg]||EX_WEEKDAY.en)[EX_PLANET_WEEKDAY[body]];
}

/* ================================================================
   1. LAL KITAB
   Pakka ghar table: Sun 1, Moon 4, Mars 3 and 8, Mercury 7,
   Jupiter 2, 5, 9 and 11, Venus 7, Saturn 8 and 10, Rahu 12, Ketu 6.
   Jupiter is given several pakka houses in the book; this table
   uses 2, 5, 9 and 11, the form printed in most Lal Kitab tables.
   Blind chart (Andha Tewa): two or more mutually enemy planets
   together in the 10th house, or the 10th house entirely empty.
   Sleeping planet (Soya Graha): a planet that aspects no occupied
   house, unless it sits in its pakka ghar, its own sign, or its
   sign of exaltation. Sight used here is the standard graha
   drishti: every planet looks at the 7th house from itself; Mars
   also the 4th and 8th; Jupiter also the 5th and 9th; Saturn also
   the 3rd and 10th; Rahu and Ketu also the 5th and 9th. This is a
   simplification, stated as such: the full Lal Kitab drishti table
   varies by house, and is not used here.
   Rin (debts): the nine classical conditions, each checked by the
   exact planet placements the book gives. A debt whose condition
   is not met is never listed.
   ================================================================ */
const LK_PAKKA={Sun:[1],Moon:[4],Mars:[3,8],Mercury:[7],Jupiter:[2,5,9,11],Venus:[7],Saturn:[8,10],Rahu:[12],Ketu:[6]};
const LK_ENEMY={Sun:["Venus","Saturn","Rahu"],Moon:["Rahu","Ketu"],Mars:["Mercury","Ketu"],Mercury:["Moon"],Jupiter:["Mercury","Venus"],Venus:["Sun","Moon"],Saturn:["Sun","Moon","Mars"],Rahu:["Sun","Moon","Mars"],Ketu:["Moon","Mars"]};
const LK_SIGHT={Sun:[7],Moon:[7],Mars:[4,7,8],Mercury:[7],Jupiter:[5,7,9],Venus:[7],Saturn:[3,7,10],Rahu:[5,7,9],Ketu:[5,7,9]};
/* Houses a sleeping planet sits in, and the planet whose remedy
   wakes that house, from the Lal Kitab dormant-house table. */
const LK_WAKE={1:"Mars",2:"Moon",3:"Mercury",4:"Moon",5:"Sun",6:"Rahu",7:"Venus",8:"Moon",9:"Jupiter",10:"Saturn",11:"Jupiter",12:"Ketu"};
const LK_DAAN={Sun:"daanSun",Moon:"daanMoon",Mars:"daanMars",Mercury:"daanMercury",Jupiter:"daanJupiter",Venus:"daanVenus",Saturn:"daanSaturn",Rahu:"daanRahu",Ketu:"daanKetu"};
function lkHouseHas(ch,h){return ch.planets.some(function(p){return p.house===h;});}
function lkRinRules(ch){
 const inH=function(body,h){const p=exPl(ch,body);return p&&p.house===h;};
 const anyIn=function(bodies,houses){return bodies.some(function(b){return houses.some(function(h){return inH(b,h);});});};
 return [
  {id:"pitra",planet:"Jupiter",met:anyIn(["Rahu","Venus","Mercury"],[2,5,9,12])},
  {id:"swa",planet:"Sun",met:anyIn(["Venus","Rahu","Ketu","Saturn"],[5])},
  {id:"matri",planet:"Moon",met:inH("Ketu",4)},
  {id:"stri",planet:"Venus",met:anyIn(["Sun","Rahu","Moon"],[2,7])},
  {id:"bhratri",planet:"Mars",met:anyIn(["Ketu","Mercury"],[1,8])},
  {id:"beti",planet:"Mercury",met:inH("Moon",3)||inH("Moon",6)},
  {id:"nirdaya",planet:"Saturn",met:anyIn(["Sun","Mars","Moon"],[10,11])},
  {id:"rahuRin",planet:"Rahu",met:anyIn(["Sun","Venus","Mars"],[12])},
  {id:"kudarati",planet:"Ketu",met:inH("Moon",6)||inH("Mars",6)}
 ];
}
function secLalKitab(ch){
 if(!ch||ch.unknown)return {titleKey:"lalkitabTitle",items:[]};
 const items=[];
 /* Pakka ghar: every planet, its permanent house, and whether it
    sits in it. */
 const inPakka=[], outPakka=[];
 const pakkaReasons=[];
 for(const p of ch.planets){
  const pk=LK_PAKKA[p.body]||[];
  const hit=pk.indexOf(p.house)>=0;
  (hit?inPakka:outPakka).push(p);
  pakkaReasons.push(exFill(exT("lalkitab",hit?"pkInT":"pkOutT"),{planet:planetName(p.body),house:exOrd(p.house),pk:pk.map(exOrd).join(", ")}));
 }
 items.push({label:exT("lalkitab","pkLabel"),
  text:exFill(exT("lalkitab","pkText"),{inn:inPakka.map(function(p){return planetName(p.body);}).join(", ")||exT("lalkitab","noneWord"),out:outPakka.map(function(p){return planetName(p.body);}).join(", ")||exT("lalkitab","noneWord")}),
  reasons:pakkaReasons});
 /* Sleeping planets. */
 const sleeping=[], awake=[];
 const sleepReasons=[];
 for(const p of ch.planets){
  const pk=LK_PAKKA[p.body]||[];
  const inPk=pk.indexOf(p.house)>=0;
  const own=p.dignity==="Own sign", ex=p.exalted;
  const sights=(LK_SIGHT[p.body]||[7]).map(function(o){return ((p.house+o-2)%12)+1;});
  const seen=sights.some(function(h){return lkHouseHas(ch,h);});
  const isSleep=!inPk&&!own&&!ex&&!seen;
  (isSleep?sleeping:awake).push(p);
  sleepReasons.push(exFill(exT("lalkitab",isSleep?"sleepT":"awakeT"),{planet:planetName(p.body),house:exOrd(p.house),sights:sights.map(exOrd).join(", "),why:isSleep?exT("lalkitab","sleepWhy"):((inPk?exT("lalkitab","awakePk"):own?exT("lalkitab","awakeOwn"):ex?exT("lalkitab","awakeEx"):exT("lalkitab","awakeSeen")))}));
 }
 if(sleeping.length){
  const wakeLines=sleeping.map(function(p){
   return exFill(exT("lalkitab","wakeT"),{planet:planetName(p.body),wake:planetName(LK_WAKE[p.house]),daan:exT("lalkitab",LK_DAAN[p.body])});
  });
  items.push({label:exT("lalkitab","sleepLabel"),
   text:exFill(exT("lalkitab","sleepText"),{planets:sleeping.map(function(p){return planetName(p.body);}).join(", "),wake:wakeLines.join(" ")}),
   reasons:sleepReasons});
 }else{
  items.push({label:exT("lalkitab","sleepLabel"),
   text:exT("lalkitab","sleepNoneT"),
   reasons:sleepReasons});
 }
 /* Blind chart (Andha Tewa). */
 const tenth=ch.planets.filter(function(p){return p.house===10;}).map(function(p){return p.body;});
 let blind=false, blindWhy="";
 if(!tenth.length){blind=true;blindWhy=exT("lalkitab","blindEmpty");}
 else{
  const pairs=[];
  for(let i=0;i<tenth.length;i++)for(let j=i+1;j<tenth.length;j++){
   const a=tenth[i],b=tenth[j];
   if((LK_ENEMY[a]||[]).indexOf(b)>=0&&(LK_ENEMY[b]||[]).indexOf(a)>=0)pairs.push(a+" "+exT("lalkitab","andWord")+" "+b);
  }
  if(pairs.length){blind=true;blindWhy=exFill(exT("lalkitab","blindPairT"),{pairs:pairs.join(", ")});}
 }
 const rin=lkRinRules(ch).filter(function(r){return r.met;});
 const blindReasons=[
  exFill(exT("lalkitab","blindHousesT"),{planets:tenth.length?tenth.map(planetName).join(", "):exT("lalkitab","noneWord")}),
  exFill(exT("lalkitab","blindRuleT"),{rule:exT("lalkitab","blindRule")}),
  exT("lalkitab","rinCheckedT")
 ];
 if(blind){
  items.push({label:exT("lalkitab","blindLabel"),
   text:exFill(exT("lalkitab","blindText"),{why:blindWhy,remedy:exT("lalkitab","blindRemedy")}),
   reasons:blindReasons});
 }else{
  items.push({label:exT("lalkitab","blindLabel"),
   text:exFill(exT("lalkitab","blindNoneT"),{planets:tenth.map(planetName).join(", ")}),
   reasons:blindReasons});
 }
 /* Rin: only debts whose condition is met are listed. */
 for(const r of rin){
  items.push({label:exT("lalkitab","rin_"+r.id),
   text:exFill(exT("lalkitab","rinText"),{planet:planetName(r.planet),remedy:exT("lalkitab","rinRemedy_"+r.id)}),
   reasons:[exFill(exT("lalkitab","rinWhyT"),{planet:planetName(r.planet),cond:exT("lalkitab","rinCond_"+r.id)})]});
 }
 return {titleKey:"lalkitabTitle",items:items};
}
window.PSTR_lalkitab={en:{
 lalkitabTitle:"Lal Kitab",
 andWord:"and",noneWord:"none",
 pkLabel:"Permanent houses (pakka ghar)",
 pkText:"In their pakka ghar: {inn}. Not in their pakka ghar: {out}. A planet in its pakka ghar gives steady results.",
 pkInT:"{planet} is in the {house} house, which is its pakka ghar ({pk}).",
 pkOutT:"{planet} is in the {house} house. Its pakka ghar is {pk}.",
 sleepLabel:"Sleeping planets (soya graha)",
 sleepText:"Sleeping: {planets}. A sleeping planet holds its results back until it is woken. {wake}",
 sleepNoneT:"No planet is sleeping in this chart. Every planet either sits in its pakka ghar, its own sign, or its exaltation, or looks at an occupied house.",
 sleepT:"{planet} sits in the {house} house and looks at the {sights} house, which is empty, so it is sleeping. {why}",
 awakeT:"{planet} sits in the {house} house and is awake. {why}",
 sleepWhy:"Nothing it looks at holds a planet.",
 awakePk:"It sits in its pakka ghar, so it is always awake.",
 awakeOwn:"It sits in its own sign, so it is always awake.",
 awakeEx:"It sits in its sign of exaltation, so it is always awake.",
 awakeSeen:"It looks at an occupied house, so it is awake.",
 wakeT:"Wake {planet} with the remedy of {wake}: {daan}.",
 daanSun:"offer water in a copper vessel to the rising Sun, and give wheat and jaggery on Sunday",
 daanMoon:"give rice and milk on Monday",
 daanMars:"give red lentils on Tuesday",
 daanMercury:"give green gram on Wednesday",
 daanJupiter:"give turmeric and chickpeas on Thursday",
 daanVenus:"give white clothes and sugar on Friday",
 daanSaturn:"give black sesame and iron on Saturday",
 daanRahu:"give coconut on Saturday",
 daanKetu:"give sesame on Tuesday",
 blindLabel:"Blind chart (Andha Tewa)",
 blindText:"This is a blind chart. {why} {remedy}",
 blindRemedy:"The Lal Kitab remedy is to feed ten blind people.",
 blindNoneT:"This is not a blind chart. The 10th house holds {planets}, and they are not a pair of mutual enemies.",
 blindHousesT:"The 10th house holds: {planets}.",
 blindRuleT:"Rule used: {rule}",
 blindRule:"two or more mutually enemy planets together in the 10th house, or the 10th house entirely empty.",
 blindEmpty:"The 10th house is entirely empty.",
 blindPairT:"{pairs} sit together in the 10th house as mutual enemies.",
 rinCheckedT:"All nine Lal Kitab debts were checked. In this chart none of the nine conditions is met, so no debt is listed.",
 rinText:"{planet} carries this debt. {remedy}",
 rinWhyT:"{planet} is the debt planet. Condition met: {cond}.",
 rin_pitra:"Debt of the ancestors (Pitra Rin)",rinCond_pitra:"Rahu, Venus or Mercury sits in the 2nd, 5th, 9th or 12th house.",
 rinRemedy_pitra:"Collect an equal amount of money from all blood relatives and donate it all on one day in a temple.",
 rin_swa:"Debt of the self (Swa Rin)",rinCond_swa:"Venus, Rahu, Ketu or Saturn sits in the 5th house.",
 rinRemedy_swa:"Collect an equal amount of money from all blood relatives and hold a homa in a temple.",
 rin_matri:"Debt of the mother (Matri Rin)",rinCond_matri:"Ketu sits in the 4th house.",
 rinRemedy_matri:"Collect an equal amount of silver from all blood relatives and put it in a flowing river.",
 rin_stri:"Debt to women (Stri Rin)",rinCond_stri:"Sun, Rahu or Moon sits in the 2nd or 7th house.",
 rinRemedy_stri:"Collect equal money from all blood relatives and feed one hundred cows on one day.",
 rin_bhratri:"Debt to relatives (Bhratri Rin)",rinCond_bhratri:"Ketu or Mercury sits in the 1st or 8th house.",
 rinRemedy_bhratri:"Collect an equal amount of money from all blood relatives and give it to a relative in need on one day.",
 rin_beti:"Debt to daughters (Beti Rin)",rinCond_beti:"Moon sits in the 3rd or 6th house.",
 rinRemedy_beti:"Collect an equal amount of money from all blood relatives and give it for the marriage of a daughter of the family.",
 rin_nirdaya:"Debt of cruelty (Nirdaya Rin)",rinCond_nirdaya:"Sun, Mars or Moon sits in the 10th or 11th house.",
 rinRemedy_nirdaya:"Feed one hundred labourers on one day, with equal contribution from all blood relatives.",
 rin_rahuRin:"Debt of the unborn (Rahu Rin)",rinCond_rahuRin:"Sun, Venus or Mars sits in the 12th house.",
 rinRemedy_rahuRin:"Collect an equal amount of money from all blood relatives and donate it to a temple on one day.",
 rin_kudarati:"Debt to God (Kudarati Rin)",rinCond_kudarati:"Moon or Mars sits in the 6th house.",
 rinRemedy_kudarati:"Collect an equal amount of money from all blood relatives and donate it for a religious place."
},hi:{
 lalkitabTitle:"लाल किताब",
 andWord:"और",noneWord:"कोई नहीं",
 pkLabel:"स्थायी घर (पक्का घर)",
 pkText:"अपने पक्का घर में: {inn}। पक्का घर में नहीं: {out}। पक्का घर में बैठा ग्रह स्थिर फल देता है।",
 pkInT:"{planet} {house} भाव में है, जो उसका पक्का घर है ({pk})।",
 pkOutT:"{planet} {house} भाव में है। उसका पक्का घर {pk} है।",
 sleepLabel:"सोए हुए ग्रह (सोया ग्रह)",
 sleepText:"सोए हुए: {planets}। सोया हुआ ग्रह अपने फल तब तक रोकता है जब तक उसे जगाया न जाए। {wake}",
 sleepNoneT:"इस कुंडली में कोई ग्रह सोया हुआ नहीं है। हर ग्रह या तो अपने पक्का घर, अपनी राशि या उच्च राशि में है, या भरे हुए भाव को देख रहा है।",
 sleepT:"{planet} {house} भाव में है और {sights} भाव को देखता है, जो खाली है, इसलिए वह सोया हुआ है। {why}",
 awakeT:"{planet} {house} भाव में है और जागा हुआ है। {why}",
 sleepWhy:"वह जिन भावों को देखता है, उनमें कोई ग्रह नहीं है।",
 awakePk:"यह अपने पक्का घर में है, इसलिए हमेशा जागा हुआ रहता है।",
 awakeOwn:"यह अपनी राशि में है, इसलिए हमेशा जागा हुआ रहता है।",
 awakeEx:"यह अपनी उच्च राशि में है, इसलिए हमेशा जागा हुआ रहता है।",
 awakeSeen:"यह भरे हुए भाव को देखता है, इसलिए जागा हुआ है।",
 wakeT:"{planet} को {wake} के उपाय से जगाएँ: {daan}।",
 daanSun:"ताँबे के बर्तन में जल उगते सूर्य को दें, और रविवार को गेहूँ और गुड़ दें",
 daanMoon:"सोमवार को चावल और दूध दें",
 daanMars:"मंगलवार को मसूर की दाल दें",
 daanMercury:"बुधवार को मूँग दें",
 daanJupiter:"गुरुवार को हल्दी और चने दें",
 daanVenus:"शुक्रवार को सफेद कपड़े और चीनी दें",
 daanSaturn:"शनिवार को काले तिल और लोहा दें",
 daanRahu:"शनिवार को नारियल दें",
 daanKetu:"मंगलवार को तिल दें",
 blindLabel:"अंधी कुंडली (अंधा टेवा)",
 blindText:"यह अंधी कुंडली है। {why} {remedy}",
 blindRemedy:"लाल किताब का उपाय है कि दस अंधे लोगों को भोजन कराएँ।",
 blindNoneT:"यह अंधी कुंडली नहीं है। 10वें भाव में {planets} हैं, और वे परस्पर शत्रु जोड़ा नहीं हैं।",
 blindHousesT:"10वें भाव में हैं: {planets}।",
 blindRuleT:"नियम: {rule}",
 blindRule:"10वें भाव में दो या दो से अधिक परस्पर शत्रु ग्रह एक साथ, या 10वाँ भाव पूरी तरह खाली।",
 blindEmpty:"10वाँ भाव पूरी तरह खाली है।",
 blindPairT:"{pairs} 10वें भाव में परस्पर शत्रु के रूप में एक साथ बैठे हैं।",
 rinCheckedT:"लाल किताब के सभी नौ ऋण जाँचे गए। इस कुंडली में नौ में से कोई भी शर्त पूरी नहीं होती, इसलिए कोई ऋण नहीं लिखा गया है।",
 rinText:"{planet} पर यह ऋण है। {remedy}",
 rinWhyT:"{planet} ऋण का ग्रह है। शर्त पूरी हुई: {cond}।",
 rin_pitra:"पूर्वजों का ऋण (पितृ ऋण)",rinCond_pitra:"राहु, शुक्र या बुध 2, 5, 9 या 12वें भाव में है।",
 rinRemedy_pitra:"सभी रक्त संबंधियों से बराबर धन लेकर एक ही दिन में मंदिर में दान करें।",
 rin_swa:"अपना ऋण (स्व ऋण)",rinCond_swa:"शुक्र, राहु, केतु या शनि 5वें भाव में है।",
 rinRemedy_swa:"सभी रक्त संबंधियों से बराबर धन लेकर मंदिर में हवन करें।",
 rin_matri:"माँ का ऋण (मातृ ऋण)",rinCond_matri:"केतु 4थे भाव में है।",
 rinRemedy_matri:"सभी रक्त संबंधियों से बराबर चाँदी लेकर बहते जल में डालें।",
 rin_stri:"स्त्रियों का ऋण (स्त्री ऋण)",rinCond_stri:"सूर्य, राहु या चंद्र 2 या 7वें भाव में है।",
 rinRemedy_stri:"सभी रक्त संबंधियों से बराबर धन लेकर एक दिन में सौ गायों को खिलाएँ।",
 rin_bhratri:"संबंधियों का ऋण (भ्रातृ ऋण)",rinCond_bhratri:"केतु या बुध 1 या 8वें भाव में है।",
 rinRemedy_bhratri:"सभी रक्त संबंधियों से बराबर धन लेकर एक दिन में किसी जरूरतमंद संबंधी को दें।",
 rin_beti:"बेटियों का ऋण (बेटी ऋण)",rinCond_beti:"चंद्र 3 या 6ठे भाव में है।",
 rinRemedy_beti:"सभी रक्त संबंधियों से बराबर धन लेकर परिवार की बेटी के विवाह में दें।",
 rin_nirdaya:"क्रूरता का ऋण (निर्दय ऋण)",rinCond_nirdaya:"सूर्य, मंगल या चंद्र 10 या 11वें भाव में है।",
 rinRemedy_nirdaya:"एक दिन में सौ मजदूरों को भोजन कराएँ, सभी रक्त संबंधियों के बराबर योगदान से।",
 rin_rahuRin:"अजन्मे का ऋण (राहु ऋण)",rinCond_rahuRin:"सूर्य, शुक्र या मंगल 12वें भाव में है।",
 rinRemedy_rahuRin:"सभी रक्त संबंधियों से बराबर धन लेकर एक दिन में मंदिर में दान करें।",
 rin_kudarati:"ईश्वर का ऋण (कुदरती ऋण)",rinCond_kudarati:"चंद्र या मंगल 6ठे भाव में है।",
 rinRemedy_kudarati:"सभी रक्त संबंधियों से बराबर धन लेकर धार्मिक स्थान के लिए दान करें।"
},bn:{
 lalkitabTitle:"লাল কিতাব",
 andWord:"ও",noneWord:"কেউ নেই",
 pkLabel:"স্থায়ী ঘর (পাক্কা ঘর)",
 pkText:"নিজের পাক্কা ঘরে: {inn}। পাক্কা ঘরে নেই: {out}। পাক্কা ঘরে থাকা গ্রহ স্থির ফল দেয়।",
 pkInT:"{planet} {house} ভাবে আছে, যা তার পাক্কা ঘর ({pk})।",
 pkOutT:"{planet} {house} ভাবে আছে। তার পাক্কা ঘর {pk}।",
 sleepLabel:"ঘুমন্ত গ্রহ (সোয়া গ্রহ)",
 sleepText:"ঘুমন্ত: {planets}। ঘুমন্ত গ্রহ তার ফল আটকে রাখে, যতক্ষণ না তাকে জাগানো হয়। {wake}",
 sleepNoneT:"এই কুণ্ডলীতে কোনো গ্রহ ঘুমন্ত নয়। প্রতিটি গ্রহ হয় নিজের পাক্কা ঘরে, নিজের রাশিতে বা উচ্চ রাশিতে আছে, অথবা ভরা ভাবের দিকে তাকিয়ে আছে।",
 sleepT:"{planet} {house} ভাবে আছে এবং {sights} ভাবের দিকে তাকিয়ে আছে, যা খালি, তাই সে ঘুমন্ত। {why}",
 awakeT:"{planet} {house} ভাবে আছে এবং জেগে আছে। {why}",
 sleepWhy:"সে যেসব ভাবের দিকে তাকিয়ে আছে, সেখানে কোনো গ্রহ নেই।",
 awakePk:"এটি নিজের পাক্কা ঘরে আছে, তাই সবসময় জেগে থাকে।",
 awakeOwn:"এটি নিজের রাশিতে আছে, তাই সবসময় জেগে থাকে।",
 awakeEx:"এটি নিজের উচ্চ রাশিতে আছে, তাই সবসময় জেগে থাকে।",
 awakeSeen:"এটি ভরা ভাবের দিকে তাকিয়ে আছে, তাই জেগে আছে।",
 wakeT:"{planet}-কে {wake}-এর উপায়ে জাগান: {daan}।",
 daanSun:"তামার পাত্রে জল উদীয়মান সূর্যকে দিন, এবং রবিবার গম ও গুড় দিন",
 daanMoon:"সোমবার চাল ও দুধ দিন",
 daanMars:"মঙ্গলবার মসুর ডাল দিন",
 daanMercury:"বুধবার মুগ ডাল দিন",
 daanJupiter:"বৃহস্পতিবার হলুদ ও ছোলা দিন",
 daanVenus:"শুক্রবার সাদা কাপড় ও চিনি দিন",
 daanSaturn:"শনিবার কালো তিল ও লোহা দিন",
 daanRahu:"শনিবার নারকেল দিন",
 daanKetu:"মঙ্গলবার তিল দিন",
 blindLabel:"অন্ধ কুণ্ডলী (অন্ধ টেবা)",
 blindText:"এটি একটি অন্ধ কুণ্ডলী। {why} {remedy}",
 blindRemedy:"লাল কিতাবের উপায় হল দশজন অন্ধ মানুষকে খাওয়ানো।",
 blindNoneT:"এটি অন্ধ কুণ্ডলী নয়। ১০ম ভাবে {planets} আছে, এবং তারা পরস্পর শত্রু জোড়া নয়।",
 blindHousesT:"১০ম ভাবে আছে: {planets}।",
 blindRuleT:"নিয়ম: {rule}",
 blindRule:"১০ম ভাবে দুই বা তার বেশি পরস্পর শত্রু গ্রহ একসঙ্গে, অথবা ১০ম ভাব সম্পূর্ণ খালি।",
 blindEmpty:"১০ম ভাব সম্পূর্ণ খালি।",
 blindPairT:"{pairs} ১০ম ভাবে পরস্পর শত্রু হিসাবে একসঙ্গে বসে আছে।",
 rinCheckedT:"লাল কিতাবের নয়টি ঋণই যাচাই করা হয়েছে। এই কুণ্ডলীতে নয়টির কোনো শর্তই মেলেনি, তাই কোনো ঋণ লেখা হয়নি।",
 rinText:"{planet}-এর উপর এই ঋণ আছে। {remedy}",
 rinWhyT:"{planet} ঋণের গ্রহ। শর্ত মিলেছে: {cond}।",
 rin_pitra:"পূর্বপুরুষদের ঋণ (পিতৃ ঋণ)",rinCond_pitra:"রাহু, শুক্র বা বুধ ২, ৫, ৯ বা ১২শ ভাবে আছে।",
 rinRemedy_pitra:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে একই দিনে মন্দিরে দান করুন।",
 rin_swa:"নিজের ঋণ (স্ব ঋণ)",rinCond_swa:"শুক্র, রাহু, কেতু বা শনি ৫ম ভাবে আছে।",
 rinRemedy_swa:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে মন্দিরে হোম করুন।",
 rin_matri:"মায়ের ঋণ (মাতৃ ঋণ)",rinCond_matri:"কেতু ৪র্থ ভাবে আছে।",
 rinRemedy_matri:"সব রক্তের আত্মীয়ের কাছ থেকে সমান রুপো নিয়ে প্রবাহিত জলে ফেলুন।",
 rin_stri:"নারীদের ঋণ (স্ত্রী ঋণ)",rinCond_stri:"সূর্য, রাহু বা চন্দ্র ২য় বা ৭ম ভাবে আছে।",
 rinRemedy_stri:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে একদিনে একশোটি গরুকে খাওয়ান।",
 rin_bhratri:"আত্মীয়দের ঋণ (ভ্রাতৃ ঋণ)",rinCond_bhratri:"কেতু বা বুধ ১ম বা ৮ম ভাবে আছে।",
 rinRemedy_bhratri:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে একদিনে কোনো অভাবী আত্মীয়কে দিন।",
 rin_beti:"কন্যাদের ঋণ (বেটি ঋণ)",rinCond_beti:"চন্দ্র ৩য় বা ৬ষ্ঠ ভাবে আছে।",
 rinRemedy_beti:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে পরিবারের কন্যার বিবাহে দিন।",
 rin_nirdaya:"নিষ্ঠুরতার ঋণ (নির্দয় ঋণ)",rinCond_nirdaya:"সূর্য, মঙ্গল বা চন্দ্র ১০ম বা ১১শ ভাবে আছে।",
 rinRemedy_nirdaya:"একদিনে একশো শ্রমিককে খাওয়ান, সব রক্তের আত্মীয়ের সমান অবদানে।",
 rin_rahuRin:"অজাতের ঋণ (রাহু ঋণ)",rinCond_rahuRin:"সূর্য, শুক্র বা মঙ্গল ১২শ ভাবে আছে।",
 rinRemedy_rahuRin:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে একদিনে মন্দিরে দান করুন।",
 rin_kudarati:"ঈশ্বরের ঋণ (কুদরতি ঋণ)",rinCond_kudarati:"চন্দ্র বা মঙ্গল ৬ষ্ঠ ভাবে আছে।",
 rinRemedy_kudarati:"সব রক্তের আত্মীয়ের কাছ থেকে সমান টাকা নিয়ে ধর্মীয় স্থানের জন্য দান করুন।"
}};
window.PRED_SECTIONS.push({id:"lalkitab",compute:secLalKitab});

/* ================================================================
   2. KP SYSTEM (Krishnamurti Paddhati)
   Placidus cusps by the Munkasey iterative semi-arc method, as
   published in An Astrological House Formulary, p. 18, with the
   180 degree quadrant correction. The 1st cusp is the site
   Ascendant and the 10th is the MC; cusps 11, 12, 2 and 3 are
   iterated from RAMC plus 30, 60, 120 and 150 degrees, with
   semi-arc ratios 1/3, 2/3, 2/3 and 1/3. Cusps 4 to 9 are the
   opposites of 10, 11, 12, 1, 2 and 3. Above 66 degrees latitude
   the method can fail; then equal houses from the Ascendant are
   used instead, and the text says so.
   Cusps and planets are read in the sidereal zodiac with the
   site Lahiri ayanamsa. Classical KP uses the KP ayanamsa, so
   these cusps differ slightly from KP software. That is stated
   in the text and in methods/kp-system.md.
   Sub lords: each nakshatra is split into 9 subs in Vimshottari
   proportions (Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18,
   Jupiter 16, Saturn 19, Mercury 17, total 120), starting from
   the star lord, in DASHA_SEQ order. 27 times 9 gives 243 sub
   arcs; 6 cross a sign boundary and are counted on both sides,
   giving the 249 entries of the KP table.
   ================================================================ */
const KP_SEQ=(typeof DASHA_SEQ!=="undefined")?DASHA_SEQ:["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
const KP_YEARS=(typeof DASHA_YEARS!=="undefined")?DASHA_YEARS:{Ketu:7,Venus:20,Sun:6,Moon:10,Mars:7,Rahu:18,Jupiter:16,Saturn:19,Mercury:17};
function kpRaToLam(ra,eps){
 return norm360(Math.atan2(Math.sin(ra*Math.PI/180),Math.cos(ra*Math.PI/180)*Math.cos(eps*Math.PI/180))*180/Math.PI);
}
function kpPlacidus(ch){
 const date=ch.birthDate, lat=ch.lat, lon=ch.lon;
 const eps=Astronomy.e_tilt(Astronomy.MakeTime(date)).tobl;
 const ramc=norm360(Astronomy.SiderealTime(date)*15+lon);
 const aya=ch.aya;
 const mc=norm360(kpRaToLam(ramc,eps)-aya);
 const asc=norm360(ch.ascSid);
 function raw(house){
  const interval=ramc+({2:120,3:150,11:30,12:60}[house]);
  const ratio=({2:2/3,3:1/3,11:1/3,12:2/3}[house]);
  let cv=Math.asin(Math.sin(eps*Math.PI/180)*Math.sin(interval*Math.PI/180)), prev=0, g=0;
  while(Math.abs(cv-prev)>0.01&&g++<60){
   const m=Math.atan(ratio*(Math.tan(lat*Math.PI/180)/Math.cos(interval*Math.PI/180)));
   const r=Math.atan((Math.tan(interval*Math.PI/180)*Math.cos(m))/Math.cos(m+eps*Math.PI/180));
   prev=cv; cv=r;
  }
  if(g>=60||!isFinite(cv))return null;
  return norm360(cv*180/Math.PI+180-aya);
 }
 function pick(r,prevCusp){
  if(r==null)return null;
  const a=norm360(r-prevCusp), b=norm360(r+180-prevCusp);
  if(a>0&&a<60)return r;
  if(b>0&&b<60)return norm360(r+180);
  return null;
 }
 const c={};
 c[1]=asc; c[10]=mc; c[4]=norm360(mc+180); c[7]=norm360(asc+180);
 c[11]=pick(raw(11),c[10]);
 c[12]=c[11]==null?null:pick(raw(12),c[11]);
 c[2]=pick(raw(2),c[1]);
 c[3]=c[2]==null?null:pick(raw(3),c[2]);
 c[5]=c[11]==null?null:norm360(c[11]+180);
 c[6]=c[12]==null?null:norm360(c[12]+180);
 c[8]=c[2]==null?null:norm360(c[2]+180);
 c[9]=c[3]==null?null:norm360(c[3]+180);
 let ok=true;
 for(let h=1;h<=12;h++)if(c[h]==null)ok=false;
 if(ok){
  for(let h=1;h<=12;h++){
   const step=norm360(c[h%12+1]-c[h]);
   if(step<=0||step>60)ok=false;
  }
 }
 if(!ok){
  /* Fallback: equal houses from the Ascendant. */
  for(let h=1;h<=12;h++)c[h]=norm360(asc+(h-1)*30);
  return {cusps:c,fallback:true};
 }
 return {cusps:c,fallback:false};
}
function kpSubOf(lon){
 lon=norm360(lon);
 const si=Math.floor(lon/(40/3))%27;
 const star=KP_SEQ[si%9];
 const off=lon-si*(40/3);
 let idx=KP_SEQ.indexOf(star), acc=0;
 for(let i=0;i<9;i++){
  const lord=KP_SEQ[(idx+i)%9];
  const w=(40/3)*KP_YEARS[lord]/120;
  if(off<acc+w-1e-9)return {star:star,sub:lord,starIdx:si};
  acc+=w;
 }
 return {star:star,sub:KP_SEQ[(idx+8)%9],starIdx:si};
}
function kpHouseOf(lon,cusps){
 for(let h=1;h<=12;h++){
  if(norm360(lon-cusps[h])<norm360(cusps[h%12+1]-cusps[h]))return h;
 }
 return 12;
}
function kpTableRow(cells,head){
 const tag=head?"th":"td";
 return "<tr>"+cells.map(function(x){return "<"+tag+">"+x+"</"+tag+">";}).join("")+"</tr>";
}
function secKP(ch){
 if(!ch||ch.unknown||!ch.birthDate||ch.lat==null)return {titleKey:"kpTitle",items:[]};
 const kp=kpPlacidus(ch);
 const cusps=kp.cusps;
 const starOf={}, subOfP={}, kpHouse={};
 for(const p of ch.planets){
  const s=kpSubOf(p.sid);
  starOf[p.body]=s.star; subOfP[p.body]=s.sub;
  kpHouse[p.body]=kpHouseOf(p.sid,cusps);
 }
 const occ={}; for(let h=1;h<=12;h++)occ[h]=[];
 for(const p of ch.planets)occ[kpHouse[p.body]].push(p.body);
 /* Cusp table. */
 let cuspHtml='<div class="twrap"><table class="kp-table"><thead>'+kpTableRow([exT("kp","thHouse"),exT("kp","thCusp"),exT("kp","thSignLord"),exT("kp","thStar"),exT("kp","thSub")],true)+"</thead><tbody>";
 const cuspReasons=[];
 for(let h=1;h<=12;h++){
  const s=kpSubOf(cusps[h]);
  cuspHtml+=kpTableRow([String(h),signName(Math.floor(cusps[h]/30))+" "+fmtDeg(cusps[h]),planetName(LORDS[Math.floor(cusps[h]/30)]),planetName(s.star),planetName(s.sub)]);
 }
 cuspHtml+="</tbody></table></div>";
 cuspReasons.push(exT("kp","cuspWhy1"));
 cuspReasons.push(exT("kp","cuspWhy2"));
 if(kp.fallback)cuspReasons.push(exT("kp","cuspFallbackWhy"));
 /* Significator table: occupants, house lord, planets in the star
    of an occupant or of the lord, planets in the sub of an
    occupant or of the lord. */
 let sigHtml='<div class="twrap"><table class="kp-sig-table"><thead>'+kpTableRow([exT("kp","thHouse"),exT("kp","thSignificators")],true)+"</thead><tbody>";
 const sigReasons=[];
 for(let h=1;h<=12;h++){
  const lord=LORDS[Math.floor(cusps[h]/30)];
  const list=[];
  const add=function(b){if(list.indexOf(b)<0)list.push(b);};
  occ[h].forEach(add);
  add(lord);
  for(const p of ch.planets)if(occ[h].indexOf(starOf[p.body])>=0)add(p.body);
  for(const p of ch.planets)if(starOf[p.body]===lord)add(p.body);
  for(const p of ch.planets)if(occ[h].indexOf(subOfP[p.body])>=0||subOfP[p.body]===lord)add(p.body);
  sigHtml+=kpTableRow([String(h),list.map(planetName).join(", ")||exT("kp","noneWord")]);
 }
 sigHtml+="</tbody></table></div>";
 sigReasons.push(exT("kp","sigWhy1"));
 sigReasons.push(exT("kp","sigWhy2"));
 const items=[
  {label:exT("kp","cuspLabel"),text:(kp.fallback?exT("kp","cuspFallbackT")+" ":"")+exT("kp","cuspText")+cuspHtml,reasons:cuspReasons},
  {label:exT("kp","sigLabel"),text:exT("kp","sigText")+sigHtml,reasons:sigReasons}
 ];
 return {titleKey:"kpTitle",items:items};
}
window.PSTR_kp={en:{
 kpTitle:"KP system (Krishnamurti Paddhati)",
 thHouse:"House",thCusp:"Cusp",thSignLord:"Sign lord",thStar:"Star lord",thSub:"Sub lord",thSignificators:"Significators",
 noneWord:"none",
 cuspLabel:"House cusps (Placidus)",
 cuspText:"Placidus cusps for the birth place and time, in the sidereal zodiac with the Lahiri ayanamsa. Classical KP uses the KP ayanamsa, so these cusps differ slightly from KP software.",
 cuspFallbackT:"Placidus cusps could not be calculated at this latitude, so equal houses from the Ascendant are shown instead.",
 cuspWhy1:"Cusps 1 and 10 are the Ascendant and the MC. Cusps 11, 12, 2 and 3 are found by the Munkasey iterative semi-arc method, and cusps 4 to 9 are their opposites.",
 cuspWhy2:"Each cusp shows its sign lord, its star lord and its sub lord. The sub lord of a cusp is the deciding planet for that house in KP.",
 cuspFallbackWhy:"The Placidus iteration did not converge, or a cusp fell outside its quadrant, so the fallback was used.",
 sigLabel:"Significators of each house",
 sigText:"A planet signifies a house if it sits in the house, owns the house, sits in the star of an occupant or of the house lord, or sits in the sub of an occupant or of the house lord. Strongest first: star of occupant, then star of lord, then sub.",
 sigWhy1:"Occupants are read from the Placidus houses, not from the whole-sign houses, so a planet can signify a different house here than in the Rasi chart.",
 sigWhy2:"The house lord is the lord of the sign on the cusp, not the lord of the whole-sign house."
},hi:{
 kpTitle:"केपी पद्धति (कृष्णमूर्ति पद्धति)",
 thHouse:"भाव",thCusp:"संधि",thSignLord:"राशि स्वामी",thStar:"नक्षत्र स्वामी",thSub:"उप स्वामी",thSignificators:"कारक ग्रह",
 noneWord:"कोई नहीं",
 cuspLabel:"भाव संधियाँ (प्लैसिडस)",
 cuspText:"जन्म स्थान और समय के लिए प्लैसिडस संधियाँ, निरयण राशि में, लाहिड़ी अयनांश के साथ। शास्त्रीय केपी में केपी अयनांश चलता है, इसलिए ये संधियाँ केपी सॉफ्टवेयर से थोड़ी अलग हैं।",
 cuspFallbackT:"इस अक्षांश पर प्लैसिडस संधियाँ नहीं निकाली जा सकीं, इसलिए लग्न से समान भाव दिखाए गए हैं।",
 cuspWhy1:"संधि 1 और 10 लग्न और मध्याकाश हैं। संधि 11, 12, 2 और 3 मुंकासे की पुनरावृत्ति अर्ध-चाप विधि से निकाली जाती हैं, और संधि 4 से 9 उनके विपरीत हैं।",
 cuspWhy2:"हर संधि में उसका राशि स्वामी, नक्षत्र स्वामी और उप स्वामी दिखाया गया है। केपी में संधि का उप स्वामी ही उस भाव का निर्णायक ग्रह होता है।",
 cuspFallbackWhy:"प्लैसिडस पुनरावृत्ति पूरी नहीं हुई, या कोई संधि अपने चतुर्थांश से बाहर पड़ी, इसलिए दूसरा तरीका अपनाया गया।",
 sigLabel:"हर भाव के कारक ग्रह",
 sigText:"कोई ग्रह उस भाव का कारक होता है अगर वह भाव में बैठा हो, भाव का स्वामी हो, भाव में बैठे ग्रह या भाव स्वामी के नक्षत्र में हो, या भाव में बैठे ग्रह या भाव स्वामी के उप में हो। सबसे प्रबल पहले: बैठे ग्रह का नक्षत्र, फिर स्वामी का नक्षत्र, फिर उप।",
 sigWhy1:"बैठे ग्रह प्लैसिडस भावों से पढ़े जाते हैं, पूर्ण राशि भावों से नहीं, इसलिए कोई ग्रह यहाँ राशि कुंडली से अलग भाव का कारक हो सकता है।",
 sigWhy2:"भाव का स्वामी संधि वाली राशि का स्वामी है, पूर्ण राशि भाव का स्वामी नहीं।"
},bn:{
 kpTitle:"কেপি পদ্ধতি (কৃষ্ণমূর্তি পদ্ধতি)",
 thHouse:"ভাব",thCusp:"সন্ধি",thSignLord:"রাশির অধিপতি",thStar:"নক্ষত্রের অধিপতি",thSub:"উপ অধিপতি",thSignificators:"কারক গ্রহ",
 noneWord:"কেউ নেই",
 cuspLabel:"ভাব সন্ধিগুলি (প্ল্যাসিডাস)",
 cuspText:"জন্মস্থান ও সময়ের জন্য প্ল্যাসিডাস সন্ধিগুলি, নিরয়ণ রাশিতে, লাহিড়ী অয়নাংশ সহ। শাস্ত্রীয় কেপিতে কেপি অয়নাংশ চলে, তাই এই সন্ধিগুলি কেপি সফটওয়্যারের থেকে সামান্য আলাদা।",
 cuspFallbackT:"এই অক্ষাংশে প্ল্যাসিডাস সন্ধি বের করা যায়নি, তাই লগ্ন থেকে সমান ভাব দেখানো হয়েছে।",
 cuspWhy1:"সন্ধি ১ ও ১০ হল লগ্ন ও মধ্যাকাশ। সন্ধি ১১, ১২, ২ ও ৩ মুঙ্কাসের পুনরাবৃত্তিমূলক অর্ধ-চাপ পদ্ধতিতে বের করা হয়, আর সন্ধি ৪ থেকে ৯ তাদের বিপরীত।",
 cuspWhy2:"প্রতিটি সন্ধিতে তার রাশির অধিপতি, নক্ষত্রের অধিপতি ও উপ অধিপতি দেখানো হয়েছে। কেপিতে সন্ধির উপ অধিপতিই সেই ভাবের নির্ণায়ক গ্রহ।",
 cuspFallbackWhy:"প্ল্যাসিডাস পুনরাবৃত্তি শেষ হয়নি, অথবা কোনো সন্ধি তার চতুর্থাংশের বাইরে পড়েছে, তাই বিকল্প পদ্ধতি ব্যবহার করা হয়েছে।",
 sigLabel:"প্রতি ভাবের কারক গ্রহ",
 sigText:"কোনো গ্রহ সেই ভাবের কারক হয় যদি সে ভাবে বসে থাকে, ভাবের অধিপতি হয়, ভাবে বসা গ্রহ বা ভাবের অধিপতির নক্ষত্রে থাকে, অথবা ভাবে বসা গ্রহ বা ভাবের অধিপতির উপে থাকে। সবচেয়ে প্রবল আগে: বসা গ্রহের নক্ষত্র, তারপর অধিপতির নক্ষত্র, তারপর উপ।",
 sigWhy1:"বসা গ্রহগুলি প্ল্যাসিডাস ভাব থেকে পড়া হয়, পূর্ণ রাশি ভাব থেকে নয়, তাই কোনো গ্রহ এখানে রাশি কুণ্ডলীর থেকে আলাদা ভাবের কারক হতে পারে।",
 sigWhy2:"ভাবের অধিপতি হল সন্ধির রাশির অধিপতি, পূর্ণ রাশি ভাবের অধিপতি নয়।"
}};
window.PRED_SECTIONS.push({id:"kp",compute:secKP});

/* ================================================================
   3. LUCKY NUMBERS, COLOURS AND DAYS
   Astrological only, never numerology. The numbers are the
   standard Vedic planet numbers (Sun 1, Moon 2, Mars 9, Mercury 5,
   Jupiter 3, Venus 6, Saturn 8, Rahu 4, Ketu 7) of the favourable
   planets: the lagna lord, the 9th lord, the yogakaraka, and any
   exalted or own-sign benefic. Colours and weekdays are the same
   planets' colours and weekdays. No Mulank, no Bhagyank.
   ================================================================ */
function exFavourable(ch){
 const out=[];
 const add=function(body,why){
  if(out.some(function(x){return x.body===body;}))return;
  out.push({body:body,why:why});
 };
 add(exLordOf(ch,1),"lagna");
 add(exLordOf(ch,9),"ninth");
 /* Yogakaraka: owns a kendra and the 5th or 9th. The 1st is both a
    kendra and a trikona, so it never counts here. */
 for(const b of ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"]){
  const hs=exHousesOf(ch,b);
  const kendra=hs.some(function(h){return [4,7,10].indexOf(h)>=0;});
  const trikona=hs.some(function(h){return h===5||h===9;});
  if(kendra&&trikona)add(b,"yogakaraka");
 }
 for(const p of ch.planets){
  if((p.exalted||p.dignity==="Own sign")&&["Jupiter","Venus","Mercury","Moon"].indexOf(p.body)>=0)
   add(p.body,p.exalted?"exalted":"own");
 }
 return out;
}
function secLucky(ch){
 if(!ch)return {titleKey:"luckyTitle",items:[]};
 const fav=exFavourable(ch);
 const nums=fav.map(function(f){return EX_PLANET_NUM[f.body];});
 const cols=fav.map(function(f){return exT("lucky",EX_PLANET_COLOUR_KEY[f.body]);});
 const days=fav.map(function(f){return exWeekdayName(f.body);});
 const reasons=fav.map(function(f){
  const p=exPl(ch,f.body);
  return exFill(exT("lucky",f.why==="lagna"?"whyLagna":f.why==="ninth"?"whyNinth":f.why==="yogakaraka"?"whyYoga":f.why==="exalted"?"whyExalted":"whyOwn"),
   {planet:planetName(f.body),sign:signName(p.sign),house:String(p.house),dignity:p.dignity});
 });
 return {titleKey:"luckyTitle",items:[
  {label:exT("lucky","numLabel"),text:exFill(exT("lucky","numText"),{nums:nums.join(", "),planets:fav.map(function(f){return planetName(f.body);}).join(", ")}),reasons:reasons},
  {label:exT("lucky","colLabel"),text:exFill(exT("lucky","colText"),{cols:cols.join(", "),planets:fav.map(function(f){return planetName(f.body);}).join(", ")}),reasons:reasons},
  {label:exT("lucky","dayLabel"),text:exFill(exT("lucky","dayText"),{days:days.join(", "),planets:fav.map(function(f){return planetName(f.body);}).join(", ")}),reasons:reasons}
 ]};
}
window.PSTR_lucky={en:{
 luckyTitle:"Lucky numbers, colours and days",
 numLabel:"Lucky numbers",
 numText:"{nums}. These are the Vedic planet numbers of {planets}.",
 colLabel:"Lucky colours",
 colText:"{cols}. These are the colours of {planets}.",
 dayLabel:"Lucky days",
 dayText:"{days}. These are the weekdays ruled by {planets}.",
 whyLagna:"{planet} is the lagna lord, in {sign} in the {house} house, {dignity}.",
 whyNinth:"{planet} is the lord of the 9th house, in {sign} in the {house} house, {dignity}.",
 whyYoga:"{planet} is the yogakaraka, owning a kendra and a trikona, in {sign} in the {house} house, {dignity}.",
 whyExalted:"{planet} is exalted in {sign} in the {house} house, and is a benefic.",
 whyOwn:"{planet} is in its own sign {sign} in the {house} house, and is a benefic.",
 colCopper:"copper red",colWhite:"white",colRed:"red",colGreen:"green",colYellow:"yellow",colBlack:"black",colSmoky:"smoky grey",colMixed:"mixed colours"
},hi:{
 luckyTitle:"शुभ अंक, रंग और दिन",
 numLabel:"शुभ अंक",
 numText:"{nums}। ये {planets} के वैदिक ग्रह अंक हैं।",
 colLabel:"शुभ रंग",
 colText:"{cols}। ये {planets} के रंग हैं।",
 dayLabel:"शुभ दिन",
 dayText:"{days}। ये {planets} के वार हैं।",
 whyLagna:"{planet} लग्न का स्वामी है, {house} भाव में {sign} राशि में, {dignity}।",
 whyNinth:"{planet} 9वें भाव का स्वामी है, {house} भाव में {sign} राशि में, {dignity}।",
 whyYoga:"{planet} योगकारक है, केंद्र और त्रिकोण दोनों का स्वामी, {house} भाव में {sign} राशि में, {dignity}।",
 whyExalted:"{planet} {house} भाव में {sign} राशि में उच्च है, और शुभ ग्रह है।",
 whyOwn:"{planet} {house} भाव में अपनी राशि {sign} में है, और शुभ ग्रह है।",
 colCopper:"ताँबा लाल",colWhite:"सफेद",colRed:"लाल",colGreen:"हरा",colYellow:"पीला",colBlack:"काला",colSmoky:"धुएँ जैसा धूसर",colMixed:"मिले-जुले रंग"
},bn:{
 luckyTitle:"শুভ সংখ্যা, রং ও দিন",
 numLabel:"শুভ সংখ্যা",
 numText:"{nums}। এগুলি {planets}-এর বৈদিক গ্রহ সংখ্যা।",
 colLabel:"শুভ রং",
 colText:"{cols}। এগুলি {planets}-এর রং।",
 dayLabel:"শুভ দিন",
 dayText:"{days}। এগুলি {planets}-এর বার।",
 whyLagna:"{planet} লগ্নের অধিপতি, {house} ভাবে {sign} রাশিতে, {dignity}।",
 whyNinth:"{planet} ৯ম ভাবের অধিপতি, {house} ভাবে {sign} রাশিতে, {dignity}।",
 whyYoga:"{planet} যোগকারক, কেন্দ্র ও ত্রিকোণ দুটিরই অধিপতি, {house} ভাবে {sign} রাশিতে, {dignity}।",
 whyExalted:"{planet} {house} ভাবে {sign} রাশিতে উচ্চ, এবং শুভ গ্রহ।",
 whyOwn:"{planet} {house} ভাবে নিজের রাশি {sign}-এ আছে, এবং শুভ গ্রহ।",
 colCopper:"তামাটে লাল",colWhite:"সাদা",colRed:"লাল",colGreen:"সবুজ",colYellow:"হলুদ",colBlack:"কালো",colSmoky:"ধোঁয়াটে ধূসর",colMixed:"মিশ্র রং"
}};
window.PRED_SECTIONS.push({id:"lucky",compute:secLucky});

/* ================================================================
   4. FAVOURABLE DIRECTIONS
   Classical direction lords: Sun East, Venus South-East, Mars
   South, Rahu South-West, Saturn West, Moon North-West, Mercury
   North, Jupiter North-East.
   Sleeping (head direction) from the lagna lord, working (facing
   direction) from the 10th lord, praying (facing direction) from
   the lord of the Moon sign.
   ================================================================ */
function secDirections(ch){
 if(!ch)return {titleKey:"dirTitle",items:[]};
 const lagnaLord=exLordOf(ch,1);
 const tenthLord=exLordOf(ch,10);
 const moonLord=LORDS[ch.moonSign];
 const row=function(labelKey,textKey,body,ruleKey){
  return {label:exT("directions",labelKey),
   text:exFill(exT("directions",textKey),{dir:exT("directions",EX_DIRKEY[body]),planet:planetName(body)}),
   reasons:[exFill(exT("directions",ruleKey),{planet:planetName(body),dir:exT("directions",EX_DIRKEY[body])})]};
 };
 return {titleKey:"dirTitle",items:[
  row("sleepLabel","sleepText",lagnaLord,"sleepWhy"),
  row("workLabel","workText",tenthLord,"workWhy"),
  row("prayLabel","prayText",moonLord,"prayWhy")
 ]};
}
window.PSTR_directions={en:{
 dirTitle:"Favourable directions",
 dirEast:"East",dirSE:"South-East",dirSouth:"South",dirSW:"South-West",dirWest:"West",dirNW:"North-West",dirNorth:"North",dirNE:"North-East",
 sleepLabel:"Sleeping, head direction",
 sleepText:"Sleep with the head towards the {dir}. This is the direction of {planet}, the lagna lord.",
 sleepWhy:"Rule: the head direction comes from the lagna lord. The lagna lord is {planet}, and its direction is {dir}.",
 workLabel:"Working, facing direction",
 workText:"Face the {dir} while working. This is the direction of {planet}, the lord of the 10th house of career.",
 workWhy:"Rule: the working direction comes from the 10th lord. The 10th lord is {planet}, and its direction is {dir}.",
 prayLabel:"Praying, facing direction",
 prayText:"Face the {dir} while praying. This is the direction of {planet}, the lord of the Moon sign.",
 prayWhy:"Rule: the praying direction comes from the lord of the Moon sign. The Moon sign lord is {planet}, and its direction is {dir}."
},hi:{
 dirTitle:"शुभ दिशाएँ",
 dirEast:"पूर्व",dirSE:"दक्षिण-पूर्व",dirSouth:"दक्षिण",dirSW:"दक्षिण-पश्चिम",dirWest:"पश्चिम",dirNW:"उत्तर-पश्चिम",dirNorth:"उत्तर",dirNE:"उत्तर-पूर्व",
 sleepLabel:"सोना, सिर की दिशा",
 sleepText:"सिर {dir} की ओर करके सोएँ। यह {planet} की दिशा है, जो लग्न का स्वामी है।",
 sleepWhy:"नियम: सिर की दिशा लग्न के स्वामी से आती है। लग्न का स्वामी {planet} है, और उसकी दिशा {dir} है।",
 workLabel:"काम, मुँह की दिशा",
 workText:"काम करते समय {dir} की ओर मुँह करें। यह {planet} की दिशा है, जो कर्म के 10वें भाव का स्वामी है।",
 workWhy:"नियम: काम की दिशा 10वें भाव के स्वामी से आती है। 10वें भाव का स्वामी {planet} है, और उसकी दिशा {dir} है।",
 prayLabel:"प्रार्थना, मुँह की दिशा",
 prayText:"प्रार्थना करते समय {dir} की ओर मुँह करें। यह {planet} की दिशा है, जो चंद्र राशि का स्वामी है।",
 prayWhy:"नियम: प्रार्थना की दिशा चंद्र राशि के स्वामी से आती है। चंद्र राशि का स्वामी {planet} है, और उसकी दिशा {dir} है।"
},bn:{
 dirTitle:"শুভ দিকগুলি",
 dirEast:"পূর্ব",dirSE:"দক্ষিণ-পূর্ব",dirSouth:"দক্ষিণ",dirSW:"দক্ষিণ-পশ্চিম",dirWest:"পশ্চিম",dirNW:"উত্তর-পশ্চিম",dirNorth:"উত্তর",dirNE:"উত্তর-পূর্ব",
 sleepLabel:"ঘুম, মাথার দিক",
 sleepText:"মাথা {dir} দিকে রেখে ঘুমান। এটি {planet}-এর দিক, যিনি লগ্নের অধিপতি।",
 sleepWhy:"নিয়ম: মাথার দিক আসে লগ্নের অধিপতি থেকে। লগ্নের অধিপতি {planet}, এবং তার দিক {dir}।",
 workLabel:"কাজ, মুখের দিক",
 workText:"কাজ করার সময় {dir} দিকে মুখ করুন। এটি {planet}-এর দিক, যিনি কর্মের ১০ম ভাবের অধিপতি।",
 workWhy:"নিয়ম: কাজের দিক আসে ১০ম ভাবের অধিপতি থেকে। ১০ম ভাবের অধিপতি {planet}, এবং তার দিক {dir}।",
 prayLabel:"প্রার্থনা, মুখের দিক",
 prayText:"প্রার্থনা করার সময় {dir} দিকে মুখ করুন। এটি {planet}-এর দিক, যিনি চন্দ্র রাশির অধিপতি।",
 prayWhy:"নিয়ম: প্রার্থনার দিক আসে চন্দ্র রাশির অধিপতি থেকে। চন্দ্র রাশির অধিপতি {planet}, এবং তার দিক {dir}।"
}};
window.PRED_SECTIONS.push({id:"directions",compute:secDirections});

/* ================================================================
   5. SUNRISE, SUNSET, MOONRISE, MOONSET
   window.renderSunTimes(ch) builds into the element with id
   "sunBox". Today at the birth place, plus a date picker for any
   other date. Times are local time at the birth place, computed
   with Astronomy.SearchRiseSet, the same call predict-today.js
   uses for sunrise and sunset.
   ================================================================ */
window.PSTR_sun={en:{
 sunTitle:"Sunrise, sunset, moonrise and moonset",
 sunHint:"Times are local time at the birth place.",
 labSunrise:"Sunrise",labSunset:"Sunset",labMoonrise:"Moonrise",labMoonset:"Moonset",
 labDate:"Date",showBtn:"Show",noneToday:"No event on this date.",
 placeLine:"At {place}."
},hi:{
 sunTitle:"सूर्योदय, सूर्यास्त, चंद्रोदय और चंद्रास्त",
 sunHint:"समय जन्म स्थान के स्थानीय समय में है।",
 labSunrise:"सूर्योदय",labSunset:"सूर्यास्त",labMoonrise:"चंद्रोदय",labMoonset:"चंद्रास्त",
 labDate:"तिथि",showBtn:"दिखाएँ",noneToday:"इस तिथि को कोई घटना नहीं है।",
 placeLine:"{place} में।"
},bn:{
 sunTitle:"সূর্যোদয়, সূর্যাস্ত, চন্দ্রোদয় ও চন্দ্রাস্ত",
 sunHint:"সময় জন্মস্থানের স্থানীয় সময়ে।",
 labSunrise:"সূর্যোদয়",labSunset:"সূর্যাস্ত",labMoonrise:"চন্দ্রোদয়",labMoonset:"চন্দ্রাস্ত",
 labDate:"তারিখ",showBtn:"দেখান",noneToday:"এই তারিখে কোনো ঘটনা নেই।",
 placeLine:"{place}-এ।"
}};
let EX_SUN_CH=null;
function exSunT(k){return exT("sun",k);}
function exSunLocalParts(date,tzoff){
 const loc=new Date(date.getTime()+tzoff*3600000);
 return {y:loc.getUTCFullYear(),mo:loc.getUTCMonth(),d:loc.getUTCDate()};
}
function exSunTimeStr(date,tzoff){
 const lg=(typeof lang!=="undefined"?lang:"en");
 const loc=lg==="hi"?"hi-IN":lg==="bn"?"bn-IN":"en-IN";
 try{return new Intl.DateTimeFormat(loc,{timeZone:"UTC",hour:"numeric",minute:"2-digit"}).format(new Date(date.getTime()+tzoff*3600000));}
 catch(e){const s=new Date(date.getTime()+tzoff*3600000);return String(s.getUTCHours()).padStart(2,"0")+":"+String(s.getUTCMinutes()).padStart(2,"0");}
}
function exSunDateStr(y,mo,d,tzoff){
 const lg=(typeof lang!=="undefined"?lang:"en");
 const loc=lg==="hi"?"hi-IN":lg==="bn"?"bn-IN":"en-IN";
 try{return new Intl.DateTimeFormat(loc,{timeZone:"UTC",weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date(Date.UTC(y,mo,d)));}
 catch(e){return d+"-"+(mo+1)+"-"+y;}
}
function exSunEvent(body,dir,fromUTC){
 try{
  const obs=new Astronomy.Observer(EX_SUN_CH.lat,EX_SUN_CH.lon,0);
  const r=Astronomy.SearchRiseSet(body,obs,dir,fromUTC,1,0);
  if(r&&r.date)return r.date;
 }catch(e){}
 return null;
}
function exSunRender(){
 const box=document.getElementById("sunBox");
 if(!box||!EX_SUN_CH)return;
 const ch=EX_SUN_CH, tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const inp=document.getElementById("sunDatePick");
 let y,mo,d;
 if(inp&&inp.value){
  const pp=inp.value.split("-");
  y=+pp[0]; mo=+pp[1]-1; d=+pp[2];
 }else{
  const now=exSunLocalParts(new Date(),tzoff);
  y=now.y; mo=now.mo; d=now.d;
 }
 const midnightUTC=new Date(Date.UTC(y,mo,d)-tzoff*3600000);
 const sameDay=function(dt){
  if(!dt)return false;
  const p=exSunLocalParts(dt,tzoff);
  return p.y===y&&p.mo===mo&&p.d===d;
 };
 const rows=[
  ["labSunrise",exSunEvent("Sun",1,midnightUTC)],
  ["labSunset",exSunEvent("Sun",-1,midnightUTC)],
  ["labMoonrise",exSunEvent("Moon",1,midnightUTC)],
  ["labMoonset",exSunEvent("Moon",-1,midnightUTC)]
 ];
 const res=document.getElementById("sunResult");
 if(!res)return;
 res.innerHTML='<div class="bd-list">'+rows.map(function(r){
  const dt=r[1];
  const val=(dt&&sameDay(dt))?exSunTimeStr(dt,tzoff):exSunT("noneToday");
  return '<div class="bd-row"><div class="bd-label">'+exSunT(r[0])+'</div><div class="bd-value">'+val+'</div></div>';
 }).join("")+"</div>"
 +'<p class="hint">'+exFill(exSunT("placeLine"),{place:ch.place||""})+'</p>';
}
window.renderSunTimes=function(ch){
 EX_SUN_CH=ch;
 const box=document.getElementById("sunBox");
 if(!box||!ch||ch.lat==null||ch.lon==null)return;
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const now=exSunLocalParts(new Date(),tzoff);
 const iso=now.y+"-"+String(now.mo+1).padStart(2,"0")+"-"+String(now.d).padStart(2,"0");
 box.innerHTML='<div class="pred-sec" data-sec="sun"><h3><span>'+exSunT("sunTitle")+'</span></h3>'
  +'<p class="hint">'+exSunT("sunHint")+'</p>'
  +'<div class="any-row"><label class="sun-date-label" for="sunDatePick" style="align-self:center">'+exSunT("labDate")+'</label>'
  +'<input id="sunDatePick" type="date" value="'+iso+'" aria-label="'+exSunT("labDate")+'">'
  +'<button id="sunShowBtn" type="button">'+exSunT("showBtn")+'</button></div>'
  +'<div id="sunResult"></div></div>';
 const btn=document.getElementById("sunShowBtn");
 if(btn)btn.addEventListener("click",exSunRender);
 const inp=document.getElementById("sunDatePick");
 if(inp)inp.addEventListener("change",exSunRender);
 exSunRender();
};
