/* ============================================================================
   MAHAJYOTISH v16.10.0 — Home-Only Pro Hub, Sleek Header & 5 Full-App Themes
   (Royal • Cosmic Neon • Lovely Pink • Rainbow)
   ============================================================================ */
(function () {
  'use strict';

  var THEME_KEY = 'mj_v16_theme_mode';
  var LEGACY_NEON_KEY = 'mj_v14_neon_theme';
  var THEMES = ['royal', 'neon', 'pink', 'lavender', 'rainbow'];
  var THEME_META = {
    royal:    { icon: '☀️', label: 'Royal Gold Theme',      next: 'Neon' },
    neon:     { icon: '🌙', label: 'Cosmic Neon Theme',     next: 'Lovely Pink Glow' },
    pink:     { icon: '💖', label: 'Lovely Pink Glow',      next: 'Lavender Glow' },
    lavender: { icon: '💜', label: 'Lavender Heart Glow',   next: 'Rainbow' },
    rainbow:  { icon: '🌈', label: 'Rainbow Theme',         next: 'Royal' }
  };

  function syncThemeRain(mode) {
    var existing = document.getElementById('mjThemeRainLayer');
    if (mode !== 'pink' && mode !== 'lavender') {
      if (existing) existing.remove();
      return;
    }
    if (existing && existing.getAttribute('data-rain-mode') === mode) return;
    if (existing) existing.remove();

    var layer = document.createElement('div');
    layer.id = 'mjThemeRainLayer';
    layer.setAttribute('data-rain-mode', mode);
    layer.setAttribute('aria-hidden', 'true');

    var glyphs = mode === 'pink'
      ? ['💖', '💕', '💋', '🌸', '💗', '🌹', '😘', '🌺', '💞', '🌷', '💖', '💋']
      : ['💜', '💖', '💋', '🪻', '🌸', '🫶', '💐', '💕', '🌷', '✨', '💜', '💋'];

    var count = 22;
    var html = '';
    for (var i = 0; i < count; i++) {
      var g = glyphs[i % glyphs.length];
      var leftPct = ((i * 19 + 7) % 96) + 2;
      var dur = (7.5 + (i % 7) * 1.15).toFixed(2);
      var delay = (-1 * ((i * 1.37) % 12)).toFixed(2);
      var sz = (14 + (i % 5) * 3) + 'px';
      var drift = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8)) + 'px';
      html += '<span class="mj-rain-drop" style="left:' + leftPct + '%;font-size:' + sz +
        ';animation-duration:' + dur + 's;animation-delay:' + delay + 's;--mj-drift:' + drift + ';">' + g + '</span>';
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
  }

  function getSavedTheme() {
    try {
      var v16 = localStorage.getItem(THEME_KEY);
      if (v16 && THEMES.indexOf(v16) !== -1) return v16;
      if (localStorage.getItem(LEGACY_NEON_KEY) === 'neon') return 'neon';
    } catch (e) {}
    return 'royal';
  }

  function syncLangButtons(lang) {
    var hiH = document.getElementById('langHiBtn');
    var enH = document.getElementById('langEnBtn');
    if (!hiH || !enH) return;
    var curL = lang;
    if (!curL) {
      try { curL = localStorage.getItem('mj_v14_lang') || 'hi'; } catch (e) { curL = 'hi'; }
    }
    hiH.style.background = '';
    hiH.style.color = '';
    enH.style.background = '';
    enH.style.color = '';
    hiH.classList.toggle('mj-lang-active', curL !== 'en');
    enH.classList.toggle('mj-lang-active', curL === 'en');
  }

  function applyAppTheme(mode) {
    if (THEMES.indexOf(mode) === -1) mode = 'royal';
    document.body.classList.remove('mj-neon-mode', 'mj-pink-mode', 'mj-lavender-mode', 'mj-rainbow-mode');
    if (mode === 'neon') document.body.classList.add('mj-neon-mode');
    else if (mode === 'pink') document.body.classList.add('mj-pink-mode');
    else if (mode === 'lavender') document.body.classList.add('mj-lavender-mode');
    else if (mode === 'rainbow') document.body.classList.add('mj-rainbow-mode');
    syncThemeRain(mode);

    try {
      localStorage.setItem(THEME_KEY, mode);
      localStorage.setItem(LEGACY_NEON_KEY, mode === 'neon' ? 'neon' : 'royal');
    } catch (e) {}

    var meta = THEME_META[mode] || THEME_META.royal;
    var btn = document.getElementById('mjHeaderNeonBtn');
    if (btn) {
      btn.textContent = meta.icon;
      btn.dataset.theme = mode;
      btn.title = meta.label + ' (Tap for ' + meta.next + ')';
      btn.setAttribute('aria-label', btn.title);
    }

    var chips = document.querySelectorAll('#mjV151ProHub [data-mj16-theme]');
    for (var i = 0; i < chips.length; i++) {
      var isAct = chips[i].getAttribute('data-mj16-theme') === mode;
      chips[i].classList.toggle('active', isAct);
      chips[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
  }

  window.mjSetThemeMode = applyAppTheme;
  window.mjCycleThemeMode = function () {
    var cur = getSavedTheme();
    var idx = THEMES.indexOf(cur);
    var next = THEMES[(idx + 1) % THEMES.length];
    applyAppTheme(next);
    return next;
  };

  function wireHeaderControls() {
    var toolsBtn = document.getElementById('openToolsDrawerBtn');
    if (toolsBtn && toolsBtn.parentNode && !document.getElementById('mjHeaderNeonBtn')) {
      var themeBtn = document.createElement('button');
      themeBtn.type = 'button';
      themeBtn.id = 'mjHeaderNeonBtn';
      themeBtn.onclick = function () {
        window.mjCycleThemeMode();
      };
      toolsBtn.parentNode.insertBefore(themeBtn, toolsBtn);
    }

    var hiBtn = document.getElementById('langHiBtn');
    var enBtn = document.getElementById('langEnBtn');
    if (hiBtn && !hiBtn.dataset.mj151Wired) {
      hiBtn.dataset.mj151Wired = '1';
      hiBtn.addEventListener('click', function () {
        if (typeof window.mjSetAppLanguage === 'function') window.mjSetAppLanguage('hi');
        syncLangButtons('hi');
      });
    }
    if (enBtn && !enBtn.dataset.mj151Wired) {
      enBtn.dataset.mj151Wired = '1';
      enBtn.addEventListener('click', function () {
        if (typeof window.mjSetAppLanguage === 'function') window.mjSetAppLanguage('en');
        syncLangButtons('en');
      });
    }
    syncLangButtons();
  }

  function ensureHomeOnlyPlacement() {
    var dash = document.getElementById('dashboardView');
    if (!dash) return;

    // Relocate Daily Briefing card strictly inside #dashboardView (Home only)
    var dailyCard = document.getElementById('mjV13DailyCard');
    if (dailyCard && dailyCard.parentNode !== dash) {
      dash.insertBefore(dailyCard, dash.firstChild);
    }

    var hub = document.getElementById('mjV151ProHub');
    if (!hub) {
      hub = document.createElement('div');
      hub.id = 'mjV151ProHub';
      hub.style.cssText = 'max-width:100%;overflow:hidden;box-sizing:border-box;';
      hub.innerHTML =
        '<div class="mj151-hub-head">' +
          '<div class="mj151-hub-title">✨ महाज्योतिष प्रो हब — भक्ति, ज्योतिष व साधना</div>' +
          '<span class="mj151-hub-badge">v16.10 PRO</span>' +
        '</div>' +
        '<div class="mj151-grid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;box-sizing:border-box;">' +
          '<button type="button" class="mj151-tile" data-mj151-act="v10" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-purple" style="flex-shrink:0;">✨</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">प्रो ज्योतिष लैब</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">Past Verifier • अष्टकवर्ग • लो-शू</div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="mj151-tile" data-mj151-act="v11" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-saffron" style="flex-shrink:0;">🛕</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">मानस पूजा • टैरो</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">16-उपचार • रामशलाका • 78 कार्ड</div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="mj151-tile" data-mj151-act="v12" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-rose" style="flex-shrink:0;">🔱</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">36 देवी-देवता कोष</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">संपूर्ण आरती • मंत्र • असली गायक</div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="mj151-tile" data-mj151-act="v13" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-teal" style="flex-shrink:0;">🧘</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">दैनिक साधना व फोकस</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">432Hz ॐ • श्वास • जर्नल • क्विज़</div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="mj151-tile" data-mj151-act="eph" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-sky" style="flex-shrink:0;">🛰️</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">लाइव ग्रह स्थिति</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">ऑफ़लाइन लाहिरी एफेमेरिस</div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="mj151-tile" data-mj151-act="ics" style="display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;padding:9px 8px;text-align:left;">' +
            '<div class="mj151-tile-ico t-amber" style="flex-shrink:0;">📅</div>' +
            '<div class="mj151-tile-txt" style="display:flex;flex-direction:column;min-width:0;flex:1 1 0%;overflow:hidden;">' +
              '<div class="mj151-tile-name" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;">व्रत कैलेंडर व BTR</div>' +
              '<div class="mj151-tile-sub" style="display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;margin-top:2px;">2027 .ics • समय सुधार</div>' +
            '</div>' +
          '</button>' +
        '</div>' +
        '<div class="mj151-theme-row" aria-label="App Themes">' +
          '<button type="button" class="mj151-chip mj151-theme-btn" data-mj16-theme="royal">☀️ Royal</button>' +
          '<button type="button" class="mj151-chip mj151-theme-btn" data-mj16-theme="neon">🌙 Neon</button>' +
          '<button type="button" class="mj151-chip mj151-theme-btn" data-mj16-theme="pink">💖 Pink Glow</button>' +
          '<button type="button" class="mj151-chip mj151-theme-btn" data-mj16-theme="lavender">💜 Lavender Glow</button>' +
          '<button type="button" class="mj151-chip mj151-theme-btn" data-mj16-theme="rainbow">🌈 Rainbow</button>' +
        '</div>' +
        '<div class="mj151-util-strip">' +
          '<button type="button" class="mj151-chip" data-mj151-act="btr">⏰ जन्म समय सुधार (BTR)</button>' +
          '<button type="button" class="mj151-chip" data-mj151-act="lang">🌐 हिंदी / English</button>' +
        '</div>';

      hub.addEventListener('click', function (e) {
        var tBtn = e.target.closest('[data-mj16-theme]');
        if (tBtn) {
          applyAppTheme(tBtn.getAttribute('data-mj16-theme'));
          return;
        }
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
        } else if (act === 'lang') {
          var cur = 'hi';
          try { cur = localStorage.getItem('mj_v14_lang') || 'hi'; } catch (err) {}
          var nxt = cur === 'en' ? 'hi' : 'en';
          if (typeof window.mjSetAppLanguage === 'function') window.mjSetAppLanguage(nxt);
          syncLangButtons(nxt);
        }
      });
    }

    // Ensure hub sits strictly inside #dashboardView directly after #mjV13DailyCard
    if (dailyCard && dailyCard.parentNode === dash) {
      if (hub.parentNode !== dash || dailyCard.nextSibling !== hub) {
        if (dailyCard.nextSibling) dash.insertBefore(hub, dailyCard.nextSibling);
        else dash.appendChild(hub);
      }
    } else if (hub.parentNode !== dash) {
      dash.insertBefore(hub, dash.firstChild);
    }
  }

  function initV161() {
    wireHeaderControls();
    ensureHomeOnlyPlacement();
    applyAppTheme(getSavedTheme());
    syncLangButtons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV161);
  else initV161();
  setTimeout(initV161, 600);
  setTimeout(initV161, 1500);
})();
