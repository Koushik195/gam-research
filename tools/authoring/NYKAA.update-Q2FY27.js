// NYKAA Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the presentation was
// filed at 15:54 IST, after the close, and the call was held the same evening).
// Writes data/raw/NYKAA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NYKAA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NYKAA && node tools/authoring/NYKAA.update-Q2FY27.js && node src/model.js NYKAA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NYKAA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NYKAA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`NYKAA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'Nykaa Q2FY27 investor presentation, filed with BSE/NSE 4-Nov-2026 (15:54 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/90466233-b82a-40bc-ba47-5993e33d52a6.pdf' },
  call: { t: 'Nykaa Q2FY27 earnings call, 4-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1b639641-135f-4c55-a38d-d892bb382d9f.pdf' },
  eq: { t: 'Equentis, "Nykaa\'s 3-fold profit growth fails to impress D-Street", 5-Nov-2026 (post-results broker ratings and targets)', url: 'https://www.equentis.com/blog/nykaas-3-fold-profit-growth-fails-to-impress-d-street-check-what-jefferies-jp-morgan-and-others-say/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/NYKAA/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E drivers applied to Q2FY26 (YoY path, as the business is seasonal):
// Beauty GMV +27% at revenue 61.2% and EBITDA 6.0% of GMV; Fashion GMV +42% at revenue 17% and EBITDA 0.3% of GMV;
// Others revenue +20% at -55%. Below EBITDA: depreciation ₹94 cr (FY27E ₹375 cr / 4), interest ₹30 cr, other income
// ₹9 cr, tax 35%, minorities ₹1 cr.
const q2fy26 = { bGmv: 3551, fGmv: 1180, gmv: 4744, bRev: 2132, fRev: 201, rev: 2346, bE: 178, fE: -12, ebitda: 159, pat: 33, bNsv: 1981, fNsv: 346, nsv: 2340, gp: 1054 };
const q1 = { bGmv: 4105, fGmv: 1471, gmv: 5590, bRev: 2516, fRev: 253, rev: 2782, bE: 244, fE: 0.4, ebitda: 236, pat: 80, bNsv: 2371, fNsv: 451, nsv: 2835, gp: 1276 };
const act = { bGmv: 4454, fGmv: 1674, gmv: 6151, bRev: 2700, fRev: 287, rev: 3006, bE: 267, fE: 1, ebitda: 263, pat: 101, bNsv: 2536, fNsv: 509, nsv: 3064, gp: 1382, pbt: 149 };
const est = { bGmv: q2fy26.bGmv * 1.27, fGmv: q2fy26.fGmv * 1.42, oRev: (2346 - 2132 - 201) * 1.2 };
est.bRev = est.bGmv * 0.612; est.fRev = est.fGmv * 0.17; est.rev = est.bRev + est.fRev + est.oRev;
est.bE = est.bGmv * 0.06; est.fE = est.fGmv * 0.003; est.ebitda = est.bE + est.fE + est.oRev * -0.55;
est.gmv = est.bGmv + est.fGmv + 30; // Others GMV ~₹30 cr (Q2FY26: 4,744 - 3,551 - 1,180 = 13; assumed ~2x with GCC)
est.pat = (est.ebitda - 94 - 30 + 9) * 0.65 - 1;
const mg = (e, r) => e / r * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'GMV (₹ cr)', a: act.gmv, e: est.gmv, c: null, y: q2fy26.gmv, q: q1.gmv, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Beauty GMV (₹ cr)', a: act.bGmv, e: est.bGmv, c: null, y: q2fy26.bGmv, q: q1.bGmv, f: 'n0' },
    { k: 'Fashion GMV (₹ cr)', a: act.fGmv, e: est.fGmv, c: null, y: q2fy26.fGmv, q: q1.fGmv, f: 'n0' },
    { k: 'Gross margin (%)', a: mg(act.gp, act.rev), e: null, c: null, y: mg(q2fy26.gp, q2fy26.rev), q: mg(q1.gp, q1.rev), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act.ebitda, act.rev), e: mg(est.ebitda, est.rev), c: null, y: mg(q2fy26.ebitda, q2fy26.rev), q: mg(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Beauty EBITDA (₹ cr)', a: act.bE, e: est.bE, c: null, y: q2fy26.bE, q: q1.bE, f: 'n0' },
    { k: 'Fashion EBITDA (₹ cr)', a: act.fE, e: est.fE, c: null, y: q2fy26.fE, q: q1.fE, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
  ],
  note: 'GAM est. = the initiation\'s FY27E drivers applied to Q2FY26 (Beauty GMV +27%, revenue 61.2% and EBITDA 6.0% of GMV; Fashion GMV +42%, revenue 17% and EBITDA 0.3% of GMV; Others revenue +20%), then depreciation ₹94 cr, interest ₹30 cr, other income ₹9 cr, tax 35%. No pre-results consensus poll was found; post-results broker targets are in the valuation section.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // The page's column heads read "QoQ CC / YoY CC" (TCS pilot): for Nykaa these are plain QoQ / YoY growth in ₹.
  verticals: [['Beauty NSV (₹2,536 cr)', 7.0, 28], ['Fashion NSV (₹509 cr)', 12.9, 47], ['One Nykaa NSV (₹3,064 cr)', 8.1, 31], ['House of Nykaa Beauty NSV (₹535 cr)', null, 39], ['Superstore (eB2B) NSV', null, 28]],
  geos: [['Beauty GMV (₹4,454 cr)', 8.5, 25.4], ['Fashion GMV (₹1,674 cr)', 13.8, 41.9], ['Total GMV (₹6,151 cr)', 10.0, 29.7], ['Superstore GMV (₹328 cr)', null, 15], ['Fashion orders (3.3 mn)', null, 38], ['Beauty AUTC (22.1 mn)', null, 26]],
  kpis: [
    ['Beauty EBITDA margin (% of NSV)', '10.5', '10.3', '+158 bp YoY; above 10% for the first time'],
    ['Fashion EBITDA margin (% of NSV)', '0.2', '0.1', '+371 bp YoY (Q2FY26: -3.5%); marketing 22.7% of NSV vs 26.9%'],
    ['Gross margin (% of revenue)', '46.0', '45.9', '+106 bp YoY: House of Nykaa mix and ad income'],
    ['Fulfilment (% of revenue)', '10.1', '9.7 (Q2FY26)', '+47 bp YoY: warehouse investment, new labour code'],
    ['Beauty AUTC (mn)', '22.1', '17.5 (Q2FY26)', '+26% YoY; Beauty MAUV 54.1 mn (+30%); AOV ₹2,149 (+5%)'],
    ['Beauty stores', '338', '324', '+14 in Q2, +73 in a year; retail like-for-like growth "early 20s" (highest in 6 quarters)'],
    ['House of Nykaa annualised NSV (₹ cr)', '2,300+', '', '+36% YoY; Dot & Key ₹1,300 cr annualised'],
    ['Superstore onboarded retailers', '554K', '438K (Q2FY26)', '+27% YoY with a flat 2,300 BDE team'],
    ['ROCE, H1 annualised (%)', '27.3', '21.2 (FY26)', 'Capex ₹62 cr in H1 (~1% of revenue)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Falguni Nayar, Executive Chairperson, MD & CEO', 'So, clearly a good strong quarter in a period where the festive has shifted to the third quarter.', 'call'],
  ['Anchit Nayar, CEO Beauty', 'EBITDA is up 51% year-over-year and has crossed 10% EBITDA margin for the first time.', 'call'],
  ['Vishal Gupta, CEO Nykaa Distribution', 'The difference between GMV and NSV is half because of the GST-led impact ... from Q3 onwards, you will see the gap between NSV and GMV narrowing down.', 'call'],
  ['Abhijeet Dabas, CEO Nykaa Fashion', 'The long-term guidance that we have shared, which is high single digits by FY \'30 and then 10% plus in steady state ... the main area of improvement is going to be on marketing.', 'call'],
  ['Falguni Nayar, Executive Chairperson, MD & CEO', 'This is on the back of buildup of inventory for the festive season ... which will normalize by the time the festive season gets over and you come to the end of quarter 3.', 'call'],
  ['Anchit Nayar, CEO Beauty', 'Competition is not new for us ... India retail is large enough for multiple parties to coexist.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => OA.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Beauty GMV growth (%)', [27, 26, 25], seg('beauty').growth],
    ['Beauty revenue (% of GMV)', [61.2, 61.2, 61.2], seg('beauty').revPct],
    ['Fashion GMV growth (%)', [42, 32, 30], seg('fashion').growth],
    ['Fashion EBITDA (% of GMV)', [0.3, 0.9, 1.5], seg('fashion').marginPct],
  ],
};

const sotp = V.sotp.parts, part = n => sotp.find(p => p.name.startsWith(n));
const dcf = V.blend.methods.find(m => m.key === 'dcf'), ev = V.blend.methods.find(m => m.key === 'ev');
const nd = part('Net debt'), dk = part('Dot & Key');
const out = {
  symbol: 'NYKAA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins on track, Beauty growth a notch slower, Fashion faster. Target ₹360, HOLD retained',
  verdict: `Broadly in line: EBITDA 1.5% below our path (a marginal miss), PAT a touch ahead; Beauty GMV +25% was 2 pt short of our path. We cut FY27E EPS by 2% and FY28E by 1%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+28% YoY), 1.8% below our ₹${n0(est.rev)} cr; GMV ₹${n0(act.gmv)} cr (+30%). Beauty GMV grew 25% (our 27%) as part of the festive season moved into Q3, and the GST-led MRP cuts widened the GMV-NSV gap in Superstore; Fashion GMV +42% was exactly on our path.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+65% YoY; 8.7% margin, +196 bp) vs our ₹${n0(est.ebitda)} cr: a marginal miss. Beauty EBITDA crossed 10% of NSV (10.5%) and Fashion broke even (0.2% of NSV vs −3.5%). PAT ₹${n0(act.pat)} cr (+207%) beat our ₹${n0(est.pat)} cr on a lower tax rate (32% vs 35%).`,
    'Quality of growth is good: Beauty MAUV +30%, AUTC +26%, AOV +5%; store like-for-like growth "early 20s"; House of Nykaa Beauty NSV +39%. The watch-point is cash: H1 operating cash flow was negative on festive inventory, which management says unwinds by end-Q3.',
    `What changed: FY27E Beauty GMV growth 26% (was 27%), Fashion 45% (was 42%), FY27E Fashion margin 0.2% of GMV (was 0.3%). Net EPS −2% (FY27E), −1% (FY28-29E). SOTP method and multiples unchanged; target ₹${n0(V.tp)} vs ₹${n0(prev.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the margin half of our initiation case: Beauty EBITDA was exactly the 6.0% of GMV we model for FY27E, and Fashion has held breakeven for three quarters as marketing falls (22.7% of NSV vs 26.9%). Management repeated its FY30 targets (Fashion high single-digit margin, early-to-mid-teens group margin) and declined to bring them forward.',
    'The growth half is mixed. Beauty GMV growth slowed to 25% (Q1: 28%), partly timing (festive in Q3) and partly Superstore, where GST-led MRP cuts held GMV growth to 15%. Nykaa Now (15 cities, 25+ by FY27-end) and quick commerce are the swing factor for Beauty share; the call offered confidence but no data. Fashion is running ahead of us on the Nike and H&M partnerships, but it is a fifth of Beauty\'s EBITDA weight in our SOTP.',
    `Net, FY27E revenue falls 0.8% and EBITDA 1.4%; FY28-29E move by less than 1%. At ₹${r1(M.price.last)} the stock (up ~9% since our 30-Sep initiation at ₹320) trades at ~${Math.round(M.price.last / ne[1])}x FY28E EPS and ~${Math.round(M.price.last / ne[2])}x FY29E: the good news is in the price. We stay HOLD.`,
  ],
  valuation: {
    rows: [
      ['Beauty: EV/EBITDA (primary, SOTP)', `${part('Beauty').mult}x Sep-28E Beauty EBITDA ₹${n0(part('Beauty').metric)} cr`, Math.round(part('Beauty').perShare)],
      ['Fashion: EV/GMV', `${part('Fashion').mult}x Sep-28E GMV ₹${n0(part('Fashion').metric)} cr`, Math.round(part('Fashion').perShare)],
      ['Others, net debt, Dot & Key put', `Losses ₹${n0(-part('Others').value)} cr; net debt ₹${n0(-nd.value)} cr; put ₹${n0(-dk.value)} cr`, r1(part('Others').perShare + nd.perShare + dk.perShare)],
      ['Sum of the parts', 'Rounded to ₹5', V.tp],
      ['EV/EBITDA (cross-check)', `${ev.mult}x group Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts on Sep-28E) and the multiples (50x Beauty EBITDA, 1.5x Fashion GMV), set at initiation from the street's own SOTP inputs; five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 5-Nov-2026 close of ₹${r1(M.price.last)}. The DCF (₹${Math.round(dcf.value)}) still says most of the value lies beyond FY30. Post-results broker targets range from ₹260 (Citi, Sell) to ₹427 (Nomura, Buy); ours sits below the median (~₹405).`,
    scen: [['Bear', SC.bear.tp, '45x Beauty, 0.7x Fashion GMV: quick commerce and Tira/Myntra take share, Beauty growth ~21%'], ['Base', V.tp, '50x Sep-28E Beauty EBITDA + 1.5x Fashion GMV'], ['Bull', SC.bull.tp, '60x Beauty, 2.3x Fashion GMV: Beauty ~30% growth, Fashion margin to ~7.5% of NSV']],
  },
  risks: [
    'Quick commerce and horizontals (Blinkit, Zepto, Tira, Myntra) take beauty share; Nykaa Now has to scale to 25+ cities without diluting margin.',
    'Festive Q3 disappoints: management would not guide on October, and the season is judged only on full-quarter numbers.',
    'Working capital: H1 operating cash flow turned negative on inventory build; if it does not unwind by end-Q3, net debt rises.',
    'Fashion margin gains stall once Nike laps (Q4FY27) and marketing has to rise to defend share.',
    `Valuation: at ~${Math.round(M.price.last / ne[1])}x FY28E EPS the stock is sensitive to any slowdown in Beauty growth or a de-rating of consumer internet.`,
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, investor presentation and earnings call, results-day broker notes as reported on 5-Nov-2026, and the 5-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NYKAA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
