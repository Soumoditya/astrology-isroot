/* predict-family.js: family predictions (siblings, parents, relationships).
   Topics: siblings (only child / birth order / mother's miscarriage /
   delay in birth / pregnancy difficulty), parents alive or passed away,
   relationships with siblings and with the mother's and father's sides.
   Method files: methods/siblings.md, methods/parents-alive.md,
   methods/relationships-family.md. Loads AFTER app-16g.js, varga-16g.js
   and predict-16m.js; uses their globals (LORDS, SIGNS, dignityOf,
   vargaOf, planetName, signName, lang, vimshottari, dashaAt).
   Charts used: D1, D3 (siblings), D12 (parents), D7 (pregnancy and
   miscarriage, as the children varga), the Moon chart (mother) and
   Bhava Chalit (house confirmation). See the method files for why.
   Nothing here states a death or a miscarriage as a fact: every such
   item is a likelihood with a strength, and says so plainly.
   Full-chart rebuild (17 Nov 2026, Build 2026-11-17f): every topic is
   now read the way a classical astrologer reads it, step by step
   (lagna lord, house, house lord, karaka, divisional chart, navamsa,
   dasha, yogas, final weighing with cancellation), using
   predict-full.js, and every item's "Why" fold carries the full
   factors in step order via fuAdd() at the end of computeFamily. A
   vargottama lord or karaka reads strong in its step, and a deeply
   combust lord reads weak; the final weighing lets a strong step
   cancel a weak one. */
