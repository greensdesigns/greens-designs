/**
 * Home page — "Selected work" grid.
 * Change FEATURED to choose which projects appear and in what order.
 */
(function () {
  'use strict';

  const FEATURED = ['heritage', 'theresort', 'tulumhotel', 'bohemianapartment', 'palace', 'fashionhouse', 'theboss', 'sheikhahmad'];
  const WIDE = [0, 1, 5, 6]; // positions shown as wide cards

  const grid = document.getElementById('grid');
  grid.innerHTML = FEATURED
    .map((key) => window.PROJECTS.find((p) => p.key === key))
    .filter(Boolean)
    .map((p, i) => window.GD.projectCard(p, WIDE.includes(i)))
    .join('');

  window.GD.reveal();
})();
