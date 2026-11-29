// filters.js — pure functions for the province comparison table. No DOM here,
// so the same code the page runs can be exercised from Node.

/** Filter provinces by free-text query (name match) and island. */
export function filterProvinces(list, { q = '', island = '' } = {}) {
  const needle = q.trim().toLowerCase();
  return list.filter((p) => {
    if (island && p.island !== island) return false;
    if (needle && !p.name.toLowerCase().includes(needle)) return false;
    return true;
  });
}

/**
 * Sort provinces by one column. Null values (population not published for
 * 28 provinces) always sort last, in either direction.
 * key: 'name' | 'island' | 'pop' | 'poverty' | 'ipm'. dir: 'asc' | 'desc'.
 */
export function sortProvinces(list, key = 'poverty', dir = 'desc') {
  const rows = [...list];
  rows.sort((a, b) => {
    const av = a[key], bv = b[key];
    if (av === null && bv === null) return 0;
    if (av === null) return 1;
    if (bv === null) return -1;
    const c = typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv;
    return dir === 'desc' ? -c : c;
  });
  return rows;
}

/** Parse the query part of a hash route ("#/regions?q=papua&sort=ipm"). */
export function parseHash(hash) {
  const raw = (hash || '#/').replace(/^#/, '');
  const [path, query = ''] = raw.split('?');
  const params = new URLSearchParams(query);
  return { path: path || '/', q: params.get('q') || '', island: params.get('island') || '', sort: params.get('sort') || 'poverty', dir: params.get('dir') || 'desc' };
}

/** Build a hash string from a route and a state object. */
export function buildHash(path, { q = '', island = '', sort = 'poverty', dir = 'desc' } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (island) params.set('island', island);
  if (sort !== 'poverty' || dir !== 'desc') { params.set('sort', sort); params.set('dir', dir); }
  const qs = params.toString();
  return `#${path}${qs ? '?' + qs : ''}`;
}
