// Financials tracker (GAM Research template "GAM_BSE-500_Companies_Template.xlsx"): quarterly and annual
// revenue, operating profit and net profit, with YoY / QoQ growth and margins, latest period first.
// Covers every company with a report (data/raw/<SYM>/research/initiation.json), on a consolidated basis:
//   data/financials/<SYM>/screener.json  consolidated copy for companies whose report uses standalone data
//                                        (fetch: node src/fetch-screener.js SYM --out data/financials/SYM)
//   data/raw/<SYM>/screener.json         everyone else (already consolidated, or no consolidated accounts)
// Lenders (Screener "Revenue / Financing Profit" layout): operating profit = Financing Profit.
// Revenue and net profit come from GAM Research's ACE Equity base sheet when the company is in it
// (data/financials/ace-quarterly.json: QTR_NET_SALES and QTR_PAT, Q1FY19 onward; annual = sum of the four quarters),
// so the tracker matches GAM Research's own BSE-500 figures; Screener is the fallback. Operating profit stays Screener.
// LATEST is the newest quarter shown; move it forward each results season (Jun 2026 = Q1FY27).
const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, '..', 'data');
const LATEST = { m: 6, y: 2026 };            // Jun 2026 = Q1FY27
const FIRST_FY = 19;                          // GAM Research (22-Dec-2026): history from Q1FY19
const MON = { Jun: 1, Sep: 2, Dec: 3, Mar: 4 };
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };

// Columns, latest first: Q1FY27, FY26, Q4FY26, Q3FY26, Q2FY26, Q1FY26, FY25, ... Q1FY18.
function columns() {
  const latestFy = (LATEST.m >= 4 ? LATEST.y + 1 : LATEST.y) % 100, latestQ = MON[['', '', '', 'Mar', '', '', 'Jun', '', '', 'Sep', '', '', 'Dec'][LATEST.m]];
  const cols = [];
  for (let fy = latestFy; fy >= FIRST_FY; fy--) {
    const lastQ = fy === latestFy ? latestQ : 4;
    if (lastQ === 4 && fy !== latestFy) cols.push({ key: `FY${fy}`, fy, q: 0 });
    for (let q = lastQ; q >= 1; q--) cols.push({ key: `Q${q}FY${fy}`, fy, q });
  }
  return cols;
}

// Screener period label -> column key ("Jun 2026" -> Q1FY27, annual "Mar 2026" -> FY26).
function qKey(label) {
  const m = label.match(/^(Jun|Sep|Dec|Mar) (\d{4})$/); if (!m) return null;
  const y = +m[2], q = MON[m[1]], fy = (q === 4 ? y : y + 1) % 100;
  return `Q${q}FY${fy}`;
}
const aKey = label => { const m = label.match(/^Mar (\d{4})$/); return m ? `FY${+m[1] % 100}` : null; };
const afterLatest = label => { const m = label.match(/^(\w{3}) (\d{4})$/); if (!m) return false; const mm = { Mar: 3, Jun: 6, Sep: 9, Dec: 12 }[m[1]]; return +m[2] > LATEST.y || (+m[2] === LATEST.y && mm > LATEST.m); };

function pick(table, keyOf) {
  const out = { rev: {}, op: {}, np: {} };
  if (!table) return out;
  const R = table.rows, lender = !R['Sales'] && R['Revenue'];
  const rev = R['Sales'] || R['Revenue'], op = R['Operating Profit'] || R['Financing Profit'], np = R['Net Profit'];
  table.periods.forEach((p, i) => {
    if (afterLatest(p)) return;
    const k = keyOf(p); if (!k) return;
    const num = v => (v == null || v === '' || !isFinite(+v) ? null : +v);
    if (rev) out.rev[k] = num(rev[i]);
    if (op) out.op[k] = num(op[i]);
    if (np) out.np[k] = num(np[i]);
  });
  out.lender = !!lender;
  return out;
}