"use strict";
const PSTR_family={en:{
 predFamilyTitle:"Family: siblings, parents and relatives",
 famSibExist:"Siblings: only child or not",
 famBirthOrder:"Birth order: which number child",
 famMiscarriage:"Mother's miscarriage before this birth",
 famBirthDelay:"Delay in the mother having this child",
 famPregnancy:"Difficulty in the mother's pregnancy and birth",
 famFatherAlive:"Father: alive or passed away",
 famMotherAlive:"Mother: alive or passed away",
 famRelSib:"Relationship with siblings",
 famRelMat:"Relationship with the mother's side of the family",
 famRelPat:"Relationship with the father's side of the family",
 famSibYes:"You have brothers or sisters. The 3rd house of siblings and its lord are supported, and Mars, the significator of siblings, is not badly placed, so brothers or sisters are shown.",
 famSibOnly:"You are an only child. The 3rd house of siblings and its lord are weak or afflicted, and Mars, the significator of siblings, gives little support, so no sibling is shown.",
 famSibUnclear:"You have brothers or sisters. The 3rd house of siblings, the Drekkana and Mars are all quiet, with no malefic harming the 3rd house and no weakness in its lord, so nothing in the chart denies siblings.",
 famOrderText:"You are the {ord} child of your mother. This is counted from the elder siblings shown by the 11th house chain and the younger siblings shown by the 3rd house chain, read in the Drekkana (D3) chart.",
 famOrderUnclear:"You are the first child of your mother. The Drekkana (D3) chains show no elder sibling before you, so you are the eldest.",
 famMiscPossible:"The chart says your mother had a miscarriage before this birth. The 5th house of children is afflicted, and the Moon, the mother, is troubled.",
 famMiscNoSign:"Your mother had no miscarriage before this birth. The 5th house of children and the Moon, the mother, are not badly afflicted.",
 famMiscUnclear:"The chart says your mother had a miscarriage before this birth. The 5th house of children is afflicted, and the Moon, the mother, is troubled.",
 famDelayYes:"There was a delay before your mother had this child. Saturn's slow influence on the 5th house of children and on the Moon, the mother, is the classical sign of a late birth.",
 famDelayNo:"There was no delay before your mother had this child. The 5th house of children and the Moon, the mother, are not held back by Saturn.",
 famDelayUnclear:"There was no delay before your mother had this child. The 5th house of children and the Moon, the mother, are not held back by Saturn.",
 famPregHard:"Your mother's pregnancy or the birth was difficult. The 4th house of the mother and the Moon are afflicted by malefics, and the 5th house of children is troubled too, so the pregnancy was hard or needed medical help.",
 famPregSmooth:"Your mother's pregnancy and the birth were smooth. The 4th house of the mother, the Moon, and the 5th house of children are not badly afflicted.",
 famPregUnclear:"Your mother's pregnancy or the birth was difficult. The 4th house of the mother and the Moon are afflicted by malefics, and the 5th house of children is troubled too, so the pregnancy was hard or needed medical help.",
 famFatherAliveLikely:"The chart says your father is alive now. The Sun, the significator of the father, and the 9th house and its lord are strong in the Rasi chart and in the Dwadasamsa (D12) chart of parents, and the person's age supports this reading.",
 famFatherPassedLikely:"The chart says your father has passed away. The Sun, the significator of the father, and the 9th house and its lord are weak or badly afflicted in the Rasi chart and in the Dwadasamsa (D12) chart, and the person's age adds weight to this reading.",

 famMotherAliveLikely:"The chart says your mother is alive now. The Moon, the significator of the mother, and the 4th house and its lord are strong in the Rasi chart and in the Dwadasamsa (D12) chart of parents, and the person's age supports this reading.",
 famMotherPassedLikely:"The chart says your mother has passed away. The Moon, the significator of the mother, and the 4th house and its lord are weak or badly afflicted in the Rasi chart and in the Dwadasamsa (D12) chart, and the person's age adds weight to this reading.",

 famRelSibGood:"The relationship with siblings is warm and supportive. Benefics touch the 3rd house of siblings, and Mars, the significator of siblings, is well placed, so brothers and sisters are a source of help.",
 famRelSibMixed:"The relationship with your siblings is mixed, warm at times and strained at others. Both benefics and malefics touch the 3rd house of siblings, so the bond is real but not always easy.",
 famRelSibNeutral:"The relationship with your siblings is neither warm nor strained. Nothing in the chart touches the 3rd house of siblings, and its lord is neither strong nor weak, so the chart shows no lean either way.",
 famRelSibStrained:"The relationship with siblings is strained or distant. Malefics afflict the 3rd house of siblings and Mars, the significator of siblings, is weak or troubled, so quarrels or distance come.",
 famRelSibUnclear:"The relationship with your siblings is mixed, warm at times and strained at others. The 3rd house gives equal signs both ways, so neither side wins outright.",
 famRelSibNone:"You have no brothers or sisters, so no relationship with siblings is shown.",
 famRelMatGood:"The relationship with your mother's side of the family is warm and supportive. The 6th house, the mother's siblings, and the Moon are well placed, so the maternal family is a source of help.",
 famRelMatMixed:"The relationship with your mother's side of the family is mixed, close at times and uneasy at others. Benefics and malefics both touch the 6th house, the mother's siblings, so the bond is real but not always easy.",
 famRelMatNeutral:"The relationship with your mother's side of the family is neither warm nor strained. Nothing in the chart touches the 6th house, the mother's siblings, and its lord is neither strong nor weak, so the chart shows no lean either way.",
 famRelMatStrained:"The relationship with your mother's side of the family is strained or distant. Malefics afflict the 6th house, the mother's siblings, and the Moon is troubled, so distance or quarrels with maternal relatives come.",
 famRelMatUnclear:"The relationship with your mother's side of the family is mixed, close at times and uneasy at others. The 6th house gives equal signs both ways, so neither side wins outright.",
 famRelPatGood:"The relationship with your father's side of the family is warm and supportive. The 9th house of the father and the 11th house, the father's siblings, are well placed, and the Sun is strong, so the paternal family is a source of help.",
 famRelPatMixed:"The relationship with your father's side of the family is mixed, close at times and uneasy at others. Benefics and malefics both touch the 9th and 11th houses, so the bond is real but not always easy.",
 famRelPatNeutral:"The relationship with your father's side of the family is neither warm nor strained. Nothing in the chart touches the 9th or 11th houses, and their lords are neither strong nor weak, so the chart shows no lean either way.",
 famRelPatStrained:"The relationship with your father's side of the family is strained or distant. Malefics afflict the 9th house of the father and the 11th house, the father's siblings, and the Sun is troubled, so distance or quarrels with paternal relatives come.",
 famRelPatUnclear:"The relationship with your father's side of the family is mixed, close at times and uneasy at others. The 9th and 11th houses give equal signs both ways, so neither side wins outright.",
 famHonest:"These are indications from classical rules, not facts. A chart cannot prove how many siblings a person has, whether a parent is alive, or how a family feels. Where the chart does not point clearly, that is said plainly.",
 famUnknownTime:"The time of birth is unknown, so the divisional charts are read from the Moon instead of the lagna. Their readings are less reliable here.",
 famR_lordStrong:"{planet}, lord of the {n} house, is strong, in its own or exalted sign, or in a kendra or trikona.",
 famR_lordWeak:"{planet}, lord of the {n} house, is weak, debilitated, combust, or placed in the 6th, 8th or 12th house.",
 famR_benIn:"{planet}, a benefic, sits in the {n} house.",
 famR_malIn:"{planet}, a malefic, sits in the {n} house.",
 famR_benAsp:"{planet}, a benefic, aspects the {n} house.",
 famR_malAsp:"{planet}, a malefic, aspects the {n} house.",
 famR_karakaStrong:"{planet}, the significator, is strong, in its own or exalted sign, or in a kendra or trikona.",
 famR_karakaWeak:"{planet}, the significator, is weak, debilitated, combust, or placed in the 6th, 8th or 12th house.",
 famR_karakaMal:"{planet}, the significator, is joined with or aspected by a malefic.",
 famR_moonProtected:"The Moon sits with {planet}, the great benefic, which protects it from the malefics touching it.",
 famR_lordCombust:"{planet}, lord of the {n} house, is combust, too close to the Sun, so its light is dimmed.",
 famR_karakaCombust:"{planet}, the significator, is combust, too close to the Sun, so its light is dimmed.",
 famR_d3:"In the Drekkana (D3) chart the {n} house and its lord are {state}.",
 famR_d12:"In the Dwadasamsa (D12) chart the {n} house and its lord are {state}.",
 famR_d7:"In the Saptamsa (D7) chart the 5th house of children is {state}.",
 famR_moonChart:"In the Moon chart the {n} house is {state}.",
 famR_chalit:"In the Bhava Chalit chart the {n} house is {state}.",
 famR_killsElder:"The Sun in the 3rd house classically harms the elder sibling.",
 famR_killsYounger:"Saturn in the 3rd house classically harms the younger sibling.",
 famR_killsBoth:"Mars in the 3rd house classically harms both elder and younger siblings.",
 famR_elderCount:"{n} elder sibling line looks occupied in the Drekkana chart.",
 famR_youngerCount:"{n} younger sibling line looks occupied in the Drekkana chart.",
 famR_age:"The person is {n} years old now, which is weighed with the chart signs.",
 famR_dashaNow:"The running dasha is {md} Mahadasha, {ad} Antardasha, which touches the houses of this parent, so it is a period to watch the parent's health, not a prediction of death.",
 famR_dashaParentLord:"The running dasha is of {planet}, lord of the parent's house.",
 famR_satMoon:"Saturn aspects the Moon, the mother, which is the classical sign of a slow, delayed birth.",
 famR_delayOne:"Saturn touches the Moon, but the 5th house of children is clear and its lord is strong, so this one touch alone does not delay the birth.",
 famStateStrong:"strong",famStateWeak:"weak",famStateMixed:"mixed",
 ord1:"first",ord2:"second",ord3:"third",ord4:"fourth",ord5:"fifth",ord6:"sixth",ord7:"seventh",ord8:"eighth"
},
hi:{
 predFamilyTitle:"परिवार: भाई-बहन, माता-पिता और रिश्तेदार",
 famSibExist:"भाई-बहन: इकलौती संतान या नहीं",
 famBirthOrder:"जन्म क्रम: माँ की कौन सी संतान",
 famMiscarriage:"इस जन्म से पहले माँ का गर्भपात",
 famBirthDelay:"माँ को इस संतान के होने में देरी",
 famPregnancy:"माँ की गर्भावस्था और प्रसव में कठिनाई",
 famFatherAlive:"पिता: जीवित हैं या नहीं",
 famMotherAlive:"माँ: जीवित हैं या नहीं",
 famRelSib:"भाई-बहनों से संबंध",
 famRelMat:"माँ के पक्ष के परिवार से संबंध",
 famRelPat:"पिता के पक्ष के परिवार से संबंध",
 famSibYes:"आपके भाई-बहन हैं। भाई-बहनों का तीसरा भाव और उसका स्वामी सहारा पाए हुए हैं, और भाई-बहनों के कारक मंगल की स्थिति खराब नहीं है, इसलिए भाई-बहन दिखते हैं।",
 famSibOnly:"आप इकलौती संतान हैं। भाई-बहनों का तीसरा भाव और उसका स्वामी कमजोर या पीड़ित हैं, और भाई-बहनों के कारक मंगल से भी कम सहारा मिलता है, इसलिए कोई भाई-बहन नहीं दिखता।",
 famSibUnclear:"आपके भाई-बहन हैं। भाई-बहनों का तीसरा भाव, द्रेक्काण और मंगल सभी शांत हैं, तीसरे भाव को कोई पाप ग्रह हानि नहीं पहुँचाता और उसका स्वामी कमजोर नहीं है, इसलिए कुंडली में भाई-बहनों से इनकार करने वाला कुछ नहीं है।",
 famOrderText:"आप अपनी माँ की {ord} संतान हैं। यह 11वें भाव की श्रृंखला से दिखने वाले बड़े भाई-बहनों और तीसरे भाव की श्रृंखला से दिखने वाले छोटे भाई-बहनों से गिना गया है, द्रेक्काण (D3) कुंडली में पढ़ा गया।",
 famOrderUnclear:"आप अपनी माँ की पहली संतान हैं। द्रेक्काण (D3) की श्रृंखलाओं में आपसे पहले कोई बड़ा भाई-बहन नहीं दिखता, इसलिए आप सबसे बड़े हैं।",
 famMiscPossible:"कुंडली कहती है कि माँ को इस जन्म से पहले गर्भपात हुआ था। संतान का पाँचवाँ भाव पीड़ित है, और माँ का कारक चंद्रमा भी परेशान है।",
 famMiscNoSign:"माँ को इस जन्म से पहले गर्भपात नहीं हुआ था। संतान का पाँचवाँ भाव और माँ का कारक चंद्रमा बुरी तरह पीड़ित नहीं हैं।",
 famMiscUnclear:"कुंडली कहती है कि माँ को इस जन्म से पहले गर्भपात हुआ था। संतान का पाँचवाँ भाव पीड़ित है, और माँ का कारक चंद्रमा भी परेशान है।",
 famDelayYes:"माँ को इस संतान के होने में देरी हुई थी। संतान के पाँचवें भाव और माँ के कारक चंद्रमा पर शनि का धीमा प्रभाव देर से जन्म का शास्त्रीय संकेत है।",
 famDelayNo:"माँ को इस संतान के होने में कोई देरी नहीं हुई थी। संतान का पाँचवाँ भाव और माँ का कारक चंद्रमा शनि से रुके नहीं हैं।",
 famDelayUnclear:"माँ को इस संतान के होने में कोई देरी नहीं हुई थी। संतान का पाँचवाँ भाव और माँ का कारक चंद्रमा शनि से रुके नहीं हैं।",
 famPregHard:"माँ की गर्भावस्था या प्रसव कठिन था। माँ का चौथा भाव और चंद्रमा पाप ग्रहों से पीड़ित हैं, और संतान का पाँचवाँ भाव भी परेशान है, इसलिए गर्भावस्था कठिन थी या उसमें चिकित्सा सहायता लगी थी।",
 famPregSmooth:"माँ की गर्भावस्था और प्रसव सरल थे। माँ का चौथा भाव, चंद्रमा और संतान का पाँचवाँ भाव बुरी तरह पीड़ित नहीं हैं।",
 famPregUnclear:"माँ की गर्भावस्था या प्रसव कठिन था। माँ का चौथा भाव और चंद्रमा पाप ग्रहों से पीड़ित हैं, और संतान का पाँचवाँ भाव भी परेशान है, इसलिए गर्भावस्था कठिन थी या उसमें चिकित्सा सहायता लगी थी।",
 famFatherAliveLikely:"कुंडली कहती है कि आपके पिता अभी जीवित हैं। पिता के कारक सूर्य, नवम भाव और उसका स्वामी राशि कुंडली और माता-पिता की द्वादशांश (D12) कुंडली में मजबूत हैं, और व्यक्ति की आयु भी इस वाचन का साथ देती है।",
 famFatherPassedLikely:"कुंडली कहती है कि आपके पिता का निधन हो चुका है। पिता के कारक सूर्य, नवम भाव और उसका स्वामी राशि कुंडली और माता-पिता की द्वादशांश (D12) कुंडली में कमजोर या बुरी तरह पीड़ित हैं, और व्यक्ति की आयु भी इस वाचन को बल देती है।",

 famMotherAliveLikely:"कुंडली कहती है कि आपकी माँ अभी जीवित हैं। माँ के कारक चंद्रमा, चौथा भाव और उसका स्वामी राशि कुंडली और माता-पिता की द्वादशांश (D12) कुंडली में मजबूत हैं, और व्यक्ति की आयु भी इस वाचन का साथ देती है।",
 famMotherPassedLikely:"कुंडली कहती है कि आपकी माँ का निधन हो चुका है। माँ के कारक चंद्रमा, चौथा भाव और उसका स्वामी राशि कुंडली और माता-पिता की द्वादशांश (D12) कुंडली में कमजोर या बुरी तरह पीड़ित हैं, और व्यक्ति की आयु भी इस वाचन को बल देती है।",

 famRelSibGood:"भाई-बहनों से संबंध गर्म और सहायक है। शुभ ग्रह भाई-बहनों के तीसरे भाव को छूते हैं, और भाई-बहनों के कारक मंगल की स्थिति अच्छी है, इसलिए भाई-बहन मदद का स्रोत हैं।",
 famRelSibMixed:"भाई-बहनों से आपका संबंध मिला-जुला है, कभी गर्मजोशी भरा और कभी तनावपूर्ण। शुभ और पाप ग्रह दोनों भाई-बहनों के तीसरे भाव को छूते हैं, इसलिए बंधन सच्चा है, पर हमेशा आसान नहीं।",
 famRelSibNeutral:"भाई-बहनों से आपका संबंध न गर्म है न तनावपूर्ण। कुंडली में कुछ भी भाई-बहनों के तीसरे भाव को नहीं छूता, और उसका स्वामी न मजबूत है न कमजोर, इसलिए कुंडली किसी ओर झुकाव नहीं दिखाती।",
 famRelSibStrained:"भाई-बहनों से संबंध तनाव भरा या दूर का है। पाप ग्रह भाई-बहनों के तीसरे भाव को पीड़ित करते हैं और भाई-बहनों के कारक मंगल कमजोर या परेशान हैं, इसलिए झगड़े या दूरी आती है।",
 famRelSibUnclear:"भाई-बहनों से आपका संबंध मिला-जुला है, कभी गर्मजोशी भरा और कभी तनावपूर्ण। तीसरा भाव दोनों ओर बराबर संकेत देता है, इसलिए कोई पक्ष पूरी तरह नहीं जीतता।",
 famRelSibNone:"आपके कोई भाई-बहन नहीं हैं, इसलिए भाई-बहनों से कोई संबंध दिखता नहीं है।",
 famRelMatGood:"माँ के पक्ष के परिवार से संबंध गर्म और सहायक है। छठा भाव, माँ के भाई-बहन, और चंद्रमा अच्छी स्थिति में हैं, इसलिए ननिहाल मदद का स्रोत है।",
 famRelMatMixed:"माँ के पक्ष के परिवार से आपका संबंध मिला-जुला है, कभी घनिष्ठ और कभी असहज। शुभ और पाप ग्रह दोनों छठे भाव, माँ के भाई-बहनों, को छूते हैं, इसलिए बंधन सच्चा है, पर हमेशा आसान नहीं।",
 famRelMatNeutral:"माँ के पक्ष के परिवार से आपका संबंध न गर्म है न तनावपूर्ण। कुंडली में कुछ भी छठे भाव, माँ के भाई-बहनों, को नहीं छूता, और उसका स्वामी न मजबूत है न कमजोर, इसलिए कुंडली किसी ओर झुकाव नहीं दिखाती।",
 famRelMatStrained:"माँ के पक्ष के परिवार से संबंध तनाव भरा या दूर का है। पाप ग्रह छठे भाव, माँ के भाई-बहनों, को पीड़ित करते हैं और चंद्रमा परेशान है, इसलिए ननिहाल से दूरी या झगड़े आते हैं।",
 famRelMatUnclear:"माँ के पक्ष के परिवार से आपका संबंध मिला-जुला है, कभी घनिष्ठ और कभी असहज। छठा भाव दोनों ओर बराबर संकेत देता है, इसलिए कोई पक्ष पूरी तरह नहीं जीतता।",
 famRelPatGood:"पिता के पक्ष के परिवार से संबंध गर्म और सहायक है। पिता का नवाँ भाव और ग्यारहवाँ भाव, पिता के भाई-बहन, अच्छी स्थिति में हैं, और सूर्य मजबूत है, इसलिए ददिहाल मदद का स्रोत है।",
 famRelPatMixed:"पिता के पक्ष के परिवार से आपका संबंध मिला-जुला है, कभी घनिष्ठ और कभी असहज। शुभ और पाप ग्रह दोनों नवम और 11वें भाव को छूते हैं, इसलिए बंधन सच्चा है, पर हमेशा आसान नहीं।",
 famRelPatNeutral:"पिता के पक्ष के परिवार से आपका संबंध न गर्म है न तनावपूर्ण। कुंडली में कुछ भी नवम या 11वें भाव को नहीं छूता, और उनके स्वामी न मजबूत हैं न कमजोर, इसलिए कुंडली किसी ओर झुकाव नहीं दिखाती।",
 famRelPatStrained:"पिता के पक्ष के परिवार से संबंध तनाव भरा या दूर का है। पाप ग्रह पिता के नवें भाव और ग्यारहवें भाव, पिता के भाई-बहनों, को पीड़ित करते हैं और सूर्य परेशान है, इसलिए ददिहाल से दूरी या झगड़े आते हैं।",
 famRelPatUnclear:"पिता के पक्ष के परिवार से आपका संबंध मिला-जुला है, कभी घनिष्ठ और कभी असहज। नवम और 11वें भाव दोनों ओर बराबर संकेत देते हैं, इसलिए कोई पक्ष पूरी तरह नहीं जीतता।",
 famHonest:"ये शास्त्रीय नियमों से निकले संकेत हैं, तथ्य नहीं। कोई कुंडली यह साबित नहीं कर सकती कि किसी के कितने भाई-बहन हैं, कोई माता-पिता जीवित हैं या नहीं, या परिवार कैसा महसूस करता है। जहाँ कुंडली स्पष्ट रूप से कुछ नहीं कहती, वहाँ वही साफ कहा गया है।",
 famUnknownTime:"जन्म समय ज्ञात नहीं है, इसलिए विभागीय कुंडलियाँ लग्न के बजाय चंद्रमा से पढ़ी गई हैं। उनकी बातें यहाँ कम भरोसेमंद हैं।",
 famR_lordStrong:"{planet}, {n} भाव का स्वामी, मजबूत है, अपनी या उच्च राशि में है, या केंद्र या त्रिकोण में है।",
 famR_lordWeak:"{planet}, {n} भाव का स्वामी, कमजोर है, नीच, अस्त, या छठे, आठवें या बारहवें भाव में है।",
 famR_benIn:"{planet}, शुभ ग्रह, {n} भाव में बैठा है।",
 famR_malIn:"{planet}, पाप ग्रह, {n} भाव में बैठा है।",
 famR_benAsp:"{planet}, शुभ ग्रह, {n} भाव को देखता है।",
 famR_malAsp:"{planet}, पाप ग्रह, {n} भाव को देखता है।",
 famR_karakaStrong:"{planet}, कारक, मजबूत है, अपनी या उच्च राशि में है, या केंद्र या त्रिकोण में है।",
 famR_karakaWeak:"{planet}, कारक, कमजोर है, नीच, अस्त, या छठे, आठवें या बारहवें भाव में है।",
 famR_karakaMal:"{planet}, कारक, पाप ग्रह के साथ है या उससे देखा जा रहा है।",
 famR_moonProtected:"चंद्रमा {planet}, महान शुभ ग्रह, के साथ है, जो उसे छूने वाले पाप ग्रहों से बचाता है।",
 famR_lordCombust:"{planet}, {n} भाव का स्वामी, अस्त है, सूर्य के बहुत पास है, इसलिए उसका प्रकाश दबा हुआ है।",
 famR_karakaCombust:"{planet}, कारक, अस्त है, सूर्य के बहुत पास है, इसलिए उसका प्रकाश दबा हुआ है।",
 famR_d3:"द्रेक्काण (D3) कुंडली में {n} भाव और उसका स्वामी {state} हैं।",
 famR_d12:"द्वादशांश (D12) कुंडली में {n} भाव और उसका स्वामी {state} हैं।",
 famR_d7:"सप्तमांश (D7) कुंडली में संतान का पाँचवाँ भाव {state} है।",
 famR_moonChart:"चंद्र कुंडली में {n} भाव {state} है।",
 famR_chalit:"भाव चलित कुंडली में {n} भाव {state} है।",
 famR_killsElder:"तीसरे भाव में सूर्य बड़े भाई-बहन को शास्त्रों के अनुसार हानि पहुँचाता है।",
 famR_killsYounger:"तीसरे भाव में शनि छोटे भाई-बहन को शास्त्रों के अनुसार हानि पहुँचाता है।",
 famR_killsBoth:"तीसरे भाव में मंगल बड़े और छोटे दोनों भाई-बहनों को शास्त्रों के अनुसार हानि पहुँचाता है।",
 famR_elderCount:"द्रेक्काण कुंडली में बड़े भाई-बहन की {n} रेखा भरी हुई दिखती है।",
 famR_youngerCount:"द्रेक्काण कुंडली में छोटे भाई-बहन की {n} रेखा भरी हुई दिखती है।",
 famR_age:"व्यक्ति की आयु अभी {n} वर्ष है, जिसे कुंडली के संकेतों के साथ तौला गया है।",
 famR_dashaNow:"अभी चल रही दशा {md} महादशा, {ad} अंतर्दशा है, जो इस माता-पिता के भावों को छूती है, इसलिए यह माता-पिता के स्वास्थ्य पर ध्यान देने का समय है, मृत्यु की भविष्यवाणी नहीं।",
 famR_dashaParentLord:"अभी चल रही दशा {planet} की है, जो माता-पिता के भाव का स्वामी है।",
 famR_satMoon:"शनि चंद्रमा, माँ, को देखता है, जो धीमे और देर से जन्म का शास्त्रीय संकेत है।",
 famR_delayOne:"शनि चंद्रमा को छूता है, पर संतान का पाँचवाँ भाव साफ है और उसका स्वामी मजबूत है, इसलिए अकेला यह स्पर्श जन्म में देरी नहीं करता।",
 famStateStrong:"मजबूत",famStateWeak:"कमजोर",famStateMixed:"मिला-जुला",
 ord1:"पहली",ord2:"दूसरी",ord3:"तीसरी",ord4:"चौथी",ord5:"पाँचवीं",ord6:"छठी",ord7:"सातवीं",ord8:"आठवीं"
},
bn:{
 predFamilyTitle:"পরিবার: ভাই-বোন, বাবা-মা ও আত্মীয়",
 famSibExist:"ভাই-বোন: একমাত্র সন্তান কি না",
 famBirthOrder:"জন্মের ক্রম: মায়ের কত নম্বর সন্তান",
 famMiscarriage:"এই জন্মের আগে মায়ের গর্ভপাত",
 famBirthDelay:"মায়ের এই সন্তান হতে দেরি",
 famPregnancy:"মায়ের গর্ভাবস্থা ও প্রসবে কষ্ট",
 famFatherAlive:"বাবা: বেঁচে আছেন নাকি মারা গেছেন",
 famMotherAlive:"মা: বেঁচে আছেন নাকি মারা গেছেন",
 famRelSib:"ভাই-বোনের সঙ্গে সম্পর্ক",
 famRelMat:"মায়ের দিকের পরিবারের সঙ্গে সম্পর্ক",
 famRelPat:"বাবার দিকের পরিবারের সঙ্গে সম্পর্ক",
 famSibYes:"আপনার ভাই-বোন আছে। ভাই-বোনের তৃতীয় ভাব ও তার অধিপতি সাহায্য পেয়েছে, এবং ভাই-বোনের কারক মঙ্গলের অবস্থা খারাপ নয়, তাই ভাই-বোন দেখা যায়।",
 famSibOnly:"আপনি একমাত্র সন্তান। ভাই-বোনের তৃতীয় ভাব ও তার অধিপতি দুর্বল বা পীড়িত, এবং ভাই-বোনের কারক মঙ্গল থেকেও কম সাহায্য মিলছে, তাই কোনো ভাই-বোন দেখা যায় না।",
 famSibUnclear:"আপনার ভাই-বোন আছে। ভাই-বোনের তৃতীয় ভাব, দ্রেক্কাণ ও মঙ্গল সবাই শান্ত, তৃতীয় ভাবে কোনো পাপ গ্রহ ক্ষতি করছে না এবং তার অধিপতি দুর্বল নয়, তাই কুণ্ডলীতে ভাই-বোন অস্বীকার করার মতো কিছু নেই।",
 famOrderText:"আপনি আপনার মায়ের {ord} সন্তান। এটি ১১শ ভাবের ধারা থেকে দেখা বড় ভাই-বোন ও ৩য় ভাবের ধারা থেকে দেখা ছোট ভাই-বোন থেকে গোনা হয়েছে, দ্রেক্কাণ (D3) কুণ্ডলীতে পড়া।",
 famOrderUnclear:"আপনি আপনার মায়ের প্রথম সন্তান। দ্রেক্কাণ (D3)-এর ধারায় আপনার আগে কোনো বড় ভাই-বোন দেখা যায় না, তাই আপনিই সবচেয়ে বড়।",
 famMiscPossible:"কুণ্ডলী বলছে মায়ের এই জন্মের আগে গর্ভপাত হয়েছিল। সন্তানের পঞ্চম ভাব পীড়িত, এবং মায়ের কারক চন্দ্রও কষ্টে আছে।",
 famMiscNoSign:"মায়ের এই জন্মের আগে গর্ভপাত হয়নি। সন্তানের পঞ্চম ভাব ও মায়ের কারক চন্দ্র খারাপভাবে পীড়িত নয়।",
 famMiscUnclear:"কুণ্ডলী বলছে মায়ের এই জন্মের আগে গর্ভপাত হয়েছিল। সন্তানের পঞ্চম ভাব পীড়িত, এবং মায়ের কারক চন্দ্রও কষ্টে আছে।",
 famDelayYes:"মায়ের এই সন্তান হতে দেরি হয়েছিল। সন্তানের পঞ্চম ভাব ও মায়ের কারক চন্দ্রের উপর শনির ধীর প্রভাব দেরিতে জন্মের শাস্ত্রীয় লক্ষণ।",
 famDelayNo:"মায়ের এই সন্তান হতে কোনো দেরি হয়নি। সন্তানের পঞ্চম ভাব ও মায়ের কারক চন্দ্র শনি দ্বারা আটকে নেই।",
 famDelayUnclear:"মায়ের এই সন্তান হতে কোনো দেরি হয়নি। সন্তানের পঞ্চম ভাব ও মায়ের কারক চন্দ্র শনি দ্বারা আটকে নেই।",
 famPregHard:"মায়ের গর্ভাবস্থা বা প্রসব কঠিন ছিল। মায়ের চতুর্থ ভাব ও চন্দ্র পাপ গ্রহে পীড়িত, এবং সন্তানের পঞ্চম ভাবও কষ্টে, তাই গর্ভাবস্থা কঠিন ছিল বা চিকিৎসা সাহায্য লেগেছিল।",
 famPregSmooth:"মায়ের গর্ভাবস্থা ও প্রসব সহজ ছিল। মায়ের চতুর্থ ভাব, চন্দ্র ও সন্তানের পঞ্চম ভাব খারাপভাবে পীড়িত নয়।",
 famPregUnclear:"মায়ের গর্ভাবস্থা বা প্রসব কঠিন ছিল। মায়ের চতুর্থ ভাব ও চন্দ্র পাপ গ্রহে পীড়িত, এবং সন্তানের পঞ্চম ভাবও কষ্টে, তাই গর্ভাবস্থা কঠিন ছিল বা চিকিৎসা সাহায্য লেগেছিল।",
 famFatherAliveLikely:"কুণ্ডলী বলছে আপনার বাবা এখন জীবিত আছেন। বাবার কারক সূর্য, নবম ভাব ও তার অধিপতি রাশি কুণ্ডলী ও মা-বাবার দ্বাদশাংশ (D12) কুণ্ডলীতে শক্তিশালী, এবং ব্যক্তির বয়সও এই পাঠকে সমর্থন করে।",
 famFatherPassedLikely:"কুণ্ডলী বলছে আপনার বাবা মারা গেছেন। বাবার কারক সূর্য, নবম ভাব ও তার অধিপতি রাশি কুণ্ডলী ও মা-বাবার দ্বাদশাংশ (D12) কুণ্ডলীতে দুর্বল বা খারাপভাবে পীড়িত, এবং ব্যক্তির বয়সও এই পাঠকে জোর দেয়।",

 famMotherAliveLikely:"কুণ্ডলী বলছে আপনার মা এখন জীবিত আছেন। মায়ের কারক চন্দ্র, চতুর্থ ভাব ও তার অধিপতি রাশি কুণ্ডলী ও মা-বাবার দ্বাদশাংশ (D12) কুণ্ডলীতে শক্তিশালী, এবং ব্যক্তির বয়সও এই পাঠকে সমর্থন করে।",
 famMotherPassedLikely:"কুণ্ডলী বলছে আপনার মা মারা গেছেন। মায়ের কারক চন্দ্র, চতুর্থ ভাব ও তার অধিপতি রাশি কুণ্ডলী ও মা-বাবার দ্বাদশাংশ (D12) কুণ্ডলীতে দুর্বল বা খারাপভাবে পীড়িত, এবং ব্যক্তির বয়সও এই পাঠকে জোর দেয়।",

 famRelSibGood:"ভাই-বোনের সঙ্গে সম্পর্ক উষ্ণ ও সহায়ক। শুভ গ্রহ ভাই-বোনের তৃতীয় ভাব স্পর্শ করছে, এবং ভাই-বোনের কারক মঙ্গল ভালো অবস্থায় আছে, তাই ভাই-বোন সাহায্যের উৎস।",
 famRelSibMixed:"ভাই-বোনের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো উষ্ণ, কখনো টানাপোড়েনের। শুভ ও পাপ গ্রহ দুটোই ভাই-বোনের তৃতীয় ভাব স্পর্শ করে, তাই বন্ধন সত্যি, কিন্তু সবসময় সহজ নয়।",
 famRelSibNeutral:"ভাই-বোনের সঙ্গে আপনার সম্পর্ক না উষ্ণ, না টানাপোড়েনের। কুণ্ডলীতে কিছুই ভাই-বোনের তৃতীয় ভাব স্পর্শ করে না, এবং তার অধিপতি না শক্তিশালী, না দুর্বল, তাই কুণ্ডলী কোনো দিকে ঝোঁক দেখায় না।",
 famRelSibStrained:"ভাই-বোনের সঙ্গে সম্পর্ক টানাপোড়েনের বা দূরের। পাপ গ্রহ ভাই-বোনের তৃতীয় ভাব পীড়িত করছে এবং ভাই-বোনের কারক মঙ্গল দুর্বল বা কষ্টে আছে, তাই ঝগড়া বা দূরত্ব আসে।",
 famRelSibUnclear:"ভাই-বোনের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো উষ্ণ, কখনো টানাপোড়েনের। তৃতীয় ভাব দুই দিকেই সমান ইঙ্গিত দেয়, তাই কোনো পক্ষ পুরোপুরি জেতে না।",
 famRelSibNone:"আপনার কোনো ভাই-বোন নেই, তাই ভাই-বোনের সঙ্গে কোনো সম্পর্ক দেখা যায় না।",
 famRelMatGood:"মায়ের দিকের পরিবারের সঙ্গে সম্পর্ক উষ্ণ ও সহায়ক। ষষ্ঠ ভাব, মায়ের ভাই-বোন, ও চন্দ্র ভালো অবস্থায় আছে, তাই মামার বাড়ি সাহায্যের উৎস।",
 famRelMatMixed:"মায়ের দিকের পরিবারের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো ঘনিষ্ঠ, কখনো অস্বস্তির। শুভ ও পাপ গ্রহ দুটোই ৬ষ্ঠ ভাব, মায়ের ভাই-বোন, স্পর্শ করে, তাই বন্ধন সত্যি, কিন্তু সবসময় সহজ নয়।",
 famRelMatNeutral:"মায়ের দিকের পরিবারের সঙ্গে আপনার সম্পর্ক না উষ্ণ, না টানাপোড়েনের। কুণ্ডলীতে কিছুই ৬ষ্ঠ ভাব, মায়ের ভাই-বোন, স্পর্শ করে না, এবং তার অধিপতি না শক্তিশালী, না দুর্বল, তাই কুণ্ডলী কোনো দিকে ঝোঁক দেখায় না।",
 famRelMatStrained:"মায়ের দিকের পরিবারের সঙ্গে সম্পর্ক টানাপোড়েনের বা দূরের। পাপ গ্রহ ষষ্ঠ ভাব, মায়ের ভাই-বোন, পীড়িত করছে এবং চন্দ্র কষ্টে আছে, তাই মামার বাড়ির সঙ্গে দূরত্ব বা ঝগড়া আসে।",
 famRelMatUnclear:"মায়ের দিকের পরিবারের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো ঘনিষ্ঠ, কখনো অস্বস্তির। ৬ষ্ঠ ভাব দুই দিকেই সমান ইঙ্গিত দেয়, তাই কোনো পক্ষ পুরোপুরি জেতে না।",
 famRelPatGood:"বাবার দিকের পরিবারের সঙ্গে সম্পর্ক উষ্ণ ও সহায়ক। বাবার নবম ভাব ও একাদশ ভাব, বাবার ভাই-বোন, ভালো অবস্থায় আছে, এবং সূর্য শক্তিশালী, তাই বাবার বাড়ি সাহায্যের উৎস।",
 famRelPatMixed:"বাবার দিকের পরিবারের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো ঘনিষ্ঠ, কখনো অস্বস্তির। শুভ ও পাপ গ্রহ দুটোই ৯ম ও ১১শ ভাব স্পর্শ করে, তাই বন্ধন সত্যি, কিন্তু সবসময় সহজ নয়।",
 famRelPatNeutral:"বাবার দিকের পরিবারের সঙ্গে আপনার সম্পর্ক না উষ্ণ, না টানাপোড়েনের। কুণ্ডলীতে কিছুই ৯ম বা ১১শ ভাব স্পর্শ করে না, এবং তাদের অধিপতি না শক্তিশালী, না দুর্বল, তাই কুণ্ডলী কোনো দিকে ঝোঁক দেখায় না।",
 famRelPatStrained:"বাবার দিকের পরিবারের সঙ্গে সম্পর্ক টানাপোড়েনের বা দূরের। পাপ গ্রহ বাবার নবম ভাব ও একাদশ ভাব, বাবার ভাই-বোন, পীড়িত করছে এবং সূর্য কষ্টে আছে, তাই বাবার বাড়ির সঙ্গে দূরত্ব বা ঝগড়া আসে।",
 famRelPatUnclear:"বাবার দিকের পরিবারের সঙ্গে আপনার সম্পর্ক মিশ্র, কখনো ঘনিষ্ঠ, কখনো অস্বস্তির। ৯ম ও ১১শ ভাব দুই দিকেই সমান ইঙ্গিত দেয়, তাই কোনো পক্ষ পুরোপুরি জেতে না।",
 famHonest:"এগুলি শাস্ত্রীয় নিয়ম থেকে পাওয়া ইঙ্গিত, তথ্য নয়। কোনো কুণ্ডলী প্রমাণ করতে পারে না কার কত ভাই-বোন, কোনো বাবা-মা বেঁচে আছেন কি না, বা পরিবার কেমন অনুভব করে। যেখানে কুণ্ডলী স্পষ্টভাবে কিছু বলে না, সেখানে সেটাই পরিষ্কার করে বলা হয়েছে।",
 famUnknownTime:"জন্ম সময় জানা নেই, তাই বিভাগীয় কুণ্ডলীগুলি লগ্নের বদলে চন্দ্র থেকে পড়া হয়েছে। তাদের কথা এখানে কম নির্ভরযোগ্য।",
 famR_lordStrong:"{planet}, {n} ভাবের অধিপতি, শক্তিশালী, নিজের বা উচ্চ রাশিতে আছে, বা কেন্দ্র বা ত্রিকোণে আছে।",
 famR_lordWeak:"{planet}, {n} ভাবের অধিপতি, দুর্বল, নীচ, অস্ত, বা ষষ্ঠ, অষ্টম বা দ্বাদশ ভাবে আছে।",
 famR_benIn:"{planet}, শুভ গ্রহ, {n} ভাবে বসে আছে।",
 famR_malIn:"{planet}, পাপ গ্রহ, {n} ভাবে বসে আছে।",
 famR_benAsp:"{planet}, শুভ গ্রহ, {n} ভাব দেখছে।",
 famR_malAsp:"{planet}, পাপ গ্রহ, {n} ভাব দেখছে।",
 famR_karakaStrong:"{planet}, কারক, শক্তিশালী, নিজের বা উচ্চ রাশিতে আছে, বা কেন্দ্র বা ত্রিকোণে আছে।",
 famR_karakaWeak:"{planet}, কারক, দুর্বল, নীচ, অস্ত, বা ষষ্ঠ, অষ্টম বা দ্বাদশ ভাবে আছে।",
 famR_karakaMal:"{planet}, কারক, পাপ গ্রহের সঙ্গে আছে বা তার দ্বারা দেখা হচ্ছে।",
 famR_moonProtected:"চন্দ্র {planet}, মহান শুভ গ্রহ, এর সঙ্গে আছে, যা তাকে ছোঁয়া পাপ গ্রহগুলি থেকে রক্ষা করে।",
 famR_lordCombust:"{planet}, {n} ভাবের অধিপতি, অস্ত, সূর্যের খুব কাছে আছে, তাই তার আলো চাপা পড়েছে।",
 famR_karakaCombust:"{planet}, কারক, অস্ত, সূর্যের খুব কাছে আছে, তাই তার আলো চাপা পড়েছে।",
 famR_d3:"দ্রেক্কাণ (D3) কুণ্ডলীতে {n} ভাব ও তার অধিপতি {state}।",
 famR_d12:"দ্বাদশাংশ (D12) কুণ্ডলীতে {n} ভাব ও তার অধিপতি {state}।",
 famR_d7:"সপ্তমাংশ (D7) কুণ্ডলীতে সন্তানের পঞ্চম ভাব {state}।",
 famR_moonChart:"চন্দ্র কুণ্ডলীতে {n} ভাব {state}।",
 famR_chalit:"ভাব চলিত কুণ্ডলীতে {n} ভাব {state}।",
 famR_killsElder:"তৃতীয় ভাবে সূর্য শাস্ত্র অনুযায়ী বড় ভাই-বোনের ক্ষতি করে।",
 famR_killsYounger:"তৃতীয় ভাবে শনি শাস্ত্র অনুযায়ী ছোট ভাই-বোনের ক্ষতি করে।",
 famR_killsBoth:"তৃতীয় ভাবে মঙ্গল শাস্ত্র অনুযায়ী বড় ও ছোট দুই ভাই-বোনেরই ক্ষতি করে।",
 famR_elderCount:"দ্রেক্কাণ কুণ্ডলীতে বড় ভাই-বোনের {n}টি ধারা ভরা দেখাচ্ছে।",
 famR_youngerCount:"দ্রেক্কাণ কুণ্ডলীতে ছোট ভাই-বোনের {n}টি ধারা ভরা দেখাচ্ছে।",
 famR_age:"ব্যক্তির বয়স এখন {n} বছর, যা কুণ্ডলীর ইঙ্গিতের সঙ্গে মিলিয়ে দেখা হয়েছে।",
 famR_dashaNow:"এখন চলছে {md} মহাদশা, {ad} অন্তর্দশা, যা এই বাবা-মায়ের ভাবগুলি স্পর্শ করে, তাই এটি বাবা-মায়ের স্বাস্থ্যের দিকে নজর দেওয়ার সময়, মৃত্যুর ভবিষ্যদ্বাণী নয়।",
 famR_dashaParentLord:"এখন চলছে {planet}-এর দশা, যিনি বাবা-মায়ের ভাবের অধিপতি।",
 famR_satMoon:"শনি চন্দ্র, মা, কে দেখছে, যা ধীরে ও দেরিতে জন্মের শাস্ত্রীয় ইঙ্গিত।",
 famR_delayOne:"শনি চন্দ্রকে ছোঁয়, কিন্তু সন্তানের পঞ্চম ভাব পরিষ্কার এবং তার অধিপতি শক্তিশালী, তাই এই একটিমাত্র স্পর্শ জন্মে দেরি করে না।",
 famStateStrong:"শক্তিশালী",famStateWeak:"দুর্বল",famStateMixed:"মেশানো",
 ord1:"প্রথম",ord2:"দ্বিতীয়",ord3:"তৃতীয়",ord4:"চতুর্থ",ord5:"পঞ্চম",ord6:"ষষ্ঠ",ord7:"সপ্তম",ord8:"অষ্টম"
}};
window.PSTR_family=PSTR_family;
function ptFam(key,params){
 const d=PSTR_family[(typeof lang!=="undefined")?lang:"en"]||PSTR_family.en;
 let s=(d&&d[key]!=null)?d[key]:PSTR_family.en[key];
 if(s==null)return key;
 if(params)for(const k in params)s=s.split("{"+k+"}").join(String(params[k]));
 return s;
}
/* ---------- shared helpers (fam- prefix: other prediction modules
   share this page, so no bare global names) ---------- */
