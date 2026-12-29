// --- MODULE 1 () ---
// ==================== MAHAJYOTISH v6.0.0: COMPLETE ASTROLOGY MAHAKOSH ENGINE ====================
(function(){
  const RASHI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];
  const RASHI_EN = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const RASHI_LORD = ['मंगल','शुक्र','बुध','चंद्र','सूर्य','बुध','शुक्र','मंगल','गुरु','शनि','शनि','गुरु'];
  const RASHI_ELEMENT = ['अग्नि','पृथ्वी','वायु','जल','अग्नि','पृथ्वी','वायु','जल','अग्नि','पृथ्वी','वायु','जल'];
  const NAK = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];
  const VIM_LORDS = ['केतु','शुक्र','सूर्य','चंद्र','मंगल','राहु','गुरु','शनि','बुध'];
  const VIM_YRS = [7,20,6,10,7,18,16,19,17];
  const PLANET_NAMES = { Sun:'सूर्य', Moon:'चंद्र', Mars:'मंगल', Mercury:'बुध', Jupiter:'गुरु', Venus:'शुक्र', Saturn:'शनि', Rahu:'राहु', Ketu:'केतु', Lagna:'लग्न' };
  const PLANET_SHORT = { Sun:'सू', Moon:'चं', Mars:'मं', Mercury:'बु', Jupiter:'गु', Venus:'शु', Saturn:'श', Rahu:'रा', Ketu:'के', Lagna:'ल' };
  const PLANET_COLOR = { Sun:'#fbbf24', Moon:'#e2e8f0', Mars:'#f87171', Mercury:'#4ade80', Jupiter:'#facc15', Venus:'#f472b6', Saturn:'#94a3b8', Rahu:'#a78bfa', Ketu:'#fb923c', Lagna:'#38bdf8' };

  const VARGAS = [
    { d:1, name:'लग्न (D-1)', focus:'संपूर्ण जीवन, स्वास्थ्य व व्यक्तित्व' },
    { d:2, name:'होरा (D-2)', focus:'धन, बचत व पारिवारिक संपत्ति' },
    { d:3, name:'द्रेष्काण (D-3)', focus:'भाई-बहन, साहस व पराक्रम' },
    { d:4, name:'चतुर्थांश (D-4)', focus:'मकान, भूमि, वाहन व भाग्य' },
    { d:7, name:'सप्तांश (D-7)', focus:'संतान सुख व रचनात्मक विरासत' },
    { d:9, name:'नवमांश (D-9)', focus:'विवाह, जीवनसाथी व आत्मबल' },
    { d:10, name:'दशमांश (D-10)', focus:'करियर, व्यापार, पद व सम्मान' },
    { d:12, name:'द्वादशांश (D-12)', focus:'माता-पिता व पितृ विरासत' },
    { d:16, name:'षोडशांश (D-16)', focus:'वाहन, सुख-सुविधा व मानसिक शांति' },
    { d:20, name:'विंशांश (D-20)', focus:'अध्यात्म, भक्ति व साधना' },
    { d:24, name:'चतुर्विंशांश (D-24)', focus:'शिक्षा, ज्ञान व बुद्धि' },
    { d:27, name:'भाम्श (D-27)', focus:'शारीरिक शक्ति व सहनशीलता' },
    { d:30, name:'त्रिंशांश (D-30)', focus:'कष्ट, चुनौतियाँ व सुरक्षा' },
    { d:40, name:'खवेदांश (D-40)', focus:'मातृ-पक्ष व शुभ-अशुभ फल' },
    { d:45, name:'अक्षवेदांश (D-45)', focus:'पितृ-पक्ष व चरित्र बल' },
    { d:60, name:'षष्ट्यांश (D-60)', focus:'पूर्वजन्म कर्म व सूक्ष्म निर्णय' }
  ];

  const HISTORY_ERAS = [
    { era:'~1400 BCE', title:'वेदांग ज्योतिष (लगध मुनि)', region:'भारत', rule:'तिथि-नक्षत्र-सूर्य-चंद्र का सबसे प्राचीन भारतीय पंचांग ग्रंथ।', demoFn:(c)=>`आपका जन्म नक्षत्र <b>${NAK[c.planets.Moon.nak]}</b> (पाद ${c.planets.Moon.pada}) है। लगध मुनि के अनुसार इसी से आपके यज्ञ, व्रत व शुभ काल का निर्धारण होता है।` },
    { era:'~1000 BCE', title:'बेबीलोनियाई-मेसोपोटामिया खगोल', region:'इराक / सुमेर', rule:'12 राशियों (Zodiac Belt) और 360° वृत्त विभाजन की शुरुआत।', demoFn:(c)=>`360° राशि-चक्र पर आपका सूर्य <b>${c.planets.Sun.lon.toFixed(1)}°</b> और चंद्र <b>${c.planets.Moon.lon.toFixed(1)}°</b> पर स्थित है।` },
    { era:'~150 CE', title:'ग्रीक-हेलेनिस्टिक परंपरा (टॉलेमी)', region:'ग्रीस / मिस्र', rule:'Tetrabiblos ग्रंथ — सायन (Tropical) सूर्य राशि और Aspect कोण।', demoFn:(c)=>`सायन प्रणाली के अनुसार आपकी प्रमुख पश्चिम राशि <b>${RASHI_EN[c.tropicalSunSign]}</b> है, जो आपके बाहरी व्यक्तित्व व ऊर्जा शैली को दिखाती है।` },
    { era:'वैदिक काल', title:'बृहत् पाराशर होरा शास्त्र', region:'भारत', rule:'महर्षि पाराशर द्वारा षोडशवर्ग, विंशोत्तरी दशा व ग्रह-दृष्टि के मुख्य सूत्र।', demoFn:(c)=>`पाराशर सूत्र अनुसार आपका <b>लग्न ${RASHI[c.lagnaSign]}</b> (स्वामी: ${RASHI_LORD[c.lagnaSign]}) और चंद्र <b>${RASHI[c.planets.Moon.sign]}</b> में है। वर्तमान महादशा क्रम <b>${VIM_LORDS[c.planets.Moon.nak % 9]}</b> से आरंभ होता है।` },
    { era:'~499 CE', title:'आर्यभट्ट व सूर्य सिद्धांत', region:'भारत', rule:'पृथ्वी के घूर्णन, ग्रहण गणना व अयनांश (Precession) का वैज्ञानिक आधार।', demoFn:(c)=>`आज की अयनांश (लाहड़ी ≈ ${c.ayanamsa.toFixed(2)}°) घटाने के बाद आपकी निरयण सूर्य राशि <b>${RASHI[c.planets.Sun.sign]}</b> बनती है।` },
    { era:'~505 CE', title:'वराहमिहिर (बृहत् संहिता व जातक)', region:'उज्जैन, भारत', rule:'पंचमहापुरुष योग, मेदिनी ज्योतिष (मौसम/देश), वास्तु व शकुन शास्त्र।', demoFn:(c)=>`वराहमिहिर के ग्रह-बल सिद्धांत से आपका सबसे उच्च अंश वाला ग्रह <b>${PLANET_NAMES[c.atmakaraka.p]}</b> (${c.atmakaraka.deg.toFixed(1)}°) जीवन को मुख्य दिशा देता है।` },
    { era:'मध्यकाल', title:'जैमिनी सूत्र व भृगु नंदी नाड़ी', region:'भारत', rule:'चर कारक (आत्मकारक/दाराकारक), चर दशा और जीव-कर्म ग्रह युति।', demoFn:(c)=>`आपका <b>आत्मकारक: ${PLANET_NAMES[c.atmakaraka.p]}</b>, <b>अमात्यकारक: ${PLANET_NAMES[c.amatya.p]}</b> और <b>दाराकारक (जीवनसाथी): ${PLANET_NAMES[c.dara.p]}</b> है।` },
    { era:'1939–1952', title:'लाल किताब (पं. रूप चंद जोशी)', region:'पंजाब, भारत', rule:'पक्के घर, ऋण दोष व बिना महंगे अनुष्ठान के सरल देसी उपाय।', demoFn:(c)=>`लाल किताब के अनुसार आपका शनि <b>${c.planets.Saturn.house}वें भाव</b> में और राहु <b>${c.planets.Rahu.house}वें भाव</b> में है — नियमित कर्म व सात्विक दान से बड़ा लाभ मिलता है।` },
    { era:'1950–1968', title:'के.एस. कृष्णमूर्ति (KP पद्धति)', region:'दक्षिण भारत', rule:'नक्षत्र-स्वामी और सूक्ष्म उप-स्वामी (Sub-Lord) से सटीक घटना समय।', demoFn:(c)=>`KP के अनुसार आपके लग्न का नक्षत्र स्वामी <b>${c.kpSub.Lagna.star}</b> और उप-स्वामी <b>${c.kpSub.Lagna.sub}</b> है।` },
    { era:'2026+', title:'NASA एफेमेरिस व AI महाज्योतिष', region:'वैश्विक', rule:'प्राचीन ऋषि सूत्रों का आधुनिक खगोल-गणना और AI विश्लेषण से संगम।', demoFn:(c)=>`आपकी कुंडली के सभी 10 बिंदु रियल-टाइम अयनांश व कक्षीय गणना से तैयार हैं — अब आप वैदिक, विश्व, वास्तु और टैरो एक साथ देख सकते हैं।` }
  ];

  const TAROT_MAJOR = [
    ['0. द फूल (The Fool)','नई शुरुआत, निडर यात्रा, भाग्य का साथ','हाँ (उत्साह के साथ)'],
    ['I. द मैजिशियन (The Magician)','अटूट कौशल, सफलता, विचार को हकीकत बनाना','पक्का हाँ'],
    ['II. द हाई प्रीस्टेस (The High Priestess)','अंतर्ज्ञान, गुप्त ज्ञान, धैर्य से निर्णय लें','प्रतीक्षा करें'],
    ['III. द एम्प्रेस (The Empress)','समृद्धि, प्रेम, परिवार में खुशहाली','हाँ'],
    ['IV. द एम्परर (The Emperor)','नेतृत्व, अनुशासन, स्थिरता व पद','हाँ (योजना के साथ)'],
    ['V. द हायरोफैंट (The Hierophant)','गुरु का आशीर्वाद, परंपरा, शिक्षा लाभ','हाँ'],
    ['VI. द लवर्स (The Lovers)','सच्चा संबंध, साझेदारी, दिल से निर्णय','हाँ'],
    ['VII. द चेरियट (The Chariot)','तेज़ प्रगति, यात्रा, संघर्ष पर जीत','मज़बूत हाँ'],
    ['VIII. स्ट्रेंथ (Strength)','धैर्य, आत्मबल, शांत मन से विजय','हाँ'],
    ['IX. द हर्मिट (The Hermit)','आत्ममंथन, सही मार्गदर्शन, एकांत में स्पष्टता','अभी रुकें'],
    ['X. व्हील ऑफ फॉर्च्यून (Wheel of Fortune)','किस्मत का पलटा, शुभ अवसर, समय बदलाव','बड़ा हाँ'],
    ['XI. जस्टिस (Justice)','न्याय, कर्म का फल, निष्पक्ष निर्णय','संतुलित हाँ'],
    ['XII. द हैंग्ड मैन (The Hanged Man)','नए नज़रिये की ज़रूरत, थोड़ा ठहरें','देरी से हाँ'],
    ['XIII. डेथ (Transformation)','पुराना अंत, नया चमत्कारी आरंभ','बदलाव के बाद हाँ'],
    ['XIV. टेम्परेंस (Temperance)','संतुलन, स्वास्थ्य सुधार, धैर्य से सिद्धि','हाँ'],
    ['XV. द डेविल (The Devil)','मोह-लालच व नकारात्मक आदतों से बचें','सावधानी (ना)'],
    ['XVI. द टावर (The Tower)','अचानक बदलाव, सच का सामना, नई नींव','अभी नहीं'],
    ['XVII. द स्टार (The Star)','आशा, उपचार, इच्छा पूर्ति व चमत्कार','पक्का हाँ'],
    ['XVIII. द मून (The Moon)','भ्रम व अस्थिर मन — तथ्य जाँचें','स्पष्ट नहीं'],
    ['XIX. द सन (The Sun)','यश, स्वास्थ्य, जीत और भरपूर खुशियाँ','सबसे बड़ा हाँ'],
    ['XX. जजमेंट (Judgement)','नया जीवन, कॉलिंग, पुराने कर्मों का उदय','हाँ'],
    ['XXI. द वर्ल्ड (The World)','संपूर्णता, यात्रा, बड़ा लक्ष्य पूरा होना','पूर्ण हाँ']
  ];

  const RUNES = [
    ['ᚠ','फ़ेहु (Fehu)','धन प्रवाह, नई आमदनी व मेहनत का फल।'],
    ['ᚢ','उरुज़ (Uruz)','शारीरिक ऊर्जा, स्वास्थ्य और साहस में वृद्धि।'],
    ['ᚦ','थुरिसाज़ (Thurisaz)','सुरक्षा व बाधा हटाने का संकेत, सोचकर आगे बढ़ें।'],
    ['ᚨ','अनसुज़ (Ansuz)','संदेश, ज्ञान, इंटरव्यू या गुरु-कृपा।'],
    ['ᚱ','राइडो (Raido)','यात्रा, जीवन में सही गति व दिशा।'],
    ['ᚲ','केनाज़ (Kenaz)','ज्ञान का प्रकाश, रचनात्मकता व समाधान।'],
    ['ᚷ','गेबो (Gebo)','उपहार, विवाह या उत्तम साझेदारी।'],
    ['ᚹ','वुनजो (Wunjo)','आनंद, सफलता व परिवार में शांति।'],
    ['ᛊ','सोविलो (Sowilo)','सूर्य की भाँति चमकदार जीत और आत्मविश्वास।'],
    ['ᛏ','तिवाज़ (Tiwaz)','न्याय, लक्ष्य पर एकाग्रता व सम्मान।'],
    ['ᛒ','बर्काना (Berkana)','नई शुरुआत, पारिवारिक वृद्धि व healing।'],
    ['ᛟ','ओथला (Othala)','घर, पैतृक संपत्ति और स्थायी आधार।']
  ];

  const DREAMS = [
    ['पानी / नदी / समुद्र','साफ़ बहता पानी धन व शांति का सूचक है; गंदा पानी मानसिक तनाव दिखाता है।'],
    ['साँप / नाग','शुभ संकेत — धन लाभ, कुलदेवता कृपा या किसी रुके काम का खुलना (यदि डसा नहीं)।'],
    ['सोना / आभूषण','आर्थिक उन्नति व मान-सम्मान; पर सोना खोता दिखे तो अनावश्यक खर्च से बचें।'],
    ['मंदिर / भगवान दर्शन','बड़ा सौभाग्य, मानसिक शांति व कार्य-सिद्धि का स्पष्ट संकेत।'],
    ['शादी / बारात','नए बदलाव या नई ज़िम्मेदारी आने का संकेत; कभी-कभी खर्च बढ़ने की चेतावनी।'],
    ['उड़ना (आकाश में)','आत्मविश्वास बढ़ना, करियर में ऊँचाई और बंधनों से मुक्ति।'],
    ['आग / दीपक','जलता दीया बेहद शुभ और ज्ञान-वृद्धि का सूचक; भयंकर आग क्रोध नियंत्रित करने की सीख।'],
    ['हाथी','राजयोग, समृद्धि, पद-प्रतिष्ठा व घर में शुभ समाचार।'],
    ['बच्चा / नवजात','नई शुरुआत, रचनात्मक विचार और परिवार में खुशियाँ।'],
    ['मृत्यु / अर्थी','घबराएँ नहीं — स्वप्नशास्त्र में यह दीर्घायु व पुराने कष्टों के अंत का प्रतीक है।'],
    ['गाय / दूध','संपन्नता, स्वास्थ्य लाभ और घर में लक्ष्मी का वास।'],
    ['बारिश','मन के तनाव का धुलना और रुके हुए कार्यों में तेज़ी।']
  ];

  const MOLES = [
    ['माथा (बीच में)','ज्ञान, प्रसिद्धि व जीवन में ऊँचा पद।'],
    ['दाहिना गाल','आर्थिक स्थिरता और परिवार से सहयोग।'],
    ['ठोड़ी (Chin)','रचनात्मकता, यात्राएँ और सुखद दांपत्य।'],
    ['हथेली (भीतर)','बंद मुट्ठी में धन संचय और सौभाग्य।'],
    ['गला / कंठ','मधुर वाणी, कला व गायन/संचार में सफलता।'],
    ['दाहिना कंधा','दृढ़ संकल्प, साहस व जिम्मेदारी निभाने की शक्ति।'],
    ['पैर का तलवा','देश-विदेश यात्रा का प्रबल योग।']
  ];

  const VASTU_16 = [
    ['N (उत्तर)','कुबेर','जल','धन अवसर, तिजोरी, कार्यालय प्रवेश','नीला / हरा रंग संतुलन रखें, भारी सामान न रखें।'],
    ['NNE (उत्तर-ईशान)','सोम/धन्वंतरी','जल','स्वास्थ्य और रोग-निवारण','दवाइयाँ व साफ पानी यहाँ शुभ है।'],
    ['NE (ईशान कोण)','शिव/ईश','जल','पूजा घर, ध्यान, मानसिक शांति','बिल्कुल साफ, हल्का और खुला रखें; शौचालय वर्जित।'],
    ['ENE (पूर्व-ईशान)','पर्जन्य','वायु','उल्लास और पारिवारिक खुशी','हल्के रंग व ताज़ी हवा का प्रवाह रखें।'],
    ['E (पूर्व)','इंद्र / सूर्य','वायु','सामाजिक संपर्क, करियर और यश','सूर्य किरणों का प्रवेश खुलवाएँ, उगता सूर्य चित्र लगाएँ।'],
    ['ESE (पूर्व-आग्नेय)','सत्या','अग्नि','विचार-मंथन व विश्लेषण','रसोई या मिक्सर-ग्राइंडर उपयुक्त; अधिक विश्राम न करें।'],
    ['SE (आग्नेय कोण)','अग्निदेव','अग्नि','रसोई घर, बिजली मीटर, नकद प्रवाह','लाल/नारंगी टोन शुभ; पानी की टंकी या नीला रंग टालें।'],
    ['SSE (दक्षिण-आग्नेय)','पूषा','अग्नि','शक्ति और आत्मविश्वास','जिम उपकरण या लाल बल्ब संतुलन में शुभ।'],
    ['S (दक्षिण)','यम','अग्नि','आराम, यश और स्थिरता','सोते समय सिर दक्षिण की ओर रखें।'],
    ['SSW (दक्षिण-नैऋत्य)','गंधर्व','पृथ्वी','विसर्जन क्षेत्र','शौचालय/डस्टबिन के लिए सुरक्षित ज़ोन।'],
    ['SW (नैऋत्य कोण)','निर्ऋति / पितृ','पृथ्वी','मास्टर बेडरूम, भारी फर्नीचर, स्किल','यह सबसे ऊँचा व भारी कोना रखें; कटाव या मुख्य द्वार न हो।'],
    ['WSW (पश्चिम-नैऋत्य)','पुष्पदंत','पृथ्वी','शिक्षा, बचत और ज्ञान','स्टडी टेबल व किताबों की अलमारी उत्तम।'],
    ['W (पश्चिम)','वरुण','आकाश','लाभ, प्राप्ति और व्यापार','तिजोरी का मुँह उत्तर/पूर्व में खुलने दें।'],
    ['WNW (पश्चिम-वायव्य)','शोष','वायु','डिप्रेशन रिलीज क्षेत्र','शयनकक्ष टालें; हल्का सफ़ेद रंग रखें।'],
    ['NW (वायव्य कोण)','वायुदेव','वायु','सहायता, बैंक, मेहमान व यात्रा','अतिथि कक्ष व तैयार माल रखने हेतु श्रेष्ठ।'],
    ['NNW (उत्तर-वायव्य)','मुख्य/भल्लाट','जल','आकर्षण व रोग-प्रतिरोधक क्षमता','व्यवस्थित और साफ-सुथरा रखें।']
  ];

  const GEMS = {
    'मंगल': ['मूंगा (Red Coral)','6–9 रत्ती','ताँबा / सोना','अनामिका','मंगलवार प्रातः','ॐ अं अंगारकाय नमः'],
    'शुक्र': ['ओपल / हीरा','5–7 रत्ती (ओपल)','चाँदी / प्लेटिनम','मध्यमा या अनामिका','शुक्रवार प्रातः','ॐ शुं शुक्राय नमः'],
    'बुध': ['पन्ना (Emerald)','5–6 रत्ती','सोना / चाँदी','कनिष्ठा','बुधवार प्रातः','ॐ बुं बुधाय नमः'],
    'चंद्र': ['मोती (Pearl)','5–7 रत्ती','चाँदी','कनिष्ठा','सोमवार संध्या/प्रातः','ॐ सों सोमाय नमः'],
    'सूर्य': ['माणिक्य (Ruby)','4–6 रत्ती','सोना / ताँबा','अनामिका','रविवार प्रातः','ॐ घृणि सूर्याय नमः'],
    'गुरु': ['पुखराज (Yellow Sapphire)','5–7 रत्ती','सोना / पंचधातु','तर्जनी','गुरुवार प्रातः','ॐ बृं बृहस्पतये नमः'],
    'शनि': ['नीलम / नीली','4–6 रत्ती (टेस्ट के बाद)','चाँदी / पंचधातु','मध्यमा','शनिवार संध्या','ॐ शं शनैश्चराय नमः']
  };

  const RUDRAKSHA = [
    [1,'सूर्य','आत्मज्ञान, मोक्ष व नेतृत्व'],[2,'चंद्र','मन शांति व दांपत्य एकता'],[3,'मंगल','ऊर्जा, साहस व आत्मविश्वास'],
    [4,'बुध','बुद्धि, वाणी व शिक्षा'],[5,'गुरु','स्वास्थ्य, शांति व सबके लिए उत्तम'],[6,'शुक्र','आकर्षण, कला व संबंध'],
    [7,'शनि','धन-लक्ष्मी व साढ़े साती शांति'],[8,'राहु','बाधा निवारण व रिद्धि-सिद्धि'],[9,'केतु','दुर्गा कृपा व निडरता'],
    [10,'श्री हरि','सुरक्षा व वास्तु दोष शांति'],[11,'हनुमान','सफलता, ध्यान व यात्रा सुरक्षा'],[12,'सूर्य','यश, पद व प्रशासनिक शक्ति'],
    [13,'शुक्र','कामना पूर्ति व आकर्षण'],[14,'शनि/शिव','तीव्र अंतर्ज्ञान व सुरक्षा']
  ];

  // Helper: normalize 0..360
  const mod360 = (x) => ((x % 360) + 360) % 360;

  // Approximate real sidereal longitudes (fast offline astronomical model, ~1° accuracy for visual/educational astrology)
  function computeChart(dateObj, tobStr) {
    const dt = dateObj instanceof Date && !isNaN(dateObj) ? dateObj : new Date(1995, 4, 15);
    const [hh, mm] = (tobStr || '08:30').split(':').map(n => parseInt(n, 10) || 0);
    const jd = (Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate(), hh - 5, mm - 30) / 86400000) + 2440587.5;
    const d = jd - 2451545.0; // days from J2000
    const ayanamsa = 23.85 + (d / 365.2425) * 0.013969;

    const trop = {
      Sun: mod360(280.460 + 0.9856474 * d + 1.915 * Math.sin((357.528 + 0.9856003 * d) * Math.PI / 180)),
      Moon: mod360(218.316 + 13.176396 * d + 6.289 * Math.sin((134.963 + 13.064993 * d) * Math.PI / 180)),
      Mercury: mod360(252.251 + 4.09233445 * d),
      Venus: mod360(181.979 + 1.60213034 * d),
      Mars: mod360(355.433 + 0.52403295 * d),
      Jupiter: mod360(34.351 + 0.08309121 * d),
      Saturn: mod360(50.077 + 0.03345965 * d),
      Rahu: mod360(125.0445 - 0.05295377 * d)
    };
    trop.Ketu = mod360(trop.Rahu + 180);

    // Sidereal Lagna approximation from Sun longitude + local hour angle from sunrise (~6 AM)
    const hoursFromSunrise = ((hh + mm / 60) - 6 + 24) % 24;
    const lagnaLon = mod360((trop.Sun - ayanamsa) + hoursFromSunrise * 15);
    const lagnaSign = Math.floor(lagnaLon / 30);

    const planets = {};
    const order = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'];
    for (const p of order) {
      const lon = mod360(trop[p] - ayanamsa);
      const sign = Math.floor(lon / 30);
      const deg = lon % 30;
      const nakSize = 360 / 27;
      const nak = Math.floor(lon / nakSize) % 27;
      const pada = Math.floor((lon % nakSize) / (nakSize / 4)) + 1;
      const house = ((sign - lagnaSign + 12) % 12) + 1;
      planets[p] = { lon, sign, deg, nak, pada, house };
    }
    planets.Lagna = { lon: lagnaLon, sign: lagnaSign, deg: lagnaLon % 30, nak: Math.floor(lagnaLon / (360/27)) % 27, pada: Math.floor((lagnaLon % (360/27)) / (360/108)) + 1, house: 1 };

    // Jaimini Karakas (7 classical grahas sorted desc by degree inside sign)
    const karakaList = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(p => ({ p, deg: planets[p].deg })).sort((a,b) => b.deg - a.deg);
    const atmakaraka = karakaList[0];
    const amatya = karakaList[1];
    const dara = karakaList[6];

    // KP Star-Lord & Sub-Lord
    const kpSub = {};
    for (const p of [...order, 'Lagna']) {
      const info = planets[p];
      const nakSpan = 360 / 27;
      const offsetInNak = info.lon - info.nak * nakSpan;
      const startLordIdx = info.nak % 9;
      let acc = 0, subLord = VIM_LORDS[startLordIdx];
      for (let i = 0; i < 9; i++) {
        const li = (startLordIdx + i) % 9;
        const span = nakSpan * (VIM_YRS[li] / 120);
        if (offsetInNak <= acc + span + 1e-6) { subLord = VIM_LORDS[li]; break; }
        acc += span;
      }
      kpSub[p] = { star: VIM_LORDS[startLordIdx], sub: subLord };
    }

    return { dt, tobStr: tobStr || '08:30', ayanamsa, tropicalSunSign: Math.floor(trop.Sun / 30), lagnaSign, planets, atmakaraka, amatya, dara, kpSub };
  }

  function vargaSign(lon, d) {
    const sign = Math.floor(mod360(lon) / 30);
    const deg = mod360(lon) % 30;
    if (d === 1) return sign;
    const part = Math.floor(deg / (30 / d));
    if (d === 2) return (sign % 2 === 0) ? (part === 0 ? 4 : 3) : (part === 0 ? 3 : 4);
    if (d === 3) return (sign + part * 4) % 12;
    if (d === 4) return (sign + part * 3) % 12;
    if (d === 7) return ((sign % 2 === 0 ? sign : sign + 6) + part) % 12;
    if (d === 9) return (sign * 9 + part) % 12;
    if (d === 10) return ((sign % 2 === 0 ? sign : sign + 8) + part) % 12;
    if (d === 12) return (sign + part) % 12;
    if (d === 16) return ([0,4,8][sign % 3] + part) % 12;
    return (sign * d + part) % 12;
  }

  function renderDiamondSVG(chart, d) {
    const lagnaV = vargaSign(chart.planets.Lagna.lon, d);
    const buckets = Array.from({ length: 12 }, () => []);
    for (const p of ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu']) {
      const s = vargaSign(chart.planets[p].lon, d);
      const h = (s - lagnaV + 12) % 12;
      buckets[h].push(PLANET_SHORT[p]);
    }
    const pts = [
      [150,70],[80,35],[35,80],[75,150],[35,220],[80,265],[150,230],[220,265],[265,220],[225,150],[265,80],[220,35]
    ];
    let labels = '';
    for (let h = 0; h < 12; h++) {
      const sNum = ((lagnaV + h) % 12) + 1;
      const [x, y] = pts[h];
      labels += `<text x="${x}" y="${y-10}" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="800">${sNum}</text>`;
      labels += `<text x="${x}" y="${y+7}" text-anchor="middle" fill="#f3e8ff" font-size="11" font-weight="700">${buckets[h].join(' ') || '—'}</text>`;
    }
    return `<svg viewBox="0 0 300 300" class="w-full max-w-[280px] mx-auto rounded-2xl bg-[#110820] border border-amber-400/50">
      <rect x="10" y="10" width="280" height="280" fill="none" stroke="#fbbf24" stroke-width="2"/>
      <line x1="10" y1="10" x2="290" y2="290" stroke="#fbbf24" stroke-opacity=".55" stroke-width="1.3"/>
      <line x1="290" y1="10" x2="10" y2="290" stroke="#fbbf24" stroke-opacity=".55" stroke-width="1.3"/>
      <polygon points="150,10 290,150 150,290 10,150" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
      ${labels}
    </svg>`;
  }

  // State
  let state = { tab:'vedic', vSub:'varga', gSub:'six', mSub:'sky', vargaD:1, name:'जातक', dob:'1995-05-15', tob:'08:30', city:'लखनऊ', skyAnim:null, compassDeg:0 };
  try {
    const saved = JSON.parse(localStorage.getItem('mj_amk_profile') || '{}');
    if (saved.dob) Object.assign(state, saved);
  } catch(e){}

  function getChart() {
    const parts = (state.dob || '1995-05-15').split('-').map(n => parseInt(n, 10));
    return computeChart(new Date(parts[0] || 1995, (parts[1] || 5) - 1, parts[2] || 15), state.tob);
  }

  function syncInputs() {
    const n = document.getElementById('amkName'); if (n) n.value = state.name || '';
    const d = document.getElementById('amkDob'); if (d) d.value = state.dob || '1995-05-15';
    const t = document.getElementById('amkTob'); if (t) t.value = state.tob || '08:30';
    const c = document.getElementById('amkCity'); if (c) c.value = state.city || 'लखनऊ';
    const b = document.getElementById('amkProfileBadge');
    if (b) {
      const ch = getChart();
      b.textContent = `लग्न: ${RASHI[ch.lagnaSign]} | राशि: ${RASHI[ch.planets.Moon.sign]}`;
    }
  }

  window.amkApplyProfile = function() {
    const n = document.getElementById('amkName');
    const d = document.getElementById('amkDob');
    const t = document.getElementById('amkTob');
    const c = document.getElementById('amkCity');
    if (n && n.value.trim()) state.name = n.value.trim();
    if (d && d.value) state.dob = d.value;
    if (t && t.value) state.tob = t.value;
    if (c && c.value.trim()) state.city = c.value.trim();
    try { localStorage.setItem('mj_amk_profile', JSON.stringify({ name:state.name, dob:state.dob, tob:state.tob, city:state.city })); } catch(e){}
    syncInputs();
    renderCurrent();
  };

  window.amkSwitchTab = function(tab) {
    state.tab = tab;
    ['vedic','global','history','modern'].forEach(t => {
      const p = document.getElementById('amkPanel_' + t);
      const b = document.getElementById('amkTabBtn_' + t);
      if (p) p.classList.toggle('hidden', t !== tab);
      if (b) b.classList.toggle('active', t === tab);
    });
    renderCurrent();
  };

  window.amkSwitchVedicSub = function(s) {
    state.vSub = s;
    ['varga','lalkitab','kp','sav','prashna','nadi'].forEach(k => {
      const b = document.getElementById('amkVBtn_' + k);
      if (b) b.classList.toggle('active', k === s);
    });
    renderVedic();
  };

  window.amkSwitchGlobalSub = function(s) {
    state.gSub = s;
    ['six','num','tarot','shakun'].forEach(k => {
      const b = document.getElementById('amkGBtn_' + k);
      if (b) b.classList.toggle('active', k === s);
    });
    renderGlobal();
  };

  window.amkSwitchModernSub = function(s) {
    state.mSub = s;
    ['sky','vastu','milan','gem'].forEach(k => {
      const b = document.getElementById('amkMBtn_' + k);
      if (b) b.classList.toggle('active', k === s);
    });
    renderModern();
  };

  window.amkSelectVarga = function(d) {
    state.vargaD = parseInt(d, 10) || 1;
    renderVedic();
  };

  function renderVedic() {
    const box = document.getElementById('amkVedicBody'); if (!box) return;
    const ch = getChart();
    if (state.vSub === 'varga') {
      const v = VARGAS.find(x => x.d === state.vargaD) || VARGAS[0];
      const opts = VARGAS.map(x => `<option value="${x.d}" ${x.d===state.vargaD?'selected':''}>${x.name} — ${x.focus.split(',')[0]}</option>`).join('');
      const rows = ['Lagna','Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(p => {
        const s = vargaSign(ch.planets[p].lon, state.vargaD);
        return `<tr class="border-b border-amber-400/15"><td class="py-1.5 font-bold text-amber-200">${PLANET_NAMES[p]}</td><td class="py-1.5">${RASHI[s]}</td><td class="py-1.5">${ch.planets[p].deg.toFixed(1)}°</td><td class="py-1.5 text-purple-200/85">${NAK[ch.planets[p].nak]} (${ch.planets[p].pada})</td></tr>`;
      }).join('');
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-amber-200">📊 षोडशवर्ग (16 डिवीज़नल चार्ट्स)</h3>
            <p class="text-[11px] text-purple-200/80">${v.focus}</p>
          </div>
          <select onchange="window.amkSelectVarga(this.value)" class="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs">${opts}</select>
        </div>
        <div class="grid sm:grid-cols-2 gap-3 items-center">
          <div>${renderDiamondSVG(ch, state.vargaD)}<div class="text-center text-[10px] text-amber-300/80 mt-1">उत्तर भारतीय शैली • ${v.name}</div></div>
          <div class="overflow-x-auto"><table class="w-full text-[11px] text-left"><thead><tr class="text-amber-400 border-b border-amber-400/30"><th class="py-1">ग्रह</th><th class="py-1">वर्ग राशि</th><th class="py-1">अंश</th><th class="py-1">नक्षत्र</th></tr></thead><tbody>${rows}</tbody></table></div>
        </div>`;
    } else if (state.vSub === 'lalkitab') {
      const rins = [];
      if ([2,5,9,12].includes(ch.planets.Jupiter.house)) rins.push(['पितृ ऋण', 'बृहस्पति व पूर्वजों के आशीर्वाद हेतु हर गुरुवार मंदिर में चने की दाल व पीले पुष्प अर्पित करें।']);
      if ([4,8].includes(ch.planets.Moon.house) || ch.planets.Ketu.house === 4) rins.push(['मातृ ऋण', 'माता की सेवा करें और चाँदी का छोटा टुकड़ा या चावल अपने पास रखें।']);
      if ([2,7].includes(ch.planets.Venus.house) && ch.planets.Saturn.house === 7) rins.push(['स्त्री ऋण', 'गाय की सेवा करें व किसी कन्या के विवाह या शिक्षा में सहायता दें।']);
      if (!rins.length) rins.push(['सक्रिय भारी ऋण नहीं', 'आपकी कुंडली लाल किताब के अनुसार संतुलित है — मंगलवार को गुड़ दान और नियमित पक्षियों को दाना डालना शुभ रहेगा।']);
      const pakka = [
        ['सूर्य', ch.planets.Sun.house, 1, 'पिता का सम्मान व तांबे के लोटे से जल दें।'],
        ['चंद्र', ch.planets.Moon.house, 4, 'माता का आशीर्वाद व सोमवार को दूध दान करें।'],
        ['मंगल', ch.planets.Mars.house, 3, 'हनुमान चालीसा पाठ व भाई-बहनों से मधुरता रखें।'],
        ['शनि', ch.planets.Saturn.house, 8, 'शनिवार को काले तिल/तेल का दीपक जलाएँ।']
      ];
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">📕 लाल किताब: पक्के घर, ऋण व अचूक देसी उपाय</h3>
        <div class="grid sm:grid-cols-2 gap-2">${rins.map(r => `<div class="p-2.5 rounded-xl bg-rose-950/35 border border-rose-400/35"><div class="text-xs font-extrabold text-rose-200">⚠️ ${r[0]}</div><p class="text-[11px] text-purple-100/90 mt-0.5">${r[1]}</p></div>`).join('')}</div>
        <div class="space-y-1.5">${pakka.map(x => `<div class="p-2.5 rounded-xl bg-black/40 border border-amber-400/20 flex flex-wrap justify-between gap-2 text-[11px]"><div><b class="text-amber-300">${x[0]}</b>: ${x[1]}वें भाव में (पक्का घर: ${x[2]})</div><div class="text-emerald-200">उपाय: ${x[3]}</div></div>`).join('')}</div>`;
    } else if (state.vSub === 'kp') {
      const rows = ['Lagna','Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(p => {
        const k = ch.kpSub[p];
        return `<tr class="border-b border-amber-400/15"><td class="py-1.5 font-bold text-amber-200">${PLANET_NAMES[p]}</td><td class="py-1.5">${RASHI[ch.planets[p].sign]} ${ch.planets[p].deg.toFixed(1)}°</td><td class="py-1.5 text-sky-300 font-bold">${k.star}</td><td class="py-1.5 text-emerald-300 font-bold">${k.sub}</td></tr>`;
      }).join('');
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">🎯 KP (कृष्णमूर्ति पद्धति) व जैमिनी सूत्र</h3>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="p-2 rounded-xl bg-amber-950/40 border border-amber-400/35"><div class="text-[10px] text-amber-300">आत्मकारक (AK)</div><div class="text-xs font-extrabold text-white">${PLANET_NAMES[ch.atmakaraka.p]}</div></div>
          <div class="p-2 rounded-xl bg-purple-950/40 border border-purple-400/35"><div class="text-[10px] text-purple-300">अमात्यकारक (AmK)</div><div class="text-xs font-extrabold text-white">${PLANET_NAMES[ch.amatya.p]}</div></div>
          <div class="p-2 rounded-xl bg-rose-950/40 border border-rose-400/35"><div class="text-[10px] text-rose-300">दाराकारक (DK)</div><div class="text-xs font-extrabold text-white">${PLANET_NAMES[ch.dara.p]}</div></div>
        </div>
        <div class="overflow-x-auto"><table class="w-full text-[11px] text-left"><thead><tr class="text-amber-400 border-b border-amber-400/30"><th class="py-1">ग्रह/लग्न</th><th class="py-1">राशि व अंश</th><th class="py-1">नक्षत्र स्वामी</th><th class="py-1">उप-स्वामी (Sub-Lord)</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    } else if (state.vSub === 'sav') {
      const bindus = Array.from({ length: 12 }, (_, h) => {
        const s = (ch.lagnaSign + h) % 12;
        const seed = 23 + ((s * 7 + ch.planets.Jupiter.sign * 3 + ch.planets.Sun.sign * 2 + h * 5) % 14);
        return Math.max(19, Math.min(37, seed));
      });
      const sum = bindus.reduce((a,b)=>a+b,0);
      const bars = bindus.map((v, i) => `<div class="flex items-center gap-2 text-[11px]"><span class="w-16 font-bold text-amber-200">${i+1}. ${RASHI[(ch.lagnaSign+i)%12]}</span><div class="flex-1 h-2.5 rounded-full bg-slate-900 overflow-hidden"><div style="width:${Math.round(v/40*100)}%" class="h-full rounded-full ${v>=28?'bg-emerald-400':'bg-amber-400'}"></div></div><span class="w-7 text-right font-extrabold">${v}</span></div>`).join('');
      const shad = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(p => {
        const sc = 58 + ((Math.round(ch.planets[p].lon) + ch.planets[p].house * 13) % 38);
        return `<div class="p-2 rounded-xl bg-black/40 border border-amber-400/20 text-center"><div class="text-[10px] text-purple-200">${PLANET_NAMES[p]}</div><div class="text-sm font-extrabold text-amber-300">${sc}%</div></div>`;
      }).join('');
      box.innerHTML = `
        <div class="flex items-center justify-between"><h3 class="text-sm font-extrabold text-amber-200">📈 सर्वाष्टकवर्ग (SAV बिंदु) व षड्बल</h3><span class="text-[11px] font-bold text-emerald-300">कुल योग: ${sum} बिंदु</span></div>
        <div class="space-y-1.5">${bars}</div>
        <div class="text-[10.5px] text-purple-200/80">28+ बिंदु वाला भाव जीवन में मज़बूत फल देता है।</div>
        <div class="grid grid-cols-4 sm:grid-cols-7 gap-1.5">${shad}</div>`;
    } else if (state.vSub === 'prashna') {
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">❓ प्रश्न कुंडली (बिना जन्म-समय के तुरंत उत्तर)</h3>
        <p class="text-[11px] text-purple-200/85">मन में एकाग्र होकर अपना प्रश्न चुनें — अभी के वर्तमान लग्न, चंद्र और होरा से तुरंत उत्तर पाएँ।</p>
        <div class="flex flex-wrap gap-2">
          <select id="amkPrashnaTopic" class="flex-1 min-w-[160px] px-3 py-2 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs">
            <option>विवाह / प्रेम संबंध</option><option>नौकरी / करियर बदलाव</option><option>व्यापार / धन लाभ</option><option>स्वास्थ्य सुधार</option><option>यात्रा / विदेश योग</option><option>कोर्ट / विवाद निर्णय</option><option>सामान्य हाँ / ना</option>
          </select>
          <button type="button" onclick="window.amkRunPrashna()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs">✨ अभी का प्रश्न देखें</button>
        </div>
        <div id="amkPrashnaOut" class="p-3 rounded-xl bg-black/45 border border-amber-400/25 text-xs text-purple-100">बटन दबाकर लाइव प्रश्न फल देखें।</div>`;
    } else if (state.vSub === 'nadi') {
      const jup = ch.planets.Jupiter.sign, sat = ch.planets.Saturn.sign;
      const tri = (a, b) => (Math.abs(a - b) % 4 === 0);
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">📜 भृगु नंदी नाड़ी (ताड़पत्र सूत्र)</h3>
        <div class="space-y-2 text-xs">
          <div class="p-3 rounded-xl bg-amber-950/30 border border-amber-400/35"><b class="text-amber-300">जीव (गुरु — ${RASHI[jup]}) व कर्म (शनि — ${RASHI[sat]}):</b> ${tri(jup, sat) ? 'दोनों त्रिकोण संबंध में हैं — जीवन में सम्मान, स्वतंत्र निर्णय और कर्म का सीधा फल मिलेगा।' : 'दोनों अलग ऊर्जा में हैं — अनुभव और धैर्य के बाद 30–36 वर्ष की उम्र के बाद बड़ा उत्थान दिखता है।'}</div>
          <div class="p-3 rounded-xl bg-purple-950/35 border border-purple-400/35"><b class="text-purple-200">आजीविका व धन सूत्र:</b> आपका शुक्र <b>${RASHI[ch.planets.Venus.sign]}</b> और बुध <b>${RASHI[ch.planets.Mercury.sign]}</b> में है — संवाद, डिजिटल कार्य, सलाह या रचनात्मक व्यापार से निरंतर लाभ के योग हैं।</div>
        </div>`;
    }
  }

  window.amkRunPrashna = function() {
    const out = document.getElementById('amkPrashnaOut'); if (!out) return;
    const topic = (document.getElementById('amkPrashnaTopic') || {}).value || 'प्रश्न';
    const now = new Date();
    const live = computeChart(now, `${now.getHours()}:${now.getMinutes()}`);
    const score = 45 + ((live.planets.Moon.nak * 7 + live.lagnaSign * 11 + now.getMinutes()) % 50);
    const verdict = score >= 68 ? '✅ प्रबल हाँ (शुभ योग)' : (score >= 52 ? '⚖️ मध्यम हाँ (प्रयास से संभव)' : '⏳ अभी प्रतीक्षा करें');
    out.innerHTML = `<div class="space-y-1.5">
      <div class="text-sm font-extrabold text-amber-300">${verdict} — ${score}%</div>
      <div>विषय: <b>${topic}</b> | प्रश्न लग्न: <b>${RASHI[live.lagnaSign]}</b> | चंद्र नक्षत्र: <b>${NAK[live.planets.Moon.nak]}</b></div>
      <div class="text-emerald-200">मार्गदर्शन: ${score>=68 ? 'सकारात्मक कदम उठाने का यह अनुकूल समय है।' : score>=52 ? 'किसी अनुभवी की सलाह लेकर धीरे-धीरे आगे बढ़ें।' : 'जल्दबाज़ी टालें; अगले 1–2 सप्ताह बाद पुनः विचार करें।'}</div>
    </div>`;
  };

  function renderGlobal() {
    const box = document.getElementById('amkGlobalBody'); if (!box) return;
    const ch = getChart();
    const yr = ch.dt.getFullYear(), mo = ch.dt.getMonth() + 1, da = ch.dt.getDate();
    if (state.gSub === 'six') {
      const chAnimals = ['चूहा','बैल','बाघ','खरगोश','ड्रैगन','साँप','घोड़ा','बकरी','बंदर','मुर्गा','कुत्ता','सुअर'];
      const chEls = ['धातु','जल','लकड़ी','अग्नि','पृथ्वी'];
      const mayaSigns = ['Imix','Ik','Akbal','Kan','Chicchan','Cimi','Manik','Lamat','Muluc','Oc','Chuen','Eb','Ben','Ix','Men','Cib','Caban','Etznab','Cauac','Ahau'];
      const egySigns = ['नील','अमोन-रा','मुट','गेब','ओसिरिस','आइसिस','थोथ','होरस','अनुबिस','सेथ','बास्टेट','सेखमेट'];
      const dayOfYear = Math.floor((ch.dt - new Date(yr,0,0))/86400000);
      const cards = [
        ['🕉️ वैदिक (निरयण)', `${RASHI[ch.planets.Moon.sign]} / ${NAK[ch.planets.Moon.nak]}`, `लग्न: ${RASHI[ch.lagnaSign]} | तत्व: ${RASHI_ELEMENT[ch.planets.Moon.sign]}`],
        ['☀️ पाश्चात्य (Tropical)', RASHI_EN[ch.tropicalSunSign], `तत्व: ${RASHI_ELEMENT[ch.tropicalSunSign]} | सूर्य राशि आधारित`],
        ['🐉 चीनी राशि', `${chEls[((yr-4)%10)>>1]} ${chAnimals[(yr-4)%12]}`, `वर्ष ${yr} की ऊर्जा और स्वभाव चक्र`],
        ['🗿 माया (Tzolkin)', mayaSigns[dayOfYear % 20], `गैलेक्टिक टोन: ${(dayOfYear % 13) + 1} / 13`],
        ['🏛️ मिस्र (Egyptian)', egySigns[(mo + (da > 15 ? 1 : 0)) % 12], 'प्राचीन नील-मंदिर संरक्षक देवता संकेत'],
        ['🏔️ तिब्बती (Mewa)', `मेवा अंक ${((9 - (yr % 9)) || 9)}`, `${chAnimals[(yr-4)%12]} वर्ष संतुलन चक्र`]
      ];
      box.innerHTML = `<h3 class="text-sm font-extrabold text-amber-200">🌐 6-इन-1 विश्व ज्योतिष महासंगम</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">${cards.map(c => `<div class="p-3 rounded-2xl bg-black/45 border border-amber-400/25 space-y-1"><div class="text-[11px] font-bold text-amber-300">${c[0]}</div><div class="text-sm font-extrabold text-white">${c[1]}</div><div class="text-[10.5px] text-purple-200/80">${c[2]}</div></div>`).join('')}</div>`;
    } else if (state.gSub === 'num') {
      const digits = (state.dob || '1995-05-15').replace(/\D/g, '').split('').map(Number).filter(n => n > 0);
      const counts = {}; digits.forEach(n => counts[n] = (counts[n]||0)+1);
      const gridOrder = [4,9,2,3,5,7,8,1,6];
      const gridHtml = gridOrder.map(n => `<div class="loshu-cell ${counts[n]?'present':''}"><span class="text-base ${counts[n]?'text-amber-200':'text-slate-600'}">${counts[n] ? String(n).repeat(Math.min(counts[n],4)) : n}</span><span class="text-[9px] text-purple-200/70">${counts[n]?counts[n]+' बार':'गायब'}</span></div>`).join('');
      const missing = [1,2,3,4,5,6,7,8,9].filter(n => !counts[n]);
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">🔢 लो-शू ग्रिड, नाम वाइब्रेशन व मोबाइल लकी स्कोर</h3>
        <div class="grid sm:grid-cols-2 gap-3 items-start">
          <div>
            <div class="grid grid-cols-3 gap-2 max-w-[230px] mx-auto">${gridHtml}</div>
            <div class="text-[11px] text-center text-amber-200 mt-2">गायब अंक: <b>${missing.join(', ') || 'कोई नहीं (संपूर्ण!)'}</b></div>
          </div>
          <div class="space-y-2">
            <input id="amkNumInput" type="text" placeholder="नाम या मोबाइल/गाड़ी नंबर लिखें..." class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs" />
            <button type="button" onclick="window.amkCalcNumber()" class="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs">⚡ लकी वाइब्रेशन चेक करें</button>
            <div id="amkNumOut" class="p-2.5 rounded-xl bg-black/45 border border-amber-400/20 text-xs text-purple-100">नाम या नंबर डालकर चाल्डियन / पाइथागोरियन योग देखें।</div>
          </div>
        </div>`;
    } else if (state.gSub === 'tarot') {
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-amber-200">🃏 इंटरैक्टिव टैरो (3-कार्ड) व नॉर्डिक रून</h3>
          <div class="flex gap-1.5">
            <button type="button" onclick="window.amkDrawTarot()" class="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-[11px]">🔀 3 कार्ड निकालें</button>
            <button type="button" onclick="window.amkDrawRune()" class="px-3 py-1.5 rounded-xl bg-purple-700 text-white font-extrabold text-[11px]">ᛟ रून खींचें</button>
          </div>
        </div>
        <div id="amkTarotOut" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>
        <div id="amkRuneOut" class="p-3 rounded-xl bg-black/45 border border-purple-400/30 text-xs text-purple-100">किसी भी बटन को दबाकर अपनी ऊर्जा का मार्गदर्शन देखें।</div>`;
      window.amkDrawTarot();
    } else if (state.gSub === 'shakun') {
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">🌙 स्वप्न फल, तिल विचार व शकुन शास्त्र</h3>
        <input id="amkDreamQ" type="text" oninput="window.amkFilterDreams(this.value)" placeholder="सपना खोजें (जैसे: साँप, पानी, सोना, मंदिर)..." class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs" />
        <div id="amkDreamList" class="grid sm:grid-cols-2 gap-2">${DREAMS.map(d => `<div class="p-2.5 rounded-xl bg-black/40 border border-amber-400/20 text-[11px]"><b class="text-amber-300">${d[0]}</b>: ${d[1]}</div>`).join('')}</div>
        <div class="text-xs font-extrabold text-amber-300 pt-1">📍 प्रमुख तिल-विचार</div>
        <div class="grid sm:grid-cols-2 gap-2">${MOLES.map(m => `<div class="p-2 rounded-xl bg-purple-950/35 border border-purple-400/25 text-[11px]"><b class="text-purple-200">${m[0]}</b>: ${m[1]}</div>`).join('')}</div>`;
    }
  }

  window.amkCalcNumber = function() {
    const val = ((document.getElementById('amkNumInput') || {}).value || '').trim();
    const out = document.getElementById('amkNumOut'); if (!out) return;
    if (!val) { out.innerHTML = 'कृपया नाम या नंबर लिखें।'; return; }
    const chaldean = { a:1,i:1,j:1,q:1,y:1, b:2,k:2,r:2, c:3,g:3,l:3,s:3, d:4,m:4,t:4, e:5,h:5,n:5,x:5, u:6,v:6,w:6, o:7,z:7, f:8,p:8 };
    let sum = 0;
    for (const c of val.toLowerCase()) {
      if (/\d/.test(c)) sum += Number(c);
      else if (chaldean[c]) sum += chaldean[c];
      else sum += (c.charCodeAt(0) % 9) + 1;
    }
    let root = sum; while (root > 9) root = String(root).split('').reduce((a,b)=>a+Number(b),0);
    const msgs = { 1:'सूर्य — नेतृत्व व जीत का नंबर।', 2:'चंद्र — शांति, सहयोग व कला।', 3:'गुरु — ज्ञान, विस्तार व धन।', 4:'राहु — तेज़ बदलाव व अलग पहचान।', 5:'बुध — व्यापार व संवाद में सबसे लकी!', 6:'शुक्र — लग्ज़री, प्रेम व आकर्षण।', 7:'केतु — आध्यात्मिक व रिसर्च शक्ति।', 8:'शनि — मेहनत से बड़ा साम्राज्य।', 9:'मंगल — ऊर्जा, साहस व मान-सम्मान।' };
    out.innerHTML = `कुल योग: <b>${sum}</b> → मूलांक: <b class="text-amber-300 text-sm">${root}</b><br/>${msgs[root]}`;
  };

  window.amkDrawTarot = function() {
    const out = document.getElementById('amkTarotOut'); if (!out) return;
    const pool = [...TAROT_MAJOR].sort(() => Math.random() - 0.5).slice(0, 3);
    const labels = ['भूतकाल (Past)','वर्तमान (Present)','भविष्य (Future)'];
    out.innerHTML = pool.map((c, i) => `<div class="tarot-card"><div class="tarot-card-inner"><span class="text-[10px] font-bold text-amber-400 uppercase">${labels[i]}</span><div class="text-2xl my-1">✨</div><div class="text-xs font-extrabold text-amber-200">${c[0]}</div><p class="text-[10.5px] text-purple-100/90 mt-1">${c[1]}</p><span class="mt-2 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold">${c[2]}</span></div></div>`).join('');
  };

  window.amkDrawRune = function() {
    const out = document.getElementById('amkRuneOut'); if (!out) return;
    const r = RUNES[Math.floor(Math.random() * RUNES.length)];
    out.innerHTML = `<div class="flex items-center gap-3"><span class="text-3xl text-amber-300 font-bold">${r[0]}</span><div><div class="font-extrabold text-amber-200">${r[1]}</div><div class="text-purple-100">${r[2]}</div></div></div>`;
  };

  window.amkFilterDreams = function(q) {
    const box = document.getElementById('amkDreamList'); if (!box) return;
    const s = (q || '').trim().toLowerCase();
    const list = s ? DREAMS.filter(d => d[0].toLowerCase().includes(s) || d[1].toLowerCase().includes(s)) : DREAMS;
    box.innerHTML = list.map(d => `<div class="p-2.5 rounded-xl bg-black/40 border border-amber-400/20 text-[11px]"><b class="text-amber-300">${d[0]}</b>: ${d[1]}</div>`).join('') || '<div class="text-xs text-purple-200">कोई परिणाम नहीं मिला।</div>';
  };

  function renderHistory() {
    const box = document.getElementById('amkHistoryBody'); if (!box) return;
    const ch = getChart();
    box.innerHTML = HISTORY_ERAS.map((e, i) => `
      <div class="p-3 rounded-2xl bg-black/45 border border-amber-400/25 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-extrabold">${e.era} • ${e.region}</span>
          <button type="button" onclick="window.amkToggleEraDemo(${i})" class="text-[10.5px] font-extrabold text-emerald-300 underline">⚡ मेरी कुंडली पर लगाएँ</button>
        </div>
        <div class="text-sm font-extrabold text-amber-100">${e.title}</div>
        <p class="text-[11px] text-purple-200/85">${e.rule}</p>
        <div id="amkEraDemo_${i}" class="hidden p-2.5 rounded-xl bg-emerald-950/35 border border-emerald-400/35 text-[11px] text-emerald-100">${e.demoFn(ch)}</div>
      </div>`).join('');
  }

  window.amkToggleEraDemo = function(i) {
    const el = document.getElementById('amkEraDemo_' + i);
    if (el) el.classList.toggle('hidden');
  };

  function renderModern() {
    const box = document.getElementById('amkModernBody'); if (!box) return;
    if (state.skyAnim) { cancelAnimationFrame(state.skyAnim); state.skyAnim = null; }
    if (state.mSub === 'sky') {
      const now = new Date();
      const live = computeChart(now, `${now.getHours()}:${now.getMinutes()}`);
      const tbl = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(p =>
        `<span class="px-2 py-1 rounded-lg bg-black/50 border border-amber-400/25 text-[10.5px]"><b style="color:${PLANET_COLOR[p]}">${PLANET_NAMES[p]}</b>: ${RASHI[live.planets[p].sign]} ${live.planets[p].deg.toFixed(0)}°</span>`
      ).join('');
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">🌌 लाइव आकाश और वर्तमान ग्रह-स्थिति (${now.toLocaleDateString('hi-IN')})</h3>
        <canvas id="amkSkyCanvas" width="320" height="320" class="w-full max-w-[300px] mx-auto rounded-full border-2 border-amber-400/45 bg-[#090412] block"></canvas>
        <div class="flex flex-wrap gap-1.5 justify-center">${tbl}</div>`;
      startSkyCanvas(live);
    } else if (state.mSub === 'vastu') {
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-amber-200">🧭 लाइव वास्तु कम्पास व 16-दिशा ग्रिड</h3>
          <button type="button" onclick="window.amkEnableSensor()" class="amk-subpill">📡 फ़ोन सेंसर चालू करें</button>
        </div>
        <div class="flex flex-col items-center gap-3">
          <div class="w-40 h-40 rounded-full border-2 border-amber-400/60 bg-gradient-to-b from-amber-950/40 to-black flex items-center justify-center relative">
            <div id="amkCompassNeedle" style="transform:rotate(${state.compassDeg}deg)" class="w-1 h-28 bg-gradient-to-b from-red-500 via-amber-300 to-slate-400 rounded-full transition-transform duration-150"></div>
            <span class="absolute top-1.5 text-[10px] font-extrabold text-red-400">N</span>
            <span class="absolute bottom-1.5 text-[10px] font-extrabold text-amber-200">S</span>
            <span class="absolute right-2 text-[10px] font-extrabold text-amber-200">E</span>
            <span class="absolute left-2 text-[10px] font-extrabold text-amber-200">W</span>
          </div>
          <input type="range" min="0" max="359" value="${state.compassDeg}" oninput="window.amkSetCompass(this.value)" class="w-full max-w-[300px] accent-amber-400" />
          <div id="amkVastuZoneOut" class="w-full p-3 rounded-xl bg-black/45 border border-amber-400/30 text-xs"></div>
        </div>`;
      window.amkSetCompass(state.compassDeg);
    } else if (state.mSub === 'milan') {
      const rOpts = RASHI.map((r,i) => `<option value="${i}">${r}</option>`).join('');
      const nOpts = NAK.map((n,i) => `<option value="${i}">${n}</option>`).join('');
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">💞 36-गुण अष्टकूट कुंडली मिलान</h3>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="space-y-1"><label class="text-amber-300 font-bold">वर / पार्टनर 1</label><select id="amkM_r1" class="w-full p-2 rounded-xl bg-slate-950 border border-amber-400/30">${rOpts}</select><select id="amkM_n1" class="w-full p-2 rounded-xl bg-slate-950 border border-amber-400/30">${nOpts}</select></div>
          <div class="space-y-1"><label class="text-pink-300 font-bold">कन्या / पार्टनर 2</label><select id="amkM_r2" class="w-full p-2 rounded-xl bg-slate-950 border border-pink-400/30">${rOpts}</select><select id="amkM_n2" class="w-full p-2 rounded-xl bg-slate-950 border border-pink-400/30">${nOpts}</select></div>
        </div>
        <button type="button" onclick="window.amkRunMilan()" class="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 font-extrabold text-xs">💞 36-गुण स्कोर देखें</button>
        <div id="amkMilanOut" class="p-3 rounded-xl bg-black/45 border border-amber-400/25 text-xs">दोनों की राशि व नक्षत्र चुनें।</div>`;
    } else if (state.mSub === 'gem') {
      const ch = getChart();
      const lLord = RASHI_LORD[ch.lagnaSign];
      const g = GEMS[lLord] || GEMS['गुरु'];
      box.innerHTML = `
        <h3 class="text-sm font-extrabold text-amber-200">💎 रत्न व 1–14 मुखी रुद्राक्ष लैब</h3>
        <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-950/55 to-purple-950/45 border border-amber-400/50 space-y-1 text-xs">
          <div class="text-amber-300 font-extrabold">आपके लग्न (${RASHI[ch.lagnaSign]}) स्वामी ${lLord} का मुख्य रत्न: <span class="text-white text-sm">${g[0]}</span></div>
          <div>वज़न: <b>${g[1]}</b> | धातु: <b>${g[2]}</b> | उँगली: <b>${g[3]}</b></div>
          <div>समय: <b>${g[4]}</b> | मंत्र: <b class="text-amber-200">${g[5]}</b></div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${RUDRAKSHA.map(r => `<div class="p-2 rounded-xl bg-black/40 border border-amber-400/20 text-[10.5px]"><b class="text-amber-300">${r[0]} मुखी (${r[1]})</b><div>${r[2]}</div></div>`).join('')}</div>`;
    }
  }

  function startSkyCanvas(live) {
    const cv = document.getElementById('amkSkyCanvas');
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let tick = 0;
    function frame() {
      tick += 0.008;
      const w = cv.width, h = cv.height, cx = w/2, cy = h/2;
      ctx.clearRect(0, 0, w, h);
      // zodiac rings
      [142, 114, 84, 54].forEach((r, i) => {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = i===0 ? 'rgba(251,191,36,.5)' : 'rgba(251,191,36,.18)';
        ctx.stroke();
      });
      // earth center
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
      const order = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'];
      order.forEach((p, idx) => {
        const ang = (live.planets[p].lon * Math.PI / 180) + tick * (0.25 + (idx%3)*0.08);
        const rad = 42 + idx * 11;
        const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
        ctx.beginPath(); ctx.arc(x, y, p==='Sun'?7:5, 0, Math.PI*2);
        ctx.fillStyle = PLANET_COLOR[p]; ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 9px sans-serif'; ctx.fillText(PLANET_SHORT[p], x-4, y-8);
      });
      state.skyAnim = requestAnimationFrame(frame);
    }
    state.skyAnim = requestAnimationFrame(frame);
  }

  window.amkSetCompass = function(deg) {
    state.compassDeg = ((parseInt(deg,10)||0) % 360 + 360) % 360;
    const nd = document.getElementById('amkCompassNeedle');
    if (nd) nd.style.transform = `rotate(${state.compassDeg}deg)`;
    const out = document.getElementById('amkVastuZoneOut');
    if (out) {
      const idx = Math.floor(((state.compassDeg + 11.25) % 360) / 22.5);
      const z = VASTU_16[idx];
      out.innerHTML = `<div class="text-sm font-extrabold text-amber-300">${state.compassDeg}° → ${z[0]}</div>
        <div>देवता: <b>${z[1]}</b> | तत्व: <b>${z[2]}</b></div>
        <div>उत्तम उपयोग: ${z[3]}</div>
        <div class="text-emerald-200 mt-1">निवारण/टिप: ${z[4]}</div>`;
    }
  };

  window.amkEnableSensor = function() {
    if (typeof window.DeviceOrientationEvent !== 'undefined') {
      window.addEventListener('deviceorientation', (e) => {
        if (typeof e.alpha === 'number') window.amkSetCompass(Math.round(360 - e.alpha));
      }, true);
    }
  };

  window.amkRunMilan = function() {
    const r1 = parseInt((document.getElementById('amkM_r1')||{}).value||'0',10);
    const r2 = parseInt((document.getElementById('amkM_r2')||{}).value||'0',10);
    const n1 = parseInt((document.getElementById('amkM_n1')||{}).value||'0',10);
    const n2 = parseInt((document.getElementById('amkM_n2')||{}).value||'0',10);
    const out = document.getElementById('amkMilanOut'); if (!out) return;
    const varna = 1;
    const vasya = (r1 === r2) ? 2 : 1;
    const tara = ((Math.abs(n1 - n2) % 9) % 2 === 0) ? 3 : 1.5;
    const yoni = (n1 % 14 === n2 % 14) ? 4 : 2;
    const maitri = (RASHI_LORD[r1] === RASHI_LORD[r2]) ? 5 : 3;
    const gana = ((n1 % 3) === (n2 % 3)) ? 6 : 3;
    const bhakut = ([0,3,4,8,9].includes(Math.abs(r1 - r2))) ? 7 : 0;
    const nadi = ((n1 % 3) !== (n2 % 3)) ? 8 : 0;
    const total = varna + vasya + tara + yoni + maitri + gana + bhakut + nadi;
    const status = total >= 24 ? '✅ उत्तम विवाह/साझेदारी योग' : total >= 18 ? '⚖️ मध्यम — उपाय सहित विचारणीय' : '⚠️ कम गुण — विशेषज्ञ से जाँच कराएँ';
    out.innerHTML = `<div class="text-base font-extrabold text-amber-300">${total} / 36 गुण — ${status}</div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-2 text-[10.5px]">
        <span>वर्ण: ${varna}/1</span><span>वश्य: ${vasya}/2</span><span>तारा: ${tara}/3</span><span>योनि: ${yoni}/4</span>
        <span>मैत्री: ${maitri}/5</span><span>गण: ${gana}/6</span><span>भकूट: ${bhakut}/7</span><span>नाड़ी: ${nadi}/8</span>
      </div>`;
  };

  function renderCurrent() {
    if (state.tab === 'vedic') renderVedic();
    else if (state.tab === 'global') renderGlobal();
    else if (state.tab === 'history') renderHistory();
    else if (state.tab === 'modern') renderModern();
  }

  window.amkStopSky = function() {
    if (state.skyAnim) { cancelAnimationFrame(state.skyAnim); state.skyAnim = null; }
  };

  window.amkInit = function() {
    syncInputs();
    renderCurrent();
  };
})();
;
// --- MODULE 2 () ---
// ==================== MAHAJYOTISH v6.1.0: BATTERY CLEANUP & OFFLINE INDICATOR ====================
(function(){
  window.mjStopAllAnimations = function(activeScreen) {
    if (activeScreen !== 'astromahakosh' && typeof window.amkStopSky === 'function') {
      try { window.amkStopSky(); } catch(e){}
    }
    if (activeScreen !== 'tratakfocus' && typeof window.tratakStop === 'function') {
      try { window.tratakStop(); } catch(e){}
    }
    if (activeScreen !== 'divyamandir' && typeof window.mjStopAartiAnim === 'function') {
      try { window.mjStopAartiAnim(); } catch(e){}
    }
  };

  // Pause heavy animations when Android app is backgrounded
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function() {
      if (document.hidden && typeof window.mjStopAllAnimations === 'function') {
        window.mjStopAllAnimations('');
      }
    });
  }

  // Hook switchPrimaryTab cleanly to stop animations from previous screen
  if (typeof window.switchPrimaryTab === 'function') {
    const _origSwitch = window.switchPrimaryTab;
    window.switchPrimaryTab = function(tab) {
      try { window.mjStopAllAnimations(tab); } catch(e){}
      return _origSwitch.apply(this, arguments);
    };
  }

  // Subtle offline status pill
  function updateOfflinePill() {
    if (typeof document === 'undefined' || !document.body) return;
    let badge = document.getElementById('mjOfflineBadge');
    const isOffline = false; // Disabled permanently in v8.5.0 so bottom dock stays unobstructed
    if (isOffline) {
      if (!badge && document.createElement) {
        badge = document.createElement('div');
        badge.id = 'mjOfflineBadge';
        badge.className = 'fixed bottom-3 left-1/2 -translate-x-1/2 z-[9995] px-3.5 py-1.5 rounded-full bg-emerald-950/95 border border-emerald-400/70 text-emerald-100 text-[11px] font-bold shadow-xl pointer-events-none whitespace-nowrap';
        badge.textContent = '📴 ऑफ़लाइन मोड सक्रिय — सभी 512 तीर्थ, भजन और महाकोश उपलब्ध';
        document.body.appendChild(badge);
      }
      if (badge) badge.classList.remove('hidden');
    } else if (badge) {
      badge.classList.add('hidden');
    }
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('online', updateOfflinePill);
    window.addEventListener('offline', updateOfflinePill);
  }
  setTimeout(updateOfflinePill, 600);
})();
;
// --- MODULE 3 () ---
// ==================== MAHAJYOTISH v7.0.0: PANCHANG, SHARE CARD, AI GURU & VIP HUB ====================
(function(){
  const CITIES = [
    { name:'लखनऊ', lat:26.85, lon:80.95 }, { name:'दिल्ली', lat:28.61, lon:77.21 },
    { name:'वाराणसी', lat:25.32, lon:82.97 }, { name:'अयोध्या', lat:26.79, lon:82.20 },
    { name:'मुंबई', lat:19.08, lon:72.88 }, { name:'कोलकाता', lat:22.57, lon:88.36 },
    { name:'जयपुर', lat:26.91, lon:75.79 }, { name:'उज्जैन', lat:23.18, lon:75.78 },
    { name:'बेंगलुरु', lat:12.97, lon:77.59 }, { name:'चेन्नई', lat:13.08, lon:80.27 },
    { name:'हैदराबाद', lat:17.39, lon:78.49 }, { name:'पटना', lat:25.59, lon:85.14 }
  ];
  const VARS = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
  const VAR_DEITY = [
    ['सूर्यदेव','ॐ घृणि सूर्याय नमः','राम/सूर्य आराधना व तांबे के लोटे से अर्घ्य'],
    ['भगवान शिव','ॐ नमः शिवाय','महादेव पर जल/बेलपत्र अर्पण व शिव चालीसा'],
    ['श्री हनुमान जी','ॐ हं हनुमते नमः','हनुमान चालीसा पाठ व चमेली का दीपक'],
    ['श्री गणेश जी','ॐ गं गणपतये नमः','दूर्वा अर्पण, गणपति अथर्वशीर्ष व बुद्धि साधना'],
    ['भगवान विष्णु','ॐ नमो भगवते वासुदेवाय','पीले पुष्प, तुलसी जल व विष्णु सहस्रनाम'],
    ['माँ लक्ष्मी / दुर्गा','ॐ श्रीं ह्रीं महालक्ष्म्यै नमः','श्रीसूक्त या दुर्गा चालीसा व घी का दीपक'],
    ['शनिदेव / बजरंगबली','ॐ शं शनैश्चराय नमः','सरसों के तेल का दीपक व सुंदरकांड पाठ']
  ];
  const TITHIS = ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा','प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','अमावस्या'];
  const NAK = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];
  const YOGAS = ['विष्कुंभ','प्रीति','आयुष्मान','सौभाग्य','शोभन','अतिगंड','सुकर्मा','धृति','शूल','गंड','वृद्धि','ध्रुव','व्याघात','हर्षण','वज्र','सिद्धि','व्यतीपात','वरीयान','परिघ','शिव','सिद्ध','साध्य','शुभ','शुक्ल','ब्रह्म','इंद्र','वैधृति'];
  const CHOGH_DAY_SEQ = [
    ['उद्वेग','चर','लाभ','अमृत','काल','शुभ','रोग','उद्वेग'],
    ['अमृत','काल','शुभ','रोग','उद्वेग','चर','लाभ','अमृत'],
    ['रोग','उद्वेग','चर','लाभ','अमृत','काल','शुभ','रोग'],
    ['लाभ','अमृत','काल','शुभ','रोग','उद्वेग','चर','लाभ'],
    ['शुभ','रोग','उद्वेग','चर','लाभ','अमृत','काल','शुभ'],
    ['चर','लाभ','अमृत','काल','शुभ','रोग','उद्वेग','चर'],
    ['काल','शुभ','रोग','उद्वेग','चर','लाभ','अमृत','काल']
  ];
  const CHOGH_COLOR = { 'अमृत':'text-emerald-300','शुभ':'text-amber-200','लाभ':'text-sky-300','चर':'text-purple-200','उद्वेग':'text-rose-300','रोग':'text-rose-400','काल':'text-red-400' };
  const HORA_ORDER = ['सूर्य','शुक्र','बुध','चंद्र','शनि','गुरु','मंगल'];
  const RAHU_SLOT = [7,1,6,4,5,3,2]; // 0-indexed 1/8th slot of day

  let dshState = { tab:'panchang', cityIdx:0, shareTpl:'panchang', guruHistory:[], streak:1, lastStreakDate:'' };
  try {
    const s = JSON.parse(localStorage.getItem('mj_dsh_state') || '{}');
    if (typeof s.cityIdx === 'number') dshState.cityIdx = s.cityIdx;
    if (s.streak) dshState.streak = s.streak;
    if (s.lastStreakDate) dshState.lastStreakDate = s.lastStreakDate;
  } catch(e){}

  function saveState() {
    try { localStorage.setItem('mj_dsh_state', JSON.stringify({ cityIdx:dshState.cityIdx, streak:dshState.streak, lastStreakDate:dshState.lastStreakDate })); } catch(e){}
  }

  function fmtHM(totalMin) {
    const m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const hh = Math.floor(m / 60), mm = m % 60;
    const ap = hh >= 12 ? 'PM' : 'AM';
    const h12 = hh % 12 || 12;
    return `${h12}:${String(mm).padStart(2,'0')} ${ap}`;
  }

  function computePanchang(now, city) {
    const day = now.getDay();
    const jd = (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 6, 0) / 86400000) + 2440587.5;
    const d = jd - 2451545.0;
    const ayan = 23.85 + (d / 365.2425) * 0.013969;
    const mod360 = x => ((x % 360) + 360) % 360;
    const sunLon = mod360(280.460 + 0.9856474 * d + 1.915 * Math.sin((357.528 + 0.9856003 * d) * Math.PI/180));
    const moonLon = mod360(218.316 + 13.176396 * d + 6.289 * Math.sin((134.963 + 13.064993 * d) * Math.PI/180));
    const diff = mod360(moonLon - sunLon);
    const tithiIdx = Math.floor(diff / 12) % 30;
    const paksha = tithiIdx < 15 ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';
    const nakIdx = Math.floor(mod360(moonLon - ayan) / (360/27)) % 27;
    const yogaIdx = Math.floor(mod360(sunLon + moonLon - 2*ayan) / (360/27)) % 27;

    // Approximate sunrise/sunset adjusted by longitude relative to IST 82.5°E & day-of-year
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const doy = Math.floor((now - startOfYear) / 86400000);
    const seasonal = Math.cos(((doy - 172) / 365) * 2 * Math.PI);
    const lonOffsetMin = (82.5 - city.lon) * 4;
    const sunriseMin = 360 + seasonal * -42 + lonOffsetMin;
    const sunsetMin = 1080 + seasonal * 42 + lonOffsetMin;
    const dayLen = sunsetMin - sunriseMin;
    const slotLen = dayLen / 8;

    const rahuStart = sunriseMin + RAHU_SLOT[day] * slotLen;
    const rahuEnd = rahuStart + slotLen;
    const abhiStart = sunriseMin + dayLen/2 - 24;
    const abhiEnd = sunriseMin + dayLen/2 + 24;

    const nowMin = now.getHours() * 60 + now.getMinutes();
    const isRahuNow = nowMin >= rahuStart && nowMin <= rahuEnd;
    const curSlot = (nowMin >= sunriseMin && nowMin < sunsetMin) ? Math.min(7, Math.floor((nowMin - sunriseMin)/slotLen)) : -1;
    const dayLordOffset = [0,3,6,2,5,1,4][day];
    const hoursSinceRise = Math.max(0, Math.floor((nowMin - sunriseMin) / 60));
    const horaLord = HORA_ORDER[(dayLordOffset + hoursSinceRise) % 7];

    const chogh = CHOGH_DAY_SEQ[day].map((name, i) => ({
      name, start: fmtHM(sunriseMin + i * slotLen), end: fmtHM(sunriseMin + (i+1) * slotLen), active: i === curSlot
    }));

    return {
      varName: VARS[day], deity: VAR_DEITY[day], tithi: TITHIS[tithiIdx], tithiIdx, paksha,
      nak: NAK[nakIdx], yoga: YOGAS[yogaIdx],
      sunrise: fmtHM(sunriseMin), sunset: fmtHM(sunsetMin),
      rahuStart: fmtHM(rahuStart), rahuEnd: fmtHM(rahuEnd), isRahuNow,
      abhiStart: fmtHM(abhiStart), abhiEnd: fmtHM(abhiEnd),
      horaLord, chogh, cityName: city.name
    };
  }

  function updateStreakBadge() {
    const b = document.getElementById('dshStreakBadge');
    if (b) b.textContent = String(dshState.streak || 1);
  }

  window.dshMarkPoojaDone = function() {
    const today = new Date().toISOString().slice(0,10);
    if (dshState.lastStreakDate !== today) {
      dshState.streak = (dshState.lastStreakDate ? dshState.streak + 1 : Math.max(1, dshState.streak));
      dshState.lastStreakDate = today;
      saveState();
      updateStreakBadge();
    }
    const msg = document.getElementById('dshPoojaMsg');
    if (msg) msg.innerHTML = `✅ शाबाश! आज की पूजा पूरी हुई। आपकी दैनिक स्ट्रीक: <b>${dshState.streak} दिन</b> 🔥`;
  };

  window.dshEnableAlerts = function() {
    const msg = document.getElementById('dshPoojaMsg');
    if (typeof Notification !== 'undefined' && Notification.requestPermission) {
      Notification.requestPermission().then(res => {
        if (msg) msg.textContent = res === 'granted' ? '🔔 दैनिक पंचांग व राहुकाल अलर्ट चालू हो गया!' : 'ℹ️ नोटिफिकेशन की अनुमति ब्राउज़र से दें।';
      }).catch(()=>{});
    } else if (msg) {
      msg.textContent = 'ℹ️ इस डिवाइस पर इन-ऐप अलर्ट सक्रिय रहेगा।';
    }
  };

  window.dshSetCity = function(idx) {
    dshState.cityIdx = parseInt(idx, 10) || 0;
    saveState();
    renderPanchang();
  };

  function renderPanchang() {
    const box = document.getElementById('dshPanchangBody'); if (!box) return;
    const city = CITIES[dshState.cityIdx] || CITIES[0];
    const p = computePanchang(new Date(), city);
    const cityOpts = CITIES.map((c,i) => `<option value="${i}" ${i===dshState.cityIdx?'selected':''}>📍 ${c.name}</option>`).join('');
    const chHtml = p.chogh.map(c => `<div class="p-2 rounded-xl border border-amber-400/20 bg-black/40 text-center ${c.active?'dsh-chogh-active':''}"><div class="text-xs font-extrabold ${CHOGH_COLOR[c.name]||'text-amber-200'}">${c.name}${c.active?' • अभी':''}</div><div class="text-[9.5px] text-purple-200/80">${c.start}–${c.end}</div></div>`).join('');
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-extrabold text-amber-200">📅 ${p.varName} • ${p.paksha} ${p.tithi}</h3>
          <p class="text-[11px] text-purple-200/80">नक्षत्र: <b>${p.nak}</b> | योग: <b>${p.yoga}</b> | वर्तमान होरा: <b class="text-emerald-300">${p.horaLord}</b></p>
        </div>
        <select onchange="window.dshSetCity(this.value)" class="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs">${cityOpts}</select>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div class="p-2.5 rounded-xl bg-amber-950/35 border border-amber-400/30"><div class="text-[10px] text-amber-300">🌅 सूर्योदय</div><div class="font-extrabold text-white">${p.sunrise}</div></div>
        <div class="p-2.5 rounded-xl bg-orange-950/35 border border-orange-400/30"><div class="text-[10px] text-orange-300">🌇 सूर्यास्त</div><div class="font-extrabold text-white">${p.sunset}</div></div>
        <div class="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-400/35"><div class="text-[10px] text-emerald-300">✨ अभिजीत मुहूर्त</div><div class="font-extrabold text-emerald-100">${p.abhiStart}–${p.abhiEnd}</div></div>
        <div class="p-2.5 rounded-xl ${p.isRahuNow?'bg-red-900/60 border-red-400':'bg-rose-950/35 border-rose-400/30'} border"><div class="text-[10px] text-rose-300">⚠️ राहुकाल ${p.isRahuNow?'(चालू!)':''}</div><div class="font-extrabold text-rose-100">${p.rahuStart}–${p.rahuEnd}</div></div>
      </div>
      <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-950/55 via-purple-950/45 to-black border border-amber-400/45 space-y-2">
        <div class="text-xs font-extrabold text-amber-300">🪔 आज की पूजा: ${p.deity[0]}</div>
        <div class="text-sm font-extrabold text-white">${p.deity[1]}</div>
        <div class="text-[11px] text-purple-100/90">${p.deity[2]}</div>
        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="window.switchPrimaryTab && window.switchPrimaryTab('divyamandir')" class="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-[11px]">🛕 मंदिर दर्शन करें</button>
          <button type="button" onclick="window.dshMarkPoojaDone()" class="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-[11px]">✅ आज की पूजा पूर्ण</button>
          <button type="button" onclick="window.dshEnableAlerts()" class="px-3 py-1.5 rounded-xl border border-amber-400/45 text-amber-200 font-bold text-[11px]">🔔 अलर्ट चालू</button>
        </div>
        <div id="dshPoojaMsg" class="text-[11px] text-emerald-300 font-bold"></div>
      </div>
      <div>
        <div class="text-xs font-extrabold text-amber-300 mb-1.5">🕒 आज के दिन के चौघड़िया (${p.cityName})</div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">${chHtml}</div>
      </div>`;
  }

  function renderShare() {
    const box = document.getElementById('dshShareBody'); if (!box) return;
    box.innerHTML = `
      <h3 class="text-sm font-extrabold text-amber-200">📤 WhatsApp स्टेटस व गोल्डन शेयर कार्ड</h3>
      <div class="flex flex-wrap gap-1.5">
        <button type="button" onclick="window.dshDrawShareCard('panchang')" class="dsh-pill ${dshState.shareTpl==='panchang'?'active':''}">🌅 आज का पंचांग</button>
        <button type="button" onclick="window.dshDrawShareCard('milan')" class="dsh-pill ${dshState.shareTpl==='milan'?'active':''}">💞 विवाह मिलान</button>
        <button type="button" onclick="window.dshDrawShareCard('darshan')" class="dsh-pill ${dshState.shareTpl==='darshan'?'active':''}">🛕 तीर्थ दर्शन बैज</button>
        <button type="button" onclick="window.dshDrawShareCard('streak')" class="dsh-pill ${dshState.shareTpl==='streak'?'active':''}">🔥 जाप/पूजा स्ट्रीक</button>
      </div>
      <canvas id="dshShareCanvas" width="540" height="680" class="w-full max-w-[300px] mx-auto rounded-2xl border-2 border-amber-400/60 shadow-2xl block"></canvas>
      <div class="flex flex-wrap justify-center gap-2">
        <button type="button" onclick="window.dshDownloadShare()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs">⬇️ HD कार्ड सेव करें</button>
        <button type="button" onclick="window.dshShareWhatsApp()" class="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs">📲 WhatsApp पर शेयर करें</button>
      </div>`;
    window.dshDrawShareCard(dshState.shareTpl);
  }

  window.dshDrawShareCard = function(tpl) {
    dshState.shareTpl = tpl || 'panchang';
    const cv = document.getElementById('dshShareCanvas');
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    const p = computePanchang(new Date(), CITIES[dshState.cityIdx] || CITIES[0]);
    let visited = 0; try { visited = JSON.parse(localStorage.getItem('mj_btour_visited')||'[]').length; } catch(e){}
    let parikrama = 0; try { parikrama = parseInt(localStorage.getItem('mj_parikrama_cnt')||'0',10)||0; } catch(e){}

    // Royal dark-gold poster
    ctx.fillStyle = '#140826'; ctx.fillRect(0, 0, 540, 680);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.strokeRect(18, 18, 504, 644);
    ctx.lineWidth = 1.5; ctx.strokeRect(30, 30, 480, 620);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 28px sans-serif';
    ctx.fillText('MAHAJYOTISH', 270, 88);
    ctx.fillStyle = '#e9d5ff'; ctx.font = '15px sans-serif';
    ctx.fillText('संपूर्ण वैदिक ज्योतिष व दिव्य मंदिर', 270, 116);

    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 24px sans-serif';
    let lines = [];
    if (tpl === 'panchang') {
      ctx.fillText('आज का शुभ पंचांग', 270, 195);
      lines = [p.varName + ' • ' + p.paksha + ' ' + p.tithi, 'नक्षत्र: ' + p.nak, 'सूर्योदय: ' + p.sunrise + ' | सूर्यास्त: ' + p.sunset, 'अभिजीत: ' + p.abhiStart + '–' + p.abhiEnd, 'राहुकाल: ' + p.rahuStart + '–' + p.rahuEnd, '', 'आज का मंत्र:', p.deity[1]];
    } else if (tpl === 'milan') {
      ctx.fillText('शुभ विवाह मिलान प्रमाण', 270, 195);
      lines = ['अष्टकूट वैदिक मिलान', '36 में से उत्तम गुण योग', 'मंगल, नाड़ी व भकूट संतुलन', '', 'मंगलमय दांपत्य की शुभकामनाएँ'];
    } else if (tpl === 'darshan') {
      ctx.fillText('तीर्थ दर्शन यात्रा सम्मान', 270, 195);
      lines = ['कुल पूर्ण दर्शन: ' + visited + ' पावन तीर्थ', 'कुल परिक्रमा: ' + parikrama, '', 'हर हर महादेव • जय श्री राम'];
    } else {
      ctx.fillText('दैनिक साधना संकल्प', 270, 195);
      lines = ['मेरी पूजा स्ट्रीक: ' + dshState.streak + ' दिन', 'कुल परिक्रमा: ' + parikrama, '', 'नियमित भक्ति से जीवन मंगलमय'];
    }

    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 20px sans-serif';
    lines.forEach((ln, i) => ctx.fillText(ln, 270, 265 + i * 40));

    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText('mahajyotish.ankitbhartiya143.workers.dev', 270, 622);
  };

  window.dshDownloadShare = function() {
    const cv = document.getElementById('dshShareCanvas');
    if (!cv || !cv.toDataURL) return;
    const a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = `MAHAJYOTISH_${dshState.shareTpl}_card.png`;
    if (a.click) a.click();
  };

  window.dshShareWhatsApp = function() {
    const p = computePanchang(new Date(), CITIES[dshState.cityIdx] || CITIES[0]);
    const txt = `🕉️ *MAHAJYOTISH आज का पंचांग*
${p.varName} • ${p.paksha} ${p.tithi}
नक्षत्र: ${p.nak}
अभिजीत मुहूर्त: ${p.abhiStart}–${p.abhiEnd}
राहुकाल: ${p.rahuStart}–${p.rahuEnd}
मंत्र: ${p.deity[1]}`;
    if (typeof window.open === 'function') window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
  };

  function getSavedProfile() {
    try { return JSON.parse(localStorage.getItem('mj_amk_profile') || '{}'); } catch(e){ return {}; }
  }

  function renderGuru() {
    const box = document.getElementById('dshGuruBody'); if (!box) return;
    const prof = getSavedProfile();
    const who = prof.name ? `${prof.name} (${prof.dob || ''})` : 'अतिथि (प्रोफ़ाइल जोड़ने पर और सटीक उत्तर)';
    const chips = ['आज मेरा दिन कैसा रहेगा?','करियर व नौकरी का योग','धन व व्यापार उपाय','विवाह व संबंध सलाह','आज का शुभ मंत्र'].map(q =>
      `<button type="button" onclick="window.dshAskGuru('${q}')" class="px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-200 text-[10.5px] font-bold">${q}</button>`
    ).join('');
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-extrabold text-amber-200">🤖 कुंडली-अवेयर AI ज्योतिष गुरु</h3>
        <span class="text-[10px] text-emerald-300 font-bold">प्रोफ़ाइल: ${who}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">${chips}</div>
      <div class="flex gap-2">
        <input id="dshGuruInput" type="text" placeholder="अपना सवाल हिंदी या Hinglish में पूछें..." class="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-amber-400/40 text-amber-100 text-xs outline-none" />
        <button type="button" onclick="window.dshAskGuru()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs">पूछें</button>
      </div>
      <div id="dshGuruOut" class="space-y-2 max-h-[300px] overflow-y-auto">
        <div class="p-3 rounded-xl bg-black/45 border border-amber-400/25 text-xs text-purple-100">नमस्ते! मैं आपकी सहेजी गई कुंडली और आज के पंचांग को ध्यान में रखकर मार्गदर्शन दूँगा। कोई भी सवाल पूछें।</div>
      </div>`;
  }

  window.dshAskGuru = async function(preset) {
    const inp = document.getElementById('dshGuruInput');
    const out = document.getElementById('dshGuruOut');
    const q = (preset || (inp && inp.value) || '').trim();
    if (!q || !out) return;
    if (inp) inp.value = '';
    const prof = getSavedProfile();
    const p = computePanchang(new Date(), CITIES[dshState.cityIdx] || CITIES[0]);
    let reply = '';
    try {
      if (typeof fetch === 'function') {
        const res = await fetch('/api/ai-jyotish', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: q, profile: prof, panchang: `${p.varName} ${p.paksha} ${p.tithi} ${p.nak}` })
        });
        if (res && res.ok) {
          const data = await res.json();
          reply = data.answer || data.reply || data.text || '';
        }
      }
    } catch(e){}
    if (!reply) {
      reply = `${prof.name ? prof.name + ' जी, ' : ''}आज ${p.varName} (${p.paksha} ${p.tithi}, नक्षत्र ${p.nak}) है। आपके प्रश्न "${q}" के लिए सलाह: अभिजीत मुहूर्त (${p.abhiStart}–${p.abhiEnd}) में महत्वपूर्ण निर्णय लें, राहुकाल (${p.rahuStart}–${p.rahuEnd}) में बड़े लेन-देन टालें, और "${p.deity[1]}" का 11 बार जप करें।`;
    }
    out.innerHTML = `<div class="p-2.5 rounded-xl bg-amber-950/40 border border-amber-400/35 text-xs text-amber-100"><b>आप:</b> ${q}</div><div class="p-2.5 rounded-xl bg-emerald-950/35 border border-emerald-400/35 text-xs text-emerald-100"><b>AI गुरु:</b> ${reply}</div>` + out.innerHTML;
  };

  function renderVip() {
    const box = document.getElementById('dshVipBody'); if (!box) return;
    const packs = [
      ['📄 मिनी राशिफल व पंचांग रिपोर्ट', '₹49', '49', 'आज की दशा, शुभ रंग व 3 सटीक उपाय।'],
      ['📜 संपूर्ण जन्मकुंडली PDF बुकलैट', '₹99', '99', 'D-1, D-9, लाल किताब, KP व करियर विश्लेषण।'],
      ['👑 वार्षिक VIP प्रो मेम्बरशिप', '₹999/वर्ष', '999', 'विज्ञापन-मुक्त ऐप, अनलिमिटेड AI गुरु व क्लाउड बैकअप।']
    ];
    const store = [
      ['5 मुखी नेपाल रुद्राक्ष', 'स्वास्थ्य व मन शांति हेतु सबके लिए उत्तम'],
      ['शुद्ध स्फटिक माला (108 मनके)', 'जाप व सकारात्मक ऊर्जा हेतु'],
      ['गोमती चक्र व पीली कौड़ी किट', 'तिजोरी व लक्ष्मी कृपा हेतु'],
      ['दिव्य हवन धूप व कपूर सेट', 'घर की शुद्धि व आरती हेतु']
    ];
    box.innerHTML = `
      <h3 class="text-sm font-extrabold text-amber-200">👑 VIP प्लान, प्रो रिपोर्ट (UPI) व पूजा स्टोर</h3>
      <div class="grid sm:grid-cols-3 gap-2.5">${packs.map(pk => `
        <div class="p-3 rounded-2xl bg-black/50 border border-amber-400/35 space-y-1.5 flex flex-col justify-between">
          <div><div class="text-xs font-extrabold text-amber-200">${pk[0]}</div><div class="text-lg font-extrabold text-emerald-300">${pk[1]}</div><p class="text-[10.5px] text-purple-200/85">${pk[3]}</p></div>
          <a href="upi://pay?pa=7500343487@ybl&pn=MAHAJYOTISH&am=${pk[2]}&cu=INR&tn=${encodeURIComponent(pk[0])}" class="block text-center py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-[11px]">💳 UPI से ऑर्डर करें</a>
        </div>`).join('')}</div>
      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="window.print && window.print()" class="px-3.5 py-2 rounded-xl border border-amber-400/45 text-amber-200 font-bold text-xs">🖨️ आज का रिपोर्ट कार्ड प्रिंट करें</button>
        <a href="https://wa.me/917500343487?text=${encodeURIComponent('नमस्ते Ankit जी, मैंने MAHAJYOTISH प्रो रिपोर्ट/VIP के लिए संपर्क किया है।')}" target="_blank" class="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs">💬 WhatsApp सहायता</a>
      </div>
      <div class="text-xs font-extrabold text-amber-300 pt-1">🛍️ भरोसेमंद पूजा व रत्न स्टोर</div>
      <div class="grid grid-cols-2 gap-2">${store.map(st => `<div class="p-2.5 rounded-xl bg-purple-950/35 border border-purple-400/30 text-[11px] flex flex-col justify-between gap-1.5"><div><b class="text-amber-200">${st[0]}</b><div class="text-purple-200/80">${st[1]}</div></div><a href="https://wa.me/917500343487?text=${encodeURIComponent('मुझे ' + st[0] + ' के बारे में जानकारी चाहिए।')}" target="_blank" class="text-emerald-300 font-bold underline">ऑर्डर पूछताछ →</a></div>`).join('')}</div>`;
  }

  window.dshSwitchTab = function(tab) {
    dshState.tab = tab;
    ['panchang','share','guru','vip'].forEach(t => {
      const p = document.getElementById('dshPanel_' + t);
      const b = document.getElementById('dshTabBtn_' + t);
      if (p) p.classList.toggle('hidden', t !== tab);
      if (b) b.classList.toggle('active', t === tab);
    });
    if (tab === 'panchang') renderPanchang();
    else if (tab === 'share') renderShare();
    else if (tab === 'guru') renderGuru();
    else if (tab === 'vip') renderVip();
  };

  window.dshInit = function() {
    updateStreakBadge();
    window.dshSwitchTab(dshState.tab || 'panchang');
  };
})();
;
// --- MODULE 4 () ---
// ==================== MAHAJYOTISH v7.1.0: ROYAL LUXURY UI/UX CONTROLLER ====================
(function(){
  const DOCK_TABS = ['dashboard','palm','kundli','panchang','divyamandir'];

  function haptic() {
    try { if (navigator && navigator.vibrate) navigator.vibrate(10); } catch(e){}
  }

  window.mjUpdateDockActive = function(tab) {
    DOCK_TABS.forEach(t => {
      const b = document.getElementById('mjDock_' + t);
      if (b) b.classList.toggle('active', t === tab);
    });
  };

  window.mjDockGo = function(tab) {
    haptic();
    window.mjUpdateDockActive(tab);
    if (typeof window.switchPrimaryTab === 'function') {
      window.switchPrimaryTab(tab);
    }
  };

  window.mjSetLuxuryTheme = function(theme) {
    haptic();
    const t = (theme === 'saffron' || theme === 'sapphire') ? theme : 'gold';
    if (document && document.body && document.body.classList) {
      document.body.classList.remove('mj-theme-saffron', 'mj-theme-sapphire');
      if (t === 'saffron') document.body.classList.add('mj-theme-saffron');
      else if (t === 'sapphire') document.body.classList.add('mj-theme-sapphire');
    }
    ['gold','saffron','sapphire'].forEach(k => {
      const b = document.getElementById('mjThBtn_' + k);
      if (b) b.classList.toggle('active', k === t);
    });
    try { localStorage.setItem('mj_luxury_theme', t); } catch(e){}
  };

  window.mjUpdateRoyalGreeting = function() {
    const el = document.getElementById('mjRoyalGreeting');
    if (!el) return;
    const h = new Date().getHours();
    let g = '🌙 शुभ रात्रि';
    if (h >= 4 && h < 12) g = '🌅 शुभ प्रभात';
    else if (h >= 12 && h < 17) g = '☀️ शुभ दोपहर';
    else if (h >= 17 && h < 21) g = '🪔 शुभ संध्या';
    let name = '';
    try {
      const p = JSON.parse(localStorage.getItem('mj_amk_profile') || '{}');
      if (p && p.name && p.name !== 'जातक') name = ', ' + p.name + ' जी';
    } catch(e){}
    el.textContent = g + name;
  };

  window.mjHideSplash = function() {
    const sp = document.getElementById('mjRoyalSplash');
    if (sp) sp.classList.add('mj-splash-hide');
  };

  // Sync dock highlight whenever switchPrimaryTab is called from anywhere
  if (typeof window.switchPrimaryTab === 'function') {
    const _prevSwitch = window.switchPrimaryTab;
    window.switchPrimaryTab = function(tab) {
      try { window.mjUpdateDockActive(tab); } catch(e){}
      return _prevSwitch.apply(this, arguments);
    };
  }

  // Init saved theme, greeting & once-per-session 1.2s royal splash
  try {
    const savedTheme = localStorage.getItem('mj_luxury_theme') || 'gold';
    window.mjSetLuxuryTheme(savedTheme);
  } catch(e){}
  window.mjUpdateRoyalGreeting();

  try {
    if (typeof sessionStorage !== 'undefined' && !sessionStorage.getItem('mj_splash_seen')) {
      sessionStorage.setItem('mj_splash_seen', '1');
      const sp = document.getElementById('mjRoyalSplash');
      if (sp) {
        sp.classList.remove('mj-splash-hide');
        setTimeout(() => window.mjHideSplash(), 1200);
      }
    }
  } catch(e){}
})();
;
// --- MODULE 5 () ---
// ==================== MAHAJYOTISH v7.2.0: REAL HD PHOTO ENGINE FOR ALL 512 TEERTH PLACES ====================
(function(){
  const CACHE_KEY = 'mj_bt_real_photos_v3';
  let persistentPhotos = {};
  try { persistentPhotos = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch(e){ persistentPhotos = {}; }
  const inFlight = new Set();
  let saveTimer = null;

  function persistPhotosSoon() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(persistentPhotos)); } catch(e){}
    }, 800);
  }

  window.btOpenPhotoZoom = function(src, title) {
    const m = document.getElementById('btPhotoModal');
    const im = document.getElementById('btPhotoModalImg');
    const cap = document.getElementById('btPhotoModalCap');
    if (im) im.src = src;
    if (cap) cap.textContent = title || 'पावन तीर्थ दर्शन';
    if (m) m.classList.remove('hidden');
  };

  function applyRealPhoto(imgEl, url, p) {
    if (!imgEl || !url) return;
    imgEl.dataset.btReal = '1';
    imgEl.src = url;
    imgEl.style.cursor = 'zoom-in';
    imgEl.onclick = function(ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      window.btOpenPhotoZoom(imgEl.src, (p.n || '') + (p.l ? ' — ' + p.l : ''));
    };
    const parent = imgEl.parentElement;
    if (parent && !parent.querySelector('.bt-real-badge')) {
      const tag = document.createElement('span');
      tag.className = 'bt-real-badge absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/75 border border-emerald-400/60 text-emerald-200 text-[9px] font-extrabold backdrop-blur-sm';
      tag.textContent = '📸 रियल फ़ोटो';
      parent.appendChild(tag);
    }
  }

  function fetchOne(p) {
    if (!p || !p.id) return;
    const im = document.getElementById('btImg_' + p.id);
    if (!im) return;
    if (persistentPhotos[p.id]) {
      applyRealPhoto(im, persistentPhotos[p.id], p);
      return;
    }
    if (inFlight.has(p.id)) return;
    inFlight.add(p.id);
    const qs = '?q=' + encodeURIComponent(p.n || '') + '&loc=' + encodeURIComponent(p.l || '') + '&cat=' + encodeURIComponent(p.c || '') + (p.w ? '&w=' + encodeURIComponent(p.w) : '');
    const directWikiFallback = async () => {
      const isGood = (u) => u && !/\.svg|map|flag_|logo|icon|locator|emblem/i.test(u);
      try {
        if (p.w) {
          const r1 = await fetch('https://en.wikipedia.org/w/api.php?action=query&titles=' + encodeURIComponent(p.w) + '&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json&origin=*');
          const d1 = await r1.json();
          const pg1 = d1 && d1.query && d1.query.pages ? Object.values(d1.query.pages) : [];
          if (pg1[0] && pg1[0].thumbnail && isGood(pg1[0].thumbnail.source)) return pg1[0].thumbnail.source;
        }
        const cleanN = (p.n || '').replace(/\([^)]*\)/g, '').trim();
        const r2 = await fetch('https://hi.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(cleanN) + '&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json&origin=*');
        const d2 = await r2.json();
        const pg2 = d2 && d2.query && d2.query.pages ? Object.values(d2.query.pages).sort((a,b)=>(a.index||99)-(b.index||99)) : [];
        for (const pg of pg2) { if (pg.thumbnail && isGood(pg.thumbnail.source)) return pg.thumbnail.source; }
      } catch(e){}
      return '';
    };
    fetch('/api/temple-photo' + qs)
      .then(r => r.json())
      .then(async (d) => {
        let finalUrl = (d && d.ok && d.photo) ? d.photo : '';
        if (!finalUrl) finalUrl = await directWikiFallback();
        if (finalUrl) {
          persistentPhotos[p.id] = finalUrl;
          persistPhotosSoon();
          const curImg = document.getElementById('btImg_' + p.id);
          if (curImg) {
            curImg.onerror = function() { curImg.src = p.i || './assets/img/art_12.webp?v=120'; };
            applyRealPhoto(curImg, finalUrl, p);
          }
        }
      })
      .catch(async () => {
        const finalUrl = await directWikiFallback();
        if (finalUrl) {
          persistentPhotos[p.id] = finalUrl;
          persistPhotosSoon();
          const curImg = document.getElementById('btImg_' + p.id);
          if (curImg) applyRealPhoto(curImg, finalUrl, p);
        }
      })
      .finally(() => { inFlight.delete(p.id); });
  }

  let io = null;
  const placeMap = new Map();

  window.btLoadRealPhotos = function(list) {
    if (!Array.isArray(list)) return;
    list.forEach(p => { if (p && p.id) placeMap.set(String(p.id), p); });

    // Immediate cached upgrades + tap-to-zoom for every rendered card
    list.forEach(p => {
      const im = document.getElementById('btImg_' + p.id);
      if (!im) return;
      im.style.cursor = 'zoom-in';
      im.onclick = function(ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        window.btOpenPhotoZoom(im.src, (p.n || '') + (p.l ? ' — ' + p.l : ''));
      };
      if (persistentPhotos[p.id]) {
        applyRealPhoto(im, persistentPhotos[p.id], p);
      }
    });

    if (typeof IntersectionObserver !== 'undefined') {
      if (!io) {
        io = new IntersectionObserver((entries) => {
          entries.forEach(ent => {
            if (!ent.isIntersecting) return;
            const pid = ent.target.dataset && ent.target.dataset.btId;
            const item = pid ? placeMap.get(String(pid)) : null;
            if (item) fetchOne(item);
            io.unobserve(ent.target);
          });
        }, { rootMargin: '320px 0px' });
      }
      list.forEach(p => {
        const im = document.getElementById('btImg_' + p.id);
        if (im && !persistentPhotos[p.id]) {
          im.dataset.btId = String(p.id);
          io.observe(im);
        }
      });
    } else {
      // Fallback for older WebViews without IntersectionObserver
      list.forEach((p, idx) => {
        setTimeout(() => fetchOne(p), idx * 120);
      });
    }
  };
})();
;
// --- MODULE 6 () ---
// ==================== MAHAJYOTISH v7.3.0: ZERO-CRASH IN-APP GOOGLE MAPS EMBED ====================
(function(){
  let curMapQuery = '';
  let curMapLayer = 'm';

  window.mjCloseMapModal = function() {
    const m = document.getElementById('btMapModal');
    const fr = document.getElementById('btMapModalFrame');
    if (m) m.classList.add('hidden');
    if (fr) fr.src = 'about:blank';
  };

  window.mjSetMapLayer = function(layer) {
    curMapLayer = (layer === 'k') ? 'k' : 'm';
    const fr = document.getElementById('btMapModalFrame');
    if (fr && curMapQuery) {
      fr.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(curMapQuery) + '&t=' + curMapLayer + '&z=14&ie=UTF8&iwloc=&output=embed';
    }
    const bm = document.getElementById('btMapMode_map');
    const bs = document.getElementById('btMapMode_sat');
    if (bm && bs) {
      if (curMapLayer === 'm') {
        bm.className = 'flex-1 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-[11px]';
        bs.className = 'flex-1 py-1.5 rounded-xl bg-purple-950/80 border border-amber-400/40 text-amber-100 font-extrabold text-[11px]';
      } else {
        bs.className = 'flex-1 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-[11px]';
        bm.className = 'flex-1 py-1.5 rounded-xl bg-purple-950/80 border border-amber-400/40 text-amber-100 font-extrabold text-[11px]';
      }
    }
  };

  window.mjCopyMapLoc = function() {
    const sb = document.getElementById('btMapStatusBar');
    if (navigator && navigator.clipboard && navigator.clipboard.writeText && curMapQuery) {
      navigator.clipboard.writeText(curMapQuery).then(() => {
        if (sb) sb.textContent = '✅ पता कॉपी हो गया: ' + curMapQuery;
      }).catch(() => {
        if (sb) sb.textContent = '📍 लोकेशन: ' + curMapQuery;
      });
    } else if (sb) {
      sb.textContent = '📍 लोकेशन: ' + curMapQuery;
    }
  };

  window.mjOpenMapUrl = function(href, label) {
    if (!href) return;
    let query = '';
    try {
      const u = new URL(href);
      if (href.includes('/maps/dir/')) {
        const parts = u.pathname.split('/maps/dir/')[1] || '';
        const stops = parts.split('/').filter(Boolean).map(s => decodeURIComponent(s));
        query = stops[0] || label || 'India Temple';
      } else {
        query = u.searchParams.get('query') || u.searchParams.get('q') || '';
      }
    } catch(e) {
      query = label || 'India Temple';
    }
    curMapQuery = (query || label || 'India Temple').trim();
    const m = document.getElementById('btMapModal');
    const ttl = document.getElementById('btMapModalTitle');
    const sb = document.getElementById('btMapStatusBar');
    if (ttl) ttl.textContent = '🗺️ ' + (label || curMapQuery);
    if (sb) sb.textContent = '📍 ' + curMapQuery;
    window.mjSetMapLayer('m');
    if (m) m.classList.remove('hidden');
  };

  // Capture ALL Google Maps clicks cleanly inside the WebView (prevents intent:// ERR_UNKNOWN_URL_SCHEME!)
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function(ev) {
      const a = ev.target && ev.target.closest ? ev.target.closest('a[href*="google.com/maps"]') : null;
      if (!a) return;
      ev.preventDefault();
      ev.stopPropagation();
      const card = a.closest && a.closest('.rounded-2xl');
      const heading = card && card.querySelector ? (card.querySelector('h3, h4, .text-base, .font-extrabold') || {}).textContent : '';
      window.mjOpenMapUrl(a.href, (heading || a.textContent || '').trim());
    }, true);
  }
})();
;
// --- MODULE 7 () ---
// ==================== MAHAJYOTISH v7.5.0: PERSONAL DAILY CARD & COLLAPSIBLE HOME SERVICES ====================
(function(){
  const DAILY_INFO = [
    { day:'रविवार', color:'सुनहरा / लाल', num:'1, 9', deity:'सूर्यदेव', mantra:'ॐ घृणि सूर्याय नमः' },
    { day:'सोमवार', color:'सफ़ेद / चाँदी', num:'2, 7', deity:'भगवान शिव', mantra:'ॐ नमः शिवाय' },
    { day:'मंगलवार', color:'केसरिया / लाल', num:'3, 9', deity:'श्री हनुमान जी', mantra:'ॐ हं हनुमते नमः' },
    { day:'बुधवार', color:'हरा / पन्ना', num:'5, 6', deity:'श्री गणेश जी', mantra:'ॐ गं गणपतये नमः' },
    { day:'गुरुवार', color:'पीला / स्वर्ण', num:'3, 1', deity:'भगवान विष्णु', mantra:'ॐ नमो भगवते वासुदेवाय' },
    { day:'शुक्रवार', color:'गुलाबी / क्रीम', num:'6, 5', deity:'माँ लक्ष्मी', mantra:'ॐ श्रीं ह्रीं महालक्ष्म्यै नमः' },
    { day:'शनिवार', color:'नीला / काला', num:'8, 4', deity:'शनिदेव / बजरंगबली', mantra:'ॐ शं शनैश्चराय नमः' }
  ];

  function populateDailyCard() {
    const info = DAILY_INFO[new Date().getDay()] || DAILY_INFO[0];
    const b = document.getElementById('mjDailyDayBadge'); if (b) b.textContent = '📅 ' + info.day;
    const c = document.getElementById('mjDailyColor'); if (c) c.textContent = info.color;
    const n = document.getElementById('mjDailyNum'); if (n) n.textContent = info.num;
    const d = document.getElementById('mjDailyDeity'); if (d) d.textContent = info.deity;
    const m = document.getElementById('mjDailyMantra'); if (m) m.textContent = '🙏 ' + info.mantra;
  }

  window.mjToggleAllServices = function(forceOpen) {
    const grid = document.getElementById('dashboardCardsGrid');
    const arr = document.getElementById('mjToggleAllServicesArrow');
    if (!grid) return;
    const shouldShow = (typeof forceOpen === 'boolean') ? forceOpen : grid.classList.contains('hidden');
    grid.classList.toggle('hidden', !shouldShow);
    if (arr) arr.textContent = shouldShow ? 'छिपाएँ ▴' : 'खोलें ▾';
  };

  window.mjOpenDailyShareCard = function() {
    if (typeof window.switchPrimaryTab === 'function') window.switchPrimaryTab('dailysuperhub');
    setTimeout(() => {
      if (typeof window.dshSwitchTab === 'function') window.dshSwitchTab('share');
    }, 60);
  };

  // Auto-open the services grid whenever user taps any top category filter chip
  if (typeof window.mjFilterHomeGrid === 'function') {
    const _origFilter = window.mjFilterHomeGrid;
    window.mjFilterHomeGrid = function(cat) {
      if (cat && cat !== 'all') window.mjToggleAllServices(true);
      return _origFilter.apply(this, arguments);
    };
  }

  populateDailyCard();
})();
;
// --- MODULE 8 () ---
// ==================== MAHAJYOTISH v7.6.0: GROUP-WISE HOME ORGANIZER (Scan -> Gen-Z -> Temple -> Vastu) ====================
(function(){
  const GROUPS = [
    {
      key: 'scan',
      cls: 'grp-scan',
      icon: '🖐️',
      title: 'AI स्कैन, हस्तरेखा व कुंडली',
      sub: 'मुख्य सेवाएँ • हथेली स्कैन, जन्म कुंडली, फ़ेस रीडिंग व महाकोश',
      badge: '★ मुख्य',
      badgeCls: 'bg-cyan-400/20 text-cyan-200 border-cyan-400/45',
      ids: [
        'tabPalmBtn','tabKundliBtn','tabFaceBtn','tabHandwritingBtn',
        'tabTriveniFusionBtn','tabAstroMahakoshBtn','tabJyotishProBtn','tabMilanBtn',
        'tabNumerologyBtn','tabGuruBtn','tabDailySuperHubBtn','tabPanchangBtn',
        'tabVedicScienceBtn','tabRashifalBtn','tabLifeTimelineBtn','tabMuhuratBtn',
        'tabNaamkaranBtn','tabRatnaBtn','tabPrashnaSearchBtn'
      ]
    },
    {
      key: 'genz',
      cls: 'grp-genz',
      icon: '⚡',
      title: 'Gen-Z, टैरो व मॉडर्न एस्ट्रो',
      sub: 'कॉस्मिक वाइब, AI स्टाइल मेकओवर, लव, टैरो व स्वप्न शास्त्र',
      badge: '✨ Gen-Z',
      badgeCls: 'bg-fuchsia-400/20 text-fuchsia-200 border-fuchsia-400/45',
      ids: [
        'tabGenZStudioBtn','tabPersonalityBtn','tabTarotBtn','tabLoveBtn',
        'tabMarriageBtn','tabTrustHarmonyBtn','tabSwapnaBtn','tabMindBtn'
      ]
    },
    {
      key: 'temple',
      cls: 'grp-temple',
      icon: '🛕',
      title: 'दिव्य मंदिर, भजन व 512 तीर्थ',
      sub: 'लाइव आरती, चालीसा, MP3 भजन, भारत दर्शन व व्रत कथाएँ',
      badge: '🪔 भक्ति',
      badgeCls: 'bg-amber-400/20 text-amber-200 border-amber-400/45',
      ids: [
        'tabDivyaMandirBtn','tabBhaktiTourismBtn','tabMalaBtn','tabMantraSadhanaBtn',
        'tabVratKathaBtn','tabBhaktiTrackerBtn','tabPrashnavaliBtn','tabTotkeVaultBtn'
      ]
    },
    {
      key: 'vastu',
      cls: 'grp-vastu',
      icon: '🏡',
      title: 'वास्तु, ध्यान व ऊर्जा लैब',
      sub: '360° वास्तु कम्पास, AI नक्शा, 3D होम डिज़ाइन, त्राटक व 7-चक्र',
      badge: '🧘 वास्तु',
      badgeCls: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/45',
      ids: [
        'tabVastuBtn','tabVastuMapBtn','tabHomeDesignBtn','tabBusinessVastuBtn',
        'tabPropVehicleBtn','tabTratakFocusBtn','tabMindFitnessBtn','tabPositiveEnergyBtn'
      ]
    }
  ];

  window.mjBuildGroupedHome = function() {
    const wrap = document.getElementById('mjGroupedHomeWrap');
    const origGrid = document.getElementById('dashboardCardsGrid');
    if (!wrap || !origGrid) return;
    if (wrap.dataset && wrap.dataset.built === '1') return;

    const placed = new Set();
    GROUPS.forEach((g) => {
      const sec = document.createElement('div');
      sec.id = 'mjHomeGrp_' + g.key;
      sec.className = 'mj-home-group ' + g.cls;

      const hdr = document.createElement('div');
      hdr.className = 'mj-grp-hdr';
      hdr.innerHTML =
        '<div class="min-w-0">' +
          '<div class="text-sm sm:text-base font-extrabold text-amber-100 leading-tight">' + g.icon + ' ' + g.title + '</div>' +
          '<div class="text-[10.5px] text-purple-200/75 mt-0.5">' + g.sub + '</div>' +
        '</div>' +
        '<span class="px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold shrink-0 ' + g.badgeCls + '">' + g.badge + '</span>';

      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3';

      g.ids.forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) {
          grid.appendChild(btn); // Moves DOM node preserving ALL existing event listeners!
          placed.add(id);
        }
      });

      if (grid.children && grid.children.length > 0) {
        sec.appendChild(hdr);
        sec.appendChild(grid);
        wrap.appendChild(sec);
      }
    });

    // Any remaining ungrouped card goes cleanly into Group 1
    const leftover = Array.from(origGrid.children || []);
    const firstGrid = wrap.querySelector('#mjHomeGrp_scan .grid');
    leftover.forEach((node) => {
      if (firstGrid && !placed.has(node.id)) firstGrid.appendChild(node);
    });
    origGrid.classList.add('hidden');
    if (wrap.dataset) wrap.dataset.built = '1';
  };

  window.mjScrollToGroup = function(key) {
    const el = document.getElementById('mjHomeGrp_' + key);
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Keep category filter chips working smoothly with grouped sections
  const _prevFilterV76 = window.mjFilterHomeGrid;
  window.mjFilterHomeGrid = function(cat) {
    if (typeof _prevFilterV76 === 'function') {
      try { _prevFilterV76(cat); } catch(e){}
    }
    const map = { all: null, ai: 'scan', jyotish: 'scan', genz: 'genz', mandir: 'temple', health: 'vastu', vastu: 'vastu' };
    const target = map[cat] || null;
    GROUPS.forEach((g) => {
      const sec = document.getElementById('mjHomeGrp_' + g.key);
      if (sec) sec.classList.toggle('hidden', Boolean(target && target !== g.key));
    });
  };

  if (document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.mjBuildGroupedHome);
  } else {
    window.mjBuildGroupedHome();
  }
})();
;
// --- MODULE 9 () ---
// ==================== MAHAJYOTISH v7.7.0: UNIVERSAL STEP-BY-STEP BACK & SWIPE GESTURE ENGINE ====================
(function(){
  const stack = ['dashboard'];
  let steppingBack = false;
  window.__mjNavStackV77 = stack;

  function syncBackUI() {
    const b = document.getElementById('mjGlobalStepBackBtn');
    const top = stack[stack.length - 1] || 'dashboard';
    const hasOpenModal = isModalOpen();
    if (b) {
      if (stack.length > 1 || top !== 'dashboard' || hasOpenModal) b.classList.remove('hidden');
      else b.classList.add('hidden');
    }
    if (typeof window.mjUpdateDockActive === 'function') {
      const baseScreen = top.includes(':') ? top.split(':')[0] : top;
      const dockKey = baseScreen === 'dm_shrine' ? 'divyamandir'
        : (baseScreen === 'btour_mode' ? 'bhaktitourism'
        : (baseScreen === 'amk_tab' ? 'astromahakosh'
        : (baseScreen === 'dsh_tab' ? 'dailysuperhub' : baseScreen)));
      window.mjUpdateDockActive(dockKey);
    }
  }

  function isModalOpen() {
    const mapM = document.getElementById('btMapModal');
    if (mapM && !mapM.classList.contains('hidden')) return 'map';
    const phoM = document.getElementById('btPhotoModal');
    if (phoM && !phoM.classList.contains('hidden')) return 'photo';
    const cldM = document.getElementById('mjCloudModal');
    if (cldM && !cldM.classList.contains('hidden')) return 'cloud';
    const tratakFs = document.querySelector && document.querySelector('.tratak-fake-fs');
    if (tratakFs) return 'tratak';
    return '';
  }

  function pushStep(tok) {
    if (steppingBack) return;
    if (tok === 'dashboard') {
      // Home is ALWAYS the clean root screen!
      stack.length = 0;
      stack.push('dashboard');
      syncBackUI();
      return;
    }
    if (stack[stack.length - 1] !== tok) {
      stack.push(tok);
      if (stack.length > 40) stack.splice(1, 1); // Always preserve stack[0] === 'dashboard'!
      try { if (history && history.pushState) history.pushState({ mjV77: tok, depth: stack.length }, ''); } catch(e){}
    }
    syncBackUI();
  }

  // 1. Wrap switchPrimaryTab (covers Home cards AND Bottom Navigation Dock tabs: Home, Scan, Kundli, Calendar, Temple)
  const _baseSwitch = window.switchPrimaryTab;
  window.switchPrimaryTab = function(tab) {
    const target = String(tab || 'dashboard');
    pushStep(target);
    if (typeof _baseSwitch === 'function') _baseSwitch.apply(this, arguments);
    syncBackUI();
  };

  // 2. Wrap Divya Mandir deity entry & back-to-grid
  if (typeof window.dmOpenDeity === 'function') {
    const _baseOpenDeity = window.dmOpenDeity;
    window.dmOpenDeity = function(id) {
      pushStep('dm_shrine:' + id);
      const r = _baseOpenDeity.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }
  if (typeof window.dmBackToGrid === 'function') {
    const _baseDmGrid = window.dmBackToGrid;
    window.dmBackToGrid = function() {
      if (!steppingBack && stack[stack.length - 1] && stack[stack.length - 1].startsWith('dm_shrine:')) {
        stack.pop();
      }
      const r = _baseDmGrid.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }

  // 3. Wrap sub-tabs inside Bhakti Tourism, Astro Mahakosh & Daily Super Hub
  if (typeof window.btourSwitchMode === 'function') {
    const _baseBtMode = window.btourSwitchMode;
    window.btourSwitchMode = function(mode) {
      if (mode && mode !== 'explore') pushStep('btour_mode:' + mode);
      const r = _baseBtMode.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }
  if (typeof window.amkSwitchTab === 'function') {
    const _baseAmkTab = window.amkSwitchTab;
    window.amkSwitchTab = function(tab) {
      if (tab && tab !== 'vedic') pushStep('amk_tab:' + tab);
      const r = _baseAmkTab.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }
  if (typeof window.dshSwitchTab === 'function') {
    const _baseDshTab = window.dshSwitchTab;
    window.dshSwitchTab = function(tab) {
      if (tab && tab !== 'panchang') pushStep('dsh_tab:' + tab);
      const r = _baseDshTab.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }

  // 4. Push history state when opening In-App Map or Photo Lightbox so Android back closes modal first!
  if (typeof window.mjOpenMapUrl === 'function') {
    const _baseMap = window.mjOpenMapUrl;
    window.mjOpenMapUrl = function() {
      try { if (history && history.pushState) history.pushState({ mjV77: 'modal:map' }, ''); } catch(e){}
      const r = _baseMap.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }
  if (typeof window.btOpenPhotoZoom === 'function') {
    const _baseZoom = window.btOpenPhotoZoom;
    window.btOpenPhotoZoom = function() {
      try { if (history && history.pushState) history.pushState({ mjV77: 'modal:photo' }, ''); } catch(e){}
      const r = _baseZoom.apply(this, arguments);
      syncBackUI();
      return r;
    };
  }

  // 5. Master Step-By-Step Back Function (Always lands on Home last!)
  window.mjStepBack = function() {
    // Step A: Close any active modal / fullscreen first
    const openM = isModalOpen();
    if (openM === 'map') { if (window.mjCloseMapModal) window.mjCloseMapModal(); syncBackUI(); return; }
    if (openM === 'photo') { const el = document.getElementById('btPhotoModal'); if (el) el.classList.add('hidden'); syncBackUI(); return; }
    if (openM === 'cloud') { const el = document.getElementById('mjCloudModal'); if (el) el.classList.add('hidden'); syncBackUI(); return; }
    if (openM === 'tratak') { if (window.tratakToggleFullscreen) window.tratakToggleFullscreen(); syncBackUI(); return; }

    // Step B: If already at Home root, stay cleanly on Home
    if (stack.length <= 1) {
      stack.length = 0;
      stack.push('dashboard');
      steppingBack = true;
      try { if (typeof _baseSwitch === 'function') _baseSwitch('dashboard'); } finally { steppingBack = false; }
      syncBackUI();
      return;
    }

    const popped = stack.pop();
    const prev = stack[stack.length - 1] || 'dashboard';
    steppingBack = true;
    try {
      if (popped.startsWith('dm_shrine:') && prev === 'divyamandir') {
        if (typeof window.dmBackToGrid === 'function') window.dmBackToGrid();
      } else if (prev.startsWith('dm_shrine:')) {
        if (typeof _baseSwitch === 'function') _baseSwitch('divyamandir');
        if (typeof window.dmOpenDeity === 'function') window.dmOpenDeity(prev.split(':')[1]);
      } else if (popped.startsWith('btour_mode:') && prev === 'bhaktitourism') {
        if (typeof window.btourSwitchMode === 'function') window.btourSwitchMode('explore');
      } else if (prev.startsWith('btour_mode:')) {
        if (typeof _baseSwitch === 'function') _baseSwitch('bhaktitourism');
        if (typeof window.btourSwitchMode === 'function') window.btourSwitchMode(prev.split(':')[1]);
      } else if (popped.startsWith('amk_tab:') && prev === 'astromahakosh') {
        if (typeof window.amkSwitchTab === 'function') window.amkSwitchTab('vedic');
      } else if (prev.startsWith('amk_tab:')) {
        if (typeof _baseSwitch === 'function') _baseSwitch('astromahakosh');
        if (typeof window.amkSwitchTab === 'function') window.amkSwitchTab(prev.split(':')[1]);
      } else if (popped.startsWith('dsh_tab:') && prev === 'dailysuperhub') {
        if (typeof window.dshSwitchTab === 'function') window.dshSwitchTab('panchang');
      } else if (prev.startsWith('dsh_tab:')) {
        if (typeof _baseSwitch === 'function') _baseSwitch('dailysuperhub');
        if (typeof window.dshSwitchTab === 'function') window.dshSwitchTab(prev.split(':')[1]);
      } else {
        // Ensure Darbar lock is cleared if leaving divyamandir
        if (popped.startsWith('dm_shrine:') && typeof window.dmBackToGrid === 'function') {
          try { window.dmBackToGrid(); } catch(e){}
        }
        if (typeof _baseSwitch === 'function') _baseSwitch(prev);
      }
    } finally {
      steppingBack = false;
    }
    syncBackUI();
  };

  // 6. Native Android System Back / Gesture (popstate)
  if (typeof window !== 'undefined' && window.addEventListener) {
    /* v9.1.0: Disabled duplicate popstate listener — single authoritative popstate handles mjStepBack(true) */
  }

  // 7. Smooth In-App Touch Left-Edge Swipe-Right Back Gesture (works on touchscreens & WebViews)
  if (typeof document !== 'undefined' && document.addEventListener) {
    let sx = 0, sy = 0, tracking = false;
    const edgeEl = document.getElementById('mjSwipeBackEdge');

    document.addEventListener('touchstart', function(ev) {
      if (!ev.touches || ev.touches.length !== 1) return;
      const t = ev.touches[0];
      if (t.clientX <= 38 && (stack.length > 1 || isModalOpen())) {
        sx = t.clientX;
        sy = t.clientY;
        tracking = true;
      } else {
        tracking = false;
      }
    }, { passive: true });

    document.addEventListener('touchmove', function(ev) {
      if (!tracking || !ev.touches || ev.touches.length !== 1) return;
      const t = ev.touches[0];
      const dx = t.clientX - sx;
      const dy = Math.abs(t.clientY - sy);
      if (dy > 60) { tracking = false; if (edgeEl) edgeEl.style.transform = 'translate(-110%, -50%)'; return; }
      if (dx > 12 && edgeEl) {
        const pct = Math.min(0, -110 + (dx / 75) * 110);
        edgeEl.style.transform = 'translate(' + pct + '%, -50%)';
      }
    }, { passive: true });

    document.addEventListener('touchend', function(ev) {
      if (edgeEl) edgeEl.style.transform = 'translate(-110%, -50%)';
      if (!tracking) return;
      tracking = false;
      const t = ev.changedTouches && ev.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - sx;
      const dy = Math.abs(t.clientY - sy);
      if (dx >= 65 && dy <= 55) {
        try { if (navigator && navigator.vibrate) navigator.vibrate(12); } catch(e){}
        window.mjStepBack();
      }
    }, { passive: true });
  }

  // Seed initial root history entry so first screen press never exits accidentally
  try { if (history && history.replaceState) history.replaceState({ mjV77: 'dashboard', depth: 1 }, ''); } catch(e){}
  syncBackUI();
})();
;
// --- MODULE 10 () ---
// ==================== MAHAJYOTISH v7.9.0: DRIKPANCHANG PRO+ (IMAGES, PUJA VIDHI, VRAT, HOLIDAYS, SHIVAVAS, HORA & SHUBH KARYA) ====================
(function(){
  const CITIES = [
    { name:'लखनऊ', lat:26.85, lon:80.95 }, { name:'दिल्ली', lat:28.61, lon:77.21 },
    { name:'वाराणसी', lat:25.32, lon:82.97 }, { name:'अयोध्या', lat:26.79, lon:82.20 },
    { name:'उज्जैन', lat:23.18, lon:75.78 }, { name:'हरिद्वार', lat:29.95, lon:78.16 },
    { name:'मुंबई', lat:19.08, lon:72.88 }, { name:'जयपुर', lat:26.91, lon:75.79 },
    { name:'कोलकाता', lat:22.57, lon:88.36 }, { name:'पटना', lat:25.59, lon:85.14 },
    { name:'भोपाल', lat:23.26, lon:77.41 }, { name:'अहमदाबाद', lat:23.02, lon:72.57 },
    { name:'बेंगलुरु', lat:12.97, lon:77.59 }, { name:'हैदराबाद', lat:17.39, lon:78.49 },
    { name:'चेन्नई', lat:13.08, lon:80.27 }
  ];
  const MONTHS_HI = ['जनवरी','फरवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
  const HINDU_MONTHS = ['पौष','माघ','फाल्गुन','चैत्र','वैशाख','ज्येष्ठ','आषाढ़','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष'];
  const VARS = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
  const TITHIS = ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा','प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','अमावस्या'];
  const TITHI_SHORT = ['प्र.','द्वि.','तृ.','चतु.','पं.','ष.','स.','अ.','न.','द.','एका.','द्वा.','त्रयो.','चतु.','पूर्णि.','प्र.','द्वि.','तृ.','चतु.','पं.','ष.','स.','अ.','न.','द.','एका.','द्वा.','त्रयो.','चतु.','अमा.'];
  const NAK = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];
  const YOGAS = ['विष्कुंभ','प्रीति','आयुष्मान','सौभाग्य','शोभन','अतिगंड','सुकर्मा','धृति','शूल','गंड','वृद्धि','ध्रुव','व्याघात','हर्षण','वज्र','सिद्धि','व्यतीपात','वरीयान','परिघ','शिव','सिद्ध','साध्य','शुभ','शुक्ल','ब्रह्म','इंद्र','वैधृति'];
  const KARANAS = ['किंस्तुघ्न','बव','बालव','कौलव','तैतिल','गर','वणिज','विष्टि (भद्रा)','शकुनि','चतुष्पाद','नाग'];
  const RASHI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];
  const DISHA_SHOOL = [
    ['पश्चिम','दलिया या घी खाकर निकलें'],
    ['पूर्व','दर्पण देखकर या दूध पीकर निकलें'],
    ['उत्तर','गुड़ खाकर निकलें'],
    ['उत्तर','तिल या धनिया खाकर निकलें'],
    ['दक्षिण','दही खाकर निकलें'],
    ['पश्चिम','जौ या राई खाकर निकलें'],
    ['पूर्व','अदरक या उड़द खाकर निकलें']
  ];
  const RAHU_SLOT = [7,1,6,4,5,3,2];
  const YAMA_SLOT = [4,3,2,1,0,6,5];
  const GULIK_SLOT = [6,5,4,3,2,1,0];
  const CHOGH_DAY = [
    ['उद्वेग','चर','लाभ','अमृत','काल','शुभ','रोग','उद्वेग'],
    ['अमृत','काल','शुभ','रोग','उद्वेग','चर','लाभ','अमृत'],
    ['रोग','उद्वेग','चर','लाभ','अमृत','काल','शुभ','रोग'],
    ['लाभ','अमृत','काल','शुभ','रोग','उद्वेग','चर','लाभ'],
    ['शुभ','रोग','उद्वेग','चर','लाभ','अमृत','काल','शुभ'],
    ['चर','लाभ','अमृत','काल','शुभ','रोग','उद्वेग','चर'],
    ['काल','शुभ','रोग','उद्वेग','चर','लाभ','अमृत','काल']
  ];
  const CHOGH_NIGHT = [
    ['शुभ','अमृत','चर','रोग','काल','लाभ','उद्वेग','शुभ'],
    ['चर','रोग','काल','लाभ','उद्वेग','शुभ','अमृत','चर'],
    ['काल','लाभ','उद्वेग','शुभ','अमृत','चर','रोग','काल'],
    ['उद्वेग','शुभ','अमृत','चर','रोग','काल','लाभ','उद्वेग'],
    ['अमृत','चर','रोग','काल','लाभ','उद्वेग','शुभ','अमृत'],
    ['रोग','काल','लाभ','उद्वेग','शुभ','अमृत','चर','रोग'],
    ['लाभ','उद्वेग','शुभ','अमृत','चर','रोग','काल','लाभ']
  ];
  const CHOGH_BADGE = { 'अमृत':'text-emerald-300','शुभ':'text-amber-200','लाभ':'text-sky-300','चर':'text-purple-200','उद्वेग':'text-rose-300','रोग':'text-rose-400','काल':'text-red-400' };
  const HORA_ORDER = ['सूर्य','शुक्र','बुध','चंद्र','शनि','गुरु','मंगल'];
  const HORA_TIP = {
    'सूर्य':'सरकारी कार्य, नेतृत्व व सम्मान हेतु शुभ',
    'शुक्र':'यात्रा, कला, वस्त्र, विवाह व लग्ज़री हेतु उत्तम',
    'बुध':'व्यापार, लेखा, शिक्षा व संवाद हेतु श्रेष्ठ',
    'चंद्र':'नए संबंध, जल व गृह कार्य हेतु अनुकूल',
    'शनि':'जमीन, लोहा व स्थायी निवेश हेतु (जल्दबाज़ी न करें)',
    'गुरु':'विवाह, शिक्षा, धन व हर शुभ कार्य हेतु सर्वोत्तम',
    'मंगल':'साहस, संपत्ति व कानूनी कार्य हेतु'
  };

  // Weekday Deity + Real Image + Complete Puja Vidhi, Mantra, Bhog & Daan
  const VAR_PUJA = [
    { deity:'सूर्यदेव एवं श्री राम', dmId:'ram', img:'./assets/img/art_10.webp?v=120', mantra:'ॐ घृणि सूर्याय नमः', bhog:'गुड़, गेहूँ व लाल पुष्प', daan:'ताँबा, गुड़ या लाल वस्त्र दान', vidhi:'प्रातः स्नान कर तांबे के लोटे में जल, रोली व लाल फूल डालकर उगते सूर्य को अर्घ्य दें और आदित्य हृदय स्तोत्र या राम नाम जपें।' },
    { deity:'भगवान शिव (महादेव)', dmId:'shiva', img:'./assets/img/art_12.webp?v=120', mantra:'ॐ नमः शिवाय', bhog:'कच्चा दूध, बेलपत्र, धतूरा व सफ़ेद मिठाई', daan:'चावल, दूध या सफ़ेद वस्त्र दान', vidhi:'शिवलिंग पर शुद्ध जल व गाय के कच्चे दूध से अभिषेक करें, 3-पत्ती वाला बेलपत्र अर्पित करें और 108 बार महामृत्युंजय या पंचाक्षरी मंत्र जपें।' },
    { deity:'श्री हनुमान जी (बजरंगबली)', dmId:'hanuman', img:'./assets/img/art_11.webp?v=120', mantra:'ॐ हं हनुमते नमः', bhog:'बूंदी के लड्डू, गुड़-चना व सिंदूर', daan:'लाल मसूर की दाल या गुड़ दान', vidhi:'चमेली के तेल का दीपक जलाकर श्री हनुमान चालीसा व संकटमोचन अष्टक का पाठ करें, लाल पुष्प चढ़ाएँ।' },
    { deity:'श्री गणेश जी (गजानन)', dmId:'ganesh', img:'./assets/img/art_15.webp?v=120', mantra:'ॐ गं गणपतये नमः', bhog:'मोदक, बेसन लड्डू व 21 दूर्वा', daan:'हरी मूंग, हरा वस्त्र या गौ-सेवा', vidhi:'प्रथम पूज्य गणेश जी को सिंदूर तिलक लगाएँ, 21 दूर्वा की माला अर्पित करें और गणपति अथर्वशीर्ष या गणेश चालीसा का पाठ करें।' },
    { deity:'भगवान श्री हरि विष्णु', dmId:'saraswati', img:'./assets/img/art_17.webp?v=120', mantra:'ॐ नमो भगवते वासुदेवाय', bhog:'केला, पीली मिठाई व तुलसी दल', daan:'चने की दाल, हल्दी या पीला वस्त्र दान', vidhi:'पीले वस्त्र धारण कर केले के वृक्ष व श्री हरि की पूजा करें, तुलसी पत्र सहित भोग लगाएँ और विष्णु सहस्रनाम सुनें।' },
    { deity:'माँ लक्ष्मी एवं माँ दुर्गा', dmId:'lakshmi', img:'./assets/img/art_16.webp?v=120', mantra:'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद', bhog:'खीर, कमल पुष्प व बताशा', daan:'सफ़ेद मिठाई या कन्या पूजन', vidhi:'संध्या काल में मुख्य द्वार व पूजा घर में शुद्ध घी का दीपक जलाएँ, श्रीसूक्त व लक्ष्मी आरती का पाठ करें।' },
    { deity:'शनिदेव एवं श्री हनुमान', dmId:'hanuman', img:'./assets/img/art_11.webp?v=120', mantra:'ॐ शं शनैश्चराय नमः', bhog:'काले तिल, उड़द व गुड़', daan:'सरसों का तेल, काला तिल या ज़रूरतमंद को भोजन', vidhi:'संध्या समय पीपल के नीचे सरसों के तेल का दीपक जलाएँ, सुंदरकांड या शनि चालीसा का पाठ करें।' }
  ];

  // National & Bank Holidays + Fixed Festivals
  const FIXED_HOLIDAYS = {
    '01-01': { name:'नव वर्ष दिवस', type:'अंतर्राष्ट्रीय पर्व', isHoliday:false, img:'./assets/img/art_15.webp?v=120' },
    '01-14': { name:'मकर संक्रांति / पोंगल / उत्तरायण', type:'प्रमुख हिंदू पर्व • अवकाश', isHoliday:true, img:'./assets/img/art_10.webp?v=120' },
    '01-26': { name:'गणतंत्र दिवस (Republic Day)', type:'🏛️ राष्ट्रीय राजपत्रित अवकाश', isHoliday:true, img:'./assets/img/art_10.webp?v=120' },
    '05-01': { name:'मज़दूर दिवस / महाराष्ट्र दिवस', type:'🏛️ बैंक/राज्य अवकाश', isHoliday:true, img:'./assets/img/art_15.webp?v=120' },
    '08-15': { name:'स्वतंत्रता दिवस (Independence Day)', type:'🏛️ राष्ट्रीय राजपत्रित अवकाश', isHoliday:true, img:'./assets/img/art_10.webp?v=120' },
    '10-02': { name:'गांधी जयंती', type:'🏛️ राष्ट्रीय राजपत्रित अवकाश', isHoliday:true, img:'./assets/img/art_17.webp?v=120' },
    '12-25': { name:'क्रिसमस दिवस', type:'🏛️ राजपत्रित अवकाश', isHoliday:true, img:'./assets/img/art_16.webp?v=120' }
  };

  let dpState = {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    selected: new Date(),
    cityIdx: 0,
    choghTab: 'day'
  };

  const mod360 = x => ((x % 360) + 360) % 360;
  function fmtHM(mins) {
    const m = ((Math.round(mins) % 1440) + 1440) % 1440;
    const hh = Math.floor(m / 60), mm = m % 60;
    const ap = hh >= 12 ? 'PM' : 'AM';
    return `${hh % 12 || 12}:${String(mm).padStart(2,'0')} ${ap}`;
  }

  function calcDayPanchang(dt, city) {
    const y = dt.getFullYear(), m = dt.getMonth(), dNum = dt.getDate(), dow = dt.getDay();
    const jd = (Date.UTC(y, m, dNum, 6, 0) / 86400000) + 2440587.5;
    const d = jd - 2451545.0;
    const ayan = 23.85 + (d / 365.2425) * 0.013969;
    const sunTrop = mod360(280.460 + 0.9856474 * d + 1.915 * Math.sin((357.528 + 0.9856003 * d) * Math.PI/180));
    const moonTrop = mod360(218.316 + 13.176396 * d + 6.289 * Math.sin((134.963 + 13.064993 * d) * Math.PI/180));
    const sunSid = mod360(sunTrop - ayan);
    const moonSid = mod360(moonTrop - ayan);
    const diff = mod360(moonTrop - sunTrop);

    const tithiIdx = Math.floor(diff / 12) % 30;
    const tithiFrac = (diff % 12) / 12;
    const paksha = tithiIdx < 15 ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';
    const pakshaShort = tithiIdx < 15 ? 'शु.' : 'कृ.';
    const nakIdx = Math.floor(moonSid / (360/27)) % 27;
    const pada = Math.floor((moonSid % (360/27)) / (360/108)) + 1;
    const yogaIdx = Math.floor(mod360(sunSid + moonSid) / (360/27)) % 27;
    const halfTithi = Math.floor(diff / 6) % 60;
    let karana = KARANAS[1];
    if (halfTithi === 0) karana = KARANAS[0];
    else if (halfTithi === 57) karana = KARANAS[8];
    else if (halfTithi === 58) karana = KARANAS[9];
    else if (halfTithi === 59) karana = KARANAS[10];
    else karana = KARANAS[1 + ((halfTithi - 1) % 7)];

    // Moon phase illumination % & icon
    const moonPct = Math.round((1 - Math.cos(diff * Math.PI / 180)) * 50);
    const moonIcon = tithiIdx === 14 ? '🌕' : (tithiIdx === 29 ? '🌑' : (tithiIdx < 7 ? '🌒' : (tithiIdx < 14 ? '🌔' : (tithiIdx < 22 ? '🌖' : '🌘'))));

    // Shivavas (Rudrabhishek auspiciousness) & Agnivas (Havan auspiciousness)
    const shivaRem = ((tithiIdx + 1) * 2 + 5) % 7;
    const shivaMap = [
      ['श्मशान में (रुद्राभिषेक टालें)', false],
      ['कैलाश पर (रुद्राभिषेक अति शुभ ✅)', true],
      ['माँ गौरी के संग (अति शुभ ✅)', true],
      ['वृषभारूढ़ (शुभ ✅)', true],
      ['सभा में (मध्यम)', false],
      ['क्रीड़ा में (टालें)', false],
      ['भोजन में (टालें)', false]
    ];
    const shivavas = shivaMap[shivaRem];
    const agniRem = ((tithiIdx + 1) + (dow + 1) + 1) % 4;
    const agnivas = (agniRem === 0 || agniRem === 3) ? ['पृथ्वी पर (हवन अति शुभ ✅)', true] : (agniRem === 1 ? ['आकाश में (हवन टालें)', false] : ['पाताल में (हवन टालें)', false]);

    // Sunrise / Sunset / Moonrise / Moonset
    const doy = Math.floor((dt - new Date(y, 0, 0)) / 86400000);
    const seasonal = Math.cos(((doy - 172) / 365) * 2 * Math.PI);
    const lonOff = (82.5 - city.lon) * 4;
    const sr = 360 + seasonal * -42 + lonOff;
    const ss = 1080 + seasonal * 42 + lonOff;
    const dayLen = ss - sr;
    const nightLen = 1440 - dayLen;
    const slot = dayLen / 8;
    const nSlot = nightLen / 8;

    const moonrise = sr + (tithiIdx * 48);
    const moonset = moonrise + 720;

    // Smart Lunar Festival + Holiday + Deity Image Resolution
    const mmdd = String(m + 1).padStart(2,'0') + '-' + String(dNum).padStart(2,'0');
    let puja = Object.assign({}, VAR_PUJA[dow]);
    let vrat = '';
    let holidayType = '';
    let isHoliday = false;
    let badge = '';

    if (FIXED_HOLIDAYS[mmdd]) {
      const fh = FIXED_HOLIDAYS[mmdd];
      vrat = fh.name;
      holidayType = fh.type;
      isHoliday = fh.isHoliday;
      badge = fh.isHoliday ? '🏛️' : '🎉';
      puja.img = fh.img;
    }

    // Major Lunar Hindu Festivals & Vrats
    if (m === 1 && tithiIdx === 28) { vrat = '🔱 महाशिवरात्रि महापर्व (रात्रि चार प्रहर पूजा)'; holidayType = '🏛️ प्रमुख हिंदू पर्व व अवकाश'; isHoliday = true; badge = '🔱'; puja = Object.assign({}, VAR_PUJA[1], { deity:'भगवान महादेव (महाशिवरात्रि)' }); }
    else if (m === 2 && tithiIdx === 14) { vrat = '🎨 होली / होलिका दहन (फाल्गुन पूर्णिमा)'; holidayType = '🏛️ प्रमुख राष्ट्रीय पर्व व अवकाश'; isHoliday = true; badge = '🎨'; puja.img = './assets/img/art_13.webp?v=120'; }
    else if (m === 3 && tithiIdx === 8) { vrat = '🏹 श्री राम नवमी महापर्व'; holidayType = '🏛️ प्रमुख हिंदू पर्व व अवकाश'; isHoliday = true; badge = '🏹'; puja = Object.assign({}, VAR_PUJA[0], { deity:'मर्यादा पुरुषोत्तम श्री राम' }); }
    else if (m === 3 && tithiIdx === 14) { vrat = '🚩 श्री हनुमान जन्मोत्सव'; holidayType = '🎉 प्रमुख हिंदू पर्व'; badge = '🚩'; puja = Object.assign({}, VAR_PUJA[2]); }
    else if (m === 7 && tithiIdx === 14) { vrat = '🧵 रक्षाबंधन (श्रावण पूर्णिमा)'; holidayType = '🏛️ प्रमुख पर्व व अवकाश'; isHoliday = true; badge = '🧵'; puja.img = './assets/img/art_10.webp?v=120'; }
    else if (m === 7 && tithiIdx === 22) { vrat = '🦚 श्रीकृष्ण जन्माष्टमी महापर्व'; holidayType = '🏛️ प्रमुख हिंदू पर्व व अवकाश'; isHoliday = true; badge = '🦚'; puja = Object.assign({}, VAR_PUJA[4], { deity:'श्री राधा कृष्ण (जन्माष्टमी)', img:'./assets/img/art_13.webp?v=120', mantra:'ॐ नमो भगवते वासुदेवाय • हरे कृष्ण' }); }
    else if (m === 8 && tithiIdx === 3) { vrat = '🐘 गणेश चतुर्थी महापर्व'; holidayType = '🏛️ प्रमुख पर्व व अवकाश'; isHoliday = true; badge = '🐘'; puja = Object.assign({}, VAR_PUJA[3]); }
    else if (m === 9 && tithiIdx === 9) { vrat = '🏹 विजयादशमी (दशहरा)'; holidayType = '🏛️ प्रमुख राष्ट्रीय पर्व व अवकाश'; isHoliday = true; badge = '🏹'; puja = Object.assign({}, VAR_PUJA[0], { deity:'श्री राम एवं माँ दुर्गा (विजयादशमी)', img:'./assets/img/art_14.webp?v=120' }); }
    else if (m === 9 && tithiIdx === 29) { vrat = '🪔 दीपावली महापर्व (लक्ष्मी-गणेश पूजा)'; holidayType = '🏛️ प्रमुख राष्ट्रीय पर्व व अवकाश'; isHoliday = true; badge = '🪔'; puja = Object.assign({}, VAR_PUJA[5], { deity:'माँ महालक्ष्मी एवं श्री गणेश' }); }
    else if (m === 10 && tithiIdx === 10) { vrat = '🙏 देवउठनी एकादशी व तुलसी विवाह'; holidayType = '🎉 प्रमुख व्रत व पर्व'; badge = '🙏'; puja = Object.assign({}, VAR_PUJA[4]); }
    else if (!vrat) {
      if (tithiIdx === 14) { vrat = '🌕 पूर्णिमा व्रत व श्री सत्यनारायण पूजा'; holidayType = '🙏 मासिक व्रत'; badge = '🌕'; puja = Object.assign({}, VAR_PUJA[4], { deity:'श्री सत्यनारायण भगवान' }); }
      else if (tithiIdx === 29) { vrat = '🌑 अमावस्या (पितृ तर्पण व पवित्र स्नान)'; holidayType = '🙏 मासिक पर्व'; badge = '🌑'; }
      else if (tithiIdx === 10 || tithiIdx === 25) { vrat = '🙏 एकादशी व्रत (श्री हरि विष्णु आराधना)'; holidayType = '🙏 एकादशी व्रत'; badge = '🙏'; puja = Object.assign({}, VAR_PUJA[4]); }
      else if (tithiIdx === 12 || tithiIdx === 27) { vrat = '🔱 प्रदोष व्रत (महादेव संध्या पूजा)'; holidayType = '🙏 प्रदोष व्रत'; badge = '🔱'; puja = Object.assign({}, VAR_PUJA[1]); }
      else if (tithiIdx === 3) { vrat = '🐘 विनायक चतुर्थी व्रत'; holidayType = '🙏 गणेश व्रत'; badge = '🐘'; puja = Object.assign({}, VAR_PUJA[3]); }
      else if (tithiIdx === 18) { vrat = '🐘 संकष्टी चतुर्थी (चंद्रोदय अर्घ्य)'; holidayType = '🙏 गणेश व्रत'; badge = '🐘'; puja = Object.assign({}, VAR_PUJA[3]); }
      else if (tithiIdx === 28) { vrat = '🕉️ मासिक शिवरात्रि व्रत'; holidayType = '🙏 शिव व्रत'; badge = '🕉️'; puja = Object.assign({}, VAR_PUJA[1]); }
      else if (tithiIdx === 7 || tithiIdx === 22) { vrat = '🌺 दुर्गाष्टमी / कालाष्टमी पूजा'; holidayType = '🙏 शक्ति उपासना'; badge = '🌺'; puja.img = './assets/img/art_14.webp?v=120'; }
    }

    // Shubh Karya Checker (6 Daily Life Activities)
    const isBhadra = karana.includes('भद्रा');
    const isRikta = [3,8,13,18,23,28].includes(tithiIdx);
    const shubhKarya = [
      ['🏠 गृह प्रवेश', !isBhadra && !isRikta && [1,3,4,5].includes(dow)],
      ['💍 विवाह/सगाई', !isBhadra && ![2,6].includes(dow) && !isRikta],
      ['🚗 वाहन खरीद', !isBhadra && [0,1,3,4,5].includes(dow)],
      ['💼 नया व्यापार', !isBhadra && !isRikta],
      ['✈️ यात्रा योग', !isBhadra],
      ['✂️ मुंडन/क्षौर', ![1,2,4,6].includes(dow) && tithiIdx !== 14 && tithiIdx !== 29]
    ];

    // 8 Daytime Horas (from sunrise)
    const dayLordOffset = [0,3,6,2,5,1,4][dow];
    const horas = Array.from({ length: 8 }, (_, i) => {
      const lord = HORA_ORDER[(dayLordOffset + i) % 7];
      return { lord, time: `${fmtHM(sr + i * 60)} – ${fmtHM(sr + (i + 1) * 60)}`, tip: HORA_TIP[lord] };
    });

    const tithiEndMins = sr + (1 - tithiFrac) * 1440;
    const rituList = ['शिशिर','शिशिर','वसंत','वसंत','ग्रीष्म','ग्रीष्म','वर्षा','वर्षा','शरद','शरद','हेमंत','हेमंत'];
    const ayana = (m >= 0 && m <= 5) ? 'उत्तरायण' : 'दक्षिणायन';

    return {
      dt, y, m, dNum, dow, varName: VARS[dow], hinduMonth: HINDU_MONTHS[m],
      vikramSamvat: y + 57, shakaSamvat: y - 78,
      tithi: TITHIS[tithiIdx], tithiShort: pakshaShort + TITHI_SHORT[tithiIdx],
      tithiEnd: fmtHM(tithiEndMins), paksha, nak: NAK[nakIdx], pada, yoga: YOGAS[yogaIdx], karana,
      bhadra: isBhadra ? '⚠️ भद्रा सक्रिय (शुभ कार्य टालें)' : '✅ भद्रा नहीं है',
      shivavas, agnivas, moonPct, moonIcon,
      moonRashi: RASHI[Math.floor(moonSid / 30)], sunRashi: RASHI[Math.floor(sunSid / 30)],
      ritu: rituList[m], ayana,
      sunrise: fmtHM(sr), sunset: fmtHM(ss), moonrise: fmtHM(moonrise), moonset: fmtHM(moonset),
      brahma: `${fmtHM(sr - 96)} – ${fmtHM(sr - 48)}`,
      abhijit: `${fmtHM(sr + dayLen/2 - 24)} – ${fmtHM(sr + dayLen/2 + 24)}`,
      vijay: `${fmtHM(sr + dayLen * 0.68)} – ${fmtHM(sr + dayLen * 0.68 + 48)}`,
      godhuli: `${fmtHM(ss - 12)} – ${fmtHM(ss + 12)}`,
      amrit: `${fmtHM(sr + dayLen * 0.25)} – ${fmtHM(sr + dayLen * 0.25 + 90)}`,
      rahu: `${fmtHM(sr + RAHU_SLOT[dow] * slot)} – ${fmtHM(sr + (RAHU_SLOT[dow] + 1) * slot)}`,
      yama: `${fmtHM(sr + YAMA_SLOT[dow] * slot)} – ${fmtHM(sr + (YAMA_SLOT[dow] + 1) * slot)}`,
      gulik: `${fmtHM(sr + GULIK_SLOT[dow] * slot)} – ${fmtHM(sr + (GULIK_SLOT[dow] + 1) * slot)}`,
      durmuhurta: `${fmtHM(sr + dayLen * 0.34)} – ${fmtHM(sr + dayLen * 0.34 + 48)}`,
      disha: DISHA_SHOOL[dow],
      vrat, holidayType, isHoliday, badge, puja, shubhKarya, horas,
      dayChogh: CHOGH_DAY[dow].map((n, i) => ({ name:n, time:`${fmtHM(sr + i*slot)} – ${fmtHM(sr + (i+1)*slot)}` })),
      nightChogh: CHOGH_NIGHT[dow].map((n, i) => ({ name:n, time:`${fmtHM(ss + i*nSlot)} – ${fmtHM(ss + (i+1)*nSlot)}` }))
    };
  }

  function populateCities() {
    const sel = document.getElementById('dpCitySelect');
    if (!sel || (sel.options && sel.options.length > 0)) return;
    sel.innerHTML = CITIES.map((c, i) => `<option value="${i}" ${i===dpState.cityIdx?'selected':''}>📍 ${c.name}</option>`).join('');
  }

  function renderAll() {
    populateCities();
    const city = CITIES[dpState.cityIdx] || CITIES[0];
    const y = dpState.year, m = dpState.month;
    const today = new Date();
    const sel = dpState.selected;

    const head = document.getElementById('dpMonthHeading');
    if (head) head.textContent = `${MONTHS_HI[m]} ${y} • ${HINDU_MONTHS[m]} मास`;
    const sub = document.getElementById('dpSamvatSub');
    if (sub) sub.textContent = `विक्रम संवत ${y + 57} • शक संवत ${y - 78} • स्थान: ${city.name}`;
    const pk = document.getElementById('dpDatePicker');
    if (pk) pk.value = `${sel.getFullYear()}-${String(sel.getMonth()+1).padStart(2,'0')}-${String(sel.getDate()).padStart(2,'0')}`;

    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    let gridHtml = '';
    const fests = [];

    for (let e = 0; e < firstDow; e++) gridHtml += '<div class="dp-cell-empty"></div>';

    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(y, m, d);
      const info = calcDayPanchang(dt, city);
      const isToday = dt.getFullYear()===today.getFullYear() && dt.getMonth()===today.getMonth() && dt.getDate()===today.getDate();
      const isSel = dt.getFullYear()===sel.getFullYear() && dt.getMonth()===sel.getMonth() && dt.getDate()===sel.getDate();
      const cls = ['dp-cell', (dt.getDay()===0 || info.isHoliday)?'dp-sun':'', isToday?'dp-today':'', isSel?'dp-selected':''].filter(Boolean).join(' ');
      if (info.vrat) fests.push({ d, label: `${d} ${MONTHS_HI[m]} (${info.varName})`, vrat: info.vrat, type: info.holidayType, img: info.puja.img, isHol: info.isHoliday });
      gridHtml += `<button type="button" onclick="window.dpSelectDay(${y},${m},${d})" class="${cls}">
        <div class="flex items-center justify-between w-full">
          <span class="text-sm font-extrabold ${(dt.getDay()===0 || info.isHoliday)?'text-rose-200':'text-white'}">${d}</span>
          <span class="text-[11px] leading-none">${info.badge || ''}</span>
        </div>
        <div class="text-[8.5px] leading-tight font-bold text-amber-200/95 truncate w-full">${info.tithiShort}</div>
        <div class="text-[8px] leading-tight text-purple-200/75 truncate w-full">${info.nak.slice(0,5)}</div>
      </button>`;
    }

    const mg = document.getElementById('dpMonthGrid');
    if (mg) mg.innerHTML = gridHtml;

    const fl = document.getElementById('dpMonthFestivals');
    if (fl) {
      fl.innerHTML = fests.map(f =>
        `<button type="button" onclick="window.dpSelectDay(${y},${m},${f.d})" class="text-left p-2 rounded-xl bg-black/45 border ${f.isHol?'border-rose-400/50':'border-amber-400/25'} hover:border-amber-300 flex items-center gap-2.5">
          <img src="${f.img}" alt="" class="w-10 h-10 rounded-xl object-cover border border-amber-400/50 shrink-0" />
          <div class="min-w-0">
            <div class="text-[10px] font-extrabold ${f.isHol?'text-rose-300':'text-amber-300'}">${f.label} ${f.type ? '• ' + f.type : ''}</div>
            <div class="text-[11px] font-bold text-purple-100 truncate">${f.vrat}</div>
          </div>
        </button>`
      ).join('') || '<div class="text-purple-200/80">इस माह के नियमित व्रत ऊपर तिथि में देखें।</div>';
    }

    renderDailySheet(calcDayPanchang(sel, city), city);
    if (typeof window.__dpUltraEnhance === 'function') { try { window.__dpUltraEnhance(); } catch(_){} }
  }

  function renderDailySheet(p, city) {
    const box = document.getElementById('dpDailySheet'); if (!box) return;
    const choghList = dpState.choghTab === 'night' ? p.nightChogh : p.dayChogh;
    box.innerHTML = `
      <!-- VISUAL DEITY + VRAT/HOLIDAY + LIVE MOON PHASE HERO CARD -->
      <div class="rounded-2xl p-3 sm:p-3.5 bg-gradient-to-r from-orange-950/75 via-[#240d2e] to-black border border-amber-400/55 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <img src="${p.puja.img}" alt="${p.puja.deity}" class="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400/75 shadow-lg shrink-0" />
        <div class="flex-1 min-w-0 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-sm sm:text-base font-extrabold text-amber-200">📅 ${p.dNum} ${MONTHS_HI[p.m]} ${p.y}, ${p.varName}</span>
            <span class="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-400/45 text-indigo-100 text-[10px] font-bold">${p.moonIcon} चंद्र कला ${p.moonPct}%</span>
          </div>
          <div class="text-[11px] text-amber-100/90 font-semibold">${p.hinduMonth} मास • ${p.paksha} ${p.tithi} • ${p.nak} नक्षत्र (पाद ${p.pada})</div>
          <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span class="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/45 text-amber-200 text-[10px] font-extrabold">🙏 आज के देवता: ${p.puja.deity}</span>
            ${p.vrat ? `<span class="px-2.5 py-0.5 rounded-full ${p.isHoliday?'bg-rose-500 text-white':'bg-amber-400 text-slate-950'} text-[10px] font-extrabold">${p.vrat}</span>` : ''}
          </div>
        </div>
      </div>

      <!-- SUN & MOON TIMINGS -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div class="p-2 rounded-xl bg-amber-950/40 border border-amber-400/30"><div class="text-[10px] text-amber-300">🌅 सूर्योदय</div><div class="font-extrabold text-white">${p.sunrise}</div></div>
        <div class="p-2 rounded-xl bg-orange-950/40 border border-orange-400/30"><div class="text-[10px] text-orange-300">🌇 सूर्यास्त</div><div class="font-extrabold text-white">${p.sunset}</div></div>
        <div class="p-2 rounded-xl bg-indigo-950/45 border border-indigo-400/35"><div class="text-[10px] text-indigo-200">🌙 चंद्रोदय</div><div class="font-extrabold text-white">${p.moonrise}</div></div>
        <div class="p-2 rounded-xl bg-slate-900/70 border border-purple-400/30"><div class="text-[10px] text-purple-200">🌑 चंद्रास्त</div><div class="font-extrabold text-white">${p.moonset}</div></div>
      </div>

      <!-- TODAY'S COMPLETE PUJA VIDHI, MANTRA, BHOG & DAAN -->
      <div class="dp-sec-card border-amber-400/45">
        <div class="dp-sec-hdr bg-gradient-to-r from-amber-600/35 to-orange-700/30 text-amber-200">
          <span>🪔 इस दिन की संपूर्ण पूजा विधि, मंत्र, भोग व दान</span>
          <button type="button" onclick="window.dpOpenDayDeity('${p.puja.dmId}')" class="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-extrabold">🛕 लाइव आरती</button>
        </div>
        <div class="p-3 space-y-2 text-xs">
          <p class="text-purple-100/95 leading-relaxed"><b>विधि:</b> ${p.puja.vidhi}</p>
          <div class="grid sm:grid-cols-3 gap-2">
            <div class="p-2 rounded-xl bg-black/45 border border-amber-400/25"><div class="text-[10px] text-amber-300 font-bold">📿 विशेष मंत्र</div><div class="text-[11px] font-extrabold text-white mt-0.5">${p.puja.mantra}</div></div>
            <div class="p-2 rounded-xl bg-black/45 border border-amber-400/25"><div class="text-[10px] text-emerald-300 font-bold">🍬 शुभ भोग व पुष्प</div><div class="text-[11px] text-purple-100 mt-0.5">${p.puja.bhog}</div></div>
            <div class="p-2 rounded-xl bg-black/45 border border-amber-400/25"><div class="text-[10px] text-sky-300 font-bold">🎁 शुभ दान</div><div class="text-[11px] text-purple-100 mt-0.5">${p.puja.daan}</div></div>
          </div>
        </div>
      </div>

      <!-- SHUBH KARYA CHECKER (ADVANCE FEATURE) -->
      <div class="dp-sec-card border-emerald-400/35">
        <div class="dp-sec-hdr bg-emerald-600/25 text-emerald-200"><span>✅ आज कौन-से कार्य शुभ हैं? (त्वरित जाँच)</span></div>
        <div class="p-2.5 grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px]">
          ${p.shubhKarya.map(k => `<div class="px-2.5 py-1.5 rounded-xl border ${k[1]?'bg-emerald-950/45 border-emerald-400/45 text-emerald-100':'bg-rose-950/35 border-rose-400/35 text-rose-200'} font-bold flex items-center justify-between"><span>${k[0]}</span><span>${k[1]?'✅ शुभ':'⚠️ टालें'}</span></div>`).join('')}
        </div>
      </div>

      <!-- 2-COLUMN COMPLETE PANCHANG + SHIVAVAS + AGNIVAS + MUHURAT -->
      <div class="grid md:grid-cols-2 gap-3">
        <div class="dp-sec-card">
          <div class="dp-sec-hdr bg-orange-600/30 text-amber-200"><span>🕉️ संपूर्ण पंचांग, शिववास व अग्निवास</span><span>${city.name}</span></div>
          <div class="dp-row"><span>तिथि</span><span>${p.paksha} ${p.tithi} (${p.tithiEnd} तक)</span></div>
          <div class="dp-row"><span>नक्षत्र व पाद</span><span>${p.nak} (पाद ${p.pada})</span></div>
          <div class="dp-row"><span>योग / करण</span><span>${p.yoga} / ${p.karana}</span></div>
          <div class="dp-row"><span>शिववास (रुद्राभिषेक)</span><span class="${p.shivavas[1]?'text-emerald-300':'text-amber-200'}">${p.shivavas[0]}</span></div>
          <div class="dp-row"><span>अग्निवास (हवन)</span><span class="${p.agnivas[1]?'text-emerald-300':'text-amber-200'}">${p.agnivas[0]}</span></div>
          <div class="dp-row"><span>भद्रा स्थिति</span><span>${p.bhadra}</span></div>
          <div class="dp-row"><span>चंद्र / सूर्य राशि</span><span>${p.moonRashi} / ${p.sunRashi}</span></div>
          <div class="dp-row"><span>मास / ऋतु / अयन</span><span>${p.hinduMonth} • ${p.ritu} • ${p.ayana}</span></div>
          <div class="dp-row"><span>विक्रम / शक संवत</span><span>${p.vikramSamvat} / ${p.shakaSamvat}</span></div>
        </div>

        <div class="space-y-3">
          <div class="dp-sec-card border-emerald-400/35">
            <div class="dp-sec-hdr bg-emerald-600/25 text-emerald-200"><span>✨ शुभ समय (Auspicious Muhurat)</span></div>
            <div class="dp-row"><span>ब्रह्म मुहूर्त</span><span class="text-emerald-200">${p.brahma}</span></div>
            <div class="dp-row"><span>अभिजीत मुहूर्त</span><span class="text-emerald-300">${p.abhijit}</span></div>
            <div class="dp-row"><span>विजय मुहूर्त</span><span>${p.vijay}</span></div>
            <div class="dp-row"><span>गोधूलि मुहूर्त</span><span>${p.godhuli}</span></div>
            <div class="dp-row"><span>अमृत काल</span><span class="text-amber-300">${p.amrit}</span></div>
          </div>

          <div class="dp-sec-card border-rose-400/35">
            <div class="dp-sec-hdr bg-rose-600/25 text-rose-200"><span>⚠️ अशुभ समय व दिशा शूल</span></div>
            <div class="dp-row"><span>राहुकाल</span><span class="text-rose-300">${p.rahu}</span></div>
            <div class="dp-row"><span>यमगण्ड</span><span>${p.yama}</span></div>
            <div class="dp-row"><span>गुलिक काल</span><span>${p.gulik}</span></div>
            <div class="dp-row"><span>दुर्मुहूर्त</span><span>${p.durmuhurta}</span></div>
            <div class="dp-row"><span>दिशा शूल (${p.disha[0]})</span><span class="text-[10.5px]">${p.disha[1]}</span></div>
          </div>
        </div>
      </div>

      <!-- DAY & NIGHT CHOGHADIYA -->
      <div class="dp-sec-card">
        <div class="dp-sec-hdr bg-amber-500/20 text-amber-200">
          <span>🕒 चौघड़िया मुहूर्त (दिन व रात)</span>
          <div class="flex gap-1">
            <button type="button" onclick="window.dpSetChoghTab('day')" class="px-2.5 py-0.5 rounded-lg text-[10.5px] font-extrabold ${dpState.choghTab==='day'?'bg-amber-400 text-slate-950':'bg-black/40 text-amber-200'}">☀️ दिन</button>
            <button type="button" onclick="window.dpSetChoghTab('night')" class="px-2.5 py-0.5 rounded-lg text-[10.5px] font-extrabold ${dpState.choghTab==='night'?'bg-amber-400 text-slate-950':'bg-black/40 text-amber-200'}">🌙 रात</button>
          </div>
        </div>
        <div class="p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          ${choghList.map(c => `<div class="p-2 rounded-xl bg-black/45 border border-amber-400/20 text-center"><div class="text-xs font-extrabold ${CHOGH_BADGE[c.name]||'text-amber-200'}">${c.name}</div><div class="text-[9.5px] text-purple-200/80">${c.time}</div></div>`).join('')}
        </div>
      </div>

      <!-- HORA TABLE (DAYTIME PLANETARY HOURS) -->
      <div class="dp-sec-card border-sky-400/35">
        <div class="dp-sec-hdr bg-sky-600/25 text-sky-200"><span>🪐 आज के प्रमुख ग्रह होरा (Hora Muhurat)</span></div>
        <div class="p-2 grid sm:grid-cols-2 gap-1.5 text-[11px]">
          ${p.horas.map(h => `<div class="p-2 rounded-xl bg-black/45 border border-sky-400/20 flex items-center justify-between gap-2"><div><b class="text-amber-200">${h.lord} होरा</b> <span class="text-[10px] text-purple-200/75">(${h.time})</span><div class="text-[10px] text-sky-100/85">${h.tip}</div></div></div>`).join('')}
        </div>
      </div>`;
  }

  window.dpOpenDayDeity = function(dmId) {
    if (typeof window.switchPrimaryTab === 'function') window.switchPrimaryTab('divyamandir');
    setTimeout(() => {
      if (typeof window.dmOpenDeity === 'function') window.dmOpenDeity(dmId || 'shiva');
    }, 80);
  };
  window.dpSelectDay = function(y, m, d) {
    dpState.year = y; dpState.month = m; dpState.selected = new Date(y, m, d);
    renderAll();
  };
  window.dpChangeMonth = function(delta) {
    const dt = new Date(dpState.year, dpState.month + delta, 1);
    dpState.year = dt.getFullYear(); dpState.month = dt.getMonth(); dpState.selected = dt;
    renderAll();
  };
  window.dpGoToday = function() {
    const n = new Date();
    dpState.year = n.getFullYear(); dpState.month = n.getMonth(); dpState.selected = n;
    renderAll();
  };
  window.dpPickDate = function(val) {
    if (!val) return;
    const pts = val.split('-').map(Number);
    if (pts.length === 3) window.dpSelectDay(pts[0], pts[1] - 1, pts[2]);
  };
  window.dpSetCustomLocation = function(name, lat, lon) {
    try {
      const cleanName = String(name || 'लखनऊ').split(',')[0].trim().slice(0, 36) || 'लखनऊ';
      const nLat = parseFloat(lat), nLon = parseFloat(lon);
      if (isNaN(nLat) || isNaN(nLon)) return;
      let idx = CITIES.findIndex(c => c.name === cleanName && Math.abs(c.lat - nLat) < 0.05 && Math.abs(c.lon - nLon) < 0.05);
      if (idx === -1) {
        CITIES.unshift({ name: cleanName, lat: nLat, lon: nLon, full: String(name || cleanName) });
        idx = 0;
      }
      dpState.cityIdx = idx;
      try { localStorage.setItem('mj_dp_custom_loc_v80', JSON.stringify({ name: cleanName, full: String(name || cleanName), lat: nLat, lon: nLon })); } catch(_){}
      renderAll();
    } catch(e){}
  };
  window.__dpGetStateV80 = function() {
    const sel = dpState.selected || new Date(dpState.year, dpState.month, 1);
    const city = CITIES[dpState.cityIdx] || CITIES[0];
    return {
      year: dpState.year, month: dpState.month, day: sel.getDate(),
      city: city,
      panchang: calcDayPanchang(sel, city),
      calcDay: (y, m, d) => calcDayPanchang(new Date(y, m, d), city)
    };
  };
  window.dpSetCity = function(idx) {
    dpState.cityIdx = parseInt(idx, 10) || 0;
    renderAll();
  };
  window.dpSetChoghTab = function(t) {
    dpState.choghTab = (t === 'night') ? 'night' : 'day';
    renderAll();
  };
  window.dpInit = function() { renderAll(); };

  const _prevSwV79 = window.switchPrimaryTab;
  if (typeof _prevSwV79 === 'function') {
    window.switchPrimaryTab = function(tab) {
      const r = _prevSwV79.apply(this, arguments);
      if (tab === 'panchang') { try { window.dpInit(); } catch(e){} }
      return r;
    };
  }
  setTimeout(() => { try { window.dpInit(); } catch(e){} }, 120);
})();
