// CRISIL Q3CY26 (Jul-Sep 2026) results update, dated 26-Oct-2026: the trading day after the 23-Oct-2026 board
// meeting (results filed after the close). December year-end. Writes data/raw/CRISIL/research/updates/Q3CY26.json.
// New estimates, target and scenarios come from data/models/CRISIL.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js CRISIL && node tools/authoring/CRISIL.update-Q3CY26.js && node src/model.js CRISIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CRISIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CRISIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`CRISIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). BSE refuses automated fetches (the presentation PDF is listed but
// not read); figures are the company's release as reported on 23-Oct-2026. Crisil holds no earnings call (none found).
const SRC = {
  pr: { t: 'Crisil Q3 2026 results press release, 23-Oct-2026, as reported by Equitybulls (23-Oct-2026, 22:48 IST)', url: 'https://www.equitybulls.com/news/377607' },
  iw: { t: 'InvestyWise, 23-Oct-2026 (BSE filing: results, nine months, interim dividend)', url: 'https://www.investywise.com/?p=122552' },
  qr: { t: 'Quartr, Crisil Q3 2026 earnings summary (results and investor presentation, 23-Oct-2026): segment revenue and profit', url: 'https://quartr.com/events/crisil-limited-crisil-q3-2026_F35V6UxB' },
  tb: { t: 'Trade Brains, 26-Oct-2026 17:13 IST (P&L lines, 26-Oct NSE close ₹4,777.80)', url: 'https://tradebrains.in/indian-markets/crisil-q3-results-revenue-up-202-yoy-to-109516-cr-declares-17-interim-dividend-12753392' },
  deck: { t: 'Crisil Q3 2026 investor presentation, BSE filing 23-Oct-2026 (listed; BSE refuses automated download)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bd561af0-5aac-490a-b86e-9ee159c7b998.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue less employee and other expenses)', url: 'https://www.screener.in/company/CRISIL/consolidated/' },
};

// GAM's Q3CY26 estimate = the H2 path stated at initiation (assumptions.segmentBuild, _marginWhy):
// Ratings +15% and RAS +16% on Q3CY25 (Rs267.6 / 643.6 cr) less ~Rs0.75 cr inter-segment; EBITDA margin 30.5% (H2 path);
// depreciation = (CY26E Rs167 cr - H1 Rs81 cr) / 2; finance cost Rs7 cr; other income = (CY26E Rs98.5 cr - H1 Rs57 cr) / 2;
// tax 24.5% (CY26E tax less H1 tax over H2 PBT); EPS on 7.31 cr shares.
const est = { rat: 267.6 * 1.15, ras: 643.6 * 1.16 };
est.rev = est.rat + est.ras - 0.75; est.ebitda = est.rev * 0.305; est.oi = (98.5 - 57) / 2;
est.pbt = est.ebitda - (167 - 81) / 2 - 7 + est.oi; est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / sh;
const act = { rev: 1095.16, rat: 345.63, ras: 749.89, ebitda: 301.5, oi: 1120.91 - 1095.16, pbt: 276.05, pat: 204.54, eps: 27.97 };
const yoy = { rev: 911.24, rat: 345.63 / 1.289, ras: 749.89 / 1.165, ebitda: 263.23, oi: 948.22 - 911.24, pbt: 262.27, pat: 193.1, eps: 26.41 };
const qoq = { rev: 1075, rat: 305.1, ras: 770.9, ebitda: 308, oi: 21, pbt: 280, pat: 216, eps: 29.6 };
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key], c: null, y: yoy[key], q: qoq[key], f, ...extra });
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    row('Revenue from operations (₹ cr)', 'rev'),
    row('Ratings Services (₹ cr)', 'rat'),
    row('Research, Analytics & Solutions (₹ cr)', 'ras'),
    row('EBITDA (₹ cr)', 'ebitda'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yoy), q: mg(qoq), f: 'pct', bp: true },
    row('Other income (₹ cr)', 'oi'),
    row('PBT (₹ cr)', 'pbt'),
    row('PAT (₹ cr)', 'pat'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: 'GAM est. = the H2 CY26 path implied by the initiation (Ratings +15%, RAS +16% YoY; EBITDA margin 30.5%; tax 24.5%). No published consensus found for the quarter. Other income includes an FX gain of ₹2.3 cr (Q3CY25: ₹15.5 cr). Q2CY26 per Screener.in; Q3CY25 segment revenue as implied by the reported growth (Oct-25 deck: ₹267.6 / 643.6 cr); Q2CY26 segments from the Jul-26 deck.',
  src: [SRC.pr, SRC.qr, SRC.tb, SRC.scr],
};

