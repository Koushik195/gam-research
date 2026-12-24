// Tata Motors Ltd (TMCV, commercial vehicles) Q2FY27 results update (dated 26-Oct-2026, the trading day after the
// results and call of Friday 23-Oct-2026). Writes data/raw/TMCV/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/TMCV.json; old estimates from history.json (initiation) and the
// frozen initiation model (public/frozen/TMCV.json).
// Usage: node src/model.js TMCV && node tools/authoring/TMCV.update-Q2FY27.js && node src/model.js TMCV
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TMCV', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TMCV.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TMCV.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`TMCV model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`TMCV price is for ${M.price.lastDate}, not ${DATE}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const F0 = FZ.forecast.F; // initiation forecast (30-Sep-2026)
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 26-Oct-2026). The call was held on 23-Oct-2026 after the results; quotes are
// as reported in results-day write-ups (no transcript was fetched).
const SRC = {
  upstox: { t: 'Upstox News, "Tata Motors Q2: CV major posts profit of ₹2,100 crore, EBITDA margin slips 90 bps to 11.7%", 23-Oct-2026 16:23 IST (press-release figures and quotes)', url: 'https://upstox.com/news/market-news/earnings/tata-motors-q2-cv-major-posts-profit-of-2-100-crore-ebitda-margin-slips-90-bps-to-11-7/article-202319/' },
  acp: { t: 'Autocar Professional, 23-Oct-2026 (standalone and consolidated revenue, PAT, volumes, net cash)', url: 'https://www.autocarpro.in/news/tata-motors-cv-q2-consolidated-net-profit-rises-to-rs-1254-crore-135419' },
  call: { t: 'Tata Motors Q2FY27 earnings call, 23-Oct-2026, as summarised by Sovrenn (23-Oct-2026 22:52 IST)', url: 'https://www.sovrenn.com/knowledge/tata-motors-q2-fy27-concall-177-international-growth-outlook' },
  bt: { t: 'Business Today, 26-Oct-2026 16:20 IST (share price move, post-results broker ratings and targets, Bloomberg consensus target)', url: 'https://www.businesstoday.in/markets/stocks/story/tata-motors-shares-why-this-tata-stock-fell-today-worth-buying-now-563709-2026-10-26' },
  cai: { t: 'Compounding AI (Cofacto) summary of the Q2FY27 earnings call, 24-Oct-2026 (segment volumes, margin bridge, FCF, Iveco tender status)', url: 'https://compoundingai.in/market-news/tmcv-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit, excludes grant income) and daily closes', url: 'https://www.screener.in/company/TMCV/' },
};

// Q2FY27 actual (standalone, Screener), our implied Q2 estimate. GAM's Q2 estimate = the path in the initiation
// (30-Sep-2026, before the 1-Oct volume release): domestic FY27E +8% with Q1 actual (100.6k) and H2 flat on H2FY26
// (232.4k) leaves Q2 domestic 98.9k (+13%, the "healthy double digit" guided); exports 48k less Q1 8.1k, a third in Q2
// (13.3k). Revenue = volume x FY27E revenue per vehicle (₹18.08 lakh, flat); EBITDA margin 12.6% (the Q2-Q4 path in
// _marginWhy); other income, depreciation and interest = FY27E less Q1 actual, spread evenly over Q2-Q4; tax 25%.
const q1 = { vol: 108700, rev: 19329, ebitda: 2176, oi: 296, dep: 447, int: 68, pbt: 1957, pat: 1528, eps: 4.15 };
const est = { vol: 98900 + 13300 };
est.rev = est.vol * F0.revPerUnit[0] / 1e7; est.ebitda = est.rev * 0.126;
est.oi = (F0.otherIncome[0] - q1.oi) / 3; est.dep = (F0.dep[0] - q1.dep) / 3; est.int = (F0.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const act = { vol: 135100, rev: 23930, ebitda: 2723, oi: 679, dep: 472, int: 52, pbt: 2878, pat: 2138, eps: 5.81 };
const q2fy26 = { vol: 95000, rev: 16861, ebitda: 2077, oi: -2088, dep: 412, int: 186, pbt: -609, pat: -1021, eps: null };
const mg = o => o.ebitda / o.rev * 100;
const rpu = o => o.rev * 1e7 / o.vol / 1e5;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Wholesales (units)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹ lakh)', a: rpu(act), e: rpu(est), c: null, y: rpu(q2fy26), q: rpu(q1), f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Street: revenue missed (Business Today); no figure published' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'UBS: EBITDA ~1% above its estimate' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Company basis (incl. grants) 11.7%, flat QoQ' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: null, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: null, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: null, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (incl. the 50% Tata Cummins joint operation), Screener basis. GAM est. = the initiation's quarterly path: domestic ${n0(98900)} units (FY27E +8% less Q1 actual and a flat H2) plus exports ${n0(13300)}, at FY27E revenue per vehicle ₹${r1(F0.revPerUnit[0] / 1e5 * 100) / 100} lakh; EBITDA margin 12.6%; other income, depreciation and interest = FY27E less Q1, spread evenly; tax 25%. Reported PBT ₹${n0(act.pbt)} cr compares with the company's PBT before exceptional items of ~₹2,660 cr: ~₹220 cr of net exceptional/other gains sit in other income. Q2FY26 other income, PBT and PAT (₹(2,088) cr, ₹(609) cr, ₹(1,021) cr) carry exceptional charges that Screener nets in other income, so YoY is not shown (EPS not reported before the 12-Nov-2025 listing). No street estimates for the quarter were published in figures.`,
  src: [SRC.scr, SRC.upstox, SRC.acp, SRC.bt],
};

