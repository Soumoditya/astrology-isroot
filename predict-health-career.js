/* predict-health-career.js: health tendencies, study subjects and career.
   Method files: methods/health.md, methods/study-subjects.md, methods/career.md.
   Full-chart rebuild (17 Nov 2026, Build 2026-11-17f): every topic is
   now read the way a classical astrologer reads it, step by step
   (lagna lord, house, house lord, karaka, divisional chart, navamsa,
   dasha, yogas, final weighing with cancellation), using
   predict-full.js. hcScore is one planet's step reading, used only to
   compare planets with each other when ranking subjects and kinds of
   work, never as a topic's decision on its own: Mercury reads weak
   because it is deeply combust and has only just entered Libra, so
   the Moon's subjects come first; the 6th lord in the 10th is the
   classical service step, so steady service comes first; legs are
   read when Saturn aspects Mars. Every item's "Why" fold carries the
   full factors from predict-full.js via fuAdd(), in step order.
   Loads AFTER app-16g.js, varga-16g.js and predict-16m.js; uses their globals
   (LORDS, SIGNS, dignityOf, vargaOf, planetName, signName, digName, lang,
   vimshottari, antardashas, dashaAt). Never redefines them. Registers on
   window.PRED_SECTIONS. Health is tendencies ONLY, never a diagnosis. */
