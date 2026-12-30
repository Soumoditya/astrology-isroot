/* varga-16g.js: divisional charts (D2..D60) and the swipe carousel.
   Split out of app-16g.js because the single file grew past the Vercel
   upload tool's ~128KB argument cap. Load AFTER app-16g.js: it uses the
   globals from there (current, opts, t, escXml, dignityOf, chartSVGString,
   renderChart) and app-16g.js calls back into here (renderCarousel,
   withVargaAsync, activeVarga, vargaName) only at run time, never at load. */
const STR_VARG={en:{
 moreCharts:"More charts",rasiShort:"Rashi",chalitShort:"Bhava Chalit",moonChart:"Moon chart",moonShows:"Mind, mother and emotions",chalitShows:"Houses drawn from the exact Ascendant degree",
 vargaD1Shows:"the body and the whole life",
 vargaD2:"Hora (D2)",vargaD2Shows:"Wealth and earning capacity",
 vargaD3:"Drekkana (D3)",vargaD3Shows:"Siblings, courage and drive",
 vargaD7:"Saptamsa (D7)",vargaD7Shows:"Children and creative output",
 vargaD9:"Navamsa (D9)",vargaD9Shows:"Marriage, dharma and true planet strength",
 vargaD10:"Dasamsa (D10)",vargaD10Shows:"Career, profession and standing",
 vargaD12:"Dwadasamsa (D12)",vargaD12Shows:"Parents, ancestry and lineage",
 vargaD16:"Shodasamsa (D16)",vargaD16Shows:"Vehicles, comforts and happiness",
 vargaD20:"Vimsamsa (D20)",vargaD20Shows:"Spiritual practice and worship",
 vargaD24:"Chaturvimsamsa (D24)",vargaD24Shows:"Education, learning and knowledge",
 vargaD27:"Nakshatramsa (D27)",vargaD27Shows:"Strengths, vitality and stamina",
 vargaD30:"Trimsamsa (D30)",vargaD30Shows:"Difficulties, character and their sources",
 vargaD60:"Shastiamsa (D60)",vargaD60Shows:"Past-life karma and final confirmation",
},
hi:{
 moreCharts:"और कुंडलियाँ",rasiShort:"राशि",chalitShort:"भाव चलित",moonChart:"चंद्र कुंडली",moonShows:"मन, माँ और भावनाएँ",chalitShows:"सही लग्न अंश से बनाए गए भाव",
 vargaD1Shows:"शरीर और समग्र जीवन",
 vargaD2:"होरा (D2)",vargaD2Shows:"धन और कमाई की क्षमता",
 vargaD3:"द्रेक्काण (D3)",vargaD3Shows:"भाई-बहन, साहस और प्रेरणा",
 vargaD7:"सप्तमांश (D7)",vargaD7Shows:"संतान और रचनात्मकता",
 vargaD9:"नवमांश (D9)",vargaD9Shows:"विवाह, धर्म और ग्रहों की सच्ची शक्ति",
 vargaD10:"दशमांश (D10)",vargaD10Shows:"करियर, पेशा और प्रतिष्ठा",
 vargaD12:"द्वादशांश (D12)",vargaD12Shows:"माता-पिता, वंश और परंपरा",
 vargaD16:"षोडशांश (D16)",vargaD16Shows:"वाहन, सुख-सुविधा और प्रसन्नता",
 vargaD20:"विंशांश (D20)",vargaD20Shows:"आध्यात्मिक साधना और उपासना",
 vargaD24:"चतुर्विंशांश (D24)",vargaD24Shows:"शिक्षा, ज्ञान और विद्या",
 vargaD27:"नक्षत्रांश (D27)",vargaD27Shows:"शक्ति, जीवन-शक्ति और सहनशक्ति",
 vargaD30:"त्रिंशांश (D30)",vargaD30Shows:"कठिनाइयाँ, चरित्र और उनके स्रोत",
 vargaD60:"षष्ठ्यंश (D60)",vargaD60Shows:"पूर्वजन्म के कर्म और अंतिम पुष्टि",
},
bn:{
 moreCharts:"আরও কুণ্ডলী",rasiShort:"রাশি",chalitShort:"ভাব চলিত",moonChart:"চন্দ্র কুণ্ডলী",moonShows:"মন, মা ও আবেগ",chalitShows:"সঠিক লগ্ন ডিগ্রি থেকে আঁকা ভাব",
 vargaD1Shows:"শরীর ও সমগ্র জীবন",
 vargaD2:"হোরা (D2)",vargaD2Shows:"ধন ও উপার্জনের ক্ষমতা",
 vargaD3:"দ্রেক্কাণ (D3)",vargaD3Shows:"ভাই-বোন, সাহস ও উদ্যোগ",
 vargaD7:"সপ্তমাংশ (D7)",vargaD7Shows:"সন্তান ও সৃজনশীলতা",
 vargaD9:"নবমাংশ (D9)",vargaD9Shows:"বিবাহ, ধর্ম ও গ্রহের প্রকৃত শক্তি",
 vargaD10:"দশমাংশ (D10)",vargaD10Shows:"পেশা, কর্মজীবন ও মর্যাদা",
 vargaD12:"দ্বাদশাংশ (D12)",vargaD12Shows:"বাবা-মা, বংশ ও ঐতিহ্য",
 vargaD16:"ষোড়শাংশ (D16)",vargaD16Shows:"যানবাহন, সুখ-সুবিধা ও আনন্দ",
 vargaD20:"বিংশাংশ (D20)",vargaD20Shows:"আধ্যাত্মিক সাধনা ও উপাসনা",
 vargaD24:"চতুর্বিংশাংশ (D24)",vargaD24Shows:"শিক্ষা, জ্ঞান ও বিদ্যা",
 vargaD27:"নক্ষত্রাংশ (D27)",vargaD27Shows:"শক্তি, প্রাণশক্তি ও সহনশীলতা",
 vargaD30:"ত্রিংশাংশ (D30)",vargaD30Shows:"কষ্ট, চরিত্র ও তাদের উৎস",
 vargaD60:"ষষ্ঠ্যংশ (D60)",vargaD60Shows:"পূর্বজন্মের কর্ম ও চূড়ান্ত নিশ্চিতকরণ",
}};
/* ---------- divisional charts (vargas), BPHS Ch. 6-7 ----------
   Each varga maps a D1 longitude into a finer chart. Rules verified
   against BPHS as summarised at dekhopanchang.com/en/learn/vargas, and
   cross-checked on Saturn at 21°55' Sagittarius from Jagannatha Hora's
   worked example (D3 Leo, D7 Taurus, D9 Libra, D10 Cancer, D16 Scorpio,
   D30 Gemini, D60 Cancer). Sign numbering is 0-based (0=Aries).
   "Odd sign" means a Vedic odd sign (1st, 3rd, 5th...), i.e. 0-based even.
   Nature: sign%3 is 0 movable, 1 fixed, 2 dual. Element: sign%4 is 0 fire,
   1 earth, 2 air, 3 water.
   D60 follows the classical BPHS rule: odd signs count forward from the
   sign, even signs count backwards. */
