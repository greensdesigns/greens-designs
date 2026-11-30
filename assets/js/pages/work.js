/**
 * Work page — all projects with category filters.
 */
(function () {
  'use strict';

  const { esc, projectCard } = window.GD;
  const projects = window.PROJECTS;
  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');

  const ALL = 'All';
  const categories = [ALL, ...new Set(projects.map((p) => p.category))];
  const inCategory = (c) => (c === ALL ? projects : projects.filter((p) => p.category === c));

  filters.innerHTML = categories.map((c, i) =>
    `<button type="button" data-category="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}<span>${inCategory(c).length}</span></button>`
  ).join('');

  // Every 1st and 2nd card in each group of five is wide, for a magazine rhythm
  const draw = (category) => {
    grid.innerHTML = inCategory(category).map((p, i) => projectCard(p, i % 5 < 2)).join('');
  };

  filters.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
    draw(button.dataset.category);
  });

  draw(ALL);
})();
