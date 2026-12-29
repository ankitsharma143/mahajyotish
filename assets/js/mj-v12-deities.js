/* MAHAJYOTISH v15.0.0 — 36 Hindu Deities Encyclopedia + REAL LOUD Ghanti & Shankh Engine */
(function () {
  'use strict';

  var STORE_DJAP = 'mj_v12_deity_jap';

  // ---- REAL LOUD TEMPLE BELL & SHANKH AUDIO ENGINE (WebAudio Gain Boost + Soft Limiter) ----
  var _audioCtx = null;
  var _buffers = { ghanti: null, shankh: null };
  var _loading = { ghanti: false, shankh: false };

  function getAudioCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_audioCtx) _audioCtx = new AC();
    if (_audioCtx.state === 'suspended') { _audioCtx.resume().catch(function () {}); }
    return _audioCtx;
  }

  function preloadBuffer(kind) {
    if (_buffers[kind] || _loading[kind]) return;
    var ctx = getAudioCtx();
    if (!ctx || !window.fetch) return;
    _loading[kind] = true;
    var url = './assets/audio/' + kind + '.mp3?v=150';
    fetch(url).then(function (r) { return r.arrayBuffer(); })
      .then(function (ab) { return ctx.decodeAudioData(ab); })
      .then(function (buf) { _buffers[kind] = buf; _loading[kind] = false; })
      .catch(function () { _loading[kind] = false; });
  }

  function playRealLoud(kind, gainVal) {
    try {
      var ctx = getAudioCtx();
      if (ctx && _buffers[kind]) {
        var src = ctx.createBufferSource();
        src.buffer = _buffers[kind];
        var gain = ctx.createGain();
        gain.gain.value = gainVal || 1.65;
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -4;
        comp.knee.value = 12;
        comp.ratio.value = 6;
        comp.attack.value = 0.002;
        comp.release.value = 0.12;
        src.connect(gain);
        gain.connect(comp);
        comp.connect(ctx.destination);
        src.start(0);
        return;
      }
      preloadBuffer(kind);
    } catch (e) {}
    // Instant HTML5 fallback at FULL volume
    try {
      var a = new Audio('./assets/audio/' + kind + '.mp3?v=150');
      a.volume = 1.0;
      a.play().catch(function () {});
    } catch (e2) {}
  }

  window.mjPlayRealGhanti = function () {
    playRealLoud('ghanti', 1.7);
    if (navigator.vibrate) try { navigator.vibrate(28); } catch (e) {}
  };
  window.mjPlayRealShankh = function () {
    playRealLoud('shankh', 1.8);
    if (navigator.vibrate) try { navigator.vibrate([30, 40, 30]); } catch (e) {}
  };

  // Preload after first user touch so tapping bell/shankh has ZERO delay
  document.addEventListener('pointerdown', function oncePreload() {
    preloadBuffer('ghanti');
    preloadBuffer('shankh');
    document.removeEventListener('pointerdown', oncePreload);
  }, { passive: true });

  // ---- COMPLETE 36 HINDU DEITIES DIRECTORY ----
  var DEITIES_36 = [
    // त्रिदेव व अवतार (8)
    { id: 'ram', cat: 'tridev', name: 'श्री रामलला (अयोध्या धाम)', img: './assets/img/art_10.webp', meta: 'वार: गुरुवार/रविवार • पुष्प: कमल, गेंदा • भोग: पेड़ा, पंचामृत • रंग: केसरिया/पीला', mantra: 'श्री राम जय राम जय जय राम ॥ ॐ रां रामाय नमः ॥', aartiTitle: 'श्री रामचन्द्र कृपालु भजु मन', aarti: 'श्री रामचन्द्र कृपालु भजु मन हरण भवभय दारुणम्।\nनव कंज लोचन कंज मुख कर कंज पद कंजारुणम्॥\nकंदर्प अगणित अमित छबि नवनील नीरज सुन्दरम्।\nपटपीत मानहुँ तड़ित रुचि शुचि नौमि जनक सुतावरम्॥\nभजु दीनबन्धु दिनेश दानव दैत्य वंश निकन्दनम्।\nरघुनन्द आनन्दकन्द कोशलचन्द्र दशरथ नन्दनम्॥' },
    { id: 'krishna', cat: 'tridev', name: 'श्री कृष्ण (द्वारका / वृंदावन)', img: './assets/img/art_13.webp', meta: 'वार: बुधवार/शनिवार • पुष्प: तुलसी, वैजयंती • भोग: माखन-मिश्री • रंग: पीला/नीला', mantra: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। ॐ नमो भगवते वासुदेवाय॥', aartiTitle: 'आरती कुंज बिहारी की', aarti: 'आरती कुंज बिहारी की, श्री गिरिधर कृष्ण मुरारी की॥\nगले में बैजंती माला, बजावै मुरली मधुर बाला।\nश्रवण में कुंडल झलकाता, नंद के आनंद नंदलाला॥\nगगन सम अंग कांति काली, राधिका चमक रही आली।\nलतन में ठाढ़े बनमाली, भ्रमर सी अलक कस्तूरी तिलक॥' },
    { id: 'shiva', cat: 'tridev', name: 'श्री महादेव (भोलेनाथ)', img: './assets/img/art_12.webp', meta: 'वार: सोमवार • पुष्प: बेलपत्र, धतूरा • भोग: पंचामृत, भांग-मिश्री • रंग: सफेद', mantra: 'ॐ नमः शिवाय ॥ महामृत्युंजय: ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्... ॥', aartiTitle: 'ॐ जय शिव ओंकारा', aarti: 'ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा।\nब्रह्मा, विष्णु, सदाशिव अर्द्धांगी धारा॥\nएकानन चतुरानन पंचानन राजै।\nहंसासन गरुड़ासन वृषवाहन साजै॥\nदो भुज चार चतुर्भुज दस भुज अति सोहै।\nत्रिगुण रूप निरखते त्रिभुवन जन मोहै॥' },
    { id: 'vishnu', cat: 'tridev', name: 'श्री विष्णु भगवान (नारायण)', img: './assets/img/art_17.webp', meta: 'वार: गुरुवार • पुष्प: तुलसी, कमल • भोग: चना दाल, गुड़, केला • रंग: पीला', mantra: 'ॐ नमो भगवते वासुदेवाय नमः ॥ ॐ नमो नारायणाय ॥', aartiTitle: 'ॐ जय जगदीश हरे', aarti: 'ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे।\nभक्त जनों के संकट क्षण में दूर करे॥\nजो ध्यावै फल पावै, दुख बिनसे मन का।\nसुख-सम्पत्ति घर आवै, कष्ट मिटे तन का॥\nमात-पिता तुम मेरे, शरण गहूँ मैं किसकी।\nतुम बिन और न दूजा, आस करूँ जिसकी॥' },
    { id: 'narsimha', cat: 'tridev', name: 'श्री नरसिंह भगवान', img: './assets/img/art_10.webp', meta: 'वार: मंगलवार/शनिवार • पुष्प: लाल/पीले पुष्प • भोग: गुड़-चना • रंग: सुनहरा', mantra: 'ॐ उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम्। नृसिंहं भीषणं भद्रं मृत्युमृत्युं नमाम्यहम्॥', aartiTitle: 'जय नरसिंह हरे', aarti: 'ॐ जय नरसिंह हरे, प्रभु जय नरसिंह हरे।\nस्तम्भ फाड़ प्रभु प्रकटे, भक्तन के दुख हरे॥\nप्रह्लाद की लाज बचाई, हिरण्यकशिपु मार्यो।\nजग में धर्म स्थापित करि, सब संकट टार्यो॥' },
    { id: 'parashuram', cat: 'tridev', name: 'श्री परशुराम भगवान', img: './assets/img/art_10.webp', meta: 'वार: मंगलवार/गुरुवार • पुष्प: पीले फूल • भोग: हलवा, फल • रंग: केसरिया', mantra: 'ॐ जामदग्न्याय विद्महे महावीराय धीमहि तन्नो परशुरामः प्रचोदयात्॥', aartiTitle: 'जय परशुराम देवा', aarti: 'ॐ जय परशुराम देवा, स्वामी जय परशुराम देवा।\nरेणुका-जमदग्नि नंदन, हरहु सकल भेवा॥\nफरसा धनुष बिराजे, तेज अनूप लखै।\nधर्म-नीति रक्षक प्रभु, जग मंगल करै॥' },
    { id: 'kalki', cat: 'tridev', name: 'श्री कल्कि भगवान', img: './assets/img/art_17.webp', meta: 'वार: गुरुवार • पुष्प: श्वेत कमल • भोग: खीर • रंग: श्वेत/नीला', mantra: 'ॐ क्लीं कल्किने नमः ॥', aartiTitle: 'जय कल्कि अवतार', aarti: 'जय जय श्री कल्कि अवतारा, धर्म ध्वज जग बीच संवारा।\nदेवदत्त अश्व चढ़ि आवै, कलि कलुष सब दूर भगावै॥\nसत्ययुग की ज्योति जगावै, भक्तन को अभय पद पावै॥' },
    { id: 'dattatreya', cat: 'tridev', name: 'श्री दत्तात्रेय भगवान', img: './assets/img/art_12.webp', meta: 'वार: गुरुवार • पुष्प: पीले फूल • भोग: मिठाई, केला • रंग: पीला/भगवा', mantra: 'ॐ द्रां दत्तात्रेयाय नमः ॥ दिगंबरा दिगंबरा श्रीपाद वल्लभ दिगंबरा ॥', aartiTitle: 'त्रिगुणात्मक त्रैमूर्ति दत्त', aarti: 'त्रिगुणात्मक त्रैमूर्ति दत्त हा जाणिला।\nत्रिगुणी अवतार त्रैलोक्य राणा।\nनेती नेती शब्द न ये अनुमाना।\nसुरवर मुनिजन योगी समाधी न ये ध्याना॥' },

    // माँ शक्ति व देवियाँ (9)
    { id: 'durga', cat: 'devi', name: 'माँ दुर्गा (अम्बे माता)', img: './assets/img/art_14.webp', meta: 'वार: मंगलवार/शुक्रवार • पुष्प: लाल गुड़हल • भोग: हलवा-चना • रंग: लाल', mantra: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे ॥ ॐ दुं दुर्गायै नमः ॥', aartiTitle: 'जय अम्बे गौरी', aarti: 'जय अम्बे गौरी, मैया जय श्यामा गौरी।\nतुमको निशदिन ध्यावत हरि ब्रह्मा शिवरी॥\nमांग सिंदूर बिराजत टीको मृगमद को।\nउज्ज्वल से दोउ नैना चन्द्रवदन नीको॥\nकनक समान कलेवर रक्ताम्बर राजै।\nरक्तपुष्प गल माला कंठन पर साजै॥' },
    { id: 'kali', cat: 'devi', name: 'माँ महाकाली', img: './assets/img/art_14.webp', meta: 'वार: शनिवार/अमावस्या • पुष्प: लाल गुड़हल • भोग: गुड़, अनार • रंग: लाल/काला', mantra: 'ॐ क्रीं कालिकायै नमः ॥', aartiTitle: 'अम्बे तू है जगदम्बे काली', aarti: 'अम्बे तू है जगदम्बे काली, जय दुर्गे खप्पर वाली।\nतेरे ही गुण गावें भारती, ओ मैया हम सब उतारें तेरी आरती॥\nतेरे भक्त जनों पर माता, भीड़ पड़ी है भारी।\nदानव दल पर टूट पड़ो माँ, करके सिंह सवारी॥' },
    { id: 'lakshmi', cat: 'devi', name: 'माँ महालक्ष्मी', img: './assets/img/art_16.webp', meta: 'वार: शुक्रवार • पुष्प: कमल, गुलाब • भोग: खीर, बताशा • रंग: गुलाबी/लाल', mantra: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद ॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः॥', aartiTitle: 'ॐ जय लक्ष्मी माता', aarti: 'ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।\nतुमको निशदिन सेवत हरि विष्णु विधाता॥\nउमा रमा ब्रह्माणी, तुम ही जग माता।\nसूर्य चंद्रमा ध्यावत, नारद ऋषि गाता॥' },
    { id: 'saraswati', cat: 'devi', name: 'माँ सरस्वती', img: './assets/img/art_17.webp', meta: 'वार: गुरुवार/बसंत पंचमी • पुष्प: श्वेत/पीले • भोग: केसरिया खीर • रंग: श्वेत/पीला', mantra: 'ॐ ऐं सरस्वत्यै नमः ॥ या कुन्देन्दुतुषारहारधवला... ॥', aartiTitle: 'जय सरस्वती माता', aarti: 'जय सरस्वती माता, मैया जय सरस्वती माता।\nसद्गुण वैभव शालिनी, त्रिभुवन विख्याता॥\nचंद्रवदनि पद्मासिनि, द्युति मंगलकारी।\nसोहे शुभ हंस सवारी, अतुल तेजधारी॥' },
    { id: 'parvati', cat: 'devi', name: 'माँ पार्वती (गौरी)', img: './assets/img/art_14.webp', meta: 'वार: सोमवार/मंगलवार • पुष्प: कनेर, गुलाब • भोग: फल, मिश्री • रंग: हरा/लाल', mantra: 'ॐ ह्रीं गौर्यै नमः ॥ ॐ पार्वत्यै नमः ॥', aartiTitle: 'जय पार्वती माता', aarti: 'जय पार्वती माता, जय पार्वती माता।\nब्रह्म सनातन देवी, शुभ फल की दाता॥\nअरिकुल पद्म विनासिनि जय सेवक त्राता।\nजग जीवन जगदम्बा, हरिहर गुण गाता॥' },
    { id: 'gayatri', cat: 'devi', name: 'माँ गायत्री (वेदमाता)', img: './assets/img/art_17.webp', meta: 'वार: रविवार/गुरुवार • पुष्प: पीले कमल • भोग: फल, पंचामृत • रंग: पीला', mantra: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥', aartiTitle: 'जयति जय गायत्री माता', aarti: 'जयति जय गायत्री माता, जयति जय गायत्री माता।\nसत मारग पर हमें चलाओ, जो है सुखदाता॥\nआदि शक्ति तुम अलख निरंजन जग पालन कर्त्री।\nदुःख शोक भय क्लेश कलह दारिद्र्य दैन्य हर्त्री॥' },
    { id: 'santoshi', cat: 'devi', name: 'माँ संतोषी माता', img: './assets/img/art_16.webp', meta: 'वार: शुक्रवार • पुष्प: गुलाब • भोग: गुड़-चना • रंग: लाल/गुलाबी', mantra: 'ॐ श्री संतोषी महामाया गजानंदम दायिनी शुक्रवार प्रिये देवी नारायणी नमोस्तुते॥', aartiTitle: 'जय संतोषी माता', aarti: 'जय संतोषी माता, मैया जय संतोषी माता।\nअपने सेवक जन की, सुख सम्पत्ति दाता॥\nसुन्दर चीर सुनहरी मां धारण कीन्हो।\nहीरा पन्ना दमके, तन श्रृंगार लीन्हो॥' },
    { id: 'annapurna', cat: 'devi', name: 'माँ अन्नपूर्णा (काशी)', img: './assets/img/art_16.webp', meta: 'वार: शुक्रवार • पुष्प: श्वेत/लाल • भोग: खीर, अन्न • रंग: लाल/सफेद', mantra: 'ॐ ह्रीं श्रीं अन्नपूर्णायै नमः ॥ अन्नपूर्णे सदापूर्णे शङ्करप्राणवल्लभे ॥', aartiTitle: 'बारंबार प्रणाम मैया बारंबार प्रणाम', aarti: 'बारंबार प्रणाम मैया बारंबार प्रणाम।\nजो नहिं ध्यावे तुमको माई, होत न पूरन काम॥\nकाशी नगर बिराजत मैया, अन्न-धन की दाता।\nजो घर स्मरण करै तिहारो, भंडार सदा भर जाता॥' },
    { id: 'ganga', cat: 'devi', name: 'माँ गंगा मैया', img: './assets/img/art_17.webp', meta: 'वार: सोमवार/रविवार • पुष्प: श्वेत फूल • भोग: पेड़ा, बताशा • रंग: श्वेत', mantra: 'ॐ नमो गंगायै विश्वरूपिण्यै नारायण्यै नमो नमः॥', aartiTitle: 'ॐ जय गंगे माता', aarti: 'ॐ जय गंगे माता, मैया जय गंगे माता।\nजो नर तुमको ध्याता, मनवांछित फल पाता॥\nचन्द्र सी जोत तुम्हारी जल निर्मल आता।\nशरण पड़े जो तेरी, सो नर तर जाता॥' },

    // प्रमुख पूज्य देव (10)
    { id: 'ganesh', cat: 'dev', name: 'श्री गणेश जी (विघ्नहर्ता)', img: './assets/img/art_15.webp', meta: 'वार: बुधवार • पुष्प: दूर्वा, लाल गुड़हल • भोग: मोदक, लड्डू • रंग: लाल/हरा', mantra: 'ॐ गं गणपतये नमः ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥', aartiTitle: 'जय गणेश जय गणेश देवा', aarti: 'जय गणेश जय गणेश जय गणेश देवा।\nमाता जाकी पार्वती पिता महादेवा॥\nएक दन्त दयावन्त चार भुजाधारी।\nमाथे पर तिलक सोहे मूसे की सवारी॥\nपान चढ़े फूल चढ़े और चढ़े मेवा।\nलड्डुअन का भोग लगे संत करें सेवा॥' },
    { id: 'hanuman', cat: 'dev', name: 'श्री हनुमान (बजरंग बली)', img: './assets/img/art_11.webp', meta: 'वार: मंगलवार/शनिवार • पुष्प: लाल फूल • भोग: बूंदी लड्डू, गुड़-चना • रंग: सिंदूरी', mantra: 'ॐ हं हनुमते नमः ॥ मनोजवं मारुततुल्यवेगं... ॥', aartiTitle: 'आरती कीजै हनुमान लला की', aarti: 'आरती कीजै हनुमान लला की, दुष्ट दलन रघुनाथ कला की॥\nजाके बल से गिरिवर कांपे, रोग दोष जाके निकट न झांके।\nअंजनि पुत्र महा बलदाई, संतन के प्रभु सदा सहाई॥\nदे बीरा रघुनाथ पठाए, लंका जारि सिया सुधि लाए॥' },
    { id: 'kartikeya', cat: 'dev', name: 'श्री कार्तिकेय (मुरुगन)', img: './assets/img/art_10.webp', meta: 'वार: मंगलवार • पुष्प: लाल कनेर • भोग: पंचामृत, फल • रंग: लाल/पीला', mantra: 'ॐ शं शरवणभवाय नमः ॥ ॐ तत्पुरुषाय विद्महे महासैन्याय धीमहि... ॥', aartiTitle: 'जय कार्तिकेय देवा', aarti: 'जय कार्तिकेय स्वामी, देव सेनानायक।\nमयूर वाहन राजे, सकल शत्रु विनायक॥\nशरवण जन्म लियो प्रभु, तारक असुर संहारा।\nशिव-गौरी नंदन जग का हरहु अंधियारा॥' },
    { id: 'bhairav', cat: 'dev', name: 'श्री काल भैरव (काशी कोतवाल)', img: './assets/img/art_12.webp', meta: 'वार: रविवार/शनिवार • पुष्प: नीले/लाल फूल • भोग: इमरती, जलेबी • रंग: काला/नीला', mantra: 'ॐ कालभैरवाय नमः ॥ ॐ भ्रं भैरवाय नमः ॥', aartiTitle: 'जय भैरव देवा', aarti: 'जय भैरव देवा, प्रभु जय भैरव देवा।\nजय काली और गौरा देवी कृत सेवा॥\nतुम्हीं पाप उद्धारक दुख सिन्धु तारक।\nभक्तों के सुख कारक भीषण वपु धारक॥' },
    { id: 'khatushyam', cat: 'dev', name: 'श्री खाटू श्याम जी (बर्बरीक)', img: './assets/img/art_13.webp', meta: 'वार: एकादशी/फाल्गुन • पुष्प: गुलाब • भोग: चूरमा, पेड़ा • रंग: केसरिया/नीला', mantra: 'ॐ श्री श्याम देवाय नमः ॥ हारे का सहारा बाबा श्याम हमारा ॥', aartiTitle: 'ॐ जय श्री श्याम हरे', aarti: 'ॐ जय श्री श्याम हरे, बाबा जय श्री श्याम हरे।\nखाटू धाम विराजत अनुपम रूप धरे॥\nरतन जड़ित सिंहासन सिर पर चंवर ढुरे।\nतन केसरिया बागो कुंडल श्रवण परे॥' },
    { id: 'balaji', cat: 'dev', name: 'श्री तिरुपति बालाजी (वेंकटेश्वर)', img: './assets/img/art_17.webp', meta: 'वार: शनिवार/गुरुवार • पुष्प: तुलसी, कमल • भोग: तिरुपति लड्डू • रंग: पीला', mantra: 'ॐ नमो वेंकटेशाय नमः ॥ गोविंदा गोविंदा ॥', aartiTitle: 'जय श्री वेंकटेश्वर स्वामी', aarti: 'जय श्री वेंकटेश्वर स्वामी, तिरुमला गिरि निवासी।\nकलयुग के दुख हरता, पद्मावती प्रिय अविनाशी॥\nशंख चक्र गदा पद्म कर में अति सोहे।\nदया निधि प्रभु दर्शन से सब मन मोहे॥' },
    { id: 'jagannath', cat: 'dev', name: 'श्री जगन्नाथ जी (पुरी धाम)', img: './assets/img/art_13.webp', meta: 'वार: गुरुवार • पुष्प: तुलसी • भोग: महाप्रसाद, खिचड़ी • रंग: पीला/लाल', mantra: 'ॐ नमो भगवते जगन्नाथाय नमः ॥ जय जगन्नाथ स्वामी नयनपथगामी भवतु मे ॥', aartiTitle: 'जय जगन्नाथ हरे', aarti: 'जय जगन्नाथ हरे, स्वामी जय जगन्नाथ हरे।\nबलभद्र सुभद्रा संग पुरी धाम बिहरे॥\nकमल नयन प्रभु सांवले, सब भक्तन के नाथ।\nसदा रखत निज शरण में, कृपा का वरद हाथ॥' },
    { id: 'ayyappa', cat: 'dev', name: 'श्री अय्यप्पा स्वामी (सबरीमाला)', img: './assets/img/art_12.webp', meta: 'वार: शनिवार • पुष्प: नीले/तुलसी • भोग: पायसम • रंग: नीला/काला', mantra: 'स्वामिये शरणम अय्यप्पा ॥ ॐ श्री भूतनाथाय नमः ॥', aartiTitle: 'हरिवरासनम् (शरणम अय्यप्पा)', aarti: 'हरिवरासनं विश्वमोहनं हरिदधीश्वरं आराध्यपादुकाम्।\nअरिविमर्दनं नित्यनर्तनं हरिहरात्मजं देवमाश्रये॥\nशरणम अय्यप्पा स्वामिये शरणम अय्यप्पा॥' },
    { id: 'dhanvantari', cat: 'dev', name: 'श्री धन्वंतरि देव (आरोग्य)', img: './assets/img/art_17.webp', meta: 'वार: गुरुवार/धनतेरस • पुष्प: पीले फूल • भोग: तुलसी-मिश्री • रंग: पीला', mantra: 'ॐ नमो भगवते वासुदेवाय धन्वन्तरये अमृतकलश हस्ताय सर्वमय विनाशनाय नमः॥', aartiTitle: 'जय धन्वंतरि देवा', aarti: 'जय धन्वंतरि देवा, जय धन्वंतरि देवा।\nआरोग्य वरदायक प्रभु, हम करें तेरी सेवा॥\nहाथ अमृत कलश लिए, रोग शोक सब टारे।\nआयुर्वेद के जनक तुम्ही, सब जन तुमको पुकारे॥' },
    { id: 'vishwakarma', cat: 'dev', name: 'श्री विश्वकर्मा देव (निर्माण)', img: './assets/img/art_10.webp', meta: 'वार: रविवार/17 सितंबर • पुष्प: गेंदा • भोग: बूंदी लड्डू • रंग: पीला', mantra: 'ॐ श्री सृष्टिकर्ताय विश्वकर्मणे नमः॥', aartiTitle: 'ॐ जय श्री विश्वकर्मा', aarti: 'ॐ जय श्री विश्वकर्मा, प्रभु जय श्री विश्वकर्मा।\nसकल सृष्टि के कर्ता, रक्षक श्रुति धर्मा॥\nआदि सृष्टि में विधि को श्रुति उपदेश दिया।\nजीव मात्र का जग में ज्ञान विकास किया॥' },

    // नवग्रह देव (9)
    { id: 'surya', cat: 'navgraha', name: 'सूर्य देव (ग्रहों के राजा)', img: './assets/img/art_10.webp', meta: 'वार: रविवार • रंग: लाल/केसरिया • अर्घ्य: तांबे के लोटे से जल', mantra: 'ॐ घृणि सूर्याय नमः ॥ ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः ॥', aartiTitle: 'ॐ जय सूर्य भगवान', aarti: 'ॐ जय सूर्य भगवान, जय हो दिनकर भगवान।\nजग के नेत्र स्वरूपा, तुम हो त्रिगुण स्वरूप॥\nधरत सकल तन प्राणी, तुमसे जीवन रूप॥' },
    { id: 'chandra', cat: 'navgraha', name: 'चंद्र देव (मन के कारक)', img: './assets/img/art_17.webp', meta: 'वार: सोमवार • रंग: श्वेत • भोग: खीर/दूध', mantra: 'ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः ॥ ॐ सों सोमाय नमः ॥', aartiTitle: 'जय सोम देव', aarti: 'जय सोम देव शीतल कर, मन की शांति प्रदाता।\nअमृत किरण बरसावे प्रभु, जग का सुख निर्माता॥' },
    { id: 'mangal', cat: 'navgraha', name: 'मंगल देव (साहस/ऊर्जा)', img: './assets/img/art_11.webp', meta: 'वार: मंगलवार • रंग: लाल • भोग: गुड़/मसूर', mantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः ॥ ॐ अं अंगारकाय नमः ॥', aartiTitle: 'जय मंगल देवा', aarti: 'जय मंगल देवा, प्रभु भूमिपुत्र बलकारी।\nसाहस, तेज और रक्षा के स्वामी उपकारी॥' },
    { id: 'budh', cat: 'navgraha', name: 'बुध देव (बुद्धि/व्यापार)', img: './assets/img/art_15.webp', meta: 'वार: बुधवार • रंग: हरा • भोग: मूंग लड्डू', mantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः ॥ ॐ बुं बुधाय नमः ॥', aartiTitle: 'जय बुध देवा', aarti: 'जय बुध देव सुबुद्धि दाता, वाणी विद्या प्रदाता।\nव्यापार लेखन कार्य में, सब विघ्न दूर हो जाता॥' },
    { id: 'guru', cat: 'navgraha', name: 'बृहस्पति देव (गुरु)', img: './assets/img/art_10.webp', meta: 'वार: गुरुवार • रंग: पीला • भोग: चना/केला', mantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः ॥ ॐ बृं बृहस्पतये नमः ॥', aartiTitle: 'जय बृहस्पति देवा', aarti: 'जय बृहस्पति देवा, ऊँ जय बृहस्पति देवा।\nछिन छिन भोग लगाऊं, कदली फल मेवा॥\nतुम पूर्ण परमात्मा, तुम अन्तर्यामी॥' },
    { id: 'shukra', cat: 'navgraha', name: 'शुक्र देव (ऐश्वर्य/प्रेम)', img: './assets/img/art_16.webp', meta: 'वार: शुक्रवार • रंग: श्वेत/गुलाबी • भोग: दही/मिश्री', mantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः ॥ ॐ शुं शुक्राय नमः ॥', aartiTitle: 'जय शुक्र देवा', aarti: 'जय शुक्र देव शुभ दायक, कला सौंदर्य प्रदाता।\nवैभव प्रेम सुख शांति का, शुभ योग सदा बन जाता॥' },
    { id: 'shani', cat: 'navgraha', name: 'शनि देव (न्याय के देवता)', img: './assets/img/art_12.webp', meta: 'वार: शनिवार • रंग: काला/नीला • अर्पण: सरसों तेल दीप', mantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः ॥ ॐ शं शनैश्चराय नमः ॥', aartiTitle: 'जय जय श्री शनिदेव', aarti: 'जय जय श्री शनिदेव भक्तन हितकारी।\nसूरज के पुत्र प्रभु छाया महतारी॥\nश्याम अंग वक्र दृष्टि चतुर्भुजा धारी।\nनीलाम्बर धार नाथ गज की असवारी॥' },
    { id: 'rahu', cat: 'navgraha', name: 'राहु देव', img: './assets/img/art_12.webp', meta: 'वार: शनिवार • रंग: नीला/धूसर • उपाय: जप व ध्यान', mantra: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः ॥ ॐ रां राहवे नमः ॥', aartiTitle: 'जय राहु देव', aarti: 'ॐ जय राहु देव, दूर करो सब भ्रम अंधेरा।\nमन में सद्बुद्धि जगाकर, लाओ जीवन में सवेरा॥' },
    { id: 'ketu', cat: 'navgraha', name: 'केतु देव (मोक्ष/अंतर्ज्ञान)', img: './assets/img/art_12.webp', meta: 'वार: मंगलवार/गुरुवार • रंग: चितकबरा/केसरिया', mantra: 'ॐ स्रां स्रीं स्रौं सः केतवे नमः ॥ ॐ कें केतवे नमः ॥', aartiTitle: 'जय केतु देव', aarti: 'ॐ जय केतु देव, ज्ञान वैराग्य के दाता।\nकठिन समय में धैर्य देकर, सच्ची राह दिखाता॥' }
  ];

  var curCat = 'all';
  var curSearch = '';

  function safeGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function renderDeityList() {
    var box = document.getElementById('mjV12List');
    if (!box) return;
    var japs = safeGet(STORE_DJAP, {});
    var q = curSearch.trim().toLowerCase();
    var filtered = DEITIES_36.filter(function (d) {
      if (curCat !== 'all' && d.cat !== curCat) return false;
      if (q && (d.name + ' ' + d.mantra + ' ' + d.aartiTitle + ' ' + d.meta).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (!filtered.length) {
      box.innerHTML = '<div class="mj-d-card" style="text-align:center;">कोई देव नहीं मिला — दूसरा नाम लिखकर खोजें।</div>';
      return;
    }
    box.innerHTML = filtered.map(function (d) {
      var cnt = japs[d.id] || 0;
      return '<div class="mj-d-card">' +
        '<div class="mj-d-top">' +
          '<img class="mj-d-img" loading="lazy" src="' + d.img + '" alt="' + esc(d.name) + '">' +
          '<div><div class="mj-d-name">' + esc(d.name) + '</div><div class="mj-d-meta">' + esc(d.meta) + '</div></div>' +
        '</div>' +
        '<div class="mj-d-mantra">🕉️ ' + esc(d.mantra) + '</div>' +
        '<div class="mj-d-btns">' +
          '<button type="button" class="mj-d-btn pri" data-act="aarti" data-id="' + d.id + '">🪔 आरती पढ़ें</button>' +
          '<button type="button" class="mj-d-btn" data-act="jap" data-id="' + d.id + '">📿 जप +1 (' + cnt + ')</button>' +
          '<button type="button" class="mj-d-btn" data-act="bell">🔔 घंटी</button>' +
          '<button type="button" class="mj-d-btn" data-act="shankh">🐚 शंख</button>' +
        '</div>' +
        '<div class="mj-d-aarti" id="mjAarti_' + d.id + '"><strong>' + esc(d.aartiTitle) + '</strong>\n\n' + esc(d.aarti) + '</div>' +
      '</div>';
    }).join('');

    box.querySelectorAll('.mj-d-btn').forEach(function (b) {
      b.onclick = function () {
        var act = b.getAttribute('data-act');
        var id = b.getAttribute('data-id');
        if (act === 'bell') { window.mjPlayRealGhanti(); return; }
        if (act === 'shankh') { window.mjPlayRealShankh(); return; }
        if (act === 'aarti') {
          var pan = document.getElementById('mjAarti_' + id);
          if (pan) pan.classList.toggle('open');
          return;
        }
        if (act === 'jap') {
          var j = safeGet(STORE_DJAP, {});
          j[id] = (j[id] || 0) + 1;
          safeSet(STORE_DJAP, j);
          b.textContent = '📿 जप +1 (' + j[id] + ')';
          if (j[id] % 108 === 0) window.mjPlayRealGhanti();
        }
      };
    });
  }

  function ensureOverlay() {
    var ov = document.getElementById('mjV12Overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjV12Overlay';
    ov.innerHTML =
      '<div class="mj-v12-hdr">' +
        '<button type="button" class="mj-v12-back" id="mjV12CloseBtn">← होम</button>' +
        '<div><div style="font-size:15.5px;font-weight:900;">🙏 संपूर्ण 36 देवी-देवता, मंत्र व आरती कोष</div><div style="font-size:11px;color:#ffe8a3;">रियल लाउड घंटी • रियल शंख • 108 जप काउंटर</div></div>' +
      '</div>' +
      '<div class="mj-v12-tools">' +
        '<input type="search" id="mjV12Search" class="mj-v12-search" placeholder="🔍 भगवान, मंत्र या आरती खोजें (जैसे: शिव, काली, शनि, खाटू श्याम)...">' +
        '<div class="mj-v12-pills">' +
          '<button type="button" class="mj-v12-pill active" data-c="all">✨ सभी (' + DEITIES_36.length + ')</button>' +
          '<button type="button" class="mj-v12-pill" data-c="tridev">🔱 त्रिदेव व अवतार (8)</button>' +
          '<button type="button" class="mj-v12-pill" data-c="devi">🌺 माँ शक्ति व देवियाँ (9)</button>' +
          '<button type="button" class="mj-v12-pill" data-c="dev">🚩 प्रमुख पूज्य देव (10)</button>' +
          '<button type="button" class="mj-v12-pill" data-c="navgraha">🪐 नवग्रह देव (9)</button>' +
        '</div>' +
      '</div>' +
      '<div class="mj-v12-body" id="mjV12List"></div>';
    document.body.appendChild(ov);

    ov.querySelector('#mjV12CloseBtn').onclick = function () { window.mjCloseV12Deities(); };
    ov.querySelector('#mjV12Search').oninput = function (e) { curSearch = e.target.value || ''; renderDeityList(); };
    ov.querySelectorAll('.mj-v12-pill').forEach(function (p) {
      p.onclick = function () {
        curCat = p.getAttribute('data-c');
        ov.querySelectorAll('.mj-v12-pill').forEach(function (x) { x.classList.toggle('active', x === p); });
        renderDeityList();
      };
    });
    renderDeityList();
    return ov;
  }

  window.mjOpenV12Deities = function () {
    var ov = ensureOverlay();
    ov.classList.add('open');
    renderDeityList();
    try { history.pushState({ mjV12Deities: true }, '', '#deities-36'); } catch (e) {}
  };
  window.mjCloseV12Deities = function () {
    var ov = document.getElementById('mjV12Overlay');
    if (ov) ov.classList.remove('open');
  };

  function injectBanner() {
    if (document.getElementById('mjV12Banner')) return;
    var anchor = document.getElementById('mjV11Banner') || document.getElementById('mjV10LaunchBanner');
    var host = anchor ? anchor.parentNode : (document.getElementById('tab-dashboard') || document.querySelector('main'));
    if (!host) return;
    var b = document.createElement('div');
    b.id = 'mjV12Banner';
    b.innerHTML =
      '<div class="v12-pill">🔔 नया v15.0.0 • रियल लाउड घंटी/शंख + 36 देवी-देवता</div>' +
      '<div class="v12-title">सभी 36 हिंदू देवी-देवता, अपने-अपने मंत्र व संपूर्ण आरतियाँ</div>' +
      '<div class="v12-sub">अब घंटी व शंख पर टैप करने पर +7 dB लाउड असली मंदिर आवाज़ बजेगी — त्रिदेव, देवियाँ, खाटू श्याम, जगन्नाथ, अय्यप्पा, धन्वंतरि व सभी 9 नवग्रह एक साथ।</div>' +
      '<div class="v12-actions">' +
        '<button type="button" class="v12-quick-btn" id="mjV12OpenBtn">🙏 सभी 36 देव खोलें</button>' +
        '<button type="button" class="v12-quick-btn" id="mjV12BellBtn">🔔 रियल घंटी</button>' +
        '<button type="button" class="v12-quick-btn" id="mjV12ShankhBtn">🐚 रियल शंख</button>' +
      '</div>';
    b.onclick = function (e) {
      if (e.target.id === 'mjV12BellBtn') { e.stopPropagation(); window.mjPlayRealGhanti(); return; }
      if (e.target.id === 'mjV12ShankhBtn') { e.stopPropagation(); window.mjPlayRealShankh(); return; }
      window.mjOpenV12Deities();
    };
    if (anchor && anchor.nextSibling) host.insertBefore(b, anchor.nextSibling);
    else host.insertBefore(b, host.firstChild);
  }

  var _prevDockGo = window.mjDockGo;
  if (typeof _prevDockGo === 'function') {
    window.mjDockGo = function () { window.mjCloseV12Deities(); return _prevDockGo.apply(this, arguments); };
  }
  var _prevStepBack = window.mjStepBack;
  if (typeof _prevStepBack === 'function') {
    window.mjStepBack = function () {
      var ov = document.getElementById('mjV12Overlay');
      if (ov && ov.classList.contains('open')) { window.mjCloseV12Deities(); return true; }
      return _prevStepBack.apply(this, arguments);
    };
  }
  window.addEventListener('popstate', function () {
    var ov = document.getElementById('mjV12Overlay');
    if (ov && ov.classList.contains('open') && location.hash !== '#deities-36') window.mjCloseV12Deities();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectBanner);
  else injectBanner();
  setTimeout(injectBanner, 1000);
})();
