
"use strict";
/* ---------- data ---------- */
const SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const SIGN_ABBR=["Ari","Tau","Gem","Can","Leo","Vir","Lib","Sco","Sag","Cap","Aqu","Pis"];
const SIGN_SHORT=["Me","Vr","Mi","Ka","Si","Kn","Tu","Vr","Dh","Ma","Ku","Me"];
const LORDS=["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
const NAK=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const PLANETS=[
 {k:"Su",name:"Sun",full:"Surya",exalt:{s:0,d:10},own:[4],mt:{s:4,a:0,b:20}},
 {k:"Mo",name:"Moon",full:"Chandra",exalt:{s:1,d:3},own:[3],mt:{s:1,a:3,b:30}},
 {k:"Ma",name:"Mars",full:"Mangala",exalt:{s:9,d:28},own:[0,7],mt:{s:0,a:0,b:12}},
 {k:"Me",name:"Mercury",full:"Budha",exalt:{s:5,d:15},own:[2,5],mt:{s:5,a:15,b:20}},
 {k:"Ju",name:"Jupiter",full:"Guru",exalt:{s:3,d:5},own:[8,11],mt:{s:8,a:0,b:10}},
 {k:"Ve",name:"Venus",full:"Shukra",exalt:{s:11,d:27},own:[1,6],mt:{s:6,a:0,b:15}},
 {k:"Sa",name:"Saturn",full:"Shani",exalt:{s:6,d:20},own:[9,10],mt:{s:10,a:0,b:20}},
 {k:"Ra",name:"Rahu",full:"Rahu",exalt:{s:1,d:0},own:[],mt:{}},
 {k:"Ke",name:"Ketu",full:"Ketu",exalt:{s:7,d:0},own:[],mt:{}}
];
const FRIENDS={Sun:{f:["Moon","Mars","Jupiter"],e:["Venus","Saturn"]},Moon:{f:["Sun","Mercury"],e:[]},Mars:{f:["Sun","Moon","Jupiter"],e:["Mercury"]},Mercury:{f:["Sun","Venus"],e:["Moon"]},Jupiter:{f:["Sun","Moon","Mars"],e:["Mercury","Venus"]},Venus:{f:["Mercury","Saturn"],e:["Sun","Moon"]},Saturn:{f:["Mercury","Venus"],e:["Sun","Moon","Mars"]}};
const COMBUST={Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
const D2R=Math.PI/180, R2D=180/Math.PI;
const norm360=x=>{x%=360;return x<0?x+360:x};
const norm180=x=>{x=norm360(x);return x>180?x-360:x};
function fmtDeg(lon){const d=Math.floor(lon%30);const m=Math.floor(((lon%30)-d)*60);return d+"\u00B0"+String(m).padStart(2,"0")+"'";}
function ayanamsa(date){const jd=2451545.0+Astronomy.MakeTime(date).tt;const T=(jd-2451545.0)/36525.0;return 23.85709233+1.39688794*T+0.0003071*T*T;}
function geoLon(body,date){
 if(body==="Sun")return Astronomy.SunPosition(date).elon;
 if(body==="Moon")return Astronomy.EclipticGeoMoon(date).lon;
 return Astronomy.Ecliptic(Astronomy.GeoVector(body,date,true)).elon;
}
function altAzOfEclLon(lonDeg,epsDeg,ramcDeg,latDeg){
 // Pure spherical trigonometry, NO atmospheric refraction.
 // Astrology uses the geometric ascendant. The old code called
 // Astronomy.Horizon(..., "normal"), which applies standard refraction
 // (about 34 arcminutes at the horizon). That shifted the Ascendant by
 // 35 to 125 arcminutes and could push it across a sign cusp, flipping
 // the lagna and every house by one. RAMC is the apparent sidereal time
 // (Astronomy.SiderealTime already includes the equation of the equinoxes).
 const eps=epsDeg*D2R, lam=lonDeg*D2R, lat=latDeg*D2R;
 const dec=Math.asin(Math.sin(eps)*Math.sin(lam));
 const ra=Math.atan2(Math.sin(lam)*Math.cos(eps),Math.cos(lam));
 const H=norm180(ramcDeg-ra*R2D)*D2R;
 const sinAlt=Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H);
 const alt=Math.asin(Math.max(-1,Math.min(1,sinAlt)))*R2D;
 const sinA=-Math.sin(H)*Math.cos(dec)/Math.cos(alt*D2R);
 const cosA=(Math.sin(dec)-Math.sin(alt*D2R)*Math.sin(lat))/(Math.cos(alt*D2R)*Math.cos(lat));
 return {alt,az:norm360(Math.atan2(sinA,cosA)*R2D)};
}
function ascendant(date,obs){
 const eps=Astronomy.e_tilt(Astronomy.MakeTime(date)).tobl;
 const ramc=norm360(Astronomy.SiderealTime(date)*15+obs.longitude);
 // The Ascendant is the ecliptic point on the EASTERN horizon (azimuth
 // 0-180). The altitude sign change across it can run either way: at
 // high latitudes in winter the ecliptic grazes the horizon, so a
 // + to - test alone misses it (Tromso, 21 Dec, returned null).
 let prev=altAzOfEclLon(0,eps,ramc,obs.latitude);
 for(let lam=1;lam<=360;lam++){
  const cur=altAzOfEclLon(lam,eps,ramc,obs.latitude);
  const crossed=(prev.alt>0&&cur.alt<=0)||(prev.alt<=0&&cur.alt>0);
  if(crossed&&cur.az>0&&cur.az<180){
   let lo=lam-1,hi=lam; const loSign=prev.alt>0?1:-1;
   for(let i=0;i<40;i++){const mid=(lo+hi)/2;const m=altAzOfEclLon(mid,eps,ramc,obs.latitude);if((m.alt>0?1:-1)===loSign)lo=mid;else hi=mid;}
   return (lo+hi)/2;
  }
  prev=cur;
 }
 return null;
}
function navamsaSign(sign,degIn){
 const part=Math.floor(degIn/(10/3));
 return (sign*9+part)%12;
}
/* Dignity of a planet in a sign (used for D1 and for every varga, where
   the varga sign decides it). Exaltation is by sign; the stored exaltation
   degree is the deep-exaltation point inside that sign. */
function dignityOf(body,sign,deg){
 const meta=PLANETS.find(x=>x.name===body);
 const exalted=sign===meta.exalt.s, debilitated=sign===(meta.exalt.s+6)%12;
 if(debilitated)return {colour:"yellow",dignity:"Debilitated",exalted,debilitated};
 if(exalted)return {colour:"green",dignity:"Exalted",exalted,debilitated};
 if(meta.own.includes(sign))return {colour:"green",dignity:"Own sign",exalted,debilitated};
 if(meta.mt.s===sign&&deg>=meta.mt.a&&deg<meta.mt.b)return {colour:"green",dignity:"Moolatrikona",exalted,debilitated};
 if(body==="Rahu"||body==="Ketu")return {colour:"grey",dignity:"No sign lordship",exalted,debilitated};
 const lord=LORDS[sign], rel=FRIENDS[body];
 if(rel.f.includes(lord))return {colour:"green",dignity:"Friend's sign",exalted,debilitated};
 if(rel.e.includes(lord))return {colour:"red",dignity:"Enemy's sign",exalted,debilitated};
 return {colour:"grey",dignity:"Neutral sign",exalted,debilitated};
}
function computeChart(input){
 const {utcDate,lat,lon,unknown}=input;
 const obs=new Astronomy.Observer(lat,lon,0);
 const aya=ayanamsa(utcDate);
 const ascTrop=unknown?null:ascendant(utcDate,obs);
 const ascSid=ascTrop==null?null:norm360(ascTrop-aya);
 const ascSign=ascSid==null?null:Math.floor(ascSid/30);
 const planets=[];
 const bodies=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
 const prev3=new Date(utcDate.getTime()-3*3600000);
 const next3=new Date(utcDate.getTime()+3*3600000);
 for(const b of bodies){
  const trop=norm360(geoLon(b,utcDate));
  const lonP=norm360(geoLon(b,prev3));
  const lonN=norm360(geoLon(b,next3));
  // Instant speed from a 6-hour central difference. A 24-hour mean
  // misclassifies a planet within about a day of a station.
  const speed=norm180(lonN-lonP)/0.25;
  planets.push({body:b,trop,sid:norm360(trop-aya),speed});
 }
 const jd=2451545.0+Astronomy.MakeTime(utcDate).tt, T=(jd-2451545.0)/36525.0;
 // Mean node, Meeus formula with the T-squared term, plus nutation in
 // longitude (dpsi, arcseconds, from Astronomy Engine). Swiss Ephemeris
 // gives the node against the true equinox of date, not the mean one;
 // without dpsi the node was off by up to 17 arcseconds.
 const dpsi=Astronomy.e_tilt(Astronomy.MakeTime(utcDate)).dpsi/3600;
 const nodeTrop=norm360(125.04452-1934.136261*T+0.0020708*T*T+dpsi);
 planets.push({body:"Rahu",trop:nodeTrop,sid:norm360(nodeTrop-aya),speed:-0.053});
 planets.push({body:"Ketu",trop:norm360(nodeTrop+180),sid:norm360(nodeTrop-aya+180),speed:-0.053});
 const sunSid=planets[0].sid;
 const moon=planets[1];
 const lagnaSign=unknown?Math.floor(moon.sid/30):ascSign;
 /* Bhava Chalit (Sripati equal houses): the Ascendant degree is the middle
    of house 1, each house is 30 degrees wide, so house 1 runs from
    (Asc - 15) to (Asc + 15). A planet's sign, degree and dignity never
    change, only the house it works from. With no birth time there is no
    Ascendant, so the Moon's exact degree is the middle of house 1 instead. */
 const chalitRef=unknown?moon.sid:ascSid;
 for(const p of planets){p.chalitHouse=Math.floor(norm360(p.sid-(chalitRef-15))/30)+1;}
 for(const p of planets){
  const meta=PLANETS.find(x=>x.name===p.body);
  p.meta=meta; p.sign=Math.floor(p.sid/30); p.deg=p.sid%30;
  p.nak=NAK[Math.floor(p.sid/(40/3))%27];
  p.house=((p.sign-lagnaSign+12)%12)+1;
  p.d9=navamsaSign(p.sign,p.deg);
  p.varg=p.d9===p.sign;
  p.retro=p.speed<0;
  const dg=dignityOf(p.body,p.sign,p.deg);
  p.exalted=dg.exalted; p.debilitated=dg.debilitated; p.colour=dg.colour; p.dignity=dg.dignity;
  const ang=Math.abs(norm180(p.sid-sunSid));
  let orb=COMBUST[p.body]; if(orb!=null){if(p.body==="Mercury"&&p.retro)orb=12; if(p.body==="Venus"&&p.retro)orb=8; p.combust=ang<orb&&p.body!=="Sun";}
  else p.combust=false;
 }
 return {aya,ascSid,ascSign,lagnaSign,planets,moonSign:Math.floor(moon.sid/30),unknown,chalitRef};
}
/* ---------- chart geometry ---------- */
/* North: fixed houses, polygons in 0..100 space */
const NORTH_POLY=[
 [[50,0],[75,25],[50,50],[25,25]], [[0,0],[50,0],[25,25]], [[0,0],[25,25],[0,50]],
 [[0,50],[25,25],[50,50],[25,75]], [[0,50],[25,75],[0,100]], [[0,100],[25,75],[50,100]],
 [[25,75],[50,50],[75,75],[50,100]], [[50,100],[75,75],[100,100]], [[100,100],[75,75],[100,50]],
 [[75,75],[50,50],[75,25],[100,50]], [[100,50],[75,25],[100,0]], [[100,0],[75,25],[50,0]]
];
/* East: fixed signs, anticlockwise from Aries top centre. Sections in sign order 1..12 */
const EAST_POLY=[
 [[33.3,0],[66.7,0],[66.7,33.3],[33.3,33.3]],
 [[0,0],[33.3,0],[33.3,33.3]],
 [[0,0],[0,33.3],[33.3,33.3]],
 [[0,33.3],[33.3,33.3],[33.3,66.7],[0,66.7]],
 [[0,66.7],[0,100],[33.3,66.7]],
 [[0,100],[33.3,100],[33.3,66.7]],
 [[33.3,66.7],[66.7,66.7],[66.7,100],[33.3,100]],
 [[66.7,66.7],[66.7,100],[100,100]],
 [[66.7,66.7],[100,66.7],[100,100]],
 [[66.7,33.3],[100,33.3],[100,66.7],[66.7,66.7]],
 [[66.7,33.3],[100,0],[100,33.3]],
 [[66.7,0],[100,0],[66.7,33.3]]
];
/* South: fixed signs in 4x4 grid, row-major: [12,1,2,3 / 11,.,.,4 / 10,.,.,5 / 9,8,7,6] */
const SOUTH_GRID=[12,1,2,3,11,null,null,4,10,null,null,5,9,8,7,6];
function centroid(poly){let x=0,y=0;for(const p of poly){x+=p[0];y+=p[1];}return [x/poly.length,y/poly.length];}
/* Hand-set anchors: one per house/sign, in the widest part of its shape.
   Corner triangles share an outer corner, so centroid+shift pushes two houses
   into the same spot. These anchors keep Leo (left, y~72) and Virgo (bottom, y~90)
   apart, and the same for every other corner pair. */
const NORTH_ANCHOR=[[50,25],[25,12],[10,25],[25,50],[10,75],[25,88],[50,75],[75,88],[90,75],[75,50],[90,25],[75,12]];
const EAST_ANCHOR=[[50,16],[16,12],[10,24],[16,50],[10,72],[22,90],[50,84],[82,90],[90,72],[84,50],[90,28],[82,10]];
/* Number positions, one per section, so corner triangles that share a corner never share a number spot */
/* Corner triangles share an outer corner, so their numbers sit along different edges (top edge vs side edge), never in the same spot. */
/* Corner-triangle numbers sit clear of the token block: house 11's number
   was at [95,22], the same height as its token lines, so a planet there
   read as "3°15'11". It now sits high in the triangle, clear of tokens. */
const NORTH_NUM=[[50,8],[22,5],[5,22],[7,50],[4,92],[22,95],[50,92],[78,95],[96,58],[93,50],[95,10],[78,5]];
const EAST_NUM=[[50,8],[18,6],[6,18],[8,38],[6,82],[30,95],[50,92],[82,94],[94,82],[94,38],[94,18],[82,6]];
/* ---------- display options (remembered) ---------- */
const THEMES={
 cream:{paper:"#f7efdc",paper2:"#fffaf0",ink:"#2b2118",maroon:"#6b1f2a",line:"#b9a06a",gold:"#b08a3c",centre:"#f3e7c8",lagna:"#f6e8c8"},
 patrika:{paper:"#e9d18c",paper2:"#f3e2a8",ink:"#33260e",maroon:"#6e1f14",line:"#a8852a",gold:"#8a6d1f",centre:"#e9d18c",lagna:"#e2c47e"},
 white:{paper:"#ffffff",paper2:"#ffffff",ink:"#1a1a1a",maroon:"#222222",line:"#999999",gold:"#8a6d2f",centre:"#f5f5f5",lagna:"#f0f0f0"}
};
/* Drawn planet pictures (inline SVG, 24x24). NOT astrological glyphs:
   each planet has its own small picture. currentColor = the dignity colour. */
/* Planet PICTURES: small coloured planet discs, one per planet.
   NOT astrological glyphs (no Sun/Moon/Mars symbols). Each planet has its
   own picture: Sun orange with rays, Moon grey with craters, Mars red,
   Mercury grey, Jupiter banded, Venus pale yellow, Saturn with a ring,
   Rahu dark eclipse, Ketu smoky with a tail. */
const ICON_BODY={
 Sun:'<g><circle cx="12" cy="12" r="5" fill="#f59e0b"/><circle cx="10.5" cy="10.5" r="1.6" fill="#fbbf24"/><g stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round"><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="7" y2="7"/><line x1="17" y1="17" x2="18.7" y2="18.7"/><line x1="18.7" y1="5.3" x2="17" y2="7"/><line x1="7" y1="17" x2="5.3" y2="18.7"/></g></g>',
 Moon:'<g><circle cx="12" cy="12" r="6.5" fill="#d6d3d1"/><circle cx="10" cy="10" r="1.4" fill="#a8a29e"/><circle cx="14" cy="13.5" r="1.8" fill="#a8a29e"/><circle cx="13" cy="9" r="0.9" fill="#a8a29e"/></g>',
 Mars:'<g><circle cx="12" cy="12" r="6" fill="#c1440e"/><circle cx="10" cy="10" r="2" fill="#9a3412"/><ellipse cx="14.5" cy="14.5" rx="2.4" ry="1.4" fill="#ea580c"/></g>',
 Mercury:'<g><circle cx="12" cy="12" r="5.5" fill="#a8a29e"/><circle cx="10" cy="10.5" r="1.2" fill="#78716c"/><circle cx="14" cy="13.5" r="1.5" fill="#78716c"/><circle cx="13.5" cy="9" r="0.8" fill="#78716c"/></g>',
 Jupiter:'<g><clipPath id="jupC"><circle cx="12" cy="12" r="6.5"/></clipPath><circle cx="12" cy="12" r="6.5" fill="#d9a05b"/><g clip-path="url(#jupC)"><rect x="5" y="9" width="14" height="2" fill="#a16207"/><rect x="5" y="13" width="14" height="2.4" fill="#f5deb3"/><rect x="5" y="16.5" width="14" height="1.6" fill="#92400e"/><circle cx="15.5" cy="14.5" r="1.3" fill="#b45309"/></g></g>',
 Venus:'<g><circle cx="12" cy="12" r="6.5" fill="#fde68a"/><path d="M7 11 Q12 14 17 10" fill="none" stroke="#f59e0b" stroke-width="1.4"/><path d="M7.5 14.5 Q12 17 16.5 13.5" fill="none" stroke="#f59e0b" stroke-width="1.2"/></g>',
 Saturn:'<g><circle cx="12" cy="12" r="5" fill="#e7c46a"/><ellipse cx="12" cy="12" rx="9.5" ry="3" fill="none" stroke="#b45309" stroke-width="1.6" transform="rotate(-18 12 12)"/><circle cx="10.5" cy="10.5" r="1.2" fill="#d9a05b"/></g>',
 Rahu:'<g><circle cx="12" cy="12" r="6.5" fill="#475569"/><path d="M12 5.5 A6.5 6.5 0 0 1 12 18.5 A5 6.5 0 0 0 12 5.5 Z" fill="#0f172a"/><circle cx="10" cy="10" r="1" fill="#94a3b8"/></g>',
 Ketu:'<g><circle cx="12" cy="13" r="5" fill="#94a3b8"/><circle cx="10.5" cy="11.5" r="1.2" fill="#64748b"/><path d="M14 8 L19 3.5" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/><circle cx="19.5" cy="3" r="1.4" fill="#64748b"/></g>'
};
function iconSVG(body,cls){return '<svg class="picon" viewBox="0 0 24 24" width="1.9em" height="1.9em" style="vertical-align:-0.35em" aria-hidden="true">'+body+'</svg>';}
const PLANET_GLYPH={Sun:"\u2609",Moon:"\u263d",Mars:"\u2642",Mercury:"\u263f",Jupiter:"\u2643",Venus:"\u2640",Saturn:"\u2644",Rahu:"\u260a",Ketu:"\u260b"};
const SIGN_GLYPH=["\u2648","\u2649","\u264a","\u264b","\u264c","\u264d","\u264e","\u264f","\u2650","\u2651","\u2652","\u2653"];
let opts={planet:"icon",sign:"num",theme:"cream",centre:"om"};
try{const saved=JSON.parse(localStorage.getItem("kundli-opts-v2")||"null");if(saved)opts=Object.assign(opts,saved);}catch(e){}
let lang="en";
try{const l=localStorage.getItem("kundli-lang-v1");if(l==="hi"||l==="bn"||l==="en")lang=l;}catch(e){}
function t(k){const d=STR[lang]||STR.en;if(d[k]!=null)return d[k];const v=(typeof STR_VARG!=="undefined")?(STR_VARG[lang]||STR_VARG.en):null;if(v&&v[k]!=null)return v[k];return STR.en[k];}
function planetName(b){return lang==="en"?b:((PLANET_L[b]||{})[lang]||b);}
function signName(i){return lang==="en"?SIGNS[i]:((SIGN_L[i]||{})[lang]||SIGNS[i]);}
function nakName(n){const i=NAK.indexOf(n);return (lang==="en"||i<0)?n:((NAK_L[i]||{})[lang]||n);}
function genderName(g){return g==="Male"?t("male"):g==="Female"?t("female"):g==="Other"?t("other"):g;}
function abbr(k){return lang==="en"?k:((ABBR_L[k]||{})[lang]||k);}
function digName(k){return lang==="en"?k:((DIG_L[k]||{})[lang]||k);}
function applyLang(){
 document.documentElement.lang=lang==="hi"?"hi":lang==="bn"?"bn":"en";
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
 document.querySelectorAll("#langSwitch button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 const dpEl=document.getElementById("dobPick"); if(dpEl)dpEl.setAttribute("aria-label",t("pickDate"));
 const tpEl=document.getElementById("tobPick"); if(tpEl)tpEl.setAttribute("aria-label",t("pickTime"));
 try{localStorage.setItem("kundli-lang-v1",lang);}catch(e){}
 if(current){renderResults(current);const fc=document.getElementById("formCard");if(fc&&fc.style.display==="none")collapseForm();}
 renderChart();
}
document.querySelectorAll("#langSwitch button").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;applyLang();}));
/* ---------- light / dark page mode (whole page, chart included) ---------- */
let pageMode="light";
try{const m=localStorage.getItem("kundli-mode-v1");if(m==="dark"||m==="light")pageMode=m;}catch(e){}
function applyPageMode(){
 document.body.classList.toggle("dark",pageMode==="dark");
 document.documentElement.style.colorScheme=pageMode;
 const meta=document.querySelector('meta[name="color-scheme"]');if(meta)meta.content=pageMode;
 document.querySelectorAll("#modeSwitch button").forEach(b=>b.classList.toggle("on",b.dataset.pagemode===pageMode));
 try{localStorage.setItem("kundli-mode-v1",pageMode);}catch(e){}
 renderChart();
 /* The carousel pages carry their own SVGs, so they need rebuilding too,
    or they keep the old light/dark colours while the page goes dark. */
 if(typeof renderCarousel==="function")renderCarousel();
}
document.querySelectorAll("#modeSwitch button").forEach(b=>b.addEventListener("click",()=>{pageMode=b.dataset.pagemode;applyPageMode();}));
function theme(){
 const base=THEMES[opts.theme]||THEMES.cream;
 if(pageMode!=="dark")return Object.assign({inkText:"#1f120c",ascInk:"#000000",sep:"#a8852a",foot:"#5a4a36",peach:"#f3d9c4",col:{green:"#1e7a3c",grey:"#45433e",red:"#b3261e",yellow:"#9a7b00"}},base);
 const darks={
  cream:{paper:"#241a12",paper2:"#2e2115",ink:"#f3e9d2",maroon:"#d9a05b",line:"#8a6d3f",gold:"#d9b96a",centre:"#3a2a18",lagna:"#3a2a18"},
  patrika:{paper:"#241a10",paper2:"#2e2214",ink:"#f3e9d2",maroon:"#d9a05b",line:"#8a6d3f",gold:"#d9b96a",centre:"#3a2a18",lagna:"#3a2a18"},
  white:{paper:"#222222",paper2:"#2b2b2b",ink:"#f5f5f5",maroon:"#d0d0d0",line:"#777777",gold:"#d9b96a",centre:"#333333",lagna:"#333333"}};
 return Object.assign({inkText:"#f3e9d2",ascInk:"#ffe9b0",sep:"#d9b96a",foot:"#cbb98a",peach:"#4a3220",col:{green:"#4ade80",grey:"#b0a89c",red:"#f87171",yellow:"#facc15"}},darks[opts.theme]||darks.cream);
}
/* Old Patrika paper: aged, stained, darker edges. Only used on the chart. */
function paperBackground(){
 if(pageMode==="dark")return theme().paper2;
 if(opts.theme!=="patrika")return theme().paper2;
 return "radial-gradient(120px 90px at 18% 22%, rgba(146,102,20,.16), transparent 70%), radial-gradient(160px 120px at 82% 68%, rgba(146,102,20,.13), transparent 70%), radial-gradient(100px 80px at 65% 15%, rgba(120,84,16,.10), transparent 70%), radial-gradient(200px 160px at 50% 90%, rgba(120,84,16,.12), transparent 70%), #e9d18c";
}
function paperSVGExtra(){
 if(opts.theme!=="patrika")return "";
 return '<defs><radialGradient id="pvig" cx="50%" cy="50%" r="72%"><stop offset="62%" stop-color="#7a5a14" stop-opacity="0"/><stop offset="100%" stop-color="#7a5a14" stop-opacity="0.20"/></radialGradient><filter id="pgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45 0 0 0 0 0.35 0 0 0 0 0.10 0 0 0 0.05 0"/></filter></defs>'
 +'<g opacity="0.55"><ellipse cx="18" cy="20" rx="16" ry="10" fill="#926616" opacity="0.10"/><ellipse cx="84" cy="70" rx="18" ry="12" fill="#926616" opacity="0.08"/><ellipse cx="66" cy="14" rx="12" ry="8" fill="#785410" opacity="0.07"/><ellipse cx="48" cy="88" rx="20" ry="12" fill="#785410" opacity="0.08"/><ellipse cx="30" cy="58" rx="10" ry="14" fill="#926616" opacity="0.06"/></g>'
 +'<rect x="0" y="0" width="100" height="100" fill="url(#pvig)"/>'
 +'<rect x="0" y="0" width="100" height="100" fill="#ffffff" filter="url(#pgrain)" opacity="0.6"/>';
}
function applyOpts(){const cw=document.querySelector(".chart-wrap");if(cw){cw.classList.remove("theme-cream","theme-patrika","theme-white");cw.classList.add("theme-"+opts.theme);}document.querySelectorAll("#opts button[data-opt]").forEach(b=>b.classList.toggle("on",b.dataset.val===opts[b.dataset.opt]));try{localStorage.setItem("kundli-opts-v2",JSON.stringify(opts));}catch(e){}}
function eastTriCentre(sign,y){
 /* Centre-x (percent of chart) of an East corner triangle at height y.
    Taurus(1): spans y..33.3; Gemini(2): 0..y; Leo(4): 0..100-y;
    Virgo(5): 100-y..33.3; Scorpio(7): 66.7..y; Sagittarius(8): y..100;
    Aquarius(10): 100-y..100; Pisces(11): 66.7..100-y. */
 switch(sign){
  case 1: return (y+33.3)/2;
  case 2: return y/2;
  case 4: return (100-y)/2;
  case 5: return (133.3-y)/2;
  case 7: return (66.7+y)/2;
  case 8: return (y+100)/2;
  case 10: return (200-y)/2;
  case 11: return (166.7-y)/2;
 }
 return 50;
}
function northTriCentre(i,y){
 switch(i){
  case 1: case 5: return 25;
  case 7: case 11: return 75;
  case 0: case 6: return 50;
  case 3: return 25;
  case 9: return 75;
  case 2: return y<25? y/2 : (50-y)/2;
  case 4: return y<75? (y-50)/2 : (100-y)/2;
  case 8: return y<75? (250-y)/2 : (100+y)/2;
  case 10: return y<25? (200-y)/2 : (150+y)/2;
 }
 return 50;
}
function triCentre(style,i,y){return style==="east"?eastTriCentre(i,y):northTriCentre(i,y);}
/* Sign glyphs are plain TEXT symbols, ink coloured, with U+FE0E so they
   never render as coloured emoji. Not emoji, not sign names. */
