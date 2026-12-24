// Bayer CropScience Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results; the news
// release was filed with BSE at 19:08 IST, after the close). Bayer CropScience's year ends in March (the 3-Nov release
// declares an interim dividend "for the financial year ending March 31, 2027"), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/BAYERCROP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BAYERCROP.json; old estimates are the initiation's (history.json) and the initiation
// model's FY27E lines (public/frozen/BAYERCROP.json) give our implied quarter.
// Usage: node src/model.js BAYERCROP && node tools/authoring/BAYERCROP.update-Q2FY27.js && node src/model.js BAYERCROP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BAYERCROP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAYERCROP.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BAYERCROP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`BAYERCROP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/BAYERCROP.json is not the initiation model');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const F0 = FZ.forecast.F; // the initiation's forecasts
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price for 4-Nov is Screener's weekly point (30-Oct, Rs3,256.70); the note uses the actual 4-Nov close.
const PRICE = 3249.9, PRICE_DATE = '2026-11-04', PREV_CLOSE = 3279.4;
const up = r1((V.tp / PRICE - 1) * 100);
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const GAIN = 63.9, GAIN_AT = 63.9 * 0.748; // Q1FY27 flubendiamide gain, pre-tax and after tax (as in the initiation)

// Sources (all public by the 4-Nov-2026 close). No earnings call had been held by then: quotes are from the release.
const SRC = {
  pr: { t: 'Bayer CropScience news release "Q2 and H1 results for FY 2026-27", filed with BSE 3-Nov-2026 19:08 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/856f0d7e-be06-44de-adf2-0ea023a56d6d.pdf' },
  iw: { t: 'Investywise, 3-Nov-2026 (results filing: other income, total expenses, PAT, EPS, H1 balance sheet and cash flow, dividend dates)', url: 'https://www.investywise.com/bayer-cropscience-interim-dividend-declared-financial-results-approved/' },
  ga: { t: 'Global Agriculture, 3-Nov-2026 (results and management commentary)', url: 'https://www.global-agriculture.com/crop-protection/bayer-cropscience-india-reports-19-decline-in-q2-revenue-declares-%E2%82%B990-interim-dividend/' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit; cost ratios rounded) and daily prices (4-Nov-2026 close)', url: 'https://www.screener.in/company/BAYERCROP/' },
  peers: { t: 'Peer results: Dhanuka Agritech (AgroSpectrum, 30-Oct-2026), Sumitomo Chemical India (26-Oct-2026); Elara agrochemicals Q2 preview via Global Agriculture (10-Oct-2026)', url: 'https://www.global-agriculture.com/crop-protection/weak-monsoon-and-elevated-input-costs-set-to-hit-indias-agrochemical-earnings-in-q2-fy27/' },
};

// GAM's implied Q2FY27 estimate = the path stated at initiation (assumptions _revenueWhy): H1FY27 revenue -3% on H1FY26
// (Rs3,468.0 cr) less Q1 actual (Rs1,835.0 cr). EBITDA: the initiation's FY27E EBITDA less Q1 (Rs368 cr), spread evenly
// over the remaining nine months' revenue (a 14.0% margin, as in 9MFY26). Other income, depreciation and interest: the
// FY27E line less Q1, a third of it; tax 20%.
const h1fy26 = 1914.6 + 1553.4, q1 = { rev: 1835.0, ebitda: 368, oi: 88.9, dep: 50, int: 4, pbt: 402.1, pat: 321.6 };
const m9 = (F0.ebitda[0] - q1.ebitda) / (F0.sales[0] - q1.rev);
const est = { rev: h1fy26 * 0.97 - q1.rev };
est.ebitda = est.rev * m9; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - (F0.dep[0] - q1.dep) / 3 - (F0.interest[0] - q1.int) / 3;
est.pat = est.pbt * 0.8; est.eps = est.pat / sh;
const act = { rev: 1250.7, ebitda: 218, oi: 13.4, pbt: 211.4, pat: 166.2, eps: 36.98 };
const q2fy26 = { rev: 1553.4, ebitda: 205, oi: 13.8, pbt: 200.3, pat: 152.7, eps: 33.98 };
const q1x = { rev: q1.rev, ebitda: q1.ebitda, oi: q1.oi - GAIN, pbt: q1.pbt - GAIN, pat: q1.pat - GAIN_AT }; q1x.eps = q1x.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1x.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1x.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1x), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1x.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1x.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1x.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1x.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: H1FY27 revenue −3% YoY (Q2 ₹${n0(est.rev)} cr, −1.6%), FY27E EBITDA less Q1 spread over the remaining nine months at ${r1(m9 * 100)}%, a third of FY27E other income, depreciation and interest after Q1, 20% tax. Q1FY27 other income, PBT, PAT and EPS exclude the ₹63.9 cr flubendiamide gain (reported PAT ₹321.6 cr). No Bayer-specific pre-results consensus was found; Elara's sector preview expected agrochemical revenue −7%, EBITDA −13% and PAT −31% YoY.`,
  src: [SRC.pr, SRC.iw, SRC.scr, SRC.peers],
};

