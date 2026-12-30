/* predict-any.js: the general prediction engine (17 Nov 2026, Build 2026-11-17f).
   The site predicts ANY topic, not only the fixed sections. A topic
   picker on the predictions page lists every life area, and a free-text
   box takes any topic in English, Hindi or Bengali. The typed or picked
   topic is matched against TOPIC_MAP, which maps each topic to the
   houses, karakas and divisional charts for that area of life; the
   answer is then computed by the same classical ten steps as the fixed
   topics (lagna and its lord, house and lord, karaka, divisional
   chart, navamsa, dasha, transits, yogas, final weighing), with
   cancellations checked before anything is called bad and benefic
   aspects counted before anything is called good. If a typed topic
   cannot be mapped to any house or karaka, the engine says so plainly
   instead of inventing an answer. The permanent copy of the map is
   methods/topic-mapping.md; new topics are added to the map without
   touching the engine. */
"use strict";
/* id, label in three languages, keywords for free-text matching,
   houses, karakas, divisional charts, kind: "quality" (good, mixed
   or bad) or "timing" (when it comes). */
const TOPIC_MAP=[
 {id:"siblings",label:{en:"Siblings",hi:"भाई-बहन",bn:"ভাই-বোন"},keys:["sibling","brother","sister","भाई","बहन","ভাই","বোন"],houses:[3],karakas:["Mars"],divs:[3],kind:"quality"},
 {id:"parentsalive",label:{en:"Parents alive",hi:"माता-पिता जीवित",bn:"মা-বাবা জীবিত"},keys:["parent alive","parents alive","father alive","mother alive","माता","पिता","মা","বাবা"],houses:[4,9],karakas:["Moon","Sun"],divs:[12],kind:"quality"},
 {id:"appearance",label:{en:"Appearance",hi:"रूप-रंग",bn:"চেহারা"},keys:["appearance","looks","height","रूप","চেহারা"],houses:[1],karakas:["Saturn"],divs:[9],kind:"quality"},
 {id:"nature",label:{en:"Nature",hi:"स्वभाव",bn:"স্বভাব"},keys:["nature","introvert","extrovert","स्वभाव","স্বভাব"],houses:[1],karakas:["Moon"],divs:[9],kind:"quality"},
 {id:"mind",label:{en:"Mind tendencies",hi:"मन की प्रवृत्ति",bn:"মনের প্রবণতা"},keys:["mind","worry","overthink","मन","মনের"],houses:[4],karakas:["Moon","Mercury"],divs:[27],kind:"quality"},
 {id:"speech",label:{en:"Speech",hi:"वाणी",bn:"বাকশক্তি"},keys:["speech","stammer","speaking","वाणी","বাক"],houses:[2],karakas:["Mercury"],divs:[9],kind:"quality"},
 {id:"vastu",label:{en:"Vastu dosh",hi:"वास्तु दोष",bn:"বাস্তু দোষ"},keys:["vastu","वास्तु","বাস্তু"],houses:[4],karakas:["Mars"],divs:[4],kind:"quality"},
 {id:"health",label:{en:"Health",hi:"स्वास्थ्य",bn:"স্বাস্থ্য"},keys:["health","disease","illness","स्वास्थ्य","স্বাস্থ্য", "बीमारी","অসুখ"],houses:[6,8],karakas:["Saturn"],divs:[27],kind:"quality"},
 {id:"study",label:{en:"Study subjects",hi:"पढ़ाई के विषय",bn:"পড়াশোনার বিষয়"},keys:["study subject","subject","पढ़ाई","পড়াশোনা"],houses:[5],karakas:["Mercury"],divs:[24],kind:"quality"},
 {id:"career",label:{en:"Career",hi:"करियर",bn:"পেশা"},keys:["career","profession","करियर","পেশা"],houses:[10],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"jobbusiness",label:{en:"Job or business",hi:"नौकरी या व्यापार",bn:"চাকরি বা ব্যবসা"},keys:["job or business","job vs business","नौकरी या व्यापार","চাকরি বা ব্যবসা"],houses:[10,7],karakas:["Mercury","Moon"],divs:[10],kind:"quality"},
 {id:"romanceearly",label:{en:"Early romance",hi:"शुरुआती प्रेम",bn:"প্রথম প্রেম"},keys:["early romance","early love","first love","पहला प्यार","প্রথম প্রেম"],houses:[5],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"romance",label:{en:"Romance overall",hi:"प्रेम कुल मिलाकर",bn:"প্রেম সামগ্রিকভাবে"},keys:["romance","love life","प्रेम","প্রেম", "शादी"],houses:[5,7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"partner",label:{en:"Life partner",hi:"जीवनसाथी",bn:"জীবনসঙ্গী"},keys:["life partner","partner","spouse","जीवनसाथी","জীবনসঙ্গী"],houses:[7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"inlaws",label:{en:"In-laws",hi:"ससुराल",bn:"শ্বশুরবাড়ি"},keys:["in-law","in-laws","ससुराल","শ্বশুরবাড়ি"],houses:[10,7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"lovearranged",label:{en:"Love or arranged marriage",hi:"प्रेम या तय विवाह",bn:"প্রেম বা সম্বন্ধ বিবাহ"},keys:["love or arranged","love marriage","arranged marriage","प्रेम विवाह","প্রেমের বিয়ে"],houses:[7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"howmeet",label:{en:"How you meet your partner",hi:"साथी से मुलाकात कैसे होगी",bn:"সঙ্গীর সঙ্গে কীভাবে দেখা হবে"},keys:["how meet","meet partner","meet spouse","मुलाकात","দেখা"],houses:[7,9],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"aftermarriage",label:{en:"Life after marriage",hi:"विवाह के बाद का जीवन",bn:"বিয়ের পরের জীবন"},keys:["life after marriage","after marriage","विवाह के बाद","বিয়ের পর"],houses:[7,2],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"wealthmarriage",label:{en:"Wealth and fortune after marriage",hi:"विवाह के बाद धन",bn:"বিয়ের পর ধন"},keys:["wealth after marriage","fortune after marriage","विवाह के बाद धन","বিয়ের পর ধন"],houses:[7,11],karakas:["Venus"],divs:[2],kind:"quality"},
 {id:"marriagetiming",label:{en:"Marriage timing",hi:"विवाह का समय",bn:"বিয়ের সময়"},keys:["marriage timing","when marry","when marriage","विवाह का समय","বিয়ের সময়", "शादी","विवाह","বিয়ে","married","marry","wedding","शादी होगी","বিয়ে কবে"],houses:[7],karakas:["Venus"],divs:[9],kind:"timing"},
 {id:"foreignsettle",label:{en:"Settling abroad",hi:"विदेश में बसना",bn:"বিদেশে বসবাস"},keys:["settle abroad","settle foreign","foreign settle","विदेश में बसना","বিদেশে বসবাস"],houses:[12,4],karakas:["Rahu"],divs:[9],kind:"quality"},
 {id:"foreignstay",label:{en:"Stay or trip abroad",hi:"विदेश यात्रा",bn:"বিদেশ ভ্রমণ"},keys:["abroad","foreign trip","foreign stay","विदेश","বিদেশ"],houses:[12,9],karakas:["Moon"],divs:[9],kind:"quality"},
 {id:"higherstudies",label:{en:"Higher studies",hi:"उच्च शिक्षा",bn:"উচ্চশিক্ষা"},keys:["higher stud","higher education","उच्च शिक्षा","উচ্চশিক্ষা"],houses:[5,9],karakas:["Jupiter"],divs:[24],kind:"quality"},
 {id:"educationtrouble",label:{en:"Trouble in education",hi:"पढ़ाई में परेशानी",bn:"পড়াশোনায় সমস্যা"},keys:["trouble in education","education trouble","पढ़ाई में परेशानी","পড়াশোনায় সমস্যা"],houses:[5,4],karakas:["Mercury"],divs:[24],kind:"quality"},
 {id:"homestudy",label:{en:"Home and study",hi:"घर और पढ़ाई",bn:"বাড়ি ও পড়াশোনা"},keys:["home and study","home support study","घर और पढ़ाई","বাড়ি ও পড়াশোনা"],houses:[4],karakas:["Moon"],divs:[4],kind:"quality"},
 {id:"familywealth",label:{en:"Family wealth",hi:"पारिवारिक धन",bn:"পারিবারিক ধন"},keys:["family wealth","पारिवारिक धन","পারিবারিক ধন"],houses:[2],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"legal",label:{en:"Legal cases and disputes",hi:"कानूनी मामले",bn:"আইনি মামলা"},keys:["legal","court case","dispute","कानूनी","আইনি"],houses:[6],karakas:["Saturn"],divs:[30],kind:"quality"},
 {id:"jail",label:{en:"Jail or confinement",hi:"जेल या कैद",bn:"জেল বা বন্দিত্ব"},keys:["jail","prison","confinement","जेल","জেল"],houses:[12],karakas:["Saturn"],divs:[30],kind:"quality"},
 {id:"wealth",label:{en:"Wealth",hi:"धन",bn:"ধন"},keys:["wealth","rich","धन","ধন", "पैसा","টাকা"],houses:[2,11],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"income",label:{en:"Income",hi:"आय",bn:"আয়"},keys:["income","salary","आय","আয়", "तनख्वाह","বেতন"],houses:[11,2],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"saving",label:{en:"Saving",hi:"बचत",bn:"সঞ্চয়"},keys:["saving","save money","बचत","সঞ্চয়"],houses:[2,12],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"shares",label:{en:"Share market",hi:"शेयर बाजार",bn:"শেয়ার বাজার"},keys:["share market","shares","stock market","शेयर","শেয়ার"],houses:[5],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"moneytiming",label:{en:"Money timing",hi:"धन का समय",bn:"অর্থের সময়"},keys:["money timing","when money","धन का समय","অর্থের সময়"],houses:[2,11],karakas:["Jupiter"],divs:[2],kind:"timing"},
 {id:"isht",label:{en:"Isht Devta",hi:"इष्ट देवता",bn:"ইষ্ট দেবতা"},keys:["isht","ishta","इष्ट","ইষ্ট"],houses:[12,9],karakas:["Jupiter"],divs:[20],kind:"quality"},
 {id:"children",label:{en:"Children",hi:"संतान",bn:"সন্তান"},keys:["children","child","kids","संतान","সন্তান", "बच्चे","बच्चा","শিশু"],houses:[5],karakas:["Jupiter"],divs:[7],kind:"quality"},
 {id:"childrentiming",label:{en:"Children timing",hi:"संतान का समय",bn:"সন্তানের সময়"},timingKaraka:false,vargaLords:[{div:7,house:5}],keys:["children timing","when child","when children","संतान का समय","সন্তানের সময়", "बच्चे कब","বাচ্চা কবে", "child","children"],houses:[5],karakas:["Jupiter"],divs:[7],kind:"timing"},
 {id:"secondmarriage",label:{en:"Second marriage",hi:"दूसरा विवाह",bn:"দ্বিতীয় বিবাহ"},keys:["second marriage","दूसरा विवाह","দ্বিতীয় বিবাহ"],houses:[9,7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"divorce",label:{en:"Divorce",hi:"तलाक",bn:"বিবাহবিচ্ছেদ"},keys:["divorce","separation","तलाक","বিবাহবিচ্ছেদ"],houses:[7,2],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"spousehealth",label:{en:"Spouse health and longevity",hi:"जीवनसाथी का स्वास्थ्य और आयु",bn:"জীবনসঙ্গীর স্বাস্থ্য ও আয়ু"},keys:["spouse health","wife health","husband health","spouse longevity","जीवनसाथी का स्वास्थ्य","জীবনসঙ্গীর স্বাস্থ্য"],houses:[7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"parentshealth",label:{en:"Mother and father health",hi:"माता-पिता का स्वास्थ्य",bn:"মা-বাবার স্বাস্থ্য"},keys:["mother health","father health","parents health","माता का स्वास्थ्य","पिता का स्वास्थ्य","মায়ের স্বাস্থ্য","বাবার স্বাস্থ্য"],houses:[4,9],karakas:["Moon","Sun"],divs:[12],kind:"quality"},
 {id:"property",label:{en:"Property and house purchase",hi:"संपत्ति और घर खरीदना",bn:"সম্পত্তি ও বাড়ি কেনা"},keys:["property","house purchase","own house","land","संपत्ति","घर खरीदना","সম্পত্তি","বাড়ি কেনা", "घर","বাড়ি", "house","buy house","buy a house"],houses:[4],karakas:["Mars"],divs:[4],kind:"quality"},
 {id:"vehicle",label:{en:"Vehicle",hi:"वाहन",bn:"যানবাহন"},keys:["vehicle","car","bike","वाहन","যানবাহন", "गाड़ी","গাড়ি"],houses:[4],karakas:["Venus"],divs:[16],kind:"quality"},
 {id:"debt",label:{en:"Debt and loans",hi:"कर्ज और उधार",bn:"ঋণ ও ধার"},keys:["debt","loan","कर्ज","उधार","ঋণ","ধার"],houses:[6],karakas:["Saturn"],divs:[30],kind:"quality"},
 {id:"inheritance",label:{en:"Inheritance",hi:"विरासत",bn:"উত্তরাধিকার"},keys:["inheritance","विरासत","উত্তরাধিকার"],houses:[8,2],karakas:["Saturn"],divs:[12],kind:"quality"},
 {id:"jobchange",label:{en:"Job change",hi:"नौकरी बदलना",bn:"চাকরি পরিবর্তন"},keys:["job change","change job","नौकरी बदलना","চাকরি পরিবর্তন", "नौकरी","চাকরি"],houses:[10],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"promotion",label:{en:"Promotion",hi:"पदोन्नति",bn:"পদোন্নতি"},keys:["promotion","पदोन्नति","পদোন্নতি", "promot"],houses:[10,11],karakas:["Sun"],divs:[10],kind:"quality"},
 {id:"jobloss",label:{en:"Job loss",hi:"नौकरी छूटना",bn:"চাকরি হারানো"},keys:["job loss","lose job","नौकरी छूटना","চাকরি হারানো"],houses:[10,6],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"business",label:{en:"Business success or failure",hi:"व्यापार में सफलता",bn:"ব্যবসায় সাফল্য"},keys:["business","व्यापार","ব্যবসা", "दुकान"],houses:[7,10],karakas:["Mercury"],divs:[10],kind:"quality"},
 {id:"accidents",label:{en:"Accidents and surgery",hi:"दुर्घटना और सर्जरी",bn:"দুর্ঘটনা ও অস্ত্রোপচার"},keys:["accident","surgery","दुर्घटना","সার্জারি","দুর্ঘটনা"],houses:[6,8],karakas:["Mars"],divs:[30],kind:"quality"},
 {id:"mentalpeace",label:{en:"Mental peace and depression",hi:"मानसिक शांति और अवसाद",bn:"মানসিক শান্তি ও বিষণ্ণতা"},keys:["mental peace","depression","peace of mind","मानसिक शांति","अवसाद","মানসিক শান্তি","বিষণ্ণতা"],houses:[4],karakas:["Moon"],divs:[27],kind:"quality"},
 {id:"spiritual",label:{en:"Spiritual inclination and guru",hi:"आध्यात्मिक झुकाव और गुरु",bn:"আধ্যাত্মিক ঝোঁক ও গুরু"},keys:["spiritual","guru","आध्यात्मिक","গুরু","আধ্যাত্মিক", "गुरु"],houses:[9,12],karakas:["Jupiter"],divs:[20],kind:"quality"},
 {id:"fame",label:{en:"Fame and recognition",hi:"प्रसिद्धि और पहचान",bn:"খ্যাতি ও স্বীকৃতি"},keys:["fame","recognition","famous","प्रसिद्धि","খ্যাতি", "नाम"],houses:[10],karakas:["Sun"],divs:[10],kind:"quality"}
];

/* Map-only topics: no fixed section, but the general engine can still
   predict them from the same houses, karakas and charts. */
const TOPIC_MAP_EXTRA=[
 {id:"examsuccess",label:{en:"Exam success",hi:"परीक्षा में सफलता",bn:"পরীক্ষায় সাফল্য"},keys:["exam","test success","pass exam","परीक्षा","পরীক্ষা"],houses:[5,9],karakas:["Mercury","Jupiter"],divs:[24],kind:"quality"},
 {id:"courtcase",label:{en:"Court case outcome",hi:"मुकदमे का परिणाम",bn:"মামলার ফল"},keys:["court","case outcome","win case","मुकदमा","মামলা"],houses:[6],karakas:["Mars"],divs:[30],kind:"quality"},
 {id:"visa",label:{en:"Visa approval",hi:"वीजा मंजूरी",bn:"ভিসা অনুমোদন"},keys:["visa","ভিসা"],houses:[12,9],karakas:["Rahu"],divs:[9],kind:"quality"},
 {id:"foreignjob",label:{en:"Foreign job",hi:"विदेश में नौकरी",bn:"বিদেশে চাকরি"},keys:["foreign job","job abroad","विदेश में नौकरी","বিদেশে চাকরি"],houses:[10,12],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"loanapproval",label:{en:"Loan approval",hi:"कर्ज मंजूरी",bn:"ঋণ অনুমোদন"},keys:["loan approval","get loan","कर्ज मंजूरी","ঋণ অনুমোদন"],houses:[6,11],karakas:["Jupiter"],divs:[2],kind:"quality"},
 {id:"buyingland",label:{en:"Buying land",hi:"जमीन खरीदना",bn:"জমি কেনা"},keys:["buy land","buying land","जमीन खरीदना","জমি কেনা"],houses:[4],karakas:["Mars"],divs:[4],kind:"quality"},
 {id:"sellingproperty",label:{en:"Selling property",hi:"संपत्ति बेचना",bn:"সম্পত্তি বিক্রি"},keys:["sell property","selling property","संपत्ति बेचना","সম্পত্তি বিক্রি"],houses:[4,8],karakas:["Mars"],divs:[4],kind:"quality"},
 {id:"newjob",label:{en:"New job",hi:"नई नौकरी",bn:"নতুন চাকরি"},keys:["new job","get job","नई नौकरी","নতুন চাকরি", "नौकरी","চাকরি", "मिलेगी","get a job"],houses:[10,6],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"transfer",label:{en:"Transfer",hi:"तबादला",bn:"বদলি"},keys:["transfer","तबादला","বদলি"],houses:[10,3],karakas:["Saturn"],divs:[10],kind:"quality"},
 {id:"competition",label:{en:"Winning a competition",hi:"प्रतियोगिता में जीत",bn:"প্রতিযোগিতায় জয়"},keys:["competition","win competition","प्रतियोगिता","প্রতিযোগিতা"],houses:[3,6],karakas:["Mars"],divs:[10],kind:"quality"},
 {id:"eyetrouble",label:{en:"Eye trouble",hi:"आँखों की परेशानी",bn:"চোখের সমস্যা"},keys:["eye","eyesight","आँख","চোখ"],houses:[2,12],karakas:["Sun"],divs:[27],kind:"quality"},
 {id:"skintrouble",label:{en:"Skin trouble",hi:"त्वचा की परेशानी",bn:"ত্বকের সমস্যা"},keys:["skin","त्वचा","ত্বক"],houses:[6],karakas:["Mercury"],divs:[27],kind:"quality"},
 {id:"siblingmarriage",label:{en:"Marriage of a sibling",hi:"भाई-बहन का विवाह",bn:"ভাই-বোনের বিয়ে"},keys:["sibling marriage","brother marriage","sister marriage","भाई का विवाह","বোনের বিয়ে"],houses:[3,7],karakas:["Venus"],divs:[9],kind:"quality"},
 {id:"siblinghealth",label:{en:"Health of a brother or sister",hi:"भाई-बहन का स्वास्थ्य",bn:"ভাই-বোনের স্বাস্থ্য"},keys:["sibling health","brother health","sister health","भाई का स्वास्थ्य","বোনের স্বাস্থ্য"],houses:[3],karakas:["Mars"],divs:[3],kind:"quality"},
 {id:"childhealth",label:{en:"Health of a child",hi:"बच्चे का स्वास्थ्य",bn:"সন্তানের স্বাস্থ্য"},keys:["child health","children health","बच्चे का स्वास्थ्य","সন্তানের স্বাস্থ্য"],houses:[5],karakas:["Jupiter"],divs:[7],kind:"quality"},
 {id:"longevity",label:{en:"Longevity",hi:"आयु",bn:"আয়ু"},keys:["longevity","long life","lifespan","आयु","আয়ু"],houses:[1,8],karakas:["Saturn"],divs:[27],kind:"quality"},
 {id:"businesswealth",label:{en:"Wealth from business",hi:"व्यापार से धन",bn:"ব্যবসা থেকে ধন"},keys:["wealth from business","business wealth","व्यापार से धन","ব্যবসা থেকে ধন"],houses:[7,11],karakas:["Mercury"],divs:[2],kind:"quality"},
 {id:"foreigneducation",label:{en:"Foreign education",hi:"विदेश में शिक्षा",bn:"বিদেশে শিক্ষা"},keys:["foreign education","study abroad","विदेश में शिक्षा","বিদেশে শিক্ষা"],houses:[9,12],karakas:["Jupiter"],divs:[24],kind:"quality"}
];
for(const e of TOPIC_MAP_EXTRA)TOPIC_MAP.push(e);
/* ---------- chrome strings for the picker ---------- */
const ANY_STR={
 title:{en:"Ask any topic",hi:"कोई भी विषय पूछें",bn:"যেকোনো বিষয় জিজ্ঞাসা করুন"},
 hint:{en:"Pick a life area, or type any topic in English, Hindi or Bengali. The chart is read the same classical way, house by house.",hi:"कोई जीवन क्षेत्र चुनें, या कोई भी विषय अंग्रेज़ी, हिंदी या बंगाली में लिखें। कुंडली उसी शास्त्रीय तरीके से, भाव दर भाव पढ़ी जाएगी।",bn:"একটি জীবনের ক্ষেত্র বেছে নিন, বা ইংরেজি, হিন্দি বা বাংলায় যেকোনো বিষয় লিখুন। চার্ট একই শাস্ত্রীয় উপায়ে, ভাব ধরে ধরে পড়া হবে।"},
 pickPh:{en:"Pick a life area",hi:"जीवन क्षेत्र चुनें",bn:"জীবনের ক্ষেত্র বেছে নিন"},
 typePh:{en:"Or type any topic...",hi:"या कोई भी विषय लिखें...",bn:"বা যেকোনো বিষয় লিখুন..."},
 go:{en:"Predict",hi:"भविष्यवाणी करें",bn:"ভবিষ্যদ্বাণী করুন"},
 unmapped:{en:"This topic cannot be mapped to any house or karaka. The system cannot predict it.",hi:"इस विषय को किसी भाव या कारक से नहीं जोड़ा जा सकता। यह प्रणाली इसकी भविष्यवाणी नहीं कर सकती।",bn:"এই বিষয়টিকে কোনো ভাব বা কারকের সঙ্গে মেলানো যায় না। এই পদ্ধতি এটির ভবিষ্যদ্বাণী করতে পারবে না।"},
 fav:{en:"{label} is favourable. It comes, and it comes well.",hi:"{label} अनुकूल है। यह मिलेगा, और अच्छे से मिलेगा।",bn:"{label} অনুকূল। এটি আসবে, এবং ভালোভাবেই আসবে।"},
 mixF:{en:"{label} is mixed. It comes, with difficulty, and the good side wins.",hi:"{label} मिला-जुला है। यह मिलेगा, पर कठिनाई से, और अच्छा पक्ष जीतेगा।",bn:"{label} মিশ্র। এটি আসবে, তবে কষ্টে, এবং ভালো দিক জিতবে।"},
 mixU:{en:"{label} is mixed. It comes, with difficulty, and the difficult side wins.",hi:"{label} मिला-जुला है। यह मिलेगा, पर कठिनाई से, और कठिन पक्ष जीतेगा।",bn:"{label} মিশ্র। এটি আসবে, তবে কষ্টে, এবং কঠিন দিক জিতবে।"},
 unf:{en:"{label} is unfavourable. It does not come easily.",hi:"{label} प्रतिकूल है। यह आसानी से नहीं मिलेगा।",bn:"{label} প্রতিকূল। এটি সহজে আসবে না।"},
 timeT:{en:"{label}: {w}.",hi:"{label}: {w}।",bn:"{label}: {w}।"},
 timeN:{en:"No window is indicated for {label}.",hi:"{label} के लिए कोई समय नहीं बनता।",bn:"{label}-এর জন্য কোনো সময় তৈরি হয় না।"}
};
function anyStr(k){const d=ANY_STR[k]; return (d&&(d[lang]||d.en))||k;}
/* ---------- matching ---------- */
function anyMatch(q){
 q=(q||"").trim().toLowerCase(); if(!q)return null;
 const timingWord=["when","timing","कब","समय","কবে","সময়"].some(w=>q.indexOf(w)>=0);
 let best=null, bestLen=0, bestTime=null, bestTimeLen=0;
 for(const e of TOPIC_MAP){
  if(e.id===q){return e;}
  for(const k of e.keys){
   const kl=(k||"").toLowerCase();
   if(!kl||q.indexOf(kl)<0)continue;
   if(kl.length>bestLen){best=e;bestLen=kl.length;}
   if(e.kind==="timing"&&kl.length>bestTimeLen){bestTime=e;bestTimeLen=kl.length;}
  }
 }
 /* "When" in the question means the timing of the topic, not the topic
    itself: prefer a timing entry that matched at all. */
 if(timingWord&&bestTime)return bestTime;
 return best;
}
/* ---------- the general computation ---------- */
function anyStepNote(steps,tag){
 const s=steps.filter(x=>x.name.indexOf(tag)===0).map(x=>x.note)[0];
 return s||null;
}
function anyIsTiming(q){q=(q||"").toLowerCase();return ["when","timing","कब","समय","কবে","সময়"].some(w=>q.indexOf(w)>=0);}
function anyTimingLords(ch,entry){
 const lords=entry.houses.map(h=>fuLordOf(ch,h));
 for(const h of entry.houses)for(const p of ch.planets)if(p.house===h&&lords.indexOf(p.body)<0)lords.push(p.body);
 if(entry.timingKaraka!==false)for(const k of entry.karakas)if(lords.indexOf(k)<0)lords.push(k);
 for(const vl of (entry.vargaLords||[])){
  const vlLag=fuVargaLagna(ch,vl.div), vlLord=LORDS[(vlLag+vl.house-1)%12];
  if(lords.indexOf(vlLord)<0)lords.push(vlLord);
 }
 return lords;
}
function anyCompute(ch,entry,timing){
 const steps=[];
 moLagna(ch,steps);
 moHouses(ch,steps,entry.houses,entry.divs);
 moKarakas(ch,steps,entry.karakas);
 moNavamsa(ch,steps,entry.karakas);
 const lords=anyTimingLords(ch,entry);
 moDasha(ch,steps,lords);
 moTransit(ch,steps,entry.houses);
 const w=fuWeigh(steps);
 const label=entry.label[lang]||entry.label.en;
 let text;
 if(timing||entry.kind==="timing"){
  /* Windows start from today, never from the past: a window that has
     already ended is not a window. */
  const ageNow=(Date.now()-ch.birthDate.getTime())/YEAR_MS;
  const wins=moWindows(ch,lords,Math.max(18,ageNow),55,2);
  text=wins.length?anyStr("timeT").split("{label}").join(label).split("{w}").join(wins.map(moWinText).join("; ")):anyStr("timeN").split("{label}").join(label);
 }else if(w.outcome==="favourable"){
  text=anyStr("fav").split("{label}").join(label);
 }else if(w.outcome==="unfavourable"){
  text=anyStr("unf").split("{label}").join(label);
 }else{
  text=anyStr(w.forN>=w.againstN?"mixF":"mixU").split("{label}").join(label);
 }
 const items=[{label:label,text:text,reasons:[]}];
 const vargas=[];
 for(const d of entry.divs)for(const k of entry.karakas)vargas.push({div:d,body:k});
 fuAdd(ch,items,{houses:entry.houses,karakas:entry.karakas,vargas:vargas,dasha:anyStepNote(steps,"Step 7"),transit:anyStepNote(steps,"Step 8"),weigh:w.summary});
 return {items:items,outcome:w.outcome};
}
/* ---------- the picker UI ---------- */
let anyChart=null;
function anyRenderResult(html){
 const res=document.getElementById("anyTopicResult");
 if(res)res.innerHTML=html;
}
function anyAsk(){
 if(!anyChart)return;
 const sel=document.getElementById("anyTopicSelect");
 const inp=document.getElementById("anyTopicInput");
 const typed=inp?inp.value.trim():"";
 let entry=typed?anyMatch(typed):null;
 if(!entry&&sel&&sel.value)entry=TOPIC_MAP.find(e=>e.id===sel.value)||null;
 if(!entry){anyRenderResult('<div class="pred-item"><div class="pred-text">'+anyStr("unmapped")+'</div></div>');return;}
 const timing=typed?anyIsTiming(typed):entry.kind==="timing";
 const out=anyCompute(anyChart,entry,timing);
 const it=out.items[0];
 let html='<div class="pred-item"><div class="pred-head"><span class="pred-label">'+it.label+'</span></div><div class="pred-text">'+it.text+'</div>';
 if(it.reasons&&it.reasons.length){
  html+='<details class="pred-why"><summary>'+t("predWhy")+'</summary><ul class="marr-reasons">'+it.reasons.map(r=>"<li>"+r+"</li>").join("")+'</ul></details>';
 }
 html+='</div>';
 anyRenderResult(html);
}
function renderAnyTopic(ch){
 if(ch)anyChart=ch;
 const box=document.getElementById("anyTopicBox");
 if(!box||!anyChart)return;
 const opts='<option value="">'+anyStr("pickPh")+'</option>'+TOPIC_MAP.map(e=>'<option value="'+e.id+'">'+(e.label[lang]||e.label.en)+'</option>').join("");
 box.innerHTML='<div class="any-topic"><h3>'+anyStr("title")+'</h3><p class="hint">'+anyStr("hint")+'</p>'
  +'<div class="any-row"><select id="anyTopicSelect" aria-label="'+anyStr("pickPh")+'">'+opts+'</select>'
  +'<input id="anyTopicInput" type="text" placeholder="'+anyStr("typePh")+'" aria-label="'+anyStr("typePh")+'">'
  +'<button id="anyTopicBtn" type="button">'+anyStr("go")+'</button></div>'
  +'<div id="anyTopicResult"></div></div>';
 const btn=document.getElementById("anyTopicBtn");
 if(btn)btn.addEventListener("click",anyAsk);
 const inp=document.getElementById("anyTopicInput");
 if(inp)inp.addEventListener("keydown",function(ev){if(ev.key==="Enter"){ev.preventDefault();anyAsk();}});
 const sel=document.getElementById("anyTopicSelect");
 if(sel)sel.addEventListener("change",function(){if(inp)inp.value="";anyAsk();});
}
