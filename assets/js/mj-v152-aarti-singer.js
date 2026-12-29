/* ============================================================================
   MAHAJYOTISH v15.2.0 — Divine Musical Aarti Singer Engine (Offline)
   Harmonium (Raga Bhupali) + Manjira + Keherwa Tabla + Tanpura Drone
   + Line-by-Line Rhythmic Hindi Devotional Singing & Live Karaoke Lyrics
   ============================================================================ */
(function () {
  'use strict';


  // Verified Official Human-Sung Devotional Aarti Songs (Anuradha Paudwal, Hariharan, Lakkha, etc.)
  var REAL_SUNG_AARTIS = [
    { keys: ['गणेश', 'ganesh', 'गजानन', 'विघ्नहर्ता', 'गणपति'], yt: 'Yuex2EnsGiY', label: 'जय गणेश देवा — अनुराधा पौडवाल' },
    { keys: ['हनुमान', 'hanuman', 'बजरंग', 'बालाजी', 'balaji', 'अंजनी'], yt: 'DUNYVi_YOq8', label: 'आरती कीजै हनुमान लला की — लखबीर सिंह लक्खा' },
    { keys: ['चालीसा', 'chalisa'], yt: 'PlgIlN5gmQw', label: 'श्री हनुमान चालीसा — हरिहरन' },
    { keys: ['शिव', 'महादेव', 'भोले', 'shiva', 'ओंकारा', 'भैरव', 'bhairav', 'कार्तिकेय'], yt: 'BhwOproElxU', label: 'ॐ जय शिव ओंकारा — अनुराधा पौडवाल' },
    { keys: ['काली', 'kali', 'महाकाली'], yt: 'dVTUUtOHUCA', label: 'अम्बे तू है जगदम्बे काली — अनुराधा पौडवाल' },
    { keys: ['दुर्गा', 'अम्बे', 'गौरी', 'durga', 'पार्वती', 'वैष्णो', 'अन्नपूर्णा', 'गायत्री'], yt: 'RY1jmTTjvhI', label: 'जय अम्बे गौरी — अनुराधा पौडवाल' },
    { keys: ['लक्ष्मी', 'lakshmi', 'महालक्ष्मी'], yt: '3VxnPQWvg5w', label: 'ॐ जय लक्ष्मी माता — अनुराधा पौडवाल' },
    { keys: ['कृष्ण', 'कृष्णा', 'कुंजबिहारी', 'krishna', 'राधा', 'जगन्नाथ'], yt: 'EMO1AT1UQf0', label: 'आरती कुंजबिहारी की — हरिहरन' },
    { keys: ['खाटू', 'श्याम', 'khatu', 'shyam', 'बर्बरीक'], yt: 'q8PRUL0jYsA', label: 'ॐ जय श्री श्याम हरे — खाटू श्याम आरती' },
    { keys: ['राम', 'रघुबर', 'रघुवर', 'ram', 'अयोध्या', 'सीता', 'रामायण'], yt: 'R9sSyCg7-eg', label: 'आरती कीजै श्री रघुवर जी की — भक्ति गायन' },
    { keys: ['सरस्वती', 'saraswati', 'शारदा', 'शारदे'], yt: 'TTVAyS9wOV4', label: 'जय सरस्वती माता — अनुराधा पौडवाल' },
    { keys: ['सूर्य', 'surya', 'दिनकर', 'आदित्य'], yt: 'F9uURnkc8iA', label: 'ॐ जय सूर्य भगवान — अनुराधा पौडवाल' },
    { keys: ['गंगा', 'गंगे', 'ganga'], yt: 'Y5kIExTTtvY', label: 'ॐ जय गंगे माता — अनुराधा पौडवाल' },
    { keys: ['संतोषी', 'सन्तोषी', 'santoshi'], yt: 'LCYAyR6EmDI', label: 'जय संतोषी माता — अनुराधा पौडवाल' },
    { keys: ['शनि', 'shani', 'राहु', 'केतु', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'चंद्र'], yt: '42fouuhg9Pw', label: 'जय जय श्री शनिदेव — भक्ति गायन' },
    { keys: ['विष्णु', 'जगदीश', 'नारायण', 'vishnu', 'नरसिंह', 'दत्तात्रेय', 'परशुराम', 'कल्कि', 'धन्वंतरि'], yt: '3ucCEjXS9n8', label: 'ॐ जय जगदीश हरे — अनुराधा पौडवाल' }
  ];

  function findRealSungTrack(title, lyrics) {
    var hay = (String(title || '') + ' ' + String(lyrics || '').slice(0, 140)).toLowerCase();
    for (var i = 0; i < REAL_SUNG_AARTIS.length; i++) {
      var item = REAL_SUNG_AARTIS[i];
      for (var j = 0; j < item.keys.length; j++) {
        if (hay.indexOf(item.keys[j]) >= 0) return item;
      }
    }
    return REAL_SUNG_AARTIS[REAL_SUNG_AARTIS.length - 1]; // Om Jai Jagdish Hare default
  }

  var curPlayerMode = 'song'; // 'song' (real human singer) | 'offline' (harmonium+manjira+karaoke)

  var DEFAULT_AARTI_TEXT =
    'ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे।\n' +
    'भक्त जनों के संकट, दास जनों के संकट, क्षण में दूर करे॥\n' +
    'ॐ जय जगदीश हरे।\n' +
    'जो ध्यावे फल पावे, दुःख बिनसे मन का, स्वामी दुःख बिनसे मन का।\n' +
    'सुख सम्पत्ति घर आवे, कष्ट मिटे तन का॥\n' +
    'ॐ जय जगदीश हरे।\n' +
    'मात-पिता तुम मेरे, शरण गहूँ मैं किसकी, स्वामी शरण गहूँ मैं किसकी।\n' +
    'तुम बिन और न दूजा, आस करूँ मैं जिसकी॥\n' +
    'ॐ जय जगदीश हरे।\n' +
    'तुम पूरण परमात्मा, तुम अन्तर्यामी, स्वामी तुम अन्तर्यामी।\n' +
    'पारब्रह्म परमेश्वर, तुम सबके स्वामी॥\n' +
    'ॐ जय जगदीश हरे।\n' +
    'तुम करुणा के सागर, तुम पालनकर्ता, स्वामी तुम पालनकर्ता।\n' +
    'मैं मूरख खल कामी, कृपा करो भर्ता॥\n' +
    'ॐ जय जगदीश हरे।\n' +
    'विषय विकार मिटाओ, पाप हरो देवा, स्वामी पाप हरो देवा।\n' +
    'श्रद्धा भक्ति बढ़ाओ, सन्तन की सेवा॥\n' +
    'ॐ जय जगदीश हरे।';

  // ==================== 1. DEVOTIONAL TEMPLE ORCHESTRA ====================
  // Offline Web Audio synthesizer: Tanpura Drone + Harmonium Raga Bhupali + Manjira + Dholak
  var orchestra = {
    ctx: null,
    master: null,
    droneOscs: [],
    beatTimer: null,
    step: 0,
    running: false,
    muted: false,
    tempoBpm: 92
  };

  // Raga Bhupali (C Major Pentatonic: Sa, Re, Ga, Pa, Dha, Sa') Aarti melody
  var BHUPALI_SEQ = [
    261.63, 293.66, 329.63, 392.00,
    440.00, 392.00, 329.63, 293.66,
    329.63, 392.00, 440.00, 523.25,
    440.00, 392.00, 329.63, 261.63
  ];

  function getCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!orchestra.ctx) orchestra.ctx = new AC();
    if (orchestra.ctx.state === 'suspended') {
      try { orchestra.ctx.resume(); } catch (e) {}
    }
    return orchestra.ctx;
  }

  function playHarmoniumNote(ctx, dest, freq, dur) {
    var now = ctx.currentTime;
    var osc1 = ctx.createOscillator();
    var osc2 = ctx.createOscillator();
    var filt = ctx.createBiquadFilter();
    var gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.003, now); // subtle reed chorus detune

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(1150, now);
    filt.Q.setValueAtTime(1.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.032, now + dur * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(filt);
    osc2.connect(filt);
    filt.connect(gain);
    gain.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);
  }

  function playManjira(ctx, dest, accent) {
    var now = ctx.currentTime;
    var freqs = accent ? [3520, 5280, 7040] : [3960, 5940];
    freqs.forEach(function (f, i) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now);
      var vol = (accent ? 0.026 : 0.015) / (i + 1);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (accent ? 0.22 : 0.12));
      o.connect(g);
      g.connect(dest);
      o.start(now);
      o.stop(now + 0.24);
    });
  }

  function playDholak(ctx, dest, isBass) {
    var now = ctx.currentTime;
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = 'sine';
    if (isBass) {
      o.frequency.setValueAtTime(145, now);
      o.frequency.exponentialRampToValueAtTime(68, now + 0.14);
      g.gain.setValueAtTime(0.095, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    } else {
      o.frequency.setValueAtTime(320, now);
      o.frequency.exponentialRampToValueAtTime(190, now + 0.07);
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    }
    o.connect(g);
    g.connect(dest);
    o.start(now);
    o.stop(now + 0.2);
  }

  function startOrchestra() {
    stopOrchestra();
    if (orchestra.muted) return;
    var ctx = getCtx();
    if (!ctx) return;

    var master = ctx.createGain();
    master.gain.setValueAtTime(0.85, ctx.currentTime);
    master.connect(ctx.destination);
    orchestra.master = master;
    orchestra.running = true;
    orchestra.step = 0;

    // Warm Tanpura Drone (Low Sa 130.81 + Sa 261.63 + Pa 196.00)
    [130.81, 196.00, 261.63].forEach(function (f, idx) {
      var o = ctx.createOscillator();
      var fl = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = idx === 0 ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(f, ctx.currentTime);
      fl.type = 'lowpass';
      fl.frequency.setValueAtTime(650, ctx.currentTime);
      g.gain.setValueAtTime(idx === 0 ? 0.042 : 0.025, ctx.currentTime);
      o.connect(fl);
      fl.connect(g);
      g.connect(master);
      o.start();
      orchestra.droneOscs.push(o);
    });

    function tick() {
      if (!orchestra.running || !orchestra.master || !orchestra.ctx) return;
      var s = orchestra.step;
      var beatMs = Math.round(60000 / orchestra.tempoBpm / 2); // 8th-note grid

      // Harmonium melody every 2nd step
      if (s % 2 === 0) {
        var note = BHUPALI_SEQ[(s / 2) % BHUPALI_SEQ.length];
        playHarmoniumNote(orchestra.ctx, orchestra.master, note, (beatMs * 1.9) / 1000);
      }
      // Manjira on beats 0, 2, 4, 6
      if (s % 2 === 0) {
        playManjira(orchestra.ctx, orchestra.master, s % 8 === 0);
      }
      // Keherwa Dholak rhythm
      if (s % 8 === 0 || s % 8 === 6) {
        playDholak(orchestra.ctx, orchestra.master, true);
      } else if (s % 8 === 2 || s % 8 === 4) {
        playDholak(orchestra.ctx, orchestra.master, false);
      }

      orchestra.step = (s + 1) % 32;
      orchestra.beatTimer = setTimeout(tick, beatMs);
    }
    tick();
  }

  function stopOrchestra() {
    orchestra.running = false;
    if (orchestra.beatTimer) {
      clearTimeout(orchestra.beatTimer);
      orchestra.beatTimer = null;
    }
    orchestra.droneOscs.forEach(function (o) {
      try { o.stop(); o.disconnect(); } catch (e) {}
    });
    orchestra.droneOscs = [];
    if (orchestra.master) {
      try { orchestra.master.disconnect(); } catch (e) {}
      orchestra.master = null;
    }
  }

  // ==================== 2. KARAOKE SINGING ENGINE ====================
  var state = {
    title: 'श्री आरती',
    img: './assets/img/art_10.webp?v=152',
    lines: [],
    idx: 0,
    playing: false,
    paused: false,
    rate: 0.84,
    tempoMode: 'normal', // slow | normal | fast
    lineTimer: null,
    watchdog: null,
    runId: 0
  };

  function parseLyrics(raw) {
    var clean = String(raw || '').replace(/\r/g, '\n').trim();
    if (!clean || clean.length < 15) clean = DEFAULT_AARTI_TEXT;
    var parts = clean.split(/\n+/).map(function (l) { return l.trim(); }).filter(function (l) {
      return l.length > 1 && !/^[-=•*]+$/.test(l);
    });
    // Split overly long single-paragraph lyrics by Hindi danda (। / ॥)
    var out = [];
    parts.forEach(function (p) {
      if (p.length > 95 && /[।॥]/.test(p)) {
        p.split(/(?<=[।॥])\s*/).forEach(function (sub) {
          var s = sub.trim();
          if (s.length > 1) out.push(s);
        });
      } else {
        out.push(p);
      }
    });
    return out.length ? out : DEFAULT_AARTI_TEXT.split('\n');
  }

  function pickBestHindiVoice() {
    if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    var hi = vs.filter(function (v) { return /hi[-_]?in/i.test(v.lang || ''); });
    if (hi.length) {
      var googleHi = hi.find(function (v) { return /google|natural|neural/i.test(v.name || ''); });
      return googleHi || hi[0];
    }
    return vs.find(function (v) { return /in$/i.test(v.lang || ''); }) || null;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function ensureModal() {
    var m = document.getElementById('mjAartiSingerModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'mjAartiSingerModal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML =
      '<div class="mjas-shell" id="mjasShell">' +
        '<div class="mjas-head">' +
          '<div class="mjas-avatar-wrap"><img class="mjas-avatar" id="mjasAvatar" src="./assets/img/art_10.webp?v=152" alt="देव"></div>' +
          '<div class="mjas-head-txt">' +
            '<div class="mjas-title" id="mjasTitle">🪔 संगीतमय आरती</div>' +
            '<div class="mjas-status" id="mjasStatus">हारमोनियम • मंजीरा • तानपूरा के साथ</div>' +
          '</div>' +
          '<button type="button" class="mjas-close" id="mjasCloseBtn" aria-label="बंद करें">✕</button>' +
        '</div>' +
        '<div class="mjas-prog-wrap"><div class="mjas-prog-fill" id="mjasProgFill"></div></div>' +
        '<div class="mjas-mode-bar">' +
          '<button type="button" class="mjas-mode-btn active" id="mjasModeSong">🎶 असली गायक आरती (Song)</button>' +
          '<button type="button" class="mjas-mode-btn" id="mjasModeOffline">🪔 ऑफ़लाइन संगीत + पाठ</button>' +
        '</div>' +
        '<div class="mjas-yt-wrap" id="mjasYtWrap">' +
          '<div class="mjas-yt-cap"><span id="mjasYtLabel">🎶 असली संगीतमय आरती</span><span>▼ नीचे संपूर्ण आरती पढ़ें</span></div>' +
          '<iframe class="mjas-yt-frame" id="mjasYtFrame" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>' +
        '</div>' +
        '<div class="mjas-lyrics" id="mjasLyrics"></div>' +
        '<div class="mjas-controls">' +
          '<div class="mjas-btn-row">' +
            '<button type="button" class="mjas-btn primary" id="mjasPlayBtn">⏸ रोकें</button>' +
            '<button type="button" class="mjas-btn" id="mjasRestartBtn">⏮ फिर से</button>' +
            '<button type="button" class="mjas-btn" id="mjasBellBtn">🔔 घंटी</button>' +
            '<button type="button" class="mjas-btn" id="mjasMusicBtn">🎵 संगीत ON</button>' +
          '</div>' +
          '<div class="mjas-sub-row">' +
            '<div class="mjas-tempo-group">' +
              '<button type="button" class="mjas-chip" data-tempo="slow">🐢 धीमी</button>' +
              '<button type="button" class="mjas-chip active" data-tempo="normal">🎵 सामान्य</button>' +
              '<button type="button" class="mjas-chip" data-tempo="fast">⚡ तेज़</button>' +
            '</div>' +
            '<span class="mjas-hint" id="mjasCounter">पंक्ति 1 / 1</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    m.addEventListener('click', function (e) {
      if (e.target === m) window.mjStopMusicalAarti(true);
    });
    m.querySelector('#mjasCloseBtn').onclick = function () { window.mjStopMusicalAarti(true); };
    function setPlayerMode(mode) {
      curPlayerMode = mode;
      var sBtn = document.getElementById('mjasModeSong');
      var oBtn = document.getElementById('mjasModeOffline');
      var ytWrap = document.getElementById('mjasYtWrap');
      var ytFrame = document.getElementById('mjasYtFrame');
      var ytLbl = document.getElementById('mjasYtLabel');
      var ctrl = m.querySelector('.mjas-controls');
      if (sBtn) sBtn.classList.toggle('active', mode === 'song');
      if (oBtn) oBtn.classList.toggle('active', mode === 'offline');
      if (mode === 'song') {
        pauseSinging();
        state.paused = false;
        if (ytWrap) ytWrap.style.display = 'block';
        if (ctrl) ctrl.style.display = 'none';
        var trk = findRealSungTrack(state.title, state.lines.join(' '));
        if (ytLbl) ytLbl.textContent = '🎶 ' + trk.label;
        if (ytFrame) ytFrame.src = 'https://www.youtube.com/embed/' + trk.yt + '?autoplay=1&rel=0&playsinline=1&modestbranding=1';
        var st = document.getElementById('mjasStatus');
        if (st) st.textContent = '🎶 असली गायक के साथ संपूर्ण आरती — नीचे लिरिक्स पढ़ें';
      } else {
        if (ytFrame) ytFrame.src = 'about:blank';
        if (ytWrap) ytWrap.style.display = 'none';
        if (ctrl) ctrl.style.display = 'block';
        startSingingFrom(0);
      }
    }
    m._setPlayerMode = setPlayerMode;
    m.querySelector('#mjasModeSong').onclick = function () { setPlayerMode('song'); };
    m.querySelector('#mjasModeOffline').onclick = function () { setPlayerMode('offline'); };

    m.querySelector('#mjasPlayBtn').onclick = function () {
      if (state.playing) pauseSinging();
      else resumeSinging();
    };
    m.querySelector('#mjasRestartBtn').onclick = function () {
      state.idx = 0;
      startSingingFrom(0);
    };
    m.querySelector('#mjasBellBtn').onclick = function () {
      if (typeof window.mjPlayRealGhanti === 'function') window.mjPlayRealGhanti();
    };
    m.querySelector('#mjasMusicBtn').onclick = function (e) {
      orchestra.muted = !orchestra.muted;
      e.target.textContent = orchestra.muted ? '🔇 संगीत OFF' : '🎵 संगीत ON';
      if (orchestra.muted) stopOrchestra();
      else if (state.playing) startOrchestra();
    };
    m.querySelectorAll('[data-tempo]').forEach(function (btn) {
      btn.onclick = function () {
        var t = btn.getAttribute('data-tempo');
        state.tempoMode = t;
        state.rate = t === 'slow' ? 0.74 : (t === 'fast' ? 0.96 : 0.84);
        orchestra.tempoBpm = t === 'slow' ? 78 : (t === 'fast' ? 108 : 92);
        m.querySelectorAll('[data-tempo]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        if (state.playing && !orchestra.muted) startOrchestra();
      };
    });
    return m;
  }

  function renderLines() {
    var box = document.getElementById('mjasLyrics');
    if (!box) return;
    box.innerHTML = state.lines.map(function (ln, i) {
      return '<div class="mjas-line" data-i="' + i + '">' + esc(ln) + '</div>';
    }).join('');
    box.querySelectorAll('.mjas-line').forEach(function (el) {
      el.onclick = function () {
        var i = parseInt(el.getAttribute('data-i'), 10) || 0;
        startSingingFrom(i);
      };
    });
  }

  function updateUI() {
    var shell = document.getElementById('mjasShell');
    var playBtn = document.getElementById('mjasPlayBtn');
    var status = document.getElementById('mjasStatus');
    var fill = document.getElementById('mjasProgFill');
    var counter = document.getElementById('mjasCounter');
    if (shell) shell.classList.toggle('playing', state.playing);
    if (playBtn) playBtn.textContent = state.playing ? '⏸ रोकें' : '▶ गाएँ';
    if (status) {
      status.textContent = state.playing
        ? '🎵 संगीतमय आरती चल रही है • किसी भी पंक्ति पर टैप करें'
        : (state.paused ? '⏸ आरती रुकी हुई है — जारी रखने के लिए गाएँ दबाएँ' : '🙏 आरती पूर्ण हुई — जय हो!');
    }
    var total = Math.max(1, state.lines.length);
    var cur = Math.min(state.idx + 1, total);
    if (fill) fill.style.width = Math.round((cur / total) * 100) + '%';
    if (counter) counter.textContent = 'पंक्ति ' + cur + ' / ' + total;

    document.querySelectorAll('#mjasLyrics .mjas-line').forEach(function (el, i) {
      el.classList.toggle('active', i === state.idx);
      el.classList.toggle('sung', i < state.idx);
      if (i === state.idx) {
        try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      }
    });
  }

  function clearTimers() {
    if (state.lineTimer) { clearTimeout(state.lineTimer); state.lineTimer = null; }
    if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = null; }
  }

  var ttsAudio = null;
  var preloadAudio = null;
  function preloadNextLine(nextIdx) {
    if (nextIdx >= state.lines.length) return;
    if ((location.protocol !== 'https:' && location.protocol !== 'http:') || navigator.onLine === false) return;
    try {
      var nextTxt = String(state.lines[nextIdx] || '').slice(0, 190);
      if (!nextTxt) return;
      if (!preloadAudio) preloadAudio = new Audio();
      preloadAudio.preload = 'auto';
      preloadAudio.src = '/api/hindi-tts?text=' + encodeURIComponent(nextTxt);
      preloadAudio.load();
    } catch (e) {}
  }

  function stopTtsAudio() {
    if (ttsAudio) {
      try {
        ttsAudio.onended = null;
        ttsAudio.onerror = null;
        ttsAudio.pause();
        ttsAudio.removeAttribute('src');
        ttsAudio.load();
      } catch (e) {}
    }
  }

  function speakLineOfflineFallback(line, isChorus, estMs, myRunId, nextLine) {
    if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function') {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(line);
        var voice = pickBestHindiVoice();
        if (voice) u.voice = voice;
        u.lang = (voice && voice.lang) ? voice.lang : 'hi-IN';
        u.rate = state.rate;
        u.pitch = isChorus ? 1.09 : (state.idx % 2 === 0 ? 1.04 : 0.96);
        u.volume = 1.0;

        var done = false;
        u.onend = function () {
          if (done) return;
          done = true;
          nextLine();
        };
        u.onerror = function () {
          if (done) return;
          done = true;
          clearTimers();
          state.watchdog = setTimeout(nextLine, estMs);
        };
        window.speechSynthesis.speak(u);

        clearTimers();
        state.watchdog = setTimeout(function () {
          if (!done) {
            done = true;
            nextLine();
          }
        }, estMs + 4500);
        return;
      } catch (e) {}
    }
    clearTimers();
    state.watchdog = setTimeout(nextLine, estMs);
  }

  function singCurrentLine(myRunId) {
    if (!state.playing || myRunId !== state.runId) return;
    if (state.idx >= state.lines.length) {
      state.playing = false;
      state.paused = false;
      stopTtsAudio();
      stopOrchestra();
      if (typeof window.mjPlayRealGhanti === 'function') {
        try { window.mjPlayRealGhanti(); } catch (e) {}
      }
      updateUI();
      return;
    }

    updateUI();
    var line = state.lines[state.idx];
    var isChorus = /जय|स्वामी|मैया|माता|आरती|हरि|देवा|शंभू|हनुमान/.test(line);

    if (isChorus && state.idx > 0 && state.idx % 4 === 0 && orchestra.ctx && orchestra.master && !orchestra.muted) {
      playManjira(orchestra.ctx, orchestra.master, true);
    }

    var words = line.split(/\s+/).length;
    var estMs = Math.max(2600, Math.round((words * 540) / state.rate));
    var finished = false;

    function nextLine() {
      if (finished || !state.playing || myRunId !== state.runId) return;
      finished = true;
      clearTimers();
      state.idx += 1;
      state.lineTimer = setTimeout(function () {
        singCurrentLine(myRunId);
      }, 320);
    }

    // Primary Voice: Worker /api/hindi-tts MP3 (100% reliable in Android WebView APK)
    var canTryProxy = (location.protocol === 'https:' || location.protocol === 'http:') && navigator.onLine !== false;
    if (canTryProxy) {
      try {
        stopTtsAudio();
        if (!ttsAudio) {
          ttsAudio = new Audio();
          ttsAudio.preload = 'auto';
        }
        var chunk = line.slice(0, 190);
        ttsAudio.src = '/api/hindi-tts?text=' + encodeURIComponent(chunk);
        ttsAudio.playbackRate = state.tempoMode === 'slow' ? 0.90 : (state.tempoMode === 'fast' ? 1.08 : 0.96);
        ttsAudio.volume = 1.0;

        var fellBack = false;
        function fallbackOnce() {
          if (fellBack || finished || !state.playing || myRunId !== state.runId) return;
          fellBack = true;
          stopTtsAudio();
          speakLineOfflineFallback(line, isChorus, estMs, myRunId, nextLine);
        }

        ttsAudio.onended = nextLine;
        ttsAudio.onerror = fallbackOnce;

        clearTimers();
        state.watchdog = setTimeout(function () {
          if (!finished && !fellBack) nextLine();
        }, estMs + 6500);

        preloadNextLine(state.idx + 1);
        var p = ttsAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(fallbackOnce);
        }
        return;
      } catch (e) {}
    }

    speakLineOfflineFallback(line, isChorus, estMs, myRunId, nextLine);
  }

  function startSingingFrom(index) {
    clearTimers();
    state.runId += 1;
    var myRun = state.runId;
    state.idx = Math.max(0, Math.min(index, state.lines.length - 1));
    state.playing = true;
    state.paused = false;

    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (!orchestra.muted) startOrchestra();
    if (index === 0 && typeof window.mjPlayRealGhanti === 'function') {
      try { window.mjPlayRealGhanti(); } catch (e) {}
    }
    singCurrentLine(myRun);
  }

  function pauseSinging() {
    state.playing = false;
    state.paused = true;
    state.runId += 1;
    clearTimers();
    stopTtsAudio();
    stopOrchestra();
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    updateUI();
  }

  function resumeSinging() {
    if (state.idx >= state.lines.length) state.idx = 0;
    startSingingFrom(state.idx);
  }

  // ==================== 3. PUBLIC API ====================
  window.mjStartMusicalAarti = function (title, lyricsText, imgUrl) {
    var m = ensureModal();
    state.title = (title || 'संगीतमय आरती').trim();
    state.img = imgUrl || './assets/img/art_10.webp?v=152';
    state.lines = parseLyrics(lyricsText);
    state.idx = 0;

    var tEl = document.getElementById('mjasTitle');
    var aEl = document.getElementById('mjasAvatar');
    if (tEl) tEl.textContent = '🪔 ' + state.title;
    if (aEl) aEl.src = state.img;

    renderLines();
    m.classList.add('open');
    if (typeof m._setPlayerMode === 'function') {
      m._setPlayerMode(navigator.onLine === false ? 'offline' : 'song');
    } else {
      startSingingFrom(0);
    }
  };

  window.mjStopMusicalAarti = function (closeModal) {
    pauseSinging();
    state.paused = false;
    if (closeModal) {
      var m = document.getElementById('mjAartiSingerModal');
      if (m) m.classList.remove('open');
    }
  };

  // ==================== 4. UNIVERSAL HOOKS ACROSS MANDIR & 36 DEITIES ====================
  function getActiveMandirAartiInfo() {
    var dName = (document.getElementById('dmShrineName') && document.getElementById('dmShrineName').textContent || '').trim() || 'श्री देव आरती';
    var dImg = (document.getElementById('dmShrineImg') && document.getElementById('dmShrineImg').getAttribute('src')) || './assets/img/art_10.webp?v=152';

    // Ensure Mandir's inbuilt aarti content is populated in #dmShrineContentBox
    if (typeof window.__origDmSwitchShrineSubV86 === 'function') {
      try { window.__origDmSwitchShrineSubV86('aarti'); } catch (e) {}
    }
    var box = document.getElementById('dmShrineContentBox');
    var txt = box ? (box.innerText || box.textContent || '').trim() : '';
    if (!txt || txt.length < 25) {
      var mpr = document.getElementById('mprContent');
      txt = mpr ? (mpr.innerText || mpr.textContent || '').trim() : '';
    }
    return { title: dName + ' आरती', text: txt || DEFAULT_AARTI_TEXT, img: dImg };
  }

  function wireUniversalAartiHooks() {
    // A. Hook Divya Mandir's direct Aarti button: if no uploaded MP3 plays, sing inbuilt Aarti!
    if (typeof window.mjPlayDirectAarti === 'function' && !window.mjPlayDirectAarti.__mj152Wrapped) {
      var origDirect = window.mjPlayDirectAarti;
      var wrappedDirect = async function (customDeityText) {
        // Check if user has uploaded R2 MP3 first via fast API check
        var playedUploaded = false;
        try {
          var r = await fetch('/api/bhajan/list', { cache: 'no-store' });
          if (r && r.ok) {
            var data = await r.json();
            var list = Array.isArray(data) ? data : (data.tracks || data.files || []);
            if (list && list.length > 0) {
              var ok = await origDirect.apply(this, arguments);
              if (ok) playedUploaded = true;
            }
          }
        } catch (e) {}

        if (!playedUploaded) {
          var info = getActiveMandirAartiInfo();
          var title = customDeityText ? (String(customDeityText).trim() + ' आरती') : info.title;
          window.mjStartMusicalAarti(title, info.text, info.img);
          return true;
        }
        return true;
      };
      wrappedDirect.__mj152Wrapped = true;
      window.mjPlayDirectAarti = wrappedDirect;
    }

    // B. Hook Full Path Reader (#mjPathReaderModal) "सुनें" button
    if (typeof window.mjPlayFullPathAudio === 'function' && !window.mjPlayFullPathAudio.__mj152Wrapped) {
      var wrappedPath = function () {
        var title = (document.getElementById('mprHeading') && document.getElementById('mprHeading').textContent) ||
                    (document.getElementById('mprTitle') && document.getElementById('mprTitle').textContent) || 'श्री आरती';
        var txt = (document.getElementById('mprContent') && (document.getElementById('mprContent').innerText || document.getElementById('mprContent').textContent)) || '';
        var img = (document.getElementById('mprDeityImg') && document.getElementById('mprDeityImg').getAttribute('src')) || './assets/img/art_10.webp?v=152';
        window.mjStartMusicalAarti(title, txt, img);
      };
      wrappedPath.__mj152Wrapped = true;
      window.mjPlayFullPathAudio = wrappedPath;
    }

    // C. Hook Stop & Back buttons cleanly
    if (typeof window.mjStepBack === 'function' && !window.mjStepBack.__mj152Wrapped) {
      var prevBack = window.mjStepBack;
      var nextBack = function () {
        var m = document.getElementById('mjAartiSingerModal');
        if (m && m.classList.contains('open')) {
          window.mjStopMusicalAarti(true);
          return true;
        }
        return prevBack.apply(this, arguments);
      };
      nextBack.__mj152Wrapped = true;
      window.mjStepBack = nextBack;
    }
  }

  // D. Inject "🎵 आरती गाकर सुनें" button into all 36 Deities cards in #mjV12List
  function enhanceDeityCards() {
    var list = document.getElementById('mjV12List');
    if (!list) return;
    list.querySelectorAll('.mj-d-card').forEach(function (card) {
      var btns = card.querySelector('.mj-d-btns');
      if (!btns || btns.querySelector('.mj-d-btn.sing')) return;
      var aartiBox = card.querySelector('.mj-d-aarti');
      if (!aartiBox) return;

      var singBtn = document.createElement('button');
      singBtn.type = 'button';
      singBtn.className = 'mj-d-btn sing';
      singBtn.textContent = '🎵 गाकर सुनें';
      singBtn.onclick = function () {
        var nameEl = card.querySelector('.mj-d-name');
        var imgEl = card.querySelector('.mj-d-img');
        var strongEl = aartiBox.querySelector('strong');
        var title = (strongEl && strongEl.textContent) || ((nameEl && nameEl.textContent) + ' आरती');
        var fullTxt = (aartiBox.innerText || aartiBox.textContent || '').trim();
        if (strongEl && strongEl.textContent) {
          fullTxt = fullTxt.replace(strongEl.textContent, '').trim();
        }
        window.mjStartMusicalAarti(title, fullTxt, imgEl ? imgEl.getAttribute('src') : '');
      };
      btns.insertBefore(singBtn, btns.firstChild);
    });
  }

  function observeDeityList() {
    if (!window.MutationObserver || !document.body) return;
    var mo = new MutationObserver(function () {
      enhanceDeityCards();
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  function initV152() {
    wireUniversalAartiHooks();
    enhanceDeityCards();
    observeDeityList();
    if (window.speechSynthesis && window.speechSynthesis.getVoices) {
      try { window.speechSynthesis.getVoices(); } catch (e) {}
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV152);
  else initV152();
  setTimeout(initV152, 1000);
  setTimeout(initV152, 2200);
})();
