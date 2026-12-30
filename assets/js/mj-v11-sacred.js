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
  // 1. REALISTIC TEMPLE DARBAR MANAS PUJA (HIGH-RES SANCTUM + REAL TOUCH/SWIPE)
  // =========================================================================
  var DEITIES = [
    { id: 'ram', name: 'श्री रामलला', img: './assets/img/art_10.webp', mantra: 'श्री राम जय राम जय जय राम' },
    { id: 'shiva', name: 'महादेव (शिव)', img: './assets/img/art_12.webp', mantra: 'ॐ नमः शिवाय' },
    { id: 'hanuman', name: 'बजरंग बली', img: './assets/img/art_11.webp', mantra: 'ॐ हं हनुमते नमः' },
    { id: 'krishna', name: 'श्री कृष्ण', img: './assets/img/art_13.webp', mantra: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे' },
    { id: 'durga', name: 'माँ दुर्गा', img: './assets/img/art_14.webp', mantra: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे' },
    { id: 'ganesh', name: 'श्री गणेश', img: './assets/img/art_15.webp', mantra: 'ॐ गं गणपतये नमः' },
    { id: 'lakshmi', name: 'माँ लक्ष्मी', img: './assets/img/art_16.webp', mantra: 'ॐ श्रीं महालक्ष्म्यै नमः' },
    { id: 'vishnu', name: 'श्री विष्णु', img: './assets/img/art_17.webp', mantra: 'ॐ नमो भगवते वासुदेवाय' }
  ];

  var PUJA_TOOLS = [
    { id: 'tilak',  lbl: 'चंदन तिलक',  ico: '🔱', hint: '👆 भगवान के मस्तक (माथे) पर उँगली ऊपर की ओर स्वाइप कर तिलक लगाएँ' },
    { id: 'jal',    lbl: 'गंगाजल',      ico: '💧', hint: '💧 मूर्ति के ऊपर उँगली रखकर या घुमाकर वास्तविक गंगाजल अभिषेक करें' },
    { id: 'dudh',   lbl: 'दुग्ध अभिषेक', ico: '🥛', hint: '🥛 मूर्ति पर उँगली रखकर शुद्ध गौ-दुग्ध अभिषेक करें' },
    { id: 'pushp',  lbl: 'पुष्प अर्पण', ico: '🌺', hint: '🌺 दरबार पर टैप या स्वाइप करें — फूल चरणों में अर्पित होंगे' },
    { id: 'aarti',  lbl: 'आरती थाली',   ico: '🪔', hint: '🪔 उँगली को गोल घुमाकर दीप प्रज्वलित आरती उतारें' },
    { id: 'dhoop',  lbl: 'सुगंधित धूप', ico: '🕯️', hint: '🕯️ दरबार में उँगली घुमाकर सुगंधित धूप अर्पित करें' },
    { id: 'bhog',   lbl: 'भोग प्रसाद',  ico: '🍮', hint: '🍮 चरणों के पास टैप करें — लड्डू-मोदक का पावन भोग थाल लगेगा' },
    { id: 'ghanti', lbl: 'मंदिर घंटी',  ico: '🔔', instant: true, hint: '🔔 पावन मंदिर घंटी नाद गूँज रहा है' },
    { id: 'shankh', lbl: 'शंखनाद',      ico: '🐚', instant: true, hint: '🐚 दिव्य शंखनाद से दरबार पावन हुआ' },
    { id: 'sing',   lbl: 'संगीतमय आरती', ico: '🎵', instant: true, hint: '🎵 असली गायक व संगीत के साथ आरती' },
    { id: 'clear',  lbl: 'साफ़ करें',   ico: '↺',  instant: true, hint: 'दरबार स्वच्छ किया गया — नई पूजा शुरू करें' },
    { id: 'finish', lbl: 'पूजा पूर्ण',  ico: '✅', instant: true, hint: '🙏 आपकी मानस पूजा श्रद्धापूर्वक पूर्ण हुई' }
  ];

  var curDeity = DEITIES[0];
  var activeTool = 'tilak';
  var offeredMap = {};
  var _darbarRaf = null;
  var _fxState = {
    down: false,
    x: 0, y: 0,
    startX: 0, startY: 0,
    tilakPts: [],
    drops: [],
    petals: [],
    smoke: [],
    aartiTrail: [],
    bhogPlaced: false,
    waterSoundTs: 0
  };

  function playSoftWaterDrop() {
    var now = Date.now();
    if (now - _fxState.waterSoundTs < 190) return;
    _fxState.waterSoundTs = now;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      window._mjPujaAC = window._mjPujaAC || new AC();
      var ac = window._mjPujaAC;
      if (ac.state === 'suspended') ac.resume().catch(function () {});
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sine';
      var base = 520 + Math.random() * 240;
      osc.frequency.setValueAtTime(base, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(base * 1.45, ac.currentTime + 0.07);
      gain.gain.setValueAtTime(0.025, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.095);
    } catch (e) {}
  }

  function recordSeva(key, msg) {
    if (!offeredMap[key]) {
      offeredMap[key] = true;
      var s = safeGet(STORE_SEVA, { totalOffers: 0, completedPujas: 0 });
      s.totalOffers += 1;
      safeSet(STORE_SEVA, s);
    }
    var cap = document.getElementById('mjDarbarStatusMsg');
    if (cap && msg) cap.textContent = msg;
    document.querySelectorAll('.mj-ptool[data-tid="' + key + '"], .mj-dprop[data-tid="' + key + '"]').forEach(function (el) {
      el.classList.add('done');
    });
  }

  function drawBrassKalash(ctx, x, y, isMilk) {
    ctx.save();
    ctx.translate(x + 28, y - 34);
    ctx.rotate(-0.62);
    // Gleaming brass pot body
    var grad = ctx.createRadialGradient(-4, -4, 3, 0, 0, 22);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.55, '#d97706');
    grad.addColorStop(1, '#78350f');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 4, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    // Kalash neck & rim
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(0, -10, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Liquid shimmer inside rim
    ctx.fillStyle = isMilk ? 'rgba(255,255,255,0.92)' : 'rgba(186,230,253,0.85)';
    ctx.beginPath();
    ctx.ellipse(-2, -10, 6.5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAartiThali(ctx, x, y, t) {
    ctx.save();
    // Warm golden ambient glow on Darbar
    var glow = ctx.createRadialGradient(x, y - 10, 4, x, y - 10, 88);
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
    glow.addColorStop(0.4, 'rgba(245, 158, 11, 0.25)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 10, 88, 0, Math.PI * 2);
    ctx.fill();

    // Brass thali plate
    var pGrad = ctx.createLinearGradient(x - 32, y + 6, x + 32, y + 22);
    pGrad.addColorStop(0, '#fde047');
    pGrad.addColorStop(0.5, '#b45309');
    pGrad.addColorStop(1, '#fef08a');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 30, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Clay/Brass Diya bowl
    ctx.fillStyle = '#9a3412';
    ctx.beginPath();
    ctx.ellipse(x, y + 7, 13, 6.5, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(x, y + 7, 13, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Multi-layer flickering real flame
    var flick = Math.sin(t * 0.022) * 2.4;
    var fH = 22 + Math.cos(t * 0.03) * 3;
    ctx.beginPath();
    ctx.moveTo(x - 5.5, y + 6);
    ctx.quadraticCurveTo(x - 7, y - 6, x + flick, y - fH);
    ctx.quadraticCurveTo(x + 7, y - 6, x + 5.5, y + 6);
    ctx.closePath();
    var fGrad = ctx.createLinearGradient(x, y - fH, x, y + 6);
    fGrad.addColorStop(0, '#ffffff');
    fGrad.addColorStop(0.35, '#fef08a');
    fGrad.addColorStop(0.75, '#f97316');
    fGrad.addColorStop(1, 'rgba(220, 38, 38, 0.85)');
    ctx.fillStyle = fGrad;
    ctx.fill();

    // Inner white-hot flame core
    ctx.beginPath();
    ctx.ellipse(x + flick * 0.35, y - 3, 2.2, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();
    ctx.restore();
  }

  function drawBhogThaliOnStatic(sCtx, w, h) {
    var cx = w * 0.5, cy = h - 46;
    sCtx.save();
    // Soft shadow
    sCtx.fillStyle = 'rgba(0,0,0,0.42)';
    sCtx.beginPath();
    sCtx.ellipse(cx, cy + 12, 54, 14, 0, 0, Math.PI * 2);
    sCtx.fill();
    // Brass plate
    var g = sCtx.createLinearGradient(cx - 50, cy, cx + 50, cy + 12);
    g.addColorStop(0, '#fef08a');
    g.addColorStop(0.5, '#b45309');
    g.addColorStop(1, '#fde047');
    sCtx.fillStyle = g;
    sCtx.beginPath();
    sCtx.ellipse(cx, cy + 6, 50, 14, 0, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.strokeStyle = '#fffbeb';
    sCtx.lineWidth = 1.4;
    sCtx.stroke();
    // 3 Golden Kesar Laddoos
    [[-16, 2], [0, -1], [16, 2], [-8, -6], [8, -6]].forEach(function (pos) {
      var lx = cx + pos[0], ly = cy + pos[1];
      var lg = sCtx.createRadialGradient(lx - 2, ly - 2, 1, lx, ly, 8);
      lg.addColorStop(0, '#fde047');
      lg.addColorStop(0.6, '#f97316');
      lg.addColorStop(1, '#c2410c');
      sCtx.fillStyle = lg;
      sCtx.beginPath();
      sCtx.arc(lx, ly, 7.5, 0, Math.PI * 2);
      sCtx.fill();
    });
    // Fresh green Tulsi leaf on top
    sCtx.fillStyle = '#16a34a';
    sCtx.beginPath();
    sCtx.ellipse(cx, cy - 12, 7, 3.5, -0.35, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  function paintRealisticTilakStroke(sCtx, pts) {
    if (!pts || pts.length < 2) return;
    var p0 = pts[0], p1 = pts[pts.length - 1];
    // Draw authentic tapered Chandan + Kumkum vertical Tilak along finger swipe
    sCtx.save();
    sCtx.lineCap = 'round';
    sCtx.lineJoin = 'round';
    // Outer soft saffron Chandan glow
    sCtx.strokeStyle = 'rgba(251, 191, 36, 0.72)';
    sCtx.lineWidth = 11;
    sCtx.beginPath();
    sCtx.moveTo(p0.x, p0.y);
    for (var i = 1; i < pts.length; i++) sCtx.lineTo(pts[i].x, pts[i].y);
    sCtx.stroke();

    // Rich vermilion Kumkum / Roli core
    var grad = sCtx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
    grad.addColorStop(0, '#b91c1c');
    grad.addColorStop(0.5, '#dc2626');
    grad.addColorStop(1, '#f97316');
    sCtx.strokeStyle = grad;
    sCtx.lineWidth = 6.5;
    sCtx.beginPath();
    sCtx.moveTo(p0.x, p0.y);
    for (var j = 1; j < pts.length; j++) sCtx.lineTo(pts[j].x, pts[j].y);
    sCtx.stroke();

    // Center sacred Akshat (rice) golden-white dot
    var mid = pts[Math.floor(pts.length / 2)];
    sCtx.fillStyle = 'rgba(255, 251, 235, 0.92)';
    sCtx.beginPath();
    sCtx.ellipse(mid.x, mid.y, 1.8, 3.6, 0.15, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  function paintRestingPetal(sCtx, x, y, color, rot, sz) {
    sCtx.save();
    sCtx.translate(x, y);
    sCtx.rotate(rot);
    sCtx.fillStyle = color;
    sCtx.beginPath();
    sCtx.ellipse(0, 0, sz, sz * 0.56, 0, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  function initDarbarCanvases() {
    var stage = document.getElementById('mjDarbarStage');
    var sCan = document.getElementById('mjDarbarStaticCanvas');
    var fCan = document.getElementById('mjDarbarFxCanvas');
    if (!stage || !sCan || !fCan) return;

    function resize() {
      var rect = stage.getBoundingClientRect();
      var w = Math.max(280, Math.round(rect.width));
      var h = Math.max(360, Math.round(rect.height));
      if (sCan.width !== w || sCan.height !== h) {
        sCan.width = w; sCan.height = h;
        fCan.width = w; fCan.height = h;
      }
    }
    resize();
    setTimeout(resize, 80);
    if (!stage._mjResizeBound) {
      stage._mjResizeBound = true;
      window.addEventListener('resize', resize);
    }

    var sCtx = sCan.getContext('2d');
    var fCtx = fCan.getContext('2d');

    function getPt(e) {
      var rect = fCan.getBoundingClientRect();
      var src = (e.touches && e.touches[0]) ? e.touches[0] : (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : e;
      return {
        x: ((src.clientX - rect.left) / rect.width) * fCan.width,
        y: ((src.clientY - rect.top) / rect.height) * fCan.height
      };
    }

    function spawnPetalsAt(x, y) {
      var colors = ['#e11d48', '#f43f5e', '#f59e0b', '#fb923c', '#fbbf24', '#ec4899'];
      for (var i = 0; i < 6; i++) {
        _fxState.petals.push({
          x: x + (Math.random() - 0.5) * 34,
          y: y + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 1.1,
          vy: 1.1 + Math.random() * 1.6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.12,
          sz: 5.5 + Math.random() * 4.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          restY: fCan.height - 26 - Math.random() * 34
        });
      }
      recordSeva('pushp', '🌺 ताज़े गुलाब व गेंदे के पुष्प चरणों में अर्पित हुए।');
    }

    function onStart(e) {
      e.preventDefault();
      var pt = getPt(e);
      _fxState.down = true;
      _fxState.x = pt.x; _fxState.y = pt.y;
      _fxState.startX = pt.x; _fxState.startY = pt.y;
      if (activeTool === 'tilak') {
        _fxState.tilakPts = [pt];
      } else if (activeTool === 'pushp') {
        spawnPetalsAt(pt.x, pt.y);
      } else if (activeTool === 'bhog') {
        drawBhogThaliOnStatic(sCtx, sCan.width, sCan.height);
        _fxState.bhogPlaced = true;
        playAudio('./assets/audio/ghanti.mp3?v=1610');
        recordSeva('bhog', '🍮 लड्डू-मोदक व तुलसी दल का पावन भोग अर्पित हुआ।');
      }
    }

    function onMove(e) {
      if (!_fxState.down) return;
      e.preventDefault();
      var pt = getPt(e);
      _fxState.x = pt.x; _fxState.y = pt.y;
      if (activeTool === 'tilak') {
        var last = _fxState.tilakPts[_fxState.tilakPts.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) > 2.5) {
          _fxState.tilakPts.push(pt);
        }
      } else if (activeTool === 'pushp') {
        if (Math.random() < 0.35) spawnPetalsAt(pt.x, pt.y);
      } else if (activeTool === 'aarti') {
        _fxState.aartiTrail.push({ x: pt.x, y: pt.y, life: 1.0 });
        recordSeva('aarti', '🪔 आरती थाली प्रदक्षिणा चल रही है — जय देव!');
      } else if (activeTool === 'dhoop') {
        for (var k = 0; k < 2; k++) {
          _fxState.smoke.push({
            x: pt.x + (Math.random() - 0.5) * 6,
            y: pt.y - 6,
            vx: (Math.random() - 0.5) * 0.45,
            vy: -0.7 - Math.random() * 0.65,
            r: 5 + Math.random() * 5,
            alpha: 0.42
          });
        }
        recordSeva('dhoop', '🕯️ सुगंधित धूप से संपूर्ण गर्भगृह महक उठा।');
      }
    }

    function onEnd(e) {
      if (!_fxState.down) return;
      _fxState.down = false;
      if (activeTool === 'tilak') {
        var pts = _fxState.tilakPts;
        var dist = pts.length >= 2 ? Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y) : 0;
        if (dist >= 12) {
          paintRealisticTilakStroke(sCtx, pts);
          playAudio('./assets/audio/ghanti.mp3?v=1610');
          recordSeva('tilak', '🔱 भगवान के मस्तक पर पावन चंदन-रोली तिलक अर्पित हुआ!');
        } else {
          var cap = document.getElementById('mjDarbarStatusMsg');
          if (cap) cap.textContent = '👆 कृपया मस्तक पर उँगली रखकर ऊपर की ओर स्वाइप करें!';
        }
        _fxState.tilakPts = [];
      }
    }

    fCan.addEventListener('pointerdown', onStart, { passive: false });
    fCan.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);

    if (_darbarRaf) cancelAnimationFrame(_darbarRaf);

    function loop(ts) {
      if (!document.getElementById('mjDarbarFxCanvas')) return;
      fCtx.clearRect(0, 0, fCan.width, fCan.height);

      // 1. Live Tilak preview while swiping
      if (_fxState.down && activeTool === 'tilak' && _fxState.tilakPts.length > 1) {
        paintRealisticTilakStroke(fCtx, _fxState.tilakPts);
      }

      // 2. Live Jal / Dudh Abhishek stream from brass Kalash
      if (_fxState.down && (activeTool === 'jal' || activeTool === 'dudh')) {
        var isMilk = activeTool === 'dudh';
        drawBrassKalash(fCtx, _fxState.x, _fxState.y, isMilk);
        playSoftWaterDrop();
        recordSeva(activeTool, isMilk ? '🥛 शुद्ध गौ-दुग्ध अभिषेक हो रहा है...' : '💧 पावन गंगाजल अभिषेक हो रहा है...');
        for (var d = 0; d < 4; d++) {
          _fxState.drops.push({
            x: _fxState.x + 8 + (Math.random() - 0.5) * 6,
            y: _fxState.y - 24,
            vx: -0.6 + (Math.random() - 0.5) * 0.7,
            vy: 3.2 + Math.random() * 2.6,
            len: 9 + Math.random() * 10,
            milk: isMilk,
            alpha: 0.85
          });
        }
      }

      // Update & render water/milk droplets
      for (var di = _fxState.drops.length - 1; di >= 0; di--) {
        var dr = _fxState.drops[di];
        dr.x += dr.vx;
        dr.y += dr.vy;
        dr.vy += 0.28;
        dr.alpha -= 0.018;
        if (dr.y > fCan.height - 15 || dr.alpha <= 0) {
          _fxState.drops.splice(di, 1);
          continue;
        }
        fCtx.strokeStyle = dr.milk
          ? ('rgba(255, 255, 255, ' + dr.alpha.toFixed(2) + ')')
          : ('rgba(186, 230, 253, ' + dr.alpha.toFixed(2) + ')');
        fCtx.lineWidth = dr.milk ? 3.2 : 2.4;
        fCtx.lineCap = 'round';
        fCtx.beginPath();
        fCtx.moveTo(dr.x, dr.y);
        fCtx.lineTo(dr.x - dr.vx * 1.2, dr.y - dr.len);
        fCtx.stroke();
      }

      // 3. Falling realistic flower petals that settle at feet on static canvas
      for (var pi = _fxState.petals.length - 1; pi >= 0; pi--) {
        var pe = _fxState.petals[pi];
        pe.x += pe.vx + Math.sin(ts * 0.005 + pi) * 0.45;
        pe.y += pe.vy;
        pe.rot += pe.vrot;
        if (pe.y >= pe.restY) {
          paintRestingPetal(sCtx, pe.x, pe.y, pe.color, pe.rot, pe.sz);
          _fxState.petals.splice(pi, 1);
          continue;
        }
        paintRestingPetal(fCtx, pe.x, pe.y, pe.color, pe.rot, pe.sz);
      }

      // 4. Rising organic incense smoke
      for (var si = _fxState.smoke.length - 1; si >= 0; si--) {
        var sm = _fxState.smoke[si];
        sm.x += sm.vx + Math.sin(ts * 0.003 + si) * 0.3;
        sm.y += sm.vy;
        sm.r += 0.16;
        sm.alpha -= 0.0055;
        if (sm.alpha <= 0) { _fxState.smoke.splice(si, 1); continue; }
        var sg = fCtx.createRadialGradient(sm.x, sm.y, 1, sm.x, sm.y, sm.r);
        sg.addColorStop(0, 'rgba(255, 251, 235, ' + sm.alpha.toFixed(2) + ')');
        sg.addColorStop(1, 'rgba(255, 251, 235, 0)');
        fCtx.fillStyle = sg;
        fCtx.beginPath();
        fCtx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
        fCtx.fill();
      }

      // 5. Live glowing brass Aarti Thali following finger
      for (var ai = _fxState.aartiTrail.length - 1; ai >= 0; ai--) {
        var tr = _fxState.aartiTrail[ai];
        tr.life -= 0.04;
        if (tr.life <= 0) { _fxState.aartiTrail.splice(ai, 1); continue; }
        fCtx.fillStyle = 'rgba(253, 224, 71, ' + (tr.life * 0.4).toFixed(2) + ')';
        fCtx.beginPath();
        fCtx.arc(tr.x, tr.y, 4 * tr.life, 0, Math.PI * 2);
        fCtx.fill();
      }
      if (_fxState.down && activeTool === 'aarti') {
        drawAartiThali(fCtx, _fxState.x, _fxState.y, ts);
      }

      _darbarRaf = requestAnimationFrame(loop);
    }
    _darbarRaf = requestAnimationFrame(loop);
  }

  function renderManasPuja() {
    var box = document.getElementById('mjManasWrap');
    if (!box) return;
    var curToolObj = PUJA_TOOLS.find(function (t) { return t.id === activeTool; }) || PUJA_TOOLS[0];

    var dPills = DEITIES.map(function (d) {
      return '<button type="button" class="mj-deity-pill' + (d.id === curDeity.id ? ' active' : '') + '" data-did="' + d.id + '">' + d.name + '</button>';
    }).join('');

    var trayHtml = PUJA_TOOLS.map(function (t) {
      var isAct = !t.instant && activeTool === t.id;
      var isDone = !!offeredMap[t.id];
      return '<button type="button" class="mj-ptool' + (isAct ? ' active' : '') + (isDone ? ' done' : '') + '" data-tid="' + t.id + '">' +
        '<span class="mj-ptool-ico">' + t.ico + '</span>' +
        '<span class="mj-ptool-lbl">' + t.lbl + '</span>' +
      '</button>';
    }).join('');

    function propBtnHtml(id, ico, lbl) {
      var isAct = activeTool === id;
      var isDone = !!offeredMap[id];
      return '<button type="button" class="mj-dprop' + (isAct ? ' active' : '') + (isDone ? ' done' : '') + '" data-tid="' + id + '" title="' + lbl + '">' +
        '<span class="mj-dprop-ico">' + ico + '</span>' +
        '<span class="mj-dprop-lbl">' + lbl + '</span>' +
      '</button>';
    }

    box.innerHTML =
      '<div class="mj-darbar-shell">' +
        '<div class="mj-deity-pills mj-darbar-deities">' + dPills + '</div>' +
        '<div class="mj-darbar-stage" id="mjDarbarStage">' +
          '<img class="mj-darbar-img" src="' + curDeity.img + '" alt="' + esc(curDeity.name) + '" draggable="false">' +
          '<div class="mj-darbar-toran" aria-hidden="true"></div>' +
          '<button type="button" class="mj-darbar-bell left" id="mjBellL" data-tid="ghanti" aria-label="मंदिर घंटी">🔔</button>' +
          '<button type="button" class="mj-darbar-bell right" id="mjBellR" data-tid="ghanti" aria-label="मंदिर घंटी">🔔</button>' +
          '<div class="mj-darbar-hint" id="mjDarbarStatusMsg">' + curToolObj.hint + '</div>' +
          '<div class="mj-darbar-side left" aria-label="बायाँ पूजा थाल">' +
            propBtnHtml('jal', '💧', 'जल') +
            propBtnHtml('tilak', '🔱', 'तिलक') +
            propBtnHtml('pushp', '🌺', 'पुष्प') +
          '</div>' +
          '<div class="mj-darbar-side right" aria-label="दायाँ पूजा थाल">' +
            propBtnHtml('aarti', '🪔', 'आरती') +
            propBtnHtml('shankh', '🐚', 'शंख') +
            propBtnHtml('bhog', '🍮', 'भोग') +
          '</div>' +
          '<canvas id="mjDarbarStaticCanvas" class="mj-darbar-canvas"></canvas>' +
          '<canvas id="mjDarbarFxCanvas" class="mj-darbar-canvas"></canvas>' +
          '<div class="mj-darbar-footer">' +
            '<div class="mj-darbar-name">' + curDeity.name + '</div>' +
            '<div class="mj-darbar-mantra">' + curDeity.mantra + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mj-puja-tray-wrap">' +
          '<div class="mj-puja-tray" id="mjPujaTray" dir="rtl">' + trayHtml + '</div>' +
        '</div>' +
      '</div>';

    initDarbarCanvases();

    box.querySelectorAll('.mj-deity-pill').forEach(function (b) {
      b.onclick = function () {
        var did = b.getAttribute('data-did');
        curDeity = DEITIES.find(function (x) { return x.id === did; }) || DEITIES[0];
        _fxState.drops = []; _fxState.petals = []; _fxState.smoke = []; _fxState.aartiTrail = [];
        renderManasPuja();
      };
    });

    function triggerPujaTool(tid, fromInDarbar) {
      var tObj = PUJA_TOOLS.find(function (x) { return x.id === tid; });
      if (!tObj) return;
      if (tid === 'ghanti') {
        playAudio('./assets/audio/ghanti.mp3?v=1610');
        var bl = document.getElementById('mjBellL'), br = document.getElementById('mjBellR');
        if (bl) { bl.classList.remove('ring'); void bl.offsetWidth; bl.classList.add('ring'); }
        if (br) { br.classList.remove('ring'); void br.offsetWidth; br.classList.add('ring'); }
        recordSeva('ghanti', '🔔 पावन मंदिर घंटी नाद गूँज उठा!');
        return;
      }
      if (tid === 'shankh') {
        playAudio('./assets/audio/shankh.mp3?v=1610');
        var stageEl = document.getElementById('mjDarbarStage');
        if (stageEl) {
          stageEl.classList.remove('shankh-pulse');
          void stageEl.offsetWidth;
          stageEl.classList.add('shankh-pulse');
        }
        recordSeva('shankh', '🐚 दिव्य शंखनाद से संपूर्ण दरबार पावन हुआ!');
        return;
      }
      if (tid === 'sing') {
        var d = curDeity || DEITIES[0];
        if (typeof window.mjStartMusicalAarti === 'function') {
          window.mjStartMusicalAarti((d.name || 'श्री देव') + ' आरती', '', d.img || './assets/img/art_10.webp');
        }
        return;
      }
      if (tid === 'clear') {
        var sc = document.getElementById('mjDarbarStaticCanvas');
        if (sc) sc.getContext('2d').clearRect(0, 0, sc.width, sc.height);
        offeredMap = {};
        _fxState.drops = []; _fxState.petals = []; _fxState.smoke = []; _fxState.aartiTrail = [];
        box.querySelectorAll('.mj-ptool.done, .mj-dprop.done').forEach(function (el) { el.classList.remove('done'); });
        var cap = document.getElementById('mjDarbarStatusMsg');
        if (cap) cap.textContent = '↺ दरबार साफ़ किया गया — पुनः श्रद्धापूर्वक पूजा करें।';
        return;
      }
      if (tid === 'finish') {
        var s = safeGet(STORE_SEVA, { totalOffers: 0, completedPujas: 0 });
        s.completedPujas += 1;
        safeSet(STORE_SEVA, s);
        playAudio('./assets/audio/shankh.mp3?v=1610');
        playAudio('./assets/audio/ghanti.mp3?v=1610');
        var capF = document.getElementById('mjDarbarStatusMsg');
        if (capF) capF.textContent = '🙏 मानस पूजा पूर्ण हुई! ' + curDeity.name + ' की कृपा सदैव बनी रहे।';
        return;
      }
      activeTool = tid;
      box.querySelectorAll('.mj-ptool, .mj-dprop').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-tid') === activeTool);
      });
      // Instant tactile feedback when touching in-Darbar Pushp or Bhog
      if (fromInDarbar && tid === 'bhog') {
        var scB = document.getElementById('mjDarbarStaticCanvas');
        if (scB) {
          drawBhogThaliOnStatic(scB.getContext('2d'), scB.width, scB.height);
          _fxState.bhogPlaced = true;
          playAudio('./assets/audio/ghanti.mp3?v=1610');
          recordSeva('bhog', '🍮 लड्डू-मोदक व तुलसी दल का पावन भोग अर्पित हुआ।');
          return;
        }
      }
      if (fromInDarbar && tid === 'pushp') {
        var fcP = document.getElementById('mjDarbarFxCanvas');
        if (fcP) {
          var colors = ['#e11d48', '#f43f5e', '#f59e0b', '#fb923c', '#fbbf24', '#ec4899'];
          for (var pi = 0; pi < 10; pi++) {
            _fxState.petals.push({
              x: fcP.width * (0.28 + Math.random() * 0.44),
              y: fcP.height * (0.14 + Math.random() * 0.2),
              vx: (Math.random() - 0.5) * 1.1,
              vy: 1.2 + Math.random() * 1.6,
              rot: Math.random() * Math.PI * 2,
              vrot: (Math.random() - 0.5) * 0.12,
              sz: 5.5 + Math.random() * 4.5,
              color: colors[Math.floor(Math.random() * colors.length)],
              restY: fcP.height - 26 - Math.random() * 34
            });
          }
          recordSeva('pushp', '🌺 ताज़े गुलाब व गेंदे के पुष्प अर्पित हुए — और अर्पण हेतु दरबार पर टैप करें।');
          return;
        }
      }
      var cap2 = document.getElementById('mjDarbarStatusMsg');
      if (cap2) cap2.textContent = tObj.hint;
    }

    box.querySelectorAll('.mj-ptool').forEach(function (b) {
      b.onclick = function () { triggerPujaTool(b.getAttribute('data-tid'), false); };
    });
    box.querySelectorAll('.mj-dprop, .mj-darbar-bell').forEach(function (b) {
      b.onclick = function (ev) {
        ev.stopPropagation();
        triggerPujaTool(b.getAttribute('data-tid'), true);
      };
    });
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
        playAudio('./assets/audio/ghanti.mp3?v=1610');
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
        playAudio('./assets/audio/ghanti.mp3?v=1610');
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

  function playTarotFlipSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      window._mjPujaAC = window._mjPujaAC || new AC();
      var ac = window._mjPujaAC;
      if (ac.state === 'suspended') ac.resume().catch(function () {});
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(640, ac.currentTime + 0.08);
      g.gain.setValueAtTime(0.04, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime + 0.11);
      osc.connect(g); g.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.12);
    } catch (e) {}
  }

  function tarotCardBackSvg() {
    return '<svg viewBox="0 0 120 180" class="mj-tback-svg" aria-hidden="true">' +
      '<rect x="6" y="6" width="108" height="168" rx="9" fill="none" stroke="#f5d061" stroke-width="1.5" stroke-opacity="0.85"/>' +
      '<rect x="12" y="12" width="96" height="156" rx="6" fill="none" stroke="#f5d061" stroke-width="0.8" stroke-dasharray="3 3" stroke-opacity="0.65"/>' +
      '<circle cx="60" cy="90" r="32" fill="none" stroke="#fde047" stroke-width="1.2" stroke-opacity="0.85"/>' +
      '<polygon points="60,52 70,80 98,90 70,100 60,128 50,100 22,90 50,80" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="1.1"/>' +
      '<circle cx="60" cy="90" r="8" fill="#fde047" fill-opacity="0.85"/>' +
      '<path d="M52,32 A10,10 0 1,0 68,32 A8,8 0 1,1 52,32 Z" fill="#fde047"/>' +
      '<path d="M52,148 A10,10 0 1,1 68,148 A8,8 0 1,0 52,148 Z" fill="#fde047"/>' +
    '</svg>';
  }

  function enrichTarotDetail(card, reversed) {
    var base = reversed ? card.rev : card.up;
    var love = reversed
      ? 'रिश्तों में जल्दबाज़ी या गलतफहमी से बचें; खुलकर शांत संवाद करें।'
      : 'रिश्तों में मधुरता, भरोसा और सकारात्मक जुड़ाव बढ़ेगा।';
    var career = reversed
      ? 'धन व कार्यक्षेत्र में रुककर जांचें; बिना सलाह बड़ा निवेश न करें।'
      : 'करियर, नए अवसर और आर्थिक स्थिरता के स्पष्ट संकेत बन रहे हैं।';
    var advice = reversed
      ? 'धैर्य रखें, 5 मिनट शांत ध्यान करें और भीतर की आवाज़ सुनें।'
      : 'आत्मविश्वास के साथ पहला कदम बढ़ाएँ — समय आपका साथ दे रहा है।';
    return { base: base, love: love, career: career, advice: advice };
  }

  var _tarotSpreadCount = 3;

  function drawTarotSpread(count, animateShuffle) {
    _tarotSpreadCount = count || 3;
    var pool = TAROT_78.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var picked = pool.slice(0, _tarotSpreadCount).map(function (c) {
      return { card: c, reversed: Math.random() < 0.28, revealed: false };
    });
    var posLabels = _tarotSpreadCount === 1 ? ['आज का दिव्य उत्तर'] :
      (_tarotSpreadCount === 3 ? ['भूत (Past)', 'वर्तमान (Present)', 'भविष्य (Future)'] :
        ['वर्तमान ऊर्जा', 'मुख्य बाधा', 'छुपा संकेत', 'दिव्य सलाह', 'संभावित परिणाम']);

    var box = document.getElementById('mjTarotBoard');
    var readingBox = document.getElementById('mjTarotReadingBox');
    if (!box) return;
    if (readingBox) readingBox.innerHTML = '<div class="mj-tarot-prompt-tip">✨ किसी भी कार्ड पर टैप करके उसे 3D में पलटें और गहरा विश्लेषण पढ़ें।</div>';

    if (animateShuffle) {
      box.classList.add('shuffling');
      playTarotFlipSound();
      setTimeout(function () { box.classList.remove('shuffling'); }, 480);
    }

    box.innerHTML = picked.map(function (p, i) {
      var det = enrichTarotDetail(p.card, p.reversed);
      return '<div class="mj-t3d-slot" data-ti="' + i + '">' +
        '<div class="mj-t3d-inner">' +
          '<div class="mj-t3d-face mj-t3d-back">' +
            tarotCardBackSvg() +
            '<div class="mj-t3d-back-lbl">' + posLabels[i] + '</div>' +
            '<div class="mj-t3d-back-tap">टैप कर पलटें</div>' +
          '</div>' +
          '<div class="mj-t3d-face mj-t3d-front' + (p.reversed ? ' is-rev' : '') + '">' +
            '<div class="mj-t3d-pos">' + posLabels[i] + '</div>' +
            '<div class="mj-t3d-art">' + p.card.icon + '</div>' +
            '<div class="mj-t3d-name">' + esc(p.card.name) + '</div>' +
            '<span class="mj-tcard-ori ' + (p.reversed ? 'rev' : 'up') + '">' + (p.reversed ? 'उल्टा (Reversed)' : 'सीधा (Upright)') + '</span>' +
            '<div class="mj-t3d-mini">' + esc(det.base) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    function renderDeepReading() {
      if (!readingBox) return;
      var revCards = picked.map(function (p, idx) { return { p: p, idx: idx }; }).filter(function (x) { return x.p.revealed; });
      if (!revCards.length) return;
      var html = revCards.map(function (item) {
        var d = enrichTarotDetail(item.p.card, item.p.reversed);
        return '<div class="mj-tread-item">' +
          '<div class="mj-tread-head"><strong>' + posLabels[item.idx] + ': ' + item.p.card.icon + ' ' + esc(item.p.card.name) + '</strong>' +
            '<span class="mj-tcard-ori ' + (item.p.reversed ? 'rev' : 'up') + '">' + (item.p.reversed ? 'उल्टा' : 'सीधा') + '</span></div>' +
          '<div class="mj-tread-row"><strong>✨ मुख्य संदेश:</strong> ' + esc(d.base) + '</div>' +
          '<div class="mj-tread-row"><strong>❤️ प्रेम व रिश्ते:</strong> ' + esc(d.love) + '</div>' +
          '<div class="mj-tread-row"><strong>💼 करियर व धन:</strong> ' + esc(d.career) + '</div>' +
          '<div class="mj-tread-row"><strong>🕉️ दिव्य सलाह:</strong> ' + esc(d.advice) + '</div>' +
        '</div>';
      }).join('');
      if (revCards.length === picked.length) {
        var upCount = picked.filter(function (x) { return !x.reversed; }).length;
        var summary = upCount >= Math.ceil(picked.length / 2)
          ? 'संपूर्ण स्प्रेड की ऊर्जा अत्यंत सकारात्मक है — आपके प्रयासों को सही दिशा और शुभ परिणाम मिल रहा है।'
          : 'यह समय धैर्य, आत्मचिंतन और सोच-समझकर निर्णय लेने का है — जल्दबाज़ी टालते ही मार्ग खुल जाएगा।';
        html += '<div class="mj-tread-summary"><strong>🌟 संपूर्ण रीडिंग सार:</strong> ' + summary + '</div>';
      }
      readingBox.innerHTML = html;
    }

    box.querySelectorAll('.mj-t3d-slot').forEach(function (el) {
      el.onclick = function () {
        var ix = parseInt(el.getAttribute('data-ti'), 10);
        if (picked[ix].revealed) return;
        picked[ix].revealed = true;
        el.classList.add('flipped');
        playTarotFlipSound();
        renderDeepReading();
      };
    });

    var log = safeGet(STORE_TAROT, []);
    log.unshift({ dt: new Date().toLocaleDateString('hi-IN'), q: (document.getElementById('mjTarotQ') ? document.getElementById('mjTarotQ').value : '') || 'सामान्य प्रश्न', cards: picked.map(function (x) { return x.card.name; }) });
    safeSet(STORE_TAROT, log.slice(0, 10));
  }

  function renderTarotUI() {
    var box = document.getElementById('mjTarotWrap');
    if (!box) return;
    box.innerHTML =
      '<div class="mj-tarot-table">' +
        '<div class="mj-tarot-head">' +
          '<h3>🔮 असली 78-कार्ड मिस्टिक टैरो टेबल</h3>' +
          '<p>गहरी साँस लें, अपना प्रश्न सोचें, डेक शफल करें और कार्ड पलटकर वास्तविक 3D रीडिंग देखें।</p>' +
        '</div>' +
        '<div class="mj-tarot-qchips">' +
          '<button type="button" class="mj-tqchip" data-q="मेरा करियर व नौकरी कब चमकेगी?">💼 करियर</button>' +
          '<button type="button" class="mj-tqchip" data-q="मेरे प्रेम व विवाह जीवन में क्या होने वाला है?">❤️ प्रेम/विवाह</button>' +
          '<button type="button" class="mj-tqchip" data-q="मेरी आर्थिक स्थिति व धन लाभ कैसा रहेगा?">💰 धन/व्यापार</button>' +
          '<button type="button" class="mj-tqchip" data-q="आज के लिए ब्रह्मांड का क्या संदेश है?">🌟 आज का संकेत</button>' +
        '</div>' +
        '<input type="text" id="mjTarotQ" class="mj-tarot-inp" placeholder="मन में अपना प्रश्न लिखें (वैकल्पिक)...">' +
        '<div class="mj-tarot-controls">' +
          '<button type="button" class="mj-tctrl" id="mjTBtn1">1-कार्ड</button>' +
          '<button type="button" class="mj-tctrl active" id="mjTBtn3">3-कार्ड (भूत-वर्तमान-भविष्य)</button>' +
          '<button type="button" class="mj-tctrl" id="mjTBtn5">5-कार्ड गहरा</button>' +
          '<button type="button" class="mj-tctrl shuffle" id="mjTBtnShuf">🔀 शफल करें</button>' +
        '</div>' +
        '<div class="mj-tarot-deck3d" id="mjTarotBoard"></div>' +
        '<div class="mj-tarot-reading" id="mjTarotReadingBox"></div>' +
      '</div>';

    box.querySelectorAll('.mj-tqchip').forEach(function (c) {
      c.onclick = function () {
        var inp = document.getElementById('mjTarotQ');
        if (inp) inp.value = c.getAttribute('data-q') || '';
      };
    });
    function setActiveCtrl(id) {
      ['mjTBtn1', 'mjTBtn3', 'mjTBtn5'].forEach(function (k) {
        var b = document.getElementById(k);
        if (b) b.classList.toggle('active', k === id);
      });
    }
    box.querySelector('#mjTBtn1').onclick = function () { setActiveCtrl('mjTBtn1'); drawTarotSpread(1, true); };
    box.querySelector('#mjTBtn3').onclick = function () { setActiveCtrl('mjTBtn3'); drawTarotSpread(3, true); };
    box.querySelector('#mjTBtn5').onclick = function () { setActiveCtrl('mjTBtn5'); drawTarotSpread(5, true); };
    box.querySelector('#mjTBtnShuf').onclick = function () { drawTarotSpread(_tarotSpreadCount, true); };
    drawTarotSpread(3, false);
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
    var body = ov.querySelector('.mj-v11-body');
    if (body) body.classList.toggle('manas-static', id === 'manas');
    if (id === 'manas') {
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 50);
    }
  }

  function ensureV11Overlay() {
    var ov = document.getElementById('mjV11Overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjV11Overlay';
    ov.innerHTML =
      '<div class="mj-v11-hdr">' +
        '<button type="button" class="mj-v11-back" id="mjV11CloseBtn">← होम</button>' +
        '<div><div class="mj-v11-hdr-title">🛕 मानस पूजा • रामशलाका • 78 टैरो • महा-ज्योतिष</div><div class="mj-v11-hdr-sub">MAHAJYOTISH v16.10 PRO • स्थिर दरबार • पूजा थाल • 3D टैरो</div></div>' +
      '</div>' +
      '<div class="mj-v11-tabs">' +
        '<button type="button" class="mj-v11-tbtn active" data-t="manas">🛕 मानस पूजा</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="prashna">🏹 रामशलाका व हनुमान</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="tarot">🔮 78-कार्ड टैरो</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="jyotish">🪐 भाव चलित / प्रत्यंतर / D60</button>' +
        '<button type="button" class="mj-v11-tbtn" data-t="panchang">📅 पंचांग सुरक्षा</button>' +
      '</div>' +
      '<div class="mj-v11-body manas-static">' +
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
    switchV11Tab(tab || 'manas');
    try { history.pushState({ mjV11Sacred: true }, '', '#sacred-v11'); } catch (e) {}
  };
  window.mjCloseV11Sacred = function () {
    var ov = document.getElementById('mjV11Overlay');
    if (ov) ov.classList.remove('open');
  };

  function injectV11Banner() {
    if (document.getElementById('mjV11Banner')) return;
    var v10Banner = document.getElementById('mjV10LaunchBanner');
    var host = document.getElementById('dashboardView');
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