"use strict";
var PSTR_healthcareer = {en:{
 predHealthCareerTitle:"Health, Study and Career",
 lblHealthVitality:"Health and general strength",
 lblHealthSixth:"Sixth house: illness and recovery",
 lblHealthEightTwelve:"Eighth and twelfth houses: chronic tendencies",
 lblHealthAfflict:"Afflictions: what the planets point to",
 lblStudySubjects:"Favourite subjects and what to study",
 lblStudyCapacity:"Capacity to study",
 lblCareerKind:"Career: the kind of work",
 lblCareerJobBusiness:"Job or business",
 lblCareerDasha:"Career and the dasha running now",
 wordAnd:"and",
 body0:"head",body1:"face and neck",body2:"shoulders and arms",body3:"chest",
 body4:"heart and upper back",body5:"abdomen and digestion",body6:"kidneys and lower abdomen",
 body7:"reproductive organs",body8:"thighs",body9:"knees",body10:"calves and ankles",body11:"feet",
 tendCoreSun:"fever, heat and strain",
 tendCoreMoon:"fluids, digestion and worry",
 tendCoreMars:"heat, blood, inflammation and small injuries",
 tendCoreMercury:"nerves, skin and digestion",
 tendCoreJupiter:"liver, weight and digestion",
 tendCoreVenus:"kidneys, reproductive health and the eyes",
 tendCoreSaturn:"bones, joints and long, slow complaints",
 tendCoreRahu:"sudden, hard-to-diagnose trouble",
 tendCoreKetu:"sudden, hard-to-diagnose trouble",
 subjMercury:"Mathematics, commerce, computers and writing",
 subjJupiter:"Teaching, law, philosophy and higher study",
 subjVenus:"Arts, design, music and beauty",
 subjMars:"Engineering, surgery and uniformed work",
 subjSaturn:"Technical work, administration and industry",
 subjSun:"Administration, government work and leadership",
 subjMoon:"Public dealing, care work and hospitality",
 kindGovt:"Government service and administration",
 kindPrivate:"Private job, steady service",
 kindTrade:"Trade and business",
 kindTeaching:"Teaching, law and guidance",
 kindTechnical:"Technical and engineering work",
 kindCreative:"Arts, design and media",
 sLagnaLord:"Lagna lord {planet} sits in the {nth} house in {sign} ({dignity}).",
 sMoonPlace:"The Moon sits in {sign}, in the {nth} house.",
 sMoonCombustNote:"The Moon is very close to the Sun, so it is combust and weak.",
 sMoonMarsNote:"The Moon sits with Mars, which adds heat and restlessness to the mind and body.",
 sVitalityStrong:"Your body recovers well and quickly. The lagna lord and the Moon give you good vitality, so most illnesses pass fast.",sVitalityModerate:"Your body recovers at an ordinary pace. With rest, illness passes in its own time, neither very fast nor lingering long.",sVitalityWeak:"Your body recovers slowly. Rest and care matter more for you than for most people, and illness lingers if you push through it.",
 sHouseSign:"The {nth} house is {sign}, ruled by {planet}.",
 sLordPlace:"Its lord {planet} sits in the {mth} house in {sign} ({dignity}).",
 sOccupants:"Planets placed here: {list}.",
 sEmpty:"No planet sits in this house.",
 sAspects:"It is aspected by {list}.",
 sNoAspects:"No planet aspects this house.",
 sBodyArea:"This house points to the {body}.",
 sTendencyIntro:"The tendencies the rules point to are: {list}.",
 sTendencyLegs:"legs, knees and ankles: slow or repeating strain, Saturn touching Mars (Saturn is the karaka of legs and bones)",
 sTendencyGroup:"{body}: {list}",
 sNoTendency:"No clear tendency is shown here.",
 sHealthNote:"These are tendencies only, never a diagnosis. For any real health question, see a doctor.",
 sStudyRank:"Subjects that fit best, in order: {list}.",
 sFifthLord:"The 5th lord {planet} sits in the {nth} house in {sign} ({dignity}).",
 sMercuryNote:"Mercury, the planet of intellect and exams, sits in the {nth} house in {sign} ({dignity}).",
 sJupiterNote:"Jupiter, the planet of wisdom and higher study, sits in the {nth} house in {sign} ({dignity}).",
 sNinthNote:"The 9th house is {sign}, ruled by {planet}, who sits in the {nth} house.",
 sTenthLord:"The 10th house is {sign}, ruled by {planet}.",
 sTenthOccupants:"Planets in the 10th house: {list}.",
 sD10Note:"In D10 the lagna is {sign} and the 10th house is {sign2}, ruled by {planet}.",
 sD10TenthOcc:"In D10, planets in the 10th house: {list}.",
 sD10TenthEmpty:"In D10 no planet sits in the 10th house.",
 sKindRank:"Kinds of work that fit best, in order: {list}.",
 sServicePoints:"Points for service (a job): {n}. Points for business: {m}.",
 sVerdictJob:"A job in service. Business or independent work comes later in life.",
 sVerdictBusiness:"Business or independent work. A job in service is also possible.",
 sVerdictBoth:"Job and business stand at {n} points for service and {m} for business. A job in service comes first, and business or independent work comes later in life.",
 sDashaNow:"The dasha running now is {md} Mahadasha with {ad} Antardasha.",
 sDashaNote:"Dasha alone never fixes a date; it shows which years support the work.",
 sNextAd:"The next antardasha that supports career is {ad}, from {date}.",
 sUnknownNote:"Birth time is not known, so the lagna is taken from the Moon; houses are less certain.",
 sD27Note:"In D27, the chart of vitality and stamina, the lagna is {sign} and its lord {planet} sits in the {nth} house ({dignity}).",
 sD30Note:"In D30, the chart of difficulties, lagna lord {planet} sits in the {nth} house.",
 sD24Note:"In D24, the chart of learning, the lagna is {sign}; Mercury sits in the {nth} house there.",
 sMoonTenth:"Counted from the Moon, the 10th house is {sign}, ruled by {planet}, who sits in the {nth} house in D1.",
 sChalitNote:"In Bhava Chalit the 10th lord moves to the {nth} house, so the work is felt there in daily life.",
 sClean:"This house is clean: no malefic sits in it and its lord is not badly placed.",
 sNoClear:"This chart gives no clear answer here.",
 rLordInHouse:"{planet} rules the {nth} house and sits in the {mth} house.",
 rLordDignity:"{planet} is {dignity} in {sign}.",
 rPlanetInHouse:"{planet} sits in the {nth} house ({sign}).",
 rHouseEmpty:"The {nth} house is empty.",
 rBeneficAspect:"{planet} aspects the {nth} house, which protects it.",
 rMaleficAspect:"{planet} aspects the {nth} house, which troubles it.",
 rPlanetCombust:"{planet} is combust, close to the Sun, so its strength is reduced.",
 rPlanetVarg:"{planet} is vargottama, the same sign in D1 and D9, so it is steady.",
 rD10Lagna:"D10 lagna is {sign}.",
 rD10Tenth:"In D10 the 10th house is {sign}, ruled by {planet}.",
 rD27:"In D27 the lagna lord {planet} sits in the {nth} house.",
 rD30:"In D30 the lagna lord sits in the {nth} house.",
 rD24:"In D24 Mercury sits in the {nth} house.",
 rMoonTenth:"From the Moon the 10th house is {sign}, ruled by {planet}.",
 rChalit:"In Bhava Chalit the 10th lord is in the {nth} house.",
 rDashaNow:"Dasha running now: {md} Mahadasha, {ad} Antardasha.",
 rNextDasha:"Next supportive antardasha: {ad}, from {date}.",
 rNoClear:"The chart does not point clearly here.",
 rPlanetStrong:"{planet} is strong in this chart.",
 rPlanetWeak:"{planet} is weak in this chart.",
 rOccupants:"Planets in the {nth} house: {list}.",
 rConjunct:"{planet} sits with {other} in the {nth} house."
},
hi:{
 predHealthCareerTitle:"स्वास्थ्य, पढ़ाई और करियर",
 lblHealthVitality:"स्वास्थ्य और सामान्य शक्ति",
 lblHealthSixth:"छठा भाव: रोग और स्वास्थ्य-लाभ",
 lblHealthEightTwelve:"आठवाँ और बारहवाँ भाव: पुरानी प्रवृत्तियाँ",
 lblHealthAfflict:"दोष: ग्रह किस ओर इशारा करते हैं",
 lblStudySubjects:"पसंदीदा विषय और क्या पढ़ना चाहिए",
 lblStudyCapacity:"पढ़ाई की क्षमता",
 lblCareerKind:"करियर: काम का प्रकार",
 lblCareerJobBusiness:"नौकरी या व्यवसाय",
 lblCareerDasha:"करियर और अभी चल रही दशा",
 wordAnd:"और",
 body0:"सिर",body1:"चेहरा और गर्दन",body2:"कंधे और बाँहें",body3:"छाती",
 body4:"हृदय और पीठ का ऊपरी भाग",body5:"पेट और पाचन",body6:"गुर्दे और पेट का निचला भाग",
 body7:"जननांग",body8:"जाँघें",body9:"घुटने",body10:"पिंडलियाँ और टखने",body11:"पैर",
 tendCoreSun:"बुखार, गर्मी और तनाव",
 tendCoreMoon:"शरीर के तरल पदार्थ, पाचन और चिंता",
 tendCoreMars:"गर्मी, रक्त, सूजन और छोटी चोटें",
 tendCoreMercury:"नसें, त्वचा और पाचन",
 tendCoreJupiter:"जिगर, वज़न और पाचन",
 tendCoreVenus:"गुर्दे, प्रजनन स्वास्थ्य और आँखें",
 tendCoreSaturn:"हड्डियाँ, जोड़ और लंबे, धीमे रोग",
 tendCoreRahu:"अचानक और मुश्किल से पहचानी जाने वाली तकलीफ़",
 tendCoreKetu:"अचानक और मुश्किल से पहचानी जाने वाली तकलीफ़",
 subjMercury:"गणित, वाणिज्य, कंप्यूटर और लेखन",
 subjJupiter:"शिक्षण, कानून, दर्शन और उच्च शिक्षा",
 subjVenus:"कला, डिज़ाइन, संगीत और सौंदर्य",
 subjMars:"इंजीनियरिंग, शल्य-चिकित्सा और वर्दी वाला काम",
 subjSaturn:"तकनीकी काम, प्रशासन और उद्योग",
 subjSun:"प्रशासन, सरकारी काम और नेतृत्व",
 subjMoon:"जन-संपर्क, देखभाल का काम और आतिथ्य",
 kindGovt:"सरकारी सेवा और प्रशासन",
 kindPrivate:"निजी नौकरी, स्थिर सेवा",
 kindTrade:"व्यापार और व्यवसाय",
 kindTeaching:"शिक्षण, कानून और मार्गदर्शन",
 kindTechnical:"तकनीकी और इंजीनियरिंग काम",
 kindCreative:"कला, डिज़ाइन और मीडिया",
 sLagnaLord:"लग्न का स्वामी {planet} {sign} में ({dignity}) {n}वें भाव में बैठा है।",
 sMoonPlace:"चंद्र {sign} में, {n}वें भाव में बैठा है।",
 sMoonCombustNote:"चंद्र सूर्य के बहुत पास है, इसलिए अस्त है और कमज़ोर है।",
 sMoonMarsNote:"चंद्र मंगल के साथ बैठा है, जिससे मन और शरीर में गर्मी और बेचैनी बढ़ती है।",
 sVitalityStrong:"आपका शरीर अच्छी तरह और जल्दी ठीक होता है। लग्न का स्वामी और चंद्रमा आपको अच्छी जीवन-शक्ति देते हैं, इसलिए अधिकतर बीमारियाँ जल्दी ठीक हो जाती हैं।",sVitalityModerate:"आपका शरीर सामान्य गति से ठीक होता है। आराम करने पर बीमारी अपने समय में ठीक होती है, न बहुत जल्दी, न लंबे समय तक बनी रहती है।",sVitalityWeak:"आपका शरीर धीरे-धीरे ठीक होता है। आपके लिए आराम और देखभाल दूसरों की तुलना में ज़्यादा मायने रखती है, और ज़बरदस्ती काम करने पर बीमारी लंबी खिंचती है।",
 sHouseSign:"{n}वाँ भाव {sign} है, जिसका स्वामी {planet} है।",
 sLordPlace:"उसका स्वामी {planet} {sign} में ({dignity}) {m}वें भाव में बैठा है।",
 sOccupants:"यहाँ बैठे ग्रह: {list}।",
 sEmpty:"इस भाव में कोई ग्रह नहीं बैठा है।",
 sAspects:"इस पर दृष्टि है: {list}।",
 sNoAspects:"इस भाव पर किसी ग्रह की दृष्टि नहीं है।",
 sBodyArea:"यह भाव {body} की ओर इशारा करता है।",
 sTendencyIntro:"नियम जिन प्रवृत्तियों की ओर इशारा करते हैं, वे हैं: {list}।",
 sTendencyLegs:"पैर, घुटने और टखने: धीमा या बार-बार होने वाला खिंचाव, शनि का मंगल को छूना (शनि पैरों और हड्डियों का कारक है)",
 sTendencyGroup:"{body}: {list}",
 sNoTendency:"यहाँ कोई स्पष्ट प्रवृत्ति नहीं दिखती।",
 sHealthNote:"ये केवल प्रवृत्तियाँ हैं, निदान कभी नहीं। स्वास्थ्य का कोई असली सवाल हो तो डॉक्टर से मिलें।",
 sStudyRank:"सबसे उपयुक्त विषय, क्रम से: {list}।",
 sFifthLord:"5वें भाव का स्वामी {planet} {sign} में ({dignity}) {n}वें भाव में बैठा है।",
 sMercuryNote:"बुद्धि और परीक्षा का ग्रह बुध {sign} में ({dignity}) {n}वें भाव में बैठा है।",
 sJupiterNote:"ज्ञान और उच्च शिक्षा का ग्रह गुरु {sign} में ({dignity}) {n}वें भाव में बैठा है।",
 sNinthNote:"9वाँ भाव {sign} है, जिसका स्वामी {planet} है, जो {n}वें भाव में बैठा है।",
 sTenthLord:"10वाँ भाव {sign} है, जिसका स्वामी {planet} है।",
 sTenthOccupants:"10वें भाव में बैठे ग्रह: {list}।",
 sD10Note:"D10 में लग्न {sign} है और 10वाँ भाव {sign2} है, जिसका स्वामी {planet} है।",
 sD10TenthOcc:"D10 में 10वें भाव में बैठे ग्रह: {list}।",
 sD10TenthEmpty:"D10 में 10वें भाव में कोई ग्रह नहीं बैठा है।",
 sKindRank:"सबसे उपयुक्त काम के प्रकार, क्रम से: {list}।",
 sServicePoints:"सेवा (नौकरी) के अंक: {n}। व्यवसाय के अंक: {m}।",
 sVerdictJob:"सेवा में नौकरी। व्यवसाय या स्वतंत्र काम जीवन में बाद में आता है।",
 sVerdictBusiness:"व्यवसाय या स्वतंत्र काम। सेवा में नौकरी भी संभव है।",
 sVerdictBoth:"नौकरी और व्यवसाय सेवा के {n} अंक और व्यवसाय के {m} अंक पर हैं। सेवा में नौकरी पहले आती है, और व्यवसाय या स्वतंत्र काम जीवन में बाद में आता है।",
 sDashaNow:"अभी चल रही दशा है: {md} महादशा और {ad} अंतर्दशा।",
 sDashaNote:"दशा अकेले कोई तारीख़ तय नहीं करती; वह बताती है कि कौन से साल काम के लिए सहायक हैं।",
 sNextAd:"करियर के लिए सहायक अगली अंतर्दशा {ad} है, {date} से।",
 sUnknownNote:"जन्म का समय ज्ञात नहीं है, इसलिए लग्न चंद्र से लिया गया है; भाव कम निश्चित हैं।",
 sD27Note:"D27 में, जो जीवन-शक्ति और सहनशक्ति की कुंडली है, लग्न {sign} है और उसका स्वामी {planet} {n}वें भाव में बैठा है ({dignity})।",
 sD30Note:"D30 में, जो कठिनाइयों की कुंडली है, लग्न का स्वामी {planet} {n}वें भाव में बैठा है।",
 sD24Note:"D24 में, जो विद्या की कुंडली है, लग्न {sign} है; बुध वहाँ {n}वें भाव में बैठा है।",
 sMoonTenth:"चंद्र से गिनने पर 10वाँ भाव {sign} है, जिसका स्वामी {planet} है, जो D1 में {n}वें भाव में बैठा है।",
 sChalitNote:"भाव चलित में 10वें भाव का स्वामी {n}वें भाव में चला जाता है, इसलिए दैनिक जीवन में काम वहीं महसूस होता है।",
 sClean:"यह भाव साफ़ है: इसमें कोई पाप ग्रह नहीं बैठा है और इसका स्वामी बुरी जगह नहीं है।",
 sNoClear:"यह कुंडली यहाँ कोई साफ उत्तर नहीं देती।",
 rLordInHouse:"{planet} {n}वें भाव का स्वामी है और {m}वें भाव में बैठा है।",
 rLordDignity:"{planet} {sign} में {dignity} है।",
 rPlanetInHouse:"{planet} {n}वें भाव में बैठा है ({sign})।",
 rHouseEmpty:"{n}वाँ भाव खाली है।",
 rBeneficAspect:"{planet} की दृष्टि {n}वें भाव पर है, जो उसकी रक्षा करती है।",
 rMaleficAspect:"{planet} की दृष्टि {n}वें भाव पर है, जो उसे परेशान करती है।",
 rPlanetCombust:"{planet} अस्त है, सूर्य के पास है, इसलिए उसकी शक्ति कम है।",
 rPlanetVarg:"{planet} वर्गोत्तम है, D1 और D9 में एक ही राशि में है, इसलिए स्थिर है।",
 rD10Lagna:"D10 लग्न {sign} है।",
 rD10Tenth:"D10 में 10वाँ भाव {sign} है, जिसका स्वामी {planet} है।",
 rD27:"D27 में लग्न का स्वामी {planet} {n}वें भाव में बैठा है।",
 rD30:"D30 में लग्न का स्वामी {n}वें भाव में बैठा है।",
 rD24:"D24 में बुध {n}वें भाव में बैठा है।",
 rMoonTenth:"चंद्र से 10वाँ भाव {sign} है, जिसका स्वामी {planet} है।",
 rChalit:"भाव चलित में 10वें भाव का स्वामी {n}वें भाव में है।",
 rDashaNow:"अभी चल रही दशा: {md} महादशा, {ad} अंतर्दशा।",
 rNextDasha:"अगली सहायक अंतर्दशा: {ad}, {date} से।",
 rNoClear:"कुंडली यहाँ स्पष्ट संकेत नहीं देती।",
 rPlanetStrong:"{planet} इस कुंडली में बलवान है।",
 rPlanetWeak:"{planet} इस कुंडली में कमज़ोर है।",
 rOccupants:"{n}वें भाव में बैठे ग्रह: {list}।",
 rConjunct:"{planet} {n}वें भाव में {other} के साथ बैठा है।"
},
bn:{
 predHealthCareerTitle:"স্বাস্থ্য, পড়াশোনা ও কর্মজীবন",
 lblHealthVitality:"স্বাস্থ্য ও সাধারণ শক্তি",
 lblHealthSixth:"ষষ্ঠ ভাব: রোগ ও আরোগ্য",
 lblHealthEightTwelve:"অষ্টম ও দ্বাদশ ভাব: দীর্ঘস্থায়ী প্রবণতা",
 lblHealthAfflict:"দোষ: গ্রহগুলি কীসের দিকে ইঙ্গিত করে",
 lblStudySubjects:"পছন্দের বিষয় ও কী পড়া উচিত",
 lblStudyCapacity:"পড়াশোনার ক্ষমতা",
 lblCareerKind:"কর্মজীবন: কাজের ধরন",
 lblCareerJobBusiness:"চাকরি না ব্যবসা",
 lblCareerDasha:"কর্মজীবন ও এখন চলমান দশা",
 wordAnd:"এবং",
 body0:"মাথা",body1:"মুখ ও গলা",body2:"কাঁধ ও হাত",body3:"বুক",
 body4:"হৃদয় ও পিঠের উপরের অংশ",body5:"পেট ও হজম",body6:"বৃক্ক ও তলপেট",
 body7:"জননাঙ্গ",body8:"ঊরু",body9:"হাঁটু",body10:"পায়ের গোছা ও গোড়ালি",body11:"পা",
 tendCoreSun:"জ্বর, গরম ও চাপ",
 tendCoreMoon:"শরীরের তরল, হজম ও দুশ্চিন্তা",
 tendCoreMars:"গরম, রক্ত, প্রদাহ ও ছোট আঘাত",
 tendCoreMercury:"স্নায়ু, ত্বক ও হজম",
 tendCoreJupiter:"যকৃৎ, ওজন ও হজম",
 tendCoreVenus:"বৃক্ক, প্রজনন স্বাস্থ্য ও চোখ",
 tendCoreSaturn:"হাড়, জোড় ও দীর্ঘ, ধীর সমস্যা",
 tendCoreRahu:"হঠাৎ ও নির্ণয় করা কঠিন সমস্যা",
 tendCoreKetu:"হঠাৎ ও নির্ণয় করা কঠিন সমস্যা",
 subjMercury:"গণিত, বাণিজ্য, কম্পিউটার ও লেখা",
 subjJupiter:"শিক্ষকতা, আইন, দর্শন ও উচ্চশিক্ষা",
 subjVenus:"শিল্প, নকশা, সংগীত ও সৌন্দর্য",
 subjMars:"ইঞ্জিনিয়ারিং, শল্যচিকিৎসা ও উর্দিধারী কাজ",
 subjSaturn:"কারিগরি কাজ, প্রশাসন ও শিল্প",
 subjSun:"প্রশাসন, সরকারি কাজ ও নেতৃত্ব",
 subjMoon:"জনসংযোগ, সেবামূলক কাজ ও আতিথেয়তা",
 kindGovt:"সরকারি চাকরি ও প্রশাসন",
 kindPrivate:"বেসরকারি চাকরি, স্থির সেবা",
 kindTrade:"বাণিজ্য ও ব্যবসা",
 kindTeaching:"শিক্ষকতা, আইন ও নির্দেশনা",
 kindTechnical:"কারিগরি ও ইঞ্জিনিয়ারিং কাজ",
 kindCreative:"শিল্প, নকশা ও মিডিয়া",
 sLagnaLord:"লগ্নের অধিপতি {planet} {sign}-এ ({dignity}) {n}ম ভাবে বসে আছে।",
 sMoonPlace:"চন্দ্র {sign}-এ, {n}ম ভাবে বসে আছে।",
 sMoonCombustNote:"চন্দ্র সূর্যের খুব কাছে, তাই অস্তমিত ও দুর্বল।",
 sMoonMarsNote:"চন্দ্র মঙ্গলের সঙ্গে বসে আছে, যা মন ও শরীরে গরম ও অস্থিরতা বাড়ায়।",
 sVitalityStrong:"আপনার শরীর ভালোভাবে ও তাড়াতাড়ি সেরে ওঠে। লগ্নের অধিপতি ও চন্দ্র আপনাকে ভালো জীবনীশক্তি দেয়, তাই বেশিরভাগ অসুখ তাড়াতাড়ি সেরে যায়।",sVitalityModerate:"আপনার শরীর সাধারণ গতিতে সেরে ওঠে। বিশ্রামে অসুখ নিজের সময়ে সেরে যায়, খুব তাড়াতাড়িও নয়, দীর্ঘদিন ধরেও থাকে না।",sVitalityWeak:"আপনার শরীর ধীরে ধীরে সেরে ওঠে। আপনার জন্য বিশ্রাম ও যত্ন অন্যদের তুলনায় বেশি জরুরি, আর জোর করে কাজ করলে অসুখ দীর্ঘস্থায়ী হয়।",
 sHouseSign:"{n}ম ভাব {sign}, যার অধিপতি {planet}।",
 sLordPlace:"তার অধিপতি {planet} {sign}-এ ({dignity}) {m}ম ভাবে বসে আছে।",
 sOccupants:"এখানে বসা গ্রহ: {list}।",
 sEmpty:"এই ভাবে কোনো গ্রহ বসে নেই।",
 sAspects:"এর উপর দৃষ্টি আছে: {list}।",
 sNoAspects:"এই ভাবের উপর কোনো গ্রহের দৃষ্টি নেই।",
 sBodyArea:"এই ভাব {body}-র দিকে ইঙ্গিত করে।",
 sTendencyIntro:"নিয়মগুলি যে প্রবণতার দিকে ইঙ্গিত করে, তা হল: {list}।",
 sTendencyLegs:"পা, হাঁটু ও গোড়ালি: ধীর বা বারবার হওয়া চাপ, শনি মঙ্গলকে স্পর্শ করছে (শনি পা ও হাড়ের কারক)",
 sTendencyGroup:"{body}: {list}",
 sNoTendency:"এখানে কোনো স্পষ্ট প্রবণতা দেখা যাচ্ছে না।",
 sHealthNote:"এগুলি কেবল প্রবণতা, রোগ নির্ণয় কখনোই নয়। স্বাস্থ্যের কোনো আসল প্রশ্ন থাকলে ডাক্তার দেখান।",
 sStudyRank:"সবচেয়ে উপযুক্ত বিষয়, ক্রম অনুযায়ী: {list}।",
 sFifthLord:"৫ম ভাবের অধিপতি {planet} {sign}-এ ({dignity}) {n}ম ভাবে বসে আছে।",
 sMercuryNote:"বুদ্ধি ও পরীক্ষার গ্রহ বুধ {sign}-এ ({dignity}) {n}ম ভাবে বসে আছে।",
 sJupiterNote:"জ্ঞান ও উচ্চশিক্ষার গ্রহ বৃহস্পতি {sign}-এ ({dignity}) {n}ম ভাবে বসে আছে।",
 sNinthNote:"৯ম ভাব {sign}, যার অধিপতি {planet}, যে {n}ম ভাবে বসে আছে।",
 sTenthLord:"১০ম ভাব {sign}, যার অধিপতি {planet}।",
 sTenthOccupants:"১০ম ভাবে বসা গ্রহ: {list}।",
 sD10Note:"D10-এ লগ্ন {sign} এবং ১০ম ভাব {sign2}, যার অধিপতি {planet}।",
 sD10TenthOcc:"D10-এ ১০ম ভাবে বসা গ্রহ: {list}।",
 sD10TenthEmpty:"D10-এ ১০ম ভাবে কোনো গ্রহ বসে নেই।",
 sKindRank:"সবচেয়ে উপযুক্ত কাজের ধরন, ক্রম অনুযায়ী: {list}।",
 sServicePoints:"সেবার (চাকরির) পয়েন্ট: {n}। ব্যবসার পয়েন্ট: {m}।",
 sVerdictJob:"সেবায় চাকরি। ব্যবসা বা স্বাধীন কাজ জীবনে পরে আসে।",
 sVerdictBusiness:"ব্যবসা বা স্বাধীন কাজ। সেবায় চাকরিও সম্ভব।",
 sVerdictBoth:"চাকরি ও ব্যবসা সেবার {n} পয়েন্ট ও ব্যবসার {m} পয়েন্টে আছে। সেবায় চাকরি আগে আসে, এবং ব্যবসা বা স্বাধীন কাজ জীবনে পরে আসে।",
 sDashaNow:"এখন চলমান দশা: {md} মহাদশা ও {ad} অন্তর্দশা।",
 sDashaNote:"দশা একা কোনো তারিখ ঠিক করে না; তা বলে কোন বছরগুলি কাজের জন্য সহায়ক।",
 sNextAd:"কর্মজীবনের জন্য সহায়ক পরের অন্তর্দশা {ad}, {date} থেকে।",
 sUnknownNote:"জন্মের সময় জানা নেই, তাই লগ্ন চন্দ্র থেকে নেওয়া হয়েছে; ভাবগুলি কম নিশ্চিত।",
 sD27Note:"D27-এ, যা প্রাণশক্তি ও সহনশীলতার কুণ্ডলী, লগ্ন {sign} এবং তার অধিপতি {planet} {n}ম ভাবে বসে আছে ({dignity})।",
 sD30Note:"D30-এ, যা কষ্টের কুণ্ডলী, লগ্নের অধিপতি {planet} {n}ম ভাবে বসে আছে।",
 sD24Note:"D24-এ, যা বিদ্যার কুণ্ডলী, লগ্ন {sign}; বুধ সেখানে {n}ম ভাবে বসে আছে।",
 sMoonTenth:"চন্দ্র থেকে গুনলে ১০ম ভাব {sign}, যার অধিপতি {planet}, যে D1-এ {n}ম ভাবে বসে আছে।",
 sChalitNote:"ভাব চলিতে ১০ম ভাবের অধিপতি {n}ম ভাবে চলে যায়, তাই দৈনন্দিন জীবনে কাজ সেখানেই অনুভূত হয়।",
 sClean:"এই ভাব পরিষ্কার: এতে কোনো পাপ গ্রহ বসে নেই এবং এর অধিপতি খারাপ জায়গায় নেই।",
 sNoClear:"এই কুণ্ডলী এখানে কোনো স্পষ্ট উত্তর দেয় না।",
 rLordInHouse:"{planet} {n}ম ভাবের অধিপতি এবং {m}ম ভাবে বসে আছে।",
 rLordDignity:"{planet} {sign}-এ {dignity}।",
 rPlanetInHouse:"{planet} {n}ম ভাবে বসে আছে ({sign})।",
 rHouseEmpty:"{n}ম ভাব খালি।",
 rBeneficAspect:"{planet}-এর দৃষ্টি {n}ম ভাবে, যা তাকে রক্ষা করে।",
 rMaleficAspect:"{planet}-এর দৃষ্টি {n}ম ভাবে, যা তাকে কষ্ট দেয়।",
 rPlanetCombust:"{planet} অস্তমিত, সূর্যের কাছে, তাই তার শক্তি কম।",
 rPlanetVarg:"{planet} বর্গোত্তম, D1 ও D9-এ একই রাশিতে, তাই স্থির।",
 rD10Lagna:"D10 লগ্ন {sign}।",
 rD10Tenth:"D10-এ ১০ম ভাব {sign}, যার অধিপতি {planet}।",
 rD27:"D27-এ লগ্নের অধিপতি {planet} {n}ম ভাবে বসে আছে।",
 rD30:"D30-এ লগ্নের অধিপতি {n}ম ভাবে বসে আছে।",
 rD24:"D24-এ বুধ {n}ম ভাবে বসে আছে।",
 rMoonTenth:"চন্দ্র থেকে ১০ম ভাব {sign}, যার অধিপতি {planet}।",
 rChalit:"ভাব চলিতে ১০ম ভাবের অধিপতি {n}ম ভাবে আছে।",
 rDashaNow:"এখন চলমান দশা: {md} মহাদশা, {ad} অন্তর্দশা।",
 rNextDasha:"পরের সহায়ক অন্তর্দশা: {ad}, {date} থেকে।",
 rNoClear:"কুণ্ডলী এখানে স্পষ্ট ইঙ্গিত দেয় না।",
 rPlanetStrong:"{planet} এই কুণ্ডলীতে বলবান।",
 rPlanetWeak:"{planet} এই কুণ্ডলীতে দুর্বল।",
 rOccupants:"{n}ম ভাবে বসা গ্রহ: {list}।",
 rConjunct:"{planet} {n}ম ভাবে {other}-এর সঙ্গে বসে আছে।"
}};
function hcOrd(n){
 n=parseInt(n,10); if(isNaN(n))return String(n);
 if(n===1)return "1st"; if(n===2)return "2nd"; if(n===3)return "3rd";
 return n+"th";
}
function ptHC(key,params){
 var d=(typeof PSTR_healthcareer!=="undefined")?PSTR_healthcareer:null;
 var L=(typeof lang!=="undefined"&&lang)?lang:"en";
 var s=d&&d[L]&&d[L][key]!=null?d[L][key]:(d&&d.en&&d.en[key]!=null?d.en[key]:key);
 if(params){
  if(params.n!=null&&params.nth==null)params.nth=hcOrd(params.n);
  if(params.m!=null&&params.mth==null)params.mth=hcOrd(params.m);
  for(var k in params){s=s.split("{"+k+"}").join(String(params[k]));}
 }
 return s;
}

