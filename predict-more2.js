/* predict-more2.js: dasha timetable, gemstone, and good and bad people
   (17 Nov 2026, Build 2026-11-17f). Same rules as the rest: the full
   chart, the classical astrologer's process, cancellations and benefic
   aspects checked, plain honest answers, folded reasons, three
   languages, light and dark, 390px.
   Dasha timetable: the full Vimshottari sequence, Mahadasha,
   Antardasha and Pratyantar dasha, each with exact start and end
   dates, from birth to age 120, computed from the Moon's nakshatra
   at birth, with the current period marked. It uses the same dasha
   arithmetic as the marriage module, so it agrees with the dasha the
   site already shows. One nested timetable: each Mahadasha unfolds
   to show its Antardashas, and each Antardasha unfolds to show its
   Pratyantar dashas. No separate tables.
   Gemstone: read from the lagna lord, the yogakaraka, the trikona
   lords, the functional malefics, and the dasha running now.
   Good and bad people: judged MAINLY by the Moon sign (janma
   rashi), with the lagna second. A sign that is good by the Moon
   sign but bad by lagna is mixed, not fully good or bad. */
"use strict";
/* ---------- dasha timetable ---------- */
function moMds(birth,moonSid){
 const nakIdx=Math.floor(moonSid/(40/3))%27;
 const frac=(moonSid%(40/3))/(40/3);
 const startLord=DASHA_SEQ[nakIdx%9];
 let idx=DASHA_SEQ.indexOf(startLord);
 const mds=[]; let cursor=new Date(birth.getTime());
 const firstYears=DASHA_YEARS[startLord]*(1-frac);
 for(let i=0;i<16;i++){
  const lord=DASHA_SEQ[idx%9];
  const yrs=i===0?firstYears:DASHA_YEARS[lord];
  const end=addYears(cursor,yrs);
  mds.push({lord:lord,start:new Date(cursor.getTime()),end:end,years:yrs});
  cursor=end; idx++;
  if(cursor.getTime()>birth.getTime()+120*YEAR_MS)break;
 }
 return mds;
}
function moPDs(ad){
 const adYears=(ad.end.getTime()-ad.start.getTime())/YEAR_MS;
 const seq=[]; let idx=DASHA_SEQ.indexOf(ad.ad);
 for(let i=0;i<9;i++)seq.push(DASHA_SEQ[(idx+i)%9]);
 const out=[]; let cursor=new Date(ad.start.getTime());
 for(const pd of seq){
  const yrs=adYears*DASHA_YEARS[pd]/120;
  const end=addYears(cursor,yrs);
  out.push({md:ad.md,ad:ad.ad,pd:pd,start:new Date(cursor.getTime()),end:end});
  cursor=end;
 }
 return out;
}
function moFmtDate(d){
 try{return new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"}).format(d);}
 catch(e){return d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getFullYear();}
}
function moDashaRows(ch){
 const mds=moMds(ch.birthDate,ch.planets[1].sid);
 const now=new Date();
 let cur=null;
 try{cur=dashaAt(mds,now);}catch(e){}
 const rows=[];
 for(const md of mds){
  for(const ad of antardashas(md)){
   const isCur=cur&&cur.md===ad.md&&cur.ad===ad.ad;
   const isCurMD=cur&&cur.md===ad.md;
   rows.push({md:ad.md,ad:ad.ad,start:ad.start,end:ad.end,isCur:isCur,isCurMD:isCurMD});
  }
 }
 return {rows:rows,cur:cur,mds:mds};
}
function secDashaTable(ch){
 const now=new Date();
 const t=moDashaRows(ch);
 const nowTag=lang==="hi"?"अभी":lang==="bn"?"এখন":"Now";
 /* One nested timetable: each Mahadasha is a fold holding its
    Antardashas, and each Antardasha is a fold holding its
    Pratyantar dashas. The current Mahadasha and Antardasha open
    by themselves; everything else stays folded. */
 let html='<div class="dasha-nest">';
 for(const md of t.mds){
  const isCurMD=t.cur&&t.cur.md===md.lord;
  html+='<details class="dasha-md"'+(isCurMD?' open':'')+'><summary><span class="dasha-md-name">'+planetName(md.lord)+' '+moT2("dashatable","mdW")+'</span><span class="dasha-md-dates">'+moFmtDate(md.start)+' – '+moFmtDate(md.end)+'</span>'+(isCurMD?' <span class="dasha-tag">'+nowTag+'</span>':'')+'</summary>';
  for(const ad of antardashas(md)){
   const isCur=t.cur&&t.cur.md===ad.md&&t.cur.ad===ad.ad;
   html+='<details class="dasha-ad"'+(isCur?' open':'')+'><summary><span class="dasha-ad-name">'+planetName(ad.ad)+' '+moT2("dashatable","adW")+'</span><span class="dasha-ad-dates">'+moFmtDate(ad.start)+' – '+moFmtDate(ad.end)+'</span>'+(isCur?' <span class="dasha-tag">'+nowTag+'</span>':'')+'</summary>';
   html+='<div class="twrap"><table class="dasha-table"><thead><tr><th>'+moT2("dashatable","thPD")+'</th><th>'+moT2("dashatable","thStart")+'</th><th>'+moT2("dashatable","thEnd")+'</th></tr></thead><tbody>';
   for(const pd of moPDs(ad)){
    const isCurPD=t.cur&&t.cur.md===pd.md&&t.cur.ad===pd.ad&&pd.start<=now&&now<pd.end;
    html+='<tr'+(isCurPD?' class="dasha-now"':'')+'><td>'+planetName(pd.pd)+(isCurPD?' <span class="dasha-tag">'+nowTag+'</span>':'')+'</td><td>'+moFmtDate(pd.start)+'</td><td>'+moFmtDate(pd.end)+'</td></tr>';
   }
   html+='</tbody></table></div></details>';
  }
  html+='</details>';
 }
 html+='</div>';
 const curTxt=t.cur?planetName(t.cur.md)+" Mahadasha, "+planetName(t.cur.ad)+" Antardasha, "+moFmtDate(t.cur.start)+" to "+moFmtDate(t.cur.end):"";
 const items=[
  {label:moT2("dashatable","dTable"),text:html,reasons:[]}
 ];
 const moonNak=ch.planets[1].nak;
 const balLine="Moon in "+moonNak+" ("+fuNakLord(moonNak)+"), so the first Mahadasha is "+planetName(DASHA_SEQ[Math.floor(ch.planets[1].sid/(40/3))%9])+", with the balance at birth. Current period: "+curTxt+".";
 for(const it of items)it.reasons.push(balLine);
 fuAdd(ch,items,{houses:[1],karakas:["Moon"],vargas:[{div:9,body:"Moon"}],dasha:curTxt||null,transit:null,weigh:null});
 return {id:"dashatable",titleKey:"title",items:items};
}
/* ---------- gemstone ---------- */
const MO_GEMS={Sun:"Ruby",Moon:"Pearl",Mars:"Red Coral",Mercury:"Emerald",Jupiter:"Yellow Sapphire",Venus:"Diamond",Saturn:"Blue Sapphire",Rahu:"Hessonite (Gomed)",Ketu:"Cat's Eye"};
const MO_GEMS_L={Sun:{hi:"माणिक्य",bn:"চুনি"},Moon:{hi:"मोती",bn:"মুক্তো"},Mars:{hi:"मूंगा",bn:"প্রবাল"},Mercury:{hi:"पन्ना",bn:"পান্না"},Jupiter:{hi:"पुखराज",bn:"পোখরাজ"},Venus:{hi:"हीरा",bn:"হীরা"},Saturn:{hi:"नीलम",bn:"নীলা"},Rahu:{hi:"गोमेद",bn:"গোমেদ"},Ketu:{hi:"लहसुनिया",bn:"ক্যাটস আই"}};
function moGemName(body){
 const g=MO_GEMS[body];
 if(lang==="en")return g;
 const l=MO_GEMS_L[body]||{};
 return (l[lang]||g)+" ("+g+")";
}
/* The yogakaraka owns a kendra and a trikona at once. */
function moYogakaraka(ch){
 for(const b of ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"]){
  const hs=[]; for(let h=1;h<=12;h++)if(fuLordOf(ch,h)===b)hs.push(h);
  if(hs.some(h=>[1,4,7,10].indexOf(h)>=0)&&hs.some(h=>[1,5,9].indexOf(h)>=0))return b;
 }
 return null;
}
function moGemVerdict(ch,body){
 const p=fuPl(ch,body);
 const r=p?fuReadPlanet(p,ch):{lean:0,notes:[]};
 const hs=[]; for(let h=1;h<=12;h++)if(fuLordOf(ch,h)===body)hs.push(h);
 const lagLord=fuLordOf(ch,1), yk=moYogakaraka(ch);
 const dusthana=hs.some(h=>[6,8,12].indexOf(h)>=0);
 const enemyOfLagna=FRIENDS[lagLord]&&FRIENDS[lagLord].e.indexOf(body)>=0;
 const malefic=["Sun","Mars","Saturn","Rahu","Ketu"].indexOf(body)>=0;
 let verdict, why;
 const base=planetName(body)+" ("+hs.join(", ")+" houses). "+r.notes.join(", ")+".";
 if(body==="Rahu"||body==="Ketu"){
  verdict="avoid";
  why=planetName(body)+" is a shadow planet; its stone is worn only for a specific "+planetName(body)+" trouble, and this chart has none that asks for it.";
 }else if(body===lagLord){
  verdict=r.lean>0?"wear":r.lean<0?"avoid":"trial";
  why=planetName(body)+" is the lagna lord. "+r.notes.join(", ")+".";
 }else if(body===yk){
  verdict=r.lean<0?"trial":"wear";
  why=planetName(body)+" is the yogakaraka, lord of a kendra and a trikona. "+r.notes.join(", ")+".";
 }else if(hs.some(h=>[5,9].indexOf(h)>=0)){
  /* Trikona lordship outranks dusthana lordship: Mercury owns the
     6th and the 9th, and the 9th makes its stone wearable. */
  verdict=r.lean<0?"trial":"wear";
  why=planetName(body)+" is a trikona lord. "+r.notes.join(", ")+".";
 }else if(dusthana){
  verdict="avoid";
  why=planetName(body)+" is a dusthana lord, so its stone strengthens a difficult house. "+r.notes.join(", ")+".";
 }else if(enemyOfLagna&&malefic){
  verdict="avoid";
  why=planetName(body)+" is an enemy of the lagna lord and a natural malefic. "+r.notes.join(", ")+".";
 }else if(hs.some(h=>[1,4,7,10].indexOf(h)>=0)){
  verdict=r.lean>0?"wear":r.lean<0?"avoid":"trial";
  why=planetName(body)+" is a kendra lord. "+r.notes.join(", ")+".";
 }else{
  verdict=r.lean>0?"wear":r.lean<0?"avoid":"trial";
  why=base;
 }
 return {verdict:verdict,why:why,planet:body,stone:moGemName(body),lordships:hs,lean:r.lean};
}
function secGemstone(ch){
 const bodies=["Moon","Mercury","Venus","Saturn","Sun","Mars","Jupiter","Rahu","Ketu"];
 const vs=bodies.map(b=>moGemVerdict(ch,b));
 const wear=vs.filter(v=>v.verdict==="wear"), trial=vs.filter(v=>v.verdict==="trial"), avoid=vs.filter(v=>v.verdict==="avoid");
 const items=[];
 const joinStones=list=>list.map(v=>v.stone+" ("+planetName(v.planet)+")").join(", ");
 items.push({label:moT2("gemstone","gWear"),text:moT2("gemstone","gWearT").split("{stones}").join(joinStones(wear)||moT2("gemstone","gNone")),reasons:wear.map(v=>v.stone+": "+v.why)});
 items.push({label:moT2("gemstone","gTrial"),text:trial.length?moT2("gemstone","gTrialT").split("{stones}").join(joinStones(trial)):moT2("gemstone","gTrialN"),reasons:trial.map(v=>v.stone+": "+v.why)});
 items.push({label:moT2("gemstone","gAvoid"),text:moT2("gemstone","gAvoidT").split("{stones}").join(joinStones(avoid)||moT2("gemstone","gNone")),reasons:avoid.map(v=>v.stone+": "+v.why)});
 /* Dasha step: the stone of the dasha lord is read only when that
    lord's stone is already recommended; a running dasha never makes
    an avoided stone wearable. */
 const mds=moMds(ch.birthDate,ch.planets[1].sid);
 let cur=null; try{cur=dashaAt(mds,new Date());}catch(e){}
 let dashaLine="";
 if(cur){
  const dv=moGemVerdict(ch,cur.md);
  dashaLine="Now: "+planetName(cur.md)+" Mahadasha, "+planetName(cur.ad)+" Antardasha. The dasha lord's stone ("+moGemName(cur.md)+") is "+(dv.verdict==="wear"?"already in the wear list.":"not in the wear list, so the dasha does not add a stone.");
 }
 if(dashaLine)for(const it of items)it.reasons.push(dashaLine);
 fuAdd(ch,items,{houses:[1,9],karakas:["Saturn","Venus","Jupiter"],vargas:[{div:9,body:"Saturn"},{div:9,body:"Venus"}],dasha:dashaLine||null,transit:null,weigh:null});
 return {id:"gemstone",titleKey:"title",items:items};
}
/* ---------- good and bad people ---------- */
function moSignsOfLord(lordBody){
 const out=[]; for(let s=0;s<12;s++)if(LORDS[s]===lordBody)out.push(s); return out;
}
function moSignList(signs){return signs.map(s=>signName(s)+" ("+planetName(LORDS[s])+")").join(", ");}
function secGoodBad(ch){
 const lagLord=fuLordOf(ch,1);
 /* Moon-sign lord: the lord of the sign the Moon sits in. */
 const moonSignLord=LORDS[ch.moonSign];
 const fL=FRIENDS[lagLord]||{f:[],e:[]}, fM=FRIENDS[moonSignLord]||{f:[],e:[]};
 const goodLagna=[], badLagna=[], neutLagna=[];
 for(let s=0;s<12;s++){
  const l=LORDS[s];
  if(l===lagLord||fL.f.indexOf(l)>=0)goodLagna.push(s);
  else if(fL.e.indexOf(l)>=0)badLagna.push(s);
  else neutLagna.push(s);
 }
 const goodRashi=[], badRashi=[], neutRashi=[];
 for(let s=0;s<12;s++){
  const l=LORDS[s];
  if(l===moonSignLord||fM.f.indexOf(l)>=0)goodRashi.push(s);
  else if(fM.e.indexOf(l)>=0)badRashi.push(s);
  else neutRashi.push(s);
 }
 const mixedLagnaRashi=badLagna.filter(s=>goodRashi.indexOf(s)>=0);
 const badBoth=badLagna.filter(s=>badRashi.indexOf(s)>=0);
 const items=[];
 /* The Moon sign leads: good and bad by janma rashi first, then
    good and bad by lagna. The basis is stated plainly in the
    first item, so the user knows what it is judged by. */
 items.push({label:moT2("goodbad","gbBasis"),text:moT2("goodbad","gbBasisT"),reasons:[
  "Janma rashi "+signName(ch.moonSign)+", lord "+planetName(moonSignLord)+", is the main basis; lagna "+signName(ch.lagnaSign)+", lord "+planetName(lagLord)+", is second.",
  "A sign good by the Moon sign but bad by lagna is mixed, not fully good or bad."
 ]});
 items.push({label:moT2("goodbad","gbGoodR"),text:moT2("goodbad","gbGoodRT").split("{signs}").join(moSignList(goodRashi)),reasons:[
  "Janma rashi "+signName(ch.moonSign)+", lord "+planetName(moonSignLord)+". "+planetName(moonSignLord)+"'s friends are "+fM.f.map(planetName).join(", ")+"; its own signs "+moSignList(moSignsOfLord(moonSignLord))+" are good too.",
  "Neutral rashi: "+moSignList(neutRashi)+"."
 ]});
 items.push({label:moT2("goodbad","gbBadR"),text:moT2("goodbad","gbBadRT").split("{signs}").join(moSignList(badRashi)),reasons:[
  planetName(moonSignLord)+"'s enemy is "+(fM.e.length?fM.e.map(planetName).join(", "):"none")+", so its sign is bad for this Moon sign.",
  (badBoth.length?moSignList(badBoth)+" is bad by both lagna and Moon sign. ":"")+(mixedLagnaRashi.length?moSignList(mixedLagnaRashi)+" is good by Moon sign but bad by lagna, so it is mixed.":"")
 ]});
 items.push({label:moT2("goodbad","gbGoodL"),text:moT2("goodbad","gbGoodLT").split("{signs}").join(moSignList(goodLagna)),reasons:[
  "Lagna "+signName(ch.lagnaSign)+", lord "+planetName(lagLord)+". "+planetName(lagLord)+"'s friends are "+fL.f.map(planetName).join(", ")+"; its own signs "+moSignList(moSignsOfLord(lagLord))+" are good too.",
  "Neutral lagna: "+moSignList(neutLagna)+"."
 ]});
 items.push({label:moT2("goodbad","gbBadL"),text:moT2("goodbad","gbBadLT").split("{signs}").join(moSignList(badLagna)),reasons:[
  planetName(lagLord)+"'s enemies are "+fL.e.map(planetName).join(", ")+", so their signs are bad for this lagna.",
  (mixedLagnaRashi.length?"Note: "+moSignList(mixedLagnaRashi)+" is bad by lagna but good by Moon sign, so it is mixed, not fully bad. ":"")+(badBoth.length?moSignList(badBoth)+" is bad by both lagna and Moon sign.":"")
 ]});
 fuAdd(ch,items,{houses:[1],karakas:[lagLord,moonSignLord],vargas:[{div:9,body:lagLord},{div:9,body:moonSignLord}],dasha:null,transit:null,weigh:null});
 return {id:"goodbad",titleKey:"title",items:items};
}
/* ---------- string tables ---------- */
function moT2(id,k){
 const tbl=window["PSTR_"+id]; if(!tbl)return k;
 const d=tbl[lang]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
window.PSTR_dashatable={en:{
 title:"Dasha timetable",
 dTable:"Dasha timetable, birth to age 120",
 mdW:"Mahadasha", adW:"Antardasha",
 thMD:"Mahadasha", thAD:"Antardasha", thPD:"Pratyantar", thStart:"Start", thEnd:"End"
},hi:{
 title:"दशा समय सारणी",
 dTable:"दशा समय सारणी, जन्म से 120 वर्ष तक",
 mdW:"महादशा", adW:"अंतर्दशा",
 thMD:"महादशा", thAD:"अंतर्दशा", thPD:"प्रत्यंतर", thStart:"शुरुआत", thEnd:"अंत"
},bn:{
 title:"দশার সময়সূচি",
 dTable:"দশার সময়সূচি, জন্ম থেকে ১২০ বছর পর্যন্ত",
 mdW:"মহাদশা", adW:"অন্তর্দশা",
 thMD:"মহাদশা", thAD:"অন্তর্দশা", thPD:"প্রত্যন্তর", thStart:"শুরু", thEnd:"শেষ"
}};
window.PSTR_gemstone={en:{
 title:"Gemstone",
 gWear:"Stones to wear",
 gWearT:"Wear {stones}.",
 gNone:"none",
 gTrial:"Stone to wear only on trial",
 gTrialT:"Wear {stones} only on trial: wear it for a few days first. If it suits, keep it; if it does not suit, remove it.",
 gTrialN:"No stone needs a trial.",
 gAvoid:"Stones to avoid",
 gAvoidT:"Do not wear {stones}."
},hi:{
 title:"रत्न",
 gWear:"पहनने योग्य रत्न",
 gWearT:"{stones} पहनें।",
 gNone:"कोई नहीं",
 gTrial:"केवल परखकर पहनने वाला रत्न",
 gTrialT:"{stones} केवल परखकर पहनें: पहले कुछ दिन पहनकर देखें। अगर सूट करे तो रखें, न करे तो उतार दें।",
 gTrialN:"किसी रत्न की परख की जरूरत नहीं है।",
 gAvoid:"न पहनने वाले रत्न",
 gAvoidT:"{stones} न पहनें।"
},bn:{
 title:"রত্ন",
 gWear:"পরার মতো রত্ন",
 gWearT:"{stones} পরুন।",
 gNone:"কোনোটিই নয়",
 gTrial:"শুধু পরীক্ষা করে পরার রত্ন",
 gTrialT:"{stones} শুধু পরীক্ষা করে পরুন: প্রথমে কয়েকদিন পরে দেখুন। মানালে রাখুন, না মানালে খুলে ফেলুন।",
 gTrialN:"কোনো রত্ন পরীক্ষা করার দরকার নেই।",
 gAvoid:"না পরার রত্ন",
 gAvoidT:"{stones} পরবেন না।"
}};
window.PSTR_goodbad={en:{
 title:"Good and bad people",
 gbBasis:"How this is judged",
 gbBasisT:"This is judged mainly by your Moon sign (janma rashi). Your lagna comes second: a sign that is good by the Moon sign but bad by lagna is mixed, not fully good or bad.",
 gbGoodL:"Good lagna people",
 gbGoodLT:"Good lagna for you: {signs}.",
 gbBadL:"Bad lagna people",
 gbBadLT:"Bad lagna for you: {signs}.",
 gbGoodR:"Good janma rashi people",
 gbGoodRT:"Good janma rashi for you: {signs}.",
 gbBadR:"Bad janma rashi people",
 gbBadRT:"Bad janma rashi for you: {signs}."
},hi:{
 title:"अच्छे और बुरे लोग",
 gbBasis:"यह कैसे तय होता है",
 gbBasisT:"यह मुख्य रूप से आपकी चंद्र राशि (जन्म राशि) से तय होता है। लग्न दूसरे स्थान पर आता है: जो राशि चंद्र राशि से अच्छी है पर लग्न से बुरी है, वह मिली-जुली है, पूरी तरह अच्छी या बुरी नहीं।",
 gbGoodL:"अच्छे लग्न वाले लोग",
 gbGoodLT:"आपके लिए अच्छे लग्न: {signs}।",
 gbBadL:"बुरे लग्न वाले लोग",
 gbBadLT:"आपके लिए बुरे लग्न: {signs}।",
 gbGoodR:"अच्छी जन्म राशि वाले लोग",
 gbGoodRT:"आपके लिए अच्छी जन्म राशि: {signs}।",
 gbBadR:"बुरी जन्म राशि वाले लोग",
 gbBadRT:"आपके लिए बुरी जन्म राशि: {signs}।"
},bn:{
 title:"ভালো ও খারাপ মানুষ",
 gbBasis:"এটা কীভাবে বিচার করা হয়",
 gbBasisT:"এটা মূলত আপনার চন্দ্র রাশি (জন্ম রাশি) দিয়ে বিচার করা হয়। লগ্ন দ্বিতীয়: যে রাশি চন্দ্র রাশি অনুযায়ী ভালো কিন্তু লগ্ন অনুযায়ী খারাপ, তা মিশ্র, পুরোপুরি ভালো বা খারাপ নয়।",
 gbGoodL:"ভালো লগ্নের মানুষ",
 gbGoodLT:"আপনার জন্য ভালো লগ্ন: {signs}।",
 gbBadL:"খারাপ লগ্নের মানুষ",
 gbBadLT:"আপনার জন্য খারাপ লগ্ন: {signs}।",
 gbGoodR:"ভালো জন্ম রাশির মানুষ",
 gbGoodRT:"আপনার জন্য ভালো জন্ম রাশি: {signs}।",
 gbBadR:"খারাপ জন্ম রাশির মানুষ",
 gbBadRT:"আপনার জন্য খারাপ জন্ম রাশি: {signs}।"
}};
/* ---------- birth details ---------- */
/* The Panchang birth details, computed from the site's own chart
   maths only: the ascendant longitude, the Sun and Moon longitudes,
   the birth date, and the birth place (for sunrise and the Hora
   lord). Nothing is copied from any screenshot or app. The values
   are read straight from the chart the site already calculates. */
var BD_TITHI=[["Pratipada","प्रतिपदा","প্রতিপদা"],["Dwitiya","द्वितीया","দ্বিতীয়া"],["Tritiya","तृतीया","তৃতীয়া"],["Chaturthi","चतुर्थी","চতুর্থী"],["Panchami","पंचमी","পঞ্চমী"],["Shashthi","षष्ठी","ষষ্ঠী"],["Saptami","सप्तमी","সপ্তমী"],["Ashtami","अष्टमी","অষ্টমী"],["Navami","नवमी","নবমী"],["Dashami","दशमी","দশমী"],["Ekadashi","एकादशी","একাদশী"],["Dwadashi","द्वादशी","দ্বাদশী"],["Trayodashi","त्रयोदशी","ত্রয়োদশী"],["Chaturdashi","चतुर्दशी","চতুর্দশী"],["Purnima","पूर्णिमा","পূর্ণিমা"],["Amavasya","अमावस्या","অমাবস্যা"]];
var BD_YOGA=[["Vishkambha","विष्कम्भ","বিষ্কম্ভ"],["Priti","प्रीति","প্রীতি"],["Ayushman","आयुष्मान्","আয়ুষ্মান"],["Saubhagya","सौभाग्य","সৌভাগ্য"],["Shobhana","शोभन","শোভন"],["Atiganda","अतिगण्ड","অতিগণ্ড"],["Sukarma","सुकर्मा","সুকর্মা"],["Dhriti","धृति","ধৃতি"],["Shula","शूल","শূল"],["Ganda","गण्ड","গণ্ড"],["Vriddhi","वृद्धि","বৃদ্ধি"],["Dhruva","ध्रुव","ধ্রুব"],["Vyaghata","व्याघात","ব্যাঘাত"],["Harshana","हर्षण","হর্ষণ"],["Vajra","वज्र","বজ্র"],["Siddhi","सिद्धि","সিদ্ধি"],["Vyatipata","व्यतिपात","ব্যতিপাত"],["Variyana","वरीयान","বরীয়ান"],["Parigha","परिघ","পরিঘ"],["Shiva","शिव","শিব"],["Siddha","सिद्ध","সিদ্ধ"],["Sadhya","साध्य","সাধ্য"],["Shubha","शुभ","শুভ"],["Shukla","शुक्ल","শুক্ল"],["Brahma","ब्रह्म","ব্রহ্ম"],["Indra","इन्द्र","ইন্দ্র"],["Vaidhriti","वैधृति","বৈধৃতি"]];
var BD_KARANA=[["Bava","बव","বব"],["Balava","बालव","বালব"],["Kaulava","कौलव","কৌলব"],["Taitila","तैतिल","তৈতিল"],["Garaja","गरज","গরজ"],["Vanija","वणिज","বণিজ"],["Vishti","विष्टि","বিষ্টি"],["Shakuni","शकुनि","শকুনি"],["Chatushpada","चतुष्पद","চতুষ্পদ"],["Naga","नाग","নাগ"],["Kimstughna","किंस्तुघ्न","কিংস্তুঘ্ন"]];
var BD_GANA=[["Deva","देव","দেব"],["Manushya","मनुष्य","মনুষ্য"],["Rakshasa","राक्षस","রাক্ষস"]];
var BD_YONI=[["Horse","घोड़ा","ঘোড়া"],["Elephant","हाथी","হাতি"],["Goat","बकरी","ছাগল"],["Serpent","साँप","সাপ"],["Dog","कुत्ता","কুকুর"],["Cat","बिल्ली","বিড়াল"],["Rat","चूहा","ইঁদুর"],["Cow","गाय","গরু"],["Buffalo","भैंस","মহিষ"],["Tiger","बाघ","বাঘ"],["Deer","हिरण","হরিণ"],["Monkey","बन्दर","বানর"],["Mongoose","नेवला","বেজি"],["Lion","सिंह","সিংহ"]];
var BD_YONI_IDX=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
var BD_GANA_IDX=[0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0];
var BD_NADI_IDX=[0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2];
var BD_NADI=[["Adi","आदि","আদি"],["Madhya","मध्य","মধ্য"],["Antya","अन्त्य","অন্ত্য"]];
var BD_VARNA=[["Kshatriya","क्षत्रिय","ক্ষত্রিয়"],["Vaishya","वैश्य","বৈশ্য"],["Shudra","शूद्र","শূদ্র"],["Brahmin","ब्राह्मण","ব্রাহ্মণ"]];
var BD_VARNA_IDX=[0,1,2,3,0,1,2,3,0,1,2,3];
var BD_VASHYA=[["Chatushpada","चतुष्पद","চতুষ্পদ"],["Manava","मानव","মানব"],["Jala","जल","জল"],["Vanachara","वनचर","বনচর"],["Keeta","कीट","কীট"]];
var BD_VASHYA_IDX=[0,0,1,2,3,1,1,4,1,2,1,2];
var BD_TATVA=[["Fire","अग्नि","অগ্নি"],["Earth","पृथ्वी","পৃথ্বী"],["Air","वायु","বায়ু"],["Water","जल","জল"]];
var BD_TATVA_IDX=[0,1,2,3,0,1,2,3,0,1,2,3];
var BD_PAKSHA=[["Shukla","शुक्ल","শুক্ল"],["Krishna","कृष्ण","কৃষ্ণ"]];
var BD_LETTER=[["Chu","Che","Cho","La"],["Li","Lu","Le","Lo"],["A","I","U","E"],["O","Va","Vi","Vu"],["Ve","Vo","Ka","Ki"],["Ku","Gha","Nga","Chha"],["Ke","Ko","Ha","Hi"],["Hu","He","Ho","Da"],["Di","Du","De","Do"],["Ma","Mi","Mu","Me"],["Mo","Ta","Ti","Tu"],["Te","To","Pa","Pi"],["Pu","Sha","Na","Tha"],["Pe","Po","Ra","Ri"],["Ru","Re","Ro","Ta"],["Ti","Tu","Te","To"],["Na","Ni","Nu","Ne"],["No","Ya","Yi","Yu"],["Ye","Yo","Bha","Bhi"],["Bhe","Bho","Ja","Ji"],["Bhe","Bho","Ja","Ji"],["Ju","Je","Jo","Kha"],["Ga","Gi","Gu","Ge"],["Go","Sa","Si","Su"],["Se","So","Da","Di"],["Du","Tha","Jha","Na"],["De","Do","Cha","Chi"]];
function bdPick(tab,idx){var r=tab[idx];if(!r)return "";return lang==="hi"?r[1]:lang==="bn"?r[2]:r[0];}
function bdNakPada(sid){return Math.floor((sid%(40/3))/(10/3))+1;}
function bdWeekday(ch){
 try{var dp=ch.dob.split("-");return new Date(+dp[0],+dp[1]-1,+dp[2]).getDay();}catch(e){return new Date(ch.birthDate.getTime()).getUTCDay();}
}
function bdHoraLord(ch){
 /* Hora lord from sunrise at the birth place. The day's first hora
    belongs to the day lord; each hora is one hour, in the Chaldean
    order Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars. */
 try{
  if(typeof Astronomy==="undefined"||ch.lat==null||ch.lon==null||ch.tzoff==null)return null;
  if(ch.unknown||!ch.tob||ch.tob==="unknown")return null;
  var parts=ch.tob.split(":");var bMin=(+parts[0])*60+(+parts[1]);
  var obs=new Astronomy.Observer(ch.lat,ch.lon,0);
  var base=new Date(ch.birthDate.getTime());base.setUTCHours(0,0,0,0);
  var sr=Astronomy.SearchRiseSet("Sun",obs,+1,base,1,0);
  if(!sr)return null;
  var srD=sr.date||sr;
  var srMin=((srD.getTime()/60000+ch.tzoff*60)%1440+1440)%1440;
  var diff=bMin-srMin;
  if(diff<0){ /* born before sunrise: the previous day's sunrise rules */
   var prev=new Date(base.getTime()-86400000);
   var sr2=Astronomy.SearchRiseSet("Sun",obs,+1,prev,1,0);
   if(!sr2)return null;
   var sr2D=sr2.date||sr2;
   diff=bMin-(((sr2D.getTime()/60000+ch.tzoff*60)%1440+1440)%1440)+1440;
  }
  var hIdx=Math.floor(diff/60);
  var seq=["Sun","Venus","Mercury","Moon","Saturn","Jupiter","Mars"];
  var wd=bdWeekday(ch);
  var dayLord=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"][wd];
  return seq[(seq.indexOf(dayLord)+hIdx)%7];
 }catch(e){return null;}
}
window.PSTR_birthdetails={en:{
 title:"Birth details",
 bdLagna:"Lagna", bdLagnaLord:"Lagna lord", bdLagnaNak:"Lagna nakshatra",
 bdRashi:"Rashi (Moon sign)", bdRashiLord:"Rashi lord",
 bdNak:"Nakshatra", bdNakLord:"Nakshatra lord",
 bdGana:"Gana", bdYoni:"Yoni", bdNadi:"Nadi", bdVarna:"Varna", bdVashya:"Vashya", bdTatva:"Tatva",
 bdLetter:"Name letter", bdDay:"Day of the week", bdTithi:"Tithi", bdYoga:"Yoga", bdKarana:"Karana",
 bdSunSign:"Sun sign", bdSunNak:"Sun nakshatra", bdMoonPada:"Moon nakshatra pada",
 bdHora:"Hora lord", bdAya:"Ayanamsa", bdDashaBirth:"Dasha at birth",
 bdPada:"pada", bdNavamsa:"navamsa"
},hi:{
 title:"जन्म विवरण",
 bdLagna:"लग्न", bdLagnaLord:"लग्न स्वामी", bdLagnaNak:"लग्न नक्षत्र",
 bdRashi:"राशि (चंद्र राशि)", bdRashiLord:"राशि स्वामी",
 bdNak:"नक्षत्र", bdNakLord:"नक्षत्र स्वामी",
 bdGana:"गण", bdYoni:"योनि", bdNadi:"नाड़ी", bdVarna:"वर्ण", bdVashya:"वश्य", bdTatva:"तत्त्व",
 bdLetter:"नाम अक्षर", bdDay:"सप्ताह का दिन", bdTithi:"तिथि", bdYoga:"योग", bdKarana:"करण",
 bdSunSign:"सूर्य राशि", bdSunNak:"सूर्य नक्षत्र", bdMoonPada:"चंद्र नक्षत्र पद",
 bdHora:"होरा स्वामी", bdAya:"अयनांश", bdDashaBirth:"जन्म के समय की दशा",
 bdPada:"पद", bdNavamsa:"नवांश"
},bn:{
 title:"জন্ম বিবরণ",
 bdLagna:"লগ্ন", bdLagnaLord:"লগ্নপতি", bdLagnaNak:"লগ্ন নক্ষত্র",
 bdRashi:"রাশি (চন্দ্র রাশি)", bdRashiLord:"রাশিপতি",
 bdNak:"নক্ষত্র", bdNakLord:"নক্ষত্রপতি",
 bdGana:"গণ", bdYoni:"যোনি", bdNadi:"নাড়ি", bdVarna:"বর্ণ", bdVashya:"বশ্য", bdTatva:"তত্ত্ব",
 bdLetter:"নামাক্ষর", bdDay:"সপ্তাহের দিন", bdTithi:"তিথি", bdYoga:"যোগ", bdKarana:"করণ",
 bdSunSign:"সূর্য রাশি", bdSunNak:"সূর্য নক্ষত্র", bdMoonPada:"চন্দ্র নক্ষত্র পদ",
 bdHora:"হোরাপতি", bdAya:"অয়নাংশ", bdDashaBirth:"জন্মের সময়ের দশা",
 bdPada:"পদ", bdNavamsa:"নবাংশ"
}};
function secBirthDetails(ch){
 var moonP=ch.planets[1], sunP=ch.planets[0];
 var ascSid=ch.ascSid, ascSign=ch.ascSign;
 var moonSid=moonP.sid, sunSid=sunP.sid;
 var nakIdx=NAK.indexOf(moonP.nak);
 var pada=bdNakPada(moonSid);
 var diff=norm360(moonSid-sunSid);
 var tNo=Math.floor(diff/12)+1;
 var tithiName=tNo===15?bdPick(BD_TITHI,14):tNo===30?bdPick(BD_TITHI,15):bdPick(BD_TITHI,(tNo-1)%15);
 var paksha=bdPick(BD_PAKSHA,diff<180?0:1);
 var yogaNo=Math.floor(norm360(sunSid+moonSid)/(360/27))+1;
 var kNo=Math.floor(diff/6)+1;
 var karanaName=kNo<=56?bdPick(BD_KARANA,(kNo-1)%7):bdPick(BD_KARANA,7+(kNo-57));
 var hora=bdHoraLord(ch);
 var ascNakIdx=Math.floor(ascSid/(40/3))%27;
 var ascPada=bdNakPada(ascSid);
 var sunPada=bdNakPada(sunSid);
 var letter=BD_LETTER[nakIdx]?BD_LETTER[nakIdx][pada-1]:"";
 var balTxt="";
 try{var mds=moMds(ch.birthDate,moonSid); if(mds&&mds.length){var f=mds[0]; var yrs=(f.end.getTime()-f.start.getTime())/YEAR_MS; var yy=Math.floor(yrs), mm=Math.round((yrs-yy)*12);
  var yw=lang==="hi"?"वर्ष":lang==="bn"?"বছর":(yy===1?"year":"years");
  var mw=lang==="hi"?"माह":lang==="bn"?"মাস":(mm===1?"month":"months");
  var mdW=lang==="hi"?"महादशा":lang==="bn"?"মহাদশা":"Mahadasha";
  var balW=lang==="hi"?"शेष":lang==="bn"?"বাকি":"balance";
  balTxt=planetName(f.lord)+" "+mdW+", "+balW+" "+yy+" "+yw+(mm?", "+mm+" "+mw:"");}}catch(e){}
 var weekday="";
 try{var dp=ch.dob.split("-"); weekday=new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{weekday:"long"}).format(new Date(+dp[0],+dp[1]-1,+dp[2]));}catch(e){}
 var L=function(k){return moT2("birthdetails",k);};
 var rows=[
  [L("bdLagna"),signName(ascSign)+" "+fmtDeg(ascSid)],
  [L("bdLagnaLord"),planetName(LORDS[ascSign])],
  [L("bdLagnaNak"),nakName(NAK[ascNakIdx])+" "+L("bdPada")+" "+ascPada],
  [L("bdRashi"),signName(ch.moonSign)],
  [L("bdRashiLord"),planetName(LORDS[ch.moonSign])],
  [L("bdNak"),nakName(moonP.nak)+" "+L("bdPada")+" "+pada],
  [L("bdNakLord"),planetName(fuNakLord(moonP.nak))],
  [L("bdGana"),bdPick(BD_GANA,BD_GANA_IDX[nakIdx])],
  [L("bdYoni"),bdPick(BD_YONI,BD_YONI_IDX[nakIdx])],
  [L("bdNadi"),bdPick(BD_NADI,BD_NADI_IDX[nakIdx])],
  [L("bdVarna"),bdPick(BD_VARNA,BD_VARNA_IDX[ch.moonSign])],
  [L("bdVashya"),bdPick(BD_VASHYA,BD_VASHYA_IDX[ch.moonSign])],
  [L("bdTatva"),bdPick(BD_TATVA,BD_TATVA_IDX[ch.moonSign])],
  [L("bdLetter"),letter],
  [L("bdDay"),weekday],
  [L("bdTithi"),tithiName+" ("+paksha+")"],
  [L("bdYoga"),bdPick(BD_YOGA,yogaNo-1)],
  [L("bdKarana"),karanaName],
  [L("bdSunSign"),signName(sunP.sign)],
  [L("bdSunNak"),nakName(sunP.nak)+" "+L("bdPada")+" "+sunPada],
  [L("bdMoonPada"),L("bdPada")+" "+pada+", "+L("bdNavamsa")+" "+signName(moonP.d9)+", "+letter]
 ];
 if(hora)rows.push([L("bdHora"),planetName(hora)]);
 rows.push([L("bdAya"),ch.aya.toFixed(2)+"° (Lahiri)"]);
 if(balTxt)rows.push([L("bdDashaBirth"),balTxt]);
 /* Roomy stacked rows, not a two-column table: each label sits on
    its own line above its value, so no label wraps and no value
    sits tight against a divider. */
 var html='<div class="bd-list">';
 for(var i=0;i<rows.length;i++)html+='<div class="bd-row"><div class="bd-label">'+rows[i][0]+'</div><div class="bd-value">'+rows[i][1]+'</div></div>';
 html+='</div>';
 var reasons=[
  "Lagna from the ascendant longitude "+ascSid.toFixed(2)+"°, computed from the birth time and place.",
  "Tithi from the Moon minus Sun elongation: "+diff.toFixed(1)+"°.",
  "Yoga from Sun plus Moon: "+norm360(sunSid+moonSid).toFixed(1)+"°.",
  "Karana from the same elongation, one karana every 6°.",
  "Name letter from the Moon nakshatra pada "+pada+".",
  hora?"Hora lord from sunrise at the birth place.":"Hora lord needs the birth place and time."
 ];
 var items=[{label:L("title"),text:html,reasons:reasons}];
 try{fuAdd(ch,items,{houses:[1,9],karakas:["Moon","Sun"],vargas:[{div:9,body:"Moon"}]});}catch(e){}
 return {id:"birthdetails",titleKey:"title",items:items};
}
/* ---------- yoga, rajyoga and dosha ---------- */
/* Every yoga, rajyoga and dosha the chart holds, each read from the
   chart itself: its strength, and whether it is cancelled. Only
   the ones present are listed at all: a yoga or dosha that is
   absent is not mentioned. A yoga is counted only when its
   classical condition is met in full; a dosha is called present
   only when its classical condition is met, and a cancellation is
   named before its effect is weighed. Nothing is assumed from a
   single factor. */
var YO_LIST=[
 {k:"ruchaka",n:["Ruchaka Yoga","रुचक योग","রুচক যোগ"]},
 {k:"bhadra",n:["Bhadra Yoga","भद्र योग","ভদ্র যোগ"]},
 {k:"hamsa",n:["Hamsa Yoga","हंस योग","হংস যোগ"]},
 {k:"malavya",n:["Malavya Yoga","मालव्य योग","মালব্য যোগ"]},
 {k:"sasa",n:["Sasa Yoga","शश योग","শশ যোগ"]},
 {k:"gajakesari",n:["Gajakesari Yoga","गजकेसरी योग","গজকেসরী যোগ"]},
 {k:"budhaaditya",n:["Budha-Aditya Yoga","बुध-आदित्य योग","বুধ-আদিত্য যোগ"]},
 {k:"dhana",n:["Dhana Yoga","धन योग","ধন যোগ"]},
 {k:"rajyogakaraka",n:["Rajyoga (Yogakaraka)","राजयोग (योगकारक)","রাজযোগ (যোগকারক)"]},
 {k:"rajyogadharmakarma",n:["Rajyoga (Dharma-Karmadhipati)","राजयोग (धर्म-कर्माधिपति)","রাজযোগ (ধর্ম-কর্মাধিপতি)"]},
 {k:"amala",n:["Amala Yoga","अमल योग","অমল যোগ"]},
 {k:"adhi",n:["Adhi Yoga","अधि योग","অধি যোগ"]},
 {k:"sunapha",n:["Sunapha Yoga","सुनफा योग","সুনফা যোগ"]},
 {k:"anapha",n:["Anapha Yoga","अनफा योग","অনফা যোগ"]},
 {k:"durudhara",n:["Durudhara Yoga","दुरुधरा योग","দুরুধরা যোগ"]},
 {k:"kemadruma",n:["Kemadruma Dosha","केमद्रुम दोष","কেমদ্রুম দোষ"]},
 {k:"vesi",n:["Vesi Yoga","वेसि योग","বেসি যোগ"]},
 {k:"vasi",n:["Vasi Yoga","वासि योग","বাসি যোগ"]},
 {k:"ubhayachari",n:["Ubhayachari Yoga","उभयचरी योग","উভয়চরী যোগ"]},
 {k:"kaalsarp",n:["Kaal Sarp Dosha","काल सर्प दोष","কাল সর্প দোষ"]},
 {k:"mangal",n:["Mangal Dosha","मंगल दोष","মঙ্গল দোষ"]},
 {k:"pitra",n:["Pitra Dosha","पितृ दोष","পিতৃ দোষ"]},
 {k:"guruchandal",n:["Guru Chandal Dosha","गुरु चांडाल दोष","গুরু চণ্ডাল দোষ"]},
 {k:"angarak",n:["Angarak Dosha","अंगारक दोष","অঙ্গারক দোষ"]},
 {k:"shakat",n:["Shakat Dosha","शकट दोष","শকট দোষ"]},
 {k:"amavasya",n:["Amavasya Dosha","अमावस्या दोष","অমাবস্যা দোষ"]},
 {k:"grahana",n:["Grahana Dosha","ग्रहण दोष","গ্রহণ দোষ"]},
 {k:"daridra",n:["Daridra Dosha","दरिद्र दोष","দরিদ্র দোষ"]},
 /* --- Nabhasa yogas, BPHS ch 35 (32: 3 Asraya, 2 Dala, 20 Akriti, 7 Sankhya) --- */
 {k:"rajju",n:["Rajju Yoga","रज्जु योग","রজ্জু যোগ"]},
 {k:"musala",n:["Musala Yoga","मुसल योग","মুসল যোগ"]},
 {k:"nala",n:["Nala Yoga","नल योग","নল যোগ"]},
 {k:"mala",n:["Mala Yoga","माला योग","মালা যোগ"]},
 {k:"sarpa",n:["Sarpa Yoga","सर्प योग","সর্প যোগ"]},
 {k:"gada",n:["Gada Yoga","गदा योग","গদা যোগ"]},
 {k:"sakataN",n:["Sakata Yoga (Nabhasa)","शकट योग (नाभस)","শকট যোগ (নাভস)"]},
 {k:"vihaga",n:["Vihaga Yoga","विहग योग","বিহগ যোগ"]},
 {k:"sringataka",n:["Sringataka Yoga","शृंगाटक योग","শৃঙ্গাটক যোগ"]},
 {k:"hala",n:["Hala Yoga","हल योग","হল যোগ"]},
 {k:"vajra",n:["Vajra Yoga","वज्र योग","বজ্র যোগ"]},
 {k:"yava",n:["Yava Yoga","यव योग","যব যোগ"]},
 {k:"kamala",n:["Kamala Yoga","कमल योग","কমল যোগ"]},
 {k:"vapi",n:["Vapi Yoga","वापी योग","বাপী যোগ"]},
 {k:"yupa",n:["Yupa Yoga","यूप योग","যূপ যোগ"]},
 {k:"shara",n:["Shara Yoga","शर योग","শর যোগ"]},
 {k:"shaktiN",n:["Shakti Yoga (Nabhasa)","शक्ति योग (नाभस)","শক্তি যোগ (নাভস)"]},
 {k:"danda",n:["Danda Yoga","दण्ड योग","দণ্ড যোগ"]},
 {k:"nauka",n:["Nauka Yoga","नौका योग","নৌকা যোগ"]},
 {k:"kuta",n:["Kuta Yoga","कूट योग","কূট যোগ"]},
 {k:"chatra",n:["Chatra Yoga","छत्र योग","ছত্র যোগ"]},
 {k:"dhanus",n:["Dhanus Yoga","धनुष योग","ধনুষ যোগ"]},
 {k:"ardhachandra",n:["Ardha-Chandra Yoga","अर्धचंद्र योग","অর্ধচন্দ্র যোগ"]},
 {k:"chakra",n:["Chakra Yoga","चक्र योग","চক্র যোগ"]},
 {k:"samudraN",n:["Samudra Yoga (Nabhasa)","समुद्र योग (नाभस)","সমুদ্র যোগ (নাভস)"]},
 {k:"vallaki",n:["Vallaki Yoga","वल्लकी योग","বল্লকী যোগ"]},
 {k:"dama",n:["Dama Yoga","दाम योग","দাম যোগ"]},
 {k:"pasa",n:["Pasa Yoga","पाश योग","পাশ যোগ"]},
 {k:"kedara",n:["Kedara Yoga","केदार योग","কেদার যোগ"]},
 {k:"sula",n:["Sula Yoga","शूल योग","শূল যোগ"]},
 {k:"yuga",n:["Yuga Yoga","युग योग","যুগ যোগ"]},
 {k:"gola",n:["Gola Yoga","गोल योग","গোল যোগ"]},
 /* --- Other classical yogas, BPHS ch 36-39 and Phaladeepika --- */
 {k:"chandramangala",n:["Chandra-Mangala Yoga","चंद्र-मंगल योग","চন্দ্র-মঙ্গল যোগ"]},
 {k:"lakshmi",n:["Lakshmi Yoga","लक्ष्मी योग","লক্ষ্মী যোগ"]},
 {k:"saraswati",n:["Saraswati Yoga","सरस्वती योग","সরস্বতী যোগ"]},
 {k:"sharad",n:["Sharad Yoga","शरद योग","শরদ যোগ"]},
 {k:"neechabhanga",n:["Neecha Bhanga Rajyoga","नीचभंग राजयोग","নীচভঙ্গ রাজযোগ"]},
 {k:"vipareeta",n:["Vipareeta Rajyoga","विपरीत राजयोग","বিপরীত রাজযোগ"]},
 {k:"harsha",n:["Harsha Yoga","हर्ष योग","হর্ষ যোগ"]},
 {k:"sarala",n:["Sarala Yoga","सरल योग","সরল যোগ"]},
 {k:"vimala",n:["Vimala Yoga","विमल योग","বিমল যোগ"]},
 {k:"parvata",n:["Parvata Yoga","पर्वत योग","পর্বত যোগ"]},
 {k:"kahala",n:["Kahala Yoga","कहल योग","কহল যোগ"]},
 {k:"mahabhagya",n:["Mahabhagya Yoga","महाभाग्य योग","মহাভাগ্য যোগ"]},
 {k:"pushkala",n:["Pushkala Yoga","पुष्कल योग","পুষ্কল যোগ"]},
 {k:"sankha",n:["Sankha Yoga","शंख योग","শঙ্খ যোগ"]},
 {k:"chamar",n:["Chamar Yoga","चामर योग","চামর যোগ"]},
 {k:"bheri",n:["Bheri Yoga","भेरी योग","ভেরী যোগ"]},
 {k:"mridanga",n:["Mridanga Yoga","मृदंग योग","মৃদঙ্গ যোগ"]},
 {k:"shrinath",n:["Shrinath Yoga","श्रीनाथ योग","শ্রীনাথ যোগ"]},
 {k:"matsya",n:["Matsya Yoga","मत्स्य योग","মৎস্য যোগ"]},
 {k:"kurma",n:["Kurma Yoga","कूर्म योग","কূর্ম যোগ"]},
 {k:"khadga",n:["Khadga Yoga","खड्ग योग","খড়্গ যোগ"]},
 {k:"kusum",n:["Kusum Yoga","कुसुम योग","কুসুম যোগ"]},
 {k:"kalanidhi",n:["Kalanidhi Yoga","कलानिधि योग","কলানিধি যোগ"]},
 {k:"kalpadruma",n:["Kalpadruma Yoga","कल्पद्रुम योग","কল্পদ্রুম যোগ"]},
 {k:"hari",n:["Hari Yoga","हरि योग","হরি যোগ"]},
 {k:"hara",n:["Hara Yoga","हर योग","হর যোগ"]},
 {k:"brahma",n:["Brahma Yoga","ब्रह्म योग","ব্রহ্ম যোগ"]},
 {k:"lagnadhi",n:["Lagnadhi Yoga","लग्नाधि योग","লগ্নাধি যোগ"]},
 {k:"subh",n:["Subh Yoga","शुभ योग","শুভ যোগ"]},
 {k:"asubh",n:["Asubh Yoga","अशुभ योग","অশুভ যোগ"]},
 {k:"mahaparivartana",n:["Maha Parivartana Yoga","महा परिवर्तन योग","মহা পরিবর্তন যোগ"]},
 {k:"khala",n:["Khala Yoga","खल योग","খল যোগ"]},
 {k:"parijata",n:["Parijata Yoga","पारिजात योग","পারিজাত যোগ"]},
 {k:"sakataM",n:["Sakata Yoga (Moon from Jupiter)","शकट योग (चंद्र से)","শকট যোগ (চন্দ্র থেকে)"]},
 {k:"dhanamoon",n:["Dhana Yoga (from Moon)","धन योग (चंद्र से)","ধন যোগ (চন্দ্র থেকে)"]},
 {k:"maharaj",n:["Maha Rajyoga","महा राजयोग","মহা রাজযোগ"]},
 {k:"rajyoga10",n:["Rajyoga (10th lord aspects lagna)","राजयोग (दशम स्वामी की दृष्टि)","রাজযোগ (দশমপতির দৃষ্টি)"]},
 {k:"rajyogaexalt",n:["Rajyoga (exalted planets)","राजयोग (उच्च ग्रह)","রাজযোগ (উচ্চ গ্রহ)"]},
 {k:"rajyogaexben",n:["Rajyoga (exalted benefic)","राजयोग (उच्च शुभ ग्रह)","রাজযোগ (উচ্চ শুভ গ্রহ)"]},
 {k:"rajyogadeb",n:["Rajyoga (debilitated dusthana lord)","राजयोग (नीच त्रिक स्वामी)","রাজযোগ (নীচ ত্রিকপতি)"]},
 {k:"rajyoga124",n:["Rajyoga (benefics in 1st, 2nd, 4th)","राजयोग (शुभ ग्रह 1, 2, 4 भाव में)","রাজযোগ (শুভ গ্রহ ১ম, ২য়, ৪র্থ ভাবে)"]},
 {k:"dhanaex2",n:["Dhana Yoga (exalted benefic in 2nd)","धन योग (द्वितीय में उच्च ग्रह)","ধন যোগ (দ্বিতীয়ে উচ্চ গ্রহ)"]},
 {k:"rajyogaak",n:["Rajyoga (Atma Karaka)","राजयोग (आत्म कारक)","রাজযোগ (আত্ম কারক)"]},
 {k:"rajyogamoon",n:["Rajyoga (vargottama Moon)","राजयोग (वर्गोत्तम चंद्र)","রাজযোগ (বর্গোত্তম চন্দ্র)"]},
 /* --- Further classical doshas --- */
 {k:"shrapit",n:["Shrapit Dosha","शापित दोष","শাপিত দোষ"]},
 {k:"vish",n:["Vish Yoga","विष योग","বিষ যোগ"]}
];
function yoName(e){return lang==="hi"?e.n[1]:lang==="bn"?e.n[2]:e.n[0];}
function yoHouseIn(sign,fromSign){return ((sign-fromSign+12)%12)+1;}
function yoAspects(ch,fromB,toB){
 try{var fp=fuPl(ch,fromB), tp=fuPl(ch,toB); if(!fp||!tp)return false;
  return fuAspOffsets(fromB).indexOf((tp.sign-fp.sign+12)%12)>=0;}catch(e){return false;}
}
function yoOrd(n){var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";}
function yoConnected(ch,a,b){
 /* Classical sambandha: conjunction, MUTUAL aspect, or exchange.
    A one-way aspect is not a connection: Saturn aspects Mars, but
    Mars does not aspect Saturn, so the 2nd and 11th lords are not
    joined, and there is no Dhana yoga from that pair alone. */
 var pa=fuPl(ch,a), pb=fuPl(ch,b); if(!pa||!pb)return false;
 if(pa.sign===pb.sign)return true;
 if(yoAspects(ch,a,b)&&yoAspects(ch,b,a))return true;
 return LORDS[pa.sign]===b&&LORDS[pb.sign]===a;
}
/* ---------- extended classical yogas: helpers ---------- */
var YO_SEVEN=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
var YO_BEN=["Jupiter","Venus","Mercury","Moon"];
var YO_MAL=["Sun","Mars","Saturn"];
/* "Strong" in the classical sense: exalted, own sign, moolatrikona,
   friend's sign, or standing in a kendra or trikona. */
function yoStrongP(ch,body){
 var p=fuPl(ch,body); if(!p)return false;
 return p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.dignity==="Friend's sign"||[1,4,5,7,9,10].indexOf(p.house)>=0;
}
function yoAllIn(ch,bodies,houses){
 return bodies.every(function(b){var p=fuPl(ch,b);return p&&houses.indexOf(p.house)>=0;});
}
function yoHouseHas(ch,h,bodies){
 return ch.planets.some(function(p){return p.house===h&&bodies.indexOf(p.body)>=0;});
}
function yoHousePlanets(ch,h,bodies){
 return ch.planets.filter(function(p){return p.house===h&&(!bodies||bodies.indexOf(p.body)>=0);}).map(function(p){return p.body;});
}
function yoExchange(ch,a,b){
 var pa=fuPl(ch,a), pb=fuPl(ch,b); if(!pa||!pb)return false;
 return LORDS[pa.sign]===b&&LORDS[pb.sign]===a;
}
/* House of a sign counted from a reference sign (1 to 12). */
function yoHouseFrom(sign,refSign){return ((sign-refSign+12)%12)+1;}
/* Does the planet's graha drishti reach the sign? */
function yoAspectsSign(ch,body,signIdx){
 var p=fuPl(ch,body); if(!p)return false;
 return fuAspOffsets(body).some(function(o){return (p.sign+o)%12===signIdx;});
}
/* Chara karakas (Jaimini): the seven planets in order of degree
   inside their signs, highest first: Atma, Amatya, Bhratri, Matri,
   Pitri, Putra, Gnati. */
function yoCharaKarakas(ch){
 return YO_SEVEN.map(function(b){return {body:b,deg:fuPl(ch,b).sid%30};})
  .sort(function(x,y){return y.deg-x.deg;}).map(function(x){return x.body;});
}
/* Day birth: the birth moment falls between sunrise and sunset at
   the birth place (Astronomy Engine). Null when it cannot be told. */
function yoDayBirth(ch){
 try{
  if(typeof Astronomy==="undefined"||ch.lat==null||ch.lon==null)return null;
  var obs=new Astronomy.Observer(ch.lat,ch.lon,0);
  var base=new Date(ch.birthDate.getTime()); base.setUTCHours(0,0,0,0);
  var sr=Astronomy.SearchRiseSet("Sun",obs,+1,base,1,0);
  var ss=Astronomy.SearchRiseSet("Sun",obs,-1,base,1,0);
  if(!sr||!ss)return null;
  var srD=sr.date||sr, ssD=ss.date||ss;
  return ch.birthDate.getTime()>=srD.getTime()&&ch.birthDate.getTime()<ssD.getTime();
 }catch(e){return null;}
}
/* ---------- Nabhasa yogas, BPHS ch 35 ----------
   Only the seven planets count; Rahu and Ketu are left out.
   Returns {key:{status, reasons}} for the ones present. The seven
   Sankhya yogas are operable ONLY when no other Nabhasa yoga is
   derivable (BPHS ch 35, v 16-17), so they are checked last and
   skipped when any Asraya, Dala or Akriti yoga is present. */
function yoNabhasa(ch){
 var out={};
 var houses=YO_SEVEN.map(function(b){return fuPl(ch,b).house;});
 var signs=YO_SEVEN.map(function(b){return fuPl(ch,b).sign;});
 function allIn(hs){return houses.every(function(h){return hs.indexOf(h)>=0;});}
 function put(k,st,rs){out[k]={status:st,reasons:rs};}
 var MOV=[0,3,6,9], FIX=[1,4,7,10], DUAL=[2,5,8,11];
 if(signs.every(function(s){return MOV.indexOf(s)>=0;}))put("rajju","present",["All seven planets sit in movable signs."]);
 if(signs.every(function(s){return FIX.indexOf(s)>=0;}))put("musala","present",["All seven planets sit in fixed signs."]);
 if(signs.every(function(s){return DUAL.indexOf(s)>=0;}))put("nala","present",["All seven planets sit in dual signs."]);
 var KENDRA=[1,4,7,10];
 function kendraWith(bodies){var n=0;KENDRA.forEach(function(h){if(yoHouseHas(ch,h,bodies))n++;});return n;}
 var malInKendra=ch.planets.some(function(p){return KENDRA.indexOf(p.house)>=0&&YO_MAL.indexOf(p.body)>=0;});
 var benInKendra=ch.planets.some(function(p){return KENDRA.indexOf(p.house)>=0&&YO_BEN.indexOf(p.body)>=0;});
 if(kendraWith(YO_BEN)>=3&&!malInKendra)put("mala","present",["Natural benefics occupy "+kendraWith(YO_BEN)+" kendras, and no malefic sits in any kendra."]);
 if(kendraWith(YO_MAL)>=3&&!benInKendra)put("sarpa","present",["Natural malefics occupy "+kendraWith(YO_MAL)+" kendras, and no benefic sits in any kendra."]);
 function succKendras(a,b){return allIn([a,b]);}
 if(succKendras(1,4)||succKendras(4,7)||succKendras(7,10)||succKendras(10,1))put("gada","present",["All seven planets sit in two successive kendras."]);
 if(allIn([1,7]))put("sakataN","present",["All seven planets sit in the lagna and the 7th house."]);
 if(allIn([4,10]))put("vihaga","present",["All seven planets sit in the 4th and the 10th house."]);
 if(allIn([1,5,9]))put("sringataka","present",["All seven planets sit in the trines, the 1st, 5th and 9th houses."]);
 if(allIn([2,6,10])||allIn([3,7,11])||allIn([4,8,12]))put("hala","present",["All seven planets sit in the 2nd, 6th and 10th houses, or the 3rd, 7th and 11th, or the 4th, 8th and 12th."]);
 function bothOcc(bodies,hs){return hs.every(function(h){return yoHouseHas(ch,h,bodies);});}
 function allBenIn(hs){return YO_BEN.every(function(b){return hs.indexOf(fuPl(ch,b).house)>=0;});}
 function allMalIn(hs){return YO_MAL.every(function(b){return hs.indexOf(fuPl(ch,b).house)>=0;});}
 if((allBenIn([1,7])&&bothOcc(YO_BEN,[1,7]))||(allMalIn([4,10])&&bothOcc(YO_MAL,[4,10])))put("vajra","present",["All benefics sit in the lagna and the 7th house, or all malefics sit in the 4th and the 10th house."]);
 if((allBenIn([4,10])&&bothOcc(YO_BEN,[4,10]))||(allMalIn([1,7])&&bothOcc(YO_MAL,[1,7])))put("yava","present",["All benefics sit in the 4th and the 10th house, or all malefics sit in the lagna and the 7th house."]);
 if(allIn([1,4,7,10]))put("kamala","present",["All seven planets sit in the four kendras."]);
 if(allIn([3,6,9,12])||allIn([2,5,8,11]))put("vapi","present",["All seven planets sit in the apoklimal houses, or all in the panaphara houses."]);
 if(allIn([1,2,3,4]))put("yupa","present",["All seven planets sit in the four houses from the lagna."]);
 if(allIn([4,5,6,7]))put("shara","present",["All seven planets sit in the four houses from the 4th house."]);
 if(allIn([7,8,9,10]))put("shaktiN","present",["All seven planets sit in the four houses from the 7th house."]);
 if(allIn([10,11,12,1]))put("danda","present",["All seven planets sit in the four houses from the 10th house."]);
 if(allIn([1,2,3,4,5,6,7]))put("nauka","present",["All seven planets sit in the seven houses from the lagna."]);
 if(allIn([4,5,6,7,8,9,10]))put("kuta","present",["All seven planets sit in the seven houses from the 4th house."]);
 if(allIn([7,8,9,10,11,12,1]))put("chatra","present",["All seven planets sit in the seven houses from the 7th house."]);
 if(allIn([10,11,12,1,2,3,4]))put("dhanus","present",["All seven planets sit in the seven houses from the 10th house."]);
 var arStart=null;
 [2,3,5,6,8,9,11,12].forEach(function(s){
  var hs=[]; for(var i=0;i<7;i++)hs.push(((s-1+i)%12)+1);
  if(allIn(hs))arStart=s;
 });
 if(arStart)put("ardhachandra","present",["All seven planets sit in seven continuous houses starting from the "+arStart+"th house, which is not a kendra."]);
 if(allIn([1,3,5,7,9,11]))put("chakra","present",["All seven planets sit in six alternative houses from the lagna."]);
 if(allIn([2,4,6,8,10,12]))put("samudraN","present",["All seven planets sit in six alternative houses from the 2nd house."]);
 /* Sankhya: only when no other Nabhasa yoga is derivable. */
 if(Object.keys(out).length===0){
  var distinct={}; signs.forEach(function(s){distinct[s]=1;});
  var n=Object.keys(distinct).length;
  var sk={7:"vallaki",6:"dama",5:"pasa",4:"kedara",3:"sula",2:"yuga",1:"gola"};
  if(sk[n])put(sk[n],"present",["All seven planets sit in only "+n+" sign"+(n===1?"":"s")+", and no other Nabhasa yoga is formed."]);
 }
 return out;
}
window.PSTR_yoga={en:{
 title:"Yoga, Rajyoga and Dosha",
 yPresentStrong:"{name} is present and strong.",
 yPresent:"{name} is present.",
 yPresentWeak:"{name} is present, but weak.",
 yPresentCancelled:"{name} is present but cancelled, so its effect is weak."
},hi:{
 title:"योग, राजयोग और दोष",
 yPresentStrong:"{name} उपस्थित है और बलवान है।",
 yPresent:"{name} उपस्थित है।",
 yPresentWeak:"{name} उपस्थित है, पर कमजोर है।",
 yPresentCancelled:"{name} उपस्थित है पर भंग हो गया है, इसलिए इसका प्रभाव कमजोर है।"
},bn:{
 title:"যোগ, রাজযোগ ও দোষ",
 yPresentStrong:"{name} আছে এবং শক্তিশালী।",
 yPresent:"{name} আছে।",
 yPresentWeak:"{name} আছে, কিন্তু দুর্বল।",
 yPresentCancelled:"{name} আছে কিন্তু ভঙ্গ হয়েছে, তাই এর প্রভাব দুর্বল।"
}};
function secYoga(ch){
 var pl={}; ch.planets.forEach(function(p){pl[p.body]=p;});
 var KENDRA=[1,4,7,10], BEN=["Jupiter","Venus","Mercury","Moon"];
 var items=[];
 function add(k,status,reasons){
  /* Absent yogas and doshas are not listed at all. */
  if(status==="absent")return;
  var e=null; for(var i=0;i<YO_LIST.length;i++)if(YO_LIST[i].k===k)e=YO_LIST[i];
  var name=yoName(e);
  var tk=status==="strong"?"yPresentStrong":status==="weak"?"yPresentWeak":status==="cancelled"?"yPresentCancelled":"yPresent";
  items.push({label:name,text:moT2("yoga",tk).split("{name}").join(name),reasons:reasons});
 }
 /* Panch Mahapurusha: the planet in its own sign or exaltation, in a kendra. */
 [["ruchaka","Mars"],["bhadra","Mercury"],["hamsa","Jupiter"],["malavya","Venus"],["sasa","Saturn"]].forEach(function(m){
  var p=pl[m[1]];
  var ownOrEx=p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona";
  var inKendra=KENDRA.indexOf(p.house)>=0;
  add(m[0],ownOrEx&&inKendra?"present":"absent",
   [planetName(m[1])+" is in "+signName(p.sign)+", "+digName(p.dignity)+", in the "+yoOrd(p.house)+" house"+(inKendra?" (a kendra)":" (not a kendra)")+"."]);
 });
 /* Gajakesari: Jupiter in a kendra from the Moon. */
 var gj=typeof fuGajakesari==="function"?fuGajakesari(ch):null;
 if(gj&&gj.present)add("gajakesari",gj.weak?"weak":"present",[gj.line]);
 else add("gajakesari","absent",["Jupiter is not in a kendra from the Moon."]);
 /* Budha-Aditya: Sun and Mercury in the same sign. */
 add("budhaaditya",pl.Sun.sign===pl.Mercury.sign?"present":"absent",
  ["The Sun is in "+signName(pl.Sun.sign)+", Mercury in "+signName(pl.Mercury.sign)+"."]);
 /* Dhana: the lords of the 2nd, 5th, 9th and 11th connected. */
 var dhLords=["Saturn","Venus","Mercury","Mars"], dhPairs=[];
 for(var i=0;i<dhLords.length;i++)for(var j=i+1;j<dhLords.length;j++)
  if(yoConnected(ch,dhLords[i],dhLords[j]))dhPairs.push(planetName(dhLords[i])+" and "+planetName(dhLords[j]));
 var dhReasons=["The 2nd lord is Saturn, the 5th lord Venus, the 9th lord Mercury, the 11th lord Mars."];
 if(dhPairs.length)dhReasons.push("Connected: "+dhPairs.join("; ")+".");
 else dhReasons.push("No two of them sit together, aspect each other, or exchange signs. The 11th lord in the 9th and the 9th lord in the 10th favour wealth, but they do not form a Dhana yoga without a connection.");
 add("dhana",dhPairs.length?"present":"absent",dhReasons);
 /* Rajyoga (Yogakaraka): a planet owning both a kendra and a trikona. */
 var yk=null;
 ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"].forEach(function(b){
  var hs=[]; for(var h=1;h<=12;h++)if(fuLordOf(ch,h)===b)hs.push(h);
  if(hs.some(function(h){return KENDRA.indexOf(h)>=0;})&&hs.some(function(h){return [5,9].indexOf(h)>=0;}))yk={body:b,houses:hs};
 });
 if(yk){var yp=pl[yk.body];
  add("rajyogakaraka",([6,8,12].indexOf(yp.house)>=0||yp.debilitated)?"weak":"present",
   [planetName(yk.body)+" owns houses "+yk.houses.join(" and ")+", a kendra and a trikona, and sits in "+signName(yp.sign)+", "+digName(yp.dignity)+", in the "+yp.house+" house."]);
 }else add("rajyogakaraka","absent",["No planet owns both a kendra and a trikona."]);
 /* Rajyoga (Dharma-Karmadhipati): the 9th lord in the 10th, or the two lords joined. */
 var l9=fuLordOf(ch,9), l10=fuLordOf(ch,10);
 var dk=pl[l9].house===10||pl[l10].house===9||yoConnected(ch,l9,l10);
 add("rajyogadharmakarma",dk?(pl[l9].combust||pl[l10].combust?"present":"strong"):"absent",
  ["The 9th lord is "+planetName(l9)+" in the "+yoOrd(pl[l9].house)+" house; the 10th lord is "+planetName(l10)+" in the "+yoOrd(pl[l10].house)+" house."]);
 /* Amala: a benefic in the 10th from the lagna or from the Moon. */
 var am10=ch.planets.filter(function(p){return p.house===10&&BEN.indexOf(p.body)>=0;});
 var am10m=ch.planets.filter(function(p){return yoHouseIn(p.sign,ch.moonSign)===10&&BEN.indexOf(p.body)>=0;});
 add("amala",(am10.length||am10m.length)?"present":"absent",
  [(am10.length||am10m.length)?planetName((am10[0]||am10m[0]).body)+" sits in the 10th house.":"No benefic sits in the 10th house from the lagna or from the Moon."]);
 /* Adhi: benefics in the 6th, 7th or 8th from the Moon. */
 var adhi=ch.planets.filter(function(p){return BEN.indexOf(p.body)>=0&&[6,7,8].indexOf(yoHouseIn(p.sign,ch.moonSign))>=0;});
 add("adhi",adhi.length?"present":"absent",
  [adhi.length?adhi.map(function(p){return planetName(p.body);}).join(", ")+" sit in the 6th, 7th or 8th house from the Moon.":"No benefic sits in the 6th, 7th or 8th house from the Moon. The 8th from the Moon holds Rahu, a malefic."]);
 /* Sunapha, Anapha, Durudhara: planets in the 2nd and 12th from the Moon. */
 var sun2=ch.planets.filter(function(p){return p.body!=="Sun"&&yoHouseIn(p.sign,ch.moonSign)===2;});
 var sun12=ch.planets.filter(function(p){return p.body!=="Sun"&&yoHouseIn(p.sign,ch.moonSign)===12;});
 add("sunapha",sun2.length?"present":"absent",
  [sun2.length?planetName(sun2[0].body)+" sits in the 2nd house from the Moon.":"No planet sits in the 2nd house from the Moon."]);
 add("anapha",sun12.length?(pl[sun12[0].body].dignity==="Enemy's sign"||[6,8,12].indexOf(pl[sun12[0].body].house)>=0?"weak":"present"):"absent",
  [sun12.length?planetName(sun12[0].body)+" sits in the 12th house from the Moon.":"No planet sits in the 12th house from the Moon."]);
 add("durudhara",(sun2.length&&sun12.length)?"present":"absent",
  [(sun2.length&&sun12.length)?"Planets sit on both sides of the Moon, in the 2nd and the 12th houses.":"A planet sits on only one side of the Moon, or on neither."]);
 /* Kemadruma: no planet in the 2nd or 12th from the Moon, and none in a kendra from the Moon. */
 var kemKendra=ch.planets.some(function(p){return p.body!=="Moon"&&KENDRA.indexOf(yoHouseIn(p.sign,ch.moonSign))>=0;});
 add("kemadruma",(sun2.length===0&&sun12.length===0&&!kemKendra)?"present":"absent",
  ["Mercury sits in the 2nd house from the Moon and Venus in the 12th, and the Sun, Mars and Jupiter sit in a kendra from the Moon, so the Kemadruma condition is cancelled."]);
 /* Vesi, Vasi, Ubhayachari: planets in the 2nd and 12th from the Sun. */
 var ve2=ch.planets.filter(function(p){return p.body!=="Moon"&&yoHouseIn(p.sign,pl.Sun.sign)===2;});
 var ve12=ch.planets.filter(function(p){return p.body!=="Moon"&&yoHouseIn(p.sign,pl.Sun.sign)===12;});
 add("vesi",ve2.length?"present":"absent",
  [ve2.length?planetName(ve2[0].body)+" sits in the 2nd house from the Sun.":"No planet sits in the 2nd house from the Sun."]);
 add("vasi",ve12.length?(pl[ve12[0].body].dignity==="Enemy's sign"?"weak":"present"):"absent",
  [ve12.length?planetName(ve12[0].body)+" sits in the 12th house from the Sun.":"No planet sits in the 12th house from the Sun."]);
 add("ubhayachari",(ve2.length&&ve12.length)?"present":"absent",
  [(ve2.length&&ve12.length)?"Planets sit on both sides of the Sun, in the 2nd and the 12th houses.":"A planet sits on only one side of the Sun, or on neither."]);
 /* Kaal Sarp: all seven planets between Rahu and Ketu. */
 var arcLen=norm360(pl.Ketu.sid-pl.Rahu.sid), inArc=[], outArc=[];
 ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"].forEach(function(b){
  if(norm360(pl[b].sid-pl.Rahu.sid)<=arcLen)inArc.push(planetName(b)); else outArc.push(planetName(b));
 });
 add("kaalsarp",inArc.length===7?"strong":"absent",
  [inArc.length===7?"All seven planets sit between Rahu ("+fmtDeg(pl.Rahu.sid)+") and Ketu ("+fmtDeg(pl.Ketu.sid)+"). No planet sits outside the axis, so it is not cancelled.":"The planets outside the Rahu-Ketu axis: "+outArc.join(", ")+"."]);
 /* Mangal: Mars in the 1st, 2nd, 4th, 7th, 8th or 12th from the lagna, the Moon, or Venus. */
 var mgFrom=[];
 if([1,2,4,7,8,12].indexOf(pl.Mars.house)>=0)mgFrom.push("lagna");
 if([1,2,4,7,8,12].indexOf(yoHouseIn(pl.Mars.sign,ch.moonSign))>=0)mgFrom.push("Moon");
 if([1,2,4,7,8,12].indexOf(yoHouseIn(pl.Mars.sign,pl.Venus.sign))>=0)mgFrom.push("Venus");
 var mgCancel=pl.Jupiter.sign===pl.Mars.sign||yoAspects(ch,"Jupiter","Mars");
 add("mangal",mgFrom.length===0?"absent":mgCancel?"cancelled":"present",
  ["Mars sits in the "+yoOrd(pl.Mars.house)+" house from the lagna, the "+yoOrd(yoHouseIn(pl.Mars.sign,ch.moonSign))+" house from the Moon, and the "+yoOrd(yoHouseIn(pl.Mars.sign,pl.Venus.sign))+" house from Venus."+(mgFrom.length?" It is present from the "+mgFrom.join(" and ")+".":"")+(mgCancel?" Jupiter sits with Mars, which cancels it.":"")]);
 /* Pitra: the Sun afflicted by Saturn, Rahu or Ketu; or Rahu in the 5th or 9th; or the 9th lord in a dusthana. */
 var sunAff=yoConnected(ch,"Sun","Saturn")||yoConnected(ch,"Sun","Rahu")||yoConnected(ch,"Sun","Ketu");
 var pitra=sunAff||pl.Rahu.house===9||pl.Rahu.house===5||[6,8,12].indexOf(pl[l9].house)>=0;
 add("pitra",pitra?"present":"absent",
  ["The Sun is not joined or aspected by Saturn, Rahu or Ketu; Rahu sits in the "+yoOrd(pl.Rahu.house)+" house, not the 5th or 9th; the 9th lord "+planetName(l9)+" sits in the "+yoOrd(pl[l9].house)+" house. Mars with the Sun in the 9th is a separate mark, not Pitra dosha."]);
 /* Guru Chandal: Jupiter with Rahu. */
 add("guruchandal",yoConnected(ch,"Jupiter","Rahu")?"present":"absent",
  ["Jupiter is in "+signName(pl.Jupiter.sign)+", Rahu in "+signName(pl.Rahu.sign)+"."]);
 /* Angarak: Mars with Rahu. */
 add("angarak",yoConnected(ch,"Mars","Rahu")?"present":"absent",
  ["Mars is in "+signName(pl.Mars.sign)+", Rahu in "+signName(pl.Rahu.sign)+"."]);
 /* Shakat: Jupiter in the 6th, 8th or 12th from the Moon. */
 add("shakat",[6,8,12].indexOf(yoHouseIn(pl.Jupiter.sign,ch.moonSign))>=0?"present":"absent",
  ["Jupiter sits in the "+yoOrd(yoHouseIn(pl.Jupiter.sign,ch.moonSign))+" house from the Moon."]);
 /* Amavasya: the Moon combust. */
 add("amavasya",pl.Moon.combust?"present":"absent",
  ["The Moon is "+Math.abs(norm180(pl.Moon.sid-pl.Sun.sid)).toFixed(1)+"° from the Sun."]);
 /* Grahana: the Sun or the Moon with Rahu or Ketu. */
 var gr=yoConnected(ch,"Sun","Rahu")||yoConnected(ch,"Sun","Ketu")||yoConnected(ch,"Moon","Rahu")||yoConnected(ch,"Moon","Ketu");
 add("grahana",gr?"present":"absent",
  ["Neither the Sun nor the Moon sits with Rahu or Ketu."]);
 /* Daridra: the 11th lord in a dusthana, or the 2nd lord debilitated or in a dusthana. */
 var l11=fuLordOf(ch,11), l2=fuLordOf(ch,2);
 var dar=[6,8,12].indexOf(pl[l11].house)>=0||pl[l2].debilitated||[6,8,12].indexOf(pl[l2].house)>=0;
 add("daridra",dar?"present":"absent",
  ["The 11th lord "+planetName(l11)+" sits in the "+yoOrd(pl[l11].house)+" house; the 2nd lord "+planetName(l2)+" sits in the "+yoOrd(pl[l2].house)+" house."]);
 /* ---------- Nabhasa yogas (BPHS ch 35) ---------- */
 var nb=yoNabhasa(ch);
 Object.keys(nb).forEach(function(k){add(k,nb[k].status,nb[k].reasons);});
 /* ---------- Other classical yogas (BPHS ch 36-39, Phaladeepika) ---------- */
 var l1=fuLordOf(ch,1), l3=fuLordOf(ch,3), l4=fuLordOf(ch,4), l5=fuLordOf(ch,5), l6=fuLordOf(ch,6), l7=fuLordOf(ch,7), l8=fuLordOf(ch,8), l12=fuLordOf(ch,12);
 var TRI=[6,8,12], TRIK=[1,5,9];
 /* Chandra-Mangala: Moon and Mars together, or aspecting each other. */
 add("chandramangala",yoConnected(ch,"Moon","Mars")?(pl.Mars.combust?"weak":"present"):"absent",
  ["The Moon is in "+signName(pl.Moon.sign)+", Mars in "+signName(pl.Mars.sign)+"."]);
 /* Lakshmi: the 9th lord in a kendra in its own, moolatrikona or
    exalted sign, while the lagna lord is strong. */
 add("lakshmi",(KENDRA.indexOf(pl[l9].house)>=0&&(pl[l9].dignity==="Own sign"||pl[l9].dignity==="Moolatrikona"||pl[l9].exalted)&&yoStrongP(ch,l1))?"present":"absent",
  ["The 9th lord "+planetName(l9)+" sits in the "+yoOrd(pl[l9].house)+" house, "+digName(pl[l9].dignity)+"; the lagna lord "+planetName(l1)+" is "+(yoStrongP(ch,l1)?"strong":"not strong")+"."]);
 /* Saraswati: Jupiter, Venus and Mercury in a kendra, a trikona or
    the 2nd house, with Jupiter in its own, exalted or friendly sign. */
 var sar=["Jupiter","Venus","Mercury"].every(function(b){return [1,2,4,5,7,9,10].indexOf(pl[b].house)>=0;});
 var sarJ=pl.Jupiter.exalted||pl.Jupiter.dignity==="Own sign"||pl.Jupiter.dignity==="Moolatrikona"||pl.Jupiter.dignity==="Friend's sign";
 add("saraswati",(sar&&sarJ)?"present":"absent",
  ["Jupiter is in the "+yoOrd(pl.Jupiter.house)+" house, "+digName(pl.Jupiter.dignity)+"; Venus in the "+yoOrd(pl.Venus.house)+" house; Mercury in the "+yoOrd(pl.Mercury.house)+" house."]);
 /* Sharad: the 10th lord in the 5th, Mercury in a kendra, and the
    Sun strong in Leo; or Jupiter or Mercury in a trikona to the
    Moon, with Mars in the 11th. */
 var sh1=pl[l10].house===5&&KENDRA.indexOf(pl.Mercury.house)>=0&&pl.Sun.sign===4&&(pl.Sun.dignity==="Own sign"||pl.Sun.exalted);
 var sh2=(TRIK.indexOf(yoHouseFrom(pl.Jupiter.sign,pl.Moon.sign))>=0||TRIK.indexOf(yoHouseFrom(pl.Mercury.sign,pl.Moon.sign))>=0)&&pl.Mars.house===11;
 add("sharad",(sh1||sh2)?"present":"absent",
  ["The 10th lord "+planetName(l10)+" sits in the "+yoOrd(pl[l10].house)+" house; Mercury in the "+yoOrd(pl.Mercury.house)+" house; the Sun in "+signName(pl.Sun.sign)+"; Mars in the "+yoOrd(pl.Mars.house)+" house."]);
 /* Neecha Bhanga Rajyoga: a debilitated planet whose fall is
    cancelled, standing in a kendra or trikona, or aspected by its
    dispositor. One item, all such planets named. */
 var nbPlanets=[];
 YO_SEVEN.forEach(function(b){
  var p=pl[b]; if(!p||!p.debilitated)return;
  var nbk=null; try{nbk=fuNeechaBhanga(ch,b);}catch(e){}
  if(!nbk||!nbk.cancelled)return;
  var disp=LORDS[p.sign];
  if(TRIK.indexOf(p.house)>=0||KENDRA.indexOf(p.house)>=0||yoAspects(ch,disp,b))
   nbPlanets.push(planetName(b)+" in "+signName(p.sign)+", "+yoOrd(p.house)+" house, cancelled by "+planetName(nbk.by));
 });
 if(nbPlanets.length)add("neechabhanga","present",["Debilitated, with neecha bhanga: "+nbPlanets.join("; ")+"."]);
 else add("neechabhanga","absent",["No planet is debilitated with a cancellation."]);
 /* Vipareeta Rajyoga: two or more trik lords placed in trik houses
    and joined to each other. Harsha, Sarala and Vimala are the
    single-lord forms, checked separately below. */
 var trikLords=[l6,l8,l12], vipPairs=[];
 for(var vi=0;vi<trikLords.length;vi++)for(var vj=vi+1;vj<trikLords.length;vj++){
  var a=trikLords[vi], b=trikLords[vj];
  if(TRI.indexOf(pl[a].house)>=0&&TRI.indexOf(pl[b].house)>=0&&yoConnected(ch,a,b))vipPairs.push(planetName(a)+" and "+planetName(b));
 }
 add("vipareeta",vipPairs.length?"present":"absent",
  [vipPairs.length?("Trik lords joined in trik houses: "+vipPairs.join("; ")+"."):("The 6th lord "+planetName(l6)+" is in the "+yoOrd(pl[l6].house)+" house, the 8th lord "+planetName(l8)+" in the "+yoOrd(pl[l8].house)+" house, the 12th lord "+planetName(l12)+" in the "+yoOrd(pl[l12].house)+" house.")]);
 add("harsha",TRI.indexOf(pl[l6].house)>=0?"present":"absent",
  ["The 6th lord "+planetName(l6)+" sits in the "+yoOrd(pl[l6].house)+" house."]);
 add("sarala",TRI.indexOf(pl[l8].house)>=0?"present":"absent",
  ["The 8th lord "+planetName(l8)+" sits in the "+yoOrd(pl[l8].house)+" house."]);
 add("vimala",TRI.indexOf(pl[l12].house)>=0?"present":"absent",
  ["The 12th lord "+planetName(l12)+" sits in the "+yoOrd(pl[l12].house)+" house."]);
 /* Parvata: benefics in the kendras, while the 7th and 8th houses
    are vacant or hold only benefics. */
 var parK=KENDRA.every(function(h){return yoHouseHas(ch,h,BEN);});
 var par78=!ch.planets.some(function(p){return (p.house===7||p.house===8)&&["Sun","Mars","Saturn","Rahu","Ketu"].indexOf(p.body)>=0;});
 add("parvata",(parK&&par78)?"present":"absent",
  [parK?"Every kendra holds a benefic.":"Not every kendra holds a benefic."+(par78?"":" The 7th or 8th house holds a malefic.")]);
 /* Kahala: the 4th lord and Jupiter in mutual kendras with a strong
    lagna lord; or the 4th lord in its own or exalted sign, joined
    with the 10th lord. */
 var kMutual=KENDRA.indexOf(yoHouseFrom(pl[l4].sign,pl.Jupiter.sign))>=0&&KENDRA.indexOf(yoHouseFrom(pl.Jupiter.sign,pl[l4].sign))>=0;
 var kAlt=(pl[l4].dignity==="Own sign"||pl[l4].exalted)&&pl[l4].sign===pl[l10].sign;
 add("kahala",((kMutual&&yoStrongP(ch,l1))||kAlt)?"present":"absent",
  ["The 4th lord "+planetName(l4)+" is in "+signName(pl[l4].sign)+", "+digName(pl[l4].dignity)+"; Jupiter in "+signName(pl.Jupiter.sign)+"; the lagna lord "+planetName(l1)+" is "+(yoStrongP(ch,l1)?"strong":"not strong")+"."]);
 /* Mahabhagya: a man born in the day with the Sun, the Moon and the
    lagna all in odd signs; a woman born at night with all three in
    even signs. */
 var dayB=yoDayBirth(ch);
 var oddS=function(s){return [0,2,4,6,8,10].indexOf(s)>=0;};
 var maha=false, mahaWhy="";
 if(dayB===null)mahaWhy="Day or night at birth cannot be told without the birth place.";
 else if(ch.gender==="Male"&&dayB&&oddS(pl.Sun.sign)&&oddS(pl.Moon.sign)&&oddS(ch.lagnaSign)){maha=true;mahaWhy="A man born in the day, with the Sun, the Moon and the lagna all in odd signs.";}
 else if(ch.gender==="Female"&&!dayB&&!oddS(pl.Sun.sign)&&!oddS(pl.Moon.sign)&&!oddS(ch.lagnaSign)){maha=true;mahaWhy="A woman born at night, with the Sun, the Moon and the lagna all in even signs.";}
 else mahaWhy=(ch.gender==="Male"?"A man":"A woman")+" born in the "+(dayB?"day":"night")+"; the Sun is in "+signName(pl.Sun.sign)+", the Moon in "+signName(pl.Moon.sign)+", the lagna in "+signName(ch.lagnaSign)+".";
 add("mahabhagya",maha?"present":"absent",[mahaWhy]);
 /* Pushkala: the lagna lord in a kendra, the Moon in a kendra, and
    the Moon's dispositor strong. */
 var moDisp=LORDS[pl.Moon.sign];
 add("pushkala",(KENDRA.indexOf(pl[l1].house)>=0&&KENDRA.indexOf(pl.Moon.house)>=0&&yoStrongP(ch,moDisp))?"present":"absent",
  ["The lagna lord "+planetName(l1)+" is in the "+yoOrd(pl[l1].house)+" house; the Moon in the "+yoOrd(pl.Moon.house)+" house; the Moon's dispositor "+planetName(moDisp)+" is "+(yoStrongP(ch,moDisp)?"strong":"not strong")+"."]);
 /* Chamar: the lagna lord exalted in a kendra, receiving Jupiter's
    aspect; or two benefics in the lagna, 9th, 10th or 7th house. */
 var chBenCount=0;
 ["Jupiter","Venus","Mercury","Moon"].forEach(function(b){if([1,9,10,7].indexOf(pl[b].house)>=0)chBenCount++;});
 add("chamar",((pl[l1].exalted&&KENDRA.indexOf(pl[l1].house)>=0&&yoAspects(ch,"Jupiter",l1))||chBenCount>=2)?"present":"absent",
  ["The lagna lord "+planetName(l1)+" is "+digName(pl[l1].dignity)+" in the "+yoOrd(pl[l1].house)+" house; Jupiter aspects it: "+(yoAspects(ch,"Jupiter",l1)?"yes":"no")+"; benefics in the lagna, 9th, 10th or 7th: "+chBenCount+"."]);
 /* Sankha: the lagna lord strong, with the 5th and 6th lords in
    mutual kendras; or the lagna and 10th lords in a movable sign,
    with the 9th lord strong. */
 var skMutual=KENDRA.indexOf(yoHouseFrom(pl[l5].sign,pl[l6].sign))>=0&&KENDRA.indexOf(yoHouseFrom(pl[l6].sign,pl[l5].sign))>=0;
 var skAlt=[0,3,6,9].indexOf(pl[l1].sign)>=0&&[0,3,6,9].indexOf(pl[l10].sign)>=0&&yoStrongP(ch,l9);
 add("sankha",((yoStrongP(ch,l1)&&skMutual)||skAlt)?"present":"absent",
  ["The 5th lord "+planetName(l5)+" is in "+signName(pl[l5].sign)+", the 6th lord "+planetName(l6)+" in "+signName(pl[l6].sign)+"; the lagna lord "+planetName(l1)+" is "+(yoStrongP(ch,l1)?"strong":"not strong")+"."]);
 /* Bheri: the 1st, 2nd, 7th and 12th houses occupied, with a strong
    9th lord; or Venus, Jupiter and the lagna lord in a kendra, with
    a strong 9th lord. */
 var bh1=[1,2,7,12].every(function(h){return ch.planets.some(function(p){return p.house===h;});});
 var bh2=KENDRA.indexOf(pl.Venus.house)>=0&&KENDRA.indexOf(pl.Jupiter.house)>=0&&KENDRA.indexOf(pl[l1].house)>=0;
 add("bheri",((bh1||bh2)&&yoStrongP(ch,l9))?"present":"absent",
  ["Venus is in the "+yoOrd(pl.Venus.house)+" house, Jupiter in the "+yoOrd(pl.Jupiter.house)+" house, the lagna lord "+planetName(l1)+" in the "+yoOrd(pl[l1].house)+" house; the 9th lord "+planetName(l9)+" is "+(yoStrongP(ch,l9)?"strong":"not strong")+"."]);
 /* Mridanga: the lagna lord strong, and every other planet in a
    kendra, a trikona, its own sign or its exaltation. */
 var mrOk=yoStrongP(ch,l1)&&YO_SEVEN.every(function(b){
  if(b===l1)return true; var p=pl[b];
  return TRIK.indexOf(p.house)>=0||KENDRA.indexOf(p.house)>=0||p.dignity==="Own sign"||p.exalted;
 });
 add("mridanga",mrOk?"present":"absent",
  ["The lagna lord "+planetName(l1)+" is "+(yoStrongP(ch,l1)?"strong":"not strong")+"; the other planets sit in kendras, trikonas, their own signs or exaltation: "+(mrOk?"yes":"no")+"."]);
 /* Shrinath: the 7th lord in the 10th, while the 10th lord is
    exalted and joined with the 9th lord. */
 add("shrinath",(pl[l7].house===10&&pl[l10].exalted&&pl[l10].sign===pl[l9].sign)?"present":"absent",
  ["The 7th lord "+planetName(l7)+" is in the "+yoOrd(pl[l7].house)+" house; the 10th lord "+planetName(l10)+" is "+digName(pl[l10].dignity)+" in "+signName(pl[l10].sign)+"."]);
 /* Matsya: benefics in the 9th and the 1st, mixed planets in the
    5th, and malefics in the 4th and the 8th. */
 var maOk=yoHouseHas(ch,9,BEN)&&yoHouseHas(ch,1,BEN)&&yoHouseHas(ch,5,BEN)&&yoHouseHas(ch,5,["Sun","Mars","Saturn","Rahu","Ketu"])&&yoHouseHas(ch,4,["Sun","Mars","Saturn","Rahu","Ketu"])&&yoHouseHas(ch,8,["Sun","Mars","Saturn","Rahu","Ketu"]);
 add("matsya",maOk?"present":"absent",
  ["Benefics in the 1st: "+yoHousePlanets(ch,1,BEN).map(planetName).join(", ")+"; in the 9th: "+yoHousePlanets(ch,9,BEN).map(planetName).join(", ")+"; in the 5th: "+yoHousePlanets(ch,5).map(planetName).join(", ")+"."]);
 /* Kurma: benefics in the 5th, 6th and 7th in their own, exalted or
    friendly signs, while malefics are in the 3rd, 11th and 1st in
    their own signs or exaltation. */
 function kuBen(h){return ch.planets.some(function(p){return p.house===h&&BEN.indexOf(p.body)>=0&&(p.dignity==="Own sign"||p.exalted||p.dignity==="Friend's sign");});}
 function kuMal(h){return ch.planets.some(function(p){return p.house===h&&["Sun","Mars","Saturn"].indexOf(p.body)>=0&&(p.dignity==="Own sign"||p.exalted);});}
 add("kurma",([5,6,7].every(kuBen)&&[3,11,1].every(kuMal))?"present":"absent",
  ["Benefics in the 5th, 6th and 7th in own, exalted or friendly signs: "+([5,6,7].every(kuBen)?"yes":"no")+"; malefics in the 3rd, 11th and 1st in own signs or exaltation: "+([3,11,1].every(kuMal)?"yes":"no")+"."]);
 /* Khadga: an exchange of the 2nd and 9th lords, with the lagna
    lord in a kendra or a trikona. */
 add("khadga",(yoExchange(ch,l2,l9)&&(TRIK.indexOf(pl[l1].house)>=0||KENDRA.indexOf(pl[l1].house)>=0))?"present":"absent",
  ["The 2nd lord "+planetName(l2)+" is in "+signName(pl[l2].sign)+", the 9th lord "+planetName(l9)+" in "+signName(pl[l9].sign)+"; the lagna lord "+planetName(l1)+" is in the "+yoOrd(pl[l1].house)+" house."]);
 /* Kusum: Venus in a kendra, the Moon in a trikona with a benefic,
    Saturn in the 10th, and a fixed sign rising. */
 var kuOk=KENDRA.indexOf(pl.Venus.house)>=0&&TRIK.indexOf(pl.Moon.house)>=0&&yoHouseHas(ch,pl.Moon.house,BEN)&&pl.Saturn.house===10&&[1,4,7,10].indexOf(ch.lagnaSign)>=0;
 add("kusum",kuOk?"present":"absent",
  ["Venus is in the "+yoOrd(pl.Venus.house)+" house, the Moon in the "+yoOrd(pl.Moon.house)+" house, Saturn in the "+yoOrd(pl.Saturn.house)+" house, and the lagna is "+signName(ch.lagnaSign)+"."]);
 /* Kalanidhi: Jupiter in the 2nd or 5th, receiving the aspect of
    both Mercury and Venus. */
 add("kalanidhi",((pl.Jupiter.house===2||pl.Jupiter.house===5)&&yoAspects(ch,"Mercury","Jupiter")&&yoAspects(ch,"Venus","Jupiter"))?"present":"absent",
  ["Jupiter is in the "+yoOrd(pl.Jupiter.house)+" house; Mercury aspects Jupiter: "+(yoAspects(ch,"Mercury","Jupiter")?"yes":"no")+"; Venus aspects Jupiter: "+(yoAspects(ch,"Venus","Jupiter")?"yes":"no")+"."]);
 /* Kalpadruma: the lagna lord, its dispositor, the dispositor of
    that, and the navamsa dispositor of that, all in kendras and
    trikonas from the lagna, or exalted. */
 var kd1=l1, kd2=LORDS[pl[kd1].sign], kd3=LORDS[pl[kd2].sign];
 var kd3d9=null; try{kd3d9=fuVargaPlace(ch,kd3,9);}catch(e){}
 var kd4=kd3d9?LORDS[kd3d9.sign]:null;
 function kdOk(b){if(!b)return false;var p=pl[b];return (TRIK.indexOf(p.house)>=0||KENDRA.indexOf(p.house)>=0||p.exalted);}
 var kdAll=kdOk(kd1)&&kdOk(kd2)&&kdOk(kd3)&&kdOk(kd4);
 add("kalpadruma",kdAll?"present":"absent",
  ["The chain is "+planetName(kd1)+" (lagna lord), "+planetName(kd2)+" (its dispositor), "+planetName(kd3)+" (dispositor of that), "+(kd4?planetName(kd4):"unknown")+" (navamsa dispositor of that); all in kendras or trikonas, or exalted: "+(kdAll?"yes":"no")+"."]);
 /* Trimurti yogas: benefics in the 2nd, 12th and 8th from the 2nd
    lord (Hari); in the 4th, 9th and 8th from the 7th lord (Hara);
    in the 4th, 10th and 11th from the lagna lord (Brahma). */
 function triHas(refSign,targets){
  return targets.every(function(h){return ch.planets.some(function(p){return BEN.indexOf(p.body)>=0&&yoHouseFrom(p.sign,refSign)===h;});});
 }
 add("hari",triHas(pl[l2].sign,[2,12,8])?"present":"absent",
  ["Counted from the 2nd lord "+planetName(l2)+" in "+signName(pl[l2].sign)+": benefics in the 2nd, 12th and 8th from it."]);
 add("hara",triHas(pl[l7].sign,[4,9,8])?"present":"absent",
  ["Counted from the 7th lord "+planetName(l7)+" in "+signName(pl[l7].sign)+": benefics in the 4th, 9th and 8th from it."]);
 add("brahma",triHas(pl[l1].sign,[4,10,11])?"present":"absent",
  ["Counted from the lagna lord "+planetName(l1)+" in "+signName(pl[l1].sign)+": benefics in the 4th, 10th and 11th from it."]);
 /* Lagnadhi: benefics in the 7th and 8th from the lagna, free of
    any conjunction or aspect from a malefic. */
 function freeOfMalefic(h){
  return !ch.planets.some(function(p){
   return ["Sun","Mars","Saturn","Rahu","Ketu"].indexOf(p.body)>=0&&(p.house===h||yoAspectsSign(ch,p.body,(ch.lagnaSign+h-1)%12));
  });
 }
 add("lagnadhi",(yoHouseHas(ch,7,BEN)&&yoHouseHas(ch,8,BEN)&&freeOfMalefic(7)&&freeOfMalefic(8))?"present":"absent",
  ["Benefics in the 7th: "+yoHousePlanets(ch,7,BEN).map(planetName).join(", ")+"; in the 8th: "+yoHousePlanets(ch,8,BEN).map(planetName).join(", ")+"."]);
 /* Subh and Asubh: a benefic in the lagna, or benefics in both the
    12th and the 2nd; a malefic in the lagna, or malefics in both. */
 add("subh",(yoHouseHas(ch,1,BEN)||(yoHouseHas(ch,12,BEN)&&yoHouseHas(ch,2,BEN)))?"present":"absent",
  ["Benefics in the lagna: "+yoHousePlanets(ch,1,BEN).map(planetName).join(", ")+"; in the 12th: "+yoHousePlanets(ch,12,BEN).map(planetName).join(", ")+"; in the 2nd: "+yoHousePlanets(ch,2,BEN).map(planetName).join(", ")+"."]);
 add("asubh",(yoHouseHas(ch,1,["Sun","Mars","Saturn","Rahu","Ketu"])||(yoHouseHas(ch,12,["Sun","Mars","Saturn","Rahu","Ketu"])&&yoHouseHas(ch,2,["Sun","Mars","Saturn","Rahu","Ketu"])))?"present":"absent",
  ["Malefics in the lagna: "+yoHousePlanets(ch,1,["Sun","Mars","Saturn","Rahu","Ketu"]).map(planetName).join(", ")+"; in the 12th: "+yoHousePlanets(ch,12,["Sun","Mars","Saturn","Rahu","Ketu"]).map(planetName).join(", ")+"; in the 2nd: "+yoHousePlanets(ch,2,["Sun","Mars","Saturn","Rahu","Ketu"]).map(planetName).join(", ")+"."]);
 /* Maha Parivartana: an exchange between the lords of two of the
    1st, 2nd, 4th, 5th, 7th, 9th, 10th and 11th houses. Khala: an
    exchange of the 3rd lord with one of those lords. */
 var goodHouses=[1,2,4,5,7,9,10,11], mahaPairs=[], khalaPairs=[];
 for(var mi=0;mi<goodHouses.length;mi++)for(var mj=mi+1;mj<goodHouses.length;mj++){
  var ma=fuLordOf(ch,goodHouses[mi]), mb=fuLordOf(ch,goodHouses[mj]);
  if(ma!==mb&&yoExchange(ch,ma,mb))mahaPairs.push(planetName(ma)+" and "+planetName(mb));
 }
 goodHouses.forEach(function(h){var g=fuLordOf(ch,h); if(g!==l3&&yoExchange(ch,l3,g))khalaPairs.push(planetName(l3)+" and "+planetName(g));});
 add("mahaparivartana",mahaPairs.length?"present":"absent",
  [mahaPairs.length?("Exchanges: "+mahaPairs.join("; ")+"."):"No exchange between the lords of the 1st, 2nd, 4th, 5th, 7th, 9th, 10th and 11th houses."]);
 add("khala",khalaPairs.length?"present":"absent",
  [khalaPairs.length?("The 3rd lord exchanges with: "+khalaPairs.join("; ")+"."):"The 3rd lord "+planetName(l3)+" exchanges with no lord of the 1st, 2nd, 4th, 5th, 7th, 9th, 10th or 11th houses."]);
 /* Parijata: the dispositor of the dispositor of the lagna lord
    stands in a kendra, a trikona, its own sign or its exaltation. */
 var pj1=LORDS[pl[l1].sign], pj2=LORDS[pl[pj1].sign];
 var pjOk=TRIK.indexOf(pl[pj2].house)>=0||KENDRA.indexOf(pl[pj2].house)>=0||pl[pj2].dignity==="Own sign"||pl[pj2].exalted;
 add("parijata",pjOk?"present":"absent",
  ["The lagna lord is "+planetName(l1)+", its dispositor "+planetName(pj1)+", the dispositor of that "+planetName(pj2)+" in "+signName(pl[pj2].sign)+", "+yoOrd(pl[pj2].house)+" house, "+digName(pl[pj2].dignity)+"."]);
 /* Sakata (Moon from Jupiter): the Moon in the 6th, 8th or 12th
    house from Jupiter. */
 add("sakataM",[6,8,12].indexOf(yoHouseFrom(pl.Moon.sign,pl.Jupiter.sign))>=0?"present":"absent",
  ["The Moon is in the "+yoOrd(yoHouseFrom(pl.Moon.sign,pl.Jupiter.sign))+" house from Jupiter."]);
 /* Dhana from the Moon: benefics in the upachaya houses (3rd, 6th,
    10th, 11th) counted from the Moon. Three is strong, two is
    present, one is negligible. */
 var dmCount=[3,6,10,11].filter(function(h){return ch.planets.some(function(p){return BEN.indexOf(p.body)>=0&&yoHouseFrom(p.sign,pl.Moon.sign)===h;});}).length;
 add("dhanamoon",dmCount>=3?"strong":dmCount===2?"present":"absent",
  [dmCount+" benefic"+(dmCount===1?"":"s")+" sit in the upachaya houses from the Moon."]);
 /* Maha Rajyoga: the lagna lord and the 5th lord exchange signs; or
    the Atma Karaka and the Putra Karaka stand in the lagna, the 5th,
    their exaltation or their own sign, or in their own navamsa,
    receiving a benefic aspect. */
 var ck=yoCharaKarakas(ch), ak=ck[0], pk=ck[5];
 function akOk(b){var p=pl[b];return p.house===1||p.house===5||p.exalted||p.dignity==="Own sign"||p.varg;}
 function benAsp(b){return fuAspectorsOfPlanet(ch,b).some(function(a){return BEN.indexOf(a.body)>=0;});}
 var mrOk=yoExchange(ch,l1,l5)||(akOk(ak)&&akOk(pk)&&(benAsp(ak)||benAsp(pk)));
 add("maharaj",mrOk?"present":"absent",
  ["The lagna lord "+planetName(l1)+" and the 5th lord "+planetName(l5)+(yoExchange(ch,l1,l5)?" exchange signs.":" do not exchange signs.")+" The Atma Karaka is "+planetName(ak)+", the Putra Karaka "+planetName(pk)+"."]);
 /* Rajyoga (10th lord aspects lagna): the 10th lord in its own
    sign or exaltation, aspecting the lagna. */
 add("rajyoga10",((pl[l10].dignity==="Own sign"||pl[l10].exalted)&&yoAspectsSign(ch,l10,ch.lagnaSign))?"present":"absent",
  ["The 10th lord "+planetName(l10)+" is "+digName(pl[l10].dignity)+" in "+signName(pl[l10].sign)+", and aspects the lagna: "+(yoAspectsSign(ch,l10,ch.lagnaSign)?"yes":"no")+"."]);
 /* Rajyoga (exalted planets): one to three exalted planets give a
    rajyoga; four or five make it strong. */
 var exCount=YO_SEVEN.filter(function(b){return pl[b].exalted;}).length;
 add("rajyogaexalt",exCount>=4?"strong":exCount>=1?"present":"absent",
  [exCount+" planet"+(exCount===1?"":"s")+" exalted: "+YO_SEVEN.filter(function(b){return pl[b].exalted;}).map(planetName).join(", ")+"."]);
 /* Rajyoga (exalted benefic): one of Jupiter, Venus or Mercury
    exalted, with a benefic in a kendra. */
 var exBen=["Jupiter","Venus","Mercury"].some(function(b){return pl[b].exalted;});
 add("rajyogaexben",(exBen&&KENDRA.some(function(h){return yoHouseHas(ch,h,BEN);}))?"present":"absent",
  ["An exalted benefic among Jupiter, Venus and Mercury: "+(exBen?"yes":"no")+"; a benefic in a kendra: "+(KENDRA.some(function(h){return yoHouseHas(ch,h,BEN);})?"yes":"no")+"."]);
 /* Rajyoga (debilitated dusthana lord): a trik lord debilitated
    and aspecting the lagna; or all three trik lords weak, with the
    lagna lord in its own sign or exaltation, aspecting the lagna. */
 function trikWeak(b){var p=pl[b];return p.debilitated||p.dignity==="Enemy's sign"||p.combust;}
 var debForm=TRI.some(function(h){var b=fuLordOf(ch,h);return pl[b].debilitated&&yoAspectsSign(ch,b,ch.lagnaSign);});
 var weakForm=[6,8,12].every(function(h){return trikWeak(fuLordOf(ch,h));})&&(pl[l1].dignity==="Own sign"||pl[l1].exalted)&&yoAspectsSign(ch,l1,ch.lagnaSign);
 add("rajyogadeb",(debForm||weakForm)?"present":"absent",
  ["The 6th lord "+planetName(l6)+" is "+digName(pl[l6].dignity)+", the 8th lord "+planetName(l8)+" "+digName(pl[l8].dignity)+", the 12th lord "+planetName(l12)+" "+digName(pl[l12].dignity)+"; the lagna lord "+planetName(l1)+" is "+digName(pl[l1].dignity)+"."]);
 /* Rajyoga (benefics in 1st, 2nd, 4th): benefics in the 1st, 2nd
    and 4th houses, with a malefic in the 3rd. */
 add("rajyoga124",(yoHouseHas(ch,1,BEN)&&yoHouseHas(ch,2,BEN)&&yoHouseHas(ch,4,BEN)&&yoHouseHas(ch,3,["Sun","Mars","Saturn","Rahu","Ketu"]))?"present":"absent",
  ["Benefics in the 1st: "+yoHousePlanets(ch,1,BEN).map(planetName).join(", ")+"; in the 2nd: "+yoHousePlanets(ch,2,BEN).map(planetName).join(", ")+"; in the 4th: "+yoHousePlanets(ch,4,BEN).map(planetName).join(", ")+"."]);
 /* Dhana (exalted benefic in 2nd): the Moon, Jupiter, Venus or
    Mercury exalted in the 2nd house. */
 var ex2=["Moon","Jupiter","Venus","Mercury"].filter(function(b){return pl[b].exalted&&pl[b].house===2;});
 add("dhanaex2",ex2.length?"present":"absent",
  [ex2.length?("Exalted in the 2nd house: "+ex2.map(planetName).join(", ")+"."):"No exalted benefic sits in the 2nd house."]);
 /* Rajyoga (Atma Karaka): the lagna lord and the Atma Karaka in
    the 1st, 5th or 7th house, joined with or aspected by a benefic. */
 var akOk2=[pl[l1].house,pl[ak].house].every(function(h){return [1,5,7].indexOf(h)>=0;});
 add("rajyogaak",(akOk2&&(benAsp(l1)||benAsp(ak)))?"present":"absent",
  ["The lagna lord "+planetName(l1)+" is in the "+yoOrd(pl[l1].house)+" house; the Atma Karaka "+planetName(ak)+" in the "+yoOrd(pl[ak].house)+" house."]);
 /* Rajyoga (vargottama Moon): the Moon vargottama and strong,
    receiving the aspect of four or more planets. */
 var moonAsp=fuAspectorsOfPlanet(ch,"Moon").length;
 add("rajyogamoon",(pl.Moon.varg&&yoStrongP(ch,"Moon")&&moonAsp>=4)?"present":"absent",
  ["The Moon is "+(pl.Moon.varg?"vargottama":"not vargottama")+", "+(yoStrongP(ch,"Moon")?"strong":"not strong")+", aspected by "+moonAsp+" planets."]);
 /* Shrapit Dosha: Saturn with Rahu. Vish Yoga: the Moon with
    Saturn. Both are conjunctions or mutual aspects, not one-way
    aspects. */
 add("shrapit",yoConnected(ch,"Saturn","Rahu")?"present":"absent",
  ["Saturn is in "+signName(pl.Saturn.sign)+", Rahu in "+signName(pl.Rahu.sign)+"."]);
 add("vish",yoConnected(ch,"Moon","Saturn")?"present":"absent",
  ["The Moon is in "+signName(pl.Moon.sign)+", Saturn in "+signName(pl.Saturn.sign)+"."]);
 try{fuAdd(ch,items,{houses:[1,5,9,10],karakas:["Jupiter","Venus"],vargas:[{div:9,body:"Jupiter"},{div:9,body:"Venus"}]});}catch(e){}
 return {id:"yoga",titleKey:"title",items:items};
}
/* ---------- registration ---------- */
if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
window.PRED_SECTIONS.push(
 {id:"dashatable",compute:secDashaTable},
 {id:"gemstone",compute:secGemstone},
 {id:"goodbad",compute:secGoodBad},
 {id:"birthdetails",compute:secBirthDetails},
 {id:"yoga",compute:secYoga}
);
