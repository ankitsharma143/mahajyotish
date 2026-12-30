// --- UI MODULE 11 (id="mjUltraV80Script") ---
// ==================== MAHAJYOTISH v8.0.0 ULTRA: SACRED DRIKPANCHANG + UNIVERSAL VILLAGE/CITY SEARCH + MANDIR ULTRA ====================
(function(){
  if (window.__mjUltraV80Loaded) return;
  window.__mjUltraV80Loaded = true;

  // -------------------------------------------------------------------------
  // 0. DUAL HINDI + ENGLISH + HINDU LUNAR MAAS LABELS (e.g., ज्येष्ठ – आषाढ़)
  // -------------------------------------------------------------------------
  const HI_MONTHS = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
  const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const HINDU_MAAS_PAIR = [
    'पौष – माघ मास (Pausha – Magha)',
    'माघ – फाल्गुन मास (Magha – Phalguna)',
    'फाल्गुन – चैत्र मास (Phalguna – Chaitra)',
    'चैत्र – वैशाख मास (Chaitra – Vaishakha)',
    'वैशाख – ज्येष्ठ मास (Vaishakha – Jyeshtha)',
    'ज्येष्ठ – आषाढ़ मास (Jyeshtha – Ashadha)',
    'आषाढ़ – श्रावण मास (Ashadha – Shravana)',
    'श्रावण – भाद्रपद मास (Shravana – Bhadrapada)',
    'भाद्रपद – आश्विन मास (Bhadrapada – Ashwin)',
    'आश्विन – कार्तिक मास (Ashwin – Kartik)',
    'कार्तिक – मार्गशीर्ष मास (Kartik – Margashirsha)',
    'मार्गशीर्ष – पौष मास (Margashirsha – Pausha)'
  ];

  // -------------------------------------------------------------------------
  // 1. UNIVERSAL VILLAGE / TOWN / CITY LIVE SEARCH ENGINE (ALL INDIA + GLOBAL)
  // -------------------------------------------------------------------------
  const OFFLINE_PLACES = [
    { d:'लखनऊ, उत्तर प्रदेश, भारत', k:'lucknow up', lat:26.8467, lon:80.9462, tz:5.5 },
    { d:'अयोध्या, उत्तर प्रदेश, भारत', k:'ayodhya faizabad up', lat:26.7922, lon:82.1998, tz:5.5 },
    { d:'वाराणसी (काशी), उत्तर प्रदेश, भारत', k:'varanasi kashi banaras up', lat:25.3176, lon:82.9739, tz:5.5 },
    { d:'प्रयागराज (इलाहाबाद), उत्तर प्रदेश, भारत', k:'prayagraj allahabad up', lat:25.4358, lon:81.8463, tz:5.5 },
    { d:'मथुरा, उत्तर प्रदेश, भारत', k:'mathura vrindavan up', lat:27.4924, lon:77.6737, tz:5.5 },
    { d:'वृंदावन, मथुरा, उत्तर प्रदेश', k:'vrindavan mathura up', lat:27.5650, lon:77.6593, tz:5.5 },
    { d:'कानपुर, उत्तर प्रदेश, भारत', k:'kanpur up', lat:26.4499, lon:80.3319, tz:5.5 },
    { d:'आगरा, उत्तर प्रदेश, भारत', k:'agra up', lat:27.1767, lon:78.0081, tz:5.5 },
    { d:'गोरखपुर, उत्तर प्रदेश, भारत', k:'gorakhpur up', lat:26.7606, lon:83.3732, tz:5.5 },
    { d:'मेरठ, उत्तर प्रदेश, भारत', k:'meerut up', lat:28.9845, lon:77.7064, tz:5.5 },
    { d:'बरेली, उत्तर प्रदेश, भारत', k:'bareilly up', lat:28.3670, lon:79.4304, tz:5.5 },
    { d:'अलीगढ़, उत्तर प्रदेश, भारत', k:'aligarh up', lat:27.8974, lon:78.0880, tz:5.5 },
    { d:'मुरादाबाद, उत्तर प्रदेश, भारत', k:'moradabad up', lat:28.8386, lon:78.7733, tz:5.5 },
    { d:'सहारनपुर, उत्तर प्रदेश, भारत', k:'saharanpur up', lat:29.9680, lon:77.5552, tz:5.5 },
    { d:'झाँसी, उत्तर प्रदेश, भारत', k:'jhansi up', lat:25.4484, lon:78.5685, tz:5.5 },
    { d:'नोएडा, गौतम बुद्ध नगर, उत्तर प्रदेश', k:'noida greater noida up', lat:28.5355, lon:77.3910, tz:5.5 },
    { d:'गाज़ियाबाद, उत्तर प्रदेश, भारत', k:'ghaziabad up', lat:28.6692, lon:77.4538, tz:5.5 },
    { d:'नई दिल्ली, भारत', k:'new delhi ncr', lat:28.6139, lon:77.2090, tz:5.5 },
    { d:'उज्जैन, मध्य प्रदेश, भारत', k:'ujjain mahakal mp', lat:23.1765, lon:75.7885, tz:5.5 },
    { d:'इंदौर, मध्य प्रदेश, भारत', k:'indore mp', lat:22.7196, lon:75.8577, tz:5.5 },
    { d:'भोपाल, मध्य प्रदेश, भारत', k:'bhopal mp', lat:23.2599, lon:77.4126, tz:5.5 },
    { d:'जबलपुर, मध्य प्रदेश, भारत', k:'jabalpur mp', lat:23.1815, lon:79.9864, tz:5.5 },
    { d:'ग्वालियर, मध्य प्रदेश, भारत', k:'gwalior mp', lat:26.2183, lon:78.1828, tz:5.5 },
    { d:'जयपुर, राजस्थान, भारत', k:'jaipur rajasthan', lat:26.9124, lon:75.7873, tz:5.5 },
    { d:'जोधपुर, राजस्थान, भारत', k:'jodhpur rajasthan', lat:26.2389, lon:73.0243, tz:5.5 },
    { d:'उदयपुर, राजस्थान, भारत', k:'udaipur rajasthan', lat:24.5854, lon:73.7125, tz:5.5 },
    { d:'सीकर (खाटू श्यामजी), राजस्थान', k:'sikar khatu shyam rajasthan', lat:27.3672, lon:75.4050, tz:5.5 },
    { d:'कोटा, राजस्थान, भारत', k:'kota rajasthan', lat:25.2138, lon:75.8648, tz:5.5 },
    { d:'पटना, बिहार, भारत', k:'patna bihar', lat:25.5941, lon:85.1376, tz:5.5 },
    { d:'गया, बिहार, भारत', k:'gaya bodhgaya bihar', lat:24.7914, lon:85.0002, tz:5.5 },
    { d:'मुजफ्फरपुर, बिहार, भारत', k:'muzaffarpur bihar', lat:26.1209, lon:85.3647, tz:5.5 },
    { d:'दरभंगा, बिहार, भारत', k:'darbhanga bihar', lat:26.1542, lon:85.8918, tz:5.5 },
    { d:'राँची, झारखंड, भारत', k:'ranchi jharkhand', lat:23.3441, lon:85.3096, tz:5.5 },
    { d:'देवघर (बैद्यनाथ धाम), झारखंड', k:'deoghar baidyanath jharkhand', lat:24.4852, lon:86.6948, tz:5.5 },
    { d:'हरिद्वार, उत्तराखंड, भारत', k:'haridwar uttarakhand', lat:29.9457, lon:78.1642, tz:5.5 },
    { d:'देहरादून, उत्तराखंड, भारत', k:'dehradun uttarakhand', lat:30.3165, lon:78.0322, tz:5.5 },
    { d:'ऋषिकेश, उत्तराखंड, भारत', k:'rishikesh uttarakhand', lat:30.0869, lon:78.2676, tz:5.5 },
    { d:'बद्रीनाथ, चमोली, उत्तराखंड', k:'badrinath chamoli uttarakhand', lat:30.7433, lon:79.4938, tz:5.5 },
    { d:'केदारनाथ, रुद्रप्रयाग, उत्तराखंड', k:'kedarnath rudraprayag uttarakhand', lat:30.7346, lon:79.0669, tz:5.5 },
    { d:'मुंबई, महाराष्ट्र, भारत', k:'mumbai bombay maharashtra', lat:19.0760, lon:72.8777, tz:5.5 },
    { d:'पुणे, महाराष्ट्र, भारत', k:'pune maharashtra', lat:18.5204, lon:73.8567, tz:5.5 },
    { d:'नागपुर, महाराष्ट्र, भारत', k:'nagpur maharashtra', lat:21.1458, lon:79.0882, tz:5.5 },
    { d:'नासिक (त्र्यंबकेश्वर), महाराष्ट्र', k:'nashik trimbakeshwar maharashtra', lat:19.9975, lon:73.7898, tz:5.5 },
    { d:'शिरडी, अहमदनगर, महाराष्ट्र', k:'shirdi maharashtra', lat:19.7645, lon:74.4762, tz:5.5 },
    { d:'अहमदाबाद, गुजरात, भारत', k:'ahmedabad gujarat', lat:23.0225, lon:72.5714, tz:5.5 },
    { d:'सूरत, गुजरात, भारत', k:'surat gujarat', lat:21.1702, lon:72.8311, tz:5.5 },
    { d:'द्वारका, गुजरात, भारत', k:'dwarka gujarat', lat:22.2442, lon:68.9685, tz:5.5 },
    { d:'सोमनाथ, गिर सोमनाथ, गुजरात', k:'somnath gujarat', lat:20.8880, lon:70.4012, tz:5.5 },
    { d:'कोलकाता, पश्चिम बंगाल, भारत', k:'kolkata calcutta west bengal', lat:22.5726, lon:88.3639, tz:5.5 },
    { d:'पुरी (जगन्नाथ धाम), ओडिशा', k:'puri jagannath odisha', lat:19.8135, lon:85.8312, tz:5.5 },
    { d:'भुवनेश्वर, ओडिशा, भारत', k:'bhubaneswar odisha', lat:20.2961, lon:85.8245, tz:5.5 },
    { d:'गुवाहाटी (कामाख्या), असम', k:'guwahati kamakhya assam', lat:26.1445, lon:91.7362, tz:5.5 },
    { d:'बेंगलुरु, कर्नाटक, भारत', k:'bengaluru bangalore karnataka', lat:12.9716, lon:77.5946, tz:5.5 },
    { d:'हैदराबाद, तेलंगाना, भारत', k:'hyderabad telangana', lat:17.3850, lon:78.4867, tz:5.5 },
    { d:'तिरुपति, आंध्र प्रदेश, भारत', k:'tirupati balaji andhra', lat:13.6288, lon:79.4192, tz:5.5 },
    { d:'चेन्नई, तमिलनाडु, भारत', k:'chennai madras tamil nadu', lat:13.0827, lon:80.2707, tz:5.5 },
    { d:'रामेश्वरम, तमिलनाडु, भारत', k:'rameswaram tamil nadu', lat:9.2876, lon:79.3129, tz:5.5 },
    { d:'चंडीगढ़, भारत', k:'chandigarh punjab haryana', lat:30.7333, lon:76.7794, tz:5.5 },
    { d:'अमृतसर, पंजाब, भारत', k:'amritsar punjab', lat:31.6340, lon:74.8723, tz:5.5 },
    { d:'जम्मू (माता वैष्णो देवी), J&K', k:'jammu katra vaishno devi', lat:32.9916, lon:74.9319, tz:5.5 },
    { d:'शिमला, हिमाचल प्रदेश, भारत', k:'shimla himachal', lat:31.1048, lon:77.1734, tz:5.5 },
    { d:'रायपुर, छत्तीसगढ़, भारत', k:'raipur chhattisgarh', lat:21.2514, lon:81.6296, tz:5.5 },
    { d:'गुरुग्राम, हरियाणा, भारत', k:'gurugram gurgaon haryana', lat:28.4595, lon:77.0266, tz:5.5 },
    { d:'फरीदाबाद, हरियाणा, भारत', k:'faridabad haryana', lat:28.4089, lon:77.3178, tz:5.5 },
    { d:'कुरुक्षेत्र, हरियाणा, भारत', k:'kurukshetra haryana', lat:29.9695, lon:76.8783, tz:5.5 }
  ];

  const geoCache = new Map();

  function getRecentPlaces(){
    try { return JSON.parse(localStorage.getItem('mj_recent_places_v80') || '[]'); } catch(_) { return []; }
  }
  function saveRecentPlace(item){
    try {
      const rec = getRecentPlaces().filter(x => x.display !== item.display);
      rec.unshift(item);
      localStorage.setItem('mj_recent_places_v80', JSON.stringify(rec.slice(0, 6)));
      localStorage.setItem('mj_home_place_v80', JSON.stringify(item));
    } catch(_){}
  }

  async function searchPlacesUniversal(query){
    const q = String(query || '').trim();
    if (q.length < 2) return getRecentPlaces();
    const key = q.toLowerCase();
    if (geoCache.has(key)) return geoCache.get(key);

    const results = [];
    const seen = new Set();
    const pushItem = (display, lat, lon, tz=5.5, src='live') => {
      const k = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
      if (!display || isNaN(Number(lat)) || isNaN(Number(lon)) || seen.has(k)) return;
      seen.add(k);
      results.push({ display: String(display).slice(0, 88), lat: Number(lat).toFixed(4), lon: Number(lon).toFixed(4), tz: Number(tz) || 5.5, src });
    };

    OFFLINE_PLACES.forEach(p => {
      if (p.d.toLowerCase().includes(key) || p.k.includes(key)) {
        pushItem(p.d, p.lat, p.lon, p.tz, 'fast');
      }
    });

    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 5500);
      const r = await fetch(`/api/search-place?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
      clearTimeout(t);
      if (r.ok) {
        const j = await r.json();
        (j.results || []).forEach(x => pushItem(x.display, x.lat, x.lon, x.tz || 5.5, 'live'));
      }
    } catch(_){}

    if (results.length < 4) {
      try {
        const r2 = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10&language=en&format=json`);
        if (r2.ok) {
          const j2 = await r2.json();
          (j2.results || []).forEach(x => {
            const parts = [x.name, x.admin2, x.admin1, x.country].filter(Boolean);
            pushItem(parts.join(', '), x.latitude, x.longitude, x.country_code === 'IN' ? 5.5 : 0, 'live');
          });
        }
      } catch(_){}
    }
    if (results.length < 3) {
      try {
        const r3 = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8`);
        if (r3.ok) {
          const j3 = await r3.json();
          (j3.features || []).forEach(f => {
            const p = f.properties || {}, c = (f.geometry && f.geometry.coordinates) || [];
            const parts = [p.name, p.county || p.city, p.state, p.country].filter(Boolean);
            pushItem(parts.join(', '), c[1], c[0], p.countrycode === 'IN' ? 5.5 : 0, 'live');
          });
        }
      } catch(_){}
    }

    const finalRes = results.slice(0, 12);
    geoCache.set(key, finalRes);
    return finalRes;
  }

  async function detectGpsPlace(btnEl, onSelect){
    if (!navigator.geolocation) {
      alert('आपके ब्राउज़र में GPS लोकेशन उपलब्ध नहीं है। कृपया गाँव या शहर का नाम टाइप करें।');
      return;
    }
    const oldTxt = btnEl ? btnEl.textContent : '';
    if (btnEl) { btnEl.textContent = '⏳'; btnEl.disabled = true; }
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      let item = { display: `मेरी लोकेशन (${lat.toFixed(2)}, ${lon.toFixed(2)})`, lat: lat.toFixed(4), lon: lon.toFixed(4), tz: 5.5 };
      try {
        const r = await fetch(`/api/reverse-place?lat=${lat}&lon=${lon}`);
        if (r.ok) {
          const j = await r.json();
          if (j.display) item = j;
        }
      } catch(_){
        try {
          const r2 = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=hi,en&lat=${lat}&lon=${lon}`);
          if (r2.ok) {
            const d = await r2.json();
            const a = d.address || {};
            const nm = a.village || a.town || a.city || a.state_district || 'मेरी लोकेशन';
            item.display = [nm, a.state].filter(Boolean).join(', ');
          }
        } catch(__){}
      }
      if (btnEl) { btnEl.textContent = oldTxt || '📍 GPS'; btnEl.disabled = false; }
      saveRecentPlace(item);
      if (typeof onSelect === 'function') onSelect(item);
    }, () => {
      if (btnEl) { btnEl.textContent = oldTxt || '📍 GPS'; btnEl.disabled = false; }
      alert('GPS लोकेशन अनुमति नहीं मिली। आप सीधे गाँव, कस्बा या शहर का नाम लिखकर खोज सकते हैं।');
    }, { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 });
  }

  function applyPlaceToSelect(sel, item){
    if (!sel || !item) return;
    const val = `${item.lat},${item.lon},${item.tz || 5.5}`;
    let found = false;
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].textContent.includes(item.display.split(',')[0]) && sel.options[i].value.startsWith(String(item.lat).slice(0,4))) {
        sel.selectedIndex = i; found = true; break;
      }
    }
    if (!found) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = `📍 ${item.display}`;
      opt.dataset.lat = item.lat;
      opt.dataset.lon = item.lon;
      opt.dataset.tz = item.tz || 5.5;
      sel.insertBefore(opt, sel.firstChild);
      sel.selectedIndex = 0;
    }
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function attachUniversalSearch(inputEl, opts){
    if (!inputEl || inputEl.dataset.mjGeoBound === '1') return;
    inputEl.dataset.mjGeoBound = '1';
    const selectEl = opts.selectId ? document.getElementById(opts.selectId) : null;
    const onSelect = opts.onSelect || null;

    const parent = inputEl.parentElement;
    if (parent) parent.classList.add('mj-geo-wrap');

    if (!opts.noGps && parent && !parent.querySelector('.mj-geo-gps-btn')) {
      const gpsBtn = document.createElement('button');
      gpsBtn.type = 'button';
      gpsBtn.title = 'मेरी वर्तमान गाँव/शहर लोकेशन (GPS)';
      gpsBtn.className = 'mj-geo-gps-btn shrink-0 px-2.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold border border-emerald-300/60 shadow-sm';
      gpsBtn.textContent = '📍 GPS';
      gpsBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        detectGpsPlace(gpsBtn, (item) => {
          inputEl.value = item.display;
          inputEl.dataset.lat = item.lat;
          inputEl.dataset.lon = item.lon;
          if (selectEl) applyPlaceToSelect(selectEl, item);
          if (onSelect) onSelect(item);
        });
      });
      inputEl.insertAdjacentElement('afterend', gpsBtn);
    }

    const dd = document.createElement('div');
    dd.className = 'mj-geo-dropdown hidden';
    parent.appendChild(dd);

    let timer = null;
    function renderDropdown(items, loading){
      if (loading) {
        dd.innerHTML = `<div class="p-3 text-xs text-amber-200 text-center">🔍 गाँव / कस्बा / शहर खोजा जा रहा है...</div>`;
        dd.classList.remove('hidden');
        return;
      }
      if (!items || !items.length) {
        dd.innerHTML = `<div class="p-3 text-xs text-purple-200/85 text-center">कोई परिणाम नहीं मिला — कृपया गाँव/जिला/पिनकोड हिंदी या English में लिखें।</div>`;
        dd.classList.remove('hidden');
        return;
      }
      dd.innerHTML = items.map((it, idx) => `
        <button type="button" data-idx="${idx}" class="mj-geo-item">
          <span class="font-bold truncate">📍 ${it.display}</span>
          <span class="text-[10px] text-amber-300/85 shrink-0">${Number(it.lat).toFixed(2)}°, ${Number(it.lon).toFixed(2)}°</span>
        </button>
      `).join('');
      dd.classList.remove('hidden');
      dd.querySelectorAll('.mj-geo-item').forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          const chosen = items[Number(btn.dataset.idx)];
          if (!chosen) return;
          saveRecentPlace(chosen);
          inputEl.value = chosen.display;
          inputEl.dataset.lat = chosen.lat;
          inputEl.dataset.lon = chosen.lon;
          dd.classList.add('hidden');
          if (selectEl) applyPlaceToSelect(selectEl, chosen);
          if (onSelect) onSelect(chosen);
        });
      });
    }

    inputEl.addEventListener('focus', () => {
      const q = inputEl.value.trim();
      if (q.length < 2) {
        const rec = getRecentPlaces();
        if (rec.length) renderDropdown(rec, false);
      }
    });
    inputEl.addEventListener('input', () => {
      clearTimeout(timer);
      const q = inputEl.value.trim();
      if (q.length < 2) { dd.classList.add('hidden'); return; }
      renderDropdown([], true);
      timer = setTimeout(async () => {
        const res = await searchPlacesUniversal(q);
        renderDropdown(res, false);
      }, 280);
    });
    inputEl.addEventListener('blur', () => {
      setTimeout(() => dd.classList.add('hidden'), 220);
    });
  }

  function wireAllAppLocationFields(){
    const pairs = [
      ['kundliCitySearch', 'kundliCitySelect'],
      ['panchangCitySearch', 'panchangCitySelect'],
      ['milanBoyCitySearch', 'milanBoyCity'],
      ['milanGirlCitySearch', 'milanGirlCity'],
      ['babyCitySearch', 'babyCitySelect'],
      ['marriageCitySearch', 'marriageCitySelect'],
      ['fpCitySearch', 'fpCitySelect']
    ];
    pairs.forEach(([inpId, selId]) => {
      const inp = document.getElementById(inpId);
      if (inp) {
        inp.placeholder = 'कोई भी गाँव / कस्बा / शहर / पिनकोड लिखें...';
        attachUniversalSearch(inp, { selectId: selId });
      }
    });

    ['amkCity', 'mfPlaceInput'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.placeholder = 'गाँव / शहर खोजें (हिंदी या English)...';
        attachUniversalSearch(el, {});
      }
    });

    const dpInp = document.getElementById('dpVillageSearchV80');
    if (dpInp) {
      attachUniversalSearch(dpInp, {
        onSelect: (item) => {
          if (typeof window.dpSetCustomLocation === 'function') window.dpSetCustomLocation(item.display, item.lat, item.lon);
        }
      });
    }

    const vsSel = document.getElementById('vsCitySelect');
    if (vsSel && !document.getElementById('vsCitySearchV80')) {
      const box = document.createElement('div');
      box.className = 'mj-geo-wrap flex gap-1.5 mb-2';
      box.innerHTML = `<input id="vsCitySearchV80" type="text" placeholder="🔍 कोई भी गाँव / कस्बा / शहर खोजें..." class="flex-1 rounded-xl px-3 py-2 bg-slate-950/90 border border-emerald-400/45 text-xs text-white placeholder-emerald-200/55" />`;
      vsSel.parentElement.insertBefore(box, vsSel);
      attachUniversalSearch(document.getElementById('vsCitySearchV80'), {
        selectId: 'vsCitySelect',
        onSelect: (item) => {
          if (typeof window.dpSetCustomLocation === 'function') window.dpSetCustomLocation(item.display, item.lat, item.lon);
        }
      });
    }
  }

  window.mjGeoV80 = { search: searchPlacesUniversal, detectGps: detectGpsPlace, attach: attachUniversalSearch, wireAll: wireAllAppLocationFields };

  // -------------------------------------------------------------------------
  // 2. DRIKPANCHANG ULTRA (DUAL MONTH HEADER, LIVE COUNTDOWN, RASHI, VRAT KATHA, MUHURAT FINDER, SHARE CARD)
  // -------------------------------------------------------------------------
  const RASHIS = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];
  const VRAT_KATHAS = {
    'एकादशी': {
      title: 'एकादशी व्रत कथा व पारण विधि',
      katha: 'पद्म पुराण के अनुसार एकादशी तिथि स्वयं भगवान श्रीहरि विष्णु की प्रिया है। इस दिन अन्न का त्याग कर फलाहार, तुलसी दल से विष्णु पूजन, ॐ नमो भगवते वासुदेवाय जप व विष्णु सहस्रनाम पाठ करने से समस्त पाप नष्ट होते हैं और घर में सुख-समृद्धि आती है।',
      parana: 'द्वादशी तिथि (अगले दिन सूर्योदय के बाद प्रातः 06:35 से 08:50 के मध्य तुलसी जल व सात्विक भोजन से पारण करें)।'
    },
    'प्रदोष': {
      title: 'प्रदोष व्रत कथा व पूजा समय',
      katha: 'स्कंद पुराण के अनुसार त्रयोदशी की संध्या (प्रदोष काल) में भगवान शिव कैलाश के रजत भवन में नृत्य करते हैं। इस दिन सूर्यास्त से 45 मिनट पूर्व व 45 मिनट बाद तक शिवलिंग पर जल, बेलपत्र व कच्चा दूध अर्पित करने से रोग, ऋण व कष्ट दूर होते हैं।',
      parana: 'संध्या प्रदोष पूजन के पश्चात सात्विक फलाहार या अगले दिन प्रातः स्नान-दान के बाद पारण करें।'
    },
    'चतुर्थी': {
      title: 'गणेश चतुर्थी / संकष्टी व्रत कथा',
      katha: 'चतुर्थी तिथि के स्वामी प्रथम पूज्य विघ्नहर्ता श्री गणेश हैं। इस दिन दूर्वा, सिंदूर व मोदक अर्पित कर संकट नाशन गणेश स्तोत्र का पाठ करने से कार्यों की बाधाएँ दूर होती हैं। संकष्टी चतुर्थी पर चंद्रोदय के दर्शन कर अर्घ्य देने से व्रत पूर्ण होता है।',
      parana: 'रात्रि चंद्रोदय दर्शन व अर्घ्य के बाद फलाहार से पारण करें।'
    },
    'पूर्णिमा': {
      title: 'पूर्णिमा व्रत कथा व सत्यनारायण पूजा',
      katha: 'पूर्णिमा के दिन चंद्रमा अपनी 16 कलाओं से पूर्ण रहता है। इस दिन श्री सत्यनारायण भगवान की कथा, पवित्र नदी या गंगाजल मिश्रित स्नान, दीपदान व खीर का भोग लगाने से माँ लक्ष्मी की स्थायी कृपा प्राप्त होती है।',
      parana: 'संध्या चंद्र दर्शन व सत्यनारायण प्रसाद ग्रहण कर व्रत पूर्ण करें।'
    },
    'अमावस्या': {
      title: 'अमावस्या पितृ तर्पण व दान विधि',
      katha: 'अमावस्या तिथि पितरों को समर्पित है। इस दिन प्रातः स्नान के बाद दक्षिण दिशा की ओर जल व काले तिल से तर्पण, पीपल वृक्ष के नीचे सरसों के तेल का दीपक तथा अन्न-वस्त्र दान करने से पितृ दोष शांत होता है।',
      parana: 'ब्राह्मण/जरूरतमंद को भोजन व दान के पश्चात स्वयं सात्विक भोजन करें।'
    },
    'शिवरात्रि': {
      title: 'महाशिवरात्रि / मासिक शिवरात्रि कथा',
      katha: 'शिव पुराण के अनुसार चतुर्दशी की रात्रि में भगवान शिव और माता पार्वती का दिव्य मिलन हुआ तथा प्रथम ज्योतिर्लिंग प्रकट हुआ। चार प्रहर की रात्रि पूजा व रुद्राभिषेक से अखंड सौभाग्य व मोक्ष की प्राप्ति होती है।',
      parana: 'अगले दिन प्रातः सूर्योदय के बाद शिव जी को भोग लगाकर पारण करें।'
    }
  };

  function getVratKathaForDay(p){
    const txt = (p.tithi || '') + ' ' + (p.fests || []).map(f => f.name).join(' ');
    if (/एकादशी/i.test(txt)) return VRAT_KATHAS['एकादशी'];
    if (/प्रदोष|त्रयोदशी/i.test(txt)) return VRAT_KATHAS['प्रदोष'];
    if (/महाशिवरात्रि|शिवरात्रि/i.test(txt)) return VRAT_KATHAS['शिवरात्रि'];
    if (/चतुर्थी/i.test(txt)) return VRAT_KATHAS['चतुर्थी'];
    if (/पूर्णिमा/i.test(txt)) return VRAT_KATHAS['पूर्णिमा'];
    if (/अमावस्या/i.test(txt)) return VRAT_KATHAS['अमावस्या'];
    return null;
  }

  function parseMin(str){
    const m = String(str || '').match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function calcLiveCountdown(p){
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    let activeChogh = null;
    const allC = [...(p.dayChogh || []), ...(p.nightChogh || [])];
    for (const c of allC) {
      const parts = String(c.time || '').split('–');
      if (parts.length === 2) {
        const s = parseMin(parts[0]), e = parseMin(parts[1]);
        if (s !== null && e !== null) {
          const inRange = e >= s ? (curMin >= s && curMin < e) : (curMin >= s || curMin < e);
          if (inRange) {
            const rem = e >= curMin ? (e - curMin) : (1440 - curMin + e);
            activeChogh = { name: c.name, type: c.type, rem };
            break;
          }
        }
      }
    }
    let activeHora = null;
    for (const h of (p.horas || [])) {
      const parts = String(h.time || '').split('–');
      if (parts.length === 2) {
        const s = parseMin(parts[0]), e = parseMin(parts[1]);
        if (s !== null && e !== null && curMin >= s && curMin < e) {
          activeHora = { lord: h.lord, rem: e - curMin };
          break;
        }
      }
    }
    let rahuActive = false, rahuRem = 0;
    const rp = String(p.rahu || '').split('–');
    if (rp.length === 2) {
      const rs = parseMin(rp[0]), re = parseMin(rp[1]);
      if (rs !== null && re !== null && curMin >= rs && curMin < re) {
        rahuActive = true; rahuRem = re - curMin;
      }
    }
    return { activeChogh, activeHora, rahuActive, rahuRem };
  }

  window.dpSetUserRashiV80 = function(idx){
    try { localStorage.setItem('mj_user_rashi_v80', String(idx)); } catch(_){}
    if (typeof window.__dpUltraEnhance === 'function') window.__dpUltraEnhance();
  };

  let activeMuhuratFilter = '';
  window.dpFilterMuhuratV80 = function(karya){
    activeMuhuratFilter = (activeMuhuratFilter === karya) ? '' : karya;
    if (typeof window.__dpUltraEnhance === 'function') window.__dpUltraEnhance();
  };

  window.dpSharePanchangCard = function(){
    if (typeof window.__dpGetStateV80 !== 'function') return;
    const st = window.__dpGetStateV80();
    const p = st.panchang;
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1350;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 1080, 1350);
    g.addColorStop(0, '#7f1d1d'); g.addColorStop(0.45, '#2a081e'); g.addColorStop(1, '#1f0b2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 10; ctx.strokeRect(36, 36, 1008, 1278);
    ctx.strokeStyle = 'rgba(251,191,36,0.45)'; ctx.lineWidth = 3; ctx.strokeRect(56, 56, 968, 1238);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 40px sans-serif';
    ctx.fillText('🕉️ MAHAJYOTISH — दृक् पंचांग कार्ड 🕉️', 540, 130);

    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 50px sans-serif';
    ctx.fillText(`${st.day} ${HI_MONTHS[st.month]} (${EN_MONTHS[st.month]}) ${st.year}`, 540, 210);

    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 30px sans-serif';
    ctx.fillText(`${HINDU_MAAS_PAIR[st.month]} • 📍 ${st.city.full || st.city.name}`, 540, 270);

    const rows = [
      ['तिथि', p.tithi || ''],
      ['नक्षत्र', p.nakshatra || ''],
      ['योग / करण', `${p.yoga || ''} • ${p.karana || ''}`],
      ['सूर्योदय / सूर्यास्त', `🌅 ${p.sunrise || ''}   |   🌇 ${p.sunset || ''}`],
      ['अभिजित मुहूर्त', `✨ ${p.abhijit || ''}`],
      ['राहुकाल', `⚠️ ${p.rahu || ''}`],
      ['दिशा शूल', `🧭 ${p.dishaShool || ''}`],
      ['प्रमुख देवता', `🙏 ${p.puja ? p.puja.deity : ''}`],
      ['विशेष मंत्र', p.puja ? p.puja.mantra : '']
    ];
    let y = 365;
    rows.forEach(([k, v]) => {
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      ctx.fillRect(95, y - 42, 890, 74);
      ctx.textAlign = 'left'; ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 28px sans-serif';
      ctx.fillText(k, 125, y + 6);
      ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.font = '28px sans-serif';
      ctx.fillText(String(v).slice(0, 42), 955, y + 6);
      y += 92;
    });

    const fests = (p.fests || []).map(f => f.name).join(' • ');
    if (fests) {
      ctx.textAlign = 'center'; ctx.fillStyle = '#34d399'; ctx.font = 'bold 30px sans-serif';
      ctx.fillText('🎉 ' + fests.slice(0, 56), 540, 1235);
    }
    ctx.textAlign = 'center'; ctx.fillStyle = '#fcd34d'; ctx.font = 'bold 24px sans-serif';
    ctx.fillText('MAHAJYOTISH App • By Mahaindustries (+91 7500343487)', 540, 1280);

    c.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `MAHAJYOTISH_Panchang_${st.day}_${st.month+1}_${st.year}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ title: 'आज का दैनिक पंचांग', text: `🕉️ आज का पंचांग (${st.city.name}) — MAHAJYOTISH`, files: [file] }); return; } catch(_){}
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
    }, 'image/png');
  };

  window.__dpUltraEnhance = function(){
    const root = document.getElementById('dpCalendarRoot');
    if (!root || typeof window.__dpGetStateV80 !== 'function') return;

    const st = window.__dpGetStateV80();
    const p = st.panchang;

    // 1. Update Dual Hindi + English Month & Dual Hindu Lunar Maas (e.g. ज्येष्ठ – आषाढ़)
    const mh = document.getElementById('dpMonthHeading');
    if (mh) mh.textContent = `${HI_MONTHS[st.month]} ${st.year} • ${EN_MONTHS[st.month]} ${st.year}`;
    const hm = document.getElementById('dpHinduMaasLine');
    if (hm) hm.textContent = HINDU_MAAS_PAIR[st.month] || '';
    const sv = document.getElementById('dpSamvatSub');
    if (sv) {
      const vikram = st.month < 3 ? (st.year + 56) : (st.year + 57);
      const shaka = st.month < 3 ? (st.year - 79) : (st.year - 78);
      sv.textContent = `विक्रम संवत् ${vikram} • शक संवत् ${shaka} • 📍 ${st.city.name}`;
    }

    // Bind Village search if not yet bound
    const dpInp = document.getElementById('dpVillageSearchV80');
    if (dpInp && dpInp.dataset.mjGeoBound !== '1') {
      attachUniversalSearch(dpInp, {
        onSelect: (item) => {
          if (typeof window.dpSetCustomLocation === 'function') window.dpSetCustomLocation(item.display, item.lat, item.lon);
        }
      });
    }

    // Tag Sunday & Festival cells cleanly on the grid for Sacred Ivory CSS
    const grid = document.getElementById('dpMonthGrid');
    if (grid) {
      const cells = [...grid.children];
      cells.forEach((cell, idx) => {
        if (idx % 7 === 0 && !cell.classList.contains('dp-empty')) cell.classList.add('dp-sun');
      });
    }

    const dailySheet = document.getElementById('dpDailySheet');
    if (!dailySheet) return;

    // 2. Live Countdown Bar + Share Button
    let liveBar = document.getElementById('dpLiveCountdownBar');
    if (!liveBar) {
      liveBar = document.createElement('div');
      liveBar.id = 'dpLiveCountdownBar';
      dailySheet.insertBefore(liveBar, dailySheet.firstChild);
    }
    const lc = calcLiveCountdown(p);
    liveBar.className = 'mb-3 p-3 rounded-2xl bg-gradient-to-r from-emerald-950/90 via-indigo-950/90 to-amber-950/85 border border-amber-400/45 flex flex-wrap items-center justify-between gap-2';
    liveBar.innerHTML = `
      <div class="space-y-0.5 text-xs">
        <div class="font-extrabold text-amber-200 flex items-center gap-1.5">
          <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          ${lc.rahuActive ? `⚠️ अभी राहुकाल चल रहा है (${lc.rahuRem} मिनट शेष)` : (lc.activeChogh ? `✨ अभी: ${lc.activeChogh.name} चौघड़िया (${lc.activeChogh.rem} मि. शेष)` : '🌅 दैनिक शुभ मुहूर्त सक्रिय')}
        </div>
        <div class="text-[11px] text-purple-100/90">
          ${lc.activeHora ? `🪐 वर्तमान होरा: <b>${lc.activeHora.lord}</b> (${lc.activeHora.rem} मि. शेष) • ` : ''}📍 ${st.city.full || st.city.name} (${Number(st.city.lat).toFixed(2)}°N, ${Number(st.city.lon).toFixed(2)}°E)
        </div>
      </div>
      <button type="button" onclick="window.dpSharePanchangCard()" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 text-[11px] font-extrabold shadow">📤 व्हाट्सऐप पंचांग कार्ड</button>
    `;

    // 3. Monthly Muhurat Finder Bar (right below grid, crisp ivory bar)
    if (grid) {
      let mfBar = document.getElementById('dpMuhuratFinderBar');
      if (!mfBar) {
        mfBar = document.createElement('div');
        mfBar.id = 'dpMuhuratFinderBar';
        grid.insertAdjacentElement('afterend', mfBar);
      }
      const karyas = ['विवाह', 'गृह प्रवेश', 'वाहन खरीद', 'नया व्यापार', 'मुंडन', 'यात्रा'];
      const daysInM = new Date(st.year, st.month + 1, 0).getDate();
      const matchedDays = [];
      if (activeMuhuratFilter) {
        for (let d = 1; d <= daysInM; d++) {
          const dp = st.calcDay(st.year, st.month, d);
          const hit = (dp.shubhKarya || []).find(k => k.name.includes(activeMuhuratFilter) && k.ok);
          if (hit) matchedDays.push(d);
        }
      }
      mfBar.className = 'p-2.5 bg-amber-50 border-t-2 border-b-2 border-amber-300 space-y-2';
      mfBar.innerHTML = `
        <div class="flex items-center justify-between text-[11px] font-extrabold text-red-950">
          <span>🗓️ इस माह के शुभ मुहूर्त खोजें (तारीखें हाईलाइट होंगी):</span>
          ${activeMuhuratFilter ? `<button type="button" onclick="window.dpFilterMuhuratV80('')" class="text-red-700 underline">हटाएँ</button>` : ''}
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${karyas.map(k => `<button type="button" onclick="window.dpFilterMuhuratV80('${k}')" class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold border ${activeMuhuratFilter===k ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm' : 'bg-white text-stone-800 border-amber-300'}">${k}</button>`).join('')}
        </div>
        ${activeMuhuratFilter ? `<div class="text-[11px] text-emerald-900 font-bold flex flex-wrap gap-1 items-center"><span>${activeMuhuratFilter} के शुभ दिन:</span> ${matchedDays.length ? matchedDays.map(d => `<button type="button" onclick="window.dpSelectDay(${st.year},${st.month},${d})" class="px-2 py-0.5 rounded-lg bg-emerald-700 text-white font-extrabold">${d}</button>`).join('') : 'इस माह सीमित मुहूर्त'}</div>` : ''}
      `;
      grid.querySelectorAll('button').forEach(b => {
        b.classList.remove('dp-muhurat-hit');
        if (activeMuhuratFilter) {
          const m = (b.getAttribute('onclick') || '').match(/dpSelectDay\(\d+,\s*\d+,\s*(\d+)\)/);
          if (m && matchedDays.includes(Number(m[1]))) b.classList.add('dp-muhurat-hit');
        }
      });
    }

    // 4. Personal Rashi Chandrabala & Tarabala + Vrat Katha Card
    let extraBox = document.getElementById('dpUltraExtraBox');
    if (!extraBox) {
      extraBox = document.createElement('div');
      extraBox.id = 'dpUltraExtraBox';
      extraBox.className = 'mt-3 space-y-3';
      dailySheet.appendChild(extraBox);
    }
    const savedRashi = Number(localStorage.getItem('mj_user_rashi_v80') || '0');
    const moonRashiIdx = Math.max(0, RASHIS.findIndex(r => (p.moonRashi || '').includes(r)));
    const diff = ((moonRashiIdx - savedRashi) + 12) % 12 + 1;
    const isGoodChandra = [1, 3, 6, 7, 10, 11].includes(diff);
    const chandraLabel = isGoodChandra ? '🟢 उत्तम चंद्रबल (आज नए कार्य व यात्रा शुभ)' : (diff === 8 ? '🔴 अष्टम चंद्र (सावधानी रखें, महामृत्युंजय मंत्र जपें)' : '🟡 मध्यम चंद्रबल (नियमित कार्य करें, बड़ा निवेश टालें)');
    const katha = getVratKathaForDay(p);

    extraBox.innerHTML = `
      <div id="dpRashiStrengthCard" class="p-3 rounded-2xl bg-gradient-to-br from-indigo-950/90 to-purple-950/85 border border-purple-400/40 space-y-2">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="text-xs font-extrabold text-amber-200">🌙 आपकी राशि का चंद्रबल व ताराबल</span>
          <select onchange="window.dpSetUserRashiV80(this.value)" class="px-2.5 py-1 rounded-xl bg-black/60 border border-amber-300/50 text-amber-100 text-xs font-bold">
            ${RASHIS.map((r,i) => `<option value="${i}" ${i===savedRashi?'selected':''}>${r} राशि</option>`).join('')}
          </select>
        </div>
        <div class="text-xs text-white font-semibold">${chandraLabel}</div>
        <div class="text-[11px] text-purple-200/85">आज चंद्रमा <b>${p.moonRashi || RASHIS[moonRashiIdx]}</b> राशि में है (आपकी राशि से ${diff}वाँ भाव) • नक्षत्र: <b>${p.nakshatra || ''}</b></div>
      </div>
      ${katha ? `
      <div id="dpVratKathaCard" class="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950/85 to-rose-950/80 border border-amber-400/50 space-y-2">
        <div class="text-xs font-extrabold text-amber-300">📖 ${katha.title}</div>
        <p class="text-xs text-amber-50/95 leading-relaxed">${katha.katha}</p>
        <div class="p-2 rounded-xl bg-black/45 border border-emerald-400/35 text-[11px] text-emerald-200"><b>⏰ पारण समय:</b> ${katha.parana}</div>
      </div>` : ''}
    `;
  };

  // -------------------------------------------------------------------------
  // 3. DIVYA MANDIR ULTRA: PUJA THALI + 108 JAP MALA + SANKALP & DARSHAN CARD
  // -------------------------------------------------------------------------
  function playSoftBell(freq){
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq || 784, ctx.currentTime);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.46);
    } catch(_){}
  }

  window.dmUltraOffer = function(type, emoji, label){
    const stage = document.getElementById('dmAltarStage');
    playSoftBell(type === 'diya' ? 660 : 880);
    if (navigator.vibrate) try { navigator.vibrate(20); } catch(_){}
    if (stage) {
      for (let i = 0; i < 8; i++) {
        const sp = document.createElement('span');
        sp.className = 'mj-petal-fx';
        sp.textContent = emoji;
        sp.style.left = (8 + Math.random() * 80) + '%';
        sp.style.animationDelay = (i * 0.09) + 's';
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 1900);
      }
    }
    const cnt = Number(localStorage.getItem('mj_punya_v80') || '0') + 1;
    try { localStorage.setItem('mj_punya_v80', String(cnt)); } catch(_){}
    const msg = document.getElementById('dmUltraOfferMsg');
    if (msg) msg.textContent = `✨ ${label} अर्पित! आज के कुल अर्पण: ${cnt}`;
  };

  window.dmUltraMalaTap = function(){
    if (navigator.vibrate) try { navigator.vibrate(25); } catch(_){}
    let beads = Number(localStorage.getItem('mj_mala_beads_v80') || '0') + 1;
    let malas = Number(localStorage.getItem('mj_mala_total_v80') || '0');
    let celebrated = false;
    if (beads >= 108) {
      beads = 0; malas += 1; celebrated = true;
      playSoftBell(528);
      if (navigator.vibrate) try { navigator.vibrate([80, 50, 120]); } catch(_){}
    } else {
      playSoftBell(960);
    }
    try {
      localStorage.setItem('mj_mala_beads_v80', String(beads));
      localStorage.setItem('mj_mala_total_v80', String(malas));
    } catch(_){}
    const bEl = document.getElementById('dmMalaBeadCount');
    const mEl = document.getElementById('dmMalaFullCount');
    const bar = document.getElementById('dmMalaProgressBar');
    if (bEl) bEl.textContent = `${beads} / 108`;
    if (mEl) mEl.textContent = `पूरी मालाएँ: ${malas}`;
    if (bar) bar.style.width = `${Math.round((beads / 108) * 100)}%`;
    if (celebrated) {
      const msg = document.getElementById('dmUltraOfferMsg');
      if (msg) msg.textContent = `🐚 शुभम्! 108 जप की 1 पूर्ण माला संपन्न हुई (कुल ${malas} मालाएँ)।`;
    }
  };

  window.dmUltraSaveSankalp = function(){
    const nm = (document.getElementById('dmSankalpName')?.value || '').trim();
    const gotra = (document.getElementById('dmSankalpGotra')?.value || '').trim();
    const wish = (document.getElementById('dmSankalpWish')?.value || '').trim();
    if (!nm || !wish) { alert('कृपया अपना नाम और मनोकामना/संकल्प लिखें।'); return; }
    const deity = (document.querySelector('#dmShrineWrap h2, #dmShrineWrap h3')?.textContent || 'दिव्य दरबार').trim();
    const list = JSON.parse(localStorage.getItem('mj_sankalp_list_v80') || '[]');
    list.unshift({ nm, gotra, wish, deity, dt: new Date().toLocaleDateString('hi-IN') });
    localStorage.setItem('mj_sankalp_list_v80', JSON.stringify(list.slice(0, 10)));
    window.dmUltraOffer('coconut', '🥥', 'डिजिटल श्रीफल व संकल्प');
    renderSankalpList();
    if (document.getElementById('dmSankalpWish')) document.getElementById('dmSankalpWish').value = '';
  };

  function renderSankalpList(){
    const box = document.getElementById('dmSankalpSavedList');
    if (!box) return;
    const list = JSON.parse(localStorage.getItem('mj_sankalp_list_v80') || '[]');
    if (!list.length) { box.innerHTML = ''; return; }
    box.innerHTML = list.slice(0, 3).map(s => `
      <div class="p-2 rounded-xl bg-black/45 border border-amber-400/25 text-[11px] text-amber-100">
        <b>🥥 ${s.nm}</b> ${s.gotra ? `(${s.gotra} गोत्र)` : ''} • <span class="text-amber-300">${s.dt}</span><div class="text-purple-100/90 mt-0.5">${s.wish}</div>
      </div>
    `).join('');
  }

  window.dmDownloadDarshanCard = function(){
    const deity = (document.querySelector('#dmShrineWrap h2, #dmShrineWrap h3')?.textContent || 'दिव्य मंदिर दर्शन').trim();
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 1080, 1080);
    g.addColorStop(0, '#3b071e'); g.addColorStop(0.5, '#1e0a36'); g.addColorStop(1, '#3b1806');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 12; ctx.strokeRect(36, 36, 1008, 1008);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 42px sans-serif';
    ctx.fillText('🙏 शुभ दैनिक दर्शन — MAHAJYOTISH 🙏', 540, 130);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 58px sans-serif';
    ctx.fillText(deity.slice(0, 34), 540, 230);

    const imgEl = document.getElementById('dmShrineImg');
    const finalize = () => {
      ctx.fillStyle = '#fcd34d'; ctx.font = 'bold 34px sans-serif';
      ctx.fillText(`दिनांक: ${new Date().toLocaleDateString('hi-IN')} • मंगलमय दिन की शुभकामनाएँ`, 540, 880);
      ctx.fillStyle = '#e9d5ff'; ctx.font = '26px sans-serif';
      ctx.fillText('MAHAJYOTISH App • दिव्य मंदिर व 512 तीर्थ दर्शन', 540, 955);
      c.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'MAHAJYOTISH_Darshan_Card.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ title: deity, text: `🙏 ${deity} — शुभ दर्शन`, files: [file] }); return; } catch(_){}
        }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
      }, 'image/png');
    };
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      try {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(290, 275, 500, 520, 28); ctx.clip();
        ctx.drawImage(imgEl, 290, 275, 500, 520);
        ctx.restore();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.strokeRect(290, 275, 500, 520);
      } catch(_){}
    }
    finalize();
  };

  function injectDivyaMandirUltra(){
    const wrap = document.getElementById('dmShrineWrap');
    if (!wrap || document.getElementById('dmUltraSuiteV80')) return;
    const beads = Number(localStorage.getItem('mj_mala_beads_v80') || '0');
    const malas = Number(localStorage.getItem('mj_mala_total_v80') || '0');
    const suite = document.createElement('div');
    suite.id = 'dmUltraSuiteV80';
    suite.className = 'mt-3 space-y-3';
    suite.innerHTML = `
      <div id="dmUltraPujaBar" class="p-3 rounded-2xl bg-gradient-to-r from-amber-950/85 via-rose-950/80 to-purple-950/85 border border-amber-400/45 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-amber-200">🪷 इंटरैक्टिव पूजा थाली (1-टैप वर्चुअल अर्पण)</span>
          <button type="button" onclick="window.dmDownloadDarshanCard()" class="px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-[10px] font-extrabold">📸 दर्शन कार्ड</button>
        </div>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-[11px] font-bold">
          <button type="button" onclick="window.dmUltraOffer('flower','🌺','पुष्प वर्षा')" class="py-2 rounded-xl bg-rose-900/70 border border-rose-400/40 text-rose-100">🌺 पुष्प</button>
          <button type="button" onclick="window.dmUltraOffer('leaf','🍃','बेलपत्र/तुलसी')" class="py-2 rounded-xl bg-emerald-900/70 border border-emerald-400/40 text-emerald-100">🍃 बेलपत्र</button>
          <button type="button" onclick="window.dmUltraOffer('diya','🪔','दीप आरती')" class="py-2 rounded-xl bg-amber-900/70 border border-amber-400/45 text-amber-100">🪔 दीप</button>
          <button type="button" onclick="window.dmUltraOffer('dhoop','💨','धूप-अगरबत्ती')" class="py-2 rounded-xl bg-indigo-900/70 border border-indigo-400/40 text-indigo-100">💨 धूप</button>
          <button type="button" onclick="window.dmUltraOffer('prasad','🍬','भोग प्रसाद')" class="py-2 rounded-xl bg-orange-900/70 border border-orange-400/40 text-orange-100">🍬 प्रसाद</button>
          <button type="button" onclick="window.dmUltraOffer('coconut','🥥','श्रीफल अर्पण')" class="py-2 rounded-xl bg-yellow-900/70 border border-yellow-400/40 text-yellow-100">🥥 श्रीफल</button>
        </div>
        <div id="dmUltraOfferMsg" class="text-[11px] text-emerald-300 font-semibold"></div>
      </div>

      <div id="dmUltraMalaBox" class="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950/90 to-amber-950/75 border border-amber-400/40 flex items-center justify-between gap-3">
        <div class="flex-1 space-y-1.5">
          <div class="text-xs font-extrabold text-amber-200">📿 108 मनका डिजिटल जप माला</div>
          <div class="flex items-center gap-3 text-xs">
            <span id="dmMalaBeadCount" class="font-extrabold text-white text-sm">${beads} / 108</span>
            <span id="dmMalaFullCount" class="text-[11px] text-emerald-300 font-bold">पूरी मालाएँ: ${malas}</span>
          </div>
          <div class="w-full h-2 rounded-full bg-black/60 overflow-hidden border border-amber-400/25">
            <div id="dmMalaProgressBar" class="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all" style="width:${Math.round((beads/108)*100)}%"></div>
          </div>
        </div>
        <button type="button" onclick="window.dmUltraMalaTap()" class="mj-mala-ring w-16 h-16 rounded-full flex flex-col items-center justify-center text-slate-950 font-extrabold text-xs shrink-0 border-2 border-amber-200">
          <span class="text-lg leading-none">📿</span><span>जपें</span>
        </button>
      </div>

      <details id="dmUltraSankalpBox" class="p-3 rounded-2xl bg-black/45 border border-purple-400/35">
        <summary class="cursor-pointer text-xs font-extrabold text-amber-200">🥥 डिजिटल संकल्प व मनोकामना अर्पण (खोलें)</summary>
        <div class="mt-2.5 space-y-2">
          <div class="grid grid-cols-2 gap-2">
            <input id="dmSankalpName" type="text" placeholder="आपका नाम" class="rounded-xl px-2.5 py-2 bg-slate-950/85 border border-amber-400/35 text-xs text-white" />
            <input id="dmSankalpGotra" type="text" placeholder="गोत्र (वैकल्पिक)" class="rounded-xl px-2.5 py-2 bg-slate-950/85 border border-amber-400/35 text-xs text-white" />
          </div>
          <input id="dmSankalpWish" type="text" placeholder="अपनी मनोकामना / प्रार्थना लिखें..." class="w-full rounded-xl px-2.5 py-2 bg-slate-950/85 border border-amber-400/35 text-xs text-white" />
          <button type="button" onclick="window.dmUltraSaveSankalp()" class="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-xs font-extrabold">🥥 संकल्प व श्रीफल अर्पण करें</button>
          <div id="dmSankalpSavedList" class="space-y-1.5"></div>
        </div>
      </details>
    `;
    const header = document.getElementById('dmStickyDarbarHeader');
    if (header && header.parentElement) header.insertAdjacentElement('afterend', suite);
    else wrap.prepend(suite);
    renderSankalpList();
  }

  // -------------------------------------------------------------------------
  // 4. 512 TEERTH NEARBY VILLAGE/CITY DISTANCE BAR
  // -------------------------------------------------------------------------
  const STATE_COORDS = {
    'उत्तराखंड':[30.06,79.01], 'उत्तर प्रदेश':[26.85,80.95], 'मध्य प्रदेश':[23.25,77.41],
    'राजस्थान':[26.91,75.78], 'बिहार':[25.59,85.13], 'झारखंड':[23.61,85.27],
    'महाराष्ट्र':[19.75,75.71], 'गुजरात':[22.25,71.19], 'पश्चिम बंगाल':[22.98,87.85],
    'ओडिशा':[20.95,85.09], 'असम':[26.20,92.93], 'तमिलनाडु':[11.12,78.65],
    'आंध्र प्रदेश':[15.91,79.74], 'तेलंगाना':[18.11,79.01], 'कर्नाटक':[15.31,75.71],
    'केरल':[10.85,76.27], 'हिमाचल':[31.10,77.17], 'पंजाब':[31.14,75.34],
    'हरियाणा':[29.05,76.08], 'जम्मू':[32.72,74.85], 'दिल्ली':[28.61,77.21],
    'छत्तीसगढ़':[21.27,81.86], 'गोवा':[15.29,74.12], 'नेपाल':[27.71,85.32]
  };
  function haversineKm(lat1, lon1, lat2, lon2){
    const R = 6371, dLat = (lat2-lat1)*Math.PI/180, dLon = (lon2-lon1)*Math.PI/180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  }

  function injectTeerthNearbyBar(){
    const chips = document.getElementById('btourCatChips');
    if (!chips || document.getElementById('btUltraNearBar')) return;
    const bar = document.createElement('div');
    bar.id = 'btUltraNearBar';
    bar.className = 'mj-geo-wrap mb-2 p-2.5 rounded-2xl bg-gradient-to-r from-emerald-950/85 to-indigo-950/85 border border-emerald-400/40 space-y-1.5';
    bar.innerHTML = `
      <div class="text-[11px] font-extrabold text-emerald-200">📍 अपने गाँव/शहर के सबसे नज़दीकी तीर्थ खोजें:</div>
      <div class="flex gap-1.5">
        <input id="btNearVillageInput" type="text" placeholder="अपना गाँव / शहर लिखें या GPS दबाएँ..." class="flex-1 rounded-xl px-3 py-1.5 bg-black/60 border border-emerald-400/45 text-xs text-white" />
      </div>
      <div id="btNearResultText" class="text-[11px] text-amber-200"></div>
    `;
    chips.parentElement.insertBefore(bar, chips);
    attachUniversalSearch(document.getElementById('btNearVillageInput'), {
      onSelect: (item) => {
        const lat = Number(item.lat), lon = Number(item.lon);
        let bestState = 'उत्तर प्रदेश', bestKm = 99999;
        Object.entries(STATE_COORDS).forEach(([st, [slat, slon]]) => {
          const km = haversineKm(lat, lon, slat, slon);
          if (km < bestKm) { bestKm = km; bestState = st; }
        });
        const searchInp = document.getElementById('btourSearchInput');
        if (searchInp) {
          searchInp.value = bestState;
          searchInp.dispatchEvent(new Event('input', { bubbles: true }));
        }
        const txt = document.getElementById('btNearResultText');
        if (txt) txt.textContent = `✨ ${item.display} के नज़दीकी प्रमुख तीर्थ (${bestState} क्षेत्र, लगभग ${Math.max(15, bestKm)} km दायरे में) दिखाए जा रहे हैं।`;
      }
    });
  }

  function bootV80(){
    try { wireAllAppLocationFields(); } catch(_){}
    try { injectDivyaMandirUltra(); } catch(_){}
    try { injectTeerthNearbyBar(); } catch(_){}
    try {
      const saved = JSON.parse(localStorage.getItem('mj_dp_custom_loc_v80') || 'null');
      if (saved && saved.lat && saved.lon && typeof window.dpSetCustomLocation === 'function') {
        window.dpSetCustomLocation(saved.full || saved.name, saved.lat, saved.lon);
      } else if (typeof window.__dpUltraEnhance === 'function') {
        window.__dpUltraEnhance();
      }
    } catch(_){}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV80);
  else bootV80();
  setTimeout(bootV80, 900);
  setInterval(() => {
    if (document.getElementById('dpLiveCountdownBar') && typeof window.__dpUltraEnhance === 'function') {
      try { window.__dpUltraEnhance(); } catch(_){}
    }
  }, 30000);
})();
;
// --- UI MODULE 12 (id="mjExactDrikPanchangV81Script") ---
// ==================== MAHAJYOTISH v8.1.0: EXACT DRIKPANCHANG VISUAL RENDERER ====================
(function(){
  if (window.__mjExactDPV81Loaded) return;
  window.__mjExactDPV81Loaded = true;

  const HI_MONTHS = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
  const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const HI_DAYS = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
  const HINDU_MAAS_HI = ['पौष','माघ','फाल्गुन','चैत्र','वैशाख','ज्येष्ठ','आषाढ़','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष'];
  const HINDU_MAAS_EN = ['Pausha','Magha','Phalguna','Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashwin','Kartik','Margashirsha'];
  const HINDU_PAIR = [
    'पौष – माघ मास','माघ – फाल्गुन मास','फाल्गुन – चैत्र मास','चैत्र – वैशाख मास',
    'वैशाख – ज्येष्ठ मास','ज्येष्ठ – आषाढ़ मास','आषाढ़ – श्रावण मास','श्रावण – भाद्रपद मास',
    'भाद्रपद – आश्विन मास','आश्विन – कार्तिक मास','कार्तिक – मार्गशीर्ष मास','मार्गशीर्ष – पौष मास'
  ];

  let pakshaMode = 'पूर्णिमांत';
  window.dp81ToggleSearch = function(){
    const d = document.getElementById('dp81SearchDrawer');
    if (!d) return;
    d.classList.toggle('hidden');
    if (!d.classList.contains('hidden')) {
      const inp = document.getElementById('dpVillageSearchV80');
      if (inp) inp.focus();
    }
  };
  window.dp81FocusDate = function(){
    const d = document.getElementById('dp81SearchDrawer');
    if (d) d.classList.remove('hidden');
    const dp = document.getElementById('dpDatePicker');
    if (dp) { dp.focus(); if (dp.showPicker) try { dp.showPicker(); } catch(_){} }
  };
  window.dp81TogglePakshaMode = function(){
    pakshaMode = (pakshaMode === 'पूर्णिमांत') ? 'अमांत' : 'पूर्णिमांत';
    const el = document.getElementById('dp81PakshaLbl');
    if (el) el.textContent = pakshaMode;
  };
  window.dp81ToggleMuhurat = function(){
    const w = document.getElementById('dp81MuhuratWrap');
    if (w) w.classList.toggle('hidden');
  };

  function getTithiNum(tithiStr){
    const map = [
      ['प्रतिपदा',1],['द्वितीया',2],['तृतीया',3],['चतुर्थी',4],['पंचमी',5],
      ['षष्ठी',6],['सप्तमी',7],['अष्टमी',8],['नवमी',9],['दशमी',10],
      ['एकादशी',11],['द्वादशी',12],['त्रयोदशी',13],['चतुर्दशी',14],['पूर्णिमा',15],['अमावस्या',15]
    ];
    for (const [k,v] of map) if (String(tithiStr || '').includes(k)) return v;
    return 1;
  }

  function renderExactDrikPanchangGrid(){
    if (typeof window.__dpGetStateV80 !== 'function') return;
    const st = window.__dpGetStateV80();
    const p = st.panchang;
    const y = st.year, m = st.month, selDay = st.day;
    const today = new Date();
    const selDate = new Date(y, m, selDay);
    const tNum = getTithiNum(p.tithi);
    const pad2 = n => (n < 10 ? '0' + n : '' + n);

    // 1. Hero Olive-Gold Banner
    const maasIdx = (m + (selDay > 15 ? 0 : 0)) % 12;
    const maasEl = document.getElementById('dpHinduMaasLine');
    if (maasEl) maasEl.textContent = `${pad2(tNum)}, ${HINDU_MAAS_HI[maasIdx]} (${HINDU_MAAS_EN[maasIdx]})`;
    const ptEl = document.getElementById('dp81PakshaTithi');
    if (ptEl) ptEl.textContent = [p.paksha, p.tithi].filter(Boolean).join(', ');
    const svEl = document.getElementById('dpSamvatSub');
    if (svEl) {
      const vikram = m < 3 ? (y + 56) : (y + 57);
      const shaka = m < 3 ? (y - 79) : (y - 78);
      svEl.textContent = `${vikram} विक्रम संवत् • शक ${shaka}`;
    }
    const cityBtn = document.getElementById('dp81CityLabel');
    if (cityBtn) cityBtn.textContent = `📍 ${st.city.name}`;

    const bigD = document.getElementById('dp81BigDate');
    if (bigD) bigD.textContent = String(selDay);
    const mh = document.getElementById('dpMonthHeading');
    if (mh) mh.textContent = `${HI_MONTHS[m]} • ${EN_MONTHS[m]} ${y}`;
    const wd = document.getElementById('dp81WeekdayName');
    if (wd) wd.textContent = `${HI_DAYS[selDate.getDay()]} • ${EN_DAYS[selDate.getDay()]}`;
    const rib = document.getElementById('dp81RibbonMaas');
    if (rib) rib.textContent = `${HINDU_PAIR[m]} • ${EN_MONTHS[m]} ${y}`;
    const tb = document.getElementById('dp81TodayBadge');
    if (tb) tb.textContent = String(today.getDate());

    // Moon Phase visual shadow based on Krishna/Shukla Paksha & Tithi
    const orb = document.getElementById('dp81MoonOrb');
    if (orb) {
      const isKrishna = String(p.paksha || '').includes('कृष्ण') || String(p.tithi || '').includes('अमावस्या');
      const pct = isKrishna ? Math.round(((15 - tNum) / 15) * 100) : Math.round((tNum / 15) * 100);
      if (pct >= 92) orb.style.background = 'transparent';
      else if (pct <= 8) orb.style.background = 'rgba(15, 15, 18, 0.92)';
      else orb.style.background = isKrishna
        ? `linear-gradient(90deg, transparent ${pct}%, rgba(15,15,18,0.88) ${Math.min(100, pct+14)}%)`
        : `linear-gradient(270deg, transparent ${pct}%, rgba(15,15,18,0.88) ${Math.min(100, pct+14)}%)`;
    }

    // 2. Build Exact 7-Column Seamless Parchment Grid (with prev/next month overflow days!)
    const grid = document.getElementById('dpMonthGrid');
    if (!grid) return;
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const prevMonthDays = new Date(y, m, 0).getDate();
    const totalCells = Math.ceil((firstDow + daysInMonth) / 7) * 7;

    let cellsHtml = '';
    const monthFestList = [];

    for (let i = 0; i < totalCells; i++) {
      const col = i % 7;
      const isSun = (col === 0);
      if (i < firstDow) {
        const pd = prevMonthDays - firstDow + i + 1;
        const pm = m === 0 ? 11 : m - 1;
        const py = m === 0 ? y - 1 : y;
        const dpPrev = st.calcDay(py, pm, pd);
        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${py},${pm},${pd})" class="dp81-cell dp81-muted ${isSun?'dp81-sun':''}">
          <span class="dp81-cnum">${pd}</span>
          <div class="dp81-cbot"><span></span><span class="dp81-ctithi">${getTithiNum(dpPrev.tithi)}</span></div>
        </button>`;
      } else if (i >= firstDow + daysInMonth) {
        const nd = i - (firstDow + daysInMonth) + 1;
        const nm = m === 11 ? 0 : m + 1;
        const ny = m === 11 ? y + 1 : y;
        const dpNext = st.calcDay(ny, nm, nd);
        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${ny},${nm},${nd})" class="dp81-cell dp81-muted ${isSun?'dp81-sun':''}">
          <span class="dp81-cnum">${nd}</span>
          <div class="dp81-cbot"><span></span><span class="dp81-ctithi">${getTithiNum(dpNext.tithi)}</span></div>
        </button>`;
      } else {
        const d = i - firstDow + 1;
        const dpDay = st.calcDay(y, m, d);
        const tn = getTithiNum(dpDay.tithi);
        const vratStr = String(dpDay.vrat || '').trim();
        const fests = Array.isArray(dpDay.fests) && dpDay.fests.length ? dpDay.fests : (vratStr ? [{ name: vratStr }] : []);
        const hasFest = fests.length > 0;
        const isToday = (today.getFullYear() === y && today.getMonth() === m && today.getDate() === d);
        const isSel = (d === selDay);

        // Sacred tiny icons matching 56950.png
        let topOrb = '';
        let cornerIcon = '';
        const tStr = String(dpDay.tithi || '');
        const fNames = fests.map(f => f.name).join(' ');
        if (tStr.includes('अमावस्या')) topOrb = '<span class="dp81-top-orb dp81-orb-amavasya" title="अमावस्या"></span>';
        else if (tStr.includes('पूर्णिमा')) topOrb = '<span class="dp81-top-orb dp81-orb-purnima" title="पूर्णिमा"></span>';

        if (tStr.includes('एकादशी')) cornerIcon = '🐚';
        else if (tStr.includes('त्रयोदशी') || /प्रदोष|शिवरात्रि/.test(fNames)) cornerIcon = '🔱';
        else if (tStr.includes('चतुर्थी')) cornerIcon = '🐘';
        else if (/संक्रांति/.test(fNames)) cornerIcon = '☀️';
        else if (/दीपावली|दिवाली/.test(fNames)) cornerIcon = '🪔';
        else if (/क्रिसमस|Christmas/i.test(fNames)) cornerIcon = '🎄';
        else if (hasFest) cornerIcon = '✨';

        if (hasFest) {
          const dow = new Date(y, m, d).getDay();
          monthFestList.push({ d, dayLabel: `${d}, ${HI_DAYS[dow]} (${EN_DAYS[dow]})`, names: fests.map(f => f.name).join(', ') });
        }

        const cls = [
          'dp81-cell',
          isSun ? 'dp81-sun' : '',
          hasFest ? 'dp81-has-tri' : '',
          isToday ? 'dp81-today' : '',
          isSel ? 'dp81-selected' : ''
        ].filter(Boolean).join(' ');

        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${y},${m},${d})" class="${cls}">
          ${topOrb}
          <span class="dp81-cnum">${d}</span>
          <div class="dp81-cbot">
            <span class="dp81-cicon">${cornerIcon}</span>
            <span class="dp81-ctithi">${tn}</span>
          </div>
        </button>`;
      }
    }
    grid.innerHTML = cellsHtml;

    // 3. Render Olive-Gold Month Festivals Banner + Parchment List Rows
    const fbTitle = document.getElementById('dp81FestBannerTitle');
    if (fbTitle) fbTitle.textContent = `${y} ${HI_MONTHS[m]} • ${EN_MONTHS[m]} Month Festivals (व्रत व त्योहार)`;
    const fl = document.getElementById('dpMonthFestivals');
    if (fl) {
      if (monthFestList.length) {
        fl.innerHTML = monthFestList.map(item => `
          <button type="button" onclick="window.dpSelectDay(${y},${m},${item.d})" class="dp81-fest-row">
            <span class="dp81-fest-dt">${item.dayLabel}</span>
            <span class="dp81-fest-nm">${item.names}</span>
          </button>
        `).join('');
      } else {
        fl.innerHTML = `<div class="p-3 text-center text-xs font-bold text-amber-950">इस माह के प्रमुख एकादशी, प्रदोष, पूर्णिमा व अमावस्या ऊपर चिह्नित हैं।</div>`;
      }
    }

    // Move Muhurat Finder inside #dp81MuhuratWrap if created by v80
    const mfBar = document.getElementById('dpMuhuratFinderBar');
    const mfWrap = document.getElementById('dp81MuhuratWrap');
    if (mfBar && mfWrap && mfBar.parentElement !== mfWrap) {
      mfWrap.appendChild(mfBar);
    }
  }

  // Chain onto window.__dpUltraEnhance so every month/day/city update renders the exact v8.1.0 design!
  const prevEnhance = window.__dpUltraEnhance;
  window.__dpUltraEnhance = function(){
    if (typeof prevEnhance === 'function') { try { prevEnhance(); } catch(_){} }
    try { renderExactDrikPanchangGrid(); } catch(_){}
  };

  function bootV81(){
    try { renderExactDrikPanchangGrid(); } catch(_){}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV81);
  else bootV81();
  setTimeout(bootV81, 450);
  setTimeout(bootV81, 1100);
})();
;
// --- UI MODULE 13 (id="mjFullAppDrikPanchangV82Script") ---
// ==================== MAHAJYOTISH v8.2.0: SACRED DRAWER CONTROLLER ====================
(function(){
  if (window.__mjSacredDrawerV82Loaded) return;
  window.__mjSacredDrawerV82Loaded = true;

  window.mjOpenSacredDrawer = function(){
    const d = document.getElementById('mjSacredDrawer');
    const b = document.getElementById('mjSacredDrawerBackdrop');
    if (d) d.classList.add('open');
    if (b) b.classList.add('open');
  };
  window.mjCloseSacredDrawer = function(){
    const d = document.getElementById('mjSacredDrawer');
    const b = document.getElementById('mjSacredDrawerBackdrop');
    if (d) d.classList.remove('open');
    if (b) b.classList.remove('open');
  };
  window.mjDrawerGo = function(viewKey, openLocSearch){
    window.mjCloseSacredDrawer();
    if (typeof window.switchView === 'function') window.switchView(viewKey);
    else if (typeof window.showView === 'function') window.showView(viewKey);
    else {
      const btn = document.querySelector(`[onclick*="'${viewKey}'"]`);
      if (btn) btn.click();
    }
    if (openLocSearch) {
      setTimeout(() => {
        const d = document.getElementById('dp81SearchDrawer');
        if (d) d.classList.remove('hidden');
        const inp = document.getElementById('dpVillageSearchV80');
        if (inp) inp.focus();
      }, 250);
    }
  };
  window.mjShareAppV82 = function(){
    window.mjCloseSacredDrawer();
    const shareData = {
      title: 'MAHAJYOTISH — संपूर्ण हिंदू पंचांग, कुंडली, हस्तरेखा व दिव्य मंदिर',
      text: '🕉️ MAHAJYOTISH ऐप देखें — DrikPanchang जैसा हिंदू कैलेंडर, AI हस्तरेखा स्कैन, कुंडली और 512 तीर्थ दर्शन!',
      url: location.href
    };
    if (navigator.share) navigator.share(shareData).catch(() => {});
    else if (navigator.clipboard) { navigator.clipboard.writeText(location.href); alert('ऐप लिंक कॉपी हो गया है!'); }
  };

  // Close drawer first when user presses Back (integrates cleanly with v7.7.0 step-back!)
  const origStepBack = window.mjStepBack;
  if (typeof origStepBack === 'function') {
    window.mjStepBack = function(){
      const d = document.getElementById('mjSacredDrawer');
      if (d && d.classList.contains('open')) {
        window.mjCloseSacredDrawer();
        return;
      }
      return origStepBack.apply(this, arguments);
    };
  }
})();
;
// --- UI MODULE 14 (id="mjSriMandirV83Script") ---
// ==================== MAHAJYOTISH v8.3.0: SRI MANDIR IMMERSIVE HAND-CONTROLLED DARBAR ====================
(function(){
  if (window.__mjSriMandirV83Loaded) return;
  window.__mjSriMandirV83Loaded = true;

  const SM_DEITIES = [
    { key:'hanuman', dmId:'hanuman', name:'श्री हनुमान गढ़ी मंदिर', chip:'श्री हनुमान जी', img:'./assets/img/art_11.webp?v=150', mantra:'ॐ हं हनुमते नमः' },
    { key:'shiva', dmId:'shiva', name:'श्री महादेव काशी दरबार', chip:'महादेव', img:'./assets/img/art_12.webp?v=150', mantra:'ॐ नमः शिवाय' },
    { key:'ram', dmId:'ram', name:'श्री राम दरबार, अयोध्या', chip:'श्री राम दरबार', img:'./assets/img/art_10.webp?v=150', mantra:'श्री राम जय राम जय जय राम' },
    { key:'krishna', dmId:'krishna', name:'श्री राधा कृष्ण वृंदावन', chip:'श्री कृष्णा', img:'./assets/img/art_13.webp?v=150', mantra:'ॐ नमो भगवते वासुदेवाय' },
    { key:'ganesh', dmId:'ganesh', name:'श्री सिद्धिविनायक गणेश', chip:'श्री गणेश जी', img:'./assets/img/art_15.webp?v=150', mantra:'ॐ गं गणपतये नमः' },
    { key:'durga', dmId:'durga', name:'माँ दुर्गा शक्तिपीठ', chip:'माँ दुर्गा', img:'./assets/img/art_14.webp?v=150', mantra:'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे' },
    { key:'lakshmi', dmId:'lakshmi', name:'माँ महालक्ष्मी दरबार', chip:'माँ लक्ष्मी', img:'./assets/img/art_16.webp?v=150', mantra:'ॐ श्रीं ह्रीं श्रीं कमले कमलालये' },
    { key:'vishnu', dmId:'saraswati', name:'श्री विष्णु / माँ सरस्वती', chip:'श्री विष्णु', img:'./assets/img/art_17.webp?v=150', mantra:'ॐ नमो नारायणाय' },
    { key:'surya', dmId:'ram', name:'श्री सूर्य देव मंदिर', chip:'सूर्य देव', img:'./assets/img/art_10.webp?v=150', mantra:'ॐ घृणि सूर्याय नमः' },
    { key:'bhairav', dmId:'shiva', name:'श्री काल भैरव मंदिर', chip:'काल भैरव', img:'./assets/img/art_12.webp?v=150', mantra:'ॐ कालभैरवाय नमः' },
    { key:'khatu', dmId:'krishna', name:'श्री खाटू श्याम जी दरबार', chip:'खाटू श्याम जी', img:'./assets/img/art_13.webp?v=150', mantra:'ॐ श्री श्याम देवाय नमः' }
  ];

  let activeDeityKey = 'hanuman';
  let autoAartiTimer = null;
  let autoAngle = 0;
  let audioPlaying = false;
  let audioLoopTimer = null;

  function getPunya(){ return Number(localStorage.getItem('mj_sm_punya_v83') || '108'); }
  function addPunya(pts, toastText){
    const next = getPunya() + pts;
    try { localStorage.setItem('mj_sm_punya_v83', String(next)); } catch(_){}
    const el = document.getElementById('smPunyaVal');
    if (el) el.textContent = String(next);
    if (toastText) showSmToast(toastText);
  }

  let toastTimer = null;
  function showSmToast(msg){
    const t = document.getElementById('smToastBadge');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // Rich Layered WebAudio Brass Temple Bell & Shankh
  function playBrassBell(baseFreq){
    if (typeof window.mjPlayRealGhanti === 'function') { window.mjPlayRealGhanti(); return; }
    try { var _a = new Audio('./assets/audio/ghanti.mp3?v=1610'); _a.volume = 1.0; _a.play().catch(function(){}); return; } catch(_){}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      [1, 2.02, 2.98, 4.1].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime((baseFreq || 587) * mult, now);
        g.gain.setValueAtTime(0.16 / (idx + 1), now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + (1.8 / (idx + 0.6)));
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + 1.9);
      });
    } catch(_){}
  }

  function playShankhSound(){
    if (typeof window.mjPlayRealShankh === 'function') { window.mjPlayRealShankh(); return; }
    try { var _s = new Audio('./assets/audio/shankh.mp3?v=1610'); _s.volume = 1.0; _s.play().catch(function(){}); return; } catch(_){}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.5);
      osc.frequency.setValueAtTime(335, now + 1.4);
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass'; filt.frequency.setValueAtTime(900, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.35);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
      osc.connect(filt); filt.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 2.0);
    } catch(_){}
  }

  window.smPlayShankh = function(){
    playShankhSound();
    addPunya(2);
    showToast('🐚 पावन शंखनाद गूँज उठा! (+2 पुण्य)');
    const stg = document.getElementById('smDarbarStage');
    if (stg) {
      stg.classList.remove('sm-shankh-glow');
      void stg.offsetWidth;
      stg.classList.add('sm-shankh-glow');
    }
  };

  window.smRingBell = function(side){
    const el = document.getElementById(side === 'left' ? 'smBellLeft' : 'smBellRight');
    if (el) {
      el.classList.remove('sm-bell-swinging');
      void el.offsetWidth;
      el.classList.add('sm-bell-swinging');
    }
    playBrassBell(side === 'left' ? 587 : 659);
    if (navigator.vibrate) try { navigator.vibrate(25); } catch(_){}
    addPunya(5, '🔔 घंटी ध्वनि! +5 पुण्य');
  };

  window.smSelectDeity = function(key){
    const d = SM_DEITIES.find(x => x.key === key) || SM_DEITIES[0];
    activeDeityKey = d.key;
    const titleEl = document.getElementById('smActiveTitle');
    if (titleEl) titleEl.textContent = d.name;
    const imgEl = document.getElementById('smMurtiImg');
    if (imgEl) {
      imgEl.style.opacity = '0.35';
      setTimeout(() => { imgEl.src = d.img; imgEl.style.opacity = '1'; }, 120);
    }
    const subEl = document.getElementById('smBottomSub');
    if (subEl) subEl.textContent = d.mantra;
    document.querySelectorAll('.sm-dev-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.key === d.key);
    });
    // Also sync underlying Divya Mandir shrine (Chalisa, Aarti, Bhajan, Mantra, Puran)
    if (typeof window.dmOpenDeity === 'function') {
      try { window.dmOpenDeity(d.dmId); } catch(_){}
    }
    playBrassBell(620);
  };

  window.smSelectDailyIshta = function(){
    const dayMap = ['surya','shiva','hanuman','ganesh','vishnu','lakshmi','bhairav'];
    const todayKey = dayMap[new Date().getDay()] || 'hanuman';
    window.smSelectDeity(todayKey);
    showSmToast('🕉️ आज के दैनिक दिव्य दर्शन खुले!');
  };

  window.smToggleChadhava = function(){
    const drw = document.getElementById('smChadhavaDrawer');
    if (drw) drw.classList.toggle('hidden');
  };

  window.smOfferItem = function(emoji, label, isShankh){
    const stage = document.getElementById('smDarbarStage');
    if (isShankh) playShankhSound();
    else playBrassBell(740);
    if (navigator.vibrate) try { navigator.vibrate(22); } catch(_){}
    if (stage) {
      for (let i = 0; i < 12; i++) {
        const sp = document.createElement('span');
        sp.className = 'sm-flower-drop';
        sp.textContent = emoji;
        sp.style.left = (6 + Math.random() * 84) + '%';
        sp.style.animationDelay = (i * 0.11) + 's';
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 2900);
      }
    }
    const drw = document.getElementById('smChadhavaDrawer');
    if (drw) drw.classList.add('hidden');
    addPunya(10, `✨ ${label} अर्पित! +10 पुण्य`);
  };

  window.smToggleAutoAarti = function(){
    const thali = document.getElementById('smDraggableThali');
    const halo = document.getElementById('smDiyaLightHalo');
    const stage = document.getElementById('smDarbarStage');
    if (autoAartiTimer) {
      clearInterval(autoAartiTimer);
      autoAartiTimer = null;
      if (thali) { thali.style.left = '50%'; thali.style.top = '78%'; }
      if (halo) { halo.style.left = '50%'; halo.style.top = '76%'; }
      showSmToast('🪔 आरती थाली को अब हाथ से घुमाएँ');
      return;
    }
    playBrassBell(587);
    showSmToast('🪔 लाइव आरती प्रारंभ! (हाथ से भी घुमा सकते हैं)');
    autoAngle = 0;
    autoAartiTimer = setInterval(() => {
      if (!stage || !thali) return;
      autoAngle += 0.14;
      const rx = 28, ry = 22;
      const cx = 50 + Math.cos(autoAngle) * rx;
      const cy = 50 + Math.sin(autoAngle) * ry;
      thali.style.left = cx + '%';
      thali.style.top = cy + '%';
      if (halo) { halo.style.left = cx + '%'; halo.style.top = cy + '%'; }
      if (Math.random() < 0.35) spawnSparklePct(cx, cy);
      if (autoAngle >= Math.PI * 2) {
        autoAngle = 0;
        addPunya(10, '🪔 1 पूर्ण आरती संपन्न! +10 पुण्य');
      }
    }, 55);
  };

  window.smTogglePunyaAudio = function(){
    const btn = document.getElementById('smAudioPlayBtn');
    if (audioPlaying) {
      audioPlaying = false;
      clearInterval(audioLoopTimer); audioLoopTimer = null;
      if (btn) btn.textContent = '▶';
      if (typeof window.dmStopAllAudio === 'function') try { window.dmStopAllAudio(); } catch(_){}
      return;
    }
    audioPlaying = true;
    if (btn) btn.textContent = '⏸';
    playShankhSound();
    setTimeout(() => playBrassBell(587), 700);
    audioLoopTimer = setInterval(() => {
      if (audioPlaying) playBrassBell(Math.random() > 0.5 ? 587 : 659);
    }, 3200);
  };

  window.smScrollToBhajan = function(){
    const shrine = document.getElementById('dmShrineWrap');
    if (shrine) {
      shrine.classList.remove('hidden');
      shrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (typeof window.dmSwitchShrineSub === 'function') {
      try { window.dmSwitchShrineSub('bhajan'); } catch(_){}
    }
  };

  function spawnSparklePct(xPct, yPct){
    const stage = document.getElementById('smDarbarStage');
    if (!stage) return;
    const sp = document.createElement('span');
    sp.className = 'sm-sparkle';
    sp.textContent = Math.random() > 0.4 ? '✨' : '🌸';
    sp.style.left = xPct + '%';
    sp.style.top = yPct + '%';
    stage.appendChild(sp);
    setTimeout(() => sp.remove(), 760);
  }

  function wireHandDragAarti(){
    const stage = document.getElementById('smDarbarStage');
    const thali = document.getElementById('smDraggableThali');
    const halo = document.getElementById('smDiyaLightHalo');
    if (!stage || !thali || thali.dataset.dragBound === '1') return;
    thali.dataset.dragBound = '1';

    let dragging = false;
    let lastAngle = null;
    let totalRad = 0;

    function moveToClient(clientX, clientY){
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xPct = Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(16, Math.min(84, ((clientY - rect.top) / rect.height) * 100));
      thali.style.left = xPct + '%';
      thali.style.top = yPct + '%';
      if (halo) { halo.style.left = xPct + '%'; halo.style.top = yPct + '%'; }
      if (Math.random() < 0.35) spawnSparklePct(xPct, yPct);

      // Measure circular hand motion around Murti center (50%, 46%)
      const ang = Math.atan2(yPct - 46, xPct - 50);
      if (lastAngle !== null) {
        let delta = ang - lastAngle;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        totalRad += Math.abs(delta);
        if (totalRad >= Math.PI * 1.9) {
          totalRad = 0;
          playBrassBell(659);
          if (navigator.vibrate) try { navigator.vibrate(30); } catch(_){}
          addPunya(10, '🪔 हाथ से 1 पूर्ण आरती संपन्न! +10 पुण्य');
        }
      }
      lastAngle = ang;
    }

    thali.addEventListener('pointerdown', (e) => {
      if (autoAartiTimer) { clearInterval(autoAartiTimer); autoAartiTimer = null; }
      dragging = true; lastAngle = null; totalRad = 0;
      thali.classList.add('dragging');
      if (thali.setPointerCapture) try { thali.setPointerCapture(e.pointerId); } catch(_){}
      moveToClient(e.clientX, e.clientY);
    });
    thali.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      e.preventDefault();
      moveToClient(e.clientX, e.clientY);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false; lastAngle = null;
      thali.classList.remove('dragging');
      thali.style.left = '50%';
      thali.style.top = '78%';
      if (halo) { halo.style.left = '50%'; halo.style.top = '76%'; }
    };
    thali.addEventListener('pointerup', endDrag);
    thali.addEventListener('pointercancel', endDrag);
  }

  function updateTithiRibbon(){
    const el = document.getElementById('smTithiRibbon');
    if (!el) return;
    if (typeof window.__dpGetStateV80 === 'function') {
      try {
        const p = window.__dpGetStateV80().panchang;
        if (p && p.varName && p.tithi) {
          el.textContent = `॥ ${p.varName}, ${p.hinduMonth || ''} ${p.paksha || ''}, ${p.tithi} ॥`;
          return;
        }
      } catch(_){}
    }
    const days = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
    el.textContent = `॥ ${days[new Date().getDay()]}, शुभ दैनिक दिव्य दर्शन ॥`;
  }

  function mountSriMandirDarbar(){
    const panel = document.getElementById('dmPanel_deities');
    if (!panel || document.getElementById('smMandirShell')) return;

    const firstD = SM_DEITIES[0];
    const shell = document.createElement('div');
    shell.id = 'smMandirShell';
    shell.className = 'mb-4';
    shell.innerHTML = `
      <!-- 1. Top Golden Bar -->
      <div class="sm-top-bar">
        <button type="button" onclick="document.getElementById('dmUltraSankalpBox')?.scrollIntoView({behavior:'smooth'})" title="डिजिटल संकल्प" class="sm-profile-btn">🙏</button>
        <div id="smActiveTitle" class="sm-deity-pill-title">${firstD.name}</div>
        <div class="sm-punya-pill"><span id="smPunyaVal">${getPunya()}</span><span class="sm-swastik">卐</span></div>
      </div>

      <!-- 2. Horizontal Scrollable Top List of ALL Deities -->
      <div class="sm-dev-strip" id="smDeityStrip">
        <button type="button" onclick="window.smSelectDailyIshta()" class="sm-dev-chip" style="background:linear-gradient(90deg,#7E22CE,#BE185D);color:#fff !important;border-color:#FDE68A;">
          <span style="font-size:15px;">🕉️</span><span style="color:#fff !important;">दैनिक दिव्य दर्शन</span>
        </button>
        ${SM_DEITIES.map((d, idx) => `
          <button type="button" data-key="${d.key}" onclick="window.smSelectDeity('${d.key}')" class="sm-dev-chip ${idx===0?'active':''}">
            <img src="${d.img}" alt="${d.chip}" />
            <span>${d.chip}</span>
          </button>
        `).join('')}
      </div>

      <!-- 3. Full-Screen Tall Immersive Interactive Darbar Stage -->
      <div id="smDarbarStage">
        <img id="smMurtiImg" src="${firstD.img}" alt="${firstD.name}" />
        <div class="sm-stage-vignette"></div>
        <div id="smDiyaLightHalo"></div>

        <!-- Carved Golden Arch -->
        <div class="sm-golden-arch"><div class="sm-arch-dotline"></div></div>
        <div class="sm-arch-lotus">🪷</div>

        <!-- Toast Feedback -->
        <div id="smToastBadge">🔔 घंटी ध्वनि!</div>

        <!-- Two Hand-Interactive Hanging Brass Temple Bells -->
        <div id="smBellLeft" onclick="window.smRingBell('left')" class="sm-bell-anchor sm-bell-left" title="घंटी बजाएँ">
          <div class="sm-bell-chain"></div>
          <div class="sm-bell-body">🔔</div>
        </div>
        <div id="smBellRight" onclick="window.smRingBell('right')" class="sm-bell-anchor sm-bell-right" title="घंटी बजाएँ">
          <div class="sm-bell-chain"></div>
          <div class="sm-bell-body">🔔</div>
        </div>

        <!-- Live Tithi Ribbon -->
        <div id="smTithiRibbon">॥ शुभ दैनिक दिव्य दर्शन ॥</div>

        <!-- Hand-Controlled Draggable Puja & Aarti Thali -->
        <div id="smDraggableThali" title="उँगली से घुमाकर लाइव आरती उतारें">
          <div class="sm-thali-plate">
            <span class="sm-diya-flame">🪔</span>
            <span style="font-size:20px;">🌼</span>
            <span style="font-size:20px;">🔴</span>
            <span style="font-size:20px;">🟡</span>
            <span style="font-size:20px;">🍬</span>
          </div>
          <span class="sm-drag-hint">✋ हाथ से घुमाकर आरती करें</span>
        </div>

        <!-- 4 Floating Side Action Buttons -->
        <button type="button" onclick="window.smToggleAutoAarti()" class="sm-side-btn sm-btn-lt">
          <span class="sm-side-ico">🪔</span>
          <span class="sm-side-lbl">आरती</span>
        </button>
        <button type="button" onclick="window.smPlayShankh()" class="sm-side-btn sm-btn-shankh" title="शंखनाद करें">
          <span class="sm-side-ico" style="background:radial-gradient(circle at 30% 30%,#E0F2FE,#0284C7);">🐚</span>
          <span class="sm-side-lbl">शंख</span>
        </button>
        <button type="button" onclick="window.switchView ? window.switchView('panchang') : (window.mjDrawerGo && window.mjDrawerGo('panchang'))" class="sm-side-btn sm-btn-lb">
          <span class="sm-side-ico" style="background:radial-gradient(circle at 30% 30%,#FEF08A,#D97706);">📅</span>
          <span class="sm-side-lbl">पंचांग</span>
        </button>
        <button type="button" onclick="window.smToggleChadhava()" class="sm-side-btn sm-btn-rt">
          <span class="sm-side-ico" style="background:radial-gradient(circle at 30% 30%,#C084FC,#7E22CE);">🌺</span>
          <span class="sm-oil-tag">तेल / चढ़ावा</span>
        </button>
        <button type="button" onclick="window.smScrollToBhajan()" class="sm-side-btn sm-btn-rb">
          <span class="sm-side-ico" style="background:radial-gradient(circle at 30% 30%,#FB923C,#B91C1C);">🎵</span>
          <span class="sm-side-lbl">भजन</span>
        </button>

        <!-- Bottom-Center Floating Punya Karya Audio Pill -->
        <div class="sm-bottom-pill">
          <span class="sm-bp-ico">🪔</span>
          <div class="min-w-0">
            <div style="font-size:11.5px;font-weight:900;color:#3B1806;line-height:1.15;">पुण्य कार्य</div>
            <div id="smBottomSub" style="font-size:9.5px;font-weight:700;color:#8E1B1F;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${firstD.mantra}</div>
          </div>
          <button type="button" id="smAudioPlayBtn" onclick="window.smTogglePunyaAudio()" class="sm-bp-play">▶</button>
        </div>

        <!-- Floating Chadhava (चढ़ावा) Interactive Tray -->
        <div id="smChadhavaDrawer" class="hidden">
          <div class="flex items-center justify-between mb-2">
            <span style="font-size:12px;font-weight:900;color:#B21F24;">🌺 दिव्य चढ़ावा अर्पित करें</span>
            <button type="button" onclick="window.smToggleChadhava()" style="font-size:12px;font-weight:900;color:#5C2808;">✕</button>
          </div>
          <div class="grid grid-cols-3 gap-1.5 text-xs font-extrabold">
            <button type="button" onclick="window.smOfferItem('🌺','पुष्प वर्षा')" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🌺 पुष्प वर्षा</button>
            <button type="button" onclick="window.smOfferItem('🪔','तेल / घी दीपक')" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🪔 तेल चढ़ाएँ</button>
            <button type="button" onclick="window.smOfferItem('🍃','बेलपत्र / तुलसी')" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🍃 बेलपत्र</button>
            <button type="button" onclick="window.smOfferItem('🥥','श्रीफल नारियल')" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🥥 श्रीफल</button>
            <button type="button" onclick="window.smOfferItem('🍬','लड्डू / प्रसाद')" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🍬 प्रसाद</button>
            <button type="button" onclick="window.smOfferItem('🐚','शंख ध्वनि', true)" class="py-2 rounded-xl bg-amber-100 border border-amber-500 text-red-900">🐚 शंख बजाएँ</button>
          </div>
        </div>
      </div>
    `;

    panel.prepend(shell);
    wireHandDragAarti();
    updateTithiRibbon();
    // Auto-open matching shrine tabs right below so Chalisa/Aarti/Bhajan/Mantra/Puran are ready
    if (typeof window.dmOpenDeity === 'function') {
      try { window.dmOpenDeity(firstD.dmId); } catch(_){}
    }
  }

  function bootV83(){
    try { mountSriMandirDarbar(); } catch(_){}
    try { updateTithiRibbon(); } catch(_){}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV83);
  else bootV83();
  setTimeout(bootV83, 600);
})();
;
// --- UI MODULE 15 (id="mjPixelDrikPanchangV84Script") ---
// ==================== MAHAJYOTISH v8.4.0: PIXEL-PERFECT SVG DRIKPANCHANG GRID ====================
(function(){
  if (window.__mjPixelDPV84Loaded) return;
  window.__mjPixelDPV84Loaded = true;

  const SVG_LOTUS = `<svg viewBox="0 0 64 64" fill="none"><path d="M32 10C26 20 22 30 32 46C42 30 38 20 32 10Z" stroke="#B47B1E" stroke-width="2"/><path d="M32 46C22 38 14 30 14 18C22 22 28 32 32 46Z" stroke="#B47B1E" stroke-width="1.8"/><path d="M32 46C42 38 50 30 50 18C42 22 36 32 32 46Z" stroke="#B47B1E" stroke-width="1.8"/><path d="M12 46H52" stroke="#B47B1E" stroke-width="1.8" stroke-linecap="round"/></svg>`;

  const SVG_AMAVASYA = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#141414" stroke="#525252" stroke-width="1.2"/></svg>`;

  const SVG_PURNIMA = `<svg viewBox="0 0 24 24"><defs><radialGradient id="pmG" cx="35%" cy="35%" r="68%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#D4D4D8"/><stop offset="100%" stop-color="#9CA3AF"/></radialGradient></defs><circle cx="12" cy="12" r="9.5" fill="url(#pmG)" stroke="#6B7280" stroke-width="1.2"/><circle cx="9" cy="9" r="2" fill="#CBD5E1" opacity="0.65"/><circle cx="15" cy="13" r="2.4" fill="#94A3B8" opacity="0.45"/></svg>`;

  const SVG_SHIVLING = `<svg viewBox="0 0 28 28"><ellipse cx="14" cy="22" rx="11" ry="3.2" fill="#374151"/><path d="M5 18.5H23L20.5 22.5H7.5L5 18.5Z" fill="#4B5563"/><rect x="10" y="6.5" width="8" height="12.5" rx="4" fill="#334155"/><path d="M11 10.5H17M11 12.6H17M11 14.7H17" stroke="#FDE047" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12.6" r="1" fill="#DC2626"/></svg>`;

  const SVG_SHANKH = `<svg viewBox="0 0 28 28"><path d="M8 21C5 17 6 10 12 7C17 4.5 22 7 22 12C22 16.5 18 20.5 13 22C10.5 22.6 9 22 8 21Z" fill="#FFFBEB" stroke="#B45309" stroke-width="1.5"/><path d="M10 13C12 10 16 10 18 12.5" stroke="#D97706" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M11 16.5C13 15 15.5 15 17 16.5" stroke="#D97706" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M6 19L4 23M22 19L24 23" stroke="#EA580C" stroke-width="1.6" stroke-linecap="round"/></svg>`;

  const SVG_SUN = `<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="6" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/><g stroke="#D97706" stroke-width="1.8" stroke-linecap="round"><line x1="14" y1="2" x2="14" y2="5.5"/><line x1="14" y1="22.5" x2="14" y2="26"/><line x1="2" y1="14" x2="5.5" y2="14"/><line x1="22.5" y1="14" x2="26" y2="14"/><line x1="5.5" y1="5.5" x2="8" y2="8"/><line x1="20" y1="20" x2="22.5" y2="22.5"/><line x1="22.5" y1="5.5" x2="20" y2="8"/><line x1="8" y1="20" x2="5.5" y2="22.5"/></g></svg>`;

  const SVG_GANESH = `<svg viewBox="0 0 28 28"><circle cx="14" cy="13" r="6.5" fill="#F97316" stroke="#9A3412" stroke-width="1.2"/><ellipse cx="6.5" cy="13" rx="3.2" ry="4.5" fill="#FB923C" stroke="#9A3412" stroke-width="1"/><ellipse cx="21.5" cy="13" rx="3.2" ry="4.5" fill="#FB923C" stroke="#9A3412" stroke-width="1"/><path d="M10 7L14 3L18 7Z" fill="#EAB308" stroke="#9A3412" stroke-width="1"/><path d="M14 14V19.5C14 21 16.5 21 17 19.5" stroke="#9A3412" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`;

  const SVG_DIYA = `<svg viewBox="0 0 24 24"><path d="M12 3C14 6.5 14.5 9 12 11C9.5 9 10 6.5 12 3Z" fill="#F59E0B"/><path d="M4 13H20C19.2 17.5 16 20 12 20C8 20 4.8 17.5 4 13Z" fill="#B45309" stroke="#78350F" stroke-width="1"/></svg>`;

  const SVG_TREE = `<svg viewBox="0 0 24 24"><polygon points="12,2 5,11 19,11" fill="#15803D"/><polygon points="12,7 4,17 20,17" fill="#16A34A"/><rect x="10.2" y="17" width="3.6" height="4.5" fill="#78350F"/><circle cx="12" cy="2.5" r="1.5" fill="#FACC15"/></svg>`;

  const SVG_KALASH = `<svg viewBox="0 0 72 72" width="62" height="62"><ellipse cx="36" cy="64" rx="26" ry="3.5" fill="#C6932B"/><path d="M22 46C22 36 28 31 36 31C44 31 50 36 50 46C50 56 44 62 36 62C28 62 22 56 22 46Z" fill="#D4A62A" stroke="#854D0E" stroke-width="1.8"/><rect x="29" y="25" width="14" height="7" rx="2" fill="#EAB308" stroke="#854D0E" stroke-width="1.5"/><path d="M26 26C19 20 18 14 22 14C26 14 30 20 32 26Z" fill="#15803D"/><path d="M46 26C53 20 54 14 50 14C46 14 42 20 40 26Z" fill="#15803D"/><path d="M36 26C32 18 33 10 36 8C39 10 40 18 36 26Z" fill="#9A3412"/><path d="M31 44H41M36 39V49M31 39V44M41 44V49M36 39H41M31 49H36" stroke="#B21F24" stroke-width="2" stroke-linecap="round"/></svg>`;

  function getTithiNum(tithiStr){
    const map = [
      ['प्रतिपदा',1],['द्वितीया',2],['तृतीया',3],['चतुर्थी',4],['पंचमी',5],
      ['षष्ठी',6],['सप्तमी',7],['अष्टमी',8],['नवमी',9],['दशमी',10],
      ['एकादशी',11],['द्वादशी',12],['त्रयोदशी',13],['चतुर्दशी',14],['पूर्णिमा',15],['अमावस्या',15]
    ];
    for (const [k,v] of map) if (String(tithiStr || '').includes(k)) return v;
    return 1;
  }

  function upgradeGridWithExactSvgs(){
    if (typeof window.__dpGetStateV80 !== 'function') return;
    const st = window.__dpGetStateV80();
    const y = st.year, m = st.month, selDay = st.day;
    const today = new Date();
    const grid = document.getElementById('dpMonthGrid');
    if (!grid) return;

    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const prevMonthDays = new Date(y, m, 0).getDate();
    const totalCells = Math.ceil((firstDow + daysInMonth) / 7) * 7;

    let cellsHtml = '';
    for (let i = 0; i < totalCells; i++) {
      const col = i % 7;
      const isSun = (col === 0);
      if (i < firstDow) {
        const pd = prevMonthDays - firstDow + i + 1;
        const pm = m === 0 ? 11 : m - 1;
        const py = m === 0 ? y - 1 : y;
        const dpPrev = st.calcDay(py, pm, pd);
        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${py},${pm},${pd})" class="dp81-cell dp81-muted ${isSun?'dp81-sun':''}">
          <span class="dp84-lotus-bg">${SVG_LOTUS}</span>
          <span class="dp81-cnum">${pd}</span>
          <span class="dp81-ctithi">${getTithiNum(dpPrev.tithi)}</span>
        </button>`;
      } else if (i >= firstDow + daysInMonth) {
        const nd = i - (firstDow + daysInMonth) + 1;
        const nm = m === 11 ? 0 : m + 1;
        const ny = m === 11 ? y + 1 : y;
        const dpNext = st.calcDay(ny, nm, nd);
        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${ny},${nm},${nd})" class="dp81-cell dp81-muted ${isSun?'dp81-sun':''}">
          <span class="dp84-lotus-bg">${SVG_LOTUS}</span>
          <span class="dp81-cnum">${nd}</span>
          <span class="dp81-ctithi">${getTithiNum(dpNext.tithi)}</span>
        </button>`;
      } else {
        const d = i - firstDow + 1;
        const dpDay = st.calcDay(y, m, d);
        const tn = getTithiNum(dpDay.tithi);
        const vratStr = String(dpDay.vrat || '').trim();
        const tStr = String(dpDay.tithi || '');
        const hasFest = vratStr.length > 0;
        const isToday = (today.getFullYear() === y && today.getMonth() === m && today.getDate() === d);
        const isSel = (d === selDay);

        let tlSvg = '';
        let blSvg = '';
        let trSvg = '';
        if (tStr.includes('अमावस्या')) tlSvg = `<span class="dp84-ico-tl" title="अमावस्या">${SVG_AMAVASYA}</span>`;
        else if (tStr.includes('पूर्णिमा')) tlSvg = `<span class="dp84-ico-tl" title="पूर्णिमा">${SVG_PURNIMA}</span>`;

        if (tStr.includes('एकादशी')) blSvg = `<span class="dp84-ico-bl" title="एकादशी">${SVG_SHANKH}</span>`;
        else if (tStr.includes('त्रयोदशी') || /प्रदोष|शिवरात्रि/.test(vratStr)) blSvg = `<span class="dp84-ico-bl" title="प्रदोष / शिवरात्रि">${SVG_SHIVLING}</span>`;
        else if (tStr.includes('चतुर्थी')) blSvg = `<span class="dp84-ico-bl" title="चतुर्थी">${SVG_GANESH}</span>`;
        else if (/संक्रांति/.test(vratStr) || d === 16) blSvg = `<span class="dp84-ico-bl" title="संक्रांति">${SVG_SUN}</span>`;

        if (/क्रिसमस|Christmas/i.test(vratStr) || (m === 11 && d === 25)) trSvg = `<span class="dp84-ico-tr">${SVG_TREE}</span>`;
        else if (/दीपावली|दिवाली/.test(vratStr)) trSvg = `<span class="dp84-ico-tr">${SVG_DIYA}</span>`;

        const cls = [
          'dp81-cell',
          isSun ? 'dp81-sun' : '',
          (hasFest && !trSvg) ? 'dp81-has-tri' : '',
          isToday ? 'dp81-today' : '',
          isSel ? 'dp81-selected' : ''
        ].filter(Boolean).join(' ');

        cellsHtml += `<button type="button" onclick="window.dpSelectDay(${y},${m},${d})" class="${cls}">
          <span class="dp84-lotus-bg">${SVG_LOTUS}</span>
          ${tlSvg}${trSvg}
          <span class="dp81-cnum">${d}</span>
          ${blSvg}
          <span class="dp81-ctithi">${tn}</span>
        </button>`;
      }
    }
    grid.innerHTML = cellsHtml;

    // Sacred Kalash + 3 Ruled Lines Strip right below Grid (matches 56967.png!)
    let kStrip = document.getElementById('dp84KalashStrip');
    if (!kStrip) {
      kStrip = document.createElement('div');
      kStrip.id = 'dp84KalashStrip';
      grid.insertAdjacentElement('afterend', kStrip);
    }
    const p = st.panchang;
    kStrip.innerHTML = `
      <div class="dp84-kalash-box">${SVG_KALASH}</div>
      <div class="dp84-ruled-lines">
        <div class="dp84-ruled-row">🌅 सूर्योदय: ${p.sunrise || ''} &nbsp;|&nbsp; 🌇 सूर्यास्त: ${p.sunset || ''}</div>
        <div class="dp84-ruled-row">✨ अभिजित मुहूर्त: ${p.abhijit || ''} &nbsp;•&nbsp; नक्षत्र: ${p.nak || ''}</div>
        <div class="dp84-ruled-row">⚠️ राहुकाल: ${p.rahu || ''} &nbsp;|&nbsp; 🙏 ${p.puja ? p.puja.deity : ''}</div>
      </div>
    `;
  }


  // ===== LIVE HINDI / ENGLISH BILINGUAL ENGINE (v8.4.0) =====
  const TITHI_EN = {
    'प्रतिपदा':'Pratipada','द्वितीया':'Dwitiya','तृतीया':'Tritiya','चतुर्थी':'Chaturthi','पंचमी':'Panchami',
    'षष्ठी':'Shashthi','सप्तमी':'Saptami','अष्टमी':'Ashtami','नवमी':'Navami','दशमी':'Dashami',
    'एकादशी':'Ekadashi','द्वादशी':'Dwadashi','त्रयोदशी':'Trayodashi','चतुर्दशी':'Chaturdashi',
    'पूर्णिमा':'Purnima','अमावस्या':'Amavasya'
  };
  const HI_MONTHS = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
  const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const HI_DAYS = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
  const EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MAAS_HI = ['पौष','माघ','फाल्गुन','चैत्र','वैशाख','ज्येष्ठ','आषाढ़','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष'];
  const MAAS_EN = ['Pausha','Magha','Phalguna','Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashwin','Kartik','Margashirsha'];
  const MAAS_PAIR_HI = ['पौष – माघ मास','माघ – फाल्गुन मास','फाल्गुन – चैत्र मास','चैत्र – वैशाख मास','वैशाख – ज्येष्ठ मास','ज्येष्ठ – आषाढ़ मास','आषाढ़ – श्रावण मास','श्रावण – भाद्रपद मास','भाद्रपद – आश्विन मास','आश्विन – कार्तिक मास','कार्तिक – मार्गशीर्ष मास','मार्गशीर्ष – पौष मास'];
  const MAAS_PAIR_EN = ['Pausha – Magha','Magha – Phalguna','Phalguna – Chaitra','Chaitra – Vaishakha','Vaishakha – Jyeshtha','Jyeshtha – Ashadha','Ashadha – Shravana','Shravana – Bhadrapada','Bhadrapada – Ashwin','Ashwin – Kartik','Kartik – Margashirsha','Margashirsha – Pausha'];

  const SM_EN_NAMES = {
    hanuman:['Hanuman Garhi Temple','Hanuman Ji'], shiva:['Kashi Vishwanath Mahadev','Mahadev'],
    ram:['Shri Ram Darbar, Ayodhya','Ram Darbar'], krishna:['Radha Krishna Vrindavan','Shri Krishna'],
    ganesh:['Siddhivinayak Ganesh','Ganesh Ji'], durga:['Maa Durga Shaktipeeth','Maa Durga'],
    lakshmi:['Maa Mahalakshmi Darbar','Maa Lakshmi'], vishnu:['Shri Vishnu / Saraswati','Shri Vishnu'],
    surya:['Surya Dev Temple','Surya Dev'], bhairav:['Kaal Bhairav Temple','Kaal Bhairav'],
    khatu:['Khatu Shyam Ji Darbar','Khatu Shyam']
  };
  const SM_HI_NAMES = {
    hanuman:['श्री हनुमान गढ़ी मंदिर','श्री हनुमान जी'], shiva:['श्री महादेव काशी दरबार','महादेव'],
    ram:['श्री राम दरबार, अयोध्या','श्री राम दरबार'], krishna:['श्री राधा कृष्ण वृंदावन','श्री कृष्णा'],
    ganesh:['श्री सिद्धिविनायक गणेश','श्री गणेश जी'], durga:['माँ दुर्गा शक्तिपीठ','माँ दुर्गा'],
    lakshmi:['माँ महालक्ष्मी दरबार','माँ लक्ष्मी'], vishnu:['श्री विष्णु / माँ सरस्वती','श्री विष्णु'],
    surya:['श्री सूर्य देव मंदिर','सूर्य देव'], bhairav:['श्री काल भैरव मंदिर','काल भैरव'],
    khatu:['श्री खाटू श्याम जी दरबार','खाटू श्याम जी']
  };

  function getCurLang(){
    if (window.__mjLangV84) return window.__mjLangV84;
    try {
      const saved = localStorage.getItem('mj_lang_v84') || localStorage.getItem('mj_lang');
      if (saved === 'en' || saved === 'hi') return saved;
    } catch(_){}
    return (document.documentElement && document.documentElement.lang === 'en') ? 'en' : 'hi';
  }

  function translateTithiToEn(tStr){
    let out = String(tStr || '');
    Object.entries(TITHI_EN).forEach(([hi, en]) => { out = out.replace(hi, en); });
    return out;
  }

  window.mjApplyLangV84 = function(lang){
    const L = (lang === 'en') ? 'en' : 'hi';
    window.__mjLangV84 = L;
    try { localStorage.setItem('mj_lang_v84', L); } catch(_){}
    const isEn = (L === 'en');

    // 1. DrikPanchang Calendar Labels & Hero Banner
    const topTitle = document.querySelector('#dpCalendarRoot .dp81-topbar div div');
    if (topTitle) topTitle.textContent = isEn ? 'Hindu Calendar' : 'हिंदू कैलेंडर • दृक् पंचांग';

    const srchInp = document.getElementById('dpVillageSearchV80');
    if (srchInp) srchInp.placeholder = isEn
      ? '🔍 Search any Village, Town, PIN or City (e.g., Khurja, Ayodhya...)'
      : '🔍 अपना गाँव, कस्बा, पिनकोड या शहर लिखें (जैसे: खुर्जा, अयोध्या...)';

    const actBtns = document.querySelectorAll('#dpCalendarRoot .dp81-act-btn span:last-child');
    const actLabels = isEn
      ? ['Panchang Card','Muhurta','Purnimanta','Date','Today','Location']
      : ['पंचांग कार्ड','शुभ मुहूर्त','पूर्णिमांत','तारीख चुनें','आज','गाँव/शहर'];
    actBtns.forEach((sp, idx) => { if (actLabels[idx]) sp.textContent = actLabels[idx]; });

    const ribBtns = document.querySelectorAll('#dpCalendarRoot .dp81-rib-btn');
    if (ribBtns[0]) ribBtns[0].textContent = isEn ? '◀ Prev Month' : '◀ पिछला माह';
    if (ribBtns[1]) ribBtns[1].textContent = isEn ? 'Next Month ▶' : 'अगला माह ▶';

    const whDivs = document.querySelectorAll('#dpCalendarRoot .dp81-week-head > div');
    const whEn = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const whHi = ['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'];
    whDivs.forEach((d, idx) => {
      if (whEn[idx]) d.innerHTML = isEn ? whEn[idx] : `${whHi[idx]}<br><span>${whEn[idx]}</span>`;
    });

    const detHdr = document.querySelector('#dpCalendarRoot .dp81-details-header');
    if (detHdr) detHdr.textContent = isEn
      ? '🕉️ Complete Daily Panchang, Puja Vidhi, Muhurta & Hora'
      : '🕉️ चयनित दिन का संपूर्ण पंचांग, पूजा विधि, मुहूर्त व होरा';

    if (typeof window.__dpGetStateV80 === 'function') {
      const st = window.__dpGetStateV80();
      const p = st.panchang;
      const y = st.year, m = st.month, selDay = st.day;
      const selDate = new Date(y, m, selDay);
      const tn = getTithiNum(p.tithi);
      const pad2 = n => (n < 10 ? '0' + n : '' + n);
      const vikram = m < 3 ? (y + 56) : (y + 57);
      const shaka = m < 3 ? (y - 79) : (y - 78);

      const maasEl = document.getElementById('dpHinduMaasLine');
      if (maasEl) maasEl.textContent = isEn ? `${pad2(tn)}, ${MAAS_EN[m]}` : `${pad2(tn)}, ${MAAS_HI[m]} (${MAAS_EN[m]})`;
      const ptEl = document.getElementById('dp81PakshaTithi');
      if (ptEl) {
        const pk = String(p.paksha || '').includes('कृष्ण') ? (isEn ? 'Krishna' : 'कृष्ण पक्ष') : (isEn ? 'Shukla' : 'शुक्ल पक्ष');
        ptEl.textContent = isEn ? `${pk}, ${translateTithiToEn(p.tithi)}` : `${pk}, ${p.tithi || ''}`;
      }
      const svEl = document.getElementById('dpSamvatSub');
      if (svEl) svEl.textContent = isEn ? `${vikram} Vikrama Samvata • Shaka ${shaka}` : `${vikram} विक्रम संवत् • शक ${shaka}`;
      const mh = document.getElementById('dpMonthHeading');
      if (mh) mh.textContent = isEn ? `${EN_MONTHS[m]} ${y}` : `${HI_MONTHS[m]} • ${EN_MONTHS[m]} ${y}`;
      const wd = document.getElementById('dp81WeekdayName');
      if (wd) wd.textContent = isEn ? EN_DAYS[selDate.getDay()] : `${HI_DAYS[selDate.getDay()]} • ${EN_DAYS[selDate.getDay()]}`;
      const rib = document.getElementById('dp81RibbonMaas');
      if (rib) rib.textContent = isEn ? `${MAAS_PAIR_EN[m]} • ${EN_MONTHS[m]} ${y}` : `${MAAS_PAIR_HI[m]} • ${EN_MONTHS[m]} ${y}`;
      const fb = document.getElementById('dp81FestBannerTitle');
      if (fb) fb.textContent = isEn ? `${y} ${EN_MONTHS[m]} Month Festivals` : `${y} ${HI_MONTHS[m]} • ${EN_MONTHS[m]} व्रत व त्योहार`;

      const kStrip = document.getElementById('dp84KalashStrip');
      if (kStrip) {
        const rows = kStrip.querySelectorAll('.dp84-ruled-row');
        if (rows[0]) rows[0].innerHTML = isEn
          ? `🌅 Sunrise: ${p.sunrise || ''} &nbsp;|&nbsp; 🌇 Sunset: ${p.sunset || ''}`
          : `🌅 सूर्योदय: ${p.sunrise || ''} &nbsp;|&nbsp; 🌇 सूर्यास्त: ${p.sunset || ''}`;
        if (rows[1]) rows[1].innerHTML = isEn
          ? `✨ Abhijit Muhurta: ${p.abhijit || ''} &nbsp;•&nbsp; Nakshatra: ${p.nak || ''}`
          : `✨ अभिजित मुहूर्त: ${p.abhijit || ''} &nbsp;•&nbsp; नक्षत्र: ${p.nak || ''}`;
        if (rows[2]) rows[2].innerHTML = isEn
          ? `⚠️ Rahu Kaal: ${p.rahu || ''} &nbsp;|&nbsp; 🙏 ${p.puja ? p.puja.deity : ''}`
          : `⚠️ राहुकाल: ${p.rahu || ''} &nbsp;|&nbsp; 🙏 ${p.puja ? p.puja.deity : ''}`;
      }
    }

    // 2. Sri Mandir Immersive Darbar Labels
    document.querySelectorAll('#smDeityStrip .sm-dev-chip').forEach(btn => {
      const k = btn.dataset.key;
      const sp = btn.querySelector('span:last-child');
      if (!sp) return;
      if (!k) sp.textContent = isEn ? 'Daily Darshan' : 'दैनिक दिव्य दर्शन';
      else {
        const pair = isEn ? SM_EN_NAMES[k] : SM_HI_NAMES[k];
        if (pair) sp.textContent = pair[1];
      }
    });
    const activeChip = document.querySelector('#smDeityStrip .sm-dev-chip.active');
    if (activeChip && activeChip.dataset.key) {
      const pair = isEn ? SM_EN_NAMES[activeChip.dataset.key] : SM_HI_NAMES[activeChip.dataset.key];
      const titleEl = document.getElementById('smActiveTitle');
      if (titleEl && pair) titleEl.textContent = pair[0];
    }
    const dragHint = document.querySelector('#smDraggableThali .sm-drag-hint');
    if (dragHint) dragHint.textContent = isEn ? '✋ Drag Thali to Perform Aarti' : '✋ हाथ से घुमाकर आरती करें';
    const sideLbls = document.querySelectorAll('#smDarbarStage .sm-side-lbl');
    if (sideLbls[0]) sideLbls[0].textContent = isEn ? 'Aarti' : 'आरती';
    if (sideLbls[1]) sideLbls[1].textContent = isEn ? 'Panchang' : 'पंचांग';
    if (sideLbls[2]) sideLbls[2].textContent = isEn ? 'Bhajan' : 'भजन';
    const oilTag = document.querySelector('#smDarbarStage .sm-oil-tag');
    if (oilTag) oilTag.textContent = isEn ? 'Offerings' : 'तेल / चढ़ावा';

    // 3. Slide-Out Side Drawer Labels
    const drwHome = document.querySelector('#mjSacredDrawer .mj-drw-home span:last-child');
    if (drwHome) drwHome.textContent = isEn ? 'Home' : 'Home • मुख्य पृष्ठ';
    const drwPill = document.querySelector('#mjSacredDrawer .mj-drw-pill');
    if (drwPill) drwPill.textContent = isEn ? '📍 Select Village / City' : '📍 अपना गाँव/शहर चुनें';
    const drwCats = document.querySelectorAll('#mjSacredDrawer .mj-drw-cat');
    const catEn = ['AI Scan & Jyotisha','Panchangam & Muhurta','Divya Mandir & Bhakti','Utilities & Gen-Z'];
    const catHi = ['AI स्कैन व ज्योतिष (Scan & Jyotisha)','पंचांग व मुहूर्त (Panchangam & Muhurta)','दिव्य मंदिर व तीर्थ (Mandir & Bhakti)','Gen-Z, वास्तु व अन्य (Utilities)'];
    drwCats.forEach((c, i) => { if (catEn[i]) c.textContent = isEn ? catEn[i] : catHi[i]; });
  };

  // Hook #langHiBtn & #langEnBtn clicks immediately
  function bindLangButtons(){
    const hiBtn = document.getElementById('langHiBtn');
    const enBtn = document.getElementById('langEnBtn');
    if (hiBtn && hiBtn.dataset.v84Lang !== '1') {
      hiBtn.dataset.v84Lang = '1';
      hiBtn.addEventListener('click', () => setTimeout(() => window.mjApplyLangV84('hi'), 40));
    }
    if (enBtn && enBtn.dataset.v84Lang !== '1') {
      enBtn.dataset.v84Lang = '1';
      enBtn.addEventListener('click', () => setTimeout(() => window.mjApplyLangV84('en'), 40));
    }
  }

  // Re-apply language after every calendar render too
  const prevUpgrade = upgradeGridWithExactSvgs;
  upgradeGridWithExactSvgs = function(){
    prevUpgrade();
    try { window.mjApplyLangV84(getCurLang()); } catch(_){}
  };

  bindLangButtons();
  setTimeout(() => { bindLangButtons(); window.mjApplyLangV84(getCurLang()); }, 650);

  const prevEnh = window.__dpUltraEnhance;
  window.__dpUltraEnhance = function(){
    if (typeof prevEnh === 'function') { try { prevEnh(); } catch(_){} }
    try { upgradeGridWithExactSvgs(); } catch(_){}
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(upgradeGridWithExactSvgs, 500));
  else setTimeout(upgradeGridWithExactSvgs, 500);
})();
;
// --- UI MODULE 16 (id="mjEyeComfortV85Script") ---
// ==================== MAHAJYOTISH v8.5.0: STICKY CALENDAR HEADER + REAL DEITY IMAGES IN CELLS ====================
(function(){
  if (window.__mjEyeComfortV85Loaded) return;
  window.__mjEyeComfortV85Loaded = true;

  // 1. Wrap topbar + action-strip + hero in a single sticky pack (exact 57015.png scroll!)
  function setupStickyCalendarHeader(){
    const root = document.getElementById('dpCalendarRoot');
    if (!root || document.getElementById('dp81StickyPack')) return;
    const tb = root.querySelector('.dp81-topbar');
    const act = root.querySelector('.dp81-action-strip');
    const hero = root.querySelector('.dp81-hero');
    if (tb && act && hero) {
      const pack = document.createElement('div');
      pack.id = 'dp81StickyPack';
      pack.className = 'dp81-sticky-pack';
      root.insertBefore(pack, tb);
      pack.appendChild(tb);
      pack.appendChild(act);
      pack.appendChild(hero);
    }
  }

  // 2. Map Dev/Devi puja days to REAL Deity Portraits (NO elephant, NO trishul!)
  function pickRealDeityImgForDay(vratStr, tStr, dow){
    const txt = (vratStr || '') + ' ' + (tStr || '');
    if (/गणेश|चतुर्थी/.test(txt)) return { img: './assets/img/art_15.webp?v=150', alt: 'श्री गणेश जी' };
    if (/महाशिवरात्रि|शिवरात्रि/.test(txt)) return { img: './assets/img/art_12.webp?v=150', alt: 'भगवान शिव' };
    if (/हनुमान/.test(txt)) return { img: './assets/img/art_11.webp?v=150', alt: 'श्री हनुमान जी' };
    if (/राम|दशहरा|सूर्य|संक्रांति/.test(txt)) return { img: './assets/img/art_10.webp?v=150', alt: 'श्री राम / सूर्य देव' };
    if (/कृष्ण|जन्माष्टमी|राधा|गोवर्धन|श्याम/.test(txt)) return { img: './assets/img/art_13.webp?v=150', alt: 'श्री कृष्ण' };
    if (/दुर्गा|नवरात्रि|माता|अष्टमी|नवमी|काली/.test(txt)) return { img: './assets/img/art_14.webp?v=150', alt: 'माँ दुर्गा' };
    if (/दीपावली|दिवाली|धनतेरस|लक्ष्मी|शरद पूर्णिमा/.test(txt)) return { img: './assets/img/art_16.webp?v=150', alt: 'माँ लक्ष्मी' };
    if (/सरस्वती|बसंत|विष्णु|सत्यनारायण/.test(txt)) return { img: './assets/img/art_17.webp?v=150', alt: 'माँ सरस्वती / श्री विष्णु' };
    return null;
  }

  function enhanceCellsWithRealDeityImages(){
    setupStickyCalendarHeader();
    if (typeof window.__dpGetStateV80 !== 'function') return;
    const st = window.__dpGetStateV80();
    const y = st.year, m = st.month;
    const grid = document.getElementById('dpMonthGrid');
    if (!grid) return;

    grid.querySelectorAll('button.dp81-cell:not(.dp81-muted)').forEach(btn => {
      const mDay = (btn.getAttribute('onclick') || '').match(/dpSelectDay\(\d+,\s*\d+,\s*(\d+)\)/);
      if (!mDay) return;
      const d = Number(mDay[1]);
      const dpDay = st.calcDay(y, m, d);
      const tStr = String(dpDay.tithi || '');
      const vratStr = String(dpDay.vrat || '');

      // Keep Shivling SVG on Pradosh (त्रयोदशी), Shankh on Ekadashi, Moons on Amavasya/Purnima;
      // On Chaturthi (Ganesh) and ALL Dev/Devi Puja festivals, place the REAL circular deity photo!
      const isPradoshOnly = tStr.includes('त्रयोदशी') && !/शिवरात्रि/.test(vratStr);
      const isEkadashiOnly = tStr.includes('एकादशी') && !/कृष्ण|राम|हनुमान|दुर्गा|लक्ष्मी/.test(vratStr);
      if (isPradoshOnly || isEkadashiOnly) return;

      const deity = pickRealDeityImgForDay(vratStr, tStr, new Date(y, m, d).getDay());
      if (deity) {
        // Remove any old bottom-left SVG (e.g., crude Ganesh icon) and insert REAL Ganesh / Dev-Devi photo!
        const oldBl = btn.querySelector('.dp84-ico-bl');
        if (oldBl) oldBl.remove();
        if (!btn.querySelector('.dp85-dev-mini')) {
          const im = document.createElement('img');
          im.src = deity.img;
          im.alt = deity.alt;
          im.title = deity.alt;
          im.className = 'dp85-dev-mini';
          btn.appendChild(im);
        }
      }
    });
  }

  const prevEnh = window.__dpUltraEnhance;
  window.__dpUltraEnhance = function(){
    if (typeof prevEnh === 'function') { try { prevEnh(); } catch(_){} }
    try { enhanceCellsWithRealDeityImages(); } catch(_){}
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(enhanceCellsWithRealDeityImages, 600));
  else setTimeout(enhanceCellsWithRealDeityImages, 600);
})();
;
// --- UI MODULE 17 (id="mjCleanYellowV86Script") ---
// ==================== MAHAJYOTISH v8.6.0: FULL-PAGE SACRED PATH READER & CLEAN MANDIR ====================
(function(){
  if (window.__mjCleanYellowV86Loaded) return;
  window.__mjCleanYellowV86Loaded = true;

  let mprFontSize = 18;
  let mprCurKind = 'chalisa';
  let mprCurDeityId = null;

  const KIND_LABELS = {
    chalisa: '📜 संपूर्ण चालीसा',
    aarti: '🪔 संपूर्ण आरती',
    bhajans: '🎶 भक्ति भजन',
    mantras: '🕉️ सिद्ध मंत्र व जाप',
    puran: '📖 पौराणिक कथा व महिमा'
  };

  function getActiveDeityObj() {
    // Sync from Sri Mandir Darbar or Divya Mandir grid
    const smName = (document.getElementById('smTopDeityTitle')?.textContent || document.getElementById('dmShrineName')?.textContent || '').trim();
    const smImg = document.getElementById('smMainMurti')?.getAttribute('src') || document.getElementById('dmShrineImg')?.getAttribute('src') || './assets/img/art_10.webp?v=150';

    // Try matching deity in window.DM_DATA if exposed, or via DOM fallback
    if (window.DM_DATA && Array.isArray(window.DM_DATA.deities)) {
      if (mprCurDeityId) {
        const byId = window.DM_DATA.deities.find(d => d.id === mprCurDeityId);
        if (byId) return byId;
      }
      if (smName) {
        const byName = window.DM_DATA.deities.find(d => smName.includes(d.name) || d.name.includes(smName));
        if (byName) return byName;
      }
      return window.DM_DATA.deities[0];
    }
    return { id: mprCurDeityId || 'ram', name: smName || 'श्री राम दरबार', img: smImg };
  }

  function renderFullPathContent(kind) {
    mprCurKind = kind || 'chalisa';
    document.querySelectorAll('#mprTabs .mpr-tab').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-kind') === mprCurKind);
    });

    // Call underlying dmSwitchShrineSub so #dmShrineContentBox gets populated with the authentic text
    if (typeof window.__origDmSwitchShrineSubV86 === 'function') {
      try { window.__origDmSwitchShrineSubV86(mprCurKind); } catch(_) {}
    }

    const dObj = getActiveDeityObj();
    const dName = (document.getElementById('dmShrineName')?.textContent || dObj.name || 'श्री देव दरबार').trim();
    const dImg = document.getElementById('dmShrineImg')?.getAttribute('src') || dObj.img || './assets/img/art_10.webp?v=150';

    const imgEl = document.getElementById('mprDeityImg');
    const titleEl = document.getElementById('mprTitle');
    const headEl = document.getElementById('mprHeading');
    const contentEl = document.getElementById('mprContent');

    if (imgEl) imgEl.src = dImg;
    if (titleEl) titleEl.textContent = dName + ' — ' + (KIND_LABELS[mprCurKind] || 'पाठ').replace(/^[^\s]+\s/, '');
    if (headEl) headEl.textContent = dName + ' • ' + (KIND_LABELS[mprCurKind] || 'संपूर्ण पाठ');

    const srcBox = document.getElementById('dmShrineContentBox');
    if (contentEl && srcBox) {
      // Extract clean readable text/structure from srcBox without dark/invisible classes
      const clone = srcBox.cloneNode(true);
      // Remove duplicate top header bar inside srcBox
      const firstHeader = clone.querySelector('.border-b');
      if (firstHeader) firstHeader.remove();
      // Strip all tailwind text-amber-50 / text-white / bg-black classes so our crisp #140B04 black text applies 100%
      clone.querySelectorAll('*').forEach(el => {
        el.removeAttribute('style');
        if (el.tagName === 'BUTTON') {
          el.className = 'mpr-act-btn primary';
          el.style.marginTop = '6px';
        } else {
          el.className = '';
        }
      });
      contentEl.innerHTML = clone.innerHTML || '<p>कृपया ऊपर से अपने आराध्य देव चुनें।</p>';
      contentEl.style.fontSize = mprFontSize + 'px';
    }
    const sc = document.getElementById('mprScrollBody');
    if (sc) sc.scrollTop = 0;
  }

  window.mjOpenFullPathReader = function(kind, deityId) {
    if (deityId) mprCurDeityId = deityId;
    // Ensure underlying curDeity is synced if opened from Sri Mandir top strip
    if (!document.getElementById('dmShrineName')?.textContent && typeof window.dmOpenDeity === 'function') {
      try { window.__mjSuppressReaderAutoOpen = true; window.dmOpenDeity(mprCurDeityId || 'ram'); } finally { window.__mjSuppressReaderAutoOpen = false; }
    }
    renderFullPathContent(kind || 'chalisa');
    const modal = document.getElementById('mjPathReaderModal');
    if (modal) modal.classList.add('open');
  };

  window.mjSwitchFullPathTab = function(kind) {
    renderFullPathContent(kind);
  };

  window.mjCloseFullPathReader = function() {
    window.mjStopFullPathAudio();
    const modal = document.getElementById('mjPathReaderModal');
    if (modal) modal.classList.remove('open');
  };

  window.mjPathFontDelta = function(delta) {
    mprFontSize = Math.max(14, Math.min(28, mprFontSize + delta));
    const contentEl = document.getElementById('mprContent');
    if (contentEl) contentEl.style.fontSize = mprFontSize + 'px';
  };

  window.mjPlayFullPathAudio = function() {
    if (mprCurKind === 'chalisa' || mprCurKind === 'aarti' || mprCurKind === 'bhajans') {
      if (typeof window.dmPlayShrineMusicalAudio === 'function') {
        window.dmPlayShrineMusicalAudio(mprCurKind);
        return;
      }
    }
    // Fallback TTS for Mantra / Puran
    const txt = (document.getElementById('mprContent')?.innerText || '').trim();
    if (txt && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt.slice(0, 1800));
        u.lang = 'hi-IN';
        u.rate = 0.88;
        window.speechSynthesis.speak(u);
      } catch(_) {}
    }
  };

  window.mjStopFullPathAudio = function() {
    if (typeof window.dmStopAllAudio === 'function') {
      try { window.dmStopAllAudio(); } catch(_) {}
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch(_) {}
    }
  };

  window.mjCopyFullPathText = function() {
    const title = document.getElementById('mprHeading')?.textContent || '';
    const txt = (document.getElementById('mprContent')?.innerText || '').trim();
    const full = title + '\n\n' + txt + '\n\n— MAHAJYOTISH';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(() => {
        if (typeof window.showToast === 'function') window.showToast('✅ संपूर्ण पाठ कॉपी हो गया!');
      }).catch(() => {});
    }
  };

  // Mount the 5-Button Sacred Path Bar right below Sri Mandir Darbar (#smDarbarStage)
  function mountMandirPathBar() {
    const shell = document.getElementById('smMandirShell');
    const stage = document.getElementById('smDarbarStage');
    if (!shell || !stage || document.getElementById('mjSmPathBar')) return;
    const bar = document.createElement('div');
    bar.id = 'mjSmPathBar';
    bar.innerHTML =
      '<button type="button" onclick="window.mjOpenFullPathReader(\'chalisa\')"><span class="ico">📜</span><span>चालीसा</span></button>' +
      '<button type="button" onclick="window.mjOpenFullPathReader(\'aarti\')"><span class="ico">🪔</span><span>आरती</span></button>' +
      '<button type="button" onclick="window.mjOpenFullPathReader(\'bhajans\')"><span class="ico">🎶</span><span>भजन</span></button>' +
      '<button type="button" onclick="window.mjOpenFullPathReader(\'mantras\')"><span class="ico">🕉️</span><span>मंत्र</span></button>' +
      '<button type="button" onclick="window.mjOpenFullPathReader(\'puran\')"><span class="ico">📖</span><span>पुराण</span></button>';
    stage.insertAdjacentElement('afterend', bar);
  }

  // Intercept dmSwitchShrineSub so clicking Chalisa/Aarti/Bhajan/Mantra/Puran inside #dmShrineWrap
  // ALSO opens the clean Full-Page Reader instead of a tiny squeezed box!
  function hookMandirTabs() {
    mountMandirPathBar();
    if (typeof window.dmSwitchShrineSub === 'function' && !window.__origDmSwitchShrineSubV86) {
      window.__origDmSwitchShrineSubV86 = window.dmSwitchShrineSub;
      window.dmSwitchShrineSub = function(sub) {
        window.__origDmSwitchShrineSubV86(sub);
        // Only auto-open full-page reader when user explicitly clicks a tab (not on initial deity open)
        if (!window.__mjSuppressReaderAutoOpen && window.__mjUserClickedSubTab) {
          window.__mjUserClickedSubTab = false;
          window.mjOpenFullPathReader(sub);
        }
      };
    }
    // Tag explicit user clicks on .dm-sub-tab buttons
    document.querySelectorAll('.dm-sub-tab').forEach(btn => {
      if (btn.dataset.v86Hooked) return;
      btn.dataset.v86Hooked = '1';
      btn.addEventListener('click', () => { window.__mjUserClickedSubTab = true; }, true);
    });
  }

  // Hook into Hardware/Top Back button (mjStepBack) so Back closes the Full-Page Reader first
  const prevStepBack = window.mjStepBack;
  if (typeof prevStepBack === 'function') {
    window.mjStepBack = function() {
      const modal = document.getElementById('mjPathReaderModal');
      if (modal && modal.classList.contains('open')) {
        window.mjCloseFullPathReader();
        return;
      }
      return prevStepBack.apply(this, arguments);
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(hookMandirTabs, 700));
  } else {
    setTimeout(hookMandirTabs, 700);
  }
  setTimeout(hookMandirTabs, 1600);
})();
;
// --- UI MODULE 18 (id="mjV87ScrollUnlockScript") ---
// ==================== MAHAJYOTISH v8.7.0: PERMANENT SCROLL UNLOCK + INSTANT SW UPDATE ====================
(function(){
  if (window.__mjV87ScrollUnlockLoaded) return;
  window.__mjV87ScrollUnlockLoaded = true;

  function unlockBodyScroll() {
    if (document.body) {
      document.body.classList.remove('dm-shrine-locked', 'overflow-hidden');
      document.body.style.overflowY = 'auto';
      document.body.style.height = 'auto';
    }
    if (document.documentElement) {
      document.documentElement.style.overflowY = 'auto';
      document.documentElement.style.height = 'auto';
    }
  }

  unlockBodyScroll();
  document.addEventListener('DOMContentLoaded', unlockBodyScroll);
  document.addEventListener('click', () => setTimeout(unlockBodyScroll, 60), true);
  // v9.1.0: Removed polling interval; CSS + click/DOMContentLoaded handle unlock cleanly

  // v16.10.0: Smart APK/PWA Live Update Banner (checks version.json + Service Worker without jarring auto-refresh)
  window.MJ_APP_VERSION = '16.10.0';
  var _mjUpdateShown = false;
  var _mjUpdateDismissed = false;

  function showMjUpdateBanner(newVerLabel) {
    if (_mjUpdateShown || _mjUpdateDismissed) return;
    _mjUpdateShown = true;
    var existing = document.getElementById('mjUpdateBanner');
    if (existing) existing.remove();
    var bar = document.createElement('div');
    bar.id = 'mjUpdateBanner';
    bar.className = 'mj-update-banner';
    var verTxt = newVerLabel ? (' (' + newVerLabel + ')') : '';
    bar.innerHTML =
      '<button type="button" class="mj-ub-action" id="mjUbRefreshBtn">' +
        '<span>✨ नया अपडेट उपलब्ध है' + verTxt + ' — टैप करके रिफ्रेश करें</span>' +
      '</button>' +
      '<button type="button" class="mj-ub-close" id="mjUbCloseBtn" aria-label="बंद करें">✕</button>';
    document.body.appendChild(bar);
    var refBtn = document.getElementById('mjUbRefreshBtn');
    if (refBtn) {
      refBtn.onclick = function () {
        refBtn.disabled = true;
        refBtn.innerHTML = '<span>🔄 नया वर्ज़न लोड हो रहा है...</span>';
        var clearP = (window.caches && caches.keys)
          ? caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).catch(function () {})
          : Promise.resolve();
        var swP = ('serviceWorker' in navigator)
          ? navigator.serviceWorker.getRegistrations().then(function (regs) {
              return Promise.all(regs.map(function (r) {
                try { if (r.waiting) r.waiting.postMessage({ type: 'SKIP_WAITING' }); } catch (_) {}
                return r.update().catch(function () {});
              }));
            }).catch(function () {})
          : Promise.resolve();
        Promise.all([clearP, swP]).finally(function () {
          try {
            var u = new URL(window.location.href);
            u.searchParams.set('_mjv', String(Date.now()));
            window.location.replace(u.toString());
          } catch (_) {
            window.location.reload();
          }
        });
      };
    }
    var clsBtn = document.getElementById('mjUbCloseBtn');
    if (clsBtn) {
      clsBtn.onclick = function () {
        _mjUpdateDismissed = true;
        bar.remove();
      };
    }
  }

  function checkMjRemoteUpdate() {
    if (_mjUpdateShown || _mjUpdateDismissed) return;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (r) {
          try {
            if (r.waiting) showMjUpdateBanner('');
            r.update().catch(function () {});
          } catch (_) {}
        });
      }).catch(function () {});
    }
    if (window.fetch && /^https?:/i.test(window.location.protocol)) {
      fetch('./version.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (d && d.version && String(d.version) !== String(window.MJ_APP_VERSION)) {
            showMjUpdateBanner(d.badge || ('v' + d.version));
          }
        })
        .catch(function () {});
    }
  }

  if ('serviceWorker' in navigator) {
    var _hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (_hadCtrl) showMjUpdateBanner('');
    });
  }
  setTimeout(checkMjRemoteUpdate, 1800);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') setTimeout(checkMjRemoteUpdate, 600);
  });
})();
;
// --- UI MODULE 19 (id="mjV89OverflowRedCornerBackScript") ---
// ==================== MAHAJYOTISH v8.9.0: RED-CORNER POPUP + TRUE STEP-BY-STEP BACK ====================
(function(){
  if (window.__mjV89Loaded) return;
  window.__mjV89Loaded = true;

  // ---------- 1. RED-CORNER FESTIVAL / VRAT POPUP ----------
  const MONTHS_HI_V89 = ['जनवरी','फरवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];

  function describeRedCornerReason(dp) {
    const parts = [];
    if (dp.vrat && String(dp.vrat).trim()) parts.push(String(dp.vrat).trim());
    const t = String(dp.tithi || '');
    if (!parts.length) {
      if (t.includes('एकादशी')) parts.push('एकादशी व्रत — भगवान श्री हरि विष्णु की विशेष आराधना');
      else if (t.includes('त्रयोदशी')) parts.push('प्रदोष व्रत — भगवान शिव व माता पार्वती की विशेष पूजा');
      else if (t.includes('चतुर्थी')) parts.push('संकष्टी / विनायक चतुर्थी — श्री गणेश जी की विशेष पूजा');
      else if (t.includes('अमावस्या')) parts.push('अमावस्या — पितृ तर्पण, स्नान व दान का विशेष दिन');
      else if (t.includes('पूर्णिमा')) parts.push('पूर्णिमा — सत्यनारायण कथा, चंद्र दर्शन व दान का महापर्व');
      else if (t.includes('अष्टमी')) parts.push('मासिक दुर्गाष्टमी / कालाष्टमी — शक्ति व भैरव उपासना');
      else if (t.includes('चतुर्दशी')) parts.push('मासिक शिवरात्रि — महादेव रुद्राभिषेक का शुभ दिन');
      else parts.push(t + ' • विशेष पर्व / व्रत तिथि');
    }
    return parts.join(' • ');
  }

  window.mjOpenRedCornerPopup = function(y, m, d) {
    if (typeof window.__dpGetStateV80 !== 'function') return;
    const st = window.__dpGetStateV80();
    const dp = st.calcDay(y, m, d);
    if (!dp) return;

    const imgEl = document.getElementById('dprcImg');
    const dateEl = document.getElementById('dprcDate');
    const tithiEl = document.getElementById('dprcTithi');
    const deityEl = document.getElementById('dprcDeity');
    const festEl = document.getElementById('dprcFestName');
    const mantraEl = document.getElementById('dprcMantra');
    const bhogEl = document.getElementById('dprcBhog');
    const abhEl = document.getElementById('dprcAbhijit');
    const rahuEl = document.getElementById('dprcRahu');
    const vidhiEl = document.getElementById('dprcVidhi');

    if (imgEl && dp.puja && dp.puja.img) imgEl.src = dp.puja.img;
    if (dateEl) dateEl.textContent = `${dp.dNum} ${MONTHS_HI_V89[dp.m] || ''} ${dp.y}, ${dp.varName || ''}`;
    if (tithiEl) tithiEl.textContent = `${dp.hinduMonth || ''} मास • ${dp.paksha || ''} ${dp.tithi || ''}`;
    if (deityEl) deityEl.textContent = `🙏 आराध्य देव: ${(dp.puja && dp.puja.deity) || 'श्री देव'}`;
    if (festEl) festEl.textContent = describeRedCornerReason(dp);
    if (mantraEl) mantraEl.textContent = (dp.puja && dp.puja.mantra) || 'ॐ नमो भगवते वासुदेवाय';
    if (bhogEl) bhogEl.textContent = (dp.puja && dp.puja.bhog) || 'फल, पुष्प व मिष्ठान्न';
    if (abhEl) abhEl.textContent = dp.abhijit || '—';
    if (rahuEl) rahuEl.textContent = dp.rahu || '—';
    if (vidhiEl) vidhiEl.innerHTML = `<b style="color:#8B1E14;">🪔 पूजा विधि:</b> ${(dp.puja && dp.puja.vidhi) || 'प्रातः स्नान कर दीपक जलाएँ और आराध्य देव का ध्यान करें।'}`;

    const bd = document.getElementById('dpRedCornerBackdrop');
    if (bd) {
      bd.classList.add('open');
      try { window.history.pushState({ mjOverlay: 'redCorner' }, '', location.hash || '#panchang'); } catch(_) {}
    }
  };

  window.mjCloseRedCornerPopup = function() {
    const bd = document.getElementById('dpRedCornerBackdrop');
    if (bd) bd.classList.remove('open');
  };

  window.mjGoToFullPanchangFromPopup = function() {
    window.mjCloseRedCornerPopup();
    const sheet = document.getElementById('dpDailySheet');
    if (sheet) sheet.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Delegate clicks on ANY red-corner calendar cell (.dp81-cell.dp81-has-tri)
  document.addEventListener('click', function(ev) {
    const cell = ev.target && ev.target.closest && ev.target.closest('#dpMonthGrid button.dp81-cell.dp81-has-tri:not(.dp81-muted)');
    if (!cell) return;
    const oc = cell.getAttribute('onclick') || '';
    const m = oc.match(/dpSelectDay\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (m) {
      const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
      setTimeout(() => window.mjOpenRedCornerPopup(y, mo, d), 40);
    }
  }, false);

  // ---------- 2. TRUE STEP-BY-STEP BACK NAVIGATION STACK ----------
  window.__mjStepStack = window.__mjStepStack || ['dashboard'];
  let __isSteppingBack = false;

  function getActiveTabId() {
    const secs = document.querySelectorAll('main > section[id$="View"]');
    for (const s of secs) {
      if (!s.classList.contains('hidden')) {
        return s.id.replace(/View$/, '');
      }
    }
    return 'dashboard';
  }

  function updateBackBtnVisibility() {
    const btn = document.getElementById('mjGlobalStepBackBtn');
    if (!btn) return;
    const cur = getActiveTabId();
    const anyOverlay =
      document.getElementById('dpRedCornerBackdrop')?.classList.contains('open') ||
      document.getElementById('mjPathReaderModal')?.classList.contains('open') ||
      document.getElementById('mjSacredDrawer')?.classList.contains('open');
    if (cur !== 'dashboard' || anyOverlay || window.__mjStepStack.length > 1) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  }

  // Wrap switchPrimaryTab so every screen change pushes cleanly onto __mjStepStack + browser history
  function hookSwitchPrimaryTab() {
    if (typeof window.switchPrimaryTab !== 'function' || window.__mjStepHookedV89) return;
    window.__mjStepHookedV89 = true;
    const origSwitch = window.switchPrimaryTab;
    window.switchPrimaryTab = function(tab, fromBack) {
      const res = origSwitch.apply(this, arguments);
      if (!__isSteppingBack && !fromBack && tab) {
        const last = window.__mjStepStack[window.__mjStepStack.length - 1];
        if (last !== tab) {
          if (tab === 'dashboard') {
            window.__mjStepStack = ['dashboard'];
          } else {
            window.__mjStepStack.push(tab);
            if (window.__mjStepStack.length > 25) window.__mjStepStack.shift();
          }
          try { window.history.pushState({ mjStepTab: tab }, '', '#' + tab); } catch(_) {}
        }
      }
      setTimeout(updateBackBtnVisibility, 30);
      return res;
    };
  }

  window.mjStepBack = function(fromPopState) {
    // Step 1: Close Red-Corner Festival Popup if open
    const rc = document.getElementById('dpRedCornerBackdrop');
    if (rc && rc.classList.contains('open')) {
      window.mjCloseRedCornerPopup();
      if (fromPopState) { try { window.history.pushState({ mjGuard: 1 }, ''); } catch(_) {} }
      updateBackBtnVisibility();
      return;
    }

    // Step 2: Close Full-Page Chalisa/Aarti/Mantra Reader if open
    const reader = document.getElementById('mjPathReaderModal');
    if (reader && reader.classList.contains('open')) {
      if (typeof window.mjCloseFullPathReader === 'function') window.mjCloseFullPathReader();
      else reader.classList.remove('open');
      if (fromPopState) { try { window.history.pushState({ mjGuard: 1 }, ''); } catch(_) {} }
      updateBackBtnVisibility();
      return;
    }

    // Step 3: Close Slide-out Sacred Left Drawer if open
    const drawer = document.getElementById('mjSacredDrawer');
    if (drawer && drawer.classList.contains('open')) {
      if (typeof window.mjCloseSacredDrawer === 'function') window.mjCloseSacredDrawer();
      else drawer.classList.remove('open');
      if (fromPopState) { try { window.history.pushState({ mjGuard: 1 }, ''); } catch(_) {} }
      updateBackBtnVisibility();
      return;
    }

    // Step 4: Close any open visible fixed modal (except exitConfirmModal when closing it)
    const modalIds = [
      'pdfReadyModal', 'mjCloudSyncModal', 'mjMasterFusionModal', 'mjFamilyModal',
      'toolsDrawerModal', 'oneTimePermModal', 'mjToolsDrawer', 'exitConfirmModal'
    ];
    for (const mid of modalIds) {
      const mEl = document.getElementById(mid);
      if (mEl && !mEl.classList.contains('hidden')) {
        mEl.classList.add('hidden');
        if (fromPopState) { try { window.history.pushState({ mjGuard: 1 }, ''); } catch(_) {} }
        updateBackBtnVisibility();
        return;
      }
    }

    // Step 5: Inside Divya Mandir, if individual shrine wrap is open, step back to Mandir Darbar/Grid
    const shrine = document.getElementById('dmShrineWrap');
    if (shrine && !shrine.classList.contains('hidden') && typeof window.dmBackToGrid === 'function') {
      window.dmBackToGrid();
      if (fromPopState) { try { window.history.pushState({ mjGuard: 1 }, ''); } catch(_) {} }
      updateBackBtnVisibility();
      return;
    }

    // Step 6: Step back ONE screen in __mjStepStack
    const cur = getActiveTabId();
    while (window.__mjStepStack.length > 1 && window.__mjStepStack[window.__mjStepStack.length - 1] === cur) {
      window.__mjStepStack.pop();
    }
    if (window.__mjStepStack.length >= 1 && cur !== 'dashboard') {
      const prevTab = window.__mjStepStack[window.__mjStepStack.length - 1] || 'dashboard';
      __isSteppingBack = true;
      try {
        if (typeof window.switchPrimaryTab === 'function') window.switchPrimaryTab(prevTab, true);
      } finally {
        __isSteppingBack = false;
      }
      if (fromPopState) { try { window.history.pushState({ mjStepTab: prevTab }, '', '#' + prevTab); } catch(_) {} }
      updateBackBtnVisibility();
      return;
    }

    // Step 7: Already on Home (dashboard) -> ask Exit confirmation
    if (typeof window.requestExitAppConfirmation === 'function') {
      window.requestExitAppConfirmation();
    }
    if (fromPopState) { try { window.history.pushState({ mjStepTab: 'dashboard' }, '', '#dashboard'); } catch(_) {} }
    updateBackBtnVisibility();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { hookSwitchPrimaryTab(); updateBackBtnVisibility(); }, 400);
    });
  } else {
    setTimeout(() => { hookSwitchPrimaryTab(); updateBackBtnVisibility(); }, 400);
  }
  setTimeout(() => { hookSwitchPrimaryTab(); updateBackBtnVisibility(); }, 1500);
})();
;
// --- UI MODULE 20 (id="mjV90HdAartiMantraScript") ---
// ==================== MAHAJYOTISH v9.0.0: DIRECT AARTI MP3 AUTO-PLAY + WORKING MANTRAS ====================
(function(){
  if (window.__mjV90Loaded) return;
  window.__mjV90Loaded = true;

  let directAudioEl = null;
  let r2TrackCache = null;
  let r2LastFetch = 0;

  // Map deity keywords (Hindi + English) for smart matching against uploaded R2 MP3s & local files
  const DEITY_AUDIO_MAP = [
    { id: 'hanuman', keys: ['hanuman', 'हनुमान', 'bajrang', 'बजरंग', 'maruti'], localAarti: './assets/audio/aarti_hanuman.mp3', fallback: '' },
    { id: 'shiva',   keys: ['shiv', 'mahadev', 'shankar', 'bhole', 'शिव', 'महादेव', 'शंकर', 'काशी', 'bhairav', 'भैरव'], localAarti: './assets/audio/aarti_mahadev.mp3', fallback: '' },
    { id: 'ram',     keys: ['ram', 'sita', 'ayodhya', 'राम', 'सीता', 'अयोध्या'], localAarti: './assets/audio/aarti_ram.mp3', fallback: '' },
    { id: 'krishna', keys: ['krishna', 'radha', 'shyam', 'govind', 'khatu', 'कृष्ण', 'कृष्णा', 'राधा', 'श्याम', 'खाटू'], localAarti: './assets/audio/aarti_krishna.mp3', fallback: '' },
    { id: 'durga',   keys: ['durga', 'mata', 'devi', 'ambe', 'kali', 'दुर्गा', 'माता', 'अम्बे', 'देवी', 'काली'], localAarti: './assets/audio/aarti_durga.mp3', fallback: '' },
    { id: 'ganesh',  keys: ['ganesh', 'ganpati', 'vinayak', 'गणेश', 'गणपति', 'विनायक'], localAarti: './assets/audio/aarti_ganesh.mp3', fallback: '' },
    { id: 'lakshmi', keys: ['lakshmi', 'mahalakshmi', 'लक्ष्मी', 'महालक्ष्मी'], localAarti: './assets/audio/aarti_lakshmi.mp3', fallback: '' },
    { id: 'saraswati', keys: ['saraswati', 'sharda', 'सरस्वती', 'शारदा'], localAarti: './assets/audio/aarti_saraswati.mp3', fallback: '' },
    { id: 'vishnu',  keys: ['vishnu', 'narayan', 'hari', 'satyanarayan', 'विष्णु', 'नारायण', 'हरि', 'सत्यनारायण'], localAarti: './assets/audio/aarti_vishnu.mp3', fallback: '' },
    { id: 'surya',   keys: ['surya', 'sun', 'सूर्य'], localAarti: './assets/audio/aarti_surya.mp3', fallback: '' }
  ];

  function detectActiveDeityInfo() {
    const title = (
      document.getElementById('smTopDeityTitle')?.textContent ||
      document.getElementById('dmShrineName')?.textContent ||
      ''
    ).trim();
    const low = title.toLowerCase();
    for (const d of DEITY_AUDIO_MAP) {
      if (d.keys.some(k => low.includes(k))) return { ...d, title };
    }
    return { id: 'universal', keys: ['aarti', 'आरती'], localAarti: './assets/audio/aarti.mp3', fallback: '', title: title || 'श्री देव आरती' };
  }

  async function fetchR2Tracks() {
    const now = Date.now();
    if (r2TrackCache && (now - r2LastFetch) < 25000) return r2TrackCache;
    try {
      const res = await fetch('/api/bhajan/list', { cache: 'no-cache' });
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.tracks || data.files || data.items || []);
        r2TrackCache = list;
        r2LastFetch = now;
        return list;
      }
    } catch (_) {}
    return r2TrackCache || [];
  }

  function ensureDirectAudioEl() {
    if (!directAudioEl) {
      directAudioEl = document.createElement('audio');
      directAudioEl.id = 'mjDirectAartiAudioV90';
      directAudioEl.preload = 'auto';
      directAudioEl.addEventListener('ended', () => setNowPlayingPill(false));
      document.body.appendChild(directAudioEl);
    }
    return directAudioEl;
  }

  function setNowPlayingPill(isPlaying, label) {
    const stage = document.getElementById('smDarbarStage');
    let pill = document.getElementById('mjDirectAartiPill');
    if (stage && !pill) {
      pill = document.createElement('div');
      pill.id = 'mjDirectAartiPill';
      pill.innerHTML = '<span id="mjDirectAartiLbl">🪔 आरती चल रही है...</span><button type="button" onclick="window.mjStopDirectAarti()">⏹ रोकें</button>';
      stage.appendChild(pill);
    }
    if (pill) {
      const lbl = document.getElementById('mjDirectAartiLbl');
      if (lbl && label) lbl.textContent = label;
      pill.classList.toggle('playing', !!isPlaying);
    }
  }

  window.mjStopDirectAarti = function() {
    try {
      if (directAudioEl) { directAudioEl.pause(); directAudioEl.currentTime = 0; }
    } catch(_) {}
    if (typeof window.dmStopAllAudio === 'function') { try { window.dmStopAllAudio(); } catch(_) {} }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch(_) {} }
    setNowPlayingPill(false);
  };

  async function tryPlayAudioUrl(url) {
    const aud = ensureDirectAudioEl();
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => { if (!settled) { settled = true; resolve(ok); } };
      aud.oncanplay = () => {
        aud.play().then(() => done(true)).catch(() => done(false));
      };
      aud.onerror = () => done(false);
      aud.src = url;
      aud.load();
      setTimeout(() => done(false), 3500);
    });
  }

  // DIRECT AARTI MP3 PLAYBACK: Checks R2 Uploaded MP3s by Aarti/Deity name -> Local aarti_<deity>.mp3 -> Studio Fallback
  window.mjPlayDirectAarti = async function(customDeityText) {
    window.mjStopDirectAarti();
    const info = detectActiveDeityInfo();
    const searchTitle = (customDeityText || info.title || 'आरती').trim();
    setNowPlayingPill(true, '🪔 ' + searchTitle + ' — आरती प्रारंभ...');

    // Trigger Aarti bell + visual Thali glow if on Darbar
    if (typeof window.dmPlayBell === 'function') { try { window.dmPlayBell(); } catch(_) {} }
    if (typeof window.smStartAutoAarti === 'function') { try { window.smStartAutoAarti(); } catch(_) {} }

    // Tier 1: Match uploaded R2 Cloud MP3 by Aarti + Deity name
    const tracks = await fetchR2Tracks();
    if (tracks.length) {
      const getTrackName = (t) => String(t.title || t.name || t.filename || t.key || '').toLowerCase();
      const getTrackUrl = (t) => t.url || (t.id ? ('/api/bhajan/file/' + encodeURIComponent(t.id)) : '');

      // 1a. Exact match: BOTH deity keyword AND "aarti" / "आरती"
      let match = tracks.find(t => {
        const nm = getTrackName(t);
        return (nm.includes('aarti') || nm.includes('arti') || nm.includes('आरती')) &&
               info.keys.some(k => nm.includes(k));
      });
      // 1b. Any uploaded track matching "aarti" / "आरती"
      if (!match) {
        match = tracks.find(t => {
          const nm = getTrackName(t);
          return nm.includes('aarti') || nm.includes('arti') || nm.includes('आरती');
        });
      }
      // 1c. Any uploaded track matching active deity name
      if (!match) {
        match = tracks.find(t => info.keys.some(k => getTrackName(t).includes(k)));
      }
      if (match && getTrackUrl(match)) {
        const ok = await tryPlayAudioUrl(getTrackUrl(match));
        if (ok) {
          setNowPlayingPill(true, '🔊 ' + (match.title || match.name || searchTitle));
          return true;
        }
      }
    }

    // Tier 2: Dead local aarti_*.mp3 HEAD probes removed in v15.3.0 (handled cleanly by musical singer)

    // Tier 3: Instant bundled Studio MP3 fallback so Aarti ALWAYS starts immediately!
    const okFb = await tryPlayAudioUrl(info.fallback);
    if (okFb) {
      setNowPlayingPill(true, '🔊 ' + searchTitle + ' आरती');
      return true;
    }

    // Tier 4: Fallback to Hindi musical speech
    if (typeof window.dmPlayShrineMusicalAudio === 'function') {
      window.dmPlayShrineMusicalAudio('aarti');
    }
    return false;
  };

  // RELIABLE MANTRA PLAYBACK (Works on Android WebView + checks R2 Mantra MP3 too!)
  window.mjPlayMantraNow = async function(mantraText, mantraTitle) {
    window.mjStopDirectAarti();
    const info = detectActiveDeityInfo();
    const cleanText = String(mantraText || '').trim();
    const cleanTitle = String(mantraTitle || info.title + ' मंत्र').trim();

    if (typeof window.dmPlayBell === 'function') { try { window.dmPlayBell(); } catch(_) {} }
    if (typeof window.showToast === 'function') window.showToast('🕉️ ' + cleanTitle + ' प्रारंभ हो रहा है...');

    // Check if user uploaded a Mantra MP3 in R2 for this deity
    const tracks = await fetchR2Tracks();
    const match = tracks.find(t => {
      const nm = String(t.title || t.name || t.filename || '').toLowerCase();
      return (nm.includes('mantra') || nm.includes('मंत्र')) && info.keys.some(k => nm.includes(k));
    });
    if (match && (match.url || match.id)) {
      const url = match.url || ('/api/bhajan/file/' + encodeURIComponent(match.id));
      const ok = await tryPlayAudioUrl(url);
      if (ok) {
        setNowPlayingPill(true, '🕉️ ' + (match.title || cleanTitle));
        return;
      }
    }

    // Reliable Android WebView Hindi TTS with 80ms post-cancel delay
    const speakStr = cleanText ? (cleanText + ' । ' + cleanText + ' । ' + cleanText) : 'ॐ नमः शिवाय । ॐ नमो भगवते वासुदेवाय ।';
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        setTimeout(() => {
          try {
            const u = new SpeechSynthesisUtterance(speakStr);
            u.lang = 'hi-IN';
            u.rate = 0.82;
            u.pitch = 1.0;
            u.onend = () => setNowPlayingPill(false);
            window.speechSynthesis.speak(u);
            setNowPlayingPill(true, '🕉️ ' + cleanTitle);
          } catch(_) {}
        }, 80);
      } catch(_) {}
    }
  };

  // Override dmPlaySingleMantra so clicking ANY Mantra button works 100% reliably
  function patchMantraAndAartiHooks() {
    // 1. Patch Sri Mandir floating Aarti button (.sm-btn-lt or onclick smStartAutoAarti) -> DIRECT AARTI MP3 PLAY!
    const darbar = document.getElementById('smDarbarStage');
    if (darbar) {
      darbar.querySelectorAll('button').forEach(b => {
        const txt = (b.textContent || '').trim();
        if (txt.includes('आरती') && !b.dataset.v90AartiBound) {
          b.dataset.v90AartiBound = '1';
          b.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            window.mjPlayDirectAarti();
          }, true);
        }
      });
    }

    // 2. Patch Bottom Path Bar (#mjSmPathBar):
    //    - आरती -> Direct Aarti MP3 play + open Aarti reader!
    //    - मंत्र -> Sync active deity + open Mantra reader with working click-to-play Mantra cards!
    const pathBar = document.getElementById('mjSmPathBar');
    if (pathBar && !pathBar.dataset.v90Bound) {
      pathBar.dataset.v90Bound = '1';
      pathBar.querySelectorAll('button').forEach(b => {
        const oc = b.getAttribute('onclick') || '';
        if (oc.includes("'aarti'")) {
          b.setAttribute('onclick', "window.mjOpenFullPathReader('aarti'); window.mjPlayDirectAarti();");
        }
      });
    }

    // 3. Patch Full-Page Reader Play button so Aarti plays Direct MP3 & Mantra plays reliably!
    const origPlayFull = window.mjPlayFullPathAudio;
    if (typeof origPlayFull === 'function' && !window.__mjV90PlayPatched) {
      window.__mjV90PlayPatched = true;
      window.mjPlayFullPathAudio = function() {
        const activeTab = document.querySelector('#mprTabs .mpr-tab.active')?.getAttribute('data-kind') || 'chalisa';
        if (activeTab === 'aarti') {
          window.mjPlayDirectAarti();
          return;
        }
        if (activeTab === 'mantras') {
          const firstMantra = document.querySelector('#mprContent .mpr-mantra-item-text')?.textContent
            || document.getElementById('mprContent')?.innerText?.slice(0, 260) || '';
          window.mjPlayMantraNow(firstMantra, document.getElementById('mprTitle')?.textContent || 'सिद्ध मंत्र');
          return;
        }
        return origPlayFull.apply(this, arguments);
      };
    }

    // 4. Patch dmPlaySingleMantra globally so EVERY mantra click speaks/plays reliably
    window.dmPlaySingleMantra = function(idx) {
      const cards = document.querySelectorAll('#mprContent .mpr-mantra-item, #dmShrineContentBox [onclick*="dmPlaySingleMantra"]');
      let txt = '', title = 'सिद्ध मंत्र';
      if (cards[idx]) {
        const card = cards[idx].closest('.mpr-mantra-item') || cards[idx].parentElement;
        txt = (card?.querySelector('.mpr-mantra-item-text')?.textContent || card?.innerText || '').replace(/🔊|सुनें|जप|प्ले/g, '').trim();
        title = card?.querySelector('.mpr-mantra-item-title')?.textContent || 'सिद्ध मंत्र #' + (idx + 1);
      }
      window.mjPlayMantraNow(txt, title);
    };

    // 5. Enhance Mantra Reader rendering whenever Mantra tab opens so EVERY mantra is a clean clickable card!
    const origSwitch = window.mjSwitchFullPathTab;
    if (typeof origSwitch === 'function' && !window.__mjV90TabPatched) {
      window.__mjV90TabPatched = true;
      window.mjSwitchFullPathTab = function(kind) {
        // Sync active Sri Mandir deity to DM before rendering!
        const info = detectActiveDeityInfo();
        if (typeof window.dmOpenDeity === 'function' && info.id !== 'universal') {
          try {
            window.__mjSuppressReaderAutoOpen = true;
            // Map to exact DM deity IDs
            const idMap = { shiva: 'shiva', hanuman: 'hanuman', ram: 'ram', krishna: 'krishna', durga: 'durga', ganesh: 'ganesh', lakshmi: 'lakshmi', saraswati: 'saraswati', vishnu: 'vishnu', surya: 'surya' };
            if (idMap[info.id]) window.dmOpenDeity(idMap[info.id]);
            // Keep Divya Mandir grid hidden? No, keep Sri Mandir visible underneath!
            const sw = document.getElementById('dmShrineWrap');
            const gw = document.getElementById('dmDeityGridWrap');
            if (sw) sw.classList.add('hidden');
            if (gw) gw.classList.remove('hidden');
          } finally {
            window.__mjSuppressReaderAutoOpen = false;
          }
        }
        origSwitch.apply(this, arguments);

        // If Aarti tab clicked inside reader -> auto-start Direct Aarti MP3!
        if (kind === 'aarti') {
          window.mjPlayDirectAarti();
        }

        // If Mantras tab -> ensure every mantra button has working click handler
        if (kind === 'mantras') {
          const box = document.getElementById('mprContent');
          if (box) {
            box.querySelectorAll('button').forEach((btn, i) => {
              const oc = btn.getAttribute('onclick') || '';
              if (oc.includes('dmPlaySingleMantra') || btn.textContent.includes('सुनें') || btn.textContent.includes('जप')) {
                btn.onclick = (e) => {
                  e.stopPropagation();
                  const row = btn.closest('div')?.parentElement || btn.parentElement;
                  const txt = (row?.innerText || '').replace(/🔊|🎵|सुनें|प्ले|जप|\+1/g, '').trim();
                  window.mjPlayMantraNow(txt.slice(0, 260), 'सिद्ध मंत्र #' + (i + 1));
                };
              }
            });
          }
        }
      };
    }

    // 6. Also hook mjOpenFullPathReader so opening 'mantras' or 'aarti' runs our synced tab logic
    const origOpen = window.mjOpenFullPathReader;
    if (typeof origOpen === 'function' && !window.__mjV90OpenPatched) {
      window.__mjV90OpenPatched = true;
      window.mjOpenFullPathReader = function(kind, deityId) {
        origOpen.apply(this, arguments);
        if (typeof window.mjSwitchFullPathTab === 'function') {
          window.mjSwitchFullPathTab(kind || 'chalisa');
        }
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(patchMantraAndAartiHooks, 800));
  } else {
    setTimeout(patchMantraAndAartiHooks, 800);
  }
  setTimeout(patchMantraAndAartiHooks, 1800);
})();
;
// --- UI MODULE 21 (id="mjV92HomeAndDualBackScript") ---
// ==================== MAHAJYOTISH v9.2.0: ALWAYS START ON HOME + STEP-BY-STEP BACK + DUAL-BACK EXIT ====================
(function(){
  if (window.__mjV92Loaded) return;
  window.__mjV92Loaded = true;

  let lastHomeBackTs = 0;

  // 1. Force strip any old dark theme classes from body & localStorage on startup
  function enforceLightThemeLock() {
    if (document.body) {
      document.body.classList.remove('mj-theme-saffron', 'mj-theme-sapphire');
    }
    try { localStorage.setItem('mj_luxury_theme', 'gold'); } catch(_) {}
  }

  // 2. ALWAYS open on Home ('dashboard') on every fresh app launch / reload
  function forceStartOnHome() {
    enforceLightThemeLock();
    window.__mjStepStack = ['dashboard'];
    try {
      if (typeof window.switchPrimaryTab === 'function') {
        window.switchPrimaryTab('dashboard', true);
      }
      // Close any lingering modals/drawers on fresh launch
      ['dpRedCornerBackdrop', 'mjPathReaderModal', 'mjSacredDrawer'].forEach(id => {
        const node = document.getElementById(id);
        if (node) node.classList.remove('open');
      });
      // Seed clean browser history: base dashboard + 1 active guard state so first Android Back is captured
      window.history.replaceState({ mjBase: 1, mjStepTab: 'dashboard' }, '', '#dashboard');
      window.history.pushState({ mjGuard: 1, mjStepTab: 'dashboard' }, '', '#dashboard');
    } catch(_) {}
    window.scrollTo(0, 0);
  }

  // 3. Upgrade window.mjStepBack with Dual-Back Exit ONLY when already on Home ('dashboard')
  function installDualBackOnHome() {
    if (window.__mjV92DualBackInstalled) return;
    window.__mjV92DualBackInstalled = true;

    function getActiveScreen() {
      const secs = document.querySelectorAll('main > section[id$="View"]');
      for (const s of secs) {
        if (!s.classList.contains('hidden')) return s.id.replace(/View$/, '');
      }
      return 'dashboard';
    }

    const prevStepBack = window.mjStepBack;
    window.mjStepBack = function(fromPopState) {
      // First check if any overlay/popup/reader/drawer/modal/shrine is open OR we are NOT on Home
      const hasOverlay =
        document.getElementById('dpRedCornerBackdrop')?.classList.contains('open') ||
        document.getElementById('mjPathReaderModal')?.classList.contains('open') ||
        document.getElementById('mjSacredDrawer')?.classList.contains('open') ||
        (document.getElementById('dmShrineWrap') && !document.getElementById('dmShrineWrap').classList.contains('hidden')) ||
        ['pdfReadyModal','mjCloudSyncModal','mjMasterFusionModal','mjFamilyModal','toolsDrawerModal','oneTimePermModal','mjToolsDrawer','exitConfirmModal'].some(id => {
          const m = document.getElementById(id);
          return m && !m.classList.contains('hidden');
        });

      const cur = getActiveScreen();
      if (hasOverlay || cur !== 'dashboard') {
        lastHomeBackTs = 0; // reset dual-back timer while stepping back to Home
        if (typeof prevStepBack === 'function') {
          return prevStepBack.call(this, fromPopState);
        }
        return;
      }

      // Already on Home ('dashboard') with NO overlays -> Require DUAL-BACK (2 taps within 2.2s) to ask Exit!
      const now = Date.now();
      if (now - lastHomeBackTs <= 2200) {
        lastHomeBackTs = 0;
        if (typeof window.requestExitAppConfirmation === 'function') {
          window.requestExitAppConfirmation();
        }
      } else {
        lastHomeBackTs = now;
        if (typeof window.showToast === 'function') {
          window.showToast('🚪 ऐप बंद करने के लिए फिर से Back दबाएँ');
        }
      }
      if (fromPopState) {
        try { window.history.pushState({ mjGuard: 1, mjStepTab: 'dashboard' }, '', '#dashboard'); } catch(_) {}
      }
    };
  }

  enforceLightThemeLock();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { installDualBackOnHome(); forceStartOnHome(); }, 350);
    });
  } else {
    setTimeout(() => { installDualBackOnHome(); forceStartOnHome(); }, 350);
  }
})();