function signLabel(sign){return opts.sign==="glyph"?SIGN_GLYPH[sign]+"\uFE0E":String(sign+1);}
function tokenMarks(p){let s="";if(p.exalted)s+="\u2191";if(p.debilitated)s+="\u2193";if(p.retro)s+="*";if(p.combust)s+="\u039B";return s;}
let current=null, currentStyle="north";
/* Chart mode: "rasi" (whole-sign houses) or "chalit" (Bhava Chalit).
   In Chalit mode a planet is drawn in the house it actually works from:
   North groups planets by Chalit house; South/East put the planet in the
   cell of the sign that holds that Chalit house, counted from the lagna.
   The planet's own sign never changes, only where it is drawn. */
let chartMode="rasi";
/* Build 2026-11-20b: the chart mode has its OWN key. It used to share
   "kundli-mode-v1" with the light/dark page mode, so every chart cast
   or tab tap (applyMode) overwrote "dark" with "rasi", and the next
   page load read "rasi", matched neither dark nor light, and came up
   light. That was the dark-mode-across-pages bug. */
try{const m=localStorage.getItem("kundli-chartmode-v1");if(m==="chalit"||m==="rasi")chartMode=m;}catch(e){}
function houseOf(p){return chartMode==="chalit"?p.chalitHouse:p.house;}
function displaySign(p){return chartMode==="chalit"?(current.lagnaSign+p.chalitHouse-1)%12:p.sign;}
/* Asc labels: the short one ("Asc" / "Moon" / "Moon lagna") sits at the
   centre bottom of the shaded lagna diamond in North style, like the
   Satya Jyotish app. The full one (with the degree) is used in East
   corner triangles and in South. The degree itself stays in the summary
   line above the chart, in the table, and in the PNG header. */