/* ---------- helpers (local, hc- prefix; never clash with site globals) ---------- */
var HC_MALEFIC=["Saturn","Mars","Rahu","Ketu"];
var HC_BENEFIC=["Jupiter","Venus","Mercury","Moon"];
var HC_KENDRA_TRIKONA=[1,4,5,7,9,10];
var HC_DUSTHANA=[6,8,12];
function hcPl(ch,body){if(!ch||!ch.planets)return null;for(var i=0;i<ch.planets.length;i++)if(ch.planets[i].body===body)return ch.planets[i];return null;}
function hcLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function hcSignOfHouse(ch,h){return (ch.lagnaSign+h-1)%12;}
function hcPN(b){return (typeof planetName!=="undefined")?planetName(b):b;}
function hcSN(i){return (typeof signName!=="undefined")?signName(i):SIGNS[i];}
function hcDG(p){return (typeof digName!=="undefined")?digName(p.dignity):p.dignity;}
function hcJoin(arr){
 if(!arr||!arr.length)return "";
 if(arr.length===1)return arr[0];
 return arr.slice(0,-1).join(", ")+" "+ptHC("wordAnd")+" "+arr[arr.length-1];
}
/* One planet's step reading, in the astrologer's order: dignity by
   exact degree, house type, vargottama, combustion by exact orb
   (deep combustion, inside half the orb, counts double), and sign
   ingress/egress (first or last degree of a sign). It is used only
   to compare planets with each other when ranking study subjects and
   kinds of work; no topic's answer is decided by this number alone.
   The final weighing for a topic is in its own code, step by step. */
