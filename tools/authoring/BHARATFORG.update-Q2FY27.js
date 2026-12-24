// Bharat Forge Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/BHARATFORG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BHARATFORG.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js BHARATFORG && node tools/authoring/BHARATFORG.update-Q2FY27.js && node src/model.js BHARATFORG
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BHARATFORG';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const yoy = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Bharat Forge Q2 & H1FY27 analyst update (presentation), filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5ccd2937-6682-4fe4-a13c-56b709668702.pdf' },
  call: { t: 'Bharat Forge Q2FY27 earnings call, 5-Nov-2026 (transcript filed with BSE 6-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f78a6fdf-eae1-4d51-851b-98419cbddc19.pdf' },
  mosl: { t: 'Motilal Oswal 2QFY27 results update, 5-Nov-2026 (Neutral, TP ₹1,800; standalone estimates used as consensus proxy)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/9fc0f2fd_BHFC-20261105-MOFSL-RU-PG014.pdf' },
  news: { t: 'HDFC Sky / Upstox results-day reports, 5-Nov-2026', url: 'https://hdfcsky.com/news/bharat-forge-q2-net-profit-falls-7-pc-to-rs-278-68-cr-revenue-grows-21-pc' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit)', url: 'https://www.screener.in/company/BHARATFORG/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E less the Q1FY27 actual, spread evenly over the remaining three quarters,
// line by line (segments from the initiation drivers: base x (1 + growth), margin). This is front-loaded relative to
// management's H2-weighted guidance, so part of any shortfall is timing.
const INIT = { // initiation FY26 base (Rs cr), FY27E growth %, FY27E EBITDA margin %; Q1FY27 actual revenue / EBITDA
  bfl: [8395.8, 15, 26.8, 2347.4, 614.1], kssl: [1562.2, 35, 15, 422.9, 72.9], othInd: [1839.4, 30, 8, 532.4, 34.3],
  eu: [3864.5, 3, 3.5, 1073.8, 30.1], us: [1533.5, 18, 3, 461.5, -3.9], emob: [105.2, 60, -8, 48, -3],
};
const segEst = Object.fromEntries(Object.entries(INIT).map(([k, [b, g, m, qr, qe]]) => { const fy = b * (1 + g / 100); return [k, { rev: (fy - qr) / 3, ebitda: (fy * m / 100 - qe) / 3 }]; }));
const q1 = { rev: 4640, ebitda: 698, pbt: 456.2, pat: -90, adjPat: -90 + 358 + 42 * 0.75, eps: -1.88 };
const fy27 = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], pat: init.estimates.pat[0] };
const est = { rev: (fy27.rev - q1.rev) / 3, ebitda: (fy27.ebitda - q1.ebitda) / 3, pbt: (1709 - 44) / 3, pat: (fy27.pat - q1.pat) / 3 };
est.eps = est.pat / sh;
const act = { rev: 4870, ebitda: 762, pbt: 458.5, pat: 279, adjPat: 279 + (24.6 + 10.0) * 0.75, eps: 5.65 };
const ly = { rev: 4032, ebitda: 724, pbt: 445.2, pat: 299, adjPat: 299 - 12.9 * 0.75, eps: 6.26 };
const mg = o => o.ebitda / o.rev * 100;
const sa = { rev: 2526.4, ebitda: 654.6, ly: { rev: 1946.9, ebitda: 544.6 }, q1: { rev: 2347.4, ebitda: 614.1 }, mosl: { rev: 2484.2, mg: 25.4 } };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0', note: 'Company basis (before forex and exceptional items)' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before exceptional and forex (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: ly.adjPat, q: q1.adjPat, f: 'n0' },
    { k: 'EPS before exceptional and forex (₹)', a: act.adjPat / sh, e: est.eps, c: null, y: ly.adjPat / sh, q: q1.adjPat / sh, f: 'n2' },
    { k: 'Reported EPS (₹)', a: act.eps, e: null, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Standalone revenue (₹ cr)', a: sa.rev, e: segEst.bfl.rev, c: sa.mosl.rev, y: sa.ly.rev, q: sa.q1.rev, f: 'n0' },
    { k: 'Standalone EBITDA margin (%)', a: sa.ebitda / sa.rev * 100, e: segEst.bfl.ebitda / segEst.bfl.rev * 100, c: sa.mosl.mg, y: sa.ly.ebitda / sa.ly.rev * 100, q: sa.q1.ebitda / sa.q1.rev * 100, f: 'pct', bp: true },
    { k: 'KSSL (defence) revenue (₹ cr)', a: 444.4, e: segEst.kssl.rev, c: null, y: 399.0, q: 422.9, f: 'n0' },
  ],
  note: `GAM est. = the initiation's FY27E less the Q1FY27 actual, spread evenly over the remaining three quarters (consolidated: revenue ₹${n0(fy27.rev)} cr, EBITDA ₹${n0(fy27.ebitda)} cr, PAT ₹${n0(fy27.pat)} cr; segments from the initiation drivers). It is front-loaded against management's H2-weighted guidance. Consolidated EBITDA on Screener's basis (company-reported ₹778 cr, 16.0%). Q2 had a ₹25 cr exceptional charge (CDP restructuring) and a ₹10 cr forex loss; Q1 a ₹358 cr CDP charge (not tax-deductible) and a ₹42 cr forex loss; adjusted PAT adds these back at 25% tax (Q1 charge gross). Consensus = Motilal Oswal's standalone estimates; no consolidated poll found.`,
  src: [SRC.ppt, SRC.scr, SRC.mosl],
};

