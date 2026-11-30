/**
 * Greens Designs — shared behaviour for every page
 * ------------------------------------------------------------------
 * 1. Helpers           escaping, image paths, project cards
 * 2. Layout            header, footer, WhatsApp button
 * 3. Intro animation   home page, once per visit (#intro replays it)
 * 4. Navigation        mobile menu, header style on scroll
 * 5. Content blocks    city ticker, countries, services, process, FAQ
 * 6. Sketch slider     "From sketch to space" comparison
 * 7. Lead form         sends enquiries to the Google Form
 * 8. Scroll reveal
 *
 * Each page sets <body data-page="..."> and loads:
 *   config.js → (projects.js) → main.js → pages/<page>.js
 */
(function () {
  'use strict';

  const SITE = window.SITE;
  const page = document.body.dataset.page || '';
  const IMG = '/assets/images/';

  /* ---------- 1. Helpers ---------- */

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const projectImage = (p, i) => `${IMG}projects/${p.key}-${i}.jpg`;
  const projectCover = (p) => (p.cover ? IMG + p.cover : projectImage(p, 1));
  const waLink = (text) => `https://wa.me/${SITE.contact.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;

  function projectCard(p, wide) {
    return `<a class="tile${wide ? ' w' : ''}" data-c="${esc(p.category)}" href="/project#${esc(p.key)}">
      <img loading="lazy" src="${esc(projectCover(p))}" alt="${esc(p.name)}">
      <div class="cap"><div><small>${esc(p.type)}</small><h3>${esc(p.name)}</h3></div>
      <span class="arr" aria-hidden="true">→</span></div></a>`;
  }

  function reveal() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));
  }

  // Used by the page scripts in assets/js/pages/
  window.GD = { esc, projectImage, projectCover, projectCard, waLink, reveal };

  /* ---------- 2. Layout ---------- */

  const brand = (cls) => `<a class="brand ${cls}" href="/">
    <img class="mk l" src="${IMG}logo-mark-light.png" alt="">
    <img class="mk d" src="${IMG}logo-mark-dark.png" alt="">
    <span class="logo">GREENS<b>.</b>DESIGNS</span></a>`;

  const navLinks = SITE.nav.map((n) =>
    `<a href="${n.href}"${n.page === page ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <nav id="nav">
      ${brand('')}
      <div class="links" id="links">${navLinks}</div>
      <a class="btn solid" href="/contact">Start a project</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
      </button>
    </nav>`);

  const c = SITE.contact;
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div class="f-top">
        <div class="f-brand">${brand('on-dark')}<p>${esc(SITE.tagline)}</p></div>
        <a class="btn solid" href="/contact">Start a project</a>
      </div>
      <div class="f-grid">
        <div><h4>Explore</h4>${SITE.nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join('')}</div>
        <div><h4>Follow</h4>${SITE.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('')}</div>
        <div class="f-contact"><h4>Contact</h4>
          <a class="nw" href="${waLink()}">WhatsApp · ${esc(c.whatsappLabel)}</a>
          <a class="nw" href="mailto:${c.email}">${esc(c.email)}</a>
          <span>${esc(c.city)}</span>
        </div>
      </div>
      <div class="copy">© ${SITE.name} · ${SITE.owner}</div>
    </footer>
    <a class="wa" href="${waLink("Hi Greens Designs, I'd like to ask about a project")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.5.7 4.9 2 7L3 29l6.5-2.1c2 1.1 4.2 1.7 6.5 1.7 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm6.1 14.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2.1-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>
    </a>`);

  /* ---------- 3. Intro animation ---------- */

  const hero = document.querySelector('.hero');

  function playIntro() {
    document.body.insertAdjacentHTML('afterbegin', `
      <div class="splash" id="splash" aria-label="${SITE.name}">
        <div class="half t"></div><div class="half b"></div>
        <div class="grid"></div><div class="lineH"></div><div class="lineV"></div>
        <div class="corner c1">GREENS DESIGNS</div><div class="corner c2">EST. CAIRO</div>
        <div class="corner c3">ARCHITECTURE · INTERIORS · LANDSCAPE</div><div class="corner c4" id="cnt">0</div>
        <div class="stage"><div class="box">
          <div class="logo-wrap"><img src="${IMG}logo.jpg" alt="${SITE.name} logo"><div class="scan"></div></div>
          <div class="tag"><div>${SITE.introWords.map((w) => `<div>${w}</div>`).join('')}</div></div>
        </div></div>
        <button class="skip" type="button">Skip intro</button>
      </div>`);

    const splash = document.getElementById('splash');
    const counter = document.getElementById('cnt');
    const DURATION = 5200;
    const start = performance.now();
    let raf;
    let finished = false;

    document.documentElement.style.overflow = 'hidden';
    const tick = (t) => {
      const p = Math.min(1, (t - start) / (DURATION - 400));
      counter.textContent = Math.round(p * 100);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      counter.textContent = '100';
      splash.classList.add('go');
      if (hero) hero.classList.add('reveal');
      document.documentElement.style.overflow = '';
      setTimeout(() => splash.remove(), 1200);
      try { sessionStorage.setItem('gd-splash', '1'); } catch (e) { /* storage blocked */ }
    };
    const timer = setTimeout(finish, DURATION);
    splash.addEventListener('click', () => { clearTimeout(timer); finish(); });
  }

  if (page === 'home') {
    let seen = false;
    try { seen = sessionStorage.getItem('gd-splash'); } catch (e) { /* storage blocked */ }
    if (!seen || location.hash === '#intro') playIntro();
  }

  /* ---------- 4. Navigation ---------- */

  const nav = document.getElementById('nav');
  const links = document.getElementById('links');
  const burger = document.getElementById('burger');

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  if (!hero) document.body.classList.add('light-top');
  const onScroll = () => nav.classList.toggle('solid', !!hero && scrollY > hero.offsetHeight * 0.75);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 5. Content blocks ---------- */

  const fill = (selector, html) => document.querySelectorAll(selector).forEach((el) => { el.innerHTML = html; });

  fill('.track', [...SITE.cities, ...SITE.cities].map((x) => `<span>${esc(x)}</span>`).join(''));
  fill('.places', SITE.countries.map((x) => `<span>${esc(x)}</span>`).join(''));
  fill('#svc', SITE.services.map(([t, d]) => `<div class="rv"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join(''));
  fill('#faq', SITE.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''));

  const steps = document.getElementById('steps');
  if (steps) {
    const long = steps.classList.contains('long');
    steps.innerHTML = SITE.process.map(([t, short, more]) => long
      ? `<div class="rv"><h3>${esc(t)}</h3><p><b>${esc(short)}.</b> ${esc(more)}</p></div>`
      : `<div><h3>${esc(t)}</h3><p>${esc(short)}</p></div>`).join('');
  }

  /* ---------- 6. Sketch slider ---------- */

  const slider = document.getElementById('ba');
  if (slider) {
    const range = document.getElementById('baR');
    const set = (v) => slider.style.setProperty('--p', v + '%');
    range.addEventListener('input', () => set(range.value));

    // One gentle sweep when it first scrolls into view, so visitors notice it moves
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const sweep = (t) => {
        const k = (t - t0) / 1600;
        if (k > 1 || range.matches(':active')) return;
        const v = 50 + 40 * Math.sin(k * Math.PI * 2) * (1 - k);
        range.value = v;
        set(v);
        requestAnimationFrame(sweep);
      };
      requestAnimationFrame(sweep);
    }, { threshold: 0.5 });
    io.observe(slider);
  }

  /* ---------- 7. Lead form ---------- */

  // Remember where the visitor came from (ads add utm_* / gclid / fbclid to the URL)
  try {
    const q = new URLSearchParams(location.search);
    const tags = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid']
      .filter((k) => q.get(k)).map((k) => `${k}=${q.get(k)}`);
    if (tags.length) sessionStorage.setItem('gd-src', tags.join(' | '));
    if (!sessionStorage.getItem('gd-ref')) sessionStorage.setItem('gd-ref', document.referrer || 'direct');
  } catch (e) { /* storage blocked */ }

  const form = document.getElementById('form');
  if (form) {
    const cfg = SITE.leadForm;
    const button = form.querySelector('button[type=submit]');
    const message = document.getElementById('ok');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        const empty = !field.value.trim();
        field.classList.toggle('invalid', empty);
        if (empty) valid = false;
      });
      if (!valid) return;

      const body = new URLSearchParams();
      form.querySelectorAll('input, select, textarea').forEach((field, i) => {
        if (cfg.entries[i]) body.append(cfg.entries[i], field.value.trim());
      });
      let source = '';
      try { source = `${sessionStorage.getItem('gd-src') || 'no utm'} | ref: ${sessionStorage.getItem('gd-ref') || ''}`; } catch (err) { /* storage blocked */ }
      body.append(cfg.source, `${source} | page: ${page}`);

      button.disabled = true;
      button.textContent = 'Sending…';
      try {
        await fetch(cfg.action, { method: 'POST', mode: 'no-cors', body });
        message.textContent = 'Thank you! Your project details have been sent. Islam will contact you on WhatsApp soon.';
        form.reset();
        if (window.fbq) window.fbq('track', 'Lead');
        if (window.gtag) window.gtag('event', 'generate_lead');
      } catch (err) {
        message.innerHTML = `Sorry, something went wrong. Please message us on <a href="${waLink()}">WhatsApp</a>.`;
      }
      message.hidden = false;
      button.disabled = false;
      button.textContent = 'Send my project details';
    });
  }

  /* ---------- 8. Scroll reveal ---------- */

  reveal();
  addEventListener('load', reveal);
})();
