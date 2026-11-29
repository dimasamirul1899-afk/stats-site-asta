// views.js — one renderer per section. Each returns an HTML string; every
// figure is followed by its source and reference period, inline.

import { HEADLINE, POPULATION, GDP, TRADE, INFLATION, LABOUR, POVERTY, GINI, HDI, PROVINCES, ISLANDS, SOURCES, METHOD_NOTES, GAPS } from './data.js';
import { lineChart, barChart, columnChart, BLUE, TEAL, RED, GREEN } from './charts.js';
import { filterProvinces, sortProvinces } from './filters.js';

export function srcTag(source, year) {
  return `<span class="src">Sumber: ${source}, ${year}</span>`;
}

function card(h) {
  return `<article class="card"><div class="card-label">${h.label} <span class="card-en">${h.en}</span></div>` +
    `<div class="card-value">${h.value}</div><div class="card-sub">${h.sub}</div>` +
    `<div class="card-change">${h.change}</div>${srcTag(h.source, h.year)}</article>`;
}

function sectionHead(title, en, intro, source, year) {
  return `<h2>${title} <span class="h2-en">${en}</span></h2><p class="intro">${intro}</p>${source ? srcTag(source, year) : ''}`;
}

function table(head, rows) {
  return `<div class="tablewrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

// --- Overview -----------------------------------------------------------------
export function viewOverview() {
  const gdpChart = lineChart({ labels: GDP.years.map(String), values: GDP.growth, unit: '%', decimals: 2, ymin: 3, ymax: 5.6, yLabel: 'Pertumbuhan PDB 2021–2025' });
  const cpiChart = lineChart({ labels: INFLATION.monthly2025.map((d) => d.m), values: INFLATION.monthly2025.map((d) => d.v), unit: '%', decimals: 2, ymin: -0.5, ymax: 3.2, color: TEAL, yLabel: 'Inflasi bulanan 2025' });
  const topProv = barChart({ items: POPULATION.topProvinces.slice(0, 5).map((p) => ({ label: p.name, value: p.value, display: `${p.value.toLocaleString('id-ID')} jt` })), unit: ' jt' });
  return `
  <h2>Ringkasan Indonesia <span class="h2-en">Overview</span></h2>
  <p class="intro">Delapan angka utama terbaru dari Badan Pusat Statistik (BPS) dan Bank Dunia. Setiap angka mencantumkan sumber dan tahun acuannya; rincian dan tren lengkap ada di tiap bagian.</p>
  <div class="cards">${HEADLINE.map(card).join('')}</div>
  <div class="grid2">
    <section class="panel"><h3>Pertumbuhan ekonomi (PDB), 2021–2025</h3>${gdpChart}
      <p class="note">PDB 2025 Rp23.821,1 triliun; tumbuh 5,11%, tercepat sejak 2022. ${srcTag('BPS', '2025')}</p></section>
    <section class="panel"><h3>Inflasi tahunan (y-on-y), 2025</h3>${cpiChart}
      <p class="note">Inflasi November 2025: 2,72% — di dalam sasaran Bank Indonesia 2,5% ± 1 poin. Februari 2025 sempat deflasi −0,09%. ${srcTag('BPS', 'Nov 2025')}</p></section>
  </div>
  <div class="grid2">
    <section class="panel"><h3>5 provinsi berpenduduk terbanyak, 2024</h3>${topProv}
      <p class="note">Jawa Barat 50,35 juta jiwa; Pulau Jawa menampung 158,41 juta jiwa (55,65% penduduk). ${srcTag('BPS', '2024')}</p></section>
    <section class="panel"><h3>Rilis resmi terbaru</h3><ul class="releases">
      <li><b>5 Feb 2026</b> — Pertumbuhan ekonomi 2025: 5,11% (BPS)</li>
      <li><b>5 Feb 2026</b> — Gini ratio September 2025: 0,363 (BPS)</li>
      <li><b>1 Des 2025</b> — Inflasi November 2025: 2,72% y-on-y (BPS)</li>
      <li><b>5 Nov 2025</b> — IPM 2025: 75,90; TPT Agustus 2025: 4,85% (BPS)</li>
      <li><b>25 Jul 2025</b> — Kemiskinan Maret 2025: 8,47% (BPS)</li>
      <li><b>15 Jan 2025</b> — Neraca perdagangan 2024: surplus US$31,04 miliar (BPS)</li>
    </ul><p class="note">Daftar lengkap sumber dan metode ada di halaman ${'<a href="#/sources">Sumber Data</a>'}.</p></section>
  </div>`;
}

// --- Population -----------------------------------------------------------------
export function viewPopulation() {
  const gen = barChart({ items: POPULATION.generations.map((g) => ({ label: g.name, value: g.value, display: `${g.value.toLocaleString('id-ID')} jt` })), color: TEAL });
  const age = barChart({ items: [
    { label: 'Usia 0–14 tahun', value: 24.6, display: '24,6%', color: BLUE },
    { label: 'Usia 15–64 tahun', value: 68.1, display: '68,1% (turunan)', color: TEAL },
    { label: 'Usia 65 tahun ke atas', value: 7.3, display: '7,3%', color: '#7a6a9b' },
  ], unit: '%' });
  const rows = POPULATION.topProvinces.map((p, i) =>
    `<tr><td>${i + 1}</td><td>${p.name}</td><td class="num">${p.value.toLocaleString('id-ID')}</td></tr>`).join('');
  return `
  ${sectionHead('Penduduk & Demografi', 'Population & demographics',
    'Indonesia adalah negara berpenduduk terbanyak ke-4 di dunia. Lebih dari separuh penduduk tinggal di Pulau Jawa, dan Gen Z adalah kelompok generasi terbesar.',
    'BPS', '2025')}
  <div class="cards">
    ${card({ label: 'Penduduk', en: 'Population', value: POPULATION.mid2025Label, sub: 'pertengahan 2025', change: '+1,01% vs 2024', source: 'BPS', year: '2025' })}
    ${card({ label: 'Pulau Jawa', en: 'Java share', value: POPULATION.java.share, sub: POPULATION.java.value + ' jiwa', change: 'dari total penduduk', source: 'BPS (SUPAS)', year: '2025' })}
    ${card({ label: 'Penduduk perkotaan', en: 'Urban population', value: POPULATION.wb2024.urban, sub: 'dari total penduduk', change: '2024', source: 'World Bank', year: '2024' })}
    ${card({ label: 'Kepadatan penduduk', en: 'Population density', value: POPULATION.wb2024.density, sub: 'jiwa per km²', change: 'fertilitas 2,1 (2023)', source: 'World Bank', year: '2023–2024' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Komposisi generasi, 2025 (juta jiwa)</h3>${gen}
      <p class="note">Gen Z (70,98 juta) adalah generasi terbesar, disusul Milenial (69,30 juta). ${srcTag('BPS, SUPAS', '2025')}</p></section>
    <section class="panel"><h3>Struktur usia, 2024 (% penduduk)</h3>${age}
      <p class="note">Usia 15–64 tahun (68,1%) dihitung dari 100% − 24,6% − 7,3%. ${srcTag('World Bank', '2024')}</p></section>
  </div>
  <section class="panel"><h3>10 provinsi berpenduduk terbanyak, 2024 (juta jiwa)</h3>
    ${table(['#', 'Provinsi', 'Penduduk (juta)'], rows)}
    <p class="note">Total penduduk pertengahan 2024: 281,6 juta (BPS). ${srcTag('BPS', '2024')}</p></section>`;
}

// --- Economy --------------------------------------------------------------------
export function viewEconomy() {
  const growth = lineChart({ labels: GDP.years.map(String), values: GDP.growth, unit: '%', decimals: 2, ymin: 3, ymax: 5.6, yLabel: 'Pertumbuhan PDB' });
  const sectors = barChart({ items: GDP.sectors2024.map((s) => ({ label: s.name, value: s.share, display: `${s.share.toLocaleString('id-ID')}%` })), unit: '%' });
  const trade = columnChart({ labels: TRADE.years.map(String), values: TRADE.exports, decimals: 2, unit: '', color: BLUE });
  const tradeRows = TRADE.years.map((y, i) =>
    `<tr><td>${y}</td><td class="num">US$${TRADE.exports[i].toLocaleString('id-ID')}</td><td class="num">US$${TRADE.imports[i].toLocaleString('id-ID')}</td><td class="num">US$${TRADE.surplus[i].toLocaleString('id-ID')}</td></tr>`).join('');
  const gdpRows = GDP.years.map((y, i) =>
    `<tr><td>${y}</td><td class="num">Rp${GDP.nominalRpT[i].toLocaleString('id-ID')} T</td><td class="num">${GDP.growth[i].toLocaleString('id-ID')}%</td>` +
    `<td class="num">${GDP.perCapitaRpM[i] === null ? '—' : 'Rp' + GDP.perCapitaRpM[i].toLocaleString('id-ID') + ' jt'}</td>` +
    `<td class="num">${GDP.perCapitaUsd[i] === null ? '—' : 'US$' + GDP.perCapitaUsd[i].toLocaleString('id-ID')}</td></tr>`).join('');
  const comRows = TRADE.topCommodities2024.map((c) =>
    `<tr><td>${c.name} <span class="card-en">${c.en}</span></td><td class="num">${c.share.toLocaleString('id-ID')}%</td></tr>`).join('');
  return `
  ${sectionHead('Ekonomi', 'Economy',
    'PDB Indonesia 2025 mencapai Rp23.821,1 triliun dengan pertumbuhan 5,11%. Menurut Bank Dunia, PDB 2024 sebesar US$1.396,3 miliar — ekonomi terbesar ke-16 di dunia.',
    'BPS', '2025')}
  <div class="cards">
    ${card({ label: 'PDB nominal', en: 'Nominal GDP', value: 'Rp23.821,1 T', sub: 'harga berlaku', change: 'tumbuh 5,11%', source: 'BPS', year: '2025' })}
    ${card({ label: 'PDB per kapita', en: 'GDP per capita', value: 'Rp83,7 jt', sub: 'US$5.083,4', change: '2024: Rp78,6 jt', source: 'BPS', year: '2025' })}
    ${card({ label: 'PDB (Bank Dunia)', en: 'GDP, World Bank', value: 'US$1.396,3 M', sub: 'peringkat ke-16 dunia', change: 'per kapita US$4.925,43', source: 'World Bank', year: '2024' })}
    ${card({ label: 'Industri pengolahan', en: 'Manufacturing share', value: '18,98%', sub: 'pangsa PDB terbesar', change: '2025: 19,07%', source: 'BPS', year: '2024' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Pertumbuhan PDB, 2021–2025 (%)</h3>${growth}
      <p class="note">Ekonomi tumbuh di atas 5% selama empat tahun berturut-turut (2022–2025). ${srcTag('BPS', '2025')}</p></section>
    <section class="panel"><h3>Ekspor barang, 2021–2024 (US$ miliar)</h3>${trade}
      <p class="note">Ekspor 2024 US$264,70 miliar (+2,29%); impor US$233,66 miliar (+5,31%); surplus US$31,04 miliar. ${srcTag('BPS', '2024')}</p></section>
  </div>
  <section class="panel"><h3>PDB dan PDB per kapita, 2021–2025</h3>
    ${table(['Tahun', 'PDB nominal', 'Pertumbuhan', 'PDB per kapita (Rp)', 'PDB per kapita (US$)'], gdpRows)}
    <p class="note">PDB per kapita 2021–2022 tidak ditampilkan karena tidak dirujuk dalam rilis yang dipakai. ${srcTag('BPS', '2025')}</p></section>
  <div class="grid2">
    <section class="panel"><h3>Lima lapangan usaha terbesar, 2024 (% PDB)</h3>${sectors}
      <p class="note">Kelima sektor ini membentuk 63,92% perekonomian. Pulau Jawa menyumbang 56,84% PDB (triwulan III-2024). ${srcTag('BPS', '2024')}</p></section>
    <section class="panel"><h3>Perdagangan luar negeri (US$ miliar)</h3>
      ${table(['Tahun', 'Ekspor', 'Impor', 'Surplus'], tradeRows)}
      <p class="note">2024: ekspor nonmigas US$248,83 M dan migas US$15,89 M; impor nonmigas US$197,38 M dan migas US$36,28 M. Surplus nonmigas US$51,44 M; defisit migas US$20,40 M. Surplus sudah 56 bulan berturut-turut sejak Mei 2020. ${srcTag('BPS', '2024')}</p>
      <h3>Komoditas ekspor terbesar, 2024</h3>
      ${table(['Komoditas (HS 2 digit)', 'Pangsa ekspor'], comRows)}
      <p class="note">Pangsa menurut data kepabeanan, dikutip dari ringkasan perdagangan 2024. ${srcTag('BPS / Kemendag', '2024')}</p></section>
  </div>`;
}

// --- Prices ---------------------------------------------------------------------
export function viewPrices() {
  const monthly = lineChart({ labels: INFLATION.monthly2025.map((d) => d.m), values: INFLATION.monthly2025.map((d) => d.v), unit: '%', decimals: 2, ymin: -0.5, ymax: 3.2, color: TEAL, yLabel: 'Inflasi y-on-y 2025' });
  const annualRows = INFLATION.annual.map((a) => `<tr><td>${a.year}</td><td class="num">${a.value.toLocaleString('id-ID')}%</td></tr>`).join('');
  const novRows = INFLATION.novCompare.map((a) => `<tr><td>November ${a.year}</td><td class="num">${a.value.toLocaleString('id-ID')}%</td></tr>`).join('');
  const compRows = INFLATION.components.map((c) => `<tr><td>${c.name} <span class="card-en">${c.en}</span></td><td class="num">${c.value.toLocaleString('id-ID')}%</td></tr>`).join('');
  return `
  ${sectionHead('Harga & Inflasi', 'Prices & inflation',
    'Inflasi November 2025 tercatat 2,72% (y-on-y) dengan IHK 109,22 (2022=100) — berada di dalam sasaran Bank Indonesia 2,5% ± 1 poin persen.',
    'BPS', 'Nov 2025')}
  <div class="cards">
    ${card({ label: 'Inflasi (y-on-y)', en: 'Inflation', value: '2,72%', sub: 'November 2025', change: 'Okt 2025: 2,86%', source: 'BPS', year: 'Nov 2025' })}
    ${card({ label: 'IHK', en: 'Consumer Price Index', value: '109,22', sub: 'tahun dasar 2022=100', change: 'm-to-m +0,17%; y-to-d +2,27%', source: 'BPS', year: 'Nov 2025' })}
    ${card({ label: 'Inflasi inti', en: 'Core inflation', value: '2,36%', sub: 'y-on-y', change: 'harga bergejolak 5,48%', source: 'BPS', year: 'Nov 2025' })}
    ${card({ label: 'Inflasi tahunan', en: 'Annual inflation', value: '1,57%', sub: 'tahun kalender 2024', change: '2023: 2,61%', source: 'BPS', year: '2024' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Inflasi y-on-y tiap bulan, 2025 (%)</h3>${monthly}
      <p class="note">Februari 2025 tercatat deflasi −0,09% (y-on-y) — satu-satunya bulan negatif dalam setahun. ${srcTag('BPS', '2025')}</p></section>
    <section class="panel"><h3>Komponen inflasi, November 2025</h3>
      ${table(['Komponen', 'y-on-y'], compRows)}
      <p class="note">Provinsi dengan inflasi tertinggi November 2025: Riau 4,27%. ${srcTag('BPS', 'Nov 2025')}</p>
      <h3>Inflasi tahunan</h3>${table(['Tahun', 'Inflasi'], annualRows)}
      <h3>November, tahun ke tahun</h3>${table(['Periode', 'Inflasi y-on-y'], novRows)}
      <p class="note">${INFLATION.biTarget}. ${srcTag('Bank Indonesia', '2025')}</p></section>
  </div>`;
}

// --- Labour ---------------------------------------------------------------------
export function viewLabour() {
  const formal = LABOUR.latest.formalShare;
  const informal = +(100 - formal).toFixed(2);
  const mix = barChart({ items: [
    { label: 'Pekerja formal', value: formal, display: `${formal.toLocaleString('id-ID')}%`, color: BLUE },
    { label: 'Pekerja informal', value: informal, display: `${informal.toLocaleString('id-ID')}% (turunan)`, color: '#7a6a9b' },
  ], unit: '%' });
  const tptRows = LABOUR.tptSeries.map((t) => `<tr><td>${t.period}</td><td class="num">${t.value.toLocaleString('id-ID')}%</td></tr>`).join('');
  return `
  ${sectionHead('Tenaga Kerja & Pengangguran', 'Labour & unemployment',
    'Tingkat Pengangguran Terbuka (TPT) Agustus 2025 sebesar 4,85% — 7,46 juta orang menganggur dari angkatan kerja 154 juta orang.',
    'BPS', 'Agu 2025')}
  <div class="cards">
    ${card({ label: 'TPT', en: 'Open unemployment rate', value: '4,85%', sub: '7,46 juta menganggur', change: 'Agu 2024: 4,91%', source: 'BPS', year: 'Agu 2025' })}
    ${card({ label: 'Angkatan kerja', en: 'Labour force', value: '154 jt', sub: 'TPAK 70,59%', change: 'usia kerja 218,17 jt', source: 'BPS', year: 'Agu 2025' })}
    ${card({ label: 'Bekerja', en: 'Employed', value: '146,54 jt', sub: 'formal 61,84 jt (42,20%)', change: 'informal 57,80%', source: 'BPS', year: 'Agu 2025' })}
    ${card({ label: 'Setengah penganggur', en: 'Underemployment', value: '7,91%', sub: 'dari penduduk bekerja', change: 'Agu 2025', source: 'BPS', year: 'Agu 2025' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Formal vs informal, Agustus 2025 (% penduduk bekerja)</h3>${mix}
      <p class="note">Pangsa informal 57,80% dihitung dari 100% − 42,20% (formal, BPS). ${srcTag('BPS', 'Agu 2025')}</p></section>
    <section class="panel"><h3>TPT, Agustus 2024 – Agustus 2025</h3>
      ${table(['Periode', 'TPT'], tptRows)}
      <p class="note">TPT tertinggi Agustus 2025: Papua 6,96%; terendah: Bali 1,49%. ${srcTag('BPS', 'Agu 2025')}</p>
      <p class="note">Definisi: TPT = penganggur ÷ angkatan kerja (Sakernas). Lihat halaman ${'<a href="#/sources">Sumber Data</a>'} untuk metode lengkap.</p></section>
  </div>`;
}

// --- Poverty --------------------------------------------------------------------
export function viewPoverty() {
  const trend = lineChart({ labels: POVERTY.series.map((s) => s.period), values: POVERTY.series.map((s) => s.rate), unit: '%', decimals: 2, ymin: 8, ymax: 9.4, color: GREEN, yLabel: 'Tingkat kemiskinan' });
  const islands = barChart({ items: POVERTY.byIsland.map((d) => ({ label: d.name, value: d.rate, display: `${d.rate.toLocaleString('id-ID')}%` })), color: GREEN });
  const gini = lineChart({ labels: GINI.series.map((s) => s.period), values: GINI.series.map((s) => s.value), decimals: 3, ymin: 0.34, ymax: 0.42, color: '#7a6a9b', yLabel: 'Gini ratio' });
  const rows = POVERTY.series.map((s) => `<tr><td>${s.period}</td><td class="num">${s.rate.toLocaleString('id-ID')}%</td><td class="num">${s.peopleM.toLocaleString('id-ID')} jt</td></tr>`).join('');
  return `
  ${sectionHead('Kemiskinan & Kesejahteraan', 'Poverty & welfare',
    'Tingkat kemiskinan Maret 2025 sebesar 8,47% (23,85 juta orang) — terendah dalam sejarah survei BPS. Garis kemiskinan Rp609.160 per kapita per bulan.',
    'BPS', 'Mar 2025')}
  <div class="cards">
    ${card({ label: 'Kemiskinan', en: 'Poverty rate', value: '8,47%', sub: '23,85 juta orang', change: 'Mar 2024: 9,03%', source: 'BPS', year: 'Mar 2025' })}
    ${card({ label: 'Kemiskinan ekstrem', en: 'Extreme poverty', value: '0,85%', sub: '2,38 juta orang', change: 'Sep 2024: 0,99%', source: 'BPS', year: 'Mar 2025' })}
    ${card({ label: 'Gini ratio', en: 'Gini ratio', value: '0,363', sub: 'September 2025', change: 'Mar 2025: 0,375', source: 'BPS', year: 'Sep 2025' })}
    ${card({ label: 'Garis kemiskinan', en: 'Poverty line', value: 'Rp609.160', sub: 'per kapita per bulan', change: 'tertinggi Papua Pegunungan Rp1.132.178', source: 'BPS', year: 'Mar 2025' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Tingkat kemiskinan, Mar 2024 – Mar 2025 (%)</h3>${trend}
      <p class="note">Kemiskinan turun 0,56 poin persen dalam setahun. Perkotaan 6,73% (11,27 juta); perdesaan 11,03% (12,58 juta). ${srcTag('BPS', 'Mar 2025')}</p></section>
    <section class="panel"><h3>Gini ratio — ketimpangan pengeluaran</h3>${gini}
      <p class="note">September 2025: perkotaan 0,383; perdesaan 0,295; 40% penduduk terbawah menikmati 19,28% total pengeluaran. ${srcTag('BPS', 'Sep 2025')}</p></section>
  </div>
  <div class="grid2">
    <section class="panel"><h3>Kemiskinan menurut pulau, Maret 2025 (%)</h3>${islands}
      <p class="note">Maluku dan Papua 18,90% — lebih dari dua kali angka nasional; Kalimantan terendah 5,15%. ${srcTag('BPS', 'Mar 2025')}</p></section>
    <section class="panel"><h3>Jumlah dan persentase penduduk miskin</h3>
      ${table(['Periode', 'Persentase', 'Jumlah'], rows)}
      <p class="note">Survei: Susenas Maret 2025, 345 ribu rumah tangga di 38 provinsi dan 514 kabupaten/kota. Rincian per provinsi ada di halaman ${'<a href="#/regions">Daerah</a>'}. ${srcTag('BPS', 'Mar 2025')}</p></section>
  </div>`;
}

// --- Health ---------------------------------------------------------------------
export function viewHealth() {
  const ipm = lineChart({ labels: HDI.series.map((s) => String(s.year)), values: HDI.series.map((s) => s.value), decimals: 2, ymin: 71, ymax: 77, color: TEAL, yLabel: 'IPM' });
  const compRows = HDI.components.map((c) =>
    `<tr><td>${c.name} <span class="card-en">${c.en}</span></td><td class="num">${c.v2020 === null ? '—' : c.v2020.toLocaleString('id-ID') + ' ' + c.unit}</td><td class="num">${c.v2024.toLocaleString('id-ID')} ${c.unit}</td><td class="num">${c.v2025.toLocaleString('id-ID')} ${c.unit}</td></tr>`).join('');
  return `
  ${sectionHead('Kesehatan', 'Health',
    'Umur harapan hidup saat lahir 2025 mencapai 74,47 tahun — naik 0,32 tahun dari 2024 dan 1,10 tahun dari 2020.',
    'BPS', '2025')}
  <div class="cards">
    ${card({ label: 'Umur harapan hidup', en: 'Life expectancy', value: '74,47 thn', sub: 'saat lahir', change: '2024: 74,15 thn; 2020: 73,37 thn', source: 'BPS', year: '2025' })}
    ${card({ label: 'IPM', en: 'Human Development Index', value: '75,90', sub: 'kategori Tinggi', change: '+0,88 poin vs 2024', source: 'BPS', year: '2025' })}
    ${card({ label: 'IPM tertinggi', en: 'Highest provincial HDI', value: '84,15', sub: 'DKI Jakarta', change: 'kategori Sangat Tinggi', source: 'BPS', year: '2024' })}
    ${card({ label: 'IPM terendah', en: 'Lowest provincial HDI', value: '54,43', sub: 'Papua Pegunungan', change: 'kategori Rendah', source: 'BPS', year: '2024' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>IPM Indonesia, 2020–2025</h3>${ipm}
      <p class="note">IPM naik rata-rata 0,75% per tahun selama 2020–2024. ${srcTag('BPS', '2025')}</p></section>
    <section class="panel"><h3>Komponen IPM</h3>
      ${table(['Komponen', '2020', '2024', '2025'], compRows)}
      <p class="note">Pengeluaran riil per kapita 2020 tidak ditampilkan karena tidak dirujuk dalam rilis yang dipakai. ${srcTag('BPS', '2025')}</p></section>
  </div>
  <section class="panel"><h3>Kesenjangan antarprovinsi</h3>
    <p>Selisih IPM provinsi tertinggi dan terendah 2024 mencapai 29,72 poin (DKI Jakarta 84,15 vs Papua Pegunungan 54,43). Dua provinsi berkategori sangat tinggi (≥80): DKI Jakarta dan DI Yogyakarta (81,62). Satu provinsi masih berkategori rendah (&lt;60): Papua Pegunungan. Perbandingan lengkap 38 provinsi ada di halaman ${'<a href="#/regions">Daerah</a>'}. ${srcTag('BPS', '2024')}</p></section>`;
}

// --- Education ------------------------------------------------------------------
export function viewEducation() {
  const hls = lineChart({ labels: ['2020', '2024', '2025'], values: [12.98, 13.21, 13.30], decimals: 2, ymin: 12.5, ymax: 13.6, color: BLUE, yLabel: 'Harapan lama sekolah' });
  const rls = lineChart({ labels: ['2020', '2024', '2025'], values: [8.48, 8.85, 9.07], decimals: 2, ymin: 8, ymax: 9.4, color: TEAL, yLabel: 'Rata-rata lama sekolah' });
  return `
  ${sectionHead('Pendidikan', 'Education',
    'Harapan lama sekolah 2025 mencapai 13,30 tahun — setara tahun kedua perguruan tinggi. Rata-rata lama sekolah penduduk usia 25 tahun ke atas mencapai 9,07 tahun — setara kelas 3 SMP.',
    'BPS', '2025')}
  <div class="cards">
    ${card({ label: 'Harapan lama sekolah', en: 'Expected years of schooling', value: '13,30 thn', sub: 'penduduk usia 7 tahun ke atas', change: '2024: 13,21 thn; 2020: 12,98 thn', source: 'BPS', year: '2025' })}
    ${card({ label: 'Rata-rata lama sekolah', en: 'Mean years of schooling', value: '9,07 thn', sub: 'penduduk usia 25 tahun ke atas', change: '2024: 8,85 thn; 2020: 8,48 thn', source: 'BPS', year: '2025' })}
    ${card({ label: 'Pengeluaran riil per kapita', en: 'Real expenditure per capita', value: 'Rp12,80 jt', sub: 'per tahun (disesuaikan)', change: '2024: Rp12,34 jt', source: 'BPS', year: '2025' })}
    ${card({ label: 'IPM dimensi pengetahuan', en: 'Knowledge dimension', value: 'Naik', sub: 'kedua indikator naik 2020–2025', change: 'HLS +0,32 thn; RLS +0,59 thn', source: 'BPS', year: '2025' })}
  </div>
  <div class="grid2">
    <section class="panel"><h3>Harapan lama sekolah (tahun)</h3>${hls}
      <p class="note">Hanya titik 2020, 2024, dan 2025 yang ditampilkan — sesuai rilis BPS yang dirujuk; 2021–2023 tidak diisi. ${srcTag('BPS', '2025')}</p></section>
    <section class="panel"><h3>Rata-rata lama sekolah (tahun)</h3>${rls}
      <p class="note">Rata-rata lama sekolah naik 0,22 tahun dari 2024 ke 2025. ${srcTag('BPS', '2025')}</p></section>
  </div>
  <section class="panel"><h3>Apa arti angka ini?</h3>
    <p>Harapan lama sekolah (HLS) adalah perkiraan lama sekolah yang akan ditempuh anak usia 7 tahun. Rata-rata lama sekolah (RLS) adalah rata-rata lama sekolah penduduk usia 25 tahun ke atas. Keduanya adalah dua dari empat komponen IPM; dua lainnya (umur harapan hidup dan pengeluaran riil per kapita) ada di halaman ${'<a href="#/health">Kesehatan</a>'}. ${srcTag('BPS', '2025')}</p></section>`;
}

// --- Regions --------------------------------------------------------------------
export function viewRegions(state) {
  const filtered = sortProvinces(filterProvinces(PROVINCES, state), state.sort, state.dir);
  const rows = filtered.map((p, i) => {
    const pop = p.pop === null ? '—' : p.pop.toLocaleString('id-ID');
    const povCls = p.poverty >= 15 ? 'bad' : p.poverty <= 5 ? 'good' : '';
    const ipmCls = p.ipm >= 80 ? 'good' : p.ipm < 60 ? 'bad' : '';
    return `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td>` +
      `<td class="num">${pop}</td><td class="num ${povCls}">${p.poverty.toLocaleString('id-ID')}%</td>` +
      `<td class="num ${ipmCls}">${p.ipm.toLocaleString('id-ID')}</td></tr>`;
  }).join('');
  const islandOptions = ['<option value="">Semua pulau</option>'].concat(
    ISLANDS.map((is) => `<option value="${is}"${state.island === is ? ' selected' : ''}>${is}</option>`)).join('');
  const sortLabel = { name: 'Nama', pop: 'Penduduk', poverty: 'Kemiskinan', ipm: 'IPM' }[state.sort] || 'Kemiskinan';
  return `
  ${sectionHead('Daerah — Perbandingan 38 Provinsi', 'Regions — 38 provinces compared',
    'Satu tabel untuk membandingkan seluruh provinsi: kemiskinan Maret 2025 dan IPM 2024 (keduanya lengkap 38 provinsi), plus penduduk 2024 untuk 10 provinsi terbesar. Cari, saring per pulau, dan urutkan — tabel diperbarui langsung.',
    'BPS', '2024–2025')}
  <section class="panel controls">
    <label>Cari provinsi <input id="q" type="search" value="${state.q.replace(/"/g, '&quot;')}" placeholder="mis. Papua, Jawa…" autocomplete="off"></label>
    <label>Pulau <select id="island">${islandOptions}</select></label>
    <label>Urutkan <select id="sort">
      <option value="poverty"${state.sort === 'poverty' ? ' selected' : ''}>Kemiskinan</option>
      <option value="ipm"${state.sort === 'ipm' ? ' selected' : ''}>IPM</option>
      <option value="pop"${state.sort === 'pop' ? ' selected' : ''}>Penduduk</option>
      <option value="name"${state.sort === 'name' ? ' selected' : ''}>Nama</option>
    </select></label>
    <label>Arah <select id="dir">
      <option value="desc"${state.dir === 'desc' ? ' selected' : ''}>Tertinggi dulu</option>
      <option value="asc"${state.dir === 'asc' ? ' selected' : ''}>Terendah dulu</option>
    </select></label>
    <button id="reset" type="button">Atur ulang</button>
  </section>
  <p class="resultline"><b>${filtered.length} dari 38 provinsi</b> ditampilkan — diurutkan berdasarkan ${sortLabel} (${state.dir === 'desc' ? 'tertinggi dulu' : 'terendah dulu'})${state.q ? `, cocok dengan “${state.q}”` : ''}${state.island ? `, pulau ${state.island}` : ''}.</p>
  <section class="panel">
    ${table(['#', 'Provinsi', 'Pulau', 'Penduduk 2024 (juta)', 'Kemiskinan Mar 2025', 'IPM 2024'], rows)}
    <p class="note">Penduduk 2024 hanya tersedia untuk 10 provinsi terbesar (ditandai angka); 28 provinsi lain ditandai "—" karena tidak tercantum dalam rilis BPS yang dirujuk — bukan nol. Kemiskinan tertinggi: Papua Pegunungan 30,03%; terendah: Bali 3,72%. IPM tertinggi: DKI Jakarta 84,15; terendah: Papua Pegunungan 54,43. ${srcTag('BPS', '2024–2025')}</p>
  </section>`;
}

// --- Sources --------------------------------------------------------------------
export function viewSources() {
  const rows = SOURCES.map((s) =>
    `<tr><td>${s.no}</td><td>${s.publisher}</td><td><b>${s.title}</b><br><span class="srcdetail">${s.detail}</span></td><td><a href="${s.url}" target="_blank" rel="noopener">${s.url.replace('https://', '')}</a></td></tr>`).join('');
  return `
  ${sectionHead('Sumber Data & Metodologi', 'Data sources & methodology',
    'Setiap angka di situs ini berasal dari rilis resmi di bawah ini. Tautan mengarah ke penerbit; angka dikutip sesuai rilis yang dirujuk, dan revisi rilis berikutnya dapat mengubahnya.')}
  <section class="panel">
    ${table(['#', 'Penerbit', 'Rilis & angka yang dipakai', 'Tautan'], rows)}
  </section>
  <section class="panel"><h3>Catatan metode</h3><ul class="notes">
    ${METHOD_NOTES.map((m) => `<li>${m}</li>`).join('')}
  </ul></section>
  <section class="panel"><h3>Yang tidak ada di situs ini</h3><ul class="notes">
    ${GAPS.map((g) => `<li>${g}</li>`).join('')}
  </ul><p class="note">Situs ini disusun 29 November 2026 dari rilis resmi terbaru yang tersedia pada tanggal tersebut. Bukan situs resmi BPS — untuk data terkini dan unduhan tabel lengkap, kunjungi bps.go.id.</p></section>`;
}
