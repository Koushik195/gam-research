// Quarterly Movement: YoY growth of revenue, operating profit (EBITDA) and PAT for every published company in
// the current BSE-500 list (data/universe.json),
// quarter by quarter (latest first), plus the operating margin. Layout follows GAM Research's
// "Claude AI Tool.xlsx" template (companies down, quarters across, FY header over its quarters,
// red-yellow-green colour scale per company row).
//   node tools/quarterly-movement.js
// Reads data/models/<SYM>.json (the engine's quarterly table: the exact figures the reports use, frozen at
// the house as-of date, so the latest quarter is Q1FY27) and writes:
//   public/quarterly-movement.json   data for the page at /static/quarterly.html
//   public/quarterly-movement.xlsx   the same tables as an Excel workbook in the template layout
//   public/universe-tags.json        sector and size of every BSE-500 company, for the home page's filters
// Re-run it after publishing new reports.
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const PUB = path.join(ROOT, 'public');
const NQ = 8;                                       // YoY columns: 12 quarters on file give 8 YoY points
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };

// NSE sector (the Nifty 500 "industry" label): from Screener's sector path, else from the work-split
// queue headings (built from the Nifty 500 list), else Screener's own sector.
const NSE = ['Automobile and Auto Components', 'Capital Goods', 'Chemicals', 'Construction', 'Construction Materials',
  'Consumer Durables', 'Consumer Services', 'Diversified', 'Fast Moving Consumer Goods', 'Financial Services',
  'Forest Materials', 'Healthcare', 'Information Technology', 'Media, Entertainment & Publication', 'Metals & Mining',
  'Oil, Gas & Consumable Fuels', 'Power', 'Realty', 'Services', 'Telecommunication', 'Textiles', 'Utilities'];
