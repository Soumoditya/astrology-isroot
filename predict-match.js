/* Build 2026-11-17h: saved charts, compare two charts, Kundli Milan (36 guna),
   and share chart as a link. Every value is computed from the site's own maths.
   Milan tables follow the Drik Panchang tables as documented in
   methods/match-milan.md; Vashya, Yoni and Gana tables vary slightly between
   lineages, so the exact table used is recorded there. */
window.PSTR_match={en:{matchTitle:"Match and compare",savedTitle:"Saved charts",savedHint:"Save this chart, then switch between family members' charts.",saveBtn:"Save this chart",saveNamePh:"Name, for example Mother",savedEmpty:"No saved charts yet.",loadBtn:"Open",deleteBtn:"Delete",partnerTitle:"Second person",partnerHint:"Enter the other person's birth details to match or compare.",dobPh:"Birth date, DD-MM-YYYY",tobPh:"Birth time, HH:MM",pobPh:"Town, State, Country",findPlaceBtn:"Find place",milanBtn:"Match, 36 guna",compareBtn:"Compare charts",copyLink:"Copy chart link",copied:"Copied",linkHint:"Anyone with the link opens this exact chart.",milanTotal:"Total",verdictWeak:"Weak match",verdictAcceptable:"Acceptable match",verdictGood:"Very good match",verdictExcellent:"Excellent match",nadiDosha:"Nadi dosha",bhakootDosha:"Bhakoot dosha",noDosha:"No Nadi or Bhakoot dosha.",mangalBoth:"Both are Manglik, so the dosha balances.",mangalOne:"One is Manglik and the other is not.",mangalNone:"Neither is Manglik.",compareTitle:"Charts side by side",synergyTitle:"How the charts meet",fillErr:"Fill the second person's birth details first.",placeErr:"Place not found. Check the spelling.",sameGenderNote:"Both are the same gender, so the directional kootas use your chart as the first side.",savedOk:"Saved.",youLabel:"You",otherLabel:"Other person",lagnaRow:"Lagna",moonRow:"Moon sign",nakRow:"Moon nakshatra",seventhRow:"7th house",venusRow:"Venus",dashaRow:"Current dasha",moonMeet:"The two Moons sit in the same sign.",moonFriend:"The two Moon signs are friendly to each other.",moonStrain:"The two Moon signs sit in a straining distance from each other.",lagnaFriend:"The two lagna lords are friends.",lagnaFoe:"The two lagna lords are enemies.",lagnaNeutral:"The two lagna lords are neutral to each other.",moonSeventh:"One Moon sits in the 7th house from the other Moon.",dashaFriend:"Both are running dashas whose lords are friends.",dashaFoe:"Both are running dashas whose lords are enemies.",milanNote:"18 or more is traditionally acceptable, 25 to 32 very good, above 32 exceptional. The score reads only the two Moons, not the 7th house, Venus, Navamsa or dashas."},
hi:{matchTitle:"मिलान और तुलना",savedTitle:"सहेजी कुंडलियाँ",savedHint:"इस कुंडली को सहेजें, फिर परिवार के सदस्यों की कुंडलियों के बीच जाएँ।",saveBtn:"यह कुंडली सहेजें",saveNamePh:"नाम, जैसे माँ",savedEmpty:"अभी कोई सहेजी कुंडली नहीं है।",loadBtn:"खोलें",deleteBtn:"हटाएँ",partnerTitle:"दूसरा व्यक्ति",partnerHint:"मिलान या तुलना के लिए दूसरे व्यक्ति का जन्म विवरण भरें।",dobPh:"जन्म तिथि, DD-MM-YYYY",tobPh:"जन्म समय, HH:MM",pobPh:"शहर, राज्य, देश",findPlaceBtn:"स्थान खोजें",milanBtn:"मिलान, 36 गुण",compareBtn:"कुंडलियाँ तुलना करें",copyLink:"कुंडली लिंक कॉपी करें",copied:"कॉपी हो गया",linkHint:"लिंक वाला कोई भी यही कुंडली खोलेगा।",milanTotal:"कुल",verdictWeak:"कमज़ोर मिलान",verdictAcceptable:"स्वीकार्य मिलान",verdictGood:"बहुत अच्छा मिलान",verdictExcellent:"उत्तम मिलान",nadiDosha:"नाड़ी दोष",bhakootDosha:"भकूट दोष",noDosha:"कोई नाड़ी या भकूट दोष नहीं।",mangalBoth:"दोनों मांगलिक हैं, इसलिए दोष संतुलित है।",mangalOne:"एक मांगलिक है, दूसरा नहीं।",mangalNone:"कोई भी मांगलिक नहीं है।",compareTitle:"दोनों कुंडलियाँ साथ",synergyTitle:"कुंडलियाँ कैसे मिलती हैं",fillErr:"पहले दूसरे व्यक्ति का जन्म विवरण भरें।",placeErr:"स्थान नहीं मिला। वर्तनी जाँचें।",sameGenderNote:"दोनों एक ही लिंग के हैं, इसलिए दिशात्मक कूटों में आपकी कुंडली पहली मानी गई है।",savedOk:"सहेजा गया।",youLabel:"आप",otherLabel:"दूसरा व्यक्ति",lagnaRow:"लग्न",moonRow:"चंद्र राशि",nakRow:"चंद्र नक्षत्र",seventhRow:"7वाँ भाव",venusRow:"शुक्र",dashaRow:"वर्तमान दशा",moonMeet:"दोनों चंद्र एक ही राशि में हैं।",moonFriend:"दोनों चंद्र राशियाँ एक दूसरे के लिए मित्र हैं।",moonStrain:"दोनों चंद्र राशियाँ एक दूसरे से कठिन दूरी पर हैं।",lagnaFriend:"दोनों लग्न स्वामी मित्र हैं।",lagnaFoe:"दोनों लग्न स्वामी शत्रु हैं।",lagnaNeutral:"दोनों लग्न स्वामी एक दूसरे के प्रति तटस्थ हैं।",moonSeventh:"एक चंद्र दूसरे चंद्र से 7वें भाव में है।",dashaFriend:"दोनों की दशाओं के स्वामी मित्र हैं।",dashaFoe:"दोनों की दशाओं के स्वामी शत्रु हैं।",milanNote:"18 या अधिक पारंपरिक रूप से स्वीकार्य है, 25 से 32 बहुत अच्छा, 32 से ऊपर असाधारण। यह अंक केवल दोनों चंद्रों को पढ़ता है, 7वें भाव, शुक्र, नवांश या दशाओं को नहीं।"},
bn:{matchTitle:"মিলান ও তুলনা",savedTitle:"সংরক্ষিত কুণ্ডলী",savedHint:"এই কুণ্ডলীটি সংরক্ষণ করুন, তারপর পরিবারের সদস্যদের কুণ্ডলীর মধ্যে যান।",saveBtn:"এই কুণ্ডলী সংরক্ষণ করুন",saveNamePh:"নাম, যেমন মা",savedEmpty:"এখনও কোনো সংরক্ষিত কুণ্ডলী নেই।",loadBtn:"খুলুন",deleteBtn:"মুছুন",partnerTitle:"দ্বিতীয় ব্যক্তি",partnerHint:"মিলান বা তুলনা করতে অন্য ব্যক্তির জন্ম বিবরণ লিখুন।",dobPh:"জন্ম তারিখ, DD-MM-YYYY",tobPh:"জন্ম সময়, HH:MM",pobPh:"শহর, রাজ্য, দেশ",findPlaceBtn:"স্থান খুঁজুন",milanBtn:"মিলান, ৩৬ গুণ",compareBtn:"কুণ্ডলী তুলনা করুন",copyLink:"কুণ্ডলী লিংক কপি করুন",copied:"কপি হয়েছে",linkHint:"লিংক যার কাছে আছে সে এই কুণ্ডলীটিই খুলবে।",milanTotal:"মোট",verdictWeak:"দুর্বল মিলান",verdictAcceptable:"গ্রহণযোগ্য মিলান",verdictGood:"খুব ভালো মিলান",verdictExcellent:"চমৎকার মিলান",nadiDosha:"নাড়ী দোষ",bhakootDosha:"ভকূট দোষ",noDosha:"কোনো নাড়ী বা ভকূট দোষ নেই।",mangalBoth:"দুজনেই মাঙ্গলিক, তাই দোষ ভারসাম্যপূর্ণ।",mangalOne:"একজন মাঙ্গলিক, অন্যজন নয়।",mangalNone:"কেউই মাঙ্গলিক নয়।",compareTitle:"দুটি কুণ্ডলী পাশাপাশি",synergyTitle:"কুণ্ডলী কীভাবে মেলে",fillErr:"আগে দ্বিতীয় ব্যক্তির জন্ম বিবরণ লিখুন।",placeErr:"স্থান পাওয়া যায়নি। বানান দেখুন।",sameGenderNote:"দুজনেই একই লিঙ্গের, তাই দিকনির্দেশক কূটগুলিতে আপনার কুণ্ডলী প্রথম ধরা হয়েছে।",savedOk:"সংরক্ষিত।",youLabel:"আপনি",otherLabel:"অন্য ব্যক্তি",lagnaRow:"লগ্ন",moonRow:"চন্দ্র রাশি",nakRow:"চন্দ্র নক্ষত্র",seventhRow:"৭ম ভাব",venusRow:"শুক্র",dashaRow:"বর্তমান দশা",moonMeet:"দুটি চন্দ্র একই রাশিতে আছে।",moonFriend:"দুটি চন্দ্র রাশি একে অপরের মিত্র।",moonStrain:"দুটি চন্দ্র রাশি একে অপরের থেকে কঠিন দূরত্বে আছে।",lagnaFriend:"দুটি লগ্ন স্বামী মিত্র।",lagnaFoe:"দুটি লগ্ন স্বামী শত্রু।",lagnaNeutral:"দুটি লগ্ন স্বামী একে অপরের প্রতি নিরপেক্ষ।",moonSeventh:"একটি চন্দ্র অন্য চন্দ্র থেকে ৭ম ভাবে আছে।",dashaFriend:"দুজনের দশার স্বামীরা মিত্র।",dashaFoe:"দুজনের দশার স্বামীরা শত্রু।",milanNote:"১৮ বা তার বেশি ঐতিহ্যগতভাবে গ্রহণযোগ্য, ২৫ থেকে ৩২ খুব ভালো, ৩২-এর উপরে ব্যতিক্রমী। এই স্কোর শুধু দুটি চন্দ্রকেই পড়ে, ৭ম ভাব, শুক্র, নবাংশ বা দশাকে নয়।"}};
function maT(k){var d=window.PSTR_match[lang]||window.PSTR_match.en;return d[k]!=null?d[k]:window.PSTR_match.en[k];}
var MA_KOOTA={en:["Varna","Vashya","Tara","Yoni","Graha Maitri","Gana","Bhakoot","Nadi"],hi:["वर्ण","वश्य","तारा","योनि","ग्रह मैत्री","गण","भकूट","नाड़ी"],bn:["বর্ণ","বশ্য","তারা","যোনি","গ্রহ মৈত্রী","গণ","ভকূট","নাড়ী"]};
function maKoota(i){return (MA_KOOTA[lang]||MA_KOOTA.en)[i];}
var MA_YONI_L={Horse:{en:"Horse",hi:"घोड़ा",bn:"ঘোড়া"},Elephant:{en:"Elephant",hi:"हाथी",bn:"হাতি"},Goat:{en:"Goat",hi:"बकरा",bn:"ছাগল"},Serpent:{en:"Serpent",hi:"साँप",bn:"সাপ"},Dog:{en:"Dog",hi:"कुत्ता",bn:"কুকুর"},Cat:{en:"Cat",hi:"बिल्ली",bn:"বিড়াল"},Rat:{en:"Rat",hi:"चूहा",bn:"ইঁদুর"},Cow:{en:"Cow",hi:"गाय",bn:"গরু"},Buffalo:{en:"Buffalo",hi:"भैंस",bn:"মহিষ"},Tiger:{en:"Tiger",hi:"बाघ",bn:"বাঘ"},Deer:{en:"Deer",hi:"हिरण",bn:"হরিণ"},Monkey:{en:"Monkey",hi:"बंदर",bn:"বানর"},Mongoose:{en:"Mongoose",hi:"नेवला",bn:"বেজি"},Lion:{en:"Lion",hi:"शेर",bn:"সিংহ"}};
function maYoniName(a){return (MA_YONI_L[a]||{en:a})[lang]||a;}
var MA_GANA_L={Deva:{en:"Deva",hi:"देव",bn:"দেব"},Manushya:{en:"Manushya",hi:"मनुष्य",bn:"মানুষ্য"},Rakshasa:{en:"Rakshasa",hi:"राक्षस",bn:"রাক্ষস"}};
function maGanaName(g){return (MA_GANA_L[g]||{en:g})[lang]||g;}
var MA_NADI_L={Adi:{en:"Adi",hi:"आदि",bn:"আদি"},Madhya:{en:"Madhya",hi:"मध्य",bn:"মধ্য"},Antya:{en:"Antya",hi:"अंत्य",bn:"অন্ত্য"}};
function maNadiName(n){return (MA_NADI_L[n]||{en:n})[lang]||n;}
/* Nakshatra tables, by NAK index 0-26 (Ashwini to Revati). */
var MA_YONI=["Horse","Elephant","Goat","Serpent","Serpent","Dog","Cat","Goat","Cat","Rat","Rat","Cow","Buffalo","Tiger","Buffalo","Tiger","Deer","Deer","Dog","Monkey","Mongoose","Monkey","Lion","Horse","Lion","Cow","Elephant"];
var MA_GANA=["Deva","Manushya","Rakshasa","Manushya","Deva","Manushya","Deva","Deva","Rakshasa","Rakshasa","Manushya","Manushya","Deva","Rakshasa","Deva","Rakshasa","Deva","Rakshasa","Rakshasa","Manushya","Manushya","Deva","Rakshasa","Rakshasa","Manushya","Manushya","Deva"];
var MA_NADI=["Adi","Madhya","Antya","Antya","Madhya","Adi","Adi","Madhya","Antya","Antya","Madhya","Adi","Adi","Madhya","Antya","Antya","Madhya","Adi","Adi","Madhya","Antya","Antya","Madhya","Adi","Adi","Madhya","Antya"];
var MA_YONI_ENEMY=[["Horse","Buffalo"],["Elephant","Lion"],["Goat","Monkey"],["Serpent","Mongoose"],["Dog","Deer"],["Cat","Rat"],["Cow","Tiger"]];
function maYoniEnemy(a,b){return MA_YONI_ENEMY.some(function(p){return (p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a);});}
/* Varna rank by Moon sign: water 4, fire 3, earth 2, air 1. */
function maVarnaRank(s){if(s===3||s===7||s===11)return 4;if(s===0||s===4||s===8)return 3;if(s===1||s===5||s===9)return 2;return 1;}
/* Vashya class by Moon sign; Sagittarius and Capricorn split at 15 degrees of the Moon. */
function maVashyaClass(sign,moonDeg){if(sign===8)return moonDeg<15?"Manava":"Chatushpada";if(sign===9)return moonDeg<15?"Chatushpada":"Jalachara";if(sign===0||sign===1)return "Chatushpada";if(sign===2||sign===5||sign===6||sign===10)return "Manava";if(sign===3||sign===11)return "Jalachara";if(sign===4)return "Vanachara";return "Keeta";}
var MA_VASHYA_CTRL={Manava:["Manava","Jalachara"],Chatushpada:["Chatushpada","Vanachara"],Jalachara:["Jalachara"],Vanachara:["Vanachara","Chatushpada"],Keeta:["Keeta"]};
/* Natural friendship and enmity (BPHS). */
var MA_FRIENDS={Sun:["Moon","Mars","Jupiter"],Moon:["Sun","Mercury"],Mars:["Sun","Moon","Jupiter"],Mercury:["Sun","Venus"],Jupiter:["Sun","Moon","Mars"],Venus:["Mercury","Saturn"],Saturn:["Mercury","Venus"]};
var MA_ENEMIES={Sun:["Venus","Saturn"],Moon:[],Mars:["Mercury"],Mercury:["Moon"],Jupiter:["Mercury","Venus"],Venus:["Sun","Moon"],Saturn:["Sun","Moon","Mars"]};
function maRel(a,b){if(a===b)return "same";if((MA_FRIENDS[a]||[]).indexOf(b)>=0)return "friend";if((MA_ENEMIES[a]||[]).indexOf(b)>=0)return "enemy";return "neutral";}
function maMaitri(a,b){var r1=maRel(a,b),r2=maRel(b,a);if(r1==="same"||r2==="same")return 5;if(r1==="friend"&&r2==="friend")return 5;if((r1==="friend"&&r2==="neutral")||(r1==="neutral"&&r2==="friend"))return 4;if(r1==="neutral"&&r2==="neutral")return 3;if((r1==="friend"&&r2==="enemy")||(r1==="enemy"&&r2==="friend"))return 1;if((r1==="neutral"&&r2==="enemy")||(r1==="enemy"&&r2==="neutral"))return 0.5;return 0;}
function maMangal(ch){var mars=fuPl(ch,"Mars");var bad=[1,2,4,7,8,12];var fromLagna=bad.indexOf(mars.house)>=0;var moonHouse=((mars.sign-ch.moonSign+12)%12)+1;var fromMoon=bad.indexOf(moonHouse)>=0;var venus=fuPl(ch,"Venus");var venHouse=((mars.sign-venus.sign+12)%12)+1;var fromVenus=bad.indexOf(venHouse)>=0;return {any:fromLagna||fromMoon||fromVenus,lagna:fromLagna,moon:fromMoon,venus:fromVenus};}
function milanScore(chA,chB){
 var mA=chA.planets[1],mB=chB.planets[1];
 var nakA=NAK.indexOf(mA.nak),nakB=NAK.indexOf(mB.nak);
 var groomMale=chA.gender!=="Female"&&chB.gender!=="Male";
 var groomIsA=groomMale||(chA.gender===chB.gender);
 var gNak=groomIsA?nakA:nakB,bNak=groomIsA?nakB:nakA;
 var gSign=groomIsA?chA.moonSign:chB.moonSign,bSign=groomIsA?chB.moonSign:chA.moonSign;
 var gMoon=groomIsA?mA:mB,bMoon=groomIsA?mB:mA;
 var rows=[];
 var varna=maVarnaRank(gSign)>=maVarnaRank(bSign)?1:0;
 rows.push({k:0,max:1,got:varna,detail:signName(gSign)+" vs "+signName(bSign)});
 var gClass=maVashyaClass(gSign,gMoon.deg),bClass=maVashyaClass(bSign,bMoon.deg);
 var vashya=(MA_VASHYA_CTRL[gClass]||[]).indexOf(bClass)>=0?2:((MA_VASHYA_CTRL[bClass]||[]).indexOf(gClass)>=0?1:0);
 rows.push({k:1,max:2,got:vashya,detail:gClass+" vs "+bClass});
 function taraFav(from,to){var count=((to-from+27)%27)+1;var rem=count%9;return rem!==3&&rem!==5&&rem!==7;}
 var t1=taraFav(bNak,gNak),t2=taraFav(gNak,bNak);
 var tara=(t1?1.5:0)+(t2?1.5:0);
 rows.push({k:2,max:3,got:tara,detail:nakName(mA.nak)+" vs "+nakName(mB.nak)});
 var yA=MA_YONI[nakA],yB=MA_YONI[nakB];
 var yoni=yA===yB?4:(maYoniEnemy(yA,yB)?0:2);
 rows.push({k:3,max:4,got:yoni,detail:maYoniName(yA)+" vs "+maYoniName(yB)});
 var lA=LORDS[chA.moonSign],lB=LORDS[chB.moonSign];
 var maitri=maMaitri(lA,lB);
 rows.push({k:4,max:5,got:maitri,detail:planetName(lA)+" vs "+planetName(lB)});
 var gGana=MA_GANA[gNak],bGana=MA_GANA[bNak];
 var gana=gGana===bGana?6:(gGana==="Deva"&&bGana==="Manushya"?5:(gGana==="Manushya"&&bGana==="Deva"?6:(gGana==="Deva"&&bGana==="Rakshasa"?1:(gGana==="Manushya"&&bGana==="Rakshasa"?0:(gGana==="Rakshasa"&&bGana==="Deva"?0:1)))));
 rows.push({k:5,max:6,got:gana,detail:maGanaName(gGana)+" vs "+maGanaName(bGana)});
 var dist=((bSign-gSign+12)%12)+1;
 var bhakoot=(dist===2||dist===5||dist===6||dist===8||dist===9||dist===12)?0:7;
 rows.push({k:6,max:7,got:bhakoot,detail:signName(gSign)+" vs "+signName(bSign)});
 var nadi=MA_NADI[nakA]===MA_NADI[nakB]?0:8;
 rows.push({k:7,max:8,got:nadi,detail:maNadiName(MA_NADI[nakA])+" vs "+maNadiName(MA_NADI[nakB])});
 var total=rows.reduce(function(s,r){return s+r.got;},0);
 var verdict=total>=33?"excellent":total>=25?"good":total>=18?"acceptable":"weak";
 return {rows:rows,total:total,verdict:verdict,nadiDosha:nadi===0,bhakootDosha:bhakoot===0,sameGender:chA.gender===chB.gender,mangalA:maMangal(chA),mangalB:maMangal(chB)};
}
function maDashaNow(ch){try{var vt=vimshottari(ch.birthDate,ch.planets[1].sid);var cur=dashaAt(vt,new Date());return cur?planetName(cur.md)+(cur.ad?" / "+planetName(cur.ad):""):"-";}catch(e){return "-";}}
function compareCharts(chA,chB){
 var rows=[
  {label:maT("lagnaRow"),a:signName(chA.lagnaSign)+" "+fmtDeg(chA.ascSid),b:signName(chB.lagnaSign)+" "+fmtDeg(chB.ascSid)},
  {label:maT("moonRow"),a:signName(chA.moonSign),b:signName(chB.moonSign)},
  {label:maT("nakRow"),a:nakName(chA.planets[1].nak),b:nakName(chB.planets[1].nak)},
  {label:maT("seventhRow"),a:signName((chA.lagnaSign+6)%12)+" ("+planetName(fuLordOf(chA,7))+")",b:signName((chB.lagnaSign+6)%12)+" ("+planetName(fuLordOf(chB,7))+")"},
  {label:maT("venusRow"),a:signName(fuPl(chA,"Venus").sign)+" "+fmtDeg(fuPl(chA,"Venus").sid),b:signName(fuPl(chB,"Venus").sign)+" "+fmtDeg(fuPl(chB,"Venus").sid)},
  {label:maT("dashaRow"),a:maDashaNow(chA),b:maDashaNow(chB)}];
 var lines=[];
 var md=((chB.moonSign-chA.moonSign+12)%12)+1;
 if(md===1)lines.push(maT("moonMeet"));
 else if(md===3||md===4||md===5||md===7||md===9||md===10||md===11)lines.push(maT("moonFriend"));
 else lines.push(maT("moonStrain"));
 var lRel=maRel(LORDS[chA.lagnaSign],LORDS[chB.lagnaSign]);
 lines.push(lRel==="friend"||lRel==="same"?maT("lagnaFriend"):lRel==="enemy"?maT("lagnaFoe"):maT("lagnaNeutral"));
 var seventhFromA=((chB.moonSign-chA.moonSign+12)%12)+1;
 var seventhFromB=((chA.moonSign-chB.moonSign+12)%12)+1;
 if(seventhFromA===7||seventhFromB===7)lines.push(maT("moonSeventh"));
 try{var vtA=vimshottari(chA.birthDate,chA.planets[1].sid),vtB=vimshottari(chB.birthDate,chB.planets[1].sid);
 var dA=dashaAt(vtA,new Date()),dB=dashaAt(vtB,new Date());
 if(dA&&dB){var r=maRel(dA.md,dB.md);if(r==="friend"||r==="same")lines.push(maT("dashaFriend"));else if(r==="enemy")lines.push(maT("dashaFoe"));}}catch(e){}
 return {rows:rows,lines:lines};
}