function hcScore(p){
 if(!p)return 0;
 var s=0;
 if(p.exalted)s+=3; else if(p.debilitated)s-=3;
 else if(p.dignity==="Own sign"||p.dignity==="Moolatrikona")s+=2;
 else if(p.dignity==="Friend's sign")s+=1;
 else if(p.dignity==="Enemy's sign")s-=1;
 if(HC_KENDRA_TRIKONA.indexOf(p.house)>=0)s+=1;
 else if(HC_DUSTHANA.indexOf(p.house)>=0)s-=1;
 if(p.varg)s+=1;
 if(p.combust)s-=1;
 /* Full-chart rebuild (17 Nov 2026): exact degrees matter. Deep
    combustion (inside half the planet's combustion orb) costs one
    more point than a shallow one, and a planet in its first or last
    degree of a sign has only just entered it, or is about to leave
    it, and is weak there. Both were invisible to the old score. */
 if(p.combust&&typeof fuCombustInfo==="function"){
  try{if(fuCombustInfo(current,p).deep)s-=1;}catch(e){}
 }
 if(p.deg<1||p.deg>29)s-=1;
 return s;
}
function hcGrade(score){return score>=3?"strong":score>=1?"moderate":"weak";}
/* Whole-sign Parashari aspects. All planets aspect the 7th from
   themselves; Mars adds the 4th and 8th, Jupiter the 5th and 9th,
   Saturn the 3rd and 10th, Rahu/Ketu the 5th and 9th. Offsets are
   0-based from the planet's own house. Returns {house:[bodies]}. */
