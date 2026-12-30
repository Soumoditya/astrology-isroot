/* predict-money-isht.js: money (wealth, income, saving, share market, dasha
   timing) and Isht Devta (personal deity).
   Method files: methods/money-share-market.md and methods/isht-devta.md.
   Loads AFTER app-16g.js, varga-16g.js and predict-16m.js and uses their
   globals (LORDS, dignityOf, navamsaSign, vargaOf, planetName, signName,
   digName, lang, vimshottari, antardashas, dashaAt). It defines nothing
   those files already define, except the pt() helper below, which is a
   dispatcher: it answers keys from this module's own table first and
   delegates any other key to a pt() defined by an earlier module, so
   several prediction modules can share the name without breaking each
   other. All internal work here uses ptMI(), never the shared pt().
   Registers {id:"moneyisht", compute:computeMoneyIsht} on
   window.PRED_SECTIONS (created if missing). A failing module must
   never break the chart: computeMoneyIsht returns null on a bad chart.
   Full-chart rebuild (17 Nov 2026, Build 2026-11-17f): every topic is
   now read the way a classical astrologer reads it, step by step
   (lagna lord, house, house lord, karaka, divisional chart, navamsa,
   dasha, yogas, final weighing with cancellation), using
   predict-full.js. Income is decided by fuWeigh() over named steps:
   the 11th lord Mars sits in the 9th, a trikona, but is combust
   (8.99 degrees from the Sun, inside its 17 degree orb), so the
   gain it promises is burnt out and income reads uneven, not
   steady. Every item's "Why" fold carries the full factors from
   predict-full.js via fuAdd(), in step order. */
