/* predict-full.js: the shared full-chart engine every prediction topic
   is built on (added 17 Nov 2026, Build 2026-11-17f).
   This is NOT a scoring shortcut. It is the classical astrologer's
   process, step by step, the way the texts themselves read a chart.
   Every topic is read in the same order an astrologer reads it:
     Step 1. Lagna and its lord: the ascendant sign, and the lagna
        lord's sign, house, dignity, aspects and conjunctions. A weak
        lagna lord weakens every house it touches (BPHS Ch. 11, 24).
     Step 2. The house: the sign on the house, the planets in it, and
        who aspects it (BPHS Ch. 11: the significations of the twelve
        houses; Ch. 32: graha drishti, Saturn 3rd/7th/10th, Mars
        4th/7th/8th, Jupiter 5th/7th/9th, all planets 7th).
     Step 3. The house lord: its sign, house, dignity by exact degree,
        combustion by exact orb, retrograde, vargottama, and closeness
        to a Bhava Chalit cusp (BPHS Ch. 24: the lord in the twelve
        houses).
     Step 4. The karaka: the natural significator of the house (BPHS
        Ch. 32, v. 34: Mars for the 3rd, Moon for the 4th, Jupiter for
        the 5th, Mars/Saturn for the 6th, Venus for the 7th, Saturn
        for the 8th, Jupiter and the Sun for the 9th, Mercury for the
        10th, Jupiter for the 11th, Saturn for the 12th; Jupiter for
        wealth, Venus for marriage). A house gives its results only
        when its karaka agrees with the house and its lord.
     Step 5. The divisional chart for that area of life: D3 for
        siblings, D4 for home and property, D2 for wealth, D7 for
        children, D9 for marriage, D10 for career, D12 for parents,
        D20 for worship, D24 for learning, D27 for strength and
        weakness, D30 for difficulties, D60 for the past life.
     Step 6. Navamsa confirmation (D9): every claim the birth chart
        makes is tested in the navamsa. A weak D1 placement confirmed
        strong in D9 stands; a strong D1 placement that collapses in
        D9 does not (Phaladeepika; Jataka Parijata).
     Step 7. Dasha sequence: Vimshottari Mahadasha and Antardasha
        (BPHS Ch. 46, 51). A yoga or a house promise gives its fruit
        mainly in the dasha of the planets that form it.
     Step 8. Transits: where the topic is time-based, Jupiter and
        Saturn must both touch the house, its lord or the karaka
        (the double-transit rule) before a window is named.
     Step 9. Yogas: the combinations that form (Dhana, Lakshmi,
        Gajakesari, Raja, Vipareeta), each checked for strength and
        affliction before it is counted.
     Step 10. Final weighing: the steps are weighed against each
        other. A strong step can cancel a weak one (a vargottama lord
        cancels its combustion; a strong navamsa cancels a weak birth
        placement), and an affliction can cancel a yoga (a yoga formed
        by an afflicted planet does not deliver). No topic is decided
        by any single step.
   The helpers below are the factor readers the steps use: exact
   degrees, dignity, combustion orb, nakshatra and its lord,
   vargottama, Chalit cusps, varga placements, aspects, conjunctions
   and the Moon chart. fuReadPlanet / fuReadHouse give one step's
   qualitative reading (favourable, unfavourable, or mixed) with the
   factors that made it. fuWeigh() does step 10: it applies the named
   cancellations, then weighs the favourable steps against the
   unfavourable ones. fuAdd() writes the steps, in order, into each
   answer's "Why" fold, so a wrong answer can be traced step by step.
   Loads AFTER app-16g.js and varga-16g.js (uses their globals:
   LORDS, SIGNS, NAK, FRIENDS, COMBUST, dignityOf, vargaOf, fmtDeg,
   planetName, signName, nakName, norm180, norm360). Loads BEFORE
   every predict-*.js module. Every function guards its inputs. */
"use strict";
/* Nakshatra lords, in order from Ashwini: Ketu, Venus, Sun, Moon,
   Mars, Rahu, Jupiter, Saturn, Mercury, repeating three times. */
