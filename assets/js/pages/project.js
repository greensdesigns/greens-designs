/**
 * Project page — renders one project from PROJECTS, chosen by the URL hash.
 * Example: /project#heritage
 */
(function () {
  'use strict';

  const { esc, projectImage } = window.GD;
  const projects = window.PROJECTS;
  const FALLBACK_TEXT = ['Project description coming soon.'];

  const el = (id) => document.getElementById(id);

  /* ---------- Lightbox ---------- */

  const lightbox = el('lb');
  const lightboxImg = lightbox.querySelector('img');
  let images = [];
  let current = 0;

  const show = (i) => {
    current = (i + images.length) % images.length;
    lightboxImg.src = images[current];
  };
  const close = () => lightbox.classList.remove('open');

  lightbox.querySelector('.x').addEventListener('click', close);
  lightbox.querySelector('.p').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.n').addEventListener('click', () => show(current + 1));
  addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  el('gal').addEventListener('click', (e) => {
    const img = e.target.closest('img');
    if (!img) return;
    show(Number(img.dataset.i));
    lightbox.classList.add('open');
  });

  /* ---------- Render ---------- */

  function render() {
    const key = location.hash.slice(1) || 'heritage';
    const index = Math.max(0, projects.findIndex((p) => p.key === key));
    const p = projects[index];

    images = Array.from({ length: p.images }, (_, i) => projectImage(p, i + 1));
    document.title = `${p.name} · Greens Designs`;
    el('cat').textContent = p.category;
    el('title').textContent = p.name;

    const facts = [
      ['Location', p.location],
      ['Year', p.year],
      ['Size', p.size],
      ['Type', p.type],
      ['Category', p.category],
      ['Designed by', 'Islam Hesham'],
    ].filter(([, value]) => value);

    const text = (p.description.length ? p.description : FALLBACK_TEXT)
      .map((t) => `<p class="lead m-0 mb-1">${esc(t)}</p>`).join('');
    const highlights = p.highlights.length
      ? `<div class="meta mt-2">${p.highlights.map((h) => `<span>${esc(h)}</span>`).join('')}</div>` : '';
    const scope = p.scope ? `<p class="mt-2 mb-0"><b>Scope:</b> ${esc(p.scope)}</p>` : '';

    el('info').innerHTML = `
      <div>${text}${highlights}${scope}</div>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

    // First image and every third one span the full width
    el('gal').innerHTML = images.map((src, i) => {
      const caption = p.captions && p.captions[i];
      return `<figure class="${i % 3 === 0 ? 'w' : ''}">
        <img loading="lazy" data-i="${i}" src="${esc(src)}" alt="${esc(caption || p.name)}">
        ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
    }).join('');

    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    el('next').innerHTML = `
      <a class="btn" href="/project#${esc(prev.key)}">← ${esc(prev.name)}</a>
      <a class="btn" href="/project#${esc(next.key)}">${esc(next.name)} →</a>`;

    scrollTo(0, 0);
  }

  addEventListener('hashchange', render);
  render();
})();