function ascShort(c){
 if(c.moonChart)return planetName("Moon");
 if(c.unknown)return t("moonLagna");
 return t("ascWord");
}
function ascFull(c){
 if(c.moonChart)return planetName("Moon")+" "+fmtDeg(c.ascSid);
 if(c.unknown)return t("moonLagna");
 return t("ascWord")+" "+fmtDeg(c.ascSid);
}
/* Estimated text width in SVG units, for sizing label backings. Uppercase
   ~0.65 of the font size, lowercase and digits ~0.55, space 0.3, the
   degree sign 0.5, apostrophe 0.25, Devanagari/Bengali glyphs 0.85;
   combining marks (virama, nukta) take no width of their own. The
   estimate runs a little wide on purpose, so a backing never ends up
   narrower than its text. */
function estW(txt,fs){let w=0;for(const ch of txt){const cp=ch.codePointAt(0);if(cp===0x94D||cp===0x9CD||cp===0x93C||cp===0x9BC)continue;if(cp>127)w+=0.85;else if(ch>="A"&&ch<="Z")w+=0.65;else if(ch===" ")w+=0.3;else if(ch==="\u00b0")w+=0.5;else if(ch==="'")w+=0.25;else w+=0.55;}return w*fs;}
/* Measured text width, for the lagna-label fit test: estW charges 0.85
   per Devanagari glyph, but the rendered conjuncts are far narrower
   (measured 0.33-0.55 per glyph), so a label that truly fits was
   rejected and pushed to the narrow apex, where it spilled over the
   diagonal. Measure once per (text,size) in a hidden SVG and cache it;
   fall back to estW if there is no document to measure in. */
const _mwCache=new Map();
function measureW(txt,fs){
 const k=txt+"|"+fs;
 if(_mwCache.has(k))return _mwCache.get(k);
 let w=estW(txt,fs);
 try{
  if(typeof document!=="undefined"&&document.body){
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
   svg.setAttribute("style","position:absolute;visibility:hidden;width:0;height:0");
   const t=document.createElementNS("http://www.w3.org/2000/svg","text");
   t.setAttribute("font-family","Georgia,serif");t.setAttribute("font-size",String(fs));t.setAttribute("font-weight","900");
   t.textContent=txt;svg.appendChild(t);document.body.appendChild(svg);
   w=t.getBBox().width;svg.remove();
  }
 }catch(e){}
 _mwCache.set(k,w);return w;
}
/* Backing rect for a label line, filled with the house fill so no diagonal
   or watermark can show through the glyphs. Draw it BEFORE the tokens
   and the sign number, never after, so it can only hide lines behind the
   label, never text. clamp is [x0,x1,y0,y1] in SVG units, or null. */
function ascRect(x,y,txt,fs,fill,clamp){
 const w=estW(txt,fs)+1.6;
 let rx=x-w/2, ry=y-fs-0.6, rw=w, rh=fs+2.2;
 if(clamp){rx=Math.max(clamp[0],rx);rw=Math.min(clamp[1],rx+rw)-rx;ry=Math.max(clamp[2],ry);rh=Math.min(clamp[3],ry+rh)-ry;}
 if(rw<=0||rh<=0)return "";
 return '<rect data-asc-rect="1" x="'+rx.toFixed(2)+'" y="'+ry.toFixed(2)+'" width="'+rw.toFixed(2)+'" height="'+rh.toFixed(2)+'" fill="'+fill+'"/>';
}
/* Horizontal span of a polygon at height y (for East corner triangles):
   the x range the triangle covers at that height, or null. */
function hSpan(poly,y){
 const xs=[];
 for(let k=0;k<poly.length;k++){
  const a=poly[k], b=poly[(k+1)%poly.length];
  if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xs.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]));
 }
 if(xs.length<2)return null;
 return [Math.min(...xs),Math.max(...xs)];
}
/* The centre label layout for the North chart: the Asc (or Moon) label
   sits at y 42.5, clear of the token block (which ends at 35.75 even
   with five planets in the house) and of the sign number at the top.
   A two word label (Moon lagna) splits into two lines at 38.5 and 43.
   The matching backing rects are drawn in the lagna house iteration,
   before the tokens; the text itself is drawn last, so no token can
   cover it. */
function centreAscLayout(c){
 const lbl=ascShort(c);
 if(!lbl.includes(" "))return {lines:[{t:lbl,fs:lbl==="Moon"?4.0:(lbl.length>3?3.8:4.6),y:42.5}]};
 const pp=lbl.split(" ");
 /* Devanagari/Bengali conjuncts (the ra in चंद्र, the ra-phala in চন্দ্র)
    descend below the baseline, so a two-line label in those scripts is
    ~4.85 units tall per line at fs 3.0: 4.5 spacing overlaps. Use wider
    spacing at a slightly smaller size. Latin needs no such room. */
 if(/[^\x00-\x7F]/.test(lbl))return {lines:[{t:pp[0],fs:2.6,y:37.5},{t:pp.slice(1).join(" "),fs:2.6,y:43.5}]};
 return {lines:[{t:pp[0],fs:3.0,y:38.5},{t:pp.slice(1).join(" "),fs:3.0,y:43}]};
}
function renderChart(){
 const el=document.getElementById("chart");
 if(!el||!current)return;
 /* North, South and East are all drawn as ONE svg (the same code that
    builds the PNG): sign numbers, Asc and planet tokens are all SVG
    text, so they cannot be inverted, hidden or mis-coloured by the
    browser the way the old HTML South grid was on the user's phone
    (it turned black when he tapped South). */
 el.innerHTML=chartSVGString(true);
 const sh=document.getElementById("styleHint");
 if(sh)sh.textContent=currentStyle==="north"?t("hintNorth"):currentStyle==="south"?t("hintSouth"):t("hintEast");
 return;
}
/* ---------- birth-details form: collapses after a chart is cast ---------- */
function collapseForm(){
 const fc=document.getElementById("formCard"), fb=document.getElementById("formBar");
 if(!fc||!fb)return;
 fc.style.display="none";
 fb.style.display="block";
 const fbt=document.getElementById("formBarText");
 if(fbt)fbt.textContent=t("chartCastFor")+" "+fmtDateText(dobISO)
  +(document.getElementById("unknown").checked?" ("+t("timeUnknown")+")":" "+(tobVal||""))
  +", "+(document.getElementById("pob").value.trim()||"");
}
function expandForm(){
 const fc=document.getElementById("formCard"), fb=document.getElementById("formBar");
 if(!fc||!fb)return;
 fc.style.display="block";
 fb.style.display="none";
}
function clearForm(){
 /* Cast a new chart: hide the old chart and show the form, but KEEP
    the birth details filled in. The old version wiped the date, time,
    place and its looked-up latitude, longitude and timezone, so
    tapping Create straight after said the date was not valid, and
    the place had to be looked up again. The user now changes only
    what differs and taps Create. To start fully blank, clear the
    fields by hand. */
 showErr("");
 current=null;
 document.body.classList.remove("has-chart");
 const setD=(id,v)=>{const e=document.getElementById(id);if(e)e.style.display=v;};
 setD("result","none");
 setD("tableCard","none");
 setD("chalitCard","none");
 setD("marriageCard","none");
 expandForm();
 const fc=document.getElementById("formCard");
 if(fc)fc.scrollIntoView({behavior:"smooth",block:"start"});
 const dobEl=document.getElementById("dob");
 if(dobEl)dobEl.focus();
}
const edBtn=document.getElementById("editDetails");
if(edBtn)edBtn.addEventListener("click",()=>{
 expandForm();
 const fc=document.getElementById("formCard");
 if(fc)fc.scrollIntoView({behavior:"smooth",block:"start"});
});
const ncBtn=document.getElementById("newChart");
if(ncBtn)ncBtn.addEventListener("click",clearForm);
/* ---------- form ---------- */
function showErr(msg){const e=document.getElementById("err");if(!e)return;e.style.display=msg?"block":"none";e.textContent=msg||"";}
function gender(){const r=document.querySelector('input[name="gender"]:checked');return r?r.value:"";}
async function findPlace(){
 const q=document.getElementById("pob").value.trim();
 if(!q){showErr(t("errPlaceFirst"));return;}
 showErr("");
 try{
  const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}});
  const j=await r.json();
  if(!j||!j.length){showErr(t("errPlaceNotFound"));return;}
  const lat=parseFloat(j[0].lat), lon=parseFloat(j[0].lon);
  document.getElementById("lat").value=lat.toFixed(4);
  document.getElementById("lon").value=lon.toFixed(4);
  const t=await fetch("https://timeapi.io/api/timezone/coordinate?latitude="+lat+"&longitude="+lon);
  const tj=await t.json();
  if(tj&&tj.timeZone){document.getElementById("tzname").value=tj.timeZone;document.getElementById("tzoff").value=(tj.currentUtcOffset&&tj.currentUtcOffset.seconds!=null?tj.currentUtcOffset.seconds/3600:(tj.utcOffset||5.5));}
  updateCoords();
 }catch(e){showErr(t("errLookup"));}
}
function updateCoords(){
 document.getElementById("coords").innerHTML=t("lat")+" "+document.getElementById("lat").value+", "+t("lon")+" "+document.getElementById("lon").value+", "+t("tzname")+" "+document.getElementById("tzname").value+" (UTC "+(parseFloat(document.getElementById("tzoff").value)>=0?"+":"")+document.getElementById("tzoff").value+")";
}
function tzOffsetForDate(iana,utcDate){
 // UTC offset (hours) in effect on the birth date in the given IANA zone.
 // The place lookup only gives the CURRENT offset; historical offsets and
 // old DST rules differ (e.g. Calcutta was +5:21:10, not +5:30, before 1906,
 // and India used +6:30 during 1942-1945).
 try{
  const dtf=new Intl.DateTimeFormat("en-US",{timeZone:iana,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
  const parts=Object.fromEntries(dtf.formatToParts(utcDate).map(p=>[p.type,p.value]));
  const asUTC=Date.UTC(+parts.year,+parts.month-1,+parts.day,+parts.hour,+parts.minute,+parts.second);
  return Math.round((asUTC-utcDate.getTime())/60000)/60;
 }catch(e){return null;}
}
function createChart(noSave){
 if(typeof Astronomy==="undefined"){showErr(t("errAstro"));return;}
 const unknown=document.getElementById("unknown").checked;
 if(!validateDob(true)||(!unknown&&!validateTob(true))){const bad=!validateDob(false)?document.getElementById("dob"):document.getElementById("tob"); if(bad)bad.focus(); return;}
 const dob=dobISO;
 const tob=unknown?"12:00":tobVal;
 const lat=parseFloat(document.getElementById("lat").value), lon=parseFloat(document.getElementById("lon").value);
 let off=parseFloat(document.getElementById("tzoff").value);
 const g=gender();
 if(!dob||isNaN(lat)||isNaN(lon)||isNaN(off)||!g){showErr(t("errFill"));return;}
 showErr("");
 const [y,m,d]=dob.split("-").map(Number);
 const [hh,mm]=tob.split(":").map(Number);
 if(!y||!m||!d){showErr(t("errDobInvalid"));return;}
 let utcMs=Date.UTC(y,m-1,d,hh,mm)-off*3600000;
 const tzname=document.getElementById("tzname").value.trim();
 if(tzname){
  // Use the offset in effect on the birth date itself, not today's.
  for(let i=0;i<2;i++){const h=tzOffsetForDate(tzname,new Date(utcMs)); if(h==null)break; const nu=Date.UTC(y,m-1,d,hh,mm)-h*3600000; if(nu===utcMs)break; utcMs=nu; off=h;}
  document.getElementById("tzoff").value=off;
 }
 const utcDate=new Date(utcMs);
 let chart;
 try{chart=computeChart({utcDate,lat,lon,unknown});}
 catch(e){showErr(t("errCalc")+e.message);return;}
 chart.gender=g; chart.birthDate=utcDate; chart.dob=dob; chart.tob=unknown?"unknown":tob; chart.place=document.getElementById("pob").value.trim(); chart.lat=lat; chart.lon=lon; chart.tzoff=off;
 current=chart;
 /* The demo chart is a try-out: it must not overwrite the saved birth
    details, or the user's own chart is lost on the next page load. */
 if(!noSave)saveBirth(chart);
 const resEl=document.getElementById("result");
 if(resEl)resEl.style.display="block";
 const tcEl=document.getElementById("tableCard");
 if(tcEl)tcEl.style.display="block";
 renderResults(chart);
 applyMode();
 collapseForm();
 /* App screens (Build 2026-11-17g): the bottom nav and the screens
    appear only once a chart exists, so the form is the whole page
    until then. The Chart screen is the landing screen. */
 document.body.classList.add("has-chart");
 showScreen("chart");
 if(resEl)resEl.scrollIntoView({behavior:"smooth",block:"start"});
}
/* ---------- app screens + bottom nav (Build 2026-11-17g) ---------- */
function showScreen(name){
 /* Multi-page build: the single-page screens are gone, the bottom nav
    is real page links, so there is nothing to switch. Return early
    instead of scrolling the page to the top after every chart cast. */
 const screens=document.querySelectorAll(".screen");
 if(!screens.length)return;
 screens.forEach(s=>s.classList.toggle("active",s.id==="screen-"+name));
 document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.toggle("on",b.dataset.screen===name));
 window.scrollTo({top:0});
}
document.querySelectorAll("#bottomNav button").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.screen)));
/* Renders everything that depends on the chart AND the language, so a
   language switch re-renders the summary, legend and tables without
   recalculating the chart. Called by createChart and by applyLang. */
