// AIA Engineering Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results and call).
// Writes data/raw/AIAENG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/AIAENG.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js AIAENG && node tools/authoring/AIAENG.update-Q2FY27.js && node src/model.js AIAENG
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AIAENG', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AIAENG.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`AIAENG model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). The results and investor presentation were filed on 3-Nov-2026 (presentation
// signed 14:19 IST); the call was held the evening of 3-Nov-2026 (transcript filed with BSE/NSE on 6-Nov-2026: cite the call).
const SRC = {
  ppt: { t: 'AIA Engineering Q2FY27 investor presentation (consolidated), filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=19272d89-3cc9-495d-b43b-687ac40e8ffb.pdf' },
  call: { t: 'AIA Engineering Q2 and H1 FY27 earnings call, 3-Nov-2026 (Kunal Shah, ED; Sanjay Majmudar, director; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1fe99d66-4c62-4e19-b6ef-bc69cb952aa8.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excluding other income) and daily prices', url: 'https://www.screener.in/company/AIAENG/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (30-Sep-2026). FY27E: 272,000 t at Rs174/kg, Rs70 cr export
// benefits, 26.5% EBITDA margin, other income Rs408 cr, depreciation Rs127 cr, interest Rs8 cr, tax 22.5%. Less Q1FY27
// actuals (64,644 t at Rs178.4/kg, other income Rs117 cr, depreciation Rs29 cr, interest Rs0.4 cr), the remaining three
// quarters average 69,119 t at Rs172.6/kg (to reach Rs174 for the year), export benefits Rs18.4 cr, other income Rs97 cr,
// depreciation Rs32.7 cr and interest Rs2.5 cr a quarter; margin "Q2-Q4 like Q1" at 26.5%.
const est = { vol: (272000 - 64644) / 3 };
est.real = (174 * 272000 - 178.4 * 64644) / (272000 - 64644);
est.rev = est.vol * est.real / 1e4 + (70 - 14.8) / 3; est.ebitda = est.rev * 0.265;
est.pat = (est.ebitda + (408 - 117) / 3 - (127 - 29) / 3 - (8 - 0.4) / 3) * 0.775; est.eps = est.pat / sh;
const act = { vol: 61508, real: 109325 / 61508 * 100, rev: 1112.8, ebitda: 283, oi: 79, pat: 249.7, eps: 26.76 };
const q1 = { vol: 64644, real: 115324 / 64644 * 100, rev: 1168, ebitda: 308, oi: 117, pat: 301.1, eps: 32.27 };
const ly = { vol: 63159, real: 102967 / 63159 * 100, rev: 1048, ebitda: 297, oi: 99, pat: 277.4, eps: 29.73 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (t)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Realisation (₹/kg)', a: act.real, e: est.real, c: null, y: ly.real, q: q1.real, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: (408 - 117) / 3, c: null, y: ly.oi, q: q1.oi, f: 'n0', note: 'Treasury, FX gain and JV share' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the rest-of-year path implied by the initiation's FY27E (272,000 t at ₹174/kg, 26.5% EBITDA margin, other income ₹408 cr, 22.5% tax) after Q1FY27 actuals: ${n0(est.vol)} t a quarter at ₹${r1(est.real)}/kg. Realisation = product sales / tonnes. No pre-results consensus was found on public sources.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Mining volume', r1((39728 / 39228 - 1) * 100), r1((39728 / 38387 - 1) * 100)], ['Non-mining volume (cement, power)', r1((21780 / 25416 - 1) * 100), r1((21780 / 24772 - 1) * 100)], ['Total sales volume', r1((61508 / 64644 - 1) * 100), r1((61508 / 63159 - 1) * 100)]],
  geos: [['Production volume', r1((63614 / 61338 - 1) * 100), r1((63614 / 68889 - 1) * 100)], ['Realisation (₹/kg)', r1((act.real / q1.real - 1) * 100), r1((act.real / ly.real - 1) * 100)], ['Treasury income', r1((6382 / 8535 - 1) * 100), r1((6382 / 6447 - 1) * 100)]],
  kpis: [
    ['Sales volume (t)', '61,508', '64,644', 'Mining 39,728 t (+3.5% YoY), non-mining 21,780 t (−12.1% YoY); H1 126,152 t (+2.3%)'],
    ['Production (t)', '63,614', '61,338', 'Installed capacity 436,000 t a year: utilisation ~58%'],
    ['Export freight (% of sales)', '~10', '', 'Normal 7-8%; part air freight; expected back to 7-8% in Q3 (call)'],
    ['Order book (₹ cr)', '1,071', '', 'At 1-Oct-2026; large orders in the last month of Q2 (call)'],
    ['Net working capital (days)', '~129', '', 'Raw material 41, WIP and finished goods 79, receivables 87 days'],
    ['Other income (₹ cr)', '71.7', '110.5', 'Treasury ₹63.8 cr (₹85.4 cr), FX gain ₹7.9 cr (₹25.2 cr); plus JV share ₹6.9 cr'],
    ['Effective tax rate (%)', '24.3', '23.8', ''],
    ['Capex, H1 (₹ cr)', '86', '50', '~₹250 cr more in H2 (corporate-house land, maintenance)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sanjay Majmudar, director', 'The primary reason for this decline on an operating EBITDA level basis is a steep increase in the cost of export freight ... freight costs have gone astronomically high in the current quarter.', 'call'],
  ['Kunal Shah, ED', 'So what I\'m trying to tell you is that this year looks to be continuing to be flat ... We get back to 25,000, 30,000 tons from next year onwards. That\'s the current plan.', 'call'],
  ['Kunal Shah, ED', 'We are not guiding this as a volume target, but this is what internally that we are working on and looks to be within the realm of possibility.', 'call'],
  ['Kunal Shah, ED', 'We don\'t expect any further duty-related reduction anymore ... we are at the absolute bottom, if I were to call that.', 'call'],
  ['Kunal Shah, ED', 'At one mine the trials have been delayed and the other has gone in for a reiteration, they went for a redesign.', 'call'],
  ['Sanjay Majmudar, director', 'In a normal scenario, it should not be more than 7%, 8% ... We expect this to come down to that 7%, 8% range in this quarter.', 'call'],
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
    ['Sales volume (000 t)', [272, 292, 312], [260, 280, 300]],
    ['Realisation (₹/kg)', [174, 175, 177], [176, 175, 177]],
    ['Other income (₹ cr)', [408, 417, 475], F.otherIncome.map(Math.round)],
    ['Tax rate (%)', [22.5, 22.5, 22.5], [23.5, 22.5, 22.5]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'AIAENG', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Freight and flat volumes: a clear miss. Estimates cut 6-8%; the 17% fall since initiation takes us to HOLD',
  verdict: '',
  takeaways: [
    `Volume 61,508 t (−2.6% YoY, −4.8% QoQ) against our ~69,100 t: the Chilean customer's mine stopped for almost two months, a 50% Mexican import duty cost some tonnes, and non-mining fell 12% YoY ("timing"). Revenue ₹${n0(act.rev)} cr (+6.2% YoY) at ₹177.7/kg on freight pass-through.`,
    `EBITDA ₹283 cr, margin 25.4% (Q1 26.4%, our 26.5%): export freight ~10% of sales vs a normal 7-8%, partly air freight, not fully passed through. Other income fell to ₹79 cr (₹99 cr a year ago) on lower treasury and FX gains; PAT ₹${n0(act.pat)} cr (−10% YoY) vs our ₹${n0(est.pat)} cr.`,
    'Management now calls FY27 flat on volume and, for the first time, sets an internal (not guided) plan of +25,000-30,000 t a year from FY28; it says duty losses have bottomed. NGDS/liner trials slipped again: one delayed, one redesigned, no update next quarter.',
    'What changed: FY27E volume 260,000 t (was 272,000), FY28-29E 280,000 / 300,000 t; margin 26.0% / 26.5% / 26.5% (50 bp lower); treasury yield 6.25%. The 24.5x Sep-28E P/E is unchanged. The stock fell 11% over 3-4 Nov, so the lower target now sits above the price: HOLD (was SELL).',
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that AIA\'s volume problem was not yet solved and that the street\'s FY28E (~305,000 t) needed trial wins that had not come. Q2 confirms it: H1 volume is up only 2%, the Chilean order paused with its mine, and both NGDS trials slipped. What is new is management\'s 25-30k t a year internal plan from FY28, framed as achievable even without the trials ("NGDS ... we can assume that as a top-up"). We give it partial credit: +20,000 t a year.',
    'Margins were hit by freight, which management says was "a little abnormal" at ~10% of sales. If it normalises to 7-8%, ~200-300 bp of margin returns, but it has said that for two years while Red Sea and Hormuz disruption persisted. We model only a partial H2 recovery (FY27E 26.0%) and 26.5% after, below FY26\'s 28.5%.',
    `Earnings: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr) assumes H2 PAT of ₹${n0(F.pat[0] - 550.8)} cr, ~₹${n0((F.pat[0] - 550.8) / 2)} cr a quarter, above Q2's ₹250 cr as freight eases and volume returns to H2FY26 levels. Treasury income is lower (6.25% yield, was 6.5-6.75%) and tax higher in FY27E (23.5%).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (24.5x P/E on Sep-28E EPS, derived at initiation from AIA's own forward-P/E history and the capital-goods de-rating): the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 6.0% on 3-Nov (results were filed during trading) and 5.0% on 4-Nov, from ₹3,607 on 2-Nov; it was ₹${n0(prev.price)} at our initiation. Under the house rule (BUY ≥ +15%, SELL < −5%) the rating moves to HOLD on price, not on a better view of the business.`,
    scen: [['Bear', SC.bear.tp, '20.5x: trials fail, volume stuck near 260,000 t, margin ~24%'], ['Base', V.tp, '24.5x Sep-28E'], ['Bull', SC.bull.tp, '29x: NGDS conversions, 25-30k t a year plus trial volume, margin back to 28%']],
  },
  risks: [
    'Volume: trials keep slipping and the 25-30k t a year plan is not delivered; more trade duties (Mexico, US Section 232, anti-dumping).',
    'Freight and shipping disruption (Red Sea, Hormuz) stay elevated, holding margin near 25%; ferrochrome costs.',
    'Customer concentration in mining: mine stoppages (as at the Chilean customer in Q2) move quarterly volume.',
    'Treasury: lower yields or mark-to-market losses on ~₹4,800 cr of debt funds and bonds; rupee appreciation.',
    'Upside risk to our HOLD: a large NGDS conversion in South American copper or gold would lift volume and the multiple.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 3-Nov-2026 earnings call, and the 4-Nov closing price (Screener.in daily series). Post-results broker targets were not found on public sources.',
  sources: Object.values(SRC),
};
out.verdict = `A miss: revenue 8% and PAT 16% below our path as volume fell and export freight hit ~10% of sales. We cut FY27-29E EPS by ${Math.round(Math.min(...ne.map((v, i) => (1 - v / oe[i]) * 100)))}-${Math.round(Math.max(...ne.map((v, i) => (1 - v / oe[i]) * 100)))}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; after the stock's fall to ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: HOLD (was SELL).`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AIAENG Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${Math.round(est.vol)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100))}`);