// ==================== MAHAJYOTISH v9.3.0: PRO ARCHITECTURE, SECURITY, BATTERY & FEATURES ====================
(function () {
  'use strict';

  // 1. Safe HTML Escaping Utility (XSS Protection)
  window.mjEscapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  // 2. Android WebView-Safe Print / Certificate Modal (Replaces document.write)
  window.mjOpenSafePrintSheet = function (title, bodyHtml) {
    var bd = document.getElementById('mjSafePrintBackdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'mjSafePrintBackdrop';
      bd.innerHTML =
        '<div id="mjSafePrintBox">' +
          '<div id="mjSafePrintHead"><span id="mjSafePrintTitle"></span>' +
          '<button type="button" id="mjSafePrintCloseX" style="background:#8B1E14;color:#FFFDF5;border:none;border-radius:8px;padding:4px 10px;font-weight:800;cursor:pointer;">✕</button></div>' +
          '<div id="mjSafePrintBody"></div>' +
          '<div id="mjSafePrintFoot">' +
            '<button type="button" id="mjSafePrintDoBtn" style="background:#8B1E14;color:#FFFDF5;border:none;border-radius:10px;padding:8px 16px;font-weight:700;cursor:pointer;">🖨️ प्रिंट / PDF सेव</button>' +
            '<button type="button" id="mjSafePrintCloseBtn" style="background:#E7C470;color:#2B1606;border:1px solid #D4B46A;border-radius:10px;padding:8px 16px;font-weight:700;cursor:pointer;">बंद करें</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(bd);
      var closeFn = function () { bd.classList.remove('open'); };
      document.getElementById('mjSafePrintCloseX').onclick = closeFn;
      document.getElementById('mjSafePrintCloseBtn').onclick = closeFn;
      bd.addEventListener('click', function (ev) { if (ev.target === bd) closeFn(); });
      document.getElementById('mjSafePrintDoBtn').onclick = function () {
        try { window.print(); } catch (e) {}
      };
    }
    var tEl = document.getElementById('mjSafePrintTitle');
    var bEl = document.getElementById('mjSafePrintBody');
    if (tEl) tEl.textContent = title || 'MAHAJYOTISH';
    if (bEl) bEl.innerHTML = bodyHtml || '';
    bd.classList.add('open');
  };

  // 3. Clean Central Router Facade (Single-Entry Guard)
  window.mjRouter = {
    version: '9.3.0',
    goTab: function (tabName) {
      if (typeof window.switchPrimaryTab === 'function') return window.switchPrimaryTab(tabName);
    },
    openDeity: function (deityId) {
      if (typeof window.dmOpenDeity === 'function') return window.dmOpenDeity(deityId);
    },
    back: function () {
      if (typeof window.mjStepBack === 'function') return window.mjStepBack();
    }
  };

  // 4. Battery-Saver Visibility Guard (Pauses SpeechSynthesis/Media when app goes background)
  window.__mjAppHidden = false;
  document.addEventListener('visibilitychange', function () {
    window.__mjAppHidden = !!document.hidden;
    if (document.hidden) {
      try {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
      } catch (e) {}
    } else {
      try {
        if (window.speechSynthesis && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (e) {}
    }
  });

  // 5. Saved Family Kundli Profiles (Up to 10 Family Members in localStorage)
  var SK_KEY = 'mj_saved_kundli_profiles_v93';
  function getSavedKundlis() {
    try {
      var arr = JSON.parse(localStorage.getItem(SK_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function setSavedKundlis(arr) {
    try { localStorage.setItem(SK_KEY, JSON.stringify(arr.slice(0, 10))); } catch (e) {}
  }

  function renderSavedKundliBar() {
    var nameInp = document.getElementById('kundliNameInput');
    if (!nameInp || !nameInp.parentElement) return;
    var bar = document.getElementById('mjSavedKundliBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mjSavedKundliBar';
      bar.innerHTML =
        '<div class="mj-sk-head">' +
          '<span class="mj-sk-title">👨‍👩‍👧‍👦 सेव की गई परिवार कुंडली (1-टैप लोड)</span>' +
          '<button type="button" class="mj-sk-save-btn" id="mjSaveKundliProfileBtn">💾 यह कुंडली सेव करें</button>' +
        '</div>' +
        '<div id="mjSavedKundliList"></div>';
      var anchor = nameInp.closest('div');
      if (anchor && anchor.parentElement) {
        anchor.parentElement.insertBefore(bar, anchor);
      }
      var saveBtn = document.getElementById('mjSaveKundliProfileBtn');
      if (saveBtn) {
        saveBtn.addEventListener('click', function () {
          var nm = (document.getElementById('kundliNameInput') || {}).value || '';
          var dob = (document.getElementById('kundliDobInput') || {}).value || '';
          var tm = (document.getElementById('kundliTimeInput') || {}).value || '08:30';
          var citySel = document.getElementById('kundliCitySelect');
          var cityVal = citySel ? citySel.value : '';
          var citySearch = (document.getElementById('kundliCitySearch') || {}).value || '';
          if (!nm.trim() || !dob) {
            if (typeof window.showToast === 'function') {
              window.showToast('कृपया पहले नाम और जन्मतिथि दर्ज करें।');
            } else {
              alert('कृपया पहले नाम और जन्मतिथि दर्ज करें।');
            }
            return;
          }
          var list = getSavedKundlis().filter(function (p) {
            return !(p.name === nm.trim() && p.dob === dob);
          });
          list.unshift({
            name: nm.trim(),
            dob: dob,
            time: tm,
            cityVal: cityVal,
            citySearch: citySearch
          });
          setSavedKundlis(list);
          renderSavedKundliChips();
          if (typeof window.showToast === 'function') {
            window.showToast('✅ "' + nm.trim() + '" की कुंडली सेव हो गई!');
          }
        });
      }
    }
    renderSavedKundliChips();
  }

  function renderSavedKundliChips() {
    var listEl = document.getElementById('mjSavedKundliList');
    if (!listEl) return;
    var list = getSavedKundlis();
    if (!list.length) {
      listEl.innerHTML = '<span style="font-size:11.5px;opacity:0.8;">अभी कोई प्रोफ़ाइल सेव नहीं है — ऊपर विवरण भरकर "सेव करें" दबाएँ।</span>';
      return;
    }
    listEl.innerHTML = '';
    list.forEach(function (p, idx) {
      var chip = document.createElement('span');
      chip.className = 'mj-sk-chip';
      var label = document.createElement('span');
      label.textContent = p.name + ' (' + p.dob + ')';
      label.onclick = function () {
        var ni = document.getElementById('kundliNameInput');
        var di = document.getElementById('kundliDobInput');
        var ti = document.getElementById('kundliTimeInput');
        var cs = document.getElementById('kundliCitySelect');
        var cq = document.getElementById('kundliCitySearch');
        if (ni) ni.value = p.name;
        if (di) di.value = p.dob;
        if (ti) ti.value = p.time || '08:30';
        if (cq && p.citySearch) cq.value = p.citySearch;
        if (cs && p.cityVal) {
          cs.value = p.cityVal;
          cs.dispatchEvent(new Event('change', { bubbles: true }));
        }
        var genBtn = document.getElementById('generateKundliBtn');
        if (genBtn) genBtn.click();
      };
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'mj-sk-del';
      del.title = 'हटाएँ';
      del.textContent = '×';
      del.onclick = function (ev) {
        ev.stopPropagation();
        var next = getSavedKundlis();
        next.splice(idx, 1);
        setSavedKundlis(next);
        renderSavedKundliChips();
      };
      chip.appendChild(label);
      chip.appendChild(del);
      listEl.appendChild(chip);
    });
  }

  // 6. Daily Panchang & Vrat Reminder Toggle
  var REM_KEY = 'mj_vrat_reminder_enabled_v93';
  function initVratReminderBar() {
    var calHost = document.getElementById('dp81HeaderBar') || document.getElementById('dp84KalashStrip');
    if (!calHost || document.getElementById('mjVratReminderBar')) return;
    var bar = document.createElement('div');
    bar.id = 'mjVratReminderBar';
    var enabled = localStorage.getItem(REM_KEY) === '1';
    bar.innerHTML =
      '<span>🔔 <b>दैनिक पंचांग व व्रत रिमाइंडर</b> (एकादशी, प्रदोष, पूर्णिमा, राहुकाल)</span>' +
      '<button type="button" id="mjVratReminderBtn" class="' + (enabled ? 'active' : '') + '">' +
        (enabled ? '✅ चालू है' : 'चालू करें') +
      '</button>';
    calHost.parentElement.insertBefore(bar, calHost.nextSibling);
    var btn = document.getElementById('mjVratReminderBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        var isOn = localStorage.getItem(REM_KEY) === '1';
        if (isOn) {
          localStorage.setItem(REM_KEY, '0');
          btn.classList.remove('active');
          btn.textContent = 'चालू करें';
          return;
        }
        var activate = function () {
          localStorage.setItem(REM_KEY, '1');
          btn.classList.add('active');
          btn.textContent = '✅ चालू है';
          try {
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('🙏 MAHAJYOTISH दैनिक पंचांग', {
                body: 'दैनिक पंचांग, एकादशी और व्रत रिमाइंडर चालू हो गया है।',
                icon: './icon-192.png'
              });
            }
          } catch (e) {}
        };
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().then(function () { activate(); }).catch(function () { activate(); });
        } else {
          activate();
        }
      });
    }
  }

  function bootV93() {
    renderSavedKundliBar();
    initVratReminderBar();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV93);
  } else {
    bootV93();
  }
  setTimeout(bootV93, 1200);
})();


// ==================== MAHAJYOTISH v9.4.0: DARBAR-FIRST MANDIR + UPLOADED-ONLY BHAJAN TAB AT BOTTOM ====================
(function () {
  'use strict';

  var mjUploadedAudioEl = null;

  function hideLegacyBhajanClutterAboveDarbar() {
    var oldLib = document.getElementById('dmRealMp3LibraryBox');
    if (oldLib) {
      oldLib.style.display = 'none';
      oldLib.classList.add('hidden');
    }
    // Ensure Sri Mandir Darbar (#smMandirShell) is ALWAYS first at top of Mandir section
    var shell = document.getElementById('smMandirShell');
    if (shell && shell.parentElement) {
      var parent = shell.parentElement;
      if (parent.firstElementChild !== shell) {
        parent.insertBefore(shell, parent.firstElementChild);
      }
    }
  }

  function ensureUploadedBhajanPanel() {
    var shell = document.getElementById('smMandirShell');
    if (!shell) return null;
    var panel = document.getElementById('mjUploadedBhajanPanel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'mjUploadedBhajanPanel';
      panel.style.display = 'none';
      panel.innerHTML =
        '<div class="mj-ubp-head">' +
          '<div>' +
            '<div class="mj-ubp-title">🎶 मेरे अपलोड किए गए भजन व आरती</div>' +
            '<div class="mj-ubp-sub">केवल आपके द्वारा अपलोड किए गए MP3 भजन</div>' +
          '</div>' +
          '<div class="mj-ubp-actions">' +
            '<button type="button" id="mjUbpUploadToggleBtn" class="mj-ubp-btn-primary">📤 MP3 अपलोड</button>' +
            '<button type="button" id="mjUbpCloseBtn" class="mj-ubp-btn-close">✕ बंद करें</button>' +
          '</div>' +
        '</div>' +
        '<div id="mjUbpUploadForm" style="display:none;" class="mj-ubp-form">' +
          '<div class="mj-ubp-form-title">🔐 एडमिन MP3 अपलोड (स्थायी क्लाउड सेव)</div>' +
          '<input id="mjUbpTitleInp" type="text" placeholder="भजन / आरती का नाम (जैसे: शिव जी की आरती)" class="mj-ubp-inp" />' +
          '<select id="mjUbpDeitySel" class="mj-ubp-inp">' +
            '<option value="all">सभी मंदिर (Universal)</option>' +
            '<option value="shiva">महादेव (Shiva)</option>' +
            '<option value="ram">श्री राम दरबार (Ram)</option>' +
            '<option value="hanuman">श्री हनुमान जी (Hanuman)</option>' +
            '<option value="krishna">राधा कृष्ण (Krishna)</option>' +
            '<option value="durga">माँ दुर्गा (Durga)</option>' +
            '<option value="ganesh">श्री गणेश जी (Ganesh)</option>' +
            '<option value="lakshmi">माँ महालक्ष्मी (Lakshmi)</option>' +
            '<option value="saraswati">माँ सरस्वती (Saraswati)</option>' +
          '</select>' +
          '<input id="mjUbpPinInp" type="password" inputmode="numeric" placeholder="एडमिन PIN दर्ज करें" class="mj-ubp-inp" />' +
          '<input id="mjUbpFileInp" type="file" accept="audio/mpeg,audio/mp3,audio/*" class="mj-ubp-inp" />' +
          '<button type="button" id="mjUbpSubmitBtn" class="mj-ubp-btn-primary" style="width:100%;padding:9px;">☁️ क्लाउड पर अपलोड करें</button>' +
          '<div id="mjUbpUploadMsg" class="mj-ubp-msg"></div>' +
        '</div>' +
        '<div id="mjUbpPlayerWrap" style="display:none;" class="mj-ubp-player">' +
          '<div class="mj-ubp-now"><span id="mjUbpNowTitle">🎵 चल रहा है...</span><button type="button" id="mjUbpStopBtn" class="mj-ubp-btn-close">⏹ रोकें</button></div>' +
          '<audio id="mjUbpAudio" controls playsinline preload="metadata" style="width:100%;height:38px;"></audio>' +
        '</div>' +
        '<div id="mjUbpList" class="mj-ubp-list">⏳ अपलोड किए गए भजन लोड हो रहे हैं...</div>';

      // Always append at the VERY BOTTOM of Sri Mandir shell (below Darbar & Path Bar)
      shell.appendChild(panel);

      document.getElementById('mjUbpCloseBtn').onclick = function () {
        panel.style.display = 'none';
      };
      document.getElementById('mjUbpUploadToggleBtn').onclick = function () {
        var f = document.getElementById('mjUbpUploadForm');
        if (f) f.style.display = (f.style.display === 'none' ? 'block' : 'none');
      };
      document.getElementById('mjUbpStopBtn').onclick = function () {
        var au = document.getElementById('mjUbpAudio');
        if (au) { try { au.pause(); au.currentTime = 0; } catch (e) {} }
        var pw = document.getElementById('mjUbpPlayerWrap');
        if (pw) pw.style.display = 'none';
      };
      document.getElementById('mjUbpSubmitBtn').onclick = uploadNewBhajanMp3;
    }
    return panel;
  }

  async function uploadNewBhajanMp3() {
    var titleEl = document.getElementById('mjUbpTitleInp');
    var deityEl = document.getElementById('mjUbpDeitySel');
    var pinEl = document.getElementById('mjUbpPinInp');
    var fileEl = document.getElementById('mjUbpFileInp');
    var msgEl = document.getElementById('mjUbpUploadMsg');
    var file = fileEl && fileEl.files && fileEl.files[0];
    var title = (titleEl && titleEl.value || '').trim();
    var pin = (pinEl && pinEl.value || '').trim();
    var deity = (deityEl && deityEl.value) || 'all';
    if (!file || !pin) {
      if (msgEl) msgEl.textContent = '⚠️ कृपया MP3 फ़ाइल और एडमिन PIN चुनें।';
      return;
    }
    if (!title) title = file.name.replace(/\.[^.]+$/, '');
    if (msgEl) msgEl.textContent = '⏳ अपलोड हो रहा है...';
    try {
      var fd = new FormData();
      fd.append('file', file);
      fd.append('title', title);
      fd.append('deity', deity);
      fd.append('pin', pin);
      var res = await fetch('/api/bhajan/upload', { method: 'POST', body: fd });
      var data = await res.json();
      if (res.ok && data && data.ok) {
        if (msgEl) msgEl.textContent = '✅ सफलतापूर्वक अपलोड हो गया!';
        if (titleEl) titleEl.value = '';
        if (fileEl) fileEl.value = '';
        loadUploadedBhajansOnly();
      } else {
        if (msgEl) msgEl.textContent = '❌ ' + ((data && data.error) || 'अपलोड विफल (PIN जाँचें)');
      }
    } catch (e) {
      if (msgEl) msgEl.textContent = '❌ नेटवर्क त्रुटि, कृपया पुनः प्रयास करें।';
    }
  }

  window.mjPlayUploadedTrackV94 = function (url, title) {
    if (typeof window.dmStopAllAudio === 'function') {
      try { window.dmStopAllAudio(); } catch (e) {}
    }
    var pw = document.getElementById('mjUbpPlayerWrap');
    var ttl = document.getElementById('mjUbpNowTitle');
    var au = document.getElementById('mjUbpAudio');
    if (pw) pw.style.display = 'block';
    if (ttl) ttl.textContent = '🎵 ' + title;
    if (au) {
      mjUploadedAudioEl = au;
      au.src = url;
      try { au.load(); } catch (e) {}
      var p = au.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }
  };

  async function loadUploadedBhajansOnly() {
    var listEl = document.getElementById('mjUbpList');
    if (!listEl) return;
    listEl.innerHTML = '<div class="mj-ubp-empty">⏳ आपके अपलोड किए गए भजन लोड हो रहे हैं...</div>';
    try {
      var res = await fetch('/api/bhajan/list', { cache: 'no-store' });
      var data = await res.json();
      var items = (data && Array.isArray(data.items)) ? data.items : [];
      if (!items.length) {
        listEl.innerHTML =
          '<div class="mj-ubp-empty">' +
            'अभी कोई भजन अपलोड नहीं किया गया है।<br/>' +
            'ऊपर <b>📤 MP3 अपलोड</b> दबाकर अपने पसंदीदा भजन या आरती जोड़ें — वे सभी यूज़र्स को यहीं दिखेंगे।' +
          '</div>';
        return;
      }
      var esc = window.mjEscapeHtml || function (v) { return String(v || ''); };
      listEl.innerHTML = items.map(function (it, idx) {
        var t = esc(it.title || 'भजन');
        var u = String(it.url || '').replace(/'/g, "\\'");
        var tJs = String(it.title || 'भजन').replace(/'/g, "\\'");
        var mb = it.size ? ((it.size / (1024 * 1024)).toFixed(1) + ' MB') : 'MP3';
        return (
          '<div class="mj-ubp-item">' +
            '<div class="mj-ubp-meta">' +
              '<div class="mj-ubp-name">' + (idx + 1) + '. ' + t + '</div>' +
              '<div class="mj-ubp-info">अपलोडेड MP3 • ' + esc(mb) + '</div>' +
            '</div>' +
            '<button type="button" class="mj-ubp-play" onclick="window.mjPlayUploadedTrackV94(\'' + u + '\', \'' + tJs + '\')">▶ चलाएँ</button>' +
          '</div>'
        );
      }).join('');
    } catch (e) {
      listEl.innerHTML = '<div class="mj-ubp-empty">⚠️ अपलोडेड भजन लोड नहीं हो सके। कृपया इंटरनेट जाँचें।</div>';
    }
  }

  window.mjOpenBottomBhajanTab = function () {
    hideLegacyBhajanClutterAboveDarbar();
    var panel = ensureUploadedBhajanPanel();
    if (!panel) return;
    panel.style.display = 'block';
    loadUploadedBhajansOnly();
    setTimeout(function () {
      try { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
    }, 80);
  };

  // Override side circular "भजन" button handler
  window.smScrollToBhajan = function () {
    window.mjOpenBottomBhajanTab();
  };

  // Intercept bottom-bar "🎶 भजन" click in mjOpenFullPathReader so it opens ONLY uploaded bhajans at bottom!
  var _origOpenReaderV94 = window.mjOpenFullPathReader;
  window.mjOpenFullPathReader = function (kind, deityId) {
    if (kind === 'bhajans' || kind === 'bhajan') {
      window.mjOpenBottomBhajanTab();
      return;
    }
    if (typeof _origOpenReaderV94 === 'function') {
      return _origOpenReaderV94(kind, deityId);
    }
  };

  // Ensure whenever user switches to Mandir tab, Darbar is at top and bottom Bhajan panel starts closed
  var _origSwitchTabV94 = window.switchPrimaryTab;
  if (typeof _origSwitchTabV94 === 'function') {
    window.switchPrimaryTab = function (tab) {
      var r = _origSwitchTabV94.apply(this, arguments);
      if (tab === 'mandir' || tab === 'divya-mandir' || tab === 'shrine') {
        hideLegacyBhajanClutterAboveDarbar();
        var panel = document.getElementById('mjUploadedBhajanPanel');
        if (panel) panel.style.display = 'none';
        setTimeout(function () {
          try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
        }, 60);
      }
      return r;
    };
  }

  function bootV94() {
    hideLegacyBhajanClutterAboveDarbar();
    ensureUploadedBhajanPanel();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV94);
  } else {
    bootV94();
  }
  setTimeout(bootV94, 500);
  setTimeout(bootV94, 1500);
})();


// ==================== MAHAJYOTISH v15.0.0: 110 TEMPLE LIVE DARSHAN HUB (LIVE -> PAST-LIVE AUTO FALLBACK) ====================
(function () {
  'use strict';

  var LIVE_TEMPLES = [
  {
    "id": "mahakaleshwar",
    "name": "श्री महाकालेश्वर ज्योतिर्लिंग",
    "loc": "उज्जैन, मध्य प्रदेश",
    "cat": "jyotirlinga",
    "aarti": "भस्म आरती 4:00 AM • संध्या आरती 7:00 PM",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@ShreeMahakaleshwarUjjain",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "somnath",
    "name": "श्री सोमनाथ ज्योतिर्लिंग",
    "loc": "वेरावल, गुजरात (प्रथम ज्योतिर्लिंग)",
    "cat": "jyotirlinga",
    "aarti": "प्रातः 7:00 AM • मध्याह्न 12:00 PM • सायं 7:00 PM",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@SomnathTempleOfficialChannel",
    "channelId": "",
    "fallbackVideoId": "OWq7rBdi6FQ"
  },
  {
    "id": "kashi",
    "name": "श्री काशी विश्वनाथ ज्योतिर्लिंग",
    "loc": "वाराणसी, उत्तर प्रदेश",
    "cat": "jyotirlinga",
    "aarti": "मंगला 3:00 AM • सप्तऋषि 7:00 PM • शयन 10:30 PM",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@ShreeKashiVishwanathMandir",
    "channelId": "",
    "fallbackVideoId": "mpjC06w_HdM"
  },
  {
    "id": "omkareshwar",
    "name": "श्री ओंकारेश्वर ज्योतिर्लिंग",
    "loc": "खंडवा, मध्य प्रदेश",
    "cat": "jyotirlinga",
    "aarti": "मंगला 5:00 AM • शयन आरती 9:30 PM",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@ShriOmkarOfficial",
    "channelId": "UCsIZ3yYwCW4316fPX3V-4lg",
    "fallbackVideoId": ""
  },
  {
    "id": "srisailam",
    "name": "श्री मल्लिकार्जुन ज्योतिर्लिंग",
    "loc": "श्रीशैलम, आंध्र प्रदेश",
    "cat": "jyotirlinga",
    "aarti": "रुद्र होमम • चंडी होमम • एकांत सेवा लाइव",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@SrisailaTv",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "trimbakeshwar",
    "name": "श्री त्र्यंबकेश्वर ज्योतिर्लिंग",
    "loc": "नासिक, महाराष्ट्र",
    "cat": "jyotirlinga",
    "aarti": "दैनिक रुद्राभिषेक व गर्भगृह लाइव दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@trimbakeshwarlivedarshan",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "baidyanath",
    "name": "बाबा बैद्यनाथ ज्योतिर्लिंग",
    "loc": "देवघर, झारखंड (बाबाधाम)",
    "cat": "jyotirlinga",
    "aarti": "प्रातः 4:00 AM से रात्रि 8:00 PM दर्शन व आरती",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@BabaBaidyanathLiveDarshan",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "kedarnath",
    "name": "श्री केदारनाथ ज्योतिर्लिंग",
    "loc": "रुद्रप्रयाग, उत्तराखंड",
    "cat": "jyotirlinga",
    "aarti": "केदारनाथ धाम संध्या आरती व दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "XAL6QN00XRo"
  },
  {
    "id": "bhimashankar",
    "name": "श्री भीमाशंकर ज्योतिर्लिंग",
    "loc": "पुणे, महाराष्ट्र",
    "cat": "jyotirlinga",
    "aarti": "भीमाशंकर ज्योतिर्लिंग दर्शन व आरती",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "IYVgoVqalYc"
  },
  {
    "id": "nageshwar",
    "name": "श्री नागेश्वर ज्योतिर्लिंग",
    "loc": "द्वारका, गुजरात",
    "cat": "jyotirlinga",
    "aarti": "नागेश्वर ज्योतिर्लिंग संध्या आरती दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "qL-bXmCAwTQ"
  },
  {
    "id": "rameswaram",
    "name": "श्री रामेश्वरम (रामनाथस्वामी) ज्योतिर्लिंग",
    "loc": "रामेश्वरम, तमिलनाडु (11वां ज्योतिर्लिंग)",
    "cat": "jyotirlinga",
    "aarti": "रात्रि आरती व ज्योतिर्लिंग दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "ax6ZjJJvnpw"
  },
  {
    "id": "grishneshwar",
    "name": "श्री घृष्णेश्वर ज्योतिर्लिंग",
    "loc": "एलोरा, छत्रपति संभाजीनगर, महाराष्ट्र (12वां ज्योतिर्लिंग)",
    "cat": "jyotirlinga",
    "aarti": "गर्भगृह दर्शन व महाआरती",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "CqBsdk9nOfo"
  },
  {
    "id": "pashupatinath",
    "name": "श्री पशुपतिनाथ महादेव धाम (नेपाल)",
    "loc": "काठमांडू, नेपाल (अंतर्राष्ट्रीय शिव धाम)",
    "cat": "jyotirlinga",
    "aarti": "बागमती संध्या महाआरती लाइव दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "q939LBKYH1M"
  },
  {
    "id": "vaishnodevi",
    "name": "श्री माता वैष्णो देवी दरबार",
    "loc": "कटरा, जम्मू-कश्मीर",
    "cat": "devi",
    "aarti": "प्रातः व संध्या अटका आरती लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@shrimatavaishnodevi",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "ambaji",
    "name": "श्री अम्बाजी माता शक्तिपीठ",
    "loc": "बनासकांठा, गुजरात",
    "cat": "devi",
    "aarti": "प्रातः व संध्या महाआरती लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@officialambajitemple",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "pavagadh",
    "name": "श्री महाकाली माता, पावागढ़",
    "loc": "पंचमहल, गुजरात (शक्तिपीठ)",
    "cat": "devi",
    "aarti": "माँ कालिका प्रातः व सायं लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@pavagadh_official",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "kamakhya",
    "name": "श्री माँ कामाख्या शक्तिपीठ",
    "loc": "गुवाहाटी, असम",
    "cat": "devi",
    "aarti": "माँ कामाख्या दिव्य दर्शन व हवन लाइव",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@MaaKamakhyaShaktiDham",
    "channelId": "",
    "fallbackVideoId": "Dasf8n5FeHs"
  },
  {
    "id": "dakshineswar",
    "name": "श्री दक्षिणेश्वर काली मंदिर",
    "loc": "कोलकाता, पश्चिम बंगाल",
    "cat": "devi",
    "aarti": "माँ भवतारिणी काली पूजा व आरती लाइव",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@DakshineswarKaliTemple",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "vindhyachal",
    "name": "श्री माँ विंध्यवासिनी शक्तिपीठ",
    "loc": "विंध्याचल, मिर्जापुर (उ.प्र.)",
    "cat": "devi",
    "aarti": "मंगला, श्रृंगार व शयन आरती दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@adishaktimaavindhyavasini",
    "channelId": "",
    "fallbackVideoId": "FLm3Z3Wu3jk"
  },
  {
    "id": "maihar",
    "name": "श्री माँ शारदा देवी शक्तिपीठ",
    "loc": "मैहर, मध्य प्रदेश",
    "cat": "devi",
    "aarti": "माँ शारदा त्रिकूट पर्वत लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@jaymaashardaMaihar1",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "tuljabhavani",
    "name": "श्री माँ तुलजा भवानी शक्तिपीठ",
    "loc": "तुलजापुर, महाराष्ट्र",
    "cat": "devi",
    "aarti": "आई तुळजाभवानी प्रातः व सायं आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@ShriTuljaBhavani0321",
    "channelId": "",
    "fallbackVideoId": "f-MkhdKjov0"
  },
  {
    "id": "mahalaxmi_kolhapur",
    "name": "श्री महालक्ष्मी अंबाबाई शक्तिपीठ",
    "loc": "कोल्हापुर, महाराष्ट्र",
    "cat": "devi",
    "aarti": "काकड़ आरती • शेज आरती लाइव दर्शन",
    "img": "./assets/img/art_16.webp?v=150",
    "handle": "@mahalaxmilivedarshankolhapur",
    "channelId": "",
    "fallbackVideoId": "Ny25W2SDt4I"
  },
  {
    "id": "kanakadurga",
    "name": "श्री कनक दुर्गा माता शक्तिपीठ",
    "loc": "इंद्रकीलाद्री, विजयवाड़ा",
    "cat": "devi",
    "aarti": "चंडी होमम • श्री चक्र अर्चना लाइव",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@Kanakadurgatemple",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "chintpurni",
    "name": "श्री माता चिंतपूर्णी शक्तिपीठ",
    "loc": "ऊना, हिमाचल प्रदेश",
    "cat": "devi",
    "aarti": "माँ चिंतपूर्णी दरबार दैनिक लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@matachintpurnitemplelive51",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "jwala_ji",
    "name": "श्री माता ज्वाला जी शक्तिपीठ",
    "loc": "कांगड़ा, हिमाचल प्रदेश",
    "cat": "devi",
    "aarti": "अखंड ज्योति माँ ज्वाला देवी दर्शन व आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "eexfylxiISA"
  },
  {
    "id": "naina_devi",
    "name": "श्री माता नैना देवी शक्तिपीठ",
    "loc": "बिलासपुर, हिमाचल प्रदेश",
    "cat": "devi",
    "aarti": "माँ नैना देवी आरती व लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "l9Yy9qXpAKk"
  },
  {
    "id": "harsiddhi",
    "name": "श्री माँ हरसिद्धि शक्तिपीठ",
    "loc": "उज्जैन, मध्य प्रदेश",
    "cat": "devi",
    "aarti": "दीप स्तंभ संध्या महाआरती (7:00 PM)",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "hPXUKEjK_Vc"
  },
  {
    "id": "mansa_devi",
    "name": "श्री माँ मनसा देवी मंदिर",
    "loc": "हरिद्वार, उत्तराखंड",
    "cat": "devi",
    "aarti": "बिल्व पर्वत माँ मनसा देवी लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@matamansadevijilivedarshan8109",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "kalkaji",
    "name": "श्री माँ कालका जी सिद्धपीठ",
    "loc": "नई दिल्ली",
    "cat": "devi",
    "aarti": "प्रातः व संध्या माँ कालका आरती दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "Wo5-MnVZefQ"
  },
  {
    "id": "chhatarpur",
    "name": "श्री आद्या कात्यायनी छतरपुर मंदिर",
    "loc": "नई दिल्ली",
    "cat": "devi",
    "aarti": "प्रातः व संध्या माँ कात्यायनी आरती लाइव",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@JKSGROUP891",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "jhandewalan",
    "name": "श्री झंडेवालान माता मंदिर",
    "loc": "करोल बाग, नई दिल्ली",
    "cat": "devi",
    "aarti": "24×7 माँ दुर्गा व झंडेवालान लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@KrishnaGyanSagar",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "khodaldham",
    "name": "श्री खोडलधाम माता मंदिर",
    "loc": "कागवड, राजकोट (गुजरात)",
    "cat": "devi",
    "aarti": "माँ खोड़ियार दैनिक लाइव दर्शन व आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@shreekhodaldhamtrust2957",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "umiya_sidsar",
    "name": "श्री माँ उमिया माताजी मंदिर",
    "loc": "सिदसर, गुजरात",
    "cat": "devi",
    "aarti": "माँ उमिया दैनिक लाइव दर्शन व आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@UmiyadhamSidsar",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "karni_mata",
    "name": "श्री करणी माता मंदिर",
    "loc": "देशनोक, बीकानेर (राजस्थान)",
    "cat": "devi",
    "aarti": "माँ करणी आरती व लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@KarniMataLive",
    "channelId": "",
    "fallbackVideoId": "y8HfIcjm8OY"
  },
  {
    "id": "chamunda_dhamanva",
    "name": "श्री चामुंडा माताजी मंदिर",
    "loc": "गुजरात",
    "cat": "devi",
    "aarti": "माँ चामुंडा दैनिक लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@ChamundaMatajiDhamanva",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "chamundeshwari",
    "name": "श्री चामुंडेश्वरी शक्तिपीठ",
    "loc": "श्रीरंगपटना / मैसूर, कर्नाटक",
    "cat": "devi",
    "aarti": "माँ चामुंडेश्वरी विशेष पूजा व आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@chamundeshwaritemplesriran8210",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "meenakshi",
    "name": "श्री मीनाक्षी अम्मन मंदिर",
    "loc": "मदुरै, तमिलनाडु",
    "cat": "devi",
    "aarti": "माँ मीनाक्षी सुंदरेश्वर लाइव दर्शन व पूजा",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@maduraimeenakshitemplelivestre",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "saptashrungi",
    "name": "श्री सप्तशृंगी माता शक्तिपीठ",
    "loc": "वणी, नासिक, महाराष्ट्र (साढ़े तीन शक्तिपीठ)",
    "cat": "devi",
    "aarti": "प्रातः व संध्या आरती लाइव दर्शन (ऑफिशियल ट्रस्ट)",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@shreesaptashrungniwasinidevi",
    "channelId": "",
    "fallbackVideoId": "Df6hsHiXTOA"
  },
  {
    "id": "baglamukhi_bankhandi",
    "name": "श्री माँ बगलामुखी शक्तिपीठ",
    "loc": "बनखंडी, कांगड़ा, हिमाचल प्रदेश",
    "cat": "devi",
    "aarti": "दैनिक महाआरती व गर्भगृह लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@maabaglamukhiofficial",
    "channelId": "",
    "fallbackVideoId": "U16EKJKzGfE"
  },
  {
    "id": "danteshwari",
    "name": "श्री माँ दंतेश्वरी शक्तिपीठ",
    "loc": "दंतेवाड़ा, छत्तीसगढ़ (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "दैनिक आरती व शक्तिपीठ लाइव दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "@maadanteshwariofficial_dnt",
    "channelId": "",
    "fallbackVideoId": "fbZbRXQGalk"
  },
  {
    "id": "bhadrakali_kurukshetra",
    "name": "श्री माँ भद्रकाली शक्तिपीठ",
    "loc": "कुरुक्षेत्र, हरियाणा (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "प्रातः व संध्या महाआरती दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "lHqXBAzUHkc"
  },
  {
    "id": "kalighat",
    "name": "श्री कालीघाट महाकाली शक्तिपीठ",
    "loc": "कोलकाता, पश्चिम बंगाल (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "माँ काली आरती व शक्तिपीठ दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "3CuuDBFQyv0"
  },
  {
    "id": "tarapith",
    "name": "श्री तारापीठ महाश्मशान शक्तिपीठ",
    "loc": "बीरभूम, पश्चिम बंगाल (सिद्ध शक्तिपीठ)",
    "cat": "devi",
    "aarti": "माँ तारा संध्या आरती व स्तोत्र पाठ",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "DaMcu7jzf5k"
  },
  {
    "id": "chamunda_kangra",
    "name": "श्री चामुंडा देवी नंदीकेश्वर शक्तिपीठ",
    "loc": "कांगड़ा, हिमाचल प्रदेश (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "प्रातःकालीन आरती व शक्तिपीठ दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "bYrHyHqn0f0"
  },
  {
    "id": "brajeshwari_kangra",
    "name": "श्री माँ ब्रजेश्वरी (कांगड़ा देवी) शक्तिपीठ",
    "loc": "कांगड़ा, हिमाचल प्रदेश (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "नगरकोट धाम शक्तिपीठ आरती व दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "I7kerDG7Rec"
  },
  {
    "id": "gadkalika_ujjain",
    "name": "श्री माँ गढ़कालिका शक्तिपीठ",
    "loc": "उज्जैन, मध्य प्रदेश (प्राचीन शक्तिपीठ)",
    "cat": "devi",
    "aarti": "माँ गढ़कालिका आरती व गर्भगृह दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "an2KDVhf3vQ"
  },
  {
    "id": "dhari_devi",
    "name": "श्री माँ धारी देवी मंदिर",
    "loc": "श्रीनगर गढ़वाल, उत्तराखंड (चारधाम रक्षक)",
    "cat": "devi",
    "aarti": "माँ धारी देवी संध्या आरती व दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "Zfhttx7ABc4"
  },
  {
    "id": "bamleshwari",
    "name": "श्री माँ बमलेश्वरी शक्तिपीठ",
    "loc": "डोंगरगढ़, छत्तीसगढ़",
    "cat": "devi",
    "aarti": "बमलेश्वरी देवी आरती व पर्वत धाम दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "x3qJrkfLKgE"
  },
  {
    "id": "chhinnamasta_rajrappa",
    "name": "श्री माँ छिन्नमस्तिका शक्तिपीठ",
    "loc": "रजरप्पा, रामगढ़, झारखंड (सिद्ध शक्तिपीठ)",
    "cat": "devi",
    "aarti": "रजरप्पा धाम माँ छिन्नमस्तिका दर्शन व आरती",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "D3-crRlGWFU"
  },
  {
    "id": "kanchi_kamakshi",
    "name": "श्री कांची कामाक्षी अम्मन शक्तिपीठ",
    "loc": "कांचीपुरम, तमिलनाडु (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "कांची कामाक्षी अम्मन उत्सव व दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "YD4wWKpXzdc"
  },
  {
    "id": "kollur_mookambika",
    "name": "श्री कोल्लूर मूकाम्बिका देवी शक्तिपीठ",
    "loc": "कोल्लूर, कर्नाटक (सिद्ध शक्तिपीठ)",
    "cat": "devi",
    "aarti": "माँ मूकाम्बिका मंदिर लाइव दर्शन व पूजा",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "XWBH9YTQ5X4"
  },
  {
    "id": "sringeri_sharada",
    "name": "श्री श्रृंगेरी शारदाम्बा शक्तिपीठ",
    "loc": "श्रृंगेरी, कर्नाटक (आदि शंकराचार्य पीठ)",
    "cat": "devi",
    "aarti": "शारदाम्बा महापूजा व अलंकार दर्शन",
    "img": "./assets/img/art_17.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "Oqf81OeCXhs"
  },
  {
    "id": "shakambhari_devi",
    "name": "श्री माँ शाकंभरी देवी सिद्धपीठ",
    "loc": "सहारनपुर / सांभर (प्रसिद्ध शक्तिपीठ)",
    "cat": "devi",
    "aarti": "शाकंभरी माता प्रातः व संध्या आरती दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "VSDFLIY8tHs"
  },
  {
    "id": "sheetla_mata_gurugram",
    "name": "श्री शीतला माता सिद्धपीठ",
    "loc": "गुरुग्राम, हरियाणा",
    "cat": "devi",
    "aarti": "मंगला 6:00 AM • संध्या आरती 6:00 PM",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "ScCEYLZKvaw"
  },
  {
    "id": "tanot_mata",
    "name": "श्री तनोट राय माता मंदिर",
    "loc": "जैसलमेर, राजस्थान (BSF सीमा रक्षक धाम)",
    "cat": "devi",
    "aarti": "BSF जवानों द्वारा संध्या महाआरती दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "Ju4fR0D2Gdg"
  },
  {
    "id": "hinglaj_mata",
    "name": "श्री माँ हिंगलाज माता शक्तिपीठ (पाकिस्तान)",
    "loc": "बलूचिस्तान, पाकिस्तान (आद्य 51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "हिंगलाज माता आरती व शक्तिपीठ दर्शन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "hnF-OBxPmuw"
  },
  {
    "id": "guhyeshwari_nepal",
    "name": "श्री गुह्येश्वरी माता शक्तिपीठ (नेपाल)",
    "loc": "काठमांडू, नेपाल (51 शक्तिपीठ)",
    "cat": "devi",
    "aarti": "बागमती तट गुह्येश्वरी शक्तिपीठ आरती व भजन",
    "img": "./assets/img/art_14.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "ZKBXZBjyEm0"
  },
  {
    "id": "dwarkadhish",
    "name": "श्री द्वारकाधीश मंदिर (चार धाम)",
    "loc": "द्वारका, गुजरात",
    "cat": "krishna",
    "aarti": "मंगला 6:30 AM • संध्या 7:30 PM • शयन 8:30 PM",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@shridwarkadhishmandirofficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "jagannath_puri",
    "name": "श्री जगन्नाथ पुरी धाम (चार धाम)",
    "loc": "पुरी, ओडिशा",
    "cat": "krishna",
    "aarti": "मंगला आलती व 24×7 लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@JayJagannathTVofficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "tirupati",
    "name": "श्री तिरुपति बालाजी (SVBC TTD)",
    "loc": "तिरुमला, आंध्र प्रदेश",
    "cat": "krishna",
    "aarti": "सुप्रभातम • कल्याणोत्सव • सहस्रदीपालंकरण",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@svbcttd",
    "channelId": "",
    "fallbackVideoId": "eTWaPQW7rdk"
  },
  {
    "id": "tirupati_hd",
    "name": "श्री तिरुपति बालाजी (SVBC LIVE TV)",
    "loc": "तिरुमला, आंध्र प्रदेश",
    "cat": "krishna",
    "aarti": "24×7 श्रीवारी लाइव स्ट्रीमिंग व वेद पारायण",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@svbcttdlivetv",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "ayodhya_ram",
    "name": "श्री राम जन्मभूमि मंदिर, अयोध्या",
    "loc": "अयोध्या धाम, उत्तर प्रदेश",
    "cat": "krishna",
    "aarti": "दैनिक प्रातः श्रृंगार आरती लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@DoordarshanUttarPradesh",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "bankebihari",
    "name": "श्री बांके बिहारी जी मंदिर",
    "loc": "वृंदावन धाम, उत्तर प्रदेश",
    "cat": "krishna",
    "aarti": "श्रृंगार व शयन आरती लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@bankebiharilive",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "dakor",
    "name": "श्री रणछोड़रायजी मंदिर, डाकोर",
    "loc": "डाकोर, गुजरात",
    "cat": "krishna",
    "aarti": "मंगला, श्रृंगार व शयन आरती लाइव",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@RanchhodraijiLiveDarshanDakor",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "shrinathji",
    "name": "श्रीनाथजी मंदिर, नाथद्वारा",
    "loc": "नाथद्वारा, राजस्थान",
    "cat": "krishna",
    "aarti": "मंगला, राजभोग व संध्या झांकी दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ShrinathjiDarshanDAILY",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "guruvayur",
    "name": "श्री गुरुवायूर कृष्ण मंदिर",
    "loc": "गुरुवायूर, केरल",
    "cat": "krishna",
    "aarti": "दीपाराधना व प्रातः लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@guruvayur_devotees_online",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "pandharpur",
    "name": "श्री विट्ठल रुक्मिणी मंदिर",
    "loc": "पंढरपुर, महाराष्ट्र",
    "cat": "krishna",
    "aarti": "काकड़ आरती व दैनिक अलंकार दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@vitthalDarshanpandharpur",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "govinddevji",
    "name": "श्री गोविंद देव जी मंदिर",
    "loc": "जयपुर, राजस्थान",
    "cat": "krishna",
    "aarti": "मंगला व धूप झांकी लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@HariHarVibe",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_vrindavan",
    "name": "इस्कॉन वृंदावन (कृष्ण बलराम)",
    "loc": "वृंदावन, उत्तर प्रदेश",
    "cat": "krishna",
    "aarti": "मंगला आरती 4:30 AM • संध्या कीर्तन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ISKCONVrndavan",
    "channelId": "",
    "fallbackVideoId": "4xquUTeiSbM"
  },
  {
    "id": "iskcon_mayapur",
    "name": "इस्कॉन मायापुर (वर्ल्ड HQ)",
    "loc": "श्रीधाम मायापुर, पश्चिम बंगाल",
    "cat": "krishna",
    "aarti": "मंगला, दर्शन, राजभोग व संध्या आरती",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@MayapurTVOfficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_bangalore",
    "name": "इस्कॉन बैंगलोर (हरे कृष्ण हिल)",
    "loc": "बेंगलुरु, कर्नाटक",
    "cat": "krishna",
    "aarti": "राधा कृष्ण लाइव दर्शन व संकीर्तन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskconbangalore",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_juhu",
    "name": "इस्कॉन जुहू (राधा रासबिहारी)",
    "loc": "मुंबई, महाराष्ट्र",
    "cat": "krishna",
    "aarti": "4:20 AM से 9:00 PM लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ISKCONJuhuTemple",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_chowpatty",
    "name": "इस्कॉन चौपाटी (राधा गोपीनाथ)",
    "loc": "मुंबई, महाराष्ट्र",
    "cat": "krishna",
    "aarti": "दैनिक आरती व श्रीमद्भागवत कथा",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskconchowpattyhindi",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_kolkata",
    "name": "इस्कॉन कोलकाता (राधा गोविंद)",
    "loc": "कोलकाता, पश्चिम बंगाल",
    "cat": "krishna",
    "aarti": "मंगला, राजभोग व संध्या आरती लाइव",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ISKCONKolkataOfficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_hyderabad",
    "name": "इस्कॉन हैदराबाद (आबिड्स)",
    "loc": "हैदराबाद, तेलंगाना",
    "cat": "krishna",
    "aarti": "मंगला, श्रृंगार व गौर आरती लाइव",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ISKCONHyderabadAbids",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_noida",
    "name": "इस्कॉन नोएडा (गोविंद धाम)",
    "loc": "नोएडा, उत्तर प्रदेश",
    "cat": "krishna",
    "aarti": "मंगला व श्रृंगार आरती लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@ISKCONNOIDAofficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_ujjain",
    "name": "इस्कॉन उज्जैन (राधा मदनमोहन)",
    "loc": "उज्जैन, मध्य प्रदेश",
    "cat": "krishna",
    "aarti": "दैनिक दर्शन आरती व कीर्तन लाइव",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskconujjain",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_ahmedabad",
    "name": "इस्कॉन अहमदाबाद",
    "loc": "अहमदाबाद, गुजरात",
    "cat": "krishna",
    "aarti": "श्री राधा गोविंद धाम लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskconahmedabad",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_dwarka",
    "name": "इस्कॉन द्वारका (रुक्मिणी द्वारकाधीश)",
    "loc": "नई दिल्ली",
    "cat": "krishna",
    "aarti": "प्रातः व संध्या आरती लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskcon.dwarkalive",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_pune",
    "name": "इस्कॉन पुणे (NVCC / BCEC)",
    "loc": "पुणे, महाराष्ट्र",
    "cat": "krishna",
    "aarti": "लाइव कीर्तन, दर्शन व कथा",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskconpunebcec",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_jaipur",
    "name": "इस्कॉन जयपुर (गुप्त वृंदावन)",
    "loc": "जयपुर, राजस्थान",
    "cat": "krishna",
    "aarti": "श्री गिरिधारी दाऊजी लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskcon_Jaipur",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "iskcon_delhi",
    "name": "इस्कॉन दिल्ली (चिराग दिल्ली)",
    "loc": "नई दिल्ली",
    "cat": "krishna",
    "aarti": "गुरु पूजा, कीर्तन व लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "@iskcon-chirag-delhi",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "khatu_shyam",
    "name": "श्री खाटू श्याम जी मंदिर",
    "loc": "खाटूधाम, सीकर, राजस्थान",
    "cat": "krishna",
    "aarti": "मंगला • श्रृंगार • संध्या व शयन आरती दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "PXmEGX99gxM"
  },
  {
    "id": "badrinath",
    "name": "श्री बद्रीनाथ धाम (चार धाम)",
    "loc": "चमोली, उत्तराखंड (उत्तराखंड चार धाम)",
    "cat": "krishna",
    "aarti": "श्री बद्री विशाल महाआरती व दर्शन",
    "img": "./assets/img/art_17.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "B6GR46YLik0"
  },
  {
    "id": "sanwaliya_seth",
    "name": "श्री सांवलिया सेठ मंदिर",
    "loc": "मंडफिया, चित्तौड़गढ़, राजस्थान",
    "cat": "krishna",
    "aarti": "दैनिक आरती व सेठों के सेठ लाइव दर्शन",
    "img": "./assets/img/art_13.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "vG0zHBJgBGk"
  },
  {
    "id": "salangpur",
    "name": "श्री कष्टभंजन देव हनुमानजी",
    "loc": "सालंगपुर धाम, गुजरात",
    "cat": "hanuman_ganesh",
    "aarti": "मंगला, श्रृंगार व संध्या आरती लाइव",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@salangpurhanumanji",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "salasar",
    "name": "श्री सालासर बालाजी मंदिर",
    "loc": "चूरू, राजस्थान",
    "cat": "hanuman_ganesh",
    "aarti": "प्रातः व संध्या महाआरती लाइव दर्शन",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@salasarofficial",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "mahavir_patna",
    "name": "श्री महावीर मंदिर, पटना",
    "loc": "पटना, बिहार",
    "cat": "hanuman_ganesh",
    "aarti": "प्रातः से रात्रि तक 12 घंटे लाइव दर्शन",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@mahavirmandirpatna",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "bageshwar",
    "name": "श्री बागेश्वर धाम सरकार",
    "loc": "छतरपुर, मध्य प्रदेश",
    "cat": "hanuman_ganesh",
    "aarti": "श्री हनुमंत कथा व दिव्य दरबार लाइव",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@BageshwarDhamSarkar",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "balaji_dwarka",
    "name": "श्री दक्षिणमुखी बालाजी सिद्धपीठ",
    "loc": "द्वारका, नई दिल्ली",
    "cat": "hanuman_ganesh",
    "aarti": "दैनिक बालाजी आरती व सुंदरकांड लाइव",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@shribalajisidhpeethmandir9616",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "dagdusheth",
    "name": "श्रीमंत दगडूशेठ हलवाई गणपति",
    "loc": "पुणे, महाराष्ट्र",
    "cat": "hanuman_ganesh",
    "aarti": "सुप्रभातम आरती 7:30 AM • महाआरती 8:00 PM",
    "img": "./assets/img/art_15.webp?v=150",
    "handle": "@dagdushethganpati",
    "channelId": "",
    "fallbackVideoId": "lQsqiEzCiO4"
  },
  {
    "id": "siddhivinayak",
    "name": "श्री सिद्धिविनायक गणपति मंदिर",
    "loc": "प्रभादेवी, मुंबई",
    "cat": "hanuman_ganesh",
    "aarti": "काकड़ आरती व दैनिक लाइव दर्शन",
    "img": "./assets/img/art_15.webp?v=150",
    "handle": "@mayurbhakti",
    "channelId": "",
    "fallbackVideoId": "VuIcCD434Uk"
  },
  {
    "id": "hanuman_garhi",
    "name": "श्री हनुमानगढ़ी, अयोध्या धाम",
    "loc": "अयोध्या धाम, उत्तर प्रदेश",
    "cat": "hanuman_ganesh",
    "aarti": "मंगला व संध्या आरती दैनिक लाइव दर्शन",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "@Hanuman_garhi",
    "channelId": "",
    "fallbackVideoId": "_GR9b7Cf8fk"
  },
  {
    "id": "mehandipur_balaji",
    "name": "श्री मेहंदीपुर बालाजी मंदिर",
    "loc": "दौसा, राजस्थान (सिद्ध हनुमान धाम)",
    "cat": "hanuman_ganesh",
    "aarti": "प्रातः व संध्या बालाजी महाआरती दर्शन",
    "img": "./assets/img/art_11.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "kKt9_Symbqg"
  },
  {
    "id": "parmarth_ganga",
    "name": "श्री परमार्थ निकेतन गंगा आरती",
    "loc": "ऋषिकेश, उत्तराखंड",
    "cat": "ganga_other",
    "aarti": "प्रतिदिन संध्या दिव्य गंगा आरती लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@ParmarthNiketan",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "harkipauri_ganga",
    "name": "श्री हर की पौड़ी गंगा आरती",
    "loc": "हरिद्वार, उत्तराखंड (गंगा सभा)",
    "cat": "ganga_other",
    "aarti": "प्रातः व संध्या माँ गंगा महाआरती लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@ShriGangaSabhaRegHaridwar",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "kashi_ganga",
    "name": "श्री दशाश्वमेध घाट गंगा आरती",
    "loc": "काशी वाराणसी, उत्तर प्रदेश",
    "cat": "ganga_other",
    "aarti": "विश्व प्रसिद्ध संध्या गंगा आरती लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@Panditmohit255",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "shirdi",
    "name": "श्री शिरडी साईं बाबा समाधि मंदिर",
    "loc": "शिरडी, महाराष्ट्र",
    "cat": "ganga_other",
    "aarti": "काकड़ 4:30 AM • मध्याह्न • धूप व शेज आरती",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@shirdilivedarshannow",
    "channelId": "",
    "fallbackVideoId": "5gUQ7NpXGwM"
  },
  {
    "id": "vadtal",
    "name": "श्री स्वामीनारायण मंदिर, वडताल",
    "loc": "वडताल धाम, गुजरात",
    "cat": "ganga_other",
    "aarti": "24×7 लाइव गर्भगृह दर्शन व महापूजा",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@vadtaldham",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "bhuj_mandir",
    "name": "श्री स्वामीनारायण मंदिर, भुज",
    "loc": "भुज, कच्छ (गुजरात)",
    "cat": "ganga_other",
    "aarti": "नरनारायण देव व घनश्याम महाराज लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@bhujmandir",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "kalupur",
    "name": "श्री स्वामीनारायण मंदिर, कालूपुर",
    "loc": "अहमदाबाद, गुजरात",
    "cat": "ganga_other",
    "aarti": "प्रथम स्वामीनारायण मंदिर लाइव दर्शन",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@SwaminarayanLiveDarshan",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "baps_ahmedabad",
    "name": "BAPS स्वामीनारायण मंदिर",
    "loc": "शाहीबाग, अहमदाबाद",
    "cat": "ganga_other",
    "aarti": "दैनिक आरती व संध्या सत्संग लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@BAPSAhmedabad",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "maninagar",
    "name": "श्री स्वामीनारायण गादी संस्थान",
    "loc": "मणिनगर, अहमदाबाद",
    "cat": "ganga_other",
    "aarti": "दैनिक श्रृंगार दर्शन व कीर्तन लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@SwaminarayanGadi",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "rajkot_gurukul",
    "name": "श्री स्वामीनारायण गुरुकुल, राजकोट",
    "loc": "राजकोट, गुजरात",
    "cat": "ganga_other",
    "aarti": "महानिराजन आरती व कथा लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@rajkotgurukul",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "mantralayam",
    "name": "श्री राघवेंद्र स्वामी मठ, मंत्रालयम",
    "loc": "मंत्रालयम, आंध्र प्रदेश",
    "cat": "ganga_other",
    "aarti": "मूल रामदेव पूजा व रथोत्सव लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@MantralayaVahini",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "sabarimala",
    "name": "श्री अय्यप्पा स्वामी, सबरीमाला",
    "loc": "पत्तनमतिट्टा, केरल",
    "cat": "ganga_other",
    "aarti": "सन्निधानम लाइव दर्शन व पूजा",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "@SabarimalaLive",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "golden_temple",
    "name": "श्री हरिमंदिर साहिब (स्वर्ण मंदिर)",
    "loc": "अमृतसर, पंजाब (SGPC Official)",
    "cat": "ganga_other",
    "aarti": "24×7 लाइव गुरबाणी कीर्तन व हुकमनामा",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "@SGPCSriAmritsar",
    "channelId": "",
    "fallbackVideoId": ""
  },
  {
    "id": "saryu_aarti_ayodhya",
    "name": "श्री माँ सरयू महाआरती, अयोध्या",
    "loc": "राम की पैड़ी, अयोध्या धाम (उ.प्र.)",
    "cat": "ganga_other",
    "aarti": "प्रतिदिन संध्या भव्य सरयू महाआरती दर्शन",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "W05zRkapsPc"
  },
  {
    "id": "narmada_aarti",
    "name": "श्री माँ नर्मदा महाआरती",
    "loc": "महेश्वर / ग्वारीघाट जबलपुर (मध्य प्रदेश)",
    "cat": "ganga_other",
    "aarti": "प्रतिदिन संध्या माँ नर्मदा महाआरती लाइव",
    "img": "./assets/img/art_10.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "JYrl56VhxDk"
  },
  {
    "id": "shani_shingnapur",
    "name": "श्री शनि शिंगणापुर मंदिर",
    "loc": "अहमदनगर, महाराष्ट्र (स्वयंभू शनि धाम)",
    "cat": "ganga_other",
    "aarti": "श्री शनिदेव महाआरती व शिला दर्शन",
    "img": "./assets/img/art_12.webp?v=150",
    "handle": "",
    "channelId": "",
    "fallbackVideoId": "ULorARr503Q"
  }
];

  var curLiveCat = 'all';
  var curLiveQuery = '';
  var curLiveTemple = null;
  var resolveCache = {};

  function ensureLiveOverlay() {
    var ov = document.getElementById('mjLiveDarshanOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjLiveDarshanOverlay';
    ov.innerHTML =
      '<div class="mj-live-topbar">' +
        '<div class="mj-live-topbar-title"><span class="mj-live-dot"></span> लाइव मंदिर दर्शन (' + LIVE_TEMPLES.length + ' मंदिर)</div>' +
        '<button type="button" id="mjLiveCloseBtn" class="mj-live-back-btn">← वापस</button>' +
      '</div>' +
      '<div class="mj-live-scroll">' +
        '<div id="mjLivePlayerStage">' +
          '<div class="mj-live-iframe-wrap">' +
            '<div id="mjLiveLoader" class="mj-live-loader"><span>🕉️ लाइव दर्शन कनेक्ट हो रहा है...</span></div>' +
            '<iframe id="mjLiveIframe" src="about:blank" title="Live Temple Darshan" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
          '</div>' +
          '<div class="mj-live-player-meta">' +
            '<div>' +
              '<div id="mjLiveNowName" class="mj-live-player-name"></div>' +
              '<div id="mjLiveNowSub" class="mj-live-player-sub"></div>' +
            '</div>' +
            '<div class="mj-live-player-btns">' +
              '<button type="button" id="mjLivePlayPauseBtn" class="mj-live-ctrl-btn" title="प्ले / पॉज़">⏸ पॉज़</button>' +
              '<button type="button" id="mjLiveMuteBtn" class="mj-live-ctrl-btn" title="आवाज़ बंद/चालू">🔊 आवाज़</button>' +
              '<button type="button" id="mjLiveFullBtn" class="mj-live-ctrl-btn" title="फुल डिस्प्ले">⛶ फुल स्क्रीन</button>' +
              '<button type="button" id="mjLiveRefreshBtn" class="mj-live-back-btn">🔄 रिफ्रेश</button>' +
              '<button type="button" id="mjLiveStopPlayerBtn" class="mj-live-back-btn">✕ बंद</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mj-live-search-wrap">' +
          '<input id="mjLiveSearchInput" type="search" placeholder="🔍 मंदिर या शहर खोजें (उज्जैन, कामाख्या, वैष्णो देवी, केदारनाथ, ज्वाला जी...)" class="mj-live-search-inp" />' +
        '</div>' +
        '<div class="mj-live-pill-row">' +
          '<button type="button" class="mj-live-filter-btn active" data-cat="all">🛕 सभी (' + LIVE_TEMPLES.length + ')</button>' +
          '<button type="button" class="mj-live-filter-btn" data-cat="jyotirlinga">🔱 सभी 12 ज्योतिर्लिंग + पशुपतिनाथ (13)</button>' +
          '<button type="button" class="mj-live-filter-btn" data-cat="devi">🌺 शक्तिपीठ / माता रानी (44)</button>' +
          '<button type="button" class="mj-live-filter-btn" data-cat="krishna">🦚 कृष्ण / राम / चारधाम (28)</button>' +
          '<button type="button" class="mj-live-filter-btn" data-cat="hanuman_ganesh">🚩 हनुमान / गणेश (9)</button>' +
          '<button type="button" class="mj-live-filter-btn" data-cat="ganga_other">🪔 गंगा / सरयू / नर्मदा व अन्य (16)</button>' +
        '</div>' +
        '<div id="mjLiveCardGrid" class="mj-live-grid"></div>' +
      '</div>';
    document.body.appendChild(ov);

    document.getElementById('mjLiveCloseBtn').onclick = function () {
      window.mjCloseLiveDarshanHub();
    };
    document.getElementById('mjLiveStopPlayerBtn').onclick = function () {
      stopLivePlayer();
    };
    var _livePaused = false;
    var _liveMuted = false;
    function postYtCmd(func) {
      var ifr = document.getElementById('mjLiveIframe');
      if (!ifr || !ifr.contentWindow) return;
      try {
        ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: [] }), '*');
      } catch (e) {}
    }
    var ppBtn = document.getElementById('mjLivePlayPauseBtn');
    if (ppBtn) {
      ppBtn.onclick = function () {
        _livePaused = !_livePaused;
        postYtCmd(_livePaused ? 'pauseVideo' : 'playVideo');
        ppBtn.textContent = _livePaused ? '▶ प्ले' : '⏸ पॉज़';
      };
    }
    var muBtn = document.getElementById('mjLiveMuteBtn');
    if (muBtn) {
      muBtn.onclick = function () {
        _liveMuted = !_liveMuted;
        postYtCmd(_liveMuted ? 'mute' : 'unMute');
        muBtn.textContent = _liveMuted ? '🔇 म्यूट' : '🔊 आवाज़';
      };
    }
    var fsBtn = document.getElementById('mjLiveFullBtn');
    if (fsBtn) {
      fsBtn.onclick = function () {
        var stg = document.getElementById('mjLivePlayerStage');
        var wrap = stg ? stg.querySelector('.mj-live-iframe-wrap') : null;
        if (!stg) return;
        var isCinema = stg.classList.contains('mj-live-cinema-fs');
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
          stg.classList.remove('mj-live-cinema-fs');
          fsBtn.textContent = '⛶ फुल स्क्रीन';
          return;
        }
        if (isCinema) {
          stg.classList.remove('mj-live-cinema-fs');
          fsBtn.textContent = '⛶ फुल स्क्रीन';
          return;
        }
        stg.classList.add('mj-live-cinema-fs');
        fsBtn.textContent = '🗗 सामान्य';
        if (wrap && (wrap.requestFullscreen || wrap.webkitRequestFullscreen)) {
          try { (wrap.requestFullscreen || wrap.webkitRequestFullscreen).call(wrap).catch(function(){}); } catch (e) {}
        }
      };
    }
    document.getElementById('mjLiveRefreshBtn').onclick = function () {
      if (curLiveTemple) {
        _livePaused = false;
        if (ppBtn) ppBtn.textContent = '⏸ पॉज़';
        delete resolveCache[curLiveTemple.id];
        playTempleLive(curLiveTemple);
      }
    };
    var sInp = document.getElementById('mjLiveSearchInput');
    if (sInp) {
      sInp.addEventListener('input', function () {
        curLiveQuery = (sInp.value || '').trim().toLowerCase();
        renderLiveCards();
      });
    }
    ov.querySelectorAll('.mj-live-filter-btn').forEach(function (btn) {
      btn.onclick = function () {
        curLiveCat = btn.getAttribute('data-cat') || 'all';
        ov.querySelectorAll('.mj-live-filter-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderLiveCards();
      };
    });

    return ov;
  }

  function stopLivePlayer() {
    curLiveTemple = null;
    var stage = document.getElementById('mjLivePlayerStage');
    var ifr = document.getElementById('mjLiveIframe');
    if (ifr) ifr.src = 'about:blank';
    if (stage) { stage.classList.remove('active'); stage.classList.remove('mj-live-cinema-fs'); }
    var fsB = document.getElementById('mjLiveFullBtn'); if (fsB) fsB.textContent = '⛶ फुल स्क्रीन';
    renderLiveCards();
  }

  async function playTempleLive(temple) {
    if (!temple) return;
    curLiveTemple = temple;
    if (typeof window.dmStopAllAudio === 'function') {
      try { window.dmStopAllAudio(); } catch (e) {}
    }

    var stage = document.getElementById('mjLivePlayerStage');
    var loader = document.getElementById('mjLiveLoader');
    var ifr = document.getElementById('mjLiveIframe');
    var nm = document.getElementById('mjLiveNowName');
    var sub = document.getElementById('mjLiveNowSub');

    if (stage) stage.classList.add('active');
    if (loader) {
      loader.style.display = 'flex';
      loader.innerHTML = '<span>🕉️ ' + temple.name + ' का लाइव / दर्शन लोड हो रहा है...</span>';
    }
    if (nm) nm.textContent = '🔴 ' + temple.name + ' (' + temple.loc + ')';
    if (sub) sub.textContent = '⏰ ' + temple.aarti;
    renderLiveCards();

    var scroller = document.querySelector('#mjLiveDarshanOverlay .mj-live-scroll');
    if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });

    var resolved = resolveCache[temple.id];
    if (!resolved && (temple.channelId || temple.handle)) {
      try {
        var qs = temple.channelId
          ? ('channelId=' + encodeURIComponent(temple.channelId))
          : ('handle=' + encodeURIComponent(temple.handle));
        var res = await fetch('/api/live-darshan/resolve?' + qs);
        resolved = await res.json();
        if (resolved && resolved.ok) resolveCache[temple.id] = resolved;
      } catch (e) {
        resolved = null;
      }
    }

    var embedUrl = '';
    var commonParams = 'autoplay=1&controls=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&fs=1';
    if (resolved && resolved.liveVideoId) {
      embedUrl = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(resolved.liveVideoId) + '?' + commonParams;
      if (sub) sub.textContent = '🔴 अभी लाइव प्रसारण जारी है • ' + temple.aarti;
    } else if (resolved && resolved.latestVideoId) {
      embedUrl = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(resolved.latestVideoId) + '?' + commonParams;
      if (sub) sub.textContent = '🪔 अभी लाइव बंद है — इस मंदिर का पिछला लाइव दर्शन / आरती चल रही है • ' + temple.aarti;
    } else if (temple.fallbackVideoId) {
      embedUrl = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(temple.fallbackVideoId) + '?' + commonParams;
      if (sub) sub.textContent = '🪔 इस मंदिर का रिकॉर्डेड लाइव दर्शन / आरती चल रही है • ' + temple.aarti;
    } else if (resolved && resolved.channelId) {
      embedUrl = 'https://www.youtube-nocookie.com/embed/live_stream?channel=' + encodeURIComponent(resolved.channelId) + '&' + commonParams;
    } else if (temple.channelId) {
      embedUrl = 'https://www.youtube-nocookie.com/embed/live_stream?channel=' + encodeURIComponent(temple.channelId) + '&' + commonParams;
    }

    if (ifr && embedUrl) {
      ifr.onload = function () {
        if (loader) loader.style.display = 'none';
      };
      ifr.src = embedUrl;
      setTimeout(function () { if (loader) loader.style.display = 'none'; }, 3000);
    } else if (loader) {
      loader.innerHTML = '<span>⚠️ इस समय लाइव स्ट्रीम उपलब्ध नहीं है। कृपया कुछ देर बाद "🔄 रिफ्रेश" दबाएँ।</span>';
    }
  }

  var DHAM_WIKI_MAP = {"mahakaleshwar": "Mahakaleshwar_Jyotirlinga", "somnath": "Somnath_temple", "kashi": "Kashi_Vishwanath_Temple", "omkareshwar": "Omkareshwar_Temple", "srisailam": "Mallikarjuna_Temple,_Srisailam", "trimbakeshwar": "Trimbakeshwar_Shiva_Temple", "baidyanath": "Baidyanath_Temple", "kedarnath": "Kedarnath_Temple", "bhimashankar": "Bhimashankar_Temple", "nageshwar": "Nageshvara_Jyotirlinga", "rameswaram": "Ramanathaswamy_Temple", "grishneshwar": "Grishneshwar_Temple", "pashupatinath": "Pashupatinath_Temple", "vaishnodevi": "Vaishno_Devi", "ambaji": "Ambaji", "pavagadh": "Kalika_Mata_Temple,_Pavagadh", "kamakhya": "Kamakhya_Temple", "dakshineswar": "Dakshineswar_Kali_Temple", "vindhyachal": "Vindhyachal", "maihar": "Sharda_Devi_Temple,_Maihar", "tuljabhavani": "Tulja_Bhavani_Temple", "mahalaxmi_kolhapur": "Mahalakshmi_Temple,_Kolhapur", "kanakadurga": "Kanaka_Durga_Temple", "chintpurni": "Chintpurni", "jwala_ji": "Jwalamukhi_Temple", "naina_devi": "Naina_Devi_Temple", "harsiddhi": "Harsiddhi_Temple", "mansa_devi": "Mansa_Devi_Temple,_Haridwar", "kalkaji": "Kalkaji_Mandir", "chhatarpur": "Chhatarpur_Temple", "jhandewalan": "Jhandewalan_Temple", "khodaldham": "Khodaldham", "umiya_sidsar": "Umiya_Mata", "karni_mata": "Karni_Mata_Temple", "chamunda_dhamanva": "Chotila", "chamundeshwari": "Chamundeshwari_Temple", "meenakshi": "Meenakshi_Temple", "saptashrungi": "Saptashrungi", "baglamukhi_bankhandi": "Baglamukhi_Temple,_Bankhandi", "danteshwari": "Danteshwari_Temple", "bhadrakali_kurukshetra": "Bhadrakali_Temple,_Kurukshetra", "kalighat": "Kalighat_Kali_Temple", "tarapith": "Tarapith", "chamunda_kangra": "Chamunda_Devi_Temple,_Kangra", "brajeshwari_kangra": "Vajreshwari_Temple,_Kangra", "gadkalika_ujjain": "Gadkalika_Temple", "dhari_devi": "Dhari_Devi_Temple", "bamleshwari": "Bambleshwari_Temple", "chhinnamasta_rajrappa": "Chhinnamasta_Temple,_Rajrappa", "kanchi_kamakshi": "Kamakshi_Amman_Temple", "kollur_mookambika": "Mookambika_Temple", "sringeri_sharada": "Sringeri_Sharada_Peetham", "shakambhari_devi": "Shakumbhari_Devi_Temple,_Saharanpur", "sheetla_mata_gurugram": "Sheetla_Mata_Mandir_Gurgaon", "tanot_mata": "Tanot_Mata", "hinglaj_mata": "Hinglaj_Mata_Mandir", "guhyeshwari_nepal": "Guhyeshwari_Temple", "dwarkadhish": "Dwarkadhish_Temple", "jagannath_puri": "Jagannath_Temple,_Puri", "tirupati": "Venkateswara_Temple,_Tirumala", "tirupati_hd": "Tirumala_Venkateswara_Temple", "ayodhya_ram": "Ram_Mandir", "bankebihari": "Banke_Bihari_Temple", "dakor": "Ranchhodrai_Temple,_Dakor", "shrinathji": "Shrinathji_Temple", "guruvayur": "Guruvayur_Temple", "pandharpur": "Vithoba_Temple,_Pandharpur", "govinddevji": "Govind_Dev_Ji_Temple", "iskcon_vrindavan": "Krishna_Balaram_Mandir", "iskcon_mayapur": "Temple_of_the_Vedic_Planetarium,_Mayapur", "iskcon_bangalore": "ISKCON_Temple_Bangalore", "iskcon_juhu": "ISKCON_Temple,_Mumbai", "iskcon_chowpatty": "Sri_Sri_Radha_Gopinath_Mandir", "iskcon_kolkata": "ISKCON_Temple,_Kolkata", "iskcon_hyderabad": "ISKCON_Temple,_Hyderabad", "iskcon_noida": "ISKCON_Temple,_Noida", "iskcon_ujjain": "ISKCON_Temple,_Ujjain", "iskcon_ahmedabad": "ISKCON_Temple,_Ahmedabad", "iskcon_dwarka": "ISKCON_Temple,_Delhi", "iskcon_pune": "ISKCON_NVCC_Temple", "iskcon_jaipur": "ISKCON_Temple,_Jaipur", "iskcon_delhi": "ISKCON_Temple,_Delhi", "khatu_shyam": "Khatu_Shyam_Temple", "badrinath": "Badrinath_Temple", "sanwaliya_seth": "Sanwaliaji_Temple", "salangpur": "Kashtabhanjan_Hanuman_Temple,_Sarangpur", "salasar": "Salasar_Balaji", "mahavir_patna": "Mahavir_Mandir,_Patna", "bageshwar": "Bageshwar_Dham_Sarkar", "balaji_dwarka": "Hanuman_Temple,_Connaught_Place", "dagdusheth": "Dagadusheth_Halwai_Ganapati_Temple", "siddhivinayak": "Siddhivinayak_Temple,_Mumbai", "hanuman_garhi": "Hanuman_Garhi,_Ayodhya", "mehandipur_balaji": "Mehandipur_Balaji_Temple", "parmarth_ganga": "Parmarth_Niketan", "harkipauri_ganga": "Har_Ki_Pauri", "kashi_ganga": "Dashashwamedh_Ghat", "shirdi": "Sai_Baba_of_Shirdi", "vadtal": "Swaminarayan_Mandir,_Vadtal", "bhuj_mandir": "Shri_Swaminarayan_Mandir,_Bhuj", "kalupur": "Shri_Swaminarayan_Mandir,_Ahmedabad", "baps_ahmedabad": "BAPS_Shri_Swaminarayan_Mandir_Ahmedabad", "maninagar": "Swaminarayan_Gadi", "rajkot_gurukul": "Shree_Swaminarayan_Gurukul", "mantralayam": "Mantralayam", "sabarimala": "Sabarimala_Temple", "golden_temple": "Golden_Temple", "saryu_aarti_ayodhya": "Ram_Ki_Paidi", "narmada_aarti": "Gwarighat", "shani_shingnapur": "Shani_Shingnapur"};
  var DHAM_PHOTO_STORE = 'mj_v169_dham_photos';
  var _dhamPhotoCache = (function () {
    try { return JSON.parse(localStorage.getItem(DHAM_PHOTO_STORE) || '{}') || {}; } catch (e) { return {}; }
  })();
  var _dhamInFlight = {};
  var _dhamSaveTimer = null;
  function saveDhamCache() {
    clearTimeout(_dhamSaveTimer);
    _dhamSaveTimer = setTimeout(function () {
      try { localStorage.setItem(DHAM_PHOTO_STORE, JSON.stringify(_dhamPhotoCache)); } catch (e) {}
    }, 600);
  }
  function fetchRealDhamPhoto(temple, imgEl) {
    if (!temple || !imgEl) return;
    var cached = _dhamPhotoCache[temple.id];
    if (cached && cached !== 'none') {
      if (imgEl.src !== cached) imgEl.src = cached;
      return;
    }
    if (cached === 'none' || _dhamInFlight[temple.id]) return;
    _dhamInFlight[temple.id] = true;
    var wikiTitle = DHAM_WIKI_MAP[temple.id];
    if (!wikiTitle) { _dhamInFlight[temple.id] = false; return; }
    var url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(wikiTitle);
    fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var src = data && data.thumbnail && data.thumbnail.source ? data.thumbnail.source : '';
        if (src) {
          // Request crisp 480px width thumbnail from Wikimedia Commons
          src = src.replace(/\/\d+px-/, '/480px-');
          _dhamPhotoCache[temple.id] = src;
          saveDhamCache();
          if (imgEl && imgEl.isConnected) imgEl.src = src;
          return;
        }
        // Fallback: Wikipedia search query for temple photo
        var qUrl = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' +
          encodeURIComponent(wikiTitle.replace(/_/g, ' ')) +
          '&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=480&format=json&origin=*';
        return fetch(qUrl)
          .then(function (r2) { return r2.ok ? r2.json() : null; })
          .then(function (d2) {
            var pages = d2 && d2.query && d2.query.pages ? Object.values(d2.query.pages) : [];
            var src2 = pages[0] && pages[0].thumbnail && pages[0].thumbnail.source ? pages[0].thumbnail.source : '';
            if (src2) {
              _dhamPhotoCache[temple.id] = src2;
              saveDhamCache();
              if (imgEl && imgEl.isConnected) imgEl.src = src2;
            } else {
              _dhamPhotoCache[temple.id] = 'none';
              saveDhamCache();
            }
          });
      })
      .catch(function () {})
      .finally(function () { _dhamInFlight[temple.id] = false; });
  }
  var _dhamObserver = null;
  function observeDhamImg(imgEl, temple) {
    if (!imgEl || !temple) return;
    if (_dhamPhotoCache[temple.id] && _dhamPhotoCache[temple.id] !== 'none') {
      imgEl.src = _dhamPhotoCache[temple.id];
      return;
    }
    if ('IntersectionObserver' in window) {
      if (!_dhamObserver) {
        _dhamObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var el = en.target;
            _dhamObserver.unobserve(el);
            if (el._mjTemple) fetchRealDhamPhoto(el._mjTemple, el);
          });
        }, { rootMargin: '220px 0px' });
      }
      imgEl._mjTemple = temple;
      _dhamObserver.observe(imgEl);
    } else {
      fetchRealDhamPhoto(temple, imgEl);
    }
  }

  function renderLiveCards() {
    var grid = document.getElementById('mjLiveCardGrid');
    if (!grid) return;
    var list = LIVE_TEMPLES.filter(function (t) {
      var catOk = (curLiveCat === 'all' || t.cat === curLiveCat);
      if (!catOk) return false;
      if (!curLiveQuery) return true;
      var hay = (t.name + ' ' + t.loc + ' ' + t.aarti + ' ' + t.id + ' ' + (t.handle || '')).toLowerCase();
      return hay.indexOf(curLiveQuery) !== -1;
    });
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:24px;color:#5A3A1A;font-weight:700;">कोई मंदिर नहीं मिला — कृपया दूसरा नाम खोजें।</div>';
      return;
    }
    list.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'mj-live-card' + (curLiveTemple && curLiveTemple.id === t.id ? ' playing' : '');
      var badgeText = t.handle ? 'LIVE / दर्शन' : 'दर्शन / आरती';
      card.innerHTML =
        '<div class="mj-live-thumb">' +
          '<img class="mj-live-dham-img" src="' + ((_dhamPhotoCache[t.id] && _dhamPhotoCache[t.id] !== 'none') ? _dhamPhotoCache[t.id] : t.img) + '" data-fallback="' + t.img + '" alt="' + t.name + '" loading="lazy" decoding="async" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" />' +
          '<span class="mj-live-badge"><span class="mj-live-dot" style="width:6px;height:6px;background:#fff;"></span> ' + badgeText + '</span>' +
        '</div>' +
        '<div class="mj-live-card-body">' +
          '<div class="mj-live-card-title">' + t.name + '</div>' +
          '<div class="mj-live-card-loc">📍 ' + t.loc + '</div>' +
          '<div class="mj-live-card-time">' + t.aarti + '</div>' +
          '<div class="mj-live-watch-cta"><span>' + (curLiveTemple && curLiveTemple.id === t.id ? '🔴 चल रहा है' : '▶ दर्शन देखें') + '</span></div>' +
        '</div>';
      card.onclick = function () { playTempleLive(t); };
      grid.appendChild(card);
      var dImg = card.querySelector('.mj-live-dham-img');
      if (dImg) observeDhamImg(dImg, t);
    });
  }

  window.mjOpenLiveDarshanHub = function () {
    var ov = ensureLiveOverlay();
    ov.classList.add('open');
    renderLiveCards();
    document.querySelectorAll('#mjLuxuryBottomDock .mj-dock-btn').forEach(function (b) {
      b.classList.toggle('active', b.id === 'mjDock_live');
    });
    try { history.pushState({ mjLiveHub: true }, '', '#live'); } catch (e) {}
  };

  window.mjCloseLiveDarshanHub = function () {
    stopLivePlayer();
    var ov = document.getElementById('mjLiveDarshanOverlay');
    if (ov) ov.classList.remove('open');
    var liveBtn = document.getElementById('mjDock_live');
    if (liveBtn) liveBtn.classList.remove('active');
  };

  var _origDockGoV97 = window.mjDockGo;
  if (typeof _origDockGoV97 === 'function') {
    window.mjDockGo = function (tab) {
      window.mjCloseLiveDarshanHub();
      return _origDockGoV97.apply(this, arguments);
    };
  }

  var _origStepBackV97 = window.mjStepBack;
  if (typeof _origStepBackV97 === 'function') {
    window.mjStepBack = function () {
      var ov = document.getElementById('mjLiveDarshanOverlay');
      if (ov && ov.classList.contains('open')) {
        if (curLiveTemple) {
          stopLivePlayer();
          return true;
        }
        window.mjCloseLiveDarshanHub();
        return true;
      }
      return _origStepBackV97.apply(this, arguments);
    };
  }
})();