const VARGA_LIST=[{d:2,key:"vargaD2"},{d:3,key:"vargaD3"},{d:7,key:"vargaD7"},{d:9,key:"vargaD9"},{d:10,key:"vargaD10"},{d:12,key:"vargaD12"},{d:16,key:"vargaD16"},{d:20,key:"vargaD20"},{d:24,key:"vargaD24"},{d:27,key:"vargaD27"},{d:30,key:"vargaD30"},{d:60,key:"vargaD60"}];
/* Carousel pages after D1, in hierarchy order (most important first):
   D9, D10, D7, D12, Moon, D3, D2, D30, D60, D16, D20, D24, D27.
   D1 itself is page 0 and is rendered by renderChart, not here. The
   chip row (TAB_ORDER below) follows the same order, with Bhava Chalit
   after the Moon chart. */
const CAR_PAGES=[{key:"D9",div:9},{key:"D10",div:10},{key:"D7",div:7},{key:"D12",div:12},{key:"moon"},{key:"D3",div:3},{key:"D2",div:2},{key:"D30",div:30},{key:"D60",div:60},{key:"D16",div:16},{key:"D20",div:20},{key:"D24",div:24},{key:"D27",div:27}];
function carPageIndex(){
 if(activeVarga===0)return 0;
 if(activeVarga==="moon")return 1+CAR_PAGES.findIndex(p=>p.key==="moon");
 return 1+CAR_PAGES.findIndex(p=>p.div===activeVarga);
}
function vargaName(div){
 if(!div)return t("rasi")+" (D1)";
 if(div==="moon")return t("moonChart");
 const v=VARGA_LIST.find(x=>x.d===div);
 return v?t(v.key):"D"+div;
}
function vargaShows(div){
 if(!div)return t("vargaD1Shows");
 if(div==="moon")return t("moonShows");
 const v=VARGA_LIST.find(x=>x.d===div);
 return v?t(v.key+"Shows"):"";
}
/* The caption under the chart, inside the card, like the Satya Jyotish
   app: "D1 · Rashi, the body and the whole life". */