const FAM_BEN=["Jupiter","Venus"];
const FAM_MAL=["Saturn","Mars","Rahu","Ketu"];
const FAM_KENDRA_TRIKONA=[1,4,5,7,9,10];
const FAM_DUSTHANA=[6,8,12];
function famPl(ch,body){return ch.planets.find(p=>p.body===body)||null;}
function famLordOf(ch,house){return LORDS[(ch.lagnaSign+house-1)%12];}
function famHouseSign(ch,house){return (ch.lagnaSign+house-1)%12;}
function famIsBen(p){
 if(!p)return false;
 if(FAM_BEN.indexOf(p.body)>=0)return true;
 if(p.body==="Mercury")return !FAM_MAL.some(m=>{const q=famPlCur(m);return q&&q.sign===p.sign;});
 if(p.body==="Moon")return true;
 return false;
}
let _famCur=null;
function famPlCur(body){return _famCur?(_famCur.planets.find(p=>p.body===body)||null):null;}
/* Whole-sign aspects: every planet aspects the 7th sign from itself;
   Jupiter also 5th and 9th, Saturn 3rd and 10th, Mars 4th and 8th. */
function famAspects(body,fromSign){
 const out=[(fromSign+6)%12];
 if(body==="Jupiter")out.push((fromSign+4)%12,(fromSign+8)%12);
 if(body==="Saturn")out.push((fromSign+2)%12,(fromSign+9)%12);
 if(body==="Mars")out.push((fromSign+3)%12,(fromSign+7)%12);
 return out;
}
function famInHouse(ch,house){return ch.planets.filter(p=>p.house===house);}
function famAspecting(ch,houseSign){
 return ch.planets.filter(p=>famAspects(p.body,p.sign).indexOf(houseSign)>=0);
}
function famLordStrong(ch,house){
 const lord=famLordOf(ch,house), p=famPl(ch,lord);
 if(!p)return false;
 /* Vargottama (same sign in D1 and D9) steadies the lord: a vargottama
    lord is strong even in a middling sign. */
 return p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.varg||FAM_KENDRA_TRIKONA.indexOf(p.house)>=0;
}
/* Strong and weak are mutually exclusive by construction: a planet
   in a kendra/trikona, or exalted, or in its own sign is strong even
   in an enemy's sign or combust; weak needs debilitation, a dusthana
   place, or (combust / enemy's sign) with no strength to offset it.
   The earlier draft let both fire at once, which printed
   contradictory reasons. Combustion still costs a point in the house
   score and is shown as its own reason line. */
