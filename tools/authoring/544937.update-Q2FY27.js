// National Stock Exchange of India (544937) Q2FY27 results update, dated 4-Nov-2026: the trading day after the
// 3-Nov-2026 results (board meeting and press release in the evening of 3-Nov; earnings call 3-Nov-2026).
// Writes data/raw/544937/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/544937.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js 544937 && node tools/authoring/544937.update-Q2FY27.js && node src/model.js 544937
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = '544937';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  bt: { t: 'Business Today, "NSE Q2 results: net profit jumps 23% to Rs2,578 crore", 3-Nov-2026 19:20 IST (NSE press release figures, MD & CEO quotes)', url: 'https://www.businesstoday.in/markets/story/nse-q2-results-net-profit-jumps-23-to-rs2578-crore-trading-volumes-lift-revenue-565493-2026-11-03' },
  call: { t: 'NSE Q2FY27 earnings call, 3-Nov-2026 (management remarks as reported; paraphrased)', url: '' },
  btPre: { t: 'Business Today, broker targets ahead of results, 3-Nov-2026 13:10 IST', url: 'https://www.businesstoday.in/markets/stocks/story/nse-shares-get-buy-ahead-of-q2-results-today-heres-target-price-565356-2026-11-03' },
  ipo: { t: 'IndiaIPO, broker reactions to Q2 (JPMorgan, Jefferies, Macquarie, Morgan Stanley), 4-Nov-2026', url: 'https://www.indiaipo.in/news/detail/nse-share-price-morgan-stanley-jefferies-macquarie-jpmorgan-targets-post-q2-results' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/NSE/consolidated/' },
  rhp: { t: 'NSE Red Herring Prospectus, 10-Sep-2026 (Q1FY27 and Q2FY26 KPIs)', url: '' },
};