const ops = {
  // page columns read "QoQ CC / YoY CC": for Crisil these are rupee growth rates (no constant-currency disclosure).
  verticals: [['Segment revenue (₹): Ratings Services', r1((345.63 / 305.1 - 1) * 100), 28.9], ['  of which Crisil Ratings (domestic)', null, 25.6], ['Research, Analytics & Solutions', r1((749.89 / 770.9 - 1) * 100), 16.5], ['Revenue from operations', r1((1095.16 / 1075 - 1) * 100), 20.2], ['9M CY26 revenue', null, 25.7]],
  geos: [['Segment profit (₹): Ratings Services', r1((155.19 / 135.2 - 1) * 100), 28.6], ['Research, Analytics & Solutions', r1((129.32 / 157.1 - 1) * 100), -8.3], ['EBITDA (Screener basis)', r1((301.5 / 308 - 1) * 100), 14.5], ['PAT', r1((204.54 / 216 - 1) * 100), 5.9], ['9M CY26 PAT', null, 24.7]],
  kpis: [
    ['Ratings segment margin (%)', '44.9', '44.3', 'Q3CY25 45.0%; segment profit ₹155.2 cr'],
    ['RAS segment margin (%)', '17.2', '20.4', 'Q3CY25 21.9% (prior year had a larger FX gain); segment profit ₹129.3 cr'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(qoq)).toFixed(1), 'Employee cost ₹593.6 cr, +20.3% YoY, in line with revenue'],
    ['Corporate bond issuance, Q3 (YoY)', '+35.7%', '', 'Off a weak base (Q3CY25 −31.7%); 9M CY26 −6.1%'],
    ['Bank credit growth (Aug-26, YoY)', '19.1%', '', 'Aug-25: 10.3%; large corporates +14.9% (feeds bank-loan ratings)'],
    ['FX gain in PBT (₹ cr)', '2.3', '', 'Q3CY25 ₹15.5 cr: the main reason PBT grew only 5.3%'],
    ['Effective tax rate (%)', '25.9', '22.7', '9M CY26 24.3%'],
    ['Interim dividend (₹/share)', '17', '10', 'Third interim; payable by 17-Nov-2026'],
  ],
  src: [SRC.pr, SRC.qr, SRC.tb],
};