function famLordWeak(ch,house){
 const lord=famLordOf(ch,house), p=famPl(ch,lord);
 if(!p)return true;
 if(p.debilitated||FAM_DUSTHANA.indexOf(p.house)>=0)return true;
 if(famLordStrong(ch,house))return false;
 return p.combust||p.dignity==="Enemy's sign";
}
function famKarakaStrong(p){
 if(!p)return false;
 return p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.varg||FAM_KENDRA_TRIKONA.indexOf(p.house)>=0;
}
function famKarakaWeak(p){
 if(!p)return true;
 if(p.debilitated||FAM_DUSTHANA.indexOf(p.house)>=0)return true;
 if(famKarakaStrong(p))return false;
 return p.combust;
}
/* Score one D1 house: +1 per benefic placed or aspecting, -1 per
   malefic placed or aspecting, +1/-1 for a strong/weak lord. The Sun
   counts as a malefic here (BPHS ch. 16: Sun in the 3rd harms the
   elder sibling; Sun afflicting the 5th harms progeny). */
function famHouseScore(ch,house){
 _famCur=ch;
 const sign=famHouseSign(ch,house);
 let score=0; const placed=famInHouse(ch,house), asp=famAspecting(ch,sign);
 let ben=0, mal=0;
 for(const p of placed){if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0){mal++;score--;}else if(famIsBen(p)){ben++;score++;}}
 for(const p of asp){if(p.sign===sign)continue; if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0){mal++;score--;}else if(famIsBen(p)){ben++;score++;}}
 if(famLordStrong(ch,house))score++;
 if(famLordWeak(ch,house))score--;
 const lp=famPl(ch,famLordOf(ch,house));
 if(lp&&lp.combust)score--;
 /* Deep combustion (inside half the planet's combustion orb) costs
    one more point: the lord's light is not just dimmed, it is burnt. */
 if(lp&&lp.combust&&typeof fuCombustInfo==="function"){
  try{const ci=fuCombustInfo(ch,lp); if(ci.deep)score--;}catch(e){}
 }
 return {score,ben,mal,placed,asp,lord:famLordOf(ch,house),lordStrong:famLordStrong(ch,house),lordWeak:famLordWeak(ch,house),lordCombust:!!(lp&&lp.combust)};
}
function famHouseReasons(ch,house,sc){
 const out=[];
 if(sc.lordStrong)out.push(ptFam("famR_lordStrong",{planet:planetName(sc.lord),n:house}));
 /* A lord strong in dignity (own sign, exalted, Moolatrikona,
    vargottama) is not also called weak for sitting in a dusthana:
    the old fold printed both lines at once. The score itself is
    untouched; only the contradictory reason line is dropped. */
 const lp=famPl(ch,sc.lord);
 const dignified=lp&&(lp.dignity==="Own sign"||lp.dignity==="Moolatrikona"||lp.exalted||lp.varg);
 if(sc.lordWeak&&!dignified)out.push(ptFam("famR_lordWeak",{planet:planetName(sc.lord),n:house}));
 if(sc.lordCombust)out.push(ptFam("famR_lordCombust",{planet:planetName(sc.lord),n:house}));
 for(const p of sc.placed){
  if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0)out.push(ptFam("famR_malIn",{planet:planetName(p.body),n:house}));
  else if(famIsBen(p))out.push(ptFam("famR_benIn",{planet:planetName(p.body),n:house}));
 }
 for(const p of sc.asp){
  if(p.sign===famHouseSign(ch,house))continue;
  if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0)out.push(ptFam("famR_malAsp",{planet:planetName(p.body),n:house}));
  else if(famIsBen(p))out.push(ptFam("famR_benAsp",{planet:planetName(p.body),n:house}));
 }
 return out;
}
/* Divisional chart: lagna sign and a planet's house in it. */
function famDivLagna(ch,div){
 const ref=ch.unknown?famPl(ch,"Moon").sid:ch.ascSid;
 return vargaOf(ref,div).sign;
}
function famDivHouse(ch,body,div,divLagna){
 const p=famPl(ch,body); if(!p)return null;
 return ((vargaOf(p.sid,div).sign-divLagna+12)%12)+1;
}
function famDivLordHouse(ch,div,divLagna,house){
 const lord=LORDS[(divLagna+house-1)%12];
 return {lord,house:famDivHouse(ch,lord,div,divLagna)};
}
/* Score a divisional house the same way, in whole-sign terms:
   benefics/malefics placed in the divisional house, and its lord's
   divisional strength (own/exalted sign, or kendra/trikona). */