function renderResults(ch){
 const moonP=ch.planets[1];
 const lagnaTxt=ch.unknown?t("moonAsLagna")+" ("+signName(ch.lagnaSign)+"), "+t("ascUnknown"):signName(ch.lagnaSign)+" "+t("lagna")+", "+fmtDeg(ch.ascSid);
 const sumEl=document.getElementById("summary");
 if(sumEl)sumEl.innerHTML='<div class="big">'+lagnaTxt+'</div><div class="sub"><span class="sub-line">'+t("moonIn").replace("{s}",signName(ch.moonSign)+" ("+nakName(moonP.nak)+")")+'</span><span class="sub-line">'+genderName(ch.gender)+", "+fmtDateText(ch.dob)+(ch.unknown?", "+t("timeUnknown"):" "+ch.tob+" "+t("local"))+'</span><span class="sub-line">'+ch.place+". "+t("ayanamsa")+" "+ch.aya.toFixed(2)+" "+t("degrees")+'</span></div>';
 const tnEl=document.getElementById("timeNote");
 if(tnEl)tnEl.innerHTML=ch.unknown?'<div class="note"><b>'+t("timeNoteBold")+'</b> '+t("timeNoteRest")+'</div>':"";
 const legEl=document.getElementById("legend");
 if(legEl)legEl.innerHTML='<h3>'+t("legendColours")+'</h3><ul class="legend-list">'
 +'<li><span class="dot" style="background:#1e7a3c"></span><span class="txt">'+t("legendGreen")+'</span></li>'
 +'<li><span class="dot" style="background:#6b6b66"></span><span class="txt">'+t("legendGrey")+'</span></li>'
 +'<li><span class="dot" style="background:#b3261e"></span><span class="txt">'+t("legendRed")+'</span></li>'
 +'<li><span class="dot" style="background:#9a7b00"></span><span class="txt">'+t("legendYellow")+'</span></li>'
 +'</ul><h3>'+t("legendMarks")+'</h3><ul class="legend-list">'
 +'<li><span class="sym">\u2191</span><span class="txt">'+t("legendExalted")+'</span></li>'
 +'<li><span class="sym">\u2193</span><span class="txt">'+t("legendDebil")+'</span></li>'
 +'<li><span class="sym">*</span><span class="txt">'+t("legendRetro")+'</span></li>'
 +'<li><span class="sym">\u039B</span><span class="txt">'+t("legendCombust")+'</span></li>'
 +'<li><span class="sym">\u25a2</span><span class="txt">'+t("legendVargot")+'</span></li>'
 +'</ul><h3>'+t("legendSigns")+'</h3><ul class="legend-list">'
 +'<li><span class="sym">1\u201312</span><span class="txt">'+t("legendSignNums")+'</span></li>'
 +'<li><span class="sym">\u2648</span><span class="txt">'+t("legendSignGlyphs")+'</span></li>'
 +'<li><span class="sym">'+t("ascWord")+'</span><span class="txt">'+t("legendAsc")+'</span></li>'
 +'</ul><p class="hint">'+t("legendRahu")+'</p>';
 const prEl=document.getElementById("planetRows");
 if(prEl)prEl.innerHTML=ch.planets.map(p=>{
  const state=[p.retro?t("stateRetro"):"",p.combust?t("stateCombust"):"",p.exalted?t("stateExalted"):"",p.debilitated?t("stateDebil"):"",p.varg?t("stateVargot"):""].filter(Boolean).map(x=>'<span class="state-line">'+x+'</span>').join("")||"-";
  const dotCol=p.colour==="green"?"#1e7a3c":p.colour==="red"?"#b3261e":p.colour==="yellow"?"#9a7b00":"#6b6b66";
  return "<tr><td><b>"+planetName(p.body)+"</b></td><td>"+signName(p.sign)+"</td><td>"+fmtDeg(p.sid)+"</td><td>"+nakName(p.nak)+"</td><td>"+p.house+"</td><td>"+state+"</td><td><span class=\"sw\" style=\"background:"+dotCol+"\"></span>"+digName(p.dignity)+"</td></tr>";
 }).join("");
 const crEl=document.getElementById("chalitRows");
 if(crEl)crEl.innerHTML=ch.planets.map(p=>{
  const moved=p.chalitHouse!==p.house;
  return "<tr"+(moved?' class="moved"':"")+"><td><b>"+planetName(p.body)+"</b></td><td>"+signName(p.sign)+"</td><td>"+p.house+"</td><td>"+p.chalitHouse+(moved?'<span class="moved-tag">'+t("movedTag")+"</span>":"")+"</td></tr>";
 }).join("");
 const movedPs=ch.planets.filter(p=>p.chalitHouse!==p.house);
 const cnEl=document.getElementById("chalitNote");
 if(cnEl)cnEl.textContent=movedPs.length
  ?(movedPs.length===1?t("chalitMoved1"):t("chalitMovedN")).replace("{n}",movedPs.length)+movedPs.map(p=>planetName(p.body)+" "+p.house+" \u2192 "+p.chalitHouse).join(", ")+"."
  :t("chalitNone");
 renderCarousel();
 if(typeof renderMarriage==="function")renderMarriage(ch);
 if(typeof renderPredictions==="function")renderPredictions(ch);
 if(typeof renderToday==="function"){renderToday(ch);var tc=document.getElementById("todayCard");if(tc)tc.style.display="block";}
 if(typeof renderMatchBoxes==="function")renderMatchBoxes(ch);
 /* Extra features (Build 2026-11-18a): each renders into its own
    container added in index.html, after renderPredictions has moved
    its sections, so nothing here is wiped by a re-render. */
 if(typeof renderEphemeris==="function"){try{renderEphemeris(ch);}catch(e){}}
 if(typeof renderSunTimes==="function"){try{renderSunTimes(ch);}catch(e){}}
 if(typeof renderBTR==="function"){try{renderBTR(ch);}catch(e){}}
 if(typeof renderAskAI==="function"){try{renderAskAI(ch);}catch(e){}}
 if(typeof renderDashaTimeline==="function"){try{renderDashaTimeline(ch);}catch(e){}}
 if(typeof renderReportPDF==="function"){try{renderReportPDF(ch);}catch(e){}}
 /* Build 2026-11-20c: the Report page shows its two cards only when
    their boxes were filled, so the page is never two empty cards
    before a chart is cast. */
 var btrC=document.getElementById("btrCard");
 if(btrC){var btrB=document.getElementById("btrBox"); btrC.style.display=(btrB&&btrB.innerHTML)?"block":"none";}
 var repC=document.getElementById("reportCard");
 if(repC){var repB=document.getElementById("reportBox"); repC.style.display=(repB&&repB.innerHTML)?"block":"none";}
}
const crBtn=document.getElementById("create");
if(crBtn)crBtn.addEventListener("click",createChart);
const fpBtn=document.getElementById("findPlace");
if(fpBtn)fpBtn.addEventListener("click",findPlace);
const dmBtn=document.getElementById("demo");
if(dmBtn)dmBtn.addEventListener("click",()=>{
 /* Uncheck first: onUnknownChange restores the saved time, so the demo
    time must be set AFTER it, or the demo silently runs at the old time. */
 document.getElementById("unknown").checked=false; onUnknownChange();
 setDob("2026-01-19"); setTob("12:00");
 document.getElementById("pob").value="Rampurhat, West Bengal, India";
 document.getElementById("lat").value="24.1763";document.getElementById("lon").value="87.786";
 document.getElementById("tzname").value="Asia/Kolkata";document.getElementById("tzoff").value="5.5";
 updateCoords();createChart(true);
});
/* ---------- single-box date/time: one box, typeable, picker on the side ---------- */
let dobISO="2004-10-12", tobVal="13:22", lastTob="13:22";
function buzz(el){if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake");} try{if(navigator.vibrate)navigator.vibrate(80);}catch(e){}}
function setFieldErr(input, errEl, msg){
 if(msg){errEl.textContent=msg;errEl.classList.add("show");input.classList.add("invalid");buzz(input);}
 else{errEl.textContent="";errEl.classList.remove("show");input.classList.remove("invalid");}
}
function parseDateText(s){
 s=(s||"").trim();
 let m=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
 let y,mo,d;
 if(m){d=+m[1];mo=+m[2];y=+m[3];}
 else{m=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/); if(!m)return null; y=+m[1];mo=+m[2];d=+m[3];}
 if(y<1900||y>2100||mo<1||mo>12||d<1||d>31)return null;
 const dt=new Date(Date.UTC(y,mo-1,d));
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)return null;
 return y+"-"+String(mo).padStart(2,"0")+"-"+String(d).padStart(2,"0");
}
function parseTimeText(s){
 s=(s||"").trim().toLowerCase();
 const m=s.match(/^(\d{1,2})[:.](\d{2})\s*(am|pm)?$/);
 if(!m)return null;
 let h=+m[1]; const mi=+m[2];
 if(m[3]==="pm"&&h<12)h+=12; if(m[3]==="am"&&h===12)h=0;
 if(h>23||mi>59)return null;
 return String(h).padStart(2,"0")+":"+String(mi).padStart(2,"0");
}
function isDatePrefix(v){
 v=(v||"").trim();
 if(!v)return true;
 if(/^(\d{1,2})([-/.](\d{0,2})([-/.](\d{0,4}))?)?$/.test(v))return true;
 if(/^(\d{4})([-/.](\d{0,2})([-/.](\d{0,2}))?)?$/.test(v))return true;
 return false;
}
function isTimePrefix(v){
 v=(v||"").trim().toLowerCase();
 if(!v)return true;
 return /^(\d{1,2})([:.](\d{0,2})?)?(\s*[ap][m]?)?$/.test(v);
}
function validateDob(show){
 const inp=document.getElementById("dob"), errEl=document.getElementById("dobErr");
 const v=parseDateText(inp.value);
 if(!v){if(show)setFieldErr(inp,errEl,t("errDob"));return false;}
 dobISO=v; setFieldErr(inp,errEl,""); return true;
}
function validateTob(show){
 const inp=document.getElementById("tob"), errEl=document.getElementById("tobErr");
 const v=parseTimeText(inp.value);
 if(!v){if(show)setFieldErr(inp,errEl,t("errTob"));return false;}
 tobVal=v; setFieldErr(inp,errEl,""); return true;
}
function setDob(iso){dobISO=iso;document.getElementById("dob").value=fmtDateText(iso);document.getElementById("dobNative").value=iso;setFieldErr(document.getElementById("dob"),document.getElementById("dobErr"),"");}
function setTob(hm){tobVal=hm;document.getElementById("tob").value=hm;document.getElementById("tobNative").value=hm;setFieldErr(document.getElementById("tob"),document.getElementById("tobErr"),"");}
const dobInput=document.getElementById("dob"), tobInput=document.getElementById("tob");
/* DOB mask: the user types digits ONLY, dashes appear by themselves.
   12102004 becomes 12-10-2004 as he types. Backspace works naturally
   (deleting a dash deletes the digit before it, because the value is
   rebuilt from the digits alone). Paste is cleaned the same way.
   A digit that cannot belong (day over 31, month over 12) is refused
   at the keystroke, with a buzz, instead of being accepted and errored later. */
