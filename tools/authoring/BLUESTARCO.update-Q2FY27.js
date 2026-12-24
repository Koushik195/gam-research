// Blue Star Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results, declared 17:42 IST;
// earnings call the morning of 30-Oct-2026). Writes data/raw/BLUESTARCO/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target come from data/models/BLUESTARCO.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js BLUESTARCO && node tools/authoring/BLUESTARCO.update-Q2FY27.js && node src/model.js BLUESTARCO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BLUESTARCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BLUESTARCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`BLUESTARCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Oct-2026 close).
const SRC = {
  ppt: { t: 'Blue Star Q2FY27 & H1FY27 investor presentation, filed with BSE/NSE 30-Oct-2026 (revised for a typo on page 9)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9e3295d0-9d1e-40c1-89e6-eb5d1538ec46.pdf' },
  call: { t: 'Blue Star Q2 & H1 FY27 earnings call, 30-Oct-2026 morning (B Thiagarajan, MD; Nikhil Sohoni, Group CFO; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5739eb40-9265-45c2-a015-d74bd830312f.pdf' },
  res: { t: 'Q2FY27 consolidated results, declared 29-Oct-2026 17:42 IST (Sovrenn results calendar)', url: 'https://www.sovrenn.com/financial-results/blue-star' },
  news: { t: '5paisa, 30-Oct-2026: "Blue Star Q2 FY27 Results: Net Profit Rises 25.4%, Revenue Up 21%"', url: 'https://www.5paisa.com/blog/blue-star-q2-fy27-results-profit-revenue' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share price', url: 'https://www.screener.in/company/BLUESTARCO/consolidated/' },
};

// Q2FY27 actual, Q2FY26 and Q1FY27 (consolidated, Rs crore). PBT and PAT before exceptional items: Q2FY27 had a
// Rs23.02 cr gain on the MedTech sale (Screener folds it into other income, Rs39 cr = Rs16 cr + Rs23 cr); Q1FY27 a
// Rs9.17 cr property gain. PAT before exceptional = reported less the gain after 25% tax (the MedTech gain is a
// capital gain; we use 25% as an approximation).
const act = { rev: 2930.95, emp: 1935.99, up: 897.66, pe: 97.30, ebitda: 202.58, dep: 68, oi: 16, int: 17, pbt: 134.28, patR: 123.91, exc: 23.02 };
act.pat = act.patR - act.exc * 0.75; act.eps = act.pat / sh;
const q2fy26 = { rev: 2422.37, emp: 1664.21, up: 693.81, pe: 64.35, ebitda: 183.41, pbt: 132.16, pat: 98.78, dep: 43 };
q2fy26.eps = q2fy26.pat / sh;
const q1 = { rev: 3377.92, emp: 1625, up: 1689.3, pe: 63.6, ebitda: 174.95, pbt: 259.70 - 134.28, patR: 226.42 - 123.91, exc: 9.17, dep: 57 };
q1.pat = q1.patR - q1.exc * 0.75; q1.eps = q1.pat / sh;

// GAM's implied Q2 estimate: the initiation's FY27E path applied to the Q2FY26 base.
// Segment revenue = Q2FY26 segment revenue x (1 + initiation FY27E segment growth: EMP 14%, Unitary 14%, PEIS 0%).
// EBITDA margin = Q2FY26 margin (7.57%) + the initiation's FY27E change in EBITDA margin (6.65% vs 7.52% in FY26: -87 bp).
// Depreciation, other income and interest = a quarter of the initiation's FY27E (Rs226 / 58 / 60 cr); tax 25%.
const I = { g: { emp: 14, up: 14, pe: 0 }, dep: 226, oi: 58.19, int: 60, m27: init.estimates.ebitda[0] / init.estimates.sales[0] * 100, m26: 933 / 12402 * 100 };
const est = { emp: q2fy26.emp * 1.14, up: q2fy26.up * 1.14, pe: q2fy26.pe };
est.rev = est.emp + est.up + est.pe;
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev * 100 + I.m27 - I.m26) / 100;
est.pbt = est.ebitda - I.dep / 4 + I.oi / 4 - I.int / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  EMP & commercial AC (₹ cr)', a: act.emp, e: est.emp, c: null, y: q2fy26.emp, q: q1.emp, f: 'n0' },
    { k: '  Unitary products (₹ cr)', a: act.up, e: est.up, c: null, y: q2fy26.up, q: q1.up, f: 'n0' },
    { k: '  Prof. electronics & industrial (₹ cr)', a: act.pe, e: est.pe, c: null, y: q2fy26.pe, q: q1.pe, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Reported PAT ₹123.9 cr incl. the MedTech gain' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path on the Q2FY26 base: segment revenue +14% / +14% / flat, EBITDA margin 7.6% less the 87 bp FY27E margin fall we modelled (6.7%), a quarter of FY27E depreciation, other income and interest, 25% tax. Reported PAT ₹123.9 cr (+25.4% YoY) includes a ₹23.0 cr gain on the MedTech sale; before it (after 25% tax) PAT is ₹${n0(act.pat)} cr. Q1FY27 PAT before a ₹9.2 cr property gain. No pre-results consensus was found on file.`,
  src: [SRC.ppt, SRC.res, SRC.scr],
};