function famDivScore(ch,div,house){
 const dl=famDivLagna(ch,div);
 const sign=(dl+house-1)%12;
 let score=0; let ben=0, mal=0;
 for(const p of ch.planets){
  const h=famDivHouse(ch,p.body,div,dl);
  if(h!==house)continue;
  if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0){mal++;score--;}
  else if(p.body==="Jupiter"||p.body==="Venus"||p.body==="Moon"||p.body==="Mercury"){ben++;score++;}
 }
 const lh=famDivLordHouse(ch,div,dl,house);
 const lp=famPl(ch,lh.lord);
 /* The lord's dignity is judged in the varga sign, not in D1:
    a lord exalted in D1 may be debilitated in the varga, and the
    varga reading must use the varga dignity. */
 const lv=vargaOf(lp.sid,div);
 const ldg=dignityOf(lh.lord,lv.sign,lv.deg);
 const lStrong=ldg.exalted||ldg.dignity==="Own sign"||ldg.dignity==="Moolatrikona"||FAM_KENDRA_TRIKONA.indexOf(lh.house)>=0;
 const lWeak=ldg.debilitated||FAM_DUSTHANA.indexOf(lh.house)>=0||(!lStrong&&lp.combust);
 if(lStrong)score++;
 if(lWeak)score--;
 return {score,ben,mal,lord:lh.lord,lordHouse:lh.house,lordStrong:lStrong,lordWeak:lWeak,divLagna:dl,sign:lv.sign};
}
function famDivState(sc){return sc.score>=2?ptFam("famStateStrong"):sc.score<=-1?ptFam("famStateWeak"):ptFam("famStateMixed");}
/* Moon-chart house of a planet (houses counted from the Moon sign). */
function famMoonHouse(ch,body){
 const p=famPl(ch,body); if(!p)return null;
 return ((p.sign-ch.moonSign+12)%12)+1;
}
function famChalitState(ch,house){
 let ben=0, mal=0;
 for(const p of ch.planets){
  if(p.chalitHouse!==house)continue;
  if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0)mal++;
  else if(p.body==="Jupiter"||p.body==="Venus"||p.body==="Moon"||p.body==="Mercury")ben++;
 }
 return ben>mal?ptFam("famStateStrong"):mal>ben?ptFam("famStateWeak"):ptFam("famStateMixed");
}
/* State of a house counted from the Moon sign (Moon chart): benefics
   and malefics placed in that sign, and its lord's strength counted
   from the Moon. Used for the mother's houses, not the D1 score. */