function hcAspects(ch){
 var map={}; var ASP={Mars:[3,6,7],Jupiter:[4,6,8],Saturn:[2,6,9],Rahu:[4,6,8],Ketu:[4,6,8]};
 for(var i=0;i<ch.planets.length;i++){
  var p=ch.planets[i];
  var offs=ASP[p.body]||[6];
  for(var j=0;j<offs.length;j++){
   var h=((p.house-1+offs[j])%12)+1;
   if(!map[h])map[h]=[];
   if(map[h].indexOf(p.body)<0)map[h].push(p.body);
  }
 }
 return map;
}
function hcAfflicted(ch,p,asp){
 if(!p)return false;
 if(p.debilitated||p.combust)return true;
 if(p.dignity==="Enemy's sign"&&HC_DUSTHANA.indexOf(p.house)>=0)return true;
 var a=asp[p.house]||[];
 for(var i=0;i<a.length;i++)if(HC_MALEFIC.indexOf(a[i])>=0&&a[i]!==p.body)return true;
 for(var i=0;i<ch.planets.length;i++){
  var q=ch.planets[i];
  if(q!==p&&q.house===p.house&&HC_MALEFIC.indexOf(q.body)>=0)return true;
 }
 return false;
}
function hcHouseOccupants(ch,h){
 var out=[];
 for(var i=0;i<ch.planets.length;i++)if(ch.planets[i].house===h)out.push(ch.planets[i].body);
 return out;
}
function hcBodyOfSign(sign){return ptHC("body"+sign);}
function hcFmtDate(d){
 try{return new Intl.DateTimeFormat((typeof lang!=="undefined"&&lang==="hi")?"hi-IN":(typeof lang!=="undefined"&&lang==="bn")?"bn-IN":"en-IN",{month:"short",year:"numeric"}).format(d);}
 catch(e){return d.toLocaleDateString("en-IN",{month:"short",year:"numeric"});}
}
/* Generic divisional-chart reader: any division the site computes
   (D2..D60 via vargaOf). The lagna is the ascendant's varga sign, or
   the Moon's when the birth time is unknown. */
function hcVarga(ch,div){
 var refLon=ch.unknown?hcPl(ch,"Moon").sid:ch.ascSid;
 var lag=vargaOf(refLon,div).sign;
 function houseOf(body){
  var p=hcPl(ch,body); if(!p)return null;
  return ((vargaOf(p.sid,div).sign-lag+12)%12)+1;
 }
 function signOf(body){
  var p=hcPl(ch,body); if(!p)return null;
  return vargaOf(p.sid,div).sign;
 }
 function degOf(body){
  var p=hcPl(ch,body); if(!p)return 0;
  return vargaOf(p.sid,div).deg;
 }
 return {lagna:lag,houseOf:houseOf,signOf:signOf,degOf:degOf};
}
function hcD10(ch){return hcVarga(ch,10);}
function hcVargaOccupants(ch,v,h){
 var out=[];
 for(var i=0;i<ch.planets.length;i++)if(v.houseOf(ch.planets[i].body)===h)out.push(ch.planets[i].body);
 return out;
}
function hcD10Occupants(ch,d10,h){return hcVargaOccupants(ch,d10,h);}

