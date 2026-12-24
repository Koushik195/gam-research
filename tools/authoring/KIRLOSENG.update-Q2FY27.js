// Kirloskar Oil Engines Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the stock fell
// 11.6% on 5-Nov, so the results reached the market after the 4-Nov close). Writes data/raw/KIRLOSENG/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/KIRLOSENG.json; old estimates are the
// initiation's (history.json). Standalone basis throughout (as the initiation); the SOTP implied multiple was re-derived on the
// revised EPS with the initiation's part multiples held (KIRLOSENG.update-Q2FY27.assump.js --mult; see _q2Why there).
// Usage: node tools/authoring/KIRLOSENG.update-Q2FY27.assump.js && node src/model.js KIRLOSENG && node tools/authoring/KIRLOSENG.update-Q2FY27.js && node src/model.js KIRLOSENG
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KIRLOSENG', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KIRLOSENG.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`KIRLOSENG model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). NSE's archive refuses automated downloads, so the results and call are taken
// from results-day reports and the Motilal Oswal results note (5-Nov-2026), which reproduces the standalone P&L and segments.
const SRC = {
  res: { t: 'KOEL Q2FY27 standalone and consolidated results, 4-Nov-2026, as reported by Investywise (4-Nov-2026) and Multibagg (5-Nov-2026)', url: 'https://www.investywise.com/kirloskar-oil-engines-q2-fy27-financial-results-announced/' },
  mb: { t: 'Multibagg, Q2FY27 results and presentation summary, 5-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/kirloskar-oil-engines-q2-margin-ppt-cmw3hskc500jp2mphmvbh0qef' },
  call: { t: 'KOEL Q2FY27 earnings call (held 4/5-Nov-2026; Rahul Sahai, CEO), as summarised by Cofacto/CompoundingAI, 5-Nov-2026', url: 'https://compoundingai.in/market-news/kirloseng-q2-fy27-earnings-call' },
  mosl: { t: 'Motilal Oswal, KOEL 2QFY27 results update, 5-Nov-2026 (segments, estimates; Buy, TP ₹2,600)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/873c1223_KOEL-20261105-MOFSL-RU-PG012.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit excluding other income) and daily prices', url: 'https://www.screener.in/company/KIRLOSENG/' },
};