const FU_NAK_LORDS=["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
const FU_KENDRA_TRIKONA=[1,4,5,7,9,10];
const FU_DUSTHANA=[6,8,12];
const FU_BENEFIC=["Jupiter","Venus","Moon","Mercury"];
const FU_MALEFIC=["Saturn","Mars","Rahu","Ketu"];
/* The astrologer's ten steps, in order, for the Why folds. */
const FU_STEP_NAMES=["Lagna and its lord","The house","The house lord","The karaka","The divisional chart","Navamsa confirmation","Dasha sequence","Transits","Yogas","Final weighing"];
function fuPl(ch,body){if(!ch||!ch.planets)return null;for(const p of ch.planets)if(p.body===body)return p;return null;}
function fuLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function fuHouseSign(ch,h){return (ch.lagnaSign+h-1)%12;}
function fuNakLord(nak){const i=NAK.indexOf(nak);return i<0?null:FU_NAK_LORDS[i%9];}
function fuSun(ch){return fuPl(ch,"Sun");}
/* Exact combustion: angular distance from the Sun, the planet's own
   limit, and whether it is inside half the limit (deep combustion). */
function fuCombustInfo(ch,p){
 const sun=fuSun(ch);
 if(!p||!sun||p.body==="Sun")return {ang:null,limit:null,deep:false,combust:false};
 let limit=COMBUST[p.body]; if(limit==null)return {ang:null,limit:null,deep:false,combust:false};
 if(p.body==="Mercury"&&p.retro)limit=12;
 if(p.body==="Venus"&&p.retro)limit=8;
 const ang=Math.abs(norm180(p.sid-sun.sid));
 return {ang,limit,deep:ang<limit/2,combust:ang<limit};
}
/* Distance in degrees from the nearest Bhava Chalit house cusp.
   Cusps sit at chalitRef-15+30k. Within 2 degrees is sandhi. */
function fuCuspDist(ch,p){
 if(!ch||p==null||ch.chalitRef==null)return {dist:null,near:false};
 let best=30;
 for(let k=0;k<12;k++){const cusp=norm360(ch.chalitRef-15+30*k);const d=Math.abs(norm180(p.sid-cusp));if(d<best)best=d;}
 return {dist:best,near:best<=2};
}
/* Dignity with the exact-degree detail: how close the planet sits to
   its deep exaltation / deep debilitation point inside the sign. */
function fuDignityDetail(p){
 const meta=PLANETS.find(x=>x.name===p.body);
 if(!meta)return {dignity:p.dignity,deepExalt:false,deepDebil:false};
 const exD=meta.exalt.d, deD=(exD+15)%30;
 return {dignity:p.dignity,
  deepExalt:p.exalted&&Math.abs(p.deg-exD)<=3,
  deepDebil:p.debilitated&&Math.abs(p.deg-deD)<=3};
}
/* The planet's sign, house and dignity in a divisional chart. */
function fuVargaPlace(ch,body,div){
 const p=fuPl(ch,body); if(!p)return null;
 const refLon=ch.unknown?fuPl(ch,"Moon").sid:ch.ascSid;
 const lag=vargaOf(refLon,div).sign;
 const v=vargaOf(p.sid,div);
 const dg=dignityOf(body,v.sign,v.deg);
 return {sign:v.sign,deg:v.deg,house:((v.sign-lag+12)%12)+1,dignity:dg.dignity,exalted:dg.exalted,debilitated:dg.debilitated};
}
function fuVargaLagna(ch,div){
 const refLon=ch.unknown?fuPl(ch,"Moon").sid:ch.ascSid;
 return vargaOf(refLon,div).sign;
}
/* Graha drishti offsets from the aspecting planet's sign (0 = the
   planet's own sign, i.e. conjunction / occupation). */
function fuAspOffsets(body){
 if(body==="Jupiter")return [0,4,6,8];
 if(body==="Saturn")return [0,2,6,9];
 if(body==="Mars")return [0,3,6,7];
 if(body==="Rahu"||body==="Ketu")return [0,4,6,8];
 return [0,6];
}
/* Who aspects (or sits in) a house, by sign. Returns [{body, kind}]
   where kind is "in" (occupant), "aspect" (graha drishti) or "conj"
   for a planet joined to the house lord. */
function fuAspectorsOfHouse(ch,h){
 const tgt=fuHouseSign(ch,h), out=[];
 for(const p of ch.planets){
  const offs=fuAspOffsets(p.body);
  for(const o of offs){
   if((p.sign+o)%12===tgt){out.push({body:p.body,kind:o===0?"in":"aspect",offset:o});break;}
  }
 }
 return out;
}
/* Planets aspecting or conjunct with a planet (same sign = conjunct). */
function fuAspectorsOfPlanet(ch,body){
 const p=fuPl(ch,body); if(!p)return [];
 const out=[];
 for(const q of ch.planets){
  if(q.body===body)continue;
  if(q.sign===p.sign){out.push({body:q.body,kind:"conjunct"});continue;}
  const offs=fuAspOffsets(q.body);
  for(const o of offs){if(o!==0&&(q.sign+o)%12===p.sign){out.push({body:q.body,kind:"aspect",offset:o});break;}}
 }
 return out;
}
function fuConjuncts(ch,body){
 const p=fuPl(ch,body); if(!p)return [];
 return ch.planets.filter(q=>q.body!==body&&q.sign===p.sign).map(q=>q.body);
}
function fuMoonHouse(ch,body){
 const p=fuPl(ch,body); if(!p)return null;
 return ((p.sign-ch.moonSign+12)%12)+1;
}
/* Neecha bhanga, the cancellation of debilitation (BPHS): a
   debilitated planet's fall is cancelled when the lord of the sign
   it falls in stands in a kendra from the lagna or from the Moon,
   or when the planet that is exalted in that sign stands in a
   kendra from the lagna or from the Moon. Checked BEFORE anything
   is called bad: a cancelled debilitation is not counted as a
   weakness. Returns {cancelled, by, line} or null. */
function fuNeechaBhanga(ch,body){
 const p=fuPl(ch,body); if(!p||!p.debilitated)return null;
 const meta=PLANETS.find(x=>x.name===body); if(!meta)return null;
 const debSign=(meta.exalt.s+6)%12;
 const signLord=LORDS[debSign];
 const lp=fuPl(ch,signLord);
 const kt=[1,4,7,10];
 function kendraFrom(q,ref){if(!q)return false;const h=((q.sign-ref+12)%12)+1;return kt.indexOf(h)>=0;}
 if(lp&&(kendraFrom(lp,ch.lagnaSign)||kendraFrom(lp,ch.moonSign)))
  return {cancelled:true,by:signLord,line:planetName(body)+" is debilitated in "+signName(debSign)+", but neecha bhanga cancels it: "+planetName(signLord)+", lord of "+signName(debSign)+", stands in a kendra from the lagna or the Moon."};
 const exPlanet=PLANETS.find(x=>x.exalt.s===debSign);
 if(exPlanet){
  const ep=fuPl(ch,exPlanet.name);
  if(ep&&(kendraFrom(ep,ch.lagnaSign)||kendraFrom(ep,ch.moonSign)))
   return {cancelled:true,by:exPlanet.name,line:planetName(body)+" is debilitated in "+signName(debSign)+", but neecha bhanga cancels it: "+planetName(exPlanet.name)+", exalted in "+signName(debSign)+", stands in a kendra from the lagna or the Moon."};
 }
 return null;
}
/* One step's reading of one planet: its dignity by exact degree,
   combustion by exact orb, retrograde (recorded, never counted),
   vargottama, nakshatra lord, house type and Chalit cusp distance.
   Returns {lean, notes}: lean +1 favourable, -1 unfavourable, 0
   mixed. This is one step's reading only, never the decision. */
function fuReadPlanet(p,ch){
 if(!p)return {lean:0,notes:[]};
 const notes=[]; let forN=0, agN=0;
 const dg=fuDignityDetail(p);
 if(p.exalted){forN++;notes.push("exalted"+(dg.deepExalt?" (deep, near the exaltation point)":""));}
 else if(p.debilitated){
  let nb=null;
  if(ch){try{nb=fuNeechaBhanga(ch,p.body);}catch(e){}}
  if(nb&&nb.cancelled)notes.push("debilitated, but neecha bhanga cancels it ("+nb.by+" in a kendra)");
  else{agN++;notes.push("debilitated"+(dg.deepDebil?" (deep)":""));}
 }
 else if(p.dignity==="Own sign"||p.dignity==="Moolatrikona"){forN++;notes.push(p.dignity.toLowerCase());}
 else if(p.dignity==="Friend's sign"){forN++;notes.push("friend's sign");}
 else if(p.dignity==="Enemy's sign"){agN++;notes.push("enemy's sign");}
 if(p.varg){forN++;notes.push("vargottama");}
 if(FU_KENDRA_TRIKONA.indexOf(p.house)>=0){forN++;notes.push("in a kendra or trikona ("+p.house+"th house)");}
 else if(FU_DUSTHANA.indexOf(p.house)>=0){agN++;notes.push("in a dusthana ("+p.house+"th house)");}
 const ci=ch?fuCombustInfo(ch,p):{combust:p.combust,deep:false,ang:null,limit:null};
 if(ci.combust){agN++;notes.push(ci.deep?"deeply combust ("+ci.ang.toFixed(1)+"° from the Sun, limit "+ci.limit+"°)":"combust ("+ci.ang.toFixed(1)+"° from the Sun, limit "+ci.limit+"°)");}
 if(p.deg<1||p.deg>29){agN++;notes.push(p.deg<1?"just entered "+signName(p.sign)+" ("+p.deg.toFixed(2)+"°)":"about to leave "+signName(p.sign)+" ("+p.deg.toFixed(2)+"°)");}
 const nl=fuNakLord(p.nak);
 if(nl===p.body){forN++;notes.push("in "+p.nak+", its own nakshatra");}
 else if(nl&&FRIENDS[p.body]){
  if(FRIENDS[p.body].f.indexOf(nl)>=0){forN++;notes.push("in "+p.nak+", ruled by friend "+nl);}
  else if(FRIENDS[p.body].e.indexOf(nl)>=0){agN++;notes.push("in "+p.nak+", ruled by enemy "+nl);}
 }
 /* The navamsa placement is read by fuReadHouse's varga loop and by
    the navamsa step (Step 6), not here: counting it here as well
    would count the same D9 fact twice. */
 if(ch){
  const cd=fuCuspDist(ch,p);
  if(cd.near){agN++;notes.push("within "+cd.dist.toFixed(1)+"° of a Bhava Chalit cusp (sandhi)");}
 }
 if(p.retro)notes.push("retrograde");
 const lean=forN-agN>=2?1:(agN-forN>=2?-1:0);
 return {lean,notes,forN,againstN:agN};
}
/* One step's reading of a house: its lord's reading, the planets in
   it, who aspects it, the Chalit confirmation and the Moon chart.
   divs: varga divisions whose lord placement is also read. */
function fuReadHouse(ch,h,divs){
 const lord=fuLordOf(ch,h), lp=fuPl(ch,lord);
 const lr=fuReadPlanet(lp,ch);
 let forN=lr.forN, agN=lr.againstN;
 const notes=["lord "+lord+" reads "+(lr.lean>0?"favourable":lr.lean<0?"unfavourable":"mixed")+" ("+lr.notes.join(", ")+")"];
 for(const p of ch.planets){
  if(p.house!==h)continue;
  if(FU_BENEFIC.indexOf(p.body)>=0){forN++;notes.push(p.body+" sits in the house (benefic)");}
  else if(FU_MALEFIC.indexOf(p.body)>=0||p.body==="Sun"){agN++;notes.push(p.body+" sits in the house (malefic)");}
 }
 for(const a of fuAspectorsOfHouse(ch,h)){
  if(a.kind!=="aspect")continue;
  if(FU_BENEFIC.indexOf(a.body)>=0){forN++;notes.push(a.body+" aspects the house (benefic)");}
  else if(FU_MALEFIC.indexOf(a.body)>=0){agN++;notes.push(a.body+" aspects the house (malefic)");}
 }
 if(lp&&lp.chalitHouse!=null&&lp.chalitHouse!==lp.house){
  if(FU_DUSTHANA.indexOf(lp.chalitHouse)>=0&&FU_DUSTHANA.indexOf(lp.house)<0){agN++;notes.push("lord moves to the "+lp.chalitHouse+"th house in Bhava Chalit");}
  else if(FU_KENDRA_TRIKONA.indexOf(lp.chalitHouse)>=0&&FU_DUSTHANA.indexOf(lp.house)>=0){forN++;notes.push("lord moves out of a dusthana in Bhava Chalit");}
 }
 const mh=fuMoonHouse(ch,lord);
 if(mh!=null){
  if(FU_KENDRA_TRIKONA.indexOf(mh)>=0){forN++;notes.push("lord in a kendra or trikona from the Moon");}
  else if(FU_DUSTHANA.indexOf(mh)>=0){agN++;notes.push("lord in a dusthana from the Moon");}
 }
 for(const div of (divs||[])){
  const vp=fuVargaPlace(ch,lord,div);
  if(!vp)continue;
  if(vp.exalted||vp.dignity==="Own sign"||vp.dignity==="Moolatrikona"){forN++;notes.push("lord strong in D"+div);}
  else if(vp.debilitated){agN++;notes.push("lord debilitated in D"+div);}
  else if(vp.dignity==="Enemy's sign"){agN++;notes.push("lord in an enemy sign in D"+div);}
  if(FU_KENDRA_TRIKONA.indexOf(vp.house)>=0){forN++;notes.push("lord in a kendra or trikona in D"+div);}
  else if(FU_DUSTHANA.indexOf(vp.house)>=0){agN++;notes.push("lord in a dusthana in D"+div);}
 }
 const lean=forN-agN>=2?1:(agN-forN>=2?-1:0);
 return {lean,notes,lord,forN,againstN:agN};
}
/* A step in the astrologer's process: {name, lean, note, cancels,
   weight}. name is one of FU_STEP_NAMES (or a step name with its
   detail, e.g. "Navamsa confirmation: Venus in the 5th of D9").
   lean is +1 favourable, -1 unfavourable, 0 mixed. cancels names
   another step whose adverse lean this step removes: a classical
   cancellation, such as neecha bhanga cancelling a debilitation,
   or a strong divisional chart cancelling a weak birth placement.
   A cancelling step is not counted a second time as a favourable
   step of its own: it acted by removing the adverse step, and
   counting it again would count the same fact twice. weight is the
   classical strength of the combination (an exchange of lords
   weighs more than a single placement); it defaults to 1. */
function fuStep(name,lean,note,cancels,weight){
 return {name,lean,note:note||"",cancels:cancels||null,weight:(weight==null?1:weight)};
}
/* Step 10, the final weighing. Applies the named cancellations
   first: a step that cancels another removes that step's adverse
   lean from the count and is recorded, and the cancelling step is
   not counted again as a favourable step of its own. Then the
   favourable steps are weighed against the unfavourable ones,
   each by its weight. outcome is "favourable" when the favourable
   steps outweigh the unfavourable by three or more, "unfavourable"
   when the unfavourable outweigh by three or more, and "mixed"
   otherwise. When the factors pull both ways the summary says so
   plainly and names which side wins. A topic's answer follows its
   outcome; a trouble question reads the outcome in reverse
   (favourable means little trouble), or grades on the trouble that
   remains after cancellations. Returns {outcome, forN, againstN,
   cancelled:[notes], summary}. */
function fuWeigh(steps){
 const list=(steps||[]).slice();
 const cancelled=[];
 for(const s of list){
  if(!s.cancels)continue;
  for(const t of list){
   if(t!==s&&t.name===s.cancels&&t.lean<0){t.lean=0;s.counted=false;cancelled.push(t.note||t.name);}
  }
 }
 let forN=0, agN=0;
 for(const s of list){
  if(s.counted===false)continue;
  const w=(s.weight==null?1:s.weight);
  if(s.lean>0)forN+=w;else if(s.lean<0)agN+=w;
 }
 const net=forN-agN;
 const outcome=net>=3?"favourable":(net<=-3?"unfavourable":"mixed");
 let summary="Weighing: "+forN+" favourable step"+(forN===1?"":"s")+", "+agN+" unfavourable step"+(agN===1?"":"s");
 if(cancelled.length)summary+="; cancelled by a stronger step: "+cancelled.join("; ");
 if(outcome==="mixed")summary+=forN>agN?"; factors pull both ways, and the favourable side wins by "+(forN-agN)+".":agN>forN?"; factors pull both ways, and the unfavourable side wins by "+(agN-forN)+".":"; factors pull both ways, and neither side wins outright.";
 summary+=" The reading is "+outcome+".";
 return {outcome,forN,againstN:agN,net,cancelled,summary};
}
function fuLeanWord(lean){return lean>0?"favourable":(lean<0?"unfavourable":"mixed");}
/* One Why line for a planet: degree, sign, nakshatra and its lord,
   dignity, combustion orb, retrograde, vargottama, house, Chalit house
   and cusp distance, and its D9 placement. */
function fuPlanetLine(ch,body){
 const p=fuPl(ch,body); if(!p)return null;
 const ci=fuCombustInfo(ch,p), cd=fuCuspDist(ch,p), d9=fuVargaPlace(ch,body,9);
 const bits=[planetName(body)+" "+fmtDeg(p.sid)+" "+signName(p.sign),
  p.nak+" ("+fuNakLord(p.nak)+")",
  p.dignity.toLowerCase()+(p.exalted&&fuDignityDetail(p).deepExalt?" (deep)":"")+(p.debilitated&&fuDignityDetail(p).deepDebil?" (deep)":"")];
 if(ci.combust)bits.push((ci.deep?"deeply combust, ":"combust, ")+ci.ang.toFixed(1)+"° from the Sun (limit "+ci.limit+"°)");
 if(p.retro)bits.push("retrograde");
 if(p.varg)bits.push("vargottama");
 if(p.debilitated){try{const nb=fuNeechaBhanga(ch,p.body);if(nb&&nb.cancelled)bits.push("neecha bhanga cancels the debilitation ("+nb.by+" in a kendra)");}catch(e){}}
 bits.push("in the "+p.house+"th house");
 if(p.chalitHouse!==p.house)bits.push("Chalit "+p.chalitHouse+"th house");
 if(cd.near)bits.push(cd.dist.toFixed(1)+"° from a Chalit cusp");
 if(d9)bits.push("D9 "+signName(d9.sign)+", "+d9.house+"th house, "+d9.dignity.toLowerCase());
 return bits.join(", ")+".";
}
/* One Why line for a house: its sign and lord (with the lord's degree,
   sign, dignity and house), occupants, aspectors, and the Moon-chart
   house of its lord. */
function fuHouseLine(ch,h){
 const sign=fuHouseSign(ch,h), lord=fuLordOf(ch,h), lp=fuPl(ch,lord);
 const occ=ch.planets.filter(p=>p.house===h).map(p=>planetName(p.body));
 const asp=fuAspectorsOfHouse(ch,h).filter(a=>a.kind==="aspect").map(a=>planetName(a.body));
 const bits=["The "+h+"th house is "+signName(sign)+", lord "+planetName(lord)];
 if(lp)bits[0]+=" "+fmtDeg(lp.sid)+" "+signName(lp.sign)+", "+lp.dignity.toLowerCase()+", in the "+lp.house+"th house";
 if(occ.length)bits.push("planets in it: "+occ.join(", "));
 if(asp.length)bits.push("aspected by: "+asp.join(", "));
 const mh=fuMoonHouse(ch,lord);
 if(mh!=null)bits.push("from the Moon, the lord sits in the "+mh+"th house");
 return bits.join("; ")+".";
}
/* One Why line for a planet's placements in a list of vargas. */
function fuVargaLine(ch,body,divs){
 const p=fuPl(ch,body); if(!p)return null;
 const bits=[];
 for(const div of divs){
  const vp=fuVargaPlace(ch,body,div);
  if(vp)bits.push("D"+div+" "+signName(vp.sign)+" ("+vp.house+"th, "+vp.dignity.toLowerCase()+")");
 }
 return bits.length?planetName(body)+" in the vargas: "+bits.join(", ")+".":null;
}
/* Append the steps, in the astrologer's order, to every item's Why
   list. Two call forms:
   Old form: fuAdd(ch, items, bodies, houses, divs) where bodies are
   the key planets, houses the key houses, divs the vargas that apply.
   New form: fuAdd(ch, items, {houses, karakas, vargas:[{div,body}],
   dasha, transit, yogas:[lines], weigh}) for the full ten steps.
   Step 1 is always the lagna and its lord; step 6 is always the
   navamsa confirmation of the karaka. A step is written only when
   its facts exist for the chart. */
function fuAdd(ch,items,a,b,c){
 if(!ch||!items||!items.length)return items;
 let houses=[], karakas=[], vargas=[], dasha=null, transit=null, yogas=[], weigh=null;
 if(a&&typeof a==="object"&&!Array.isArray(a)){
  houses=a.houses||[]; karakas=a.karakas||[];
  vargas=a.vargas||[];
  if(a.divs&&a.divs.length&&karakas.length){for(const dv of a.divs)for(const k of karakas)vargas.push({div:dv,body:k});}
  dasha=a.dasha||null; transit=a.transit||null; yogas=a.yogas||[]; weigh=a.weigh||null;
 }else{
  karakas=a||[]; houses=b||[]; const divs=c||[9];
  for(const dv of divs)for(const k of karakas)vargas.push({div:dv,body:k});
 }
 const lines=[];
 const lagLord=fuLordOf(ch,1), ll=fuPlanetLine(ch,lagLord);
 if(ll)lines.push("Step 1. Lagna and its lord: "+ll);
 for(const h of houses)lines.push("Step 2. The house: "+fuHouseLine(ch,h));
 const seenLords={};
 for(const h of houses){
  const lord=fuLordOf(ch,h);
  if(seenLords[lord])continue; seenLords[lord]=1;
  const l=fuPlanetLine(ch,lord);
  if(l)lines.push("Step 3. The house lord: "+l);
 }
 for(const k of karakas){
  if(k===lagLord||houses.some(h=>fuLordOf(ch,h)===k))continue;
  const l=fuPlanetLine(ch,k);
  if(l)lines.push("Step 4. The karaka: "+l);
 }
 for(const v of vargas){
  const l=fuVargaLine(ch,v.body,[v.div]);
  if(l)lines.push("Step 5. The divisional chart: "+l);
 }
 for(const k of karakas){
  const vp=fuVargaPlace(ch,k,9);
  if(vp)lines.push("Step 6. Navamsa confirmation: "+planetName(k)+" in D9 is "+signName(vp.sign)+", "+vp.house+"th house from the D9 lagna "+signName(fuVargaLagna(ch,9))+", "+vp.dignity.toLowerCase()+".");
 }
 if(dasha)lines.push("Step 7. Dasha sequence: "+dasha);
 if(transit)lines.push("Step 8. Transits: "+transit);
 for(const y of yogas)lines.push("Step 9. Yogas: "+y);
 if(weigh)lines.push("Step 10. Final weighing: "+weigh);
 if(!lines.length)return items;
 for(const it of items){if(it.reasons)it.reasons=it.reasons.concat(lines);}
 return items;
}
/* Gajakesari yoga, checked properly: Jupiter in a kendra from the
   Moon, with strength and affliction weighed (a weak or afflicted
   Jupiter, or an afflicted Moon, gives a weak yoga, not a strong one). */
function fuGajakesari(ch){
 const ju=fuPl(ch,"Jupiter"), mo=fuPl(ch,"Moon");
 if(!ju||!mo)return null;
 const fromMoon=((ju.sign-mo.sign+12)%12)+1;
 if(FU_KENDRA_TRIKONA.indexOf(fromMoon)<0)return null;
 const jr=fuReadPlanet(ju,ch), mr=fuReadPlanet(mo,ch);
 const weak=jr.lean<=0||mr.lean<=0;
 const ord={1:"1st",2:"2nd",3:"3rd",4:"4th",5:"5th",7:"7th",9:"9th",10:"10th"}[fromMoon]||(fromMoon+"th");
 return {present:true,fromMoon,weak,
  line:"Gajakesari yoga: Jupiter sits in the "+ord+" house from the Moon"+(weak?", but Jupiter reads "+fuLeanWord(jr.lean)+" and the Moon reads "+fuLeanWord(mr.lean)+", so the yoga is weak":", and both planets read favourably, so the yoga holds, moderately")+"."};
}
