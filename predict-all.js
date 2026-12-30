/* predict-all.js: generic renderer for the prediction sections.
   Each topic module (predict-family.js, predict-person.js,
   predict-health-career.js, predict-romance.js,
   predict-foreign-legal.js, predict-money-isht.js) pushes
   {id, compute} onto window.PRED_SECTIONS and defines a string
   table window["PSTR_"+id] = {en:{...}, hi:{...}, bn:{...}}.
   This file renders every registered section, in a fixed order,
   into #predictionsBody. It is called from renderResults() in
   app-16g.js, after renderMarriage(). A single failing module
   never breaks the others or the chart.
   Decisive answers (17 Nov 2026): no strength badge is shown on any
   prediction. Each item states its answer plainly in its text, and
   the astrological reasoning (houses, lords, yogas, dasha, charts)
   sits folded away behind a "Why" tap, closed by default, so the
   answers read clean and short. */
"use strict";
const PRED_ORDER=["birthdetails","family","person","healthcareer","romance","transit","varshaphal","monthly","foreignlegal","moneyisht","children","secondmarriage","divorce","spousehealth","parentshealth","property","vehicle","debt","inheritance","jobchange","promotion","jobloss","business","accidents","mentalpeace","spiritual","fame","dashatable","yoginidasha","charadasha","sadesati","dhaiya","yoga","ashtakavarga","shadbala","goodbad","gemstone","remedies","rudraksha","arudha","yuddha","lalkitab","kp","lucky","directions"];
/* Build 2026-11-20c: life-area groups for the Predictions page.
   Sections are shown under an area heading, in area order, and in
   PRED_ORDER within each area. Time-based sections do not live on
   Predictions at all: transit is on Transits, and the yearly and
   monthly readings (varshaphal, monthly) are on Today, so the
   Predictions page holds life-area readings only. Sections that
   belong to another page have no area here; they are moved away
   after building. */
const PRED_AREA={
 person:"you", family:"family", children:"children", parentshealth:"family",
 romance:"marriage", secondmarriage:"marriage", divorce:"marriage", spousehealth:"marriage",
 healthcareer:"health", accidents:"health", mentalpeace:"health",
 jobchange:"career", promotion:"career", jobloss:"career", business:"career", fame:"career",
 moneyisht:"wealth", debt:"wealth", inheritance:"wealth",
 property:"home", vehicle:"home",
 foreignlegal:"travel",
 spiritual:"spiritual",
 transit:"timing", varshaphal:"timing", monthly:"timing"
};
const PRED_AREA_ORDER=["you","family","education","career","wealth","marriage","children","health","home","travel","spiritual","timing"];
const PRED_AREA_TITLE={you:"You and your nature",family:"Family",education:"Study and education",career:"Career and recognition",wealth:"Wealth and money",marriage:"Marriage and partnership",children:"Children",health:"Health",home:"Home and property",travel:"Travel and foreign",spiritual:"Spirituality",timing:"Timing, year and month"};
const PRED_PAGE={
 dashatable:"dasha", yoginidasha:"dasha", charadasha:"dasha",
 sadesati:"transits", dhaiya:"transits", transit:"transits",
 varshaphal:"today", monthly:"today",
 birthdetails:"details", gemstone:"details", goodbad:"details", yoga:"details", ashtakavarga:"details", shadbala:"details", remedies:"remedies", rudraksha:"details", lucky:"details", directions:"details",
 arudha:"tools", yuddha:"tools", lalkitab:"tools", kp:"tools"
};
/* Build 2026-11-28: one-line descriptions for the Tools cards. */
const TOOL_DESC={
 arudha:{en:"The image of each house, and what the world sees.",hi:"हर भाव की छवि, और दुनिया क्या देखती है।",bn:"প্রতিটি ভাবের ছবি, আর পৃথিবী কী দেখে।"},
 yuddha:{en:"When two planets stand close, which one wins.",hi:"जब दो ग्रह पास खड़े हों, तो कौन जीतता है।",bn:"যখন দুটি গ্রহ কাছাকাছি থাকে, কে জেতে।"},
 lalkitab:{en:"The red book's house placements and remedies.",hi:"लाल किताब के भाव स्थान और उपाय।",bn:"লাল কিতাবের ভাব স্থান ও উপায়।"},
 kp:{en:"Cusps, star lords and significators by house.",hi:"भाव अनुसार संधि, नक्षत्र स्वामी और सूचक।",bn:"ভাব অনুযায়ী সন্ধি, নক্ষত্র অধিপতি ও নির্দেশক।"}
};
function toolDesc(id){const d=TOOL_DESC[id]; if(!d)return ""; return d[lang]||d.en||"";}
function predSectionTitle(id,titleKey){
 const tbl=window["PSTR_"+id];
 if(tbl){const d=tbl[lang]||tbl.en; if(d&&d[titleKey])return d[titleKey];}
 return titleKey;
}
/* Find the string-table key for a rendered item label, so the item
   gets its premium icon without touching any compute module. Only
   keys that have an icon in PRED_ICONS are returned. */