function famMoonState(ch,house){
 const sign=(ch.moonSign+house-1)%12;
 let ben=0, mal=0;
 for(const p of ch.planets){
  if(p.sign!==sign)continue;
  if(p.body==="Sun"||FAM_MAL.indexOf(p.body)>=0)mal++;
  else if(p.body==="Jupiter"||p.body==="Venus"||p.body==="Moon"||p.body==="Mercury")ben++;
 }
 const lord=LORDS[sign];
 const lh=famMoonHouse(ch,lord);
 const lp=famPl(ch,lord);
 const strong=lp&&(lp.exalted||lp.dignity==="Own sign"||lp.dignity==="Moolatrikona"||FAM_KENDRA_TRIKONA.indexOf(lh)>=0);
 const weak=lp&&(lp.debilitated||FAM_DUSTHANA.indexOf(lh)>=0);
 const score=ben-mal+(strong?1:0)-(weak?1:0);
 return score>=1?ptFam("famStateStrong"):score<=-1?ptFam("famStateWeak"):ptFam("famStateMixed");
}
function famGrade(score,unclearAt){
 if(unclearAt!=null&&Math.abs(score)<=unclearAt)return "unclear";
 return score>=3?"strong":score>=1?"moderate":"weak";
}
function famAge(ch){
 if(!ch.birthDate)return null;
 return Math.floor((Date.now()-ch.birthDate.getTime())/(365.25*86400000));
}
/* Sibling karaka term, corrected 17 Nov 2026: a karaka that is
   combust AND in an enemy's sign AND aspected by a malefic is
   severely afflicted and denies siblings (-2), not merely dimmed.
   The old rule gave Mars +1 for sitting in a trikona and -1 for
   combustion, netting 0, while Mars was in fact combust in an
   enemy's sign and aspected by Saturn: three afflictions at once.
   Kendra/trikona placement alone is not strength for a karaka
   that is burnt and hostile-placed. */
function famKarakaTerm(ch,p){
 if(!p)return -1;
 const malAsp=famAspecting(ch,p.sign).some(q=>q.body!==p.body&&(q.body==="Saturn"||q.body==="Mars"||q.body==="Rahu"||q.body==="Ketu"));
 if(p.combust&&p.dignity==="Enemy's sign"&&malAsp)return -2;
 if(p.debilitated||FAM_DUSTHANA.indexOf(p.house)>=0)return -1;
 if(p.combust)return -1;
 if(p.exalted||p.dignity==="Own sign"||p.dignity==="Moolatrikona"||p.varg||FAM_KENDRA_TRIKONA.indexOf(p.house)>=0)return 1;
 return 0;
}
/* Count occupied slots in a sibling chain (D3). Chain houses are
   counted outward from the native: younger 3rd, 3rd from 3rd (5th),
   then 7th, 9th; elder 11th, 11th from 11th (9th), then 7th, 5th.
   A slot counts as occupied only when its lord is strong in D3
   (own/exalted sign, or kendra/trikona in D3, judged by D3 dignity)
   with no malefic sitting in that D3 house, or when a benefic sits
   in the house and the lord is not weak and no malefic sits there.
   A malefic in the slot's house blocks it: the classical reading is
   that the malefic harms that sibling, so the line is not counted
   as a living sibling. Counting stops at the first empty slot.
   Corrected 17 Nov 2026: a slot's lord must also be sound in D1.
   Kendra/trikona placement in D3 is not strength when the lord sits
   in an enemy's sign in D3, and a lord that is combust in D1 or
   sits in an enemy's sign in D1 with no vargottama to steady it
   does not count as a living sibling either. On his chart the elder
   line was counted from Jupiter sitting in a D3 trikona while in
   an enemy's sign in both D1 and D3, and there is in truth no elder
   sibling: he is an only child and the first child. */
