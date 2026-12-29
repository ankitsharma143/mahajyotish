/* MAHAJYOTISH v15.0.0 — Cosmic Neon OLED Mode, .ics Calendar Export, Birth Time Rectification & HI/EN Toggle */
(function () {
  'use strict';

  var STORE_THEME = 'mj_v14_neon_theme';
  var STORE_LANG = 'mj_v14_lang';

  var UPCOMING_EVENTS = [
    { title: 'पौष पुत्रदा एकादशी (व्रत)', date: '20270118', desc: 'MAHAJYOTISH: एकादशी व्रत — पारण अगले दिन द्वादशी को सूर्योदय के बाद।' },
    { title: 'मकर संक्रांति / उत्तरायण', date: '20270114', desc: 'MAHAJYOTISH: सूर्य मकर राशि प्रवेश, स्नान व दान महापर्व।' },
    { title: 'बसंत पंचमी (सरस्वती पूजा)', date: '20270211', desc: 'MAHAJYOTISH: माँ सरस्वती पूजन व अबूझ शुभ मुहूर्त।' },
    { title: 'महाशिवरात्रि महापर्व', date: '20270306', desc: 'MAHAJYOTISH: चार प्रहर शिव पूजन व रात्रि जागरण।' },
    { title: 'होलिका दहन', date: '20270321', desc: 'MAHAJYOTISH: फाल्गुन पूर्णिमा व होलिका दहन।' },
    { title: 'चैत्र नवरात्रि व गुड़ी पड़वा', date: '20270407', desc: 'MAHAJYOTISH: नववर्ष प्रारंभ व कलश स्थापना।' },
    { title: 'श्री राम नवमी', date: '20270415', desc: 'MAHAJYOTISH: प्रभु श्री राम जन्मोत्सव।' }
  ];

  function isNeon() { try { return localStorage.getItem(STORE_THEME) === 'neon'; } catch (e) { return false; } }
  function applyTheme(neon) {
    document.body.classList.toggle('mj-neon-mode', !!neon);
    try { localStorage.setItem(STORE_THEME, neon ? 'neon' : 'royal'); } catch (e) {}
    var fab = document.getElementById('mjNeonToggleFab');
    if (fab) fab.textContent = neon ? '☀️ Royal' : '🌙 Neon';
  }

  function applyLang(lang) {
    try { localStorage.setItem(STORE_LANG, lang); } catch (e) {}
    var map = lang === 'en'
      ? { mjDock_dashboard: ['🏠', 'Home'], mjDock_palm: ['🖐️', 'Scan'], mjDock_kundli: ['🪐', 'Kundli'], mjDock_panchang: ['📅', 'Calendar'], mjDock_divyamandir: ['🛕', 'Temple'], mjDock_live: ['🔴', 'Live'] }
      : { mjDock_dashboard: ['🏠', 'होम'], mjDock_palm: ['🖐️', 'स्कैन'], mjDock_kundli: ['🪐', 'कुंडली'], mjDock_panchang: ['📅', 'कैलेंडर'], mjDock_divyamandir: ['🛕', 'मंदिर'], mjDock_live: ['🔴', 'लाइव'] };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = '<span class="mj-di">' + map[id][0] + '</span><span>' + map[id][1] + '</span>';
    });
    var btn = document.getElementById('mjV14LangBtn');
    if (btn) btn.textContent = lang === 'en' ? '🇮🇳 हिंदी' : '🌐 EN';
  }

  function downloadICS() {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mahaindustries//MAHAJYOTISH//HI', 'CALSCALE:GREGORIAN'];
    UPCOMING_EVENTS.forEach(function (ev, i) {
      lines.push('BEGIN:VEVENT');
      lines.push('UID:mj-v14-' + i + '-' + ev.date + '@mahajyotish');
      lines.push('DTSTART;VALUE=DATE:' + ev.date);
      lines.push('SUMMARY:' + ev.title);
      lines.push('DESCRIPTION:' + ev.desc);
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'MAHAJYOTISH-Vrat-2027.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function openModal(kind) {
    var m = document.getElementById('mjV14Modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'mjV14Modal';
      document.body.appendChild(m);
      m.onclick = function (e) { if (e.target === m) m.classList.remove('open'); };
    }
    if (kind === 'ics') {
      var listHtml = UPCOMING_EVENTS.map(function (ev) {
        var gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.title) + '&dates=' + ev.date + '/' + ev.date + '&details=' + encodeURIComponent(ev.desc);
        var dt = ev.date.slice(6, 8) + '/' + ev.date.slice(4, 6) + '/' + ev.date.slice(0, 4);
        return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 9px;border:1px solid #334155;border-radius:10px;margin-bottom:6px;background:#1e293b;font-size:12px;">' +
          '<div><strong>' + ev.title + '</strong><br><span style="color:#94a3b8;">' + dt + '</span></div>' +
          '<a href="' + gcal + '" target="_blank" rel="noopener" style="color:#38bdf8;font-weight:800;text-decoration:none;white-space:nowrap;">+ GCal</a>' +
        '</div>';
      }).join('');
      m.innerHTML =
        '<div class="mj-v14-mbox">' +
          '<h3>📅 फोन / Google Calendar में व्रत जोड़ें</h3>' +
          listHtml +
          '<button type="button" class="mj-v14-act" id="mjIcsDlAll">📥 सभी व्रत एक साथ (.ics डाउनलोड)</button>' +
          '<button type="button" class="mj-v14-act" id="mjV14CloseM" style="background:#334155;margin-top:8px;">बंद करें</button>' +
        '</div>';
      m.querySelector('#mjIcsDlAll').onclick = downloadICS;
      m.querySelector('#mjV14CloseM').onclick = function () { m.classList.remove('open'); };
    } else {
      m.innerHTML =
        '<div class="mj-v14-mbox">' +
          '<h3>⏰ जन्म समय शुद्धिकरण (BTR Estimator)</h3>' +
          '<p style="font-size:12px;color:#cbd5e1;margin:0 0 10px;">अंदाज़ित जन्म समय व 2 जीवन संकेत चुनें — सिस्टम संभावित लग्न-शिफ्ट विंडो बताएगा:</p>' +
          '<div class="mj-v14-field"><label>अंदाज़ित जन्म समय (Approx Time)</label><input type="time" id="mjBtrTime" class="mj-v14-inp" value="08:30"></div>' +
          '<div class="mj-v14-field"><label>आपका मुख्य स्वभाव</label><select id="mjBtrNature" class="mj-v14-inp">' +
            '<option value="-20">शांत, गंभीर, गहरा सोचने वाला</option>' +
            '<option value="0">संतुलित, मिलनसार, व्यवहारिक</option>' +
            '<option value="20">तेज़ ऊर्जा, स्पष्ट बोलने वाला, निडर</option>' +
          '</select></div>' +
          '<div class="mj-v14-field"><label>पहला बड़ा जीवन मोड़ किस उम्र में?</label><select id="mjBtrAge" class="mj-v14-inp">' +
            '<option value="-12">18 वर्ष से पहले (बचपन/स्कूल में)</option>' +
            '<option value="0">18 से 24 वर्ष (करियर/कॉलेज)</option>' +
            '<option value="12">25 वर्ष के बाद (देरी से स्थिरता)</option>' +
          '</select></div>' +
          '<button type="button" class="mj-v14-act" id="mjBtrCalc">🔍 शुद्ध समय विंडो निकालें</button>' +
          '<div id="mjBtrOut" style="margin-top:10px;font-size:12.5px;color:#fef08a;"></div>' +
          '<button type="button" class="mj-v14-act" id="mjV14CloseM" style="background:#334155;margin-top:8px;">बंद करें</button>' +
        '</div>';
      m.querySelector('#mjBtrCalc').onclick = function () {
        var t = (document.getElementById('mjBtrTime').value || '08:30').split(':');
        var mins = parseInt(t[0], 10) * 60 + parseInt(t[1], 10);
        var shift = parseInt(document.getElementById('mjBtrNature').value, 10) + parseInt(document.getElementById('mjBtrAge').value, 10);
        var rMins = (mins + shift + 1440) % 1440;
        var hh = String(Math.floor(rMins / 60)).padStart(2, '0');
        var mm = String(rMins % 60).padStart(2, '0');
        var lo = (rMins - 15 + 1440) % 1440;
        var hi = (rMins + 15) % 1440;
        var fmt = function (x) { return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
        document.getElementById('mjBtrOut').innerHTML =
          '<div style="padding:10px;border-radius:10px;background:#1e293b;border:1px solid #38bdf8;">' +
            '<strong>अनुमानित शुद्ध जन्म समय:</strong> ' + hh + ':' + mm + '<br>' +
            '<strong>सत्यापन विंडो:</strong> ' + fmt(lo) + ' से ' + fmt(hi) + ' के बीच<br>' +
            '<span style="color:#cbd5e1;font-size:11.5px;">टिप: इस समय से D9 नवमांश व Past Verifier चलाकर मिलान करें।</span>' +
          '</div>';
      };
      m.querySelector('#mjV14CloseM').onclick = function () { m.classList.remove('open'); };
    }
    m.classList.add('open');
  }

  function injectUI() {
    if (!document.getElementById('mjNeonToggleFab')) {
      var fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'mjNeonToggleFab';
      fab.onclick = function () { applyTheme(!document.body.classList.contains('mj-neon-mode')); };
      document.body.appendChild(fab);
    }
    var savedV16 = ''; try { savedV16 = localStorage.getItem('mj_v16_theme_mode') || ''; } catch (e) {}
    if (!savedV16) applyTheme(isNeon());

    if (!document.getElementById('mjV14Banner')) {
      var anchor = document.getElementById('mjV13DailyCard') || document.getElementById('mjV12Banner');
      var host = document.getElementById('dashboardView');
      if (host) {
        var b = document.createElement('div');
        b.id = 'mjV14Banner';
        b.innerHTML =
          '<div class="v14-pill">⚡ नया v15.0.0 — Neon OLED • .ics कैलेंडर • BTR • EN/HI</div>' +
          '<div class="v14-title">कॉस्मिक नियॉन डार्क मोड व स्मार्ट प्रो यूटिलिटीज़</div>' +
          '<div class="v14-sub">रात में आँखों को आराम के लिए 1-टैप Neon मोड, फोन कैलेंडर में सीधे व्रत एक्सपोर्ट, जन्म समय शुद्धिकरण और हिंदी/English टॉगल।</div>' +
          '<div class="v14-row">' +
            '<button type="button" class="v14-btn" id="mjV14NeonBtn">🌙 Neon / Royal</button>' +
            '<button type="button" class="v14-btn gold" id="mjV14IcsBtn">📅 व्रत .ics जोड़ें</button>' +
            '<button type="button" class="v14-btn" id="mjV14BtrBtn">⏰ BTR समय सुधार</button>' +
            '<button type="button" class="v14-btn" id="mjV14LangBtn">🌐 EN</button>' +
          '</div>';
        if (anchor && anchor.nextSibling) host.insertBefore(b, anchor.nextSibling);
        else host.insertBefore(b, host.firstChild);

        b.querySelector('#mjV14NeonBtn').onclick = function () { applyTheme(!document.body.classList.contains('mj-neon-mode')); };
        b.querySelector('#mjV14IcsBtn').onclick = function () { openModal('ics'); };
        b.querySelector('#mjV14BtrBtn').onclick = function () { openModal('btr'); };
        b.querySelector('#mjV14LangBtn').onclick = function () {
          var cur = 'hi';
          try { cur = localStorage.getItem(STORE_LANG) || 'hi'; } catch (e) {}
          applyLang(cur === 'hi' ? 'en' : 'hi');
        };
      }
    }
    var savedLang = 'hi';
    try { savedLang = localStorage.getItem(STORE_LANG) || 'hi'; } catch (e) {}
    applyLang(savedLang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectUI);
  else injectUI();
  setTimeout(injectUI, 1150);
})();