// GAM Q2 estimate = the initiation's FY27E path after Q1 actuals. FY27E revenue ₹6,732 cr less Q1 ₹1,471 cr leaves ₹5,261 cr for
// Q2-Q4, split on FY26's Q2-Q4 seasonality (Q2 = 1,460 / 4,376 = 33.4%). FY27E EBITDA ₹848 cr less Q1 ₹165 cr needs 13.0% over
// Q2-Q4; the initiation had the margin "recovering in H2 as prices flow through", so Q2 12.0% and H2 13.5%. PAT adds Q1's other
// income (₹10.8 cr) and depreciation (₹41 cr), finance cost ₹2.5 cr, tax 25.5%.
const est = { rev: (6732 - 1471) * 1460 / (1460 + 1381 + 1535) };
est.ebitda = est.rev * 0.12; est.pat = (est.ebitda + 10.8 - 41 - 2.5) * 0.745; est.eps = est.pat / sh;
const act = { rev: 1739.0, ebitda: 191.1, pat: 115.2, eps: 7.91, gm: 33.9 };
const q1 = { rev: 1471.3, ebitda: 165.5, pat: 99.3, eps: 6.83 };
const ly = { rev: 1459.5, ebitda: 204.0, pat: 133.5, eps: 133.5 / sh };
const mos = { rev: 1662.9, ebitda: 216.2, pat: 139.8 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: mos.rev, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = Motilal Oswal estimate (5-Nov-2026 note)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: mos.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(mos), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: mos.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, continuing (₹)', a: act.eps, e: est.eps, c: mos.pat / sh, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path after Q1 actuals: ₹${n0(est.rev)} cr (FY26 Q2-Q4 seasonality on the ₹5,261 cr left for Q2-Q4) at a 12.0% EBITDA margin (the 13.0% needed for Q2-Q4, back-ended to H2). No poll was found: "consensus" is Motilal Oswal's pre-results estimate. Q2FY26 PAT is from continuing operations (the B2C pumps business moved to KFD on 11-Oct-2025; reported PAT ₹141 cr incl. ₹7 cr discontinued).`,
  src: [SRC.res, SRC.mb, SRC.mosl, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Powergen (₹792 cr)', g(792, 720), g(792, 678)], ['Industrial (₹381 cr)', g(381, 368), g(381, 373)], ['Distribution & aftermarket (₹293 cr)', g(293, 268), g(293, 227)], ['International (₹257 cr)', g(257, 106), g(257, 171)], ['Standalone net sales (₹1,723 cr)', g(1722.5, 1461.4), g(1722.5, 1449.3)]],
  geos: [['Domestic, standalone (₹1,466 cr)', g(1466, 1355), g(1466, 1278)], ['International, standalone (₹257 cr)', g(257, 106), g(257, 171)], ['KFD pumps, B2C (₹331 cr)', g(331, 301), 28], ['Consolidated revenue (₹2,284 cr)', g(2284, 1999.8), 17.1]],
  kpis: [
    ['Gross margin (%)', '33.9', '', '−150 bp YoY: commodities (crude, copper, aluminium, pig iron), price increases lagging on OEM contracts'],
    ['Employee cost (₹ cr)', '115', '111', '+28% YoY (merit cycle, capability hiring); other expenses ₹283 cr, +27%'],
    ['Net cash (₹ cr)', '309', '485', '₹475 cr a year ago; H1 OCF ₹40 cr (−83%), FCF −₹160 cr'],
    ['Inventory / receivable / payable days', '63 / 43 / 75', '', 'Cash conversion cycle 31 days, stable'],
    ['HyperNext data-centre order (192 MW)', 'Delayed', 'FY27', 'Delayed at the customer\'s end; revised schedule awaited (MOSL: execution from FY28)'],
    ['HHP 1,010 kVA node market share', '>30%', '', 'MHP share gains; Optiprime demand from data centres, realty, hospitality'],
    ['Arka: AUM / H1 PAT (₹ cr)', '7,781 / 11.5', '', 'Q2 PBT ₹6.1 cr; GNPA ~1%, NNPA 0.5%; investment phase to Dec-2026'],
    ['FY27 capex guidance (₹ cr)', '600-700', '', 'Rs2,100 cr programme on track; first line in FY28'],
  ],
  src: [SRC.mb, SRC.call, SRC.mosl],
};
// The page's table headers read "QoQ CC / YoY CC" (TCS pilot); for KOEL these are plain rupee growth rates (QoQ, YoY %).

const quotes = [
  ['Rahul Sahai, CEO', 'Pricing is a "detailed calculation" based on raw-material costs and what the market can absorb; inflation is recurring and we will "continue to endeavor to pass it on".', 'call'],
  ['Rahul Sahai, CEO', 'On data centres: the business only "gets real" with a qualified purchase order; the delayed order awaits a revised schedule from the customer (paraphrase).', 'call'],
  ['Management (paraphrase)', 'Q2 could mark the margin bottom, with directional improvement if commodity prices hold; operating leverage from H2FY27/FY28 as capability costs are already incurred.', 'call'],
  ['Management (paraphrase)', 'Industrial growth was held back by internal execution, not demand; international demand is broad-based across Africa, the UAE and East Asia.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { rg: [19.2, 18.0, 16.6], pg: [25, 20, 18] };
const BL = AS.businessLines, pgNew = [r1((BL.FY27E.pg / 2598 - 1) * 100), r1((BL.FY28E.pg / BL.FY27E.pg - 1) * 100), r1((BL.FY29E.pg / BL.FY28E.pg - 1) * 100)];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [['Revenue growth (%)', OA.rg, AS.revenueGrowth.map(r1)], ['Powergen growth (%)', OA.pg, pgNew], ['EBITDA margin (%)', [12.6, 13.4, 13.8], AS.ebitdaMargin]],
};
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'KIRLOSENG', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record sales, 11% margin again, and the data-centre order slips. EPS cut 5-8%; SELL retained',
  verdict: `Revenue beat, margin and PAT missed. We cut FY27-29E EPS by ${-ch(2)}-${-ch(0)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); even after a 31% fall since our initiation, the target is ${-up}% below the ₹${n0(M.price.last)} close: SELL.`,
  takeaways: [
    `Standalone revenue ₹${n0(act.rev)} cr (+19% YoY, +18% QoQ), a record, ~1% below our path but 5% above Motilal Oswal's estimate: exports +50% and distribution & aftermarket +29% made up for Industrial (+2%, execution delays).`,
    `EBITDA margin 11.0% (our 12.0%, 14.0% a year ago): gross margin −150 bp on commodity inflation with price increases lagging on OEM contracts, employee cost +28%. PAT ₹${n0(act.pat)} cr (−14% YoY) was 13% below our path and 18% below MOSL's.`,
    'The 192 MW HyperNext data-centre order, which our FY27E counted on, is delayed at the customer\'s end with no new date. H1 operating cash flow fell 83% and net cash dropped to ₹309 cr (₹485 cr in June) as inventory and receivables rose.',
    `What changed: FY27E revenue −1.7% (HyperNext moves to FY28E), EBITDA margin −70 bp to 11.9%, FY28-29E margins −50-60 bp. The SOTP method and part multiples are unchanged. The stock fell 11.6% on 5-Nov; at ₹${n0(M.price.last)} it still prices in far more than our ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter sharpens the initiation\'s debate. Demand is not the problem: Powergen +17% with share gains in MHP and >30% in the 1,010 kVA node, aftermarket +29%, exports back to +50% after a weak Q1. The problem is that growth is not reaching earnings: two quarters at ~11% margin against 13-14% a year ago, as KOEL absorbs commodity inflation, a merit cycle and capability costs ahead of the new capacity.',
    'We had assumed a recovery from Q2. Management now calls Q2 a possible bottom, conditional on commodities, and points to H2FY27/FY28 for operating leverage. We model 12.6% for H2FY27 (FY27E 11.9%) and 12.8% / 13.3% for FY28-29E; Motilal Oswal (5-Nov-2026) cut by 100-130 bp but from a higher base and still has 13.5-14.0%.',
    'The HyperNext delay matters for the thesis more than for FY27 numbers: it was the only hyperscale order backing the new HHP capacity (₹2,100 cr capex, first line in FY28). We move its billing to FY28E and keep Powergen growth at 22% / 18% for FY28-29E, but there is still no second order. KFD (pumps, +28%) is the bright spot; Arka is in an investment year (H1 PAT ₹11.5 cr), so we cut its FY27E PAT to ₹25 cr.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `Standalone 17.5x Sep-28E EPS ₹${r1(pe.metric)} + KFD 31x + Arka 0.8x book; implied ${pe.mult}x`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the SOTP and every part multiple (standalone 17.5x Sep-28E EPS from KOEL's own forward-P/E median and the capital-goods de-rating; KFD on the pump makers' P/E; Arka on residual-income P/B): the quarter changes earnings, not the evidence for the multiples. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): standalone ~₹${n0(17.5 * pe.metric)} + KFD ~₹188 + Arka ~₹82 a share. The stock closed at ₹1,802 on 4-Nov and ₹${n0(M.price.last)} on 5-Nov (−11.6%); it was ₹${n0(prev.price)} at our initiation. Motilal Oswal (Buy) cut its target to ₹2,600 from ₹2,800 on 5-Nov, valuing the core at 35x: the gap to us is mostly that multiple.`,
    scen: [['Bear', SC.bear.tp, '12x standalone: margin stays ~11-12%, HyperNext stays a one-off, Arka needs capital'], ['Base', V.tp, `SOTP, implied ${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '30.5x standalone: more data-centre orders, capacity fills, margin to ~15%, Arka at 1.3x book']],
  },
  risks: [
    'Upside: a firm HyperNext schedule or a second hyperscale order; commodity prices fall and price increases stick, lifting margin back to 13-14% faster.',
    'Upside: the street values the core at 35x (Motilal Oswal); a re-rating toward Cummins India would leave our SOTP far behind.',
    'Downside: commodity inflation persists and OEM contracts reprice slowly; CPCB IV+ price competition in gensets.',
    'Execution of the ₹2,100 cr capex with working capital rising (H1 FCF −₹160 cr, net cash ₹309 cr).',
    'Arka: low ROE through FY27 and a possible capital raise; group governance (family dispute).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, the earnings call and its same-day summaries, Motilal Oswal\'s 5-Nov-2026 results note, and the 5-Nov closing price (Screener.in daily series). The company\'s filings could not be downloaded (NSE refuses automated access), so figures are as reported on results day and quotes are from a 5-Nov summary of the call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KIRLOSENG Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
