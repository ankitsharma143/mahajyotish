/* MAHAJYOTISH v15.0.0 — Daily Briefing, 432Hz Om Drone, Pomodoro Focus, 4-7-8 Breath, Gratitude Journal & Sanatan XP Quiz */
(function () {
  'use strict';

  var STORE_XP = 'mj_v13_xp';
  var STORE_JOURNAL = 'mj_v13_journal';
  var STORE_QUIZ = 'mj_v13_quiz';

  var WEEK_GUIDE = [
    { day: 'रविवार', color: 'लाल / केसरिया', num: '1, 4', win: 'प्रातः 7:00 – 9:30 AM', dev: 'सूर्य देव', tip: 'आत्मविश्वास व नेतृत्व कार्यों की शुरुआत करें; अहंकार से बचें।', vibe: 'Solar Reset Day ☀️ — नई दिशा और क्लैरिटी का दिन' },
    { day: 'सोमवार', color: 'सफेद / क्रीम', num: '2, 7', win: 'प्रातः 6:30 – 8:30 AM', dev: 'महादेव', tip: 'मन शांत रखें; ओवरथिंकिंग व जल्दबाज़ी के फैसले टालें।', vibe: 'Calm Focus Day 🌙 — शांत मन से बड़े काम पूरे करें' },
    { day: 'मंगलवार', color: 'लाल / सिंदूरी', num: '9, 3', win: 'प्रातः 8:00 – 10:30 AM', dev: 'हनुमान जी', tip: 'अटके हुए कठिन काम निपटाने के लिए श्रेष्ठ; बहस से बचें।', vibe: 'Action Mode 🔥 — डर छोड़कर पहला कदम बढ़ाएं' },
    { day: 'बुधवार', color: 'हरा', num: '5, 6', win: 'प्रातः 10:00 AM – 12:30 PM', dev: 'श्री गणेश', tip: 'पढ़ाई, इंटरव्यू, बिज़नेस डील व संवाद के लिए शुभ।', vibe: 'Smart Comm Day 💚 — नेटवर्क व स्किल से लाभ' },
    { day: 'गुरुवार', color: 'पीला / गोल्डन', num: '3, 9', win: 'प्रातः 7:30 – 10:00 AM', dev: 'श्री विष्णु / गुरु', tip: 'शिक्षा, मार्गदर्शन, बचत व शुभ संकल्प का सर्वोत्तम दिन।', vibe: 'Growth Vibe ✨ — सीखें, प्लान करें, आगे बढ़ें' },
    { day: 'शुक्रवार', color: 'सफेद / गुलाबी', num: '6, 5', win: 'प्रातः 9:00 – 11:30 AM', dev: 'माँ लक्ष्मी', tip: 'क्रिएटिविटी, रिश्तों में मधुरता व साफ-सफाई पर ध्यान दें।', vibe: 'Glow & Harmony 💖 — रिश्तों व कला में चमक' },
    { day: 'शनिवार', color: 'नीला / काला', num: '8, 4', win: 'प्रातः 8:30 – 11:00 AM', dev: 'शनि देव', tip: 'अनुशासन, लंबित कार्य पूरे करना व सेवा करने से शांति।', vibe: 'Discipline Day 🛡️ — शांत मेहनत का पक्का फल' }
  ];

  var QUIZ_BANK = [
    { q: 'भारत में कुल कितने प्रमुख ज्योतिर्लिंग हैं?', opts: ['9', '12', '18', '24'], ans: 1, exp: 'भगवान शिव के 12 प्रमुख ज्योतिर्लिंग पूरे भारत में स्थित हैं।' },
    { q: 'सर्वाष्टकवर्ग (Sarvashtakavarga) में सभी 12 भावों के बिंदुओं का कुल योग कितना होता है?', opts: ['108', '216', '337', '360'], ans: 2, exp: 'शास्त्रीय वैदिक नियम से सर्वाष्टकवर्ग का कुल योग हमेशा 337 बिंदु होता है।' },
    { q: 'रामशलाका प्रश्नावली की रचना किसने की थी?', opts: ['वाल्मीकि', 'गोस्वामी तुलसीदास', 'वेदव्यास', 'कालिदास'], ans: 1, exp: 'श्री रामशलाका प्रश्नावली गोस्वामी तुलसीदास जी द्वारा रचित 15×15 (225 अक्षर) ग्रिड है।' },
    { q: 'किस लोक की भद्रा को ही अशुभ/वर्ज्य माना जाता है?', opts: ['स्वर्ग लोक', 'पाताल लोक', 'पृथ्वी लोक', 'तीनों को'], ans: 2, exp: 'केवल पृथ्वी लोक की भद्रा अशुभ मानी जाती है; स्वर्ग व पाताल की भद्रा शुभ मानी जाती है।' },
    { q: 'संपूर्ण टैरो डेक में कुल कितने कार्ड होते हैं?', opts: ['22', '52', '64', '78'], ans: 3, exp: 'असली टैरो डेक में 22 Major + 56 Minor Arcana = 78 कार्ड होते हैं।' },
    { q: 'विंशोत्तरी महादशा चक्र कुल कितने वर्षों का होता है?', opts: ['60 वर्ष', '100 वर्ष', '108 वर्ष', '120 वर्ष'], ans: 3, exp: 'विंशोत्तरी महादशा कुल 120 वर्षों का चक्र है।' },
    { q: 'एकादशी व्रत किस तिथि में और किस नियम से खोला (पारण) जाता है?', opts: ['अमावस्या को', 'द्वादशी को हरि वासर समाप्त होने पर', 'उसी रात 12 बजे', 'सूर्यास्त के समय'], ans: 1, exp: 'पारण द्वादशी तिथि में सूर्योदय के बाद और हरि वासर समाप्त होने पर किया जाता है।' },
    { q: 'प्रथम ज्योतिर्लिंग किसे माना जाता है?', opts: ['केदारनाथ', 'काशी विश्वनाथ', 'सोमनाथ', 'महाकालेश्वर'], ans: 2, exp: 'गुजरात के वेरावल में स्थित श्री सोमनाथ प्रथम ज्योतिर्लिंग हैं।' },
    { q: 'Lo-Shu ग्रिड में "Golden Yog" किन अंकों से बनता है?', opts: ['1-2-3', '4-5-6', '7-8-9', '2-5-8'], ans: 1, exp: '4-5-6 को Golden Yog (समृद्धि व सफलता) और 2-5-8 को Silver Yog कहते हैं।' },
    { q: 'श्रीमद्भगवद्गीता में कुल कितने अध्याय हैं?', opts: ['12', '16', '18', '21'], ans: 2, exp: 'महाभारत के भीष्म पर्व में स्थित गीता में कुल 18 अध्याय हैं।' }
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
      // Harmonious Tanpura-like chord: Sa (136.1 Hz OM), Pa (204.15 Hz), High Sa (272.2 Hz)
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

  // ---- DAILY SANATAN + JYOTISH QUIZ ----
  function renderQuiz() {
    var box = document.getElementById('mjDailyQuizBox');
    if (!box) return;
    var dayIdx = Math.floor(Date.now() / 86400000) % QUIZ_BANK.length;
    var q = QUIZ_BANK[dayIdx];
    box.innerHTML =
      '<div style="font-size:13.8px;font-weight:900;color:#2b1606;margin-bottom:6px;">' + esc(q.q) + '</div>' +
      q.opts.map(function (o, i) {
        return '<button type="button" class="mj-quiz-opt" data-qi="' + i + '">' + esc(o) + '</button>';
      }).join('') +
      '<div id="mjQuizExp" class="mj-v13-note" style="margin-top:9px;font-weight:700;"></div>';
    var answered = false;
    box.querySelectorAll('.mj-quiz-opt').forEach(function (btn) {
      btn.onclick = function () {
        if (answered) return;
        answered = true;
        var pick = parseInt(btn.getAttribute('data-qi'), 10);
        var exp = document.getElementById('mjQuizExp');
        if (pick === q.ans) {
          btn.classList.add('right');
          addXP(20);
          if (exp) exp.textContent = '🎉 सही उत्तर! (+20 XP) — ' + q.exp;
        } else {
          btn.classList.add('wrong');
          box.querySelector('.mj-quiz-opt[data-qi="' + q.ans + '"]').classList.add('right');
          if (exp) exp.textContent = 'सीखने को मिला: ' + q.exp;
        }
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
  }

  function ensureOverlay() {
    var ov = document.getElementById('mjV13Overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjV13Overlay';
    ov.innerHTML =
      '<div class="mj-v13-hdr">' +
        '<button type="button" class="mj-v13-back" id="mjV13CloseBtn">← होम</button>' +
        '<div><div style="font-size:15.5px;font-weight:900;">🌟 डेली फोकस • ॐ ध्यान • डायरी • क्विज़</div><div style="font-size:11px;color:#fde68a;">Gen-Z व सनातन जीवनशैली (v15.0.0)</div></div>' +
      '</div>' +
      '<div class="mj-v13-tabs">' +
        '<button type="button" class="mj-v13-tbtn active" data-t="focus">🧘 ॐ ध्यान व फोकस</button>' +
        '<button type="button" class="mj-v13-tbtn" data-t="journal">📓 मन की डायरी</button>' +
        '<button type="button" class="mj-v13-tbtn" data-t="quiz">🧠 डेली क्विज़ (+XP)</button>' +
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
            '<h3>🧠 आज का सनातन व ज्योतिष ज्ञान क्विज़</h3>' +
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
    try { history.pushState({ mjV13Daily: true }, '', '#daily-v13'); } catch (e) {}
  };
  window.mjCloseV13Daily = function () {
    var ov = document.getElementById('mjV13Overlay');
    if (ov) ov.classList.remove('open');
  };

  function injectHomeCard() {
    if (document.getElementById('mjV13DailyCard')) return;
    var host = document.getElementById('tab-dashboard') || document.querySelector('.tab-content.active') || document.querySelector('main');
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