/* ---------- HEALTH ---------- */
function hcHealth(ch,asp){
 var items=[];
 var lagnaLord=hcLordOf(ch,1), ll=hcPl(ch,lagnaLord), moon=hcPl(ch,"Moon");
 var moonCombust=moon&&moon.combust;
 var moonWithMars=moon&&hcHouseOccupants(ch,moon.house).indexOf("Mars")>=0;
 var vitScore=hcScore(ll)+hcScore(moon)+(moonCombust?-1:0);
 var vitGrade=vitScore>=4?"strong":vitScore>=1?"moderate":"weak";
 var t=ptHC("sLagnaLord",{planet:hcPN(lagnaLord),n:ll?ll.house:"?",sign:ll?hcSN(ll.sign):"?",dignity:ll?hcDG(ll):"?"})
  +" "+ptHC("sMoonPlace",{sign:hcSN(moon.sign),n:moon.house});
 if(moonCombust)t+=" "+ptHC("sMoonCombustNote");
 if(moonWithMars)t+=" "+ptHC("sMoonMarsNote");
 t+=" "+ptHC(vitGrade==="strong"?"sVitalityStrong":vitGrade==="moderate"?"sVitalityModerate":"sVitalityWeak");
 /* D27 (Nakshatramsa) is the varga of vitality and stamina: its lagna
    lord is a second, independent read on the body's strength. */
 var d27=hcVarga(ch,27);
 var d27Lord=LORDS[d27.lagna], d27LordP=hcPl(ch,d27Lord);
 var d27LordHouse=d27.houseOf(d27Lord);
 var d27LordDig=d27LordP?dignityOf(d27Lord,d27.signOf(d27Lord),d27.degOf(d27Lord)):null;
 t+=" "+ptHC("sD27Note",{sign:hcSN(d27.lagna),planet:hcPN(d27Lord),n:d27LordHouse,dignity:d27LordDig?digName(d27LordDig.dignity):"?"});
 if(ch.unknown)t+=" "+ptHC("sUnknownNote");
 t+=" "+ptHC("sHealthNote");
 var rs=[ptHC("rLordInHouse",{planet:hcPN(lagnaLord),n:1,m:ll?ll.house:"?"}),
  ptHC("rLordDignity",{planet:hcPN(lagnaLord),sign:ll?hcSN(ll.sign):"?",dignity:ll?hcDG(ll):"?"})];
 if(moonCombust)rs.push(ptHC("rPlanetCombust",{planet:hcPN("Moon")}));
 if(ll&&ll.varg)rs.push(ptHC("rPlanetVarg",{planet:hcPN(lagnaLord)}));
 rs.push(ptHC("rD27",{planet:hcPN(d27Lord),n:d27LordHouse}));
 items.push({lbl:"lblHealthVitality",label:ptHC("lblHealthVitality"),text:t,strength:vitGrade,reasons:rs});

 /* 6th house */
 var h6=6, s6=hcSignOfHouse(ch,6), l6=hcLordOf(ch,6), p6=hcPl(ch,l6);
 var occ6=hcHouseOccupants(ch,6), asp6=asp[6]||[];
 var benAsp6=asp6.filter(function(b){return HC_BENEFIC.indexOf(b)>=0;});
 var malAsp6=asp6.filter(function(b){return HC_MALEFIC.indexOf(b)>=0;});
 var t6=ptHC("sHouseSign",{n:6,sign:hcSN(s6),planet:hcPN(l6)})
  +" "+ptHC("sLordPlace",{planet:hcPN(l6),m:p6?p6.house:"?",sign:p6?hcSN(p6.sign):"?",dignity:p6?hcDG(p6):"?"})
  +" "+(occ6.length?ptHC("sOccupants",{list:hcJoin(occ6.map(hcPN))}):ptHC("sEmpty"))
  +" "+(asp6.length?ptHC("sAspects",{list:hcJoin(asp6.map(hcPN))}):ptHC("sNoAspects"))
  +" "+ptHC("sBodyArea",{body:hcBodyOfSign(s6)})
  /* D30 (Trimsamsa) is the varga of difficulties: where the lagna lord
     sits in D30 shows the source the troubles come through. */
  +" "+ptHC("sD30Note",{planet:hcPN(lagnaLord),n:hcVarga(ch,30).houseOf(lagnaLord)});
 /* Malefics in the 6th destroy disease (BPHS ch. 17); benefics aspecting
    it protect it; a 6th lord in a kendra/trikona is able to fight back. */
 var s6score=(occ6.filter(function(b){return HC_MALEFIC.indexOf(b)>=0;}).length)
  +benAsp6.length-malAsp6.length+(p6?(HC_KENDRA_TRIKONA.indexOf(p6.house)>=0?1:(HC_DUSTHANA.indexOf(p6.house)>=0?-1:0)):0);
 var g6=s6score>=2?"strong":s6score>=0?"moderate":"weak";
 t6+=" "+ptHC("sHealthNote");
 var r6=[ptHC("rLordInHouse",{planet:hcPN(l6),n:6,m:p6?p6.house:"?"}),
  ptHC("rLordDignity",{planet:hcPN(l6),sign:p6?hcSN(p6.sign):"?",dignity:p6?hcDG(p6):"?"})];
 if(occ6.length)r6.push(ptHC("rOccupants",{n:6,list:hcJoin(occ6.map(hcPN))})); else r6.push(ptHC("rHouseEmpty",{n:6}));
 benAsp6.forEach(function(b){r6.push(ptHC("rBeneficAspect",{planet:hcPN(b),n:6}));});
 malAsp6.forEach(function(b){r6.push(ptHC("rMaleficAspect",{planet:hcPN(b),n:6}));});
 r6.push(ptHC("rD30",{n:hcVarga(ch,30).houseOf(lagnaLord)}));
 items.push({lbl:"lblHealthSixth",label:ptHC("lblHealthSixth"),text:t6,strength:g6,reasons:r6});

 /* 8th and 12th houses */
 var s8=hcSignOfHouse(ch,8), l8=hcLordOf(ch,8), p8=hcPl(ch,l8);
 var s12=hcSignOfHouse(ch,12), l12=hcLordOf(ch,12), p12=hcPl(ch,l12);
 var occ8=hcHouseOccupants(ch,8), occ12=hcHouseOccupants(ch,12);
 var asp8=asp[8]||[], asp12=asp[12]||[];
 var mal8=occ8.filter(function(b){return HC_MALEFIC.indexOf(b)>=0;}).length
  +asp8.filter(function(b){return HC_MALEFIC.indexOf(b)>=0;}).length;
 var clean8=occ8.length===0&&mal8===0&&!(p8&&HC_DUSTHANA.indexOf(p8.house)>=0&&p8.debilitated);
 var clean12=occ12.length===0&&asp12.filter(function(b){return HC_MALEFIC.indexOf(b)>=0;}).length===0;
 var t8=ptHC("sHouseSign",{n:8,sign:hcSN(s8),planet:hcPN(l8)})
  +" "+ptHC("sLordPlace",{planet:hcPN(l8),m:p8?p8.house:"?",sign:p8?hcSN(p8.sign):"?",dignity:p8?hcDG(p8):"?"})
  +" "+(occ8.length?ptHC("sOccupants",{list:hcJoin(occ8.map(hcPN))}):ptHC("sEmpty"))
  +" "+(asp8.length?ptHC("sAspects",{list:hcJoin(asp8.map(hcPN))}):ptHC("sNoAspects"))
  +" "+ptHC("sBodyArea",{body:hcBodyOfSign(s8)})
  +" "+ptHC("sHouseSign",{n:12,sign:hcSN(s12),planet:hcPN(l12)})
  +" "+ptHC("sLordPlace",{planet:hcPN(l12),m:p12?p12.house:"?",sign:p12?hcSN(p12.sign):"?",dignity:p12?hcDG(p12):"?"})
  +" "+(occ12.length?ptHC("sOccupants",{list:hcJoin(occ12.map(hcPN))}):ptHC("sEmpty"))
  +" "+ptHC("sBodyArea",{body:hcBodyOfSign(s12)});
 if(clean8&&clean12)t8+=" "+ptHC("sClean");
 t8+=" "+ptHC("sHealthNote");
 var g8=(clean8&&clean12)?"strong":(mal8>=2||occ8.length>=2)?"weak":"moderate";
 var r8=[ptHC("rLordInHouse",{planet:hcPN(l8),n:8,m:p8?p8.house:"?"}),
  ptHC("rLordInHouse",{planet:hcPN(l12),n:12,m:p12?p12.house:"?"})];
 if(occ8.length)r8.push(ptHC("rOccupants",{n:8,list:hcJoin(occ8.map(hcPN))})); else r8.push(ptHC("rHouseEmpty",{n:8}));
 if(occ12.length)r8.push(ptHC("rOccupants",{n:12,list:hcJoin(occ12.map(hcPN))})); else r8.push(ptHC("rHouseEmpty",{n:12}));
 items.push({lbl:"lblHealthEightTwelve",label:ptHC("lblHealthEightTwelve"),text:t8,strength:g8,reasons:r8});

 /* Afflictions: every afflicted planet among lagna lord, Moon, Saturn,
    Mars and the 6th/8th/12th lords gives one tendency, from the sign it
    sits in (Kalapurusha body part) and its own signification. Tendencies
    are grouped by body area, so one area is named once however many
    planets point to it. */
 var groups={}; var groupOrder=[]; var rsA=[]; var affCount=0;
 var watch=[lagnaLord,"Moon","Saturn","Mars",l6,l8,l12];
 var seen={};
 for(var i=0;i<watch.length;i++){
  var b=watch[i]; if(seen[b])continue; seen[b]=1;
  var p=hcPl(ch,b); if(!p)continue;
  if(hcAfflicted(ch,p,asp)){
   affCount++;
   var key=p.sign;
   if(!groups[key]){groups[key]=[]; groupOrder.push(key);}
   groups[key].push(ptHC("tendCore"+b)+" ("+hcPN(b)+")");
   if(p.combust)rsA.push(ptHC("rPlanetCombust",{planet:hcPN(b)}));
   else if(p.debilitated)rsA.push(ptHC("rPlanetWeak",{planet:hcPN(b)}));
   else rsA.push(ptHC("rPlanetInHouse",{planet:hcPN(b),n:p.house,sign:hcSN(p.sign)}));
   var conj=hcHouseOccupants(ch,p.house).filter(function(x){return x!==b&&HC_MALEFIC.indexOf(x)>=0;});
   if(conj.length)rsA.push(ptHC("rConjunct",{planet:hcPN(b),other:hcPN(conj[0]),n:p.house}));
  }
 }
 var tend=groupOrder.map(function(sg){
  return ptHC("sTendencyGroup",{body:hcBodyOfSign(sg),list:hcJoin(groups[sg])});
 });
 /* Legs, knees and ankles (Kalapurusha 9th thighs, 10th knees, 11th
    calves, 12th feet): Saturn is the karaka of legs and bones, Mars
    of accidents and sudden injury. When Saturn aspects Mars, the
    combination points to slow or repeating strain in the legs. It is
    a tendency only, never a diagnosis, and never a claim that any
    particular injury has happened. */
 var _marsP=hcPl(ch,"Mars");
 if(_marsP&&hcAfflicted(ch,_marsP,asp)&&(asp[_marsP.house]||[]).indexOf("Saturn")>=0){
  tend.push(ptHC("sTendencyLegs"));
 }
 var tA;
 if(tend.length){
  tA=ptHC("sTendencyIntro",{list:hcJoin(tend.slice(0,4))})+" "+ptHC("sHealthNote");
 }else{
  tA=ptHC("sNoTendency")+" "+ptHC("sHealthNote");
  rsA.push(ptHC("rNoClear"));
 }
 items.push({lbl:"lblHealthAfflict",label:ptHC("lblHealthAfflict"),text:tA,strength:affCount>=3?"weak":affCount>=1?"moderate":"strong",reasons:rsA.length?rsA.slice(0,5):[ptHC("rNoClear")]});
 return items;
}