function chartCaption(){
 if(activeVarga==="moon")return t("moonChart")+" - "+t("moonShows");
 if(activeVarga===0){
  if(chartMode==="chalit")return t("chalit")+" - "+t("chalitShows");
  return "D1 · "+t("rasiShort")+" - "+t("vargaD1Shows");
 }
 const name=vargaName(activeVarga).replace(/\s*\(D\d+\)$/,"");
 return "D"+activeVarga+" · "+name+" - "+vargaShows(activeVarga);
}
/* Moon chart: the same planets counted from the Moon sign (Chandra
   lagna). Signs, degrees and dignity never change, only the houses. */
function buildMoonChart(){
 const c=current; if(!c)return null;
 const lagSign=Math.floor(c.planets[1].sid/30);
 const moonLon=c.planets[1].sid;
 const planets=c.planets.map(p=>{
  const dg=dignityOf(p.body,p.sign,p.deg);
  return Object.assign({},p,{house:((p.sign-lagSign+12)%12)+1,chalitHouse:((p.sign-lagSign+12)%12)+1,exalted:dg.exalted,debilitated:dg.debilitated,colour:dg.colour,dignity:dg.dignity,varg:p.d9===p.sign});
 });
 return {aya:c.aya,ascSid:moonLon,ascSign:lagSign,lagnaSign:lagSign,planets,moonSign:lagSign,unknown:c.unknown,chalitRef:moonLon,gender:c.gender,dob:c.dob,tob:c.tob,place:c.place,moonChart:true,vargaDiv:"moon"};
}
function withMoon(fn){
 if(!current)return fn();
 /* Build 2026-11-20b: the Moon chart keeps the user's North/South/East
    style. Forcing North here made a D9 or Moon page drawn while South
    was selected show the North diamond instead of the South grid, and
    re-tapping South could not fix it. Chalit still does not apply to a
    Moon chart, so chartMode is forced to Rasi only. */
 const saved={current,chartMode};
 current=buildMoonChart(); chartMode="rasi";
 try{return fn();}
 finally{current=saved.current; chartMode=saved.chartMode;}
}
function vargaSign(div,sign,deg){
 const odd=sign%2===0, nat=sign%3, el=sign%4;
 const part=n=>Math.min(n-1,Math.floor(deg/(30/n)));
 switch(div){
  case 2: return odd?(deg<15?4:3):(deg<15?3:4);
  case 3: return (sign+part(3)*4)%12;
  case 7: return (sign+(odd?0:6)+part(7))%12;
  case 9: return (sign*9+Math.floor(deg/(10/3)))%12;
  case 10: return (sign+(odd?0:8)+part(10))%12;
  case 12: return (sign+part(12))%12;
  case 16: return ([0,4,8][nat]+part(16))%12;
  case 20: return ([0,8,4][nat]+part(20))%12;
  case 24: return ((odd?4:3)+part(24))%12;
  case 27: return ([0,3,6,9][el]+part(27))%12;
  case 30: {
   const m=odd?[[0,5,0],[5,10,10],[10,18,8],[18,25,2],[25,30,6]]:[[0,5,1],[5,10,5],[10,18,11],[18,25,9],[25,30,7]];
   for(const r of m)if(deg>=r[0]&&deg<r[1])return r[2];
   return m[4][2];
  }
  case 60: {const p=part(60); return odd?(sign+p)%12:(sign-p+120)%12;}
 }
 return sign;
}
/* Degree inside the varga sign, for the Asc line of a varga chart:
   position inside the part, scaled to 30 degrees. For D30 the part is
   unequal, so the position is scaled inside its own part. */
