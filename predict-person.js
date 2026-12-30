/* predict-person.js: "the person" predictions, vastu dosh, appearance, 
   personality / birthmark / mole, introvert-extrovert nature, mind
   tendencies, speech. Loads AFTER app-16g.js, varga-16g.js and
   predict-16m.js; uses their globals only (LORDS, SIGNS, dignityOf,
   navamsaSign, vargaOf, planetName, signName, lang, norm360, norm180,
   vimshottari, antardashas, dashaAt). Method notes live in methods/
   vastu-dosh.md, appearance-personality.md, nature-introvert-extrovert.md,
   mind-tendencies.md and speech.md. Nothing here is a medical diagnosis;
   the mind section says so in its own text.
   Full-chart rebuild (17 Nov 2026, Build 2026-11-17f): every topic is
   now read the way a classical astrologer reads it, step by step
   (lagna lord, house, house lord, karaka, divisional chart, navamsa,
   dasha, transits, yogas, final weighing with cancellation), using
   predict-full.js. Speech is decided by fuWeigh() over named steps:
   Mercury being vargottama softens its combustion, and the 2nd lord
   being vargottama steadies it, so the reading is a slight, occasional
   difficulty. The answer stands as the weighing gives it: no softening,
   no comforting words. Every item's "Why" fold carries
   the full factors from predict-full.js via fuAdd(), in step order. */