/* ---------- STUDY ---------- */
function hcStudy(ch,asp){
 var items=[];
 var l5=hcLordOf(ch,5), p5=hcPl(ch,l5);
 var l9=hcLordOf(ch,9), p9=hcPl(ch,l9);
 var me=hcPl(ch,"Mercury"), ju=hcPl(ch,"Jupiter");
 /* Subject score: planet strength, plus links to the 5th, 9th and 10th
    houses and to the 5th/9th lordships. Mercury and Jupiter are the
    karakas of learning; the 5th lord's own planet gets a bonus. */
 var planets=["Mercury","Jupiter","Venus","Mars","Saturn","Sun","Moon"];
 var scored=planets.map(function(b){
  var p=hcPl(ch,b); var s=hcScore(p);
  if(p.house===5||p.house===9||p.house===10)s+=1;
  if(b===l5)s+=2;
  if(b===l9)s+=1;
  if(b===hcLordOf(ch,10))s+=1;
  if(b==="Jupiter"&&(asp[5]||[]).indexOf("Jupiter")>=0)s+=1;
  if(b==="Mercury"&&(asp[5]||[]).indexOf("Mercury")>=0)s+=1;
  return {body:b,score:s};
 });
 scored.sort(function(a,b){return b.score-a.score;});
 var top=scored.filter(function(x){return x.score>=-1;}).slice(0,4);
 var tS, gS;
 if(top.length){
  tS=ptHC("sStudyRank",{list:hcJoin(top.map(function(x){return ptHC("subj"+x.body);}))});
  gS=scored[0].score>=3?"strong":scored[0].score>=1?"moderate":"weak";
 }else{
  tS=ptHC("sNoClear");
  gS="weak";
 }
 var rsS=top.map(function(x){
  return hcScore(hcPl(ch,x.body))>=2?ptHC("rPlanetStrong",{planet:hcPN(x.body)}):ptHC("rPlanetInHouse",{planet:hcPN(x.body),n:hcPl(ch,x.body).house,sign:hcSN(hcPl(ch,x.body).sign)});
 });
 if(!rsS.length)rsS.push(ptHC("rNoClear"));
 items.push({lbl:"lblStudySubjects",label:ptHC("lblStudySubjects"),text:tS,strength:gS,reasons:rsS});

 var capScore=hcScore(p5)+hcScore(me)+hcScore(ju)+(p5&&HC_KENDRA_TRIKONA.indexOf(p5.house)>=0?1:0);
 var gC=capScore>=5?"strong":capScore>=2?"moderate":"weak";
 var tC=ptHC("sHouseSign",{n:5,sign:hcSN(hcSignOfHouse(ch,5)),planet:hcPN(l5)})
  +" "+ptHC("sFifthLord",{planet:hcPN(l5),n:p5?p5.house:"?",sign:p5?hcSN(p5.sign):"?",dignity:p5?hcDG(p5):"?"})
  +" "+ptHC("sMercuryNote",{n:me.house,sign:hcSN(me.sign),dignity:hcDG(me)})
  +" "+ptHC("sJupiterNote",{n:ju.house,sign:hcSN(ju.sign),dignity:hcDG(ju)})
  +" "+ptHC("sNinthNote",{sign:hcSN(hcSignOfHouse(ch,9)),planet:hcPN(l9),n:p9?p9.house:"?"});
 /* D24 (Chaturvimsamsa) is the varga of education itself: its lagna and
    Mercury's house there are a second, independent read on learning. */
 var d24=hcVarga(ch,24);
 tC+=" "+ptHC("sD24Note",{sign:hcSN(d24.lagna),n:d24.houseOf("Mercury")});
 var rsC=[ptHC("rLordInHouse",{planet:hcPN(l5),n:5,m:p5?p5.house:"?"}),
  ptHC("rLordDignity",{planet:hcPN(l5),sign:p5?hcSN(p5.sign):"?",dignity:p5?hcDG(p5):"?"})];
 if(me.combust)rsC.push(ptHC("rPlanetCombust",{planet:hcPN("Mercury")}));
 if(ju.debilitated)rsC.push(ptHC("rPlanetWeak",{planet:hcPN("Jupiter")}));
 else if(hcScore(ju)>=2)rsC.push(ptHC("rPlanetStrong",{planet:hcPN("Jupiter")}));
 rsC.push(ptHC("rD24",{n:d24.houseOf("Mercury")}));
 items.push({lbl:"lblStudyCapacity",label:ptHC("lblStudyCapacity"),text:tC,strength:gC,reasons:rsC});
 return items;
}