function vargaDeg(div,sign,deg){
 if(div===30){
  const m=[[0,5],[5,10],[10,18],[18,25],[25,30]];
  for(const r of m)if(deg>=r[0]&&deg<r[1])return (deg-r[0])/(r[1]-r[0])*30;
  return 0;
 }
 const arc=30/div;
 return (deg%arc)/arc*30;
}
function vargaOf(lon,div){const sign=Math.floor(lon/30), deg=lon%30; return {sign:vargaSign(div,sign,deg), deg:vargaDeg(div,sign,deg)};}
/* ---------- divisional charts: build, render, swipe carousel ---------- */
let activeVarga=0; // 0 = Rasi (D1); a D-number for a varga; "moon" for the Moon chart
/* A varga chart is the same planet data re-placed by varga sign, with its
   own lagna (the ascendant's varga sign, or the Moon's when the time is
   unknown) and dignity judged in the varga sign. Retrograde and combustion
   do not change: they come from the longitudes, not the sign. */
function buildVargaChart(div){
 const c=current; if(!c)return null;
 const refLon=c.unknown?c.planets[1].sid:c.ascSid;
 const lag=vargaOf(refLon,div);
 const planets=c.planets.map(p=>{
  const v=vargaOf(p.sid,div);
  const dg=dignityOf(p.body,v.sign,v.deg);
  return Object.assign({},p,{sign:v.sign,deg:v.deg,house:((v.sign-lag.sign+12)%12)+1,chalitHouse:((v.sign-lag.sign+12)%12)+1,exalted:dg.exalted,debilitated:dg.debilitated,colour:dg.colour,dignity:dg.dignity,varg:false});
 });
 return {aya:c.aya,ascSid:lag.sign*30+lag.deg,ascSign:lag.sign,lagnaSign:lag.sign,planets,moonSign:vargaOf(c.planets[1].sid,div).sign,unknown:c.unknown,chalitRef:lag.sign*30+lag.deg,gender:c.gender,dob:c.dob,tob:c.tob,place:c.place,vargaDiv:div};
}
/* Run fn with the varga chart swapped in as the current chart (Rasi
   houses; the user's North/South/East style is kept, so a varga drawn
   while South is selected stays South), then restore. Used to draw a
   varga SVG. Build 2026-11-20b: forcing North here was the South-style
   bug (see withMoon above). */
