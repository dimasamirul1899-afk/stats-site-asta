// charts.js — hand-built SVG charts. No chart library, no network: each
// function takes plain numbers and returns an SVG string the view inserts.

const NAVY = '#12395b';
const BLUE = '#1466a8';
const TEAL = '#0e7c7b';
const RED = '#c0392b';
const GREEN = '#1e8449';
const GREY = '#8a97a5';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmtNum(v, decimals = 2) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Line chart with labelled points. labels: string[], values: number[]. */
export function lineChart({ labels, values, height = 220, width = 640, color = BLUE, unit = '', decimals = 2, ymin = null, ymax = null, yLabel = '' }) {
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const w = width, h = height;
  const lo = ymin !== null ? ymin : Math.min(...values) * (Math.min(...values) >= 0 ? 0.92 : 1.08);
  const hi = ymax !== null ? ymax : Math.max(...values) * 1.06;
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / Math.max(labels.length - 1, 1);
  const y = (v) => padT + (1 - (v - lo) / span) * (h - padT - padB);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const gy = padT + f * (h - padT - padB);
    const gv = hi - f * span;
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e3e8ec" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="10" fill="${GREY}">${fmtNum(gv, decimals)}</text>`;
  }).join('');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${color}"/>` +
    `<text x="${x(i)}" y="${y(v) - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${fmtNum(v, decimals)}${unit}</text>`
  ).join('');
  const xlabels = labels.map((l, i) =>
    `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#44515e">${esc(l)}</text>`
  ).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik garis ${esc(yLabel)}" preserveAspectRatio="xMidYMid meet">` +
    `${grid}<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#c9d3dc" stroke-width="1"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#c9d3dc" stroke-width="1"/>` +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${xlabels}</svg>`;
}

/** Horizontal bars. items: [{label, value, display}]. */
export function barChart({ items, height = null, color = BLUE, unit = '', decimals = 1, max = null, barH = 22, gap = 10 }) {
  const top = Math.max(...items.map((d) => d.value));
  const hi = max !== null ? max : top * 1.08;
  const labelW = 190;
  const w = 640;
  const h = height || (items.length * (barH + gap) + 8);
  const rows = items.map((d, i) => {
    const y = 4 + i * (barH + gap);
    const bw = Math.max(2, ((w - labelW - 70) * d.value) / hi);
    const val = d.display !== undefined ? d.display : `${fmtNum(d.value, decimals)}${unit}`;
    return `<text x="0" y="${y + barH / 2 + 4}" font-size="12" fill="#24313d">${esc(d.label)}</text>` +
      `<rect x="${labelW}" y="${y}" width="${bw.toFixed(1)}" height="${barH}" rx="3" fill="${d.color || color}"/>` +
      `<text x="${labelW + bw + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="${NAVY}">${esc(val)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}

/** Vertical column chart for a short series. */
export function columnChart({ labels, values, height = 200, width = 640, color = BLUE, unit = '', decimals = 2 }) {
  const padL = 10, padR = 10, padT = 24, padB = 28;
  const w = width, h = height;
  const top = Math.max(...values) * 1.15;
  const slot = (w - padL - padR) / values.length;
  const bw = Math.min(64, slot * 0.55);
  const cols = values.map((v, i) => {
    const bh = ((h - padT - padB) * v) / top;
    const cx = padL + slot * i + slot / 2;
    const neg = v < 0;
    const col = neg ? RED : color;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(h - padB - bh).toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="3" fill="${col}"/>` +
      `<text x="${cx}" y="${(h - padB - bh - 7).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${NAVY}">${fmtNum(v, decimals)}${unit}</text>` +
      `<text x="${cx}" y="${h - 9}" text-anchor="middle" font-size="11" fill="#44515e">${esc(labels[i])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik kolom" preserveAspectRatio="xMidYMid meet">${cols}</svg>`;
}

export { NAVY, BLUE, TEAL, RED, GREEN, GREY, fmtNum };
