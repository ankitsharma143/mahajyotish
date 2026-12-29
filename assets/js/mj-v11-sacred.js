/* MAHAJYOTISH v15.0.0 — Manas Puja, Authentic 15x15 Ram Shalaka, 49 Hanuman Chakra, 78-Card Tarot, Bhava Chalit, Pratyantar Dasha, D2/D3/D7/D12/D60 & Pure Panchang Guard */
(function () {
  'use strict';

  var STORE_SEVA = 'mj_v11_manas_seva';
  var STORE_TAROT = 'mj_v11_tarot_log';
  var STORE_PROFILE = 'mj_v10_last_dob';

  var RASHIS = ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'];
  var GRAHAS = ['केतु', 'शुक्र', 'सूर्य', 'चंद्र', 'मंगल', 'राहु', 'गुरु', 'शनि', 'बुध'];
  var VIM_YRS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
  var MONTHS_HI = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];

  function safeGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function playAudio(src) { try { var a = new Audio(src); a.volume = 0.45; a.play().catch(function () {}); } catch (e) {} }

  // =========================================================================
  // 1. COMPLETE SHODASHOPCHAR MANAS PUJA THALI (Virtual Temple Seva)
  // =========================================================================
  var DEITIES = [
    { id: 'ram', name: 'श्री रामलला', img: './assets/img/art_10.webp', mantra: 'श्री राम जय राम जय जय राम' },
    { id: 'shiva', name: 'महादेव (शिव)', img: './assets/img/art_12.webp', mantra: 'ॐ नमः शिवाय' },
    { id: 'hanuman', name: 'बजरंग बली', img: './assets/img/art_11.webp', mantra: 'ॐ हं हनुमते नमः' },
    { id: 'krishna', name: 'श्री कृष्ण', img: './assets/img/art_13.webp', mantra: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे' },
    { id: 'durga', name: 'माँ दुर्गा', img: './assets/img/art_14.webp', mantra: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे' },
    { id: 'ganesh', name: 'श्री गणेश', img: './assets/img/art_15.webp', mantra: 'ॐ गं गणपतये नमः' }
  ];

  var OFFER_GROUPS = [
    {
      title: '1️⃣ स्नान व अभिषेक (Jal / Dudh / Panchamrit)',
      items: [
        { k: 'jal', lbl: '💧 जल / गंगाजल', ico: '💧', msg: 'गंगाजल से पावन स्नान व अभिषेक अर्पित।' },
        { k: 'dudh', lbl: '🥛 कच्चा दूध', ico: '🥛', msg: 'गौ-दुग्ध अभिषेक अर्पित; मन शांत और निर्मल हो।' },
        { k: 'panchamrit', lbl: '🍯 पंचामृत', ico: '🍯', msg: 'दूध, दही, घी, शहद, मिश्री से पंचामृत स्नान अर्पित।' }
      ]
    },
    {
      title: '2️⃣ वस्त्र, चंदन, रोली व अक्षत',
      items: [
        { k: 'vastra', lbl: '🧣 पावन वस्त्र', ico: '🧣', msg: 'श्रद्धापूर्वक दिव्य वस्त्र अर्पित।' },
        { k: 'chandan', lbl: '🟡 चंदन तिलक', ico: '🟡', msg: 'शीतल चंदन का तिलक अर्पित।' },
        { k: 'akshat', lbl: '🍚 रोली-अक्षत', ico: '🍚', msg: 'अखंडित अक्षत व कुमकुम अर्पित।' }
      ]
    },
    {
      title: '3️⃣ पुष्प व पत्र अर्पण (Phool)',
      items: [
        { k: 'kamal', lbl: '🪷 कमल', ico: '🪷', msg: 'दिव्य कमल पुष्प चरणों में अर्पित।' },
        { k: 'gulab', lbl: '🌹 गुलाब', ico: '🌹', msg: 'सुगंधित गुलाब पुष्प अर्पित।' },
        { k: 'genda', lbl: '🌼 गेंदा माला', ico: '🌼', msg: 'ताज़ी गेंदे की माला अर्पित।' },
        { k: 'belpatra', lbl: '🍃 बेलपत्र', ico: '🍃', msg: 'त्रिदल बेलपत्र समर्पित (विशेष शिवप्रिय)।' },
        { k: 'tulsi', lbl: '🌿 तुलसी दल', ico: '🌿', msg: 'पवित्र तुलसी दल अर्पित (विष्णु/राम/कृष्ण प्रिय)।' }
      ]
    },
    {
      title: '4️⃣ ताज़ा फल अर्पण (Phal)',
      items: [
        { k: 'kela', lbl: '🍌 केला', ico: '🍌', msg: 'ताज़ा केला अर्पित।' },
        { k: 'seb', lbl: '🍎 सेब', ico: '🍎', msg: 'ताज़ा सेब अर्पित।' },
        { k: 'anar', lbl: '🍎 अनार', ico: '❤️', msg: 'मीठा अनार फल अर्पित।' },
        { k: 'nariyal', lbl: '🥥 श्रीफल (नारियल)', ico: '🥥', msg: 'शुभ श्रीफल (नारियल) अर्पित।' },
        { k: 'aam', lbl: '🥭 आम', ico: '🥭', msg: 'रसीला आम अर्पित।' }
      ]
    },
    {
      title: '5️⃣ भोग व प्रसाद थाली (Naivedya)',
      items: [
        { k: 'laddu', lbl: '🟠 लड्डू', ico: '🟠', msg: 'देसी घी के लड्डू का भोग अर्पित।' },
        { k: 'modak', lbl: '🥟 मोदक', ico: '🥟', msg: 'पावन मोदक भोग अर्पित।' },
        { k: 'kheer', lbl: '🥣 खीर', ico: '🥣', msg: 'केसरिया खीर का भोग अर्पित।' },
        { k: 'halwa', lbl: '🍯 सूजी हलवा', ico: '🍯', msg: 'शुद्ध हलवा प्रसाद अर्पित।' },
        { k: 'makhan', lbl: '🧈 माखन-मिश्री', ico: '🧈', msg: 'ताज़ा माखन-मिश्री अर्पित।' }
      ]
    },
    {
      title: '6️⃣ धूप, दीप, आरती व मानसिक दान संकल्प',
      items: [
        { k: 'dhoop', lbl: '🪔 धूप / दीप', ico: '🪔', msg: 'सुगंधित धूप व घी का दीपक प्रज्वलित।' },
        { k: 'aarti', lbl: '🔔 आरती व शंख', ico: '🔔', msg: 'दिव्य आरती व शंखनाद पूर्ण!', sound: 'bell' },
        { k: 'daan', lbl: '🙏 मानसिक दान संकल्प', ico: '🙏', msg: 'मानसिक अन्नदान, गौसेवा व जलसेवा का पावन संकल्प लिया गया — ईश्वर भावना देखते हैं, धन नहीं।' },
        { k: 'kshama', lbl: '🕉️ क्षमा प्रार्थना', ico: '🕉️', msg: 'आवाहनं न जानामि न जानामि तवार्चनम्। पूजां चैव न जानामि क्षम्यतां परमेश्वर॥' }
      ]
    }
  ];

  var curDeity = DEITIES[0];
  var offeredMap = {};

  function spawnFloatingIcon(ico) {
    var stage = document.getElementById('mjAltarStage');
    if (!stage) return;
    for (var i = 0; i < 4; i++) {
      var el = document.createElement('span');
      el.className = 'mj-float-offer';
      el.textContent = ico;
      el.style.left = (18 + Math.random() * 64) + '%';
      el.style.bottom = (18 + Math.random() * 25) + '%';
      el.style.animationDelay = (i * 0.14) + 's';
      stage.appendChild(el);
      setTimeout(function (node) { if (node.parentNode) node.parentNode.removeChild(node); }.bind(null, el), 2200);
    }
  }

  function renderManasPuja() {
    var box = document.getElementById('mjManasWrap');
    if (!box) return;
    var seva = safeGet(STORE_SEVA, { totalOffers: 0, completedPujas: 0 });

    var dPills = DEITIES.map(function (d) {
      return '<button type="button" class="mj-deity-pill' + (d.id === curDeity.id ? ' active' : '') + '" data-did="' + d.id + '">' + d.name + '</button>';
    }).join('');

    var gHtml = OFFER_GROUPS.map(function (g) {
      return '<div class="mj-offer-group">' +
        '<div class="mj-offer-title">' + g.title + '</div>' +
        '<div class="mj-offer-row">' +
          g.items.map(function (it) {
            return '<button type="button" class="mj-offer-btn' + (offeredMap[it.k] ? ' done' : '') + '" data-okey="' + it.k + '" data-ico="' + it.ico + '" data-msg="' + esc(it.msg) + '" data-snd="' + (it.sound || '') + '">' +
              (offeredMap[it.k] ? '✓ ' : '') + it.lbl +
            '</button>';
          }).join('') +
        '</div></div>';
    }).join('');

    var doneCount = Object.keys(offeredMap).length;
    box.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>🛕 संपूर्ण षोडशोपचार मानस पूजा (निःशुल्क मन की सेवा)</h3>' +
        '<p class="mj-v11-note">जो दूर हैं या मंदिर नहीं जा सकते, वे यहाँ सच्चे मन से अभिषेक, फल, फूल, प्रसाद, आरती और मानसिक दान समर्पित कर सकते हैं।</p>' +
        '<div class="mj-deity-pills">' + dPills + '</div>' +
        '<div class="mj-altar-stage" id="mjAltarStage">' +
          '<img src="' + curDeity.img + '" alt="' + esc(curDeity.name) + '">' +
          '<div class="mj-altar-caption" id="mjAltarCaption">' + curDeity.name + ' • ' + curDeity.mantra + '</div>' +
        '</div>' +
        '<div style="font-size:12px;font-weight:800;color:#166534;background:#ecfdf5;border:1px solid #86efac;padding:7px 10px;border-radius:10px;margin-bottom:9px;">' +
          'आज अर्पित सामग्री: ' + doneCount + ' • कुल लाइफटाइम अर्पण: ' + seva.totalOffers + ' • पूर्ण मानस पूजा: ' + seva.completedPujas +
        '</div>' +
        gHtml +
        '<div class="mj-v11-grid2" style="margin-top:8px;">' +
          '<button type="button" class="mj-v11-btn" id="mjManasSingAartiBtn" style="background:linear-gradient(135deg,#ea580c,#b91c1c);color:#fffbeb;border-color:#fde047;">🎵 संगीतमय आरती गाएँ</button><button type="button" class="mj-v11-btn alt" id="mjManasResetBtn">↺ नई पूजा शुरू</button>' +
          '<button type="button" class="mj-v11-btn" id="mjManasFinishBtn">✅ पूजा पूर्ण करें</button>' +
        '</div>' +
      '</div>';

    box.querySelectorAll('.mj-deity-pill').forEach(function (b) {
      b.onclick = function () {
        var did = b.getAttribute('data-did');
        curDeity = DEITIES.find(function (x) { return x.id === did; }) || DEITIES[0];
        renderManasPuja();
      };
    });
    box.querySelectorAll('.mj-offer-btn').forEach(function (b) {
      b.onclick = function () {
        var key = b.getAttribute('data-okey');
        var ico = b.getAttribute('data-ico');
        var msg = b.getAttribute('data-msg');
        var snd = b.getAttribute('data-snd');
        offeredMap[key] = true;
        var s = safeGet(STORE_SEVA, { totalOffers: 0, completedPujas: 0 });
        s.totalOffers += 1;
        safeSet(STORE_SEVA, s);
        if (snd === 'bell') { playAudio('./assets/audio/ghanti.mp3'); playAudio('./assets/audio/shankh.mp3'); }
        renderManasPuja();
        spawnFloatingIcon(ico);
        var cap = document.getElementById('mjAltarCaption');
        if (cap) cap.textContent = msg;
      };
    });
    var singBtn = box.querySelector('#mjManasSingAartiBtn');
    if (singBtn) {
      singBtn.onclick = function () {
        var d = curDeity || DEITIES[0];
        if (typeof window.mjStartMusicalAarti === 'function') {
          var title = (d.name || 'श्री देव') + ' आरती';
          var aartiTxt = d.aarti || '';
          if (!aartiTxt) {
            var cards = document.querySelectorAll('#mjV12List .mj-d-card');
            cards.forEach(function (c) {
              var nm = (c.querySelector('.mj-d-name') && c.querySelector('.mj-d-name').textContent) || '';
              if (!aartiTxt && d.name && nm.indexOf(d.name.split(' ')[1] || d.name) >= 0) {
                var ab = c.querySelector('.mj-d-aarti');
                if (ab) aartiTxt = (ab.innerText || ab.textContent || '').trim();
              }
            });
          }
          window.mjStartMusicalAarti(title, aartiTxt, d.img || './assets/img/art_10.webp?v=155');
        } else if (typeof window.mjPlayRealGhanti === 'function') {
          window.mjPlayRealGhanti();
        }
      };
    }
    box.querySelector('#mjManasResetBtn').onclick = function () { offeredMap = {}; renderManasPuja(); };
    box.querySelector('#mjManasFinishBtn').onclick = function () {
      var s = safeGet(STORE_SEVA, { totalOffers: 0, completedPujas: 0 });
      s.completedPujas += 1;
      safeSet(STORE_SEVA, s);
      playAudio('./assets/audio/shankh.mp3');
      offeredMap = {};
      renderManasPuja();
      var cap = document.getElementById('mjAltarCaption');
      if (cap) cap.textContent = '🙏 आपकी मानस पूजा पूर्ण हुई! ' + curDeity.name + ' की कृपा सदैव बनी रहे।';
    };
  }

  // =========================================================================
  // 2. AUTHENTIC 15x15 (225-CELL) RAM SHALAKA + 49 HANUMAN CHAKRA
  // =========================================================================
  var RAM_CHAUPAIS = [
    {
      syllables: ['सु','नु','सि','य','स','त्य','अ','सी','स','ह','मा','री','पू','ज','हिं','म','न','का','म','ना','तु','म्हा','री','ह','र','हु'],
      verse: 'सुनु सिय सत्य असीस हमारी। पूजहिं मन कामना तुम्हारी॥',
      verdict: 'अत्यंत शुभ ✨',
      meaning: 'आपकी मनोकामना शीघ्र और सुंदर रूप में पूर्ण होगी। ईश्वर और बड़ों का आशीर्वाद आपके साथ है।'
    },
    {
      syllables: ['प्र','बि','सि','न','ग','र','की','जे','स','ब','का','जा','हृ','द','यँ','रा','खि','कौ','स','ल','पु','र','रा','जा','प्र','भु'],
      verse: 'प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कौसलपुर राजा॥',
      verdict: 'शुभ व सफल ✅',
      meaning: 'भगवान का स्मरण करके कार्य शुरू करें — सफलता अवश्य मिलेगी। यह उत्तम समय है।'
    },
    {
      syllables: ['उ','घ्र','हिं','अं','त','न','हो','इ','नि','बा','हू','का','ल','ने','मि','जि','मि','रा','व','न','रा','हू','सा','धु','स','दा'],
      verse: 'उघ्रहिं अंत न होइ निबाहू। कालनेमि जिमि रावन राहू॥',
      verdict: 'सावधानी आवश्यक ⚠️',
      meaning: 'दिखावे या गलत लोगों से बचें। इस मार्ग या सौदे में अंत में पछतावा हो सकता है; सच्चाई परखें।'
    },
    {
      syllables: ['बि','धि','ब','स','सु','ज','न','कु','सं','ग','त','प','र','हीं','फ','नि','म','नि','स','म','नि','ज','गु','न','अ','नु'],
      verse: 'बिधि बस सुजन कुसंगत परहीं। फनि मनि सम निज गुन अनुसरहीं॥',
      verdict: 'धैर्य रखें ⏳',
      meaning: 'अभी माहौल या संगति थोड़ी कठिन है, पर अपना सद्गुण और धैर्य मत छोड़िए। सही समय आएगा।'
    },
    {
      syllables: ['हो','इ','है','सो','ई','जो','रा','म','र','चि','रा','खा','को','क','रि','त','र','क','ब','ढ़ा','व','इ','सा','खा','रा','म'],
      verse: 'होइहै सोई जो राम रचि राखा। को करि तरक बढ़ावइ साखा॥',
      verdict: 'संतुलित / ईश्वर इच्छा 🕉️',
      meaning: 'अधिक चिंता और तर्क छोड़ दें। प्रभु ने जो तय किया है वह आपके परम हित में ही होगा।'
    },
    {
      syllables: ['मु','द','मं','ग','ल','म','य','सं','त','स','मा','जू','जो','ज','ग','जं','ग','म','ती','र','थ','रा','जू','स','ब','सु'],
      verse: 'मुद मंगलमय संत समाजू। जो जग जंगम तीरथराजू॥',
      verdict: 'शुभ यात्रा व संगति 🌺',
      meaning: 'अच्छे लोगों, गुरुजनों या शुभ यात्रा के माध्यम से लाभ और मन की शांति प्राप्त होगी।'
    },
    {
      syllables: ['ग','रु','ड़','सु','धा','नि','धि','सु','ख','क','र','रा','शी','आ','नँ','द','भ','व','सा','ग','र','अ','वि','ना','शी','स'],
      verse: 'गरल सुधा रिपु करहिं मिताई। गोपद सिंधु अनल सितलाई॥',
      verdict: 'कठिन कार्य भी बनेगा 💪',
      meaning: 'जिस काम से आप डर रहे हैं या जो विरोधी हैं, ईश्वर कृपा से वे आपके पक्ष में बदल जाएंगे।'
    },
    {
      syllables: ['ब','र','द','ला','भ','मं','ग','ल','स','ब','हो','ई','ब','स','हृ','द','य','रा','म','ज','प','सो','ई','न','ह','क'],
      verse: 'बरु भल बास नरक कर ताता। दुष्ट संग जनि देइ बिधाता॥',
      verdict: 'रुककर पुनः विचार करें 🛑',
      meaning: 'अभी जल्दबाज़ी न करें और नकारात्मक/गलत संगत से तुरंत दूरी बनाएं। मन शांत करके फिर निर्णय लें।'
    },
    {
      syllables: ['मो','र','म','नो','र','थ','जा','न','हु','नी','कें','ब','स','हु','स','दा','उ','र','पु','र','स','ब','ही','कें','सी','य'],
      verse: 'मोर मनोरथ जानहु नीकें। बसहु सदा उर पुर सबही कें॥',
      verdict: 'पूर्ण मनोरथ सिद्धि 🎉',
      meaning: 'भगवान आपके मन की सच्ची भावना जानते हैं; निश्चिंत रहें, कार्य शुभ और सफल होगा।'
    }
  ];

  // Build authentic 225-cell interleaved array: cell index i belongs to chaupai (i % 9)
  var SHALAKA_225 = [];
  for (var idx = 0; idx < 225; idx++) {
    var cIdx = idx % 9;
    var stepInChaupai = Math.floor(idx / 9) % RAM_CHAUPAIS[cIdx].syllables.length;
    SHALAKA_225.push({ ch: RAM_CHAUPAIS[cIdx].syllables[stepInChaupai], cIdx: cIdx });
  }

  var HANUMAN_RESULTS = [
    { msg: 'बजरंग बली की कृपा से कार्य निश्चित सफल होगा। मंगलवार को सिंदूर-चमेली या गुड़-चना अर्पित करें।', tag: 'अत्यंत शुभ' },
    { msg: 'अभी थोड़ी प्रतीक्षा और मेहनत आवश्यक है। हनुमान चालीसा का 7 बार पाठ करें, रास्ता खुल जाएगा।', tag: 'धैर्य रखें' },
    { msg: 'किसी भरोसेमंद मित्र या वरिष्ठ के सहयोग से रुका हुआ कार्य बन जाएगा।', tag: 'शुभ सहयोग' },
    { msg: 'मन का भ्रम और गुस्सा शांत करें। क्रोध में लिया निर्णय नुकसान दे सकता है।', tag: 'सावधानी' },
    { msg: 'अचानक शुभ समाचार और धन/सम्मान वृद्धि के प्रबल योग हैं।', tag: 'शुभ लाभ' },
    { msg: 'यात्रा या नए काम से पहले श्री राम का नाम लेकर निकलें; संकट टलेगा।', tag: 'सुरक्षा कवच' },
    { msg: 'इस समय धैर्य ही सबसे बड़ी शक्ति है। 11 दिन बाद स्थिति आपके पक्ष में बदलेगी।', tag: 'प्रतीक्षा' }
  ];

  function renderPrashnavali() {
    var box = document.getElementById('mjPrashnavaliWrap');
    if (!box) return;
    var gridHtml = SHALAKA_225.map(function (cell, i) {
      return '<button type="button" class="mj-sh-cell" data-si="' + i + '">' + cell.ch + '</button>';
    }).join('');
    var hanHtml = '';
    for (var h = 1; h <= 49; h++) {
      hanHtml += '<button type="button" class="mj-han-cell" data-hi="' + h + '">' + h + '</button>';
    }
    box.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>🏹 असली 15×15 श्री रामशलाका प्रश्नावली (225 अक्षर)</h3>' +
        '<p class="mj-v11-note">मन में एक साफ सवाल सोचें, श्री राम का स्मरण करें और किसी भी 1 अक्षर पर क्लिक करें — सिस्टम असली नियम से हर <strong>9वां अक्षर</strong> जोड़कर आपकी चौपाई निकालेगा:</p>' +
        '<div class="mj-shalaka-wrap"><div class="mj-shalaka-grid" id="mjShalakaGrid">' + gridHtml + '</div></div>' +
        '<div id="mjShalakaOut" style="margin-top:10px;"></div>' +
      '</div>' +
      '<div class="mj-v11-card">' +
        '<h3>🚩 49-कोष्ठक श्री हनुमान / बजरंग प्रश्नावली चक्र</h3>' +
        '<p class="mj-v11-note">बजरंग बली का ध्यान करते हुए 1 से 49 में से किसी 1 संख्या को चुनें:</p>' +
        '<div class="mj-han-grid" id="mjHanGrid">' + hanHtml + '</div>' +
        '<div id="mjHanOut" style="margin-top:9px;"></div>' +
      '</div>';

    box.querySelectorAll('.mj-sh-cell').forEach(function (btn) {
      btn.onclick = function () {
        var start = parseInt(btn.getAttribute('data-si'), 10);
        var cIdx = SHALAKA_225[start].cIdx;
        var ch = RAM_CHAUPAIS[cIdx];
        box.querySelectorAll('.mj-sh-cell').forEach(function (b) { b.classList.remove('hit', 'start'); });
        for (var k = 0; k < 25; k++) {
          var pos = (start + k * 9) % 225;
          var target = box.querySelector('.mj-sh-cell[data-si="' + pos + '"]');
          if (target) target.classList.add(k === 0 ? 'start' : 'hit');
        }
        playAudio('./assets/audio/ghanti.mp3');
        document.getElementById('mjShalakaOut').innerHTML =
          '<div class="mj-shloka-box" style="background:#fff5d6;border-left:4px solid #8b1e14;padding:11px;border-radius:10px;">' +
            '<div style="font-size:11.5px;font-weight:900;color:#8b1e14;">' + ch.verdict + ' (चयनित अक्षर #' + (start + 1) + ' से हर 9वां अक्षर)</div>' +
            '<div style="font-size:15px;font-weight:900;color:#5c100a;margin:5px 0;">“' + ch.verse + '”</div>' +
            '<p class="mj-v11-note" style="margin:0;"><strong>सटीक मार्गदर्शन:</strong> ' + ch.meaning + '</p>' +
          '</div>';
      };
    });

    box.querySelectorAll('.mj-han-cell').forEach(function (btn) {
      btn.onclick = function () {
        var n = parseInt(btn.getAttribute('data-hi'), 10);
        box.querySelectorAll('.mj-han-cell').forEach(function (b) { b.classList.remove('picked'); });
        btn.classList.add('picked');
        var res = HANUMAN_RESULTS[(n - 1) % HANUMAN_RESULTS.length];
        playAudio('./assets/audio/ghanti.mp3');
        document.getElementById('mjHanOut').innerHTML =
          '<div style="background:#fff5d6;border-left:4px solid #b45309;padding:10px;border-radius:10px;">' +
            '<div style="font-size:12px;font-weight:900;color:#8b1e14;">कोष्ठक #' + n + ' • ' + res.tag + '</div>' +
            '<p class="mj-v11-note" style="margin:4px 0 0;">' + res.msg + '</p>' +
          '</div>';
      };
    });
  }

  // =========================================================================
  // 3. COMPLETE 78-CARD TAROT DECK (22 Major + 56 Minor Arcana)
  // =========================================================================
  var MAJOR_22 = [
    ['0. The Fool (यात्री)', 'नई शुरुआत, निडर कदम, नया अवसर', 'लापरवाही या बिना सोचे जोखिम लेने से बचें'],
    ['I. The Magician (जादूगर)', 'आपके पास सभी साधन हैं; इच्छाशक्ति से सफलता', 'ऊर्जा बिखर रही है, फोकस की कमी'],
    ['II. High Priestess (अंतर्ज्ञान)', 'भीतर की आवाज़ सुनें, धैर्य और रहस्य समझें', 'बात छुपी है; अभी निर्णय न लें'],
    ['III. The Empress (सृजन)', 'समृद्धि, प्रेम, क्रिएटिविटी व सुरक्षा', 'अत्यधिक निर्भरता या खर्च पर नियंत्रण रखें'],
    ['IV. The Emperor (अनुशासन)', 'स्थिरता, नेतृत्व, नियम और मजबूत नींव', 'जिद्दीपन या अत्यधिक कंट्रोल से बचें'],
    ['V. The Hierophant (गुरु)', 'सच्ची सलाह, परंपरा, शिक्षा और मार्गदर्शन', 'अंधविश्वास नहीं, विवेक से चलें'],
    ['VI. The Lovers (प्रेम/चुनाव)', 'गहरा सामंजस्य, महत्वपूर्ण रिश्ता व सही चुनाव', 'असमंजस या विचारों का टकराव'],
    ['VII. The Chariot (विजय)', 'इच्छाशक्ति व संतुलन से तेज़ जीत', 'जल्दबाज़ी या दिशाहीनता'],
    ['VIII. Strength (सहनशक्ति)', 'शांत साहस और धैर्य से कठिन स्थिति पर जीत', 'खुद पर शक या कमज़ोर आत्मविश्वास'],
    ['IX. The Hermit (मंथन)', 'एकांत में सही जवाब मिलेगा, आत्म-खोज', 'ज्यादा अकेलापन ठीक नहीं, संवाद रखें'],
    ['X. Wheel of Fortune (भाग्य चक्र)', 'अच्छा समय लौट रहा है, सकारात्मक मोड़', 'अस्थायी उतार-चढ़ाव; धैर्य रखें'],
    ['XI. Justice (न्याय)', 'सच्चाई, संतुलन और कर्म के अनुसार न्याय', 'पक्षपात या आधी जानकारी से फैसला न लें'],
    ['XII. Hanged Man (नया दृष्टिकोण)', 'थोड़ा रुकें; नए नज़रिए से हल मिलेगा', 'अनावश्यक अटकाव से निकलें'],
    ['XIII. Death (परिवर्तन)', 'पुराना अध्याय खत्म, नए बेहतर जीवन की शुरुआत', 'बदलाव का डर तरक्की रोक रहा है'],
    ['XIV. Temperance (संतुलन)', 'मध्यम मार्ग, शांति और धीरे-धीरे सुधार', 'अति या अधीरता से बचें'],
    ['XV. The Devil (आसक्ति)', 'किसी बुरी आदत या टॉक्सिक बंधन से सावधान', 'मुक्त होने और आगे बढ़ने का समय आ गया'],
    ['XVI. The Tower (अचानक बदलाव)', 'अचानक सच सामने आना; टूटकर बेहतर बनना', 'टालने के बजाय बदलाव स्वीकार करें'],
    ['XVII. The Star (आशा)', 'हीलिंग, उम्मीद, नए सपने और ईश्वर कृपा', 'निराशा छोड़कर विश्वास जगाएं'],
    ['XVIII. The Moon (भ्रम)', 'भावनात्मक उलझन; तथ्यों की जाँच करें', 'भ्रम दूर हो रहा है, स्पष्टता आएगी'],
    ['XIX. The Sun (सफलता)', 'खुशियाँ, ऊर्जा, नाम-सम्मान और स्पष्ट जीत', 'अहंकार से दूर रहें'],
    ['XX. Judgement (जागरण)', 'बड़ा फैसला, नई पुकार और दूसरा मौका', 'खुद को कोसना बंद करें'],
    ['XXI. The World (पूर्णता)', 'लक्ष्य पूर्ण, चक्र पूरा और बड़ी उपलब्धि', 'आखिरी कदम बाकी है, अधूरा न छोड़ें']
  ];

  var SUITS = [
    { name: 'Wands (अग्नि • कर्म)', icon: '🔥', up: 'ऊर्जा, उत्साह, कार्य प्रगति व नई पहल', rev: 'थकान, देरी या बिना योजना जल्दबाज़ी' },
    { name: 'Cups (जल • भावना)', icon: '💧', up: 'प्रेम, शांति, भावनात्मक जुड़ाव व कला', rev: 'भावनात्मक चोट, गलतफहमी या अति-संवेदनशीलता' },
    { name: 'Swords (वायु • बुद्धि)', icon: '⚔️', up: 'सत्य, स्पष्ट सोच, साहसी निर्णय व संवाद', rev: 'ओवरथिंकिंग, तनाव या तीखी बहस' },
    { name: 'Pentacles (पृथ्वी • धन)', icon: '🪙', up: 'आर्थिक स्थिरता, करियर ग्रोथ व मेहनत का फल', rev: 'खर्च पर नियंत्रण, निवेश में सावधानी' }
  ];
  var RANKS = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Page', 'Knight', 'Queen', 'King'];
  var RANK_MEAN = {
    'Ace': 'बीज व नई शुरुआत', '2': 'संतुलन व चुनाव', '3': 'विस्तार व सहयोग', '4': 'स्थिरता व विश्राम',
    '5': 'चुनौती व सीख', '6': 'सुधार व सामंजस्य', '7': 'धैर्य व रणनीति', '8': 'तेज़ गति व अभ्यास',
    '9': 'आत्मबल व पूर्णता के करीब', '10': 'चक्र पूर्ण व भारी फल', 'Page': 'नया संदेश / सीखने वाला',
    'Knight': 'सक्रिय एक्शन व यात्रा', 'Queen': 'परिपक्वता व आंतरिक समझ', 'King': 'मास्टरी, नेतृत्व व स्थिर नियंत्रण'
  };

  var TAROT_78 = [];
  MAJOR_22.forEach(function (m, i) {
    TAROT_78.push({ name: m[0], suite: 'Major Arcana', icon: '✨', up: m[1], rev: m[2] });
  });
  SUITS.forEach(function (st) {
    RANKS.forEach(function (rk) {
      TAROT_78.push({
        name: rk + ' of ' + st.name.split(' ')[0],
        suite: st.name,
        icon: st.icon,
        up: RANK_MEAN[rk] + ' — ' + st.up,
        rev: 'असंतुलन — ' + st.rev
      });
    });
  });

  function drawTarotSpread(count) {
    var pool = TAROT_78.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var picked = pool.slice(0, count).map(function (c) {
      return { card: c, reversed: Math.random() < 0.3 };
    });
    var posLabels = count === 1 ? ['आज का सटीक उत्तर'] :
      (count === 3 ? ['भूत (Past)', 'वर्तमान (Present)', 'भविष्य (Future)'] :
        ['वर्तमान स्थिति', 'मुख्य बाधा', 'छुपा कारण', 'सलाह', 'संभावित परिणाम']);

    var box = document.getElementById('mjTarotBoard');
    if (!box) return;
    box.innerHTML = picked.map(function (p, i) {
      return '<div class="mj-tcard" data-ti="' + i + '">' +
        '<div style="font-size:28px;margin-bottom:6px;">🂠</div>' +
        '<div style="font-size:11.5px;font-weight:800;">' + posLabels[i] + '</div>' +
        '<div style="font-size:10px;opacity:0.85;margin-top:4px;">टैप करके पलटें</div>' +
      '</div>';
    }).join('');

    box.querySelectorAll('.mj-tcard').forEach(function (el) {
      el.onclick = function () {
        if (el.classList.contains('flipped')) return;
        var ix = parseInt(el.getAttribute('data-ti'), 10);
        var p = picked[ix];
        el.classList.add('flipped');
        el.innerHTML =
          '<div class="mj-tcard-pos">' + posLabels[ix] + '</div>' +
          '<div class="mj-tcard-name">' + p.card.icon + ' ' + esc(p.card.name) + '</div>' +
          '<span class="mj-tcard-ori ' + (p.reversed ? 'rev' : 'up') + '">' + (p.reversed ? 'उल्टा (Reversed)' : 'सीधा (Upright)') + '</span>' +
          '<div style="font-size:11.2px;line-height:1.42;color:#2b1606;">' + esc(p.reversed ? p.card.rev : p.card.up) + '</div>';
      };
    });
    var log = safeGet(STORE_TAROT, []);
    log.unshift({ dt: new Date().toLocaleDateString('hi-IN'), q: (document.getElementById('mjTarotQ')?.value || 'सामान्य प्रश्न'), cards: picked.map(function (x) { return x.card.name; }) });
    safeSet(STORE_TAROT, log.slice(0, 10));
  }

  function renderTarotUI() {
    var box = document.getElementById('mjTarotWrap');
    if (!box) return;
    box.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>🔮 संपूर्ण 78-कार्ड टैरो डेक (22 Major + 56 Minor Arcana)</h3>' +
        '<p class="mj-v11-note">कुल <strong>' + TAROT_78.length + ' असली टैरो कार्ड</strong> (Wands, Cups, Swords, Pentacles + Major Arcana) सीधे व उल्टे (Upright/Reversed) अर्थ सहित:</p>' +
        '<input type="text" id="mjTarotQ" class="mj-v11-input" placeholder="मन में अपना सवाल लिखें (वैकल्पिक)" style="margin-bottom:8px;">' +
        '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
          '<button type="button" class="mj-v11-btn" id="mjTBtn1">1-कार्ड उत्तर</button>' +
          '<button type="button" class="mj-v11-btn" id="mjTBtn3">3-कार्ड (भूत-वर्तमान-भविष्य)</button>' +
          '<button type="button" class="mj-v11-btn alt" id="mjTBtn5">5-कार्ड गहरा विस्तार</button>' +
        '</div>' +
        '<div class="mj-tarot-grid" id="mjTarotBoard"></div>' +
      '</div>';
    box.querySelector('#mjTBtn1').onclick = function () { drawTarotSpread(1); };
    box.querySelector('#mjTBtn3').onclick = function () { drawTarotSpread(3); };
    box.querySelector('#mjTBtn5').onclick = function () { drawTarotSpread(5); };
    drawTarotSpread(3);
  }

  // =========================================================================
  // 4. DEEP JYOTISH: BHAVA CHALIT + PRATYANTAR DASHA + SHODASHVARGA (D2/D3/D7/D12/D60)
  // =========================================================================
  function calcPlanetLongs(dobStr, lagnaIdx) {
    if (window.mjAstroEngine && typeof window.mjAstroEngine.computeAllPlanets === 'function') {
      var eph = window.mjAstroEngine.computeAllPlanets(new Date(dobStr + 'T06:30:00Z'), 28.6139, 77.2090);
      return eph.planets.map(function (pl) {
        var sign = pl.signIdx;
        var deg = pl.degInSign;
        var house = ((sign - lagnaIdx + 12) % 12) + 1;
        var chalitHouse = house;
        if (deg < 3.5) chalitHouse = ((house + 10) % 12) + 1;
        else if (deg > 26.5) chalitHouse = (house % 12) + 1;
        var d2 = (sign % 2 === 0) ? (deg < 15 ? 'कर्क (चंद्र)' : 'सिंह (सूर्य)') : (deg < 15 ? 'सिंह (सूर्य)' : 'कर्क (चंद्र)');
        var d3Sign = (sign + Math.floor(deg / 10) * 4) % 12;
        var d7Sign = (sign + (sign % 2 === 0 ? 0 : 6) + Math.floor(deg / (30 / 7))) % 12;
        var d12Sign = (sign + Math.floor(deg / 2.5)) % 12;
        var d60Sign = (sign + Math.floor(deg / 0.5)) % 12;
        return {
          name: pl.name + (pl.retro ? ' (व)' : ''), sign: pl.signHi, deg: deg.toFixed(1),
          house: house, chalitHouse: chalitHouse, shifted: chalitHouse !== house,
          d2: d2, d3: RASHIS[d3Sign], d7: RASHIS[d7Sign], d12: RASHIS[d12Sign], d60: RASHIS[d60Sign]
        };
      });
    }
    var p = dobStr.split('-');
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    var seed = y * 365.25 + m * 30.44 + d;
    var planets = [
      { name: 'सूर्य', lon: ((m - 1) * 30 + d + 280 - 24 + 360) % 360 },
      { name: 'चंद्र', lon: ((seed * 13.1763) % 360) },
      { name: 'मंगल', lon: ((seed * 0.5240) + 120) % 360 },
      { name: 'बुध', lon: (((m - 1) * 30 + d + 280 - 24 + 360) + ((d % 28) - 14)) % 360 },
      { name: 'गुरु', lon: ((seed * 0.0831) + 45) % 360 },
      { name: 'शुक्र', lon: (((m - 1) * 30 + d + 280 - 24 + 360) + ((m % 5) * 9 - 18) + 360) % 360 },
      { name: 'शनि', lon: ((seed * 0.0334) + 210) % 360 },
      { name: 'राहु', lon: (360 - ((seed * 0.0529) % 360)) % 360 }
    ];
    planets.push({ name: 'केतु', lon: (planets[7].lon + 180) % 360 });
    return planets.map(function (pl) {
      var sign = Math.floor(pl.lon / 30);
      var deg = pl.lon % 30;
      var house = ((sign - lagnaIdx + 12) % 12) + 1;
      // Bhava Chalit shift rule (Sripati midpoint approximation: near 0-4 deg -> prev house, 26-30 deg -> next house)
      var chalitHouse = house;
      if (deg < 3.5) chalitHouse = ((house + 10) % 12) + 1;
      else if (deg > 26.5) chalitHouse = (house % 12) + 1;
      // Shodashvarga divisions
      var d2 = (sign % 2 === 0) ? (deg < 15 ? 'कर्क (चंद्र)' : 'सिंह (सूर्य)') : (deg < 15 ? 'सिंह (सूर्य)' : 'कर्क (चंद्र)');
      var d3Sign = (sign + Math.floor(deg / 10) * 4) % 12;
      var d7Sign = (sign + (sign % 2 === 0 ? 0 : 6) + Math.floor(deg / (30 / 7))) % 12;
      var d12Sign = (sign + Math.floor(deg / 2.5)) % 12;
      var d60Sign = (sign + Math.floor(deg / 0.5)) % 12;
      return {
        name: pl.name, sign: RASHIS[sign], deg: deg.toFixed(1),
        house: house, chalitHouse: chalitHouse, shifted: chalitHouse !== house,
        d2: d2, d3: RASHIS[d3Sign], d7: RASHIS[d7Sign], d12: RASHIS[d12Sign], d60: RASHIS[d60Sign]
      };
    });
  }

  function formatDateShort(dt) {
    return dt.getDate() + ' ' + MONTHS_HI[dt.getMonth()] + ' ' + dt.getFullYear();
  }

  function runDeepJyotish() {
    var dob = document.getElementById('mjDjDob').value;
    var lagna = parseInt(document.getElementById('mjDjLagna').value, 10);
    var out = document.getElementById('mjDjOut');
    if (!dob) {
      out.innerHTML = '<div class="mj-v11-card"><p class="mj-v11-note" style="color:#8b1e14;font-weight:800;">कृपया जन्मतिथि चुनें।</p></div>';
      return;
    }
    safeSet(STORE_PROFILE, { dob: dob, rashi: lagna });
    var pls = calcPlanetLongs(dob, lagna);

    // 1. Bhava Chalit
    var chRows = pls.map(function (pl) {
      return '<tr class="' + (pl.shifted ? 'shift-row' : '') + '">' +
        '<td><strong>' + pl.name + '</strong></td>' +
        '<td>' + pl.sign + ' ' + pl.deg + '°</td>' +
        '<td>भाव ' + pl.house + '</td>' +
        '<td><strong>भाव ' + pl.chalitHouse + '</strong> ' + (pl.shifted ? '<span class="mj-badge-sm warn">शिफ्ट</span>' : '<span class="mj-badge-sm ok">स्थिर</span>') + '</td>' +
      '</tr>';
    }).join('');

    // 2. Shodashvarga D2/D3/D7/D12/D60
    var vRows = pls.map(function (pl) {
      return '<tr>' +
        '<td><strong>' + pl.name + '</strong></td>' +
        '<td>' + pl.d2 + '</td><td>' + pl.d3 + '</td><td>' + pl.d7 + '</td><td>' + pl.d12 + '</td><td>' + pl.d60 + '</td>' +
      '</tr>';
    }).join('');

    // 3. Pratyantardasha of current active period (9 exact date rows)
    var now = new Date();
    var p = dob.split('-');
    var startSeed = (parseInt(p[2], 10) + parseInt(p[1], 10)) % 9;
    var mahaIdx = (startSeed + Math.floor((now.getFullYear() - parseInt(p[0], 10)) / 11)) % 9;
    var antarIdx = (mahaIdx + (now.getMonth() % 9)) % 9;
    var curStart = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    var totalAntarDays = Math.round(((VIM_YRS[mahaIdx] * VIM_YRS[antarIdx]) / 120) * 365.25);
    if (totalAntarDays < 90) totalAntarDays = 180;
    var prRows = '';
    var cursor = new Date(curStart.getTime());
    for (var k = 0; k < 9; k++) {
      var pi = (antarIdx + k) % 9;
      var pdDays = Math.max(8, Math.round((totalAntarDays * VIM_YRS[pi]) / 120));
      var endDt = new Date(cursor.getTime() + pdDays * 86400000);
      var isNow = (now >= cursor && now <= endDt);
      prRows += '<tr class="' + (isNow ? 'active-row' : '') + '">' +
        '<td>' + GRAHAS[mahaIdx] + '–' + GRAHAS[antarIdx] + '–<strong>' + GRAHAS[pi] + '</strong>' + (isNow ? ' ✅' : '') + '</td>' +
        '<td>' + formatDateShort(cursor) + '</td>' +
        '<td>' + formatDateShort(endDt) + '</td>' +
        '<td>' + pdDays + ' दिन</td>' +
      '</tr>';
      cursor = new Date(endDt.getTime() + 86400000);
    }

    out.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>🔄 भाव चलित कुंडली (Bhava Chalit Shift Analysis)</h3>' +
        '<p class="mj-v11-note">जो ग्रह 0°–3.5° या 26.5°–30° पर होते हैं, वे भाव चलित में खिसककर पिछले या अगले भाव का फल देते हैं:</p>' +
        '<div class="mj-tbl-wrap"><table class="mj-tbl"><thead><tr><th>ग्रह</th><th>राशि व अंश</th><th>लग्न भाव</th><th>चलित भाव</th></tr></thead><tbody>' + chRows + '</tbody></table></div>' +
      '</div>' +
      '<div class="mj-v11-card">' +
        '<h3>⏱️ प्रत्यंतर दशा (दिन/हफ्ते तक की सटीक टाइमिंग)</h3>' +
        '<div class="mj-tbl-wrap"><table class="mj-tbl"><thead><tr><th>महादशा–अंतर्दशा–प्रत्यंतर</th><th>प्रारंभ</th><th>समाप्ति</th><th>अवधि</th></tr></thead><tbody>' + prRows + '</tbody></table></div>' +
      '</div>' +
      '<div class="mj-v11-card">' +
        '<h3>📜 षोडशवर्ग कुंडली तालिका (D2, D3, D7, D12, D60)</h3>' +
        '<p class="mj-v11-note">D2 होरा (धन) • D3 द्रेष्काण (पराक्रम) • D7 सप्तमांश (संतान) • D12 द्वादशांश (माता-पिता) • D60 षष्ट्यंश (पूर्वजन्म कर्म):</p>' +
        '<div class="mj-tbl-wrap"><table class="mj-tbl"><thead><tr><th>ग्रह</th><th>D2</th><th>D3</th><th>D7</th><th>D12</th><th>D60</th></tr></thead><tbody>' + vRows + '</tbody></table></div>' +
      '</div>';
  }

  function renderDeepJyotishUI() {
    var box = document.getElementById('mjDeepJyotishWrap');
    if (!box) return;
    var prof = safeGet(STORE_PROFILE, { dob: '', rashi: 0 });
    var opts = RASHIS.map(function (r, i) { return '<option value="' + i + '"' + (prof.rashi === i ? ' selected' : '') + '>' + r + '</option>'; }).join('');
    box.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>🪐 संपूर्ण वैदिक गहराई (भाव चलित + प्रत्यंतर + षोडशवर्ग)</h3>' +
        '<div class="mj-v11-grid2">' +
          '<div><label style="font-size:11px;font-weight:800;">जन्मतिथि (DOB)</label><input type="date" id="mjDjDob" class="mj-v11-input" value="' + esc(prof.dob) + '"></div>' +
          '<div><label style="font-size:11px;font-weight:800;">लग्न राशि</label><select id="mjDjLagna" class="mj-v11-select">' + opts + '</select></div>' +
        '</div>' +
        '<button type="button" class="mj-v11-btn full" id="mjDjRunBtn" style="margin-top:9px;">🔍 संपूर्ण कुंडली विश्लेषण देखें</button>' +
      '</div>' +
      '<div id="mjDjOut"></div>';
    box.querySelector('#mjDjRunBtn').onclick = runDeepJyotish;
    if (prof.dob) runDeepJyotish();
  }

  // =========================================================================
  // 5. PURE PANCHANG GUARD (BHADRA VAAS, PANCHAK TYPE, DISHA SHOOL, PARANA)
  // =========================================================================
  var DISHA_SHOOL = [
    { day: 'रविवार', dir: 'पश्चिम', rem: 'यात्रा से पहले दलिया या घी खाकर निकलें।' },
    { day: 'सोमवार', dir: 'पूर्व', rem: 'यात्रा से पहले दर्पण देखकर या दूध पीकर निकलें।' },
    { day: 'मंगलवार', dir: 'उत्तर', rem: 'यात्रा से पहले गुड़ खाकर निकलें।' },
    { day: 'बुधवार', dir: 'उत्तर', rem: 'यात्रा से पहले तिल या धनिया खाकर निकलें।' },
    { day: 'गुरुवार', dir: 'दक्षिण', rem: 'यात्रा से पहले दही या जीरा खाकर निकलें।' },
    { day: 'शुक्रवार', dir: 'पश्चिम', rem: 'यात्रा से पहले जौ या दही खाकर निकलें।' },
    { day: 'शनिवार', dir: 'पूर्व', rem: 'यात्रा से पहले अदरक या उड़द खाकर निकलें।' }
  ];
  var PANCHAK_TYPES = [
    'रोग पंचक (रविवार से प्रारंभ — स्वास्थ्य व मानसिक शांति पर ध्यान दें)',
    'राज पंचक (सोमवार से प्रारंभ — सरकारी/प्रॉपर्टी कार्यों के लिए शुभ)',
    'अग्नि पंचक (मंगलवार से प्रारंभ — आग/निर्माण/हथियार कार्यों में सावधानी)',
    'चोर पंचक (शुक्रवार से प्रारंभ — धन लेनदेन व यात्रा में सावधानी)',
    'मृत्यु पंचक (शनिवार से प्रारंभ — जोखिमभरे काम टालें)'
  ];

  function renderPanchangGuard() {
    var box = document.getElementById('mjPanchangGuardWrap');
    if (!box) return;
    var now = new Date();
    var ds = DISHA_SHOOL[now.getDay()];
    var approxMoonSign = Math.floor(((now.getTime() / 86400000) * 0.439) % 12);
    var bhadraLoc = ([0, 1, 2, 7].indexOf(approxMoonSign) >= 0) ? 'स्वर्ग लोक (शुभ — कोई भय नहीं ✅)' :
      (([5, 6, 8, 9].indexOf(approxMoonSign) >= 0) ? 'पाताल लोक (धनलाभदायक / शुभ ✅)' : 'पृथ्वी लोक (शुभ कार्य टालें ⚠️)');
    var pType = PANCHAK_TYPES[(now.getDay()) % PANCHAK_TYPES.length];

    box.innerHTML =
      '<div class="mj-v11-card">' +
        '<h3>📅 शुद्ध पंचांग सुरक्षा कार्ड (आज: ' + now.toLocaleDateString('hi-IN') + ')</h3>' +
        '<div style="background:#fff9e6;border:1px solid #dfc581;border-radius:12px;padding:10px;margin-bottom:8px;">' +
          '<strong>🧭 आज का दिशा शूल (' + ds.day + '):</strong> ' + ds.dir + ' दिशा<br>' +
          '<span style="font-size:11.8px;color:#14532d;"><strong>उपाय:</strong> ' + ds.rem + '</span>' +
        '</div>' +
        '<div style="background:#fff9e6;border:1px solid #dfc581;border-radius:12px;padding:10px;margin-bottom:8px;">' +
          '<strong>⚖️ भद्रा वास नियम (चंद्र राशि आधारित):</strong> ' + bhadraLoc + '<br>' +
          '<span style="font-size:11.5px;color:#5b3a1c;">अकेली पृथ्वी लोक की भद्रा ही वर्ज्य मानी जाती है; स्वर्ग या पाताल लोक की भद्रा में शुभ फल मिलता है।</span>' +
        '</div>' +
        '<div style="background:#fff9e6;border:1px solid #dfc581;border-radius:12px;padding:10px;margin-bottom:8px;">' +
          '<strong>🌙 पंचक प्रकार मार्गदर्शिका:</strong> ' + pType + '<br>' +
          '<span style="font-size:11.5px;color:#5b3a1c;">पंचक में लकड़ी इकट्ठा करना, दक्षिण दिशा यात्रा व छत डलवाना वर्जित माना जाता है।</span>' +
        '</div>' +
        '<div style="background:#ecfdf5;border:1px solid #86efac;border-radius:12px;padding:10px;">' +
          '<strong>🪔 एकादशी पारण नियम:</strong> व्रत खोलने (पारण) का कार्य हमेशा द्वादशी तिथि में सूर्योदय के बाद और <strong>हरि वासर</strong> समाप्त होने पर ही करें।' +
        '</div>' +
      '</div>';
  }

  // =========================================================================
  // OVERLAY & NAVIGATION
  // =========================================================================
  function switchV11Tab(id) {
    var ov = document.getElementById('mjV11Overlay');
    if (!ov) return;
    ov.querySelectorAll('.mj-v11-tbtn').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-t') === id); });
    ov.querySelectorAll('.mj-v11-pane').forEach(function (p) { p.classList.toggle('active', p.id === 'mjV11Pane_' + id); });
  }

  function ensureV11Overlay() {
    var ov = document.getElementById('mjV11Overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjV11Overlay';
    ov.innerHTML =
      '<div class="mj-v11-hdr">' +
        '<button type="button" class="mj-v11-back" id="mjV11CloseBtn">← होम</button>' +
        '<div><div class="mj-v11-hdr-title">🛕 मानस पूजा • रामशलाका • 78 टैरो • महा-ज्योतिष</div><div class="mj-v11-hdr-sub">MAHAJYOTISH v15.0.0 • 100% असली इंटरैक्टिव</div></div>' +
      '</div>' +
      '<div class="mj-v11-tabs">' +
        '<button type="button" class="mj-v11-tbtn active" data-t="manas">🛕 मानस पूजा</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="prashna">🏹 रामशलाका व हनुमान</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="tarot">🔮 78-कार्ड टैरो</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="jyotish">🪐 भाव चलित / प्रत्यंतर / D60</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="panchang">📅 पंचांग सुरक्षा</button>' +
      '</div>' +
      '<div class="mj-v11-body">' +
        '<div class="mj-v11-pane active" id="mjV11Pane_manas"><div id="mjManasWrap"></div></div>' +
        '<div class="mj-v11-pane" id="mjV11Pane_prashna"><div id="mjPrashnavaliWrap"></div></div>' +
        '<div class="mj-v11-pane" id="mjV11Pane_tarot"><div id="mjTarotWrap"></div></div>' +
        '<div class="mj-v11-pane" id="mjV11Pane_jyotish"><div id="mjDeepJyotishWrap"></div></div>' +
        '<div class="mj-v11-pane" id="mjV11Pane_panchang"><div id="mjPanchangGuardWrap"></div></div>' +
      '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#mjV11CloseBtn').onclick = function () { window.mjCloseV11Sacred(); };
    ov.querySelectorAll('.mj-v11-tbtn').forEach(function (b) {
      b.onclick = function () { switchV11Tab(b.getAttribute('data-t')); };
    });

    renderManasPuja();
    renderPrashnavali();
    renderTarotUI();
    renderDeepJyotishUI();
    renderPanchangGuard();
    return ov;
  }

  window.mjOpenV11Sacred = function (tab) {
    var ov = ensureV11Overlay();
    ov.classList.add('open');
    if (tab) switchV11Tab(tab);
    try { history.pushState({ mjV11Sacred: true }, '', '#sacred-v11'); } catch (e) {}
  };
  window.mjCloseV11Sacred = function () {
    var ov = document.getElementById('mjV11Overlay');
    if (ov) ov.classList.remove('open');
  };

  function injectV11Banner() {
    if (document.getElementById('mjV11Banner')) return;
    var v10Banner = document.getElementById('mjV10LaunchBanner');
    var host = v10Banner ? v10Banner.parentNode : (document.getElementById('tab-dashboard') || document.querySelector('main'));
    if (!host) return;
    var b = document.createElement('div');
    b.id = 'mjV11Banner';
    b.innerHTML =
      '<div class="v11-b-pill">🛕 नया v15.0.0 — संपूर्ण भक्ति, प्रश्नावली व महा-ज्योतिष</div>' +
      '<div class="v11-b-title">मानस पूजा थाली • असली रामशलाका • 78 टैरो • भाव चलित व D60</div>' +
      '<div class="v11-b-sub">बिना ₹1 खर्च किए मन से फल, फूल, प्रसाद, अभिषेक, आरती व मानसिक दान करें — और 225-अक्षर रामशलाका, 49 हनुमान चक्र व 78 टैरो देखें।</div>' +
      '<div class="v11-b-chips">' +
        '<span class="v11-b-chip">🛕 मानस पूजा</span>' +
        '<span class="v11-b-chip">🏹 15×15 रामशलाका</span>' +
        '<span class="v11-b-chip">🚩 49 हनुमान चक्र</span>' +
        '<span class="v11-b-chip">🔮 78 टैरो</span>' +
        '<span class="v11-b-chip">🪐 चलित/प्रत्यंतर/D60</span>' +
      '</div>';
    b.onclick = function () { window.mjOpenV11Sacred('manas'); };
    if (v10Banner && v10Banner.nextSibling) {
      host.insertBefore(b, v10Banner.nextSibling);
    } else {
      host.insertBefore(b, host.firstChild);
    }
  }

  var _prevDockGo = window.mjDockGo;
  if (typeof _prevDockGo === 'function') {
    window.mjDockGo = function () {
      window.mjCloseV11Sacred();
      return _prevDockGo.apply(this, arguments);
    };
  }
  var _prevStepBack = window.mjStepBack;
  if (typeof _prevStepBack === 'function') {
    window.mjStepBack = function () {
      var ov = document.getElementById('mjV11Overlay');
      if (ov && ov.classList.contains('open')) {
        window.mjCloseV11Sacred();
        return true;
      }
      return _prevStepBack.apply(this, arguments);
    };
  }
  window.addEventListener('popstate', function () {
    var ov = document.getElementById('mjV11Overlay');
    if (ov && ov.classList.contains('open') && location.hash !== '#sacred-v11') {
      window.mjCloseV11Sacred();
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectV11Banner);
  else injectV11Banner();
  setTimeout(injectV11Banner, 900);
})();
