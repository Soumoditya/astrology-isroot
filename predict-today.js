/* predict-today.js: the Today screen (Build 2026-11-17h).
   Six parts, all computed from the site's own engine (Astronomy
   Engine plus Lahiri ayanamsa) for today at the user's birth place:
   1. Panchang for today (tithi, nakshatra, yoga, karana, sunrise,
      sunset, Rahu Kalam, Abhijit Muhurta).
   2. Daily horoscope from today's transit chart.
   3. Muhurta finder: an interactive purpose select plus Find button,
      scoring each hour 06:00 to 21:00.
   4. Auspicious dates calendar: the next 365 days scanned at local
      noon, best days first.
   5. Next 4 eclipses, with the sign and the houses from the natal
      lagna and the natal Moon.
   6. Retrograde calendar for the next 12 months.
   Defines window.PSTR_today and a global renderToday(ch) that builds
   HTML into #todayBody. No dasha is read anywhere here: a transit
   chart has no dasha. Item reasons are English sentences, like the
   existing yoga section. No em dashes anywhere in this file. */
"use strict";
/* ---------- string tables ---------- */
window.PSTR_today={en:{
 panchTitle:"Panchang for today",
 dailyTitle:"Daily horoscope",
 muhTitle:"Find a good time today",
 auspTitle:"Auspicious dates ahead",
 eclTitle:"Eclipses ahead",
 retroTitle:"Retrograde planets ahead",
 labTithi:"Tithi",labNak:"Nakshatra",labYoga:"Yoga",labKarana:"Karana",
 labSunrise:"Sunrise",labSunset:"Sunset",labRahu:"Rahu Kalam",labAbhijit:"Abhijit Muhurta",
 pakshaShukla:"Shukla Paksha",pakshaKrishna:"Krishna Paksha",
 purnima:"Purnima",amavasya:"Amavasya",
 tithiNames:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima"],
 yogaNames:["Vishkambha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyana","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],
 karanaNames:["Bava","Balava","Kaulava","Taitila","Garaja","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],
 panchTithiT:"{tithi}, {paksha}",panchNakT:"{nak}",panchYogaT:"{yoga}",panchKaranaT:"{karana}",
 panchTimeT:"{time}",panchSpanT:"{start} to {end}",
 labOverall:"Overall day",labWork:"Work",labMind:"Mind and heart",labCaution:"Caution",
 dayOverallGood:"A good day. The Moon is in {moonSign}, the {hL} house from your lagna and the {hM} house from your Moon, in {nak} nakshatra, on {tithi} tithi.",
 dayOverallMixed:"A mixed day. The Moon is in {moonSign}, the {hL} house from your lagna and the {hM} house from your Moon, in {nak} nakshatra, on {tithi} tithi.",
 dayOverallHard:"A heavy day. The Moon is in {moonSign}, the {hL} house from your lagna and the {hM} house from your Moon, in {nak} nakshatra, on {tithi} tithi. Keep the day light and avoid starting anything big.",
 dayWorkGood:"Work goes well today. The Sun is in {sunSign} and Mercury is in {mercSign}, both in favourable houses from your Moon.",
 dayWorkMixed:"Work is mixed today. The Sun is in {sunSign} and Mercury is in {mercSign}; one of them is in a favourable house from your Moon, the other is not.",
 dayWorkHard:"Work needs care today. The Sun is in {sunSign} and Mercury is in {mercSign}, neither in a favourable house from your Moon.",
 dayMindGood:"Mind and heart go well today. The Moon is in {moonSign} and Venus is in {venSign}, both in favourable houses from your Moon.",
 dayMindMixed:"Mind and heart are mixed today. The Moon is in {moonSign} and Venus is in {venSign}; one is in a favourable house from your Moon, the other is not.",
 dayMindHard:"Mind and heart need care today. The Moon is in {moonSign} and Venus is in {venSign}, neither in a favourable house from your Moon.",
 dayCautionSome:"Take care today: {planets}. Slow down, avoid arguments, and do not rush decisions.",
 dayCautionNone:"No special caution today. Saturn and Mars are both placed quietly.",
 muhHint:"Pick a purpose, then see the best times today.",
 purMarriage:"Marriage",purTravel:"Travel",purNewWork:"New work",purBuying:"Buying",
 muhFind:"Find",muhBest:"Best windows today",muhScoreT:"Score {score}.",muhNone:"No good window was found today.",
 auspHint:"Days when the tithi is 2, 3, 5, 7, 10, 11 or 13 of either paksha and the Moon is in Rohini, Mrigashira, Pushya, Hasta, Shravana, Revati, Uttara Phalguni, Anuradha or Swati. Best first; the number in brackets is the score.",
 auspNone:"No auspicious day was found in the next 365 days.",
 eclLunar:"Lunar eclipse",eclSolar:"Solar eclipse",
 kindTotal:"Total",kindPartial:"Partial",kindPenumbral:"Penumbral",kindAnnular:"Annular",
 eclT:"{type}, {kind}, in {sign}.",
 eclHouseT:"It falls in the {hL} house from your lagna and the {hM} house from your Moon.",
 eclMatter:"An eclipse in the 1st, 7th, 8th or 12th house from the Moon is said to matter more.",
 eclLight:"From the Moon its effect is said to be light.",
 retroNone:"No retrograde period in the next 12 months.",
 retroPeriodT:"{start} to {end} in {sign}.",
 retroNowT:"{start} to {end} in {sign}, in progress now.",
 retroOpenT:"{start} onwards in {sign}, still retrograde when the 12 months end.",
 retroRahuLabel:"Rahu and Ketu",
 retroRahuText:"Rahu and Ketu are always retrograde, so they are not listed separately."
},hi:{
 panchTitle:"आज का पंचांग",
 dailyTitle:"आज का राशिफल",
 muhTitle:"आज का शुभ मुहूर्त",
 auspTitle:"आने वाले शुभ दिन",
 eclTitle:"आने वाले ग्रहण",
 retroTitle:"वक्री ग्रह",
 labTithi:"तिथि",labNak:"नक्षत्र",labYoga:"योग",labKarana:"करण",
 labSunrise:"सूर्योदय",labSunset:"सूर्यास्त",labRahu:"राहु काल",labAbhijit:"अभिजित मुहूर्त",
 pakshaShukla:"शुक्ल पक्ष",pakshaKrishna:"कृष्ण पक्ष",
 purnima:"पूर्णिमा",amavasya:"अमावस्या",
 tithiNames:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा"],
 yogaNames:["विष्कम्भ","प्रीति","आयुष्मान्","सौभाग्य","शोभन","अतिगण्ड","सुकर्म","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतिपात","वरीयान्","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"],
 karanaNames:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पाद","नाग","किंस्तुघ्न"],
 panchTithiT:"{tithi}, {paksha}",panchNakT:"{nak}",panchYogaT:"{yoga}",panchKaranaT:"{karana}",
 panchTimeT:"{time}",panchSpanT:"{start} से {end} तक",
 labOverall:"आज का दिन",labWork:"काम",labMind:"मन और हृदय",labCaution:"सावधानी",
 dayOverallGood:"अच्छा दिन है। चंद्र {moonSign} में है, लग्न से {hL} भाव और चंद्र से {hM} भाव में, {nak} नक्षत्र में, {tithi} तिथि पर।",
 dayOverallMixed:"मिला-जुला दिन है। चंद्र {moonSign} में है, लग्न से {hL} भाव और चंद्र से {hM} भाव में, {nak} नक्षत्र में, {tithi} तिथि पर।",
 dayOverallHard:"भारी दिन है। चंद्र {moonSign} में है, लग्न से {hL} भाव और चंद्र से {hM} भाव में, {nak} नक्षत्र में, {tithi} तिथि पर। दिन हल्का रखें और कोई बड़ा काम शुरू न करें।",
 dayWorkGood:"काम के लिए आज अच्छा दिन है। सूर्य {sunSign} में है और बुध {mercSign} में है, दोनों चंद्र से शुभ भावों में हैं।",
 dayWorkMixed:"काम में आज मिला-जुला फल है। सूर्य {sunSign} में है और बुध {mercSign} में है; एक चंद्र से शुभ भाव में है, दूसरा नहीं।",
 dayWorkHard:"काम में आज सावधानी चाहिए। सूर्य {sunSign} में है और बुध {mercSign} में है, कोई भी चंद्र से शुभ भाव में नहीं है।",
 dayMindGood:"मन और हृदय के लिए आज अच्छा दिन है। चंद्र {moonSign} में है और शुक्र {venSign} में है, दोनों चंद्र से शुभ भावों में हैं।",
 dayMindMixed:"मन और हृदय में आज मिला-जुला फल है। चंद्र {moonSign} में है और शुक्र {venSign} में है; एक शुभ भाव में है, दूसरा नहीं।",
 dayMindHard:"मन और हृदय में आज सावधानी चाहिए। चंद्र {moonSign} में है और शुक्र {venSign} में है, कोई भी चंद्र से शुभ भाव में नहीं है।",
 dayCautionSome:"आज सावधानी रखें: {planets}। धीरे चलें, झगड़े से बचें और जल्दबाज़ी में फैसला न लें।",
 dayCautionNone:"आज कोई खास सावधानी नहीं है। शनि और मंगल दोनों शांत बैठे हैं।",
 muhHint:"काम चुनें, फिर आज का सबसे अच्छा समय देखें।",
 purMarriage:"विवाह",purTravel:"यात्रा",purNewWork:"नया काम",purBuying:"खरीदारी",
 muhFind:"खोजें",muhBest:"आज के सबसे अच्छे समय",muhScoreT:"अंक {score}।",muhNone:"आज कोई अच्छा समय नहीं मिला।",
 auspHint:"वे दिन जब तिथि किसी भी पक्ष की 2, 3, 5, 7, 10, 11 या 13 हो और चंद्र रोहिणी, मृगशिरा, पुष्य, हस्त, श्रवण, रेवती, उत्तरा फाल्गुनी, अनुराधा या स्वाति में हो। पहले सबसे अच्छे; कोष्ठक में अंक है।",
 auspNone:"अगले 365 दिनों में कोई शुभ दिन नहीं मिला।",
 eclLunar:"चंद्र ग्रहण",eclSolar:"सूर्य ग्रहण",
 kindTotal:"पूर्ण",kindPartial:"आंशिक",kindPenumbral:"उपच्छाया",kindAnnular:"वलयाकार",
 eclT:"{type}, {kind}, {sign} राशि में।",
 eclHouseT:"यह लग्न से {hL} भाव और चंद्र से {hM} भाव में पड़ता है।",
 eclMatter:"चंद्र से 1, 7, 8 या 12 वें भाव में ग्रहण का असर अधिक माना जाता है।",
 eclLight:"चंद्र से इसका असर हल्का माना जाता है।",
 retroNone:"अगले 12 महीनों में कोई वक्री अवधि नहीं है।",
 retroPeriodT:"{start} से {end} तक, {sign} में।",
 retroNowT:"{start} से {end} तक, {sign} में, अभी चल रही है।",
 retroOpenT:"{start} से आगे, {sign} में, 12 महीने पूरे होने पर भी वक्री है।",
 retroRahuLabel:"राहु और केतु",
 retroRahuText:"राहु और केतु हमेशा वक्री रहते हैं, इसलिए उनकी अलग सूची नहीं बनाई जाती।"
},bn:{
 panchTitle:"আজকের পঞ্জিকা",
 dailyTitle:"আজকের রাশিফল",
 muhTitle:"আজকের শুভ মুহূর্ত",
 auspTitle:"আগামী শুভ দিনগুলি",
 eclTitle:"আগামী গ্রহণগুলি",
 retroTitle:"বক্রী গ্রহগুলি",
 labTithi:"তিথি",labNak:"নক্ষত্র",labYoga:"যোগ",labKarana:"করণ",
 labSunrise:"সূর্যোদয়",labSunset:"সূর্যাস্ত",labRahu:"রাহু কাল",labAbhijit:"অভিজিৎ মুহূর্ত",
 pakshaShukla:"শুক্ল পক্ষ",pakshaKrishna:"কৃষ্ণ পক্ষ",
 purnima:"পূর্ণিমা",amavasya:"অমাবস্যা",
 tithiNames:["প্রতিপদা","দ্বিতীয়া","তৃতীয়া","চতুর্থী","পঞ্চমী","ষষ্ঠী","সপ্তমী","অষ্টমী","নবমী","দশমী","একাদশী","দ্বাদশী","ত্রয়োদশী","চতুর্দশী","পূর্ণিমা"],
 yogaNames:["বিষ্কম্ভ","প্রীতি","আয়ুষ্মান","সৌভাগ্য","শোভন","অতিগণ্ড","সুকর্ম","ধৃতি","শূল","গণ্ড","বৃদ্ধি","ধ্রুব","ব্যাঘাত","হর্ষণ","বজ্র","সিদ্ধি","ব্যতিপাত","বরীয়ান","পরিঘ","শিব","সিদ্ধ","সাধ্য","শুভ","শুক্ল","ব্রহ্ম","ইন্দ্র","বৈধৃতি"],
 karanaNames:["বব","বালব","কৌলব","তৈতিল","গরজ","বণিজ","বিষ্টি","শকুনি","চতুষ্পাদ","নাগ","কিংস্তুঘ্ন"],
 panchTithiT:"{tithi}, {paksha}",panchNakT:"{nak}",panchYogaT:"{yoga}",panchKaranaT:"{karana}",
 panchTimeT:"{time}",panchSpanT:"{start} থেকে {end}",
 labOverall:"আজকের দিন",labWork:"কাজ",labMind:"মন ও হৃদয়",labCaution:"সাবধানতা",
 dayOverallGood:"ভালো দিন। চন্দ্র {moonSign}-এ আছে, লগ্ন থেকে {hL} ভাবে এবং চন্দ্র থেকে {hM} ভাবে, {nak} নক্ষত্রে, {tithi} তিথিতে।",
 dayOverallMixed:"মিশ্র দিন। চন্দ্র {moonSign}-এ আছে, লগ্ন থেকে {hL} ভাবে এবং চন্দ্র থেকে {hM} ভাবে, {nak} নক্ষত্রে, {tithi} তিথিতে।",
 dayOverallHard:"ভারী দিন। চন্দ্র {moonSign}-এ আছে, লগ্ন থেকে {hL} ভাবে এবং চন্দ্র থেকে {hM} ভাবে, {nak} নক্ষত্রে, {tithi} তিথিতে। দিনটা হালকা রাখুন, বড় কিছু শুরু করবেন না।",
 dayWorkGood:"কাজের জন্য আজ ভালো দিন। সূর্য {sunSign}-এ আছে এবং বুধ {mercSign}-এ আছে, দুজনেই চন্দ্র থেকে শুভ ভাবে আছে।",
 dayWorkMixed:"কাজে আজ মিশ্র ফল। সূর্য {sunSign}-এ আছে এবং বুধ {mercSign}-এ আছে; একজন চন্দ্র থেকে শুভ ভাবে আছে, অন্যজন নেই।",
 dayWorkHard:"কাজে আজ সাবধানতা দরকার। সূর্য {sunSign}-এ আছে এবং বুধ {mercSign}-এ আছে, কেউই চন্দ্র থেকে শুভ ভাবে নেই।",
 dayMindGood:"মন ও হৃদয়ের জন্য আজ ভালো দিন। চন্দ্র {moonSign}-এ আছে এবং শুক্র {venSign}-এ আছে, দুজনেই চন্দ্র থেকে শুভ ভাবে আছে।",
 dayMindMixed:"মন ও হৃদয়ে আজ মিশ্র ফল। চন্দ্র {moonSign}-এ আছে এবং শুক্র {venSign}-এ আছে; একজন শুভ ভাবে আছে, অন্যজন নেই।",
 dayMindHard:"মন ও হৃদয়ে আজ সাবধানতা দরকার। চন্দ্র {moonSign}-এ আছে এবং শুক্র {venSign}-এ আছে, কেউই চন্দ্র থেকে শুভ ভাবে নেই।",
 dayCautionSome:"আজ সাবধান থাকুন: {planets}। ধীরে চলুন, ঝগড়া এড়িয়ে চলুন, তাড়াহুড়ো করে সিদ্ধান্ত নেবেন না।",
 dayCautionNone:"আজ কোনো বিশেষ সাবধানতা নেই। শনি ও মঙ্গল দুজনেই শান্তভাবে বসে আছে।",
 muhHint:"কাজ বেছে নিন, তারপর আজকের সবচেয়ে ভালো সময় দেখুন।",
 purMarriage:"বিবাহ",purTravel:"যাত্রা",purNewWork:"নতুন কাজ",purBuying:"কেনাকাটা",
 muhFind:"খুঁজুন",muhBest:"আজকের সেরা সময়গুলি",muhScoreT:"স্কোর {score}।",muhNone:"আজ কোনো ভালো সময় পাওয়া যায়নি।",
 auspHint:"যেসব দিনে তিথি যে কোনো পক্ষের ২, ৩, ৫, ৭, ১০, ১১ বা ১৩ এবং চন্দ্র রোহিণী, মৃগশিরা, পুষ্যা, হস্তা, শ্রবণা, রেবতী, উত্তর ফাল্গুনী, অনুরাধা বা স্বাতিতে থাকে। সেরাগুলি আগে; বন্ধনীর ভেতরে স্কোর।",
 auspNone:"আগামী ৩৬৫ দিনে কোনো শুভ দিন পাওয়া যায়নি।",
 eclLunar:"চন্দ্রগ্রহণ",eclSolar:"সূর্যগ্রহণ",
 kindTotal:"পূর্ণ",kindPartial:"আংশিক",kindPenumbral:"উপচ্ছায়া",kindAnnular:"বলয়াকার",
 eclT:"{type}, {kind}, {sign} রাশিতে।",
 eclHouseT:"এটি লগ্ন থেকে {hL} ভাবে এবং চন্দ্র থেকে {hM} ভাবে পড়ছে।",
 eclMatter:"চন্দ্র থেকে ১, ৭, ৮ বা ১২শ ভাবে গ্রহণের প্রভাব বেশি বলে ধরা হয়।",
 eclLight:"চন্দ্র থেকে এর প্রভাব হালকা বলে ধরা হয়।",
 retroNone:"আগামী ১২ মাসে কোনো বক্রী সময় নেই।",
 retroPeriodT:"{start} থেকে {end}, {sign}-এ।",
 retroNowT:"{start} থেকে {end}, {sign}-এ, এখন চলছে।",
 retroOpenT:"{start} থেকে শুরু, {sign}-এ, ১২ মাস শেষেও বক্রী।",
 retroRahuLabel:"রাহু ও কেতু",
 retroRahuText:"রাহু ও কেতু সবসময় বক্রী থাকে, তাই তাদের আলাদা তালিকা করা হয় না।"
}};
/* ---------- small helpers ---------- */
function tdT(k){
 const tbl=window.PSTR_today; if(!tbl)return k;
 const d=tbl[(typeof lang!=="undefined"?lang:"en")]||tbl.en;
 return (d&&d[k]!=null)?d[k]:tbl.en[k];
}
function tdFill(s,vars){
 let o=s==null?"":String(s);
 for(const k in vars){
  let v=String(vars[k]);
  if((typeof lang!=="undefined"?lang:"en")==="bn")v=v.replace(/[0-9]/g,function(d){return "০১২৩৪৫৬৭৮৯"[+d];});
  o=o.split("{"+k+"}").join(v);
 }
 return o;
}
function tdOrd(n){
 const lg=(typeof lang!=="undefined"?lang:"en");
 if(lg==="hi")return n===1?"पहले":n===2?"दूसरे":n===3?"तीसरे":n+"वें";
 if(lg==="bn"){const m={1:"১ম",2:"২য়",3:"৩য়",4:"৪র্থ",5:"৫ম",6:"৬ষ্ঠ",7:"৭ম",8:"৮ম",9:"৯ম",10:"১০ম",11:"১১তম",12:"১২তম"};return m[n]||String(n);}
 var r=n%10,d=n%100;if(r===1&&d!==11)return n+"st";if(r===2&&d!==12)return n+"nd";if(r===3&&d!==13)return n+"rd";return n+"th";
}
function tdWhy(){
 try{if(typeof t==="function")return t("predWhy");}catch(e){}
 return "Why this answer";
}
function tdPl(chart,body){
 try{if(typeof fuPl==="function")return fuPl(chart,body);}catch(e){}
 if(!chart||!chart.planets)return null;
 for(const p of chart.planets)if(p.body===body)return p;
 return null;
}
function tdLordOf(ch,h){
 try{if(typeof fuLordOf==="function")return fuLordOf(ch,h);}catch(e){}
 return LORDS[(ch.lagnaSign+h-1)%12];
}
function tdHouseFrom(sign,ref){return ((sign-ref+12)%12)+1;}
function tdSidLon(body,date){
 try{if(typeof sidLon==="function")return sidLon(body,date);}catch(e){}
 return norm360(geoLon(body,date)-ayanamsa(date));
}
function tdLoc(){
 const lg=(typeof lang!=="undefined"?lang:"en");
 return lg==="hi"?"hi-IN":lg==="bn"?"bn-IN":"en-IN";
}
function tdShift(d,tzoff){return new Date(d.getTime()+tzoff*3600000);}
function tdDateStr(d,tzoff){
 try{return new Intl.DateTimeFormat(tdLoc(),{timeZone:"UTC",weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(tdShift(d,tzoff));}catch(e){return tdShift(d,tzoff).toUTCString();}
}
function tdDateShort(d,tzoff){
 try{return new Intl.DateTimeFormat(tdLoc(),{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}).format(tdShift(d,tzoff));}catch(e){return "";}
}
function tdTimeStr(d,tzoff){
 try{return new Intl.DateTimeFormat(tdLoc(),{timeZone:"UTC",hour:"numeric",minute:"2-digit"}).format(tdShift(d,tzoff));}catch(e){const s=tdShift(d,tzoff);return String(s.getUTCHours()).padStart(2,"0")+":"+String(s.getUTCMinutes()).padStart(2,"0");}
}
function tdMonthStr(y,mo){
 try{return new Intl.DateTimeFormat(tdLoc(),{timeZone:"UTC",month:"long",year:"numeric"}).format(new Date(Date.UTC(y,mo,1)));}catch(e){return (mo+1)+"/"+y;}
}
function tdItem(label,text,reasons){
 let h='<div class="pred-item"><div class="pred-head"><span class="pred-label">'+label+'</span></div><div class="pred-text">'+text+'</div>';
 if(reasons&&reasons.length)h+='<details class="pred-why"><summary>'+tdWhy()+'</summary><ul class="marr-reasons">'+reasons.map(function(r){return "<li>"+r+"</li>";}).join("")+'</ul></details>';
 return h+'</div>';
}
function tdSec(id,title,inner,hint){
 return '<div class="pred-sec" data-sec="'+id+'"><h3><span>'+title+'</span></h3>'+(hint?'<p class="hint">'+hint+'</p>':"")+inner+'</div>';
}
/* ---------- panchang limbs at one instant ---------- */
function tdLimbs(date){
 const sunSid=tdSidLon("Sun",date), moonSid=tdSidLon("Moon",date);
 const elong=norm360(moonSid-sunSid);
 const tithiNum=Math.floor(elong/12)+1;
 const inPaksha=((tithiNum-1)%15)+1;
 const paksha=tithiNum<=15?"S":"K";
 const nakIdx=Math.floor(moonSid/(40/3))%27;
 const yogaIdx=Math.floor(norm360(sunSid+moonSid)/(360/27))%27;
 const half=Math.floor(elong/6);
 let karIdx;
 if(half===0)karIdx=10;
 else if(half===57)karIdx=7;
 else if(half===58)karIdx=8;
 else if(half===59)karIdx=9;
 else karIdx=(half-1)%7;
 return {sunSid:sunSid,moonSid:moonSid,elong:elong,tithiNum:tithiNum,inPaksha:inPaksha,paksha:paksha,nakIdx:nakIdx,yogaIdx:yogaIdx,karIdx:karIdx,half:half};
}
function tdTithiName(inPaksha,paksha){
 if(inPaksha===15)return paksha==="S"?tdT("purnima"):tdT("amavasya");
 const arr=tdT("tithiNames")||[];
 return arr[inPaksha-1]||("Tithi "+inPaksha);
}
function tdYogaName(i){const a=tdT("yogaNames")||[];return a[i]||("Yoga "+(i+1));}
function tdKaranaName(i){const a=tdT("karanaNames")||[];return a[i]||("Karana "+(i+1));}
/* ---------- local today at the birth place ---------- */
function tdTodayLocal(tzoff){
 const now=new Date();
 const loc=tdShift(now,tzoff);
 const y=loc.getUTCFullYear(), mo=loc.getUTCMonth(), d=loc.getUTCDate();
 const midnightUTC=new Date(Date.UTC(y,mo,d)-tzoff*3600000);
 const noonUTC=new Date(midnightUTC.getTime()+12*3600000);
 const weekday=new Date(Date.UTC(y,mo,d)).getUTCDay();
 return {now:now,y:y,mo:mo,d:d,midnightUTC:midnightUTC,noonUTC:noonUTC,weekday:weekday};
}
function tdSunTimes(ch,tl){
 let rise=null,set=null;
 try{
  const obs=new Astronomy.Observer(ch.lat,ch.lon,0);
  const r=Astronomy.SearchRiseSet("Sun",obs,1,tl.midnightUTC,1,0);
  const s=Astronomy.SearchRiseSet("Sun",obs,-1,tl.midnightUTC,1,0);
  if(r&&r.date)rise=r.date;
  if(s&&s.date)set=s.date;
 }catch(e){rise=null;set=null;}
 return {rise:rise,set:set};
}
/* Rahu Kalam: the weekday's segment of daylight split into 8.
   Sunday 8th, Monday 2nd, Tuesday 7th, Wednesday 5th, Thursday 6th,
   Friday 4th, Saturday 3rd. */
const TD_RAHU_SEG=[8,2,7,5,6,4,3];
function tdRahuAbhijit(sun,tl){
 if(!sun.rise||!sun.set)return {rahuStart:null,rahuEnd:null,abhStart:null,abhEnd:null,dayMs:0};
 const dayMs=sun.set.getTime()-sun.rise.getTime();
 const seg=TD_RAHU_SEG[tl.weekday];
 const part=dayMs/8;
 const rahuStart=new Date(sun.rise.getTime()+(seg-1)*part);
 const rahuEnd=new Date(rahuStart.getTime()+part);
 const mid=new Date((sun.rise.getTime()+sun.set.getTime())/2);
 const abhStart=new Date(mid.getTime()-24*60000);
 const abhEnd=new Date(mid.getTime()+24*60000);
 return {rahuStart:rahuStart,rahuEnd:rahuEnd,abhStart:abhStart,abhEnd:abhEnd,dayMs:dayMs,mid:mid};
}
/* ---------- classical gochara: favourable houses from the Moon ---------- */
const TD_GOOD={
 Sun:[3,6,10,11],Moon:[1,3,6,7,10,11],Mars:[3,6,11],
 Mercury:[2,4,6,8,10,11],Jupiter:[2,5,7,9,11],
 Venus:[1,2,3,4,5,8,9,11,12],Saturn:[3,6,11]
};
const TD_BENEFIC=["Jupiter","Venus","Mercury","Moon"];
/* ---------- section 1: panchang ---------- */
function tdPanchangHTML(ch,tl,sun,ra){
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const instant=sun.rise||tl.noonUTC;
 const L=tdLimbs(instant);
 const dateStr=tdDateStr(tl.midnightUTC,tzoff);
 const tithiName=tdTithiName(L.inPaksha,L.paksha);
 const nakNameStr=nakName(NAK[L.nakIdx]);
 const yogaName=tdYogaName(L.yogaIdx);
 const karanaName=tdKaranaName(L.karIdx);
 const pakshaName=L.paksha==="S"?tdT("pakshaShukla"):tdT("pakshaKrishna");
 /* Build 2026-11-28: the day reads in time order. The timed items
    (sunrise, Rahu Kalam, Abhijit, sunset) are sorted by their start
    time and come first; the panchang limbs (tithi, nakshatra, yoga,
    karana) follow, in their classical order. */
 const limbHtml=
  tdItem(tdT("labTithi"),tdFill(tdT("panchTithiT"),{tithi:tithiName,paksha:pakshaName}),[
   "Panchang for "+dateStr+" at "+(ch.place||"the birth place")+".",
   "Tithi "+L.tithiNum+" of 30, from Moon minus Sun elongation "+L.elong.toFixed(2)+" degrees. Sun "+signName(Math.floor(L.sunSid/30))+" "+fmtDeg(L.sunSid)+", Moon "+signName(Math.floor(L.moonSid/30))+" "+fmtDeg(L.moonSid)+".",
   "Limbs are read at "+(sun.rise?"sunrise":"local noon")+"."
  ])
  +tdItem(tdT("labNak"),tdFill(tdT("panchNakT"),{nak:nakNameStr}),[
   "Moon at "+fmtDeg(L.moonSid)+" sidereal, in "+NAK[L.nakIdx]+", the "+tdOrd(L.nakIdx+1)+" of the 27 nakshatras, each 13 degrees 20 minutes wide."
  ])
  +tdItem(tdT("labYoga"),tdFill(tdT("panchYogaT"),{yoga:yogaName}),[
   "Sun plus Moon longitude is "+norm360(L.sunSid+L.moonSid).toFixed(2)+" degrees, the "+tdOrd(L.yogaIdx+1)+" of the 27 yogas, each 13 degrees 20 minutes wide."
  ])
  +tdItem(tdT("labKarana"),tdFill(tdT("panchKaranaT"),{karana:karanaName}),[
   "Half tithi "+(L.half+1)+" of 60. The seven movable karanas repeat in order; the last four half tithis are the fixed karanas."
  ]);
 const timed=[];
 if(sun.rise)timed.push({at:sun.rise.getTime(),html:tdItem(tdT("labSunrise"),tdFill(tdT("panchTimeT"),{time:tdTimeStr(sun.rise,tzoff)}),[
  "Computed with the site engine for "+(ch.place||"the birth place")+" ("+ch.lat+", "+ch.lon+")."
 ])});
 if(sun.set)timed.push({at:sun.set.getTime(),html:tdItem(tdT("labSunset"),tdFill(tdT("panchTimeT"),{time:tdTimeStr(sun.set,tzoff)}),[
  "Computed with the site engine for "+(ch.place||"the birth place")+" ("+ch.lat+", "+ch.lon+")."
 ])});
 if(ra.rahuStart&&ra.rahuEnd){
  const dayH=(ra.dayMs/3600000).toFixed(1);
  const dayNames=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  timed.push({at:ra.rahuStart.getTime(),html:tdItem(tdT("labRahu"),tdFill(tdT("panchSpanT"),{start:tdTimeStr(ra.rahuStart,tzoff),end:tdTimeStr(ra.rahuEnd,tzoff)}),[
   dayNames[tl.weekday]+", segment "+TD_RAHU_SEG[tl.weekday]+" of 8 parts of daylight. Daylight is "+dayH+" hours long."
  ])});
 }
 if(ra.abhStart&&ra.abhEnd){
  timed.push({at:ra.abhStart.getTime(),html:tdItem(tdT("labAbhijit"),tdFill(tdT("panchSpanT"),{start:tdTimeStr(ra.abhStart,tzoff),end:tdTimeStr(ra.abhEnd,tzoff)}),[
   "Midday is "+tdTimeStr(ra.mid,tzoff)+". Abhijit is 24 minutes either side of midday."
  ])});
 }
 timed.sort(function(a,b){return a.at-b.at;});
 return timed.map(function(t){return t.html;}).join("")+limbHtml;
}
/* ---------- section 2: daily horoscope ---------- */
function tdDailyHTML(ch,tl){
 const now=new Date();
 let tr=null;
 try{tr=computeChart({utcDate:now,lat:ch.lat,lon:ch.lon,unknown:false});}catch(e){tr=null;}
 if(!tr||!tr.planets)return "";
 const L=tdLimbs(now);
 const moon=tdPl(tr,"Moon"), sun=tdPl(tr,"Sun"), merc=tdPl(tr,"Mercury"), ven=tdPl(tr,"Venus"), sat=tdPl(tr,"Saturn"), mars=tdPl(tr,"Mars");
 if(!moon||!sun||!merc||!ven||!sat||!mars)return "";
 const hMoonLag=tdHouseFrom(moon.sign,ch.lagnaSign);
 const hMoonMoon=tdHouseFrom(moon.sign,ch.moonSign);
 const fav=function(b,sign){return TD_GOOD[b].indexOf(tdHouseFrom(sign,ch.moonSign))>=0;};
 const moonFav=fav("Moon",moon.sign);
 const overallKey=moonFav?"dayOverallGood":([8,12].indexOf(hMoonMoon)>=0?"dayOverallHard":"dayOverallMixed");
 const tithiName=tdTithiName(L.inPaksha,L.paksha);
 let html="";
 html+=tdItem(tdT("labOverall"),tdFill(tdT(overallKey),{
  moonSign:signName(moon.sign),hL:tdOrd(hMoonLag),hM:tdOrd(hMoonMoon),
  nak:nakName(NAK[L.nakIdx]),tithi:tithiName
 }),[
  "Moon is in "+signName(moon.sign)+" "+fmtDeg(moon.sid)+", "+digName(moon.dignity)+(moon.retro?", retrograde":"")+(moon.combust?", combust":"")+".",
  "From the natal Moon it is in the "+tdOrd(hMoonMoon)+" house; the classical favourable houses for the Moon from the Moon are "+TD_GOOD.Moon.map(tdOrd).join(", ")+".",
  "From the natal lagna it is in the "+tdOrd(hMoonLag)+" house. Nakshatra now is "+NAK[L.nakIdx]+", tithi is "+tithiName+"."
 ]);
 const workFav=(fav("Sun",sun.sign)?1:0)+(fav("Mercury",merc.sign)?1:0);
 const workKey=workFav===2?"dayWorkGood":workFav===1?"dayWorkMixed":"dayWorkHard";
 html+=tdItem(tdT("labWork"),tdFill(tdT(workKey),{sunSign:signName(sun.sign),mercSign:signName(merc.sign)}),[
  "Sun is in "+signName(sun.sign)+" "+fmtDeg(sun.sid)+", "+digName(sun.dignity)+", in the "+tdOrd(tdHouseFrom(sun.sign,ch.moonSign))+" house from the natal Moon.",
  "Mercury is in "+signName(merc.sign)+" "+fmtDeg(merc.sid)+", "+digName(merc.dignity)+(merc.retro?", retrograde":"")+(merc.combust?", combust":"")+", in the "+tdOrd(tdHouseFrom(merc.sign,ch.moonSign))+" house from the natal Moon."
 ]);
 const mindFav=(fav("Moon",moon.sign)?1:0)+(fav("Venus",ven.sign)?1:0);
 const mindKey=mindFav===2?"dayMindGood":mindFav===1?"dayMindMixed":"dayMindHard";
 html+=tdItem(tdT("labMind"),tdFill(tdT(mindKey),{moonSign:signName(moon.sign),venSign:signName(ven.sign)}),[
  "Moon is in "+signName(moon.sign)+" "+fmtDeg(moon.sid)+", "+digName(moon.dignity)+", in the "+tdOrd(hMoonMoon)+" house from the natal Moon.",
  "Venus is in "+signName(ven.sign)+" "+fmtDeg(ven.sid)+", "+digName(ven.dignity)+(ven.retro?", retrograde":"")+(ven.combust?", combust":"")+", in the "+tdOrd(tdHouseFrom(ven.sign,ch.moonSign))+" house from the natal Moon."
 ]);
 const cautions=[];
 [sat,mars].forEach(function(p){
  const hL=tdHouseFrom(p.sign,ch.lagnaSign), hM=tdHouseFrom(p.sign,ch.moonSign);
  const notes=[];
  if([6,8,12].indexOf(hL)>=0)notes.push("in the "+tdOrd(hL)+" house from the lagna");
  if(TD_GOOD[p.body].indexOf(hM)<0)notes.push("in an unfavourable house from the Moon");
  if(p.retro)notes.push("retrograde");
  if(p.combust)notes.push("combust");
  if(p.debilitated)notes.push("debilitated");
  if(notes.length)cautions.push({body:p.body,notes:notes,line:planetName(p.body)+" is in "+signName(p.sign)+" "+fmtDeg(p.sid)+", "+digName(p.dignity)+", "+notes.join(", ")+"."});
 });
 if(cautions.length){
  html+=tdItem(tdT("labCaution"),tdFill(tdT("dayCautionSome"),{planets:cautions.map(function(c){return planetName(c.body)+" ("+c.notes.join(", ")+")";}).join(", ")}),
   cautions.map(function(c){return c.line;}));
 }else{
  html+=tdItem(tdT("labCaution"),tdT("dayCautionNone"),[
   "Saturn is in "+signName(sat.sign)+" "+fmtDeg(sat.sid)+", "+digName(sat.dignity)+", in the "+tdOrd(tdHouseFrom(sat.sign,ch.moonSign))+" house from the natal Moon.",
   "Mars is in "+signName(mars.sign)+" "+fmtDeg(mars.sid)+", "+digName(mars.dignity)+", in the "+tdOrd(tdHouseFrom(mars.sign,ch.moonSign))+" house from the natal Moon."
  ]);
 }
 return html;
}
/* ---------- section 3: muhurta finder ---------- */
const TD_PURPOSES={
 marriage:{house:7,nak:[3,4,9,11,12,14,16,18,20,25,26]},
 travel:{house:9,nak:[0,4,6,7,12,16,21,22,23,26]},
 newwork:{house:10,nak:[0,3,7,12,13,14,21,26]},
 buying:{house:2,nak:[3,7,11,12,14,21,26]}
};
const TD_CHAL=["Sun","Venus","Mercury","Moon","Saturn","Jupiter","Mars"];
const TD_WDAY_LORD=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
function tdHoraLord(instant,sun){
 if(!sun||!sun.rise||!sun.set)return null;
 const dayMs=sun.set.getTime()-sun.rise.getTime();
 const nightMs=86400000-dayMs;
 const dayDur=dayMs/12, nightDur=nightMs/12;
 const startIdx=TD_CHAL.indexOf(TD_WDAY_LORD[sun.weekday]);
 let n;
 if(instant.getTime()<sun.rise.getTime()){
  const prevSet=new Date(sun.rise.getTime()-nightMs);
  n=12+Math.floor((instant.getTime()-prevSet.getTime())/nightDur);
 }else if(instant.getTime()>=sun.set.getTime()){
  n=12+Math.floor((instant.getTime()-sun.set.getTime())/nightDur);
 }else{
  n=Math.floor((instant.getTime()-sun.rise.getTime())/dayDur);
 }
 if(n<0)n=0; if(n>23)n=23;
 return TD_CHAL[(startIdx+n)%7];
}
let TD_MUH_CTX=null;
function tdScoreHours(purpose){
 const ctx=TD_MUH_CTX; if(!ctx)return [];
 const ch=ctx.ch, tl=ctx.tl, sun=ctx.sun, ra=ctx.ra;
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const P=TD_PURPOSES[purpose]||TD_PURPOSES.marriage;
 const pLord=tdLordOf(ch,P.house);
 const goodT=[2,3,5,7,10,11,13], riktaT=[4,9,14];
 const out=[];
 for(let h=6;h<22;h++){
  const start=new Date(Date.UTC(tl.y,tl.mo,tl.d,h)-tzoff*3600000);
  const end=new Date(start.getTime()+3600000);
  const L=tdLimbs(start);
  let score=0; const rs=[];
  if(goodT.indexOf(L.inPaksha)>=0){score+=1;rs.push("Good tithi: "+tdTithiName(L.inPaksha,L.paksha)+".");}
  if(riktaT.indexOf(L.inPaksha)>=0||L.tithiNum===30){
   score-=2;
   rs.push(L.tithiNum===30?"Amavasya, the moonless day, is avoided for beginnings.":"Rikta tithi ("+tdTithiName(L.inPaksha,L.paksha)+") is avoided for beginnings.");
  }
  if(P.nak.indexOf(L.nakIdx)>=0){score+=1;rs.push("The Moon is in "+NAK[L.nakIdx]+", a nakshatra suited to this purpose.");}
  else{rs.push("The Moon is in "+NAK[L.nakIdx]+", not one of the nakshatras suited to this purpose.");}
  const hl=tdHoraLord(start,sun);
  if(hl){
   if(TD_BENEFIC.indexOf(hl)>=0||hl===pLord){
    score+=1;
    rs.push("Hora lord "+hl+(hl===pLord?" is the lord of the "+tdOrd(P.house)+" house.":" is a benefic."));
   }else{
    rs.push("Hora lord "+hl+" is neither a benefic nor the lord of the "+tdOrd(P.house)+" house.");
   }
  }
  if(ra.rahuStart&&ra.rahuEnd&&start.getTime()<ra.rahuEnd.getTime()&&end.getTime()>ra.rahuStart.getTime()){
   score-=2;rs.push("This hour falls inside Rahu Kalam.");
  }
  if(ra.abhStart&&ra.abhEnd&&start.getTime()<ra.abhEnd.getTime()&&end.getTime()>ra.abhStart.getTime()){
   score+=1;rs.push("This hour touches Abhijit Muhurta.");
  }
  out.push({h:h,start:start,end:end,score:score,reasons:rs});
 }
 out.sort(function(a,b){return b.score-a.score||a.h-b.h;});
 return out.slice(0,3);
}
function tdRunMuhurta(){
 const res=document.getElementById("tdMuhResult");
 if(!res||!TD_MUH_CTX)return;
 const sel=document.getElementById("tdPurpose");
 const purpose=sel?sel.value:"marriage";
 const tzoff=TD_MUH_CTX.ch.tzoff!=null?TD_MUH_CTX.ch.tzoff:5.5;
 const top=tdScoreHours(purpose);
 if(!top.length){res.innerHTML='<div class="pred-item"><div class="pred-text">'+tdT("muhNone")+'</div></div>';return;}
 let html='<p class="hint">'+tdT("muhBest")+'</p>';
 top.forEach(function(w){
  const label=tdFill(tdT("panchSpanT"),{start:tdTimeStr(w.start,tzoff),end:tdTimeStr(w.end,tzoff)});
  const sc=(w.score>=0?"+":"")+w.score;
  html+=tdItem(label,tdFill(tdT("muhScoreT"),{score:sc}),w.reasons);
 });
 res.innerHTML=html;
}
function tdMuhurtaHTML(){
 const keys={marriage:"purMarriage",travel:"purTravel",newwork:"purNewWork",buying:"purBuying"};
 const opts=["marriage","travel","newwork","buying"].map(function(k){
  return '<option value="'+k+'">'+tdT(keys[k])+'</option>';
 }).join("");
 return '<div class="any-topic"><p class="hint">'+tdT("muhHint")+'</p>'
  +'<div class="any-row"><select id="tdPurpose" aria-label="'+tdT("muhTitle")+'">'+opts+'</select>'
  +'<button id="tdFindBtn" type="button">'+tdT("muhFind")+'</button></div>'
  +'<div id="tdMuhResult"></div></div>';
}
/* ---------- section 4: auspicious dates ---------- */
const TD_AUSP_T=[2,3,5,7,10,11,13];
const TD_AUSP_NAK=[3,4,7,11,12,14,16,21,26];
let TD_AUSP=null;
function tdAuspicious(ch,tl){
 const key=tl.y+"-"+tl.mo+"-"+tl.d+"@"+ch.lat+","+ch.lon;
 if(TD_AUSP&&TD_AUSP.key===key)return TD_AUSP.list;
 const list=[];
 for(let i=0;i<365;i++){
  const noon=new Date(tl.midnightUTC.getTime()+i*86400000+12*3600000);
  const L=tdLimbs(noon);
  if(TD_AUSP_T.indexOf(L.inPaksha)<0)continue;
  if(TD_AUSP_NAK.indexOf(L.nakIdx)<0)continue;
  const ts=(L.inPaksha===5||L.inPaksha===10)?2:1;
  const ns=(L.nakIdx===3||L.nakIdx===11)?2:1;
  list.push({date:noon,tithi:L.tithiNum,inPaksha:L.inPaksha,paksha:L.paksha,nakIdx:L.nakIdx,score:ts+ns});
 }
 list.sort(function(a,b){return b.score-a.score||a.date-b.date;});
 const top=list.slice(0,40);
 TD_AUSP={key:key,list:top};
 return top;
}
function tdAuspiciousHTML(ch,tl){
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const top=tdAuspicious(ch,tl);
 if(!top.length)return tdItem(tdT("auspTitle"),tdT("auspNone"),[]);
 const months={};
 const order=[];
 top.forEach(function(dy){
  const loc=tdShift(dy.date,tzoff);
  const k=loc.getUTCFullYear()+"-"+loc.getUTCMonth();
  if(!months[k]){months[k]={label:tdMonthStr(loc.getUTCFullYear(),loc.getUTCMonth()),days:[]};order.push(k);}
  months[k].days.push(dy);
 });
 order.sort(function(a,b){
  const pa=a.split("-"), pb=b.split("-");
  return (+pa[0]*12+ +pa[1])-(+pb[0]*12+ +pb[1]);
 });
 let html="";
 order.forEach(function(k){
  const m=months[k];
  /* Build 2026-11-20b: days inside a month run in date order. They used
     to be sorted by score, so January listed 26 Jan, then 2 Jan, then
     31 Jan. The score still shows in brackets after each day. */
  m.days.sort(function(a,b){return a.date-b.date;});
  const text=m.days.map(function(dy){
   return tdDateShort(dy.date,tzoff)+": "+tdTithiName(dy.inPaksha,dy.paksha)+", "+nakName(NAK[dy.nakIdx])+" ("+dy.score+")";
  }).join("; ");
  html+=tdItem(m.label,text,[
   "Tithi 2, 3, 5, 7, 10, 11 or 13 of either paksha, with the Moon in Rohini, Mrigashira, Pushya, Hasta, Shravana, Revati, Uttara Phalguni, Anuradha or Swati, read at local noon.",
   "Score: a Purna tithi (5 or 10) scores 2, other good tithis 1; a Dhruva nakshatra (Rohini, Uttara Phalguni) scores 2, other good nakshatras 1."
  ]);
 });
 return html;
}
/* ---------- section 5: eclipses ---------- */
let TD_ECL=null;
function tdAstroDate(v){
 if(!v)return null;
 if(v instanceof Date)return v;
 if(v.date instanceof Date)return v.date;
 if(typeof v==="number")return new Date(v);
 return null;
}
function tdEclipses(ch,tl){
 const key=tl.y+"-"+tl.mo+"-"+tl.d+"@"+ch.lat+","+ch.lon;
 if(TD_ECL&&TD_ECL.key===key)return TD_ECL.list;
 const found=[];
 try{
  let l=Astronomy.SearchLunarEclipse(tl.midnightUTC);
  for(let i=0;i<3&&l;i++){found.push({type:"lunar",kind:l.kind,peak:l.peak});l=Astronomy.NextLunarEclipse(l.peak);}
 }catch(e){}
 try{
  let s=Astronomy.SearchGlobalSolarEclipse(tl.midnightUTC);
  for(let i=0;i<3&&s;i++){found.push({type:"solar",kind:s.kind,peak:s.peak});s=Astronomy.NextGlobalSolarEclipse(s.peak);}
 }catch(e){}
 found.forEach(function(f){f.date=tdAstroDate(f.peak)||tdAstroDate(f.date)||null;});
 const list=found.filter(function(f){return f.date;}).sort(function(a,b){return a.date-b.date;}).slice(0,4);
 TD_ECL={key:key,list:list};
 return list;
}
function tdEclipseKind(k){
 if(k==="total")return tdT("kindTotal");
 if(k==="partial")return tdT("kindPartial");
 if(k==="penumbral")return tdT("kindPenumbral");
 if(k==="annular")return tdT("kindAnnular");
 return k||"";
}
function tdEclipseHTML(ch,tl){
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const list=tdEclipses(ch,tl);
 if(!list.length)return "";
 let html="";
 list.forEach(function(e){
  const body=e.type==="lunar"?"Moon":"Sun";
  let sid=null;
  try{sid=tdSidLon(body,e.date);}catch(err){sid=null;}
  const sign=sid==null?null:Math.floor(sid/30);
  const hLagna=sign==null?null:tdHouseFrom(sign,ch.lagnaSign);
  const hMoon=sign==null?null:tdHouseFrom(sign,ch.moonSign);
  const typeName=e.type==="lunar"?tdT("eclLunar"):tdT("eclSolar");
  const label=tdDateShort(e.date,tzoff)+" · "+typeName;
  let text=tdFill(tdT("eclT"),{type:typeName,kind:tdEclipseKind(e.kind),sign:sign==null?"":signName(sign)});
  if(hLagna!=null&&hMoon!=null){
   text+=" "+tdFill(tdT("eclHouseT"),{hL:tdOrd(hLagna),hM:tdOrd(hMoon)});
   text+=" "+(([1,7,8,12].indexOf(hMoon)>=0)?tdT("eclMatter"):tdT("eclLight"));
  }
  const reasons=[
   "Peak at "+tdTimeStr(e.date,tzoff)+" local time on "+tdDateStr(e.date,tzoff)+".",
   "Kind: "+(e.kind||"unknown")+"."
  ];
  if(sign!=null)reasons.push(body+" at "+fmtDeg(sid)+" sidereal, in "+signName(sign)+".");
  if(hLagna!=null)reasons.push("That is the "+tdOrd(hLagna)+" house from the natal lagna and the "+tdOrd(hMoon)+" house from the natal Moon.");
  html+=tdItem(label,text,reasons);
 });
 return html;
}
/* ---------- section 6: retrograde calendar ---------- */
let TD_RETRO=null;
function tdSpeed(body,d){
 const p=new Date(d.getTime()-3*3600000), n=new Date(d.getTime()+3*3600000);
 return norm180(geoLon(body,n)-geoLon(body,p))/0.25;
}
function tdRetro(ch,tl){
 const key=tl.y+"-"+tl.mo+"-"+tl.d+"@"+ch.lat+","+ch.lon;
 if(TD_RETRO&&TD_RETRO.key===key)return TD_RETRO.list;
 const start0=new Date(tl.midnightUTC.getTime()-12*86400000);
 const days=378, step=3;
 const out=[];
 ["Mercury","Venus","Mars","Jupiter","Saturn"].forEach(function(b){
  const pts=[];
  for(let i=0;i<=days;i+=step){
   const d=new Date(start0.getTime()+i*86400000);
   let sp=0;
   try{sp=tdSpeed(b,d);}catch(e){sp=0;}
   pts.push({d:d,sp:sp});
  }
  const trans=[];
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1], c=pts[i];
   if((a.sp<0)!==(c.sp<0)){
    let lo=a.d.getTime(), hi=c.d.getTime();
    const targetNeg=c.sp<0;
    for(let k=0;k<6;k++){
     const mid=(lo+hi)/2;
     let sp=0;
     try{sp=tdSpeed(b,new Date(mid));}catch(e){sp=0;}
     if((sp<0)===targetNeg)hi=mid; else lo=mid;
    }
    trans.push({date:new Date(hi),toRetro:targetNeg});
   }
  }
  const periods=[];
  let periodStart=pts[0].sp<0?start0:null;
  if(pts[0].sp<0){
   /* Already retrograde when the scan window opens: the period
      really began earlier. Walk back in 3 day steps until a direct
      sample is found, then bisect that station. */
   let loD=null, hiD=start0;
   for(let stepBack=1;stepBack<=135;stepBack++){
    const d=new Date(start0.getTime()-stepBack*3*86400000);
    let sp=0;
    try{sp=tdSpeed(b,d);}catch(e){sp=0;}
    if(sp>=0){loD=d;break;}
    hiD=d;
   }
   if(loD){
    let lo=loD.getTime(), hi=hiD.getTime();
    for(let k=0;k<6;k++){
     const mid=(lo+hi)/2;
     let sp=0;
     try{sp=tdSpeed(b,new Date(mid));}catch(e){sp=0;}
     if(sp<0)hi=mid; else lo=mid;
    }
    periodStart=new Date(hi);
   }else{
    periodStart=new Date(start0.getTime()-135*3*86400000);
   }
  }
  trans.forEach(function(tr){
   if(tr.toRetro){periodStart=tr.date;}
   else if(periodStart){periods.push({start:periodStart,end:tr.date});periodStart=null;}
  });
  if(periodStart)periods.push({start:periodStart,end:null});
  const kept=periods.filter(function(p){return !p.end||p.end.getTime()>tl.midnightUTC.getTime();});
  out.push({body:b,periods:kept});
 });
 TD_RETRO={key:key,list:out};
 return out;
}
function tdRetroHTML(ch,tl){
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const list=tdRetro(ch,tl);
 let html="";
 list.forEach(function(entry){
  if(!entry.periods.length){
   html+=tdItem(planetName(entry.body),tdT("retroNone"),[
    "Speed sampled every 3 days over the next 12 months; no station was found."
   ]);
   return;
  }
  const text=entry.periods.map(function(p){
   let sid=null;
   try{
    const mid=p.end?new Date((p.start.getTime()+p.end.getTime())/2):new Date(p.start.getTime()+30*86400000);
    sid=tdSidLon(entry.body,mid);
   }catch(e){sid=null;}
   const sign=sid==null?"":signName(Math.floor(sid/30));
   const startStr=tdDateShort(p.start,tzoff);
   if(!p.end)return tdFill(tdT("retroOpenT"),{start:startStr,sign:sign});
   const endStr=tdDateShort(p.end,tzoff);
   const inProgress=p.start.getTime()<=tl.now.getTime()&&p.end.getTime()>tl.now.getTime();
   return tdFill(tdT(inProgress?"retroNowT":"retroPeriodT"),{start:startStr,end:endStr,sign:sign});
  }).join(" ");
  html+=tdItem(planetName(entry.body),text,[
   "Speed sampled every 3 days over the next 12 months; each station was bisected to the day. A negative speed means retrograde."
  ]);
 });
 html+=tdItem(tdT("retroRahuLabel"),tdT("retroRahuText"),[
  "Rahu and Ketu are the lunar nodes; they always move backwards through the zodiac, so no scan is needed."
 ]);
 return html;
}
/* ---------- main renderer ---------- */
function renderToday(ch){
 const box=document.getElementById("todayBody");
 if(!box)return;
 if(!ch||ch.lat==null||ch.lon==null)return;
 const tzoff=ch.tzoff!=null?ch.tzoff:5.5;
 const tl=tdTodayLocal(tzoff);
 const sun=tdSunTimes(ch,tl);
 const ra=tdRahuAbhijit(sun,tl);
 TD_MUH_CTX={ch:ch,tl:tl,sun:{rise:sun.rise,set:sun.set,weekday:tl.weekday},ra:ra};
 /* Build 2026-11-28: the day reads in time order. The daily reading
    comes first, then today's times, then the panchang limbs, then
    muhurta, auspicious dates, eclipse and retro. The yearly and
    monthly readings land below, in the predictions card. */
 let html="";
 html+=tdSec("daily",tdT("dailyTitle"),tdDailyHTML(ch,tl));
 html+=tdSec("panchang",tdT("panchTitle"),tdPanchangHTML(ch,tl,sun,ra));
 html+=tdSec("muhurta",tdT("muhTitle"),tdMuhurtaHTML(ch,tl));
 html+=tdSec("auspdates",tdT("auspTitle"),tdAuspiciousHTML(ch,tl),tdT("auspHint"));
 html+=tdSec("eclipse",tdT("eclTitle"),tdEclipseHTML(ch,tl));
 html+=tdSec("retro",tdT("retroTitle"),tdRetroHTML(ch,tl));
 box.innerHTML=html;
 const btn=document.getElementById("tdFindBtn");
 if(btn)btn.addEventListener("click",tdRunMuhurta);
 const sel=document.getElementById("tdPurpose");
 if(sel)sel.addEventListener("change",tdRunMuhurta);
 tdRunMuhurta();
}

