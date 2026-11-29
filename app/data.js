// Statistik Indonesia — every figure verified against a named source in-session
// (BPS — Statistics Indonesia, and the World Bank WDI). Sources are listed in
// SOURCES at the bottom; each view prints the source and reference period next
// to the figure it shows. Nothing here is estimated except where marked
// "derived" (plain arithmetic on two verified figures).

export const META = {
  country: 'Indonesia',
  countryEn: 'Indonesia',
  updated: '29 November 2026',
  headlineSource: 'BPS — Statistics Indonesia',
};

export const HEADLINE = [
  { id: 'pop', label: 'Penduduk', en: 'Population', value: '284,44 jt', sub: 'pertengahan 2025', change: '+1,01% vs 2024', source: 'BPS', year: '2025' },
  { id: 'gdp', label: 'PDB nominal', en: 'Nominal GDP', value: 'Rp23.821,1 T', sub: 'harga berlaku', change: 'tumbuh 5,11%', source: 'BPS', year: '2025' },
  { id: 'gdppc', label: 'PDB per kapita', en: 'GDP per capita', value: 'Rp83,7 jt', sub: 'US$5.083,4', change: '2024: Rp78,6 jt', source: 'BPS', year: '2025' },
  { id: 'cpi', label: 'Inflasi (y-on-y)', en: 'Inflation', value: '2,72%', sub: 'IHK 109,22 (2022=100)', change: 'Nov 2024: 1,55%', source: 'BPS', year: 'Nov 2025' },
  { id: 'tpt', label: 'Pengangguran (TPT)', en: 'Unemployment', value: '4,85%', sub: '7,46 juta orang', change: 'Agu 2024: 4,91%', source: 'BPS', year: 'Agu 2025' },
  { id: 'pov', label: 'Kemiskinan', en: 'Poverty rate', value: '8,47%', sub: '23,85 juta orang', change: 'Sep 2024: 8,57%', source: 'BPS', year: 'Mar 2025' },
  { id: 'hdi', label: 'IPM', en: 'Human Development Index', value: '75,90', sub: 'kategori Tinggi', change: '+0,88 poin vs 2024', source: 'BPS', year: '2025' },
  { id: 'exp', label: 'Ekspor barang', en: 'Goods exports', value: 'US$264,70 M', sub: 'surplus US$31,04 M', change: '+2,29% vs 2023', source: 'BPS', year: '2024' },
];

// --- Population & demographics ------------------------------------------------
export const POPULATION = {
  mid2025: 284438800,
  mid2025Label: '284,44 juta',
  mid2024: 281600000,
  mid2024Label: '281,6 juta',
  supas2025: '284,67 juta',
  growth2025: '1,01%',
  growth5yr: '1,08% per tahun (2020–2025)',
  java: { value: '158,41 juta', share: '55,65%' },
  worldRank: 'ke-4 terbanyak di dunia',
  wb2024: { total: 283487931, totalLabel: '283,49 juta', growth: '0,81%', urban: '58,8%', age014: '24,6%', age65: '7,3%', density: '148,6/km²', fertility: '2,1' },
  generations: [
    { name: 'Pasca Gen Z', en: 'Post-Gen Z', value: 55.93 },
    { name: 'Gen Z', en: 'Gen Z', value: 70.98 },
    { name: 'Milenial', en: 'Millennial', value: 69.30 },
    { name: 'Gen X', en: 'Gen X', value: 56.08 },
    { name: 'Boomer', en: 'Boomer', value: 29.35 },
    { name: 'Pra-Boomer', en: 'Pre-Boomer', value: 3.04 },
  ],
  // BPS 2024, 10 largest provinces (millions). Full 38-province populations were
  // not published in the release consulted; the regions table marks the rest "—".
  topProvinces: [
    { name: 'Jawa Barat', value: 50.35 },
    { name: 'Jawa Timur', value: 41.92 },
    { name: 'Jawa Tengah', value: 37.89 },
    { name: 'Sumatera Utara', value: 15.59 },
    { name: 'Banten', value: 12.43 },
    { name: 'DKI Jakarta', value: 10.68 },
    { name: 'Sulawesi Selatan', value: 9.46 },
    { name: 'Lampung', value: 9.42 },
    { name: 'Sumatera Selatan', value: 8.84 },
    { name: 'Riau', value: 6.73 },
  ],
};