"use strict";
(function(){
const PSTR_person={
en:{
predPersonTitle:"The person",
pVastu:"Vastu dosh (home)",
pAppear:"Look, physique and personality",
pNature:"Nature: introvert or extrovert",
pMind:"Mind: tendencies",
pSpeech:"Speech",
vNone:"This chart has no vastu dosh. The 4th house of home is {sign}, its lord is {lord}, and no strong affliction falls on the house or its lord.",
vHas:"This chart has a vastu dosh of the {kind} kind. The 4th house of home is {sign} and its lord is {lord}. This is a tendency of the chart, not a survey of any actual house.",
vKindRahu:"unsettled home, frequent moves and sudden disturbance",
vKindSaturn:"delay, old or run-down house and difficulty settling",
vKindMars:"quarrels at home and trouble over land or building",
vKindKetu:"strange, incomplete or heavy feeling in the house",
vKindEighth:"hidden trouble, possibly legal or ancestral, in the house",
vKindGeneral:"general affliction of the house of home",
rVastuIn4:"{planet} sits in the 4th house of home.",
rVastuAsp4:"{planet} aspects the 4th house.",
rVastuLordAsp:"{planet} is the lord of the 4th house and aspects its own house, which protects the house.",
rVastuLordDebil:"The 4th lord {lord} is debilitated, so it is weak.",
rVastuLordCombust:"The 4th lord {lord} is combust, so its light is burnt out.",
rVastuLordEnemy:"The 4th lord {lord} is in an enemy sign, so it struggles.",
rVastuLordDust:"The 4th lord {lord} sits in the {house}th house, a difficult house.",
rVastuEighth:"The 8th lord {lord} afflicts the 4th house.",
rVastuBenAsp:"{planet} aspects the 4th house with a benefic influence, which gives relief.",
rVastuLordFar:"The 4th lord sits in the 9th house, far from home, which points to living away from the birthplace.",
aText:"Lagna is {lagna}. The chart points to {build}, and a nature that is {temper}. {mods} The Moon is in {moon}, which adds a {moontemper} shade to the mind. The strongest influence on the personality comes from {strong}. {mole}",
aNoMod:"No planet sits in the lagna or aspects it strongly, so the lagna sign itself gives the main picture.",
aUnknown:"The birth time is unknown, so the lagna is taken from the Moon sign and this picture is less certain.",
aBuild0:"a strong, athletic build with a prominent head",
aBuild1:"a steady, well-built frame with a broad face",
aBuild2:"a slim, quick, changeable build",
aBuild3:"a soft, rounded build",
aBuild4:"a strong, broad build with a commanding presence",
aBuild5:"a neat, slim, well-proportioned build",
aBuild6:"a balanced, graceful, medium build",
aBuild7:"a medium, compact, sturdy build",
aBuild8:"a tall, strong, athletic build",
aBuild9:"a lean, tallish build with prominent teeth",
aBuild10:"a tall, lean, angular build",
aBuild11:"a soft, medium build with large eyes",
aTemp0:"direct, bold and impatient",
aTemp1:"patient, steady and fond of comfort",
aTemp2:"quick, curious and talkative",
aTemp3:"sensitive, caring and moody",
aTemp4:"proud, generous and fond of attention",
aTemp5:"careful, analytical and fond of order",
aTemp6:"diplomatic, fair and fond of company",
aTemp7:"intense, private and determined",
aTemp8:"honest, hopeful and fond of freedom",
aTemp9:"serious, patient and ambitious",
aTemp10:"original, friendly and fond of ideas",
aTemp11:"gentle, dreamy and compassionate",
aModSaturn:"Saturn touches the lagna, which tends to make the body lean and thin.",
aModJupiter:"Jupiter touches the lagna, which tends to make the build fuller and heavier.",
aModVenus:"Venus touches the lagna, which tends to give an attractive face and large eyes.",
aModMars:"Mars touches the lagna, which tends to make the body athletic and the complexion reddish.",
aModSun:"The Sun touches the lagna, which tends to give a lean build and a bright face.",
aModMoon:"The Moon touches the lagna, which tends to give a round, changeable face.",
aModMercury:"Mercury touches the lagna, which tends to give a youthful, quick look.",
aModRahu:"Rahu touches the lagna, which tends to make the appearance unusual or changeable.",
aModKetu:"Ketu touches the lagna, which tends to make the body thin and the manner withdrawn.",
aModMixed:"Saturn and Jupiter both touch the lagna, so the build stays medium rather than clearly lean or heavy.",
aMole:"A mark is only a possibility, never a certainty. The classical drekkana rule points to {mark1}. {mark2}",
aMoleOne:"A mark is only a possibility, never a certainty. The classical drekkana rule points to {mark1}.",
aMoleScar:"a possible scar or wound mark around the {part}",
aMoleMark:"a possible mole or birthmark around the {part}",
bodySet1:"top of the head|right eye|right ear|right nostril|right cheek|right side of the chin|face|left side of the chin|left cheek|left nostril|left ear|left eye",
bodySet2:"neck|right hand|right shoulder|right side of the trunk|right side of the chest|right side of the stomach|navel|left side of the stomach|left side of the chest|left side of the trunk|left shoulder|left hand",
bodySet3:"lower abdomen|genitals|right groin|right thigh|right knee|right calf|feet|left calf|left knee|left thigh|left groin|anus",
rAppLag:"Lagna is {lagna}, ruled by {lord}.",
rAppLord:"The lagna lord {lord} sits in the {house}th house, in {sign}.",
rAppInLag:"{planet} sits in the lagna.",
rAppAspLag:"{planet} aspects the lagna.",
rAppMoon:"The Moon is in {sign}.",
rAppStrong:"The strongest planet by dignity is {planet}.",
rAppStrongN:"The strongest planets by dignity are {planet}.",
rMoleLord:"The lagna lord sits in the {house}th house, which the drekkana rule maps to the {part}.",
rMoleMalefic:"{planet}, a malefic, sits in the {house}th house, which the drekkana rule maps to the {part}.",
nIntro:"You are an introvert. {lord} rules the lagna and the Moon is in {moon}; the inward signs are stronger. You recharge alone, keep a small circle, and open up only with people you trust.",
nIntroStrong:"You are an introvert. {lord} rules the lagna, the Moon is in {moon}, and the inward signs and Saturn's weight are strong. Such a person recharges alone, keeps a small circle, and opens up only with time.",
nExtro:"You are an extrovert. {lord} rules the lagna and the Moon is in {moon}; the outward signs are stronger. You recharge with people, keep a wide circle, and speak your mind freely.",
nExtroStrong:"You are an extrovert. {lord} rules the lagna, the Moon is in {moon}, and the outward signs are strong. Such a person recharges with people and is at ease in a crowd.",
nMix:"You are neither a clear introvert nor a clear extrovert. {lord} rules the lagna and the Moon is in {moon}; the inward and outward signs are nearly balanced. You are quiet in new company and open with familiar people, or open at work and quiet at home.",
rNatLag:"Lagna is {lagna}, of the {element} element.",
rNatMoon:"The Moon is in {moon}, of the {element} element.",
rNatLord:"The lagna lord {lord} sits in {sign}, of the {element} element.",
rNatSaturn:"Saturn touches the lagna or the Moon, which pulls the nature inward.",
rNatMercury:"Mercury is strong and well placed, which pulls the nature outward into talk and company.",
rNatMercuryWeak:"Mercury is weak or afflicted, which pulls the nature inward.",
rNatThird:"The 3rd house of effort and talk holds {planets}.",
rNatMoonAff:"The Moon is afflicted by {planet}, which makes the mind withdraw.",
rNatPlanets:"{n} planets sit in the 1st, 3rd or 10th house, the outward houses.",
rNatPlanets1:"1 planet sits in the 1st, 3rd or 10th house, the outward houses.",
mDisclaim:"This is only an astrological tendency from the chart, not a medical diagnosis. Only a doctor can diagnose autism, ADHD or OCD, and nothing here should be read as one.",
mNone:"Your mind shows no strong pull toward autism, ADHD or OCD. The Moon and Mercury are not heavily afflicted together, and the 5th house and lagna lord are not both weak.",
mTend:"Your mind runs to {list}. This is an astrological tendency only, not a diagnosis.",
mTendRestless:"restlessness, a racing mind and scattered attention (ADHD-like tendency)",
mTendWorry:"low mood, worry and overthinking (depressive tendency)",
mTendScatter:"scattered attention and forgetfulness (ADHD-like tendency)",
mTendRepet:"repetitive worry and over-checking (OCD-like tendency)",
mTendWithdrawn:"withdrawal and difficulty with social ease (autism-like tendency)",
rMindMoonSat:"The Moon is afflicted by Saturn.",
rMindMoonMars:"The Moon is joined to or aspected by Mars.",
rMindMercKetu:"Mercury is joined to or aspected by Ketu.",
rMindMercRahu:"Mercury is joined to or aspected by Rahu.",
rMindMercSat:"Mercury is joined to or aspected by Saturn.",
rMindFifth:"The 5th house or its lord {lord} is afflicted or weak.",
rMindLagLord:"The lagna lord {lord} is weak.",
rMindJupRelief:"Jupiter joins or aspects Mercury, which gives relief to the mind.",
rMindMoonMerc:"The Moon and Mercury are both afflicted at once.",
rMindMoonWeak:"The Moon is weak ({why}).",
rMindMercWeak:"Mercury is weak ({why}).",
rMindNone:"The Moon, Mercury, 5th house and lagna lord show no heavy affliction together.",
sNone:"You have no speaking difficulty, now or in childhood. The 2nd house of speech, its lord and Mercury are not heavily afflicted.",
sWeak:"You have a slight speaking difficulty. {child} {now} The 2nd house of speech and Mercury carry a light affliction, with benefic support beside it, so any trouble is mild and occasional.",
sMod:"You have a speaking difficulty. {child} {now} The 2nd house of speech, its lord or Mercury is afflicted by a malefic without full benefic relief.",
sChildYes:"You had trouble speaking in childhood, as hesitation or stammering,",
sChildNo:"You had no speaking trouble in childhood,",
sNowYes:"and it still shows now under stress.",
sNowNo:"and you have none now.",
rSpLordWeak:"The 2nd lord {lord} is weak ({why}).",
rSpLordDust:"The 2nd lord {lord} sits in the {house}th house.",
rSpMercAff:"Mercury is afflicted by {planet}.",
rSpSecond:"{planet} sits in the 2nd house of speech.",
rSpSecondAsp:"{planet} aspects the 2nd house.",
rSpBenRelief:"{planet} gives benefic support to the 2nd house or Mercury.",
rSpVak:"The classical Vakchalana pattern is partly present: a malefic rules the 2nd house and its lord is weak.",
rSpDashaNow:"The running dasha is {md} Mahadasha, {ad} Antardasha.",
rSpDashaChild:"In childhood (ages 3 to 13) the dashas of {lords} ran, which touch Mercury or the 2nd house.",
elFire:"fire",elEarth:"earth",elAir:"air",elWater:"water",andWord:" and ",
rVastuD4Aff:"In the Chaturthamsha (D4), the chart of property, {planet} sits in the 4th house.",
rVastuD4Lord:"In the D4 chart the 4th lord {lord} is weak.",
rVastuD4Ben:"In the D4 chart a benefic sits in the 4th house, which gives relief.",
rVastuMoon4:"From the Moon as lagna, the 4th house is also touched by {planet}.",
rAppD9:"The Navamsa lagna is {sign}, which adds a {temper} shade to the look.",
rNatChandra:"From the Moon as lagna, the lagna is {sign}, of the {element} element.",
rNatThirdMoon:"From the Moon, the 3rd house holds {planets}.",
rMindD9Weak:"In the Navamsa, {planet} is weak ({why}).",
rMindD9Strong:"In the Navamsa, {planet} is strong, which steadies the mind.",
rSpVakFull:"The full classical Vakchalana pattern is present: a malefic rules the 2nd house, its lord sits in a cruel Navamsa, and no benefic touches the 2nd house.",
rSpVakPart:"The Vakchalana pattern is partly present: the 2nd lord {lord} sits in a cruel Navamsa ({sign}).",
rSpChalitGood:"In the Bhava Chalit chart, {planet} moves into the {house}th house, which supports speech.",
rSpChalitBad:"In the Bhava Chalit chart, {planet} moves into the {house}th house, which weakens speech.",
rSpVarg:"{planet} is vargottama, the same sign in D1 and D9, which steadies speech.",
rSpKendra:"{planet} sits in a kendra house, which gives speech strength."
},
hi:{
predPersonTitle:"व्यक्ति",
pVastu:"वास्तु दोष (घर)",
pAppear:"रूप, शरीर और व्यक्तित्व",
pNature:"स्वभाव: अंतर्मुखी या बहिर्मुखी",
pMind:"मन: प्रवृत्तियाँ",
pSpeech:"वाणी",
vNone:"इस कुंडली में कोई वास्तु दोष नहीं है। घर का चौथा भाव {sign} है, उसका स्वामी {lord} है, और भाव या उसके स्वामी पर कोई प्रबल पीड़ा नहीं है।",
vHas:"इस कुंडली में {kind} प्रकार का वास्तु दोष है। घर का चौथा भाव {sign} है और उसका स्वामी {lord} है। यह कुंडली की एक प्रवृत्ति है, किसी असली घर का सर्वेक्षण नहीं।",
vKindRahu:"अस्थिर घर, बार-बार स्थान बदलना और घर में अचानक परेशानी",
vKindSaturn:"देरी, पुराना या जर्जर घर और बसने में कठिनाई",
vKindMars:"घर में झगड़े और ज़मीन या निर्माण को लेकर परेशानी",
vKindKetu:"घर में अजीब, अधूरा या भारी एहसास",
vKindEighth:"घर में छिपी परेशानी, संभवतः कानूनी या पैतृक",
vKindGeneral:"घर के भाव की सामान्य पीड़ा",
rVastuIn4:"{planet} घर के चौथे भाव में बैठा है।",
rVastuAsp4:"{planet} चौथे भाव को देख रहा है।",
rVastuLordAsp:"{planet} चौथे भाव का स्वामी है और अपने ही भाव को देख रहा है, जो भाव की रक्षा करता है।",
rVastuLordDebil:"चौथे भाव का स्वामी {lord} नीच है, इसलिए कमज़ोर है।",
rVastuLordCombust:"चौथे भाव का स्वामी {lord} अस्त है, इसलिए उसकी रोशनी दब गई है।",
rVastuLordEnemy:"चौथे भाव का स्वामी {lord} शत्रु राशि में है, इसलिए संघर्ष करता है।",
rVastuLordDust:"चौथे भाव का स्वामी {lord} {house}वें भाव में बैठा है, जो एक कठिन भाव है।",
rVastuEighth:"आठवें भाव का स्वामी {lord} चौथे भाव को पीड़ित कर रहा है।",
rVastuBenAsp:"{planet} शुभ प्रभाव से चौथे भाव को देख रहा है, जिससे राहत मिलती है।",
rVastuLordFar:"चौथा स्वामी नवें भाव में बैठा है, जो घर से दूर है, इसलिए जन्मस्थान से दूर रहने का संकेत है।",
aText:"लग्न {lagna} है। कुंडली {build} की ओर इशारा करती है, और स्वभाव {temper} है। {mods} चंद्रमा {moon} में है, जो मन को {moontemper} रंग देता है। व्यक्तित्व पर सबसे मज़बूत प्रभाव {strong} का है। {mole}",
aNoMod:"लग्न में कोई ग्रह नहीं बैठा है और कोई ग्रह उसे मज़बूती से नहीं देख रहा है, इसलिए लग्न राशि ही मुख्य तस्वीर देती है।",
aUnknown:"जन्म समय ज्ञात नहीं है, इसलिए लग्न चंद्र राशि से लिया गया है और यह तस्वीर कम निश्चित है।",
aBuild0:"मज़बूत, फुर्तीला शरीर और बड़ा सिर",
aBuild1:"स्थिर, सुगठित शरीर और चौड़ा चेहरा",
aBuild2:"पतला, फुर्तीला और बदलता हुआ शरीर",
aBuild3:"नरम, गोल-मटोल शरीर",
aBuild4:"मज़बूत, चौड़ा शरीर और प्रभावशाली व्यक्तित्व",
aBuild5:"साफ-सुथरा, पतला और सुडौल शरीर",
aBuild6:"संतुलित, सुंदर और मध्यम शरीर",
aBuild7:"मध्यम, सघन और मज़बूत शरीर",
aBuild8:"लंबा, मज़बूत और फुर्तीला शरीर",
aBuild9:"पतला, कुछ लंबा शरीर और उभरे हुए दाँत",
aBuild10:"लंबा, पतला और कोणीय शरीर",
aBuild11:"नरम, मध्यम शरीर और बड़ी आँखें",
aTemp0:"सीधा, साहसी और अधीर",
aTemp1:"धैर्यवान, स्थिर और आराम पसंद",
aTemp2:"तेज़, जिज्ञासु और बातूनी",
aTemp3:"संवेदनशील, देखभाल करने वाला और मूडी",
aTemp4:"गर्वीला, उदार और ध्यान पसंद",
aTemp5:"सावधान, विश्लेषणात्मक और व्यवस्था पसंद",
aTemp6:"कूटनीतिक, निष्पक्ष और संगति पसंद",
aTemp7:"तीव्र, निजी और दृढ़ निश्चयी",
aTemp8:"ईमानदार, आशावादी और स्वतंत्रता पसंद",
aTemp9:"गंभीर, धैर्यवान और महत्वाकांक्षी",
aTemp10:"मौलिक, मित्रवत और विचार पसंद",
aTemp11:"कोमल, स्वप्निल और दयालु",
aModSaturn:"शनि लग्न को छू रहा है, जिससे शरीर पतला और दुबला रहता है।",
aModJupiter:"गुरु लग्न को छू रहा है, जिससे शरीर भरापूरा और भारी रहता है।",
aModVenus:"शुक्र लग्न को छू रहा है, जिससे चेहरा आकर्षक और आँखें बड़ी रहती हैं।",
aModMars:"मंगल लग्न को छू रहा है, जिससे शरीर फुर्तीला और रंग कुछ लाल रहता है।",
aModSun:"सूर्य लग्न को छू रहा है, जिससे शरीर पतला और चेहरा तेजस्वी रहता है।",
aModMoon:"चंद्रमा लग्न को छू रहा है, जिससे चेहरा गोल और बदलता हुआ रहता है।",
aModMercury:"बुध लग्न को छू रहा है, जिससे रूप युवा और फुर्तीला रहता है।",
aModRahu:"राहु लग्न को छू रहा है, जिससे रूप असामान्य या बदलता हुआ रहता है।",
aModKetu:"केतु लग्न को छू रहा है, जिससे शरीर पतला और व्यवहार अंतर्मुखी रहता है।",
aModMixed:"शनि और गुरु दोनों लग्न को छू रहे हैं, इसलिए शरीर स्पष्ट रूप से पतला या भारी न होकर मध्यम रहता है।",
aMole:"निशान केवल एक संभावना है, कभी निश्चित नहीं। शास्त्रीय द्रेक्काण नियम {mark1} की ओर इशारा करता है। {mark2}",
aMoleOne:"निशान केवल एक संभावना है, कभी निश्चित नहीं। शास्त्रीय द्रेक्काण नियम {mark1} की ओर इशारा करता है।",
aMoleScar:"{part} के आसपास चोट या घाव के निशान की संभावना",
aMoleMark:"{part} के आसपास तिल या जन्म-निशान की संभावना",
bodySet1:"सिर का ऊपरी भाग|दाहिनी आँख|दाहिना कान|दाहिना नथुना|दाहिना गाल|ठोड़ी का दाहिना भाग|चेहरा|ठोड़ी का बायाँ भाग|बायाँ गाल|बायाँ नथुना|बायाँ कान|बाईं आँख",
bodySet2:"गर्दन|दाहिना हाथ|दाहिना कंधा|धड़ का दाहिना भाग|छाती का दाहिना भाग|पेट का दाहिना भाग|नाभि|पेट का बायाँ भाग|छाती का बायाँ भाग|धड़ का बायाँ भाग|बायाँ कंधा|बायाँ हाथ",
bodySet3:"निचला पेट|गुप्तांग|दाहिनी जंघा-मूल|दाहिनी जाँघ|दाहिना घुटना|दाहिनी पिंडली|पैर|बाईं पिंडली|बायाँ घुटना|बाईं जाँघ|बाईं जंघा-मूल|गुदा",
rAppLag:"लग्न {lagna} है, जिसका स्वामी {lord} है।",
rAppLord:"लग्न स्वामी {lord} {house}वें भाव में, {sign} राशि में बैठा है।",
rAppInLag:"{planet} लग्न में बैठा है।",
rAppAspLag:"{planet} लग्न को देख रहा है।",
rAppMoon:"चंद्रमा {sign} में है।",
rAppStrong:"गरिमा के हिसाब से सबसे मज़बूत ग्रह {planet} है।",
rAppStrongN:"गरिमा के हिसाब से सबसे मज़बूत ग्रह {planet} हैं।",
rMoleLord:"लग्न स्वामी {house}वें भाव में बैठा है, जिसे द्रेक्काण नियम {part} से जोड़ता है।",
rMoleMalefic:"पाप ग्रह {planet} {house}वें भाव में बैठा है, जिसे द्रेक्काण नियम {part} से जोड़ता है।",
nIntro:"आप अंतर्मुखी हैं। {lord} लग्न का स्वामी है और चंद्रमा {moon} में है; भीतर के संकेत प्रबल हैं। आप अकेले में ऊर्जा पाते हैं, छोटा घेरा रखते हैं, और सिर्फ भरोसेमंद लोगों से खुलते हैं।",
nIntroStrong:"आप अंतर्मुखी हैं। लग्न का स्वामी {lord} है, चंद्रमा {moon} में है, और भीतरी राशियों व शनि का भार प्रबल है। ऐसा व्यक्ति अकेले में तरोताज़ा होता है, छोटा घेरा रखता है, और सिर्फ समय के साथ खुलता है।",
nExtro:"आप बहिर्मुखी हैं। {lord} लग्न का स्वामी है और चंद्रमा {moon} में है; बाहर के संकेत प्रबल हैं। आप लोगों के साथ ऊर्जा पाते हैं, बड़ा घेरा रखते हैं, और मन की बात खुलकर कहते हैं।",
nExtroStrong:"आप बहिर्मुखी हैं। लग्न का स्वामी {lord} है, चंद्रमा {moon} में है, और बाहरी राशियाँ प्रबल हैं। ऐसा व्यक्ति लोगों के साथ तरोताज़ा होता है और भीड़ में सहज रहता है।",
nMix:"आप न साफ अंतर्मुखी हैं, न साफ बहिर्मुखी। {lord} लग्न का स्वामी है और चंद्रमा {moon} में है; भीतर और बाहर के संकेत लगभग संतुलित हैं। आप नए लोगों के बीच शांत रहते हैं और परिचित लोगों से खुलकर मिलते हैं, या काम पर खुले और घर पर शांत रहते हैं।",
rNatLag:"लग्न {lagna} है, जो एक {element} राशि है।",
rNatMoon:"चंद्रमा {moon} में है, जो एक {element} राशि है।",
rNatLord:"लग्न स्वामी {lord} {sign} में बैठा है, जो एक {element} राशि है।",
rNatSaturn:"शनि लग्न या चंद्रमा को छू रहा है, जो स्वभाव को भीतर की ओर खींचता है।",
rNatMercury:"बुध मज़बूत और अच्छी जगह पर है, जो स्वभाव को बातचीत और संगति की ओर बाहर खींचता है।",
rNatMercuryWeak:"बुध कमज़ोर या पीड़ित है, जो स्वभाव को भीतर की ओर खींचता है।",
rNatThird:"परिश्रम और बोलचाल के तीसरे भाव में {planets} हैं।",
rNatMoonAff:"चंद्रमा {planet} से पीड़ित है, जिससे मन सिमट जाता है।",
rNatPlanets:"बाहरी भावों, पहले, तीसरे या दसवें भाव में {n} ग्रह बैठे हैं।",
rNatPlanets1:"बाहरी भावों, पहले, तीसरे या दसवें भाव में 1 ग्रह बैठा है।",
mDisclaim:"यह कुंडली से केवल एक ज्योतिषीय प्रवृत्ति है, कोई चिकित्सीय निदान नहीं। ऑटिज़्म, ADHD या OCD का निदान केवल डॉक्टर कर सकता है, और यहाँ कुछ भी उस रूप में नहीं पढ़ा जाना चाहिए।",
mNone:"आपके मन में ऑटिज्म, ADHD या OCD की ओर कोई प्रबल खिंचाव नहीं दिखता। चंद्रमा और बुध एक साथ भारी रूप से पीड़ित नहीं हैं, और पाँचवाँ भाव और लग्न स्वामी दोनों कमजोर नहीं हैं।",
mTend:"आपका मन {list} की ओर जाता है। यह केवल एक ज्योतिषीय प्रवृत्ति है, निदान नहीं।",
mTendRestless:"बेचैनी, तेज़ दौड़ता मन और बिखरा ध्यान (ADHD जैसी प्रवृत्ति)",
mTendWorry:"उदासी, चिंता और अधिक सोचना (अवसाद जैसी प्रवृत्ति)",
mTendScatter:"बिखरा ध्यान और भूलना (ADHD जैसी प्रवृत्ति)",
mTendRepet:"बार-बार चिंता और बार-बार जाँचना (OCD जैसी प्रवृत्ति)",
mTendWithdrawn:"सिमटना और सामाजिक सहजता में कठिनाई (ऑटिज़्म जैसी प्रवृत्ति)",
rMindMoonSat:"चंद्रमा शनि से पीड़ित है।",
rMindMoonMars:"चंद्रमा मंगल के साथ है या मंगल उसे देख रहा है।",
rMindMercKetu:"बुध केतु के साथ है या केतु उसे देख रहा है।",
rMindMercRahu:"बुध राहु के साथ है या राहु उसे देख रहा है।",
rMindMercSat:"बुध शनि के साथ है या शनि उसे देख रहा है।",
rMindFifth:"पाँचवाँ भाव या उसका स्वामी {lord} पीड़ित या कमज़ोर है।",
rMindLagLord:"लग्न स्वामी {lord} कमज़ोर है।",
rMindJupRelief:"गुरु बुध के साथ है या उसे देख रहा है, जिससे मन को राहत मिलती है।",
rMindMoonMerc:"चंद्रमा और बुध दोनों एक साथ पीड़ित हैं।",
rMindMoonWeak:"चंद्रमा कमज़ोर है ({why})।",
rMindMercWeak:"बुध कमज़ोर है ({why})।",
rMindNone:"चंद्रमा, बुध, पाँचवाँ भाव और लग्न स्वामी एक साथ भारी पीड़ा नहीं दिखाते।",
sNone:"आपको बोलने में कोई कठिनाई नहीं है, न अब, न बचपन में। वाणी का दूसरा भाव, उसका स्वामी और बुध भारी रूप से पीड़ित नहीं हैं।",
sWeak:"आपको बोलने में हल्की कठिनाई है। {child} {now} वाणी के दूसरे भाव और बुध पर हल्की पीड़ा है, साथ में शुभ सहारा भी है, इसलिए कोई परेशानी हल्की और कभी-कभी की ही है।",
sMod:"आपको बोलने में कठिनाई है। {child} {now} वाणी का दूसरा भाव, उसका स्वामी या बुध किसी पाप ग्रह से पीड़ित है और पूरा शुभ सहारा नहीं है।",
sChildYes:"बचपन में आपको बोलने में परेशानी होती थी, हिचकिचाहट या हकलाहट के रूप में,",
sChildNo:"बचपन में आपको बोलने में कोई परेशानी नहीं थी,",
sNowYes:"और वह अब भी तनाव में दिखती है।",
sNowNo:"और अब आपको कोई नहीं है।",
rSpLordWeak:"दूसरे भाव का स्वामी {lord} कमज़ोर है ({why})।",
rSpLordDust:"दूसरे भाव का स्वामी {lord} {house}वें भाव में बैठा है।",
rSpMercAff:"बुध {planet} से पीड़ित है।",
rSpSecond:"{planet} वाणी के दूसरे भाव में बैठा है।",
rSpSecondAsp:"{planet} दूसरे भाव को देख रहा है।",
rSpBenRelief:"{planet} दूसरे भाव या बुध को शुभ सहारा दे रहा है।",
rSpVak:"शास्त्रीय वाक्चलन योग आंशिक रूप से उपस्थित है: दूसरे भाव का स्वामी पाप ग्रह है और वह कमज़ोर है।",
rSpDashaNow:"चल रही दशा {md} महादशा, {ad} अंतर्दशा है।",
rSpDashaChild:"बचपन में (3 से 13 वर्ष) {lords} की दशाएँ चलीं, जो बुध या दूसरे भाव को छूती हैं।",
elFire:"अग्नि",elEarth:"पृथ्वी",elAir:"वायु",elWater:"जल",andWord:" और ",
rVastuD4Aff:"चतुर्थांश (D4) में, जो संपत्ति की कुंडली है, {planet} चौथे भाव में बैठा है।",
rVastuD4Lord:"D4 कुंडली में चौथे भाव का स्वामी {lord} कमज़ोर है।",
rVastuD4Ben:"D4 कुंडली में चौथे भाव में शुभ ग्रह बैठा है, जिससे राहत मिलती है।",
rVastuMoon4:"चंद्रमा को लग्न मानने पर भी चौथे भाव को {planet} छू रहा है।",
rAppD9:"नवांश लग्न {sign} है, जो रूप को {temper} रंग देता है।",
rNatChandra:"चंद्रमा को लग्न मानने पर लग्न {sign} है, जो एक {element} राशि है।",
rNatThirdMoon:"चंद्रमा से तीसरे भाव में {planets} हैं।",
rMindD9Weak:"नवांश में {planet} कमज़ोर है ({why})।",
rMindD9Strong:"नवांश में {planet} मज़बूत है, जिससे मन स्थिर रहता है।",
rSpVakFull:"शास्त्रीय वाक्चलन योग पूरी तरह उपस्थित है: दूसरे भाव का स्वामी पाप ग्रह है, वह क्रूर नवांश में है, और कोई शुभ ग्रह दूसरे भाव को नहीं छूता।",
rSpVakPart:"वाक्चलन योग आंशिक रूप से उपस्थित है: दूसरे भाव का स्वामी {lord} क्रूर नवांश ({sign}) में है।",
rSpChalitGood:"भाव चलित कुंडली में {planet} {house}वें भाव में चला गया है, जो वाणी को सहारा देता है।",
rSpChalitBad:"भाव चलित कुंडली में {planet} {house}वें भाव में चला गया है, जो वाणी को कमज़ोर करता है।",
rSpVarg:"{planet} वर्गोत्तम है, D1 और D9 में एक ही राशि में है, जो वाणी को स्थिरता देता है।",
rSpKendra:"{planet} केंद्र भाव में बैठा है, जो वाणी को बल देता है।"
},
bn:{
predPersonTitle:"ব্যক্তি",
pVastu:"বাস্তু দোষ (বাড়ি)",
pAppear:"চেহারা, শরীর ও ব্যক্তিত্ব",
pNature:"স্বভাব: অন্তর্মুখী না বহির্মুখী",
pMind:"মন: প্রবণতা",
pSpeech:"কথা বলা",
vNone:"এই কুণ্ডলীতে কোনো বাস্তু দোষ নেই। বাড়ির চতুর্থ ভাব {sign}, তার অধিপতি {lord}, এবং ভাব বা তার অধিপতির উপর কোনো প্রবল পীড়া নেই।",
vHas:"এই কুণ্ডলীতে {kind} ধরনের বাস্তু দোষ আছে। বাড়ির চতুর্থ ভাব {sign} এবং তার অধিপতি {lord}। এটি কুণ্ডলীর একটি প্রবণতা, কোনো আসল বাড়ির জরিপ নয়।",
vKindRahu:"অস্থির বাড়ি, বারবার জায়গা বদল ও বাড়িতে হঠাৎ ঝামেলা",
vKindSaturn:"দেরি, পুরনো বা জরাজীর্ণ বাড়ি ও স্থায়ী হতে অসুবিধা",
vKindMars:"বাড়িতে ঝগড়া ও জমি বা নির্মাণ নিয়ে ঝামেলা",
vKindKetu:"বাড়িতে অদ্ভুত, অসম্পূর্ণ বা ভারী অনুভূতি",
vKindEighth:"বাড়িতে লুকনো ঝামেলা, সম্ভবত আইনি বা পৈতৃক",
vKindGeneral:"বাড়ির ভাবের সাধারণ পীড়া",
rVastuIn4:"{planet} বাড়ির ৪র্থ ভাবে বসে আছে।",
rVastuAsp4:"{planet} ৪র্থ ভাবকে দেখছে।",
rVastuLordAsp:"{planet} ৪র্থ ভাবের অধিপতি এবং নিজের ভাবকে দেখছে, যা ভাবকে রক্ষা করে।",
rVastuLordDebil:"৪র্থ ভাবের অধিপতি {lord} নীচ, তাই দুর্বল।",
rVastuLordCombust:"৪র্থ ভাবের অধিপতি {lord} অস্ত, তাই তার আলো চাপা পড়েছে।",
rVastuLordEnemy:"৪র্থ ভাবের অধিপতি {lord} শত্রু রাশিতে আছে, তাই কষ্ট করে।",
rVastuLordDust:"৪র্থ ভাবের অধিপতি {lord} {house}ম ভাবে বসে আছে, যা একটি কঠিন ভাব।",
rVastuEighth:"৮ম ভাবের অধিপতি {lord} ৪র্থ ভাবকে পীড়িত করছে।",
rVastuBenAsp:"{planet} শুভ প্রভাবে ৪র্থ ভাবকে দেখছে, যা থেকে राहত মেলে।",
rVastuLordFar:"৪র্থ অধিপতি ৯ম ভাবে বসে আছে, যা বাড়ি থেকে দূরে, তাই জন্মস্থান থেকে দূরে থাকার ইঙ্গিত।",
aText:"লগ্ন {lagna}। কুণ্ডলী {build}-এর দিকে ইঙ্গিত করে, এবং স্বভাব {temper}। {mods} চন্দ্র {moon}-এ আছে, যা মনকে {moontemper} রং দেয়। ব্যক্তিত্বের উপর সবচেয়ে শক্তিশালী প্রভাব {strong}-এর। {mole}",
aNoMod:"লগ্নে কোনো গ্রহ বসে নেই এবং কোনো গ্রহ তাকে জোরালোভাবে দেখছে না, তাই লগ্ন রাশিই মূল ছবি দেয়।",
aUnknown:"জন্ম সময় জানা নেই, তাই লগ্ন চন্দ্র রাশি থেকে নেওয়া হয়েছে এবং এই ছবি কম নিশ্চিত।",
aBuild0:"মজবুত, চটপটে শরীর ও বড় মাথা",
aBuild1:"স্থির, সুগঠিত শরীর ও চওড়া মুখ",
aBuild2:"রোগা, চটপটে ও পরিবর্তনশীল শরীর",
aBuild3:"নরম, গোলগাল শরীর",
aBuild4:"মজবুত, চওড়া শরীর ও প্রভাবশালী ব্যক্তিত্ব",
aBuild5:"পরিচ্ছন্ন, রোগা ও সুগঠিত শরীর",
aBuild6:"ভারসাম্যপূর্ণ, সুন্দর ও মাঝারি শরীর",
aBuild7:"মাঝারি, জমাট ও মজবুত শরীর",
aBuild8:"লম্বা, মজবুত ও চটপটে শরীর",
aBuild9:"রোগা, কিছুটা লম্বা শরীর ও বেরিয়ে থাকা দাঁত",
aBuild10:"লম্বা, রোগা ও কোণাকার শরীর",
aBuild11:"নরম, মাঝারি শরীর ও বড় চোখ",
aTemp0:"সোজাসাপ্টা, সাহসী ও অধৈর্য",
aTemp1:"ধৈর্যশীল, স্থির ও আরামপ্রিয়",
aTemp2:"দ্রুত, কৌতূহলী ও কথাবার্তায় পটু",
aTemp3:"সংবেদনশীল, যত্নশীল ও মেজাজি",
aTemp4:"গর্বিত, উদার ও মনোযোগপ্রিয়",
aTemp5:"সতর্ক, বিশ্লেষণাত্মক ও শৃঙ্খলাপ্রিয়",
aTemp6:"কূটনৈতিক, ন্যায়পরায়ণ ও সঙ্গপ্রিয়",
aTemp7:"তীব্র, নিজের মধ্যে থাকা ও দৃঢ়প্রতিজ্ঞ",
aTemp8:"সৎ, আশাবাদী ও স্বাধীনতাপ্রিয়",
aTemp9:"গম্ভীর, ধৈর্যশীল ও উচ্চাকাঙ্ক্ষী",
aTemp10:"মৌলিক, বন্ধুভাবাপন্ন ও চিন্তাপ্রিয়",
aTemp11:"কোমল, স্বপ্নিল ও দয়ালু",
aModSaturn:"শনি লগ্নকে ছুঁয়ে আছে, যাতে শরীর রোগা ও পাতলা থাকে।",
aModJupiter:"বৃহস্পতি লগ্নকে ছুঁয়ে আছে, যাতে শরীর ভরাট ও ভারী থাকে।",
aModVenus:"শুক্র লগ্নকে ছুঁয়ে আছে, যাতে মুখ আকর্ষণীয় ও চোখ বড় হয়।",
aModMars:"মঙ্গল লগ্নকে ছুঁয়ে আছে, যাতে শরীর ক্রীড়াবিদের মতো ও গায়ের রং কিছুটা লালচে হয়।",
aModSun:"সূর্য লগ্নকে ছুঁয়ে আছে, যাতে শরীর রোগা ও মুখ উজ্জ্বল হয়।",
aModMoon:"চন্দ্র লগ্নকে ছুঁয়ে আছে, যাতে মুখ গোল ও পরিবর্তনশীল হয়।",
aModMercury:"বুধ লগ্নকে ছুঁয়ে আছে, যাতে চেহারা তরুণ ও চটপটে হয়।",
aModRahu:"রাহু লগ্নকে ছুঁয়ে আছে, যাতে চেহারা অস্বাভাবিক বা পরিবর্তনশীল হয়।",
aModKetu:"কেতু লগ্নকে ছুঁয়ে আছে, যাতে শরীর পাতলা ও আচরণ অন্তর্মুখী হয়।",
aModMixed:"শনি ও বৃহস্পতি দুজনেই লগ্নকে ছুঁয়ে আছে, তাই শরীর স্পষ্টভাবে রোগা বা ভারী না হয়ে মাঝারি থাকে।",
aMole:"দাগ শুধু একটি সম্ভাবনা, কখনও নিশ্চিত নয়। শাস্ত্রীয় দ্রেক্কাণ নিয়ম {mark1}-এর দিকে ইঙ্গিত করে। {mark2}",
aMoleOne:"দাগ শুধু একটি সম্ভাবনা, কখনও নিশ্চিত নয়। শাস্ত্রীয় দ্রেক্কাণ নিয়ম {mark1}-এর দিকে ইঙ্গিত করে।",
aMoleScar:"{part}-এর আশেপাশে আঘাত বা ক্ষতের দাগের সম্ভাবনা",
aMoleMark:"{part}-এর আশেপাশে তিল বা জন্মদাগের সম্ভাবনা",
bodySet1:"মাথার উপরের অংশ|ডান চোখ|ডান কান|ডান নাকের ছিদ্র|ডান গাল|থুতনির ডান দিক|মুখ|থুতনির বাম দিক|বাম গাল|বাম নাকের ছিদ্র|বাম কান|বাম চোখ",
bodySet2:"ঘাড়|ডান হাত|ডান কাঁধ|ধড়ের ডান দিক|বুকের ডান দিক|পেটের ডান দিক|নাভি|পেটের বাম দিক|বুকের বাম দিক|ধড়ের বাম দিক|বাম কাঁধ|বাম হাত",
bodySet3:"নিচের পেট|গুপ্তাঙ্গ|ডান ঊরুমূল|ডান ঊরু|ডান হাঁটু|ডান পায়ের গোছা|পা|বাম পায়ের গোছা|বাম হাঁটু|বাম ঊরু|বাম ঊরুমূল|মলদ্বার",
rAppLag:"লগ্ন {lagna}, যার অধিপতি {lord}।",
rAppLord:"লগ্ন অধিপতি {lord} {house}ম ভাবে, {sign} রাশিতে বসে আছে।",
rAppInLag:"{planet} লগ্নে বসে আছে।",
rAppAspLag:"{planet} লগ্নকে দেখছে।",
rAppMoon:"চন্দ্র {sign}-এ আছে।",
rAppStrong:"মর্যাদা অনুযায়ী সবচেয়ে শক্তিশালী গ্রহ {planet}।",
rAppStrongN:"মর্যাদা অনুযায়ী সবচেয়ে শক্তিশালী গ্রহগুলি {planet}।",
rMoleLord:"লগ্ন অধিপতি {house}ম ভাবে বসে আছে, যাকে দ্রেক্কাণ নিয়ম {part}-এর সঙ্গে যুক্ত করে।",
rMoleMalefic:"পাপ গ্রহ {planet} {house}ম ভাবে বসে আছে, যাকে দ্রেক্কাণ নিয়ম {part}-এর সঙ্গে যুক্ত করে।",
nIntro:"আপনি অন্তর্মুখী। {lord} লগ্নের অধিপতি এবং চন্দ্র {moon}-এ আছে; ভেতরের লক্ষণ শক্তিশালী। আপনি একা থেকে শক্তি পান, ছোট বৃত্ত রাখেন, এবং শুধু বিশ্বস্ত লোকের কাছেই খোলেন।",
nIntroStrong:"আপনি অন্তর্মুখী। লগ্নের অধিপতি {lord}, চন্দ্র {moon}-এ আছে, এবং ভিতরের রাশি ও শনির ভার প্রবল। এমন মানুষ একা থেকে সতেজ হয়, ছোট বৃত্ত রাখে, এবং সময়ের সঙ্গে খোলে।",
nExtro:"আপনি বহির্মুখী। {lord} লগ্নের অধিপতি এবং চন্দ্র {moon}-এ আছে; বাইরের লক্ষণ শক্তিশালী। আপনি লোকের সঙ্গে থেকে শক্তি পান, বড় বৃত্ত রাখেন, এবং মনের কথা খোলাখুলি বলেন।",
nExtroStrong:"আপনি বহির্মুখী। লগ্নের অধিপতি {lord}, চন্দ্র {moon}-এ আছে, এবং বাইরের রাশিগুলি প্রবল। এমন মানুষ মানুষের সঙ্গে থেকে সতেজ হয় এবং ভিড়ে স্বচ্ছন্দ থাকে।",
nMix:"আপনি না স্পষ্ট অন্তর্মুখী, না স্পষ্ট বহির্মুখী। {lord} লগ্নের অধিপতি এবং চন্দ্র {moon}-এ আছে; ভেতরের ও বাইরের লক্ষণ প্রায় ভারসাম্যে। আপনি নতুন লোকের মধ্যে চুপ থাকেন ও চেনা লোকের সঙ্গে খোলামেলা হন, বা কাজে খোলামেলা ও বাড়িতে চুপ থাকেন।",
rNatLag:"লগ্ন {lagna}, যা একটি {element} রাশি।",
rNatMoon:"চন্দ্র {moon}-এ আছে, যা একটি {element} রাশি।",
rNatLord:"লগ্ন অধিপতি {lord} {sign}-এ বসে আছে, যা একটি {element} রাশি।",
rNatSaturn:"শনি লগ্ন বা চন্দ্রকে ছুঁয়ে আছে, যা স্বভাবকে ভিতরের দিকে টানে।",
rNatMercury:"বুধ শক্তিশালী ও ভালো জায়গায় আছে, যা স্বভাবকে কথা ও সঙ্গের দিকে বাইরে টানে।",
rNatMercuryWeak:"বুধ দুর্বল বা পীড়িত, যা স্বভাবকে ভিতরের দিকে টানে।",
rNatThird:"পরিশ্রম ও কথাবার্তার ৩য় ভাবে {planets} আছে।",
rNatMoonAff:"চন্দ্র {planet} দ্বারা পীড়িত, যাতে মন গুটিয়ে যায়।",
rNatPlanets:"বাইরের ভাব, ১ম, ৩য় বা ১০ম ভাবে {n}টি গ্রহ বসে আছে।",
rNatPlanets1:"বাইরের ভাব, ১ম, ৩য় বা ১০ম ভাবে ১টি গ্রহ বসে আছে।",
mDisclaim:"এটি কুণ্ডলী থেকে শুধু একটি জ্যোতিষীয় প্রবণতা, কোনো চিকিৎসাগত রোগনির্ণয় নয়। অটিজম, ADHD বা OCD নির্ণয় শুধু ডাক্তারই করতে পারেন, এবং এখানে কিছুই সেইভাবে পড়া উচিত নয়।",
mNone:"আপনার মনে অটিজম, ADHD বা OCD-এর দিকে কোনো প্রবল টান দেখা যায় না। চন্দ্র ও বুধ একসঙ্গে ভারীভাবে পীড়িত নয়, এবং ৫ম ভাব ও লগ্নের অধিপতি দুটোই দুর্বল নয়।",
mTend:"আপনার মন {list}-এর দিকে যায়। এটি শুধু একটি জ্যোতিষীয় প্রবণতা, রোগ নির্ণয় নয়।",
mTendRestless:"অস্থিরতা, দ্রুত চলা মন ও বিক্ষিপ্ত মনোযোগ (ADHD-ধরনের প্রবণতা)",
mTendWorry:"মন খারাপ, দুশ্চিন্তা ও অতিরিক্ত চিন্তা (বিষণ্ণতা-ধরনের প্রবণতা)",
mTendScatter:"বিক্ষিপ্ত মনোযোগ ও ভুলে যাওয়া (ADHD-ধরনের প্রবণতা)",
mTendRepet:"বারবার দুশ্চিন্তা ও বারবার যাচাই করা (OCD-ধরনের প্রবণতা)",
mTendWithdrawn:"গুটিয়ে থাকা ও সামাজিক সহজতায় অসুবিধা (অটিজম-ধরনের প্রবণতা)",
rMindMoonSat:"চন্দ্র শনি দ্বারা পীড়িত।",
rMindMoonMars:"চন্দ্র মঙ্গলের সঙ্গে আছে বা মঙ্গল তাকে দেখছে।",
rMindMercKetu:"বুধ কেতুর সঙ্গে আছে বা কেতু তাকে দেখছে।",
rMindMercRahu:"বুধ রাহুর সঙ্গে আছে বা রাহু তাকে দেখছে।",
rMindMercSat:"বুধ শনির সঙ্গে আছে বা শনি তাকে দেখছে।",
rMindFifth:"৫ম ভাব বা তার অধিপতি {lord} পীড়িত বা দুর্বল।",
rMindLagLord:"লগ্ন অধিপতি {lord} দুর্বল।",
rMindJupRelief:"বৃহস্পতি বুধের সঙ্গে আছে বা তাকে দেখছে, যা মনকে राहত দেয়।",
rMindMoonMerc:"চন্দ্র ও বুধ দুজনেই একসঙ্গে পীড়িত।",
rMindMoonWeak:"চন্দ্র দুর্বল ({why})।",
rMindMercWeak:"বুধ দুর্বল ({why})।",
rMindNone:"চন্দ্র, বুধ, ৫ম ভাব ও লগ্ন অধিপতি একসঙ্গে ভারী পীড়া দেখাচ্ছে না।",
sNone:"আপনার কথা বলায় কোনো অসুবিধা নেই, এখনও নয়, ছোটবেলাতেও নয়। কথার ২য় ভাব, তার অধিপতি ও বুধ ভারীভাবে পীড়িত নয়।",
sWeak:"আপনার কথা বলায় হালকা অসুবিধা আছে। {child} {now} কথার ২য় ভাব ও বুধে হালকা পীড়া আছে, পাশে শুভ সহায়তাও আছে, তাই কোনো অসুবিধা হালকা ও মাঝে মাঝে হয়।",
sMod:"আপনার কথা বলায় অসুবিধা আছে। {child} {now} কথার ২য় ভাব, তার অধিপতি বা বুধ কোনো পাপ গ্রহ দ্বারা পীড়িত এবং পুরো শুভ সহায়তা নেই।",
sChildYes:"ছোটবেলায় আপনার কথা বলতে অসুবিধা হত, দ্বিধা বা তোতলামির মতো,",
sChildNo:"ছোটবেলায় আপনার কথা বলতে কোনো অসুবিধা হয়নি,",
sNowYes:"এবং তা এখনও চাপের মধ্যে দেখা যায়।",
sNowNo:"এবং এখন আপনার তা নেই।",
rSpLordWeak:"২য় ভাবের অধিপতি {lord} দুর্বল ({why})।",
rSpLordDust:"২য় ভাবের অধিপতি {lord} {house}ম ভাবে বসে আছে।",
rSpMercAff:"বুধ {planet} দ্বারা পীড়িত।",
rSpSecond:"{planet} কথার ২য় ভাবে বসে আছে।",
rSpSecondAsp:"{planet} ২য় ভাবকে দেখছে।",
rSpBenRelief:"{planet} ২য় ভাব বা বুধকে শুভ সহায়তা দিচ্ছে।",
rSpVak:"শাস্ত্রীয় বাক্চলন যোগ আংশিকভাবে আছে: ২য় ভাবের অধিপতি পাপ গ্রহ এবং সে দুর্বল।",
rSpDashaNow:"চলমান দশা {md} মহাদশা, {ad} অন্তর্দশা।",
rSpDashaChild:"শৈশবে (৩ থেকে ১৩ বছর) {lords}-এর দশা চলেছিল, যা বুধ বা ২য় ভাবকে ছোঁয়।",
elFire:"অগ্নি",elEarth:"পৃথিবী",elAir:"বায়ু",elWater:"জল",andWord:" ও ",
rVastuD4Aff:"চতুর্থাংশ (D4)-এ, যা সম্পত্তির কুণ্ডলী, {planet} ৪র্থ ভাবে বসে আছে।",
rVastuD4Lord:"D4 কুণ্ডলীতে ৪র্থ ভাবের অধিপতি {lord} দুর্বল।",
rVastuD4Ben:"D4 কুণ্ডলীতে ৪র্থ ভাবে শুভ গ্রহ বসে আছে, যা থেকে राहत মেলে।",
rVastuMoon4:"চন্দ্রকে লগ্ন ধরলেও ৪র্থ ভাবকে {planet} ছুঁয়ে আছে।",
rAppD9:"নবাংশ লগ্ন {sign}, যা চেহারায় {temper} রং দেয়।",
rNatChandra:"চন্দ্রকে লগ্ন ধরলে লগ্ন {sign}, যা একটি {element} রাশি।",
rNatThirdMoon:"চন্দ্র থেকে ৩য় ভাবে {planets} আছে।",
rMindD9Weak:"নবাংশে {planet} দুর্বল ({why})।",
rMindD9Strong:"নবাংশে {planet} শক্তিশালী, যা মনকে স্থির রাখে।",
rSpVakFull:"শাস্ত্রীয় বাক্চলন যোগ পুরোপুরি আছে: ২য় ভাবের অধিপতি পাপ গ্রহ, সে ক্রূর নবাংশে আছে, এবং কোনো শুভ গ্রহ ২য় ভাবকে ছোঁয় না।",
rSpVakPart:"বাক্চলন যোগ আংশিকভাবে আছে: ২য় ভাবের অধিপতি {lord} ক্রূর নবাংশ ({sign})-এ আছে।",
rSpChalitGood:"ভাব চলিত কুণ্ডলীতে {planet} {house}ম ভাবে গেছে, যা কথা বলাকে সহায়তা করে।",
rSpChalitBad:"ভাব চলিত কুণ্ডলীতে {planet} {house}ম ভাবে গেছে, যা কথা বলাকে দুর্বল করে।",
rSpVarg:"{planet} বর্গোত্তম, D1 ও D9-এ একই রাশিতে আছে, যা কথা বলাকে স্থির করে।",
rSpKendra:"{planet} কেন্দ্র ভাবে বসে আছে, যা কথা বলাকে বল দেয়।"
}
};
function ptPerson(key,params){
  const L=PSTR_person[lang]||PSTR_person.en;
  let s=(L&&L[key]!=null)?L[key]:PSTR_person.en[key];
  if(s==null)return key;
  if(params)for(const k in params)s=s.split("{"+k+"}").join(params[k]);
  return s;
}
/* ---------- shared helpers (all inside this file's scope) ---------- */
const PS_MAL=["Saturn","Mars","Rahu","Ketu"];
const PS_BEN=["Jupiter","Venus","Mercury"];
const PS_ASP={Jupiter:[0,4,6,8],Saturn:[0,2,6,9],Mars:[0,3,6,7]};
const PS_DUST=[6,8,12];
function psPl(ch){const m={};for(const p of ch.planets)m[p.body]=p;return m;}
function psLordOf(ch,h){return LORDS[(ch.lagnaSign+h-1)%12];}
function psHouseSign(ch,h){return (ch.lagnaSign+h-1)%12;}
function psInHouse(ch,h){return ch.planets.filter(p=>p.house===h);}
function psAsp(body,fromSign,targetSign){
  const offs=PS_ASP[body]||[0,6];
  return offs.indexOf((targetSign-fromSign+12)%12)>=0;
}
function psAspecting(ch,sign){return ch.planets.filter(p=>p.sign!==sign&&psAsp(p.body,p.sign,sign));}
function psIsMal(b){return PS_MAL.indexOf(b)>=0;}
/* A planet counts as benefic only if it is one by nature AND not spoilt:
   Mercury is changeable, with malefics it acts malefic; the Moon is
   benefic only when it is not burnt, debilitated or touched by a malefic. */
function psIsBen(ch,p){
  if(p.body==="Moon"){
    if(p.combust||p.debilitated)return false;
    return !ch.planets.some(q=>psIsMal(q.body)&&(q.sign===p.sign||psAsp(q.body,q.sign,p.sign)));
  }
  if(p.body==="Mercury"){
    return !ch.planets.some(q=>psIsMal(q.body)&&(q.sign===p.sign||psAsp(q.body,q.sign,p.sign)));
  }
  return PS_BEN.indexOf(p.body)>=0;
}
function psEl(sign){return ["Fire","Earth","Air","Water"][sign%4];}
function psElName(sign){return ptPerson("el"+psEl(sign));}
function psDigScore(p){
  let s;
  if(p.exalted)s=5;
  else if(p.debilitated)s=0;
  else if(p.dignity==="Own sign"||p.dignity==="Moolatrikona")s=4;
  else if(p.dignity==="Friend's sign")s=3;
  else if(p.dignity==="Neutral sign")s=2;
  else if(p.dignity==="Enemy's sign")s=1;
  else s=2;
  if(p.varg)s+=1;
  if(p.combust)s-=1;
  return s;
}
function psStrongestAll(ch){
  let best=[],bs=-99;
  for(const b of ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"]){
    const p=psPl(ch)[b];if(!p)continue;
    const s=psDigScore(p);
    if(s>bs){bs=s;best=[b];}
    else if(s===bs)best.push(b);
  }
  return best;
}
function psJoinNames(names){
  if(names.length<=1)return names.join("");
  const and=ptPerson("andWord");
  return names.slice(0,-1).join(", ")+and+names[names.length-1];
}
function psAge(ch){
  if(!ch.birthDate)return null;
  return Math.floor((Date.now()-ch.birthDate.getTime())/(365.25*86400000));
}
/* D9 lagna (Moon's navamsa when the time is unknown). */
function psD9Lagna(ch){
  const pl=psPl(ch);
  if(ch.unknown)return navamsaSign(pl.Moon.sign,pl.Moon.deg);
  return navamsaSign(ch.ascSign,ch.ascSid%30);
}
function psD9Dig(ch,body){
  const p=psPl(ch)[body];if(!p)return null;
  return dignityOf(body,p.d9,vargaOf(p.sid,9).deg);
}
/* Chaturthamsha (D4), the varga of property and home. Parashara:
   movable signs start from the sign itself, fixed signs from the 9th
   from it, dual signs from the 5th from it; each quarter is 7.5 deg. */
function psD4(lon){
  const s=Math.floor(norm360(lon)/30), d=norm360(lon)%30;
  const part=Math.floor(d/7.5);
  let start;
  if(s%3===0)start=s;
  else if(s%3===1)start=(s+8)%12;
  else start=(s+4)%12;
  return {sign:(start+part)%12,deg:(d%7.5)/7.5*30};
}
/* ---------- 1. Vastu dosh: D1 + D4 + Moon chart ---------- */
function psVastu(ch){
  const pl=psPl(ch), reasons=[], kinds=[];
  let score=0;
  const sign4=psHouseSign(ch,4), lord4=psLordOf(ch,4), lp=pl[lord4];
  for(const p of psInHouse(ch,4)){
    if(psIsMal(p.body)){score+=2;kinds.push(p.body);reasons.push(ptPerson("rVastuIn4",{planet:planetName(p.body)}));}
  }
  for(const p of psAspecting(ch,sign4)){
    if(p.body===lord4){reasons.push(ptPerson("rVastuLordAsp",{planet:planetName(p.body)}));continue;}
    if(psIsMal(p.body)){score+=1;kinds.push(p.body);reasons.push(ptPerson("rVastuAsp4",{planet:planetName(p.body)}));}
    else if(psIsBen(ch,p)){score-=1;reasons.push(ptPerson("rVastuBenAsp",{planet:planetName(p.body)}));}
  }
  if(lp){
    if(lp.debilitated){score+=2;reasons.push(ptPerson("rVastuLordDebil",{lord:planetName(lord4)}));}
    else if(lp.combust){score+=1;reasons.push(ptPerson("rVastuLordCombust",{lord:planetName(lord4)}));}
    else if(lp.dignity==="Enemy's sign"){score+=1;reasons.push(ptPerson("rVastuLordEnemy",{lord:planetName(lord4)}));}
    if(PS_DUST.indexOf(lp.house)>=0){score+=2;reasons.push(ptPerson("rVastuLordDust",{lord:planetName(lord4),house:lp.house}));}
    if(lp.house===9)reasons.push(ptPerson("rVastuLordFar"));
  }
  const lord8=psLordOf(ch,8), l8p=pl[lord8];
  if(l8p&&(l8p.house===4||psAsp(l8p.body,l8p.sign,sign4))){
    score+=2;kinds.push("Eighth");reasons.push(ptPerson("rVastuEighth",{lord:planetName(lord8)}));
  }
  /* D4 (Chaturthamsha), the property chart. */
  const refSid=ch.unknown?pl.Moon.sid:ch.ascSid;
  const d4Lagna=psD4(refSid).sign, d4Fourth=(d4Lagna+3)%12;
  const d4Lord=LORDS[d4Fourth];
  let d4Aff=0;
  for(const p of ch.planets){
    const d=psD4(p.sid);
    if(d.sign===d4Fourth){
      if(psIsMal(p.body)){d4Aff++;reasons.push(ptPerson("rVastuD4Aff",{planet:planetName(p.body)}));}
      else if(psIsBen(ch,p)){score-=1;reasons.push(ptPerson("rVastuD4Ben"));}
    }
  }
  score+=Math.min(2,d4Aff);
  const d4lp=pl[d4Lord];
  if(d4lp){
    const dd=psD4(d4lp.sid), dg=dignityOf(d4Lord,dd.sign,dd.deg);
    if(dg.debilitated||dg.dignity==="Enemy's sign"){score+=1;reasons.push(ptPerson("rVastuD4Lord",{lord:planetName(d4Lord)}));}
  }
  /* Moon chart: 4th from the Moon. */
  const m4=(ch.moonSign+3)%12;
  const mTouch=ch.planets.filter(p=>psIsMal(p.body)&&(p.sign===m4||psAsp(p.body,p.sign,m4)));
  if(mTouch.length){score+=1;reasons.push(ptPerson("rVastuMoon4",{planet:planetName(mTouch[0].body)}));}
  let strength, text;
  if(score<=0){strength="weak";text=ptPerson("vNone",{sign:signName(sign4),lord:planetName(lord4)});}
  else{
    strength=score>=5?"strong":score>=3?"moderate":"weak";
    let kindKey="vKindGeneral";
    if(kinds.indexOf("Rahu")>=0)kindKey="vKindRahu";
    else if(kinds.indexOf("Saturn")>=0)kindKey="vKindSaturn";
    else if(kinds.indexOf("Mars")>=0)kindKey="vKindMars";
    else if(kinds.indexOf("Ketu")>=0)kindKey="vKindKetu";
    else if(kinds.indexOf("Eighth")>=0)kindKey="vKindEighth";
    text=ptPerson("vHas",{kind:ptPerson(kindKey),sign:signName(sign4),lord:planetName(lord4)});
  }
  return {label:ptPerson("pVastu"),text:text,strength:strength,reasons:reasons};
}
/* ---------- 2. Appearance, personality, birthmark / mole: D1 + D9 + D3 rule ---------- */
function psAppearance(ch){
  const pl=psPl(ch), reasons=[];
  const lagna=ch.lagnaSign, lord1=psLordOf(ch,1), lp=pl[lord1];
  const moon=pl.Moon, strongList=psStrongestAll(ch);
  const strongNames=psJoinNames(strongList.map(planetName));
  reasons.push(ptPerson("rAppLag",{lagna:signName(lagna),lord:planetName(lord1)}));
  if(lp)reasons.push(ptPerson("rAppLord",{lord:planetName(lord1),house:lp.house,sign:signName(lp.sign)}));
  const mods=[];
  const touchers=ch.planets.filter(p=>p.house===1||psAsp(p.body,p.sign,lagna));
  for(const p of touchers){
    reasons.push(p.house===1?ptPerson("rAppInLag",{planet:planetName(p.body)}):ptPerson("rAppAspLag",{planet:planetName(p.body)}));
    const mk="aMod"+p.body;
    if(PSTR_person.en[mk]&&mods.indexOf(ptPerson(mk))<0)mods.push(ptPerson(mk));
  }
  /* Opposite build modifiers cancel instead of contradicting each other:
     Saturn says lean, Jupiter says heavy, both together means medium. */
  const jI=mods.indexOf(ptPerson("aModJupiter")), sI=mods.indexOf(ptPerson("aModSaturn"));
  if(jI>=0&&sI>=0){
    mods.splice(Math.max(jI,sI),1); mods.splice(Math.min(jI,sI),1);
    mods.push(ptPerson("aModMixed"));
  }
  reasons.push(ptPerson("rAppMoon",{sign:signName(ch.moonSign)}));
  if(strongList.length)reasons.push(ptPerson(strongList.length>1?"rAppStrongN":"rAppStrong",{planet:strongNames}));
  /* Mole / birthmark: BPHS drekkana rule (ch. 12). The drekkana the
     lagna falls in fixes which list of 12 body parts the 12 houses map
     to; a planet in a house marks that part, a malefic with a scar or
     wound, a benefic with a mole or mark. */
  const ascDeg=ch.unknown?moon.deg:(ch.ascSid%30);
  const drek=Math.floor(ascDeg/10);
  const bodyList=ptPerson("bodySet"+(drek+1)).split("|");
  const partOf=h=>bodyList[(h-1)%12];
  const marks=[];
  if(lp){
    const part=partOf(lp.house);
    marks.push(ptPerson(psIsMal(lord1)?"aMoleScar":"aMoleMark",{part:part}));
    reasons.push(ptPerson("rMoleLord",{house:lp.house,part:part}));
  }
  for(const p of ch.planets){
    if(!psIsMal(p.body))continue;
    if(p.house===1||p.house===7||psAsp(p.body,p.sign,lagna)){
      const part=partOf(p.house);
      const m=ptPerson("aMoleScar",{part:part});
      if(marks.indexOf(m)<0&&marks.length<2){
        marks.push(m);
        reasons.push(ptPerson("rMoleMalefic",{planet:planetName(p.body),house:p.house,part:part}));
      }
    }
  }
  let moleText="";
  if(marks.length>=2)moleText=ptPerson("aMole",{mark1:marks[0],mark2:marks[1]});
  else if(marks.length===1)moleText=ptPerson("aMoleOne",{mark1:marks[0]});
  /* D9 lagna adds its shade to the look (Phaladeepika: physique from
     the Navamsa lagna; look and colour from the Moon's navamsa). */
  const d9Lagna=psD9Lagna(ch);
  const d9Note=ptPerson("rAppD9",{sign:signName(d9Lagna),temper:ptPerson("aTemp"+d9Lagna)});
  reasons.push(d9Note);
  let text=ptPerson("aText",{
    lagna:signName(lagna),build:ptPerson("aBuild"+lagna),temper:ptPerson("aTemp"+lagna),
    mods:mods.length?mods.join(" "):ptPerson("aNoMod"),
    moon:signName(ch.moonSign),moontemper:ptPerson("aTemp"+ch.moonSign),
    strong:strongList.length?strongNames:planetName(lord1),mole:moleText
  });
  text+=" "+d9Note;
  if(ch.unknown)text+=" "+ptPerson("aUnknown");
  return {label:ptPerson("pAppear"),text:text,strength:ch.unknown?"unclear":"moderate",reasons:reasons};
}
/* ---------- 3. Nature: D1 + Moon chart ---------- */
function psNature(ch){
  const pl=psPl(ch), reasons=[];
  let intro=0, extro=0;
  const lagEl=psEl(ch.lagnaSign);
  if(lagEl==="Fire"||lagEl==="Air")extro+=2;else intro+=2;
  reasons.push(ptPerson("rNatLag",{lagna:signName(ch.lagnaSign),element:psElName(ch.lagnaSign)}));
  const moonEl=psEl(ch.moonSign);
  if(moonEl==="Fire"||moonEl==="Air")extro+=1;else intro+=1;
  reasons.push(ptPerson("rNatMoon",{moon:signName(ch.moonSign),element:psElName(ch.moonSign)}));
  const lord1=psLordOf(ch,1), lp=pl[lord1];
  if(lp){
    const le=psEl(lp.sign);
    if(le==="Fire"||le==="Air")extro+=1;else intro+=1;
    reasons.push(ptPerson("rNatLord",{lord:planetName(lord1),sign:signName(lp.sign),element:psElName(lp.sign)}));
  }
  const moon=pl.Moon, merc=pl.Mercury;
  const satTouches=ch.planets.some(p=>p.body==="Saturn"&&(p.house===1||psAsp("Saturn",p.sign,ch.lagnaSign)||(moon&&(p.sign===moon.sign||psAsp("Saturn",p.sign,moon.sign)))));
  if(satTouches){intro+=2;reasons.push(ptPerson("rNatSaturn"));}
  if(merc){
    const mercStrong=psDigScore(merc)>=3&&!merc.combust;
    const mercAff=merc.debilitated||merc.combust||ch.planets.some(p=>psIsMal(p.body)&&(p.sign===merc.sign||psAsp(p.body,p.sign,merc.sign)));
    if(mercStrong&&!mercAff){extro+=1;reasons.push(ptPerson("rNatMercury"));}
    else if(mercAff){intro+=1;reasons.push(ptPerson("rNatMercuryWeak"));}
  }
  const in3=psInHouse(ch,3);
  if(in3.length){
    reasons.push(ptPerson("rNatThird",{planets:in3.map(p=>planetName(p.body)).join(", ")}));
    for(const p of in3){
      if(p.body==="Sun"||p.body==="Mars"||p.body==="Mercury")extro+=1;
      else if(p.body==="Saturn")intro+=1;
    }
  }
  const outHouses=ch.planets.filter(p=>p.house===1||p.house===3||p.house===10).length;
  reasons.push(ptPerson(outHouses===1?"rNatPlanets1":"rNatPlanets",{n:outHouses}));
  if(outHouses>=2)extro+=1;else if(outHouses===0)intro+=1;
  if(moon){
    const mAff=ch.planets.filter(p=>psIsMal(p.body)&&(p.sign===moon.sign||psAsp(p.body,p.sign,moon.sign)));
    if(mAff.length){intro+=1;reasons.push(ptPerson("rNatMoonAff",{planet:planetName(mAff[0].body)}));}
  }
  /* Moon chart cross-check: 3rd from the Moon. */
  reasons.push(ptPerson("rNatChandra",{sign:signName(ch.moonSign),element:psElName(ch.moonSign)}));
  const thirdFromMoon=(ch.moonSign+3)%12;
  const m3=ch.planets.filter(p=>p.sign===thirdFromMoon);
  if(m3.length){
    reasons.push(ptPerson("rNatThirdMoon",{planets:m3.map(p=>planetName(p.body)).join(", ")}));
    for(const p of m3){
      if(p.body==="Sun"||p.body==="Mars"||p.body==="Mercury")extro+=1;
      else if(p.body==="Saturn")intro+=1;
    }
  }
  const d=intro-extro;
  let text, strength;
  const base={lord:planetName(lord1),moon:signName(ch.moonSign)};
  if(d>=4){text=ptPerson("nIntroStrong",base);strength="strong";}
  else if(d>=2){text=ptPerson("nIntro",base);strength="moderate";}
  else if(d<=-4){text=ptPerson("nExtroStrong",base);strength="strong";}
  else if(d<=-2){text=ptPerson("nExtro",base);strength="moderate";}
  else{text=ptPerson("nMix",base);strength=d===0?"unclear":"weak";}
  return {label:ptPerson("pNature"),text:text,strength:strength,reasons:reasons};
}
/* ---------- 4. Mind tendencies: D1 + D9. Tendencies only, never a diagnosis. ---------- */
function psMind(ch){
  const pl=psPl(ch), reasons=[];
  const moon=pl.Moon, merc=pl.Mercury, lord1=psLordOf(ch,1), lp=pl[lord1];
  const lord5=psLordOf(ch,5), l5p=pl[lord5];
  let hits=0;
  const affBy=(target,body)=>{const t=pl[target];if(!t)return false;return ch.planets.some(p=>p.body===body&&(p.sign===t.sign||psAsp(body,p.sign,t.sign)));};
  let moonAff=0, mercAff=0;
  if(affBy("Moon","Saturn")){hits+=1;moonAff++;reasons.push(ptPerson("rMindMoonSat"));}
  if(affBy("Moon","Mars")){hits+=1;moonAff++;reasons.push(ptPerson("rMindMoonMars"));}
  if(moon&&(moon.debilitated||moon.combust)){hits+=1;moonAff++;reasons.push(ptPerson("rMindMoonWeak",{why:moon.debilitated?t("stateDebil"):t("stateCombust")}));}
  if(affBy("Mercury","Ketu")){hits+=1;mercAff++;reasons.push(ptPerson("rMindMercKetu"));}
  if(affBy("Mercury","Rahu")){hits+=1;mercAff++;reasons.push(ptPerson("rMindMercRahu"));}
  if(affBy("Mercury","Saturn")){hits+=1;mercAff++;reasons.push(ptPerson("rMindMercSat"));}
  if(merc&&(merc.debilitated||merc.combust)){hits+=1;mercAff++;reasons.push(ptPerson("rMindMercWeak",{why:merc.debilitated?t("stateDebil"):t("stateCombust")}));}
  let fifthAff=false;
  if(psInHouse(ch,5).some(p=>psIsMal(p.body)))fifthAff=true;
  if(l5p&&(l5p.debilitated||l5p.combust||PS_DUST.indexOf(l5p.house)>=0||l5p.dignity==="Enemy's sign"))fifthAff=true;
  if(fifthAff){hits+=1;reasons.push(ptPerson("rMindFifth",{lord:planetName(lord5)}));}
  if(lp&&(lp.debilitated||lp.combust||lp.dignity==="Enemy's sign")){hits+=1;reasons.push(ptPerson("rMindLagLord",{lord:planetName(lord1)}));}
  if(moonAff&&mercAff)reasons.push(ptPerson("rMindMoonMerc"));
  /* D9 confirmation: Mercury's and the Moon's real strength is read in
     the Navamsa. A weak D9 placement adds a hit; a strong one relieves. */
  for(const b of ["Moon","Mercury"]){
    const dg=psD9Dig(ch,b), p=pl[b];
    if(!dg||!p)continue;
    if(dg.debilitated||dg.dignity==="Enemy's sign"){hits+=1;reasons.push(ptPerson("rMindD9Weak",{planet:planetName(b),why:signName(p.d9)}));}
    else if(dg.exalted||dg.dignity==="Own sign"||dg.dignity==="Moolatrikona"){hits-=1;reasons.push(ptPerson("rMindD9Strong",{planet:planetName(b)}));}
  }
  /* Jupiter with Mercury relieves the mind. */
  if(merc&&pl.Jupiter&&(pl.Jupiter.sign===merc.sign||psAsp("Jupiter",pl.Jupiter.sign,merc.sign))){
    hits-=1;reasons.push(ptPerson("rMindJupRelief"));
  }
  /* Moon in a friendly sign steadies it. */
  if(moon&&(moon.dignity==="Friend's sign"||moon.dignity==="Own sign"||moon.exalted))hits-=1;
  const tends=[];
  /* One ADHD-like tendency, not two: Moon-Mars restlessness and
     Mercury-node scattered attention are the same tendency from two
     sides, and listing both is padding. */
  if((moonAff&&affBy("Moon","Mars"))||(mercAff&&(affBy("Mercury","Rahu")||affBy("Mercury","Ketu"))))tends.push(ptPerson("mTendRestless"));
  if(moonAff&&affBy("Moon","Saturn"))tends.push(ptPerson("mTendWorry"));
  if(mercAff&&affBy("Mercury","Saturn"))tends.push(ptPerson("mTendRepet"));
  /* Withdrawal (autism-like) needs the strictest pattern of all: BOTH
     Moon and Mercury touched by the nodes (Rahu/Ketu, the significators
     of detachment), AND the 5th house afflicted, AND a weak lagna lord,
     AND no Jupiter relief on Mercury. Anything less is not stated. */
  const moonNode=affBy("Moon","Rahu")||affBy("Moon","Ketu");
  const mercNode=affBy("Mercury","Rahu")||affBy("Mercury","Ketu");
  const jupRelief=merc&&pl.Jupiter&&(pl.Jupiter.sign===merc.sign||psAsp("Jupiter",pl.Jupiter.sign,merc.sign));
  if(moonNode&&mercNode&&fifthAff&&lp&&(lp.debilitated||lp.combust||lp.dignity==="Enemy's sign")&&!jupRelief)tends.push(ptPerson("mTendWithdrawn"));
  const uniq=[];
  for(const t of tends)if(uniq.indexOf(t)<0)uniq.push(t);
  let text, strength;
  if(!uniq.length||hits<=1){
    text=ptPerson("mDisclaim")+" "+ptPerson("mNone");
    strength=hits<=0?"moderate":"weak";
    if(!reasons.length)reasons.push(ptPerson("rMindNone"));
  }else{
    text=ptPerson("mDisclaim")+" "+ptPerson("mTend",{list:uniq.join(", ")});
    strength=hits>=6?"strong":hits>=4?"moderate":"weak";
  }
  return {label:ptPerson("pMind"),text:text,strength:strength,reasons:reasons};
}
/* ---------- 5. Speech: D1 + D9 (Vakchalana) + Bhava Chalit + dasha ---------- */
function psSpeech(ch){
  const pl=psPl(ch), reasons=[];
  const lord2=psLordOf(ch,2), l2p=pl[lord2], merc=pl.Mercury;
  const sign2=psHouseSign(ch,2);
  /* The astrologer's steps, in order (BPHS Ch. 11, 24, 32). Each step
     is read on its own and given a lean: favourable, unfavourable or
     mixed. The answer comes from fuWeigh(), step 10, the final
     weighing, not from adding points. A strong step can cancel a weak
     one: Mercury being vargottama cancels its combustion. */
  const steps=[];
  /* Step 2. The house: the 2nd house of speech, its occupants and
     who aspects it. */
  let hFor=0, hAg=0;
  for(const p of psInHouse(ch,2)){
    if(psIsMal(p.body)){hAg++;reasons.push(ptPerson("rSpSecond",{planet:planetName(p.body)}));}
  }
  for(const p of psAspecting(ch,sign2)){
    if(psIsMal(p.body)){hAg++;reasons.push(ptPerson("rSpSecondAsp",{planet:planetName(p.body)}));}
    else if(psIsBen(ch,p)){hFor++;reasons.push(ptPerson("rSpBenRelief",{planet:planetName(p.body)}));}
  }
  if(hFor||hAg)steps.push(fuStep("The house (2nd)",hFor>hAg?1:(hAg>hFor?-1:0),""));
  /* Step 3. The house lord. */
  let lFor=0, lAg=0;
  if(l2p){
    if(l2p.debilitated||l2p.combust||l2p.dignity==="Enemy's sign"){lAg++;reasons.push(ptPerson("rSpLordWeak",{lord:planetName(lord2),why:digName(l2p.dignity)}));}
    if(PS_DUST.indexOf(l2p.house)>=0){lAg++;reasons.push(ptPerson("rSpLordDust",{lord:planetName(lord2),house:l2p.house}));}
    if(l2p.varg){lFor++;reasons.push(ptPerson("rSpVarg",{planet:planetName(lord2)}));}
  }
  steps.push(fuStep("The house lord ("+planetName(lord2)+")",lFor>lAg?1:(lAg>lFor?-1:0),""));
  /* Step 4. The karaka: Mercury, read in two parts, the malefic touch
     and the combustion, so the vargottama step can cancel the
     combustion without cancelling the malefic touch. */
  let mercAff=false, mercComb=false;
  if(merc){
    const mAff=ch.planets.filter(p=>psIsMal(p.body)&&(p.sign===merc.sign||psAsp(p.body,p.sign,merc.sign)));
    for(const p of mAff){mercAff=true;reasons.push(ptPerson("rSpMercAff",{planet:planetName(p.body)}));}
    if(merc.debilitated||merc.combust){mercComb=true;reasons.push(ptPerson("rSpMercAff",{planet:planetName("Sun")}));}
    if(pl.Jupiter&&(pl.Jupiter.sign===merc.sign||psAsp("Jupiter",pl.Jupiter.sign,merc.sign))){
      reasons.push(ptPerson("rSpBenRelief",{planet:planetName("Jupiter")}));
      steps.push(fuStep("The karaka (Mercury), Jupiter's relief",1,""));
    }
  }
  if(mercAff)steps.push(fuStep("The karaka (Mercury), malefic touch",-1,""));
  /* Combustion is read only after its relief is checked: a
     vargottama Mercury is steadied by the navamsa, so the combustion
     is softened and is not counted as a full affliction. */
  if(mercComb)steps.push(fuStep("The karaka (Mercury), combustion",(merc&&merc.varg)?0:-1,merc&&merc.varg?"Mercury is combust, but vargottama, so the combustion is softened.":""));
  /* Step 6. Navamsa confirmation: vargottama steadies a planet. */
  if(merc&&merc.varg){reasons.push(ptPerson("rSpVarg",{planet:planetName("Mercury")}));steps.push(fuStep("Navamsa confirmation (Mercury vargottama)",1,"Mercury is vargottama, the same sign in D1 and D9, which steadies speech."));}
  if(merc&&[1,4,5,7,9,10].indexOf(merc.house)>=0){reasons.push(ptPerson("rSpKendra",{planet:planetName("Mercury")}));steps.push(fuStep("The karaka (Mercury), kendra strength",1,""));}
  /* Step 9. Yogas: Vakchalana, read properly in the Navamsa: a
     malefic rules the 2nd house, the 2nd lord sits in a cruel
     Navamsa (enemy or debilitated sign in D9), and no benefic
     touches the 2nd house. */
  const maleficLord=psIsMal(lord2);
  let cruelNav=false;
  if(l2p){
    const dg=psD9Dig(ch,lord2);
    cruelNav=!!(dg&&(dg.debilitated||dg.dignity==="Enemy's sign"));
  }
  const noBenefic2=!psInHouse(ch,2).some(p=>psIsBen(ch,p))&&!psAspecting(ch,sign2).some(p=>psIsBen(ch,p));
  if(maleficLord&&cruelNav&&noBenefic2){reasons.push(ptPerson("rSpVakFull"));steps.push(fuStep("Vakchalana yoga (full)",-1,""));}
  else if(maleficLord&&cruelNav){reasons.push(ptPerson("rSpVakPart",{lord:planetName(lord2),sign:signName(l2p?l2p.d9:0)}));steps.push(fuStep("Vakchalana yoga (partly present)",-1,""));}
  else if(maleficLord&&l2p&&(l2p.debilitated||l2p.combust||l2p.dignity==="Enemy's sign")){reasons.push(ptPerson("rSpVak"));steps.push(fuStep("Vakchalana yoga (weak form)",-1,""));}
  /* Bhava Chalit: a planet that moves house changes the house it
     works from, and speech is read from where Mercury and the 2nd
     lord work. */
  if(merc&&merc.chalitHouse===2&&merc.house!==2){reasons.push(ptPerson("rSpChalitGood",{planet:planetName("Mercury"),house:2}));steps.push(fuStep("Bhava Chalit (Mercury moves to the 2nd)",1,""));}
  if(merc&&PS_DUST.indexOf(merc.chalitHouse)>=0&&PS_DUST.indexOf(merc.house)<0){reasons.push(ptPerson("rSpChalitBad",{planet:planetName("Mercury"),house:merc.chalitHouse}));steps.push(fuStep("Bhava Chalit (Mercury moves to a dusthana)",-1,""));}
  if(l2p&&PS_DUST.indexOf(l2p.chalitHouse)>=0&&PS_DUST.indexOf(l2p.house)<0){reasons.push(ptPerson("rSpChalitBad",{planet:planetName(lord2),house:l2p.chalitHouse}));steps.push(fuStep("Bhava Chalit (2nd lord moves to a dusthana)",-1,""));}
  /* Step 7. Dasha sequence: childhood vs now. Only the ANTARDASHA
     lord counts for childhood, and only Mercury, Ketu or Rahu, the
     three lords that touch Mercury. A Mahadasha lord, or Saturn,
     runs in almost every childhood and proves nothing. The check
     also needs a real affliction on Mercury or the 2nd house: a
     clean Mercury with a Mercury antardasha in childhood means
     nothing. */
  let childYes=false, nowYes=false, nowDasha=null;
  const afflicted=steps.some(s=>s.lean<0);
  try{
    if(typeof vimshottari==="function"&&ch.birthDate){
      const mds=vimshottari(ch.birthDate,pl.Moon.sid);
      const Y=365.25*86400000, b0=ch.birthDate.getTime();
      const AFFL=["Mercury","Ketu","Rahu"];
      const childLords=[];
      for(const md of mds){
        for(const ad of antardashas(md)){
          const overlapsChild=ad.start.getTime()<b0+13*Y&&ad.end.getTime()>b0+3*Y;
          if(overlapsChild&&AFFL.indexOf(ad.ad)>=0){
            childYes=true;
            if(childLords.indexOf(ad.ad)<0)childLords.push(ad.ad);
          }
        }
      }
      if(!afflicted){childYes=false;childLords.length=0;}
      if(childLords.length)reasons.push(ptPerson("rSpDashaChild",{lords:childLords.map(planetName).join(", ")}));
      nowDasha=dashaAt(mds,new Date());
      if(nowDasha&&(AFFL.indexOf(nowDasha.ad)>=0||AFFL.indexOf(nowDasha.md)>=0||nowDasha.ad===lord2||nowDasha.md===lord2))nowYes=true;
      /* No affliction on Mercury or the 2nd house, no live trouble: a
         Rahu dasha alone does not make a speech problem. */
      if(!afflicted)nowYes=false;
      if(nowDasha)reasons.push(ptPerson("rSpDashaNow",{md:planetName(nowDasha.md),ad:nowDasha.ad?planetName(nowDasha.ad):""}));
    }
  }catch(e){/* dasha unavailable: childhood/now split is left unclear */}
  if(nowDasha)steps.push(fuStep("Dasha sequence",nowYes?-1:0,""));
  /* Step 10. Final weighing. */
  const weigh=(typeof fuWeigh==="function")?fuWeigh(steps):{outcome:"mixed",summary:""};
  reasons.push("Step 10. Final weighing: "+weigh.summary);
  let text, strength;
  const parts={child:ptPerson(childYes?"sChildYes":"sChildNo"),now:ptPerson(nowYes?"sNowYes":"sNowNo")};
  if(weigh.outcome==="favourable"){text=ptPerson("sNone");strength="weak";}
  else if(weigh.outcome==="mixed"){text=ptPerson("sWeak",parts);strength="weak";}
  else{text=ptPerson("sMod",parts);strength="moderate";}
  return {label:ptPerson("pSpeech"),text:text,strength:strength,reasons:reasons};
}
/* ---------- entry point ---------- */
function computePerson(ch){
  if(!ch||!ch.planets)return {id:"person",titleKey:"predPersonTitle",items:[]};
  const items=[psVastu(ch),psAppearance(ch),psNature(ch),psMind(ch),psSpeech(ch)];
  /* Full factors in every "Why" fold (predict-full.js): degrees,
     nakshatras and their lords, combustion orbs, vargottama, Chalit
     cusp distances, D9 and the topic's vargas, graha drishti. */
  if(typeof fuAdd==="function"){
   const _fuMap=[
    [["Mars","Rahu","Saturn"],[4],[4,9]],
    [["Saturn","Moon","Mercury"],[1],[9,3]],
    [["Saturn","Moon","Mercury"],[1],[9]],
    [["Moon","Mercury","Saturn","Mars"],[5,1],[9,27]],
    [["Mercury","Saturn","Venus"],[2],[9,2]]
   ];
   for(let i=0;i<items.length&&i<_fuMap.length;i++){
    try{fuAdd(ch,[items[i]],_fuMap[i][0],_fuMap[i][1],_fuMap[i][2]);}catch(e){}
   }
  }
  return {id:"person",titleKey:"predPersonTitle",items:items};
}
window.PSTR_person=PSTR_person;
window.computePerson=computePerson;
window.PRED_SECTIONS=window.PRED_SECTIONS||[];
window.PRED_SECTIONS.push({id:"person",compute:computePerson});
})();