function withVarga(div,fn){
 if(!div||!current)return fn();
 const saved={current,chartMode};
 current=buildVargaChart(div); chartMode="rasi";
 try{return fn();}
 finally{current=saved.current; chartMode=saved.chartMode;}
}
async function withVargaAsync(div,fn){
 if(!div||!current)return fn();
 const saved={current,chartMode};
 current=buildVargaChart(div); chartMode="rasi";
 try{return await fn();}
 finally{current=saved.current; chartMode=saved.chartMode;}
}
function carIndex(){const car=document.getElementById("chartCarousel"); if(!car)return 0; return Math.round(car.scrollLeft/(car.clientWidth||1));}
function scrollToPage(idx){
 const car=document.getElementById("chartCarousel"); if(!car)return;
 car.scrollTo({left:idx*(car.clientWidth||1),behavior:"smooth"});
}
function updateCarLabel(){
 const idx=carPageIndex();
 document.querySelectorAll("#carDots button").forEach((b,i)=>b.classList.toggle("on",i===idx));
 const lab=document.getElementById("carLabel");
 if(lab)lab.textContent=chartCaption();
 const pv=document.getElementById("carPrev"), nx=document.getElementById("carNext");
 if(pv)pv.disabled=idx===0;
 if(nx)nx.disabled=idx===CAR_PAGES.length;
 updateChartTabs();
}
/* ---------- chart tab bar: one tab per chart ----------
   In hierarchy order (most important first): D1 Rashi, D9 Navamsa,
   D10 Dasamsa, D7 Saptamsa, D12 Dwadasamsa, Moon chart, Bhava Chalit,
   then D3, D2, D30, D60, D16, D20, D24, D27. The swipe carousel order
   matches it exactly (D1 is page 0), so swiping left from D1 goes to
   D9, and so on. Tapping a tab shows that chart; swiping the carousel
   moves the active tab too (updateCarLabel calls updateChartTabs).
   The bar scrolls sideways, so all 15 tabs fit on a phone. Labels are
   rebuilt when the language changes. The first chip is "More charts",
   which scrolls the bar to the end, like the Satya Jyotish app. */
const TAB_ORDER=[{key:"rasi"}].concat(CAR_PAGES.map(p=>({key:p.key,div:p.div})));
TAB_ORDER.splice(TAB_ORDER.findIndex(t=>t.key==="moon")+1,0,{key:"chalit"});
let tabsLang=null;
function tabLabel(tab){
 if(tab.key==="rasi")return "D1 · "+t("rasiShort");
 if(tab.key==="chalit")return t("chalitShort");
 if(tab.key==="moon")return t("moonChart");
 return "D"+tab.div+" · "+vargaName(tab.div).replace(/\s*\(D\d+\)$/,"");
}
function buildChartTabs(){
 const bar=document.getElementById("chartTabs"); if(!bar)return;
 if(bar.children.length===TAB_ORDER.length+1&&tabsLang===lang){updateChartTabs();return;}
 bar.innerHTML="";
 const more=document.createElement("button");
 more.type="button"; more.textContent=t("moreCharts");
 more.addEventListener("click",()=>{try{bar.scrollTo({left:bar.scrollWidth,behavior:"smooth"});}catch(e){}});
 bar.appendChild(more);
 for(const tab of TAB_ORDER){
  const b=document.createElement("button");
  b.type="button"; b.setAttribute("role","tab"); b.dataset.tab=tab.key;
  b.textContent=tabLabel(tab);
  b.addEventListener("click",()=>goToTab(tab));
  bar.appendChild(b);
 }
 tabsLang=lang;
 updateChartTabs();
}
function activeTabKey(){
 if(activeVarga===0)return chartMode==="chalit"?"chalit":"rasi";
 if(activeVarga==="moon")return "moon";
 return "D"+activeVarga;
}
function updateChartTabs(){
 const bar=document.getElementById("chartTabs"); if(!bar)return;
 const key=activeTabKey();
 let active=null;
 bar.querySelectorAll("button").forEach(b=>{
  const on=b.dataset.tab===key;
  b.classList.toggle("on",on);
  b.setAttribute("aria-selected",on?"true":"false");
  if(on)active=b;
 });
 if(active){try{active.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});}catch(e){}}
}
function goToTab(tab){
 if(!current)return;
 if(tab.key==="rasi"||tab.key==="chalit"){
  activeVarga=0;
  chartMode=tab.key;
  applyMode();
  scrollToPage(0);
 }else if(tab.key==="moon"){
  activeVarga="moon";
  chartMode="rasi";
  applyMode();
  scrollToPage(1+CAR_PAGES.findIndex(p=>p.key==="moon"));
 }else{
  activeVarga=tab.div;
  chartMode="rasi";
  applyMode();
  scrollToPage(1+CAR_PAGES.findIndex(p=>p.div===tab.div));
 }
 updateCarLabel();
 updateChartTabs();
}
/* Build (or rebuild) the varga pages of the swipe carousel, and the dots.
   Called whenever a chart is cast, the language changes, or a display
   option changes, so the varga charts always match the current chart. */