// --- Economy ------------------------------------------------------------------
export const GDP = {
  years: [2021, 2022, 2023, 2024, 2025],
  nominalRpT: [16976.7, 19588.4, 20892.4, 22139.0, 23821.1],
  growth: [3.70, 5.31, 5.05, 5.03, 5.11],
  perCapitaRpM: [null, null, 75.0, 78.6, 83.7],
  perCapitaUsd: [null, null, 4919.7, 4960.3, 5083.4],
  wb2024: { usdBn: 1396.3, perCapitaUsd: 4925.43, rank: 16 },
  javaShare: '56,84% (triwulan III-2024)',
  sectors2024: [
    { name: 'Industri pengolahan', en: 'Manufacturing', share: 18.98 },
    { name: 'Perdagangan', en: 'Trade', share: 13.07 },
    { name: 'Pertanian, kehutanan, perikanan', en: 'Agriculture, forestry, fishing', share: 12.61 },
    { name: 'Konstruksi', en: 'Construction', share: 10.09 },
    { name: 'Pertambangan dan penggalian', en: 'Mining and quarrying', share: 9.15 },
  ],
  manufacturing2025: 19.07,
};

export const TRADE = {
  years: [2021, 2022, 2023, 2024],
  exports: [231.61, 291.90, 258.82, 264.70],
  imports: [196.27, 237.44, 221.93, 233.66],
  surplus: [35.34, 54.46, 36.89, 31.04],
  detail2024: {
    exportsNonMigas: 248.83, exportsMigas: 15.89,
    importsNonMigas: 197.38, importsMigas: 36.28,
    surplusNonMigas: 51.44, deficitMigas: -20.40,
    monthsSurplus: '56 bulan berturut-turut sejak Mei 2020',
    exportGrowth: '+2,29%', importGrowth: '+5,31%',
    rawMaterialShare: '90,28% impor adalah bahan baku/penolong dan barang modal',
  },
  topCommodities2024: [
    { name: 'Bahan bakar mineral', en: 'Mineral fuels and oils', share: 20.8 },
    { name: 'Lemak & minyak hewani/nabati', en: 'Animal and vegetable fats and oils', share: 11.7 },
    { name: 'Besi dan baja', en: 'Iron and steel', share: 8.6 },
  ],
  wb: { fdi2024: 'US$24,2 miliar', exportsShareGdp: '22,3%', importsShareGdp: '20,4%' },
};

