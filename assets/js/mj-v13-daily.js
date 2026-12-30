/* MAHAJYOTISH v16.4.0 — Daily Briefing, 432Hz Om Drone, Pomodoro Focus, 4-7-8 Breath, Gratitude Journal & 767-Question Randomized Sanatan/Jyotish Quiz */
(function () {
  'use strict';

  var STORE_XP = 'mj_v13_xp';
  var STORE_JOURNAL = 'mj_v13_journal';
  var STORE_QUIZ_SEEN = 'mj_v163_quiz_seen';
  var STORE_QUIZ_STATS = 'mj_v163_quiz_stats';

  var WEEK_GUIDE = [
    { day: 'रविवार', color: 'लाल / केसरिया', num: '1, 4', win: 'प्रातः 7:00 – 9:30 AM', dev: 'सूर्य देव', tip: 'आत्मविश्वास व नेतृत्व कार्यों की शुरुआत करें; अहंकार से बचें।', vibe: 'Solar Reset Day ☀️ — नई दिशा और क्लैरिटी का दिन' },
    { day: 'सोमवार', color: 'सफेद / क्रीम', num: '2, 7', win: 'प्रातः 6:30 – 8:30 AM', dev: 'महादेव', tip: 'मन शांत रखें; ओवरथिंकिंग व जल्दबाज़ी के फैसले टालें।', vibe: 'Calm Focus Day 🌙 — शांत मन से बड़े काम पूरे करें' },
    { day: 'मंगलवार', color: 'लाल / सिंदूरी', num: '9, 3', win: 'प्रातः 8:00 – 10:30 AM', dev: 'हनुमान जी', tip: 'अटके हुए कठिन काम निपटाने के लिए श्रेष्ठ; बहस से बचें।', vibe: 'Action Mode 🔥 — डर छोड़कर पहला कदम बढ़ाएं' },
    { day: 'बुधवार', color: 'हरा', num: '5, 6', win: 'प्रातः 10:00 AM – 12:30 PM', dev: 'श्री गणेश', tip: 'पढ़ाई, इंटरव्यू, बिज़नेस डील व संवाद के लिए शुभ।', vibe: 'Smart Comm Day 💚 — नेटवर्क व स्किल से लाभ' },
    { day: 'गुरुवार', color: 'पीला / गोल्डन', num: '3, 9', win: 'प्रातः 7:30 – 10:00 AM', dev: 'श्री विष्णु / गुरु', tip: 'शिक्षा, मार्गदर्शन, बचत व शुभ संकल्प का सर्वोत्तम दिन।', vibe: 'Growth Vibe ✨ — सीखें, प्लान करें, आगे बढ़ें' },
    { day: 'शुक्रवार', color: 'सफेद / गुलाबी', num: '6, 5', win: 'प्रातः 9:00 – 11:30 AM', dev: 'माँ लक्ष्मी', tip: 'क्रिएटिविटी, रिश्तों में मधुरता व साफ-सफाई पर ध्यान दें।', vibe: 'Glow & Harmony 💖 — रिश्तों व कला में चमक' },
    { day: 'शनिवार', color: 'नीला / काला', num: '8, 4', win: 'प्रातः 8:30 – 11:00 AM', dev: 'शनि देव', tip: 'अनुशासन, लंबित कार्य पूरे करना व सेवा करने से शांति।', vibe: 'Discipline Day 🛡️ — शांत मेहनत का पक्का फल' }
  ];

  // 45 Unique Authentic Questions across 3 Categories (jyotish, granth, tirth)
  var QUIZ_BANK = [
    // --- ज्योतिष व पंचांग (15) ---
    { id: 1, cat: 'jyotish', q: 'सर्वाष्टकवर्ग (Sarvashtakavarga) में सभी 12 भावों के बिंदुओं का कुल योग कितना होता है?', opts: ['108', '216', '337', '360'], ans: 2, exp: 'शास्त्रीय वैदिक नियम से सर्वाष्टकवर्ग का कुल योग हमेशा 337 बिंदु होता है।' },
    { id: 2, cat: 'jyotish', q: 'किस लोक की भद्रा को ही अशुभ/वर्ज्य माना जाता है?', opts: ['स्वर्ग लोक', 'पाताल लोक', 'पृथ्वी लोक', 'तीनों को'], ans: 2, exp: 'केवल पृथ्वी लोक की भद्रा अशुभ मानी जाती है; स्वर्ग व पाताल की भद्रा शुभ फलदायी होती है।' },
    { id: 3, cat: 'jyotish', q: 'विंशोत्तरी महादशा चक्र कुल कितने वर्षों का होता है?', opts: ['60 वर्ष', '100 वर्ष', '108 वर्ष', '120 वर्ष'], ans: 3, exp: 'विंशोत्तरी महादशा कुल 120 वर्षों का पूर्ण चक्र है (केतु 7 से लेकर शुक्र 20 वर्ष तक)।' },
    { id: 4, cat: 'jyotish', q: 'वैदिक ज्योतिष में कुल कितने नक्षत्र माने जाते हैं?', opts: ['12', '24', '27', '32'], ans: 2, exp: 'अश्विनी से रेवती तक कुल 27 प्रमुख नक्षत्र होते हैं (अभिजीत को 28वां विशेष नक्षत्र माना जाता है)।' },
    { id: 5, cat: 'jyotish', q: 'कुंडली में "केंद्र भाव" (Kendra Houses) कौन-कौन से होते हैं?', opts: ['1, 4, 7, 10', '1, 5, 9', '6, 8, 12', '2, 6, 11'], ans: 0, exp: 'प्रथम (लग्न), चतुर्थ, सप्तम और दशम भाव को विष्णु स्थान यानी केंद्र भाव कहा जाता है।' },
    { id: 6, cat: 'jyotish', q: 'विवाह और जीवनसाथी के सूक्ष्म फल के लिए कौन-सा वर्ग चार्ट (Divisional Chart) देखा जाता है?', opts: ['D-2 होरा', 'D-9 नवमांश', 'D-10 दशमांश', 'D-12 द्वादशांश'], ans: 1, exp: 'D-9 नवमांश कुंडली विवाह, जीवनसाथी, धर्म और ग्रहों के वास्तविक बल को दर्शाती है।' },
    { id: 7, cat: 'jyotish', q: 'विंशोत्तरी महादशा में सबसे लंबी अवधि (20 वर्ष) किस ग्रह की होती है?', opts: ['शनि', 'राहु', 'गुरु', 'शुक्र'], ans: 3, exp: 'शुक्र की महादशा सबसे लंबी (20 वर्ष) और सूर्य की सबसे छोटी (6 वर्ष) होती है।' },
    { id: 8, cat: 'jyotish', q: 'एकादशी व्रत का पारण किस तिथि व नियम से किया जाता है?', opts: ['अमावस्या को', 'द्वादशी को हरि वासर समाप्त होने पर', 'उसी रात 12 बजे', 'सूर्यास्त के समय'], ans: 1, exp: 'एकादशी का पारण द्वादशी तिथि में सूर्योदय के बाद और हरि वासर समाप्त होने पर किया जाता है।' },
    { id: 9, cat: 'jyotish', q: 'पंचांग के पाँच प्रमुख अंग (5 Limbs) कौन-से हैं?', opts: ['तिथि, वार, नक्षत्र, योग, करण', 'राशि, लग्न, दशा, गोचर, भाव', 'सूर्य, चंद्र, मंगल, बुध, गुरु', 'शुभ, लाभ, अमृत, काल, रोग'], ans: 0, exp: 'तिथि, वार, नक्षत्र, योग और करण — इन पाँच अंगों के मेल से ही "पंचांग" बनता है।' },
    { id: 10, cat: 'jyotish', q: 'अभिजीत मुहूर्त प्रतिदिन लगभग किस समय आता है?', opts: ['प्रातः 5 बजे', 'दोपहर लगभग 11:45 से 12:35 के बीच', 'शाम 6 बजे', 'मध्यरात्रि 12 बजे'], ans: 1, exp: 'स्थानीय मध्याह्न (Solar Noon) से 24 मिनट पहले से 24 मिनट बाद तक का 48 मिनट काल अभिजीत मुहूर्त होता है।' },
    { id: 11, cat: 'jyotish', q: 'Lo-Shu ग्रिड में "Golden Yog" (राजयोग रेखा) किन अंकों से बनता है?', opts: ['1-2-3', '4-5-6', '7-8-9', '2-5-8'], ans: 1, exp: '4-5-6 को Golden Yog (समृद्धि व सफलता) और 2-5-8 को Silver Yog कहा जाता है।' },
    { id: 12, cat: 'jyotish', q: 'संपूर्ण टैरो डेक में कुल कितने कार्ड होते हैं?', opts: ['22', '52', '64', '78'], ans: 3, exp: 'प्रामाणिक टैरो डेक में 22 Major Arcana और 56 Minor Arcana — कुल 78 कार्ड होते हैं।' },
    { id: 13, cat: 'jyotish', q: 'किस ग्रह को वैदिक ज्योतिष में "मन का कारक" माना गया है?', opts: ['सूर्य', 'चंद्रमा', 'बुध', 'बृहस्पति'], ans: 1, exp: '"चंद्रमा मनसो जातः" — चंद्रमा मन, भावनाओं और माता का कारक ग्रह है।' },
    { id: 14, cat: 'jyotish', q: 'मकर संक्रांति का पावन पर्व सूर्य के किस राशि में प्रवेश पर मनाया जाता है?', opts: ['मेष राशि', 'सिंह राशि', 'मकर राशि', 'धनु राशि'], ans: 2, exp: 'सूर्य जब धनु से मकर राशि में प्रवेश करते हैं तब उत्तरायण व मकर संक्रांति मनाई जाती है।' },
    { id: 15, cat: 'jyotish', q: 'शनि की साढ़ेसाती में शनि एक राशि में लगभग कितने वर्ष रहते हैं?', opts: ['1 वर्ष', '1.5 वर्ष', '2.5 वर्ष', '4 वर्ष'], ans: 2, exp: 'शनि एक राशि में लगभग ढाई वर्ष रहते हैं; 3 राशियों (12वीं, 1ली, 2री) का संचरण साढ़े सात वर्ष का होता है।' },

    // --- रामायण, महाभारत व गीता (15) ---
    { id: 16, cat: 'granth', q: 'रामशलाका प्रश्नावली की रचना किसने की थी?', opts: ['महर्षि वाल्मीकि', 'गोस्वामी तुलसीदास', 'वेदव्यास', 'कालिदास'], ans: 1, exp: 'श्री रामशलाका प्रश्नावली गोस्वामी तुलसीदास जी द्वारा रचित 15×15 (225 अक्षर) की दिव्य ग्रिड है।' },
    { id: 17, cat: 'granth', q: 'श्रीमद्भगवद्गीता में कुल कितने अध्याय हैं?', opts: ['12', '16', '18', '21'], ans: 2, exp: 'महाभारत के भीष्म पर्व में स्थित श्रीमद्भगवद्गीता में कुल 18 अध्याय और 700 श्लोक हैं।' },
    { id: 18, cat: 'granth', q: 'श्री रामचरितमानस में कुल कितने काण्ड (अध्याय खंड) हैं?', opts: ['5', '7', '9', '12'], ans: 1, exp: 'बालकाण्ड, अयोध्या, अरण्य, किष्किंधा, सुंदर, लंका और उत्तरकाण्ड — कुल 7 काण्ड हैं।' },
    { id: 19, cat: 'granth', q: 'हनुमान जी को किस काण्ड में लंका जाकर माता सीता की खोज करने का वर्णन है?', opts: ['बालकाण्ड', 'किष्किंधाकाण्ड', 'सुंदरकाण्ड', 'अरण्यकाण्ड'], ans: 2, exp: 'सुंदरकाण्ड में हनुमान जी के समुद्र लांघने, माता सीता से भेंट और लंका दहन का अद्भुत वर्णन है।' },
    { id: 20, cat: 'granth', q: 'भगवान श्रीकृष्ण का प्रसिद्ध शंख कौन-सा था?', opts: ['देवदत्त', 'पाञ्चजन्य', 'पौण्ड्र', 'अनन्तविजय'], ans: 1, exp: 'श्रीकृष्ण का शंख "पाञ्चजन्य" था, जबकि अर्जुन का शंख "देवदत्त" और युधिष्ठिर का "अनन्तविजय" था।' },
    { id: 21, cat: 'granth', q: 'महाभारत का युद्ध कुरुक्षेत्र में कितने दिनों तक चला था?', opts: ['12 दिन', '15 दिन', '18 दिन', '21 दिन'], ans: 2, exp: 'महाभारत का महायुद्ध कुल 18 दिनों तक चला था और महाभारत में पर्व भी 18 ही हैं।' },
    { id: 22, cat: 'granth', q: 'लक्ष्मण जी के मूर्छित होने पर हनुमान जी कौन-सी औषधि पर्वत सहित लाए थे?', opts: ['तुलसी', 'संजीवनी बूटी', 'अश्वगंधा', 'सोमरस'], ans: 1, exp: 'हनुमान जी हिमालय के द्रोणागिरि पर्वत से दिव्य संजीवनी बूटी लेकर आए थे।' },
    { id: 23, cat: 'granth', q: 'इनमें से कौन "सप्त चिरंजीवी" (अमर) में शामिल हैं?', opts: ['भीष्म पितामह', 'अर्जुन', 'श्री हनुमान जी', 'कर्ण'], ans: 2, exp: 'अश्वत्थामा, बलि, व्यास, हनुमान, विभीषण, कृपाचार्य और परशुराम — ये 7 चिरंजीवी हैं।' },
    { id: 24, cat: 'granth', q: 'गायत्री मंत्र किस वेद से लिया गया है?', opts: ['ऋग्वेद', 'यजुर्वेद', 'सामवेद', 'अथर्ववेद'], ans: 0, exp: 'महागायत्री मंत्र ऋग्वेद के तृतीय मंडल (3.62.10) में महर्षि विश्वामित्र द्वारा दृष्ट है।' },
    { id: 25, cat: 'granth', q: 'श्रीकृष्ण के बचपन के गुरु कौन थे जिनके आश्रम में उन्होंने 64 कलाएँ सीखीं?', opts: ['द्रोणाचार्य', 'सांदीपनि मुनि', 'वशिष्ठ मुनि', 'दुर्वासा ऋषि'], ans: 1, exp: 'उज्जैन में महर्षि सांदीपनि के आश्रम में श्रीकृष्ण, बलराम व सुदामा ने शिक्षा ग्रहण की थी।' },
    { id: 26, cat: 'granth', q: 'महाभारत के रचयिता कौन हैं और इसे लिखा (लिपिकार) किसने था?', opts: ['वाल्मीकि व नारद', 'वेदव्यास व श्री गणेश', 'तुलसीदास व हनुमान', 'वशिष्ठ व ब्रह्मा'], ans: 1, exp: 'महर्षि वेदव्यास जी ने महाभारत की रचना बोली थी और श्री गणेश जी ने उसे लिखा था।' },
    { id: 27, cat: 'granth', q: 'श्रीमद्भगवद्गीता के किस अध्याय में भगवान ने "विश्वरूप दर्शन" दिखाया था?', opts: ['अध्याय 2', 'अध्याय 7', 'अध्याय 11', 'अध्याय 15'], ans: 2, exp: 'गीता के 11वें अध्याय (विश्वरूपदर्शनयोग) में श्रीकृष्ण ने अर्जुन को विराट दिव्य रूप दिखाया।' },
    { id: 28, cat: 'granth', q: 'श्रीराम के धनुष का क्या नाम था?', opts: ['गांडीव', 'पिनाक', 'कोदण्ड', 'शार्ङ्ग'], ans: 2, exp: 'भगवान श्रीराम का धनुष "कोदण्ड" था (शिव जी का पिनाक, अर्जुन का गांडीव, विष्णु जी का शार्ङ्ग)।' },
    { id: 29, cat: 'granth', q: 'रामायण में माता सीता ने अशोक वाटिका में किस वृक्ष के नीचे निवास किया था?', opts: ['वट वृक्ष', 'अशोक (शिंशपा) वृक्ष', 'पीपल वृक्ष', 'बेल वृक्ष'], ans: 1, exp: 'माता सीता लंका की अशोक वाटिका में शिंशपा (अशोक) वृक्ष के नीचे विराजमान थीं।' },
    { id: 30, cat: 'granth', q: 'हनुमान चालीसा में कुल कितनी चौपाइयाँ हैं?', opts: ['20', '32', '40', '48'], ans: 2, exp: 'गोस्वामी तुलसीदास रचित हनुमान चालीसा में 40 चौपाइयाँ और 3 दोहे (2 प्रारंभ + 1 अंत) हैं।' },

    // --- तीर्थ, मंदिर व पुराण (15) ---
    { id: 31, cat: 'tirth', q: 'भारत में कुल कितने प्रमुख ज्योतिर्लिंग हैं?', opts: ['9', '12', '18', '24'], ans: 1, exp: 'भगवान शिव के 12 पावन ज्योतिर्लिंग द्वादश ज्योतिर्लिंग स्तोत्र में वर्णित हैं।' },
    { id: 32, cat: 'tirth', q: 'प्रथम ज्योतिर्लिंग किसे माना जाता है?', opts: ['केदारनाथ', 'काशी विश्वनाथ', 'सोमनाथ', 'महाकालेश्वर'], ans: 2, exp: 'गुजरात के सौराष्ट्र (वेरावल) में स्थित श्री सोमनाथ प्रथम ज्योतिर्लिंग हैं।' },
    { id: 33, cat: 'tirth', q: 'भारत का एकमात्र दक्षिणमुखी ज्योतिर्लिंग कौन-सा है?', opts: ['त्र्यंबकेश्वर', 'महाकालेश्वर (उज्जैन)', 'रामेश्वरम', 'ओंकारेश्वर'], ans: 1, exp: 'उज्जैन के श्री महाकालेश्वर एकमात्र दक्षिणमुखी ज्योतिर्लिंग हैं जहाँ प्रसिद्ध भस्म आरती होती है।' },
    { id: 34, cat: 'tirth', q: 'आदि शंकराचार्य द्वारा स्थापित चारों दिशाओं के "चार धाम" कौन-से हैं?', opts: ['बद्रीनाथ, द्वारका, पुरी, रामेश्वरम', 'यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ', 'काशी, प्रयाग, मथुरा, अयोध्या', 'हरिद्वार, उज्जैन, नासिक, प्रयाग'], ans: 0, exp: 'उत्तर में बद्रीनाथ, पश्चिम में द्वारका, पूर्व में जगन्नाथ पुरी और दक्षिण में रामेश्वरम मुख्य चार धाम हैं।' },
    { id: 35, cat: 'tirth', q: 'सनातन धर्म में कुल कितने प्रमुख महापुराण हैं?', opts: ['4', '12', '18', '27'], ans: 2, exp: 'महर्षि वेदव्यास द्वारा संकलित कुल 18 महापुराण हैं (जैसे श्रीमद्भागवत, शिव, विष्णु, गरुड़ पुराण)।' },
    { id: 36, cat: 'tirth', q: 'माँ सती के अंग गिरने से कुल कितने शक्तिपीठ स्थापित हुए माने जाते हैं?', opts: ['12', '24', '51', '108'], ans: 2, exp: 'शास्त्रों में कुल 51 शक्तिपीठों का वर्णन है (जैसे कामाख्या, कालीघाट, ज्वाला जी, नैना देवी)।' },
    { id: 37, cat: 'tirth', q: 'कुंभ मेला भारत के किन चार पवित्र स्थानों पर लगता है?', opts: ['प्रयागराज, हरिद्वार, उज्जैन, नासिक', 'काशी, अयोध्या, मथुरा, वृंदावन', 'द्वारका, पुरी, रामेश्वरम, बद्रीनाथ', 'गया, पुष्कर, कुरुक्षेत्र, केदारनाथ'], ans: 0, exp: 'समुद्र मंथन से अमृत की बूँदें प्रयागराज, हरिद्वार, उज्जैन और नासिक में गिरी थीं।' },
    { id: 38, cat: 'tirth', q: 'श्री खाटू श्याम जी का संबंध महाभारत के किस महावीर योद्धा से है?', opts: ['अभिमन्यु', 'घटोत्कच', 'बर्बरीक', 'नकुल'], ans: 2, exp: 'भीम के पौत्र और घटोत्कच के पुत्र वीर बर्बरीक को श्रीकृष्ण ने कलयुग में "श्याम" नाम से पूजे जाने का वरदान दिया।' },
    { id: 39, cat: 'tirth', q: 'मोक्षदायिनी "सप्त पुरी" (7 पवित्र नगरियाँ) में इनमें से कौन-सा नगर शामिल है?', opts: ['जयपुर', 'अयोध्या', 'चंडीगढ़', 'भोपाल'], ans: 1, exp: 'अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांची, अवंतिका (उज्जैन) और द्वारका — ये सप्त पुरी हैं।' },
    { id: 40, cat: 'tirth', q: 'कामाख्या देवी शक्तिपीठ किस राज्य में स्थित है?', opts: ['हिमाचल प्रदेश', 'पश्चिम बंगाल', 'असम (गुवाहाटी)', 'उत्तराखंड'], ans: 2, exp: 'नीलाचल पर्वत, गुवाहाटी (असम) में स्थित माँ कामाख्या 51 शक्तिपीठों में अत्यंत प्रमुख है।' },
    { id: 41, cat: 'tirth', q: 'श्री जगन्नाथ पुरी में प्रतिवर्ष कौन-सा विश्वप्रसिद्ध उत्सव आषाढ़ शुक्ल द्वितीया को मनाया जाता है?', opts: ['दीपोत्सव', 'रथ यात्रा', 'होला मोहल्ला', 'पोंगल'], ans: 1, exp: 'पुरी में भगवान जगन्नाथ, बलभद्र और सुभद्रा जी की भव्य रथ यात्रा निकाली जाती है।' },
    { id: 42, cat: 'tirth', q: 'ब्रह्मा जी का विश्वप्रसिद्ध प्राचीन मंदिर भारत में कहाँ स्थित है?', opts: ['पुष्कर (राजस्थान)', 'मथुरा', 'भुवनेश्वर', 'मदुरै'], ans: 0, exp: 'राजस्थान के पवित्र पुष्कर सरोवर के तट पर भगवान ब्रह्मा का सुप्रसिद्ध प्राचीन मंदिर स्थित है।' },
    { id: 43, cat: 'tirth', q: 'भगवान विष्णु के दशावतार में "कल्कि अवतार" किस युग में होना बताया गया है?', opts: ['सतयुग', 'त्रेतायुग', 'द्वापरयुग', 'कलयुग'], ans: 3, exp: 'पुराणों के अनुसार कलयुग के अंत में धर्म की पुनः स्थापना हेतु श्री कल्कि अवतार होगा।' },
    { id: 44, cat: 'tirth', q: 'तिरुपति बालाजी (श्री वेंकटेश्वर) मंदिर किस पर्वत पर स्थित है?', opts: ['हिमालय', 'तिरुमला (सप्तगिरि)', 'विंध्याचल', 'अरावली'], ans: 1, exp: 'आंध्र प्रदेश की तिरुमला (सप्तगिरि) पहाड़ियों पर भगवान श्री वेंकटेश्वर स्वामी विराजमान हैं।' },
    { id: 45, cat: 'tirth', q: 'संगीत व स्वर विद्या की उत्पत्ति किस वेद से मानी जाती है?', opts: ['ऋग्वेद', 'यजुर्वेद', 'सामवेद', 'अथर्ववेद'], ans: 2, exp: 'सामवेद को भारतीय शास्त्रीय संगीत और मंत्रोच्चार की स्वर परंपरा का मूल स्रोत माना जाता है।' }
  ];

  function safeGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function addXP(pts) {
    var x = safeGet(STORE_XP, 0) + pts;
    safeSet(STORE_XP, x);
    var el = document.getElementById('mjV13XpBadge');
    if (el) el.textContent = '✨ ' + x + ' XP';
  }

  // ---- 432Hz OM / TANPURA AMBIENT DRONE (Pure WebAudio, 0 KB Offline) ----
  var _droneCtx = null, _droneNodes = [], _droneOn = false;
  function toggleOmDrone() {
    var btn = document.getElementById('mjOmDroneBtn');
    if (_droneOn) {
      _droneNodes.forEach(function (n) { try { n.stop(); } catch (e) {} });
      _droneNodes = [];
      _droneOn = false;
      if (btn) btn.textContent = '🕉️ 432Hz ॐ ध्यान ध्वनि शुरू करें';
      return;
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      _droneCtx = _droneCtx || new AC();
      if (_droneCtx.state === 'suspended') _droneCtx.resume().catch(function () {});
      var master = _droneCtx.createGain();
      master.gain.value = 0.08;
      master.connect(_droneCtx.destination);
      [136.1, 204.15, 272.2].forEach(function (freq) {
        var osc = _droneCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(master);
        osc.start();
        _droneNodes.push(osc);
      });
      _droneOn = true;
      if (btn) btn.textContent = '⏹ ॐ ध्वनि रोकें';
    } catch (e) {}
  }

  // ---- 25-MIN POMODORO FOCUS TIMER ----
  var _fTimer = null, _fSecs = 25 * 60, _fRunning = false;
  function renderFocus() {
    var el = document.getElementById('mjFocusTime');
    if (!el) return;
    el.textContent = String(Math.floor(_fSecs / 60)).padStart(2, '0') + ':' + String(_fSecs % 60).padStart(2, '0');
  }
  function toggleFocus() {
    var btn = document.getElementById('mjFocusToggleBtn');
    if (_fRunning) {
      clearInterval(_fTimer); _fRunning = false;
      if (btn) btn.textContent = '▶ फोकस शुरू करें';
      return;
    }
    _fRunning = true;
    if (btn) btn.textContent = '⏸ रोकें';
    _fTimer = setInterval(function () {
      _fSecs--;
      if (_fSecs <= 0) {
        clearInterval(_fTimer); _fRunning = false; _fSecs = 25 * 60;
        addXP(25);
        if (typeof window.mjPlayRealGhanti === 'function') window.mjPlayRealGhanti();
        if (btn) btn.textContent = '▶ फिर शुरू करें (+25 XP मिला!)';
      }
      renderFocus();
    }, 1000);
  }

  // ---- 4-7-8 BREATHING RESET ----
  var _bTimer = null, _bOn = false;
  function toggleBreath() {
    var btn = document.getElementById('mjBreathBtn');
    var circ = document.getElementById('mjBreathCircle');
    var lbl = document.getElementById('mjBreathPhase');
    if (_bOn) {
      clearTimeout(_bTimer); _bOn = false;
      if (circ) circ.className = 'mj-breath-circle';
      if (lbl) lbl.textContent = 'तैयार';
      if (btn) btn.textContent = '▶ 4-7-8 ब्रीदिंग शुरू करें';
      return;
    }
    _bOn = true;
    if (btn) btn.textContent = '⏹ रोकें';
    function cycle() {
      if (!_bOn) return;
      circ.className = 'mj-breath-circle inhale'; lbl.textContent = 'साँस लें (4s)';
      _bTimer = setTimeout(function () {
        if (!_bOn) return;
        circ.className = 'mj-breath-circle hold'; lbl.textContent = 'रोकें (7s)';
        _bTimer = setTimeout(function () {
          if (!_bOn) return;
          circ.className = 'mj-breath-circle exhale'; lbl.textContent = 'छोड़ें (8s)';
          _bTimer = setTimeout(cycle, 8000);
        }, 7000);
      }, 4000);
    }
    cycle();
  }

  // ---- GRATITUDE & SANKALP JOURNAL ----
  function renderJournal() {
    var box = document.getElementById('mjJrnList');
    if (!box) return;
    var items = safeGet(STORE_JOURNAL, []);
    if (!items.length) {
      box.innerHTML = '<div class="mj-v13-note" style="margin-top:8px;">अभी कोई प्रविष्टि नहीं — आज 1 आभार या छोटी इच्छा लिखकर शुरू करें।</div>';
      return;
    }
    box.innerHTML = items.map(function (it, i) {
      return '<div class="mj-jrn-item' + (it.done ? ' done' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;gap:6px;"><strong>' + esc(it.dt) + '</strong><span>' + (it.done ? '✅ पूर्ण' : '⏳ सक्रिय') + '</span></div>' +
        '<div style="margin:4px 0;">' + esc(it.txt) + '</div>' +
        '<button type="button" class="mj-v13-btn alt" style="padding:4px 9px;font-size:11px;" data-ji="' + i + '">' + (it.done ? '↺ फिर सक्रिय' : '✅ पूर्ण चिह्नित करें') + '</button>' +
      '</div>';
    }).join('');
    box.querySelectorAll('button[data-ji]').forEach(function (b) {
      b.onclick = function () {
        var idx = parseInt(b.getAttribute('data-ji'), 10);
        var arr = safeGet(STORE_JOURNAL, []);
        if (arr[idx]) { arr[idx].done = !arr[idx].done; safeSet(STORE_JOURNAL, arr); if (arr[idx].done) addXP(15); }
        renderJournal();
      };
    });
  }

  // ---- 767-QUESTION NON-REPEATING RANDOMIZED SANATAN & JYOTISH QUIZ ----
  var _quizCat = 'all';
  var _lastQId = -1;

  function getQuizBank() {
    return (Array.isArray(window.MJ_QUIZ_BANK_500) && window.MJ_QUIZ_BANK_500.length >= 100)
      ? window.MJ_QUIZ_BANK_500
      : QUIZ_BANK;
  }

  function pickNextQuestion(cat) {
    var bank = getQuizBank();
    var pool = cat === 'all' ? bank : bank.filter(function (x) { return x.cat === cat; });
    if (!pool.length) pool = bank;
    var seen = safeGet(STORE_QUIZ_SEEN, []);
    var seenSet = {};
    for (var s = 0; s < seen.length; s++) seenSet[seen[s]] = true;
    var unseen = pool.filter(function (x) { return !seenSet[x.id] && x.id !== _lastQId; });
    if (!unseen.length) {
      // Reset seen for this category so user can keep playing endlessly without immediate repeat
      var poolMap = {};
      for (var p = 0; p < pool.length; p++) poolMap[pool[p].id] = true;
      seen = seen.filter(function (id) { return !poolMap[id]; });
      safeSet(STORE_QUIZ_SEEN, seen);
      unseen = pool.filter(function (x) { return x.id !== _lastQId; });
      if (!unseen.length) unseen = pool;
    }
    var picked = unseen[Math.floor(Math.random() * unseen.length)];
    _lastQId = picked.id;
    seen.push(picked.id);
    safeSet(STORE_QUIZ_SEEN, seen);
    return picked;
  }

  function renderQuiz() {
    var box = document.getElementById('mjDailyQuizBox');
    if (!box) return;
    var bank = getQuizBank();
    var stats = safeGet(STORE_QUIZ_STATS, { right: 0, total: 0, streak: 0 });
    var q = pickNextQuestion(_quizCat);
    var jyCount = bank.filter(function (x) { return x.cat === 'jyotish'; }).length;
    var grCount = bank.filter(function (x) { return x.cat === 'granth'; }).length;
    var tiCount = bank.filter(function (x) { return x.cat === 'tirth'; }).length;
    var seenAll = safeGet(STORE_QUIZ_SEEN, []);
    var catNames = {
      all: '✨ सभी (' + bank.length + ')',
      jyotish: '🪐 ज्योतिष (' + jyCount + ')',
      granth: '🏹 रामायण-गीता (' + grCount + ')',
      tirth: '🛕 तीर्थ-पुराण (' + tiCount + ')'
    };
    var catLabel = q.cat === 'jyotish' ? '🪐 ज्योतिष व पंचांग' : (q.cat === 'granth' ? '🏹 रामायण व गीता' : '🛕 तीर्थ व पुराण');

    box.innerHTML =
      '<div class="mj-quiz-stats-bar">' +
        '<span>✅ सही: <strong>' + stats.right + '/' + stats.total + '</strong></span>' +
        '<span>🔥 स्ट्रीक: <strong>' + stats.streak + '</strong></span>' +
        '<span>📚 बैंक: <strong>' + bank.length + ' प्रश्न</strong> (' + Math.min(seenAll.length, bank.length) + ' देखे)</span>' +
      '</div>' +
      '<div class="mj-quiz-cats">' +
        Object.keys(catNames).map(function (k) {
          return '<button type="button" class="mj-quiz-cat' + (_quizCat === k ? ' active' : '') + '" data-qcat="' + k + '">' + catNames[k] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="mj-quiz-qcard">' +
        '<div class="mj-quiz-qtag">' + catLabel + ' • प्रश्न #' + q.id + '</div>' +
        '<div class="mj-quiz-qtext">' + esc(q.q) + '</div>' +
        '<div class="mj-quiz-opts">' +
          q.opts.map(function (o, i) {
            var letter = ['A', 'B', 'C', 'D'][i] || String(i + 1);
            return '<button type="button" class="mj-quiz-opt" data-qi="' + i + '"><span class="mj-quiz-ol">' + letter + '</span><span>' + esc(o) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div id="mjQuizExp" class="mj-quiz-exp" style="display:none;"></div>' +
        '<div class="mj-quiz-actions">' +
          '<button type="button" class="mj-v13-btn full" id="mjQuizNextBtn">अगला नया प्रश्न ➔</button>' +
        '</div>' +
      '</div>';

    box.querySelectorAll('.mj-quiz-cat').forEach(function (cbtn) {
      cbtn.onclick = function () {
        _quizCat = cbtn.getAttribute('data-qcat') || 'all';
        renderQuiz();
      };
    });

    box.querySelector('#mjQuizNextBtn').onclick = function () {
      renderQuiz();
    };

    var answered = false;
    box.querySelectorAll('.mj-quiz-opt').forEach(function (btn) {
      btn.onclick = function () {
        if (answered) return;
        answered = true;
        var pick = parseInt(btn.getAttribute('data-qi'), 10);
        var exp = document.getElementById('mjQuizExp');
        var st = safeGet(STORE_QUIZ_STATS, { right: 0, total: 0, streak: 0 });
        st.total += 1;
        if (pick === q.ans) {
          btn.classList.add('right');
          st.right += 1;
          st.streak += 1;
          var bonus = st.streak >= 3 ? 10 : 0;
          addXP(20 + bonus);
          if (exp) {
            exp.style.display = 'block';
            exp.className = 'mj-quiz-exp ok';
            exp.innerHTML = '<strong>🎉 बिल्कुल सही! (+' + (20 + bonus) + ' XP' + (bonus ? ' • 🔥 स्ट्रीक बोनस!' : '') + ')</strong><br>' + esc(q.exp);
          }
        } else {
          btn.classList.add('wrong');
          st.streak = 0;
          var rightBtn = box.querySelector('.mj-quiz-opt[data-qi="' + q.ans + '"]');
          if (rightBtn) rightBtn.classList.add('right');
          if (exp) {
            exp.style.display = 'block';
            exp.className = 'mj-quiz-exp info';
            exp.innerHTML = '<strong>💡 सही उत्तर: ' + esc(q.opts[q.ans]) + '</strong><br>' + esc(q.exp);
          }
        }
        safeSet(STORE_QUIZ_STATS, st);
        var nextBtn = document.getElementById('mjQuizNextBtn');
        if (nextBtn) nextBtn.textContent = '✨ अगला प्रश्न खेलें ➔';
      };
    });
  }

  function requestDailyReminder() {
    if (!('Notification' in window)) {
      alert('इस ब्राउज़र में वेब नोटिफिकेशन उपलब्ध नहीं है — ऐप को होम स्क्रीन पर रखकर रोज़ खोलें।');
      return;
    }
    Notification.requestPermission().then(function (perm) {
      if (perm === 'granted') {
        try {
          new Notification('🙏 MAHAJYOTISH अलर्ट सक्रिय', { body: 'हर सुबह दर्शन, पंचांग व शुभ रंग के लिए ऐप खोलें।' });
        } catch (e) {}
      } else {
        alert('नोटिफिकेशन अनुमति बंद है। फोन की Settings से चालू कर सकते हैं।');
      }
    });
  }

  function switchV13Tab(tab) {
    var ov = document.getElementById('mjV13Overlay');
    if (!ov) return;
    ov.querySelectorAll('.mj-v13-tbtn').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-t') === tab); });
    ov.querySelectorAll('.mj-v13-pane').forEach(function (p) { p.classList.toggle('active', p.id === 'mjV13Pane_' + tab); });
    if (tab === 'quiz') renderQuiz();
  }

  function ensureOverlay() {
    var ov = document.getElementById('mjV13Overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjV13Overlay';
    ov.innerHTML =
      '<div class="mj-v13-hdr">' +
        '<button type="button" class="mj-v13-back" id="mjV13CloseBtn">← होम</button>' +
        '<div><div style="font-size:15.5px;font-weight:900;">🌟 डेली फोकस • ॐ ध्यान • डायरी • क्विज़</div><div style="font-size:11px;color:#fde68a;">767+ अनलिमिटेड प्रश्न • सनातन साधना (v16.4 PRO)</div></div>' +
      '</div>' +
      '<div class="mj-v13-tabs">' +
        '<button type="button" class="mj-v13-tbtn active" data-t="focus">🧘 ॐ ध्यान व फोकस</button>' +
        '<button type="button" class="mj-v13-tbtn" data-t="journal">📓 मन की डायरी</button>' +
        '<button type="button" class="mj-v13-tbtn" data-t="quiz">🧠 ज्ञान क्विज़ (+XP)</button>' +
      '</div>' +
      '<div class="mj-v13-body">' +
        '<div class="mj-v13-pane active" id="mjV13Pane_focus">' +
          '<div class="mj-v13-card">' +
            '<h3>🕉️ 432Hz ॐ / तानपुरा शांत ध्यान ध्वनि (ऑफलाइन)</h3>' +
            '<p class="mj-v13-note">बिना इंटरनेट व बिना किसी एक्स्ट्रा डाउनलोड के शुद्ध हार्मोनी ध्वनि — पढ़ाई, ध्यान व गहरी नींद के लिए।</p>' +
            '<button type="button" class="mj-v13-btn full" id="mjOmDroneBtn">🕉️ 432Hz ॐ ध्यान ध्वनि शुरू करें</button>' +
          '</div>' +
          '<div class="mj-v13-card">' +
            '<h3>🌬️ 4-7-8 तनाव मुक्ति व नींद ब्रीदिंग</h3>' +
            '<div class="mj-breath-wrap"><div class="mj-breath-circle" id="mjBreathCircle"><span id="mjBreathPhase">तैयार</span></div></div>' +
            '<button type="button" class="mj-v13-btn full" id="mjBreathBtn">▶ 4-7-8 ब्रीदिंग शुरू करें</button>' +
          '</div>' +
          '<div class="mj-v13-card">' +
            '<h3>⏱️ 25-मिनट डीप फोकस / Exam टाइमर</h3>' +
            '<div class="mj-focus-time" id="mjFocusTime">25:00</div>' +
            '<div class="mj-v13-grid2">' +
              '<button type="button" class="mj-v13-btn" id="mjFocusToggleBtn">▶ फोकस शुरू करें</button>' +
              '<button type="button" class="mj-v13-btn alt" id="mjFocusResetBtn">↺ रीसेट</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mj-v13-pane" id="mjV13Pane_journal">' +
          '<div class="mj-v13-card">' +
            '<h3>📓 प्राइवेट आभार व संकल्प डायरी</h3>' +
            '<p class="mj-v13-note">यह डायरी 100% आपके फ़ोन में निजी रहती है। रोज़ 1 आभार या अपना छोटा संकल्प लिखें:</p>' +
            '<textarea id="mjJrnInput" rows="3" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1.2px solid #cfa956;background:#fffaf0;font-size:13px;" placeholder="जैसे: आज मैं अपने परिवार के लिए आभारी हूँ..."></textarea>' +
            '<button type="button" class="mj-v13-btn full" id="mjJrnSaveBtn" style="margin-top:8px;">💾 सेव करें (+10 XP)</button>' +
            '<div id="mjJrnList"></div>' +
          '</div>' +
        '</div>' +
        '<div class="mj-v13-pane" id="mjV13Pane_quiz">' +
          '<div class="mj-v13-card">' +
            '<h3>🧠 सनातन व ज्योतिष ज्ञान क्विज़ (हर बार नया प्रश्न)</h3>' +
            '<div id="mjDailyQuizBox"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#mjV13CloseBtn').onclick = function () { window.mjCloseV13Daily(); };
    ov.querySelectorAll('.mj-v13-tbtn').forEach(function (b) { b.onclick = function () { switchV13Tab(b.getAttribute('data-t')); }; });
    ov.querySelector('#mjOmDroneBtn').onclick = toggleOmDrone;
    ov.querySelector('#mjBreathBtn').onclick = toggleBreath;
    ov.querySelector('#mjFocusToggleBtn').onclick = toggleFocus;
    ov.querySelector('#mjFocusResetBtn').onclick = function () {
      clearInterval(_fTimer); _fRunning = false; _fSecs = 25 * 60; renderFocus();
      ov.querySelector('#mjFocusToggleBtn').textContent = '▶ फोकस शुरू करें';
    };
    ov.querySelector('#mjJrnSaveBtn').onclick = function () {
      var ta = document.getElementById('mjJrnInput');
      var txt = (ta.value || '').trim();
      if (!txt) return;
      var arr = safeGet(STORE_JOURNAL, []);
      arr.unshift({ dt: new Date().toLocaleDateString('hi-IN'), txt: txt, done: false });
      safeSet(STORE_JOURNAL, arr.slice(0, 60));
      ta.value = '';
      addXP(10);
      renderJournal();
    };
    renderJournal();
    renderQuiz();
    renderFocus();
    return ov;
  }

  window.mjOpenV13Daily = function (tab) {
    var ov = ensureOverlay();
    ov.classList.add('open');
    if (tab) switchV13Tab(tab);
    else {
      var qPane = document.getElementById('mjV13Pane_quiz');
      if (qPane && qPane.classList.contains('active')) renderQuiz();
    }
    try { history.pushState({ mjV13Daily: true }, '', '#daily-v13'); } catch (e) {}
  };
  window.mjCloseV13Daily = function () {
    var ov = document.getElementById('mjV13Overlay');
    if (ov) ov.classList.remove('open');
  };

  function injectHomeCard() {
    if (document.getElementById('mjV13DailyCard')) return;
    var host = document.getElementById('dashboardView');
    if (!host) return;
    var g = WEEK_GUIDE[new Date().getDay()];
    var xp = safeGet(STORE_XP, 0);
    var card = document.createElement('div');
    card.id = 'mjV13DailyCard';
    card.innerHTML =
      '<div class="mj-v13-top">' +
        '<span class="mj-v13-badge">☀️ आज का डेली ब्रीफिंग • ' + g.day + '</span>' +
        '<span class="mj-v13-xp" id="mjV13XpBadge">✨ ' + xp + ' XP</span>' +
      '</div>' +
      '<div class="mj-v13-vibe">' + g.vibe + '</div>' +
      '<div class="mj-v13-meta">शुभ रंग: <strong>' + g.color + '</strong> • लकी नंबर: <strong>' + g.num + '</strong> • शुभ समय: <strong>' + g.win + '</strong><br>' + g.tip + '</div>' +
      '<div class="mj-v13-quick-row">' +
        '<button type="button" class="mj-v13-qbtn" id="mjQFocus">🧘 ॐ / फोकस</button>' +
        '<button type="button" class="mj-v13-qbtn" id="mjQJrn">📓 मन डायरी</button>' +
        '<button type="button" class="mj-v13-qbtn" id="mjQQuiz">🧠 क्विज़</button>' +
        '<button type="button" class="mj-v13-qbtn" id="mjQAlert">🔔 अलर्ट</button>' +
      '</div>';
    host.insertBefore(card, host.firstChild);
    card.querySelector('#mjQFocus').onclick = function () { window.mjOpenV13Daily('focus'); };
    card.querySelector('#mjQJrn').onclick = function () { window.mjOpenV13Daily('journal'); };
    card.querySelector('#mjQQuiz').onclick = function () { window.mjOpenV13Daily('quiz'); };
    card.querySelector('#mjQAlert').onclick = requestDailyReminder;
  }

  var _prevDockGo = window.mjDockGo;
  if (typeof _prevDockGo === 'function') {
    window.mjDockGo = function () { window.mjCloseV13Daily(); return _prevDockGo.apply(this, arguments); };
  }
  var _prevStepBack = window.mjStepBack;
  if (typeof _prevStepBack === 'function') {
    window.mjStepBack = function () {
      var ov = document.getElementById('mjV13Overlay');
      if (ov && ov.classList.contains('open')) { window.mjCloseV13Daily(); return true; }
      return _prevStepBack.apply(this, arguments);
    };
  }
  window.addEventListener('popstate', function () {
    var ov = document.getElementById('mjV13Overlay');
    if (ov && ov.classList.contains('open') && location.hash !== '#daily-v13') window.mjCloseV13Daily();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectHomeCard);
  else injectHomeCard();
  setTimeout(injectHomeCard, 1100);
})();