/* ---------- second person: cast a chart from the partner form ---------- */
function castPartnerChart(){
 var dob=parseDateText(document.getElementById("pDob2").value);
 var unknown=document.getElementById("pUnknown2").checked;
 var tob=unknown?"12:00":parseTimeText(document.getElementById("pTob2").value);
 var lat=parseFloat(document.getElementById("pLat2").value),lon=parseFloat(document.getElementById("pLon2").value);
 var off=parseFloat(document.getElementById("pTz2").value);
 var g=document.getElementById("pGender2").value;
 if(!dob||(!unknown&&!tob)||isNaN(lat)||isNaN(lon)||isNaN(off)||!g)return null;
 var parts=dob.split("-").map(Number),tm=tob.split(":").map(Number);
 var utcMs=Date.UTC(parts[0],parts[1]-1,parts[2],tm[0],tm[1])-off*3600000;
 var utcDate=new Date(utcMs);
 var chart;
 try{chart=computeChart({utcDate:utcDate,lat:lat,lon:lon,unknown:unknown});}catch(e){return null;}
 chart.gender=g;chart.birthDate=utcDate;chart.dob=dob;chart.tob=unknown?"unknown":tob;
 chart.place=document.getElementById("pPob2").value.trim();chart.lat=lat;chart.lon=lon;chart.tzoff=off;
 return chart;
}
async function geocodePartner(){
 var q=document.getElementById("pPob2").value.trim();
 var err=document.getElementById("partnerErr");
 if(!q){err.textContent=maT("fillErr");return;}
 err.textContent="";
 try{
  var r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}});
  var j=await r.json();
  if(!j||!j.length){err.textContent=maT("placeErr");return;}
  var lat=parseFloat(j[0].lat),lon=parseFloat(j[0].lon);
  document.getElementById("pLat2").value=lat.toFixed(4);
  document.getElementById("pLon2").value=lon.toFixed(4);
  var tr=await fetch("https://timeapi.io/api/timezone/coordinate?latitude="+lat+"&longitude="+lon);
  var tj=await tr.json();
  if(tj&&tj.timeZone){document.getElementById("pTz2").value=(tj.currentUtcOffset&&tj.currentUtcOffset.seconds!=null?tj.currentUtcOffset.seconds/3600:(tj.utcOffset||5.5));}
 }catch(e){err.textContent=maT("placeErr");}
}
function renderMilanResult(){
 var box=document.getElementById("milanResult");
 if(!current){box.innerHTML="";return;}
 var other=castPartnerChart();
 if(!other){box.innerHTML='<p class="hint">'+maT("fillErr")+'</p>';return;}
 var m=milanScore(current,other);
 var verdictTxt=m.verdict==="excellent"?maT("verdictExcellent"):m.verdict==="good"?maT("verdictGood"):m.verdict==="acceptable"?maT("verdictAcceptable"):maT("verdictWeak");
 var html='<div class="pred-sec"><h3>'+maT("milanTotal")+' '+m.total+' / 36, '+verdictTxt+'</h3>';
 html+=m.rows.map(function(r){return '<div class="pred-item"><div class="pred-head"><span class="pred-label">'+maKoota(r.k)+'</span><span class="pred-label" style="font-weight:700">'+r.got+' / '+r.max+'</span></div><div class="pred-text">'+r.detail+'</div></div>';}).join("");
 var flags=[];
 if(m.nadiDosha)flags.push(maT("nadiDosha"));
 if(m.bhakootDosha)flags.push(maT("bhakootDosha"));
 html+='<div class="pred-item"><div class="pred-text">'+(flags.length?flags.join(", "):maT("noDosha"))+'</div></div>';
 var mangal=m.mangalA.any&&m.mangalB.any?maT("mangalBoth"):(!m.mangalA.any&&!m.mangalB.any)?maT("mangalNone"):maT("mangalOne");
 html+='<div class="pred-item"><div class="pred-text">'+mangal+'</div></div>';
 if(m.sameGender)html+='<p class="hint">'+maT("sameGenderNote")+'</p>';
 html+='<p class="hint">'+maT("milanNote")+'</p></div>';
 box.innerHTML=html;
}
function renderCompareResult(){
 var box=document.getElementById("compareResult");
 if(!current){box.innerHTML="";return;}
 var other=castPartnerChart();
 if(!other){box.innerHTML='<p class="hint">'+maT("fillErr")+'</p>';return;}
 var c=compareCharts(current,other);
 var html='<div class="pred-sec"><h3>'+maT("compareTitle")+'</h3><div class="twrap"><table class="compare-table"><thead><tr><th></th><th>'+maT("youLabel")+'</th><th>'+maT("otherLabel")+'</th></tr></thead><tbody>';
 html+=c.rows.map(function(r){return "<tr><td><b>"+r.label+"</b></td><td>"+r.a+"</td><td>"+r.b+"</td></tr>";}).join("");
 html+='</tbody></table></div><h3 style="margin-top:14px">'+maT("synergyTitle")+'</h3>';
 html+=c.lines.map(function(l){return '<div class="pred-item"><div class="pred-text">'+l+'</div></div>';}).join("");
 html+='</div>';
 box.innerHTML=html;
}
/* ---------- saved charts ---------- */
function loadSaved(){try{return JSON.parse(localStorage.getItem("kundli-saved-v1")||"[]");}catch(e){return [];}}
function storeSaved(list){try{localStorage.setItem("kundli-saved-v1",JSON.stringify(list));}catch(e){}}
function renderSavedList(){
 var el=document.getElementById("savedList");if(!el)return;
 var list=loadSaved();
 if(!list.length){el.innerHTML='<p class="hint">'+maT("savedEmpty")+'</p>';return;}
 el.innerHTML=list.map(function(s,i){return '<div class="any-row" style="align-items:center"><span style="flex:1 1 120px;font-weight:700">'+s.name+'</span><span style="font-size:13px;opacity:.75">'+s.place+' &middot; '+s.dob+'</span><button type="button" data-load="'+i+'">'+maT("loadBtn")+'</button><button type="button" data-del="'+i+'">'+maT("deleteBtn")+'</button></div>';}).join("");
}
function saveCurrentChart(){
 if(!current)return;
 var name=(document.getElementById("saveName").value||"").trim()||current.place||current.dob;
 var list=loadSaved();
 list.push({name:name,dob:current.dob,tob:current.tob,place:current.place,lat:current.lat,lon:current.lon,tzoff:current.tzoff,gender:current.gender,unknown:!!current.unknown});
 storeSaved(list);
 document.getElementById("saveName").value="";
 renderSavedList();
 var ok=document.getElementById("saveOk");if(ok){ok.textContent=maT("savedOk");setTimeout(function(){ok.textContent="";},2000);}
}
function loadSavedChart(i){
 var s=loadSaved()[i];if(!s)return;
 setDob(s.dob);
 document.getElementById("unknown").checked=!!s.unknown;onUnknownChange();
 setTob(s.unknown?"12:00":(s.tob||"12:00"));
 document.getElementById("pob").value=s.place||"";
 document.getElementById("lat").value=s.lat;document.getElementById("lon").value=s.lon;
 document.getElementById("tzname").value="";document.getElementById("tzoff").value=s.tzoff;
 var radios=document.querySelectorAll('input[name="gender"]');
 radios.forEach(function(r){r.checked=(r.value===s.gender);});
 createChart();
 showScreen("chart");
}
/* ---------- share chart as a link ---------- */
function buildShareURL(ch){
 /* The link always opens the Chart page (the site root), even when it
    is copied from another page, so the shared chart casts there. */
 var u=location.origin+"/#dob="+encodeURIComponent(ch.dob||"")+"&lat="+ch.lat+"&lon="+ch.lon+"&tz="+ch.tzoff+"&g="+encodeURIComponent(ch.gender||"");
 if(ch.unknown)u+="&u=1";else u+="&tob="+encodeURIComponent(ch.tob||"");
 if(ch.place)u+="&p="+encodeURIComponent(ch.place);
 return u;
}
function applyShareLink(){
 try{
  var q=new URLSearchParams((location.hash||"").replace(/^#/,""));
  if(!q.get("dob"))return;
  var dob=q.get("dob");
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dob))return;
  setDob(dob);
  var unknown=q.get("u")==="1";
  document.getElementById("unknown").checked=unknown;onUnknownChange();
  setTob(unknown?"12:00":(q.get("tob")||"12:00"));
  if(q.get("p"))document.getElementById("pob").value=q.get("p");
  if(q.get("lat"))document.getElementById("lat").value=q.get("lat");
  if(q.get("lon"))document.getElementById("lon").value=q.get("lon");
  if(q.get("tz"))document.getElementById("tzoff").value=q.get("tz");
  document.getElementById("tzname").value="";
  var g=q.get("g");
  if(g){document.querySelectorAll('input[name="gender"]').forEach(function(r){r.checked=(r.value===g);});}
 }catch(e){}
}
function copyChartLink(){
 if(!current)return;
 var url=buildShareURL(current);
 var btn=document.getElementById("copyLinkBtn");
 function done(){if(btn){var sp=btn.querySelector("span");var old=sp?sp.textContent:btn.textContent;if(sp)sp.textContent=maT("copied");else btn.textContent=maT("copied");setTimeout(function(){if(sp)sp.textContent=old;else btn.textContent=old;},2000);}}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(function(){fallbackCopy(url);done();});}
 else{fallbackCopy(url);done();}
}
function fallbackCopy(text){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}document.body.removeChild(ta);}
/* ---------- wiring ---------- */
function renderMatchBoxes(ch){
 var card=document.getElementById("matchCard");if(!card)return;
 card.style.display=ch?"block":"none";
 renderSavedList();
}
(function initMatch(){
 var sb=document.getElementById("saveChartBtn");if(sb)sb.addEventListener("click",saveCurrentChart);
 var sl=document.getElementById("savedList");
 if(sl)sl.addEventListener("click",function(e){var t=e.target;if(t.dataset&&t.dataset.load!=null)loadSavedChart(+t.dataset.load);if(t.dataset&&t.dataset.del!=null){var list=loadSaved();list.splice(+t.dataset.del,1);storeSaved(list);renderSavedList();}});
 var fp=document.getElementById("pFind2");if(fp)fp.addEventListener("click",geocodePartner);
 var mb=document.getElementById("milanBtn");if(mb)mb.addEventListener("click",renderMilanResult);
 var cb=document.getElementById("compareBtn");if(cb)cb.addEventListener("click",renderCompareResult);
 var cl=document.getElementById("copyLinkBtn");if(cl)cl.addEventListener("click",copyChartLink);
})();