function maskDob(){
 const errEl=document.getElementById("dobErr");
 const raw=dobInput.value.replace(/\D/g,"").slice(0,8);
 let d=raw;
 if(d.length>0&&+d[0]>3){buzz(dobInput);d=d.slice(0,-1);}
 if(d.length>=2&&+d.slice(0,2)>31){buzz(dobInput);d=d.slice(0,-1);}
 if(d.length>=3&&+d[2]>1){buzz(dobInput);d=d.slice(0,-1);}
 if(d.length>=4&&+d.slice(2,4)>12){buzz(dobInput);d=d.slice(0,-1);}
 let out=d.slice(0,2);
 if(d.length>2)out+="-"+d.slice(2,4);
 if(d.length>4)out+="-"+d.slice(4,8);
 dobInput.value=out;
 if(d.length===8){ if(validateDob(true)){dobInput.value=fmtDateText(dobISO);document.getElementById("dobNative").value=dobISO;} }
 else setFieldErr(dobInput,errEl,"");
}
dobInput.addEventListener("input",maskDob);
dobInput.addEventListener("paste",()=>setTimeout(maskDob,0));
dobInput.addEventListener("change",()=>{if(validateDob(true)){dobInput.value=fmtDateText(dobISO);document.getElementById("dobNative").value=dobISO;}});
dobInput.addEventListener("blur",()=>validateDob(true));
/* TOB mask: digits only, the colon appears by itself. 1333 becomes
   13:33 as he types. An impossible time can never be typed at all:
   hour tens over 2, hour over 23, minute tens over 5 are refused at the
   keystroke, with a buzz. 25:99 is untypeable, not an error after the fact. */