// --- Prices & inflation -------------------------------------------------------
export const INFLATION = {
  latest: { period: 'November 2025', yoy: 2.72, mom: 0.17, ytd: 2.27, cpi: 109.22, base: '2022=100' },
  components: [
    { name: 'Inflasi inti', en: 'Core', value: 2.36 },
    { name: 'Harga bergejolak (volatile food)', en: 'Volatile food', value: 5.48 },
    { name: 'Harga diatur pemerintah', en: 'Administered prices', value: 1.58 },
  ],
  monthly2025: [
    { m: 'Jan', v: 0.76 }, { m: 'Feb', v: -0.09 }, { m: 'Mar', v: 1.03 },
    { m: 'Apr', v: 1.95 }, { m: 'Mei', v: 1.60 }, { m: 'Jun', v: 1.87 },
    { m: 'Jul', v: 2.37 }, { m: 'Agu', v: 2.31 }, { m: 'Sep', v: 2.65 },
    { m: 'Okt', v: 2.86 }, { m: 'Nov', v: 2.72 },
  ],
  annual: [
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
  novCompare: [
    { year: 2023, value: 2.86 },
    { year: 2024, value: 1.55 },
    { year: 2025, value: 2.72 },
  ],
  highestProvince: { name: 'Riau', value: 4.27 },
  biTarget: 'Sasaran Bank Indonesia: 2,5% ± 1 poin persen',
};

// --- Labour -------------------------------------------------------------------
export const LABOUR = {
  latest: {
    period: 'Agustus 2025', tpt: 4.85, unemployedM: 7.46,
    workingAgeM: 218.17, labourForceM: 154, tpak: 70.59,
    employedM: 146.54, formalM: 61.84, formalShare: 42.20,
    underemployment: 7.91,
  },
  tptSeries: [
    { period: 'Agu 2024', value: 4.91 },
    { period: 'Feb 2025', value: 4.76 },
    { period: 'Agu 2025', value: 4.85 },
  ],
  provinces: { highest: { name: 'Papua', value: 6.96 }, lowest: { name: 'Bali', value: 1.49 } },
};

// --- Poverty & welfare --------------------------------------------------------
export const POVERTY = {
  latest: { period: 'Maret 2025', rate: 8.47, peopleM: 23.85, lineRp: 609160 },
  series: [
    { period: 'Mar 2024', rate: 9.03, peopleM: 25.22 },
    { period: 'Sep 2024', rate: 8.57, peopleM: 24.06 },
    { period: 'Mar 2025', rate: 8.47, peopleM: 23.85 },
  ],
  urban: { rate: 6.73, peopleM: 11.27 },
  rural: { rate: 11.03, peopleM: 12.58 },
  extreme: [
    { period: 'Sep 2024', rate: 0.99, peopleM: 2.78 },
    { period: 'Mar 2025', rate: 0.85, peopleM: 2.38 },
  ],
  lineExtremes: { highest: { name: 'Papua Pegunungan', value: 1132178 }, lowest: { name: 'Sulawesi Barat', value: 475488 } },
  byIsland: [
    { name: 'Maluku dan Papua', rate: 18.90 },
    { name: 'Bali dan Nusa Tenggara', rate: 11.93 },
    { name: 'Sulawesi', rate: 8.96 },
    { name: 'Sumatera', rate: 8.22 },
    { name: 'Jawa', rate: 7.99 },
    { name: 'Kalimantan', rate: 5.15 },
  ],
  extremes: { highest: { name: 'Papua Pegunungan', rate: 30.03 }, lowest: { name: 'Bali', rate: 3.72 } },
};

export const GINI = {
  series: [
    { period: 'Mar 2015', value: 0.408 },
    { period: 'Sep 2024', value: 0.381 },
    { period: 'Mar 2025', value: 0.375 },
    { period: 'Sep 2025', value: 0.363 },
  ],
  latest: { period: 'September 2025', value: 0.363, urban: 0.383, rural: 0.295, bottom40Share: 19.28 },
  mar2025: { value: 0.375, urban: 0.395, rural: 0.299 },
};

// --- Health & education (HDI) ---------------------------------------------------
export const HDI = {
  series: [
    { year: 2020, value: 72.81 },
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 },
  ],
  category: 'Tinggi (70–80)',
  components: [
    { name: 'Umur harapan hidup saat lahir', en: 'Life expectancy at birth', unit: 'tahun', v2020: 73.37, v2024: 74.15, v2025: 74.47 },
    { name: 'Harapan lama sekolah', en: 'Expected years of schooling', unit: 'tahun', v2020: 12.98, v2024: 13.21, v2025: 13.30 },
    { name: 'Rata-rata lama sekolah', en: 'Mean years of schooling', unit: 'tahun', v2020: 8.48, v2024: 8.85, v2025: 9.07 },
    { name: 'Pengeluaran riil per kapita (disesuaikan)', en: 'Adjusted real expenditure per capita', unit: 'Rp/tahun', v2020: null, v2024: 12340000, v2025: 12802000 },
  ],
  veryHigh: ['DKI Jakarta (84,15)', 'DI Yogyakarta (81,62)'],
};