// Operating metrics. The company reports one segment and gave no crop-protection / corn split for the quarter.
const g = (a, b) => r1((a / b - 1) * 100);
const h1 = { rev: 3085.7, ebitda: act.ebitda + q1.ebitda, pbt: 613.5, pat: 487.8 }, h1p = { rev: h1fy26, ebitda: 348 + 205, pbt: 535.5, pat: 278.9 + 152.7 };
const ops = {
  verticalsHead: 'Q2FY27 P&L (Q1 ex one-off gain)', geosHead: 'H1FY27 (six months to Sep-26)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Revenue', g(act.rev, q1x.rev), g(act.rev, q2fy26.rev)], ['EBITDA', g(act.ebitda, q1x.ebitda), g(act.ebitda, q2fy26.ebitda)], ['Other income', g(act.oi, q1x.oi), g(act.oi, q2fy26.oi)], ['Profit before tax', g(act.pbt, q1x.pbt), g(act.pbt, q2fy26.pbt)], ['Profit after tax', g(act.pat, q1x.pat), g(act.pat, q2fy26.pat)]],
  geos: [[`Revenue (₹${n0(h1.rev)} cr)`, null, g(h1.rev, h1p.rev)], [`EBITDA (₹${n0(h1.ebitda)} cr)`, null, g(h1.ebitda, h1p.ebitda)], [`Profit before tax (₹${n0(h1.pbt)} cr)`, null, g(h1.pbt, h1p.pbt)], [`Profit after tax (₹${n0(h1.pat)} cr)`, null, g(h1.pat, h1p.pat)], [`PAT ex flubendiamide gain (₹${n0(h1.pat - GAIN_AT)} cr)`, null, g(h1.pat - GAIN_AT, h1p.pat)]],
  kpis: [
    ['Material cost (% of revenue)', '~57', '~56', 'Q2FY26 ~66%: corn seed production yields, cost efficiencies, less sourcing from the parent (Screener, rounded)'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1x)).toFixed(1), `H1 ${r1(h1.ebitda / h1.rev * 100)}% vs ${r1(h1p.ebitda / h1p.rev * 100)}% in H1FY26`],
    ['Effective tax rate (%)', r1((act.pbt - act.pat) / act.pbt * 100).toFixed(1), r1((q1.pbt - q1.pat) / q1.pbt * 100).toFixed(1), 'Corn seed income claimed as tax-exempt agricultural income'],
    ['Operating cash flow, H1 (₹ cr)', '(632)', '–', 'Inventory (corn seed) and receivables rose; investing +₹8 cr, financing (₹321) cr'],
    ['Cash and cash equivalents (₹ cr)', '470', '1,415 (Mar-26)', 'Plus ~₹57 cr of investments; no borrowings. Fell ₹944 cr in H1'],
    ['Total equity (₹ cr)', '3,184', '2,966 (Mar-26)', 'Before the ₹404 cr interim dividend'],
    ['Interim dividend (₹/share)', '90', '90 (FY26)', 'Record date 12-Nov-2026, paid 30-Nov-2026'],
    ['Peers\' Q2 revenue growth (%)', '(19.5)', '–', 'Dhanuka +9.9%, Sumitomo Chemical India −2.4%; Elara sector preview −7%'],
  ],
  src: [SRC.pr, SRC.iw, SRC.scr, SRC.peers],
};

