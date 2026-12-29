/* ============================================================================
   MAHAJYOTISH v15.1.0 — Compact Home Pro Hub + Native Header Neon/Lang Controls
   ============================================================================ */
(function () {
  'use strict';

  function updateHeaderNeonIcon() {
    var btn = document.getElementById('mjHeaderNeonBtn');
    if (!btn) return;
    var isNeon = document.body.classList.contains('mj-neon-mode');
    btn.textContent = isNeon ? '☀️' : '🌙';
    btn.title = isNeon ? 'Royal Light Mode' : 'Cosmic Neon Dark Mode';
    btn.setAttribute('aria-label', btn.title);
  }

  function wireHeaderControls() {
    // 1. Add compact Neon toggle button inside <header> right controls
    var toolsBtn = document.getElementById('openToolsDrawerBtn');
    if (toolsBtn && toolsBtn.parentNode && !document.getElementById('mjHeaderNeonBtn')) {
      var neonBtn = document.createElement('button');
      neonBtn.type = 'button';
      neonBtn.id = 'mjHeaderNeonBtn';
      neonBtn.onclick = function () {
        var legacyFab = document.getElementById('mjNeonToggleFab');
        if (legacyFab) {
          legacyFab.click();
        } else {
          var next = !document.body.classList.contains('mj-neon-mode');
          document.body.classList.toggle('mj-neon-mode', next);
          try { localStorage.setItem('mj_v14_neon_mode', next ? '1' : '0'); } catch (e) {}
        }
        updateHeaderNeonIcon();
      };
      toolsBtn.parentNode.insertBefore(neonBtn, toolsBtn);
      updateHeaderNeonIcon();
    }

    // 2. Wire native header HI/EN buttons to full-app v15 translator as well
    var hiBtn = document.getElementById('langHiBtn');
    var enBtn = document.getElementById('langEnBtn');
    if (hiBtn && !hiBtn.dataset.mj151Wired) {
      hiBtn.dataset.mj151Wired = '1';
      hiBtn.addEventListener('click', function () {
        if (typeof window.mjSetAppLanguage === 'function') window.mjSetAppLanguage('hi');
      });
    }
    if (enBtn && !enBtn.dataset.mj151Wired) {
      enBtn.dataset.mj151Wired = '1';
      enBtn.addEventListener('click', function () {
        if (typeof window.mjSetAppLanguage === 'function') window.mjSetAppLanguage('en');
      });
    }
  }

  function buildUnifiedProHub() {
    if (document.getElementById('mjV151ProHub')) return;
    var dailyCard = document.getElementById('mjV13DailyCard');
    var dash = document.getElementById('dashboardView') || document.getElementById('tab-dashboard') || document.querySelector('main');
    if (!dash) return;

    var hub = document.createElement('div');
    hub.id = 'mjV151ProHub';
    hub.innerHTML =
      '<div class="mj151-hub-head">' +
        '<div class="mj151-hub-title">✨ महाज्योतिष प्रो हब — भक्ति, ज्योतिष व साधना</div>' +
        '<span class="mj151-hub-badge">v15.6 PRO</span>' +
      '</div>' +
      '<div class="mj151-grid">' +
        '<button type="button" class="mj151-tile" data-mj151-act="v10">' +
          '<span class="mj151-tile-ico t-purple">✨</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">प्रो ज्योतिष लैब</span>' +
            '<span class="mj151-tile-sub">Past Verifier • अष्टकवर्ग • लो-शू</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="mj151-tile" data-mj151-act="v11">' +
          '<span class="mj151-tile-ico t-saffron">🛕</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">मानस पूजा • टैरो</span>' +
            '<span class="mj151-tile-sub">16-उपचार • रामशलाका • 78 कार्ड</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="mj151-tile" data-mj151-act="v12">' +
          '<span class="mj151-tile-ico t-rose">🔱</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">36 देवी-देवता कोष</span>' +
            '<span class="mj151-tile-sub">आरती • मंत्र • असली घंटी व शंख</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="mj151-tile" data-mj151-act="v13">' +
          '<span class="mj151-tile-ico t-teal">🧘</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">दैनिक साधना व फोकस</span>' +
            '<span class="mj151-tile-sub">432Hz ॐ • श्वास • जर्नल • क्विज़</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="mj151-tile" data-mj151-act="eph">' +
          '<span class="mj151-tile-ico t-sky">🛰️</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">लाइव ग्रह स्थिति</span>' +
            '<span class="mj151-tile-sub">ऑफ़लाइन लाहिरी एफेमेरिस</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="mj151-tile" data-mj151-act="ics">' +
          '<span class="mj151-tile-ico t-amber">📅</span>' +
          '<span class="mj151-tile-txt">' +
            '<span class="mj151-tile-name">व्रत कैलेंडर व BTR</span>' +
            '<span class="mj151-tile-sub">2027 .ics एक्सपोर्ट • समय सुधार</span>' +
          '</span>' +
        '</button>' +
      '</div>' +
      '<div class="mj151-util-strip">' +
        '<button type="button" class="mj151-chip" data-mj151-act="btr">⏰ जन्म समय सुधार (BTR)</button>' +
        '<button type="button" class="mj151-chip" data-mj151-act="neon">🌙 Neon / Royal मोड</button>' +
        '<button type="button" class="mj151-chip" data-mj151-act="lang">🌐 हिंदी / English</button>' +
      '</div>';

    if (dailyCard && dailyCard.parentNode) {
      if (dailyCard.nextSibling) dailyCard.parentNode.insertBefore(hub, dailyCard.nextSibling);
      else dailyCard.parentNode.appendChild(hub);
    } else {
      dash.insertBefore(hub, dash.firstChild);
    }

    hub.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-mj151-act]');
      if (!btn) return;
      var act = btn.getAttribute('data-mj151-act');
      if (act === 'v10' && typeof window.mjOpenV10Studio === 'function') {
        window.mjOpenV10Studio('past');
      } else if (act === 'v11' && typeof window.mjOpenV11Sacred === 'function') {
        window.mjOpenV11Sacred('manas');
      } else if (act === 'v12' && typeof window.mjOpenV12Deities === 'function') {
        window.mjOpenV12Deities();
      } else if (act === 'v13' && typeof window.mjOpenV13Daily === 'function') {
        window.mjOpenV13Daily('focus');
      } else if (act === 'eph') {
        var eb = document.getElementById('mjV15EphBtn');
        if (eb) eb.click();
      } else if (act === 'ics') {
        var ib = document.getElementById('mjV14IcsBtn');
        if (ib) ib.click();
      } else if (act === 'btr') {
        var bb = document.getElementById('mjV14BtrBtn');
        if (bb) bb.click();
      } else if (act === 'neon') {
        var hb = document.getElementById('mjHeaderNeonBtn');
        if (hb) hb.click();
      } else if (act === 'lang') {
        var cur = 'hi';
        try { cur = localStorage.getItem('mj_v14_lang') || 'hi'; } catch (err) {}
        if (typeof window.mjSetAppLanguage === 'function') {
          window.mjSetAppLanguage(cur === 'en' ? 'hi' : 'en');
        }
      }
    });
  }

  function initV151() {
    wireHeaderControls();
    buildUnifiedProHub();
    updateHeaderNeonIcon();
    var hiH = document.getElementById('langHiBtn');
    var enH = document.getElementById('langEnBtn');
    if (hiH && enH) {
      var curL = 'hi';
      try { curL = localStorage.getItem('mj_v14_lang') || 'hi'; } catch (e) {}
      hiH.style.background = curL === 'hi' ? '#f59e0b' : 'transparent';
      hiH.style.color = curL === 'hi' ? '#1e1b4b' : '#fef08a';
      enH.style.background = curL === 'en' ? '#f59e0b' : 'transparent';
      enH.style.color = curL === 'en' ? '#1e1b4b' : '#fef08a';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV151);
  else initV151();
  setTimeout(initV151, 900);
  setTimeout(initV151, 1800);
})();