// Operating metrics. The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns
// (built for TCS); here they hold business segments and standalone export markets, growth in rupees.
const seg = [
  ['Standalone (forgings, India)', 2526.4, 2347.4, 1946.9], ['KSSL (defence)', 444.4, 422.9, 399.0], ['K Drive Mobility', 380.1, 310.3, 296.5],
  ['BFISL (JS Autocast castings)', 254.2, 222.1, 221.3], ['Europe manufacturing', 931.5, 1073.8, 886.5], ['US manufacturing', 475.6, 461.5, 381.2],
  ['Consolidated', 4870, 4640, 4032],
];
const ops = {
  verticals: seg.map(([k, a, q, y]) => [`${k}: ₹${n0(a)} cr`, yoy(a, q), yoy(a, y)]),
  geos: [
    ['Exports: Americas', yoy(855.0, 797.2), yoy(855.0, 580.0)], ['Exports: Europe', yoy(376.5, 304.7), yoy(376.5, 286.7)], ['Exports: Asia Pacific', yoy(77.3, 102.8), yoy(77.3, 75.3)],
    ['Exports: commercial vehicles', yoy(558.0, 479.1), yoy(558.0, 284.4)], ['Exports: passenger vehicles', yoy(354.0, 335.3), yoy(354.0, 295.1)], ['Exports: industrial', yoy(396.8, 390.3), yoy(396.8, 362.5)],
    ['Domestic: commercial vehicles', yoy(320.9, 250.1), yoy(320.9, 223.1)], ['Domestic: industrial', yoy(639.0, 663.1), yoy(639.0, 591.5)],
  ],
  kpis: [
    ['Standalone tonnage (t)', '70,703', '66,787', '+25.2% YoY; realisation ~₹357/kg (+3.6% YoY, MOSL)'],
    ['Standalone EBITDA margin (%)', '25.9', '26.2', 'Energy, freight and input costs; recovered from customers with a lag'],
    ['KSSL EBITDA margin (%)', '10.7', '17.2', 'Pre-production cost for ATAGS and R&D'],
    ['K Drive / BFISL EBITDA margin (%)', '4.0 / 14.1', '3.2 / 10.9', 'BFISL (JS Autocast): highest quarterly revenue and EBITDA'],
    ['Europe / US EBITDA margin (%)', '3.1 / (1.4)', '2.8 / (0.8)', 'US steel press breakdowns; aluminium raw-material costs'],
    ['Defence order book (₹ cr)', '10,960', '11,196', 'Includes ATAGS and CQB carbines; strong H2 inflow expected'],
    ['New orders, India manufacturing, H1 (₹ cr)', '2,107', '–', 'Defence ₹681 cr'],
    ['Net debt/equity (x, ex-QIP)', '0.45', '0.41 (Mar-26)', 'Consolidated cash ~₹4,158 cr after the QIP'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['B.N. Kalyani, Chairman & MD', 'We have received Bulk Production Clearance (BPC) for the ATAGS order with revenue recognition from Q1 FY28.', 'ppt'],
  ['B.N. Kalyani, Chairman & MD', 'We maintain expectations of revenue growth of 20-25% in FY27 for the Indian manufacturing business ... Our overseas business, where performance remains below expectations, we are conducting a strategic review to determine the best path forward.', 'ppt'],
  ['Amit Kalyani, Vice Chairman & Joint MD', 'For the second half, if you take away the inflationary impact of the top line, which could be 2%-3%, without that the EBITDA growth will be in sync with top line, maybe even a little better than that.', 'call'],
  ['Amit Kalyani, Vice Chairman & Joint MD', 'Our India manufacturing, which is today running at ... INR3,400 crores per quarter and a 22% margin, I would expect this to be well in excess of INR5,000 crores of sales by the time we come to the end of next year. And ... an accretion in margin of at least 200 to 250 basis points.', 'call'],
  ['Amit Kalyani, Vice Chairman & Joint MD', 'We have got 184 guns ... it will happen over 4 years. It will probably be 10%, then 15%, 20%, similar amount, and then whatever is left.', 'call'],
  ['Amit Kalyani, Vice Chairman & Joint MD', 'Our goal is that in the next 3 to 4 months by December, we should have a solution in place for the steel subsidiary ... take us above break-even.', 'call'],
  ['Subodh Tandale, Board member', 'All our customers are talking to us for actually blocking capacity for the next, I would say, 18 to 20 months ... at high level.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = k => F.seg[k].adjEbitda.map((e, i) => r1(e / F.seg[k].revenue[i] * 100));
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
    ['Standalone revenue growth (%)', [15, 16, 15], [19, 18, 15]],
    ['Standalone EBITDA margin (%)', [26.8, 27.5, 27.8], segM('bfl')],
    ['KSSL revenue growth (%)', [35, 35, 20], [25, 30, 20]],
    ['KSSL EBITDA margin (%)', [15, 17, 18], segM('kssl')],
    ['US EBITDA margin (%)', [3, 7, 9], segM('us')],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Forgings fire, defence and the US misfire: FY27E EPS cut 17%, FY28-29E intact; upgrade to BUY on the price fall',
  verdict: `A miss against our path: consolidated EBITDA ₹${n0(act.ebitda)} cr was ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below it as KSSL and the US plants disappointed, while standalone forgings beat on revenue. We cut FY27E EPS by ${Math.abs(Math.round((ne[0] / oe[0] - 1) * 100))}% but keep FY28-29E broadly unchanged; the target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). With the stock down ${Math.round((1 - M.price.last / prev.price) * 100)}% since our initiation, ₹${n0(M.price.last)} offers ${up}% upside: BUY (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${yoy(act.rev, ly.rev)}% YoY, +${yoy(act.rev, q1.rev)}% QoQ), ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% short of our path; EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Screener basis; company ₹778 cr, 16.0%). PAT before one-offs ~₹${n0(act.adjPat)} cr against our ₹${n0(est.pat)} cr; reported PAT ₹${n0(act.pat)} cr (-7% YoY).`,
    'Standalone was the good news: revenue +29.8% YoY to ₹2,526 cr (MOSL est. ₹2,484 cr), exports +38.9% on North American truck restocking and PV exports, tonnage +25%. Margin 25.9% (-210 bp YoY) on energy, freight and input costs, which management is recovering with a lag.',
    'The misses: KSSL revenue ₹444 cr (+11% YoY, 21% below our path) with margin down to 10.7% as ATAGS costs arrive before revenue; US plants at -1.4% EBITDA margin. ATAGS bulk production clearance has come, but revenue starts in Q1FY28 and is booked in the standalone company.',
    `What changed: FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}) on lower KSSL and US numbers and a higher tax rate; FY28E ₹${r1(ne[1])} (₹${r1(oe[1])}) as faster standalone growth (incl. ATAGS) offsets a lower US margin. The 44x Sep-28E P/E is unchanged; target ${tpChg >= 0 ? '+' : ''}${tpChg}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that India manufacturing carries the group while defence and overseas units decide the multiple. Q2 sharpened both halves: India forgings grew faster than we modelled (H1 standalone +20%, management keeps the 20-25% guidance for India manufacturing), but defence revenue recognition has slipped again and the US plants are still losing money. The board has started a strategic review of the overseas business; we do not model an outcome.',
    'Standalone: we raise growth to 19% / 18% for FY27E / FY28E (was 15% / 16%) and trim margin to 26.2% / 27.2% / 27.6% (was 26.8% / 27.5% / 27.8%): input costs are passed through with a lag and inflate revenue, which dilutes the margin even when recovered. FY28E now includes ~10% of the 184-gun ATAGS order (our estimate of the Bharat Forge share ~₹4,100 cr), booked in the standalone company. Management talks of India manufacturing at ₹5,000 cr a quarter by end-FY28 with 200-250 bp more margin; we stay below that.',
    'KSSL: FY27E growth 25% (was 35%) and margin 13% (was 15%); FY28E growth 30% (was 35%) because ATAGS goes through standalone. US: margin -0.5% / 4% / 7% (was 3% / 7% / 9%); management wants a fix for the steel plant by December and break-even within 6-12 months. Europe: CDP closes by mid-CY2027, a quarter earlier than we had. Interest and tax rise for FY27E (tax ~40%: the Q1 CDP charge is not deductible).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (44x P/E on Sep-28E EPS, derived at initiation from the stock's own forward-P/E history and the auto-component sector de-rating): the quarter moves FY27E, not the FY28-29E earnings the target rests on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The rating moves to BUY because the price has fallen from ₹${n0(prev.price)}, not because our view improved: Motilal Oswal (Neutral, ₹1,800 on 40x FY28E) is the only post-results target we found, and it is below ours. The EV/EBITDA and DCF cross-checks remain well below the P/E value.`,
    scen: [['Bear', SC.bear.tp, '37.5x: ATAGS slips again, defence margin ~10%, US truck cycle stalls'], ['Base', V.tp, '44x Sep-28E'], ['Bull', SC.bull.tp, '48x: defence on guidance, US truck upcycle, US plants at high-single-digit margin']],
  },
  risks: [
    'Defence timing: ATAGS revenue from Q1FY28 depends on the Army\'s induction pace; CQB carbines still await bulk production clearance.',
    'US Class 8 truck cycle: October orders were weak; restocking may have pulled demand forward.',
    'Overseas units: US losses persist; the strategic review of the overseas business could bring write-downs or closure costs.',
    'Input costs (steel, energy, freight) recovered with a lag; a stronger rupee hurts export realisations.',
    'Execution of the ₹1,300 cr Baramati expansion and ₹2,000 cr+ capex programme; valuation at 44x leaves little room for misses.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, analyst presentation and earnings call, results-day news and broker notes, and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs adj act ${Math.round(act.adjPat)}`);
console.log('segEst', JSON.stringify(Object.fromEntries(Object.entries(segEst).map(([k, v]) => [k, [Math.round(v.rev), Math.round(v.ebitda)]]))));
