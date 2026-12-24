// IKS Q2FY27 results update (dated 6-Nov-2026: results filed 5-Nov-2026 after market, call 6-Nov-2026 morning).
// Writes data/raw/IKS/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/IKS.json; old estimates are the initiation's (history.json). Usage: node src/model.js IKS && node tools/authoring/IKS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IKS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IKS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`IKS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'IKS Q2FY27 investor presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ccccf628-80c2-4605-9078-bbbb2238f795.pdf' },
  call: { t: 'IKS Q2FY27 earnings call, 6-Nov-2026 (morning; recording on ikshealth.com, transcript filed with BSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3b9ce92b-db0e-4081-827c-7f8f87c28117.pdf' },
  bw: { t: 'IKS Health press release via Business Wire India, 6-Nov-2026', url: 'https://www.theweek.in/wire-updates/business/2026/11/06/iks-health-s-q2-fy27-earnings-reflect-strong-momentum-with-104-revenue-and-62-5-ebitda-yoy-growth.html' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/IKS/consolidated/' },
};

// GAM's Q2 estimate = the path in the initiation (assumptions.usdBuild): legacy US$97 m x 1.0275 at an effective
// Rs92.8/US$, margin 35% less ~Rs20 cr of integration cost; TruBridge US$75 m x 82/92 days at Rs95.8, margin 22.5%.
// Below EBITDA: D&A Rs35 cr legacy + ~Rs56 cr TruBridge (82 of 264 days of the FY27E Rs180 cr), finance cost
// Rs10 cr legacy + US$595 m x 6.4% x 82/365 at Rs95.3 + ~Rs5 cr leases/fees, other income Rs4.5 cr, tax 23%,
// associate (WWMG) loss Rs5.3 cr. Actual EBITDA is the company's (after ESOP cost, incl. FX).
const est = { legUsd: 97 * 1.0275, tbUsd: 75 * 82 / 92 };
est.usd = est.legUsd + est.tbUsd; est.legRev = est.legUsd * 92.8 / 10; est.tbRev = est.tbUsd * 95.8 / 10; est.rev = est.legRev + est.tbRev;
est.ebitda = est.legRev * 0.35 - 20 + est.tbRev * 0.225; est.dep = 35 + 56; est.int = 10 + 595 * 0.064 * 82 / 365 * 95.3 / 10 + 5; est.oi = 4.5;
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt * 0.77 - 5.3; est.eps = est.pat / sh;
const act = { rev: 1592.5, usd: 169, ebitda: 441.5, adj: 459.1, pbt: 273.2, pat: 217.6, eps: 13.0, oi: 23.4, int: 101.9, dep: 89.8 };
const q1 = { rev: 893.6, usd: 97, ebitda: 294.9, adj: 316.7, pbt: 256.3, pat: 193.7, eps: 11.6, oi: 5.7, int: 10.1, dep: 34.3 };
const yo = { rev: 781.1, usd: 90, ebitda: 271.8, adj: 281.4, pbt: 229.1, pat: 180.7, eps: 10.8, oi: 3.7, int: 16.1, dep: 30.1 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: yo.usd, q: q1.usd, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: legacy IKS US$97 m +2.75% QoQ at an effective ₹92.8/US$ and 35% margin less ~₹20 cr of integration cost; TruBridge US$75 m a quarter for 82 of 92 days at ₹95.8 and 22.5% margin; finance cost on US$595 m at 6.4%; tax 23%. EBITDA is the company\'s (after ESOP cost; adjusted EBITDA ₹459 cr, 28.8%). Q2FY27 consolidates TruBridge from 10-Jul-2026 (82 days), so YoY/QoQ are not like-for-like. Finance cost ₹102 cr vs our ₹97 cr (higher than our path). No consensus poll found (gap).',
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const ops = {
  verticals: [['Legacy IKS (US$101 m; US$ growth)', r1((101 / 97 - 1) * 100), 13.0], ['TruBridge (US$68 m, 82 days)', null, null], ['Group (US$169 m)', 73.9, 87.3]],
  geos: [['United States (all revenue; US$ growth)', 73.9, 87.3]],
  kpis: [
    ['Legacy IKS EBITDA margin (%)', '~34.5', '~34.5', 'Held after ~₹25 cr of acquisition expenses (CEO)'],
    ['TruBridge EBITDA (US$ m, annualised)', '~68', 'n.a.', 'Pre-synergy, as expected; revenue run-rate US$75 m a quarter'],
    ['Adjusted EBITDA margin (%)', '28.8', '35.4', 'Before ESOP cost (₹17.6 cr)'],
    ['Adjusted PAT (₹ cr)', '273', '227', 'Before acquired-intangible amortisation and ESOP, net of tax; +36% YoY'],
    ['Net debt (₹ cr)', '5,280', 'n.a.', '~US$550 m; gross debt US$611 m at close; net leverage under 3x'],
    ['Adjusted OCF (₹ cr)', '393', 'n.a.', '~90% of EBITDA; ₹96 cr TruBridge deal costs and ~₹30 cr extra tax are one-offs'],
    ['Top-10 / top-5 client share (%)', '21.5 / 15.2', '53.8 / 42.1', 'Diluted by TruBridge\'s ~700 hospitals'],
    ['Employees', '16,318', 'n.a.', 'Legacy IKS headcount flat QoQ; rest inherited with TruBridge'],
    ['Effective tax rate (%)', '22.1', '22.4', 'CFO: 22-23% in Q3-Q4'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sachin Gupta, CEO', 'Year-on-year, the growth in the IKS business was a little over 13% in U.S. dollar terms, coming in at about $101 million.', 'call'],
  ['Sachin Gupta, CEO', 'If I were you, I would not be modeling any significant growth in the TruBridge business this fiscal year. But starting fiscal 2028, I think we should start to see significant green shoots of growth.', 'call'],
  ['Sachin Gupta, CEO', 'Our early analysis on synergies is that we have the opportunity to beat our own expectations on synergies from the acquisition than meet them.', 'call'],
  ['Sachin Gupta, CEO', 'You should anticipate that there will be an ESOP grant to about the top 60, 65 leaders of the company that amounts to, give or take, 4% of the total equity of the company.', 'call'],
  ['Nithya Balasubramanian, CFO', 'You should expect about $10 million of interest expense every quarter going forward at the current interest rates.', 'call'],
  ['Nithya Balasubramanian, CFO', 'For the combined TruBridge and IKS entity, ETR should remain in the 22%-23% range in Q3 and Q4 as well.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Legacy IKS US$ growth (%)', [11.1, 12, 11.5], [12.2, 13, 12.5]],
    ['TruBridge revenue (US$ m)', [217, 300, 312], [218, 300, 312]],
    ['Legacy INR/US$ (effective, Q2-Q4 in FY27)', [92.8, 95.4, 96.9], [93.0, 95.4, 96.9]],
    ['Finance cost (₹ cr)', [292, 323, 241], F.interest],
    ['Tax rate (%)', [23, 24, 24], [22.5, 23.5, 23.5]],
  ],
};
module.exports = { est, act, results, ops, quotes, estimates, SRC, M, V, SC, F, prev, DATE, r1, n0, RD, sh };
if (require.main === module) require('./IKS.update-Q2FY27b.js');