// GAM's implied Q2 estimate = the initiation's FY27E build (assumptions.revenueBuild at 30-Sep-2026): FY27E average
// ADTV over 248 trading days (options premium Rs62,000 cr, cash Rs1.25 lakh cr, futures Rs1.45 lakh cr) less Q1's
// actual 60 days gives the rest-of-year average, applied to Q2's 65 days at the initiation's rates (options
// Rs70.5, cash Rs6.05, futures Rs3.90 per Rs1 lakh); non-transaction revenue Rs3,850 cr less Q1's Rs938 cr spread
// pro rata by days; EBITDA margin 77%; PAT adds Q1's other income (Rs784 cr), less Q1 depreciation (Rs163 cr), 25% tax.
const restAvg = (fy, q1) => (fy * 248 - q1 * 60) / 188;
const est = {};
est.prem = restAvg(62000, 64351.78); est.cashA = restAvg(125000, 135948.73); est.futA = restAvg(145000, 153078.9);
est.opt = est.prem * 65 * 0.000705; est.cash = est.cashA * 65 * 0.0000605; est.fut = est.futA * 65 * 0.000039;
est.txn = est.opt + est.cash + est.fut + (30 - 8.92) * 65 / 188; est.non = (3850 - 937.79) * 65 / 188;
est.rev = est.txn + est.non; est.opex = est.rev * 0.23; est.ebitda = est.rev - est.opex; est.oi = 784;
est.pat = (est.ebitda - 163 + est.oi) * 0.75; est.eps = est.pat / sh;
// JPMorgan's estimate, implied from its 4-Nov note (revenue 4% ahead, operating EBITDA 5.5% ahead, PAT 3.5% ahead).
const jpm = { rev: 4067 / 1.04, ebitda: 3079 / 1.055, pat: 2578 / 1.035 };
const act = { rev: 4067, txn: 3035, opt: 2216, non: 4067 - 3035, opex: 987, ebitda: 3079, oi: 521, pat: 2578, eps: 10.41 };
const q1 = { rev: 4560, txn: 3623, opt: 2744, non: 938, opex: 1014, ebitda: 3546, oi: 784, pat: 3120, eps: 12.61 };
const y = { rev: 3677, txn: 2789, opt: null, non: 3677 - 2789, opex: 2192, ebitda: 1484, oi: 1718, pat: 2098, eps: 8.48 };
const mg = o => o.ebitda / o.rev * 100;
jpm.mg = jpm.ebitda / jpm.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'JPMorgan est.', 'Var. vs JPM', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: jpm.rev, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Transaction charges (₹ cr)', a: act.txn, e: est.txn, c: null, y: y.txn, q: q1.txn, f: 'n0' },
    { k: '  of which equity options (₹ cr)', a: act.opt, e: est.opt, c: null, y: null, q: q1.opt, f: 'n0' },
    { k: 'Non-transaction revenue (₹ cr)', a: act.non, e: est.non, c: null, y: y.non, q: q1.non, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: jpm.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: jpm.mg, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: jpm.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the Q2 path implied by the initiation's FY27E build: rest-of-year average ADTV after Q1 (options premium ₹${n0(est.prem)} cr, cash ₹${n0(est.cashA)} cr, futures ₹${n0(est.futA)} cr) over 65 trading days at the initiation's rates, EBITDA margin 77%, Q1 other income and depreciation, 25% tax. JPMorgan est. implied from its 4-Nov note (revenue +4%, operating EBITDA +5.5%, PAT +3.5% vs its estimates); no published consensus poll was found. Q2FY26 expenses include a ₹1,297 cr provision for SEBI settlement fees (colocation/dark fibre); before it, Q2FY26 EBITDA was ~₹2,781 cr (margin ~75.6%). Q2FY26 other income included one-off gains. Q2FY27 options charges are derived from the premium ADTV of ₹47,977 cr.`,
  src: [SRC.bt, SRC.scr, SRC.ipo, SRC.rhp],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here the left carries revenue lines and the right ADTV by segment: QoQ and YoY growth (%, reported terms).
const pc = (a, b) => (a == null || b == null ? null : r1((a / b - 1) * 100));
const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, y.rev)],
    ['Transaction charges', pc(act.txn, q1.txn), pc(act.txn, y.txn)],
    ['  Equity options', pc(act.opt, q1.opt), null],
    ['  Cash market', pc(474, 502.32), null],
    ['  Equity futures', pc(328, 367.48), null],
    ['Non-transaction revenue', pc(act.non, q1.non), pc(act.non, y.non)],
    ['  Listing services', null, 70],
    ['  Data feed and terminals', null, 43],
  ],
  geos: [
    ['Cash market ADTV', pc(118377, 135949), 24],
    ['Equity futures ADTV', pc(124574, 153079), null],
    ['Equity options premium ADTV', pc(47977, 64352), 3],
    ['Operating EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, y.ebitda)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
  ],
  kpis: [
    ['Options premium ADTV (₹ cr)', '47,977', '64,352', '−25% QoQ, +3% YoY; options charges ₹2,216 cr (Q1 ₹2,744 cr)'],
    ['Cash market ADTV (₹ cr)', '1,18,377', '1,35,949', '+24% YoY; cash charges ~₹474 cr'],
    ['Equity futures ADTV (₹ cr)', '1,24,574', '1,53,079', 'STT on futures raised from Apr-2026'],
    ['Effective options share (%)', '~70', '68.5', 'Management, adjusting for expiry-day holidays'],
    ['Implied options rate (₹ per ₹1 lakh premium)', '71.1', '71.1', 'Pricing unchanged'],
    ['Operating EBITDA margin (%)', '75.7', '77.8', 'H1FY27 77% (press release)'],
    ['Total expenditure incl. depreciation (₹ cr)', '1,161', '1,177', 'Q2FY26 ₹2,354 cr incl. ₹1,297 cr SEBI provision'],
    ['Employee / technology cost growth YoY (%)', '+18 / +22', '–', 'Technology ~32% of expenditure'],
    ['Colocation racks', '~1,870', '–', '~800 added since Jan-2025'],
    ['H1FY27 PAT (₹ cr)', '5,698', '–', '+13% YoY; total income ₹9,807 cr (+9%)'],
  ],
  src: [SRC.bt, SRC.call, SRC.scr, SRC.rhp],
};

const quotes = [
  ['Ashishkumar Chauhan, MD & CEO', 'Q2FY27 was a momentous quarter for us as we successfully completed the listing.', 'bt'],
  ['Ashishkumar Chauhan, MD & CEO', 'The listing milestone marked an important phase in our evolution.', 'bt'],
  ['Management (paraphrased)', 'Effective market share in index options was close to 70% in Q2 after adjusting for expiry-day holidays; NSE holds close to 100% of single-stock options.', 'call'],
  ['Management (paraphrased)', 'Cash-market activity matters more for the settlement pricing of expiring index options than for volumes; more cash-market expansion is expected after the December closing auction session.', 'call'],
  ['Management (paraphrased)', 'Regulatory easing by SEBI (margin rules, securities lending and borrowing) should simplify the business and widen the cash market; expiry changes in commodities start with crude oil options.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Options premium ADTV (₹ \'000 cr)', [62.0, 68.2, 75.0], [57.0, 63.8, 70.2]],
    ['Cash ADTV (₹ \'000 cr)', [125.0, 137.5, 151.3], [123.5, 132.0, 145.2]],
    ['Futures ADTV (₹ \'000 cr)', [145.0, 153.7, 162.9], [131.5, 132.5, 140.5]],
    ['Non-transaction revenue (₹ \'00 cr)', [38.5, 42.4, 46.6], [40.0, 44.0, 48.4]],
    ['EBITDA margin (%)', [77.0, 77.0, 77.0], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ups = r1(V.upside);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: ups, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Options volumes slump in Q2; costs hold the margin. Estimates cut ~5%, downgrade to SELL on price',
  verdict: `A miss against our path (options premium ADTV −25% QoQ), a beat against the street on cost control. We cut FY27-29E EPS by ${Math.min(...[0, 1, 2].map(i => Math.abs(epsChg(i))))}-${Math.max(...[0, 1, 2].map(i => Math.abs(epsChg(i))))}% and the target by ${r1(Math.abs(V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} (up from ₹${n0(prev.price)} at initiation) the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL (was HOLD).`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (+10.6% YoY, −10.8% QoQ), 13% below our implied ₹${n0(est.rev)} cr and ~4% above JPMorgan. The gap is all equity options: premium ADTV ₹47,977 cr (Q1 ₹64,352 cr, +3% YoY) cut options charges to ₹2,216 cr from ₹2,744 cr; cash ADTV ₹1.18 lakh cr (+24% YoY) and futures ₹1.25 lakh cr also fell QoQ.`,
    `Costs were the good news: operating expenses ₹${n0(act.opex)} cr (Q1 ₹1,014 cr), so EBITDA margin held at 75.7% (Q1 77.8%) on 11% less revenue. Other income fell to ₹${n0(act.oi)} cr (Q1 ₹784 cr). PAT ₹${n0(act.pat)} cr (+23% YoY on a base with the ₹1,297 cr SEBI provision; −17% QoQ) vs our ₹${n0(est.pat)} cr.`,
    'Non-transaction revenue ₹1,032 cr (+10% QoQ): listing +70% YoY, data feeds +43%; colocation racks ~1,870. Management puts the effective index-options share near 70% after expiry-day holidays, versus 68.5% in Q1.',
    `What changed: we lower FY27E options premium ADTV to ₹57,000 cr (from ₹62,000 cr), futures to ₹1.315 lakh cr (from ₹1.45 lakh cr) and the margin to ~76.2% (from 77%); FY27E PAT −${r1(Math.abs(F.pat[0] / old.pat[0] - 1) * 100)}%. Method and multiple unchanged (32x Sep-28E P/E). The downgrade is mostly the price: the stock is 3% above our initiation price while the target is 5% lower.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called equity options the swing factor (≈60% of revenue) and flagged the share loss to BSE and the higher STT as the risks. Q2 was that risk showing up in volumes rather than share: premium ADTV fell 25% QoQ while NSE\'s effective share held near 70%. Pricing is intact (implied ₹71.1 per ₹1 lakh of premium) and the cash market, which management is building through the closing auction session and SEBI\'s easing, grew 24% YoY.',
    `We rebuild FY27E from H1 actuals (revenue ₹8,627 cr) and assume H2 options premium ADTV of ~₹58,000 cr (between Q2's ₹47,977 cr and Q1's ₹64,352 cr), cash ₹1.20 lakh cr and futures ₹1.25 lakh cr; FY28-29E grow 10% (options, cash) and 6% (futures) a year from that run-rate. Non-transaction revenue rises to ₹4,000 cr (listing and data). FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr), EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% with costs held near ₹1,000 cr a quarter.`,
    `The street (JPMorgan, Jefferies, Macquarie, Morgan Stanley, Centrum; targets ₹1,975-2,315) read the quarter as a cost-led beat and stayed at Buy/Overweight. We agree costs are well run, but at ₹${n0(M.price.last)} the stock trades at ${r1(M.price.last / ne[0])}x FY27E and ${r1(M.price.last / ne[1])}x FY28E EPS, above the 32x Sep-28E we think a monopoly-like but options-dependent exchange deserves, with volumes now below our initiation path.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32x P/E on Sep-28E EPS, set at initiation as the capital-market peer set's median one-year-forward P/E, as NSE's own trading history is thin) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}: SELL by the house rule (below −5%). The stock closed at ₹1,803.80 on results day and ₹${n0(M.price.last)} on 4-Nov.`,
    scen: [['Bear', SC.bear.tp, '27x: SEBI curbs weekly options further, BSE takes more share, futures stay weak'], ['Base', V.tp, '32x Sep-28E'], ['Bull', SC.bull.tp, '46x: options share and volumes recover, cash, data and colocation scale']],
  },
  risks: [
    'Upside: options volumes recover faster than our H2 ₹58,000 cr premium ADTV (each ₹5,000 cr of FY28E premium ADTV ≈ ₹870 cr of revenue, ~4% of EPS).',
    'Upside: the street\'s higher multiples (every post-results broker note we found is Buy/Outperform/Overweight, ₹1,975-2,315) can keep the stock above our fair value for long.',
    'Downside: further SEBI action on weekly index options or STT; BSE share gains in index options.',
    'Regulatory and legal: SEBI settlement matters (colocation, dark fibre), technology outages and penalties.',
    'Other income: treasury yields and clearing-fund float drive ~15-20% of PAT.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and press release, the 3-Nov earnings call, results-day news and broker comment, and the 4-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);
