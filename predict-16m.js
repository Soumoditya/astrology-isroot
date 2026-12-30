/* predict-16m.js: marriage timing prediction (Vimshottari + double transit).
   Implements the method in marriage-timing-method.md, v1: antardasha level
   only, D1 + D9 only, no Upapada (Arudha padas are not computed on this
   site), no pratyantardasha. Loads AFTER app-16g.js and varga-16g.js and
   uses their globals (Astronomy, geoLon, ayanamsa, norm360, LORDS, SIGNS,
   dignityOf, navamsaSign, vargaOf, t, planetName, signName, current).
   Pure arithmetic for dasha; Astronomy Engine for transits.
   Full-chart rebuild (17 Nov 2026, Build 2026-11-17f): each window's
   "Why" fold now also lists the dasha lords and the 7th lord with
   their full factors from predict-full.js (degrees, nakshatras,
   combustion orbs, vargottama, D9 placements). The windows themselves
   are unchanged: the scoring already used D1, D9, dasha and the
   double transit. */
"use strict";
const DASHA_SEQ=["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
const DASHA_YEARS={Ketu:7,Venus:20,Sun:6,Moon:10,Mars:7,Rahu:18,Jupiter:16,Saturn:19,Mercury:17};
const DAY=86400000, YEAR_MS=365.25*DAY;
const KENDRA_TRIKONA=[1,4,5,7,9,10];
const DUSTHANA=[6,8,12];
function addYears(d,y){return new Date(d.getTime()+y*YEAR_MS);}
/* ---------- Vimshottari dasha from the Moon's nakshatra ---------- */
function vimshottari(birth,moonSid){
 const nakIdx=Math.floor(moonSid/(40/3))%27;
 const frac=(moonSid%(40/3))/(40/3);
 const startLord=DASHA_SEQ[nakIdx%9];
 let idx=DASHA_SEQ.indexOf(startLord);
 const mds=[];
 let cursor=new Date(birth.getTime());
 let firstYears=DASHA_YEARS[startLord]*(1-frac);
 for(let i=0;i<14;i++){
  const lord=DASHA_SEQ[idx%9];
  const yrs=i===0?firstYears:DASHA_YEARS[lord];
  const end=addYears(cursor,yrs);
  mds.push({lord,start:new Date(cursor.getTime()),end,years:yrs});
  cursor=end; idx++;
  if(cursor.getTime()>birth.getTime()+55*YEAR_MS)break;
 }
 return mds;
}
function antardashas(md){
 const seq=[]; let idx=DASHA_SEQ.indexOf(md.lord);
 for(let i=0;i<9;i++)seq.push(DASHA_SEQ[(idx+i)%9]);
 const out=[]; let cursor=new Date(md.start.getTime());
 for(const ad of seq){
  const yrs=md.years*DASHA_YEARS[ad]/120;
  const end=addYears(cursor,yrs);
  out.push({md:md.lord,ad,start:new Date(cursor.getTime()),end});
  cursor=end;
 }
 return out;
}
function dashaAt(mds,date){
 for(const md of mds){
  if(date>=md.start&&date<md.end){
   for(const ad of antardashas(md))if(date>=ad.start&&date<ad.end)return {md:md.lord,ad:ad.ad,start:ad.start,end:ad.end};
   return {md:md.lord,ad:null,start:md.start,end:md.end};
  }
 }
 return null;
}
/* ---------- transit helpers (whole-sign aspects) ---------- */
function sidLon(body,date){return norm360(geoLon(body,date)-ayanamsa(date));}
function signOf(lon){return Math.floor(norm360(lon)/30);}
function aspectSigns(fromSign,offsets){return offsets.map(o=>(fromSign+o)%12);}
/* Does the transiting planet touch any sign in the group? Touch = the
   planet sits in a group sign, or aspects one (whole-sign aspects). */
function touchesGroup(planetSign,offsets,group){
 const touched=aspectSigns(planetSign,offsets);
 return group.some(g=>touched.indexOf(g)>=0);
}
const JUP_ASP=[0,4,6,8], SAT_ASP=[0,2,6,9], MARS_ASP=[0,3,6,7];
/* ---------- marriage factors from the chart ---------- */
function marriageFactors(ch){
 const lagna=ch.lagnaSign;
 const seventh=(lagna+6)%12;
 const lordOf=h=>LORDS[(lagna+h-1)%12];
 const pl={}; for(const p of ch.planets)pl[p.body]=p;
 const karaka=ch.gender==="Female"?"Jupiter":"Venus";
 /* D9 lagna: navamsaSign takes (sign index, degree within the sign).
    ch.ascSid is a longitude, not a sign index; passing it as the sign
    returned a float (e.g. 7.58) which broke every D9 house below.
    Unknown time: Moon is the lagna, so use the Moon's navamsa. */
 const ascSign=ch.unknown?Math.floor(ch.planets[1].sid/30):ch.ascSign;
 const ascDeg=ch.unknown?ch.planets[1].sid%30:ch.ascSid%30;
 const d9LagnaSign=navamsaSign(ascSign,ascDeg);
 /* Darakaraka: the lowest-degree planet among the seven grahas (Jaimini). */
 let dk=null, dkDeg=31;
 for(const b of ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"]){
  const d=pl[b].sid%30; if(d<dkDeg){dkDeg=d; dk=b;}
 }
 const inSeventh=ch.planets.filter(p=>p.house===7).map(p=>p.body);
 const aff=[];
 if(pl.Saturn.house===7)aff.push("saturn7th");
 const l7=pl[lordOf(7)];
 if(l7&&(DUSTHANA.indexOf(l7.house)>=0)&&(l7.debilitated||l7.dignity==="Enemy's sign"))aff.push("lord7weak");
 if(l7&&l7.debilitated)aff.push("lord7debil");
 const ve=pl.Venus;
 if(ve&&ve.debilitated&&DUSTHANA.indexOf(ve.house)>=0)aff.push("venusWeak");
 if(ve&&ve.combust&&DUSTHANA.indexOf(ve.house)>=0)aff.push("venusCombust");
 const d9SevLord=LORDS[(d9LagnaSign+6)%12];
 const d9Sev=pl[d9SevLord];
 if(d9Sev){
  const dg=dignityOf(d9SevLord,d9Sev.d9,vargaOf(d9Sev.sid,9).deg);
  if(dg.debilitated)aff.push("d9lord7debil");
 }
 let timingClass="normal";
 if(aff.indexOf("saturn7th")>=0)timingClass="delayed";
 else if(l7&&DUSTHANA.indexOf(l7.house)>=0)timingClass="late";
 else if(l7&&(l7.exalted||l7.dignity==="Own sign"))timingClass="early";
 return {
  lagna, seventh, lord7:lordOf(7), lord2:lordOf(2), lord11:lordOf(11),
  lord1:lordOf(1), lord5:lordOf(5), karaka, d9LagnaSign, d9SevLord,
  darakaraka:dk, inSeventh, aff, timingClass,
  group:[lagna,seventh,lordOf(1)==null?lagna:Math.floor(pl[lordOf(1)].sid/30),Math.floor(pl[lordOf(7)].sid/30),Math.floor(pl.Moon.sid/30)]
 };
}
/* D9 house of a planet, from the D9 lagna. */
function d9House(ch,f,body){
 const p=ch.planets.find(x=>x.body===body); if(!p)return null;
 return ((p.d9-f.d9LagnaSign+12)%12)+1;
}
function d9Deg(ch,body){
 const p=ch.planets.find(x=>x.body===body); if(!p)return 0;
 return vargaOf(p.sid,9).deg;
}
/* ---------- scoring one antardasha (method section 6) ---------- */
function scoreAD(ch,f,ad,nowMs){
 let dasha=0; const reasons=[];
 const mdLord=ad.md, adLord=ad.ad;
 if(adLord===f.lord7){dasha+=3; reasons.push("ad7lord");}
 if(mdLord===f.lord7){dasha+=2; reasons.push("md7lord");}
 if(adLord===f.karaka){dasha+=2; reasons.push("adKaraka");}
 if(f.inSeventh.indexOf(adLord)>=0){dasha+=2; reasons.push("adIn7th");}
 if(adLord===f.lord2||adLord===f.lord11||mdLord===f.lord2||mdLord===f.lord11){dasha+=1; reasons.push("ad2or11");}
 if(adLord===LORDS[f.d9LagnaSign]||adLord===f.darakaraka){dasha+=1; reasons.push("adD9orDk");}
 if(mdLord===f.lord1||mdLord===f.lord5||adLord===f.lord1||adLord===f.lord5){dasha+=1; reasons.push("ad1or5");}
 dasha=Math.min(6,dasha);
 /* Transit, sampled monthly over the antardasha span. The double
    transit counts ONLY when Jupiter and Saturn touch the group at the
    SAME sample month: counting them at different months made the
    double transit fire in nearly every antardasha (the group is five
    signs wide and an antardasha spans years), so it stopped
    discriminating between windows. K. N. Rao's rule is simultaneous
    influence. */
 let jupTouch=false, satTouch=false, dblTouch=false;
 const spanMs=ad.end.getTime()-ad.start.getTime();
 const months=Math.max(1,Math.min(48,Math.ceil(spanMs/(30*DAY))));
 for(let i=0;i<=months;i++){
  const d=new Date(ad.start.getTime()+spanMs*i/months);
  const j=touchesGroup(signOf(sidLon("Jupiter",d)),JUP_ASP,f.group);
  const s=touchesGroup(signOf(sidLon("Saturn",d)),SAT_ASP,f.group);
  if(j)jupTouch=true;
  if(s)satTouch=true;
  if(j&&s)dblTouch=true;
 }
 let transit=0;
 if(dblTouch){transit+=3; reasons.push("doubleTransit");}
 else if(jupTouch||satTouch){transit+=1; reasons.push("singleTransit");}
 /* Mars and karaka checks at the window centre. */
 const centre=new Date((ad.start.getTime()+ad.end.getTime())/2);
 const marsSign=signOf(sidLon("Mars",centre));
 if(touchesGroup(marsSign,MARS_ASP,[f.seventh,Math.floor(ch.planets.find(p=>p.body===f.lord7).sid/30)])){transit+=1; reasons.push("marsNear");}
 const jupSign=signOf(sidLon("Jupiter",centre));
 const karakaSign=Math.floor(ch.planets.find(p=>p.body===(ch.gender==="Female"?"Mars":"Venus")).sid/30);
 if(aspectSigns(jupSign,JUP_ASP).indexOf(karakaSign)>=0){transit+=1; reasons.push("jupKaraka");}
 transit=Math.min(4,transit);
 /* D9 confirmation. */
 let conf=0;
 const d9SevLord=f.d9SevLord;
 function d9Weak(body){
  const h=d9House(ch,f,body);
  const p=ch.planets.find(x=>x.body===body);
  const dg=dignityOf(body,p.d9,d9Deg(ch,body));
  return (dg.debilitated||DUSTHANA.indexOf(h)>=0)&&body!==d9SevLord;
 }
 function d9Strong(body){
  const h=d9House(ch,f,body);
  const p=ch.planets.find(x=>x.body===body);
  return KENDRA_TRIKONA.indexOf(h)>=0||p.varg;
 }
 const weakMd=d9Weak(mdLord), weakAd=d9Weak(adLord);
 if(weakMd||weakAd){conf=-1; reasons.push("d9weak");}
 else if((d9Strong(mdLord)&&d9Strong(adLord))||ch.planets.find(p=>p.body===mdLord).varg||ch.planets.find(p=>p.body===adLord).varg){conf=1; reasons.push("d9strong");}
 const total=dasha+transit+conf;
 return {md:mdLord,ad:adLord,start:ad.start,end:ad.end,dasha,transit,conf,total,reasons};
}
/* ---------- build the windows ----------
   refDate is "today" for the live site. Tests pass an earlier date so a
   historical marriage can be checked against the 18-45 range. Windows
   are single antardashas, never merged: merging mixed reasons from
   different antardashas into one window, which misstates the working. */
function computeMarriage(ch,refDate){
 if(!ch||!ch.birthDate)return null;
 const birth=ch.birthDate;
 const now=refDate||new Date();
 const f=marriageFactors(ch);
 const mds=vimshottari(birth,ch.planets[1].sid);
 const startRange=new Date(Math.max(addYears(birth,18).getTime(),now.getTime()));
 const endRange=addYears(birth,45);
 const scored=[];
 for(const md of mds){
  if(md.end<=startRange||md.start>=endRange)continue;
  for(const ad of antardashas(md)){
   if(ad.end<=startRange||ad.start>=endRange)continue;
   const s=scoreAD(ch,f,ad,now.getTime());
   /* Transit alone never creates a window (method section 1). */
   if(s.total>=3&&s.dasha>=2){
    if(s.start<startRange)s.start=new Date(startRange.getTime());
    scored.push(s);
   }
  }
 }
 scored.sort((a,b)=>b.total-a.total||a.start-b.start);
 /* No cap: the task is to list EVERY window the rules point to, strongest
    first. (An earlier max-3 cap hid real windows; for Soumoditya it hid
    two MODERATE windows.) */
 const windows=scored;
 const currentDasha=dashaAt(mds,now);
 return {factors:f,windows,currentDasha,promiseOk:f.aff.length<3,birth};
}
function gradeOf(total){return total>=8?"strong":total>=5?"moderate":"weak";}
function fmtMonthYear(d){
 try{return new Intl.DateTimeFormat(lang==="hi"?"hi-IN":lang==="bn"?"bn-IN":"en-IN",{month:"short",year:"numeric"}).format(d);}
 catch(e){return d.toLocaleDateString("en-IN",{month:"short",year:"numeric"});}
}
function ageAt(birth,d){return Math.floor((d.getTime()-birth.getTime())/YEAR_MS);}
/* ---------- render ---------- */
function renderMarriage(ch){
 const card=document.getElementById("marriageCard");
 const body=document.getElementById("marriageBody");
 if(!card||!body)return;
 if(!ch){card.style.display="none"; return;}
 card.style.display="block";
 if(ch.unknown){
  body.innerHTML='<p class="hint">'+t("marrUnknown")+'</p>'
   +'<p>'+t("marrPromiseLine").replace("{lord}",planetName(ch&&marriageFactors(ch).lord7)).replace("{sign}",signName(marriageFactors(ch).seventh))+'</p>';
  return;
 }
 if(!ch._marriage){try{ch._marriage=computeMarriage(ch);}catch(e){ch._marriage={error:String(e)};}}
 const m=ch._marriage;
 if(!m||m.error){
  body.innerHTML='<p class="hint">'+t("marrCalcFail")+'</p>';
  return;
 }
 const f=m.factors;
 let html='<p class="marr-note">'+t("marrHonest")+'</p>';
 html+='<p>'+t("marrPromiseLine").replace("{lord}",planetName(f.lord7)).replace("{sign}",signName(f.seventh))
  +' '+t("marrTiming_"+f.timingClass)
  +(f.aff.indexOf("saturn7th")>=0?' '+t("marrSaturnDelay"):"")
  +'</p>';
 if(m.currentDasha){
  html+='<p class="hint">'+t("marrNow").replace("{md}",planetName(m.currentDasha.md)).replace("{ad}",m.currentDasha.ad?planetName(m.currentDasha.ad):"")+'</p>';
 }
 if(!m.promiseOk){
  html+='<p><b>'+t("marrNoPromise")+'</b></p>';
 }else if(!m.windows.length){
  html+='<p><b>'+t("marrNoWindow")+'</b></p>';
 }else{
  html+='<div class="marr-list">';
  /* Build 2026-11-20b: the page promises time-based readings run in
     date order, so the windows are shown chronologically. The method
     still scores them strongest first (see computeMarriage); the
     strongest window keeps the "Strongest window" verdict, wherever
     it falls in the order. */
  const ordered=m.windows.slice().sort((a,b)=>a.start-b.start);
  let topWin=null;
  for(const w of m.windows){if(!topWin||w.total>topWin.total||(w.total===topWin.total&&w.start<topWin.start))topWin=w;}
  for(const w of ordered){
   const g=gradeOf(w.total);
   const verdict=g==="weak"?"marrVerdict_low":(w===topWin&&g==="strong")?"marrVerdict_top":"marrVerdict_mid";
   const reasons=w.reasons.map(r=>t("marrR_"+r)).filter(Boolean);
   /* Full factors (17 Nov 2026 rebuild): each window's "Why" fold
      also names the dasha lords and the 7th lord by exact degree,
      sign, nakshatra and lord, dignity, combustion orb, vargottama,
      house and D9 placement, so a window can be traced to its factors. */
   if(typeof fuPlanetLine==="function"){
    try{
     const fl=[fuPlanetLine(ch,w.md),fuPlanetLine(ch,w.ad),fuPlanetLine(ch,f.lord7)].filter(Boolean);
     if(fl.length)reasons.push(fl.join(" "));
    }catch(e){}
   }
   /* Marriage timeline tags (17 Nov 2026, at his order): every window
      carries its grade tag, Strong, Moderate or Weak, next to its date
      range, using the marrGrade strings in all three languages. Only
      the marriage timelines carry tags; the other predictions stay
      plain, with no badges. */
   html+='<div class="marr-win marr-'+g+'">'
    +'<div class="marr-head">'+(typeof predIcon==="function"?'<span class="marr-ic">'+predIcon("marrWin")+'</span>':'')+'<span class="marr-range">'+fmtMonthYear(w.start)+' – '+fmtMonthYear(w.end)+'</span><span class="marr-badge">'+t("marrGrade_"+g)+'</span></div>'
    +'<div class="marr-age">'+t("marrAge").replace("{a1}",ageAt(m.birth,w.start)).replace("{a2}",ageAt(m.birth,w.end))+'</div>'
    +'<div class="marr-dasha">'+t("marrDashaLine").replace("{md}",planetName(w.md)).replace("{ad}",planetName(w.ad))+'</div>'
    +'<div class="pred-text">'+t(verdict)+'</div>'
    +(reasons.length?'<details class="pred-why"><summary>'+t("predWhy")+'</summary><ul class="marr-reasons">'+reasons.map(r=>"<li>"+r+"</li>").join("")+'</ul></details>':'')
    +'</div>';
  }
  html+='</div>';
 }
 html+='<p class="hint">'+t("marrLimits")+'</p>';
 body.innerHTML=html;
}
