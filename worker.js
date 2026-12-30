function mjCorsOrigin(request) {
  const origin = (request && request.headers && request.headers.get('Origin')) || '';
  if (!origin) return 'https://mahajyotish.ankitbhartiya143.workers.dev';
  if (
    origin === 'https://mahajyotish.ankitbhartiya143.workers.dev' ||
    origin.endsWith('.workers.dev') ||
    origin.endsWith('.pages.dev') ||
    origin.startsWith('http://localhost') ||
    origin.startsWith('https://localhost') ||
    origin.startsWith('capacitor://localhost') ||
    origin === 'null'
  ) {
    return origin === 'null' ? 'https://mahajyotish.ankitbhartiya143.workers.dev' : origin;
  }
  return 'https://mahajyotish.ankitbhartiya143.workers.dev';
}

const REQUIRED_FIELDS = [
  'overall_summary', 'personality', 'palm_shape', 'life_line', 'head_line',
  'heart_line', 'fate_line', 'sun_line', 'mercury_line', 'relationship_lines',
  'career', 'business', 'money', 'love', 'marriage', 'family', 'strengths',
  'weaknesses', 'opportunities', 'next_12_months', 'next_5_years', 'next_10_years',
  'spiritual_growth', 'personalized_advice', 'lucky_color', 'lucky_number',
  'lucky_day', 'detected_features', 'confidence', 'image_quality', 'disclaimer'
];

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': mjCorsOrigin(typeof request !== 'undefined' ? request : null),
  'Vary': 'Origin',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

function extractJson(raw) {
  if (!raw || typeof raw !== 'string') return null;
  let s = raw.trim();
  if (s.startsWith('```')) {
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  }
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  return a !== -1 && b > a ? s.slice(a, b + 1) : null;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function callGemini(apiKey, preferredModel, payload) {
  const candidates = Array.from(new Set([
    preferredModel,
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash'
  ].filter(Boolean)));

  const retryStatuses = new Set([404, 429, 500, 502, 503, 504]);
  let lastStatus = 502;
  let lastErr = '';

  const attempts = [
    ...candidates.map((m) => ({ model: m, delay: 0 })),
    { model: candidates[0], delay: 1200 }
  ];

  for (const step of attempts) {
    if (step.delay > 0) {
      await new Promise((r) => setTimeout(r, step.delay));
    }
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(step.model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25000)
      });
      if (res.ok) {
        const data = await res.json();
        return { ok: true, data, usedModel: step.model };
      }
      lastStatus = res.status;
      lastErr = await res.text().catch(() => '');
      if (!retryStatuses.has(res.status)) {
        return { ok: false, status: lastStatus, errTxt: lastErr };
      }
    } catch (e) {
      lastStatus = 504;
      lastErr = e?.message || 'Request timeout';
    }
  }
  return { ok: false, status: lastStatus, errTxt: lastErr };
}