function maskTob(){
 const errEl=document.getElementById("tobErr");
 const raw=tobInput.value.replace(/\D/g,"").slice(0,4);
 let d=raw;
 if(d.length>0&&+d[0]>2){buzz(tobInput);d=d.slice(0,-1);}
 if(d.length>=2&&+d.slice(0,2)>23){buzz(tobInput);d=d.slice(0,-1);}
 if(d.length>=3&&+d[2]>5){buzz(tobInput);d=d.slice(0,-1);}
 let out=d.slice(0,2);
 if(d.length>2)out+=":"+d.slice(2,4);
 tobInput.value=out;
 if(d.length===4){ if(validateTob(true)){tobInput.value=tobVal;document.getElementById("tobNative").value=tobVal;} }
 else setFieldErr(tobInput,errEl,"");
}
tobInput.addEventListener("input",maskTob);
tobInput.addEventListener("paste",()=>setTimeout(maskTob,0));
tobInput.addEventListener("change",()=>{if(validateTob(true)){tobInput.value=tobVal;document.getElementById("tobNative").value=tobVal;}});
tobInput.addEventListener("blur",()=>{if(!document.getElementById("unknown").checked)validateTob(true);});
function openPicker(native){
 try{native.showPicker();return;}
 catch(e){}
 native.style.cssText="position:static;width:100%;height:44px;opacity:1;pointer-events:auto;margin-top:6px";
 native.focus();
 setTimeout(()=>{native.style.cssText="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none";},3000);
}
const dpBtn=document.getElementById("dobPick");
if(dpBtn)dpBtn.addEventListener("click",()=>{document.getElementById("dobNative").value=dobISO;openPicker(document.getElementById("dobNative"));});
const tpBtn=document.getElementById("tobPick");
if(tpBtn)tpBtn.addEventListener("click",()=>{if(document.getElementById("unknown").checked)return;document.getElementById("tobNative").value=tobVal;openPicker(document.getElementById("tobNative"));});
document.getElementById("dobNative").addEventListener("change",e=>{if(e.target.value)setDob(e.target.value);});
document.getElementById("tobNative").addEventListener("change",e=>{if(e.target.value)setTob(e.target.value);});
/* ---------- time unknown: clears the time, restores it when unchecked ---------- */
function onUnknownChange(){
 const u=document.getElementById("unknown").checked;
 const ti=document.getElementById("tob"), tp=document.getElementById("tobPick");
 if(u){
  if(tobVal)lastTob=tobVal;
  tobVal=""; ti.value=""; ti.placeholder=t("unknownWord"); ti.disabled=true; tp.disabled=true;
  setFieldErr(ti,document.getElementById("tobErr"),"");
  const tn=document.getElementById("timeNote");
  if(tn)tn.innerHTML='<div class="note"><b>'+t("timeNoteBold")+'</b> '+t("timeNoteRest")+'</div>';
 }else{
  const tn=document.getElementById("timeNote");
  if(tn)tn.innerHTML="";
  ti.disabled=false; tp.disabled=false; ti.placeholder="13:22";
  setTob(lastTob||"12:00");
 }
}
const unEl=document.getElementById("unknown");
if(unEl)unEl.addEventListener("change",onUnknownChange);
function fmtDateText(iso){const p=(iso||"").split("-");return p.length===3?p[2]+"-"+p[1]+"-"+p[0]:iso;}
/* ---------- place autocomplete: instant local matches, fast network, cached ---------- */
const LOCAL_PLACES=[
["Rampurhat, West Bengal, India",24.1763,87.786],["Kolkata, West Bengal, India",22.5726,88.3639],["Dum Dum, West Bengal, India",22.62,88.42],
["Suri, West Bengal, India",23.91,87.53],["Bolpur, West Bengal, India",23.66,87.68],["Sainthia, West Bengal, India",23.95,87.68],
["Nalhati, West Bengal, India",24.30,87.82],["Tarapith, West Bengal, India",24.11,87.79],["Durgapur, West Bengal, India",23.55,87.32],
["Asansol, West Bengal, India",23.69,86.97],["Siliguri, West Bengal, India",26.73,88.42],["Howrah, West Bengal, India",22.59,88.33],
["Bardhaman, West Bengal, India",23.23,87.86],["Malda, West Bengal, India",25.01,88.14],["Berhampore, West Bengal, India",24.10,88.25],
["Krishnanagar, West Bengal, India",23.41,88.49],["Barasat, West Bengal, India",22.72,88.48],["Delhi, India",28.61,77.21],
["Mumbai, Maharashtra, India",19.08,72.88],["Chennai, Tamil Nadu, India",13.08,80.27],["Bengaluru, Karnataka, India",12.97,77.59],
["Hyderabad, Telangana, India",17.39,78.49],["Pune, Maharashtra, India",18.52,73.86],["Jaipur, Rajasthan, India",26.91,75.79],
["Lucknow, Uttar Pradesh, India",26.85,80.95],["Patna, Bihar, India",25.59,85.14],["Guwahati, Assam, India",26.14,91.74],
["Bhubaneswar, Odisha, India",20.30,85.82],["Ranchi, Jharkhand, India",23.34,85.31],["Varanasi, Uttar Pradesh, India",25.32,82.97],
["Agra, Uttar Pradesh, India",27.18,78.01],["Kanpur, Uttar Pradesh, India",26.45,80.33],["Nagpur, Maharashtra, India",21.15,79.09],
["Indore, Madhya Pradesh, India",22.72,75.86],["Bhopal, Madhya Pradesh, India",23.26,77.41],["Ahmedabad, Gujarat, India",23.02,72.57],
["Surat, Gujarat, India",21.17,72.83],["Kochi, Kerala, India",9.93,76.27],["Thiruvananthapuram, Kerala, India",8.52,76.94],
["Madurai, Tamil Nadu, India",9.93,78.12],["Coimbatore, Tamil Nadu, India",11.02,76.96],["Mysuru, Karnataka, India",12.30,76.64],
["Amritsar, Punjab, India",31.63,74.87],["Ludhiana, Punjab, India",30.90,75.86],["Chandigarh, India",30.73,76.78],
["Shimla, Himachal Pradesh, India",31.10,77.17],["Dehradun, Uttarakhand, India",30.32,78.03],["Srinagar, Jammu and Kashmir, India",34.08,74.80],
["Udaipur, Rajasthan, India",24.59,73.71],["Jodhpur, Rajasthan, India",26.24,73.02],["Raipur, Chhattisgarh, India",21.25,81.63],
["Jabalpur, Madhya Pradesh, India",23.18,79.99],["Gwalior, Madhya Pradesh, India",26.22,78.18],["Kota, Rajasthan, India",25.21,75.86]
];
const pobCache=new Map();
let pobTimer=null, pobAbort=null, pobSeq=0;
const pobInput=document.getElementById("pob"), pobList=document.getElementById("pobList");
function pobLocal(q){
 const l=q.toLowerCase();
 return LOCAL_PLACES.filter(x=>x[0].toLowerCase().includes(l)).slice(0,5)
  .map(x=>({display_name:x[0],lat:String(x[1]),lon:String(x[2]),local:true}));
}
function renderPob(list, searching){
 if(!list.length&&!searching){pobList.hidden=true;pobList.innerHTML="";return;}
 pobList.innerHTML=(searching?'<div class="searching">'+t("searching")+'</div>':"")
  +list.map((x,i)=>'<button type="button" data-i="'+i+'">'+escXml(x.display_name)+'</button>').join("");
 pobList.hidden=false;
 pobList.querySelectorAll("button[data-i]").forEach(b=>b.addEventListener("mousedown",e=>{e.preventDefault();pickPlace(list[+b.dataset.i]);}));
}
async function pickPlace(x){
 pobInput.value=x.display_name;
 document.getElementById("lat").value=parseFloat(x.lat).toFixed(4);
 document.getElementById("lon").value=parseFloat(x.lon).toFixed(4);
 pobList.hidden=true;
 if(x.local){document.getElementById("tzname").value="Asia/Kolkata";document.getElementById("tzoff").value="5.5";updateCoords();return;}
 try{
  const ctl=new AbortController(); setTimeout(()=>ctl.abort(),3000);
  const t=await fetch("https://timeapi.io/api/timezone/coordinate?latitude="+x.lat+"&longitude="+x.lon,{signal:ctl.signal});
  const tj=await t.json();
  if(tj&&tj.timeZone){document.getElementById("tzname").value=tj.timeZone;document.getElementById("tzoff").value=(tj.currentUtcOffset&&tj.currentUtcOffset.seconds!=null?tj.currentUtcOffset.seconds/3600:(tj.utcOffset||5.5));}
 }catch(e){}
 updateCoords();
}
pobInput.addEventListener("input",()=>{
 clearTimeout(pobTimer);
 if(pobAbort)pobAbort.abort();
 const q=pobInput.value.trim();
 if(q.length<2){pobList.hidden=true;pobList.innerHTML="";return;}
 const cached=pobCache.get(q.toLowerCase());
 const local=pobLocal(q);
 if(cached){renderPob(cached,false);return;}
 if(local.length){renderPob(local,true);} // instant: show local matches at once
 const seq=++pobSeq;
 pobTimer=setTimeout(async()=>{
  if(pobCache.has(q.toLowerCase()))return;
  try{
   pobAbort=new AbortController(); setTimeout(()=>{try{pobAbort.abort();}catch(e){}},4000);
   const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=0&q="+encodeURIComponent(q),{headers:{Accept:"application/json"},signal:pobAbort.signal});
   const j=await r.json();
   if(seq!==pobSeq)return;
   if(j&&j.length){pobCache.set(q.toLowerCase(),j); if(pobCache.size>30)pobCache.delete(pobCache.keys().next().value); renderPob(j,false);}
   else if(!local.length){pobList.hidden=true;pobList.innerHTML="";}
   else renderPob(local,false);
  }catch(e){ if(local.length)renderPob(local,false); else pobList.hidden=true; }
 },120);
});
pobInput.addEventListener("blur",()=>setTimeout(()=>{pobList.hidden=true;},250));
pobInput.addEventListener("keydown",e=>{if(e.key==="Escape")pobList.hidden=true;});
/* ---------- options, download, share ---------- */
document.querySelectorAll("#opts button[data-opt]").forEach(b=>b.addEventListener("click",()=>{opts[b.dataset.opt]=b.dataset.val;applyOpts();renderChart();renderCarousel();}));
function escXml(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
/* Ganesha as a data URL, so the exported SVG (loaded from a blob URL, where a
   relative ganesha.png would not resolve) still carries the watermark. */
let ganeshaDataURL="";
async function ensureGaneshaDataURL(){if(ganeshaDataURL)return ganeshaDataURL;try{const r=await fetch("ganesha.png");const b=await r.blob();ganeshaDataURL=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=rej;fr.readAsDataURL(b);});}catch(e){}return ganeshaDataURL;}
function chartSVGString(forDOM){
 const T=theme(), c=current; if(!c)return null;
 const ascLayout=centreAscLayout(c);
 const gSrc=ganeshaDataURL||"ganesha.png";
 const W=1200, cell=W/100;
 /* On the page the SVG must carry NO width/height attributes: on the
    user's phone the 1200px intrinsic size won over the CSS and the chart
    rendered several times too wide (only the top triangle visible, Asc
    clipped). With only a viewBox plus an inline 100% size it must fit
    its container. The PNG path keeps the attributes: it needs the
    1200px raster size when the SVG is drawn onto a canvas. */
 let s='<svg xmlns="http://www.w3.org/2000/svg"'+(forDOM?' preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block"':' width="'+W+'" height="'+W+'"')+' viewBox="-4 -4 108 108"><rect x="0.4" y="0.4" width="99.2" height="99.2" fill="'+T.paper2+'" stroke="'+T.maroon+'" stroke-width="0.9"/>'
 /* Beautiful border: a gold outer frame, a thin maroon inner frame, and a
    small gold diamond on each corner. It sits OUTSIDE the 0..100 chart, in
    the padded viewBox, so it frames the chart without covering any house,
    and it is part of the SVG, so the downloaded PNG carries it too. The
    padded viewBox also fixes the cut corners: the diagonals end exactly on
    the 0/100 edges, and half their stroke used to be clipped by the
    viewport edge. With 4 units of room around the chart, every corner
    stroke is drawn whole. */
 +'<rect x="-2.4" y="-2.4" width="104.8" height="104.8" fill="none" stroke="'+T.gold+'" stroke-width="0.7"/>'
 +'<rect x="-1.3" y="-1.3" width="102.6" height="102.6" fill="none" stroke="'+T.maroon+'" stroke-width="0.45"/>'
 +[[-2.4,-2.4],[102.4,-2.4],[-2.4,102.4],[102.4,102.4]].map(q=>'<polygon points="'+q[0]+','+(q[1]-1.4)+' '+(q[0]+1.4)+','+q[1]+' '+q[0]+','+(q[1]+1.4)+' '+(q[0]-1.4)+','+q[1]+'" fill="'+T.gold+'"/>').join("")
 +paperSVGExtra();
 const polys=currentStyle==="north"?NORTH_POLY:currentStyle==="east"?EAST_POLY:null;
 const COL=T.col;
 function tokLabel(p){let x=fmtDeg(p.sid)+tokenMarks(p);if(p.varg)x+=" \u25a2";return x;}
 /* ---------- house token layout: one token per line, measured fit ----------
    Tokens are stacked vertically, one per line, centred in the house.
    Every line is measured (estW, icons included) and must fit the house's
    width at that height; the whole stack must fit the house's free band
    (clear of the sign number and of the Asc label). The fit cascade tries
    full tokens (degree and marks), then shorter forms, then two columns,
    then smaller type, so a token can never touch a sign number, another
    token, or a house edge, in any chart, at any crowd level. */
 /* The text after the planet picture (icon mode) or after the coloured
    abbreviation (text mode). Full keeps the degree; short keeps only the
    dignity marks; minimal keeps nothing (picture or abbreviation alone). */
 function tokMain(p,form){
  const marks=tokenMarks(p), vg=p.varg?" \u25a2":"";
  if(form==="full")return fmtDeg(p.sid)+marks+vg;
  if(form==="short")return marks+vg;
  return "";
 }
 function tokW(p,form,fs){
  const main=tokMain(p,form);
  if(opts.planet==="icon")return fs*1.9+0.4+estW(main,fs);
  return estW(abbr(p.meta.k),fs)+(main?0.3*fs+estW(main,fs):0);
 }
 /* Fit one house's tokens into its free band.
    band: [yTop,yBot] free vertical band. widthAt(y): max line width at y.
    cxAt(y): line centre x at y. numBox: [x0,x1,y0,y1] sign-number box to
    avoid, or null. ascBand: [y0,y1] vertical band reserved for the Asc
    label, or null. Returns {lines,fs,cy,form}; lines is an array of rows,
    each row one or two planets. */
 function fitHouseTokens(planets,band,widthAt,cxAt,numBox,ascBand){
  if(!planets.length)return {lines:[],fs:3.4,cy:(band[0]+band[1])/2,form:"full"};
  const n=planets.length;
  const rows1=planets.map(p=>[p]);
  const rows2=[]; for(let k=0;k<n;k+=2)rows2.push(planets.slice(k,k+2));
  const bandCy=(band[0]+band[1])/2;
  const rowW=(row,form,fs)=>row.reduce((a,p,i)=>a+tokW(p,form,fs)+(i?2.2:0),0);
  function fits(rows,form,fs,cy){
   const lh=fs+1.1, total=rows.length*lh;
   let y=cy-total/2+fs*0.85;
   for(const row of rows){
    const w=rowW(row,form,fs), cx=cxAt(y);
    if(w>widthAt(y)-0.8)return false;
    const x0=cx-w/2, x1=cx+w/2, y0=y-fs*0.95, y1=y+fs*0.35;
    if(numBox&&x0<numBox[1]+0.8&&x1>numBox[0]-0.8&&y0<numBox[3]+0.8&&y1>numBox[2]-0.8)return false;
    if(ascBand&&y0<ascBand[1]+0.8&&y1>ascBand[0]-0.8)return false;
    if(y0<band[0]-0.01||y1>band[1]+0.01)return false;
    y+=lh;
   }
   return true;
  }
  const cys=[bandCy];
  for(let d=1.5;d<=(band[1]-band[0])/2+0.01;d+=1.5){cys.push(bandCy-d,bandCy+d);}
  const tries=[];
  for(const fs of [3.4,3.1,2.8,2.6,2.4])tries.push({form:"full",fs:fs,rows:rows1});
  for(const fs of [3.0,2.8,2.6,2.4,2.2])tries.push({form:"short",fs:fs,rows:rows1});
  for(const fs of [2.6,2.4,2.2,2.0])tries.push({form:"minimal",fs:fs,rows:rows1});
  if(n>=4)for(const fs of [2.6,2.4,2.2,2.0,1.8])tries.push({form:"short",fs:fs,rows:rows2});
  if(n>=4)for(const fs of [2.4,2.2,2.0,1.8])tries.push({form:"minimal",fs:fs,rows:rows2});
  for(const tr of tries){
   for(const cy of cys){
    if(fits(tr.rows,tr.form,tr.fs,cy))return {lines:tr.rows,fs:tr.fs,cy:cy,form:tr.form};
   }
  }
  /* Last resort: smallest minimal form at the band centre. It fits every
     house by construction; drawing it centred is still better than
     dropping a planet. */
  return {lines:n>=4?rows2:rows1,fs:1.8,cy:bandCy,form:"minimal"};
 }
 /* Safety net: re-check a fitted block at its final centre (the Asc-label
    code can move it) and shrink the type until every line fits its
    house width. Never grows the type back; never changes the rows. */
 function validateFit(fit,geom){
  const rows=fit.lines; if(!rows.length)return fit;
  let fs=fit.fs;
  for(;;){
   const lh=fs+1.1, total=rows.length*lh;
   let y=fit.cy-total/2+fs*0.85, ok=true;
   for(const row of rows){
    const w=row.reduce((a,p,i)=>a+tokW(p,fit.form,fs)+(i?2.2:0),0);
    if(w>geom.widthAt(y)-0.8){ok=false;break;}
    y+=lh;
   }
   if(ok||fs<=1.8)return {lines:rows,fs:fs,cy:fit.cy,form:fit.form};
   fs=Math.max(1.8,fs-0.2);
  }
 }
 /* Draw a fitted token block. Icons and degree text are drawn exactly as
    before; only the placement is new. geom supplies widthAt/cxAt for the
    safety net. */
 function drawTokenLines(fit,geom){
  fit=validateFit(fit,geom);
  if(!fit.lines.length)return "";
  const fs=fit.fs, lh=fs+1.1, total=fit.lines.length*lh;
  let out="", y=fit.cy-total/2+fs*0.85;
  for(const row of fit.lines){
   const w=row.reduce((a,p,i)=>a+tokW(p,fit.form,fs)+(i?2.2:0),0);
   let x=geom.cxAt(y)-w/2;
   for(let idx=0;idx<row.length;idx++){
    const pp=row[idx];
    if(idx)x+=2.2;
    const tw=tokW(pp,fit.form,fs), main=tokMain(pp,fit.form);
    if(opts.planet==="icon"){
     const isz=fs*1.9;
     out+='<g transform="translate('+x.toFixed(2)+' '+(y-fs*0.82).toFixed(2)+') scale('+(isz/24).toFixed(3)+')">'+ICON_BODY[pp.body]+'</g>';
     if(main)out+='<text x="'+(x+isz+0.4).toFixed(2)+'" y="'+y.toFixed(2)+'" font-size="'+fs+'" font-weight="700" fill="'+T.inkText+'" font-family="Georgia,serif">'+escXml(main)+'</text>';
    }else{
     out+='<text x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" font-size="'+fs+'" font-weight="700" font-family="Georgia,serif"><tspan fill="'+COL[pp.colour]+'">'+escXml(abbr(pp.meta.k))+'</tspan>'+(main?'<tspan fill="'+T.inkText+'"> '+escXml(main)+'</tspan>':"")+'</text>';
    }
    x+=tw;
   }
   y+=lh;
  }
  return out;
 }
 /* The lagna diamond/section is shaded peach, like the Satya Jyotish app.
    In North style the Asc label sits at the centre bottom of that shaded
    diamond (the chart centre), so it is collected here and drawn last,
    on top of everything. */
 let centreAsc="";
 if(polys){
  if(currentStyle==="east")s+='<g stroke="'+T.maroon+'" stroke-width="0.55"><line x1="33.3" y1="0" x2="33.3" y2="100"/><line x1="66.7" y1="0" x2="66.7" y2="100"/><line x1="0" y1="33.3" x2="100" y2="33.3"/><line x1="0" y1="66.7" x2="100" y2="66.7"/><line x1="0" y1="0" x2="33.3" y2="33.3"/><line x1="0" y1="100" x2="33.3" y2="66.7"/><line x1="100" y1="100" x2="66.7" y2="66.7"/><line x1="100" y1="0" x2="66.7" y2="33.3"/></g>';
  for(let i=0;i<12;i++){
   let sign,house,planets,lagnaHere;
   if(currentStyle==="north"){house=i+1;sign=(c.lagnaSign+i)%12;planets=c.planets.filter(p=>houseOf(p)===house);lagnaHere=(i===0);}
   else{sign=i;house=((sign-c.lagnaSign+12)%12)+1;planets=c.planets.filter(p=>displaySign(p)===sign);lagnaHere=(sign===c.lagnaSign);}
   s+='<polygon points="'+polys[i].map(q=>q.join(",")).join(" ")+'" fill="'+(lagnaHere?T.peach:T.paper2)+'" stroke="'+T.maroon+'" stroke-width="0.55"/>';
   const [ccx,ccy]=(currentStyle==="north"?NORTH_ANCHOR[i]:EAST_ANCHOR[i]);
   let cx=ccx, cy=ccy;
   if(lagnaHere){cx=cx+(50-cx)*0.18;cy=cy+(50-cy)*0.18;}
   cx=Math.min(100-7,Math.max(7,cx));
   const [nx,ny]=(currentStyle==="north"?NORTH_NUM[i]:EAST_NUM[i]);
   const tri=polys[i].length===3;
   /* Geometry for the measured fit: the free band, the width at each
      height, the centre x at each height, and the sign-number box.
      The lagna house reserves its Asc label's strip, so tokens and
      label can never meet. */
   const poly=polys[i];
   const pxs=poly.map(q=>q[0]), pys=poly.map(q=>q[1]);
   const minX=Math.min(...pxs), maxX=Math.max(...pxs), minY=Math.min(...pys), maxY=Math.max(...pys);
   let widthAt, cxAt, band, ascBandPre=null;
   if(currentStyle==="east"&&!tri){
    widthAt=()=>maxX-minX-2;
    cxAt=()=>(minX+maxX)/2;
    band=[minY+1.5,maxY-1.5];
   }else if(tri){
    widthAt=y=>{const sp=hSpan(poly,y);return sp?sp[1]-sp[0]-1.5:0;};
    cxAt=y=>triCentre(currentStyle,i,y);
    band=[minY+1.5,maxY-1.5];
   }else{
    const dcx=(minX+maxX)/2, dcy=(minY+maxY)/2, half=(maxY-minY)/2;
    widthAt=y=>2*(half-Math.abs(y-dcy))-1.5;
    cxAt=()=>dcx;
    band=[dcy-half+1.5,dcy+half-1.5];
    if(lagnaHere&&currentStyle==="north"){
     /* The Asc label sits at the centre bottom of the lagna diamond
        (y 36 to 45.5 for the top diamond); tokens stay above it. */
     ascBandPre=[dcy+11,dcy+20.5];
     band=[dcy-half+1.5,ascBandPre[0]-1.5];
    }
   }
   let numX=nx, numY=ny;
   const numBox0=[nx-2.8,nx+2.8,ny-2.9,ny+1.9];
   const geom={widthAt:widthAt,cxAt:cxAt,numBox:numBox0,ascBand:ascBandPre,band:band};
   let fit=fitHouseTokens(planets,band,widthAt,cxAt,numBox0,ascBandPre);
   let lines0=fit.lines, fs=fit.fs, blockCy=fit.cy;
   let ascBandPost=ascBandPre;
   if(lagnaHere){
    const ascY=planets.length?(blockCy-lines0.length*(fs+1.1)/2-1.6):blockCy;
    if(currentStyle==="north"&&!tri){
     /* North: the Asc label sits at the centre bottom of the shaded
        lagna diamond (the chart centre), like the Satya Jyotish app.
        Drawn last, on top, so no token can cover it. The backing
        rects are drawn here, before the tokens, so the diagonals
        meeting at the centre and the Om watermark can never show
        through the glyphs. */
     centreAsc=ascShort(c);
     for(const L of ascLayout.lines){
      const mw=2*(50-(L.y+1.6))-0.6;
      s+=ascRect(50,L.y,L.t,L.fs,T.peach,[50-mw/2,50+mw/2,25,50]);
     }
    }else if(tri){
     /* Corner triangle: two short Asc lines. Try above the token block
        first (the current look), else below it; each line must fit the
        triangle's width at its height and clear the sign number. A
        backing rect in the lagna fill hides the diagonal behind a
        line. If neither spot fits, shrink the font and retry above. */
     const ascLines=c.moonChart?[planetName("Moon"),fmtDeg(c.ascSid)]:c.unknown?t("moonLagna").split(" "):[t("ascWord"),fmtDeg(c.ascSid)];
     const numBox=[numX-2.5,numX+2.5,numY-2.7,numY+1.4];
     /* Fit test for a label line: it must fit the triangle's width at
        its top (where the glyphs rise), at its baseline, and at its
        bottom, and clear the sign number. The centre is the midpoint
        of the narrowest of those three spans, so the line fits at
        every height even where the triangle narrows. Widths are
        measured, not estimated (see measureW). */
     function lblGeom(y,fs2,al){
      const hs=[y-fs2*0.97,y,y+fs2*0.4].map(h=>hSpan(polys[i],h));
      if(hs.some(s=>!s))return null;
      let bi=0;for(let k=1;k<3;k++)if(hs[k][1]-hs[k][0]<hs[bi][1]-hs[bi][0])bi=k;
      const sp=hs[bi], w=measureW(al,fs2);
      if(w+1.6>sp[1]-sp[0]-1)return null;
      return {cx:(sp[0]+sp[1])/2,w,sp};
     }
     const triAscOk=(ys,fs2)=>ascLines.every((al,ai)=>{
      const g=lblGeom(ys[ai],fs2,al); if(!g)return false;
      const x0=g.cx-g.w/2, x1=g.cx+g.w/2, y0=ys[ai]-fs2, y1=ys[ai];
      if(x0<numBox[1]+0.8&&x1>numBox[0]-0.8&&y0<numBox[3]+0.8&&y1>numBox[2]-0.8)return false;
      return true;
     });
     /* Devanagari/Bengali two-line labels need wider spacing (see
        centreAscLayout): the same descending conjuncts. At the Latin
        spacing of 3.4 the two lines print over each other in Hindi. */
     const devaTri=ascLines.some(al=>/[^\x00-\x7F]/.test(al));
     const lsp=devaTri?4.8:3.4;
     /* Gap between the label's bottom line and the token block: the
        second line can be a Devanagari word ("लग्न") whose conjunct
        descends ~1.4 below its baseline, while the block's first
        token rises ~0.1 above the block top, so the old 1.6 gap let
        the two inks touch. Give a Devanagari bottom line 2.3. */
     const gapA=/[^\x00-\x7F]/.test(ascLines[1]||"")?2.3:1.6;
     let ys=null, fs2=devaTri?2.6:3.0;
     /* Try above the token block, then below it; if neither fits,
        slide the whole block toward the end where the triangle
        widens, so the label above it sits where there is room, and
        retry above. Shrink and repeat once. The block centre moves
        with a successful slide, so the tokens move too. */
     function tryPlace(f2){
      const bTop=blockCy-lines0.length*(fs+1.1)/2, bBot=blockCy+lines0.length*(fs+1.1)/2;
      const aY=bTop-gapA, above=[aY-lsp,aY];
      if(triAscOk(above,f2))return above;
      const g=f2*0.97+0.6, below=[bBot+g,bBot+g+lsp];
      if(triAscOk(below,f2))return below;
      const wAt=y=>{const sp=hSpan(polys[i],y);return sp?sp[1]-sp[0]:0;};
      const top0=aY-lsp-f2*0.97;
      const dir=(wAt(top0+2)>wAt(top0-2))?1:-1;
      for(let sh=dir;Math.abs(sh)<=8;sh+=dir){
       const nb=blockCy+sh;
       const nTop=nb-lines0.length*(fs+1.1)/2, nBot=nb+lines0.length*(fs+1.1)/2;
       if(nBot>99||nTop<1)break;
       const naY=nTop-gapA, nAbove=[naY-lsp,naY];
       if(triAscOk(nAbove,f2)){blockCy=nb;return nAbove;}
      }
      return null;
     }
     ys=tryPlace(fs2);
     if(!ys){fs2=devaTri?2.2:2.4;ys=tryPlace(fs2);}
     if(!ys){const bT=blockCy-lines0.length*(fs+1.1)/2-gapA;ys=[bT-lsp,bT];}
     /* Last resort: the sign number sits at the top of the triangle, and
        a label placed above the block can still touch it even at the
        smaller size (the old code shrank and drew without re-checking,
        so "Moon" printed over the "2"). Move the number to the
        triangle's far corner, the same spot the tall-stack rule uses.
        The number itself is drawn after this block, so the move lands. */
     const lblHit=ascLines.some((al,ai)=>{
      const g=lblGeom(ys[ai],fs2,al);
      let x0,x1,y0,y1;
      if(g){x0=g.cx-g.w/2;x1=g.cx+g.w/2;}
      else{const cx2=triCentre(currentStyle,i,ys[ai]);x0=cx2-estW(al,fs2)/2;x1=cx2+estW(al,fs2)/2;}
      y0=ys[ai]-fs2;y1=ys[ai];
      return x0<numBox[1]+0.8&&x1>numBox[0]-0.8&&y0<numBox[3]+0.8&&y1>numBox[2]-0.8;
     });
     if(lblHit){
      let far=polys[i][0], farD=-1;
      for(const q of polys[i]){const d=(q[0]-50)*(q[0]-50)+(q[1]-50)*(q[1]-50); if(d>farD){farD=d; far=q;}}
      numX=far[0]===0?10:far[0]===100?90:far[0];
      numY=far[1]===0?5:far[1]===100?95:far[1];
     }
     ascLines.forEach((al,ai)=>{
      const ay=ys[ai];
      const g=lblGeom(ay,fs2,al);
      const ax=g?g.cx:triCentre(currentStyle,i,ay);
      /* Clamp the backing rect to the narrowest span across the line's
         height, so its top corners cannot poke past the diagonal the
         way a baseline-width rect does in a narrowing triangle. */
      const clampSp=g?g.sp:hSpan(polys[i],ay);
      s+=ascRect(ax,ay,al,fs2,T.peach,clampSp?[clampSp[0]+0.5,clampSp[1]-0.5,0,100]:null);
      s+='<text x="'+ax.toFixed(2)+'" y="'+ay.toFixed(2)+'" text-anchor="middle" font-size="'+fs2+'" font-weight="900" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(al)+'</text>';
     });
     ascBandPost=[ys[0]-fs2-0.5,ys[ys.length-1]+fs2*0.4+0.5];
    }else{
     /* Rectangle: Asc above the token block when it fits clear of the
        sign number and the top edge, else below the block. A backing
        rect in the lagna fill keeps the label clean. */
     const xs=polys[i].map(q=>q[0]), ys2=polys[i].map(q=>q[1]);
     const topEdge=Math.min(...ys2), botEdge=Math.max(...ys2), leftEdge=Math.min(...xs), rightEdge=Math.max(...xs);
     let ay, aFs=4.6;
     if(lines0.length>=5){
      /* Tall stack in a 33.3-high East rectangle (a stellium): centre
         the whole assembly (label above the block) in the rectangle,
         and move the sign number to the top-left corner, clear of the
         label and the block. The tokens are re-fitted below, clear of
         the label, so the type is never shrunk twice. */
      const total=lines0.length*(fs+1.1);
      const asmH=4.6+1.6+total;
      const asmTop=topEdge+Math.max(0.5,(botEdge-topEdge-asmH)/2);
      ay=asmTop+4.4;
      blockCy=ay+3.2+total/2;
      numX=leftEdge+3.2; numY=topEdge+5;
     }else{
      const total=lines0.length*(fs+1.1);
      const aboveY=planets.length?(blockCy-total/2-1.6):blockCy;
      const belowY=planets.length?(blockCy+total/2+5.0):blockCy+5.0;
      if(aboveY-4.6>=numY+1.4+1&&aboveY-4.6>=topEdge+1.5)ay=aboveY;
      else if(belowY<=botEdge-1.5)ay=belowY;
      else{ay=aboveY; aFs=3.6;}
     }
     const ascX=(leftEdge+rightEdge)/2;
     s+=ascRect(ascX,ay,ascFull(c),aFs,T.peach,[leftEdge+0.6,rightEdge-0.6,topEdge+0.6,botEdge-0.6]);
     s+='<text x="'+ascX.toFixed(2)+'" y="'+ay.toFixed(2)+'" text-anchor="middle" font-size="'+aFs+'" font-weight="900" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(ascFull(c))+'</text>';
     ascBandPost=[ay-aFs-0.5,ay+0.5];
    }
   }
   /* Second pass for the lagna house: the Asc branch above may have
      moved the sign number or the token block, so re-fit the tokens
      against the final number position and the label's real band.
      The label itself never moves in this pass. */
   if(lagnaHere){
    const numBoxF=[numX-2.8,numX+2.8,numY-2.9,numY+1.9];
    fit=fitHouseTokens(planets,band,widthAt,cxAt,numBoxF,ascBandPost);
    lines0=fit.lines; fs=fit.fs; blockCy=fit.cy;
    geom.numBox=numBoxF; geom.ascBand=ascBandPost;
   }
   /* Sign number, drawn AFTER the lagna label block: the corner-triangle
      label can move the number to the triangle's far corner (see below),
      and drawing it here picks up the moved position. */
   s+='<text x="'+numX.toFixed(1)+'" y="'+(numY+1.4)+'" text-anchor="middle" font-size="4.1" font-weight="800" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(signLabel(sign))+'</text>';
   s+=drawTokenLines(fit,geom);
  }
 } else {
  for(let idx=0;idx<16;idx++){const sg=SOUTH_GRID[idx];if(sg===null)continue;const r=Math.floor(idx/4),col=idx%4;const x0=col*25,y0=r*25;const sign=sg-1,house=((sign-c.lagnaSign+12)%12)+1;const planets=c.planets.filter(p=>displaySign(p)===sign);const lagnaHere=sign===c.lagnaSign;
   s+='<rect x="'+x0+'" y="'+y0+'" width="25" height="25" fill="'+(lagnaHere?T.peach:T.paper2)+'" stroke="'+T.line+'" stroke-width="0.5"/>';
   if(lagnaHere)s+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+25)+'" y2="'+(y0+25)+'" stroke="'+T.line+'" stroke-width="0.5"/>';
   s+='<text x="'+(x0+3)+'" y="'+(y0+5.4)+'" font-size="4.1" font-weight="800" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(signLabel(sign))+'</text>';
   const ccx=x0+12.5;
   let ascBandS=null;
   if(lagnaHere){
    /* Short label at the top right of the lagna cell, right aligned.
       The sign number sits top left, the cell diagonal runs bottom
       left to top right of the glyph box, and the tokens sit below,
       so the label clears all three. A backing rect in the cell fill
       hides the diagonal behind the label. Two word labels (Moon
       lagna) split into two lines. */
    const aLbl=ascShort(c);
    /* Devanagari/Bengali two-line labels need wider spacing (see
       centreAscLayout): the same descending conjuncts. English keeps
       the tighter baselines. */
    const devaLbl=/[^\x00-\x7F]/.test(aLbl);
    let aLines;
    if(!aLbl.includes(" "))aLines=[{t:aLbl,fs:aLbl==="Moon"?4.0:(aLbl.length>3?3.8:4.4),y:y0+6.5}];
    else{const pp=aLbl.split(" ");const lfs=devaLbl?2.6:3.0;aLines=[{t:pp[0],fs:lfs,y:devaLbl?y0+3.2:y0+4.0},{t:pp.slice(1).join(" "),fs:lfs,y:devaLbl?y0+8.0:y0+7.5}];}
    /* Five or more planets cannot fit under a two-line label, so use
       a single-line label and let the measured fit take the freed room. */
    if(planets.length>=5)aLines=[{t:aLbl,fs:2.6,y:y0+5.5}];
    for(const L of aLines){
     const cx2=x0+23.5-estW(L.t,L.fs)/2;
     s+=ascRect(cx2,L.y,L.t,L.fs,T.peach,[x0+0.6,x0+24.4,y0+0.6,y0+24.4]);
     s+='<text x="'+(x0+23.5).toFixed(2)+'" y="'+L.y.toFixed(2)+'" text-anchor="end" font-size="'+L.fs+'" font-weight="900" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(L.t)+'</text>';
    }
    ascBandS=[y0+1,y0+8.5];
   }
   /* Measured fit for the cell: the sign number sits top left, the
      Asc label (lagna cell) top right, tokens in the band below. */
   const sBand=[y0+7.5,y0+24];
   const sNumBox=[x0+2.5,x0+8,y0+1,y0+6.2];
   const sFit=fitHouseTokens(planets,sBand,()=>21,()=>ccx,sNumBox,ascBandS);
   s+=drawTokenLines(sFit,{widthAt:()=>21,cxAt:()=>ccx});
  }
  s+='<text x="50" y="64" text-anchor="middle" font-size="4.2" font-weight="700" fill="'+T.maroon+'" font-family="Georgia,serif">'+(chartMode==="chalit"?t("chalitChakra"):t("rasiChakra"))+'</text>';
  s+='<text x="50" y="69" text-anchor="middle" font-size="3.2" fill="'+T.ink+'" font-family="Georgia,serif">'+t("lagna")+" "+signName(c.lagnaSign)+'</text>';
  if(opts.centre==="om")s+='<text x="50" y="54" text-anchor="middle" font-size="9" fill="'+T.maroon+'" opacity="'+(pageMode==="dark"?"0.06":"0.12")+'" font-family="Georgia,serif">\u0950</text>';
  /* Dark mode: the Ganesha raster has a white background and the
     multiply blend does not hide it on a dark paper, so it renders
     as a grey smudge. Draw the Om glyph instead. */
  if(opts.centre==="ganesha"&&pageMode==="dark")s+='<text x="50" y="54" text-anchor="middle" font-size="9" fill="'+T.maroon+'" opacity="0.06" font-family="Georgia,serif">\u0950</text>';
  else if(opts.centre==="ganesha")s+='<image href="'+gSrc+'" x="38" y="38" width="24" height="24" opacity="0.11" style="mix-blend-mode:multiply"/>';
 }
 /* Centre watermark, drawn AFTER the house polygons. It used to be drawn
    in the preamble, before the polygons, so the opaque house fills hid
    it completely in North and in every North-style varga page (only
    East's empty centre square and South's own small Om ever showed).
    South keeps its own watermark drawn in its branch below. The Asc
    label text is drawn last, so it always sits on top of the watermark.
    Centring: the chart centre is (50,50). Measured from the downloaded
    PNG (pixel diff against centre=none): at font-size 15 the Om glyph's
    ink spans baseline-12.7 to baseline-1.4, so its ink centre is
    baseline-7 and the North/East baseline is 57 (was 60, ink centre 53,
    visibly low; 54 overshot to 47). At font-size 9 the South ink spans
    baseline-7.6 to baseline-0.9, ink centre baseline-4.25, so the South
    baseline is 54 (was 56). The Ganesha image is 24 units tall, so y=38
    centres it at 50 (was 47, visibly low); its ink centroid measures
    within 1 unit of the centre. The same SVG builds the downloaded PNG,
    so the PNG carries the centred watermark too. */
 if(currentStyle!=="south"){
  if(opts.centre==="om")s+='<text x="50" y="57" text-anchor="middle" font-size="15" fill="'+T.maroon+'" opacity="'+(pageMode==="dark"?"0.06":"0.15")+'" font-family="Georgia,serif">\u0950</text>';
  /* Dark mode: the Ganesha raster has a white background and the
     multiply blend does not hide it on a dark paper, so it renders
     as a grey smudge. Draw the Om glyph instead. */
  if(opts.centre==="ganesha"&&pageMode==="dark")s+='<text x="50" y="57" text-anchor="middle" font-size="15" fill="'+T.maroon+'" opacity="0.06" font-family="Georgia,serif">\u0950</text>';
  else if(opts.centre==="ganesha")s+='<image href="'+gSrc+'" x="38" y="38" width="24" height="24" opacity="0.15" style="mix-blend-mode:multiply"/>';
 }
 /* North: the Asc label at the centre bottom of the shaded lagna diamond,
    drawn last so it sits on top of the diagonals. Its backing rects were
    drawn in the lagna house iteration, before the tokens, so no diagonal
    or watermark shows through the glyphs. The layout (one line at y
    42.5, or two lines at 38.5 and 43) keeps it clear of the token block
    above and the sign number at the top. */
 if(centreAsc){
  for(const L of ascLayout.lines){
   s+='<text data-asc="1" x="50" y="'+L.y+'" text-anchor="middle" font-size="'+L.fs+'" font-weight="900" fill="'+T.maroon+'" font-family="Georgia,serif">'+escXml(L.t)+'</text>';
  }
 }
 s+='</svg>'; return s;
}
/* Downloads the chart currently shown: the Rasi chart, the Bhava Chalit
   chart, or whichever varga the carousel is on. */