function workSplitSectors() {
  const out = {};
  let cur = null;
  const txt = fs.readFileSync(path.join(ROOT, 'tools', 'WORK-SPLIT.md'), 'utf8');
  for (const l of txt.split(/\r?\n/)) {
    const h = l.match(/^### (.+?)\s*\(\d+\)/);
    if (h) { cur = h[1].replace('Oil Gas', 'Oil, Gas').replace('Media Entertainment', 'Media, Entertainment'); if (!NSE.includes(cur)) cur = null; continue; }
    if (/^## /.test(l)) cur = null;
    if (cur && /^- [AB]\d+ ·/.test(l)) for (const s of l.split(' · ').slice(2).join(' ').match(/\b[A-Z0-9&-]{2,}\b/g) || []) out[s] ??= cur;
  }
  return out;
}

// NSE industry -> NSE sector, for companies outside the Nifty 500 headings (Screener's sector path now
// leads with index names; the NSE industry sits further down the raw list).
const IND = {
  'Automobiles': 'Automobile and Auto Components', 'Auto Components': 'Automobile and Auto Components',
  'Aerospace & Defense': 'Capital Goods', 'Agricultural, Commercial & Construction Vehicles': 'Capital Goods',
  'Electrical Equipment': 'Capital Goods', 'Industrial Manufacturing': 'Capital Goods', 'Industrial Products': 'Capital Goods',
  'Chemicals & Petrochemicals': 'Chemicals', 'Fertilizers & Agrochemicals': 'Chemicals', 'Construction': 'Construction',
  'Cement & Cement Products': 'Construction Materials', 'Other Construction Materials': 'Construction Materials',
  'Consumer Durables': 'Consumer Durables', 'Leisure Services': 'Consumer Services', 'Other Consumer Services': 'Consumer Services',
  'Retailing': 'Consumer Services', 'Diversified': 'Diversified',
  'Agricultural Food & other Products': 'Fast Moving Consumer Goods', 'Beverages': 'Fast Moving Consumer Goods',
  'Cigarettes & Tobacco Products': 'Fast Moving Consumer Goods', 'Diversified FMCG': 'Fast Moving Consumer Goods',
  'Food Products': 'Fast Moving Consumer Goods', 'Household Products': 'Fast Moving Consumer Goods', 'Personal Products': 'Fast Moving Consumer Goods',
  'Banks': 'Financial Services', 'Capital Markets': 'Financial Services', 'Finance': 'Financial Services',
  'Financial Technology (Fintech)': 'Financial Services', 'Insurance': 'Financial Services',
  'Paper, Forest & Jute Products': 'Forest Materials', 'Healthcare Equipment & Supplies': 'Healthcare',
  'Healthcare Services': 'Healthcare', 'Pharmaceuticals & Biotechnology': 'Healthcare',
  'IT - Hardware': 'Information Technology', 'IT - Services': 'Information Technology', 'IT - Software': 'Information Technology',
  'Entertainment': 'Media, Entertainment & Publication', 'Media': 'Media, Entertainment & Publication',
  'Printing & Publication': 'Media, Entertainment & Publication', 'Ferrous Metals': 'Metals & Mining',
  'Metals & Minerals Trading': 'Metals & Mining', 'Minerals & Mining': 'Metals & Mining', 'Diversified Metals': 'Metals & Mining', 'Non - Ferrous Metals': 'Metals & Mining',
  'Gas': 'Oil, Gas & Consumable Fuels', 'Oil': 'Oil, Gas & Consumable Fuels', 'Petroleum Products': 'Oil, Gas & Consumable Fuels',
  'Consumable Fuels': 'Oil, Gas & Consumable Fuels', 'Power': 'Power', 'Realty': 'Realty',
  'Commercial Services & Supplies': 'Services', 'Transport Infrastructure': 'Services', 'Transport Services': 'Services',
  'Telecom - Equipment & Accessories': 'Telecommunication', 'Telecom - Services': 'Telecommunication',
  'Textiles & Apparels': 'Textiles', 'Other Utilities': 'Utilities',
};
function industrySector(sym) {
  const sp = (readJson(path.join(DATA, 'raw', sym, 'screener.json'))?.sectorPath || []).map(x => x?.name || x);
  return sp.find(x => NSE.includes(x)) || IND[sp.find(x => IND[x])] || null;
}

// Quarter columns, latest first: month key "2026-06" -> { label "Q1FY27", fy "FY27", q "Q1" }.
const ym = (y, m) => `${y}-${String(m).padStart(2, '0')}`;
function quarterInfo(key) {
  const [y, m] = key.split('-').map(Number);
  const q = { 6: 1, 9: 2, 12: 3, 3: 4 }[m];
  const fy = (m >= 4 ? y + 1 : y) % 100;
  return { key, q: `Q${q}`, fy: `FY${fy}`, label: `Q${q}FY${fy}` };
}
const back = (key, months) => { const [y, m] = key.split('-').map(Number); const t = y * 12 + (m - 1) - months; return ym(Math.floor(t / 12), (t % 12) + 1); };

// Growth with loss handling: a YoY % only when the year-ago figure is positive.
// Codes: LP loss to profit, PL profit to loss, LL loss in both quarters.
function growth(cur, prev) {
  if (cur == null || prev == null || !isFinite(cur) || !isFinite(prev)) return null;
  if (prev > 0) return cur < 0 ? 'PL' : Math.round((cur / prev - 1) * 1000) / 10;
  if (prev === 0) return cur > 0 ? 'LP' : null;
  return cur > 0 ? 'LP' : 'LL';
}

// Sector (macro) figures: aggregate YoY growth = sum over the companies that report both quarters of this
// quarter's figure vs the same companies' figure a year earlier (how brokers report sector growth, so the big
// companies weigh most); aggregate margin = summed operating profit / summed revenue.
const num = v => typeof v === 'number' && isFinite(v);
function aggregate(list, quarters) {
  const g = k => quarters.map(c => {
    const p = list.filter(r => num(r.at[c.key]?.[k]) && num(r.at[back(c.key, 12)]?.[k]));
    return p.length ? growth(p.reduce((a, r) => a + r.at[c.key][k], 0), p.reduce((a, r) => a + r.at[back(c.key, 12)][k], 0)) : null;
  });
  const opm = quarters.map(c => {
    const p = list.filter(r => num(r.at[c.key]?.sales) && num(r.at[c.key]?.ebitda));
    const s = p.reduce((a, r) => a + r.at[c.key].sales, 0);
    return s > 0 ? Math.round(p.reduce((a, r) => a + r.at[c.key].ebitda, 0) / s * 1000) / 10 : null;
  });
  const cnt = quarters.map(c => list.filter(r => num(r.at[c.key]?.sales) && num(r.at[back(c.key, 12)]?.sales)).length);
  return { n: list.length, cnt, mcap: list.reduce((a, r) => a + (r.mcap || 0), 0), rev: g('sales'), ebitda: g('ebitda'), pat: g('pat'), opm };
}

// Sector of any company: the published model's sector path first, then the work-split headings, then Screener's.
function sectorOf(sym, WS = workSplitSectors(), M = readJson(path.join(DATA, 'models', `${sym}.json`))) {
  const sp = (M?.meta?.sectorPath || []).map(x => x?.name || x);
  return sp.find(x => NSE.includes(x)) || WS[sym] || industrySector(sym) || 'Other';
}

// Home-page filter tags: NSE sector and size for every company in the BSE-500 list. Size is the rank by market
// cap in the whole list (SEBI's split by rank: 1-100 large, 101-250 mid, 251 on small), ranked before any include
// filter so the website's subset keeps the full-list ranks.
// Ranks use today's market cap (latest close x shares, the same live figures the home page shows), so companies
// added to the list after the 23-Oct snapshot, which carry no snapshot market cap, rank on the same basis.
function universeTags(opts = {}) {
  const U = require('../src/live-market.js').applyUniverse(readJson(path.join(DATA, 'universe.json')));
  const WS = workSplitSectors();
  const inc = opts.include ? new Set(opts.include) : null;
  const mc = c => c['Mar Cap Rs.Cr.'] ?? -1;
  const tags = {};
  [...U.companies].sort((a, b) => mc(b) - mc(a)).forEach((c, i) => {
    if (inc && !inc.has(c.symbol)) return;
    tags[c.symbol] = { sector: sectorOf(c.symbol, WS), size: i < 100 ? 'Large' : i < 250 ? 'Mid' : 'Small', rank: i + 1 };
  });
  return { built: new Date().toISOString(), mcapAsOf: U.prices?.date || U.fetchedAt, sizeRule: 'Market-cap rank in the BSE-500 list: 1-100 large, 101-250 mid, 251 on small', tags };
}

// opts.include: only these symbols (the website export passes the companies it publishes). Without it, the
// companies in the current BSE-500 list (data/universe.json), so stocks that left the index drop off the page.
function build(opts = {}) {
  const WS = workSplitSectors();
  const inc = new Set(opts.include || readJson(path.join(DATA, 'universe.json')).companies.map(c => c.symbol));
  const syms = fs.readdirSync(path.join(DATA, 'raw')).filter(s => (!inc || inc.has(s)) && readJson(path.join(DATA, 'raw', s, 'research', 'history.json'))?.events?.length);
  const latestCounts = {};
  const rows = [];
  for (const sym of syms) {
    const M = readJson(path.join(DATA, 'models', `${sym}.json`));
    const Q = M?.quarterly;
    if (!Q?.periods?.length) continue;
    const at = {};
    Q.periods.forEach((p, i) => {
      const [mn, y] = p.split(' ');
      at[ym(+y, MON[mn])] = { sales: Q.sales?.[i], ebitda: Q.ebitda?.[i], pat: Q.pat?.[i] };
    });
    const last = Object.keys(at).sort().at(-1);
    latestCounts[last] = (latestCounts[last] || 0) + 1;
    rows.push({ sym, name: M.meta?.name || sym, at,
      sector: sectorOf(sym, WS, M),
      rating: M.coverage?.rating || null, mcap: M.meta?.marketCap ?? null });
  }
  // The latest quarter most companies have (the reports' basis quarter).
  const latest = Object.entries(latestCounts).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1))[0][0];
  const quarters = Array.from({ length: NQ }, (_, i) => quarterInfo(back(latest, 3 * i)));
  const companies = rows.map(r => {
    const g = k => quarters.map(c => growth(r.at[c.key]?.[k], r.at[back(c.key, 12)]?.[k]));
    const opm = quarters.map(c => { const v = r.at[c.key]; return v && v.sales > 0 && v.ebitda != null ? Math.round(v.ebitda / v.sales * 1000) / 10 : null; });
    return { sym: r.sym, name: r.name, sector: r.sector, rating: r.rating, mcap: r.mcap, rev: g('sales'), ebitda: g('ebitda'), pat: g('pat'), opm };
  }).sort((a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name));
  const sectors = [...new Set(rows.map(r => r.sector))].sort()
    .map(s => ({ sector: s, ...aggregate(rows.filter(r => r.sector === s), quarters) }));
  return {
    built: new Date().toISOString(), asOf: '2026-09-30', latest: quarterInfo(latest).label,
    behind: rows.filter(r => !r.at[latest]).map(r => r.sym),
    quarters,
    metrics: [
      { id: 'rev', title: 'Revenue growth', sheet: 'Quarterly Revenue Momentum', kind: 'growth' },
      { id: 'ebitda', title: 'Operating profit growth', sheet: 'Quarterly Operating Profits', kind: 'growth' },
      { id: 'pat', title: 'PAT growth', sheet: 'Quarterly PAT Growth', kind: 'growth' },
      { id: 'opm', title: 'Operating margin', sheet: 'Quarterly Profit Margin', kind: 'level' },
    ],
    all: aggregate(rows, quarters),
    sectors,
    companies,
  };
}

