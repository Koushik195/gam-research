// Britannia Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; call held 6-Nov morning).
// Writes data/raw/BRITANNIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BRITANNIA.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js BRITANNIA && node tools/authoring/BRITANNIA.update-Q2FY27.js && node src/model.js BRITANNIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BRITANNIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BRITANNIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`BRITANNIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). Results were filed on the evening of 5-Nov-2026; the call was held at
// ~09:00 IST on 6-Nov-2026 (transcript filed with BSE on 12-Nov-2026: cited by the call date).
const SRC = {
  call: { t: 'Britannia Q2FY27 earnings call, 6-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1407d8f7-e40c-49e3-8fee-650b592ea697.pdf' },
  ppt: { t: 'Britannia Q2FY27 analyst presentation, filed 6-Nov-2026 07:25 IST (consolidated results of 5-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d9170454-a117-4c49-833e-80a28abd2cdb.pdf' },
  bt: { t: 'Business Today, 6-Nov-2026 11:43 IST (results and share-price reaction)', url: 'https://www.businesstoday.in/markets/stocks/story/britannia-q2-results-revenue-climbs-to-rs-5542-crore-profit-rises-10-stock-reacts-566107-2026-11-06' },
  pl: { t: 'PL Capital Q2FY27 result update, 6-Nov-2026 (estimate as quoted in results-day coverage)', url: 'https://www.plindia.com/pl-research/britannia-industries-brit-in-q2fy27-result-update-demand-outlook-positive-inflationary-pressures-a-drag-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA after the Bel JV loss; daily close 6-Nov-2026)', url: 'https://www.screener.in/company/BRITANNIA/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (revenue ₹21,067 cr, EBITDA margin 17.6%, i.e. ₹3,708 cr) less the
// reported Q1 (₹5,000 cr, ₹838 cr) leaves ₹16,067 cr / ₹2,870 cr for Q2-Q4: +10.6% on Q2-Q4FY26 (₹14,530 cr) at a 17.9%
// margin. Q2 = ₹4,841 cr x 1.106; EBITDA at 17.9%; other income ₹57 cr, interest ₹24 cr and depreciation ₹85 cr (FY27E less
// Q1, spread over three quarters); tax 25.5%; minorities ~₹1 cr.
const est = { rev: 4841 * (16067 / 14530) };
est.ebitda = est.rev * (2870 / 16067); est.pat = (est.ebitda + 57 - 24 - 85) * (1 - 0.255) - 1; est.eps = est.pat / 24.087;
const act = { rev: 5598, ebitda: 1018, oi: 74, pbt: 977, pat: 721, eps: 29.93 };
const q1 = { rev: 5000, ebitda: 838, oi: 61, pbt: 797, pat: 591, eps: 24.55 };
const q2fy26 = { rev: 4841, ebitda: 951, oi: 52, pbt: 884, pat: 654, eps: 27.17 };
const pl = { rev: 5421.5, ebitda: 965, pat: 692.7 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: pl.rev, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus = PL Capital estimate' },
    { k: 'Net sales, company (₹ cr)', a: 5542, e: null, c: null, y: 5542 / 1.166, q: 5542 / 1.116, f: 'n0' },
    { k: 'Volume growth YoY (%)', a: 13, e: 9, c: null, y: -3, q: 9, f: 'pct', pp: true, note: 'GAM = initiation FY27E volume ~8-9%' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: pl.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg({ ebitda: pl.ebitda, rev: pl.rev }), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 57, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.ebitda + 57 - 24 - 85, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = PL Capital adjusted PAT' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E less reported Q1 leaves +10.6% YoY for Q2-Q4 at a 17.9% EBITDA margin. EBITDA on Screener\'s basis (after the Bel JV loss); the company\'s "profit from operations" was ₹943 cr (17.0% of net sales; Q1 15.3%). Q2FY26 volume was about −3% (management); consensus = PL Capital\'s pre-results estimate, the only one found.',
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

// Business lines and input costs: [name, QoQ %, YoY %] (the page labels the columns "QoQ CC / YoY CC" and the tables
// "Industry vertical / Geography"; for Britannia they are business lines and input-cost inflation, in rupees).
const ops = {
  verticals: [
    ['Net sales (company)', 11.6, 16.6],
    ['Volume (tonnage)', null, 13.0],
    ['Price increase taken in Q2', null, 3.5],
    ['Adjacent bakery: cake, rusk, wafers, croissant', null, 20.0],
    ['International (mid-teens)', null, 15.0],
    ['Dairy: cheese, ghee, milk drinks (double digit)', null, 10.0],
  ],
  geos: [
    ['Input cost: wheat flour', 9, -4],
    ['Input cost: refined palm oil', 11, 17],
    ['Input cost: sugar', 4, 6],
    ['Input cost: milk', 2, 16],
    ['Input cost: laminates', 7, 18],
    ['Input cost: industrial fuel', -21, 45],
  ],
  kpis: [
    ['Material cost (% of revenue)', '~60', '~58', 'Screener; Q2FY26 ~58%: gross margin down ~200 bp YoY and QoQ'],
    ['Other expenses (% of revenue)', '~18', '~21', 'Operating leverage carried the EBITDA margin'],
    ['EBITDA margin, Screener (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(q2fy26)).toFixed(1)}%: −140 bp YoY`],
    ['Profit from operations, company (%)', '17.0', '15.3', 'H1FY27 16.2%; FY26 17.0%'],
    ['E-commerce share of revenue (%)', '~7', '~6 (FY26)', 'Double digits excluding ₹5 packs (CEO)'],
    ['Biscuits share of revenue (%)', '78-80', '–', 'Adjacencies to "punch above their weight"'],
    ['Finance cost (₹ cr)', '36', '23', 'Borrowings ₹2,616 cr at Sep-26 (Mar-26 ₹1,380 cr)'],
    ['H1FY27 revenue / PAT growth (%)', '13.1 / 11.7', '–', 'Net sales ₹10,506 cr; PAT ₹1,312 cr'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Rakshit Hargave, MD & CEO', 'Yes, it is a scenario where you are seeing a high level of inflation, and inflation is there to stay.', 'call'],
  ['Vipin Kataria, CCO', 'Yes, 3.5% came through. There is more price increase in activation which is in the works ... It is going to come.', 'call'],
  ['Rakshit Hargave, MD & CEO', 'Obviously, the cost inflation is more than what, and this has only covered part of it. Our attempt with the subsequent increases is to close that gap.', 'call'],
  ['Rakshit Hargave, MD & CEO', 'There is going to be some reduction in grammage, which is going to happen, which might have some impact of volume going ahead.', 'call'],
  ['Rakshit Hargave, MD & CEO', 'September last year was a transition month ... But the impact of that on the quarter result at a cumulative quarter level would not be more than, at best, 1.5%-2%.', 'call'],
  ['Rakshit Hargave, MD & CEO', 'We have regained our shelf space. We have regained and done better on the share.', 'call'],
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
    ['Revenue growth (%)', [10, 10, 9.5], [11.7, 10, 9.5]],
    ['International growth (%)', [3, 9, 10], [7, 9, 10]],
    ['EBITDA margin (%)', [17.6, 18.3, 18.6], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Finance cost (₹ cr)', [95, 95, 95], [120, 110, 110]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, chg = (a, b) => r1((a / b - 1) * 100);
const out = {
  symbol: 'BRITANNIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volume-led beat, but gross margin is slipping and pricing lags costs. FY27E up, FY28E flat: HOLD',
  verdict: `A beat: revenue +16% on 13% volume and EBITDA 6% above our path. We raise FY27E revenue by ${chg(F.sales[0], old.sales[0])}% but EPS only ${chg(F.pat[0], old.pat[0])}% (costlier debt) and leave FY28-29E EPS within 1%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(upside))}% ${upside < 0 ? 'above' : 'below'} our target: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+15.6% YoY, +12.0% QoQ; net sales ₹5,542 cr +16.6%), the highest quarter on record and 4.6% above our ₹${n0(est.rev)} cr: volume +13% (on a −3% base) and 3.5% price. General trade, e-commerce (~7% of sales), adjacent bakery (>20%) and international (mid-teens, after a flat Q1) all grew. Management puts the GST-transition base effect at no more than 1.5-2 points.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%) beat our ₹${n0(est.ebitda)} cr (${r1(mg(est))}%) on operating leverage: other expenses fell ~3 points of revenue QoQ while material cost rose ~2 points. The margin is still 140 bp lower YoY. Owners' PAT ₹${act.pat} cr (+10.2%) beat our ₹${n0(est.pat)} cr and PL Capital's ₹693 cr.`,
    'Costs are the problem: palm oil +17% YoY, milk +16%, laminates +18%, fuel +45%, and flour +9% QoQ. The 3.5% price increase "has only covered part of it"; more is coming, mostly as grammage cuts in ₹5/₹10 packs, which take 1.5-2 months to reach shelves and will trim volume.',
    `What changed: FY27E revenue growth to 11.7% (from 10%), international to +7%; FY27E margin held at 17.6%, FY28-29E trimmed 20/10 bp; finance cost up as borrowings doubled to ₹2,616 cr. 35x Sep-28E P/E unchanged. The stock fell 3.9% on 6-Nov to ₹${n0(M.price.last)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the initiation\'s main question on volume: growth is back and broad, across general trade, rural and semi-urban, key states and e-commerce, and the ₹4.5 odd-pricing that cost share last year has gone ("we have regained our shelf space"). Revenue grew faster than we and the one available street estimate expected.',
    'It does not answer the margin question in our favour. Gross margin fell by about 2 points YoY and QoQ on Screener\'s cost lines; EBITDA margin was rescued by lower other expenses, which we do not treat as repeatable while advertising rises with competition (Malkist, Reliance\'s entry in Tamil Nadu). Management would not call a gross-margin bottom and said inflation "is there to stay". We keep FY27E EBITDA margin at 17.6% (H1 17.5%, H2 ~17.6%) and trim FY28E to 18.1% and FY29E to 18.5%.',
    `Net effect: FY27E revenue +${chg(F.sales[0], old.sales[0])}% and EBITDA +${chg(F.ebitda[0], old.ebitda[0])}%, but PAT only +${chg(F.pat[0], old.pat[0])}% as finance cost rises (₹36 cr in Q2 on borrowings of ₹2,616 cr around the ₹2,180 cr dividend); FY28-29E EPS ${chg(F.pat[1], old.pat[1])}% / ${chg(F.pat[2], old.pat[2])}%. The thesis at initiation (a good franchise priced for more than its earnings growth) stands; the stock is ${Math.abs(Math.round(upside))}% ${upside < 0 ? 'above' : 'below'} our target.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 35x Sep-28E EPS, Britannia's 49.1x median one-year-forward P/E since Apr-2021 times the FMCG sector de-rating factor (0.71), set at initiation; five weeks on, only the earnings change and the quarter gives no reason to re-rate. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% vs the 6-Nov-2026 close of ₹${n0(M.price.last)} (5-Nov: ₹4,980). Brokers value the stock at 45-50x; our target is below theirs by design (see the initiation's valuation chapter).`,
    scen: [['Bear', SC.bear.tp, '30.5x: inflation persists, grammage cuts hit volume, margin towards 16.5%'], ['Base', V.tp, '35x Sep-28E'], ['Bull', SC.bull.tp, '38x: volume holds at 9-10%, costs ease in H2, margin back to ~19%']],
  },
  risks: [
    'Upside: commodity prices ease in H2FY27 (palm oil, milk, laminates) while the price increases stick, lifting gross margin back above 42%.',
    'Upside: volume momentum (13%) persists into FY28 with adjacencies and e-commerce lifting mix.',
    'Downside: inflation outruns pricing; grammage cuts in ₹5/₹10 packs reduce tonnage and invite competitors to stay generous.',
    'Downside: competition: Malkist in crackers, Reliance\'s low-price entry in Tamil Nadu, regional brands; advertising rises.',
    'Wheat: a weak monsoon could lift flour costs into the next season (management flagged it).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and presentation, the 6-Nov-2026 earnings call, results-day news, PL Capital\'s 6-Nov estimate and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BRITANNIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