async function chartPNGBlob(){
 const saved=activeVarga&&current?{current,currentStyle,chartMode}:null;
 if(saved){current=activeVarga==="moon"?buildMoonChart():buildVargaChart(activeVarga); currentStyle="north"; chartMode="rasi";}
 try{return await chartPNGBlobInner();}
 finally{if(saved){current=saved.current; currentStyle=saved.currentStyle; chartMode=saved.chartMode;}}
}
async function chartPNGBlobInner(){
 await ensureGaneshaDataURL();
 const svg=chartSVGString(); if(!svg)return null;
 const T=theme(), c=current;
 const cv=document.createElement("canvas"); cv.width=1200; cv.height=1400;
 const ctx=cv.getContext("2d"); ctx.fillStyle=T.paper; ctx.fillRect(0,0,1200,1400);
 ctx.fillStyle=T.ink; ctx.textAlign="center"; ctx.font="700 44px Georgia, serif";
 const pngTitle=activeVarga?t("title")+" \u2014 "+vargaName(activeVarga):(chartMode==="chalit"?t("title")+" \u2014 "+t("chalit"):t("title"));
 ctx.fillText(pngTitle,600,58);
 const lagnaTxt=c.unknown?t("moonAsLagna")+" ("+signName(c.lagnaSign)+")":signName(c.lagnaSign)+" "+t("lagna")+", "+fmtDeg(c.ascSid);
 const dobTxt=fmtDateText(c.dob);
 function fitFont(lines, startPx, maxW){let px=startPx; for(;;){ctx.font="400 "+px+"px Georgia, serif"; if(lines.every(l=>ctx.measureText(l).width<=maxW)||px<=16) return px; px-=2;}}
 const line1=lagnaTxt+"  |  "+t("moonIn").replace("{s}",signName(c.moonSign))+"  |  "+dobTxt;
 const line2=c.place;
 const headPx=fitFont([line1,line2],28,1120);
 ctx.font="400 "+headPx+"px Georgia, serif";
 ctx.fillText(line1,600,100);
 let placeLine=line2; while(ctx.measureText(placeLine).width>1120&&placeLine.length>10)placeLine=placeLine.slice(0,-4).trimEnd()+"...";
 ctx.fillText(placeLine,600,100+headPx+6);
 const img=new Image();
 await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));});
 ctx.drawImage(img,20,150,1160,1160);
 if(opts.theme==="patrika"){
  let seed=7; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff;};
  for(let i=0;i<10;i++){const x=20+rnd()*1160,y=150+rnd()*1160,r=90+rnd()*160;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(146,102,20,0.10)");g.addColorStop(1,"rgba(146,102,20,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
  const v=ctx.createRadialGradient(600,730,500,600,730,830);v.addColorStop(0,"rgba(122,90,20,0)");v.addColorStop(1,"rgba(122,90,20,0.16)");ctx.fillStyle=v;ctx.fillRect(20,150,1160,1160);
 }
 ctx.fillStyle=T.foot;
 const foot1=t("pngFoot1").replace("{x}",c.aya.toFixed(2));
 const footPx=fitFont([foot1],22,1120);
 ctx.font="400 "+footPx+"px Georgia, serif";
 ctx.fillText(foot1,600,1345);
 ctx.fillText(t("pngFoot2"),600,1380);
 return new Promise(res=>cv.toBlob(res,"image/png"));
}
async function downloadChart(){if(!current)return;const b=await chartPNGBlob();if(!b)return;const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="janma-kundli.png";a.click();}
async function shareChart(){if(!current)return;const b=await chartPNGBlob();if(!b)return;const f=new File([b],"janma-kundli.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Janma Kundli"});return;}catch(e){}}downloadChart();}
[["download",downloadChart],["shareBtn",shareChart],["download2",downloadChart],["shareBtn2",shareChart]].forEach(([id,fn])=>{const b=document.getElementById(id);if(b)b.addEventListener("click",fn);});
applyOpts();
document.querySelectorAll("#styles button").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("#styles button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
 currentStyle=b.dataset.style;renderChart();
 /* The carousel pages carry their own SVGs: rebuild them so a varga or
    Moon page changes style too, instead of staying North. */
 if(typeof renderCarousel==="function")renderCarousel();
}));
/* ---------- Rashi / Bhava Chalit mode ---------- */
function applyMode(){
 /* The old Rashi/Chalit buttons are gone: the tab bar is the switch now,
    and updateChartTabs (varga-16g.js) marks the active tab. */
 if(typeof updateChartTabs==="function")updateChartTabs();
 const ch=chartMode==="chalit";
 const cc=document.getElementById("chalitCard");
 if(cc)cc.style.display=(ch&&current)?"block":"none";
 const mn=document.getElementById("modeNote");
 if(mn){
  if(ch&&current){
   mn.style.display="block";
   mn.textContent=current.unknown?t("modeNoteChalitUnknown"):t("modeNoteChalit");
  }else mn.style.display="none";
 }
 try{localStorage.setItem("kundli-chartmode-v1",chartMode);}catch(e){}
 renderChart();
}
["lat","lon","tzname","tzoff"].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener("input",updateCoords);});
/* ---------- birth persistence across pages (Build 2026-11-20b) ---------- */
/* The site is now several pages. The birth details are saved whenever a
   chart is cast, and restored on every page before the chart is
   re-cast, so Predictions, Dasha, Details and the rest all read the
   same chart without asking for the details again. */
