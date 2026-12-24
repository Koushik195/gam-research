// 3M India Q2FY27 results update (dated 9-Nov-2026, the trading day after the 6-Nov-2026 results).
// Writes data/raw/3MINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/3MINDIA.json; the old estimates are the initiation's (history.json events[0]); the implied Q2
// estimate uses the initiation drivers (research/versions/2026-09-30-initiation.json assumptions).
// Usage: node src/model.js 3MINDIA && node tools/authoring/3MINDIA.update-Q2FY27.js && node src/model.js 3MINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', '3MINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', '3MINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const VER = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`3MINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 9-Nov-2026). 3M India held no earnings call for the quarter (none filed); the
// filing's segment table could not be reached, so segment figures are as reported by results-day aggregators.
const SRC = {
  ians: { t: 'IANS via The Hans India, 6-Nov-2026 15:48 IST: results, segment growth, MD comment, share price', url: 'https://www.thehansindia.com/business/3m-india-q2-profit-falls-172-pc-to-rs-158-crore-shares-tumble-10-pc-1139884' },
  cai: { t: 'CompoundingAI Q2FY27 results analysis, 6-Nov-2026 (cost ratios, S&I and Consumer segment results, cash, Thermo Fisher, Solventum)', url: 'https://compoundingai.in/market-news/3mindia-q2-fy27-results-analysis' },
  qtr: { t: 'Quartr Q2 26/27 event summary, 6-Nov-2026 (total income, PBT, H1 figures, Solventum extension to 31-Mar-2031)', url: 'https://quartr.com/events/3m-india-limited-523395-q2-26-27_FVrLVjpC' },
  tl: { t: 'Trendlyne Q2FY27 result post (segment revenue: S&I Rs452.31 cr, T&E Rs536.61 cr)', url: 'https://trendlyne.com/posts/5936462/q2fy27-quarterly-result-announced-for-3m-india-ltd' },
  sahi: { t: 'Sahi, 26-Oct-2026: 3M India discontinues select products following Solventum portfolio sale to Thermo Fisher', url: 'https://www.sahi.com/news/3m-india-discontinues-select-products-following-solventum-portfolio-sale' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closes (6-Nov ₹27,570; 9-Nov ₹28,070)', url: 'https://www.screener.in/company/3MINDIA/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E segment growth applied to each Q2FY26 segment, at the FY27E segment
// margins; EBITDA = segment results plus a quarter of the reconciling item (depreciation); other income, depreciation and
// finance cost a quarter of FY27E (~Rs10.5, 16.75, 3.5 cr); tax 25.5%.
const A0 = VER.assumptions, sg = k => A0.segments.find(s => s.key === k);
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), sn = k => A1.segments.find(s => s.key === k);
const q2fy26 = { si: 404.6, te: 434.9, hc: 266.9, co: 143.0, ot: 17.1 };
let estRev = 0, estSeg = 0;
for (const k of Object.keys(q2fy26)) { const s = sg(k), rv = q2fy26[k] * (1 + s.growth[0] / 100); estRev += rv; estSeg += rv * s.marginPct[0] / 100; }
const est = { rev: estRev, ebitda: estSeg - A0.unallocated[0] / 4 };
est.pat = (est.ebitda + 42 / 4 - 67 / 4 - A0.interest[0] / 4) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const act = { rev: 1452.49, ebitda: 223.0, pbt: 212.32, pat: 158.48, eps: 140.68, oi: 11.17 };
const q1 = { rev: 1423.2, ebitda: 238, pat: 229.03 * 0.745, eps: 229.03 * 0.745 / sh }; // before the Rs73.13 cr Pimpri land gain
const y = { rev: 1266.5, ebitda: 256, pat: 191, eps: 169.85 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Q1FY27 before the ₹73 cr land gain (reported ₹233 cr)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E segment growth on each Q2FY26 segment (S&I +15.5%, T&E +12%, Health Care +17%, Consumer +11.5%) at FY27E segment margins (15.2% / 15% / 19.5% / 16.5%), plus depreciation; other income, depreciation and finance cost at a quarter of FY27E, tax 25.5%. EBITDA on Screener's basis (revenue less operating expenses: ₹223 cr); some reports quote ₹234 cr, which includes other income. Q1FY27 PAT before the Pimpri land gain = H1 PBT before exceptional items less Q2 PBT, taxed at 25.5%. No consensus figure was found (no published poll; one broker covers the stock).`,
  src: [SRC.ians, SRC.qtr, SRC.cai, SRC.scr],
};

// Segments: YoY from the sources; QoQ against Q1FY27 (segments.json). HC and Consumer revenue derived from the reported YoY growth.
const seg = { si: 452.31, te: 536.61, hc: 266.9 * 1.0415, co: 143.0 * 1.195 };
const q1s = { si: 465.3, te: 503.4, hc: 297.0, co: 148.0 };
const qq = k => r1((seg[k] / q1s[k] - 1) * 100);
const ops = {
  verticals: [['Safety & Industrial', qq('si'), 11.8], ['Transportation & Electronics', qq('te'), 23.4], ['Health Care', qq('hc'), 4.1], ['Consumer', qq('co'), 19.5], ['Total revenue', r1((act.rev / q1.rev - 1) * 100), 14.7]],
  geos: [['EBITDA (Screener basis)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / y.ebitda - 1) * 100)], ['PBT', null, -15.3], ['PAT (vs Q1 before land gain)', r1((act.pat / q1.pat - 1) * 100), -17.2], ['H1 revenue', null, r1((2875.70 / (1196 + 1266.5) - 1) * 100)]],
  kpis: [
    ['S&I segment result (₹ cr / margin)', '31.2 / 6.9%', '69.8 / 15.0%', 'Q2FY26 ₹68.2 cr (16.9%): the whole profit fall is here'],
    ['Consumer segment margin (%)', '17.2', '15.6', '+40 bp YoY; segment result +22% YoY'],
    ['Material cost (% of revenue)', '62.1', '', '+644 bp YoY: imports at a weaker rupee, Middle East-linked input costs'],
    ['Employee cost (% of revenue)', '8.8', '', '9.6% a year ago; other expenses 13.8% (14.6%)'],
    ['Other income (₹ cr)', '11.2', '85', 'Q1 included the ₹73 cr Pimpri land gain; cash fell after the ₹570 cr dividend'],
    ['Cash (₹ cr)', '597', '', 'Debt-free apart from leases; H1 free cash flow ₹266 cr'],
    ['Solventum agreements', 'to 31-Mar-2031', 'to ~Mar-2029', 'Health-care distribution relationship extended'],
    ['Thermo Fisher transfer', 'US$13 m', '', 'One-time compensation for transferred rights, approved 26-Oct; not booked in Q2'],
  ],
  src: [SRC.cai, SRC.tl, SRC.qtr, SRC.sahi],
};

const quotes = [
  ['Aseem Joshi, Managing Director (results statement, as paraphrased by IANS)', 'The company delivered broad-based growth, driven by a continued focus on commercial and innovation excellence.', 'ians'],
  ['3M India results statement (as reported by CompoundingAI)', 'The fall in profit was primarily due to rupee depreciation and input-cost inflation linked to the Middle East crisis; the outlook remains optimistic.', 'cai'],
  ['Results-day summary (Quartr)', 'The Solventum health-care distribution relationship has been extended to 31 March 2031; specified distribution rights move to Thermo Fisher, subject to closing conditions.', 'qtr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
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
    ['S&I segment margin (%)', sg('si').marginPct, sn('si').marginPct],
    ['T&E segment margin (%)', sg('te').marginPct, sn('te').marginPct],
    ['Health Care revenue growth (%)', sg('hc').growth, sn('hc').growth],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100), px = M.price.last;
const fwdPe = r1(px / (0.5 * ne[1] + 0.5 * ne[2]));
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: '3MINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Sales up 15%, profit down 17%: the rupee squeeze hits Safety & Industrial. EPS cut 5-10%; the price has fallen to our value, HOLD`,
  verdict: `Revenue in line with our path, EBITDA ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% and PAT ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below it: a margin miss. We cut FY27-29E EPS by ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}% and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}. The stock has fallen ${Math.abs(r1((px / prev.price - 1) * 100))}% since our initiation; at ₹${n0(px)} it is ${Math.abs(upside)}% above our target: HOLD (from SELL).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14.7% YoY, +${r1((act.rev / q1.rev - 1) * 100)}% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% from our path. Growth in every segment: Transportation & Electronics +23.4%, Consumer +19.5%, Safety & Industrial +11.8%; Health Care slowed to +4.1% (Q1 +23.5%) as some Solventum lines moved to Thermo Fisher.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (${r1(mg(y))}% a year ago, our ${r1(mg(est))}%). Material cost rose to 62.1% of revenue (+644 bp YoY): imports at a weaker rupee and Middle East-linked input costs. Safety & Industrial's result halved to ₹31 cr (6.9% margin). PAT ₹${n0(act.pat)} cr (-17.2% YoY), ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our path.`,
    'Two health-care facts change the long-term picture: the Solventum distribution relationship is extended to 31-Mar-2031 (the March-2029 cliff in our initiation is gone), while lines sold by Solventum to Thermo Fisher leave, against US$13 m one-time compensation (not in our numbers).',
    `What changed: S&I margin to 11.5% / 14% / 15% (was 15.2-16%), T&E 50-100 bp lower, Health Care growth cut, faster T&E and Consumer growth. EPS ₹${n0(ne[0])} / ₹${n0(ne[1])} / ₹${n0(ne[2])} for FY27-29E. Method and the 37x Sep-28E P/E unchanged; the stock trades on ${fwdPe}x.`,
  ],
  results, ops, quotes,
  view: [
    'Demand is not the problem; costs are. Revenue grew in double digits for the fifth quarter running and T&E (auto, electronics) and Consumer accelerated. The initiation case for a SELL rested on margins being at a peak and the rupee raising import costs; Q2 shows that case in full: EBITDA margin 15.4%, the lowest since Q3FY25, against 20.2% a year ago. Around a quarter of revenue is bought from group companies, so a weaker rupee feeds straight into cost before prices can be raised.',
    'We cut margins further than at initiation and assume only a partial recovery. Safety & Industrial earned 6.9% in Q2 (16.9% a year ago) and 11.0% in H1; we model 11.5% for FY27E, 14% FY28E and 15% FY29E (was 15.2% / 15.8% / 16%). T&E falls to 14% / 15.5% / 16.5%. With faster T&E and Consumer growth, FY27E revenue is barely changed, but FY27E EBITDA falls ' + Math.abs(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)) + '% and the margin by ' + Math.abs(Math.round((F.ebitda[0] / F.sales[0] - old.ebitda[0] / old.sales[0]) * 10000)) + ' bp.',
    'Health Care is a lower-growth but longer-lived business than we assumed. The extension to 2031 removes the biggest single risk we flagged; the Thermo Fisher transfer removes some revenue now. We cut Health Care growth to 10% / 7% / 11% (was 17% / 13% / 12%) and leave the US$13 m (~₹110 cr, ~₹100 a share) compensation out of forecasts and target until it is booked.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (37x Sep-28E P/E: 3M India's own forward-P/E median since Apr-2021 times the peers' de-rating, set at initiation) and roll nothing forward; the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.abs(upside)}% below the 9-Nov-2026 close of ₹${n0(px)}. The stock fell 6.0% on results day (₹29,325 on 5-Nov to ₹27,570 on 6-Nov; intraday low ₹26,400 on BSE) and closed at ₹28,070 on 9-Nov, ${Math.abs(r1((px / prev.price - 1) * 100))}% below the ₹${n0(prev.price)} at initiation. The rating moves to HOLD because the price fell further than our target, not because the outlook improved. We found no broker target published after the results.`,
    scen: [['Bear', SC.bear.tp, '34x: rupee keeps falling, margins settle near 16%, more health-care lines leave'], ['Base', V.tp, '37x Sep-28E'], ['Bull', SC.bull.tp, '45x: price increases catch up, local manufacturing, mid-teens volume growth']],
  },
  risks: [
    'Downside: the rupee keeps falling; group purchases (~27% of revenue) are priced in foreign currency and price increases lag.',
    'Downside: Solventum or 3M reshape portfolios again (the Thermo Fisher transfer shows how lines can leave India\'s distribution).',
    'Downside: auto and industrial demand slows from a high base; T&E growth of 23% will not last.',
    'Upside: the US$13 m Thermo Fisher compensation (~₹100 a share) and a faster margin recovery as prices are raised.',
    'Upside: the market keeps paying 45-50x for parentage, net cash and high payouts (dividend ₹506 a share last year).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results as reported on results day (IANS, CompoundingAI, Quartr, Trendlyne), the 26-Oct-2026 disclosure on the Thermo Fisher transfer, and the 9-Nov closing price (Screener.in daily series). 3M India held no earnings call for the quarter. The exchange filing\'s segment table could not be reached; T&E and Health Care segment results are not in our sources.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`3MINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