function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function generateGeminiNativeImage(apiKey, promptText, imageBase64 = '', mimeType = 'image/jpeg', env = null) {
  const cleanB64 = String(imageBase64 || '').replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
  let lastErr = '';

  // Priority 1: Gemini Native Image (runs if API key has paid image quota; fast-breaks on 429)
  if (apiKey) {
    const parts = [];
    if (cleanB64) {
      parts.push({ inlineData: { mimeType: mimeType || 'image/jpeg', data: cleanB64 } });
    }
    parts.push({ text: promptText });

    const imgModels = [
      'gemini-2.5-flash-image',
      'gemini-3.1-flash-image-preview'
    ];

    for (const im of imgModels) {
      try {
        const ep = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(im)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(ep, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts }],
            generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
          }),
          signal: AbortSignal.timeout(15000)
        });
        if (res.ok) {
          const j = await res.json();
          const outParts = j?.candidates?.[0]?.content?.parts || [];
          const imgPart = outParts.find((p) => p?.inlineData?.data);
          if (imgPart) {
            const outMime = imgPart.inlineData.mimeType || 'image/png';
            return {
              imageDataUrl: `data:${outMime};base64,${imgPart.inlineData.data}`,
              engine: 'Gemini AI Image ✓',
              errorDetail: ''
            };
          }
        } else {
          const status = res.status;
          const errTxt = await res.text().catch(() => '');
          lastErr = `${im} -> HTTP ${status}`;
          if (status === 429 || errTxt.includes('RESOURCE_EXHAUSTED') || errTxt.includes('quota')) {
            break;
          }
        }
      } catch (e) {
        lastErr = `${im} -> ${e?.message || 'timeout'}`;
      }
    }
  }

  // Priority 2A: Cloudflare Workers AI FLUX.2 [klein] 4B (Supports real photo reference editing + super fast 4-step!)
  if (env && env.AI) {
    try {
      const form = new FormData();
      form.append('prompt', String(promptText || '').slice(0, 1400));
      form.append('width', '768');
      form.append('height', '768');
      if (cleanB64) {
        const imgBytes = base64ToUint8Array(cleanB64);
        const blob = new Blob([imgBytes], { type: mimeType || 'image/jpeg' });
        form.append('input_image_0', blob, 'photo.jpg');
      }
      const formRes = new Response(form);
      const kleinRes = await env.AI.run('@cf/black-forest-labs/flux-2-klein-4b', {
        multipart: {
          body: formRes.body,
          contentType: formRes.headers.get('content-type')
        }
      });
      if (kleinRes && typeof kleinRes.image === 'string' && kleinRes.image.length > 200) {
        return {
          imageDataUrl: `data:image/jpeg;base64,${kleinRes.image}`,
          engine: 'MAHAJYOTISH AI Studio (FLUX.2) ✓',
          errorDetail: ''
        };
      }
    } catch (e) {
      lastErr = `CF-Flux2 -> ${e?.message || 'err'}`;
    }

    // Priority 2B: Cloudflare Workers AI FLUX.1 [schnell] (Official exact schema: { prompt, steps: 4 })
    try {
      const fluxRes = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
        prompt: String(promptText || '').slice(0, 1400),
        steps: 4
      });
      if (fluxRes && typeof fluxRes.image === 'string' && fluxRes.image.length > 200) {
        return {
          imageDataUrl: `data:image/jpeg;base64,${fluxRes.image}`,
          engine: 'MAHAJYOTISH AI Studio (FLUX.1) ✓',
          errorDetail: ''
        };
      }
    } catch (e) {
      lastErr = `CF-Flux1 -> ${e?.message || 'err'}`;
    }
  } else {
    lastErr = 'wrangler.jsonc को GitHub पर अपलोड करें ताकि फ्री Cloudflare AI इमेज चालू हो जाए।';
  }

  return { imageDataUrl: '', engine: '', errorDetail: lastErr || 'AI इमेज अभी उपलब्ध नहीं है।' };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const corsHeaders = {
      'Access-Control-Allow-Origin': mjCorsOrigin(request),
      'Vary': 'Origin',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    const path = url.pathname;
    if (path === '/worker.js' || path === '/wrangler.jsonc' || path === '/.assetsignore') return new Response('Not Found', { status: 404 });

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': mjCorsOrigin(typeof request !== 'undefined' ? request : null),
  'Vary': 'Origin',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    }

    const apiKey = String((env && (env.MY_GEMINI_KEY || env.GEMINI_API_KEY || env.GOOGLE_AI_KEY || env.GEMINI_KEY || env.API_KEY)) || '').trim();
    const model = String((env && env.GEMINI_MODEL) || 'gemini-3.5-flash-lite').trim();

    // 1. Health Check
    
    // Public Privacy Policy URL for Indus Appstore & Google Play Store Compliance
    if ((path === '/privacy-policy' || path === '/privacy' || path === '/privacy-policy.html') && request.method === 'GET') {
      const ppHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy — MAHAJYOTISH (Mahaindustries)</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: #0c081a; color: #f3e8ff; margin: 0; padding: 24px 16px; line-height: 1.65; }
    .wrap { max-width: 820px; margin: 0 auto; background: #16102b; border: 1px solid rgba(251,191,36,0.35); border-radius: 16px; padding: 28px 24px; box-shadow: 0 12px 35px rgba(0,0,0,0.45); }
    h1 { color: #fde68a; margin-top: 0; font-size: 1.7rem; }
    h2 { color: #fcd34d; font-size: 1.15rem; margin-top: 22px; border-bottom: 1px solid rgba(251,191,36,0.2); padding-bottom: 6px; }
    p, li { color: #e9d5ff; font-size: 0.95rem; }
    a { color: #7dd3fc; }
    .box { background: rgba(0,0,0,0.38); border: 1px solid rgba(56,189,248,0.35); border-radius: 12px; padding: 14px 16px; margin-top: 12px; }
    .badge { display: inline-block; background: rgba(251,191,36,0.16); color: #fde68a; border: 1px solid rgba(251,191,36,0.4); padding: 3px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; margin-bottom: 10px; }
  </style>
</head>
<body>
  <div class="wrap">
    <span class="badge">OFFICIAL PRIVACY POLICY • INDUS APPSTORE &amp; PLAY STORE COMPLIANT</span>
    <h1>Privacy Policy — MAHAJYOTISH</h1>
    <p><strong>App Name:</strong> MAHAJYOTISH – By Mahaindustries<br/>
    <strong>Developer:</strong> Mahaindustries (Pro. Ankit Sharma)<br/>
    <strong>Last Updated:</strong> December 2026</p>

    <h2>1. Information We Collect &amp; How It Is Used</h2>
    <p>MAHAJYOTISH provides Vedic astrology (Kundli, Panchang, Shadi Milan, Numerology, Tarot), Vastu, 2D/3D Home Design, and AI Personality/Style guidance. Any birth details, family profiles, saved reports, or preferences you enter are stored locally on your own device (browser/app <code>localStorage</code>).</p>
    <ul>
      <li><strong>Photos (Palm, Face, Vastu Map, Room/Style Photos):</strong> Photos you voluntarily capture or upload are transmitted over encrypted HTTPS solely to generate your real-time AI analysis or makeover preview. We do <strong>not</strong> permanently store your personal photos on our servers.</li>
      <li><strong>Permissions:</strong> Camera permission is used only when you choose to scan your palm, face, Vastu compass, or room; Microphone permission is used only for optional Hindi voice queries.</li>
    </ul>

    <h2>2. Third-Party Services, Ads &amp; Payments</h2>
    <p>The app may use trusted third-party infrastructure such as Cloudflare Workers AI, Google Gemini API, and advertising/payment partners (such as Google AdMob, Google Play Billing, or PhonePe/UPI) strictly to deliver app features, advertisements, or optional premium subscriptions. These providers process technical device data in accordance with their respective privacy policies.</p>

    <h2>3. Data Retention &amp; Deletion</h2>
    <p>Because your saved profiles and reports remain on your device, you can delete all local app data at any time by clearing app storage/cache or uninstalling the app. For any data-related inquiry or deletion request, email us at <a href="mailto:ankitbhartiya143@mail.com">ankitbhartiya143@mail.com</a>.</p>

    <h2>4. Children&apos;s Privacy</h2>
    <p>MAHAJYOTISH is intended for general audiences and is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.</p>

    <h2>5. Disclaimer</h2>
    <p>Astrology, palmistry, tarot, Vastu, and lifestyle suggestions offered in MAHAJYOTISH are based on traditional cultural knowledge and AI guidance for informational and personal reflection purposes only, and do not substitute professional medical, legal, or financial advice.</p>

    <h2>6. Developer Contact Information</h2>
    <div class="box">
      <p style="margin:0;">
        <strong>Developer / Organization:</strong> Mahaindustries (Pro. Ankit Sharma)<br/>
        <strong>Developer Email ID:</strong> <a href="mailto:ankitbhartiya143@mail.com">ankitbhartiya143@mail.com</a><br/>
        <strong>Phone / WhatsApp Support:</strong> +91 7500343487<br/>
        <strong>Website:</strong> <a href="https://mahajyotish.ankitbhartiya143.workers.dev/">https://mahajyotish.ankitbhartiya143.workers.dev/</a><br/>
        <strong>Location:</strong> Uttar Pradesh, India
      </p>
    </div>

    <h2>7. Grievance Officer Details (IT Rules, 2021 &amp; DPDP Compliance)</h2>
    <div class="box">
      <p style="margin:0;">
        In accordance with the Information Technology Act, 2000 and applicable Indian data protection rules, the contact details of the designated Grievance Officer are:<br/><br/>
        <strong>Grievance Officer Name:</strong> Ankit Sharma<br/>
        <strong>Designation:</strong> Proprietor &amp; Grievance Officer, Mahaindustries<br/>
        <strong>Grievance Officer Email ID:</strong> <a href="mailto:ankitbhartiya143@mail.com">ankitbhartiya143@mail.com</a><br/>
        <strong>Contact Number:</strong> +91 7500343487<br/>
        <strong>Address:</strong> Mahaindustries, Uttar Pradesh, India<br/>
        <strong>Response Timeline:</strong> Grievances are acknowledged within 24 hours and resolved within 15 days.
      </p>
    </div>
  </div>
</body>
</html>`;
      return new Response(ppHtml, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' }
      });
    }

    
    // 1c. Cross-Device User Cloud Sync (Cloudflare KV with graceful in-memory fallback)
    if (path === '/api/cloud-sync/save' && request.method === 'POST') {
      try {
        const body = await request.json();
        const sid = String(body.syncId || '').trim().toLowerCase().slice(0, 64);
        if (!sid || !body.payload) return jsonRes({ ok: false, error: 'Missing syncId or payload' }, 400);
        const key = 'mj_sync_' + sid;
        if (env && env.USER_SYNC_KV && typeof env.USER_SYNC_KV.put === 'function') {
          await env.USER_SYNC_KV.put(key, JSON.stringify(body.payload));
          return jsonRes({ ok: true, storage: 'Cloudflare KV' });
        }
        globalThis.__MJ_MEM_SYNC = globalThis.__MJ_MEM_SYNC || {};
        globalThis.__MJ_MEM_SYNC[key] = body.payload;
        return jsonRes({ ok: true, storage: 'Edge Memory Sync' });
      } catch (e) {
        return jsonRes({ ok: false, error: String(e.message || e) }, 500);
      }
    }

    if (path === '/api/cloud-sync/load' && request.method === 'GET') {
      try {
        const sid = String(url.searchParams.get('syncId') || '').trim().toLowerCase().slice(0, 64);
        if (!sid) return jsonRes({ ok: false, error: 'Missing syncId' }, 400);
        const key = 'mj_sync_' + sid;
        if (env && env.USER_SYNC_KV && typeof env.USER_SYNC_KV.get === 'function') {
          const raw = await env.USER_SYNC_KV.get(key);
          if (raw) return jsonRes({ ok: true, payload: JSON.parse(raw), storage: 'Cloudflare KV' });
        }
        const mem = globalThis.__MJ_MEM_SYNC && globalThis.__MJ_MEM_SYNC[key];
        if (mem) return jsonRes({ ok: true, payload: mem, storage: 'Edge Memory Sync' });
        return jsonRes({ ok: false, error: 'Not found' }, 404);
      } catch (e) {
        return jsonRes({ ok: false, error: String(e.message || e) }, 500);
      }
    }

    
    // --- v4.1.0 REAL HINDI VOICE TTS PROXY (Works 100% natively in Android WebView <audio>!) ---
    if (path === '/api/hindi-tts' && request.method === 'GET') {
      try {
        const rawText = (url.searchParams.get('text') || '').trim().slice(0, 200);
        if (!rawText) return jsonRes({ ok: false, error: 'Missing text' }, 400);
        const ttsUrl = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=hi&q=' + encodeURIComponent(rawText);
        const upstream = await fetch(ttsUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
            'Referer': 'https://translate.google.com/'
          }
        });
        if (!upstream.ok) {
          return new Response('TTS upstream error', { status: 502, headers: corsHeaders });
        }
        const audioBuf = await upstream.arrayBuffer();
        return new Response(audioBuf, {
          status: 200,
          headers: {
            ...corsHeaders,
            'Content-Type': 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400'
          }
        });
      } catch (e) {
        return new Response('TTS failed', { status: 500, headers: corsHeaders });
      }
    }

    
    // --- v4.6.0 PERMANENT ADMIN MP3 BHAJAN UPLOAD API (Visible to ALL App Users!) ---
    // Supports Cloudflare R2 (env.BHAJAN_BUCKET) or KV (env.BHAJAN_KV / env.USER_SYNC_KV) with Edge Memory fallback
    const DEFAULT_ADMIN_PIN = String(env.ADMIN_UPLOAD_PIN || env.ADMIN_PIN || '').trim();
    globalThis.__mjBhajanMeta = globalThis.__mjBhajanMeta || {};
    globalThis.__mjBhajanBytes = globalThis.__mjBhajanBytes || {};

    async function readBhajanMetaList(deityId) {
      const key = 'bhajan_list_' + deityId;
      if (env.BHAJAN_KV) {
        const raw = await env.BHAJAN_KV.get(key);
        return raw ? JSON.parse(raw) : [];
      }
      if (env.USER_SYNC_KV) {
        const raw = await env.USER_SYNC_KV.get(key);
        return raw ? JSON.parse(raw) : [];
      }
      if (env.BHAJAN_BUCKET) {
        const obj = await env.BHAJAN_BUCKET.get('meta/' + deityId + '.json');
        return obj ? JSON.parse(await obj.text()) : [];
      }
      return globalThis.__mjBhajanMeta[deityId] || [];
    }

    async function writeBhajanMetaList(deityId, list) {
      const key = 'bhajan_list_' + deityId;
      const str = JSON.stringify(list);
      if (env.BHAJAN_KV) {
        await env.BHAJAN_KV.put(key, str);
        return 'Cloudflare KV';
      }
      if (env.USER_SYNC_KV) {
        await env.USER_SYNC_KV.put(key, str);
        return 'Cloudflare KV';
      }
      if (env.BHAJAN_BUCKET) {
        await env.BHAJAN_BUCKET.put('meta/' + deityId + '.json', str, {
          httpMetadata: { contentType: 'application/json' }
        });
        return 'Cloudflare R2';
      }
      globalThis.__mjBhajanMeta[deityId] = list;
      return 'Edge Memory (KV/R2 जोड़ने पर हमेशा के लिए सेव)';
    }

    if (path === '/api/bhajan/list' && request.method === 'GET') {
      try {
        const deityId = (url.searchParams.get('deity') || 'shiva').toLowerCase().replace(/[^a-z0-9_]/g, '');
        const list = await readBhajanMetaList(deityId);
        return jsonRes({ ok: true, deity: deityId, items: list });
      } catch (e) {
        return jsonRes({ ok: false, error: String(e.message || e), items: [] }, 500);
      }
    }

    if (path === '/api/bhajan/upload' && request.method === 'POST') {
      try {
        const form = await request.formData();
        const pin = String(form.get('pin') || '').trim();
        if (!DEFAULT_ADMIN_PIN) {
          return jsonRes({ ok: false, error: 'Cloudflare में ADMIN_UPLOAD_PIN सेट नहीं है। GitHub Actions Run workflow चलाएँ या Cloudflare Secrets में जोड़ें।' }, 503);
        }
        if (pin !== DEFAULT_ADMIN_PIN) {
          return jsonRes({ ok: false, error: 'गलत Admin PIN! सही PIN दर्ज करें।' }, 403);
        }
        const deityId = String(form.get('deity') || 'shiva').toLowerCase().replace(/[^a-z0-9_]/g, '');
        const title = String(form.get('title') || '').trim().slice(0, 120);
        const file = form.get('file');
        if (!title || !file || typeof file.arrayBuffer !== 'function') {
          return jsonRes({ ok: false, error: 'भजन का नाम और MP3 फ़ाइल दोनों ज़रूरी हैं।' }, 400);
        }
        const buf = await file.arrayBuffer();
        if (buf.byteLength > 20 * 1024 * 1024) {
          return jsonRes({ ok: false, error: 'MP3 फ़ाइल 20 MB से छोटी रखें।' }, 413);
        }
        const id = deityId + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
        let storageType = 'Edge Memory';
        if (env.BHAJAN_BUCKET) {
          await env.BHAJAN_BUCKET.put('audio/' + id + '.mp3', buf, {
            httpMetadata: { contentType: 'audio/mpeg' }
          });
          storageType = 'Cloudflare R2 (Permanent)';
        } else if (env.BHAJAN_KV) {
          await env.BHAJAN_KV.put('audio_' + id, buf);
          storageType = 'Cloudflare KV (Permanent)';
        } else if (env.USER_SYNC_KV) {
          await env.USER_SYNC_KV.put('audio_' + id, buf);
          storageType = 'Cloudflare KV (Permanent)';
        } else {
          globalThis.__mjBhajanBytes[id] = new Uint8Array(buf);
        }
        const list = await readBhajanMetaList(deityId);
        const entry = {
          id,
          deity: deityId,
          title,
          size: buf.byteLength,
          url: '/api/bhajan/file/' + id,
          uploadedAt: new Date().toISOString()
        };
        list.unshift(entry);
        await writeBhajanMetaList(deityId, list);
        return jsonRes({ ok: true, item: entry, storage: storageType });
      } catch (e) {
        return jsonRes({ ok: false, error: String(e.message || e) }, 500);
      }
    }

    if (path.startsWith('/api/bhajan/file/') && request.method === 'GET') {
      try {
        const id = path.slice('/api/bhajan/file/'.length).replace(/[^a-zA-Z0-9_]/g, '');
        if (!id) return new Response('Not found', { status: 404, headers: corsHeaders });
        if (env.BHAJAN_BUCKET) {
          const obj = await env.BHAJAN_BUCKET.get('audio/' + id + '.mp3');
          if (obj) {
            return new Response(obj.body, {
              status: 200,
              headers: { ...corsHeaders, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000' }
            });
          }
        }
        const kv = env.BHAJAN_KV || env.USER_SYNC_KV;
        if (kv) {
          const ab = await kv.get('audio_' + id, { type: 'arrayBuffer' });
          if (ab) {
            return new Response(ab, {
              status: 200,
              headers: { ...corsHeaders, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000' }
            });
          }
        }
        const mem = globalThis.__mjBhajanBytes[id];
        if (mem) {
          return new Response(mem, {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000' }
          });
        }
        return new Response('MP3 not found', { status: 404, headers: corsHeaders });
      } catch (e) {
        return new Response('Error reading MP3', { status: 500, headers: corsHeaders });
      }
    }

    if (path === '/api/bhajan/delete' && request.method === 'POST') {
      try {
        const body = await request.json();
        if (!DEFAULT_ADMIN_PIN) {
          return jsonRes({ ok: false, error: 'Cloudflare में ADMIN_UPLOAD_PIN सेट नहीं है।' }, 503);
        }
        if (String(body.pin || '').trim() !== DEFAULT_ADMIN_PIN) {
          return jsonRes({ ok: false, error: 'गलत Admin PIN' }, 403);
        }
        const deityId = String(body.deity || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
        const id = String(body.id || '').replace(/[^a-zA-Z0-9_]/g, '');
        const list = (await readBhajanMetaList(deityId)).filter((x) => x.id !== id);
        await writeBhajanMetaList(deityId, list);
        if (env.BHAJAN_BUCKET) await env.BHAJAN_BUCKET.delete('audio/' + id + '.mp3');
        if (env.BHAJAN_KV) await env.BHAJAN_KV.delete('audio_' + id);
        if (env.USER_SYNC_KV) await env.USER_SYNC_KV.delete('audio_' + id);
        delete globalThis.__mjBhajanBytes[id];
        return jsonRes({ ok: true, items: list });
      } catch (e) {
        return jsonRes({ ok: false, error: String(e.message || e) }, 500);
      }
    }

    
    // --- v5.1.0 REAL HD TEMPLE PHOTO RESOLVER (Wikipedia Commons + 7-day Cache) ---
    if (path === '/api/temple-photo' && request.method === 'GET') {
      try {
        const rawQ = (url.searchParams.get('q') || '').trim().slice(0, 120);
        const rawLoc = (url.searchParams.get('loc') || '').trim().slice(0, 80);
        const rawCat = (url.searchParams.get('cat') || '').trim().slice(0, 60);
        const rawWiki = (url.searchParams.get('w') || '').trim().slice(0, 120);
        if (!rawQ) return jsonRes({ ok: false, photo: '' }, 400);

        const ua = { 'User-Agent': 'MAHAJYOTISH-App/7.2 (https://mahajyotish.ankitbhartiya143.workers.dev)' };
        const cleanQ = rawQ.replace(/\([^)]*\)/g, '').replace(/[&|]/g, ' ').replace(/\s+/g, ' ').trim();
        const cityOnly = rawLoc.split(',')[0].trim();
        const stateOnly = (rawLoc.split(',')[1] || rawLoc).trim();

        // Lightweight Devanagari -> Latin transliterator for English Wikipedia & Wikimedia Commons fallback
        const devToLat = (str) => {
          const map = {
            'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au',
            'क':'k','ख':'kh','ग':'g','घ':'gh','च':'ch','छ':'chh','ज':'j','झ':'jh','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
            'त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m',
            'य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','ळ':'l',
            'ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','ँ':'n','ः':'h','्':''
          };
          let out = '';
          const chars = Array.from(str || '');
          for (let i = 0; i < chars.length; i++) {
            const c = chars[i];
            if (map[c] !== undefined) {
              out += map[c];
              const isCons = c >= 'क' && c <= 'ह';
              const next = chars[i + 1] || '';
              const nextIsMatra = (next >= 'ा' && next <= '्') || next === 'ं' || next === 'ँ' || next === 'ः';
              if (isCons && !nextIsMatra && next !== ' ' && next !== '') out += 'a';
            } else {
              out += c;
            }
          }
          return out.replace(/\s+/g, ' ').trim();
        };

        const isGoodPhoto = (u) => {
          if (!u) return false;
          const low = u.toLowerCase();
          if (low.endsWith('.svg') || low.includes('.svg/') || low.includes('map') || low.includes('flag_') || low.includes('logo') || low.includes('icon') || low.includes('locator') || low.includes('emblem')) return false;
          return true;
        };

        const wikiSearch = async (lang, query) => {
          if (!query) return '';
          const u = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=6&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json&origin=*`;
          const r = await fetch(u, { headers: ua });
          if (!r.ok) return '';
          const d = await r.json();
          const pages = d && d.query && d.query.pages ? Object.values(d.query.pages).sort((a, b) => (a.index || 99) - (b.index || 99)) : [];
          for (const p of pages) {
            const src = p && p.thumbnail && p.thumbnail.source ? p.thumbnail.source : '';
            if (isGoodPhoto(src)) return src;
          }
          return '';
        };

        const commonsSearch = async (query) => {
          if (!query) return '';
          const u = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=640&format=json&origin=*`;
          const r = await fetch(u, { headers: ua });
          if (!r.ok) return '';
          const d = await r.json();
          const pages = d && d.query && d.query.pages ? Object.values(d.query.pages).sort((a, b) => (a.index || 99) - (b.index || 99)) : [];
          for (const p of pages) {
            const ii = p && p.imageinfo && p.imageinfo[0];
            if (!ii) continue;
            const mime = (ii.mime || '').toLowerCase();
            const src = ii.thumburl || ii.url || '';
            if ((mime.includes('jpeg') || mime.includes('png') || mime.includes('webp')) && isGoodPhoto(src)) return src;
          }
          return '';
        };

        const latQ = devToLat(cleanQ);
        const latCity = devToLat(cityOnly);
        const latState = devToLat(stateOnly);

        let photo = '';
        // 0. Exact Wikipedia article title direct pageimage lookup (100% accurate real temple photo!)
        const wikiExact = async (lang, title) => {
          if (!title) return '';
          const u = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json&origin=*`;
          const r = await fetch(u, { headers: ua });
          if (!r.ok) return '';
          const d = await r.json();
          const pages = d && d.query && d.query.pages ? Object.values(d.query.pages) : [];
          for (const p of pages) {
            const src = p && p.thumbnail && p.thumbnail.source ? p.thumbnail.source : '';
            if (isGoodPhoto(src)) return src;
          }
          return '';
        };
        if (rawWiki) photo = await wikiExact('en', rawWiki);
        if (!photo && rawWiki) photo = await commonsSearch(rawWiki);
        // 1. Hindi Wikipedia exact temple search
        if (!photo) photo = await wikiSearch('hi', cleanQ);
        // 2. Hindi Wikipedia with city/mandir
        if (!photo && cityOnly) photo = await wikiSearch('hi', cleanQ + ' ' + cityOnly);
        // 3. English Wikipedia with transliterated temple name
        if (!photo) photo = await wikiSearch('en', latQ + ' temple');
        // 4. Wikimedia Commons direct temple photo search
        if (!photo) photo = await commonsSearch(latQ + ' temple');
        // 5. Regional temple photo fallback (city / state temple on Commons / English Wiki)
        if (!photo && latCity) photo = await commonsSearch(latCity + ' Hindu temple');
        if (!photo && latState) photo = await commonsSearch(latState + ' Hindu temple India');
        if (!photo) photo = await commonsSearch('Indian Hindu temple architecture');

        return new Response(JSON.stringify({ ok: Boolean(photo), photo: photo || '' }), {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=2592000' }
        });
      } catch (e) {
        return jsonRes({ ok: false, photo: '' }, 200);
      }
    }


    // --- v9.5.0 OFFICIAL TEMPLE LIVE DARSHAN RESOLVER (YouTube Channel -> Live VideoId/ChannelId) ---
    if (path === '/api/live-darshan/resolve' && request.method === 'GET') {
      try {
        const handleRaw = (url.searchParams.get('handle') || '').trim();
        const chRaw = (url.searchParams.get('channelId') || '').trim();
        let targetUrl = '';
        if (chRaw && /^UC[a-zA-Z0-9_-]{22}$/.test(chRaw)) {
          targetUrl = 'https://www.youtube.com/channel/' + chRaw + '/live';
        } else if (handleRaw && /^@[a-zA-Z0-9._-]{2,60}$/.test(handleRaw)) {
          targetUrl = 'https://www.youtube.com/' + handleRaw + '/live';
        } else {
          return jsonRes({ ok: false, error: 'Invalid handle or channelId' }, 400);
        }

        const ytHeaders = {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          'Accept-Language': 'hi-IN,hi;q=0.9,en-US;q=0.8,en;q=0.7'
        };
        const resp = await fetch(targetUrl, { headers: ytHeaders, redirect: 'follow' });
        const page = await resp.text();

        const chMatch = page.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/) || page.match(/"externalId":"(UC[a-zA-Z0-9_-]{22})"/);
        const channelId = chRaw || (chMatch ? chMatch[1] : '');

        let liveVideoId = '';
        let isLiveNow = false;
        const canon = page.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/);
        if (canon && (page.includes('"isLiveNow":true') || page.includes('"isLive":true') || page.includes('LIVE_STREAM_OFFLINE') === false)) {
          liveVideoId = canon[1];
          isLiveNow = page.includes('"isLiveNow":true') || page.includes('"isLive":true');
        }

        let latestVideoId = liveVideoId;
        if (!isLiveNow && (handleRaw || channelId)) {
          const basePrefix = handleRaw ? ('https://www.youtube.com/' + handleRaw) : ('https://www.youtube.com/channel/' + channelId);
          // Tier 2: Check past live streams (/streams) for this exact temple
          try {
            const stResp = await fetch(basePrefix + '/streams', { headers: ytHeaders, redirect: 'follow' });
            const stPage = await stResp.text();
            const vMatch = stPage.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
            if (vMatch) latestVideoId = vMatch[1];
          } catch (e2) {}
          // Tier 3: If /streams has none, check latest darshan/aarti video (/videos) on this exact temple channel
          if (!latestVideoId) {
            try {
              const vidResp = await fetch(basePrefix + '/videos', { headers: ytHeaders, redirect: 'follow' });
              const vidPage = await vidResp.text();
              const vMatch2 = vidPage.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
              if (vMatch2) latestVideoId = vMatch2[1];
            } catch (e3) {}
          }
        }

        return new Response(JSON.stringify({
          ok: true,
          channelId: channelId,
          liveVideoId: isLiveNow ? liveVideoId : '',
          latestVideoId: latestVideoId || liveVideoId || '',
          isLiveNow: isLiveNow
        }), {
          status: 200,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=300'
          }
        });
      } catch (e) {
        return jsonRes({ ok: false, error: 'Resolve failed' }, 200);
      }
    }

    if (path === '/api/health' && request.method === 'GET') {
      return jsonRes({
        status: 'ok',
        platform: 'cloudflare-worker',
        aiConfigured: Boolean(apiKey),
        envKeys: env ? Object.keys(env) : [],
        model,
        timestamp: new Date().toISOString()
      });
    }

    // 1b. Universal Global Village / Town / City Search Proxy (All Countries + Exact IANA Timezone)
    if (path === '/api/search-place' && request.method === 'GET') {
      const q = (url.searchParams.get('q') || '').trim();
      if (q.length < 2) return jsonRes({ results: [] });
      const results = [];
      const seen = new Set();
      const pushUnique = (display, lat, lon, tz = 5.5, ianaTz = '') => {
        const key = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
        if (!display || Number.isNaN(Number(lat)) || Number.isNaN(Number(lon)) || seen.has(key)) return;
        seen.add(key);
        results.push({ display: display.slice(0, 88), lat: Number(lat).toFixed(4), lon: Number(lon).toFixed(4), tz, ianaTz });
      };

      try {
        const omRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=15&language=en&format=json`, {
          signal: AbortSignal.timeout(7000)
        });
        if (omRes.ok) {
          const omJson = await omRes.json();
          const list = Array.isArray(omJson?.results) ? omJson.results : [];
          for (const r of list) {
            const parts = [r.name, r.admin2, r.admin1, r.country].filter(Boolean);
            const tz = r.country_code === 'IN' ? 5.5 : Math.round((Number(r.longitude || 0) / 15) * 2) / 2;
            pushUnique(parts.join(', '), r.latitude, r.longitude, tz, r.timezone || (r.country_code === 'IN' ? 'Asia/Kolkata' : ''));
          }
        }
      } catch (_) {}

      if (results.length < 6) {
        try {
          const nomRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&accept-language=hi,en&limit=12&q=${encodeURIComponent(q)}`, {
            headers: { 'Accept': 'application/json', 'User-Agent': 'MAHAJYOTISH-App/1.0' },
            signal: AbortSignal.timeout(7000)
          });
          if (nomRes.ok) {
            const rows = await nomRes.json();
            if (Array.isArray(rows)) {
              for (const r of rows) {
                const cc = String(r.address?.country_code || '').toUpperCase();
                const tz = cc === 'IN' ? 5.5 : Math.round((Number(r.lon || 0) / 15) * 2) / 2;
                pushUnique(r.display_name, r.lat, r.lon, tz, cc === 'IN' ? 'Asia/Kolkata' : '');
              }
            }
          }
        } catch (_) {}
      }

      if (results.length < 4) {
        try {
          const phRes = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8`, {
            signal: AbortSignal.timeout(6000)
          });
          if (phRes.ok) {
            const phJson = await phRes.json();
            const feats = Array.isArray(phJson?.features) ? phJson.features : [];
            for (const f of feats) {
              const p = f.properties || {};
              const coords = f.geometry?.coordinates || [];
              const parts = [p.name, p.county || p.city, p.state, p.country].filter(Boolean);
              const tz = p.countrycode === 'IN' ? 5.5 : Math.round((Number(coords[0] || 0) / 15) * 2) / 2;
              pushUnique(parts.join(', '), coords[1], coords[0], tz, p.countrycode === 'IN' ? 'Asia/Kolkata' : '');
            }
          }
        } catch (_) {}
      }

      return jsonRes({ results: results.slice(0, 15) });
    }


    // 1c. Reverse Geocode GPS Coordinates -> Village / Town / City Name (v8.0.0)
    if (path === '/api/reverse-place' && request.method === 'GET') {
      const lat = Number(url.searchParams.get('lat'));
      const lon = Number(url.searchParams.get('lon'));
      if (Number.isNaN(lat) || Number.isNaN(lon)) return jsonRes({ error: 'Invalid coordinates' }, 400);
      try {
        const nomRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&accept-language=hi,en&lat=${lat}&lon=${lon}`, {
          headers: { 'Accept': 'application/json', 'User-Agent': 'MAHAJYOTISH-App/8.0' },
          signal: AbortSignal.timeout(7000)
        });
        if (nomRes.ok) {
          const d = await nomRes.json();
          const a = d.address || {};
          const place = a.village || a.hamlet || a.town || a.city || a.suburb || a.county || a.state_district || 'मेरी लोकेशन';
          const dist = a.state_district || a.county || '';
          const state = a.state || '';
          const cc = String(a.country_code || 'IN').toUpperCase();
          const display = [place, dist && dist !== place ? dist : '', state].filter(Boolean).join(', ') || d.display_name || 'मेरी लोकेशन';
          const tz = cc === 'IN' ? 5.5 : Math.round((lon / 15) * 2) / 2;
          return jsonRes({ display: display.slice(0, 88), lat: lat.toFixed(4), lon: lon.toFixed(4), tz, countryCode: cc });
        }
      } catch (_) {}
      return jsonRes({ display: `मेरी लोकेशन (${lat.toFixed(2)}, ${lon.toFixed(2)})`, lat: lat.toFixed(4), lon: lon.toFixed(4), tz: 5.5 });
    }

    // 2. Palm Analysis
    if (path === '/api/analyze-palm' && request.method === 'POST') {
      try {
        if (!apiKey) {
          return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY in Cloudflare Worker Variables and Secrets.' }, 503);
        }
        const body = await request.json().catch(() => ({}));
        const { imageBase64, mimeType = 'image/jpeg', handSide = 'right', language = 'hi' } = body;
        if (!imageBase64 || typeof imageBase64 !== 'string') {
          return jsonRes({ error: 'MISSING_IMAGE', message: 'Base64 palm image required.' }, 400);
        }

        const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '').trim();
        const targetLang = language === 'en' ? 'English' : 'Hindi (सरल, सहज, प्रीमियम पारंपरिक हस्तरेखा हिंदी)';
        const handLabel = handSide === 'left' ? 'Left Hand' : 'Right Hand';

        const promptText = `You are a Senior Traditional Indian Samudrika Shastra (Hastrekha) Master & Gemini Vision Analyst.
Analyze the ACTUAL uploaded palm image (${handLabel}) in deep, crystal-clear, easy-to-understand ${targetLang} so a layperson understands every detail uniquely for THIS specific palm (NEVER give short 1-line generic boilerplate).
STRICT RULES:
- Inspect the palm shape, fingers, thumb, all major mounts (गुरु, शनि, सूर्य, बुध, शुक्र, चंद्र, मंगल पर्वत) and ALL 7 lines (life_line, head_line, heart_line, fate_line, sun_line, mercury_line, relationship_lines).
- For EVERY major narrative field (overall_summary, personality, life_line, head_line, heart_line, fate_line, sun_line, mercury_line, relationship_lines, career, business, money, love, marriage, family, personalized_advice), write 3 to 5 clear, warm, specific sentences explaining what is visually observed on THIS palm (depth, curve, length, mount prominence) and what it traditionally signifies in easy everyday Hindi/English.
- Under "relationship_lines", "marriage", and "family": examine the Mercury mount (little finger edge) and Venus mount for traditional symbolic signs of relationship harmony, emotional depth, partnership style, and family/parenthood warmth. NEVER claim guaranteed exact numbers of children, child gender, exact number of marriages, death, or serious illness — clearly keep it traditional symbolic guidance.
- Even if secondary lines are faint or thin, describe what is observable and set visibility to "low" or "medium" rather than "not_visible" unless completely cropped or blurred out.
- For line_coordinates (life_line, head_line, heart_line, fate_line, sun_line, mercury_line, relationship_lines): return 8 to 14 exact [x, y] points (x=0..1000 left-to-right, y=0..1000 top-to-bottom — NEVER [y,x] swapped!) strictly tracing the ACTUAL VISIBLE DARK SKIN CREASE INSIDE THE PALM ONLY:
  * life_line: starts between the thumb and index finger and curves INWARD around the fleshy thumb pad (Venus mount) toward the wrist center — NEVER trace the outer edge/border of the thumb or hand!
  * heart_line: the TOP-MOST horizontal crease just below the base of the 4 fingers (from under the little finger toward the index/middle finger).
  * head_line: the MIDDLE horizontal/sloping crease BELOW the heart_line, starting near the index-thumb web and going across the palm center.
  * fate_line: vertical crease rising up the center of the palm toward the middle finger (return [] if not clearly visible).
  * sun_line: vertical crease under the ring finger (return [] if not clearly visible).
  NEVER trace the outer hand outline, NEVER return only 2 straight endpoints, and STOP strictly where the crease visibly ends inside the palm.
Return ONLY valid JSON with all keys: ${REQUIRED_FIELDS.join(', ')}, line_coordinates, and life_pillar_scores.
Ensure "detected_features" is an object containing: hand_analyzed, palm_type, finger_proportions, thumb_characteristics, and "line_visibility" (an object with keys life_line, head_line, heart_line, fate_line, sun_line, mercury_line, relationship_lines, each set to "high", "medium", "low", or "not_visible").`;

        const result = await callGemini(apiKey, model, {
          contents: [{
            role: 'user',
            parts: [
              { text: promptText },
              { inlineData: { mimeType: mimeType === 'image/jpg' ? 'image/jpeg' : mimeType, data: cleanBase64 } }
            ]
          }],
          generationConfig: { temperature: 0.65, topP: 0.92, maxOutputTokens: 6144, responseMimeType: 'application/json' }
        });

        if (!result.ok) {
          return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}: ${result.errTxt.slice(0, 220)}` }, 502);
        }

        const rawText = result.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonStr = extractJson(rawText);
        if (!jsonStr) {
          return jsonRes({ error: 'INVALID_AI_RESPONSE', message: 'Gemini returned non-JSON output.' }, 502);
        }
        const parsed = JSON.parse(jsonStr);
        for (const f of REQUIRED_FIELDS) {
          if (parsed[f] === undefined || parsed[f] === null || parsed[f] === '') parsed[f] = 'not_visible';
        }
        if (!parsed.detected_features || typeof parsed.detected_features !== 'object' || Array.isArray(parsed.detected_features)) {
          parsed.detected_features = {};
        }
        if (!parsed.detected_features.line_visibility || typeof parsed.detected_features.line_visibility !== 'object') {
          parsed.detected_features.line_visibility = {};
        }
        for (const lk of ['life_line', 'head_line', 'heart_line', 'fate_line', 'sun_line', 'mercury_line', 'relationship_lines']) {
          const cur = parsed.detected_features.line_visibility[lk] || parsed.detected_features[lk];
          if (cur && cur !== 'not_visible') {
            parsed.detected_features.line_visibility[lk] = cur === 'clear' || cur === 'visible' ? 'high' : cur === 'moderate' ? 'medium' : cur === 'faint' ? 'low' : cur;
          } else if (Array.isArray(parsed.line_coordinates?.[lk]) && parsed.line_coordinates[lk].length > 0) {
            parsed.detected_features.line_visibility[lk] = 'medium';
          } else if (typeof parsed[lk] === 'string' && parsed[lk].trim() && parsed[lk] !== 'not_visible') {
            parsed.detected_features.line_visibility[lk] = 'medium';
          } else {
            parsed.detected_features.line_visibility[lk] = 'not_visible';
          }
        }
        parsed._meta = { mode: 'real_ai', model: result.usedModel, platform: 'cloudflare-worker', language, generated_at: new Date().toISOString() };
        return jsonRes(parsed);
      } catch (err) {
        return jsonRes({ error: 'ANALYSIS_FAILED', message: err?.message || 'Palm analysis failed.' }, 500);
      }
    }

    // 3. Face Reading Analysis
    if (path === '/api/analyze-face' && request.method === 'POST') {
      try {
        if (!apiKey) {
          return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY in Cloudflare Worker Variables and Secrets.' }, 503);
        }
        const { imageBase64, mimeType = 'image/jpeg', language = 'hi' } = await request.json().catch(() => ({}));
        if (!imageBase64) return jsonRes({ error: 'MISSING_IMAGE', message: 'Face image required.' }, 400);

        const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '').trim();
        const targetLang = language === 'en' ? 'English' : 'Hindi (सरल, सम्मानजनक पारंपरिक सामुद्रिक शास्त्र हिंदी)';
        const prompt = `You are a Traditional Samudrika Shastra (Face Reading) Expert. Analyze ONLY clearly visible facial features in ${targetLang}. Return ONLY valid JSON with keys: overall_nature, face_shape, forehead, eyebrows, eyes, nose, lips_mouth, chin_jaw, ears (each having trait, strength, weakness, confidence), career_and_social_nature, improvement_advice, disclaimer.`;

        const result = await callGemini(apiKey, model, {
          contents: [{ role: 'user', parts: [{ text: prompt }, { inlineData: { mimeType: mimeType === 'image/jpg' ? 'image/jpeg' : mimeType, data: cleanBase64 } }] }],
          generationConfig: { temperature: 0.45, maxOutputTokens: 4096, responseMimeType: 'application/json' }
        });
        if (!result.ok) {
          return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}: ${result.errTxt.slice(0, 220)}` }, 502);
        }
        const jsonStr = extractJson(result.data?.candidates?.[0]?.content?.parts?.[0]?.text || '');
        if (!jsonStr) return jsonRes({ error: 'INVALID_AI_RESPONSE', message: 'Empty response from Gemini.' }, 502);
        const parsed = JSON.parse(jsonStr);
        parsed._meta = { mode: 'real_ai', model: result.usedModel, platform: 'cloudflare-worker', generated_at: new Date().toISOString() };
        return jsonRes(parsed);
      } catch (err) {
        return jsonRes({ error: 'FACE_ANALYSIS_FAILED', message: err?.message || 'Face analysis failed.' }, 500);
      }
    }

    // 4. Voice Q&A
    if (path === '/api/ask-palm' && request.method === 'POST') {
      try {
        if (!apiKey) {
          return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY in Cloudflare Worker Variables and Secrets.' }, 503);
        }
        const { question, report, language = 'hi' } = await request.json().catch(() => ({}));
        if (!question) return jsonRes({ error: 'MISSING_QUESTION', message: 'Question is required.' }, 400);

        const targetLang = language === 'en' ? 'English' : 'Hindi (सरल बोलचाल की हिंदी)';
        const prompt = `Answer concisely (3-5 sentences for voice playback) in ${targetLang} based ONLY on this report JSON: ${JSON.stringify(report || {}).slice(0, 12000)}\nQuestion: ${question}`;

        const result = await callGemini(apiKey, model, {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 512 }
        });
        if (!result.ok) {
          return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}: ${result.errTxt.slice(0, 220)}` }, 502);
        }
        const answer = result.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        return jsonRes({ answer });
      } catch (err) {
        return jsonRes({ error: 'QA_FAILED', message: err?.message || 'Voice Q&A failed.' }, 500);
      }
    }

    // 5. Personalized AI Jyotish (Kundli, Name Correction, Marriage Prediction)
    if (path === '/api/ai-jyotish' && request.method === 'POST') {
      try {
        if (!apiKey) {
          return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY in Cloudflare Worker Variables and Secrets.' }, 503);
        }
        const { mode = 'kundli', data = {}, language = 'hi' } = await request.json().catch(() => ({}));
        const targetLang = language === 'en' ? 'English' : 'Hindi (स्पष्ट, व्यक्तिगत और पारंपरिक वैदिक ज्योतिष हिंदी)';
        let prompt = '';

        if (mode === 'kundli') {
          prompt = `You are a Master Indian Vedic Astrologer (Parashari + Bhrigu + Lal Kitab). Generate a 100% UNIQUE, ultra-detailed, crystal-clear Janam Kundli Life Report in ${targetLang} strictly derived from THIS person's exact astronomical chart (NEVER write short generic lines; explain every single point thoroughly in easy Hindi/English citing their exact Lagna, 7th House, 10th House, Moon Sign, Nakshatra+Pada, Retrograde/Combust planets, Yogas, Doshas & exact Mahadasha/Antardasha dates):
${JSON.stringify(data).slice(0, 7500)}
Return ONLY valid JSON with these 10 keys:
- marriage_timing_and_type (4-5 sentences: exact favorable marriage years & age window, Love vs Arranged probability, and 7th lord / Venus / Jupiter role)
- spouse_appearance_and_nature (4-5 sentences: detailed description of future spouse's complexion/face/build/eyes/aura, temperament, profession & likely direction from birthplace)
- career_best_fields (4-5 sentences: exact top 4-5 best career/job/business fields suited to their 10th house, 10th lord, D10 & Sun/Saturn/Mercury/Jupiter — clearly comparing Govt Job vs Private vs Business)
- wealth_property_vehicle (3-4 sentences: money accumulation, property/home/vehicle yoga and peak financial growth years)
- past_timeline (4 sentences: key past life phases & struggles/achievements strictly from their completed Mahadasha years)
- present_situation (4 sentences: what is happening right now from their active Mahadasha, Antardasha, Pratyantardasha & live Saturn/Jupiter Gochar)
- future_roadmap (4-5 sentences: detailed year-by-year outlook for the next 5 to 10 years covering breakthroughs, promotions, wealth & major milestones)
- all_doshas_and_yogas_deep (4-5 sentences: honest, clear check of Manglik, Kaal Sarp, Pitra Dosha, Grahan Dosha, Kemdrum Dosha, Shani Sade Sati/Dhaiya & Rajyogas — explaining clearly which ones exist, which do NOT exist, and their real impact)
- health_and_family_life (3-4 sentences: health tendencies, mental peace, parents & family harmony)
- friends_social_network (3-4 sentences from 3rd & 11th house: friendships, social circle, who genuinely supports them vs who to be cautious with)
- planet_by_planet_impact (5-6 clear bullet-style sentences explaining in simple Hindi what each major planet is actively causing in their life due to its exact house & dignity)
- tailored_remedies (array of 6 specific, practical Vedic & Lal Kitab remedies strictly tailored to THIS chart's weak/afflicted planets & active dasha)`;
        } else if (mode === 'name_correction') {
          prompt = `You are an Expert Chaldean & Vedic Numerologist. Give a UNIQUE, personalized Name Correction & Vibration Analysis in ${targetLang} for:
${JSON.stringify(data).slice(0, 4000)}
Return ONLY valid JSON with keys:
- name_diagnosis (3 sentences analyzing exact spelling, compound number, Mulank & Bhagyank interaction)
- lucky_spelling_tip (2-3 sentences on the best single spelling tweak and why)
- career_finance_impact (2-3 sentences)
- signature_and_remedy (2-3 sentences: signature angle, lucky color/day, mobile/business number tip)`;
        } else if (mode === 'marriage') {
          prompt = `You are an Expert Vedic Marriage & Relationship Astrologer. Generate a UNIQUE, detailed Marriage & Future Spouse Prediction in ${targetLang} based strictly on this person's birth details & 7th house / Navamsha / Venus / Jupiter data:
${JSON.stringify(data).slice(0, 5000)}
Return ONLY valid JSON with keys:
- marriage_timing (detailed prediction of when marriage is most likely: exact favorable years, age range & auspicious months)
- marriage_type (Love Marriage vs Arranged Marriage vs Love-cum-Arranged with percentage and astrological reason)
- spouse_nature (4 sentences about future life partner's temperament, values, loyalty & family attitude)
- spouse_appearance (3-4 sentences describing realistic Indian facial features, complexion tone, eyes, smile, hair, build & aura based on 7th sign & Venus/Jupiter)
- spouse_career (2-3 sentences about likely profession/field & financial stability)
- spouse_direction_initials (likely direction from birthplace, zodiac signs, and 3-5 probable first letters of partner's name)
- first_meeting_story (3 sentences on how and where you are likely to meet)
- marriage_remedies (array of 3 practical Vedic remedies for timely & happy marriage)
- sketch_prompt_en (a concise, photorealistic hand-drawn graphite pencil portrait prompt in English describing the future spouse's face based on gender=${data.spouseGender || 'female'}, age=${data.spouseAge || '25'}, Indian ethnicity, eyes, smile, hairstyle, traditional-modern attire, soft shading on cream sketch paper — strictly no text, no watermark)`;
        } else if (mode === 'tarot') {
          prompt = `You are a Master Vedic & Intuitive Tarot Reader. Provide a UNIQUE, deeply insightful 3-Card Tarot Reading in ${targetLang} for this user's exact question and drawn cards:
${JSON.stringify(data).slice(0, 4000)}
Return ONLY valid JSON with keys:
- past_card_reading (2-3 sentences on how the Past card shaped their situation)
- present_card_reading (2-3 sentences on current energies & hidden factors)
- future_card_reading (3 sentences on upcoming outcome & timeline)
- final_guidance (2-3 sentences of clear, empowering practical advice)
- lucky_affirmation (1 uplifting Hindi/English mantra or affirmation)`;
        } else if (mode === 'love') {
          prompt = `You are a Master Vedic Numerologist & Relationship Compatibility Expert. Analyze this couple's exact name & face compatibility data and explain clearly in ${targetLang} WHY they received this exact percentage (NEVER generic boilerplate; reference their exact names, Chaldean numbers, ruling planets, shared letters, Soul Urge vowels & Name-Rashi elements):
${JSON.stringify(data).slice(0, 4500)}
Return ONLY valid JSON with keys:
- why_this_score (3-4 sentences clearly explaining what specific name/planet/letter factors produced their exact percentage)
- deepest_strength (3 sentences on their strongest emotional & mental bond)
- potential_friction (2-3 sentences on where misunderstandings can happen and how to avoid them)
- marriage_future (3 sentences on long-term stability & marriage potential)
- couple_tips (array of 3 specific practical tips/remedies for this exact pair)`;
        } else if (mode === 'home_design') {
          prompt = `You are a Senior Indian Vastu Architect & Civil Engineer. Based strictly on this plot size, facing, family size, and selected rooms, write a practical, genuine Hindi/English architectural recommendation in ${targetLang}:
${JSON.stringify(data).slice(0, 4500)}
Return ONLY valid JSON with keys:
- layout_summary (3-4 sentences explaining why each room is placed in its exact Vastu direction for this facing & family count)
- room_size_advice (3 sentences verifying whether the plot fits all rooms on Ground Floor or if a 1st Floor/Duplex is smarter, with ventilation & sunlight tips)
- vastu_highlights (array of 4 concise Vastu placement points for Kitchen, Puja, Master Bedroom, Guest Room/Hall)
- construction_budget_tip (2-3 sentences giving realistic Indian construction cost estimate range per sq.ft. and smart material/pillar tips)`;
        } else {
          return jsonRes({ error: 'INVALID_MODE', message: 'Unsupported mode.' }, 400);
        }

        const result = await callGemini(apiKey, model, {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.72, maxOutputTokens: 4096, responseMimeType: 'application/json' }
        });
        if (!result.ok) {
          return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}: ${result.errTxt.slice(0, 220)}` }, 502);
        }
        const jsonStr = extractJson(result.data?.candidates?.[0]?.content?.parts?.[0]?.text || '');
        if (!jsonStr) return jsonRes({ error: 'INVALID_AI_RESPONSE', message: 'Non-JSON AI response.' }, 502);
        const parsed = JSON.parse(jsonStr);
        parsed._meta = { mode: 'real_ai', model: result.usedModel };
        return jsonRes(parsed);
      } catch (err) {
        return jsonRes({ error: 'JYOTISH_AI_FAILED', message: err?.message || 'AI Jyotish failed.' }, 500);
      }
    }

    // 6. Real AI Soulmate Pencil Sketch Generator (Fast & 100% Guaranteed)
    if (path === '/api/marriage-sketch' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const promptEn = String(body.promptEn || body.prompt || '').trim() || 'Hand-drawn graphite pencil portrait sketch of a graceful young Indian person smiling warmly, fine charcoal shading, detailed eyes, sketchbook paper, no text';
        const seed = Math.abs(Number(body.seed) || Math.floor(Math.random() * 999999));
        const spouseGender = String(body.spouseGender || (promptEn.toLowerCase().includes('man') && !promptEn.toLowerCase().includes('woman') ? 'male' : 'female'));

        // Tier 1: Pure Gemini Native Image Sketch (Zero third-party limits)
        if (apiKey) {
          const gSketch = await generateGeminiNativeImage(
            apiKey,
            `${promptEn}, hand-drawn graphite pencil portrait sketch on ivory sketchbook paper, fine charcoal shading, no text, no watermark`,
            '', 'image/jpeg', env
          );
          if (gSketch.imageDataUrl) {
            return jsonRes({ imageDataUrl: gSketch.imageDataUrl, engine: gSketch.engine });
          }
        }

        // Tier 2: Gemini AI Portrait Illustrator SVG (using working Gemini key, 14s timeout)
        if (apiKey) {
          try {
            const svgPrompt = `Draw a graceful, realistic hand-drawn graphite pencil portrait sketch as a standalone SVG (xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500") of: ${promptEn} (gender=${spouseGender}, variation=${seed % 97}).
Use warm cream sketchbook paper gradient (#f7f1e3 to #e8dcc4), fine graphite/charcoal paths (#1c1917, #292524, #44403c, #57534e) for hair strands, expressive eyes with iris & catchlight, eyebrows, natural nose, warm smiling lips, jawline shading, neck & Indian attire. NO text or letters inside SVG. Output ONLY raw <svg ...>...</svg>.`;
            const ep = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
            const gRes = await fetch(ep, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: svgPrompt }] }],
                generationConfig: { temperature: 0.85, maxOutputTokens: 3500 }
              }),
              signal: AbortSignal.timeout(14000)
            });
            if (gRes.ok) {
              const gj = await gRes.json();
              const rawSvg = gj?.candidates?.[0]?.content?.parts?.[0]?.text || '';
              const a = rawSvg.indexOf('<svg');
              const b = rawSvg.lastIndexOf('</svg>');
              if (a !== -1 && b > a) {
                let cleanSvg = rawSvg.slice(a, b + 6);
                if (!cleanSvg.includes('xmlns=')) cleanSvg = cleanSvg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
                const svgBytes = new TextEncoder().encode(cleanSvg);
                return jsonRes({
                  imageDataUrl: `data:image/svg+xml;base64,${arrayBufferToBase64(svgBytes.buffer)}`,
                  engine: 'Gemini AI Sketch'
                });
              }
            }
          } catch (_) {}
        }

        // Tier 3: Guaranteed Seed-Unique Graphite Portrait Sketch (Never fails / never busy)
        const isFemale = spouseGender !== 'male';
        const v1 = (seed % 5) - 2; // -2..2 jaw width
        const v2 = ((seed >> 3) % 5) - 2; // eye spacing
        const v3 = ((seed >> 6) % 3); // hair/beard style
        const jawW = 68 + v1 * 3;
        const eyeY = 212 + (v2 % 2) * 2;
        const smileCurve = 294 + (seed % 4);
        const hairFemale = v3 === 0
          ? `<path d="M116 218 C108 135 142 84 200 82 C258 84 292 135 284 218 C294 278 292 355 276 410 C266 356 266 285 262 230 C254 168 232 136 200 132 C168 136 146 168 138 230 C134 285 134 356 124 410 C108 355 106 278 116 218 Z" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.6"/>`
          : v3 === 1
          ? `<path d="M118 224 C112 132 146 80 200 80 C254 80 288 132 282 224 C298 286 306 346 286 392 C272 346 268 278 264 226 C252 158 224 132 200 128 C176 132 148 158 136 226 C132 278 128 346 114 392 C94 346 102 286 118 224 Z" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.6"/>`
          : `<path d="M120 220 C114 134 148 84 200 84 C252 84 286 134 280 220 C276 268 270 305 264 334 C258 272 260 218 256 184 C246 142 224 128 200 126 C176 128 154 142 144 184 C140 218 142 272 136 334 C130 305 124 268 120 220 Z" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.6"/><circle cx="200" cy="76" r="24" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.5"/>`;
        const hairMale = v3 === 0
          ? `<path d="M128 212 C122 142 144 92 200 90 C256 92 278 142 272 212 C266 174 256 146 232 138 C206 132 184 140 162 144 C144 150 134 176 128 212 Z" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.8"/>`
          : `<path d="M128 210 C120 138 148 86 204 86 C256 88 278 136 272 210 C266 166 250 138 220 132 C188 126 154 136 138 164 Z" fill="url(#hairG)" stroke="#1c1917" stroke-width="1.8"/>`;
        const facialExtra = isFemale
          ? `<circle cx="200" cy="${eyeY - 16}" r="3.4" fill="#292524"/><ellipse cx="128" cy="264" rx="4.5" ry="7" fill="none" stroke="#44403c" stroke-width="1.6"/><ellipse cx="272" cy="264" rx="4.5" ry="7" fill="none" stroke="#44403c" stroke-width="1.6"/><path d="M156 358 Q200 398 244 358" fill="none" stroke="#44403c" stroke-width="1.8" stroke-dasharray="3 2"/>`
          : (v3 !== 2 ? `<path d="M142 264 C144 304 168 334 200 336 C232 334 256 304 258 264 C248 292 228 318 200 320 C172 318 152 292 142 264 Z" fill="#292524" opacity="0.22"/><path d="M174 282 Q200 274 226 282" fill="none" stroke="#292524" stroke-width="2.6" opacity="0.65" stroke-linecap="round"/>` : '');

        const procSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
          <defs>
            <radialGradient id="paperG" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#faf5e8"/><stop offset="72%" stop-color="#efe5d1"/><stop offset="100%" stop-color="#dfd0b4"/></radialGradient>
            <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#292524"/><stop offset="50%" stop-color="#44403c"/><stop offset="100%" stop-color="#1c1917"/></linearGradient>
            <linearGradient id="shadeG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#292524" stop-opacity="0.16"/><stop offset="55%" stop-color="#292524" stop-opacity="0.02"/><stop offset="100%" stop-color="#292524" stop-opacity="0.2"/></linearGradient>
          </defs>
          <rect width="400" height="500" fill="url(#paperG)"/>
          <g stroke="#78716c" stroke-width="0.6" opacity="0.22">
            <line x1="28" y1="54" x2="96" y2="28"/><line x1="305" y1="42" x2="372" y2="88"/><line x1="34" y1="440" x2="108" y2="478"/><line x1="296" y1="466" x2="368" y2="424"/>
          </g>
          ${isFemale ? hairFemale : ''}
          <!-- Shoulders & Traditional Kurta/Dupatta -->
          <path d="M84 495 C92 418 128 386 168 374 L232 374 C272 386 308 418 316 495 Z" fill="#e7dbc5" stroke="#292524" stroke-width="2.1"/>
          <path d="M168 374 L200 426 L232 374" fill="none" stroke="#292524" stroke-width="2"/>
          <path d="M108 495 Q142 426 172 384 M292 495 Q258 426 228 384" fill="none" stroke="#57534e" stroke-width="1.2" opacity="0.55"/>
          <!-- Neck & Shadow -->
          <path d="M174 322 L172 378 Q200 392 228 378 L226 322 Z" fill="#efe4cf" stroke="#292524" stroke-width="1.8"/>
          <path d="M174 326 Q200 348 226 326 L225 344 Q200 356 175 344 Z" fill="#292524" opacity="0.18"/>
          <!-- Ears -->
          <path d="M${200 - jawW + 2} 226 C${200 - jawW - 14} 226 ${200 - jawW - 12} 260 ${200 - jawW + 4} 262" fill="#f3ead8" stroke="#292524" stroke-width="1.8"/>
          <path d="M${200 + jawW - 2} 226 C${200 + jawW + 14} 226 ${200 + jawW + 12} 260 ${200 + jawW - 4} 262" fill="#f3ead8" stroke="#292524" stroke-width="1.8"/>
          <!-- Face Contour -->
          <path d="M${200 - jawW} 214 C${200 - jawW} 148 164 122 200 122 C236 122 ${200 + jawW} 148 ${200 + jawW} 214 C${200 + jawW} 274 238 332 200 336 C162 332 ${200 - jawW} 274 ${200 - jawW} 214 Z" fill="#f6efe1" stroke="#1c1917" stroke-width="2.1"/>
          <path d="M${200 - jawW} 214 C${200 - jawW} 148 164 122 200 122 C236 122 ${200 + jawW} 148 ${200 + jawW} 214 C${200 + jawW} 274 238 332 200 336 C162 332 ${200 - jawW} 274 ${200 - jawW} 214 Z" fill="url(#shadeG)"/>
          ${!isFemale ? hairMale : ''}
          <!-- Eyebrows -->
          <path d="M150 ${eyeY - 14} Q168 ${eyeY - 24} 186 ${eyeY - 15}" fill="none" stroke="#1c1917" stroke-width="${isFemale ? '2.6' : '3.6'}" stroke-linecap="round"/>
          <path d="M214 ${eyeY - 15} Q232 ${eyeY - 24} 250 ${eyeY - 14}" fill="none" stroke="#1c1917" stroke-width="${isFemale ? '2.6' : '3.6'}" stroke-linecap="round"/>
          <!-- Expressive Almond Eyes -->
          <path d="M153 ${eyeY} Q169 ${eyeY - 10} 185 ${eyeY} Q169 ${eyeY + 8} 153 ${eyeY} Z" fill="#fffdf8" stroke="#1c1917" stroke-width="2"/>
          <circle cx="169" cy="${eyeY}" r="5.4" fill="#1c1917"/><circle cx="171" cy="${eyeY - 2}" r="1.7" fill="#ffffff"/>
          <path d="M215 ${eyeY} Q231 ${eyeY - 10} 247 ${eyeY} Q231 ${eyeY + 8} 215 ${eyeY} Z" fill="#fffdf8" stroke="#1c1917" stroke-width="2"/>
          <circle cx="231" cy="${eyeY}" r="5.4" fill="#1c1917"/><circle cx="233" cy="${eyeY - 2}" r="1.7" fill="#ffffff"/>
          <!-- Nose -->
          <path d="M200 ${eyeY + 4} L196 254 Q200 262 208 256" fill="none" stroke="#292524" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M190 256 Q195 260 198 258 M203 258 Q207 260 211 256" fill="none" stroke="#44403c" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Warm Smiling Lips -->
          <path d="M177 284 Q188 279 200 282 Q212 279 223 284 Q200 ${smileCurve} 177 284 Z" fill="#d6c4ae" stroke="#1c1917" stroke-width="1.7"/>
          <path d="M179 284 Q200 290 221 284" fill="none" stroke="#292524" stroke-width="1.3"/>
          ${facialExtra}
          <!-- Sketch Cross-Hatching Shading -->
          <g stroke="#44403c" stroke-width="0.9" opacity="0.28">
            <line x1="142" y1="240" x2="152" y2="256"/><line x1="146" y1="252" x2="156" y2="268"/><line x1="248" y1="240" x2="258" y2="256"/><line x1="244" y1="252" x2="254" y2="268"/>
            <line x1="186" y1="306" x2="214" y2="306"/>
          </g>
          <rect x="14" y="14" width="372" height="472" rx="12" fill="none" stroke="#78716c" stroke-width="1.2" opacity="0.45"/>
        </svg>`;
        const pBytes = new TextEncoder().encode(procSvg);
        return jsonRes({
          imageDataUrl: `data:image/svg+xml;base64,${arrayBufferToBase64(pBytes.buffer)}`,
          engine: 'Astro-Art Sketch ✓'
        });
      } catch (err) {
        return jsonRes({ error: 'SKETCH_FAILED', message: err?.message || 'Sketch generation failed.' }, 500);
      }
    }

    // 6b. Real-Time Unified AI Jyotish Guru (Kundli + Palm + Numerology + Profile)
    if (path === '/api/ai-guru' && request.method === 'POST') {
      try {
        if (!apiKey) return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY.' }, 503);
        const { question, context = {}, language = 'hi' } = await request.json().catch(() => ({}));
        if (!question) return jsonRes({ error: 'MISSING_QUESTION', message: 'Question required.' }, 400);
        const targetLang = language === 'en' ? 'English' : 'Hindi (सरल, आत्मीय और सटीक वैदिक गुरुजी शैली की हिंदी)';
        const prompt = `You are MAHAJYOTISH Acharya AI Guru — a compassionate, deeply knowledgeable Vedic Astrologer, Palmist, Numerologist & Vastu Expert.