function saveBirth(ch){
 try{
  localStorage.setItem("kundli-birth-v1",JSON.stringify({dob:ch.dob,tob:ch.tob,place:ch.place,lat:ch.lat,lon:ch.lon,tzoff:ch.tzoff,tzname:(document.getElementById("tzname")||{}).value||"",gender:ch.gender,unknown:!!ch.unknown}));
 }catch(e){}
}
function restoreBirth(){
 try{
  const raw=localStorage.getItem("kundli-birth-v1"); if(!raw)return;
  const b=JSON.parse(raw); if(!b||!b.dob)return;
  dobISO=b.dob; if(b.tob)tobVal=b.tob;
  const setV=(id,v)=>{const e=document.getElementById(id); if(e&&v!=null&&v!=="")e.value=v;};
  setV("pob",b.place); setV("lat",b.lat); setV("lon",b.lon); setV("tzoff",b.tzoff); setV("tzname",b.tzname);
  const u=document.getElementById("unknown"); if(u)u.checked=!!b.unknown;
  if(b.gender)document.querySelectorAll('input[name="gender"]').forEach(r=>{r.checked=(r.value===b.gender);});
 }catch(e){}
}
/* Build 2026-11-20b: start on DOMContentLoaded, not window load, so the
   chart casts as soon as the page is parsed instead of after every
   font and image arrives (that wait was the flash of an almost-empty
   page). createChart guards on Astronomy, and the head fallback still
   loads it on window load if the CDN failed. */
document.addEventListener("DOMContentLoaded",()=>{applyOpts();applyLang();applyPageMode();restoreBirth();setDob(dobISO);setTob(tobVal);if(typeof applyShareLink==="function")applyShareLink();setTimeout(createChart,100);});