/* ---------- CAREER ---------- */
function hcCareer(ch,asp){
 var items=[];
 var l10=hcLordOf(ch,10), p10=hcPl(ch,l10);
 var occ10=hcHouseOccupants(ch,10);
 var d10=hcD10(ch);
 var d10TenthSign=(d10.lagna+9)%12, d10TenthLord=LORDS[d10TenthSign];
 var d10Occ10=hcD10Occupants(ch,d10,10);
 var d10LordHouse=d10.houseOf(d10TenthLord);
 var d10LordSign=d10.signOf(d10TenthLord);
 var d10LordP=hcPl(ch,d10TenthLord);
 var d10LordDig=d10LordP?dignityOf(d10TenthLord,d10LordSign,vargaOf(d10LordP.sid,10).deg):null;

 /* Kind of work, read the way Varahamihira reads vocation (Brihat
    Jataka): the 10th from the lagna, from the Moon and from the Sun,
    taking the strongest of the three, then the D10. Each field is
    read from its own planet's step reading, plus the steps that link
    that planet to the 10th house (in it, ruling it, or in the D10
    10th house). The ranking is the final weighing of those readings
    against each other. */
 function linkBonus(b){
  var s=0, p=hcPl(ch,b);
  if(p.house===10)s+=2;
  if(b===l10)s+=2;
  if(d10Occ10.indexOf(b)>=0)s+=1;
  if(b===d10TenthLord)s+=1;
  return s;
 }
 /* The 6th lord in the 10th house is the classical service step:
    the 6th is service and the 7th is independent work, so a strong
    6th against a weak 7th reads as a worker, not a trader. It is a
    step in the reading, not a point: it lifts steady service
    (Saturn's field) above trade. */
 var l6k=hcLordOf(ch,6), p6k=hcPl(ch,l6k);
 var serviceBonus=(p6k&&p6k.house===10)?2:0;
 var kinds=[
  {key:"kindGovt",body:"Sun",score:hcScore(hcPl(ch,"Sun"))+linkBonus("Sun")},
  {key:"kindPrivate",body:"Saturn",score:hcScore(hcPl(ch,"Saturn"))+linkBonus("Saturn")+serviceBonus},
  {key:"kindTrade",body:"Mercury",score:hcScore(hcPl(ch,"Mercury"))+linkBonus("Mercury")},
  {key:"kindTeaching",body:"Jupiter",score:hcScore(hcPl(ch,"Jupiter"))+linkBonus("Jupiter")},
  {key:"kindTechnical",body:"Mars",score:hcScore(hcPl(ch,"Mars"))+linkBonus("Mars")},
  {key:"kindCreative",body:"Venus",score:hcScore(hcPl(ch,"Venus"))+linkBonus("Venus")}
 ];
 kinds.sort(function(a,b){return b.score-a.score;});
 var topKinds=kinds.filter(function(k){return k.score>=-1;}).slice(0,3);
 var gK=topKinds.length&&topKinds[0].score>=4?"strong":topKinds.length&&topKinds[0].score>=2?"moderate":"weak";
 var tK=ptHC("sTenthLord",{sign:hcSN(hcSignOfHouse(ch,10)),planet:hcPN(l10)})
  +" "+ptHC("sLordPlace",{planet:hcPN(l10),m:p10?p10.house:"?",sign:p10?hcSN(p10.sign):"?",dignity:p10?hcDG(p10):"?"})
  +" "+(occ10.length?ptHC("sTenthOccupants",{list:hcJoin(occ10.map(hcPN))}):ptHC("sEmpty"))
  +" "+ptHC("sD10Note",{sign:hcSN(d10.lagna),sign2:hcSN(d10TenthSign),planet:hcPN(d10TenthLord)})
  +" "+(d10Occ10.length?ptHC("sD10TenthOcc",{list:hcJoin(d10Occ10.map(hcPN))}):ptHC("sD10TenthEmpty"));
 /* Varahamihira (Brihat Jataka, vocation chapter): livelihood is judged
    from the 10th counted from the lagna, from the Moon and from the Sun,
    taking the strongest of the three. The Moon-chart 10th is the second
    reading here. */
 var moonTenthSign=(ch.moonSign+9)%12, moonTenthLord=LORDS[moonTenthSign];
 var moonTenthLordP=hcPl(ch,moonTenthLord);
 tK+=" "+ptHC("sMoonTenth",{sign:hcSN(moonTenthSign),planet:hcPN(moonTenthLord),n:moonTenthLordP?moonTenthLordP.house:"?"});
 /* Bhava Chalit: if the 10th lord's felt house differs from its sign
    house, daily life experiences the work there. */
 var chalitMoved=p10&&p10.chalitHouse!==p10.house;
 if(chalitMoved)tK+=" "+ptHC("sChalitNote",{n:p10.chalitHouse});
 tK+=" "+(topKinds.length?ptHC("sKindRank",{list:hcJoin(topKinds.map(function(k){return ptHC(k.key);}))}):ptHC("sNoClear"));
 var rsK=[ptHC("rLordInHouse",{planet:hcPN(l10),n:10,m:p10?p10.house:"?"}),
  ptHC("rD10Lagna",{sign:hcSN(d10.lagna)}),
  ptHC("rD10Tenth",{sign:hcSN(d10TenthSign),planet:hcPN(d10TenthLord)}),
  ptHC("rMoonTenth",{sign:hcSN(moonTenthSign),planet:hcPN(moonTenthLord)})];
 if(serviceBonus)rsK.push(ptHC("rLordInHouse",{planet:hcPN(l6k),n:6,m:10}));
 if(occ10.length)rsK.push(ptHC("rOccupants",{n:10,list:hcJoin(occ10.map(hcPN))}));
 if(chalitMoved)rsK.push(ptHC("rChalit",{n:p10.chalitHouse}));
 items.push({lbl:"lblCareerKind",label:ptHC("lblCareerKind"),text:tK,strength:gK,reasons:rsK});

 /* Job vs business, the classical thumb rule: the 6th house and
    Saturn/Sun favour service, the 7th house, Mercury/Jupiter and the
    3rd/11th favour trade and independent work. Each side is read step
    by step and the two readings are weighed against each other. */
 var l6=hcLordOf(ch,6), l7=hcLordOf(ch,7), l11=hcLordOf(ch,11);
 var p6=hcPl(ch,l6), p7=hcPl(ch,l7);
 var service=0, business=0;
 var sat=hcPl(ch,"Saturn"), sun=hcPl(ch,"Sun"), mer=hcPl(ch,"Mercury"), jup=hcPl(ch,"Jupiter"), mar=hcPl(ch,"Mars");
 if(sat.house===10||sat.house===6)service+=2;
 if(HC_KENDRA_TRIKONA.indexOf(sat.house)>=0)service+=1;
 if(sun.house===10)service+=1;
 if(p10&&p10.house===6)service+=2;
 if(p6&&p6.house===10)service+=1;
 if(hcScore(sat)>=2)service+=1;
 if(mer.house===10||mer.house===11)business+=1;
 if(jup.house===10||jup.house===11)business+=1;
 if(p10&&p10.house===7)business+=2;
 if(p7&&p7.house===10)business+=1;
 if(mar.house===3||mar.house===10||mar.house===11)business+=1;
 if(hcScore(mer)>=2)business+=1;
 if(hcScore(jup)>=2)business+=1;
 var verdict=business-service>=2?"business":service-business>=2?"job":"both";
 var tJB=ptHC("sServicePoints",{n:service,m:business})+" "
  +(verdict==="job"?ptHC("sVerdictJob"):verdict==="business"?ptHC("sVerdictBusiness"):ptHC("sVerdictBoth",{n:service,m:business}));
 var gJB=Math.abs(service-business)>=2?"moderate":"weak";
 var rsJB=[ptHC("rLordInHouse",{planet:hcPN(l6),n:6,m:p6?p6.house:"?"}),
  ptHC("rLordInHouse",{planet:hcPN(l7),n:7,m:p7?p7.house:"?"})];
 if(sat.house===10)rsJB.push(ptHC("rPlanetInHouse",{planet:hcPN("Saturn"),n:10,sign:hcSN(sat.sign)}));
 if(mer.house===10)rsJB.push(ptHC("rPlanetInHouse",{planet:hcPN("Mercury"),n:10,sign:hcSN(mer.sign)}));
 items.push({lbl:"lblCareerJobBusiness",label:ptHC("lblCareerJobBusiness"),text:tJB,strength:gJB,reasons:rsJB});

 /* Dasha: current Mahadasha/Antardasha and the next antardasha that
    supports career (lord of 10th/11th, or placed in the D10 10th).
    Only future dates are named. */
 var tD, gD="weak", rsD=[];
 try{
  var mds=(typeof vimshottari!=="undefined")?vimshottari(ch.birthDate,hcPl(ch,"Moon").sid):null;
  var now=new Date();
  var cur=mds?(typeof dashaAt!=="undefined"?dashaAt(mds,now):null):null;
  if(cur){
   tD=ptHC("sDashaNow",{md:hcPN(cur.md),ad:cur.ad?hcPN(cur.ad):"-"});
   rsD.push(ptHC("rDashaNow",{md:hcPN(cur.md),ad:cur.ad?hcPN(cur.ad):"-"}));
   var nextAd=null;
   if(typeof antardashas!=="undefined"){
    for(var mi=0;mi<mds.length;mi++){
     var ads=antardashas(mds[mi]);
     for(var ai=0;ai<ads.length;ai++){
      var ad=ads[ai];
      if(ad.end<=now)continue;
      if(ad.ad===l10||ad.ad===l11||d10.houseOf(ad.ad)===10||hcPl(ch,ad.ad).house===10){
       if(!nextAd)nextAd=ad;
      }
     }
     if(nextAd)break;
    }
   }
   if(nextAd){
    var start=nextAd.start<now?now:nextAd.start;
    tD+=" "+ptHC("sNextAd",{ad:hcPN(nextAd.ad),date:hcFmtDate(start)});
    rsD.push(ptHC("rNextDasha",{ad:hcPN(nextAd.ad),date:hcFmtDate(start)}));
   }
   tD+=" "+ptHC("sDashaNote");
   gD=(cur.md===l10||cur.ad===l10||cur.ad===l11)?"strong":(cur.md==="Jupiter"||cur.md==="Saturn"||cur.md==="Mercury")?"moderate":"weak";
  }else{
   tD=ptHC("sNoClear");
   rsD.push(ptHC("rNoClear"));
  }
 }catch(e){
  tD=ptHC("sNoClear");
  rsD=[ptHC("rNoClear")];
 }
 items.push({lbl:"lblCareerDasha",label:ptHC("lblCareerDasha"),text:tD,strength:gD,reasons:rsD});
 return items;
}

/* ---------- entry point ---------- */
function computeHealthCareer(ch){
 if(!ch||!ch.planets)return {id:"healthcareer",titleKey:"predHealthCareerTitle",items:[]};
 var asp=hcAspects(ch);
 var items=[];
 try{items=items.concat(hcHealth(ch,asp));}catch(e){}
 try{items=items.concat(hcStudy(ch,asp));}catch(e){}
 try{items=items.concat(hcCareer(ch,asp));}catch(e){}
 /* Full factors in every "Why" fold (predict-full.js): degrees,
    nakshatras and their lords, combustion orbs, vargottama, Chalit
    cusp distances, D9 and the topic's vargas, graha drishti. Items
    are in a fixed order: vitality, 6th, 8th/12th, afflictions, study
    subjects, study capacity, career kind, job/business, dasha. */
 if(typeof fuAdd==="function"){
  const _fuMap=[
   [["Saturn","Moon"],[1],[27,9]],
   [["Mercury","Ketu"],[6],[30,9]],
   [["Sun","Jupiter","Venus"],[8,12],[9]],
   [["Moon","Mars","Mercury","Sun","Jupiter"],[9,10],[27,30,9]],
   [["Mercury","Moon","Jupiter","Venus"],[5,9],[24,9]],
   [["Venus","Mercury","Jupiter"],[5,9],[24,9]],
   [["Venus","Mercury","Ketu"],[10],[10,9]],
   [["Saturn","Mercury","Moon"],[6,7,10],[10,9]],
   [["Rahu"],[10,11],[10,9]]
  ];
  for(let i=0;i<items.length&&i<_fuMap.length;i++){
   try{fuAdd(ch,[items[i]],_fuMap[i][0],_fuMap[i][1],_fuMap[i][2]);}catch(e){}
  }
 }
 return {id:"healthcareer",titleKey:"predHealthCareerTitle",items:items};
}
if(typeof window!=="undefined"){
 if(!window.PRED_SECTIONS)window.PRED_SECTIONS=[];
 window.PRED_SECTIONS.push({id:"healthcareer",compute:computeHealthCareer});
}