function renderCarousel(){
 const car=document.getElementById("chartCarousel"); if(!car)return;
 car.querySelectorAll('.cpage[data-varga]:not([data-varga="0"])').forEach(e=>e.remove());
 if(!current){updateCarLabel();return;}
 for(const pgDef of CAR_PAGES){
  const pg=document.createElement("div");
  pg.className="cpage"; pg.dataset.varga=pgDef.key==="moon"?"moon":String(pgDef.div);
  pg.innerHTML='<div class="chart">'+(pgDef.key==="moon"?withMoon(()=>chartSVGString(true)):withVarga(pgDef.div,()=>chartSVGString(true)))+'</div>';
  car.appendChild(pg);
 }
 const dots=document.getElementById("carDots");
 if(dots&&!dots.children.length){
  for(let i=0;i<=CAR_PAGES.length;i++){
   const b=document.createElement("button");
   b.type="button"; b.setAttribute("aria-label",i===0?vargaName(0):(CAR_PAGES[i-1].key==="moon"?t("moonChart"):vargaName(CAR_PAGES[i-1].div)));
   b.addEventListener("click",()=>scrollToPage(i));
   dots.appendChild(b);
  }
 }
 buildChartTabs();
 updateCarLabel();
 /* Rebuilding removes the pages, which resets the scroll to D1. Put the
    user back on the page they were on. */
 try{car.scrollLeft=carPageIndex()*(car.clientWidth||1);}catch(e){}
}
let carScrollT=null;
const carEl=document.getElementById("chartCarousel");
if(carEl)carEl.addEventListener("scroll",()=>{
 if(carScrollT)clearTimeout(carScrollT);
 carScrollT=setTimeout(()=>{
  const idx=Math.max(0,Math.min(CAR_PAGES.length,carIndex()));
  if(idx===0){
   /* Back on D1: the Rashi/Chalit mode stays as the tab left it. */
   activeVarga=0;
  }else{
   /* On a varga or Moon page the Chalit table no longer applies. */
   if(chartMode==="chalit"){chartMode="rasi"; applyMode();}
   activeVarga=CAR_PAGES[idx-1].key==="moon"?"moon":CAR_PAGES[idx-1].div;
  }
  updateCarLabel();
 },90);
},{passive:true});
const cpBtn=document.getElementById("carPrev");
if(cpBtn)cpBtn.addEventListener("click",()=>{const i=carIndex(); if(i>0)scrollToPage(i-1);});
const cnBtn=document.getElementById("carNext");
if(cnBtn)cnBtn.addEventListener("click",()=>{const i=carIndex(); if(i<CAR_PAGES.length)scrollToPage(i+1);});

/* Hindi/Bengali name tables, moved here by size, not by topic: app-16g.js
   must stay under ~95KB or the Vercel upload call exceeds the 128KB
   single-argument cap. These are pure data, used only at run time through
   planetName/signName/nakName/abbr/digName in app-16g.js. */