// --- Provinces: poverty Mar 2025 (BPS BRS No. 63/07/Th. XXVIII) and
// HDI/IPM 2024 (BPS, 38 provinces). Population 2024 only for the 10 largest
// (BPS release consulted); the rest are null and shown as "—".
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', pop: null, poverty: 12.33, ipm: 75.36 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59, poverty: 7.36, ipm: 75.76 },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: null, poverty: 5.35, ipm: 76.43 },
  { name: 'Riau', island: 'Sumatera', pop: 6.73, poverty: 6.16, ipm: 75.67 },
  { name: 'Jambi', island: 'Sumatera', pop: null, poverty: 7.19, ipm: 74.36 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8.84, poverty: 10.15, ipm: 73.84 },
  { name: 'Bengkulu', island: 'Sumatera', pop: null, poverty: 12.08, ipm: 74.91 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.42, poverty: 10.00, ipm: 73.13 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: null, poverty: 5.00, ipm: 74.55 },
  { name: 'Kepulauan Riau', island: 'Sumatera', pop: null, poverty: 4.44, ipm: 79.89 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.68, poverty: 4.28, ipm: 84.15 },
  { name: 'Jawa Barat', island: 'Jawa', pop: 50.35, poverty: 7.02, ipm: 74.92 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37.89, poverty: 9.48, ipm: 73.87 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: null, poverty: 10.23, ipm: 81.62 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.92, poverty: 9.50, ipm: 75.35 },
  { name: 'Banten', island: 'Jawa', pop: 12.43, poverty: 5.63, ipm: 76.35 },
  { name: 'Bali', island: 'Bali dan Nusa Tenggara', pop: null, poverty: 3.72, ipm: 78.63 },
  { name: 'Nusa Tenggara Barat', island: 'Bali dan Nusa Tenggara', pop: null, poverty: 11.78, ipm: 73.10 },
  { name: 'Nusa Tenggara Timur', island: 'Bali dan Nusa Tenggara', pop: null, poverty: 18.60, ipm: 69.14 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: null, poverty: 6.16, ipm: 71.19 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: null, poverty: 5.19, ipm: 74.28 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: null, poverty: 3.84, ipm: 75.19 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: null, poverty: 5.17, ipm: 78.79 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: null, poverty: 5.54, ipm: 73.41 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: null, poverty: 6.71, ipm: 75.68 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: null, poverty: 10.92, ipm: 72.24 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: null, poverty: 7.60, ipm: 75.18 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: null, poverty: 10.54, ipm: 73.62 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: null, poverty: 13.24, ipm: 72.01 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: null, poverty: 10.41, ipm: 70.46 },
  { name: 'Maluku', island: 'Maluku dan Papua', pop: null, poverty: 15.38, ipm: 73.40 },
  { name: 'Maluku Utara', island: 'Maluku dan Papua', pop: null, poverty: 5.81, ipm: 71.84 },
  { name: 'Papua Barat', island: 'Maluku dan Papua', pop: null, poverty: 20.66, ipm: 67.69 },
  { name: 'Papua Barat Daya', island: 'Maluku dan Papua', pop: null, poverty: 17.95, ipm: 69.65 },
  { name: 'Papua Selatan', island: 'Maluku dan Papua', pop: null, poverty: 19.71, ipm: 68.86 },
  { name: 'Papua', island: 'Maluku dan Papua', pop: null, poverty: 19.16, ipm: 73.83 },
  { name: 'Papua Tengah', island: 'Maluku dan Papua', pop: null, poverty: 28.90, ipm: 60.25 },
  { name: 'Papua Pegunungan', island: 'Maluku dan Papua', pop: null, poverty: 30.03, ipm: 54.43 },
];

export const ISLANDS = ['Sumatera', 'Jawa', 'Bali dan Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku dan Papua'];