function source(sym) {
  const alt = readJson(path.join(DATA, 'financials', sym, 'screener.json'));
  const raw = readJson(path.join(DATA, 'raw', sym, 'screener.json'));
  const latestLabel = ['', '', '', 'Mar', '', '', 'Jun', '', '', 'Sep', '', '', 'Dec'][LATEST.m] + ' ' + LATEST.y;
  const reaches = S => S?.tables?.quarters?.periods?.some(p => p === latestLabel || afterLatest(p));
  if (alt && alt.basis === 'consolidated' && reaches(alt)) return { S: alt, basis: 'consolidated' };
  if (raw) return { S: raw, basis: raw.basis || (String(raw.source || '').includes('/consolidated/') ? 'consolidated' : 'standalone') };
  return null;
}

const FIN_RX = /financ|bank|insurance|nbfc|capital market|lending/i;
// NSE industry -> NSE sector (Screener's sector path is inconsistent: some companies list the macro sector and
// sector, others only industry and basic industry, so the sector is derived from the industry).
const IDX_RX = /^(BSE|Nifty|NIFTY)/;
const SECTOR_OF = {
  'Auto Components': 'Automobile and Auto Components', 'Automobiles': 'Automobile and Auto Components',
  'Chemicals & Petrochemicals': 'Chemicals', 'Fertilizers & Agrochemicals': 'Chemicals',
  'Cement & Cement Products': 'Construction Materials', 'Consumer Durables': 'Consumer Durables',
  'Leisure Services': 'Consumer Services', 'Other Consumer Services': 'Consumer Services', 'Retailing': 'Consumer Services',
  'Diversified': 'Diversified',
  'Agricultural Food & other Products': 'Fast Moving Consumer Goods', 'Beverages': 'Fast Moving Consumer Goods', 'Cigarettes & Tobacco Products': 'Fast Moving Consumer Goods',
  'Diversified FMCG': 'Fast Moving Consumer Goods', 'Food Products': 'Fast Moving Consumer Goods', 'Personal Products': 'Fast Moving Consumer Goods',
  'Finance': 'Financial Services', 'Insurance': 'Financial Services', 'Banks': 'Financial Services', 'Capital Markets': 'Financial Services',
  'Healthcare Equipment & Supplies': 'Healthcare', 'Healthcare Services': 'Healthcare', 'Pharmaceuticals & Biotechnology': 'Healthcare',
  'IT - Software': 'Information Technology', 'IT - Services': 'Information Technology',
  'Ferrous Metals': 'Metals & Mining', 'Non - Ferrous Metals': 'Metals & Mining', 'Minerals & Mining': 'Metals & Mining', 'Metals & Minerals Trading': 'Metals & Mining',
  'Gas': 'Oil, Gas & Consumable Fuels', 'Oil': 'Oil, Gas & Consumable Fuels', 'Petroleum Products': 'Oil, Gas & Consumable Fuels', 'Consumable Fuels': 'Oil, Gas & Consumable Fuels',
  'Telecom - Services': 'Telecommunication', 'Telecom - Equipment & Accessories': 'Telecommunication',
  'Power': 'Power', 'Electrical Equipment': 'Capital Goods', 'Industrial Products': 'Capital Goods', 'Aerospace & Defense': 'Capital Goods', 'Agricultural, Commercial & Construction Vehicles': 'Capital Goods',
  'Construction': 'Construction', 'Realty': 'Realty', 'Transport Services': 'Services', 'Transport Infrastructure': 'Services', 'Commercial Services & Supplies': 'Services',
  'Textiles & Apparels': 'Textiles', 'Media, Entertainment & Publication': 'Media, Entertainment & Publication', 'Paper, Forest & Jute Products': 'Forest Materials',
};
function classify(sectorPath) {
  const p = (sectorPath || []).filter(x => !IDX_RX.test(x));
  const industry = p.length >= 4 ? p[2] : p[0] || '';
  return { industry, sectorNse: SECTOR_OF[industry] || (p.length >= 4 ? p[1] : '') || 'Other' };
}
// Covered listed subsidiaries whose numbers a covered parent already consolidates (child: parent). The combined
// totals leave the child out when its parent is in the same view, so nothing is counted twice. Extend as coverage grows.
const CONSOLIDATED_BY = {
  ULTRACEMCO: 'GRASIM', ABCAPITAL: 'GRASIM', INDIACEM: 'ULTRACEMCO', ACC: 'AMBUJACEM',
  BHARTIHEXA: 'BHARTIARTL', INDUSTOWER: 'BHARTIARTL', HINDPETRO: 'ONGC', MRPL: 'ONGC', CHENNPETRO: 'IOC',
  BAJAJHFL: 'BAJFINANCE', 'M&MFIN': 'M&M', GODREJAGRO: 'GODREJIND', GODREJPROP: 'GODREJIND', ZYDUSWELL: 'ZYDUSLIFE', TVSMOTOR: 'TVSHLTD', BRITANNIA: 'BBTC', LTM: 'LT', LTTS: 'LT', LTF: 'LT', BAJFINANCE: 'BAJAJFINSV', CHOLAFIN: 'CHOLAHLDNG',
};
let ACE = null, aceStamp = null;
function ace() {
  const f = path.join(DATA, 'financials', 'ace-quarterly.json');
  let m = 0; try { m = fs.statSync(f).mtimeMs; } catch { return null; }
  if (m !== aceStamp) { ACE = readJson(f); aceStamp = m; }
  return ACE;
}
// ACE quarters replace Screener's revenue and net profit; a fiscal year is the sum of its four ACE quarters.
function applyAce(sym, rev, np) {
  const A = ace()?.companies?.[sym]; if (!A) return false;
  for (const o of [rev, np]) for (const k of Object.keys(o)) if (/^(Q[1-4])?FY/.test(k)) delete o[k];
  for (const [o, src] of [[rev, A.rev], [np, A.pat]]) {
    for (const [k, v] of Object.entries(src)) if (v != null) o[k] = v;
    const fys = new Set(Object.keys(src).map(k => +k.slice(4)));
    for (const fy of fys) { const q = [1, 2, 3, 4].map(i => src[`Q${i}FY${fy}`]); if (q.every(v => v != null)) o[`FY${fy}`] = Math.round(q.reduce((a, b) => a + b, 0) * 100) / 100; }
  }
  return true;
}
function company(sym) {
  const src = source(sym); if (!src) return null;
  const { S, basis } = src, q = pick(S.tables.quarters, qKey), a = pick(S.tables['profit-loss'], aKey);
  const v = k => Object.assign({}, a[k], q[k]);
  const rev = v('rev'), np = v('np'), fromAce = applyAce(sym, rev, np);
  return {
    symbol: sym, name: S.name || sym, basis, parent: CONSOLIDATED_BY[sym] || null,
    sector: (S.sectorPath || []).filter(x => !/^BSE|Index|Nifty/i.test(x)).slice(-1)[0] || '',
    ...classify(S.sectorPath),
    financial: q.lender || a.lender || (S.sectorPath || []).some(x => FIN_RX.test(x)),
    source: fromAce ? 'ACE' : 'Screener', rev, op: v('op'), np,
  };
}