function predIconKeyFor(secId,label){
 const tbl=window["PSTR_"+secId];
 if(!tbl||typeof predIcon!=="function")return null;
 const langs=[(typeof lang!=="undefined"?lang:"en"),"en","hi","bn"];
 for(const lg of langs){
  const d=tbl[lg]; if(!d)continue;
  for(const k in d){ if(d[k]===label&&window.PRED_ICONS&&window.PRED_ICONS[k])return k; }
 }
 return null;
}
function renderPredictions(ch){
 const card=document.getElementById("predictionsCard");
 const body=document.getElementById("predictionsBody");
 if(!card||!body)return;
 if(!ch||!window.PRED_SECTIONS||!window.PRED_SECTIONS.length){card.style.display="none"; return;}
 card.style.display="block";
 const disc=document.getElementById("predDisclaimer");
 if(disc)disc.textContent=t("predDisclaimer");
 let html="";
 const ordered=PRED_ORDER.map(id=>window.PRED_SECTIONS.find(s=>s.id===id)).filter(Boolean)
  .concat(window.PRED_SECTIONS.filter(s=>PRED_ORDER.indexOf(s.id)<0));
 /* Build 2026-11-28: the dasha table (dashatable) is folded into the
    vertical dasha timeline on the Dasha page, so it is never rendered
    as a section. The Health, Study and Career section is split into
    three life-stage groups (health, education, career) BEFORE
    sorting, so each group sorts into its own area and the
    Predictions page reads in life order. */
 const isStudyLbl=l=>/^lblStudy/.test(l||"");
 const isCareerLbl=l=>/^lblCareer/.test(l||"");
 const units=[];
 for(const sec of ordered){
  if(sec.id==="dashatable")continue;
  let res=null;
  try{res=sec.compute(ch);}catch(e){res=null;}
  if(!res||!res.items||!res.items.length)continue;
  if(sec.id==="healthcareer"){
   const h=res.items.filter(it=>!isStudyLbl(it.lbl)&&!isCareerLbl(it.lbl));
   const s=res.items.filter(it=>isStudyLbl(it.lbl));
   const c=res.items.filter(it=>isCareerLbl(it.lbl));
   if(h.length)units.push({sec:sec,res:res,area:"health",items:h,split:true});
   if(s.length)units.push({sec:sec,res:res,area:"education",items:s,split:true});
   if(c.length)units.push({sec:sec,res:res,area:"career",items:c,split:true});
   continue;
  }
  units.push({sec:sec,res:res,area:PRED_AREA[sec.id],items:res.items,split:false});
 }
 /* Group by life area, keeping PRED_ORDER inside each area. */
 const areaIdx=a=>a?PRED_AREA_ORDER.indexOf(a):PRED_AREA_ORDER.length;
 units.sort((a,b)=>areaIdx(a.area)-areaIdx(b.area));
 let curArea=null;
 for(const u of units){
  const sec=u.sec, res=u.res;
  if(u.area&&u.area!==curArea){curArea=u.area;html+='<h2 class="pred-area">'+PRED_AREA_TITLE[u.area]+'</h2>';}
  const secIc=(typeof predIcon==="function"?predIcon("sec_"+sec.id):"");
  const secTitle=predSectionTitle(sec.id,res.titleKey||sec.titleKey);
  const isTool=PRED_PAGE[sec.id]==="tools";
  if(isTool){
   html+='<div class="pred-sec tool-card" data-sec="'+sec.id+'"><button type="button" class="tool-head" aria-expanded="false">'
    +(secIc?'<span class="tool-ic">'+secIc+'</span>':'<span class="tool-ic"></span>')
    +'<span class="tool-titles"><span class="tool-title">'+secTitle+'</span><span class="tool-desc">'+toolDesc(sec.id)+'</span></span>'
    +'<span class="tool-chev" aria-hidden="true">\u203A</span></button><div class="tool-body" hidden>';
  }else{
   html+='<div class="pred-sec" data-sec="'+sec.id+'"><h3'+(u.split?' class="pred-sec-title-hidden"':'')+'>'+(secIc?'<span class="pred-sec-ic">'+secIc+'</span>':'')+'<span>'+secTitle+'</span></h3>';
  }
  for(const it of u.items){
   const icKey=predIconKeyFor(sec.id,it.label);
   html+='<div class="pred-item">'
    +'<div class="pred-head">'+(icKey?'<span class="pred-ic">'+predIcon(icKey)+'</span>':'')+'<span class="pred-label">'+it.label+'</span></div>'
    +'<div class="pred-text">'+it.text+'</div>';
   if(it.reasons&&it.reasons.length){
    html+='<details class="pred-why"><summary>'+t("predWhy")+'</summary>'
     +'<ul class="marr-reasons">'+it.reasons.map(r=>"<li>"+r+"</li>").join("")+'</ul></details>';
   }
   html+='</div>';
  }
  html+=isTool?'</div></div>':'</div>';
 }
 /* Build 2026-11-28: the marriage card lives inside the Predictions
    flow (before the Marriage area), not before it. It is detached
    before the body is rebuilt, so the rebuild never destroys it. */
 const marrCard=document.getElementById("marriageCard");
 if(marrCard)marrCard.remove();
 body.innerHTML=html||'<p class="hint">'+t("predNone")+'</p>';
 if(marrCard){
  const marrH=Array.from(body.querySelectorAll(".pred-area")).find(h=>h.textContent===PRED_AREA_TITLE.marriage);
  if(marrH)body.insertBefore(marrCard,marrH);
  else body.appendChild(marrCard);
 }
 /* Build 2026-11-20b: each section moves into the body that exists on
    the current page. Sections that belong to another page are removed
    from this page entirely, so a page never shows another page's
    content. A section with no page entry belongs to Predictions, so
    on any other page it is removed too. The card hides itself when
    nothing is left in it. */
 const curPage=document.body.getAttribute("data-page")||"predictions";
 const bodies={dasha:document.getElementById("dashaBody"),details:document.getElementById("detailsBody"),transits:document.getElementById("transitsBody"),tools:document.getElementById("toolsBody"),remedies:document.getElementById("remediesBody")};
 Object.values(bodies).forEach(b=>{if(b)b.innerHTML="";});
 let hasDasha=false,hasDetails=false,hasTransits=false,hasTools=false,hasRemedies=false;
 Array.from(body.querySelectorAll(".pred-sec")).forEach(sec=>{
  const id=sec.dataset.sec;
  const pg=PRED_PAGE[id]||"predictions";
  if(pg===curPage){
   if(pg!=="predictions"&&bodies[pg]){bodies[pg].appendChild(sec);if(pg==="dasha")hasDasha=true;if(pg==="details")hasDetails=true;if(pg==="transits")hasTransits=true;if(pg==="tools")hasTools=true;if(pg==="remedies")hasRemedies=true;}
  }else{sec.remove();}
 });
 const dashaCard=document.getElementById("dashaCard");
 const detailsCard=document.getElementById("detailsCard");
 const transitsCard=document.getElementById("transitsCard");
 const toolsCard=document.getElementById("toolsCard");
 const remediesCard=document.getElementById("remediesCard");
 /* Build 2026-11-20c: drop an area heading when every section under
    it was moved to another page, so Predictions never shows an empty
    "Timing, year and month" heading. */
 Array.from(body.querySelectorAll(".pred-area")).forEach(h=>{
  let n=h.nextElementSibling, hasSec=false;
  while(n&&!n.classList.contains("pred-area")){ if(n.classList.contains("pred-sec")){hasSec=true;break;} n=n.nextElementSibling; }
  if(!hasSec)h.remove();
 });
 if(dashaCard)dashaCard.style.display=hasDasha?"block":"none";
 if(detailsCard)detailsCard.style.display=hasDetails?"block":"none";
 if(transitsCard)transitsCard.style.display=hasTransits?"block":"none";
 if(toolsCard)toolsCard.style.display=hasTools?"block":"none";
 if(remediesCard)remediesCard.style.display=hasRemedies?"block":"none";
 card.style.display=body.querySelectorAll(".pred-sec").length?"block":"none";
 if(typeof renderAnyTopic==="function"){try{renderAnyTopic(ch);}catch(e){}}
 if(typeof renderPrashna==="function"){try{renderPrashna(ch);}catch(e){}}
 if(typeof renderTransitPicker==="function"){try{renderTransitPicker(ch);}catch(e){}}
 if(typeof renderTransitChart==="function"){try{renderTransitChart(ch);}catch(e){}}
 if(typeof renderRetroCalendar==="function"){try{renderRetroCalendar(ch);}catch(e){}}
}
/* Build 2026-11-28: one delegated toggle for the Tools cards. The
   cards are rebuilt on every render and language switch, so the
   listener lives on the document, not on the buttons. */
document.addEventListener("click",function(ev){
 const head=ev.target&&ev.target.closest?ev.target.closest(".tool-head"):null;
 if(!head)return;
 const card=head.closest(".tool-card"); if(!card)return;
 const body=card.querySelector(".tool-body"); if(!body)return;
 const open=head.getAttribute("aria-expanded")==="true";
 head.setAttribute("aria-expanded",open?"false":"true");
 body.hidden=open;
});