const quotes = [
  ['Simon Wiebusch, Vice Chairman, MD & CEO', 'Q2 reflected a challenging operating environment, with an uneven monsoon affecting sowing patterns and crop protection demand, alongside lower corn acreages.', 'pr'],
  ['Simon Wiebusch, Vice Chairman, MD & CEO', 'Against this backdrop, we remained focused on disciplined execution, strengthening our portfolio and scaling new innovations.', 'pr'],
  ['Vinit Jindal, Executive Director & CFO', 'Profit After Tax increased by 9% in Q2 and 13% in H1, supported by improved gross margins reflecting favourable production yields for corn seeds and cost efficiencies.', 'pr'],
  ['Vinit Jindal, Executive Director & CFO', 'Higher corn seed production volumes, combined with weaker market demand, resulted in increased inventory.', 'pr'],
  ['Vinit Jindal, Executive Director & CFO', 'Market liquidity pressures led to delayed collections and marginally higher receivables.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen initiation model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = FZ.research.assumptions;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth, F.salesGrowth.map(r1)],
    ['Corn seed growth (%)', A0.businessLines.cornGrowth, AS.businessLines.cornGrowth],
    ['Crop protection & other growth (%)', A0.businessLines.cropProtectionAndOtherGrowth, AS.businessLines.cropProtectionAndOtherGrowth],
    ['Treasury yield on opening cash (%)', A0.treasuryYield, AS.treasuryYield],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe'), dcf0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'dcf');
const ec = i => { const v = (ne[i] / oe[i] - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`; };
const sinceInit = Math.round((PRICE / prev.price - 1) * 100);
const mbp = i => Math.round((F.ebitda[i] / F.sales[i] - old.ebitda[i] / old.sales[i]) * 1e4);
const out = {
  symbol: 'BAYERCROP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PRICE, priceDate: PRICE_DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue falls 19%, but gross margin carries profit; cash tied up in corn seed stock. Estimates broadly unchanged, BUY retained',
  verdict: `A large revenue miss (−${Math.abs(Math.round((act.rev / est.rev - 1) * 100))}% vs our path) offset by a large margin beat: EBITDA (+${r1((act.ebitda / est.ebitda - 1) * 100)}%) and PAT (−${Math.abs(r1((act.pat / est.pat - 1) * 100))}%) landed close to our estimates. We cut revenue ~5% and raise margins ${mbp(2)}-${mbp(0)} bp; EPS moves ${ec(0)} / ${ec(1)} / ${ec(2)} (FY27-29E) and the target to ₹${n0(V.tp)} (₹${n0(prev.tp)}). At ₹${n0(PRICE)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−19.5% YoY, −32% QoQ), ${Math.abs(Math.round((act.rev / est.rev - 1) * 100))}% below our ₹${n0(est.rev)} cr: an uneven monsoon and lower corn acreage (CEO). Peers did better (Dhanuka +10%, Sumitomo −2%), so part of the fall is Bayer's own: products sold or pruned and a partner model that trades turnover for margin. H1 revenue −11%.`,
    `Margin carried the quarter: material cost ~57% of revenue (~66% a year ago) on corn seed yields, cost efficiencies and local sourcing. EBITDA ₹${n0(act.ebitda)} cr (+6% YoY), margin ${r1(mg(act))}% (${r1(mg(q2fy26)).toFixed(1)}%; our ${r1(mg(est)).toFixed(1)}%). PAT ₹${n0(act.pat)} cr (+9%) vs our ₹${n0(est.pat)} cr.`,
    'Cash went the other way: H1 operating cash outflow ₹632 cr as corn seed stock built up and dealers paid late; cash fell to ₹470 cr from ₹1,415 cr in March. The ₹90 interim dividend (₹404 cr, as last year) was still declared.',
    `What changed: FY27E revenue −8.7% (was −3%) and ~5% lower in each year; EBITDA margin ${r1(F.ebitdaMargin[0])}% / ${r1(F.ebitdaMargin[1])}% / ${r1(F.ebitdaMargin[2])}% (was 16.0 / 16.5 / 17.0%); less treasury income. 24x Sep-28E P/E unchanged. The stock is ${Math.abs(sinceInit)}% below our initiation price, which keeps it a BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a slow-growing, cash-generative business whose profit growth needs faster corn growth or a margin back near 18%, with FY27 weak on the monsoon. Q2 was worse than we assumed on revenue and much better on margin. The gross-margin gain is the fifth straight quarter of lower material cost YoY (purchases from the parent fell from ₹2,421 cr in FY25 to ₹1,341 cr in FY26 as sourcing moved to India and Asia), so we treat most of it as lasting; H1 EBITDA margin was already 19.0%, about the FY20-24 average.',
    `Revenue is the open question. We cannot split the −19.5% between weather, corn acreage and Bayer's own pruning (flubendiamide rights sold to Tagros in April, older products divested, partners replacing the field force in the East): the company reports one segment, and we found no earnings call before this note. For H2 we assume −5% on H2FY26 (was −3%), with El Niño into the rabi season and a channel short of cash; FY27E ₹${n0(F.sales[0])} cr, then +9% and +7.5%. EBITDA margin ${r1(F.ebitdaMargin[0])}% in FY27E (H2 15.0%, H2FY26 14.5%) and ${r1(F.ebitdaMargin[1])}% / ${r1(F.ebitdaMargin[2])}% in FY28-29E, still below the FY20-24 average.`,
    'Cash is the yellow flag. In FY25 slow collections (a ₹78 cr receivable provision) were one reason EPS fell 23%; now the CFO cites "market liquidity pressures", and inventory is up. Our 15% H2 margin leaves room for discounts and provisions, and FY27E treasury income falls to ~₹47 cr (3.4% of opening cash, was 4.5%). Our model returns working capital to 17% of sales by March; the December balance sheet will show whether that is happening.',
    `Why still BUY: EPS is within ±1.5% of the initiation in each year, and the share price fell ${Math.abs(sinceInit)}% before the results. At ₹${n0(PRICE)} the stock trades at ${r1(PRICE / ne[1])}x FY28E EPS with a ${r1(F.dps[0] / PRICE * 100)}% FY27E dividend yield.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric).toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (24x P/E on Sep-28E EPS: Bayer's 31.7x one-year-forward median since Apr-2021, cut for the ~20% de-rating of domestic crop-protection peers and for slightly slower growth). Five weeks on, only the earnings change: lower revenue and higher margins net to Sep-28E EPS of ₹${r1(pe.metric).toFixed(1)} (₹${r1(pe0.metric).toFixed(1)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 4-Nov-2026 close of ₹${PRICE.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (Screener.in), down ${Math.abs(r1((PRICE / PREV_CLOSE - 1) * 100))}% on the day from ₹${PREV_CLOSE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. The DCF falls to ₹${n0(dcf.value)} (₹${n0(dcf0.value)}) on the lower revenue base and stays below the price, as at initiation.`,
    scen: [['Bear', SC.bear.tp, '19x: rabi also fails, receivable write-offs return (FY25-type), margin ~16%, growth 4 pts lower'], ['Base', V.tp, '24x Sep-28E'], ['Bull', SC.bull.tp, '28x: normal rabi and 2027 monsoon, corn ~15% a year, launches scale, margin ~18.5%']],
  },
  risks: [
    'Working capital: dealers pay late and corn seed stock ages; receivable provisions or inventory write-downs would hit H2 margin and the cash pile.',
    'A second weak season: El Niño and low reservoirs cut rabi demand, taking FY27E revenue below −10%.',
    'Share loss: if the gap to peers (Dhanuka +10%) is lost share rather than pruning, our FY28-29E growth is too high.',
    'Margin: the corn yield benefit is seasonal; Chinese generic prices and a weaker rupee (imports from the parent) can reverse gross-margin gains.',
    'Tax: losing the ₹233 cr dispute over tax-exempt corn seed income would lift the tax rate. Upside: a normal rabi clears the seed stock and the margin holds near H1\'s 19%.',
  ],
  estimates,
  keyFinNote: 'FY27E PAT includes the ₹63.9 cr (pre-tax) Q1 gain on selling the flubendiamide marketing rights, ~₹10.6 a share.',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results filing and news release (filed with BSE after the close), results-day news, peers\' results (Dhanuka 30-Oct, Sumitomo Chemical India 26-Oct), Elara\'s sector preview (10-Oct) and the 4-Nov closing price (Screener.in daily series). We found no earnings call before the update date; quotes are from the news release.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BAYERCROP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ec(0)} ${ec(1)} ${ec(2)}`);