module.exports = { build, growth, quarterInfo, writeXlsx, universeTags };

// Excel in the template layout: row 1 the FY over its quarters (merged), row 2 S.No | Companies | Sector |
// quarters (latest first); one row per company; % format; red-yellow-green colour scale on each row.
const CODE = { LP: 'L→P', PL: 'P→L', LL: 'L→L' };
const bold = { bold: true, size: 11, name: 'Calibri' };
// Row r: FY over its quarters (merged); row r+1: the quarters. Quarter columns start at c0.
function quarterHeader(ws, D, r, c0) {
  D.quarters.forEach((q, i) => { const c = ws.getCell(r + 1, c0 + i); c.value = q.q; c.font = bold; c.alignment = { horizontal: 'center' }; });
  let i = 0;
  while (i < D.quarters.length) {
    let j = i;
    while (j + 1 < D.quarters.length && D.quarters[j + 1].fy === D.quarters[i].fy) j++;
    if (j > i) ws.mergeCells(r, c0 + i, r, c0 + j);
    const c = ws.getCell(r, c0 + i);
    c.value = D.quarters[i].fy; c.font = bold; c.alignment = { horizontal: 'center' };
    i = j + 1;
  }
}
function valueRow(ws, D, row, c0, vals) {
  vals.forEach((v, k) => {
    const c = ws.getCell(row, c0 + k);
    if (typeof v === 'number') { c.value = v / 100; c.numFmt = '0%'; }
    else if (v) { c.value = CODE[v] || v; c.alignment = { horizontal: 'center' }; c.font = { color: { argb: 'FF6B7280' } }; }
  });
  const ref = `${ws.getColumn(c0).letter}${row}:${ws.getColumn(c0 + D.quarters.length - 1).letter}${row}`;
  ws.addConditionalFormatting({ ref, rules: [{ type: 'colorScale', priority: 1,
    cfvo: [{ type: 'min' }, { type: 'percentile', value: 50 }, { type: 'max' }],
    color: [{ argb: 'FFF8696B' }, { argb: 'FFFFEB84' }, { argb: 'FF63BE7B' }] }] });
}
// Macro first: one block per metric, sectors down (all companies on top), quarters across.
function sectorSheet(wb, D) {
  const ws = wb.addWorksheet('Sector Summary', { views: [{ state: 'frozen', xSplit: 3 }] });
  ws.getColumn(1).width = 6; ws.getColumn(2).width = 36; ws.getColumn(3).width = 11;
  const c0 = 4;
  D.quarters.forEach((_, i) => { ws.getColumn(c0 + i).width = 9; });
  let r = 1;
  for (const m of D.metrics) {
    const t = ws.getCell(r, 1);
    t.value = `${m.title}${m.kind === 'growth' ? ' (YoY, aggregate: sum of companies vs the same companies a year earlier)' : ' (aggregate: summed operating profit / summed revenue)'}`;
    t.font = { bold: true, size: 12, color: { argb: 'FF1F3A5F' } };
    quarterHeader(ws, D, r + 1, c0);
    ['S.No', 'Sector', 'Companies'].forEach((x, k) => { ws.getCell(r + 2, k + 1).value = x; ws.getCell(r + 2, k + 1).font = bold; });
    let row = r + 3;
    ws.getCell(row, 2).value = 'All companies'; ws.getCell(row, 2).font = bold; ws.getCell(row, 3).value = D.all.n;
    valueRow(ws, D, row, c0, D.all[m.id]);
    D.sectors.forEach((s, k) => {
      row++;
      ws.getCell(row, 1).value = k + 1; ws.getCell(row, 2).value = s.sector; ws.getCell(row, 3).value = s.n;
      valueRow(ws, D, row, c0, s[m.id]);
    });
    r = row + 3;
  }
}
async function writeXlsx(D, file) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'GAM Research';
  if (D.sectors) sectorSheet(wb, D);
  for (const m of D.metrics) {
    const ws = wb.addWorksheet(m.sheet, { views: [{ state: 'frozen', xSplit: 3, ySplit: 2 }] });
    ws.getColumn(1).width = 6; ws.getColumn(2).width = 34; ws.getColumn(3).width = 30;
    const c0 = 4;
    D.quarters.forEach((_, i) => { ws.getColumn(c0 + i).width = 9; });
    quarterHeader(ws, D, 1, c0);
    ['S.No', 'Companies', 'Sector'].forEach((t, k) => { ws.getCell(2, k + 1).value = t; ws.getCell(2, k + 1).font = bold; });
    D.companies.forEach((co, r) => {
      const row = r + 3;
      ws.getCell(row, 1).value = r + 1;
      ws.getCell(row, 2).value = co.name;
      ws.getCell(row, 3).value = co.sector;
      valueRow(ws, D, row, c0, co[m.id]);
    });
  }
  const n = wb.addWorksheet('Notes');
  n.getColumn(1).width = 120;
  [
    'GAM Research · Quarterly Movement',
    `Basis: the quarterly results in each published report (as of ${D.asOf}); latest quarter ${D.latest}. Consolidated where the report is consolidated.`,
    'Growth is year on year: each quarter against the same quarter a year earlier. Revenue = Screener "Sales" (lenders: total revenue).',
    'Operating profit = Screener "Operating Profit" (EBITDA before other income; lenders: financing profit). PAT = reported net profit, including exceptional items.',
    'Operating margin = operating profit / revenue.',
    'Sector Summary (macro view): a sector\'s growth is the sum of its companies\' figure this quarter vs the same companies\' sum a year earlier (only companies that report both quarters), so larger companies weigh more. Sector margin = summed operating profit / summed revenue.',
    'L→P: loss a year ago, profit now. P→L: profit a year ago, loss now. L→L: loss in both. No % is shown when the year-ago figure is a loss.',
    'Colours: red (lowest) to yellow (middle) to green (highest) within each company row, as in the template.',
    `Built ${D.built.slice(0, 10)} from tools/quarterly-movement.js.`,
  ].forEach((t, k) => { n.getCell(k + 1, 1).value = t; if (!k) n.getCell(1, 1).font = { bold: true, size: 13 }; });
  await wb.xlsx.writeFile(file);
}

if (require.main === module) {
  (async () => {
    const D = build();
    fs.writeFileSync(path.join(PUB, 'quarterly-movement.json'), JSON.stringify(D));
    await writeXlsx(D, path.join(PUB, 'quarterly-movement.xlsx'));
    const T = universeTags();
    fs.writeFileSync(path.join(PUB, 'universe-tags.json'), JSON.stringify(T));
    console.log(`Home-page filter tags: ${Object.keys(T.tags).length} companies`);
    console.log(`Quarterly Movement: ${D.companies.length} companies, ${D.quarters[D.quarters.length - 1].label} to ${D.latest}` +
      (D.behind.length ? `; latest quarter missing for ${D.behind.join(', ')}` : ''));
  })().catch(e => { console.error(e); process.exit(1); });
}