function famChainCount(ch,dl,chain){
 let n=0;
 for(const h of chain){
  const sign=(dl+h-1)%12;
  const lord=LORDS[sign];
  const lh=famDivHouse(ch,lord,3,dl);
  const lp=famPl(ch,lord);
  const lv=vargaOf(lp.sid,3);
  const ldg=dignityOf(lord,lv.sign,lv.deg);
  /* D1 soundness: combust, or an enemy's sign in D1 with no
     vargottama, blocks the slot outright. */
  const d1Bad=lp.combust||(lp.dignity==="Enemy's sign"&&!lp.varg);
  if(d1Bad)break;
  /* D3 strength: dignity first; kendra/trikona placement counts
     only when the D3 dignity is not an enemy's sign. */
  const strong=(ldg.exalted||ldg.dignity==="Own sign"||ldg.dignity==="Moolatrikona")||(FAM_KENDRA_TRIKONA.indexOf(lh)>=0&&ldg.dignity!=="Enemy's sign");
  const weak=ldg.debilitated||FAM_DUSTHANA.indexOf(lh)>=0||(!strong&&lp.combust);
  let benIn=false, malIn=false;
  for(const p of ch.planets){
   if(famDivHouse(ch,p.body,3,dl)!==h)continue;
   if(p.body==="Jupiter"||p.body==="Venus"||p.body==="Moon")benIn=true;
   if(FAM_MAL.indexOf(p.body)>=0||p.body==="Sun")malIn=true;
  }
  if(((strong||(benIn&&!weak))&&!malIn))n++;
  else break;
 }
 return n;
}
/* ---------- the section ---------- */
function computeFamily(ch){
 if(!ch||!ch.planets)return null;
 const items=[];
 const age=famAge(ch);
 const d3Lagna=famDivLagna(ch,3);
 const d12Lagna=famDivLagna(ch,12);
 const d7Lagna=famDivLagna(ch,7);
 const s3=famHouseScore(ch,3);
 const d3s3=famDivScore(ch,3,3);
 const mars=famPl(ch,"Mars");
 const marsTerm=famKarakaTerm(ch,mars);
 const moon=famPl(ch,"Moon");
 const sun=famPl(ch,"Sun");
 const reasons3=famHouseReasons(ch,3,s3);
 reasons3.push(ptFam("famR_d3",{n:3,state:famDivState(d3s3)}));
 reasons3.push(ptFam("famR_chalit",{n:3,state:famChalitState(ch,3)}));
 if(mars&&marsTerm>0)reasons3.push(ptFam("famR_karakaStrong",{planet:planetName("Mars")}));
 if(mars&&marsTerm<0)reasons3.push(ptFam("famR_karakaWeak",{planet:planetName("Mars")}));
 if(mars&&mars.combust)reasons3.push(ptFam("famR_karakaCombust",{planet:planetName("Mars")}));
 if(mars&&marsTerm===-2)reasons3.push(ptFam("famR_karakaMal",{planet:planetName("Mars")}));
 const in3=famInHouse(ch,3).map(p=>p.body);
 if(in3.indexOf("Sun")>=0)reasons3.push(ptFam("famR_killsElder"));
 if(in3.indexOf("Saturn")>=0)reasons3.push(ptFam("famR_killsYounger"));
 if(in3.indexOf("Mars")>=0)reasons3.push(ptFam("famR_killsBoth"));
 /* 1. Siblings: D1 3rd + D3 3rd + Mars. The Mars term is the
    corrected karaka term: a severely afflicted karaka denies
    siblings, and kendra/trikona placement does not save it. */
 const sibScore=s3.score+d3s3.score+marsTerm;
 const onlyChild=sibScore<=-1;
 let sibText, sibStrength;
 if(sibScore>=3){sibText=ptFam("famSibYes"); sibStrength="strong";}
 else if(sibScore<=-2){sibText=ptFam("famSibOnly"); sibStrength="moderate";}
 else if(sibScore>=1){sibText=ptFam("famSibYes"); sibStrength="moderate";}
 else if(sibScore<=-1){sibText=ptFam("famSibOnly"); sibStrength="weak";}
 else{
   const tie=s3.score||d3s3.score||(famKarakaStrong(mars)?1:famKarakaWeak(mars)?-1:0)||(famLordStrong(ch,3)?1:famLordWeak(ch,3)?-1:0);
   if(tie>0){sibText=ptFam("famSibYes"); sibStrength="moderate";}
   else if(tie<0){sibText=ptFam("famSibOnly"); sibStrength="weak";}
   else{sibText=ptFam("famSibUnclear"); sibStrength="weak";}
  }
 items.push({label:ptFam("famSibExist"),text:sibText,strength:sibStrength,reasons:reasons3});
 /* 2. Birth order: D3 elder/younger chains. The chains cannot
    override the sibling verdict: when the D1+D3 reading says only
    child, no elder or younger line is counted, whatever a single
    D3 slot shows. */
 let elders=famChainCount(ch,d3Lagna,[11,9,7,5]);
 let youngers=famChainCount(ch,d3Lagna,[3,5,7,9]);
 if(onlyChild){elders=0; youngers=0;}
 const order=elders+1;
 const orderReasons=reasons3.slice();
 if(elders>0)orderReasons.push(ptFam("famR_elderCount",{n:elders}));
 if(youngers>0)orderReasons.push(ptFam("famR_youngerCount",{n:youngers}));
 let orderText, orderStrength;
 if(elders===0&&youngers===0&&sibScore<=-1){orderText=ptFam("famOrderText",{ord:ptFam("ord1")}); orderStrength="weak";}
 else if(order>=1&&order<=8&&(elders>0||youngers>0||sibScore>=1)){
  orderText=ptFam("famOrderText",{ord:ptFam("ord"+order)});
  orderStrength=(elders>0&&youngers>0)?"moderate":"weak";
 }else{orderText=ptFam("famOrderUnclear"); orderStrength="weak";}
 items.push({label:ptFam("famBirthOrder"),text:orderText,strength:orderStrength,reasons:orderReasons});
 /* 3/4/5. Mother's pregnancy: D1 5th + D7 5th + 4th + Moon. */
 const s5=famHouseScore(ch,5);
 const d7s5=famDivScore(ch,7,5);
 const s4=famHouseScore(ch,4);
 const d7State=famDivState(d7s5);
 const moonWeak=famKarakaWeak(moon);
 const moonMal=famAspecting(ch,moon.sign).some(p=>p.body==="Saturn"||p.body==="Mars"||p.body==="Rahu"||p.body==="Ketu");
 /* The Moon sits with Jupiter: the great benefic protects it from
    the malefics touching it, so a malefic touch on the Moon does
    not by itself decide any of the three pregnancy items. */
 const moonProtected=ch.planets.some(p=>p.sign===moon.sign&&(p.body==="Jupiter"||p.body==="Venus"));
 const pregReasons=famHouseReasons(ch,5,s5);
 pregReasons.push(ptFam("famR_d7",{state:d7State}));
 pregReasons.push(ptFam("famR_chalit",{n:4,state:famChalitState(ch,4)}));
 pregReasons.push(ptFam("famR_moonChart",{n:4,state:famMoonState(ch,4)}));
 if(moonWeak)pregReasons.push(ptFam("famR_karakaWeak",{planet:planetName("Moon")}));
 if(moonMal)pregReasons.push(ptFam("famR_karakaMal",{planet:planetName("Moon")}));
 if(moonProtected)pregReasons.push(ptFam("famR_moonProtected",{planet:planetName("Jupiter")}));
 if(moon&&moon.combust)pregReasons.push(ptFam("famR_karakaCombust",{planet:planetName("Moon")}));
 /* Miscarriage, corrected 17 Nov 2026: the 5th house itself must
    be afflicted first (a malefic in it or aspecting it, or its
    score <= -2). The Moon, the 5th lord and D7 are confirmations,
    never standalone causes: a single malefic touch on a
    well-placed Moon, or a 5th lord called weak only for sitting in
    a dusthana while strong in dignity, does not call a miscarriage
    when the 5th house is clean. On his chart the 5th was empty
    with only Jupiter aspecting it, its lord Venus was in her own
    sign and vargottama, and the Moon sat with Jupiter in a
    trikona, yet the old rule counted two hits and called a
    miscarriage that never happened. */
 const in5=famInHouse(ch,5).map(p=>p.body);
 const malIn5=["Rahu","Ketu","Mars","Saturn"].filter(b=>in5.indexOf(b)>=0).length;
 const malAsp5=famAspecting(ch,famHouseSign(ch,5)).filter(p=>["Rahu","Ketu","Mars","Saturn"].indexOf(p.body)>=0).length;
 const fifthHit=malIn5>0||malAsp5>0||s5.score<=-2;
 const lord5=famPl(ch,s5.lord);
 const lord5Weak=lord5&&(lord5.debilitated||lord5.combust||(FAM_DUSTHANA.indexOf(lord5.house)>=0&&lord5.dignity!=="Own sign"&&lord5.dignity!=="Moolatrikona"&&!lord5.varg&&!lord5.exalted));
 const moonContacts=famAspecting(ch,moon.sign).filter(p=>["Saturn","Mars","Rahu","Ketu"].indexOf(p.body)>=0).length
  +ch.planets.filter(p=>p.sign===moon.sign&&p.body!=="Moon"&&["Saturn","Mars","Rahu","Ketu"].indexOf(p.body)>=0).length;
 const moonHeavy=(moonContacts>=2&&!moonProtected)||moon.debilitated||FAM_DUSTHANA.indexOf(moon.house)>=0;
 const miscHits=(fifthHit?1:0)+(lord5Weak?1:0)+(d7s5.score<=-1?1:0)+(moonHeavy?1:0);
 let miscText, miscStrength;
 if(fifthHit&&miscHits>=2){miscText=ptFam("famMiscPossible"); miscStrength="moderate";}
 else{miscText=ptFam("famMiscNoSign"); miscStrength="weak";}
 items.push({label:ptFam("famMiscarriage"),text:miscText,strength:miscStrength,reasons:pregReasons.slice()});
 /* Delay, corrected 17 Nov 2026: one Saturn touch is not a delay.
    Saturn aspecting the Moon alone, with a clear 5th house and a
    strong 5th lord, does not delay a birth; delay needs two hits.
    The old rule called a delay on a single hit. */
 const saturn=famPl(ch,"Saturn");
 const satOn5=in5.indexOf("Saturn")>=0||famAspecting(ch,famHouseSign(ch,5)).some(p=>p.body==="Saturn");
 const satOnMoon=famAspecting(ch,moon.sign).some(p=>p.body==="Saturn")||moon.sign===saturn.sign;
 const satOn4=famInHouse(ch,4).some(p=>p.body==="Saturn");
 const delayHits=(satOn5?1:0)+(satOnMoon?1:0)+(satOn4?1:0)+(s5.lordWeak&&saturn.house===5?1:0);
 let delayText, delayStrength;
 if(delayHits>=2){delayText=ptFam("famDelayYes"); delayStrength="moderate";}
 else if(delayHits===0){delayText=ptFam("famDelayNo"); delayStrength="moderate";}
 else{delayText=ptFam("famDelayNo"); delayStrength="weak";}
 const delayReasons=pregReasons.slice();
 if(satOn5)delayReasons.push(ptFam("famR_malAsp",{planet:planetName("Saturn"),n:5}));
 if(satOnMoon)delayReasons.push(ptFam("famR_satMoon"));
 if(satOn4)delayReasons.push(ptFam("famR_malAsp",{planet:planetName("Saturn"),n:4}));
 if(delayHits===1)delayReasons.push(ptFam("famR_delayOne"));
 items.push({label:ptFam("famBirthDelay"),text:delayText,strength:delayStrength,reasons:delayReasons});
 /* Pregnancy difficulty, corrected 17 Nov 2026: judged mainly by
    the 5th house, its lord, the Moon and D7. The 4th house (the
    mother's house and home) is secondary: however afflicted it is,
    it adds at most one point against, because a troubled home is
    not the same as a troubled pregnancy. The Moon's affliction
    counts only when no benefic sits with it. On his chart the 4th
    carried Rahu and three malefic aspects (-4) and Saturn touched
    the Moon, yet the 5th was empty with a strong lord, D7 was
    quiet and Jupiter sat with the Moon, and the pregnancy was in
    truth smooth. */
 const moonHit=(moonWeak||(moonContacts>0&&!moonProtected))?-1:0;
 const pregScore=s5.score+d7s5.score+moonHit+(s4.score<=-3?-1:0);
 let pregText, pregStrength;
 if(pregScore<=-3){pregText=ptFam("famPregHard"); pregStrength="moderate";}
 else if(pregScore>=2){pregText=ptFam("famPregSmooth"); pregStrength="moderate";}
 else if(pregScore<=-1){pregText=ptFam("famPregHard"); pregStrength="weak";}
 else if(pregScore>=1){pregText=ptFam("famPregSmooth"); pregStrength="weak";}
 else if(s5.score<0){pregText=ptFam("famPregHard"); pregStrength="weak";}
 else if(s5.score>0){pregText=ptFam("famPregSmooth"); pregStrength="weak";}
 else if(d7s5.score<0){pregText=ptFam("famPregHard"); pregStrength="weak";}
 else if(d7s5.score>0){pregText=ptFam("famPregSmooth"); pregStrength="weak";}
 else if(moonWeak||moonMal){pregText=ptFam("famPregHard"); pregStrength="weak";}
 else{pregText=ptFam("famPregSmooth"); pregStrength="weak";}
 items.push({label:ptFam("famPregnancy"),text:pregText,strength:pregStrength,reasons:pregReasons.slice()});
 /* 6/7. Parents alive: D1 house + karaka + D12 house/karaka + age + dasha. */
 function parentItem(isFather){
  const house=isFather?9:4;
  const karaka=isFather?"Sun":"Moon";
  const kp=famPl(ch,karaka);
  const sc=famHouseScore(ch,house);
  const d12sc=famDivScore(ch,12,house);
  const d12kHouse=famDivHouse(ch,karaka,12,d12Lagna);
  let score=0;
  if(famKarakaStrong(kp))score+=2;
  if(famKarakaWeak(kp))score-=2;
  if(sc.lordStrong)score+=1;
  if(sc.lordWeak)score-=1;
  if(sc.score>=2)score+=1;
  if(sc.score<=-2)score-=1;
  if(d12sc.score>=1)score+=1;
  if(d12sc.score<=-1)score-=1;
  if(d12kHouse!=null&&FAM_KENDRA_TRIKONA.indexOf(d12kHouse)>=0)score+=1;
  if(d12kHouse!=null&&FAM_DUSTHANA.indexOf(d12kHouse)>=0)score-=1;
  if(kp&&kp.combust)score-=1;
  /* Age prior: a young person is most likely to have living parents,
     so a weak chart alone never calls a death at a young age; an
     older person with a weak chart weighs the other way. */
  let ageAdj=0;
  if(age!=null){
   if(age<30)ageAdj=1;
   else if(age<50)ageAdj=0;
   else if(age<65)ageAdj=-1;
   else ageAdj=-2;
  }
  const total=score+ageAdj;
  const reasons=famHouseReasons(ch,house,sc);
  reasons.push(ptFam("famR_d12",{n:house,state:famDivState(d12sc)}));
  if(famKarakaStrong(kp))reasons.push(ptFam("famR_karakaStrong",{planet:planetName(karaka)}));
  if(famKarakaWeak(kp))reasons.push(ptFam("famR_karakaWeak",{planet:planetName(karaka)}));
  if(kp&&kp.combust)reasons.push(ptFam("famR_karakaCombust",{planet:planetName(karaka)}));
  if(age!=null)reasons.push(ptFam("famR_age",{n:age}));
  let cur=null;
  try{
   if(typeof vimshottari==="function"&&typeof dashaAt==="function"&&ch.birthDate){
    cur=dashaAt(vimshottari(ch.birthDate,famPl(ch,"Moon").sid),new Date());
   }
  }catch(e){cur=null;}
  if(cur){
   const lord=famLordOf(ch,house);
   if(cur.md===lord||cur.ad===lord)reasons.push(ptFam("famR_dashaParentLord",{planet:planetName(lord)}));
   else if(cur.md===karaka||cur.ad===karaka)reasons.push(ptFam("famR_dashaNow",{md:planetName(cur.md),ad:cur.ad?planetName(cur.ad):""}));
  }
  let text, strength;
  if(total>=3){text=ptFam(isFather?"famFatherAliveLikely":"famMotherAliveLikely"); strength="strong";}
  else if(total>=1){text=ptFam(isFather?"famFatherAliveLikely":"famMotherAliveLikely"); strength="moderate";}
  else if(total<=-3){text=ptFam(isFather?"famFatherPassedLikely":"famMotherPassedLikely"); strength="moderate";}
  else if(total<=-1){text=ptFam(isFather?"famFatherPassedLikely":"famMotherPassedLikely"); strength="weak";}
  else if(famKarakaStrong(kp)){text=ptFam(isFather?"famFatherAliveLikely":"famMotherAliveLikely"); strength="moderate";}
  else if(famKarakaWeak(kp)){text=ptFam(isFather?"famFatherPassedLikely":"famMotherPassedLikely"); strength="weak";}
  else if((sc.score+d12sc.score)>=0){text=ptFam(isFather?"famFatherAliveLikely":"famMotherAliveLikely"); strength="weak";}
  else{text=ptFam(isFather?"famFatherPassedLikely":"famMotherPassedLikely"); strength="weak";}
  return {label:ptFam(isFather?"famFatherAlive":"famMotherAlive"),text:text,strength:strength,reasons:reasons};
 }
 items.push(parentItem(true));
 items.push(parentItem(false));
 /* 8/9/10. Relationships. */
 function relItem(kind){
  let sc, extra, labelKey, goodKey, mixedKey, strainedKey, unclearKey;
  if(kind==="sib"){
   sc=s3; extra=famKarakaStrong(mars)?1:(famKarakaWeak(mars)?-1:0);
   labelKey="famRelSib"; goodKey="famRelSibGood"; mixedKey="famRelSibMixed"; strainedKey="famRelSibStrained"; unclearKey="famRelSibUnclear";
  }else if(kind==="mat"){
   sc=famHouseScore(ch,6); extra=famKarakaWeak(moon)?-1:0;
   labelKey="famRelMat"; goodKey="famRelMatGood"; mixedKey="famRelMatMixed"; strainedKey="famRelMatStrained"; unclearKey="famRelMatUnclear";
  }else{
   const s9=famHouseScore(ch,9), s11=famHouseScore(ch,11);
   sc={score:s9.score+s11.score,ben:s9.ben+s11.ben,mal:s9.mal+s11.mal,lord:s9.lord,lordStrong:s9.lordStrong,lordWeak:s9.lordWeak};
   extra=famKarakaStrong(sun)?1:(famKarakaWeak(sun)?-1:0);
   labelKey="famRelPat"; goodKey="famRelPatGood"; mixedKey="famRelPatMixed"; strainedKey="famRelPatStrained"; unclearKey="famRelPatUnclear";
  }
  const total=sc.score+extra;
  const reasons=(kind==="pat")
   ?famHouseReasons(ch,9,famHouseScore(ch,9)).concat(famHouseReasons(ch,11,famHouseScore(ch,11)))
   :(kind==="mat"?famHouseReasons(ch,6,sc):reasons3.slice());
  if(kind==="pat"&&sun&&(famKarakaStrong(sun)))reasons.push(ptFam("famR_karakaStrong",{planet:planetName("Sun")}));
  if(kind==="pat"&&sun&&(famKarakaWeak(sun)))reasons.push(ptFam("famR_karakaWeak",{planet:planetName("Sun")}));
  let text, strength;
  const neutralKey=kind==="sib"?"famRelSibNeutral":(kind==="mat"?"famRelMatNeutral":"famRelPatNeutral");
  if(total>=3){text=ptFam(goodKey); strength="strong";}
  else if(total>=1){text=ptFam(goodKey); strength="moderate";}
  else if(total<=-3){text=ptFam(strainedKey); strength="moderate";}
  else if(total<=-1){text=ptFam(strainedKey); strength="weak";}
  else if(sc.ben>0&&sc.mal>0){
   if(sc.lordStrong){text=ptFam(goodKey); strength="moderate";}
   else if(sc.lordWeak){text=ptFam(strainedKey); strength="weak";}
   else{text=ptFam(mixedKey); strength="moderate";}
  }
  else if(sc.lordStrong){text=ptFam(goodKey); strength="moderate";}
  else if(sc.lordWeak){text=ptFam(strainedKey); strength="weak";}
  else if(sc.ben===0&&sc.mal===0){text=ptFam(neutralKey); strength="weak";}
  else{text=ptFam(mixedKey); strength="weak";}
  return {label:ptFam(labelKey),text:text,strength:strength,reasons:reasons};
 }
 const sibRel=relItem("sib");
 /* An only child has no brothers or sisters, so no relationship
    with siblings is shown: the warm/strained reading would be
    about people who do not exist. */
 if(onlyChild){sibRel.text=ptFam("famRelSibNone"); sibRel.strength="weak"; sibRel.reasons=reasons3.slice();}
 items.push(sibRel);
 items.push(relItem("mat"));
 items.push(relItem("pat"));
 if(ch.unknown){
  for(let i=0;i<8&&i<items.length;i++){
   if(items[i].strength==="strong"||items[i].strength==="moderate")items[i].strength="weak";
  }
  items.push({label:ptFam("predFamilyTitle"),text:ptFam("famUnknownTime"),strength:"weak",reasons:[]});
 }
 /* Full factors in every "Why" fold (predict-full.js): the items are
    in a fixed order, so each gets only the planets, houses and vargas
    its own topic reads. [bodies, houses, vargas] per item. */
 if(typeof fuAdd==="function"){
  const _fuMap=[
   [["Mars","Jupiter"],[3],[3,9]],
   [["Mars","Jupiter"],[3],[3,9]],
   [["Venus","Moon","Jupiter"],[5,4],[7,9,12]],
   [["Saturn","Moon","Venus"],[5,4],[7,9,12]],
   [["Moon","Venus","Mars"],[4,5],[7,9,12]],
   [["Sun","Mercury"],[9],[9,12]],
   [["Moon","Mars"],[4],[9,12]],
   [["Mars","Jupiter"],[3],[3,9]],
   [["Moon","Mercury"],[6],[9,12]],
   [["Sun","Mercury","Mars"],[9,11],[9,12]]
  ];
  for(let i=0;i<items.length&&i<_fuMap.length;i++){
   try{fuAdd(ch,[items[i]],_fuMap[i][0],_fuMap[i][1],_fuMap[i][2]);}catch(e){}
  }
 }
 return {id:"family",titleKey:"predFamilyTitle",items:items};
}
if(typeof window!=="undefined"){
 window.PRED_SECTIONS=window.PRED_SECTIONS||[];
 window.PRED_SECTIONS.push({id:"family",compute:computeFamily});
}