// --- Sources --------------------------------------------------------------------
export const SOURCES = [
  { no: 1, publisher: 'BPS', title: 'Proyeksi Penduduk Pertengahan Tahun', detail: 'Penduduk pertengahan 2025: 284.438.800 jiwa (+1,01% vs 2024); pertengahan 2024: 281,6 juta.', url: 'https://www.bps.go.id' },
  { no: 2, publisher: 'BPS', title: 'Survei Penduduk Antar Sensus (SUPAS) 2025', detail: 'Penduduk 284,67 juta; Pulau Jawa 158,41 juta (55,65%); komposisi generasi; laju tumbuh 1,08%/tahun (2020–2025).', url: 'https://www.bps.go.id' },
  { no: 3, publisher: 'BPS', title: 'Pertumbuhan Ekonomi Indonesia 2025 (BRS, 5 Feb 2026)', detail: 'PDB 2025 Rp23.821,1 triliun, tumbuh 5,11%; PDB per kapita Rp83,7 juta / US$5.083,4. PDB 2024 Rp22.139,0 triliun, tumbuh 5,03%; per kapita Rp78,6 juta / US$4.960,3. Seri 2021–2023: Rp16.976,7 T / Rp19.588,4 T / Rp20.892,4 T; tumbuh 3,70% / 5,31% / 5,05%.', url: 'https://www.bps.go.id' },
  { no: 4, publisher: 'BPS', title: 'Struktur PDB menurut lapangan usaha 2024', detail: 'Industri pengolahan 18,98%; perdagangan 13,07%; pertanian, kehutanan, perikanan 12,61%; konstruksi 10,09%; pertambangan 9,15%. Industri pengolahan 2025: 19,07%. Pulau Jawa 56,84% PDB (triwulan III-2024).', url: 'https://www.bps.go.id' },
  { no: 5, publisher: 'BPS', title: 'Perkembangan Indeks Harga Konsumen, BRS No. 105/12/Th. XXVIII (1 Des 2025)', detail: 'Inflasi November 2025 y-on-y 2,72%; IHK 109,22 (2022=100); m-to-m 0,17%; y-to-d 2,27%; inti 2,36%; harga bergejolak 5,48%; harga diatur 1,58%; provinsi tertinggi Riau 4,27%. Tahunan 2023: 2,61%; 2024: 1,57%.', url: 'https://www.bps.go.id' },
  { no: 6, publisher: 'BPS', title: 'Keadaan Angkatan Kerja di Indonesia, Agustus 2025 (BRS, 5 Nov 2025)', detail: 'TPT 4,85% (7,46 juta menganggur); penduduk usia kerja 218,17 juta; angkatan kerja 154 juta; TPAK 70,59%; bekerja 146,54 juta; formal 61,84 juta (42,20%); setengah penganggur 7,91%. TPT tertinggi Papua 6,96%; terendah Bali 1,49%.', url: 'https://www.bps.go.id' },
  { no: 7, publisher: 'BPS', title: 'Profil Kemiskinan di Indonesia, Maret 2025 — BRS No. 63/07/Th. XXVIII (25 Jul 2025)', detail: 'Kemiskinan 8,47% (23,85 juta orang); Sep 2024 8,57% (24,06 juta); Mar 2024 9,03% (25,22 juta). Perkotaan 6,73% (11,27 juta); perdesaan 11,03% (12,58 juta). Kemiskinan ekstrem 0,85% (2,38 juta). Garis kemiskinan Rp609.160/kapita/bulan; tertinggi Papua Pegunungan Rp1.132.178; terendah Sulawesi Barat Rp475.488. Kemiskinan menurut provinsi (38 provinsi) dan pulau.', url: 'https://www.bps.go.id/id/pressrelease/2025/07/25/2518/profil-kemiskinan.html' },
  { no: 8, publisher: 'BPS', title: 'Gini Ratio — Maret 2025 (25 Jul 2025) dan September 2025 (5 Feb 2026)', detail: 'Gini Mar 2025 0,375 (perkotaan 0,395; perdesaan 0,299); Sep 2025 0,363 (perkotaan 0,383; perdesaan 0,295; 40% terbawah menikmati 19,28% pengeluaran); Sep 2024 0,381; Mar 2015 0,408.', url: 'https://www.bps.go.id' },
  { no: 9, publisher: 'BPS', title: 'Indeks Pembangunan Manusia (IPM) 2025 (BRS, 5 Nov 2025) dan 2024 (BRS, 15 Nov 2024)', detail: 'IPM 2025: 75,90 (+0,88 poin); komponen 2025: UHH 74,47 tahun, HLS 13,30 tahun, RLS 9,07 tahun, pengeluaran riil per kapita Rp12.802.000. IPM 2024: 75,02; UHH 74,15; HLS 13,21; RLS 8,85; pengeluaran Rp12.340.000. Seri: 2020 72,81; 2022 73,77; 2023 74,39. IPM provinsi 2024 (38 provinsi).', url: 'https://www.bps.go.id/id/pressrelease/2024/11/15/2296/indeks-pembangunan-manusia--ipm--indonesia-tahun-2024-mencapai-75-02' },
  { no: 10, publisher: 'BPS', title: 'Jumlah Penduduk menurut Provinsi 2024', detail: '10 provinsi terbesar: Jawa Barat 50,35 juta; Jawa Timur 41,92 juta; Jawa Tengah 37,89 juta; Sumatera Utara 15,59 juta; Banten 12,43 juta; DKI Jakarta 10,68 juta; Sulawesi Selatan 9,46 juta; Lampung 9,42 juta; Sumatera Selatan 8,84 juta; Riau 6,73 juta.', url: 'https://www.bps.go.id' },
  { no: 11, publisher: 'BPS / Kementerian Keuangan', title: 'Perkembangan Ekspor dan Impor 2024 (BRS, 15 Jan 2025)', detail: 'Ekspor 2024 US$264,70 miliar (+2,29%): nonmigas US$248,83 M, migas US$15,89 M. Impor US$233,66 miliar (+5,31%): nonmigas US$197,38 M, migas US$36,28 M. Surplus US$31,04 miliar (nonmigas +US$51,44 M; migas −US$20,40 M); surplus 56 bulan berturut-turut sejak Mei 2020.', url: 'https://fiskal.kemenkeu.go.id/publikasi/siaran-pers-detil/603' },
  { no: 12, publisher: 'World Bank', title: 'World Development Indicators — Indonesia, 2024', detail: 'Populasi 283.487.931 (tumbuh 0,81%); PDB (current US$) US$1.396,3 miliar — ekonomi terbesar ke-16 dunia; PDB per kapita US$4.925,43; penduduk perkotaan 58,8%; usia 0–14: 24,6%; 65+: 7,3%; kepadatan 148,6/km² (2023); fertilitas 2,1 (2023); FDI US$24,2 miliar; ekspor barang & jasa 22,3% PDB; impor 20,4% PDB.', url: 'https://data.worldbank.org/country/indonesia' },
  { no: 13, publisher: 'Bank Indonesia', title: 'Sasaran inflasi', detail: 'Sasaran inflasi 2,5% ± 1 poin persen.', url: 'https://www.bi.go.id' },
];

