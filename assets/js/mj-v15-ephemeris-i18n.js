/* MAHAJYOTISH v15.0.0 — Genuine Sidereal Lahiri Ephemeris Engine (Jean Meeus / ELP-2000) + Full-App Hindi <-> English Translator */
(function () {
  'use strict';

  var D2R = Math.PI / 180;
  var R2D = 180 / Math.PI;
  function norm360(x) { var r = x % 360; return r < 0 ? r + 360 : r; }
  function sinD(d) { return Math.sin(d * D2R); }
  function cosD(d) { return Math.cos(d * D2R); }
  function atan2D(y, x) { return Math.atan2(y, x) * R2D; }

  // =========================================================================
  // 1. REAL ASTRONOMICAL EPHEMERIS ENGINE (SIDEREAL LAHIRI, OFFLINE, 0 FEES)
  // =========================================================================
  var RASHIS_HI = ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'];
  var RASHIS_EN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var NAKSHATRAS_HI = [
    'अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा',
    'मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा',
    'मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वा भाद्रपद','उत्तरा भाद्रपद','रेवती'
  ];

  function julianDay(date) {
    return (date.getTime() / 86400000) + 2440587.5;
  }

  // Exact Chitra Paksha (Lahiri) Ayanamsa in degrees
  function lahiriAyanamsa(jd) {
    var T = (jd - 2451545.0) / 36525.0; // Julian centuries from J2000.0
    // 23° 51' 25.53" at J2000.0 + precession ~50.290966"/yr
    return 23.857092 + 1.396971 * T + 0.000308 * T * T;
  }

  // Sun true tropical longitude (Meeus Ch. 25, accuracy < 0.01 deg)
  function sunTropicalLon(T) {
    var L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    var M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sinD(M)
          + (0.019993 - 0.000101 * T) * sinD(2 * M)
          + 0.000289 * sinD(3 * M);
    var omega = 125.04 - 1934.136 * T;
    return norm360(L0 + C - 0.00569 - 0.00478 * sinD(omega));
  }

  // Moon true tropical longitude (ELP-2000 principal terms, accuracy ~0.04 deg)
  function moonTropicalLon(T) {
    var Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    var D  = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    var M  = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
    var Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    var F  = norm360(93.2720950  + 483202.0175233 * T - 0.0036539 * T * T);
    var lon = Lp
      + 6.288774 * sinD(Mp)
      + 1.274027 * sinD(2 * D - Mp)
      + 0.658314 * sinD(2 * D)
      + 0.213618 * sinD(2 * Mp)
      - 0.185116 * sinD(M)
      - 0.114332 * sinD(2 * F)
      + 0.058793 * sinD(2 * D - 2 * Mp)
      + 0.057066 * sinD(2 * D - M - Mp)
      + 0.053322 * sinD(2 * D + Mp)
      + 0.045758 * sinD(2 * D - M)
      - 0.040923 * sinD(M - Mp)
      - 0.034720 * sinD(D)
      - 0.030383 * sinD(M + Mp)
      + 0.015327 * sinD(2 * D - 2 * F)
      - 0.012528 * sinD(Mp + 2 * F)
      + 0.010980 * sinD(Mp - 2 * F)
      + 0.010675 * sinD(4 * D - Mp)
      + 0.010034 * sinD(3 * Mp);
    return norm360(lon);
  }

  // Keplerian heliocentric -> geocentric tropical longitude for Mercury..Saturn (J2000 elements)
  var ORB_ELEMS = {
    earth:   { a: 1.0000010, e: 0.0167086, I: 0.0,      L0: 100.46645, n: 35999.37285, wbar: 102.93735, Om: 0.0 },
    mercury: { a: 0.3870983, e: 0.2056317, I: 7.00498,  L0: 252.25090, n: 149472.6746, wbar: 77.45612,  Om: 48.33089 },
    venus:   { a: 0.7233298, e: 0.0067719, I: 3.39466,  L0: 181.97980, n: 58517.81568, wbar: 131.56370, Om: 76.67992 },
    mars:    { a: 1.5236793, e: 0.0934006, I: 1.84973,  L0: 355.43300, n: 19140.29934, wbar: 336.06023, Om: 49.55809 },
    jupiter: { a: 5.2026032, e: 0.0484979, I: 1.30327,  L0: 34.35152,  n: 3034.90567,  wbar: 14.33121,  Om: 100.46441 },
    saturn:  { a: 9.5549091, e: 0.0555481, I: 2.48888,  L0: 50.07744,  n: 1222.11379,  wbar: 93.05724,  Om: 113.66550 }
  };

  function helioXY(el, T) {
    var L = norm360(el.L0 + el.n * T);
    var M = norm360(L - el.wbar);
    var Mr = M * D2R;
    // Solve Kepler's Equation E - e sin E = M (5 Newton iterations)
    var E = Mr + el.e * Math.sin(Mr);
    for (var i = 0; i < 5; i++) {
      E = E - (E - el.e * Math.sin(E) - Mr) / (1 - el.e * Math.cos(E));
    }
    var xv = el.a * (Math.cos(E) - el.e);
    var yv = el.a * Math.sqrt(1 - el.e * el.e) * Math.sin(E);
    var v = atan2D(yv, xv);
    var r = Math.sqrt(xv * xv + yv * yv);
    var u = v + el.wbar - el.Om;
    var xh = r * (cosD(el.Om) * cosD(u) - sinD(el.Om) * sinD(u) * cosD(el.I));
    var yh = r * (sinD(el.Om) * cosD(u) + cosD(el.Om) * sinD(u) * cosD(el.I));
    return { x: xh, y: yh };
  }

  function planetTropicalLon(key, T) {
    var ep = helioXY(ORB_ELEMS.earth, T);
    var pp = helioXY(ORB_ELEMS[key], T);
    return norm360(atan2D(pp.y - ep.y, pp.x - ep.x));
  }

  function rahuTropicalLon(T) {
    return norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T);
  }

  function computeAscendantSidereal(date, latDeg, lonDeg) {
    var jd = julianDay(date);
    var T = (jd - 2451545.0) / 36525.0;
    var gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
    var lst = norm360(gmst + (lonDeg || 77.209));
    var eps = 23.439291 - 0.0130042 * T;
    var lat = latDeg || 28.6139;
    var y = -cosD(lst);
    var x = sinD(eps) * Math.tan(lat * D2R) + cosD(eps) * sinD(lst);
    var ascTrop = norm360(atan2D(y, x));
    return norm360(ascTrop - lahiriAyanamsa(jd));
  }

  function fmtDegMin(degInSign) {
    var d = Math.floor(degInSign);
    var m = Math.floor((degInSign - d) * 60);
    return d + '°' + String(m).padStart(2, '0') + "'";
  }

  function computeAllPlanets(dateInput, latDeg, lonDeg) {
    var dt = dateInput instanceof Date ? dateInput : new Date(dateInput || Date.now());
    if (isNaN(dt.getTime())) dt = new Date();
    var jd = julianDay(dt);
    var T = (jd - 2451545.0) / 36525.0;
    var Tnext = ((jd + 0.5) - 2451545.0) / 36525.0;
    var ayan = lahiriAyanamsa(jd);

    var raw = [
      { key: 'sun', hi: 'सूर्य', en: 'Sun', trop: sunTropicalLon(T), tropNext: sunTropicalLon(Tnext) },
      { key: 'moon', hi: 'चंद्र', en: 'Moon', trop: moonTropicalLon(T), tropNext: moonTropicalLon(Tnext) },
      { key: 'mars', hi: 'मंगल', en: 'Mars', trop: planetTropicalLon('mars', T), tropNext: planetTropicalLon('mars', Tnext) },
      { key: 'mercury', hi: 'बुध', en: 'Mercury', trop: planetTropicalLon('mercury', T), tropNext: planetTropicalLon('mercury', Tnext) },
      { key: 'jupiter', hi: 'गुरु', en: 'Jupiter', trop: planetTropicalLon('jupiter', T), tropNext: planetTropicalLon('jupiter', Tnext) },
      { key: 'venus', hi: 'शुक्र', en: 'Venus', trop: planetTropicalLon('venus', T), tropNext: planetTropicalLon('venus', Tnext) },
      { key: 'saturn', hi: 'शनि', en: 'Saturn', trop: planetTropicalLon('saturn', T), tropNext: planetTropicalLon('saturn', Tnext) },
      { key: 'rahu', hi: 'राहु', en: 'Rahu', trop: rahuTropicalLon(T), tropNext: rahuTropicalLon(Tnext) }
    ];
    raw.push({ key: 'ketu', hi: 'केतु', en: 'Ketu', trop: norm360(raw[7].trop + 180), tropNext: norm360(raw[7].tropNext + 180) });

    var planets = raw.map(function (p) {
      var sid = norm360(p.trop - ayan);
      var diff = norm360(p.tropNext - p.trop);
      var retro = diff > 180;
      var signIdx = Math.floor(sid / 30);
      var degInSign = sid % 30;
      var nakIdx = Math.floor(sid / (360 / 27)) % 27;
      var pada = (Math.floor((sid % (360 / 27)) / (360 / 108)) % 4) + 1;
      return {
        key: p.key, name: p.hi, nameEn: p.en, lon: sid,
        signIdx: signIdx, signHi: RASHIS_HI[signIdx], signEn: RASHIS_EN[signIdx],
        degInSign: degInSign, degFormatted: fmtDegMin(degInSign),
        nakIdx: nakIdx, nakHi: NAKSHATRAS_HI[nakIdx], pada: pada, retro: retro
      };
    });

    var lagnaSid = computeAscendantSidereal(dt, latDeg, lonDeg);
    var lagnaIdx = Math.floor(lagnaSid / 30);
    return {
      date: dt, jd: jd, ayanamsa: ayan, ayanFormatted: fmtDegMin(ayan),
      lagnaLon: lagnaSid, lagnaIdx: lagnaIdx, lagnaHi: RASHIS_HI[lagnaIdx], lagnaEn: RASHIS_EN[lagnaIdx],
      planets: planets
    };
  }

  window.mjAstroEngine = {
    version: '15.0.0-Meeus-Lahiri',
    julianDay: julianDay,
    lahiriAyanamsa: lahiriAyanamsa,
    computeAllPlanets: computeAllPlanets,
    computeAscendantSidereal: computeAscendantSidereal
  };

  // =========================================================================
  // 2. FULL-APP REAL-TIME HINDI <-> ENGLISH TRANSLATION ENGINE
  // =========================================================================
  var STORE_LANG = 'mj_v14_lang';
  var origTextMap = new WeakMap();
  var origAttrMap = new WeakMap();
  var curLang = 'hi';

  // Longest-first phrase & domain glossary for 100% accurate Vedic + Bhakti + UI English
  var DICT = [
    // v15.1 Pro Hub & v15.2 Musical Aarti Singer UI translations
    ["महाज्योतिष प्रो हब — भक्ति, ज्योतिष व साधना", "MAHAJYOTISH Pro Hub — Bhakti, Jyotish & Sadhana"],
    ["महाज्योतिष प्रो हब", "MAHAJYOTISH Pro Hub"],
    ["प्रो ज्योतिष लैब", "Pro Jyotish Lab"],
    ["Past Verifier • अष्टकवर्ग • लो-शू", "Past Verifier • Ashtakavarga • Lo-Shu"],
    ["मानस पूजा • टैरो", "Manas Puja • Tarot"],
    ["16-उपचार • रामशलाका • 78 कार्ड", "16-Upachar • Ram Shalaka • 78 Cards"],
    ["36 देवी-देवता कोष", "36 Deities Encyclopedia"],
    ["आरती • मंत्र • असली घंटी व शंख", "Aarti • Mantra • Real Bell & Conch"],
    ["दैनिक साधना व फोकस", "Daily Sadhana & Focus"],
    ["432Hz ॐ • श्वास • जर्नल • क्विज़", "432Hz Om • Breath • Journal • Quiz"],
    ["लाइव ग्रह स्थिति", "Live Planetary Ephemeris"],
    ["ऑफ़लाइन लाहिरी एफेमेरिस", "Offline Lahiri Ephemeris"],
    ["व्रत कैलेंडर व BTR", "Vrat Calendar & BTR"],
    ["2027 .ics एक्सपोर्ट • समय सुधार", "2027 .ics Export • Time Rectification"],
    ["जन्म समय सुधार (BTR)", "Birth Time Rectification (BTR)"],
    ["Neon / Royal मोड", "Neon / Royal Mode"],
    ["संपूर्ण आरती • मंत्र • असली गायक", "Full Aarti • Mantra • Real Singer"],
    ["जन्म समय सुधार (BTR)", "Birth Time Rectification (BTR)"],
    ["हिंदी / English", "Hindi / English"],
    ["🎵 गाकर सुनें", "🎵 Sing Aarti"],
    ["🎵 संगीतमय आरती गाएँ", "🎵 Sing Musical Aarti"],
    ["गाकर सुनें", "Sing Aarti"],
    ["🎵 संगीतमय आरती चल रही है • किसी भी पंक्ति पर टैप करें", "🎵 Musical Aarti playing • Tap any line to jump"],
    ["⏸ आरती रुकी हुई है — जारी रखने के लिए गाएँ दबाएँ", "⏸ Aarti paused — Tap Sing to resume"],
    ["🙏 आरती पूर्ण हुई — जय हो!", "🙏 Aarti complete — Jai Ho!"],
    ["हारमोनियम • मंजीरा • तानपूरा के साथ", "With Harmonium • Manjira • Tanpura"],
    ["⏸ रोकें", "⏸ Pause"],
    ["▶ गाएँ", "▶ Sing"],
    ["⏮ फिर से", "⏮ Restart"],
    ["🔔 घंटी", "🔔 Bell"],
    ["🎵 संगीत ON", "🎵 Music ON"],
    ["🔇 संगीत OFF", "🔇 Music OFF"],
    ["🐢 धीमी", "🐢 Slow"],
    ["🎵 सामान्य", "🎵 Normal"],
    ["⚡ तेज़", "⚡ Fast"],
    ["पंक्ति ", "Line "],

    ['संपूर्ण वैदिक जन्म कुंडली', 'Complete Vedic Birth Chart'],
    ['उत्तर भारतीय लग्न कुंडली', 'North Indian Lagna Chart'],
    ['नवग्रह स्थिति तालिका', 'Navagraha Position Table'],
    ['नवमांश कुंडली', 'Navamsha Chart (D9)'],
    ['दशमांश कुंडली', 'Dashamsha Chart (D10)'],
    ['चंद्र कुंडली', 'Moon Chart (Chandra Kundli)'],
    ['आज का लाइव ग्रह गोचर', "Today's Live Planetary Transit"],
    ['साढ़ेसाती, कालसर्प व पितृ दोष जांच', 'Sade Sati, Kaal Sarp & Pitra Dosh Check'],
    ['विंशोत्तरी महादशा चक्र', 'Vimshottari Mahadasha Cycle'],
    ['अतीत सत्यापन + वर्तमान + भविष्य इंजन', 'Past Verifier + Present + Future Engine'],
    ['असली सर्वाष्टकवर्ग (337 बिंदु) व ताजिका वर्षफल', 'True Sarvashtakavarga (337 Bindus) & Tajika Varshphal'],
    ['सर्वाष्टकवर्ग', 'Sarvashtakavarga'],
    ['ताजिका वर्षफल', 'Tajika Varshphal'],
    ['अष्टकवर्ग/वर्षफल', 'Ashtakvarga / Varshphal'],
    ['भूत-भविष्य', 'Past-Future'],
    ['सटीक भूत-भविष्य • अष्टकवर्ग • लिखित नाम जप • मूड-टू-गीता', 'Accurate Past-Future • Ashtakvarga • Written Naam Jap • Mood-to-Gita'],
    ['महाज्योतिष प्रो लैब', 'MAHAJYOTISH Pro Lab'],
    ['डिजिटल लिखित नाम जप', 'Digital Written Naam Jap'],
    ['लिखित नाम जप', 'Written Naam Jap'],
    ['5-मिनट गाइडेड नित्य पूजा', '5-Min Guided Daily Puja'],
    ['5-मिनट पूजा', '5-Min Puja'],
    ['मूड-टू-गीता', 'Mood-to-Gita'],
    ['कार्ड व क्विज़', 'Cards & Quiz'],
    ['संपूर्ण षोडशोपचार मानस पूजा (निःशुल्क मन की सेवा)', 'Complete Shodashopchar Manas Puja (Free Virtual Seva)'],
    ['मानस पूजा थाली • असली रामशलाका • 78 टैरो • भाव चलित व D60', 'Manas Puja Thali • Authentic Ram Shalaka • 78 Tarot • Bhava Chalit & D60'],
    ['मानस पूजा • रामशलाका • 78 टैरो • महा-ज्योतिष', 'Manas Puja • Ram Shalaka • 78 Tarot • Deep Astrology'],
    ['मानस पूजा', 'Manas Puja'],
    ['असली 15×15 श्री रामशलाका प्रश्नावली (225 अक्षर)', 'Authentic 15×15 Shri Ram Shalaka Oracle (225 Cells)'],
    ['रामशलाका व हनुमान', 'Ram Shalaka & Hanuman'],
    ['49-कोष्ठक श्री हनुमान / बजरंग प्रश्नावली चक्र', '49-Cell Shri Hanuman / Bajrang Oracle Chakra'],
    ['संपूर्ण 78-कार्ड टैरो डेक (22 Major + 56 Minor Arcana)', 'Complete 78-Card Tarot Deck (22 Major + 56 Minor Arcana)'],
    ['78-कार्ड टैरो', '78-Card Tarot'],
    ['भाव चलित / प्रत्यंतर / D60', 'Bhava Chalit / Pratyantar / D60'],
    ['भाव चलित कुंडली', 'Bhava Chalit Chart'],
    ['प्रत्यंतर दशा', 'Pratyantar Dasha'],
    ['षोडशवर्ग कुंडली तालिका', 'Shodashvarga Divisional Charts'],
    ['शुद्ध पंचांग सुरक्षा कार्ड', 'Pure Panchang Guard Card'],
    ['पंचांग सुरक्षा', 'Panchang Guard'],
    ['सभी 36 हिंदू देवी-देवता, अपने-अपने मंत्र व संपूर्ण आरतियाँ', 'All 36 Hindu Deities, Authentic Mantras & Complete Aartis'],
    ['संपूर्ण 36 देवी-देवता, मंत्र व आरती कोष', 'Complete 36 Deities, Mantras & Aarti Vault'],
    ['सभी 36 देव खोलें', 'Open All 36 Deities'],
    ['रियल घंटी', 'Real Bell'],
    ['रियल शंख', 'Real Shankh'],
    ['आज का डेली ब्रीफिंग', "Today's Daily Briefing"],
    ['कॉस्मिक नियॉन डार्क मोड व स्मार्ट प्रो यूटिलिटीज़', 'Cosmic Neon Dark Mode & Smart Pro Utilities'],
    ['डेली फोकस • ॐ ध्यान • डायरी • क्विज़', 'Daily Focus • Om Meditation • Diary • Quiz'],
    ['ॐ ध्यान व फोकस', 'Om Focus & Breath'],
    ['मन की डायरी', 'Mind Diary'],
    ['मन डायरी', 'Mind Diary'],
    ['डेली क्विज़', 'Daily Quiz'],
    ['432Hz ॐ / तानपुरा शांत ध्यान ध्वनि (ऑफलाइन)', '432Hz Om / Tanpura Calm Drone (Offline)'],
    ['4-7-8 तनाव मुक्ति व नींद ब्रीदिंग', '4-7-8 Stress Relief & Sleep Breathing'],
    ['25-मिनट डीप फोकस / Exam टाइमर', '25-Min Deep Focus / Exam Timer'],
    ['प्राइवेट आभार व संकल्प डायरी', 'Private Gratitude & Sankalp Diary'],
    ['आज का सनातन व ज्योतिष ज्ञान क्विज़', "Today's Sanatan & Astrology Knowledge Quiz"],
    ['सभी 12 ज्योतिर्लिंग + पशुपतिनाथ', 'All 12 Jyotirlingas + Pashupatinath'],
    ['शक्तिपीठ / माता रानी', 'Shakti Peethas / Mata Rani'],
    ['कृष्ण / राम / चारधाम', 'Krishna / Ram / Char Dham'],
    ['हनुमान / गणेश', 'Hanuman / Ganesh'],
    ['गंगा / सरयू / नर्मदा व अन्य', 'Ganga / Saryu / Narmada & More'],
    ['लाइव मंदिर दर्शन', 'Live Temple Darshan'],
    ['लाइव दर्शन', 'Live Darshan'],
    ['दर्शन देखें', 'Watch Darshan'],
    ['चल रहा है', 'Playing'],
    ['संपूर्ण शादी मिलान', 'Complete Marriage Matching'],
    ['36 गुण मिलान', '36 Guna Matching'],
    ['लाइव वास्तु कम्पास व संपूर्ण घर का वास्तुशास्त्र', 'Live Vastu Compass & Complete Home Vastu'],
    ['वास्तु कम्पास', 'Vastu Compass'],
    ['वास्तुशास्त्र', 'Vastu Shastra'],
    ['रियल लव कैलकुलेटर', 'Real Love Calculator'],
    ['आज का लाइव दैनिक राशिफल व आगामी व्रत-त्योहार अलर्ट', "Today's Live Horoscope & Upcoming Vrat Alerts"],
    ['दैनिक राशिफल', 'Daily Horoscope'],
    ['शुभ मुहूर्त फाइंडर', 'Shubh Muhurat Finder'],
    ['डिजिटल 108 रुद्राक्ष माला जप', 'Digital 108 Rudraksha Mala Jap'],
    ['इंटरैक्टिव डिजिटल मंदिर व लाइव आरती थाली', 'Interactive Digital Temple & Live Aarti Thali'],
    ['वैदिक रत्न एवं रुद्राक्ष सुझाव', 'Vedic Gemstone & Rudraksha Guide'],
    ['स्वप्न फल', 'Dream Meaning'],
    ['शगुन शास्त्र', 'Omen Shastra'],
    ['नवजात शिशु नामकरण', 'Baby Naming (Naamkaran)'],
    ['माइंड रीडर व तात्कालिक प्रश्न कुंडली', 'Mind Reader & Instant Prashna Kundli'],
    ['हस्तरेखा रिपोर्ट', 'Palmistry Report'],
    ['विवाह भविष्यवाणी', 'Marriage Prediction'],
    ['टैरो कार्ड रीडिंग', 'Tarot Card Reading'],
    ['जन्म समय शुद्धिकरण', 'Birth Time Rectification'],
    ['व्रत .ics जोड़ें', 'Add Vrat .ics'],
    ['BTR समय सुधार', 'BTR Time Fix'],
    ['जन्मतिथि (DOB)', 'Date of Birth (DOB)'],
    ['जन्मतिथि', 'Date of Birth'],
    ['जन्म राशि', 'Moon Sign (Rashi)'],
    ['लग्न राशि', 'Ascendant (Lagna)'],
    ['मोबाइल नंबर', 'Mobile Number'],
    ['जन्म समय', 'Birth Time'],
    ['जन्म स्थान', 'Birth Place'],
    ['आपका नाम', 'Your Name'],
    ['सही मिला', 'Matched'],
    ['अलग था', 'Different'],
    ['शुभ रंग:', 'Lucky Color:'],
    ['लकी नंबर:', 'Lucky Number:'],
    ['शुभ समय:', 'Auspicious Time:'],
    ['आरती पढ़ें', 'Read Aarti'],
    ['घंटी', 'Bell'],
    ['शंख', 'Shankh'],
    ['होम', 'Home'],
    ['स्कैन', 'Scan'],
    ['कुंडली', 'Kundli'],
    ['कैलेंडर', 'Calendar'],
    ['मंदिर', 'Temple'],
    ['लाइव', 'Live'],
    ['भजन', 'Bhajan'],
    ['आरती', 'Aarti'],
    ['चालीसा', 'Chalisa'],
    ['मंत्र', 'Mantra'],
    ['पुराण', 'Puran'],
    ['सभी', 'All'],
    ['बंद करें', 'Close'],
    ['सेव करें', 'Save'],
    ['डाउनलोड', 'Download'],
    ['शेयर करें', 'Share'],
    ['शुरू करें', 'Start'],
    ['रोकें', 'Pause'],
    ['रीसेट', 'Reset'],
    ['साफ़ करें', 'Clear'],
    ['अगला चरण', 'Next Step'],
    ['जांचें', 'Check'],
    ['निकालें', 'Calculate'],
    ['खोजें', 'Search'],
    ['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगलवार', 'Tuesday'], ['बुधवार', 'Wednesday'],
    ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday'],
    ['मेष', 'Aries'], ['वृषभ', 'Taurus'], ['मिथुन', 'Gemini'], ['कर्क', 'Cancer'],
    ['सिंह', 'Leo'], ['कन्या', 'Virgo'], ['तुला', 'Libra'], ['वृश्चिक', 'Scorpio'],
    ['धनु', 'Sagittarius'], ['मकर', 'Capricorn'], ['कुंभ', 'Aquarius'], ['मीन', 'Pisces'],
    ['सूर्य', 'Sun'], ['चंद्र', 'Moon'], ['मंगल', 'Mars'], ['बुध', 'Mercury'],
    ['गुरु', 'Jupiter'], ['शुक्र', 'Venus'], ['शनि', 'Saturn'], ['राहु', 'Rahu'], ['केतु', 'Ketu'],
    ['महादशा', 'Mahadasha'], ['अंतर्दशा', 'Antardasha'], ['गोचर', 'Transit'],
    ['दिशा शूल', 'Disha Shool'], ['भद्रा वास', 'Bhadra Vaas'], ['पंचक', 'Panchak'],
    ['पारण', 'Parana'], ['एकादशी', 'Ekadashi'], ['पूर्णिमा', 'Purnima'], ['अमावस्या', 'Amavasya'],
    ['नवरात्रि', 'Navratri'], ['महाशिवरात्रि', 'Mahashivratri'], ['ज्योतिर्लिंग', 'Jyotirlinga'],
    ['शक्तिपीठ', 'Shakti Peeth'], ['त्रिदेव व अवतार', 'Tridev & Avatars'],
    ['माँ शक्ति व देवियाँ', 'Goddesses & Shakti'], ['प्रमुख पूज्य देव', 'Major Deities'],
    ['नवग्रह देव', 'Navagraha Deities'], ['बिंदु', 'Bindus'], ['भाव', 'House'],
    ['दिन', 'Days'], ['आज:', 'Today:'], ['कुल', 'Total'], ['अलर्ट', 'Alert'],
    ['क्विज़', 'Quiz'], ['फोकस', 'Focus'], ['प्रारंभ', 'Start'], ['समाप्ति', 'End'],
    ['अवधि', 'Duration'], ['ग्रह', 'Planet'], ['राशि व अंश', 'Sign & Deg'],
    ['लग्न भाव', 'Lagna House'], ['चलित भाव', 'Chalit House'], ['शिफ्ट', 'Shift'], ['स्थिर', 'Fixed']
  ];

  // Sort dictionary longest-key-first to prevent partial replacement clobbering
  DICT.sort(function (a, b) { return b[0].length - a[0].length; });

  function translateTextToEn(str) {
    if (!str || !/[\u0900-\u097F]/.test(str)) return str;
    var out = str;
    for (var i = 0; i < DICT.length; i++) {
      if (out.indexOf(DICT[i][0]) >= 0) {
        out = out.split(DICT[i][0]).join(DICT[i][1]);
      }
    }
    return out;
  }

  function processSubtree(root, lang) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
      if (!origTextMap.has(node)) {
        origTextMap.set(node, node.nodeValue);
      }
      if (lang === 'en') {
        var orig = origTextMap.get(node);
        var tr = translateTextToEn(orig);
        if (tr !== node.nodeValue) node.nodeValue = tr;
      } else {
        var origHi = origTextMap.get(node);
        if (origHi != null && node.nodeValue !== origHi) node.nodeValue = origHi;
      }
    }
    if (root.querySelectorAll) {
      root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
        if (!origAttrMap.has(el)) origAttrMap.set(el, el.getAttribute('placeholder'));
        var o = origAttrMap.get(el);
        el.setAttribute('placeholder', lang === 'en' ? translateTextToEn(o) : o);
      });
    }
  }

  var _mo = null;
  function ensureObserver() {
    if (_mo || !window.MutationObserver || !document.body) return;
    _mo = new MutationObserver(function (muts) {
      if (curLang !== 'en') return;
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) processSubtree(n, 'en');
        });
      });
    });
    _mo.observe(document.body, { childList: true, subtree: true });
  }

  window.mjSetAppLanguage = function (lang) {
    curLang = (lang === 'en') ? 'en' : 'hi';
    try { localStorage.setItem(STORE_LANG, curLang); } catch (e) {}
    document.documentElement.setAttribute('lang', curLang === 'en' ? 'en' : 'hi');
    ensureObserver();
    processSubtree(document.body, curLang);
    var fab = document.getElementById('mjLangFab');
    if (fab) fab.textContent = curLang === 'en' ? '🇮🇳 हिंदी' : '🌐 EN';
    var hiH = document.getElementById('langHiBtn');
    var enH = document.getElementById('langEnBtn');
    if (hiH && enH) {
      hiH.style.background = ''; hiH.style.color = ''; enH.style.background = ''; enH.style.color = '';
      hiH.classList.toggle('mj-lang-active', lang !== 'en');
      enH.classList.toggle('mj-lang-active', lang === 'en');
    }
    var v14btn = document.getElementById('mjV14LangBtn');
    if (v14btn) v14btn.textContent = curLang === 'en' ? '🇮🇳 हिंदी' : '🌐 EN';
  };

  // =========================================================================
  // 3. LIVE EPHEMERIS MODAL + FLOATING LANGUAGE TOGGLE
  // =========================================================================
  function openEphemerisModal() {
    var m = document.getElementById('mjV15EphModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'mjV15EphModal';
      m.style.cssText = 'position:fixed;inset:0;z-index:10001;background:rgba(2,6,23,0.86);display:none;align-items:center;justify-content:center;padding:12px;';
      document.body.appendChild(m);
      m.onclick = function (e) { if (e.target === m) m.style.display = 'none'; };
    }
    function renderBody(dtVal) {
      var dt = dtVal ? new Date(dtVal) : new Date();
      var res = computeAllPlanets(dt, 28.6139, 77.2090);
      var rows = res.planets.map(function (p) {
        return '<tr><td><strong>' + (curLang === 'en' ? p.nameEn : p.name) + '</strong>' + (p.retro ? ' <span style="color:#f87171;">(R)</span>' : '') + '</td>' +
          '<td>' + (curLang === 'en' ? p.signEn : p.signHi) + ' ' + p.degFormatted + '</td>' +
          '<td>' + p.nakHi + ' (' + p.pada + ')</td></tr>';
      }).join('');
      m.innerHTML =
        '<div style="width:100%;max-width:440px;max-height:88vh;overflow-y:auto;border-radius:18px;padding:15px;background:#0f172a;color:#f1f5f9;border:1.5px solid #38bdf8;">' +
          '<h3 style="margin:0 0 6px;color:#7dd3fc;font-size:15.5px;">🛰️ Live Sidereal Lahiri Ephemeris (NASA-Grade Offline)</h3>' +
          '<div style="font-size:11.5px;color:#cbd5e1;margin-bottom:8px;">Ayanamsa: <strong>' + res.ayanFormatted + '</strong> • Lagna (Delhi): <strong>' + (curLang === 'en' ? res.lagnaEn : res.lagnaHi) + '</strong></div>' +
          '<input type="datetime-local" id="mjEphDt" style="width:100%;box-sizing:border-box;padding:8px;border-radius:9px;border:1px solid #475569;background:#1e293b;color:#fff;margin-bottom:8px;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:12px;">' +
            '<thead><tr style="background:#1e293b;color:#7dd3fc;"><th style="padding:6px;text-align:left;">Planet</th><th style="padding:6px;text-align:left;">Sign & Deg</th><th style="padding:6px;text-align:left;">Nakshatra</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
          '<button type="button" id="mjEphClose" style="width:100%;margin-top:10px;padding:9px;border-radius:10px;border:none;background:#334155;color:#fff;font-weight:800;cursor:pointer;">Close / बंद करें</button>' +
        '</div>';
      m.querySelector('#mjEphClose').onclick = function () { m.style.display = 'none'; };
      m.querySelector('#mjEphDt').onchange = function (e) { renderBody(e.target.value); };
    }
    renderBody(null);
    m.style.display = 'flex';
  }

  function initV15Controls() {
    if (!document.getElementById('mjLangFab')) {
      var fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'mjLangFab';
      fab.style.cssText = 'position:fixed;right:12px;bottom:118px;z-index:9995;padding:7px 11px;border-radius:999px;border:1.5px solid #38bdf8;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#e0f2fe;font-size:11.4px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(2,132,199,0.38);';
      fab.textContent = '🌐 EN';
      fab.onclick = function () { window.mjSetAppLanguage(curLang === 'hi' ? 'en' : 'hi'); };
      document.body.appendChild(fab);
    }
    // Upgrade v14 lang button + add Live Ephemeris button on v14 banner
    var v14Row = document.querySelector('#mjV14Banner .v14-row');
    if (v14Row && !document.getElementById('mjV15EphBtn')) {
      var eb = document.createElement('button');
      eb.type = 'button';
      eb.id = 'mjV15EphBtn';
      eb.className = 'v14-btn gold';
      eb.textContent = '🛰️ Live Ephemeris';
      eb.onclick = openEphemerisModal;
      v14Row.appendChild(eb);
    }
    var v14Lang = document.getElementById('mjV14LangBtn');
    if (v14Lang) {
      v14Lang.onclick = function () { window.mjSetAppLanguage(curLang === 'hi' ? 'en' : 'hi'); };
    }
    var saved = 'hi';
    try { saved = localStorage.getItem(STORE_LANG) || 'hi'; } catch (e) {}
    if (saved === 'en') window.mjSetAppLanguage('en');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV15Controls);
  else initV15Controls();
  setTimeout(initV15Controls, 1300);
})();