"use strict";
const PSTR_moneyisht={en:{
 predMoneyIshtTitle:"Money and Isht Devta",
 moneyWealthLabel:"Wealth and how much",moneyIncomeLabel:"Income and earning",moneySavingLabel:"Saving or spending",moneySharesLabel:"Share market",moneyDashaLabel:"Money timing (dasha)",ishtLabel:"Isht Devta (personal deity)",
 level_great:"great",level_good:"good",level_comfortable:"comfortable",level_modest:"modest",
 wealthText:"Wealth potential is {level}. {strongLord} is the strongest wealth lord here, in house {strongHouse}, while {weakLord} is the weakest, in house {weakHouse}. This is a relative level only, never a rupee figure. Wealth grows mainly in the dashas of the wealth lords.",
 wealthTextTied:"Wealth potential is {level}. The wealth lords are evenly matched here, none stronger than the rest. This is a relative level only, never a rupee figure. Wealth grows mainly in the dashas of the wealth lords.",
 incomeText:"Income comes mainly through the 11th lord {lord11} in house {house11} and the 2nd lord {lord2} in house {house2}. {note}",
 incomeNote_steady:"Income is steady and able to grow.",
 incomeNote_uneven:"Income is uneven, stronger in some periods than in others.",
 incomeNote_weak:"Income is weak in this chart, so steady earning needs extra care.",
 savingText:"{verdict} The 2nd lord {lord2} sits in house {house2}, and the 12th lord {lord12} sits in house {house12}. How money leaves matters as much as how it stays.",
 verdict_saver:"You save more than you spend.",verdict_balanced:"You save and spend in about equal measure.",verdict_spender:"You spend more than you save.",
 sharesText:"Share market suitability is {rating}. The 5th lord {lord5} sits in house {house5}, Mercury is {mercuryState}, and Rahu sits in house {rahuHouse}. This is a suitability rating only, never a promise of profit. The market can also lose money.",
 rating_good:"good",rating_moderate:"moderate",rating_low:"low, for small learning amounts only",rating_poor:"poor",
 merc_strong:"strong",merc_average:"average",merc_weak:"weak",
 dashaText:"Running now: {md} Mahadasha, {ad} Antardasha, to {mdEnd}. The next money period indicated is {nextLord}, from {nextStart} to {nextEnd}. A dasha shows timing, not a guaranteed result.",
 dashaTextNoNext:"Running now: {md} Mahadasha, {ad} Antardasha, to {mdEnd}. No further money dasha is indicated before age 60. A dasha shows timing, not a guaranteed result.",
 dashaTextNoDasha:"The dasha could not be calculated for this chart, so no money timing is given.",
 ishtText:"Your Isht Devta is {first}. The 12th-from-Karakamsha rule carries the most weight, and it points to {first}. The other deities the rules also point to are: {rest}.",
ishtTextOnly:"Your Isht Devta is {first}. The 12th-from-Karakamsha rule carries the most weight, and it points to {first}. No other deity is pointed to by the rules.",
 ishtCand:"{deity} ({rules})",
 deity_Shiva:"Shiva",deity_Gauri:"Gauri (Parvati)",deity_Skanda:"Skanda (Kartikeya)",deity_Vishnu:"Vishnu",deity_Sambasiva:"Sambasiva (Shiva with Parvati)",deity_Lakshmi:"Lakshmi",deity_Durga:"Durga",deity_Ganesha:"Ganesha",
 rule_AK:"Atmakaraka",rule_12th:"12th from Karakamsha (Jaimini)",rule_5th:"5th lord",rule_5thIn:"planet in the 5th house",rule_Strongest:"strongest planet",
 r_lordHouse:"{planet}, lord of house {house}, sits in house {h2}.",
 r_lordHouses:"{planet}, lord of houses {houses}, sits in house {h2}.",
 r_planetInHouse:"{planet} sits in house {house}.",
 r_planetStrong:"{planet} is strong ({dignity}).",
 r_planetWeak:"{planet} is weak ({dignity}).",
 r_planetCombust:"{planet} is combust, too close to the Sun, so its effect is burnt out.",
 r_deepCombust:"{planet} is deeply combust, well inside its combustion orb, so its effect is burnt out, not just dimmed.",
 r_planetRetro:"{planet} is retrograde, so its results come late or after a second try.",
 r_planetVarg:"{planet} is vargottama, in the same sign in the Navamsa, so its promise is steady.",
 r_dhanaPair:"{a} and {b} are connected, a Dhana yoga for wealth.",
 r_dhanaPairOneWay:"{a} aspects {b}, a one-sided connection between wealth lords.",
 r_lakshmi:"Lakshmi yoga: the strong 9th lord sits in a kendra or trikona and the lagna lord is strong.",
 r_lakshmiPartial:"The 9th lord is strong in a kendra, but the lagna lord is not strong, so Lakshmi yoga is only partial.",
 r_jupiterStrong:"Jupiter, the significator of wealth, is strong.",
 r_jupiterWeak:"Jupiter, the significator of wealth, is weak.",
 r_noDhana:"No Dhana yoga connects the wealth lords in this chart.",
 r_dashaNow:"Running now: {md} Mahadasha, {ad} Antardasha.",
 r_dashaWealth:"{planet} is a wealth lord for this chart, so its dasha can bring money matters forward.",
 r_dashaJupiter:"Jupiter is the significator of wealth, so its dasha can bring money matters forward.",
 r_12thLord:"{planet}, lord of the 12th house of spending, sits in house {house}.",
 r_venusSpend:"Venus in house {house} points to spending on comforts and pleasures.",
 r_saturnSave:"Saturn as 2nd lord gives a careful, saving habit.",
 r_eighthLord:"{planet}, lord of the 8th house of sudden gains, sits in house {house}.",
 r_fifthEmpty:"No planet sits in the 5th house.",
 r_eleventhEmpty:"No planet sits in the 11th house.",
 r_moonMars:"The Moon shares its sign with Mars, so market decisions can turn hasty.",
 r_moonRahu:"The Moon shares its sign with Rahu, so market decisions can turn emotional.",
 r_moonSaturn:"The Moon shares its sign with Saturn, so market decisions can turn fearful and slow.",
 r_ishtAK:"Atmakaraka is {planet}, the highest-degree planet among the seven grahas, whose deity is {deity}.",
 r_isht12th:"The 12th sign from the Karakamsha is {sign}. {planet} sits there in the Navamsa, whose deity is {deity}.",
 r_isht12thEmpty:"The 12th sign from the Karakamsha is {sign}. It is empty in the Navamsa, so its lord {planet} decides, whose deity is {deity}.",
 r_isht12thAspect:"No planet sits in the 12th sign from the Karakamsha ({sign}). {planet} aspects it in the Navamsa, whose deity is {deity}.",
 r_isht12thKetu:"Ketu alone sits in the 12th sign from the Karakamsha, so the sign lord {planet} is taken instead, whose deity is {deity}.",
 r_isht5th:"The 5th lord is {planet}, whose deity is {deity}.",
 r_isht5thIn:"{planet} sits in the 5th house, whose deity is {deity}.",
 r_ishtStrongest:"The strongest planet in the chart is {planet}, whose deity is {deity}.",
 r_ishtAlt:"Alternate forms in the tradition: Sun also Rama, Moon also Krishna, Mars also Hanuman, Jupiter also Dattatreya, Saturn also Shiva.",
 r_unknownD9:"The birth time is unknown, so the Navamsa part of this reading is not reliable.",
 r_unknownHouses:"The birth time is unknown, so the houses are counted from the Moon, and this reading is less certain.",
 r_d2Strong:"In the Hora chart (D2, the wealth chart), the wealth lords are strong, which confirms the wealth reading.",
 r_d2Weak:"In the Hora chart (D2, the wealth chart), the wealth lords are weak, which weakens the wealth reading.",
 r_chalitMove:"{planet} works from house {house} in Bhava Chalit, not house {h2} in the Rasi chart.",
 r_moonIncome:"From the Moon too, the 11th lord is {planet}, in house {house}, which supports the income reading.",
 r_jupAsp5:"Jupiter aspects the 5th house of speculation.",
 rule_D20:"12th from Karakamsha in D20 (Vimshamsa)",
 r_ishtD20:"In the Vimshamsa (D20, the worship chart), the 12th sign from the Karakamsha is {sign}. {planet} sits there, whose deity is {deity}.",
 r_ishtD20Empty:"In the Vimshamsa (D20, the worship chart), the 12th sign from the Karakamsha is {sign}. It is empty, so its lord {planet} decides, whose deity is {deity}."
},
hi:{
 predMoneyIshtTitle:"धन और इष्ट देवता",
 moneyWealthLabel:"धन और कितना",moneyIncomeLabel:"आय और कमाई",moneySavingLabel:"बचत या खर्च",moneySharesLabel:"शेयर बाज़ार",moneyDashaLabel:"धन का समय (दशा)",ishtLabel:"इष्ट देवता (अपने देवता)",
 level_great:"बहुत अच्छी",level_good:"अच्छी",level_comfortable:"ठीक-ठाक",level_modest:"साधारण",
 wealthText:"धन की संभावना {level} है। {strongLord} यहाँ सबसे मजबूत धन भाव का स्वामी है, {strongHouse}वें भाव में, जबकि {weakLord} सबसे कमजोर है, {weakHouse}वें भाव में। यह केवल सापेक्ष स्तर है, कभी रुपये की राशि नहीं। धन मुख्य रूप से धन भावों के स्वामियों की दशाओं में बढ़ता है।",
 wealthTextTied:"धन की संभावना {level} है। धन के स्वामी यहाँ बराबर मेल खाते हैं, कोई बाकियों से प्रबल नहीं। यह केवल एक सापेक्ष स्तर है, रुपये का आँकड़ा कभी नहीं। धन मुख्य रूप से धन स्वामियों की दशाओं में बढ़ता है।",
 incomeText:"आय मुख्य रूप से 11वें भाव के स्वामी {lord11} से आती है, जो {house11}वें भाव में है, और दूसरे भाव के स्वामी {lord2} से, जो {house2}वें भाव में है। {note}",
 incomeNote_steady:"आय स्थिर है और बढ़ सकती है।",
 incomeNote_uneven:"आय असमान है, कुछ समय में ज़्यादा और कुछ में कम।",
 incomeNote_weak:"इस कुंडली में आय कमजोर है, इसलिए स्थिर कमाई के लिए अतिरिक्त सावधानी चाहिए।",
 savingText:"{verdict} दूसरे भाव का स्वामी {lord2} {house2}वें भाव में है, और 12वें भाव का स्वामी {lord12} {house12}वें भाव में है। पैसा कैसे जाता है, यह भी उतना ही मायने रखता है जितना कि वह कैसे रुकता है।",
 verdict_saver:"आप खर्च से ज़्यादा बचत करते हैं।",verdict_balanced:"आप बचत और खर्च लगभग बराबर करते हैं।",verdict_spender:"आप बचत से ज़्यादा खर्च करते हैं।",
 sharesText:"शेयर बाज़ार के लिए उपयुक्तता {rating} है। 5वें भाव का स्वामी {lord5} {house5}वें भाव में है, बुध {mercuryState} है, और राहु {rahuHouse}वें भाव में है। यह केवल उपयुक्तता की रेटिंग है, लाभ का वादा कभी नहीं। बाज़ार में पैसा डूब भी सकता है।",
 rating_good:"अच्छी",rating_moderate:"मध्यम",rating_low:"कम, केवल छोटी सीखने वाली राशि के लिए",rating_poor:"खराब",
 merc_strong:"मजबूत",merc_average:"सामान्य",merc_weak:"कमजोर",
 dashaText:"अभी चल रही है: {md} महादशा, {ad} अंतर्दशा, {mdEnd} तक। धन के लिए अगला संकेतित समय {nextLord} का है, {nextStart} से {nextEnd} तक। दशा समय दिखाती है, निश्चित फल नहीं।",
 dashaTextNoNext:"अभी चल रही है: {md} महादशा, {ad} अंतर्दशा, {mdEnd} तक। 60 वर्ष की आयु से पहले धन की कोई और दशा संकेतित नहीं है। दशा समय दिखाती है, निश्चित फल नहीं।",
 dashaTextNoDasha:"इस कुंडली के लिए दशा नहीं निकाली जा सकी, इसलिए धन का कोई समय नहीं दिया जा रहा है।",
 ishtText:"आपके इष्ट देवता {first} हैं। कारकांश से 12वें भाव के नियम को सबसे ज़्यादा महत्व दिया गया है, और वह {first} की ओर इशारा करता है। नियम जिन अन्य देवताओं की ओर इशारा करते हैं, वे हैं: {rest}।",
ishtTextOnly:"आपके इष्ट देवता {first} हैं। कारकांश से 12वें भाव के नियम को सबसे ज़्यादा महत्व दिया गया है, और वह {first} की ओर इशारा करता है। नियम किसी अन्य देवता की ओर इशारा नहीं करते।",
 ishtCand:"{deity} ({rules})",
 deity_Shiva:"शिव",deity_Gauri:"गौरी (पार्वती)",deity_Skanda:"स्कंद (कार्तिकेय)",deity_Vishnu:"विष्णु",deity_Sambasiva:"सांबशिव (पार्वती सहित शिव)",deity_Lakshmi:"लक्ष्मी",deity_Durga:"दुर्गा",deity_Ganesha:"गणेश",
 rule_AK:"आत्मकारक",rule_12th:"कारकांश से 12वाँ (जैमिनि)",rule_5th:"5वें भाव का स्वामी",rule_5thIn:"5वें भाव में ग्रह",rule_Strongest:"सबसे मजबूत ग्रह",
 r_lordHouse:"{planet} {house}वें भाव का स्वामी है और {h2}वें भाव में है।",
 r_lordHouses:"{planet} {houses} भावों का स्वामी है और {h2}वें भाव में है।",
 r_planetInHouse:"{planet} {house}वें भाव में है।",
 r_planetStrong:"{planet} मजबूत है ({dignity})।",
 r_planetWeak:"{planet} कमजोर है ({dignity})।",
 r_planetCombust:"{planet} अस्त है, सूर्य के बहुत पास है, इसलिए उसका प्रभाव दब गया है।",
 r_deepCombust:"{planet} गहराई से अस्त है, अपने अस्त-सीमा के भीतर है, इसलिए उसका प्रभाव दबा नहीं, जला हुआ है।",
 r_planetRetro:"{planet} वक्री है, इसलिए उसके फल देर से आते हैं या दूसरी कोशिश के बाद आते हैं।",
 r_planetVarg:"{planet} वर्गोत्तम है, नवांश में भी उसी राशि में है, इसलिए उसका फल स्थिर है।",
 r_dhanaPair:"{a} और {b} जुड़े हुए हैं, धन के लिए यह धन योग है।",
 r_dhanaPairOneWay:"{a} {b} को देखता है, धन भावों के स्वामियों के बीच एकतरफा संबंध है।",
 r_lakshmi:"लक्ष्मी योग: मजबूत 9वें भाव का स्वामी केंद्र या त्रिकोण में है और लग्न का स्वामी भी मजबूत है।",
 r_lakshmiPartial:"9वें भाव का स्वामी केंद्र में मजबूत है, लेकिन लग्न का स्वामी मजबूत नहीं है, इसलिए लक्ष्मी योग केवल आंशिक है।",
 r_jupiterStrong:"धन के कारक गुरु मजबूत हैं।",
 r_jupiterWeak:"धन के कारक गुरु कमजोर हैं।",
 r_noDhana:"इस कुंडली में कोई धन योग धन स्वामियों को नहीं जोड़ता।",
 r_dashaNow:"अभी चल रही है: {md} महादशा, {ad} अंतर्दशा।",
 r_dashaWealth:"{planet} इस कुंडली के लिए धन भाव का स्वामी है, इसलिए उसकी दशा धन के मामले आगे ला सकती है।",
 r_dashaJupiter:"गुरु धन के कारक हैं, इसलिए उनकी दशा धन के मामले आगे ला सकती है।",
 r_12thLord:"{planet} खर्च के 12वें भाव का स्वामी है और {house}वें भाव में है।",
 r_venusSpend:"{house}वें भाव में शुक्र सुख-सुविधा और भोग पर खर्च की ओर इशारा करता है।",
 r_saturnSave:"दूसरे भाव के स्वामी के रूप में शनि सावधानी और बचत की आदत देता है।",
 r_eighthLord:"{planet} अचानक लाभ के 8वें भाव का स्वामी है और {house}वें भाव में है।",
 r_fifthEmpty:"5वें भाव में कोई ग्रह नहीं है।",
 r_eleventhEmpty:"11वें भाव में कोई ग्रह नहीं है।",
 r_moonMars:"चंद्रमा मंगल के साथ एक ही राशि में है, इसलिए बाज़ार के फैसले जल्दबाज़ी में हो सकते हैं।",
 r_moonRahu:"चंद्रमा राहु के साथ एक ही राशि में है, इसलिए बाज़ार के फैसले भावनात्मक हो सकते हैं।",
 r_moonSaturn:"चंद्रमा शनि के साथ एक ही राशि में है, इसलिए बाज़ार के फैसले डर और धीमेपन से भरे हो सकते हैं।",
 r_ishtAK:"आत्मकारक {planet} है, सात ग्रहों में सबसे ज़्यादा अंश वाला ग्रह, जिसके देवता {deity} हैं।",
 r_isht12th:"कारकांश से 12वीं राशि {sign} है। नवांश में वहाँ {planet} है, जिसके देवता {deity} हैं।",
 r_isht12thEmpty:"कारकांश से 12वीं राशि {sign} है। नवांश में वह खाली है, इसलिए उसका स्वामी {planet} तय करता है, जिसके देवता {deity} हैं।",
 r_isht12thAspect:"कारकांश से 12वीं राशि ({sign}) में कोई ग्रह नहीं है। नवांश में {planet} उसे देखता है, जिसके देवता {deity} हैं।",
 r_isht12thKetu:"कारकांश से 12वीं राशि में अकेला केतु है, इसलिए उसके बजाय राशि का स्वामी {planet} लिया गया है, जिसके देवता {deity} हैं।",
 r_isht5th:"5वें भाव का स्वामी {planet} है, जिसके देवता {deity} हैं।",
 r_isht5thIn:"{planet} 5वें भाव में है, जिसके देवता {deity} हैं।",
 r_ishtStrongest:"कुंडली में सबसे मजबूत ग्रह {planet} है, जिसके देवता {deity} हैं।",
 r_ishtAlt:"परंपरा में अन्य रूप भी हैं: सूर्य राम भी, चंद्रमा कृष्ण भी, मंगल हनुमान भी, गुरु दत्तात्रेय भी, शनि शिव भी।",
 r_unknownD9:"जन्म समय ज्ञात नहीं है, इसलिए इस फल का नवांश वाला भाग भरोसेमंद नहीं है।",
 r_unknownHouses:"जन्म समय ज्ञात नहीं है, इसलिए भाव चंद्रमा से गिने गए हैं, और यह फल कम निश्चित है।",
 r_d2Strong:"होरा कुंडली (D2, धन कुंडली) में धन भावों के स्वामी मजबूत हैं, जो धन के फल की पुष्टि करता है।",
 r_d2Weak:"होरा कुंडली (D2, धन कुंडली) में धन भावों के स्वामी कमजोर हैं, जो धन के फल को कमजोर करता है।",
 r_chalitMove:"भाव चलित में {planet} राशि कुंडली के {h2}वें भाव से नहीं, {house}वें भाव से फल देता है।",
 r_moonIncome:"चंद्रमा से भी 11वें भाव का स्वामी {planet} है, {house}वें भाव में, जो आय के फल की पुष्टि करता है।",
 r_jupAsp5:"गुरु अनुमान के 5वें भाव को देखता है।",
 rule_D20:"D20 (विंशांश) में कारकांश से 12वाँ",
 r_ishtD20:"विंशांश (D20, उपासना कुंडली) में कारकांश से 12वीं राशि {sign} है। वहाँ {planet} है, जिसके देवता {deity} हैं।",
 r_ishtD20Empty:"विंशांश (D20, उपासना कुंडली) में कारकांश से 12वीं राशि {sign} है। वह खाली है, इसलिए उसका स्वामी {planet} तय करता है, जिसके देवता {deity} हैं।"
},
bn:{
 predMoneyIshtTitle:"ধন ও ইষ্ট দেবতা",
 moneyWealthLabel:"ধন ও কতটা",moneyIncomeLabel:"আয় ও উপার্জন",moneySavingLabel:"সঞ্চয় না খরচ",moneySharesLabel:"শেয়ার বাজার",moneyDashaLabel:"ধনের সময় (দশা)",ishtLabel:"ইষ্ট দেবতা (নিজের দেবতা)",
 level_great:"খুব ভালো",level_good:"ভালো",level_comfortable:"মোটামুটি",level_modest:"সাধারণ",
 wealthText:"ধনের সম্ভাবনা {level}। {strongLord} এখানে সবচেয়ে শক্তিশালী ধন ভাবের অধিপতি, {strongHouse} নম্বর ভাবে, আর {weakLord} সবচেয়ে দুর্বল, {weakHouse} নম্বর ভাবে। এটি কেবল আপেক্ষিক স্তর, কখনও টাকার অঙ্ক নয়। ধন মূলত ধন ভাবের অধিপতিদের দশায় বাড়ে।",
 wealthTextTied:"ধনের সম্ভাবনা {level}। ধনের অধিপতিরা এখানে সমান, কেউ বাকিদের চেয়ে শক্তিশালী নয়। এটি শুধু একটি আপেক্ষিক স্তর, টাকার অঙ্ক কখনও নয়। ধন মূলত ধনের অধিপতিদের দশায় বাড়ে।",
 incomeText:"আয় মূলত ১১শ ভাবের অধিপতি {lord11} থেকে আসে, যে {house11} নম্বর ভাবে আছে, এবং ২য় ভাবের অধিপতি {lord2} থেকে, যে {house2} নম্বর ভাবে আছে। {note}",
 incomeNote_steady:"আয় স্থির এবং বাড়তে পারে।",
 incomeNote_uneven:"আয় অসম, কিছু সময়ে বেশি ও কিছু সময়ে কম।",
 incomeNote_weak:"এই কুণ্ডলীতে আয় দুর্বল, তাই স্থির উপার্জনের জন্য বাড়তি সতর্কতা দরকার।",
 savingText:"{verdict} ২য় ভাবের অধিপতি {lord2} {house2} নম্বর ভাবে আছে, এবং ১২শ ভাবের অধিপতি {lord12} {house12} নম্বর ভাবে আছে। টাকা কীভাবে যায়, তা-ও ততটাই গুরুত্বপূর্ণ, যতটা কীভাবে থাকে।",
 verdict_saver:"আপনি খরচের চেয়ে বেশি সঞ্চয় করেন।",verdict_balanced:"আপনি সঞ্চয় ও খরচ প্রায় সমান করেন।",verdict_spender:"আপনি সঞ্চয়ের চেয়ে বেশি খরচ করেন।",
 sharesText:"শেয়ার বাজারের জন্য উপযুক্ততা {rating}। ৫ম ভাবের অধিপতি {lord5} {house5} নম্বর ভাবে আছে, বুধ {mercuryState}, এবং রাহু {rahuHouse} নম্বর ভাবে আছে। এটি কেবল উপযুক্ততার রেটিং, লাভের প্রতিশ্রুতি কখনও নয়। বাজারে টাকা ডুবতেও পারে।",
 rating_good:"ভালো",rating_moderate:"মাঝারি",rating_low:"কম, শুধু ছোট শেখার অঙ্কের জন্য",rating_poor:"খারাপ",
 merc_strong:"শক্তিশালী",merc_average:"সাধারণ",merc_weak:"দুর্বল",
 dashaText:"এখন চলছে: {md} মহাদশা, {ad} অন্তর্দশা, {mdEnd} পর্যন্ত। ধনের জন্য পরের নির্দেশিত সময় {nextLord}-এর, {nextStart} থেকে {nextEnd} পর্যন্ত। দশা সময় দেখায়, নিশ্চিত ফল নয়।",
 dashaTextNoNext:"এখন চলছে: {md} মহাদশা, {ad} অন্তর্দশা, {mdEnd} পর্যন্ত। ৬০ বছর বয়সের আগে ধনের আর কোনো দশা নির্দেশিত হয়নি। দশা সময় দেখায়, নিশ্চিত ফল নয়।",
 dashaTextNoDasha:"এই কুণ্ডলীর জন্য দশা বের করা যায়নি, তাই ধনের কোনো সময় দেওয়া হচ্ছে না।",
 ishtText:"আপনার ইষ্ট দেবতা {first}। কারকাংশ থেকে ১২শ ভাবের নিয়মকে সবচেয়ে বেশি গুরুত্ব দেওয়া হয়েছে, এবং তা {first}-এর দিকে ইঙ্গিত করে। নিয়মগুলি যে অন্য দেবতাদের দিকে ইঙ্গিত করে, তাঁরা হলেন: {rest}।",
ishtTextOnly:"আপনার ইষ্ট দেবতা {first}। কারকাংশ থেকে ১২শ ভাবের নিয়মকে সবচেয়ে বেশি গুরুত্ব দেওয়া হয়েছে, এবং তা {first}-এর দিকে ইঙ্গিত করে। নিয়মগুলি আর কোনো দেবতার দিকে ইঙ্গিত করে না।",
 ishtCand:"{deity} ({rules})",
 deity_Shiva:"শিব",deity_Gauri:"গৌরী (পার্বতী)",deity_Skanda:"স্কন্দ (কার্তিকেয়)",deity_Vishnu:"বিষ্ণু",deity_Sambasiva:"সাম্বশিব (পার্বতী সহ শিব)",deity_Lakshmi:"লক্ষ্মী",deity_Durga:"দুর্গা",deity_Ganesha:"গণেশ",
 rule_AK:"আত্মকারক",rule_12th:"কারকাংশ থেকে ১২শ (জৈমিনি)",rule_5th:"৫ম ভাবের অধিপতি",rule_5thIn:"৫ম ভাবে গ্রহ",rule_Strongest:"সবচেয়ে শক্তিশালী গ্রহ",
 r_lordHouse:"{planet} {house} নম্বর ভাবের অধিপতি এবং {h2} নম্বর ভাবে আছে।",
 r_lordHouses:"{planet} {houses} নম্বর ভাবের অধিপতি এবং {h2} নম্বর ভাবে আছে।",
 r_planetInHouse:"{planet} {house} নম্বর ভাবে আছে।",
 r_planetStrong:"{planet} শক্তিশালী ({dignity})।",
 r_planetWeak:"{planet} দুর্বল ({dignity})।",
 r_planetCombust:"{planet} অস্ত, সূর্যের খুব কাছে আছে, তাই তার প্রভাব চাপা পড়েছে।",
 r_deepCombust:"{planet} গভীরভাবে অস্ত, নিজের অস্ত-সীমার ভেতরে আছে, তাই তার প্রভাব শুধু চাপা নয়, পুড়ে গেছে।",
 r_planetRetro:"{planet} বক্রী, তাই তার ফল দেরিতে আসে বা দ্বিতীয় চেষ্টার পর আসে।",
 r_planetVarg:"{planet} বর্গোত্তম, নবাংশেও একই রাশিতে আছে, তাই তার ফল স্থির।",
 r_dhanaPair:"{a} ও {b} যুক্ত, ধনের জন্য এটি ধন যোগ।",
 r_dhanaPairOneWay:"{a} {b}-কে দেখছে, ধন ভাবের অধিপতিদের মধ্যে একতরফা সম্পর্ক।",
 r_lakshmi:"লক্ষ্মী যোগ: শক্তিশালী ৯ম ভাবের অধিপতি কেন্দ্র বা ত্রিকোণে আছে এবং লগ্নের অধিপতিও শক্তিশালী।",
 r_lakshmiPartial:"৯ম ভাবের অধিপতি কেন্দ্রে শক্তিশালী, কিন্তু লগ্নের অধিপতি শক্তিশালী নয়, তাই লক্ষ্মী যোগ কেবল আংশিক।",
 r_jupiterStrong:"ধনের কারক বৃহস্পতি শক্তিশালী।",
 r_jupiterWeak:"ধনের কারক বৃহস্পতি দুর্বল।",
 r_noDhana:"এই কুণ্ডলীতে কোনো ধন যোগ ধনের অধিপতিদের যুক্ত করে না।",
 r_dashaNow:"এখন চলছে: {md} মহাদশা, {ad} অন্তর্দশা।",
 r_dashaWealth:"{planet} এই কুণ্ডলীর জন্য ধন ভাবের অধিপতি, তাই তার দশা ধনের বিষয় এগিয়ে আনতে পারে।",
 r_dashaJupiter:"বৃহস্পতি ধনের কারক, তাই তার দশা ধনের বিষয় এগিয়ে আনতে পারে।",
 r_12thLord:"{planet} খরচের ১২শ ভাবের অধিপতি এবং {house} নম্বর ভাবে আছে।",
 r_venusSpend:"{house} নম্বর ভাবে শুক্র সুখ-সুবিধা ও ভোগে খরচের দিকে ইঙ্গিত করে।",
 r_saturnSave:"২য় ভাবের অধিপতি হিসেবে শনি সতর্ক ও সঞ্চয়ী অভ্যাস দেয়।",
 r_eighthLord:"{planet} হঠাৎ লাভের ৮ম ভাবের অধিপতি এবং {house} নম্বর ভাবে আছে।",
 r_fifthEmpty:"৫ম ভাবে কোনো গ্রহ নেই।",
 r_eleventhEmpty:"১১শ ভাবে কোনো গ্রহ নেই।",
 r_moonMars:"চন্দ্র মঙ্গলের সঙ্গে একই রাশিতে আছে, তাই বাজারের সিদ্ধান্ত তাড়াহুড়োয় হতে পারে।",
 r_moonRahu:"চন্দ্র রাহুর সঙ্গে একই রাশিতে আছে, তাই বাজারের সিদ্ধান্ত আবেগপ্রবণ হতে পারে।",
 r_moonSaturn:"চন্দ্র শনির সঙ্গে একই রাশিতে আছে, তাই বাজারের সিদ্ধান্ত ভয় ও ধীরগতিতে ভরা হতে পারে।",
 r_ishtAK:"আত্মকারক {planet}, সাত গ্রহের মধ্যে সবচেয়ে বেশি ডিগ্রির গ্রহ, যার দেবতা {deity}।",
 r_isht12th:"কারকাংশ থেকে ১২শ রাশি {sign}। নবাংশে সেখানে {planet} আছে, যার দেবতা {deity}।",
 r_isht12thEmpty:"কারকাংশ থেকে ১২শ রাশি {sign}। নবাংশে তা খালি, তাই তার অধিপতি {planet} সিদ্ধান্ত দেয়, যার দেবতা {deity}।",
 r_isht12thAspect:"কারকাংশ থেকে ১২শ রাশিতে ({sign}) কোনো গ্রহ নেই। নবাংশে {planet} তাকে দেখছে, যার দেবতা {deity}।",
 r_isht12thKetu:"কারকাংশ থেকে ১২শ রাশিতে একা কেতু আছে, তাই তার বদলে রাশির অধিপতি {planet} নেওয়া হয়েছে, যার দেবতা {deity}।",
 r_isht5th:"৫ম ভাবের অধিপতি {planet}, যার দেবতা {deity}।",
 r_isht5thIn:"{planet} ৫ম ভাবে আছে, যার দেবতা {deity}।",
 r_ishtStrongest:"কুণ্ডলীতে সবচেয়ে শক্তিশালী গ্রহ {planet}, যার দেবতা {deity}।",
 r_ishtAlt:"পরম্পরায় অন্য রূপও আছে: সূর্য রামও, চন্দ্র কৃষ্ণও, মঙ্গল হনুমানও, বৃহস্পতি দত্তাত্রেয়ও, শনি শিবও।",
 r_unknownD9:"জন্ম সময় জানা নেই, তাই এই ফলের নবাংশ অংশ নির্ভরযোগ্য নয়।",
 r_unknownHouses:"জন্ম সময় জানা নেই, তাই ভাবগুলি চন্দ্র থেকে গোনা হয়েছে, এবং এই ফল কম নিশ্চিত।",
 r_d2Strong:"হোরা কুণ্ডলীতে (D2, ধনের কুণ্ডলী) ধন ভাবের অধিপতিরা শক্তিশালী, যা ধনের ফলকে নিশ্চিত করে।",
 r_d2Weak:"হোরা কুণ্ডলীতে (D2, ধনের কুণ্ডলী) ধন ভাবের অধিপতিরা দুর্বল, যা ধনের ফলকে দুর্বল করে।",
 r_chalitMove:"ভাব চলিতে {planet} রাশি কুণ্ডলীর {h2} নম্বর ভাব থেকে নয়, {house} নম্বর ভাব থেকে ফল দেয়।",
 r_moonIncome:"চন্দ্র থেকেও ১১শ ভাবের অধিপতি {planet}, {house} নম্বর ভাবে, যা আয়ের ফলকে সমর্থন করে।",
 r_jupAsp5:"বৃহস্পতি অনুমানের ৫ম ভাবকে দেখছে।",
 rule_D20:"D20 (বিংশাংশ)-এ কারকাংশ থেকে ১২শ",
 r_ishtD20:"বিংশাংশে (D20, উপাসনা কুণ্ডলী) কারকাংশ থেকে ১২শ রাশি {sign}। সেখানে {planet} আছে, যার দেবতা {deity}।",
 r_ishtD20Empty:"বিংশাংশে (D20, উপাসনা কুণ্ডলী) কারকাংশ থেকে ১২শ রাশি {sign}। তা খালি, তাই তার অধিপতি {planet} সিদ্ধান্ত দেয়, যার দেবতা {deity}।"
}};
/* Pick a string from this module's table, lang with English fallback,
   and fill {placeholders}. Internal use only; see the header note. */
