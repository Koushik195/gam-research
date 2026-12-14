// Quarterly Movement: YoY growth of revenue, operating profit (EBITDA) and PAT for every published company,
// quarter by quarter (latest first), plus the operating margin. Layout follows GAM Research's
// "Claude AI Tool.xlsx" template (companies down, quarters across, FY header over its quarters,
// red-yellow-green colour scale per company row).
//   node tools/quarterly-movement.js
// Reads data/models/<SYM>.json (the engine's quarterly table: the exact figures the reports use, frozen at
// the house as-of date, so the latest quarter is Q1FY27) and writes:
//   public/quarterly-movement.json   data for the page at /static/quarterly.html
//   public/quarterly-movement.xlsx   the same tables as an Excel workbook in the template layout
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

function build() {
  const WS = workSplitSectors();
  const syms = fs.readdirSync(path.join(DATA, 'raw')).filter(s => readJson(path.join(DATA, 'raw', s, 'research', 'history.json'))?.events?.length);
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
    const sp = (M.meta?.sectorPath || []).map(x => x?.name || x);
    rows.push({ sym, name: M.meta?.name || sym, at,
      sector: sp.find(x => NSE.includes(x)) || WS[sym] || sp.at(-1) || 'Other',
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
    companies,
  };
}

module.exports = { build, growth, quarterInfo, writeXlsx };

// Excel in the template layout: row 1 the FY over its quarters (merged), row 2 S.No | Companies | Sector |
// quarters (latest first); one row per company; % format; red-yellow-green colour scale on each row.
const CODE = { LP: 'L→P', PL: 'P→L', LL: 'L→L' };
async function writeXlsx(D, file) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'GAM Research';
  const bold = { bold: true, size: 11, name: 'Calibri' };
  for (const m of D.metrics) {
    const ws = wb.addWorksheet(m.sheet, { views: [{ state: 'frozen', xSplit: 3, ySplit: 2 }] });
    ws.getColumn(1).width = 6; ws.getColumn(2).width = 34; ws.getColumn(3).width = 30;
    const c0 = 4;
    D.quarters.forEach((q, i) => {
      ws.getColumn(c0 + i).width = 9;
      ws.getCell(2, c0 + i).value = q.q;
      ws.getCell(2, c0 + i).font = bold; ws.getCell(2, c0 + i).alignment = { horizontal: 'center' };
    });
    // FY header over its quarters
    let i = 0;
    while (i < D.quarters.length) {
      let j = i;
      while (j + 1 < D.quarters.length && D.quarters[j + 1].fy === D.quarters[i].fy) j++;
      if (j > i) ws.mergeCells(1, c0 + i, 1, c0 + j);
      const c = ws.getCell(1, c0 + i);
      c.value = D.quarters[i].fy; c.font = bold; c.alignment = { horizontal: 'center' };
      i = j + 1;
    }
    ['S.No', 'Companies', 'Sector'].forEach((t, k) => { ws.getCell(2, k + 1).value = t; ws.getCell(2, k + 1).font = bold; });
    D.companies.forEach((co, r) => {
      const row = r + 3;
      ws.getCell(row, 1).value = r + 1;
      ws.getCell(row, 2).value = co.name;
      ws.getCell(row, 3).value = co.sector;
      co[m.id].forEach((v, k) => {
        const c = ws.getCell(row, c0 + k);
        if (typeof v === 'number') { c.value = v / 100; c.numFmt = '0%'; }
        else if (v) { c.value = CODE[v] || v; c.alignment = { horizontal: 'center' }; c.font = { color: { argb: 'FF6B7280' } }; }
      });
      const ref = `${ws.getColumn(c0).letter}${row}:${ws.getColumn(c0 + D.quarters.length - 1).letter}${row}`;
      ws.addConditionalFormatting({ ref, rules: [{ type: 'colorScale', priority: 1,
        cfvo: [{ type: 'min' }, { type: 'percentile', value: 50 }, { type: 'max' }],
        color: [{ argb: 'FFF8696B' }, { argb: 'FFFFEB84' }, { argb: 'FF63BE7B' }] }] });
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
    console.log(`Quarterly Movement: ${D.companies.length} companies, ${D.quarters[D.quarters.length - 1].label} to ${D.latest}` +
      (D.behind.length ? `; latest quarter missing for ${D.behind.join(', ')}` : ''));
  })().catch(e => { console.error(e); process.exit(1); });
}
