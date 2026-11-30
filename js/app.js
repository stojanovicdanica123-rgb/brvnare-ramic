/* =========================================================================
   BRVNARE RAMIĆ — logika sajta
   SR/DE, navigacija, katalog sa cenama, model, priča, FAQ, drvna građa,
   lista za upit, galerija
   ========================================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bez storage-a */ } }
  };

  /* ---------- Ikonice ---------- */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    draw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 21L12 3l9 18M7.5 13h9"/></svg>'
  };

  /* ---------- Jezik ---------- */
  const qsLang = new URLSearchParams(location.search).get('lang');
  let lang = (qsLang === 'de' || qsLang === 'sr') ? qsLang : store.get('rm-lang', 'sr');
  const t = (o) => (o && typeof o === 'object') ? (o[lang] ?? o.sr) : o;
  const T = (sr, de) => lang === 'de' ? de : sr;
  const fmt = (n) => String(n).replace('.', ',');
  const eur = (n) => n.toLocaleString('de-DE') + ' €';
  const renderers = [];

  function applyLang() {
    document.documentElement.lang = lang === 'de' ? 'de' : 'sr-Latn';
    $$('[data-de]').forEach(el => {
      if (el.dataset.sr === undefined) el.dataset.sr = el.textContent;
      el.textContent = lang === 'de' ? el.dataset.de : el.dataset.sr;
    });
    $$('[data-de-html]').forEach(el => {
      if (el.dataset.srHtml === undefined) el.dataset.srHtml = el.innerHTML;
      el.innerHTML = lang === 'de' ? el.dataset.deHtml : el.dataset.srHtml;
    });
    $$('[data-de-ph]').forEach(el => {
      if (el.dataset.srPh === undefined) el.dataset.srPh = el.placeholder;
      el.placeholder = lang === 'de' ? el.dataset.dePh : el.dataset.srPh;
    });
    $$('[data-de-aria]').forEach(el => {
      if (el.dataset.srAria === undefined) el.dataset.srAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'de' ? el.dataset.deAria : el.dataset.srAria);
    });
    const tt = $('[data-de-title]');
    if (tt) {
      if (tt.dataset.srTitle === undefined) tt.dataset.srTitle = document.title;
      document.title = lang === 'de' ? tt.dataset.deTitle : tt.dataset.srTitle;
    }
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-rm]').forEach(el => {
      const v = RM[el.dataset.rm];
      el.textContent = typeof v === 'object' ? t(v) : v;
    });
    $$('[data-price-note]').forEach(el => el.textContent = t(PRICE_NOTE));
    renderers.forEach(fn => fn());
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  function initLang() {
    $$('.lang button').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang; store.set('rm-lang', lang); applyLang();
    }));
  }

  /* ---------- Navigacija ---------- */
  function initNav() {
    const burger = $('.burger');
    if (burger) burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('.nav__links a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    const map = { model: 'katalog' };
    $$('.nav__links a').forEach(a => {
      const p = a.getAttribute('href').replace('.html', '');
      if (p === (map[page] || page)) a.setAttribute('aria-current', 'page');
    });
    // providno zaglavlje preko fotografije na vrhu početne
    const nav = $('.nav');
    if (document.body.classList.contains('home') && nav) {
      const top = () => { nav.classList.toggle('is-top', window.scrollY < 40); document.body.classList.toggle('fab-on', window.scrollY > window.innerHeight * 0.75); };
      top(); window.addEventListener('scroll', top, { passive: true });
    }
    // druga fotografija za hero (poređenje): index.html?foto=krov
    const hi = $('#hero-img');
    if (hi && new URLSearchParams(location.search).get('foto') === 'krov') {
      hi.src = 'img/w/brvnara-krov.webp'; hi.width = 707; hi.height = 566;
      hi.alt = 'Ekipa Brvnare Ramić postavlja krov na brvnaru';
      hi.style.objectPosition = '50% 40%';
      $('link[rel="preload"][as="image"]')?.remove();
    }
    // kontakt linkovi
    $$('[data-href="tel"]').forEach(a => a.href = 'tel:' + RM.phoneHref);
    $$('[data-href="mail"]').forEach(a => a.href = 'mailto:' + RM.email);
    $$('[data-href="ig"]').forEach(a => a.href = 'https://www.instagram.com/' + RM.instagram + '/');
    $$('[data-href="viber"]').forEach(a => a.href = 'viber://chat?number=%2B' + RM.viber);
    $$('[data-href="wa"]').forEach(a => a.href = 'https://wa.me/' + RM.whatsapp);
    $$('[data-href="daibau"]').forEach(a => a.href = RM.daibau);
    const y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
    const lg = $('[data-legal]');
    if (lg) lg.textContent = [RM.pib && ' · PIB ' + RM.pib, RM.mb && ' · MB ' + RM.mb].filter(Boolean).join('');
  }

  /* ---------- Reveal ---------- */
  let io = null;
  function initReveal() {
    const els = $$('.rv');
    if (!('IntersectionObserver' in window) || new URLSearchParams(location.search).has('shot')) { els.forEach(e => e.classList.add('in')); return; }
    io = new IntersectionObserver((en) => en.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }
  function observeNew(root) {
    $$('.rv:not(.in)', root).forEach(e => io ? io.observe(e) : e.classList.add('in'));
  }

  /* ---------- Crteži modela (u razmeri) ---------- */
  // Fasada: zajednička razmera za sve modele (9,5 × 8,6 m), da se veličine mogu porediti
  function elevation(m) {
    const S = 60, W = 9.5 * S, H = 8.6 * S, gy = H - 34;
    const cx = W / 2, hw = (m.w * S) / 2, hh = m.h * S;
    const ay = gy - hh, lx = cx - hw, rx = cx + hw;
    const th = 0.32 * S, k = hw / hh;
    const wy = ay + th * 2.6, wl = cx - (gy - wy) * k + th * 1.6, wr = cx + (gy - wy) * k - th * 1.6;
    const tw = hw * 0.34, ty1 = ay + hh * 0.36, ty2 = ay + hh * 0.56;
    const dw = hw * 0.62, dTop = gy - hh * 0.36, mid = gy - hh * 0.4;
    let s = `<svg viewBox="0 0 ${W} ${H}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${m.code} ${T('fasada', 'Ansicht')}">`;
    s += `<line x1="10" y1="${gy}" x2="${W - 10}" y2="${gy}" stroke-width="1.5"/>`;
    s += `<path d="M${lx} ${gy} L${cx} ${ay} L${rx} ${gy}" stroke-width="2.6"/>`;
    s += `<path d="M${lx + th} ${gy} L${cx} ${ay + th * 1.35} L${rx - th} ${gy}" stroke-width="1"/>`;
    s += `<path d="M${wl} ${gy} L${cx} ${wy} L${wr} ${gy}" stroke-width="1" fill="rgba(209,143,69,.12)"/>`;
    for (let y = wy + 26; y < gy - 4; y += 22) {
      const half = (y - wy) * ((wr - cx) / (gy - wy));
      s += `<line x1="${cx - half}" y1="${y}" x2="${cx + half}" y2="${y}" stroke-width=".5" opacity=".4"/>`;
    }
    s += `<path d="M${cx} ${ty1} L${cx + tw / 2} ${ty2} L${cx - tw / 2} ${ty2} Z" stroke-width="1.4" fill="#FFE2B0"/>`;
    s += `<rect x="${cx - dw / 2}" y="${dTop}" width="${dw}" height="${gy - dTop}" stroke-width="1.4" fill="#FFE2B0"/>`;
    s += `<line x1="${cx}" y1="${dTop}" x2="${cx}" y2="${gy}" stroke-width="1"/>`;
    if (m.porch) s += `<line x1="${lx + th * 3}" y1="${gy - 0.95 * S}" x2="${cx - dw / 2 - 10}" y2="${gy - 0.95 * S}" stroke-width="1.2"/><line x1="${cx + dw / 2 + 10}" y1="${gy - 0.95 * S}" x2="${rx - th * 3}" y2="${gy - 0.95 * S}" stroke-width="1.2"/>`;
    if (m.loft) s += `<line x1="${cx - (mid - ay) * k * 0.8}" y1="${mid}" x2="${cx - dw / 2 - 6}" y2="${mid}" stroke-width=".8" stroke-dasharray="6 5"/><line x1="${cx + dw / 2 + 6}" y1="${mid}" x2="${cx + (mid - ay) * k * 0.8}" y2="${mid}" stroke-width=".8" stroke-dasharray="6 5"/>`;
    const dc = '#8F531D';
    s += `<g stroke="${dc}" stroke-width="1"><line x1="${lx}" y1="${gy + 16}" x2="${rx}" y2="${gy + 16}"/><line x1="${lx}" y1="${gy + 9}" x2="${lx}" y2="${gy + 23}"/><line x1="${rx}" y1="${gy + 9}" x2="${rx}" y2="${gy + 23}"/>`;
    s += `<line x1="${rx + 26}" y1="${ay}" x2="${rx + 26}" y2="${gy}"/><line x1="${rx + 19}" y1="${ay}" x2="${rx + 33}" y2="${ay}"/></g>`;
    s += `<g fill="${dc}" stroke="none" font-family="Figtree, sans-serif" font-weight="600" font-size="18"><text x="${cx}" y="${H - 1}" text-anchor="middle">${fmt(m.w.toFixed(2))} m</text>`;
    s += `<text x="${rx + 36}" y="${(ay + gy) / 2}">${fmt(m.h.toFixed(2))} m</text></g>`;
    return s + '</svg>';
  }

  // Osnova: šema prizemlja
  function plan(m) {
    const S = 34, pad = 40, W = m.w * S;
    const VW = W + pad * 2 + 40, VH = (m.l + (m.porch || 0)) * S + pad * 2;
    const x0 = pad, y0 = pad, py = y0 + (m.porch || 0) * S, L = m.l * S;
    let s = `<svg viewBox="0 0 ${VW} ${VH}" fill="none" stroke="currentColor" role="img" aria-label="${m.code} ${T('osnova', 'Grundriss')}">`;
    if (m.porch) s += `<rect x="${x0}" y="${y0}" width="${W}" height="${m.porch * S}" stroke-width="1" stroke-dasharray="5 5"/><text x="${x0 + W / 2}" y="${y0 + m.porch * S / 2 + 5}" text-anchor="middle" fill="currentColor" stroke="none" font-family="Figtree, sans-serif" font-size="12" font-weight="600">${T('TREM', 'VERANDA')}</text>`;
    s += `<rect x="${x0}" y="${py}" width="${W}" height="${L}" stroke-width="2.6" fill="rgba(209,143,69,.08)" rx="2"/>`;
    const kw = W * 0.16;
    s += `<line x1="${x0 + kw}" y1="${py}" x2="${x0 + kw}" y2="${py + L}" stroke-width=".8" stroke-dasharray="3 4" opacity=".6"/><line x1="${x0 + W - kw}" y1="${py}" x2="${x0 + W - kw}" y2="${py + L}" stroke-width=".8" stroke-dasharray="3 4" opacity=".6"/>`;
    const split = py + L * 0.58, two = m.baths > 1 || m.rooms > 1;
    s += `<line x1="${x0}" y1="${split}" x2="${x0 + W}" y2="${split}" stroke-width="1.4"/>`;
    if (two) s += `<line x1="${x0 + W * 0.5}" y1="${split}" x2="${x0 + W * 0.5}" y2="${py + L}" stroke-width="1.4"/>`;
    s += `<line x1="${x0 + W * 0.38}" y1="${py}" x2="${x0 + W * 0.62}" y2="${py}" stroke="#FFFBF4" stroke-width="4"/>`;
    s += `<g fill="currentColor" stroke="none" font-family="Figtree, sans-serif" font-size="12" font-weight="600" text-anchor="middle">`;
    s += `<text x="${x0 + W / 2}" y="${py + (split - py) / 2 + 4}">${T('BORAVAK', 'WOHNEN')}</text>`;
    const by = split + (py + L - split) / 2 + 4;
    s += two ? `<text x="${x0 + W * 0.25}" y="${by}">${T('SOBA', 'ZIMMER')}</text><text x="${x0 + W * 0.75}" y="${by}">${T('KUPATILO', 'BAD')}</text>` : `<text x="${x0 + W / 2}" y="${by}">${T('KUPATILO', 'BAD')}</text>`;
    s += `</g>`;
    const dc = '#8F531D';
    s += `<g stroke="${dc}" stroke-width="1"><line x1="${x0}" y1="${y0 - 16}" x2="${x0 + W}" y2="${y0 - 16}"/><line x1="${x0 + W + 18}" y1="${py}" x2="${x0 + W + 18}" y2="${py + L}"/></g>`;
    s += `<g fill="${dc}" stroke="none" font-family="Figtree, sans-serif" font-size="13" font-weight="600"><text x="${x0 + W / 2}" y="${y0 - 22}" text-anchor="middle">${fmt(m.w.toFixed(2))} m</text><text x="${x0 + W + 24}" y="${py + L / 2}" transform="rotate(90 ${x0 + W + 24} ${py + L / 2})" text-anchor="middle">${fmt(m.l.toFixed(2))} m</text></g>`;
    return s + '</svg>';
  }

  const img = (name, size = 't') => `img/${size}/${name}.webp`;
  // telefon dobija manju verziju (720 px), veći ekrani punu
  const srcset = (name, sizes) => `src="${img(name, 'w')}" srcset="${img(name, 't')} 720w, ${img(name, 'w')} 1600w" sizes="${sizes}" decoding="async"`;

  /* ---------- Kartica modela ---------- */
  function modelCard(m) {
    return `<article class="mcard rv">
      <a class="mcard__link" href="model.html?id=${m.id}" aria-label="${m.code} ${m.name} — ${T('detalji i upit', 'Details und Anfrage')}"></a>
      <div class="mcard__img">
        <span class="mcard__code">${m.code} · ${m.area} m²</span>
        ${m.badge ? `<span class="badge">${t(m.badge)}</span>` : ''}
        <img src="${img(m.img)}" alt="${m.code} ${m.name} — ${t(m.tagline)}" loading="lazy" width="720" height="792">
        <div class="elev" aria-hidden="true">${elevation(m)}</div>
        <button type="button" class="elev-btn" aria-pressed="false">${I.draw}<span>${T('Crtež', 'Zeichnung')}</span></button>
      </div>
      <div class="mcard__body">
        <h3 class="mcard__name">${m.name}<small>${t(m.tagline)}</small></h3>
        <dl class="specs">
          <div><dt>${T('Osnova', 'Grundriss')}</dt><dd>${fmt(m.w)}×${fmt(m.l)} m</dd></div>
          <div><dt>${T('Visina', 'Höhe')}</dt><dd>${fmt(m.h)} m</dd></div>
          <div><dt>${T('Sobe', 'Zimmer')}</dt><dd>${m.rooms}</dd></div>
        </dl>
        <div class="mcard__go">
          <span class="price"><small>${T('Roh-bau već od', 'Rohbau ab')}</small><b>${eur(m.price[0])}</b></span>
          <span class="arrow">${I.arrow}</span>
        </div>
      </div>
    </article>`;
  }
  // dugme "Crtež" (telefon): prikaz fasade bez hover-a
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.elev-btn'); if (!b) return;
    e.preventDefault();
    const card = b.closest('.mcard'), on = !card.classList.contains('show-elev');
    card.classList.toggle('show-elev', on); b.setAttribute('aria-pressed', String(on));
  });

  /* ---------- Početna: katalog ---------- */
  function renderHomeModels() {
    const box = $('#home-models'); if (!box) return;
    box.innerHTML = MODELS.slice(0, 4).map(modelCard).join('');
    observeNew(box);
  }

  /* ---------- Priča "od drveta do doma" ---------- */
  let taleIO = null;
  function renderStory() {
    const steps = $('#tale-steps'), frame = $('#tale-frame'); if (!steps) return;
    frame.innerHTML = STORY.map((s, i) => `<img ${srcset(s.img, '55vw')} alt="" class="${i === 0 ? 'on' : ''}" loading="${i === 0 ? 'eager' : 'lazy'}">`).join('') +
      `<div class="tale__dots">${STORY.map((s, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>`;
    steps.innerHTML = STORY.map((s, i) => `<div class="tstep${i === 0 ? ' on' : ''}" data-i="${i}">
      <div class="mimg"><img ${srcset(s.img, '(max-width: 1020px) 92vw, 1px')} alt="${t(s.t)}" loading="lazy"></div>
      <span class="idx">${s.n} / 04</span>
      <h3>${t(s.t)}</h3>
      <p>${t(s.p)}</p>
    </div>`).join('');
    if (taleIO) taleIO.disconnect();
    if (!('IntersectionObserver' in window)) return;
    taleIO = new IntersectionObserver((en) => en.forEach(e => {
      if (!e.isIntersecting) return;
      const i = +e.target.dataset.i;
      $$('.tstep', steps).forEach((s, k) => s.classList.toggle('on', k === i));
      $$('img', frame).forEach((im, k) => im.classList.toggle('on', k === i));
      $$('.tale__dots i', frame).forEach((d, k) => d.classList.toggle('on', k === i));
    }), { rootMargin: '-45% 0px -45% 0px' });
    $$('.tstep', steps).forEach(s => taleIO.observe(s));
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    const box = $('#faq'); if (!box) return;
    const open = $$('details', box).map(d => d.open);
    box.innerHTML = FAQ.map((f, i) => `<details${open[i] || (!open.length && i === 0) ? ' open' : ''}><summary>${t(f.q)}<i aria-hidden="true"></i></summary><p>${t(f.a)}</p></details>`).join('');
  }

  /* ---------- Katalog ---------- */
  let filter = 'all';
  function renderCatalog() {
    const box = $('#catalog'); if (!box) return;
    const f = {
      all: () => true,
      s: m => m.area <= 40,
      m: m => m.area > 40 && m.area <= 60,
      l: m => m.area > 60,
      porch: m => m.porch > 0
    }[filter];
    const list = MODELS.filter(f);
    box.innerHTML = list.map(modelCard).join('');
    const c = $('#cat-count'); if (c) c.textContent = `${list.length} / ${MODELS.length} ${T('modela', 'Modelle')}`;
    observeNew(box);
    const cmp = $('#cmp');
    if (cmp) {
      const rows = [
        [T('Roh-bau od', 'Rohbau ab'), m => eur(m.price[0]), 'hl'],
        [T('Treća faza od', 'Dritte Phase ab'), m => eur(m.price[1])],
        [T('Ključ u ruke od', 'Schlüsselfertig ab'), m => eur(m.price[2]), 'hl'],
        [T('Bruto površina', 'Bruttofläche'), m => m.area + ' m²'],
        [T('Prizemlje + galerija', 'EG + Galerie'), m => `${m.ground} + ${m.loft} m²`],
        [T('Osnova (š × d)', 'Grundriss (B × L)'), m => `${fmt(m.w.toFixed(1))} × ${fmt(m.l.toFixed(1))} m`],
        [T('Visina slemena', 'Firsthöhe'), m => fmt(m.h.toFixed(1)) + ' m'],
        [T('Trem', 'Veranda'), m => m.porch ? fmt(m.porch.toFixed(1)) + ' m' : '—'],
        [T('Spavaće sobe', 'Schlafzimmer'), m => m.rooms],
        [T('Kupatila', 'Bäder'), m => m.baths],
        [T('Kapacitet', 'Personen'), m => m.guests],
        [T('Namena', 'Nutzung'), m => t(m.use)]
      ];
      cmp.innerHTML = `<thead><tr><th scope="col">${T('Model', 'Modell')}</th>${MODELS.map(m => `<th scope="col"><a href="model.html?id=${m.id}">${m.code} ${m.name}</a></th>`).join('')}</tr></thead>
        <tbody>${rows.map(r => `<tr${r[2] ? ` class="${r[2]}"` : ''}><th scope="row">${r[0]}</th>${MODELS.map(m => `<td>${r[1](m)}</td>`).join('')}</tr>`).join('')}</tbody>`;
    }
  }
  function initCatalog() {
    if (!$('#catalog')) return;
    $$('.filters .chip[data-f]').forEach(b => b.addEventListener('click', () => {
      filter = b.dataset.f;
      $$('.filters .chip[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderCatalog();
    }));
    renderers.push(renderCatalog);
  }

  /* ---------- Paketi ---------- */
  function renderPacks() {
    $$('[data-packs]').forEach(box => {
      const m = MODELS.find(x => x.id === box.dataset.packs);
      box.innerHTML = PACKS.map((p, i) => {
        const min = Math.min(...MODELS.map(x => x.price[i]));
        const from = m ? `${m.code} ${m.name} — ${T('od', 'ab')}<b>${eur(m.price[i])}</b>` : `${T('Najmanji model — od', 'Kleinstes Modell — ab')}<b>${eur(min)}</b>`;
        return `<div class="pack${i === 2 ? ' pack--hi' : ''}">
          <span class="num">0${i + 1} — ${t(p.short)}</span>
          <h3 class="h3">${t(p.name)}</h3>
          <ul>${t(p.items).map(x => `<li>${I.check}<span>${x}</span></li>`).join('')}</ul>
          <div class="from">${from}</div>
        </div>`;
      }).join('');
    });
  }

  /* ---------- Model detalj ---------- */
  let gi = 0;
  function renderModel() {
    const root = $('#model'); if (!root) return;
    const id = new URLSearchParams(location.search).get('id');
    const idx = Math.max(0, MODELS.findIndex(m => m.id === id));
    const m = MODELS[idx];
    const prev = MODELS[(idx - 1 + MODELS.length) % MODELS.length], next = MODELS[(idx + 1) % MODELS.length];
    document.title = `${m.code} ${m.name} — ${T('A-frame kuća', 'A-Frame-Haus')} | Brvnare Ramić`;
    const gal = m.gallery;
    gi = Math.min(gi, gal.length - 1);
    const keep = $('#model-form') ? new FormData($('#model-form')) : null;
    root.innerHTML = `
      <div class="mdet">
        <div>
          <div class="crumbs" style="margin-bottom:16px"><a href="index.html">${T('Početna', 'Start')}</a><span>/</span><a href="katalog.html">${T('Kuće', 'Häuser')}</a><span>/</span><span>${m.code} ${m.name}</span></div>
          <div class="mdet__main" id="mmain" role="button" tabindex="0" aria-label="${T('Uvećaj fotografiju', 'Foto vergrößern')}">
            <img ${srcset(gal[gi], '(max-width: 1020px) 92vw, 55vw')} alt="${m.code} ${m.name}">
          </div>
          ${gal.length > 1 ? `<div class="thumbs">${gal.map((g, i) => `<button type="button" data-i="${i}" aria-current="${i === gi}" aria-label="${T('Fotografija', 'Foto')} ${i + 1}"><img src="${img(g)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
          <p class="mdet__note">${T('Fotografije prikazuju objekte koje smo izgradili, a koji odgovaraju ovom modelu.', 'Die Fotos zeigen von uns gebaute Objekte, die diesem Modell entsprechen.')}</p>
          <div class="drawings">
            <figure>${elevation(m)}<figcaption><span>${T('Fasada', 'Ansicht')}</span><span>${T('u razmeri', 'maßstäblich')}</span></figcaption></figure>
            <figure>${plan(m)}<figcaption><span>${T('Osnova prizemlja', 'Grundriss EG')}</span><span>${T('šema', 'Schema')}</span></figcaption></figure>
          </div>
        </div>
        <div class="mdet__info">
          <span class="eyebrow">${m.code} · ${t(m.use)}</span>
          <div>
            <h1>${m.name}</h1>
            <p class="lead" style="margin-top:14px">${t(m.tagline)}</p>
          </div>
          <div class="mprices">${PACKS.map((p, i) => `<div><small>${t(p.name)} ${T('od', 'ab')}</small><b>${eur(m.price[i])}</b></div>`).join('')}</div>
          <p class="muted" style="margin:-10px 0 0;font-size:14px">${t(PRICE_NOTE)}</p>
          <p style="margin:0;color:var(--ink-2)">${t(m.text)}</p>
          <table class="spec-table"><tbody>
            <tr><th>${T('Bruto površina', 'Bruttofläche')}</th><td>${m.area} m² (${m.ground} + ${m.loft} ${T('galerija', 'Galerie')})</td></tr>
            <tr><th>${T('Osnova', 'Grundriss')}</th><td>${fmt(m.w.toFixed(2))} × ${fmt(m.l.toFixed(2))} m</td></tr>
            <tr><th>${T('Visina slemena', 'Firsthöhe')}</th><td>${fmt(m.h.toFixed(2))} m</td></tr>
            ${m.porch ? `<tr><th>${T('Trem', 'Veranda')}</th><td>${fmt(m.porch.toFixed(2))} m</td></tr>` : ''}
            <tr><th>${T('Spavaće sobe / kupatila', 'Schlafzimmer / Bäder')}</th><td>${m.rooms} / ${m.baths}</td></tr>
            <tr><th>${T('Kapacitet', 'Personen')}</th><td>${m.guests}</td></tr>
            ${TECH.map(r => `<tr><th>${t(r[0])}</th><td>${t(r[1])}</td></tr>`).join('')}
          </tbody></table>
          <p class="muted" style="margin:0;font-size:14px">${T('Mere su okvirne — dužinu, raspored, stolariju i boju krova prilagođavamo vašem placu i porodici.', 'Maße sind Richtwerte — Länge, Aufteilung, Fenster und Dachfarbe passen wir Ihrem Grundstück und Ihrer Familie an.')} <a href="index.html#pitanja">${T('Česta pitanja', 'Häufige Fragen')}</a></p>
          <form class="qform" id="model-form" novalidate>
            <h2 class="h3">${T('Pošalji upit za', 'Anfrage senden für')} ${m.code} ${m.name}</h2>
            <input type="hidden" name="model" value="${m.code} ${m.name}">
            <fieldset style="border:0;padding:0;margin:0"><legend class="flabel" style="margin-bottom:8px">${T('Paket izgradnje', 'Ausbaupaket')}</legend>
              <div class="pick">${PACKS.map((p, i) => `<label><input type="radio" name="paket" value="${t(p.name)}" ${i === 1 ? 'checked' : ''}><b>${t(p.name)}</b><span>${t(p.short)}</span><em>${T('od', 'ab')} ${eur(m.price[i])}</em></label>`).join('')}</div>
            </fieldset>
            ${formFields()}
          </form>
        </div>
      </div>
      <nav class="pager" aria-label="${T('Ostali modeli', 'Weitere Modelle')}">
        <a href="model.html?id=${prev.id}"><span class="muted">← ${T('Prethodni', 'Vorheriges')}</span><b>${prev.code} ${prev.name}</b></a>
        <a href="model.html?id=${next.id}"><span class="muted">${T('Sledeći', 'Nächstes')} →</span><b>${next.code} ${next.name}</b></a>
      </nav>`;
    if (keep) restore($('#model-form'), keep);
    $$('.thumbs button', root).forEach(b => b.addEventListener('click', () => { gi = +b.dataset.i; renderModel(); $('#mmain').focus(); }));
    const open = () => lightbox(gal.map(g => ({ src: img(g, 'w'), cap: `${m.code} ${m.name}` })), gi);
    $('#mmain').addEventListener('click', open);
    $('#mmain').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    bindForm($('#model-form'));
  }
  function restore(form, fd) {
    for (const [k, v] of fd) {
      const els = form.elements[k]; if (!els) continue;
      if (els instanceof RadioNodeList) { [...els].forEach(r => { r.checked = r.value === v; }); }
      else if (els.type !== 'hidden') els.value = v;
    }
  }

  /* ---------- Polja forme za upit ---------- */
  function formFields() {
    return `
      <div class="row2">
        <div class="field"><label for="f-ime">${T('Ime i prezime', 'Vor- und Nachname')}</label><input id="f-ime" name="ime" autocomplete="name" required><span class="err">${T('Upišite ime.', 'Bitte Namen eingeben.')}</span></div>
        <div class="field"><label for="f-tel">${T('Telefon', 'Telefon')}</label><input id="f-tel" name="telefon" type="tel" autocomplete="tel" inputmode="tel" required><span class="err">${T('Upišite broj telefona.', 'Bitte Telefonnummer eingeben.')}</span></div>
      </div>
      <div class="row2">
        <div class="field"><label for="f-mesto">${T('Lokacija placa', 'Standort des Grundstücks')}</label><input id="f-mesto" name="mesto" autocomplete="address-level2"><span class="help">${T('Mesto ili opština', 'Ort oder Gemeinde')}</span></div>
        <div class="field"><label for="f-rok">${T('Kada planirate gradnju?', 'Wann planen Sie den Bau?')}</label>
          <select id="f-rok" name="rok"><option>${T('Što pre', 'So bald wie möglich')}</option><option>${T('Za 3–6 meseci', 'In 3–6 Monaten')}</option><option>${T('Sledeće godine', 'Nächstes Jahr')}</option><option>${T('Samo se informišem', 'Ich informiere mich nur')}</option></select></div>
      </div>
      <div class="field"><label for="f-poruka">${T('Poruka', 'Nachricht')}</label><textarea id="f-poruka" name="poruka" placeholder="${T('Npr. veličina placa, koliko vas je u porodici, da li imate temelj…', 'z. B. Grundstücksgröße, wie viele Personen, ob ein Fundament vorhanden ist…')}"></textarea></div>
      <span class="flabel">${T('Pošalji preko', 'Senden über')}</span>
      <div class="send">
        <button class="btn" type="submit" data-via="viber">Viber ${I.arrow}</button>
        <button class="btn btn--ghost" type="submit" data-via="wa">WhatsApp</button>
        <button class="btn btn--ghost" type="submit" data-via="mail">E-mail</button>
      </div>
      <div class="ok" role="status"></div>`;
  }

  function bindForm(form) {
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    let via = 'viber';
    $$('[data-via]', form).forEach(b => b.addEventListener('click', () => { via = b.dataset.via; }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(inp => {
        const f = inp.closest('.field'), bad = !inp.value.trim();
        f.classList.toggle('invalid', bad);
        inp.setAttribute('aria-invalid', String(bad));
        if (bad && ok) { inp.focus(); ok = false; }
      });
      if (!ok) return;
      const fd = new FormData(form), L = [];
      L.push(T('Upit sa sajta — Brvnare Ramić', 'Anfrage über die Website — Brvnare Ramić'));
      if (fd.get('model')) L.push(T('Model: ', 'Modell: ') + fd.get('model'));
      if (fd.get('paket')) L.push(T('Paket: ', 'Paket: ') + fd.get('paket'));
      if (fd.get('tema')) L.push(T('Tema: ', 'Thema: ') + fd.get('tema'));
      if (form.dataset.list) {
        const items = getList();
        if (items.length) { L.push(T('Drvna građa:', 'Schnittholz:')); items.forEach(x => L.push(`– ${x.name} ${x.dim} — ${x.qty} ${x.unit}`)); }
      }
      L.push(T('Ime: ', 'Name: ') + fd.get('ime'), T('Telefon: ', 'Telefon: ') + fd.get('telefon'));
      if (fd.get('mesto')) L.push(T('Lokacija: ', 'Standort: ') + fd.get('mesto'));
      if (fd.get('rok')) L.push(T('Rok: ', 'Zeitraum: ') + fd.get('rok'));
      if (fd.get('poruka')) L.push('', fd.get('poruka'));
      const msg = L.join('\n'), enc = encodeURIComponent(msg);
      const url = via === 'wa' ? `https://wa.me/${RM.whatsapp}?text=${enc}`
        : via === 'mail' ? `mailto:${RM.email}?subject=${encodeURIComponent(T('Upit sa sajta', 'Anfrage über die Website'))}&body=${enc}`
          : `viber://forward?text=${enc}`;
      const okEl = $('.ok', form);
      okEl.innerHTML = `<b>${T('Poruka je spremna.', 'Die Nachricht ist bereit.')}</b> ${T('Otvorili smo', 'Wir haben')} ${via === 'wa' ? 'WhatsApp' : via === 'mail' ? 'e-mail' : 'Viber'}${T(' — samo pritisnite „Pošalji“. Ako se aplikacija nije otvorila, kopirajte poruku ili nas pozovite.', ' geöffnet — tippen Sie nur auf „Senden“. Falls sich die App nicht geöffnet hat, kopieren Sie die Nachricht oder rufen Sie uns an.')}
        <div class="send"><button type="button" class="btn btn--sm" data-copy>${T('Kopiraj poruku', 'Nachricht kopieren')}</button><a class="btn btn--sm btn--ghost" href="tel:${RM.phoneHref}">${T('Pozovi', 'Anrufen')} ${RM.phone}</a><a class="btn btn--sm btn--ghost" href="${url}">${T('Otvori ponovo', 'Erneut öffnen')}</a></div>`;
      okEl.classList.add('on');
      $('[data-copy]', okEl).addEventListener('click', async (ev) => {
        try { await navigator.clipboard.writeText(msg); ev.target.textContent = T('Kopirano ✓', 'Kopiert ✓'); }
        catch (err) { ev.target.textContent = T('Kopiranje nije uspelo', 'Kopieren fehlgeschlagen'); }
      });
      window.location.href = url;
    });
  }

  /* ---------- Lista za upit (drvna građa) ---------- */
  const getList = () => store.get('rm-upit', []);
  const setList = (l) => { store.set('rm-upit', l); updateCount(); };
  function updateCount() {
    const n = getList().length;
    $$('.upit-pill .count').forEach(c => { c.textContent = n; c.classList.toggle('on', n > 0); });
    const bar = $('.cartbar');
    if (bar) {
      bar.classList.toggle('on', n > 0 && !/kontakt/.test(location.pathname));
      document.body.classList.toggle('has-cart', bar.classList.contains('on'));
      const s = $('span', bar);
      if (s) s.textContent = `${n} ${T(n === 1 ? 'stavka u upitu' : 'stavke u upitu', n === 1 ? 'Position in der Anfrage' : 'Positionen in der Anfrage')}`;
    }
  }

  let lcat = 'sve';
  function renderLumber() {
    const box = $('#lumber'); if (!box) return;
    const tabs = $('#ltabs');
    tabs.innerHTML = LUMBER_CATS.map(c => `<button role="tab" type="button" data-c="${c.id}" aria-selected="${c.id === lcat}">${t(c)}</button>`).join('');
    $$('button', tabs).forEach(b => b.addEventListener('click', () => { lcat = b.dataset.c; renderLumber(); }));
    const list = LUMBER.filter(p => lcat === 'sve' || p.cat === lcat);
    box.innerHTML = list.map(p => `<article class="prod rv" id="${p.id}">
      <div class="prod__img"><img src="${img(p.img)}" alt="${t(p.name)}" loading="lazy"></div>
      <div class="prod__body">
        <span class="mono muted">${String(LUMBER.indexOf(p) + 1).padStart(2, '0')} — ${t(LUMBER_CATS.find(c => c.id === p.cat))}</span>
        <h3 class="h3">${t(p.name)}</h3>
        <p>${t(p.text)}</p>
        <div class="dims">${p.dims.map(d => `<span>${d}${/mm|Ø|cm|kutna|žleb/.test(d) ? '' : ' cm'}</span>`).join('')}</div>
        <span class="muted" style="font-size:14.5px">${t(p.len)} · ${T('cena na upit, po', 'Preis auf Anfrage, pro')} ${p.unit === 'kom' ? T('komadu', 'Stück') : p.unit}</span>
      </div>
      <div class="prod__add">
        <span class="mono">${T('Dodaj u upit', 'Zur Anfrage hinzufügen')}</span>
        <div class="field"><label for="d-${p.id}">${T('Dimenzija', 'Abmessung')}</label><select id="d-${p.id}">${p.dims.map(d => `<option>${d}</option>`).join('')}<option value="${T('po meri', 'nach Maß')}">${T('Po meri', 'Nach Maß')}</option></select></div>
        <div class="field"><label for="q-${p.id}">${T('Količina', 'Menge')} (${p.unit === 'kom' ? T('kom', 'Stk.') : p.unit})</label><input id="q-${p.id}" type="number" min="1" step="1" value="1" inputmode="numeric"></div>
        <button type="button" class="btn btn--sm" data-add="${p.id}">${I.plus} ${T('Dodaj', 'Hinzufügen')}</button>
      </div>
    </article>`).join('');
    $$('[data-add]', box).forEach(b => b.addEventListener('click', () => {
      const p = LUMBER.find(x => x.id === b.dataset.add);
      const dim = $('#d-' + p.id).value, qty = Math.max(1, +$('#q-' + p.id).value || 1);
      const l = getList(); l.push({ id: p.id, name: t(p.name), dim, qty, unit: p.unit === 'kom' ? T('kom', 'Stk.') : p.unit });
      setList(l);
      const old = b.innerHTML; b.innerHTML = `${I.check} ${T('Dodato', 'Hinzugefügt')}`; setTimeout(() => b.innerHTML = old, 1400);
    }));
    observeNew(box);
    updateCount();
  }

  function renderList() {
    const box = $('#ulist'); if (!box) return;
    const l = getList();
    box.innerHTML = l.length ? l.map((x, i) => `<li><span>${x.name} <span class="q">${x.dim}</span></span><span class="q">${x.qty} ${x.unit}</span><button type="button" data-rm-i="${i}" aria-label="${T('Ukloni', 'Entfernen')} ${x.name}">${I.x}</button></li>`).join('')
      : `<li class="empty" style="display:block">${T('Lista je prazna. Stavke dodajete na stranici', 'Die Liste ist leer. Positionen fügen Sie hinzu auf der Seite')} <a href="grada.html">${T('Drvna građa', 'Schnittholz')}</a>.</li>`;
    $$('[data-rm-i]', box).forEach(b => b.addEventListener('click', () => { const l2 = getList(); l2.splice(+b.dataset.rmI, 1); setList(l2); renderList(); }));
  }

  /* ---------- Kontakt forma ---------- */
  function renderContact() {
    const f = $('#contact-form'); if (!f) return;
    const model = new URLSearchParams(location.search).get('model');
    const keep = f.dataset.bound ? new FormData(f) : null;
    f.removeAttribute('data-bound');
    f.innerHTML = `<h2 class="h3">${T('Pošaljite upit', 'Anfrage senden')}</h2>
      <div class="field"><label for="f-tema">${T('Šta vas zanima?', 'Was interessiert Sie?')}</label>
        <select id="f-tema" name="tema">
          <option>${T('A-frame kuća iz kataloga', 'A-Frame-Haus aus dem Katalog')}</option>
          <option>${T('Brvnara po meri', 'Blockhaus nach Maß')}</option>
          <option>${T('Drvna građa', 'Schnittholz')}</option>
          <option>${T('Nešto drugo', 'Etwas anderes')}</option>
        </select></div>
      <div class="field"><span class="flabel">${T('Lista drvne građe', 'Schnittholz-Liste')}</span><ul class="ulist" id="ulist"></ul></div>
      ${formFields()}`;
    f.dataset.list = '1';
    if (model) { $('#f-poruka', f).value = `${T('Zanima me model', 'Mich interessiert das Modell')} ${model}. `; }
    else if (getList().length) $('#f-tema', f).selectedIndex = 2;
    if (keep) for (const [k, v] of keep) { const el = f.elements[k]; if (el && el.type !== 'hidden' && !(el instanceof RadioNodeList)) el.value = v; }
    renderList();
    bindForm(f);
  }

  /* ---------- Reference ---------- */
  let rcat = 'all';
  function renderRefs() {
    const box = $('#refs'); if (!box) return;
    const lim = +box.dataset.limit || 99;
    const list = REFS.filter(r => rcat === 'all' || r.type === rcat).slice(0, lim);
    box.innerHTML = list.map((r, i) => `<figure tabindex="0" data-i="${i}"><img ${srcset(r.img, '(max-width: 680px) 92vw, (max-width: 1020px) 46vw, 33vw')} alt="${t(r.cap)}" loading="lazy"><figcaption>${t(r.cap)}</figcaption></figure>`).join('');
    const items = list.map(r => ({ src: img(r.img, 'w'), cap: t(r.cap) }));
    $$('figure', box).forEach(f => {
      const go = () => lightbox(items, +f.dataset.i);
      f.addEventListener('click', go);
      f.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    });
    const c = $('#ref-count'); if (c) c.textContent = `${list.length} ${T('fotografija', 'Fotos')}`;
  }
  function initRefs() {
    $$('.filters [data-r]').forEach(b => b.addEventListener('click', () => {
      rcat = b.dataset.r;
      $$('.filters [data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderRefs();
    }));
  }

  /* ---------- Lightbox ---------- */
  let lbItems = [], lbI = 0, lbLast = null;
  function lightbox(items, i) {
    let lb = $('.lb');
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = `<img alt=""><span class="cap"></span><button class="x" type="button" aria-label="Zatvori">${I.x}</button><button class="pv" type="button" aria-label="Prethodna">${I.prev}</button><button class="nx" type="button" aria-label="Sledeća">${I.next}</button>`;
      document.body.appendChild(lb);
      $('.x', lb).onclick = close; $('.pv', lb).onclick = () => show(lbI - 1); $('.nx', lb).onclick = () => show(lbI + 1);
      lb.addEventListener('click', e => { if (e.target === lb) close(); });
      document.addEventListener('keydown', e => {
        if (!lb.classList.contains('on')) return;
        if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(lbI - 1); if (e.key === 'ArrowRight') show(lbI + 1);
      });
    }
    function show(n) { lbI = (n + lbItems.length) % lbItems.length; $('img', lb).src = lbItems[lbI].src; $('img', lb).alt = lbItems[lbI].cap; $('.cap', lb).textContent = `${lbI + 1} / ${lbItems.length} — ${lbItems[lbI].cap}`; }
    function close() { lb.classList.remove('on'); document.body.style.overflow = ''; if (lbLast) lbLast.focus(); }
    lbItems = items; lbLast = document.activeElement; show(i);
    $('.pv', lb).hidden = $('.nx', lb).hidden = items.length < 2;
    lb.classList.add('on'); document.body.style.overflow = 'hidden'; $('.x', lb).focus();
  }

  /* ---------- Start ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNav(); initLang(); initCatalog(); initRefs();
    renderers.push(renderHomeModels, renderStory, renderFaq, renderPacks, renderModel, renderLumber, renderContact, renderRefs, updateCount);
    initReveal();
    applyLang();
  });
})();