const ops = {
  // The page labels these columns "QoQ CC" / "YoY CC" (built for TCS): here they are YoY volume growth (Q2 / H1).
  verticals: [['HCV (volume, YoY)', 41, null], ['ILMCV (volume, YoY)', 24, 20], ['SCV cargo & pickups (volume, YoY)', 27, 30], ['CV passenger (volume, YoY)', 31, 26]],
  geos: [['Domestic (volume, YoY)', 30, 28], ['International (volume, YoY)', 177, 114], ['Total wholesales (volume, YoY)', 42, 35]],
  kpis: [
    ['Wholesales (units)', '135,100', '108,700', '+42% YoY, +24% QoQ; exports 21,132 (Q2FY26: 7,620). Growth columns above are Q2 and H1 YoY volume, not CC'],
    ['Revenue per vehicle (₹ lakh)', rpu(act).toFixed(2), rpu(q1).toFixed(2), 'Indonesia LCV/pickup mix dilutes ASP; domestic ASP up QoQ and YoY'],
    ['VAHAN market share, H1 (%)', '36.2', '–', '+110 bp vs FY26; HCV 55.7%, SCV pickups 27.6%, CV passenger 41.1%'],
    ['EBITDA margin, company basis (%)', '11.7', '11.7', '-90 bp YoY; commodity headwind 590 bp YoY; EBIT margin 9.7%'],
    ['Free cash flow (₹ cr)', '4,600', '~1,100', 'Incl. ~₹2,700 cr working-capital release (partly timing); H1 ₹5,721 cr'],
    ['Net cash, standalone (₹ cr)', '11,300', '7,100', 'Consolidated ₹15,900 cr'],
    ['Investment spend (₹ cr)', '597', '515', 'H1 ₹1,112 cr, ~2.5% of revenue (guide 2-4%)'],
    ['Auto ROCE, TTM (%)', '65', '68', ''],
    ['EV volumes (YoY)', '+143%', '–', 'SCV EV retail 4.4k; Delhi-NCR EV-only registration rule from 1-Jan-2027'],
    ['Iveco tender (acceptance)', '~35%', '–', 'At 22-Oct (call); offer €14.40, closes 26-Oct, settlement 30-Oct; 80% threshold; consolidated from Q3'],
  ],
  src: [SRC.call, SRC.cai, SRC.upstox, SRC.acp, SRC.scr],
};

const quotes = [
  ['Girish Wagh, MD & CEO', 'Q2 FY27 marked another strong quarter in our journey of consistent, profitable growth.', 'upstox'],
  ['Girish Wagh, MD & CEO', 'Commodity cost pressures persisted through the first half and remain a headwind.', 'upstox'],
  ['Girish Wagh, MD & CEO', '... [growth rates are] expected to moderate in the second half against a higher base.', 'upstox'],
  ['GV Ramanan, CFO', 'Despite significant commodity cost pressures, particularly in steel and rubber, we maintained margins sequentially.', 'acp'],
  ['GV Ramanan, CFO', 'Strong free cash flow generation of ₹4.6K crore further strengthened our balance sheet.', 'upstox'],
  ['GV Ramanan, CFO', 'On Iveco, we are progressing steadily towards completion, within the indicated timeline of end October.', 'upstox'],
  ['Management, earnings call', 'Q3 commodity cost impact expected to rise a further 150-200 bp; further price increases to be "very calibrated" (summary).', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t.replace(/ \(.*$/, '') }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
const vg = (a, b0) => a.map((v, i) => r1((v / (i ? a[i - 1] : b0) - 1) * 100));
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
    ["Wholesales ('000 units)", F0.volume.map(v => r1(v / 1000)), F.volume.map(v => r1(v / 1000))],
    ['Volume growth (%)', vg(F0.volume, 428100), vg(F.volume, 428100)],
    ["Exports ('000 units)", [48, 55, 45], [71.2, 56, 32]],
    ['Revenue per vehicle growth (%)', [0, 2.5, 3], [-1.1, 3, 3.5]],
    ['EBITDA margin (%)', [12.3, 12.9, 12.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
module.exports = { M, F, V, SC, F0, prev, init, est, act, q1, q2fy26, mg, rpu, r1, n0, chgE, SRC, results, ops, quotes, estimates, DATE, RD };
if (require.main === module) require('./TMCV.update-Q2FY27.out.js');