export const METHOD_NOTES = [
  'Kemiskinan dihitung BPS dari Survei Sosial Ekonomi Nasional (Susenas) Maret 2025: 345 ribu rumah tangga di 38 provinsi dan 514 kabupaten/kota. Garis kemiskinan adalah rupiah minimum per kapita per bulan untuk memenuhi kebutuhan makanan dan bukan makanan.',
  'TPT (Tingkat Pengangguran Terbuka) dihitung dari Survei Angkatan Kerja Nasional (Sakernas): penganggur dibagi angkatan kerja. Pekerja formal adalah mereka yang berstatus berusaha dibantu buruh tetap, buruh/karyawan/pegawai, dan pekerja bebas di sektor formal menurut klasifikasi BPS.',
  'IPM adalah indeks komposit tiga dimensi: umur panjang dan hidup sehat (umur harapan hidup), pengetahuan (harapan lama sekolah dan rata-rata lama sekolah), dan standar hidup layak (pengeluaran riil per kapita yang disesuaikan). Kategori: sangat tinggi ≥80; tinggi 70–<80; sedang 60–<70; rendah <60.',
  'IHK memakai tahun dasar 2022=100. Inflasi y-on-y membandingkan IHK bulan berjalan dengan bulan yang sama tahun sebelumnya.',
  'PDB memakai harga berlaku (nominal) dan harga konstan 2010 untuk laju pertumbuhan. Angka World Bank memakai dolar AS berlaku dan dapat berbeda dari angka BPS karena perbedaan kurs dan revisi.',
  'Angka 2025 yang tercantum adalah rilis resmi terbaru yang tersedia saat situs ini disusun (29 November 2026). Rilis BPS berikutnya dapat merevisi angka-angka ini; periksa bps.go.id untuk pemutakhiran.',
];

export const GAPS = [
  'Penduduk menurut provinsi 2024 hanya ditampilkan untuk 10 provinsi terbesar, sesuai rilis BPS yang dirujuk; 28 provinsi lain ditandai "—" dan tidak diisi dengan perkiraan.',
  'Angka harapan hidup versi WHO (71,3 tahun, 2024) berbeda dari versi BPS (74,47 tahun, 2025) karena perbedaan metode dan tahun acuan; situs ini memakai angka BPS sebagai sumber nasional.',
  'Tidak ada data tingkat kabupaten/kota di situs ini — cakupan terendah adalah provinsi.',
];
