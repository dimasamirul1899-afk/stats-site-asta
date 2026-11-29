// main.js — hash router and control wiring. Routes: #/ (overview),
// #/population, #/economy, #/prices, #/labour, #/poverty, #/health,
// #/education, #/regions, #/sources. The regions route keeps its filter
// state in the hash query (?q=&island=&sort=&dir=) so a filtered view is
// shareable and reloads to the same table.

import { parseHash, buildHash } from './filters.js';
import { viewOverview, viewPopulation, viewEconomy, viewPrices, viewLabour, viewPoverty, viewHealth, viewEducation, viewRegions, viewSources } from './views.js';

const NAV = [
  ['/', 'Ringkasan'],
  ['/population', 'Penduduk'],
  ['/economy', 'Ekonomi'],
  ['/prices', 'Harga'],
  ['/labour', 'Tenaga Kerja'],
  ['/poverty', 'Kemiskinan'],
  ['/health', 'Kesehatan'],
  ['/education', 'Pendidikan'],
  ['/regions', 'Daerah'],
  ['/sources', 'Sumber Data'],
];

const ROUTES = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/prices': viewPrices,
  '/labour': viewLabour,
  '/poverty': viewPoverty,
  '/health': viewHealth,
  '/education': viewEducation,
  '/regions': viewRegions,
  '/sources': viewSources,
};

const viewEl = document.getElementById('view');
const navEl = document.getElementById('nav');

navEl.innerHTML = NAV.map(([path, label]) =>
  `<a href="#${path}" data-path="${path}">${label}</a>`).join('');

function render() {
  const state = parseHash(location.hash);
  const fn = ROUTES[state.path] || ROUTES['/'];
  viewEl.innerHTML = fn(state);
  for (const a of navEl.querySelectorAll('a')) {
    a.classList.toggle('active', a.dataset.path === (ROUTES[state.path] ? state.path : '/'));
  }
  document.title = `Statistik Indonesia — ${NAV.find(([p]) => p === state.path)?.[1] || 'Ringkasan'}`;
  if (state.path === '/regions') wireRegions(state);
  window.scrollTo(0, 0);
}

function wireRegions(state) {
  const q = document.getElementById('q');
  const island = document.getElementById('island');
  const sort = document.getElementById('sort');
  const dir = document.getElementById('dir');
  const reset = document.getElementById('reset');
  const go = () => {
    location.hash = buildHash('/regions', { q: q.value, island: island.value, sort: sort.value, dir: dir.value });
  };
  q.addEventListener('input', go);
  island.addEventListener('change', go);
  sort.addEventListener('change', go);
  dir.addEventListener('change', go);
  reset.addEventListener('click', () => { location.hash = '#/regions'; });
  q.focus();
}

window.addEventListener('hashchange', render);
render();