let cache = null;
function build() {
  const raw = path.join(DATA, 'raw');
  const syms = fs.readdirSync(raw).filter(s => fs.existsSync(path.join(raw, s, 'research', 'initiation.json')));
  const stamp = (ace() ? aceStamp : 0) + ':' + syms.map(s => { try { return fs.statSync(path.join(raw, s, 'screener.json')).mtimeMs; } catch { return 0; } }).join(',') + syms.join(',');
  if (cache && cache.stamp === stamp && Date.now() - cache.at < 10 * 60e3) return cache.body;
  const companies = syms.map(company).filter(Boolean).sort((x, y) => x.name.localeCompare(y.name));
  const latest = columns()[0].key;
  const body = { generatedAt: new Date().toISOString(), latest, units: '₹ crore', columns: columns(), companies };
  cache = { stamp, at: Date.now(), body };
  return body;
}

module.exports = { financials: build, columns, LATEST };
if (require.main === module) {
  const b = build();
  console.log(`${b.companies.length} companies, latest ${b.latest}, ${b.columns.length} columns`);
  const c = b.companies.find(x => x.symbol === (process.argv[2] || 'HAVELLS'));
  if (c) console.log(c.symbol, c.basis, c.financial, b.columns.slice(0, 8).map(k => `${k.key}:${c.rev[k.key]}/${c.op[k.key]}/${c.np[k.key]}`).join('  '));
}
