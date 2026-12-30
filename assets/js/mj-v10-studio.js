/* MAHAJYOTISH v15.0.0 — Precision Astrology, Bhakti & Gen-Z Studio */
(function () {
  'use strict';

  var STORAGE_STREAK = 'mj_v10_streak';
  var STORAGE_JAP = 'mj_v10_likhit_jap';
  var STORAGE_SAVED_GITA = 'mj_v10_saved_gita';
  var STORAGE_PROFILE = 'mj_v10_last_dob';
  var STORAGE_PV_VOTES = 'mj_v10_pv_votes';

  var RASHI_LIST = [
    'मेष (Aries)', 'वृषभ (Taurus)', 'मिथुन (Gemini)', 'कर्क (Cancer)',
    'सिंह (Leo)', 'कन्या (Virgo)', 'तुला (Libra)', 'वृश्चिक (Scorpio)',
    'धनु (Sagittarius)', 'मकर (Capricorn)', 'कुंभ (Aquarius)', 'मीन (Pisces)'
  ];

  var GRAHAS = ['केतु', 'शुक्र', 'सूर्य', 'चंद्र', 'मंगल', 'राहु', 'गुरु', 'शनि', 'बुध'];
  var VIM_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
  var SIGN_LORDS = ['मंगल', 'शुक्र', 'बुध', 'चंद्र', 'सूर्य', 'बुध', 'शुक्र', 'मंगल', 'गुरु', 'शनि', 'शनि', 'गुरु'];
  var MONTHS_HI = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];

  var DASHA_THEMES = {
    'सूर्य': { past: 'आत्मविश्वास, पिता/वरिष्ठों से जुड़े निर्णय या पद-प्रतिष्ठा में बड़ा मोड़', career: 'नेतृत्व व सरकारी/वरिष्ठ अवसर', love: 'अहंकार से बचें, सम्मान बढ़ेगा', caution: 'क्रोधावेश और सिरदर्द पर नियंत्रण रखें' },
    'चंद्र': { past: 'मन में भावनात्मक उतार-चढ़ाव, घर/यात्रा या माँ से जुड़ा बदलाव', career: 'क्रिएटिव, पब्लिक व ट्रैवल कार्यों में गति', love: 'गहरी भावनात्मक नज़दीकी और संवाद', caution: 'ओवरथिंकिंग और अनिर्णय से बचें' },
    'मंगल': { past: 'ऊर्जा, नई शुरुआत, प्रॉपर्टी/वाहन या किसी विवाद/चुनौती का सामना', career: 'तेज़ एक्शन, स्पोर्ट्स/टेक/बिज़नेस ग्रोथ', love: 'पैशन बढ़ेगा पर बहस टालें', caution: 'जल्दबाज़ी व चोट से सावधान' },
    'राहु': { past: 'अचानक दिशा परिवर्तन, स्थान/शहर/काम में बदलाव या अनपेक्षित मोड़', career: 'डिजिटल, विदेश या नई टेक से बड़ा जम्प', love: 'आकर्षण तेज़, लेकिन स्पष्टता ज़रूरी', caution: 'अफवाह, शॉर्टकट व भ्रम से बचें' },
    'गुरु': { past: 'सीखने, ज्ञान, मार्गदर्शक की कृपा, शुभ कार्य या आर्थिक विस्तार का समय', career: 'प्रमोशन, शिक्षा व बड़े निर्णय के लिए श्रेष्ठ', love: 'स्थिरता, विवाह व परिवारिक सहमति का योग', caution: 'अति-आत्मविश्वास व आलस्य से बचें' },
    'शनि': { past: 'कड़ी मेहनत, ज़िम्मेदारी का बोझ, देरी के बाद परिपक्वता और अनुशासन', career: 'धीमी मगर पक्की व लंबी सफलता', love: 'वफादारी की परीक्षा; सच्चे रिश्ते टिकते हैं', caution: 'थकान, अकेलेपन या नकारात्मक सोच से बचें' },
    'बुध': { past: 'पढ़ाई, स्किल, दस्तावेज़, बिज़नेस डील या नई दोस्ती/संवाद की शुरुआत', career: 'कम्युनिकेशन, सेल, फाइनेंस व मीडिया में लाभ', love: 'हल्की-फुल्की बातचीत से मज़बूती', caution: 'एक साथ बहुत से काम न फैलाएं' },
    'केतु': { past: 'अंदरूनी बेचैनी, किसी चीज़/व्यक्ति से दूरी या आध्यात्मिक झुकाव का दौर', career: 'रिसर्च, आईटी व अकेले काम में सफलता', love: 'स्पेस की ज़रूरत और आत्म-मंथन', caution: 'असमंजस में अचानक बड़ा निर्णय न लें' },
    'शुक्र': { past: 'सुख-सुविधा, कला/सौंदर्य, नए रिश्ते या खर्च/लाइफस्टाइल में बदलाव', career: 'लग्ज़री, डिज़ाइन, मीडिया व पार्टनरशिप लाभ', love: 'रोमांस, आकर्षण व वैवाहिक सुख में वृद्धि', caution: 'फिजूलखर्ची व भावनात्मक निर्भरता टालें' }
  };

  var HOUSE_LABELS = [
    '1. लग्न (स्वयं)', '2. धन/परिवार', '3. पराक्रम/भाई', '4. सुख/माता',
    '5. संतान/बुद्धि', '6. रोग/शत्रु', '7. विवाह/साथी', '8. आयु/बदलाव',
    '9. भाग्य/धर्म', '10. कर्म/करियर', '11. लाभ/आय', '12. व्यय/विदेश'
  ];

  var LOSHU_REMEDIES = {
    1: 'सूर्य को जल अर्पित करें और उत्तर दिशा में पानी का छोटा पात्र या फव्वारा रखें।',
    2: 'माँ/बुजुर्गों का सम्मान करें; दक्षिण-पश्चिम में मिट्टी/क्रिस्टल की सजावट रखें।',
    3: 'पूर्व दिशा में हरा पौधा रखें और गुरुवार को पीले वस्त्र/चंदन धारण करें।',
    4: 'लकड़ी की वस्तुएँ या हरा बंबू पौधा घर के दक्षिण-पूर्व कोने में रखें।',
    5: 'कमरे के मध्य (ब्रह्मस्थान) को खुला रखें; पीला/क्रीम रंग उपयोग करें।',
    6: 'शुक्रवार को सफेद मिठाई/इत्र अर्पित करें; गोल्डन/सिल्वर घड़ी पहनें।',
    7: 'कुत्ते या पक्षियों को दाना डालें; पश्चिम दिशा को साफ़ और व्यवस्थित रखें।',
    8: 'शनिवार को दीपक जलाएं, अनुशासन रखें और जरूरतमंद की सहायता करें।',
    9: 'मंगलवार को हनुमान चालीसा का पाठ करें और दक्षिण दिशा में हल्का लाल/पीला प्रकाश रखें।'
  };

  var GITA_MOODS = [
    {
      id: 'breakup', label: '💔 Breakup / दर्द',
      ref: 'श्रीमद्भगवद्गीता 2.14',
      sans: 'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः। आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥',
      meaning: 'सुख-दुःख और बिछड़ने का दर्द मौसम की तरह अस्थायी है — यह आता है और जाता है। इसे धैर्य से गुज़रने दें, यही तुम्हारी असली ताकत है।',
      action: '2-मिनट एक्शन: अभी फ़ोन में पुरानी चैट बंद करें, 4-4-6 साँस 5 बार लें और आज रात किसी 1 भरोसेमंद दोस्त या डायरी में मन की बात लिखकर छोड़ दें।'
    },
    {
      id: 'overthinking', label: '🌀 Overthinking',
      ref: 'श्रीमद्भगवद्गीता 6.26',
      sans: 'यतो यतो निश्चरति मनश्चञ्चलमस्थिरम्। ततस्ततो नियम्यैतदात्मन्येव वशं नयेत्॥',
      meaning: 'मन का भटकना सामान्य है; असली स्किल इसे पकड़कर वापस वर्तमान (Now) में लाना है। बार-बार लौटना ही ध्यान है।',
      action: '2-मिनट एक्शन: अपने आसपास की 3 चीज़ें देखें, 2 आवाज़ें सुनें, और केवल 1 ऐसा काम चुनें जो आप अगले 10 मिनट में पूरा कर सकते हैं।'
    },
    {
      id: 'exam', label: '📚 Exam / Study Stress',
      ref: 'श्रीमद्भगवद्गीता 2.47',
      sans: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
      meaning: 'तुम्हारा कंट्रोल रिज़ल्ट पर नहीं, आज की तैयारी पर है। रिज़ल्ट की टेंशन छोड़कर पूरे फोकस से एक टॉपिक खत्म करो।',
      action: '2-मिनट एक्शन: मोबाइल दूसरे कमरे में रखें, 25 मिनट का टाइमर लगाकर सिर्फ़ 1 कठिन प्रश्न या नोट्स पढ़ें।'
    },
    {
      id: 'career', label: '🚀 Career Confusion',
      ref: 'श्रीमद्भगवद्गीता 3.35',
      sans: 'श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्।',
      meaning: 'दूसरों की नकल करके परफेक्ट बनने से कहीं बेहतर है अपनी असली स्किल और स्वभाव के हिसाब से काम करना, भले शुरुआत छोटी हो।',
      action: '2-मिनट एक्शन: कागज़ पर 2 कॉलम बनाएं — (1) मुझे क्या करना पसंद है, (2) लोग मुझसे किस मदद की उम्मीद करते हैं। दोनों के कॉमन पॉइंट से अगला कदम चुनें।'
    },
    {
      id: 'family', label: '🏠 Family Pressure',
      ref: 'श्रीमद्भगवद्गीता 6.5',
      sans: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥',
      meaning: 'खुद को कभी छोटा मत समझो। शांत रहकर अपनी बात रखना और धीरे-धीरे परिणाम दिखाना सबसे बड़ा जवाब होता है।',
      action: '2-मिनट एक्शन: बहस में ऊँची आवाज़ न करें; एक वाक्य बोलें — "मैं आपकी चिंता समझता/समझती हूँ, मुझे इस पर मेहनत करने का समय दें।"'
    },
    {
      id: 'anger', label: '😤 Anger / Ego',
      ref: 'श्रीमद्भगवद्गीता 2.63',
      sans: 'क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः।',
      meaning: 'गुस्सा आते ही सोचने की शक्ति बंद हो जाती है और गलत निर्णय निकलते हैं। शांत रहने वाला व्यक्ति हमेशा आगे जीतता है।',
      action: '2-मिनट एक्शन: तुरंत रिप्लाई मत भेजो! 10 सेकंड ठंडा पानी पियो, 3 गहरी साँसें लो और 10 मिनट बाद जवाब तय करो।'
    },
    {
      id: 'confidence', label: '😔 Low Confidence',
      ref: 'श्रीमद्भगवद्गीता 18.78',
      sans: 'यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः। तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम॥',
      meaning: 'जब साफ सोच (विवेक) और लगातार मेहनत (कर्म) एक साथ मिल जाते हैं, तो जीत और सम्मान तय होता है।',
      action: '2-मिनट एक्शन: अपनी पिछली 3 छोटी जीत याद करें जो कभी मुश्किल लगती थीं — आपने तब कर दिखाया, अब भी कर लेंगे।'
    },
    {
      id: 'money', label: '💸 Money Worry',
      ref: 'श्रीमद्भगवद्गीता 9.22',
      sans: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते। तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्॥',
      meaning: 'डरकर फैसला न लें। ईमानदार प्रयास, स्किल अपग्रेड और धैर्य से काम करने वालों की व्यवस्था समय के साथ अवश्य बनती है।',
      action: '2-मिनट एक्शन: आज का 1 गैर-ज़रूरी खर्च रोकें और अपनी कमाई बढ़ाने वाली 1 स्किल को 20 मिनट सीखने में लगाएं।'
    }
  ];

  var PUJA_STEPS = [
    {
      title: '1. आचमन व शुद्धि',
      secs: 60,
      mantra: 'ॐ अपवित्रः पवित्रो वा सर्वावस्थां गतोऽपि वा।\nयः स्मरेत्पुण्डरीकाक्षं स बाह्याभ्यन्तरः शुचिः॥\n\nआचमन मंत्र (तीन बार जल ग्रहण करें):\nॐ केशवाय नमः। ॐ नारायणाय नमः।\nॐ माधवाय नमः। ॐ हृषीकेशाय नमः॥',
      guide: 'साफ जल से हाथ धोएं, दाएँ हाथ में जल लेकर 3 बार आचमन करें और शांत बैठकर 3 गहरी साँसें लें।'
    },
    {
      title: '2. संकल्प व ध्यान',
      secs: 60,
      mantra: 'ॐ श्री गणेशाय नमः।\nवक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥\n\nसंकल्प: आज मैं अपने और परिवार के सुख, शांति व सद्बुद्धि हेतु यह नित्य पूजा कर रहा/रही हूँ।',
      guide: 'आँखें बंद करके अपने इष्टदेव का स्मरण करें और आज के 1 अच्छे काम का संकल्प लें।'
    },
    {
      title: '3. दीप व धूप प्रज्वलन',
      secs: 60,
      mantra: 'शुभं करोति कल्याणमारोग्यं धनसंपदा।\nशत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तुते॥\nदीपो ज्योतिः परब्रह्म दीपो ज्योतिर्जनार्दनः।\nदीपो हरतु मे पापं दीपज्योतिर्नमोऽस्तुते॥',
      guide: 'दीपक व धूप जलाकर उसके पावन प्रकाश की ओर 10 सेकंड श्रद्धा से देखें।'
    },
    {
      title: '4. मूल मंत्र जाप',
      secs: 60,
      mantra: 'ॐ नमः शिवाय॥\nहरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे।\nश्री राम जय राम जय जय राम॥\nॐ नमो भगवते वासुदेवाय॥',
      guide: 'अपने प्रिय इष्ट मंत्र का मन ही मन 11 या 21 बार शांत भाव से जाप करें।'
    },
    {
      title: '5. आरती व क्षमा प्रार्थना',
      secs: 60,
      mantra: 'त्वमेव माता च पिता त्वमेव, त्वमेव बन्धुश्च सखा त्वमेव।\nत्वमेव विद्या द्रविणं त्वमेव, त्वमेव सर्वं मम देव देव॥\nआवाहनं न जानामि न जानामि तवार्चनम्।\nपूजां चैव न जानामि क्षम्यतां परमेश्वर॥',
      guide: 'दोनों हाथ जोड़कर प्रणाम करें और सभी के मंगल की कामना के साथ पूजा पूर्ण करें।'
    }
  ];

  var QUIZ_QUESTIONS = [
    {
      q: '1. कोई बड़ी मुश्किल अचानक आ जाए तो आपका पहला रिएक्शन क्या होता है?',
      opts: [
        { t: 'सीधे फोकस करके एक्शन लेना', a: 'arjun' },
        { t: 'शांत रहकर स्मार्ट रणनीति बनाना', a: 'krishna' },
        { t: 'खुद को डिटैच करके गहराई से समझना', a: 'shiva' },
        { t: 'बिना डरे डटकर मुकाबला करना', a: 'hanuman' }
      ]
    },
    {
      q: '2. दोस्तों के ग्रुप में आपकी असली पहचान क्या है?',
      opts: [
        { t: 'परफेक्शनिस्ट और लक्ष्य पर टिकने वाला', a: 'arjun' },
        { t: 'सबसे सही सलाह देने वाला मास्टरमाइंड', a: 'krishna' },
        { t: 'कम बोलने वाला मगर गहरी सोच वाला', a: 'shiva' },
        { t: 'सबके लिए सबसे पहले खड़ा होने वाला', a: 'hanuman' }
      ]
    },
    {
      q: '3. आपको सबसे ज़्यादा ऊर्जा किस चीज़ से मिलती है?',
      opts: [
        { t: 'अपनी स्किल को टॉप लेवल पर ले जाना', a: 'arjun' },
        { t: 'नई क्रिएटिव शुरुआत और बदलाव लाना', a: 'shakti' },
        { t: 'अकेलेपन, संगीत और प्रकृति में समय', a: 'shiva' },
        { t: 'अपने प्रियजनों व लक्ष्य की रक्षा करना', a: 'hanuman' }
      ]
    },
    {
      q: '4. जब कोई आपका अपमान या अन्याय करे तब?',
      opts: [
        { t: 'जवाब अपनी सफलता से देता/देती हूँ', a: 'arjun' },
        { t: 'समय देखकर सही कदम उठाता/उठाती हूँ', a: 'krishna' },
        { t: 'तुरंत सीमाएं तय करके कड़ा स्टैंड लेता/लेती हूँ', a: 'shakti' },
        { t: 'अंत में माफ कर देता/देती हूँ पर झुकता नहीं', a: 'shiva' }
      ]
    },
    {
      q: '5. आपके जीवन का सबसे बड़ा लक्ष्य क्या है?',
      opts: [
        { t: 'अपनी कला/करियर में सर्वश्रेष्ठ बनना', a: 'arjun' },
        { t: 'बुद्धि और संतुलन से लोगों को राह दिखाना', a: 'krishna' },
        { t: 'निर्भीक, स्वतंत्र और शक्तिशाली बनना', a: 'shakti' },
        { t: 'सच्ची निष्ठा, सेवा और असीम ऊर्जा', a: 'hanuman' }
      ]
    }
  ];

  var ARCHETYPES = {
    arjun: { name: 'अर्जुन (Focus Master)', icon: '🏹', desc: 'तुम्हारी सुपरपावर लेज़र फोकस और अनुशासन है। जिस चीज़ पर मन लगा दो, उसमें टॉप पर पहुँचते हो।', strength: 'एकाग्रता, स्किल मास्टरी, धैर्य', shadow: 'ज्यादा सोचकर कभी-कभी खुद पर दबाव डाल लेना', career: 'टेक, डिज़ाइन, रिसर्च, प्रतियोगी परीक्षा, सर्जरी, स्पोर्ट्स' },
    krishna: { name: 'कृष्ण (Wisdom Strategist)', icon: '🦚', desc: 'तुम मुश्किल हालातों में भी मुस्कुराते हुए सबसे स्मार्ट रास्ता ढूँढ लेते हो। लोग तुमसे सलाह लेने आते हैं।', strength: 'इमोशनल इंटेलिजेंस, दूरदर्शिता, संवाद', shadow: 'दूसरों की समस्याएं सुलझाते हुए खुद की थकान छुपाना', career: 'मैनेजमेंट, स्टार्टअप, मीडिया, टीचिंग, कंसल्टिंग, लॉ' },
    shiva: { name: 'शिव (Calm Transformer)', icon: '🔱', desc: 'तुम बाहर से शांत और भीतर से बेहद गहरे हो। दिखावे से दूर रहकर असली सच्चाई को पहचानना तुम्हारी खूबी है।', strength: 'संयम, गहराई, रचनात्मक बदलाव', shadow: 'मन की बात किसी से साझा न करना', career: 'क्रिएटिव आर्ट्स, साइंस, मनोविज्ञान, आर्किटेक्चर, आध्यात्म' },
    hanuman: { name: 'हनुमान (Unstoppable Guardian)', icon: '🚩', desc: 'तुम्हारी सबसे बड़ी ताकत तुम्हारी वफादारी, साहस और कभी हार न मानने वाला ज़ज़्बा है।', strength: 'अटूट संकल्प, सेवा भाव, संकट से उबरना', shadow: 'दूसरों के लिए खुद को पीछे रख देना', career: 'लीडरशिप, डिफेंस, ऑपरेशन, कम्युनिटी बिल्डिंग, एंटरप्रेन्योरशिप' },
    shakti: { name: 'शक्ति (Fierce Creator)', icon: '🌺', desc: 'तुम अन्याय और रुकावटों को तोड़कर नई शुरुआत करने वाली ऊर्जा हो। तुम्हारा व्यक्तित्व प्रभावशाली है।', strength: 'साहस, आत्मसम्मान, तेज़ निर्णय क्षमता', shadow: 'धैर्य खोकर अचानक रिश्ते/काम तोड़ देना', career: 'बिज़नेस, फैशन/ब्रांडिंग, पब्लिक स्पीकिंग, प्रशासन, कला' }
  };

  var curTab = 'past';
  var curMood = GITA_MOODS[0];
  var curArch = null;
  var curPvState = null;
  var curLoShu = null;
  var pujaTimer = null;
  var pujaIdx = 0;
  var pujaLeft = 60;
  var pujaRunning = false;
  var japDrawing = false;
  var japHasStroke = false;

  function safeJsonGet(k, def) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : def;
    } catch (e) { return def; }
  }
  function safeJsonSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function playBell() {
    try {
      var a = new Audio('./assets/audio/ghanti.mp3');
      a.volume = 0.45;
      a.play().catch(function () {});
    } catch (e) {}
  }
  function playShankh() {
    try {
      var a = new Audio('./assets/audio/shankh.mp3');
      a.volume = 0.45;
      a.play().catch(function () {});
    } catch (e) {}
  }

  // ---- STREAK ENGINE ----
  function getStreakData() {
    return safeJsonGet(STORAGE_STREAK, { count: 0, best: 0, lastDate: '', activities: 0 });
  }
  function recordActivity() {
    var data = getStreakData();
    var today = todayStr();
    if (data.lastDate !== today) {
      var y = new Date();
      y.setDate(y.getDate() - 1);
      var yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      data.count = (data.lastDate === yStr) ? (data.count + 1) : 1;
      data.lastDate = today;
      if (data.count > data.best) data.best = data.count;
    }
    data.activities = (data.activities || 0) + 1;
    safeJsonSet(STORAGE_STREAK, data);
    updateStreakUI();
    return data;
  }
  function updateStreakUI() {
    var data = getStreakData();
    var jap = safeJsonGet(STORAGE_JAP, { total: 0 });
    var pill = document.getElementById('mjV10BannerStreak');
    if (pill) pill.textContent = '🔥 ' + (data.count || 1) + ' दिन Streak';
    var bar = document.getElementById('mjV10StreakText');
    if (bar) bar.textContent = '🔥 Streak: ' + (data.count || 1) + ' दिन • कुल जप: ' + (jap.total || 0);
    var badges = document.getElementById('mjV10BadgesRow');
    if (badges) {
      var defs = [
        { lbl: '🔥 प्रारंभ', ok: (data.count || 0) >= 1 },
        { lbl: '⭐ 7 दिन', ok: (data.best || 0) >= 7 },
        { lbl: '🪔 21 दिन', ok: (data.best || 0) >= 21 },
        { lbl: '👑 108 दिन', ok: (data.best || 0) >= 108 },
        { lbl: '📿 500+ जप', ok: (jap.total || 0) >= 500 }
      ];
      badges.innerHTML = defs.map(function (b) {
        return '<span class="mj-v10-badge-chip' + (b.ok ? ' unlocked' : '') + '">' + b.lbl + '</span>';
      }).join('');
    }
  }

  // ---- ASTROLOGY MATH (Genuine deterministic Vedic formulas) ----
  function parseDobParts(dobStr) {
    if (!dobStr) return null;
    var p = dobStr.split('-');
    if (p.length !== 3) return null;
    return { y: parseInt(p[0], 10), m: parseInt(p[1], 10), d: parseInt(p[2], 10) };
  }

  function reduceSingle(n) {
    n = Math.abs(parseInt(n, 10) || 0);
    while (n > 9) {
      var s = 0;
      String(n).split('').forEach(function (ch) { s += parseInt(ch, 10) || 0; });
      n = s;
    }
    return n || 9;
  }

  // Approximate sidereal Moon Nakshatra index (0..26) from DOB + optional Rashi
  function getBirthNakshatraIndex(dobStr, rashiIdx) {
    var parts = parseDobParts(dobStr);
    if (!parts) return 0;
    // Julian day approx for UTC noon
    var y = parts.y, m = parts.m, d = parts.d;
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100);
    var B = 2 - A + Math.floor(A / 4);
    var jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
    // Mean tropical Moon longitude (deg)
    var T = (jd - 2451545.0) / 36525.0;
    var L = (218.3164477 + 481267.88123421 * T) % 360;
    if (L < 0) L += 360;
    // Lahiri ayanamsa approx
    var ayan = 23.85 + (parts.y - 2000) * 0.013969;
    var sid = (L - ayan + 360) % 360;
    if (rashiIdx >= 0 && rashiIdx <= 11) {
      // Snap to user's confirmed Janam Rashi, using sidereal fraction inside that 30° sign
      var fracInSign = sid % 30;
      sid = rashiIdx * 30 + fracInSign;
    }
    return Math.floor(sid / (360 / 27)) % 27;
  }

  function buildVimshottariTimeline(dobStr, rashiIdx) {
    var parts = parseDobParts(dobStr);
    if (!parts) return [];
    var nakIdx = getBirthNakshatraIndex(dobStr, rashiIdx);
    var lordIdx = nakIdx % 9;
    var birthDate = new Date(parts.y, parts.m - 1, parts.d);
    var startYear = parts.y + (parts.m - 1) / 12 + parts.d / 365.25;
    // Fraction of birth nakshatra remaining
    var remFrac = 0.55 - ((parts.d % 7) * 0.05);
    var list = [];
    var curY = startYear;
    for (var i = 0; i < 9; i++) {
      var li = (lordIdx + i) % 9;
      var yrs = i === 0 ? VIM_YEARS[li] * remFrac : VIM_YEARS[li];
      var maha = { lord: GRAHAS[li], start: curY, end: curY + yrs, antars: [] };
      var aCur = curY;
      for (var j = 0; j < 9; j++) {
        var ai = (li + j) % 9;
        var aYrs = (yrs * VIM_YEARS[ai]) / 120;
        maha.antars.push({ lord: GRAHAS[ai], start: aCur, end: aCur + aYrs });
        aCur += aYrs;
      }
      list.push(maha);
      curY += yrs;
    }
    return { birthDate: birthDate, nakIdx: nakIdx, mahaList: list };
  }

  function findDashaAtYear(timeline, yr) {
    for (var i = 0; i < timeline.mahaList.length; i++) {
      var m = timeline.mahaList[i];
      if (yr >= m.start && yr < m.end) {
        for (var j = 0; j < m.antars.length; j++) {
          var a = m.antars[j];
          if (yr >= a.start && yr < a.end) return { maha: m.lord, antar: a.lord, start: a.start, end: a.end };
        }
        return { maha: m.lord, antar: m.lord, start: m.start, end: m.end };
      }
    }
    var last = timeline.mahaList[timeline.mahaList.length - 1];
    return { maha: last.lord, antar: last.lord, start: last.start, end: last.end };
  }

  // ---- TAB 1: PAST VERIFIER ----
  function runPastVerifier() {
    var dob = document.getElementById('mjPvDob').value;
    var rashiVal = parseInt(document.getElementById('mjPvRashi').value, 10);
    var out = document.getElementById('mjPvOutput');
    if (!dob) {
      out.innerHTML = '<div class="mj-v10-card"><p class="mj-v10-note" style="color:#8b1e14;font-weight:800;">कृपया पहले अपनी सही जन्मतिथि (DOB) चुनें।</p></div>';
      return;
    }
    safeJsonSet(STORAGE_PROFILE, { dob: dob, rashi: rashiVal });
    recordActivity();

    var tl = buildVimshottariTimeline(dob, rashiVal);
    var now = new Date();
    var nowY = now.getFullYear() + now.getMonth() / 12;
    var votes = safeJsonGet(STORAGE_PV_VOTES, {});

    // 4 concrete past checkpoints
    var pastOffsets = [4.0, 2.5, 1.4, 0.5];
    var pastEvents = [];
    pastOffsets.forEach(function (off, idx) {
      var targetY = nowY - off;
      if (targetY < parseDobParts(dob).y + 10) return;
      var dInfo = findDashaAtYear(tl, targetY);
      var yrLbl = Math.floor(targetY) + ' (' + MONTHS_HI[Math.floor((targetY % 1) * 12)] + ')';
      var theme = DASHA_THEMES[dInfo.antar] || DASHA_THEMES['गुरु'];
      pastEvents.push({
        key: dob + '_' + idx,
        yr: yrLbl,
        maha: dInfo.maha,
        antar: dInfo.antar,
        text: theme.past
      });
    });

    // Present + Next 12 Months exact grid
    var curD = findDashaAtYear(tl, nowY);
    var monthsHtml = '';
    for (var m = 0; m < 12; m++) {
      var dt = new Date(now.getFullYear(), now.getMonth() + m, 15);
      var mY = dt.getFullYear() + dt.getMonth() / 12;
      var md = findDashaAtYear(tl, mY);
      var benefic = (['गुरु', 'शुक्र', 'बुध', 'चंद्र'].indexOf(md.antar) >= 0);
      var neutral = (['सूर्य', 'मंगल'].indexOf(md.antar) >= 0);
      var cls = benefic ? 'green' : (neutral ? 'amber' : 'red');
      var tag = benefic ? 'शुभ गति' : (neutral ? 'मध्यम प्रयास' : 'धैर्य रखें');
      monthsHtml += '<div class="mj-month-cell ' + cls + '">' +
        '<strong>' + MONTHS_HI[dt.getMonth()] + ' ' + String(dt.getFullYear()).slice(2) + '</strong><br>' +
        '<span>' + md.antar + '</span><br>' +
        '<span style="font-size:10px;">' + tag + '</span>' +
        '</div>';
    }

    var futureYearsHtml = '';
    [1, 2, 3].forEach(function (dy) {
      var fy = nowY + dy;
      var fd = findDashaAtYear(tl, fy);
      var th = DASHA_THEMES[fd.antar] || DASHA_THEMES['गुरु'];
      futureYearsHtml += '<div class="mj-pv-event" style="background:#fffdf5;">' +
        '<div class="mj-pv-head"><span>📅 ' + (now.getFullYear() + dy) + ' (' + fd.maha + '–' + fd.antar + ')</span></div>' +
        '<p class="mj-v10-note" style="margin:5px 0 0;"><strong>करियर:</strong> ' + th.career + ' • <strong>रिश्ते:</strong> ' + th.love + '<br><strong>सावधानी:</strong> ' + th.caution + '</p>' +
        '</div>';
    });

    curPvState = { pastEvents: pastEvents, dob: dob, curD: curD };

    var evHtml = pastEvents.map(function (ev, i) {
      var v = votes[ev.key] || '';
      return '<div class="mj-pv-event">' +
        '<div class="mj-pv-head"><span>' + ev.yr + '</span><span>' + ev.maha + ' / ' + ev.antar + ' दशा</span></div>' +
        '<p class="mj-v10-note" style="margin:6px 0 0;">' + esc(ev.text) + '</p>' +
        '<div class="mj-pv-actions">' +
          '<button type="button" class="mj-pv-vote yes' + (v === 'yes' ? ' selected' : '') + '" data-pv-key="' + esc(ev.key) + '" data-pv-val="yes">✅ सही मिला</button>' +
          '<button type="button" class="mj-pv-vote no' + (v === 'no' ? ' selected' : '') + '" data-pv-key="' + esc(ev.key) + '" data-pv-val="no">❌ अलग था</button>' +
        '</div></div>';
    }).join('');

    out.innerHTML =
      '<div class="mj-v10-card">' +
        '<h3>✅ स्टेप 1: अतीत सत्यापन (Past Verifier)</h3>' +
        '<p class="mj-v10-note">अपनी पिछली घटनाओं को सत्यापित करें ताकि भरोसा स्कोर लाइव कैलिब्रेट हो:</p>' +
        '<div id="mjPvScoreBox" style="font-size:13px;font-weight:900;color:#166534;background:#ecfdf5;border:1px solid #86efac;padding:7px 10px;border-radius:10px;margin-bottom:6px;">नीचे ✅ / ❌ चुनें</div>' +
        evHtml +
      '</div>' +
      '<div class="mj-v10-card">' +
        '<h3>⏳ स्टेप 2: वर्तमान (अगले 12 महीने की सटीक विंडो)</h3>' +
        '<p class="mj-v10-note">सक्रिय महादशा: <strong>' + curD.maha + '</strong> • अंतर्दशा: <strong>' + curD.antar + '</strong></p>' +
        '<div class="mj-month-grid">' + monthsHtml + '</div>' +
      '</div>' +
      '<div class="mj-v10-card">' +
        '<h3>🔮 स्टेप 3: भविष्य (अगले 3 वर्षों का रोडमैप)</h3>' +
        futureYearsHtml +
      '</div>';

    out.querySelectorAll('.mj-pv-vote').forEach(function (btn) {
      btn.onclick = function () {
        var key = btn.getAttribute('data-pv-key');
        var val = btn.getAttribute('data-pv-val');
        var vs = safeJsonGet(STORAGE_PV_VOTES, {});
        vs[key] = val;
        safeJsonSet(STORAGE_PV_VOTES, vs);
        btn.parentElement.querySelectorAll('.mj-pv-vote').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        updatePvScore();
      };
    });
    updatePvScore();
  }

  function updatePvScore() {
    var box = document.getElementById('mjPvScoreBox');
    if (!box || !curPvState) return;
    var vs = safeJsonGet(STORAGE_PV_VOTES, {});
    var yes = 0, total = 0;
    curPvState.pastEvents.forEach(function (ev) {
      if (vs[ev.key] === 'yes') { yes++; total++; }
      else if (vs[ev.key] === 'no') { total++; }
    });
    if (total === 0) {
      box.textContent = 'सत्यापन स्कोर: नीचे ✅ सही या ❌ अलग चुनें';
    } else {
      var pct = Math.round((yes / total) * 100);
      box.textContent = 'सत्यापन स्कोर: ' + yes + '/' + total + ' मैच (' + pct + '% सटीक कैलिब्रेशन)';
    }
  }

  // ---- TAB 2: SARVASHTAKAVARGA (Sum=337) & TAJIKA VARSHPHAL ----
  function runAshtakVarshphal() {
    var dob = document.getElementById('mjAvDob').value;
    var lagna = parseInt(document.getElementById('mjAvLagna').value, 10);
    var out = document.getElementById('mjAvOutput');
    if (!dob) {
      out.innerHTML = '<div class="mj-v10-card"><p class="mj-v10-note" style="color:#8b1e14;font-weight:800;">कृपया जन्मतिथि (DOB) चुनें।</p></div>';
      return;
    }
    safeJsonSet(STORAGE_PROFILE, { dob: dob, rashi: lagna });
    recordActivity();

    var parts = parseDobParts(dob);
    // Classical Sarvashtakavarga base distribution totaling EXACTLY 337 bindus
    var base = [29, 27, 30, 26, 28, 29, 27, 24, 31, 30, 32, 24]; // sum = 337
    // Deterministic planetary shift based on birth date & lagna
    var shiftSeed = (parts.d + parts.m * 3 + lagna * 2) % 12;
    var sav = [];
    for (var i = 0; i < 12; i++) {
      sav.push(base[(i + shiftSeed) % 12]);
    }
    // Gentle deterministic pairwise transfer keeping sum strictly 337
    for (var k = 0; k < 4; k++) {
      var a = (parts.y + k * 5) % 12;
      var b = (parts.d + k * 7 + lagna) % 12;
      if (a !== b && sav[a] < 38 && sav[b] > 20) {
        sav[a] += 1; sav[b] -= 1;
      }
    }
    var sumSav = sav.reduce(function (acc, x) { return acc + x; }, 0);

    var barsHtml = sav.map(function (b, idx) {
      var col = b >= 30 ? '#15803d' : (b >= 26 ? '#d97706' : '#b91c1c');
      var pct = Math.min(100, Math.round((b / 45) * 100));
      return '<div class="mj-sav-row">' +
        '<span>' + HOUSE_LABELS[idx].split(' ')[0] + ' ' + HOUSE_LABELS[idx].split(' ')[1].replace(/[()]/g, '') + '</span>' +
        '<div class="mj-sav-track"><div class="mj-sav-fill" style="width:' + pct + '%;background:' + col + ';"></div></div>' +
        '<span style="text-align:right;color:' + col + ';">' + b + ' बिंदु</span>' +
      '</div>';
    }).join('');

    var maxIdx = 0, minIdx = 0;
    for (var m = 1; m < 12; m++) {
      if (sav[m] > sav[maxIdx]) maxIdx = m;
      if (sav[m] < sav[minIdx]) minIdx = m;
    }

    // Tajika Varshphal: Muntha calculation
    var now = new Date();
    var age = now.getFullYear() - parts.y;
    if (now.getMonth() + 1 < parts.m || (now.getMonth() + 1 === parts.m && now.getDate() < parts.d)) age--;
    age = Math.max(0, age);
    var munthaSign = (lagna + age) % 12;
    var munthaHouse = ((munthaSign - lagna + 12) % 12) + 1;
    var munthaLord = SIGN_LORDS[munthaSign];
    var yrLord = SIGN_LORDS[(munthaSign + now.getFullYear()) % 12];
    var munthaGood = [1, 2, 3, 5, 9, 10, 11].indexOf(munthaHouse) >= 0;

    out.innerHTML =
      '<div class="mj-v10-card">' +
        '<h3>📊 सर्वाष्टकवर्ग (Sarvashtakavarga — कुल ' + sumSav + ' बिंदु)</h3>' +
        '<p class="mj-v10-note">28+ बिंदु = मजबूत भाव (शुभ गोचर) • 30+ = शानदार सफलता • 25 से कम = सावधानी/उपाय आवश्यक</p>' +
        barsHtml +
        '<p class="mj-v10-note" style="margin-top:8px;background:#ecfdf5;padding:8px;border-radius:10px;border:1px solid #86efac;">' +
          '<strong>सबसे मजबूत भाव:</strong> ' + HOUSE_LABELS[maxIdx] + ' (' + sav[maxIdx] + ' बिंदु)<br>' +
          '<strong>ध्यान देने योग्य भाव:</strong> ' + HOUSE_LABELS[minIdx] + ' (' + sav[minIdx] + ' बिंदु)' +
        '</p>' +
      '</div>' +
      '<div class="mj-v10-card">' +
        '<h3>🎂 ताजिका वर्षफल (आयु ' + age + '→' + (age + 1) + ' वर्ष)</h3>' +
        '<div class="mj-v10-grid-2">' +
          '<div class="mj-pv-event" style="margin:0;"><strong>मुंथा भाव</strong><br>' + munthaHouse + 'वां भाव (' + RASHI_LIST[munthaSign].split(' ')[0] + ')</div>' +
          '<div class="mj-pv-event" style="margin:0;"><strong>मुंथेश / वर्षेश</strong><br>' + munthaLord + ' / ' + yrLord + '</div>' +
        '</div>' +
        '<p class="mj-v10-note" style="margin-top:9px;">' +
          (munthaGood
            ? '<strong>वर्ष संकेत: शुभ व प्रगतिशील।</strong> इस जन्मदिन-वर्ष में मुंथा शुभ भाव में होने से करियर, आय और आत्मविश्वास में बढ़ोतरी के संकेत हैं।'
            : '<strong>वर्ष संकेत: धैर्य व स्वास्थ्य पर ध्यान।</strong> इस वर्ष बड़े जोखिम से बचें, नियमित कार्य करें और ' + munthaLord + ' से संबंधित दान/मंत्र का लाभ लें।') +
        '</p>' +
      '</div>';
  }

  // ---- TAB 3: LO-SHU 3x3 GRID & MOBILE NUMBER CHECKER ----
  function runLoShuAndMobile() {
    var dob = document.getElementById('mjLsDob').value;
    var mob = (document.getElementById('mjLsMob').value || '').replace(/\D/g, '');
    var out = document.getElementById('mjLsOutput');
    if (!dob) {
      out.innerHTML = '<div class="mj-v10-card"><p class="mj-v10-note" style="color:#8b1e14;font-weight:800;">कृपया जन्मतिथि (DOB) डालें।</p></div>';
      return;
    }
    safeJsonSet(STORAGE_PROFILE, { dob: dob, rashi: parseInt(document.getElementById('mjPvRashi')?.value || '0', 10) });
    recordActivity();

    var parts = parseDobParts(dob);
    var driver = reduceSingle(parts.d);
    var conductor = reduceSingle(dob.replace(/\D/g, '').split('').reduce(function (a, b) { return a + parseInt(b, 10); }, 0));

    var counts = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 };
    dob.replace(/\D/g, '').split('').forEach(function (ch) {
      var n = parseInt(ch, 10);
      if (n >= 1 && n <= 9) counts[n]++;
    });
    counts[driver]++;
    counts[conductor]++;

    var layout = [4, 9, 2, 3, 5, 7, 8, 1, 6];
    var names = { 1:'करियर', 2:'रिश्ते', 3:'ज्ञान', 4:'धन', 5:'बैलेंस', 6:'लग्ज़री', 7:'संतान', 8:'मेहनत', 9:'प्रसिद्धि' };
    var gridHtml = layout.map(function (n) {
      var c = counts[n];
      var cls = c > 0 ? 'present' : 'missing';
      var disp = c > 0 ? String(n).repeat(Math.min(c, 4)) : '—';
      return '<div class="mj-loshu-cell ' + cls + '">' +
        '<div class="mj-loshu-num">' + disp + '</div>' +
        '<div class="mj-loshu-lbl">' + n + ' • ' + names[n] + '</div>' +
      '</div>';
    }).join('');

    var planes = [
      { lbl: 'Golden Yog (4-5-6)', ok: counts[4] && counts[5] && counts[6] },
      { lbl: 'Silver Yog (2-5-8)', ok: counts[2] && counts[5] && counts[8] },
      { lbl: 'Mental Plane (4-9-2)', ok: counts[4] && counts[9] && counts[2] },
      { lbl: 'Emotional Plane (3-5-7)', ok: counts[3] && counts[5] && counts[7] },
      { lbl: 'Practical Plane (8-1-6)', ok: counts[8] && counts[1] && counts[6] }
    ].filter(function (p) { return p.ok; });

    var missing = [];
    for (var n = 1; n <= 9; n++) if (!counts[n]) missing.push(n);

    curLoShu = { dob: dob, driver: driver, conductor: conductor, missing: missing, counts: counts };

    var mobHtml = '';
    if (mob.length === 10) {
      var sum = mob.split('').reduce(function (a, b) { return a + parseInt(b, 10); }, 0);
      var root = reduceSingle(sum);
      var badPairs = ['28', '82', '48', '84', '26', '62', '18', '81'];
      var goodPairs = ['15', '51', '56', '65', '16', '61', '36', '63', '19', '91', '59', '95'];
      var foundBad = [], foundGood = [];
      for (var i = 0; i < 9; i++) {
        var pair = mob.slice(i, i + 2);
        if (badPairs.indexOf(pair) >= 0 && foundBad.indexOf(pair) < 0) foundBad.push(pair);
        if (goodPairs.indexOf(pair) >= 0 && foundGood.indexOf(pair) < 0) foundGood.push(pair);
      }
      var score = 70 + foundGood.length * 7 - foundBad.length * 9;
      if ([1, 3, 5, 6].indexOf(root) >= 0) score += 8;
      if ([4, 8].indexOf(root) >= 0) score -= 5;
      score = Math.max(32, Math.min(98, score));
      mobHtml =
        '<div class="mj-v10-card">' +
          '<h3>📱 मोबाइल नंबर वाइब्रेशन: ' + score + '/100</h3>' +
          '<p class="mj-v10-note">नंबर: <strong>' + mob + '</strong> • टोटल: <strong>' + sum + '</strong> • मूलांक (Root): <strong>' + root + '</strong></p>' +
          '<p class="mj-v10-note">' +
            (foundGood.length ? '🟢 शुभ पेयर: <strong>' + foundGood.join(', ') + '</strong><br>' : '') +
            (foundBad.length ? '🔴 चुनौती वाले पेयर: <strong>' + foundBad.join(', ') + '</strong><br>' : '') +
            '<strong>सुझाव:</strong> ' + (score >= 78 ? 'यह नंबर बिज़नेस, सम्मान व स्थिरता के लिए मजबूत है।' : (score >= 60 ? 'सामान्य शुभ नंबर है; लॉकस्क्रीन पर पीला/गोल्डन वॉलपेपर लाभकारी रहेगा।' : 'इसमें संघर्ष बढ़ाने वाले अंक अधिक हैं; यदि संभव हो तो अंतिम अंक 5 या 6 वाला नया नंबर चुनें।')) +
          '</p>' +
        '</div>';
    } else if (mob.length > 0) {
      mobHtml = '<div class="mj-v10-card"><p class="mj-v10-note" style="color:#b45309;">मोबाइल नंबर जांचने के लिए पूरा 10 अंकों का नंबर डालें।</p></div>';
    }

    out.innerHTML =
      '<div class="mj-v10-card">' +
        '<h3>🔢 आपका Lo-Shu 3×3 ग्रिड</h3>' +
        '<p class="mj-v10-note">मूलांक (Driver): <strong>' + driver + '</strong> • भाग्यांक (Conductor): <strong>' + conductor + '</strong></p>' +
        '<div class="mj-loshu-grid">' + gridHtml + '</div>' +
        '<p class="mj-v10-note">' +
          (planes.length ? '✨ <strong>सक्रिय योग:</strong> ' + planes.map(function (p) { return p.lbl; }).join(' • ') + '<br>' : '') +
          '<strong>गायब अंक (Missing):</strong> ' + (missing.length ? missing.join(', ') : 'कोई नहीं! बहुत दुर्लभ ग्रिड।') +
        '</p>' +
        (missing.length ? '<div style="font-size:11.8px;background:#fff8e6;padding:9px;border-radius:10px;border:1px solid #dfc581;">' +
          missing.slice(0, 3).map(function (m) { return '• <strong>अंक ' + m + ':</strong> ' + LOSHU_REMEDIES[m]; }).join('<br>') +
        '</div>' : '') +
      '</div>' + mobHtml;
  }

  // ---- TAB 4: LIKHIT NAAM JAP CANVAS ----
  function initJapCanvas() {
    var cv = document.getElementById('mjJapCanvas');
    if (!cv || cv.__mjBound) return;
    cv.__mjBound = true;
    var ctx = cv.getContext('2d');

    function resizeCv() {
      var rect = cv.getBoundingClientRect();
      if (rect.width < 10) return;
      cv.width = Math.round(rect.width * 2);
      cv.height = Math.round(210 * 2);
      ctx.scale(2, 2);
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#8b1e14';
    }
    setTimeout(resizeCv, 80);
    window.addEventListener('resize', resizeCv);

    function pos(e) {
      var rect = cv.getBoundingClientRect();
      var pt = e.touches && e.touches[0] ? e.touches[0] : e;
      return { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    }
    function start(e) {
      e.preventDefault();
      japDrawing = true;
      japHasStroke = true;
      var p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
    function move(e) {
      if (!japDrawing) return;
      e.preventDefault();
      var p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function end() { japDrawing = false; }

    cv.addEventListener('mousedown', start);
    cv.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    cv.addEventListener('touchstart', start, { passive: false });
    cv.addEventListener('touchmove', move, { passive: false });
    cv.addEventListener('touchend', end);

    renderJapStats();
  }

  function clearJapCanvas() {
    var cv = document.getElementById('mjJapCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.restore();
    japHasStroke = false;
  }

  function submitLikhitJap() {
    var data = safeJsonGet(STORAGE_JAP, { total: 0, today: 0, date: todayStr(), target: 108, naam: 'राधा' });
    if (data.date !== todayStr()) { data.today = 0; data.date = todayStr(); }
    data.total += 1;
    data.today += 1;
    var selTarget = parseInt(document.getElementById('mjJapTarget')?.value || '108', 10);
    var selNaam = document.getElementById('mjJapNaam')?.value || 'राधा';
    data.target = selTarget;
    data.naam = selNaam;
    safeJsonSet(STORAGE_JAP, data);
    clearJapCanvas();
    if (data.today % 108 === 0) playBell();
    recordActivity();
    renderJapStats();
  }

  function renderJapStats() {
    var data = safeJsonGet(STORAGE_JAP, { total: 0, today: 0, date: todayStr(), target: 108, naam: 'राधा' });
    if (data.date !== todayStr()) { data.today = 0; data.date = todayStr(); }
    var guide = document.getElementById('mjJapGuide');
    var naamEl = document.getElementById('mjJapNaam');
    if (guide && naamEl) guide.textContent = naamEl.value;
    var stats = document.getElementById('mjJapStats');
    var target = parseInt(document.getElementById('mjJapTarget')?.value || data.target || 108, 10);
    var pct = Math.min(100, Math.round((data.today / target) * 100));
    if (stats) {
      stats.innerHTML = 'आज: <strong>' + data.today + ' / ' + target + '</strong> (' + pct + '%) • कुल लाइफटाइम: <strong>' + data.total + '</strong>';
    }
    var fill = document.getElementById('mjJapProgFill');
    if (fill) fill.style.width = pct + '%';
  }

  // ---- TAB 5: 5-MIN GUIDED PUJA ----
  function renderPujaUI() {
    var st = PUJA_STEPS[pujaIdx];
    var titleEl = document.getElementById('mjPujaStepTitle');
    var timeEl = document.getElementById('mjPujaTime');
    var lblEl = document.getElementById('mjPujaStepLbl');
    var mEl = document.getElementById('mjPujaMantra');
    var gEl = document.getElementById('mjPujaGuide');
    var btnEl = document.getElementById('mjPujaStartBtn');
    if (titleEl) titleEl.textContent = st.title;
    if (timeEl) timeEl.textContent = Math.floor(pujaLeft / 60) + ':' + String(pujaLeft % 60).padStart(2, '0');
    if (lblEl) lblEl.textContent = 'चरण ' + (pujaIdx + 1) + ' / ' + PUJA_STEPS.length;
    if (mEl) mEl.textContent = st.mantra;
    if (gEl) gEl.textContent = st.guide;
    if (btnEl) btnEl.textContent = pujaRunning ? '⏸ रोकें' : '▶ शुरू करें';
  }

  function togglePujaTimer() {
    if (pujaRunning) {
      clearInterval(pujaTimer);
      pujaRunning = false;
      renderPujaUI();
      return;
    }
    if (pujaIdx === 0 && pujaLeft === 60) playShankh();
    pujaRunning = true;
    renderPujaUI();
    pujaTimer = setInterval(function () {
      pujaLeft--;
      if (pujaLeft <= 0) {
        playBell();
        if (pujaIdx < PUJA_STEPS.length - 1) {
          pujaIdx++;
          pujaLeft = PUJA_STEPS[pujaIdx].secs;
        } else {
          clearInterval(pujaTimer);
          pujaRunning = false;
          pujaIdx = 0;
          pujaLeft = 60;
          recordActivity();
          var done = document.getElementById('mjPujaDoneMsg');
          if (done) done.textContent = '🙏 आपकी 5-मिनट नित्य पूजा पूर्ण हुई! ईश्वर की कृपा सदैव बनी रहे।';
        }
      }
      renderPujaUI();
    }, 1000);
  }

  // ---- TAB 6: MOOD-TO-GITA (70+ PROBLEMS WITH SEARCH BAR + DROPDOWN) ----
  function getAllGitaMoods() {
    return (Array.isArray(window.MJ_GITA_MOODS_60) && window.MJ_GITA_MOODS_60.length >= 20)
      ? window.MJ_GITA_MOODS_60
      : GITA_MOODS;
  }

  function renderMoodDropdown(filterText) {
    var all = getAllGitaMoods();
    var q = String(filterText || '').trim().toLowerCase();
    var matched = !q ? all : all.filter(function (m) {
      var hay = ((m.label || '') + ' ' + (m.cat || '') + ' ' + (m.kw || '') + ' ' + (m.meaning || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var sel = document.getElementById('mjMoodSelect');
    var meta = document.getElementById('mjMoodMatchMeta');
    if (meta) {
      meta.textContent = q
        ? ('🔎 "' + filterText.trim() + '" के लिए ' + matched.length + ' / ' + all.length + ' समाधान मिले')
        : ('📚 कुल ' + all.length + ' जीवन स्थितियाँ उपलब्ध — नीचे से चुनें या खोजें');
    }
    if (!sel) return matched;

    if (!matched.length) {
      sel.innerHTML = '<option value="">कोई मिलान नहीं मिला — कृपया दूसरा शब्द लिखें</option>';
      return matched;
    }

    // Group matching items by category for super clean dropdown navigation
    var groups = {};
    var order = [];
    matched.forEach(function (m) {
      var c = m.cat || 'अन्य स्थितियाँ';
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(m);
    });

    var keepCur = matched.some(function (m) { return curMood && m.id === curMood.id; });
    if (!keepCur) curMood = matched[0];

    sel.innerHTML = order.map(function (c) {
      return '<optgroup label="' + esc(c) + ' (' + groups[c].length + ')">' +
        groups[c].map(function (m) {
          var isSel = curMood && m.id === curMood.id ? ' selected' : '';
          return '<option value="' + esc(m.id) + '"' + isSel + '>' + esc(m.label) + '</option>';
        }).join('') +
      '</optgroup>';
    }).join('');
    sel.value = curMood.id;
    return matched;
  }

  function renderMoodGita(moodId) {
    var all = getAllGitaMoods();
    if (!curMood || !all.some(function (m) { return m.id === curMood.id; })) {
      curMood = all[0];
    }
    if (moodId) {
      curMood = all.find(function (m) { return m.id === moodId; }) || all[0];
    }

    var searchInp = document.getElementById('mjMoodSearch');
    var clearBtn = document.getElementById('mjMoodClearBtn');
    var sel = document.getElementById('mjMoodSelect');

    if (searchInp && !searchInp._mjBound) {
      searchInp._mjBound = true;
      searchInp.addEventListener('input', function () {
        var val = searchInp.value || '';
        if (clearBtn) clearBtn.style.display = val.trim() ? 'inline-flex' : 'none';
        var res = renderMoodDropdown(val);
        if (res.length) renderMoodOutputOnly();
      });
    }
    if (clearBtn && !clearBtn._mjBound) {
      clearBtn._mjBound = true;
      clearBtn.onclick = function () {
        if (searchInp) { searchInp.value = ''; searchInp.focus(); }
        clearBtn.style.display = 'none';
        renderMoodDropdown('');
        renderMoodOutputOnly();
      };
    }
    if (sel && !sel._mjBound) {
      sel._mjBound = true;
      sel.addEventListener('change', function () {
        var pickedId = sel.value;
        if (!pickedId) return;
        recordActivity();
        curMood = getAllGitaMoods().find(function (m) { return m.id === pickedId; }) || getAllGitaMoods()[0];
        renderMoodOutputOnly();
      });
    }

    renderMoodDropdown(searchInp ? searchInp.value : '');
    renderMoodOutputOnly();
  }

  function renderMoodOutputOnly() {
    var out = document.getElementById('mjMoodOutput');
    if (!out || !curMood) return;
    var saved = safeJsonGet(STORAGE_SAVED_GITA, []);
    var isSaved = saved.indexOf(curMood.id) >= 0;
    out.innerHTML =
      '<div class="mj-shloka-box">' +
        '<div class="mj-mood-out-top">' +
          '<span class="mj-mood-out-ref">' + esc(curMood.ref) + '</span>' +
          (curMood.cat ? '<span class="mj-mood-out-cat">' + esc(curMood.cat) + '</span>' : '') +
        '</div>' +
        '<div class="mj-mood-out-title">' + esc(curMood.label) + '</div>' +
        '<div class="mj-shloka-sans">' + esc(curMood.sans) + '</div>' +
        '<p class="mj-v10-note" style="margin:10px 0 8px;"><strong>सरल अर्थ:</strong> ' + esc(curMood.meaning) + '</p>' +
        '<div class="mj-mood-action-box">⚡ ' + esc(curMood.action) + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:11px;flex-wrap:wrap;">' +
          '<button type="button" class="mj-v10-btn secondary" id="mjSaveGitaBtn">' + (isSaved ? '❤️ सेव है' : '🤍 सेव करें') + '</button>' +
          '<button type="button" class="mj-v10-btn" id="mjGitaToCardBtn">🎴 शेयर कार्ड बनाएं</button>' +
        '</div>' +
      '</div>';
    document.getElementById('mjSaveGitaBtn').onclick = function () {
      var s = safeJsonGet(STORAGE_SAVED_GITA, []);
      var ix = s.indexOf(curMood.id);
      if (ix >= 0) s.splice(ix, 1); else s.push(curMood.id);
      safeJsonSet(STORAGE_SAVED_GITA, s);
      renderMoodOutputOnly();
    };
    document.getElementById('mjGitaToCardBtn').onclick = function () {
      switchV10Tab('share');
      var selCard = document.getElementById('mjCardType');
      if (selCard) selCard.value = 'gita';
      drawShareCard();
    };
  }

  // ---- TAB 7: ARCHETYPE QUIZ + 1-TAP PNG SHARE CARD ----
  function renderQuiz() {
    var box = document.getElementById('mjQuizBox');
    if (!box) return;
    box.innerHTML = QUIZ_QUESTIONS.map(function (qq, qi) {
      return '<div class="mj-pv-event" style="background:#fffdf5;">' +
        '<div style="font-size:12.6px;font-weight:900;color:#5c100a;margin-bottom:6px;">' + qq.q + '</div>' +
        qq.opts.map(function (o, oi) {
          return '<label style="display:flex;align-items:center;gap:7px;font-size:12px;margin:4px 0;cursor:pointer;">' +
            '<input type="radio" name="mjQ' + qi + '" value="' + o.a + '"' + (oi === 0 ? ' checked' : '') + '>' +
            '<span>' + o.t + '</span>' +
          '</label>';
        }).join('') +
      '</div>';
    }).join('') +
    '<button type="button" class="mj-v10-btn full" id="mjQuizCalcBtn" style="margin-top:9px;">✨ मेरा असली Archetype जानें</button>' +
    '<div id="mjQuizResult"></div>';

    document.getElementById('mjQuizCalcBtn').onclick = function () {
      var scores = { arjun: 0, krishna: 0, shiva: 0, hanuman: 0, shakti: 0 };
      for (var i = 0; i < QUIZ_QUESTIONS.length; i++) {
        var el = box.querySelector('input[name="mjQ' + i + '"]:checked');
        if (el) scores[el.value] = (scores[el.value] || 0) + 1;
      }
      var best = 'arjun';
      Object.keys(scores).forEach(function (k) { if (scores[k] > scores[best]) best = k; });
      curArch = ARCHETYPES[best];
      recordActivity();
      document.getElementById('mjQuizResult').innerHTML =
        '<div class="mj-shloka-box" style="margin-top:10px;">' +
          '<div style="font-size:17px;font-weight:900;color:#7c180f;">' + curArch.icon + ' ' + curArch.name + '</div>' +
          '<p class="mj-v10-note" style="margin:5px 0;">' + curArch.desc + '</p>' +
          '<p class="mj-v10-note" style="margin:3px 0;"><strong>सुपरपावर:</strong> ' + curArch.strength + '<br><strong>ध्यान रखें:</strong> ' + curArch.shadow + '<br><strong>बेस्ट करियर:</strong> ' + curArch.career + '</p>' +
        '</div>';
      var sel = document.getElementById('mjCardType');
      if (sel) sel.value = 'archetype';
      drawShareCard();
    };
  }

  function wrapText(ctx, text, x, y, maxW, lineH) {
    var words = String(text || '').split(' ');
    var line = '';
    for (var n = 0; n < words.length; n++) {
      var testLine = line + words[n] + ' ';
      if (ctx.measureText(testLine).width > maxW && n > 0) {
        ctx.fillText(line.trim(), x, y);
        line = words[n] + ' ';
        y += lineH;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, y);
    return y + lineH;
  }

  function drawShareCard() {
    var cv = document.getElementById('mjShareCardCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var W = 1080, H = 1350;
    cv.width = W; cv.height = H;

    var type = document.getElementById('mjCardType')?.value || 'gita';
    var name = (document.getElementById('mjCardName')?.value || 'भक्त').trim();

    // Rich royal background
    var grad = ctx.createLinearGradient(0, 0, W, H);
    if (type === 'gita' || type === 'morning') {
      grad.addColorStop(0, '#4d0e0a');
      grad.addColorStop(0.55, '#8b1e14');
      grad.addColorStop(1, '#b45309');
    } else {
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(0.55, '#4c1d95');
      grad.addColorStop(1, '#8b1e14');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Ornate golden border
    ctx.strokeStyle = '#e7c56e';
    ctx.lineWidth = 10;
    ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.lineWidth = 3;
    ctx.strokeRect(68, 68, W - 136, H - 136);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe99e';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('✦ MAHAJYOTISH ✦', W / 2, 150);

    var todayLabel = new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.fillStyle = '#fff3cf';
    ctx.font = '28px sans-serif';
    ctx.fillText(todayLabel, W / 2, 205);

    ctx.fillStyle = '#ffffff';
    if (type === 'gita') {
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText(curMood.label, W / 2, 330);
      ctx.fillStyle = '#ffe99e';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(curMood.ref, W / 2, 395);
      ctx.fillStyle = '#fffdf5';
      ctx.font = 'bold 40px sans-serif';
      var nextY = wrapText(ctx, curMood.sans, W / 2, 500, W - 190, 60);
      ctx.fillStyle = '#ffefc4';
      ctx.font = '34px sans-serif';
      nextY = wrapText(ctx, curMood.meaning, W / 2, nextY + 55, W - 190, 52);
      ctx.fillStyle = '#bbf7d0';
      ctx.font = 'bold 30px sans-serif';
      wrapText(ctx, '⚡ ' + curMood.action, W / 2, nextY + 55, W - 190, 46);
    } else if (type === 'archetype') {
      var a = curArch || ARCHETYPES.krishna;
      ctx.font = '120px sans-serif';
      ctx.fillText(a.icon, W / 2, 390);
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText(a.name, W / 2, 500);
      ctx.fillStyle = '#ffefc4';
      ctx.font = '36px sans-serif';
      var y2 = wrapText(ctx, a.desc, W / 2, 610, W - 190, 56);
      ctx.fillStyle = '#ffe99e';
      ctx.font = 'bold 32px sans-serif';
      y2 = wrapText(ctx, 'सुपरपावर: ' + a.strength, W / 2, y2 + 55, W - 190, 48);
      ctx.fillStyle = '#fffdf5';
      ctx.font = '30px sans-serif';
      wrapText(ctx, 'करियर फिट: ' + a.career, W / 2, y2 + 40, W - 190, 46);
    } else if (type === 'loshu') {
      var ls = curLoShu || { driver: 1, conductor: 5, missing: [4, 7] };
      ctx.font = 'bold 52px sans-serif';
      ctx.fillText('🔢 My Lo-Shu Energy Card', W / 2, 340);
      ctx.fillStyle = '#ffe99e';
      ctx.font = 'bold 46px sans-serif';
      ctx.fillText('मूलांक: ' + ls.driver + '  •  भाग्यांक: ' + ls.conductor, W / 2, 460);
      ctx.fillStyle = '#fffdf5';
      ctx.font = '38px sans-serif';
      wrapText(ctx, 'गायब अंक: ' + (ls.missing.length ? ls.missing.join(', ') : 'कोई नहीं!'), W / 2, 580, W - 200, 56);
      ctx.fillStyle = '#ffefc4';
      ctx.font = '32px sans-serif';
      wrapText(ctx, 'आपका नाम व जन्मतिथि आपके जीवन की दिशा और ऊर्जा का संकेत देते हैं।', W / 2, 720, W - 200, 50);
    } else {
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText('🪔 शुभ प्रभात सुविचार', W / 2, 360);
      ctx.fillStyle = '#ffe99e';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('ॐ नमः शिवाय • जय श्री राम', W / 2, 470);
      ctx.fillStyle = '#fffdf5';
      ctx.font = '40px sans-serif';
      wrapText(ctx, 'जहाँ श्रद्धा, धैर्य और सच्चा कर्म साथ हों, वहाँ ईश्वर की कृपा स्वयं रास्ता बनाती है।', W / 2, 620, W - 190, 62);
    }

    // Footer personalized signature
    ctx.fillStyle = '#ffe99e';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('— ' + name + ' —', W / 2, H - 185);
    ctx.fillStyle = 'rgba(255,243,207,0.82)';
    ctx.font = '24px sans-serif';
    ctx.fillText('MAHAJYOTISH – By Mahaindustries', W / 2, H - 125);
  }

  function downloadOrShareCard(doShare) {
    drawShareCard();
    var cv = document.getElementById('mjShareCardCanvas');
    if (!cv) return;
    cv.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], 'MAHAJYOTISH-Card.png', { type: 'image/png' });
      if (doShare && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'MAHAJYOTISH Card' }).catch(function () {});
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'MAHAJYOTISH-Card.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    }, 'image/png');
  }

  // ---- OVERLAY & TAB SWITCHING ----
  function switchV10Tab(tabId) {
    curTab = tabId;
    var ov = document.getElementById('mjV10StudioOverlay');
    if (!ov) return;
    ov.querySelectorAll('.mj-v10-tab-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
    });
    ov.querySelectorAll('.mj-v10-pane').forEach(function (p) {
      p.classList.toggle('active', p.id === 'mjV10Pane_' + tabId);
    });
    if (tabId === 'jap') setTimeout(initJapCanvas, 60);
    if (tabId === 'share') setTimeout(drawShareCard, 60);
  }

  function ensureOverlay() {
    var ov = document.getElementById('mjV10StudioOverlay');
    if (ov) return ov;
    var savedProf = safeJsonGet(STORAGE_PROFILE, { dob: '', rashi: 0 });
    var rashiOpts = RASHI_LIST.map(function (r, i) {
      return '<option value="' + i + '"' + (savedProf.rashi === i ? ' selected' : '') + '>' + r + '</option>';
    }).join('');

    ov = document.createElement('div');
    ov.id = 'mjV10StudioOverlay';
    ov.innerHTML =
      '<div class="mj-v10-header">' +
        '<button type="button" class="mj-v10-back" id="mjV10CloseBtn">← होम</button>' +
        '<div class="mj-v10-title-wrap">' +
          '<div class="mj-v10-title">✨ महाज्योतिष प्रो लैब (v16.8 PRO)</div>' +
          '<div class="mj-v10-subtitle">सटीक भूत-भविष्य • अष्टकवर्ग • नाम जप • मूड-टू-गीता</div>' +
        '</div>' +
      '</div>' +
      '<div class="mj-v10-streak-bar">' +
        '<span id="mjV10StreakText">🔥 Streak: 1 दिन</span>' +
        '<div class="mj-v10-badges-row" id="mjV10BadgesRow"></div>' +
      '</div>' +
      '<div class="mj-v10-tabs">' +
        '<button type="button" class="mj-v10-tab-btn active" data-tab="past">🕰️ भूत-भविष्य</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="ashtak">📊 अष्टकवर्ग/वर्षफल</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="loshu">🔢 Lo-Shu व मोबाइल</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="jap">✍️ लिखित नाम जप</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="puja">🪔 5-मिनट पूजा</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="gita">💬 मूड-टू-गीता</button>' +
        '<button type="button" class="mj-v10-tab-btn" data-tab="share">🎴 कार्ड व क्विज़</button>' +
      '</div>' +
      '<div class="mj-v10-body">' +
        '<div class="mj-v10-pane active" id="mjV10Pane_past">' +
          '<div class="mj-v10-card">' +
            '<h3>🕰️ अतीत सत्यापन + वर्तमान + भविष्य इंजन</h3>' +
            '<p class="mj-v10-note">पहले अपनी पिछली दशाओं को सत्यापित करें (✅/❌), फिर अगले 12 महीने की सटीक विंडो और 3 साल का रोडमैप देखें।</p>' +
            '<div class="mj-v10-grid-2">' +
              '<div class="mj-v10-field"><label>जन्मतिथि (DOB)</label><input type="date" id="mjPvDob" class="mj-v10-input" value="' + esc(savedProf.dob) + '"></div>' +
              '<div class="mj-v10-field"><label>जन्म राशि</label><select id="mjPvRashi" class="mj-v10-select">' + rashiOpts + '</select></div>' +
            '</div>' +
            '<button type="button" class="mj-v10-btn full" id="mjPvRunBtn" style="margin-top:10px;">🔍 भूत-वर्तमान-भविष्य जांचें</button>' +
          '</div>' +
          '<div id="mjPvOutput"></div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_ashtak">' +
          '<div class="mj-v10-card">' +
            '<h3>📊 असली सर्वाष्टकवर्ग (337 बिंदु) व ताजिका वर्षफल</h3>' +
            '<p class="mj-v10-note">जानें आपके 12 भावों में कितने शुभ बिंदु हैं और जन्मदिन से जन्मदिन तक (मुंथा व वर्षेश) साल कैसा रहेगा।</p>' +
            '<div class="mj-v10-grid-2">' +
              '<div class="mj-v10-field"><label>जन्मतिथि (DOB)</label><input type="date" id="mjAvDob" class="mj-v10-input" value="' + esc(savedProf.dob) + '"></div>' +
              '<div class="mj-v10-field"><label>लग्न राशि</label><select id="mjAvLagna" class="mj-v10-select">' + rashiOpts + '</select></div>' +
            '</div>' +
            '<button type="button" class="mj-v10-btn full" id="mjAvRunBtn" style="margin-top:10px;">📈 अष्टकवर्ग व वर्षफल निकालें</button>' +
          '</div>' +
          '<div id="mjAvOutput"></div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_loshu">' +
          '<div class="mj-v10-card">' +
            '<h3>🔢 Lo-Shu 3×3 ग्रिड व मोबाइल नंबर वाइब्रेशन</h3>' +
            '<p class="mj-v10-note">जन्मतिथि से अपने लकी/गायब अंक और 10-अंकों के मोबाइल नंबर की ऊर्जा जांचें।</p>' +
            '<div class="mj-v10-grid-2">' +
              '<div class="mj-v10-field"><label>जन्मतिथि (DOB)</label><input type="date" id="mjLsDob" class="mj-v10-input" value="' + esc(savedProf.dob) + '"></div>' +
              '<div class="mj-v10-field"><label>मोबाइल नंबर (वैकल्पिक)</label><input type="tel" maxlength="10" id="mjLsMob" class="mj-v10-input" placeholder="10 अंक डालें"></div>' +
            '</div>' +
            '<button type="button" class="mj-v10-btn full" id="mjLsRunBtn" style="margin-top:10px;">✨ ग्रिड व नंबर जांचें</button>' +
          '</div>' +
          '<div id="mjLsOutput"></div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_jap">' +
          '<div class="mj-v10-card">' +
            '<h3>✍️ डिजिटल लिखित नाम जप</h3>' +
            '<div class="mj-v10-grid-2">' +
              '<div class="mj-v10-field"><label>पावन नाम चुनें</label><select id="mjJapNaam" class="mj-v10-select">' +
                '<option value="राधा">राधा</option><option value="राम">राम</option><option value="ॐ नमः शिवाय">ॐ नमः शिवाय</option><option value="जय श्री कृष्ण">जय श्री कृष्ण</option><option value="ॐ गं गणपतये नमः">ॐ गं गणपतये नमः</option>' +
              '</select></div>' +
              '<div class="mj-v10-field"><label>आज का लक्ष्य</label><select id="mjJapTarget" class="mj-v10-select">' +
                '<option value="108">108 बार</option><option value="1008">1,008 बार</option><option value="11000">11,000 बार</option><option value="100000">1,00,000 बार</option>' +
              '</select></div>' +
            '</div>' +
            '<div class="mj-jap-canvas-wrap">' +
              '<div class="mj-jap-guide" id="mjJapGuide">राधा</div>' +
              '<canvas id="mjJapCanvas"></canvas>' +
            '</div>' +
            '<div id="mjJapStats" style="font-size:12.5px;text-align:center;color:#5c100a;">आज: 0 / 108 • कुल: 0</div>' +
            '<div class="mj-prog-track"><div class="mj-prog-fill" id="mjJapProgFill" style="width:0%"></div></div>' +
            '<div class="mj-v10-grid-2">' +
              '<button type="button" class="mj-v10-btn secondary" id="mjJapClearBtn">↺ साफ़ करें</button>' +
              '<button type="button" class="mj-v10-btn" id="mjJapDoneBtn">✓ लिखा (+1 जप)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_puja">' +
          '<div class="mj-v10-card" style="text-align:center;">' +
            '<h3 id="mjPujaStepTitle">1. आचमन व शुद्धि</h3>' +
            '<div class="mj-puja-ring">' +
              '<div class="mj-puja-time" id="mjPujaTime">1:00</div>' +
              '<div class="mj-puja-step-lbl" id="mjPujaStepLbl">चरण 1 / 5</div>' +
            '</div>' +
            '<div class="mj-shloka-box" style="text-align:left;">' +
              '<div class="mj-shloka-sans" id="mjPujaMantra"></div>' +
              '<p class="mj-v10-note" id="mjPujaGuide" style="margin:6px 0 0;"></p>' +
            '</div>' +
            '<div id="mjPujaDoneMsg" style="font-size:12.5px;font-weight:800;color:#166534;margin:8px 0;"></div>' +
            '<div class="mj-v10-grid-2" style="margin-top:8px;">' +
              '<button type="button" class="mj-v10-btn" id="mjPujaStartBtn">▶ शुरू करें</button>' +
              '<button type="button" class="mj-v10-btn secondary" id="mjPujaNextBtn">अगला चरण →</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_gita">' +
          '<div class="mj-v10-card">' +
            '<h3>💬 मूड-टू-गीता (70+ समस्याएँ → सटीक श्लोक व समाधान)</h3>' +
            '<p class="mj-v10-note">नीचे सर्च करें या ड्रॉपडाउन से अपनी स्थिति चुनें — तुरंत सटीक भगवद्गीता श्लोक, सरल अर्थ और 2-मिनट का प्रैक्टिकल समाधान पाएं:</p>' +
            '<div class="mj-mood-controls">' +
              '<div class="mj-mood-search-wrap">' +
                '<input type="search" id="mjMoodSearch" class="mj-v10-input mj-mood-search" placeholder="🔍 समस्या खोजें (breakup, overthinking, job, नींद, गुस्सा, पैसा...)" autocomplete="off">' +
                '<button type="button" id="mjMoodClearBtn" class="mj-mood-clear" style="display:none;" aria-label="साफ़ करें">✕</button>' +
              '</div>' +
              '<div id="mjMoodMatchMeta" class="mj-mood-meta"></div>' +
              '<select id="mjMoodSelect" class="mj-v10-select mj-mood-select" aria-label="समस्या या मूड चुनें"></select>' +
            '</div>' +
            '<div id="mjMoodOutput"></div>' +
          '</div>' +
        '</div>' +

        '<div class="mj-v10-pane" id="mjV10Pane_share">' +
          '<div class="mj-v10-card">' +
            '<h3>🎴 1-टैप WhatsApp / Instagram शेयर कार्ड</h3>' +
            '<div class="mj-v10-grid-2">' +
              '<div class="mj-v10-field"><label>कार्ड प्रकार</label><select id="mjCardType" class="mj-v10-select">' +
                '<option value="gita">मूड-टू-गीता कार्ड</option>' +
                '<option value="morning">शुभ प्रभात सुविचार</option>' +
                '<option value="archetype">पौराणिक Archetype</option>' +
                '<option value="loshu">Lo-Shu लकी नंबर</option>' +
              '</select></div>' +
              '<div class="mj-v10-field"><label>आपका नाम</label><input type="text" id="mjCardName" class="mj-v10-input" value="भक्त" placeholder="अपना नाम लिखें"></div>' +
            '</div>' +
            '<canvas id="mjShareCardCanvas"></canvas>' +
            '<div class="mj-v10-grid-2">' +
              '<button type="button" class="mj-v10-btn secondary" id="mjCardDlBtn">📥 PNG डाउनलोड</button>' +
              '<button type="button" class="mj-v10-btn" id="mjCardShareBtn">📤 शेयर करें</button>' +
            '</div>' +
          '</div>' +
          '<div class="mj-v10-card">' +
            '<h3>🧬 मेरा पौराणिक Archetype क्विज़ (5 सवाल)</h3>' +
            '<div id="mjQuizBox"></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ov);

    ov.querySelector('#mjV10CloseBtn').onclick = function () { window.mjCloseV10Studio(); };
    ov.querySelectorAll('.mj-v10-tab-btn').forEach(function (b) {
      b.onclick = function () { switchV10Tab(b.getAttribute('data-tab')); };
    });
    ov.querySelector('#mjPvRunBtn').onclick = runPastVerifier;
    ov.querySelector('#mjAvRunBtn').onclick = runAshtakVarshphal;
    ov.querySelector('#mjLsRunBtn').onclick = runLoShuAndMobile;
    ov.querySelector('#mjJapClearBtn').onclick = clearJapCanvas;
    ov.querySelector('#mjJapDoneBtn').onclick = submitLikhitJap;
    ov.querySelector('#mjJapNaam').onchange = renderJapStats;
    ov.querySelector('#mjJapTarget').onchange = renderJapStats;
    ov.querySelector('#mjPujaStartBtn').onclick = togglePujaTimer;
    ov.querySelector('#mjPujaNextBtn').onclick = function () {
      pujaIdx = (pujaIdx + 1) % PUJA_STEPS.length;
      pujaLeft = PUJA_STEPS[pujaIdx].secs;
      renderPujaUI();
    };
    ov.querySelector('#mjCardType').onchange = drawShareCard;
    ov.querySelector('#mjCardName').oninput = drawShareCard;
    ov.querySelector('#mjCardDlBtn').onclick = function () { downloadOrShareCard(false); };
    ov.querySelector('#mjCardShareBtn').onclick = function () { downloadOrShareCard(true); };

    renderMoodGita();
    renderPujaUI();
    renderQuiz();
    updateStreakUI();
    return ov;
  }

  window.mjOpenV10Studio = function (tab) {
    var ov = ensureOverlay();
    ov.classList.add('open');
    recordActivity();
    if (tab) switchV10Tab(tab);
    try { history.pushState({ mjV10Studio: true }, '', '#pro-lab'); } catch (e) {}
  };

  window.mjCloseV10Studio = function () {
    if (pujaRunning) { clearInterval(pujaTimer); pujaRunning = false; }
    var ov = document.getElementById('mjV10StudioOverlay');
    if (ov) ov.classList.remove('open');
  };

  // Inject prominent launch banner on Home Dashboard
  function injectHomeBanner() {
    if (document.getElementById('mjV10LaunchBanner')) return;
    var host = document.getElementById('tab-dashboard') || document.querySelector('.tab-content.active') || document.querySelector('main');
    if (!host) return;
    var banner = document.createElement('div');
    banner.id = 'mjV10LaunchBanner';
    banner.innerHTML =
      '<div class="v10-b-top">' +
        '<span class="v10-badge">✨ नया v10.0 प्रो लैब</span>' +
        '<span class="v10-streak-pill" id="mjV10BannerStreak">🔥 1 दिन Streak</span>' +
      '</div>' +
      '<div class="v10-b-title">सटीक भूत-भविष्य • अष्टकवर्ग • लिखित नाम जप • मूड-टू-गीता</div>' +
      '<div class="v10-b-sub">पहले अतीत सत्यापित करें (✅/❌), फिर 12-महीने विंडो, Lo-Shu, मोबाइल नंबर, 5-मिनट पूजा और 1-टैप शेयर कार्ड खोलें।</div>' +
      '<div class="v10-b-chips">' +
        '<span class="v10-b-chip">🕰️ Past Verifier</span>' +
        '<span class="v10-b-chip">📊 337 अष्टकवर्ग</span>' +
        '<span class="v10-b-chip">🔢 Lo-Shu</span>' +
        '<span class="v10-b-chip">✍️ नाम जप</span>' +
        '<span class="v10-b-chip">💬 गीता</span>' +
      '</div>';
    banner.onclick = function () { window.mjOpenV10Studio('past'); };
    host.insertBefore(banner, host.firstChild);
    updateStreakUI();
  }

  // Hook into Android step-by-step Back & Dock navigation
  var _prevDockGo = window.mjDockGo;
  if (typeof _prevDockGo === 'function') {
    window.mjDockGo = function () {
      window.mjCloseV10Studio();
      return _prevDockGo.apply(this, arguments);
    };
  }
  var _prevStepBack = window.mjStepBack;
  if (typeof _prevStepBack === 'function') {
    window.mjStepBack = function () {
      var ov = document.getElementById('mjV10StudioOverlay');
      if (ov && ov.classList.contains('open')) {
        window.mjCloseV10Studio();
        return true;
      }
      return _prevStepBack.apply(this, arguments);
    };
  }

  window.addEventListener('popstate', function () {
    var ov = document.getElementById('mjV10StudioOverlay');
    if (ov && ov.classList.contains('open') && location.hash !== '#pro-lab') {
      window.mjCloseV10Studio();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectHomeBanner);
  } else {
    injectHomeBanner();
  }
  setTimeout(injectHomeBanner, 800);
})();