const quotes = [
  ['Amish Mehta, MD & CEO', '[Q3 2026 performance reflects] the strength of our diversified portfolio and sustained growth across our domestic and international businesses.', 'pr'],
  ['Amish Mehta, MD & CEO', '[Crisil remains] anchored in quality, independence and trust.', 'pr'],
  ['Company (Q3 2026 results and presentation)', 'Q3 revenue growth moderated after accelerated H1 renewal conversions ... [Integral IQ] added new logos and Intelligence maintained traction.', 'qr'],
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
    ['Ratings revenue growth (%)', [17.9, 15, 14], [22.8, 15, 14]],
    ['RAS revenue growth (%)', [23.3, 10, 10], [22.2, 10, 10]],
    ['Tax rate (%)', [24, 25, 25], [24.5, 25, 25]],
  ],
};
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'CRISIL', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Ratings fire, RAS margin slips: revenue beat, profit miss. Estimates cut 2-3%, BUY retained',
  verdict: `Revenue 4% above our path, EBITDA 6% and PAT 7% below. We cut CY26-28E EPS by ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+20.2% YoY, +1.9% QoQ) beat our ₹${n0(est.rev)} cr. The beat is all Ratings: +28.9% YoY to ₹345.6 cr (domestic +25.6%, more S&P delegation to GAC) as bond issuance rose 36% on a weak base and bank credit grew 19%. RAS +16.5% was on our path.`,
    `EBITDA margin 27.5% (our 30.5%; Q3CY25 28.9%). RAS segment margin fell to 17.2% from 21.9% (Q2: 20.4%) as Coalition Greenwich growth slowed after H1's pulled-forward renewals while costs kept rising (employee cost +20%). Ratings held a 44.9% margin.`,
    `PAT ₹${n0(act.pat)} cr (+5.9% YoY) was 7% below our ₹${n0(est.pat)} cr: lower margin, a ₹13 cr smaller FX gain than a year ago, and a 26% tax rate. Third interim dividend ₹17 (₹10 in Q2).`,
    'What changed: Ratings is running well ahead of our 15% (we now assume 24% for H2 CY26) while RAS profitability is lower than we modelled. We cut EBITDA margin by 60-90 bp, raise revenue ~0.5% and keep the 36.5x Sep-28E P/E.',
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens one leg of the initiation thesis and weakens the other. Ratings, the high-margin (~45%) business, is compounding faster than we assumed: 9M Ratings revenue is up ~25%, helped by bank-loan ratings, surveillance fees and S&P\'s growing use of GAC. The Q3 issuance rebound (+36% YoY) came off a weak base and the RBI\'s 25 bp repo hike to 5.50% may cool Q4, so we model Ratings at +20% in Q4 and keep 15% / 14% for CY27-28E on the higher base.',
    'RAS is the concern. Revenue was on our path (+16.5%), but segment margin fell ~470 bp YoY (~270 bp if the prior-year FX gain sat in RAS) and ~320 bp QoQ. With no earnings call we cannot split this between Coalition Greenwich\'s renewal timing, PriceMetrix integration and AI investment; management flags continued investment in AI and the workforce. We treat part of it as lasting: Q4 is seasonally the strongest quarter (Q4CY25 31.4%), so we model 30.0% for Q4 and 29.1% / 29.6% / 30.0% for CY26-28E (was 30.0% / 30.3% / 30.6%).',
    `Net: CY26E revenue ₹${n0(F.sales[0])} cr (+0.5%), EPS ₹${r1(ne[0])} (${epsChg[0]}%); CY27E EPS ₹${r1(ne[1])} (${epsChg[1]}%), CY28E ₹${r1(ne[2])} (${epsChg[2]}%). The mix shift towards Ratings still lifts margins each year; the starting point is lower.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (36.5x Sep-28E P/E, set at initiation at Crisil's median forward P/E since Apr-2021): the quarter changes earnings, not the case for the multiple, and four weeks on we roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock had risen ~4.5% in the week before the results (₹4,548 on 16-Oct to ₹4,751 on 23-Oct) and added 0.6% on 26-Oct. The DCF (₹${n0(dcf.value)}) stays below the market: the multiple prices in a longer run of high growth than our 15-year fade.`,
    scen: [['Bear', SC.bear.tp, '32.5x: issuance stalls, RAS margin stays ~17%, rupee strengthens'], ['Base', V.tp, '36.5x Sep-28E'], ['Bull', SC.bull.tp, '42x: Ratings >20% growth persists, RAS margin back above 21%']],
  },
  risks: [
    'RAS margin: if Q3\'s 17% is the new run-rate rather than timing, CY27E EPS falls a further ~5%.',
    'Bond issuance and rates: the RBI\'s repo hike and elevated yields could reverse the Q3 issuance rebound; 9M issuance is still down 6%.',
    'Coalition Greenwich renewals: H1 pull-forward may leave Q4 light; global bank budgets and GenAI pressure benchmarking prices.',
    'S&P Global dependence (GAC) and rupee: appreciation cuts RAS revenue and margins.',
    'Regulation: SEBI rules on rating agencies (fees, disclosures, conflicts) and the parent\'s pricing of GAC work.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release and segment data as reported that evening, results-day news, and the 26-Oct closing price (NSE close as reported by Trade Brains; Screener.in weekly series). Calendar years (December year-end).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`CRISIL Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${epsChg.join('/')}`);