const PLANET_L={Sun:{hi:"सूर्य",bn:"সূর্য"},Moon:{hi:"चंद्र",bn:"চন্দ্র"},Mars:{hi:"मंगल",bn:"মঙ্গল"},Mercury:{hi:"बुध",bn:"বুধ"},Jupiter:{hi:"गुरु",bn:"বৃহস্পতি"},Venus:{hi:"शुक्र",bn:"শুক্র"},Saturn:{hi:"शनि",bn:"শনি"},Rahu:{hi:"राहु",bn:"রাহু"},Ketu:{hi:"केतु",bn:"কেতু"}};
const SIGN_L=[{hi:"मेष",bn:"মেষ"},{hi:"वृषभ",bn:"বৃষ"},{hi:"मिथुन",bn:"মিথুন"},{hi:"कर्क",bn:"কর্কট"},{hi:"सिंह",bn:"সিংহ"},{hi:"कन्या",bn:"কন্যা"},{hi:"तुला",bn:"তুলা"},{hi:"वृश्चिक",bn:"বৃশ্চিক"},{hi:"धनु",bn:"ধনু"},{hi:"मकर",bn:"মকর"},{hi:"कुंभ",bn:"কুম্ভ"},{hi:"मीन",bn:"মীন"}];
const NAK_L=[{hi:"अश्विनी",bn:"অশ্বিনী"},{hi:"भरणी",bn:"ভরণী"},{hi:"कृत्तिका",bn:"কৃত্তিকা"},{hi:"रोहिणी",bn:"রোহিণী"},{hi:"मृगशिरा",bn:"মৃগশিরা"},{hi:"आर्द्रा",bn:"আর্দ্রা"},{hi:"पुनर्वसु",bn:"পুনর্বসু"},{hi:"पुष्य",bn:"পুষ্যা"},{hi:"आश्लेषा",bn:"অশ্লেষা"},{hi:"मघा",bn:"মঘা"},{hi:"पूर्वा फाल्गुनी",bn:"পূর্ব ফাল্গুনী"},{hi:"उत्तरा फाल्गुनी",bn:"উত্তর ফাল্গুনী"},{hi:"हस्त",bn:"হস্তা"},{hi:"चित्रा",bn:"চিত্রা"},{hi:"स्वाति",bn:"স্বাতি"},{hi:"विशाखा",bn:"বিশাখা"},{hi:"अनुराधा",bn:"অনুরাধা"},{hi:"ज्येष्ठा",bn:"জ্যেষ্ঠা"},{hi:"मूल",bn:"মূলা"},{hi:"पूर्वाषाढ़ा",bn:"পূর্বাষাঢ়া"},{hi:"उत्तराषाढ़ा",bn:"উত্তরাষাঢ়া"},{hi:"श्रवण",bn:"শ্রবণা"},{hi:"धनिष्ठा",bn:"ধনিষ্ঠা"},{hi:"शतभिषा",bn:"শতভিষা"},{hi:"पूर्व भाद्रपद",bn:"পূর্ব ভাদ্রপদ"},{hi:"उत्तर भाद्रपद",bn:"উত্তর ভাদ্রপদ"},{hi:"रेवती",bn:"রেবতী"}];
const ABBR_L={Su:{hi:"सू",bn:"সূ"},Mo:{hi:"चं",bn:"চ"},Ma:{hi:"मं",bn:"ম"},Me:{hi:"बु",bn:"বু"},Ju:{hi:"गु",bn:"বৃ"},Ve:{hi:"शु",bn:"শু"},Sa:{hi:"श",bn:"শ"},Ra:{hi:"रा",bn:"রা"},Ke:{hi:"के",bn:"কে"}};
const DIG_L={"Friend's sign":{hi:"मित्र राशि",bn:"বন্ধুর রাশি"},"Enemy's sign":{hi:"शत्रु राशि",bn:"শত্রুর রাশি"},"Neutral sign":{hi:"तटस्थ राशि",bn:"নিরপেক্ষ রাশি"},"Own sign":{hi:"स्वराशि",bn:"নিজের রাশি"},"No sign lordship":{hi:"राशि स्वामित्व नहीं",bn:"রাশির অধিপতি নয়"},Exalted:{hi:"उच्च",bn:"উচ্চ"},Debilitated:{hi:"नीच",bn:"নীচ"},Moolatrikona:{hi:"मूलत्रिकोण",bn:"মূলত্রিকোণ"}};