function ptMI(key,params){
 var tbl=PSTR_moneyisht;
 var d=(typeof lang!=="undefined"&&tbl[lang])?tbl[lang]:tbl.en;
 var s=(d&&d[key]!=null)?d[key]:(tbl.en[key]!=null?tbl.en[key]:key);
 if(params){for(var k in params){s=s.split("{"+k+"}").join(String(params[k]));}}
 /* Bengali uses Bengali digits for numbers (the site's own Bengali
    strings do the same); chart labels such as D20 keep Latin digits. */
 if(typeof lang!=="undefined"&&lang==="bn"){
  var BD=["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  s=s.replace(/D20/g,"\u0001").replace(/[0-9]/g,function(d){return BD[+d];}).replace(/\u0001/g,"D20");
 }
 return s;
}
if(typeof window!=="undefined"){
 window.PSTR_moneyisht=PSTR_moneyisht;
 var _miPrevPt=(typeof window.pt==="function")?window.pt:null;
 window.pt=function(key,params){
  if(PSTR_moneyisht.en&&PSTR_moneyisht.en[key]!=null)return ptMI(key,params);
  if(_miPrevPt)return _miPrevPt(key,params);
  return key;
 };
}

/* ---------- helpers (mi_ prefix: nothing here redefines site globals) ---------- */
const MI_KENDRA_TRIKONA=[1,4,5,7,9,10];
const MI_DUSTHANA=[6,8,12];
const MI_GRAHAS=["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
/* Jaimini planet-to-deity mapping, Upadesa Sutras 1.2.72-81. Alternate
   forms (Sun also Rama, Moon also Krishna, Mars also Hanuman, Jupiter
   also Dattatreya, Saturn also Shiva) are listed in the Isht reasons,
   not used as separate candidates. */
const MI_DEITY={Sun:"Shiva",Moon:"Gauri",Mars:"Skanda",Mercury:"Vishnu",Jupiter:"Sambasiva",Venus:"Lakshmi",Saturn:"Vishnu",Rahu:"Durga",Ketu:"Ganesha"};
const MI_ASP={Jupiter:[0,4,6,8],Saturn:[0,2,6,9],Mars:[0,3,6,7]};
function miAspects(body,fromSign,toSign){var offs=MI_ASP[body]||[0,6];return offs.indexOf((toSign-fromSign+12)%12)>=0;}
function miPl(ch){var m={};for(var i=0;i<ch.planets.length;i++)m[ch.planets[i].body]=ch.planets[i];return m;}
function miLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function miHouseIn(sign,fromSign){return ((sign-fromSign+12)%12)+1;}
/* Planet strength, D1: dignity +3/1/-1/-3, vargottama +1, kendra/trikona
   house +1, dusthana house -1, combust -1. Retrograde is noted in the
   reasons, never scored: it delays, it does not weaken by itself. */
function miStrength(p){
 if(!p)return 0;
 var s=0;
 if(p.exalted)s+=3; else if(p.debilitated)s-=3;
 else if(p.dignity==="Own sign"||p.dignity==="Moolatrikona")s+=3;
 else if(p.dignity==="Friend's sign")s+=1;
 else if(p.dignity==="Enemy's sign")s-=1;
 if(p.varg)s+=1;
 if(MI_KENDRA_TRIKONA.indexOf(p.house)>=0)s+=1;
 if(MI_DUSTHANA.indexOf(p.house)>=0)s-=1;
 if(p.combust)s-=1;
 return s;
}
function miD9Lagna(ch){
 var ascSign=ch.unknown?Math.floor(ch.planets[1].sid/30):(ch.ascSign!=null?ch.ascSign:Math.floor(ch.planets[1].sid/30));
 var ascDeg=ch.unknown?(ch.planets[1].sid%30):((ch.ascSid!=null?ch.ascSid:ch.planets[1].sid)%30);
 return navamsaSign(ascSign,ascDeg);
}
function miD9House(ch,d9Lagna,body){var p=miPl(ch)[body];if(!p)return null;return miHouseIn(p.d9,d9Lagna);}
/* Strength of a planet in the Navamsa, judged by its D9 sign dignity
   and its D9 house. Used only to order Isht candidates and D9 checks. */
function miD9Strength(ch,body){
 var p=miPl(ch)[body]; if(!p)return 0;
 var v=vargaOf(p.sid,9); var dg=dignityOf(body,p.d9,v.deg); var s=0;
 if(dg.exalted)s+=3; else if(dg.debilitated)s-=3;
 else if(dg.dignity==="Own sign"||dg.dignity==="Moolatrikona")s+=3;
 else if(dg.dignity==="Friend's sign")s+=1;
 else if(dg.dignity==="Enemy's sign")s-=1;
 var h=miD9House(ch,miD9Lagna(ch),body);
 if(MI_KENDRA_TRIKONA.indexOf(h)>=0)s+=1;
 if(MI_DUSTHANA.indexOf(h)>=0)s-=1;
 if(p.varg)s+=1;
 return s;
}
/* Divisional-chart helpers. refLon is the Ascendant longitude, or the
   Moon's when the time is unknown. vargaOf/div and dignityOf are the
   site's own functions. */
function miVargaLagna(ch,div){var ref=ch.unknown?ch.planets[1].sid:(ch.ascSid!=null?ch.ascSid:ch.planets[1].sid);return vargaOf(ref,div).sign;}
function miVargaSign(body,sid,div){return vargaOf(sid,div).sign;}
function miVargaHouse(ch,div,body){var p=miPl(ch)[body];if(!p)return null;return miHouseIn(vargaOf(p.sid,div).sign,miVargaLagna(ch,div));}
function miVargaStrength(ch,div,body){
 var p=miPl(ch)[body]; if(!p)return 0;
 var v=vargaOf(p.sid,div); var dg=dignityOf(body,v.sign,v.deg); var s=0;
 if(dg.exalted)s+=3; else if(dg.debilitated)s-=3;
 else if(dg.dignity==="Own sign"||dg.dignity==="Moolatrikona")s+=3;
 else if(dg.dignity==="Friend's sign")s+=1;
 else if(dg.dignity==="Enemy's sign")s-=1;
 var h=miVargaHouse(ch,div,body);
 if(MI_KENDRA_TRIKONA.indexOf(h)>=0)s+=1;
 if(MI_DUSTHANA.indexOf(h)>=0)s-=1;
 return s;
}
/* Sambandha (connection) between two planets: conjunction, sign
   exchange, mutual aspect, or a one-sided aspect. Whole-sign aspects,
   Jupiter 5/7/9, Saturn 3/7/10, Mars 4/7/8, all others 7th only. */
function miSambandha(ch,a,b){
 if(a===b)return null;
 var pl=miPl(ch), pa=pl[a], pb=pl[b]; if(!pa||!pb)return null;
 if(pa.sign===pb.sign)return "conjunction";
 if(LORDS[pa.sign]===b&&LORDS[pb.sign]===a)return "exchange";
 var ab=miAspects(a,pa.sign,pb.sign), ba=miAspects(b,pb.sign,pa.sign);
 if(ab&&ba)return "mutual";
 if(ab||ba)return "aspect";
 return null;
}
function miFmt(d){
 try{var loc=(typeof lang!=="undefined"&&lang==="hi")?"hi-IN":(typeof lang!=="undefined"&&lang==="bn")?"bn-IN":"en-IN";
  return new Intl.DateTimeFormat(loc,{month:"short",year:"numeric"}).format(d);}
 catch(e){return d.toISOString().slice(0,7);}
}
function miDigName(d){try{return digName(d);}catch(e){return d;}}
function miPlanetStateReasons(pl,body,reasons){
 var p=pl[body]; if(!p)return;
 var s=miStrength(p);
 if(s>=2)reasons.push(ptMI("r_planetStrong",{planet:planetName(body),dignity:miDigName(p.dignity)}));
 else if(s<=-2)reasons.push(ptMI("r_planetWeak",{planet:planetName(body),dignity:miDigName(p.dignity)}));
 if(p.combust)reasons.push(ptMI("r_planetCombust",{planet:planetName(body)}));
 if(p.retro)reasons.push(ptMI("r_planetRetro",{planet:planetName(body)}));
 if(p.varg)reasons.push(ptMI("r_planetVarg",{planet:planetName(body)}));
}
/* ---------- the computation ---------- */
function miCompute(ch){
 var pl=miPl(ch);
 var l1=miLordOf(ch,1), l2=miLordOf(ch,2), l5=miLordOf(ch,5), l8=miLordOf(ch,8),
     l9=miLordOf(ch,9), l11=miLordOf(ch,11), l12=miLordOf(ch,12), l10=miLordOf(ch,10);
 var wealthLords=[l2,l5,l9,l11];
 var uniqWealth=[]; for(var i=0;i<wealthLords.length;i++)if(uniqWealth.indexOf(wealthLords[i])<0)uniqWealth.push(wealthLords[i]);
 var items=[];
 var unknownNote=ch.unknown?ptMI("r_unknownHouses"):null;
 /* ----- 1. Wealth level and Dhana yogas (D1 + D2 Hora + Chalit) ----- */
 var wReasons=[], wScore=0, foundDhana=false;
 if(unknownNote)wReasons.push(unknownNote);
 var lordPts={};
 for(var wi=0;wi<uniqWealth.length;wi++){
  var b=uniqWealth[wi], p=pl[b], s=miStrength(p), pts=0;
  if(s>=2)pts+=2;
  if(MI_KENDRA_TRIKONA.indexOf(p.house)>=0)pts+=1;
  if(p.debilitated)pts-=2;
  if(MI_DUSTHANA.indexOf(p.house)>=0)pts-=1;
  lordPts[b]=pts; wScore+=pts;
  var housesFor={}; housesFor[l2]=2; housesFor[l5]=5; housesFor[l9]=9; housesFor[l11]=11;
  /* One planet can rule two wealth houses (Mercury rules the 2nd and
     the 5th for Taurus lagna). List every house it rules. */
  var ruledByB=[2,5,9,11].filter(function(h){return miLordOf(ch,h)===b;});
  var joinWord=(typeof lang!=="undefined"&&lang==="hi")?" और ":((typeof lang!=="undefined"&&lang==="bn")?" ও ":" and ");
  if(ruledByB.length>1)wReasons.push(ptMI("r_lordHouses",{planet:planetName(b),houses:ruledByB.join(joinWord),h2:p.house}));
  else wReasons.push(ptMI("r_lordHouse",{planet:planetName(b),house:housesFor[b],h2:p.house}));
  miPlanetStateReasons(pl,b,wReasons);
 }
 for(var ai=0;ai<uniqWealth.length;ai++)for(var bi=ai+1;bi<uniqWealth.length;bi++){
  var rel=miSambandha(ch,uniqWealth[ai],uniqWealth[bi]);
  if(rel==="conjunction"||rel==="exchange"||rel==="mutual"){wScore+=2;foundDhana=true;
   wReasons.push(ptMI("r_dhanaPair",{a:planetName(uniqWealth[ai]),b:planetName(uniqWealth[bi])}));}
  else if(rel==="aspect"){wScore+=1;foundDhana=true;
   wReasons.push(ptMI("r_dhanaPairOneWay",{a:planetName(uniqWealth[ai]),b:planetName(uniqWealth[bi])}));}
 }
 if(!foundDhana)wReasons.push(ptMI("r_noDhana"));
 var p9=pl[l9], p1=pl[l1];
 var lakshmiFull=miStrength(p9)>=2&&MI_KENDRA_TRIKONA.indexOf(p9.house)>=0&&miStrength(p1)>=1;
 var lakshmiPart=!lakshmiFull&&miStrength(p9)>=2&&MI_KENDRA_TRIKONA.indexOf(p9.house)>=0;
 if(lakshmiFull){wScore+=2;wReasons.push(ptMI("r_lakshmi"));}
 else if(lakshmiPart){wScore+=1;wReasons.push(ptMI("r_lakshmiPartial"));}
 var jStr=miStrength(pl.Jupiter);
 if(jStr>=2){wScore+=1;wReasons.push(ptMI("r_jupiterStrong"));}
 else if(jStr<=-2){wScore-=1;wReasons.push(ptMI("r_jupiterWeak"));}
 /* Hora (D2), the wealth varga: the wealth lords judged again in D2.
    Two or more strong in D2 confirms the D1 reading (+1); two or more
    weak in D2 weakens it (-1). One strong, one weak cancels out. */
 var d2Strong=0, d2Weak=0;
 for(var di=0;di<uniqWealth.length;di++){
  var db=uniqWealth[di], dp=pl[db];
  var dv=vargaOf(dp.sid,2), ddg=dignityOf(db,dv.sign,dv.deg), dh=miVargaHouse(ch,2,db);
  var dStrong=(ddg.exalted||ddg.dignity==="Own sign"||ddg.dignity==="Moolatrikona")||(MI_KENDRA_TRIKONA.indexOf(dh)>=0&&ddg.dignity==="Friend's sign");
  var dWeak=ddg.debilitated||(MI_DUSTHANA.indexOf(dh)>=0&&ddg.dignity==="Enemy's sign");
  if(dStrong)d2Strong++; if(dWeak)d2Weak++;
 }
 if(d2Strong>=2){wScore+=1;wReasons.push(ptMI("r_d2Strong"));}
 else if(d2Weak>=2){wScore-=1;wReasons.push(ptMI("r_d2Weak"));}
 /* Bhava Chalit: the house a planet actually works from. A wealth lord
    that moves into a dusthana in Chalit loses a point; one that moves
    out of a dusthana into a kendra/trikona gains one. Counted once. */
 var chalitAdj=0;
 for(var ci=0;ci<uniqWealth.length;ci++){
  var cb=uniqWealth[ci], cp=pl[cb];
  if(cp.chalitHouse!=null&&cp.chalitHouse!==cp.house){
   wReasons.push(ptMI("r_chalitMove",{planet:planetName(cb),house:cp.chalitHouse,h2:cp.house}));
   if(chalitAdj===0){
    if(MI_DUSTHANA.indexOf(cp.chalitHouse)>=0&&MI_DUSTHANA.indexOf(cp.house)<0){chalitAdj=-1;}
    else if(MI_KENDRA_TRIKONA.indexOf(cp.chalitHouse)>=0&&MI_DUSTHANA.indexOf(cp.house)>=0){chalitAdj=1;}
   }
  }
 }
 wScore+=chalitAdj;
 var level=wScore>=8?"great":wScore>=6?"good":wScore>=4?"comfortable":"modest";
 var wStrength=wScore>=8?"strong":wScore>=5?"moderate":"weak";
 var strongestW=uniqWealth[0], weakestW=uniqWealth[0];
 for(var si=0;si<uniqWealth.length;si++){
  if(miStrength(pl[uniqWealth[si]])>miStrength(pl[strongestW]))strongestW=uniqWealth[si];
  if(miStrength(pl[uniqWealth[si]])<miStrength(pl[weakestW]))weakestW=uniqWealth[si];
 }
 items.push({label:ptMI("moneyWealthLabel"),
  text:(strongestW===weakestW
   ?ptMI("wealthTextTied",{level:ptMI("level_"+level)})
   :ptMI("wealthText",{level:ptMI("level_"+level),strongLord:planetName(strongestW),strongHouse:pl[strongestW].house,weakLord:planetName(weakestW),weakHouse:pl[weakestW].house})),
  strength:wStrength,reasons:wReasons});
 /* ----- 2. Income and earning (D1 + Moon chart cross-check) ----- */
 /* The astrologer's steps, in order (BPHS Ch. 13, 32). The 2nd house
    is what is held, the 11th is what arrives, Jupiter is the karaka
    of wealth, and a dhana yoga is the 2nd and 11th lords joined. The
    answer comes from fuWeigh(), step 10, the final weighing, not from
    adding points. */
 var iReasons=[], steps=[];
 iReasons.push(ptMI("r_lordHouse",{planet:planetName(l11),house:11,h2:pl[l11].house}));
 iReasons.push(ptMI("r_lordHouse",{planet:planetName(l2),house:2,h2:pl[l2].house}));
 /* Step 2 and 3. The 11th house and its lord: strong, or in a kendra
    or trikona, it brings gains; in a dusthana, or debilitated, it
    does not. */
 var s11=miStrength(pl[l11]), l11For=0, l11Ag=0;
 if(s11>=2)l11For++; else if(MI_KENDRA_TRIKONA.indexOf(pl[l11].house)>=0)l11For++;
 if(MI_DUSTHANA.indexOf(pl[l11].house)>=0)l11Ag++;
 if(pl[l11].debilitated)l11Ag++;
 steps.push(fuStep("The house and its lord (11th)",l11For>l11Ag?1:(l11Ag>l11For?-1:0),""));
 /* The 11th lord combust cannot carry steady income: the gain it
    promises is burnt out, so income comes unevenly until a
    supportive dasha. Any combustion counts, not only deep
    combustion: Mars sits 8.99 degrees from the Sun, inside its
    17 degree orb, so it is combust even though it is just outside
    the half-orb deep line. */
 if(typeof fuCombustInfo==="function"){
  try{
   const _ci=fuCombustInfo(ch,pl[l11]);
   if(_ci.combust){iReasons.push(ptMI(_ci.deep?"r_deepCombust":"r_planetCombust",{planet:planetName(l11)}));steps.push(fuStep("The 11th lord, combustion",-1,""));}
  }catch(e){}
 }
 /* Step 3. The 2nd lord: what is held. */
 var s2=miStrength(pl[l2]), l2For=0, l2Ag=0;
 if(s2>=2)l2For++;
 if(MI_KENDRA_TRIKONA.indexOf(pl[l2].house)>=0)l2For++;
 if(MI_DUSTHANA.indexOf(pl[l2].house)>=0)l2Ag++;
 steps.push(fuStep("The 2nd lord",l2For>l2Ag?1:(l2Ag>l2For?-1:0),""));
 /* Step 4. The karaka: Jupiter, in a kendra or trikona, grows wealth;
    in a dusthana it does not. */
 var juFor=0, juAg=0;
 if(MI_KENDRA_TRIKONA.indexOf(pl.Jupiter.house)>=0)juFor++;
 if(MI_DUSTHANA.indexOf(pl.Jupiter.house)>=0)juAg++;
 steps.push(fuStep("The karaka (Jupiter)",juFor>juAg?1:(juAg>juFor?-1:0),""));
 var in11=ch.planets.filter(function(p){return p.house===11;});
 if(!in11.length)iReasons.push(ptMI("r_eleventhEmpty"));
 for(var e11=0;e11<in11.length;e11++){
  iReasons.push(ptMI("r_planetInHouse",{planet:planetName(in11[e11].body),house:11}));
  if(["Jupiter","Venus","Mercury","Moon","Rahu"].indexOf(in11[e11].body)>=0)steps.push(fuStep("The 11th house, planet in it ("+planetName(in11[e11].body)+")",1,""));
 }
 iReasons.push(ptMI("r_lordHouse",{planet:planetName(l10),house:10,h2:pl[l10].house}));
 /* Step 3. The 10th lord: the work that earns the money. */
 var l10For=0, l10Ag=0;
 if(MI_DUSTHANA.indexOf(pl[l10].house)>=0)l10Ag++;
 else if(MI_KENDRA_TRIKONA.indexOf(pl[l10].house)>=0)l10For++;
 steps.push(fuStep("The 10th lord",l10For>l10Ag?1:(l10Ag>l10For?-1:0),""));
 miPlanetStateReasons(pl,l11,iReasons);
 miPlanetStateReasons(pl,l2,iReasons);
 /* Moon chart cross-check: the 11th lord counted from the Moon. If
    that planet is strong in D1 and sits in a kendra/trikona from the
    Moon, the income reading is confirmed. */
 var moonLagna=ch.moonSign;
 var l11Moon=LORDS[(moonLagna+10)%12];
 var p11Moon=pl[l11Moon];
 var h11Moon=miHouseIn(p11Moon.sign,moonLagna);
 if(miStrength(p11Moon)>=1&&MI_KENDRA_TRIKONA.indexOf(h11Moon)>=0){
  steps.push(fuStep("The Moon chart",1,""));
  iReasons.push(ptMI("r_moonIncome",{planet:planetName(l11Moon),house:h11Moon}));
 }
 /* Step 10. Final weighing. */
 var weigh=(typeof fuWeigh==="function")?fuWeigh(steps):{outcome:"mixed",summary:""};
 iReasons.push("Step 10. Final weighing: "+weigh.summary);
 var incNote=weigh.outcome==="favourable"?"steady":weigh.outcome==="mixed"?"uneven":"weak";
 var incStrength=weigh.outcome==="favourable"?"strong":weigh.outcome==="mixed"?"moderate":"weak";
 items.push({label:ptMI("moneyIncomeLabel"),
  text:ptMI("incomeText",{lord11:planetName(l11),house11:pl[l11].house,lord2:planetName(l2),house2:pl[l2].house,note:ptMI("incomeNote_"+incNote)}),
  strength:incStrength,reasons:iReasons});
 /* ----- 3. Saving or spending ----- */
 var svReasons=[], sav=0;
 svReasons.push(ptMI("r_lordHouse",{planet:planetName(l2),house:2,h2:pl[l2].house}));
 svReasons.push(ptMI("r_12thLord",{planet:planetName(l12),house:pl[l12].house}));
 if(l2==="Saturn"){sav+=1;svReasons.push(ptMI("r_saturnSave"));}
 if(miStrength(pl[l2])>=2)sav+=1;
 if(MI_DUSTHANA.indexOf(pl[l2].house)>=0)sav-=1;
 if(pl.Venus&&(pl.Venus.house===2||pl.Venus.house===12)){sav-=1;svReasons.push(ptMI("r_venusSpend",{house:pl.Venus.house}));}
 if(MI_KENDRA_TRIKONA.indexOf(pl[l12].house)>=0)sav+=1;
 else if(MI_DUSTHANA.indexOf(pl[l12].house)>=0)sav-=1;
 if(pl.Jupiter&&pl.Jupiter.house===12)sav-=1;
 if(pl.Jupiter&&pl.Jupiter.house===2)sav+=1;
 miPlanetStateReasons(pl,l2,svReasons);
 var verdict=sav>=2?"saver":sav<=-2?"spender":"balanced";
 var svStrength=Math.abs(sav)>=2?"moderate":"weak";
 items.push({label:ptMI("moneySavingLabel"),
  text:ptMI("savingText",{verdict:ptMI("verdict_"+verdict),lord2:planetName(l2),house2:pl[l2].house,lord12:planetName(l12),house12:pl[l12].house}),
  strength:svStrength,reasons:svReasons});
 return {pl:pl,l1:l1,l2:l2,l5:l5,l8:l8,l9:l9,l11:l11,l12:l12,l10:l10,wealthLords:wealthLords,uniqWealth:uniqWealth,items:items};
}

/* ---------- shares, dasha, isht (built on the miCompute context) ---------- */
function miSharesDashaIsht(ch,ctx){
 var pl=ctx.pl, items=ctx.items;
 var l2=ctx.l2, l5=ctx.l5, l8=ctx.l8, l9=ctx.l9, l11=ctx.l11;
 /* ----- 4. Share market: 5th house and lord, Mercury, Rahu, 8th ----- */
 var shReasons=[], sh=0;
 shReasons.push(ptMI("r_lordHouse",{planet:planetName(l5),house:5,h2:pl[l5].house}));
 var s5=miStrength(pl[l5]);
 if(pl[l5].debilitated)sh-=2;
 else if(MI_DUSTHANA.indexOf(pl[l5].house)>=0)sh-=1;
 else if(s5>=2)sh+=2;
 else if(MI_KENDRA_TRIKONA.indexOf(pl[l5].house)>=0)sh+=1;
 miPlanetStateReasons(pl,l5,shReasons);
 var in5=ch.planets.filter(function(p){return p.house===5;});
 if(!in5.length)shReasons.push(ptMI("r_fifthEmpty"));
 var in5Good=false;
 for(var i5=0;i5<in5.length;i5++){
  shReasons.push(ptMI("r_planetInHouse",{planet:planetName(in5[i5].body),house:5}));
  if(["Jupiter","Venus","Mercury","Moon","Rahu"].indexOf(in5[i5].body)>=0)in5Good=true;
 }
 if(in5Good)sh+=1;
 var mStr=miStrength(pl.Mercury);
 if(mStr>=2)sh+=2;
 else if(mStr<=-2)sh-=2;
 miPlanetStateReasons(pl,"Mercury",shReasons);
 shReasons.push(ptMI("r_planetInHouse",{planet:planetName("Rahu"),house:pl.Rahu.house}));
 if(pl.Rahu.house===5||pl.Rahu.house===11||pl.Rahu.house===2)sh+=1;
 else if(MI_DUSTHANA.indexOf(pl.Rahu.house)>=0)sh-=1;
 shReasons.push(ptMI("r_eighthLord",{planet:planetName(l8),house:pl[l8].house}));
 if(MI_KENDRA_TRIKONA.indexOf(pl[l8].house)>=0)sh+=1;
 else if(MI_DUSTHANA.indexOf(pl[l8].house)>=0)sh-=1;
 var rel511=miSambandha(ch,l5,l11);
 if(rel511){sh+=1;shReasons.push(ptMI("r_dhanaPair",{a:planetName(l5),b:planetName(l11)}));}
 var fifthSign=(ch.lagnaSign+4)%12;
 if(miAspects("Jupiter",pl.Jupiter.sign,fifthSign)){sh+=1;shReasons.push(ptMI("r_jupAsp5"));}
 var moonSign=pl.Moon.sign;
 if(pl.Mars.sign===moonSign){sh-=1;shReasons.push(ptMI("r_moonMars"));}
 else if(pl.Rahu.sign===moonSign){sh-=1;shReasons.push(ptMI("r_moonRahu"));}
 else if(pl.Saturn.sign===moonSign){sh-=1;shReasons.push(ptMI("r_moonSaturn"));}
 /* Bhava Chalit check on the 5th lord: if it works from a dusthana
    in Chalit, speculation is shakier than the Rasi chart suggests. */
 if(pl[l5].chalitHouse!=null&&pl[l5].chalitHouse!==pl[l5].house){
  shReasons.push(ptMI("r_chalitMove",{planet:planetName(l5),house:pl[l5].chalitHouse,h2:pl[l5].house}));
  if(MI_DUSTHANA.indexOf(pl[l5].chalitHouse)>=0&&MI_DUSTHANA.indexOf(pl[l5].house)<0)sh-=1;
  else if(MI_KENDRA_TRIKONA.indexOf(pl[l5].chalitHouse)>=0&&MI_DUSTHANA.indexOf(pl[l5].house)>=0)sh+=1;
 }
 var rating=sh>=5?"good":sh>=3?"moderate":sh>=1?"low":"poor";
 var shStrength=sh>=5?"strong":sh>=3?"moderate":"weak";
 var mState=mStr>=2?"strong":mStr<=-2?"weak":"average";
 items.push({label:ptMI("moneySharesLabel"),
  text:ptMI("sharesText",{rating:ptMI("rating_"+rating),lord5:planetName(l5),house5:pl[l5].house,mercuryState:ptMI("merc_"+mState),rahuHouse:pl.Rahu.house}),
  strength:shStrength,reasons:shReasons});
 /* ----- 5. Money timing (Vimshottari dasha, never in the past) ----- */
 var dReasons=[];
 var dashaOk=(typeof vimshottari==="function"&&typeof dashaAt==="function"&&typeof antardashas==="function"&&ch.birthDate);
 if(dashaOk){
  var mds=vimshottari(ch.birthDate,ch.planets[1].sid);
  var now=new Date();
  var cur=dashaAt(mds,now);
  if(cur){
   dReasons.push(ptMI("r_dashaNow",{md:planetName(cur.md),ad:cur.ad?planetName(cur.ad):""}));
   if(cur.ad&&ctx.wealthLords.indexOf(cur.ad)>=0)dReasons.push(ptMI("r_dashaWealth",{planet:planetName(cur.ad)}));
   else if(cur.ad==="Jupiter")dReasons.push(ptMI("r_dashaJupiter"));
   var next=null;
   var limit=ch.birthDate.getTime()+60*365.25*86400000;
   outer:
   for(var mi=0;mi<mds.length;mi++){
    var ads=antardashas(mds[mi]);
    for(var ai2=0;ai2<ads.length;ai2++){
     var ad=ads[ai2];
     if(ad.start.getTime()<now.getTime())continue;
     if(ad.start.getTime()>limit)break outer;
     if(ctx.wealthLords.indexOf(ad.ad)>=0||ad.ad==="Jupiter"){next=ad;break outer;}
    }
   }
   if(next){
    if(ctx.wealthLords.indexOf(next.ad)>=0)dReasons.push(ptMI("r_dashaWealth",{planet:planetName(next.ad)}));
    else dReasons.push(ptMI("r_dashaJupiter"));
    items.push({label:ptMI("moneyDashaLabel"),
     text:ptMI("dashaText",{md:planetName(cur.md),ad:cur.ad?planetName(cur.ad):"",mdEnd:miFmt(cur.end),nextLord:planetName(next.ad),nextStart:miFmt(next.start),nextEnd:miFmt(next.end)}),
     strength:"moderate",reasons:dReasons});
   }else{
    items.push({label:ptMI("moneyDashaLabel"),
     text:ptMI("dashaTextNoNext",{md:planetName(cur.md),ad:cur.ad?planetName(cur.ad):"",mdEnd:miFmt(cur.end)}),
     strength:"weak",reasons:dReasons});
   }
  }else{
   items.push({label:ptMI("moneyDashaLabel"),text:ptMI("dashaTextNoDasha"),strength:"unclear",reasons:[]});
  }
 }else{
  items.push({label:ptMI("moneyDashaLabel"),text:ptMI("dashaTextNoDasha"),strength:"unclear",reasons:[]});
 }
 /* ----- 6. Isht Devta: AK, 12th from Karakamsha in D9 and D20,
    5th lord and planets in the 5th, strongest planet ----- */
 var ishtReasons=[];
 if(ch.unknown)ishtReasons.push(ptMI("r_unknownD9"));
 var cands=[];
 function addCand(body,ruleKey,weight){
  var deity=MI_DEITY[body]; if(!deity)return;
  for(var ci=0;ci<cands.length;ci++)if(cands[ci].deity===deity){
   cands[ci].weight+=weight;
   if(cands[ci].rules.indexOf(ptMI(ruleKey))<0)cands[ci].rules.push(ptMI(ruleKey));
   return;
  }
  cands.push({deity:deity,weight:weight,rules:[ptMI(ruleKey)],order:cands.length});
 }
 var ak=null, akDeg=-1;
 for(var gi=0;gi<MI_GRAHAS.length;gi++){
  var gb=MI_GRAHAS[gi], gp=pl[gb];
  if(gp&&gp.deg>akDeg){akDeg=gp.deg;ak=gb;}
 }
 if(ak){
  ishtReasons.push(ptMI("r_ishtAK",{planet:planetName(ak),deity:ptMI("deity_"+MI_DEITY[ak])}));
  addCand(ak,"rule_AK",3);
 }
 if(!ch.unknown&&ak){
  var d9Lagna=miD9Lagna(ch);
  var kara=pl[ak].d9;
  var sign12=(kara+11)%12;
  var occ=ch.planets.filter(function(p){return p.d9===sign12;});
  var asp=ch.planets.filter(function(p){return p.d9!==sign12&&miAspects(p.body,p.d9,sign12);});
  occ.sort(function(a,b){return miD9Strength(ch,b.body)-miD9Strength(ch,a.body);});
  asp.sort(function(a,b){return miD9Strength(ch,b.body)-miD9Strength(ch,a.body);});
  if(occ.length===1&&occ[0].body==="Ketu"){
   var lord12=LORDS[sign12];
   ishtReasons.push(ptMI("r_isht12thKetu",{planet:planetName(lord12),deity:ptMI("deity_"+MI_DEITY[lord12])}));
   addCand(lord12,"rule_12th",4);
  }else if(occ.length){
   for(var oi=0;oi<occ.length;oi++){
    ishtReasons.push(ptMI("r_isht12th",{sign:signName(sign12),planet:planetName(occ[oi].body),deity:ptMI("deity_"+MI_DEITY[occ[oi].body])}));
    addCand(occ[oi].body,"rule_12th",4);
   }
  }else if(asp.length){
   ishtReasons.push(ptMI("r_isht12thAspect",{sign:signName(sign12),planet:planetName(asp[0].body),deity:ptMI("deity_"+MI_DEITY[asp[0].body])}));
   addCand(asp[0].body,"rule_12th",4);
  }else{
   var lord12b=LORDS[sign12];
   ishtReasons.push(ptMI("r_isht12thEmpty",{sign:signName(sign12),planet:planetName(lord12b),deity:ptMI("deity_"+MI_DEITY[lord12b])}));
   addCand(lord12b,"rule_12th",4);
  }
  /* Vimshamsa (D20), the worship varga: the same 12th-from-Karakamsha
     reading in D20 is a cross-check on the D9 result, never a
     replacement for it. */
  var akD20=miVargaSign(ak,pl[ak].sid,20);
  var sign12d20=(akD20+11)%12;
  var occ20=ch.planets.filter(function(p){return miVargaSign(p.body,p.sid,20)===sign12d20;});
  occ20.sort(function(a,b){return miVargaStrength(ch,20,b.body)-miVargaStrength(ch,20,a.body);});
  if(occ20.length){
   ishtReasons.push(ptMI("r_ishtD20",{sign:signName(sign12d20),planet:planetName(occ20[0].body),deity:ptMI("deity_"+MI_DEITY[occ20[0].body])}));
   addCand(occ20[0].body,"rule_D20",2);
  }else{
   var lord20=LORDS[sign12d20];
   ishtReasons.push(ptMI("r_ishtD20Empty",{sign:signName(sign12d20),planet:planetName(lord20),deity:ptMI("deity_"+MI_DEITY[lord20])}));
   addCand(lord20,"rule_D20",2);
  }
 }
 var l5b=ctx.l5;
 ishtReasons.push(ptMI("r_isht5th",{planet:planetName(l5b),deity:ptMI("deity_"+MI_DEITY[l5b])}));
 addCand(l5b,"rule_5th",2);
 var in5b=ch.planets.filter(function(p){return p.house===5;});
 for(var i5b=0;i5b<in5b.length;i5b++){
  ishtReasons.push(ptMI("r_isht5thIn",{planet:planetName(in5b[i5b].body),deity:ptMI("deity_"+MI_DEITY[in5b[i5b].body])}));
  addCand(in5b[i5b].body,"rule_5thIn",1);
 }
 var strongest=null, strongestScore=-99;
 for(var si2=0;si2<ch.planets.length;si2++){
  var sp=ch.planets[si2], ss=miStrength(sp);
  if(ss>strongestScore||(ss===strongestScore&&strongest&&sp.deg>pl[strongest].deg)){strongestScore=ss;strongest=sp.body;}
 }
 if(strongest){
  ishtReasons.push(ptMI("r_ishtStrongest",{planet:planetName(strongest),deity:ptMI("deity_"+MI_DEITY[strongest])}));
  addCand(strongest,"rule_Strongest",1);
 }
 ishtReasons.push(ptMI("r_ishtAlt"));
 cands.sort(function(a,b){return b.weight-a.weight||a.order-b.order;});
 var list=cands.map(function(c){return ptMI("ishtCand",{deity:ptMI("deity_"+c.deity),rules:c.rules.join(", ")});}).join(", ");
 var firstCand=cands.length?ptMI("deity_"+cands[0].deity):"";
 var restList=cands.length>1?cands.slice(1).map(function(c){return ptMI("ishtCand",{deity:ptMI("deity_"+c.deity),rules:c.rules.join(", ")});}).join(", "):"";
 items.push({label:ptMI("ishtLabel"),
  text:ptMI(restList?"ishtText":"ishtTextOnly",{first:firstCand,rest:restList,list:list}),
  strength:ch.unknown?"unclear":"moderate",reasons:ishtReasons});
 return items;
}
function computeMoneyIsht(ch){
 if(!ch||!ch.planets||!ch.planets.length||ch.lagnaSign==null)return null;
 try{
  var ctx=miCompute(ch);
  var items=miSharesDashaIsht(ch,ctx);
  /* Full factors in every "Why" fold (predict-full.js): degrees,
     nakshatras and their lords, combustion orbs, vargottama, Chalit
     cusp distances, D9 and the topic's vargas, graha drishti. Items
     are in a fixed order: wealth, income, saving, shares, money
     timing (dasha), Isht Devta. */
  if(typeof fuAdd==="function"){
   const _fuMap=[
    [["Saturn","Mercury","Venus","Mars","Jupiter"],[2,5,9,11],[2,9]],
    [["Mars","Saturn","Jupiter"],[11,2,10],[2,9]],
    [["Saturn","Jupiter"],[2,12],[2,9]],
    [["Venus","Mercury","Rahu","Sun"],[5,8],[9]],
    [["Rahu","Jupiter"],[11],[9]],
    [["Sun","Saturn","Venus","Moon"],[12,5],[20,9]]
   ];
   for(let i=0;i<items.length&&i<_fuMap.length;i++){
    try{fuAdd(ch,[items[i]],_fuMap[i][0],_fuMap[i][1],_fuMap[i][2]);}catch(e){}
   }
  }
  return {id:"moneyisht",titleKey:"predMoneyIshtTitle",items:items};
 }catch(e){return null;}
}
if(typeof window!=="undefined"){
 window.PRED_SECTIONS=window.PRED_SECTIONS||[];
 var _miHave=false;
 for(var pi=0;pi<window.PRED_SECTIONS.length;pi++)if(window.PRED_SECTIONS[pi].id==="moneyisht")_miHave=true;
 if(!_miHave)window.PRED_SECTIONS.push({id:"moneyisht",compute:computeMoneyIsht});
}
