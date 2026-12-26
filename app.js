/* =========================================================================
   SANMUGAA TAILORING & BOUTIQUE — APPLICATION LOGIC
   ========================================================================= */
(() => {
  'use strict';

  // ---- State ----
  let lang = 'en';
  let bag = [];
  let wish = [];
  let filter = 'all';
  let searchQ = '';
  let sortBy = 'featured';
  let galFilter = 'all';
  let selectedSvc = '';
  let lastRoute = '';

  // Product detail ephemeral state
  let pdpView = 0;
  let pdpColour = '';
  let pdpSize = 'M';
  let pdpQty = 1;

  // Lightbox state
  let lbItems = [];
  let lbIndex = 0;

  try {
    lang = localStorage.getItem('sanmugaa_lang') || localStorage.getItem('lang') || 'en';
    bag = JSON.parse(localStorage.getItem('sanmugaa_bag') || localStorage.getItem('bag') || '[]');
    wish = JSON.parse(localStorage.getItem('sanmugaa_wish') || '[]');
    if (!Array.isArray(bag)) bag = [];
    if (!Array.isArray(wish)) wish = [];
  } catch { /* ignore storage errors */ }

  // ---- Colour photos: <name>-<view>-<colour>.webp ----
  const TINTS = {
    'sanmugaa-dress': ['maroon', 'plum', 'black'],
    'white-dress': ['rose', 'black', 'plum'],
    'kidds-dress': ['rose', 'navy'],
    'kurti': ['emerald-green', 'navy', 'plum']
  };
  const tint = (src, colour) => {
    const m = src.match(/^(.*)-(front|side|back)\.webp$/);
    const slug = String(colour).toLowerCase().replace(/ /g, '-');
    return m && TINTS[m[1]]?.includes(slug) ? `${m[1]}-${m[2]}-${slug}.webp` : src;
  };

  // ---- Helpers ----
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const t = (en, ta) => (lang === 'ta' ? ta : en);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const rs = n => t('LKR ', 'ரூ. ') + Number(n || 0).toLocaleString('en-LK');
  const G = () => Boolean(window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches);

  const save = () => {
    try {
      localStorage.setItem('sanmugaa_lang', lang);
      localStorage.setItem('sanmugaa_bag', JSON.stringify(bag));
      localStorage.setItem('sanmugaa_wish', JSON.stringify(wish));
    } catch { /* ignore */ }
  };

  // Enriched product getters respecting active language
  const P = PRODUCTS.map((raw, i) => ({
    ...raw,
    i,
    get name() { return t(raw.nameEn, raw.nameTa); },
    get text() { return t(raw.textEn, raw.textTa); },
    get fabric() { return t(raw.fabricEn, raw.fabricTa); },
    get stitch() { return t(raw.stitchEn, raw.stitchTa); },
    get tag() { return t(raw.tagEn, raw.tagTa); }
  }));

  const catLabel = id => {
    const c = CATS.find(x => x[0] === id);
    return c ? t(c[1], c[2]) : id;
  };

  const waUrl = msg => `https://wa.me/${SHOP.whatsapp || ''}?text=${encodeURIComponent(msg)}`;
  const VIEWS = [['Front', 'முன்'], ['Side', 'பக்கம்'], ['Back', 'பின்']];
  const NAV = [
    ['home', 'Home', 'முகப்பு'],
    ['collections', 'Collections', 'தொகுப்புகள்'],
    ['gallery', 'Lookbook', 'படத்தொகுப்பு'],
    ['custom', 'Custom Tailoring', 'தனிப்பயன் தையல்'],
    ['booking', 'Booking', 'முன்பதிவு'],
    ['about', 'About Us', 'எங்களைப் பற்றி'],
    ['contact', 'Contact', 'தொடர்பு']
  ];

  const heartSvg = () => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  const searchSvg = () => `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

  // Refined SVG hanger silhouette for bespoke items awaiting studio photos
  const hangerSvg = (cat, colour = '#4a1248', cls = '') => {
    const isBlouse = cat === 'blouse' || cat === 'bridal';
    const gid = `g_${cat}_${colour.replace('#', '')}`;
    const bodyPath = isBlouse
      ? 'M60 88 C66 108, 94 108, 100 88 L138 104 L148 158 L124 162 L118 134 L122 214 Q80 222 38 214 L42 134 L36 162 L12 158 L22 104 Z'
      : cat === 'trad'
        ? 'M62 84 C68 102, 92 102, 98 84 L128 96 L136 138 L116 142 L112 124 L112 162 L144 300 Q80 314 16 300 L48 162 L48 124 L44 142 L24 138 L32 96 Z'
        : 'M60 86 C68 104, 92 104, 100 86 L132 100 L142 146 L118 150 L114 128 L110 166 L146 298 Q80 316 14 298 L50 166 L46 128 L42 150 L18 146 L28 100 Z';
    const accent = cat === 'trad' || cat === 'bridal'
      ? `<path d="${cat === 'trad' ? 'M22 284 Q80 296 138 284' : 'M60 88 C66 110, 94 110, 100 88'}" fill="none" stroke="#e2be73" stroke-width="4" stroke-linecap="round"/>`
      : '';
    return `<svg class="${cls}" viewBox="0 0 160 326" role="img" aria-label="${esc(cat)} illustration">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${colour}" stop-opacity="0.92"/>
          <stop offset="32%" stop-color="${colour}"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.18"/>
          <stop offset="72%" stop-color="${colour}"/>
          <stop offset="100%" stop-color="#19081d" stop-opacity="0.9"/>
        </linearGradient>
      </defs>
      <path d="M80 18 C80 7, 92 7, 92 18 C92 27, 80 30, 80 39 L80 50" fill="none" stroke="#8a7c72" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M80 50 L32 84 Q80 94 128 84 Z" fill="#b38458" stroke="#7c5634" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="${bodyPath}" fill="url(#${gid})" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      ${cat === 'trad' ? `<path d="M44 96 L118 220 L102 230 L34 110 Z" fill="#d4aa57" opacity="0.58"/>` : ''}
      ${accent}
    </svg>`;
  };

  let toastTimer;
  const toast = msg => {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 2800);
  };

  const copyText = async (txt, okMsg) => {
    try {
      await navigator.clipboard.writeText(txt);
      toast(okMsg || t('Copied to clipboard!', 'நகலெடுக்கப்பட்டது!'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast(okMsg || t('Copied to clipboard!', 'நகலெடுக்கப்பட்டது!'));
    }
  };

  const sampleNote = () => `<p class="muted-note">${t(
    'Note: Prices shown are sample placeholders. Sending a WhatsApp enquiry starts a conversation and does not automatically confirm an order.',
    'குறிப்பு: காட்டப்பட்டுள்ள விலைகள் மாதிரிகள் மட்டுமே. வாட்ஸ்அப் விசாரணை ஆர்டரைத் தானாக உறுதிப்படுத்தாது; கடை பதிலளித்த பின்னரே உறுதியாகும்.'
  )}</p>`;

  const updateBadges = () => {
    const bCount = bag.reduce((s, x) => s + (Number(x.q) || 1), 0);
    $('#bagCount').textContent = bCount;
    const wc = $('#wishCount');
    wc.textContent = wish.length;
    wc.dataset.zero = wish.length ? '0' : '1';
  };

  // ---- Reusable UI Components ----
  const productCard = p => {
    const saved = wish.includes(p.i);
    const hasImg = p.imgs.length > 0;
    const hasAlt = p.imgs.length > 2;
    return `<article class="card">
      <div class="ph">
        ${p.tag ? `<span class="card-badge">${esc(p.tag)}</span>` : ''}
        <button class="card-wish" type="button" data-wish="${p.i}" aria-pressed="${saved}" aria-label="${t('Save design', 'வடிவமைப்பைச் சேமி')}">${heartSvg()}</button>
        <a class="ph-link" href="#product-${p.i}" aria-label="${esc(p.name)}">
          ${hasImg
            ? `<img class="primary-angle ${hasAlt ? 'has-alt' : ''}" loading="lazy" src="${p.imgs[0]}" alt="${esc(p.name)}">${hasAlt ? `<img class="alt-angle" loading="lazy" src="${p.imgs[2]}" alt="${esc(p.name)} — ${t('back view', 'பின் தோற்றம்')}">` : ''}`
            : `<div class="ph-soon">${hangerSvg(p.cat, p.colourHex)}<small>${t('Photo coming soon', 'படம் விரைவில்')}</small></div>`}
        </a>
      </div>
      <div class="card-cat">${esc(catLabel(p.cat))}</div>
      <h3><a href="#product-${p.i}">${esc(p.name)}</a></h3>
      <p class="card-desc">${esc(p.text)}</p>
      <div class="card-swatches" aria-label="${t('Available colours', 'கிடைக்கும் நிறங்கள்')}">
        ${p.colours.slice(0, 4).map(c => `<span class="dot-sw" style="background:${COLOUR_HEX[c] || '#8b7e91'}" title="${esc(c)}"></span>`).join('')}
      </div>
      <div class="card-price">
        <b>${rs(p.price)}</b>
        <small>${t('(sample)', '(மாதிரி)')}</small>
      </div>
      <div class="card-actions">
        <a class="btn sm" href="#product-${p.i}">${t('View details', 'விவரங்கள்')}</a>
        <a class="btn alt sm" target="_blank" rel="noopener" href="${waUrl(`SANMUGAA: ${p.name} (${rs(p.price)})`)}" aria-label="WhatsApp">${t('Enquire', 'கேள்')}</a>
      </div>
    </article>`;
  };

  const railSection = () => `
    <div class="rail-shell">
      <button class="rail-btn prev" type="button" data-rail="-1" aria-label="${t('Previous dress', 'முந்தைய ஆடை')}">‹</button>
      <div class="rail" id="rail" role="region" aria-label="${t('Hanging dress showcase', 'ஆடைகள் வரிசை')}">
        ${P.map((p, idx) => `
          <a class="rail-item" href="#product-${p.i}" data-idx="${idx}" draggable="false">
            <div class="rail-swing">
            <div class="rail-visual">
              ${p.imgs[0]
                ? `<img src="${p.imgs[0]}" alt="${esc(p.name)}" draggable="false">`
                : hangerSvg(p.cat, p.colourHex, 'hang-svg')}
            </div>
            <div class="rail-meta">
              <b>${esc(p.name)}</b>
              <small>${rs(p.price)}${p.imgs[0] ? '' : ' · ' + t('bespoke', 'தனிப்பயன்')}</small>
            </div>
            </div>
          </a>`).join('')}
      </div>
      <button class="rail-btn next" type="button" data-rail="1" aria-label="${t('Next dress', 'அடுத்த ஆடை')}">›</button>
    </div>
    <div class="rail-dots" id="railDots">
      ${P.map((_, idx) => `<button class="rail-dot" type="button" data-dot="${idx}" aria-label="${t('Go to dress', 'ஆடைக்குச் செல்')} ${idx + 1}"></button>`).join('')}
    </div>`;

  const enquiryFormHtml = () => `
    <form id="enq" class="panel" novalidate>
      <h2>${t('Custom stitching enquiry', 'தனிப்பயன் தையல் விசாரணை')}</h2>
      <p>${t('Tell us about your dream outfit and open the formatted message in WhatsApp.', 'உங்கள் விருப்ப ஆடை பற்றித் தெரிவித்து, வாட்ஸ்அப்பில் செய்தியை அனுப்புங்கள்.')}</p>
      <div class="form-row-2">
        <label class="fld">${t('Your name', 'உங்கள் பெயர்')} *
          <input name="n" autocomplete="name" placeholder="${t('e.g. Anusha', 'உதா: அனுஷா')}" required>
        </label>
        <label class="fld">${t('WhatsApp number', 'வாட்ஸ்அப் எண்')} *
          <input name="p" type="tel" autocomplete="tel" placeholder="+94 77 ..." required>
        </label>
      </div>
      <div class="form-row-2">
        <label class="fld">${t('Service', 'சேவை')}
          <select name="s">
            ${SERVICES.map(s => {
              const label = t(s[1], s[2]);
              return `<option ${selectedSvc === label ? 'selected' : ''}>${esc(label)}</option>`;
            }).join('')}
          </select>
        </label>
        <label class="fld">${t('Preferred design / fabric', 'விரும்பும் வடிவமைப்பு / துணி')}
          <input name="d" placeholder="${t('e.g. Boat neck silk blouse', 'உதா: போட் நெக் பட்டு பிளவுஸ்')}">
        </label>
      </div>
      <label class="fld">${t('Measurements / occasion / notes', 'அளவுகள் / விசேட நாள் / குறிப்புகள்')}
        <textarea name="m" rows="3" placeholder="${t('Event date, sleeve preference, colour, notes...', 'விழா நாள், கை வடிவம், நிறம், குறிப்புகள்...')}"></textarea>
      </label>
      <div class="file-drop">
        <label style="cursor:pointer;font-weight:600;color:var(--plum)">
          ${t('Optional reference photo (preview here, then attach in WhatsApp)', 'விருப்ப மாதிரிப் படம் (இங்கே பார்த்துவிட்டு வாட்ஸ்அப்பில் இணைக்கவும்)')}
          <input type="file" id="refFile" accept="image/*">
        </label>
        <div class="file-preview" id="filePreview">
          <img id="refImg" alt="${t('Reference preview', 'மாதிரிப் படம்')}">
          <div>
            <b id="refName" style="font-size:0.88rem;color:var(--plum)"></b>
            <small style="display:block;color:var(--ink-muted)">${t('Attach this image manually when WhatsApp opens.', 'வாட்ஸ்அப் திறந்தபின் இந்தப் படத்தை இணைக்கவும்.')}</small>
          </div>
        </div>
      </div>
      <p class="err" role="alert"></p>
      <div class="btn-row">
        <button class="btn wa-btn" type="submit">${t('Send via WhatsApp', 'வாட்ஸ்அப்பில் அனுப்பு')}</button>
        <button class="btn alt" type="button" id="copyEnq">${t('Copy message', 'செய்தியை நகலெடு')}</button>
      </div>
    </form>`;

  const infoSideCard = () => `
    <aside class="info-panel">
      <h3>${t('Visit or Message SANMUGAA', 'சண்முகாவைத் தொடர்புகொள்ள')}</h3>
      <p>${t('Personalised ladies tailoring crafted with care in Jaffna.', 'யாழ்ப்பாணத்தில் அன்புடன் உருவாக்கப்படும் பெண்கள் தனிப்பயன் தையல்.')}</p>
      <ul class="info-list">
        <li><span>📍</span><div><b>${t('Location', 'இடம்')}</b>${esc(t(SHOP.addressEn, SHOP.addressTa))}</div></li>
        <li><span>📞</span><div><b>${t('Phone / WhatsApp', 'தொலைபேசி / வாட்ஸ்அப்')}</b>${esc(SHOP.phone || SHOP.whatsapp || t('To be added in data.js', 'விரைவில் சேர்க்கப்படும்'))}</div></li>
        <li><span>✉️</span><div><b>${t('Email', 'மின்னஞ்சல்')}</b>${esc(SHOP.email || t('To be added in data.js', 'விரைவில் சேர்க்கப்படும்'))}</div></li>
        <li><span>🕒</span><div><b>${t('Opening Hours', 'திறக்கும் நேரம்')}</b>${esc(t(SHOP.hoursEn, SHOP.hoursTa) || t('Confirm via WhatsApp', 'வாட்ஸ்அப்பில் உறுதிசெய்யலாம்'))}</div></li>
      </ul>
      <a class="btn wa-btn" style="width:100%" target="_blank" rel="noopener" href="${waUrl('Hello SANMUGAA Tailoring & Boutique!')}">${t('Chat on WhatsApp', 'வாட்ஸ்அப்பில் பேச')}</a>
    </aside>`;

  const faqHtml = () => `
    <div class="faq-list">
      ${FAQS.map((f, idx) => `
        <details ${idx === 0 ? 'open' : ''}>
          <summary>${esc(t(f.qEn, f.qTa))}</summary>
          <p>${esc(t(f.aEn, f.aTa))}</p>
        </details>`).join('')}
    </div>`;

  // Gallery data source (auto-uses all 9 real angle photos when GALLERY is empty)
  const getGalleryItems = () => {
    if (GALLERY.length) {
      return GALLERY.map(g => ({
        src: g.src,
        cat: g.cat,
        title: t(g.titleEn || catLabel(g.cat), g.titleTa || catLabel(g.cat)),
        sub: t(g.subEn || 'Lookbook', g.subTa || 'படத்தொகுப்பு')
      }));
    }
    const items = [];
    P.filter(p => p.imgs.length).forEach(p => {
      p.imgs.forEach((src, vIdx) => {
        items.push({
          src,
          cat: p.cat,
          title: p.name,
          sub: t(...VIEWS[vIdx])
        });
      });
    });
    return items;
  };

  // ---- Filtered products helper for Collections ----
  const getFilteredProducts = () => {
    const q = searchQ.trim().toLowerCase();
    let list = P.filter(p => {
      if (filter !== 'all' && p.cat !== filter) return false;
      if (!q) return true;
      return [p.nameEn, p.nameTa, p.textEn, p.textTa, catLabel(p.cat), ...p.colours].join(' ').toLowerCase().includes(q);
    });
    if (sortBy === 'low') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'high') list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  };

  // ---- Pages ----
  const pages = {
    home: () => `
      <div class="page-enter">
        <div class="hero-top">
          <div class="eyebrow">${t('Jaffna · Ladies Tailoring & Boutique', 'யாழ்ப்பாணம் · பெண்கள் தையல் & பூட்டிக்')}</div>
          <h1>${t('Elegance in Every Stitch.', 'ஒவ்வொரு தையலிலும் அழகும் நேர்த்தியும்.')}</h1>
          <p>${t('Slide the boutique rail and tap any dress to inspect front, side & back details up close.', 'ஆடை வரிசையை நகர்த்தி, எந்த ஆடையையும் தொட்டு முன், பக்க, பின் தோற்றங்களைப் பாருங்கள்.')}</p>
        </div>

        ${railSection()}

        <div class="rail-cta btn-row center">
          <a class="btn" href="#collections">${t('Explore collections', 'தொகுப்புகளைப் பார்க்க')}</a>
          <a class="btn alt" href="#booking">${t('Book an appointment', 'நேரம் முன்பதிவு')}</a>
        </div>

        <div class="trust-strip">
          <div class="trust-grid">
            <div class="trust-item"><span class="ico">✂</span><span>${t('Custom Measurements', 'தனிப்பயன் அளவெடுப்பு')}</span></div>
            <div class="trust-item"><span class="ico">♛</span><span>${t('Bridal & Party Specialists', 'மணப்பெண் & பார்ட்டி சிறப்பு')}</span></div>
            <div class="trust-item"><span class="ico">◈</span><span>${t('Fine Finishing & Fit', 'நேர்த்தியான தையல் & பொருத்தம்')}</span></div>
            <div class="trust-item"><span class="ico">💬</span><span>${t('Easy WhatsApp Ordering', 'எளிய வாட்ஸ்அப் ஆர்டர்')}</span></div>
          </div>
        </div>

        <section class="wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Signature Pieces', 'சிறப்புப் படைப்புகள்')}</div>
            <h2>${t('Featured Boutique Designs', 'தேர்ந்தெடுக்கப்பட்ட வடிவமைப்புகள்')}</h2>
            <p>${t('Hover any dress to peek at the back view, or open it for 3-angle inspection.', 'பின் தோற்றத்தைப் பார்க்க ஆடையின் மேல் சுட்டியை வைக்கவும் அல்லது விவரங்களைத் திறக்கவும்.')}</p>
            <div class="ornament"></div>
          </div>
          <div class="grid">${P.slice(0, 3).map(productCard).join('')}</div>
          <div class="btn-row center" style="margin-top:28px">
            <a class="btn alt" href="#collections">${t('View all designs', 'அனைத்து வடிவமைப்புகளையும் பார்க்க')} (${P.length})</a>
          </div>
        </section>

        <div class="band-soft">
          <section class="wrap">
            <div class="section-head">
              <div class="eyebrow">${t('What We Craft', 'எங்கள் சேவைகள்')}</div>
              <h2>${t('Tailoring Services', 'தையல் சேவைகள்')}</h2>
              <p>${t('Tap any service to jump straight to a custom stitching enquiry.', 'எந்த சேவையையும் தொட்டு உடனே விசாரணை செய்யலாம்.')}</p>
              <div class="ornament"></div>
            </div>
            <div class="services-grid">
              ${SERVICES.map(s => `
                <button class="svc-card" type="button" data-home-svc="${esc(t(s[1], s[2]))}">
                  <span class="svc-ico">${s[0]}</span>
                  <b>${esc(t(s[1], s[2]))}</b>
                  <small>${esc(t(s[3], s[4]))}</small>
                </button>`).join('')}
            </div>
          </section>
        </div>

        <section class="wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Simple Process', 'எளிய வழிமுறை')}</div>
            <h2>${t('How Custom Ordering Works', 'ஆர்டர் செய்வது எப்படி')}</h2>
            <div class="ornament"></div>
          </div>
          <div class="steps-grid">
            <div class="step-card">
              <div class="step-num">1</div>
              <h3>${t('Choose or Share a Design', 'வடிவமைப்பைத் தேர்ந்தெடுக்கவும்')}</h3>
              <p>${t('Pick from our boutique collection or send your own inspiration photo on WhatsApp.', 'எங்கள் தொகுப்பிலிருந்து தேர்ந்தெடுக்கவும் அல்லது உங்கள் படத்தை வாட்ஸ்அப்பில் பகிரவும்.')}</p>
            </div>
            <div class="step-card">
              <div class="step-num">2</div>
              <h3>${t('Measurements & Fitting', 'அளவெடுப்பு & உறுதிப்படுத்தல்')}</h3>
              <p>${t('Share your inches online, bring a sample garment, or visit our Jaffna boutique.', 'அளவுகளை அனுப்பலாம், மாதிரி ஆடை கொடுக்கலாம், அல்லது நேரடியாகக் கடைக்கு வரலாம்.')}</p>
            </div>
            <div class="step-card">
              <div class="step-num">3</div>
              <h3>${t('Stitched with Elegance', 'நேர்த்தியாகத் தைத்துப் பெறுங்கள்')}</h3>
              <p>${t('Carefully cut, sewn, pressed and finished — ready for your special occasion.', 'கவனமாக வெட்டி, தைத்து, உங்கள் விசேட நாளுக்குத் தயாராக வழங்கப்படும்.')}</p>
            </div>
          </div>
          ${sampleNote()}
        </section>
      </div>`,

    collections: () => {
      const counts = { all: P.length };
      CATS.forEach(c => { counts[c[0]] = P.filter(p => p.cat === c[0]).length; });
      const items = getFilteredProducts();
      return `
        <div class="page-enter wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Curated Catalogue', 'தொகுப்புகள்')}</div>
            <h1>${t('All Collections & Designs', 'அனைத்து வடிவமைப்புகள்')}</h1>
            <p>${t('Filter by category, search by style or colour, and save your favourites.', 'வகை வாரியாகப் பார்க்கவும், தேடவும், விருப்பமானவற்றைச் சேமிக்கவும்.')}</p>
            <div class="ornament"></div>
          </div>

          <div class="toolbar">
            <div class="search-box">
              ${searchSvg()}
              <input id="colSearch" type="search" value="${esc(searchQ)}" placeholder="${t('Search dress, blouse, emerald, floral...', 'ஆடை, பிளவுஸ், நிறம் தேடுக...')}" aria-label="${t('Search designs', 'வடிவமைப்புகளைத் தேடுக')}">
            </div>
            <select id="colSort" class="sort-select" aria-label="${t('Sort designs', 'வரிசைப்படுத்து')}">
              <option value="featured" ${sortBy === 'featured' ? 'selected' : ''}>${t('Sort: Featured', 'வரிசை: சிறப்பு')}</option>
              <option value="low" ${sortBy === 'low' ? 'selected' : ''}>${t('Price: Low to High', 'விலை: குறைவு → அதிகம்')}</option>
              <option value="high" ${sortBy === 'high' ? 'selected' : ''}>${t('Price: High to Low', 'விலை: அதிகம் → குறைவு')}</option>
            </select>
          </div>

          <div class="chips" role="tablist" aria-label="${t('Categories', 'வகைகள்')}">
            ${[['all', 'All', 'அனைத்தும்'], ...CATS].map(c => `
              <button class="chip" type="button" data-f="${c[0]}" aria-pressed="${filter === c[0]}">
                ${t(c[1], c[2])}<span class="cnt">(${counts[c[0]] || 0})</span>
              </button>`).join('')}
          </div>

          <div id="colGrid">
            ${items.length
              ? `<div class="grid">${items.map(productCard).join('')}</div>`
              : `<div class="empty-state"><div class="big-ico">✧</div><h3>${t('No matching designs found', 'பொருந்தும் வடிவமைப்புகள் இல்லை')}</h3><p>${t('Try clearing the search or choosing another category.', 'தேடலை அழித்துவிட்டு வேறு வகையைத் தேர்வுசெய்யவும்.')}</p><button class="btn alt" type="button" id="resetFilters">${t('Show all designs', 'அனைத்தையும் காட்டு')}</button></div>`}
          </div>
          ${sampleNote()}
        </div>`;
    },

    designs: () => pages.collections(),

    gallery: () => {
      const all = getGalleryItems();
      const cats = [...new Set(all.map(x => x.cat))];
      const shown = all.filter(x => galFilter === 'all' || x.cat === galFilter);
      return `
        <div class="page-enter wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Studio Angles', 'படத்தொகுப்பு')}</div>
            <h1>${t('Boutique Lookbook', 'பூட்டிக் படத்தொகுப்பு')}</h1>
            <p>${t('Inspect the front, side and back detailing of our photographed dresses. Click any photo to zoom.', 'எங்கள் ஆடைகளின் முன், பக்க, பின் வேலைப்பாடுகளைப் பெரிதாக்கிப் பாருங்கள்.')}</p>
            <div class="ornament"></div>
          </div>

          <div class="chips" style="justify-content:center">
            <button class="chip" type="button" data-gf="all" aria-pressed="${galFilter === 'all'}">${t('All', 'அனைத்தும்')} (${all.length})</button>
            ${cats.map(c => `<button class="chip" type="button" data-gf="${c}" aria-pressed="${galFilter === c}">${esc(catLabel(c))} (${all.filter(x => x.cat === c).length})</button>`).join('')}
          </div>

          <div class="gallery-grid">
            ${shown.map((x, idx) => `
              <figure class="gal-card" data-lb="${idx}">
                <div class="gal-img"><img loading="lazy" src="${x.src}" alt="${esc(x.title)} — ${esc(x.sub)}"></div>
                <figcaption><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></figcaption>
              </figure>`).join('')}
          </div>
        </div>`;
    },

    product: i => {
      const p = P[Number(i)] || P[0];
      const has = p.imgs.length > 0;
      if (!p.colours.includes(pdpColour)) pdpColour = p.colours[0] || 'As shown';
      const saved = wish.includes(p.i);
      const related = P.filter(x => x.i !== p.i).slice(0, 3);
      return `
        <div class="page-enter wrap">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="#home">${t('Home', 'முகப்பு')}</a> /
            <a href="#collections">${t('Collections', 'தொகுப்புகள்')}</a> /
            <span>${esc(p.name)}</span>
          </nav>

          <div class="pdp-grid">
            <div class="stage-wrap">
              <div id="stage" ${has ? `data-pdp-zoom="1"` : ''}>
                ${has
                  ? `<img id="view" draggable="false" src="${tint(p.imgs[pdpView] || p.imgs[0], pdpColour)}" alt="${esc(p.name)}, ${esc(t(...VIEWS[pdpView] || VIEWS[0]))}">
                     <span class="stage-hint">${t('Drag to turn · tap to zoom', 'இழுத்துத் திருப்புங்கள் · தொட்டுப் பெரிதாக்கவும்')}</span>`
                  : `<div class="ph-soon">${hangerSvg(p.cat, p.colourHex)}<small>${t('Custom made — studio photos coming soon', 'தனிப்பயன் தையல் — படங்கள் விரைவில்')}</small></div>`}
              </div>
              <div class="colour-pick">
                <div class="field-label"><span>${t('Colour', 'நிறம்')}: <em id="colourOut">${esc(pdpColour)}</em></span></div>
                <div class="colour-dots">
                  ${p.colours.map(c => `<button class="colour-dot" type="button" data-col="${esc(c)}" aria-pressed="${c === pdpColour}" aria-label="${esc(c)}" title="${esc(c)}"><i style="background:${COLOUR_HEX[c] || p.colourHex}"></i></button>`).join('')}
                </div>
              </div>
              ${has ? `
                <div class="thumb-row">
                  ${p.imgs.map((src, n) => `
                    <button class="thumb-btn" type="button" data-v="${n}" aria-pressed="${n === pdpView}">
                      <img src="${tint(src, pdpColour)}" alt="${esc(t(...VIEWS[n]))}">
                      <span>${esc(t(...VIEWS[n]))}</span>
                    </button>`).join('')}
                </div>` : ''}
            </div>

            <form id="add" class="pdp-panel" data-i="${p.i}">
              <div class="card-cat">${esc(catLabel(p.cat))}</div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
                <h1 style="font-size:clamp(1.65rem,3vw,2.3rem);margin:0">${esc(p.name)}</h1>
                <button class="card-wish" style="position:static;flex-shrink:0" type="button" data-wish="${p.i}" aria-pressed="${saved}" aria-label="${t('Save design', 'வடிவமைப்பைச் சேமி')}">${heartSvg()}</button>
              </div>

              <div class="pdp-price">
                <strong>${rs(p.price)}</strong>
                <small style="color:var(--ink-muted)">${t('(sample price)', '(மாதிரி விலை)')}</small>
              </div>

              <p>${esc(p.text)}</p>

              <div class="spec-list">
                <div><b>${t('Fabric', 'துணி')}</b>${esc(p.fabric)}</div>
                <div><b>${t('Stitching', 'தையல்')}</b>${esc(p.stitch)}</div>
                <div><b>${t('Availability', 'நிலை')}</b>${p.available ? t('Available to order', 'ஆர்டர் செய்யலாம்') : t('Currently unavailable', 'கிடைக்காது')}</div>
                <div><b>${t('Location', 'இடம்')}</b>${esc(t(SHOP.cityEn, SHOP.cityTa))}</div>
              </div>

              <div class="field-group">
                <div class="field-label">
                  <span>${t('Size', 'அளவு')}</span>
                  <button class="link-btn" type="button" id="openSizeGuide">${t('Size guide', 'அளவு வழிகாட்டி')}</button>
                </div>
                <div class="size-row">
                  ${['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'].map(sz => {
                    const label = sz === 'Custom Fit' ? t('Custom Fit', 'உங்கள் அளவுக்கு') : sz;
                    return `<button class="size-btn" type="button" data-sz="${sz}" aria-pressed="${sz === pdpSize}">${esc(label)}</button>`;
                  }).join('')}
                </div>
                <div class="measure-drawer" id="measureDrawer" style="display:${pdpSize === 'Custom Fit' ? 'block' : 'none'}">
                  <b style="font-size:0.86rem;color:var(--plum)">${t('Enter measurements in inches (optional)', 'அளவுகளை அங்குலத்தில் உள்ளிடவும் (விருப்பம்)')}</b>
                  <div class="measure-grid">
                    <label>${t('Bust', 'மார்பு')}<input name="m_bust" placeholder='36"'></label>
                    <label>${t('Waist', 'இடுப்பு')}<input name="m_waist" placeholder='30"'></label>
                    <label>${t('Hip', 'இடுப்பு கீழ்')}<input name="m_hip" placeholder='39"'></label>
                    <label>${t('Shoulder', 'தோள்')}<input name="m_shoulder" placeholder='14.5"'></label>
                    <label>${t('Sleeve', 'கை நீளம்')}<input name="m_sleeve" placeholder='10"'></label>
                    <label>${t('Length', 'உயரம்')}<input name="m_length" placeholder='44"'></label>
                  </div>
                </div>
              </div>

              <div class="field-group">
                <div class="field-label"><span>${t('Quantity', 'எண்ணிக்கை')}</span></div>
                <div class="qty-step">
                  <button type="button" data-pdpq="-1" aria-label="Decrease">−</button>
                  <span id="pdpQtyVal">${pdpQty}</span>
                  <button type="button" data-pdpq="1" aria-label="Increase">+</button>
                </div>
              </div>

              <label class="fld">${t('Special notes / changes', 'சிறப்பு மாற்றங்கள் / குறிப்புகள்')}
                <textarea name="note" rows="2" placeholder="${t('Neck style, sleeve length, lining, event date...', 'கழுத்து வடிவம், கை நீளம், விழா நாள்...')}"></textarea>
              </label>

              <div class="btn-row" style="margin-top:16px">
                <button class="btn wa-btn" style="flex:1" type="button" id="bookBtn">${t('Book This Dress on WhatsApp', 'இந்த ஆடையை வாட்ஸ்அப்பில் முன்பதிவு')}</button>
                <button class="btn alt" style="flex:1" type="submit">${t('Add to bag', 'பையில் சேர்')}</button>
              </div>
              ${sampleNote()}
            </form>
          </div>

          <section style="margin-top:52px">
            <div class="section-head">
              <h2>${t('You May Also Like', 'உங்களுக்குப் பிடிக்கக்கூடியவை')}</h2>
              <div class="ornament"></div>
            </div>
            <div class="grid">${related.map(productCard).join('')}</div>
          </section>
        </div>`;
    },

    custom: () => `
      <div class="page-enter wrap">
        <div class="section-head">
          <div class="eyebrow">${t('Bespoke Tailoring', 'தனிப்பயன் தையல்')}</div>
          <h1>${t('Custom Stitching Services', 'தனிப்பயன் தையல் சேவைகள்')}</h1>
          <p>${t('Select a service below and tell us about your measurements, fabric or design inspiration.', 'கீழே ஒரு சேவையைத் தேர்ந்தெடுத்து உங்கள் அளவு அல்லது வடிவமைப்புப் பற்றிப் பகிருங்கள்.')}</p>
          <div class="ornament"></div>
        </div>

        <div class="services-grid" style="margin-bottom:32px">
          ${SERVICES.map(s => {
            const label = t(s[1], s[2]);
            return `<button class="svc-card ${selectedSvc === label ? 'selected' : ''}" type="button" data-svc="${esc(label)}">
              <span class="svc-ico">${s[0]}</span>
              <b>${esc(label)}</b>
              <small>${esc(t(s[3], s[4]))}</small>
            </button>`;
          }).join('')}
        </div>

        <div class="split-grid">
          ${enquiryFormHtml()}
          ${infoSideCard()}
        </div>
      </div>`,

    booking: () => `
      <div class="page-enter wrap">
        <div class="section-head">
          <div class="eyebrow">${t('In-Shop Fitting', 'நேரடி அளவெடுப்பு')}</div>
          <h1>${t('Book a Measurement Appointment', 'அளவெடுப்பு நேரம் முன்பதிவு')}</h1>
          <p>${t('Reserve a convenient time to visit our Jaffna boutique for measurements, fabric advice or bridal consultations.', 'யாழ்ப்பாணக் கடைக்கு நேரில் வந்து அளவெடுக்க அல்லது மணப்பெண் உடை ஆலோசனைக்கு நேரம் ஒதுக்குங்கள்.')}</p>
          <div class="ornament"></div>
        </div>

        <div class="split-grid">
          <form id="appt" class="panel" novalidate>
            <h2>${t('Appointment details', 'முன்பதிவு விவரங்கள்')}</h2>
            <div class="form-row-2">
              <label class="fld">${t('Your name', 'உங்கள் பெயர்')} *
                <input name="n" autocomplete="name" required>
              </label>
              <label class="fld">${t('WhatsApp / phone', 'வாட்ஸ்அப் / தொலைபேசி')} *
                <input name="p" type="tel" autocomplete="tel" placeholder="+94 77 ..." required>
              </label>
            </div>
            <label class="fld">${t('Service', 'சேவை')}
              <select name="s">${SERVICES.map(s => `<option>${esc(t(s[1], s[2]))}</option>`).join('')}</select>
            </label>
            <div class="form-row-2">
              <label class="fld">${t('Preferred date', 'விரும்பும் நாள்')} *
                <input name="d" type="date" min="${new Date().toLocaleDateString('en-CA')}" required>
              </label>
              <label class="fld">${t('Preferred time', 'விரும்பும் நேரம்')} *
                <input name="h" type="time" required>
              </label>
            </div>
            <label class="fld">${t('Notes (optional)', 'குறிப்புகள் (விருப்பம்)')}
              <textarea name="note" rows="2" placeholder="${t('Bridal consultation, saree drop-off, number of outfits...', 'மணப்பெண் ஆலோசனை, ஆடை எண்ணிக்கை...')}"></textarea>
            </label>
            <p class="err" role="alert"></p>
            <button class="btn wa-btn" type="submit">${t('Request Appointment on WhatsApp', 'வாட்ஸ்அப்பில் முன்பதிவு')}</button>
            <p class="muted-note" style="margin-top:16px">${t('Your appointment is confirmed only when the shop replies on WhatsApp.', 'கடை வாட்ஸ்அப்பில் பதிலளித்த பின்னரே முன்பதிவு உறுதியாகும்.')}</p>
          </form>
          ${infoSideCard()}
        </div>
      </div>`,

    about: () => `
      <div class="page-enter wrap narrow">
        <div class="section-head">
          <div class="eyebrow">${t('Our Story', 'எங்கள் கதை')}</div>
          <h1>${t('Crafting Elegance with Every Stitch.', 'ஒவ்வொரு தையலிலும் நேர்த்தியை உருவாக்குகிறோம்.')}</h1>
          <p>${t('SANMUGAA Tailoring & Boutique in Jaffna brings together classic South Asian tailoring artistry and modern feminine silhouettes — stitched individually for comfort, grace and confidence.', 'யாழ்ப்பாணத்தில் உள்ள சண்முகா டெய்லரிங் & பூட்டிக், பாரம்பரிய தையல் கலையையும் நவீன வடிவமைப்புகளையும் இணைத்து உங்கள் வசதிக்காகவும் அழகிற்காகவும் ஒவ்வொரு ஆடையையும் தனித்துவமாகத் தைக்கிறது.')}</p>
          <div class="ornament"></div>
        </div>

        <div class="values-grid">
          <div class="val-card"><div class="val-ico">✂</div><h3>${t('Precision Fit', 'துல்லியமான அளவு')}</h3><p>${t('Every pattern is tailored to your body measurements, never rushed.', 'ஒவ்வொரு ஆடையும் உங்கள் உடல் அளவுக்கேற்பக் கவனமாக வெட்டித் தைக்கப்படும்.')}</p></div>
          <div class="val-card"><div class="val-ico">❀</div><h3>${t('Detail & Finish', 'நுணுக்கமான வேலை')}</h3><p>${t('Neat seams, lined interiors, crisp hems and delicate handwork.', 'சுத்தமான தையல், லைனிங், நேர்த்தியான கைவேலைப்பாடுகள்.')}</p></div>
          <div class="val-card"><div class="val-ico">♛</div><h3>${t('Traditional & Modern', 'பாரம்பரியம் & நவீனம்')}</h3><p>${t('From bridal blouses and half sarees to contemporary party dresses.', 'மணப்பெண் பிளவுஸ் முதல் நவீன பார்ட்டி ஆடைகள் வரை.')}</p></div>
          <div class="val-card"><div class="val-ico">♥</div><h3>${t('Personal Care', 'அன்பான கவனிப்பு')}</h3><p>${t('Warm guidance on necklines, sleeves, fabrics and fitting adjustments.', 'கழுத்து, கை வடிவம் மற்றும் துணித் தேர்வில் தனிப்பட்ட ஆலோசனை.')}</p></div>
        </div>

        <section style="margin-top:46px">
          <div class="section-head">
            <div class="eyebrow">${t('Questions', 'கேள்விகள்')}</div>
            <h2>${t('Frequently Asked Questions', 'அடிக்கடி கேட்கப்படும் கேள்விகள்')}</h2>
          </div>
          ${faqHtml()}
        </section>
      </div>`,

    contact: () => `
      <div class="page-enter wrap">
        <div class="section-head">
          <div class="eyebrow">${t('Get in Touch', 'தொடர்புகொள்ள')}</div>
          <h1>${esc(SHOP.fullName)}</h1>
          <p>${t('Have a question about stitching, pricing or fabric? Reach out anytime on WhatsApp.', 'தையல், விலை அல்லது துணி பற்றி ஏதேனும் கேள்வி உள்ளதா? எப்போது வேண்டுமானாலும் வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்.')}</p>
          <div class="ornament"></div>
        </div>

        <div class="split-grid">
          ${enquiryFormHtml()}
          <div>
            ${infoSideCard()}
            <div class="map-frame">
              ${SHOP.mapEmbed
                ? `<iframe title="SANMUGAA location map" src="${esc(SHOP.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
                : `<div class="map-placeholder">📍 ${t('Google Maps embed URL can be added inside data.js (SHOP.mapEmbed).', 'கூகுள் வரைபட இணைப்பை data.js கோப்பில் (SHOP.mapEmbed) சேர்க்கலாம்.')}</div>`}
            </div>
          </div>
        </div>

        <section style="margin-top:44px">
          <h2 style="text-align:center;margin-bottom:18px">${t('Quick Answers', 'விரைவான பதில்கள்')}</h2>
          ${faqHtml()}
        </section>
      </div>`,

    saved: () => {
      const items = P.filter(p => wish.includes(p.i));
      return `
        <div class="page-enter wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Wishlist', 'விருப்பப் பட்டியல்')}</div>
            <h1>${t('Saved Designs', 'சேமித்த வடிவமைப்புகள்')}</h1>
            <div class="ornament"></div>
          </div>
          ${items.length
            ? `<div class="grid">${items.map(productCard).join('')}</div>`
            : `<div class="empty-state">
                <div class="big-ico">♡</div>
                <h3>${t('No saved designs yet', 'இன்னும் எந்த வடிவமைப்பும் சேமிக்கப்படவில்லை')}</h3>
                <p>${t('Tap the heart icon on any dress to save it here for easy comparison.', 'எந்த ஆடையிலும் உள்ள இதயக் குறியைத் தொட்டு இங்கே சேமித்து வைக்கலாம்.')}</p>
                <a class="btn" href="#collections">${t('Browse collections', 'தொகுப்புகளைப் பார்க்க')}</a>
              </div>`}
        </div>`;
    },

    bag: () => {
      if (!bag.length) {
        return `
          <div class="page-enter wrap narrow">
            <div class="empty-state">
              <div class="big-ico">👜</div>
              <h1>${t('Your bag is empty', 'உங்கள் பை காலியாக உள்ளது')}</h1>
              <p>${t('Explore our dresses and add designs you want to enquire about.', 'எங்கள் ஆடைகளைப் பார்த்துப் பையில் சேர்க்கவும்.')}</p>
              <a class="btn" href="#collections">${t('Explore collections', 'தொகுப்புகளைப் பார்க்க')}</a>
            </div>
          </div>`;
      }
      const subtotal = bag.reduce((s, b) => s + (P[b.i]?.price || 0) * b.q, 0);
      const lineTxt = b => {
        const p = P[b.i];
        return `${p.name} × ${b.q} (${b.size}, ${b.colour})${b.note ? ' — ' + b.note : ''} = ${rs(p.price * b.q)}`;
      };
      const orderMsg = `SANMUGAA TAILORING & BOUTIQUE\n${t('Order Enquiry', 'ஆர்டர் விசாரணை')}:\n\n${bag.map((b, idx) => `${idx + 1}. ${lineTxt(b)}`).join('\n')}\n\n${t('Estimated Subtotal (sample)', 'மதிப்பிடப்பட்ட மொத்தம் (மாதிரி)')}: ${rs(subtotal)}`;
      return `
        <div class="page-enter wrap">
          <div class="section-head">
            <div class="eyebrow">${t('Enquiry Bag', 'விசாரணைப் பை')}</div>
            <h1>${t('Your Shopping Bag', 'உங்கள் ஷாப்பிங் பை')}</h1>
          </div>
          <div class="split-grid">
            <div class="bag-list">
              ${bag.map((b, idx) => {
                const p = P[b.i];
                if (!p) return '';
                return `<div class="bag-item">
                  <a class="bag-thumb" href="#product-${p.i}">
                    ${p.imgs[0] ? `<img src="${tint(p.imgs[0], b.colour)}" alt="${esc(p.name)}">` : hangerSvg(p.cat, p.colourHex)}
                  </a>
                  <div class="bag-info">
                    <h3><a href="#product-${p.i}" style="text-decoration:none">${esc(p.name)}</a></h3>
                    <div class="bag-meta">${esc(b.colour)} · ${esc(b.size)}${b.note ? `<br>${esc(b.note)}` : ''}</div>
                    <div class="btn-row">
                      <div class="qty-step">
                        <button type="button" data-q="${idx},-1" aria-label="Decrease">−</button>
                        <span>${b.q}</span>
                        <button type="button" data-q="${idx},1" aria-label="Increase">+</button>
                      </div>
                      <button class="link-btn" type="button" data-q="${idx},0">${t('Remove', 'நீக்கு')}</button>
                    </div>
                  </div>
                  <div class="bag-right">
                    <div class="bag-sum">${rs(p.price * b.q)}</div>
                    <small style="color:var(--ink-muted)">${rs(p.price)} ${t('each', 'ஒன்று')}</small>
                  </div>
                </div>`;
              }).join('')}
            </div>

            <aside class="summary-card">
              <h3>${t('Enquiry Summary', 'விசாரணைச் சுருக்கம்')}</h3>
              <div class="summary-row"><span>${t('Items', 'எண்ணிக்கை')}</span><span>${bag.reduce((s, b) => s + b.q, 0)}</span></div>
              <div class="summary-row"><span>${t('Final pricing', 'இறுதி விலை')}</span><span>${t('Confirmed on WhatsApp', 'வாட்ஸ்அப்பில் உறுதி')}</span></div>
              <div class="summary-row total"><span>${t('Sample subtotal', 'மாதிரி மொத்தம்')}</span><span>${rs(subtotal)}</span></div>
              <div style="display:grid;gap:10px;margin-top:16px">
                <a class="btn wa-btn" target="_blank" rel="noopener" href="${waUrl(orderMsg)}">${t('Send Order Enquiry', 'ஆர்டர் விசாரணை அனுப்பு')}</a>
                <button class="btn alt" type="button" id="copyBagBtn">${t('Copy Order Summary', 'விவரங்களை நகலெடு')}</button>
                <a class="btn alt" href="#collections">${t('Continue browsing', 'தொடர்ந்து பார்க்க')}</a>
              </div>
              ${sampleNote()}
            </aside>
          </div>
        </div>`;
    }
  };

  // ---- Footer renderer ----
  const renderFooter = () => {
    $('#foot').innerHTML = `
      <div class="foot-inner">
        <div class="foot-brand">
          <img src="logo.png" alt="SANMUGAA">
          <p>${t('Ladies custom tailoring & boutique in Jaffna, Sri Lanka. Thoughtfully fitted bridal blouses, party wear and bespoke dresses.', 'யாழ்ப்பாணத்தில் உள்ள பெண்கள் தனிப்பயன் தையல் & பூட்டிக். மணப்பெண் பிளவுஸ், பார்ட்டி மற்றும் தனிப்பயன் ஆடைகள்.')}</p>
        </div>
        <div>
          <h4>${t('Explore', 'பக்கங்கள்')}</h4>
          <ul class="foot-links">
            ${NAV.map(n => `<li><a href="#${n[0]}">${t(n[1], n[2])}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4>${t('Services', 'சேவைகள்')}</h4>
          <ul class="foot-links">
            ${SERVICES.slice(0, 6).map(s => `<li><a href="#custom" data-foot-svc="${esc(t(s[1], s[2]))}">${esc(t(s[1], s[2]))}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4>${t('Contact', 'தொடர்பு')}</h4>
          <ul class="foot-links">
            <li>📍 ${esc(t(SHOP.addressEn, SHOP.addressTa))}</li>
            ${SHOP.phone ? `<li>📞 ${esc(SHOP.phone)}</li>` : ''}
            ${SHOP.email ? `<li>✉️ ${esc(SHOP.email)}</li>` : ''}
            <li><a target="_blank" rel="noopener" href="${waUrl('Hello SANMUGAA Tailoring & Boutique!')}">💬 ${t('Enquire on WhatsApp', 'வாட்ஸ்அப் விசாரணை')}</a></li>
            ${SHOP.instagram ? `<li><a target="_blank" rel="noopener" href="${esc(SHOP.instagram)}">Instagram</a></li>` : ''}
            ${SHOP.facebook ? `<li><a target="_blank" rel="noopener" href="${esc(SHOP.facebook)}">Facebook</a></li>` : ''}
          </ul>
        </div>
      </div>
      <div class="foot-bottom">© ${new Date().getFullYear()} ${esc(SHOP.fullName)} · ${esc(t(SHOP.cityEn, SHOP.cityTa))}</div>`;
  };

  // ---- Main render ----
  const render = () => {
    const rawHash = location.hash.slice(1) || 'home';
    const [r, param] = rawHash.split('-');
    const page = pages[r] ? r : 'home';
    const key = `${page}:${param || ''}`;

    if (key !== lastRoute) {
      if (page === 'product') {
        const p = P[Number(param)] || P[0];
        pdpView = 0;
        pdpColour = p.colours[0] || 'As shown';
        pdpSize = 'M';
        pdpQty = 1;
      }
      if (page === 'collections' || page === 'designs') {
        // retain filter only while staying inside collections
      } else {
        filter = 'all';
        searchQ = '';
      }
      scrollTo(0, 0);
      lastRoute = key;
    }

    document.documentElement.lang = lang;
    $('#app').innerHTML = pages[page](param);
    $('#nav').innerHTML = NAV.map(n =>
      `<a href="#${n[0]}" ${(n[0] === page || (page === 'designs' && n[0] === 'collections')) ? 'aria-current="page"' : ''}>${t(n[1], n[2])}</a>`
    ).join('');
    $('#lang').textContent = t('தமிழ்', 'English');
    $('#waFloat').href = waUrl('Hello SANMUGAA Tailoring & Boutique!');
    $('#waFloatLabel').textContent = t('WhatsApp', 'வாட்ஸ்அப்');
    updateBadges();
    renderFooter();
    initPageInteractions(page);
  };

  // ---- Rail physics & controls ----
  let railFrame = 0;

  const updateRail = () => {
    const r = $('#rail');
    if (!r) return;
    const box = r.getBoundingClientRect();
    const mid = box.left + r.clientWidth / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    for (let idx = 0; idx < r.children.length; idx++) {
      const a = r.children[idx];
      const b = a.getBoundingClientRect();
      const d = (b.left + b.width / 2 - mid) / b.width;
      const clamped = Math.max(-1, Math.min(1, d));
      const abs = Math.abs(clamped);
      const isActive = Math.abs(d) < 0.5;
      if (Math.abs(d) < closestDist) {
        closestDist = Math.abs(d);
        closestIdx = idx;
      }
      a.classList.toggle('on', isActive);
      a.style.zIndex = String(10 - Math.round(abs * 5));
      const vis = a.querySelector('.rail-visual');
      if (vis) vis.style.transform = `rotateY(${-clamped * 36}deg) scale(${1.06 - abs * 0.24})`;
    }

    $$('#railDots .rail-dot').forEach((dot, idx) => dot.classList.toggle('on', idx === closestIdx));
  };

  const scrollRailToIndex = idx => {
    const r = $('#rail');
    if (!r) return;
    const target = r.children[Math.max(0, Math.min(r.children.length - 1, idx))];
    if (!target) return;
    r.scrollTo({
      left: target.offsetLeft - r.clientWidth / 2 + target.offsetWidth / 2,
      behavior: 'smooth'
    });
  };

  const initPageInteractions = page => {
    if (page === 'product') {
      const form = $('#add');
      if (form) preload(P[Number(form.dataset.i)], pdpColour);
    }
    if (page === 'home') {
      const r = $('#rail');
      if (r) {
        r.addEventListener('scroll', () => {
          if (railFrame) return;
          railFrame = requestAnimationFrame(() => { railFrame = 0; updateRail(); });
        }, { passive: true });
        // Center on the middle real-photo dress (index 1: Ivory Blouse flanked by Emerald & Teal!)
        requestAnimationFrame(() => {
          const mid = r.children[1];
          if (mid) r.scrollLeft = mid.offsetLeft - r.clientWidth / 2 + mid.offsetWidth / 2;
          updateRail();
        });
        // Convert vertical wheel only when horizontal scroll is available & shift held or trackpad dx
        r.addEventListener('wheel', e => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
          if (e.shiftKey) {
            e.preventDefault();
            r.scrollLeft += e.deltaY;
          }
        }, { passive: false });

        if (G()) {
          gsap.from('.rail a.rail-item', {
            x: 60,
            rotation: 4,
            opacity: 0,
            transformOrigin: '50% 4px',
            stagger: 0.06,
            duration: 0.75,
            ease: 'elastic.out(1, 0.72)'
          });
        }
      }
    }

    // Attach reference file preview if enquiry form is present
    const rf = $('#refFile');
    if (rf) {
      rf.addEventListener('change', () => {
        const file = rf.files?.[0];
        const prev = $('#filePreview');
        if (!file) { prev.classList.remove('on'); return; }
        $('#refName').textContent = file.name;
        const reader = new FileReader();
        reader.onload = e => { $('#refImg').src = e.target.result; prev.classList.add('on'); };
        reader.readAsDataURL(file);
      });
    }

    // Bind live search input without losing focus
    const cs = $('#colSearch');
    if (cs) {
      cs.addEventListener('input', () => {
        searchQ = cs.value;
        const items = getFilteredProducts();
        $('#colGrid').innerHTML = items.length
          ? `<div class="grid">${items.map(productCard).join('')}</div>`
          : `<div class="empty-state"><div class="big-ico">✧</div><h3>${t('No matching designs found', 'பொருந்தும் வடிவமைப்புகள் இல்லை')}</h3><button class="btn alt" type="button" id="resetFilters">${t('Show all designs', 'அனைத்தையும் காட்டு')}</button></div>`;
      });
    }
    const csort = $('#colSort');
    if (csort) {
      csort.addEventListener('change', () => {
        sortBy = csort.value;
        render();
      });
    }
  };

  // ---- Product preview: hanger turn + fabric colour fade ----
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = src => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); };
  const preload = (p, colour) => p.imgs.forEach(src => load(tint(src, colour)));
  const turn = deg => `rotateY(${deg}deg) scale(${1 - Math.abs(deg) / 900})`;
  let turnId = 0;
  let fadeId = 0;

  const showView = async (n, dir) => {
    const form = $('#add');
    const img = $('#view');
    if (!form || !img) return;
    const p = P[Number(form.dataset.i)];
    if (!p || !p.imgs.length) return;
    const next = (n + p.imgs.length) % p.imgs.length;
    const from = img.style.transform || turn(0);
    const id = ++turnId;
    img.style.transform = '';
    if (next === pdpView) {
      if (!still()) img.animate([{ transform: from }, { transform: turn(0) }], { duration: 250, easing: 'ease-out' });
      return;
    }
    const side = dir || (next > pdpView ? 1 : -1);
    pdpView = next;
    $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.v) === pdpView));
    $$('.colour-fade').forEach(el => el.remove());
    const ready = load(tint(p.imgs[next], pdpColour));
    let out;
    if (!still()) {
      out = img.animate([{ transform: from }, { transform: turn(-90 * side) }], { duration: 170, easing: 'ease-in', fill: 'forwards' });
      await out.finished.catch(() => {});
    }
    await ready;
    if (id !== turnId || !img.isConnected) { out?.cancel(); return; }
    img.src = tint(p.imgs[next], pdpColour);
    img.alt = `${p.name}, ${t(...VIEWS[next])}`;
    img.getAnimations().forEach(a => a.cancel());
    if (!still()) img.animate([{ transform: turn(90 * side) }, { transform: turn(0) }], { duration: 340, easing: 'cubic-bezier(0.2, 0.8, 0.25, 1)' });
  };

  const changeColour = async () => {
    const p = P[Number($('#add').dataset.i)];
    const img = $('#view');
    if (!img) {
      const art = $('#stage svg');
      if (art) art.outerHTML = hangerSvg(p.cat, COLOUR_HEX[pdpColour] || p.colourHex);
      return;
    }
    const id = ++fadeId;
    preload(p, pdpColour);
    $$('[data-v] img').forEach((el, n) => { el.src = tint(p.imgs[n], pdpColour); });
    const src = tint(p.imgs[pdpView], pdpColour);
    await load(src);
    if (id !== fadeId || !img.isConnected) return;
    const view = pdpView;
    $$('.colour-fade').forEach(el => el.remove());
    if (still()) { img.src = src; return; }
    const top = img.cloneNode();
    top.removeAttribute('id');
    top.className = 'colour-fade';
    top.src = src;
    Object.assign(top.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${img.offsetWidth}px`, height: `${img.offsetHeight}px` });
    const cs = getComputedStyle(img);
    Object.assign(top.style, { objectFit: cs.objectFit, mixBlendMode: cs.mixBlendMode });
    img.after(top);
    await top.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: 'ease-in-out', fill: 'forwards' }).finished.catch(() => {});
    if (id !== fadeId || view !== pdpView) return top.remove();
    img.src = src;
    await img.decode().catch(() => {});
    top.remove();
  };

  // ---- Lightbox ----
  const openLightbox = (items, index) => {
    lbItems = items;
    lbIndex = (index + items.length) % items.length;
    const dlg = $('#lightbox');
    const cur = lbItems[lbIndex];
    $('#lbImg').src = cur.src;
    $('#lbImg').alt = cur.title;
    $('#lbCap').textContent = `${cur.title}${cur.sub ? ' — ' + cur.sub : ''}`;
    $$('.lb-nav').forEach(b => { b.style.display = items.length > 1 ? 'grid' : 'none'; });
    if (!dlg.open) dlg.showModal();
  };

  const stepLightbox = delta => {
    if (!lbItems.length) return;
    openLightbox(lbItems, lbIndex + delta);
  };

  // ---- Size Guide Modal ----
  const openSizeGuide = () => {
    const dlg = $('#sizeModal');
    dlg.innerHTML = `
      <button class="modal-close" type="button" data-close="sizeModal" aria-label="Close">×</button>
      <h2>${t('Size Guide (Inches)', 'அளவு வழிகாட்டி (அங்குலம்)')}</h2>
      <p>${t('General reference chart. For the best tailored fit, choose "Custom Fit" or book a measurement visit in Jaffna.', 'பொதுவான அளவு அட்டவணை. மிகச்சரியான பொருத்தத்திற்கு "உங்கள் அளவுக்கு" என்பதைத் தேர்வுசெய்யவும்.')}</p>
      <table class="size-table">
        <thead><tr><th>${t('Size', 'அளவு')}</th><th>${t('Bust', 'மார்பு')}</th><th>${t('Waist', 'இடுப்பு')}</th><th>${t('Hip', 'இடுப்பு கீழ்')}</th><th>${t('Shoulder', 'தோள்')}</th></tr></thead>
        <tbody>${SIZE_GUIDE.map(r => `<tr>${r.map((c, idx) => idx ? `<td>${c}"</td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <div class="btn-row center" style="margin-top:18px">
        <button class="btn" type="button" data-close="sizeModal">${t('Got it', 'சரி')}</button>
      </div>`;
    dlg.showModal();
  };

  // ---- Collect Custom Measurements ----
  const readMeasurements = form => {
    const keys = [
      ['m_bust', t('Bust', 'மார்பு')],
      ['m_waist', t('Waist', 'இடுப்பு')],
      ['m_hip', t('Hip', 'இடுப்பு கீழ்')],
      ['m_shoulder', t('Shoulder', 'தோள்')],
      ['m_sleeve', t('Sleeve', 'கை')],
      ['m_length', t('Length', 'உயரம்')]
    ];
    const parts = [];
    for (const [k, label] of keys) {
      const val = form.elements[k]?.value?.trim();
      if (val) parts.push(`${label}: ${val}`);
    }
    return parts.join(', ');
  };

  const buildProductNote = form => {
    const ms = pdpSize === 'Custom Fit' ? readMeasurements(form) : '';
    const extra = form.elements.note?.value?.trim() || '';
    return [ms ? `${t('Measurements', 'அளவுகள்')}: ${ms}` : '', extra].filter(Boolean).join(' | ');
  };

  const menuToggle = open => {
    $('#nav').classList.toggle('open', open);
    $('#menu').setAttribute('aria-expanded', String(open));
  };

  // ---- Global Click Handler ----
  addEventListener('click', e => {
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) { $(`#${closeBtn.dataset.close}`)?.close(); return; }

    // Close modal when clicking backdrop
    if (e.target.tagName === 'DIALOG') { e.target.close(); return; }

    const railBtn = e.target.closest('[data-rail]');
    if (railBtn) {
      const activeIdx = [...$$('#rail .rail-item')].findIndex(el => el.classList.contains('on'));
      scrollRailToIndex((activeIdx < 0 ? 0 : activeIdx) + Number(railBtn.dataset.rail));
      return;
    }

    const dotBtn = e.target.closest('[data-dot]');
    if (dotBtn) { scrollRailToIndex(Number(dotBtn.dataset.dot)); return; }

    const galCard = e.target.closest('[data-lb]');
    if (galCard) {
      const all = getGalleryItems().filter(x => galFilter === 'all' || x.cat === galFilter);
      openLightbox(all, Number(galCard.dataset.lb));
      return;
    }

    const stageZoom = e.target.closest('#stage[data-pdp-zoom]');
    if (stageZoom && !moved) {
      const p = P[Number($('#add').dataset.i)];
      openLightbox(p.imgs.map((src, n) => ({ src: tint(src, pdpColour), title: p.name, sub: t(...VIEWS[n] || VIEWS[0]) })), pdpView);
      return;
    }

    const railLink = e.target.closest('.rail a.rail-item');
    if (railLink) {
      e.preventDefault();
      if (moved) return;
      if (!G()) { location.hash = railLink.hash; return; }
      gsap.to(railLink, { y: -16, scale: 1.08, duration: 0.22, onComplete: () => { location.hash = railLink.hash; } });
      return;
    }

    const footSvc = e.target.closest('[data-foot-svc]');
    if (footSvc) { selectedSvc = footSvc.dataset.footSvc; return; }

    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;

    if (btn.id === 'lang') { lang = t('ta', 'en'); save(); render(); }
    else if (btn.id === 'menu') menuToggle(!$('#nav').classList.contains('open'));
    else if (btn.id === 'topBtn') scrollTo({ top: 0, behavior: 'smooth' });
    else if (btn.id === 'openSizeGuide') openSizeGuide();
    else if (btn.id === 'resetFilters') { filter = 'all'; searchQ = ''; sortBy = 'featured'; render(); }
    else if (btn.id === 'copyEnq') {
      const f = $('#enq');
      const o = Object.fromEntries(new FormData(f));
      copyText(`SANMUGAA\n${t('Name', 'பெயர்')}: ${o.n}\nWhatsApp: ${o.p}\n${t('Service', 'சேவை')}: ${o.s}\n${t('Design', 'வடிவமைப்பு')}: ${o.d}\n${t('Details', 'விவரங்கள்')}: ${o.m}`);
    }
    else if (btn.id === 'copyBagBtn') {
      const subtotal = bag.reduce((s, b) => s + (P[b.i]?.price || 0) * b.q, 0);
      copyText(`SANMUGAA TAILORING & BOUTIQUE\n${bag.map(b => `${P[b.i].name} × ${b.q} (${b.size}, ${b.colour})${b.note ? ' — ' + b.note : ''}`).join('\n')}\n${t('Sample subtotal', 'மாதிரி மொத்தம்')}: ${rs(subtotal)}`);
    }
    else if (btn.classList.contains('lb-prev')) stepLightbox(-1);
    else if (btn.classList.contains('lb-next')) stepLightbox(1);
    else if (d.f) { filter = d.f; render(); }
    else if (d.gf) { galFilter = d.gf; render(); }
    else if (d.v !== undefined) showView(Number(d.v));
    else if (d.col) {
      pdpColour = d.col;
      $('#colourOut').textContent = pdpColour;
      $$('[data-col]').forEach(el => el.setAttribute('aria-pressed', el.dataset.col === pdpColour));
      changeColour();
    }
    else if (d.sz) {
      pdpSize = d.sz;
      $$('[data-sz]').forEach(el => el.setAttribute('aria-pressed', el.dataset.sz === pdpSize));
      const dr = $('#measureDrawer');
      if (dr) dr.style.display = pdpSize === 'Custom Fit' ? 'block' : 'none';
    }
    else if (d.pdpq) {
      pdpQty = Math.min(20, Math.max(1, pdpQty + Number(d.pdpq)));
      $('#pdpQtyVal').textContent = pdpQty;
    }
    else if (d.wish !== undefined) {
      const idx = Number(d.wish);
      const pos = wish.indexOf(idx);
      if (pos >= 0) {
        wish.splice(pos, 1);
        toast(t('Removed from saved designs', 'சேமிப்பிலிருந்து நீக்கப்பட்டது'));
      } else {
        wish.push(idx);
        toast(t('Saved to your wishlist ♥', 'விருப்பப் பட்டியலில் சேமிக்கப்பட்டது ♥'));
      }
      save();
      updateBadges();
      $$(`[data-wish="${idx}"]`).forEach(el => el.setAttribute('aria-pressed', String(wish.includes(idx))));
      if ((location.hash || '').startsWith('#saved')) render();
    }
    else if (d.homeSvc) {
      selectedSvc = d.homeSvc;
      location.hash = 'custom';
    }
    else if (d.svc) {
      selectedSvc = d.svc;
      $$('[data-svc]').forEach(el => el.classList.toggle('selected', el.dataset.svc === selectedSvc));
      const sel = $('#enq [name="s"]');
      if (sel) sel.value = selectedSvc;
      $('#enq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    else if (btn.id === 'bookBtn') {
      const f = $('#add');
      const p = P[Number(f.dataset.i)];
      const note = buildProductNote(f);
      const msg = `${t('Hello', 'வணக்கம்')} SANMUGAA TAILORING!\n\n${t('I would like to enquire about this design:', 'இந்த வடிவமைப்புப் பற்றி அறிய விரும்புகிறேன்:')}\n\n${t('Product', 'ஆடை')}: ${p.name}\n${t('Sample Price', 'மாதிரி விலை')}: ${rs(p.price)}\n${t('Colour', 'நிறம்')}: ${pdpColour}\n${p.imgs.length ? `${t('View', 'தோற்றம்')}: ${t(...VIEWS[pdpView])}\n` : ''}${t('Size', 'அளவு')}: ${pdpSize}\n${t('Quantity', 'எண்ணிக்கை')}: ${pdpQty}${note ? `\n${note}` : ''}\n\n${t('Please share availability and exact pricing.', 'விலை மற்றும் தையல் நாளைத் தெரிவிக்குங்கள்.')}`;
      open(waUrl(msg), '_blank', 'noopener');
    }
    else if (d.q) {
      const [n, v] = d.q.split(',').map(Number);
      if (v) bag[n].q = Math.min(20, Math.max(1, bag[n].q + v));
      else bag.splice(n, 1);
      save();
      render();
    }
  });

  // ---- Form Submissions ----
  addEventListener('submit', e => {
    const f = e.target;

    if (f.id === 'add') {
      e.preventDefault();
      const i = Number(f.dataset.i);
      const note = buildProductNote(f);
      const existing = bag.find(b => b.i === i && b.colour === pdpColour && b.size === pdpSize && (b.note || '') === note);
      if (existing) existing.q = Math.min(20, existing.q + pdpQty);
      else bag.push({ i, colour: pdpColour, size: pdpSize, q: pdpQty, note });
      save();
      updateBadges();
      const btn = $('#bagBtn');
      btn.classList.remove('pop');
      void btn.offsetWidth;
      btn.classList.add('pop');
      toast(t('Added to your bag!', 'உங்கள் பையில் சேர்க்கப்பட்டது!'));
    }

    if (f.id === 'enq') {
      e.preventDefault();
      const o = Object.fromEntries(new FormData(f));
      const err = f.querySelector('.err');
      if (!o.n?.trim() || !/^\+?[\d\s-]{9,16}$/.test((o.p || '').trim())) {
        err.textContent = t('Please enter your name and a valid WhatsApp number.', 'உங்கள் பெயரையும் சரியான வாட்ஸ்அப் எண்ணையும் உள்ளிடவும்.');
        return;
      }
      err.textContent = '';
      const msg = `SANMUGAA TAILORING & BOUTIQUE\n${t('Custom Enquiry', 'தனிப்பயன் விசாரணை')}\n\n${t('Name', 'பெயர்')}: ${o.n}\nWhatsApp: ${o.p}\n${t('Service', 'சேவை')}: ${o.s}\n${t('Design / Fabric', 'வடிவமைப்பு / துணி')}: ${o.d || '-'}\n${t('Details', 'விவரங்கள்')}: ${o.m || '-'}`;
      open(waUrl(msg), '_blank', 'noopener');
      toast(t('Opening WhatsApp...', 'வாட்ஸ்அப் திறக்கப்படுகிறது...'));
    }

    if (f.id === 'appt') {
      e.preventDefault();
      const o = Object.fromEntries(new FormData(f));
      const err = f.querySelector('.err');
      if (!o.n?.trim() || !/^\+?[\d\s-]{9,16}$/.test((o.p || '').trim()) || !o.d || !o.h) {
        err.textContent = t('Please complete your name, phone, date and time.', 'பெயர், எண், நாள் மற்றும் நேரத்தை நிரப்பவும்.');
        return;
      }
      err.textContent = '';
      const msg = `SANMUGAA TAILORING & BOUTIQUE\n${t('Appointment Request', 'நேர முன்பதிவு கோரிக்கை')}\n\n${t('Name', 'பெயர்')}: ${o.n}\nWhatsApp: ${o.p}\n${t('Service', 'சேவை')}: ${o.s}\n${t('Preferred Date', 'நாள்')}: ${o.d}\n${t('Preferred Time', 'நேரம்')}: ${o.h}${o.note ? `\n${t('Notes', 'குறிப்புகள்')}: ${o.note}` : ''}`;
      open(waUrl(msg), '_blank', 'noopener');
      toast(t('Opening WhatsApp...', 'வாட்ஸ்அப் திறக்கப்படுகிறது...'));
    }
  });

  // ---- Pointer Drag for Rail & 3-Angle Swipe Stage ----
  let down = null;
  let moved = false;

  addEventListener('pointerdown', e => {
    const target = e.target.closest('#rail, #stage');
    down = target ? { el: target, x: e.clientX, s: target.scrollLeft, type: e.pointerType } : null;
    moved = false;
  });

  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 6) moved = true;
    if (down.type === 'mouse' && e.buttons && down.el.id === 'rail' && moved) {
      down.el.style.scrollSnapType = 'none';
      down.el.scrollLeft = down.s - dx;
    }
    if (down.el.id === 'stage' && moved && !still()) {
      const img = $('#view');
      if (img) img.style.transform = turn(Math.max(-55, Math.min(55, dx * 0.35)));
    }
  });

  addEventListener('pointerup', e => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (down.el.id === 'stage') {
      const step = Math.abs(dx) > 40 ? (dx < 0 ? 1 : -1) : 0;
      showView(pdpView + step, step);
    }
    else if (down.el.id === 'rail') down.el.style.scrollSnapType = '';
    down = null;
    setTimeout(() => { moved = false; }, 20);
  });

  addEventListener('pointercancel', () => {
    if (down?.el.id === 'stage') showView(pdpView);
    down = null;
  });

  // ---- Keyboard navigation ----
  addEventListener('keydown', e => {
    if ($('#lightbox')?.open) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
    } else if (e.key === 'Escape') {
      menuToggle(false);
    }
  });

  // ---- Scroll effects ----
  addEventListener('scroll', () => {
    const y = scrollY;
    $('#siteHeader').classList.toggle('scrolled', y > 20);
    $('#topBtn').classList.toggle('on', y > 400);
  }, { passive: true });

  addEventListener('hashchange', () => {
    menuToggle(false);
    render();
  });

  // Initial mount
  render();
})();