const segM = (r, x) => r / x * 100;
const ops = {
  // page columns read "QoQ CC / YoY CC": for Blue Star these are plain QoQ / YoY changes in rupees (shared page, TCS headers)
  verticals: [
    ['EMP & commercial AC revenue', r1((act.emp / q1.emp - 1) * 100), r1((act.emp / q2fy26.emp - 1) * 100)],
    ['Unitary products revenue', r1((act.up / q1.up - 1) * 100), r1((act.up / q2fy26.up - 1) * 100)],
    ['Prof. electronics & industrial revenue', r1((act.pe / q1.pe - 1) * 100), r1((act.pe / q2fy26.pe - 1) * 100)],
    ['Total revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)],
  ],
  geos: [
    ['EMP segment result', r1((133.15 / 111 - 1) * 100), r1((133.15 / 147.14 - 1) * 100)],
    ['Unitary segment result', r1((20.74 / 50 - 1) * 100), r1((20.74 / 42.72 - 1) * 100)],
    ['EBITDA', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)],
    ['Depreciation & amortisation', r1((act.dep / q1.dep - 1) * 100), r1((act.dep / q2fy26.dep - 1) * 100)],
    ['PAT before exceptional', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / q2fy26.pat - 1) * 100)],
  ],
  kpis: [
    ['EMP & CAC EBIT margin (%)', r1(segM(133.15, act.emp)).toFixed(1), '6.8', 'Q2FY26 8.8%: material-cost escalation not passed on; guidance 7-7.5%'],
    ['Unitary products EBIT margin (%)', r1(segM(20.74, act.up)).toFixed(1), '3.0', 'Q2FY26 6.2%; H1 2.7% vs the "at least 6.5%" FY27 target'],
    ['PEIS EBIT margin (%)', r1(segM(23.10, act.pe)).toFixed(1), '14.9', 'MedTech warranty write-back after the 31-Aug sale'],
    ['Room-AC primary growth, Q2 (%)', '~42', '~21 (value)', 'Industry 35-40%; H1 ~28-29% vs industry ~30%: share held'],
    ['Carried-forward order book (₹ cr)', '7,229', '7,764', '+1.5% YoY, (6.9%) QoQ; ~₹2,000 cr data-centre'],
    ['Net cash / (debt) (₹ cr)', '289', '~900', 'Net debt ₹417 cr a year ago; working capital lower'],
    ['Price increase (room ACs)', '~5% from Oct', '', '~13% taken vs ~18% cost rise since January: ~5% gap'],
    ['Capex FY27 guidance (₹ cr)', '~300 max', '300-350', 'H1 cash capex ~₹130 cr'],
    ['MedTech sale', '₹35.6 cr', '', 'Completed 31-Aug-2026; FY26 revenue ₹41 cr; exceptional gain ₹23.0 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['B Thiagarajan, MD', 'Q2 turned out to be a period of consolidation and a lot of initiatives undertaken in order to get back to the margin levels, specifically in the unitary cooling products.', 'call'],
  ['B Thiagarajan, MD', 'I can see that it is a tough task, but then it is a task that has to be accomplished ... the significant amount of this revenue will come from Q4 and that too in the month of March.', 'call'],
  ['B Thiagarajan, MD', 'October price increase goes through, still there will be a 5% gap. The issue is the price costs are going up still. It has not softened.', 'call'],
  ['B Thiagarajan, MD', 'You have to assume there will be competition and you have to compete. There will be aggressive competition and everybody will be interested in improving their market share.', 'call'],
  ['B Thiagarajan, MD', 'Billing will be only Rs. 2,000 cr, which will grow to Rs. 4,000 cr.', 'call'],
  ['B Thiagarajan, MD', 'Segment one, our guideline as of now continues to be 7% to 7.5% ... Yes, it can move to 8.5%. But right now, since the execution is beginning we are yet to fully experience what will happen.', 'call'],
  ['Nikhil Sohoni, Group CFO', 'You can say this quarter\'s run rate, you can take it as a normalized run rate [for depreciation].', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
// Initiation (30-Sep-2026) drivers, from that day's assumptions.json
const A0 = { segments: [{ key: 'up', growth: [14, 14, 13], marginPct: [7.9, 8.9, 9.2] }, { key: 'emp', growth: [14, 15, 13], marginPct: [7.8, 8, 8.1] }] };
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = (a, k) => a.segments.find(s => s.key === k);
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Unitary products growth (%)', seg(A0, 'up').growth, seg(A1, 'up').growth],
    ['Unitary EBITDA margin (%)', seg(A0, 'up').marginPct, seg(A1, 'up').marginPct],
    ['EMP & CAC EBITDA margin (%)', seg(A0, 'emp').marginPct, seg(A1, 'emp').marginPct],
    ['Depreciation (₹ cr)', [226, 255, 283], F.dep],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'BLUESTARCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Room-AC volumes boom, margins do not: Unitary EBIT 2.3%. FY27E EPS cut 10%, SELL retained',
  verdict: `A beat on room-AC revenue; profit before the MedTech gain beat our path by ${Math.round((act.pat / est.pat - 1) * 100)}%, but ~₹12-13 cr of that is a one-off MedTech warranty write-back and margins fell again. We cut FY27E EPS by ${Math.abs(Math.round(epsChg[0]))}% and FY28-29E by ${Math.min(...epsChg.slice(1).map(v => Math.abs(Math.round(v))))}-${Math.max(...epsChg.slice(1).map(v => Math.abs(Math.round(v))))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock has ${Math.abs(Math.round(V.upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21.0% YoY), 9% above our path: Unitary products +29.4% (room-AC primary sales ~+42% on an extended summer and pre-price-rise stocking), EMP & commercial AC +16.3% (products strong, project billing delayed).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+10.5%), margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(q2fy26))}%). Unitary EBIT fell to 2.3% (6.2%) and EMP to 6.9% (8.8%): ~13% of price rises against an ~18% cost increase since January. PEIS EBIT 23.7% was lifted by a MedTech warranty write-back.`,
    `PAT ₹123.9 cr (+25.4%) includes a ₹23.0 cr MedTech gain; before it ₹${n0(act.pat)} cr, +${Math.round((act.pat / q2fy26.pat - 1) * 100)}% YoY and ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, most of it the PEIS write-back (~₹12-13 cr, CFO). Depreciation jumped 57% to ₹68 cr, which the CFO calls the new run rate.`,
    `What changed: management keeps the "at least 6.5%" Unitary EBIT target but calls it "a tough task" that hinges on March sales; we assume 5.5% for FY27E and 50 bp less for FY28-29E. Higher Unitary growth (18%, from 14%) and a raised data-centre path do not offset it. The 23x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the initiation thesis: demand is not the problem, pricing is. Room-AC volumes are running at 20%+ (management sees ~25% revenue growth for FY27 and Blue Star held share at ~14%), yet Unitary EBIT was 2.3% after 2.9% in Q1. Management says industry capacity is 1.7-2x demand and expects no price discipline; the fix is internal (value engineering, a portfolio rejig, outsourcing up to 30% of entry-level volume, from ~15%), which takes until summer 2027 to show.',
    'We now model Unitary growth of 18% in FY27E (was 14%) but EBIT of 5.5% (was 6.5%): getting to 6.5% needs ~9% in H2 with a 5% cost gap still open and commodities still rising. FY28-29E Unitary EBIT falls 50 bp to 7.0% / 7.3%. EMP: data-centre billing of ~₹2,000 cr this year doubling in three years is better than the ~₹1,350-1,400 cr / ₹2,100 cr path at initiation, but the infrastructure book (~20% of billing) is being run down and the order book fell 7% QoQ; we keep growth at 14/15/13% and trim FY27E margin 20 bp. Depreciation rises ~₹30 cr a year on the new run rate; unallocated cost falls ₹15 cr.',
    `Net: FY27E EPS ₹${ne[0].toFixed(1)} (was ₹${oe[0].toFixed(1)}), FY28E ₹${ne[1].toFixed(1)} (was ₹${oe[1].toFixed(1)}). Sep-28E EPS moves to ₹${r1(pe.metric)}. The stock rose ~9% over the results week (₹1,499 on 23-Oct to ₹${n0(M.price.last)}), which widens the gap to our target.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (23x P/E on Sep-28E EPS, from Blue Star's own forward-P/E history since 2021 and the appliance and electrical peers' de-rating, set at initiation); one month on, only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 30-Oct-2026 close of ₹${n0(M.price.last)}: SELL. The stock trades at ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS, which prices in a quick return to 8%+ Unitary margins that management will not guide to.`,
    scen: [['Bear', SC.bear.tp, '18x: another short summer, Unitary EBIT stays 5-6%, non-DC MEP orders deferred'], ['Base', V.tp, '23x Sep-28E'], ['Bull', SC.bull.tp, '38.5x: pricing power returns in summer 2027, Unitary EBIT ~8.5-9%, DC revenue ~₹4,000 cr by FY29-30']],
  },
  risks: [
    'Upside: a hot, early summer 2027 with industry-wide price rises restores Unitary EBIT to 8%+ (management aspires to 7.5-10% for the industry).',
    'Upside: data-centre MEP margins (10-12% EBIT on a standalone basis) lift Segment 1 to 8.5% faster than we assume; US heat-pump and OEM exports scale after a trade deal.',
    'Upside: commodity prices fall, closing the ~5% cost gap without further price rises.',
    'Downside to our numbers: rural demand (monsoon shortfall), rising interest rates and consumer-finance costs slow room-AC demand; trade stocked ahead of the October price rise.',
    'Execution: delays and cost overruns in the remaining infrastructure projects.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and investor presentation, the 30-Oct-2026 earnings call, results-day news, and the 30-Oct closing price (Screener.in). Estimates exclude exceptional items (FY27: ₹32.2 cr of gains in H1).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BLUESTARCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${Math.round(act.pat)}`);