Answer the user's question in ${targetLang} in 4-6 clear, warm sentences suitable for both reading and voice playback. Use their available chart/palm/profile context below if present (never invent chart details not given; give practical Vedic remedies where helpful):
Context: ${JSON.stringify(context).slice(0, 6000)}
User Question: ${question}`;
        const result = await callGemini(apiKey, model, {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.65, maxOutputTokens: 700 }
        });
        if (!result.ok) return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}` }, 502);
        const answer = result.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        return jsonRes({ answer, model: result.usedModel });
      } catch (err) {
        return jsonRes({ error: 'GURU_FAILED', message: err?.message || 'AI Guru failed.' }, 500);
      }
    }

    // 6c. AI Vastu Floorplan / Home Map Vision Scanner
    if (path === '/api/analyze-vastu-map' && request.method === 'POST') {
      try {
        if (!apiKey) return jsonRes({ error: 'AI_NOT_CONFIGURED', message: 'Set MY_GEMINI_KEY.' }, 503);
        const { imageBase64, mimeType = 'image/jpeg', facing = 'East', propertyType = 'Home', language = 'hi' } = await request.json().catch(() => ({}));
        if (!imageBase64) return jsonRes({ error: 'MISSING_IMAGE', message: 'Floorplan image required.' }, 400);
        const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '').trim();
        const targetLang = language === 'en' ? 'English' : 'Hindi (सरल, व्यावहारिक वास्तु शास्त्र हिंदी)';
        const prompt = `You are a Senior Indian Vastu Shastra & Architectural Floorplan Expert.
Analyze this uploaded ${propertyType} floorplan/map image assuming the main entrance/facing direction is ${facing}. Write all text in ${targetLang}.
Return ONLY valid JSON with keys:
- vastu_score (integer 45 to 96)
- overall_verdict (2-3 sentences summarizing energy flow)
- entrance_analysis (2 sentences)
- kitchen_bedroom_analysis (3 sentences)
- brahmasthan_toilet_analysis (2-3 sentences)
- detected_doshas (array of 3-4 concise observed Vastu issues)
- non_demolition_remedies (array of 4-5 practical बिना तोड़-फोड़ Vastu remedies using colors, mirrors, salt, plants, pyramid, lighting)`;
        const result = await callGemini(apiKey, model, {
          contents: [{
            role: 'user',
            parts: [
              { text: prompt },
              { inlineData: { mimeType: mimeType === 'image/jpg' ? 'image/jpeg' : mimeType, data: cleanBase64 } }
            ]
          }],
          generationConfig: { temperature: 0.45, maxOutputTokens: 2048, responseMimeType: 'application/json' }
        });
        if (!result.ok) return jsonRes({ error: 'GEMINI_ERROR', message: `HTTP ${result.status}` }, 502);
        const jsonStr = extractJson(result.data?.candidates?.[0]?.content?.parts?.[0]?.text || '');
        if (!jsonStr) return jsonRes({ error: 'INVALID_AI_RESPONSE', message: 'Non-JSON Vastu output.' }, 502);
        const parsed = JSON.parse(jsonStr);
        parsed._meta = { mode: 'real_ai', model: result.usedModel };
        return jsonRes(parsed);
      } catch (err) {
        return jsonRes({ error: 'VASTU_MAP_FAILED', message: err?.message || 'Vastu map scan failed.' }, 500);
      }
    }

    // 6d. Real AI Photorealistic Home Room Interior & 3D Exterior Image Generator
    if (path === '/api/home-room-image' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const promptEn = String(body.promptEn || body.prompt || '').trim() || 'Photorealistic modern luxury Indian home living room interior design, warm ambient lighting, sofa, dining area, architectural photography 8k';
        const fullPrompt = `${promptEn}, photorealistic architectural interior photography, ultra detailed modern Indian home decor, natural daylight and warm cove lighting, realistic furniture placement, magazine quality, no text, no watermark`;

        const gRes = await generateGeminiNativeImage(apiKey, fullPrompt, '', 'image/jpeg', env);
        if (gRes.imageDataUrl) {
          return jsonRes({ imageDataUrl: gRes.imageDataUrl, engine: gRes.engine });
        }
        return jsonRes({
          error: 'GEMINI_IMAGE_UNAVAILABLE',
          message: gRes.errorDetail || 'Gemini Image मॉडल से फोटो नहीं बन सकी।'
        }, 503);
      } catch (err) {
        return jsonRes({ error: 'ROOM_IMAGE_FAILED', message: err?.message || 'Room image failed.' }, 500);
      }
    }


    if (path === '/api/room-redesign' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const imageBase64 = String(body.imageBase64 || '').replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
        const mimeType = String(body.mimeType || 'image/jpeg').trim();
        const roomType = String(body.roomType || 'Living Room').trim();
        const style = String(body.style || 'Modern Indian Luxury').trim();
        const instructions = String(body.instructions || '').trim();
        const seed = Math.abs(Number(body.seed) || Math.floor(Math.random() * 999999));

        const editPrompt = `Redesign this exact ${roomType} photo in ${style} Indian interior design style. Keep the exact room walls, doors, windows, ceiling height, and camera perspective intact, while transforming flooring, wall finish, warm cove lighting, curtains, and realistic Vastu-friendly furniture placement. ${instructions ? 'Extra user preference: ' + instructions + '.' : ''} Photorealistic 8k interior architectural photography, no text, no watermark.`;

        let designNotesHi = '';
        let imageDataUrl = '';
        let engine = '';

        // Step A: Try Gemini Vision text analysis for exact Hindi placement advice on this room photo
        if (apiKey && imageBase64) {
          try {
            const vModel = 'gemini-2.5-flash';
            const vEp = `https://generativelanguage.googleapis.com/v1beta/models/${vModel}:generateContent?key=${encodeURIComponent(apiKey)}`;
            const vRes = await fetch(vEp, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{
                  role: 'user',
                  parts: [
                    { inlineData: { mimeType, data: imageBase64 } },
                    { text: `You are an expert Indian Vastu & Interior Designer. Look at this uploaded ${roomType} photo. Give 4 concise bullet points in Hindi explaining exactly where to place furniture, lighting, wall colors, and key items for a "${style}" makeover${instructions ? ` (${instructions})` : ''}. Also provide a 1-sentence English photorealistic prompt describing the redesigned room matching this photo's layout. Return JSON: {"hindi_tips":["..."],"english_render_prompt":"..."}` }
                  ]
                }],
                generationConfig: { responseMimeType: 'application/json', temperature: 0.4 }
              }),
              signal: AbortSignal.timeout(10000)
            });
            if (vRes.ok) {
              const vj = await vRes.json();
              const rawTxt = vj?.candidates?.[0]?.content?.parts?.[0]?.text || '';
              const parsed = JSON.parse(rawTxt);
              if (Array.isArray(parsed.hindi_tips) && parsed.hindi_tips.length) {
                designNotesHi = parsed.hindi_tips.join('\n');
              }
              if (parsed.english_render_prompt) {
                body._visionPrompt = String(parsed.english_render_prompt).trim();
              }
            }
          } catch (_) {}
        }

        // Step B: Pure Gemini Native Image-to-Image Redesign (Zero third-party limits)
        let errorDetail = '';
        if (apiKey && imageBase64) {
          const gOut = await generateGeminiNativeImage(apiKey, editPrompt, imageBase64, mimeType, env);
          if (gOut.imageDataUrl) {
            imageDataUrl = gOut.imageDataUrl;
            engine = gOut.engine;
          } else {
            errorDetail = gOut.errorDetail;
          }
        }

        return jsonRes({
          imageDataUrl,
          engine: engine || '',
          errorDetail,
          designNotesHi: designNotesHi || `• ${roomType} की दीवारों पर हल्का क्रीम/वार्म न्यूट्रल पेंट और फॉल्स सीलिंग कोव लाइटिंग लगाएं।\n• ${style} लुक के लिए मुख्य फर्नीचर को दक्षिण/पश्चिम दीवार के साथ व्यवस्थित करें।\n• खिड़की पर डबल-लेयर पर्दे और कोने में एक इंडोर प्लांट व वार्म लैंप रखें।\n• फर्श पर एंटी-स्किड मैट टाइल्स या सॉफ्ट कालीन से कमरा बड़ा और शाही दिखेगा।`
        });
      } catch (err) {
        return jsonRes({ error: 'REDESIGN_FAILED', message: err?.message || 'Redesign failed' }, 500);
      }
    }


    if (path === '/api/personality-analyze' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const imageBase64 = String(body.imageBase64 || '').replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
        const mimeType = String(body.mimeType || 'image/jpeg').trim();
        const gender = String(body.gender || 'Boy').trim();
        const occasion = String(body.occasion || 'Wedding / Shaadi').trim();
        const userGoal = String(body.userGoal || '').trim();
        const isFemale = /girl|female|woman/i.test(gender);

        const defaultColors = isFemale
          ? [
              { name_hi: 'रॉयल एमरल्ड ग्रीन', color_en: 'emerald green', hex: '#059669', why_hi: 'चेहरे पर प्राकृतिक निखार और शाही ग्रेस लाता है।', outfit_en: 'designer embroidered lehenga or silk saree with subtle gold border' },
              { name_hi: 'वाइन मरून / बरगंडी', color_en: 'deep wine maroon', hex: '#881337', why_hi: 'फेस्टिव व शादी में बेहद आकर्षक और क्लासी दिखता है।', outfit_en: 'rich wine maroon anarkali gown with gold dupatta' },
              { name_hi: 'पीच / रोज़ गोल्ड', color_en: 'soft peach rose gold', hex: '#fb7185', why_hi: 'स्किन टोन को फ्रेश, यंग और ग्लोइंग बनाता है।', outfit_en: 'pastel peach floral georgette saree or indo-western gown' },
              { name_hi: 'रॉयल नेवी ब्लू', color_en: 'royal navy blue', hex: '#1e3a8a', why_hi: 'ऑफिस, पार्टी और शाम के फंक्शन में बेहद स्मार्ट व कॉन्फिडेंट लुक देता है।', outfit_en: 'tailored navy blue evening dress or chic blazer set' }
            ]
          : [
              { name_hi: 'रॉयल नेवी ब्लू', color_en: 'royal navy blue', hex: '#1e3a8a', why_hi: 'हर स्किन टोन पर शार्प, रॉयल और आत्मविश्वासी लुक देता है।', outfit_en: 'tailored navy blue bandhgala blazer with crisp white shirt' },
              { name_hi: 'एमरल्ड बॉटल ग्रीन', color_en: 'emerald bottle green', hex: '#065f46', why_hi: 'शादी, पार्टी और फेस्टिव में भीड़ से अलग और क्लासी दिखता है।', outfit_en: 'emerald green silk kurta with embroidered Nehru jacket' },
              { name_hi: 'वाइन मरून / बरगंडी', color_en: 'deep wine maroon', hex: '#7f1d1d', why_hi: 'शाम के फंक्शन व डेट पर दमदार और आकर्षक पर्सनैलिटी बनाता है।', outfit_en: 'sharp wine maroon tailored suit or indo-western sherwani' },
              { name_hi: 'आइवरी / क्रीम बेज', color_en: 'ivory cream beige', hex: '#d6c3a5', why_hi: 'दिन के फंक्शन, ऑफिस और कैज़ुअल लुक में साफ व लग्ज़री फील देता है।', outfit_en: 'ivory linen shirt with tailored beige chinos and brown loafers' }
            ];

        if (apiKey && imageBase64) {
          try {
            const vEp = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
            const promptText = `You are India's top Celebrity Stylist, Grooming Coach, and Personality Development Expert. Analyze the uploaded photo of this ${isFemale ? 'Indian young woman/girl' : 'Indian young man/boy'} for the occasion "${occasion}"${userGoal ? ` (User goal: ${userGoal})` : ''}.
Be warm, encouraging, respectful, and deeply practical in Hindi. If you notice any visible dullness, uneven tone, dark circles, or minor blemishes/spots on the face, give gentle, safe daily skincare & grooming advice (sunscreen, gentle cleanser, vitamin C/niacinamide, hydration, sleep, plus advising a dermatologist for persistent marks — never diagnose medical diseases).
Return STRICT JSON with these exact keys:
{
  "face_shape": "Hindi face shape e.g. ओवल (Oval) / चौकोर / गोल",
  "skin_tone": "Hindi skin tone & undertone",
  "best_hairstyle_hi": "Best flattering hairstyle name in Hindi",
  "best_hairstyle_en": "Concise English hairstyle name for AI image rendering",
  "hairstyle_advice_hi": "2-3 sentences in Hindi on exact haircut, styling & beard/eyebrow grooming",
  "outfit_advice_hi": "Detailed Hindi advice on exact outfit silhouette, fabric, and styling for ${occasion}",
  "best_colors": [
    {"name_hi":"Color name in Hindi","color_en":"color in English","hex":"#RRGGBB","why_hi":"Why it flatters this person in Hindi","outfit_en":"Specific stylish ${occasion} outfit in English for this color"}
  ],
  "face_beauty_skincare_hi": ["4-5 actionable Hindi bullet points for face glow, spots/blemishes care, dark circles, grooming"],
  "body_fitness_posture_hi": ["3-4 actionable Hindi bullet points for body maintenance, posture, fitness & dressing proportion"],
  "clothing_upgrade_hi": ["3-4 actionable Hindi bullet points for fit, footwear, watch/accessories, fragrance"],
  "personality_confidence_hi": ["3-4 actionable Hindi bullet points for speaking style, eye contact, smile, charisma"],
  "english_person_desc": "Concise respectful 15-word English description of the person's age group, gender, skin tone, and build for fashion portrait generation"
}
Provide exactly 4 distinct flattering colors in best_colors.`;

            const res = await fetch(vEp, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{
                  role: 'user',
                  parts: [
                    { inlineData: { mimeType, data: imageBase64 } },
                    { text: promptText }
                  ]
                }],
                generationConfig: { responseMimeType: 'application/json', temperature: 0.45 }
              }),
              signal: AbortSignal.timeout(13000)
            });
            if (res.ok) {
              const j = await res.json();
              const raw = j?.candidates?.[0]?.content?.parts?.[0]?.text || '';
              const parsed = JSON.parse(raw);
              if (parsed && parsed.outfit_advice_hi) {
                if (!Array.isArray(parsed.best_colors) || parsed.best_colors.length < 3) {
                  parsed.best_colors = defaultColors;
                }
                return jsonRes({ ok: true, engine: 'Gemini Vision Stylist ✓', ...parsed });
              }
            }
          } catch (_) {}
        }

        // Rich smart fallback if AI Vision is busy
        return jsonRes({
          ok: true,
          engine: 'MAHAJYOTISH Style Engine ✓',
          face_shape: 'ओवल / संतुलित चेहरा',
          skin_tone: 'वार्म इंडियन स्किन टोन',
          best_hairstyle_hi: isFemale ? 'सॉफ्ट लेयर्ड वेव्स व साइड पार्टिंग' : 'टेक्सचर्ड साइड-फेड व वॉल्यूम क्विफ',
          best_hairstyle_en: isFemale ? 'soft layered waves with side parting' : 'modern textured side fade with voluminous quiff and neat trimmed beard',
          hairstyle_advice_hi: isFemale
            ? 'चेहरे के किनारों पर सॉफ्ट लेयर्स रखने से जॉलाइन और गाल बेहद आकर्षक दिखते हैं। फंक्शन के अनुसार हल्के वेव्स या लो-बन बहुत क्लासी लगेगा।'
            : 'किनारों से साफ टेपर फेड और ऊपर हल्का वॉल्यूम रखने से चेहरा शार्प व लंबा दिखता है। दाढ़ी को क्लीन लाइन में ट्रिम रखें।',
          outfit_advice_hi: isFemale
            ? `${occasion} के लिए फिटेड सिलुएट, हल्की एम्ब्रॉयडरी और फ्लोई फैब्रिक (जॉर्जेट/सिल्क/क्रेप) चुनें। गले में मिनिमल जूलरी और मैचिंग हील्स/जूती से पूरा लुक रॉयल दिखेगा।`
            : `${occasion} के लिए परफेक्ट शोल्डर-फिट ब्लेज़र, कुर्ता-जैकेट या क्रिस्प शर्ट-ट्राउज़र पहनें। ओवरसाइज़ या ढीले कपड़ों के बजाय टेलर्ड फिट चुनें।`,
          best_colors: defaultColors,
          face_beauty_skincare_hi: [
            'दिन में दो बार माइल्ड फेस वॉश से चेहरा साफ करें और रोज़ सुबह SPF 50 सनस्क्रीन ज़रूर लगाएं।',
            'चेहरे पर हल्के दाग-धब्बे या टैन के लिए विटामिन-C सीरम या नियासिनामाइड (Niacinamide) और रात में एलोवेरा जेल लाभकारी है।',
            'रोज़ कम से कम 3 लीटर पानी पिएं, 7-8 घंटे नींद लें और हफ्ते में 1 बार हल्का स्क्रब/मुल्तानी मिट्टी पैक इस्तेमाल करें।',
            'यदि किसी दाग या पिंपल की समस्या लंबे समय से है तो किसी डर्मेटोलॉजिस्ट (त्वचा विशेषज्ञ) की सलाह ज़रूर लें।'
          ],
          body_fitness_posture_hi: [
            'हमेशा कंधे सीधे और रीढ़ तनी हुई रखकर चलें — अच्छा पोस्चर आपकी पर्सनैलिटी को तुरंत 2 गुना आकर्षक बनाता है।',
            'रोज़ 30 मिनट तेज़ वॉक, पुश-अप्स/योगा और प्रोटीन-युक्त संतुलित आहार (दाल, पनीर, अंकुरित, फल) से बॉडी टोन रखें।',
            'कपड़े हमेशा अपनी बॉडी फिटिंग के अनुसार टेलर से सही कराएं — सही फिटिंग बॉडी को ज़्यादा एथलेटिक और स्मार्ट दिखाती है।'
          ],
          clothing_upgrade_hi: [
            'हमेशा साफ और पॉलिश किए हुए जूते/सैंडल पहनें — लोग सबसे पहले चेहरे के बाद जूतों पर ध्यान देते हैं।',
            'एक क्लासिक रिस्ट वॉच (धातु या लेदर स्ट्रैप) और हल्का लॉन्ग-लास्टिंग परफ्यूम आपके लुक में तुरंत क्लास जोड़ देता है।',
            'एक साथ 3 से ज़्यादा भड़कीले रंग न पहनें; न्यूट्रल बेस के साथ 1 रॉयल कलर का कॉम्बिनेशन सबसे प्रीमियम दिखता है।'
          ],
          personality_confidence_hi: [
            'बात करते समय सामने वाले की आँखों में देखकर हल्की मुस्कान के साथ शांत और स्पष्ट आवाज़ में बोलें।',
            'जल्दबाज़ी में बोलने की जगह थोड़ा ठहराव (Pause) रखें — यह लीडरशिप और आत्मविश्वास की पहचान है।',
            'दूसरों की बात ध्यान से सुनें और रोज़ 10 मिनट अच्छी किताब या नया स्किल सीखें।'
          ],
          english_person_desc: isFemale ? 'stylish young Indian woman with warm skin tone and confident smile' : 'stylish young Indian man with warm skin tone and confident smile'
        });
      } catch (err) {
        return jsonRes({ error: 'PERSONALITY_ANALYZE_FAILED', message: err?.message || 'Analyze failed' }, 500);
      }
    }

    if (path === '/api/personality-look' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const imageBase64 = String(body.imageBase64 || '').replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
        const mimeType = String(body.mimeType || 'image/jpeg').trim();
        const gender = String(body.gender || 'Boy').trim();
        const occasion = String(body.occasion || 'Wedding').trim();
        const outfitColor = String(body.outfitColor || 'royal navy blue').trim();
        const outfitDesc = String(body.outfitDesc || 'stylish Indian designer outfit').trim();
        const hairstyle = String(body.hairstyle || 'modern flattering hairstyle').trim();
        const personDesc = String(body.personDesc || (/girl|female|woman/i.test(gender) ? 'stylish young Indian woman' : 'stylish young Indian man')).trim();

        const editPrompt = imageBase64
          ? `Transform this exact person from the uploaded photo into a stunning, photorealistic ${occasion} fashion portrait. STRICTLY preserve the person's exact face, facial features, skin tone, and identity from the input image. Dress them in a perfectly fitted ${outfitColor} ${outfitDesc}, style their hair into a flattering ${hairstyle}, add natural radiant skin finish and confident smile, magazine-quality studio/event background lighting, upper-body fashion portrait, ultra detailed 8k photography, no text, no watermark.`
          : `Photorealistic 8k Indian fashion portrait of a ${personDesc}, wearing a tailored ${outfitColor} ${outfitDesc} for ${occasion}, ${hairstyle}, glowing healthy skin, confident smile, soft cinematic bokeh lighting, editorial fashion portrait, no text, no watermark.`;

        const gLook = await generateGeminiNativeImage(apiKey, editPrompt, imageBase64, mimeType, env);
        if (gLook.imageDataUrl) {
          return jsonRes({ imageDataUrl: gLook.imageDataUrl, engine: gLook.engine });
        }

        return jsonRes({
          error: 'GEMINI_IMAGE_UNAVAILABLE',
          message: gLook.errorDetail || 'Gemini Image API अभी उपलब्ध नहीं है।'
        }, 503);
      } catch (err) {
        return jsonRes({ error: 'LOOK_FAILED', message: err?.message || 'Look generation failed' }, 500);
      }
    }

    // 7. Serve all static frontend files (index.html, manifest.json, sw.js, icons)
    if (env && env.ASSETS) {
      const assetRes = await env.ASSETS.fetch(request);
      const p = url.pathname || '/';
      if (p === '/' || p.endsWith('.html') || p === '/sw.js' || p === '/version.json') {
        const hdrs = new Headers(assetRes.headers);
        hdrs.set('Cache-Control', 'no-cache, no-store, must-revalidate');
        hdrs.set('Pragma', 'no-cache');
        hdrs.set('Expires', '0');
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers: hdrs
        });
      }
      if (p.startsWith('/assets/')) {
        const hdrs = new Headers(assetRes.headers);
        hdrs.set('Cache-Control', 'public, max-age=31536000, immutable');
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers: hdrs
        });
      }
      return assetRes;
    }
    return new Response('MAHAJYOTISH Worker Active — Static ASSETS binding missing.', { status: 200 });
  }
};