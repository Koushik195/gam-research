// MRF Q2FY27 results update (dated 11-Nov-2026, the trading day after the 10-Nov-2026 board meeting; 10-Nov was
// an exchange holiday, Diwali Balipratipada). Writes data/raw/MRF/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/MRF.json; the old estimates are the initiation's
// (history.json events[0]). Usage: node src/model.js MRF && node tools/authoring/MRF.update-Q2FY27.js && node src/model.js MRF
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MRF', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MRF.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-11';
if (M.meta.asOf !== DATE) throw new Error(`MRF model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 11-Nov-2026). MRF holds no earnings call; management's view is the press release.
const SRC = {
  res: { t: 'MRF unaudited standalone and consolidated results for the quarter ended 30-Sep-2026, BSE filing 10-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f91bf5e3-90ed-44fd-8009-0a7beb8c55fd.pdf' },
  pr: { t: 'MRF press release on the Q2FY27 results, BSE filing 10-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0f9ff4b6-6b49-43c8-a339-05ceed187255.pdf' },
  acp: { t: 'Autocar Professional, 10-Nov-2026 (cash flow, inventories, capex from the filing)', url: 'https://www.autocarpro.in/news/mrf-q2-fy27-net-profit-falls-27-percent-year-on-year-on-higher-input-costs-135841' },
  mosl: { t: 'Motilal Oswal 2QFY27 results update, 10-Nov-2026 (Sell, TP Rs1,05,400; standalone estimates)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/9b42efd6_MRF-20261110-MOFSL-RU-PG010.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (9-Nov Rs1,25,105; 11-Nov Rs1,27,125)', url: 'https://www.screener.in/company/MRF/consolidated/' },
};

// Q2FY27 actual and our implied Q2 estimate. GAM's Q2 path from the initiation (assumptions _revenueWhy/_marginWhy):
// revenue = Q2FY26 x (1 + FY27E growth 9.85%); EBITDA margin 12.2% so that H1 is ~12% (Q1 11.8%) as stated;
// depreciation, interest and other income = (FY27E less Q1) / 3 (Rs1,867 / 360 / 607 cr less Q1 448 / 88 / 195); tax 25%.
const est = { rev: 7379 * 1.0985 };
est.ebitda = est.rev * 0.122; est.dep = (1867 - 448) / 3; est.int = (360 - 88) / 3; est.oi = (607 - 195) / 3;
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Consolidated filing: RM = materials consumed + purchases of stock-in-trade + change in inventories.
const act = { rev: 8660.19, rm: 6552.57 + 10.28 - 718.86, emp: 520.83, oth: 1337.84, dep: 469.79, int: 97.32, oi: 131.39, pbt: 521.81, pat: 386.99, eps: 912.46 };
const q1 = { rev: 8415.50, rm: 5854.23 + 8.26 - 262.99, emp: 499.87, oth: 1325.50, dep: 447.67, int: 88.33, oi: 195.06, pbt: 649.69, pat: 495.35, eps: 1167.98 };
const y = { rev: 7378.72, rm: 4577.49 + 10.23 + 67.54, emp: 494.31, oth: 1103.64, dep: 445.11, int: 90.23, oi: 110.28, pbt: 700.45, pat: 527.43, eps: 1243.60 };
for (const o of [act, q1, y]) { o.ebitda = o.rev - o.rm - o.emp - o.oth; o.gp = o.rev - o.rm; }
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue growth YoY (%)', a: pch(act.rev, y.rev), e: 9.85, c: 12.0, y: 7.2, q: 9.6, f: 'pct', pp: true, note: 'Consensus = MOSL standalone estimate' },
    { k: 'Gross margin (%)', a: act.gp / act.rev * 100, e: null, c: 32.7, y: y.gp / y.rev * 100, q: q1.gp / q1.rev * 100, f: 'pct', bp: true, note: 'Consensus = MOSL standalone estimate' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 11.8, y: mg(y), q: mg(q1), f: 'pct', bp: true, note: 'Consensus = MOSL standalone estimate' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2FY26 revenue x 1.0985 (FY27E growth), EBITDA margin 12.2% (H1 ~12%, as stated at initiation), depreciation / interest / other income at a third of FY27E less Q1, tax 25%. Consolidated figures; EBITDA = revenue less raw material (materials + purchases + inventory change), employee and other expenses (Screener basis, ₹958 cr). No consensus poll was found; the consensus column is Motilal Oswal's standalone estimate (revenue ₹8,120 cr, PAT ₹390 cr vs standalone actual ₹369 cr). Q2FY26 had no exceptional items.`,
  src: [SRC.res, SRC.scr, SRC.mosl],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (a TCS-specific header): for MRF they are plain QoQ / YoY % changes.
  verticals: [
    ['Revenue', pch(act.rev, q1.rev), pch(act.rev, y.rev)],
    ['Raw material cost', pch(act.rm, q1.rm), pch(act.rm, y.rm)],
    ['Gross profit', pch(act.gp, q1.gp), pch(act.gp, y.gp)],
    ['Employee cost', pch(act.emp, q1.emp), pch(act.emp, y.emp)],
    ['Other expenses', pch(act.oth, q1.oth), pch(act.oth, y.oth)],
  ],
  geos: [
    ['EBITDA', pch(act.ebitda, q1.ebitda), pch(act.ebitda, y.ebitda)],
    ['Depreciation', pch(act.dep, q1.dep), pch(act.dep, y.dep)],
    ['Finance cost', pch(act.int, q1.int), pch(act.int, y.int)],
    ['Other income', pch(act.oi, q1.oi), pch(act.oi, y.oi)],
    ['PBT', pch(act.pbt, q1.pbt), pch(act.pbt, y.pbt)],
    ['PAT', pch(act.pat, q1.pat), pch(act.pat, y.pat)],
  ],
  kpis: [
    ['Raw material / sales (%)', r1(act.rm / act.rev * 100).toFixed(1), r1(q1.rm / q1.rev * 100).toFixed(1), `Q2FY26 ${r1(y.rm / y.rev * 100)}%; natural rubber, synthetic rubber, carbon black`],
    ['Gross margin (%)', r1(act.gp / act.rev * 100).toFixed(1), r1(q1.gp / q1.rev * 100).toFixed(1), `Gross profit flat QoQ at ₹${n0(act.gp)} cr despite +2.9% revenue`],
    ['Employee cost / sales (%)', r1(act.emp / act.rev * 100).toFixed(1), r1(q1.emp / q1.rev * 100).toFixed(1), ''],
    ['Other expenses / sales (%)', r1(act.oth / act.rev * 100).toFixed(1), r1(q1.oth / q1.rev * 100).toFixed(1), 'Logistics costs elevated (press release)'],
    ['Tax rate (%)', r1((123.60 + 11.22) / act.pbt * 100).toFixed(1), r1((146.84 + 7.50) / q1.pbt * 100).toFixed(1), ''],
    ['H1 consolidated operating cash flow (₹ cr)', '634', '1,869 (H1FY26)', 'Working capital build'],
    ['Standalone inventories (₹ cr)', '7,084 (Sep-26)', '5,338 (Mar-26)', 'Finished goods and raw material stocked up'],
    ['H1 standalone capex (₹ cr)', '1,002', '618 (H1FY26)', 'Supports our ₹2,000 cr FY27E'],
    ['Interim dividend (₹/share)', '3', '3 (Q2FY26)', 'Record date 17-Nov-2026, paid from 1-Dec-2026'],
  ],
  src: [SRC.res, SRC.pr, SRC.acp],
};

const quotes = [
  ['MRF, press release', 'The Company delivered strong double digit sales growth in the 2nd Quarter. We were able to capitalize on sustained demand for the Company\'s products from both OE and replacement segments.', 'pr'],
  ['MRF, press release', 'The steep increase in prices of raw materials due to global uncertainties adversely affected profitability during the quarter. Price increase and cost saving measures by the Company helped to mitigate cost pressures.', 'pr'],
  ['MRF, press release', 'The Company anticipates continued disruptions and volatility in commodity markets. Raw material and logistics costs are expected to remain elevated. We will continue to take measured steps to address these challenges.', 'pr'],
  ['Motilal Oswal (on management)', 'Management remains cautious about the demand outlook given the risk of a subnormal monsoon. Further, rising raw material costs and supply chain disruptions due to the ongoing Middle East conflict remain the key near-term headwinds.', 'mosl'],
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
    ['Replacement growth (%)', [10, 9, 9], [13, 8, 8.5]],
    ['OEM growth (%)', [11, 8, 8], [15, 8, 8]],
    ['Exports growth (%)', [5, 9, 9], [5, 9, 9]],
    ['EBITDA margin (%)', [12.8, 14.0, 14.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Interest (₹ cr)', [360, 365, 370], F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100), px = M.price.last;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MRF', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-10', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Price-led sales beat, but rubber still outruns pricing: margin recovery pushed out. HOLD (from BUY)',
  verdict: `Revenue beat our path by ${pch(act.rev, est.rev)}%, EBITDA missed by ${Math.abs(pch(act.ebitda, est.ebitda))}% and PAT by ${Math.abs(pch(act.pat, est.pat))}%: a margin miss. We cut FY27E EPS by ${Math.abs(epsChg[0])}% and FY28-29E by ${Math.abs(epsChg[1])}% / ${Math.abs(epsChg[2])}%, and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}. At ₹${n0(px)} the upside is ${upside}%: HOLD (from BUY).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +17.4% YoY and +2.9% QoQ, against our ~10% path: MRF cites "sustained demand" in both OE and replacement plus further price increases. H1 revenue +13.4%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−${Math.abs(pch(act.ebitda, y.ebitda))}% YoY); margin ${r1(mg(act))}% vs our ${r1(mg(est))}% and Q1's ${r1(mg(q1))}%. Raw material rose to ${r1(act.rm / act.rev * 100)}% of sales (Q1 ${r1(q1.rm / q1.rev * 100)}%, a year ago ${r1(y.rm / y.rev * 100)}%): gross profit was flat QoQ despite the higher sales.`,
    `PAT ₹${n0(act.pat)} cr (−26.6% YoY, −21.9% QoQ) after lower other income (₹131 cr vs ₹195 cr in Q1) and a 25.8% tax rate; ${Math.abs(pch(act.pat, est.pat))}% below our path. Working capital absorbed cash: H1 operating cash flow ₹634 cr vs ₹1,869 cr a year ago.`,
    `What changed: MRF expects raw material and logistics costs "to remain elevated", so the H2 margin recovery we assumed (~13.5%) slips into FY28. FY27E margin to 11.7% (from 12.8%), FY28E 13.5% (14.0%); revenue raised on pricing. The 21.5x Sep-28E P/E is unchanged; the price has risen ${r1((px / prev.price - 1) * 100)}% since initiation while the target fell, so the rating moves to HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a margin trough in H1FY27 followed by recovery as the 7-9% price increases worked through. Pricing has come through faster than we assumed (revenue +17% YoY), but raw material inflation has kept pace: raw material/sales rose another 100 bp QoQ to 67.5%, and the margin fell for a second quarter to 11.1%. The trough is later, not deeper in structure: MRF still sees demand holding in both channels.',
    'Revenue: we now model FY27E +12.9% (was +9.9%): replacement +13% and OEM +15% (OEM pass-through lags), exports +5%. H2 growth slows to ~12% YoY as the base absorbs last year\'s price rises. FY28-29E growth trimmed to ~8% as price-led growth annualises; volume assumptions (industry 4-5%) are unchanged.',
    'Margins: H2FY27E ~12.0%, FY27E 11.7% (−110 bp), FY28E 13.5% (−50 bp), FY29E 14.2% (−30 bp). The recovery needs either rubber below ~₹250/kg or one more round of price increases; neither is visible on 11-Nov. FY27E EPS falls ' + Math.abs(epsChg[0]) + '%; the Sep-28E EPS on which we value the stock falls ~2%, so the target moves little.',
    'Balance sheet: inventories rose ~₹1,750 cr in six months (standalone) and finance cost rose to ₹97 cr; we raise FY27E interest to ₹375 cr. Capex (₹1,002 cr in H1 standalone) is on track for our ₹2,000 cr. Net cash remains large.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, set at initiation from MRF's forward-P/E history and the street's 19-20x) and roll nothing forward: the quarter changes the timing of the margin recovery, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${upside}% above the 11-Nov-2026 close of ₹${n0(px)}. The stock rose 1.6% on 11-Nov (₹1,25,105 on 9-Nov; 10-Nov was an exchange holiday) and is ${r1((px / prev.price - 1) * 100)}% above the ₹${n0(prev.price)} at initiation. The only post-results target we found public by 11-Nov is Motilal Oswal's Sell at ₹1,05,400 (18x FY28E, 10-Nov); ours is higher because we value the FY28-29E margin recovery at 21.5x.`,
    scen: [['Bear', SC.bear.tp, '18x: rubber stays at ₹275-300/kg, margin ~12-13% through FY29E'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '24x: rubber eases, price increases stick, margin back to ~15.5%']],
  },
  risks: [
    'Raw material: natural rubber, synthetic rubber and carbon black stay high (Middle East conflict, crude); each 1 pt of raw material/sales is ~₹350 cr of EBITDA.',
    'Pricing: competition and Chinese imports limit further increases in replacement; OEM pass-through lags.',
    'Demand: a below-normal monsoon slows rural, two-wheeler and farm-tyre replacement (management cautious, per MOSL).',
    'Working capital: the inventory build reverses slowly, holding down cash flow; capex rises with the industry\'s capacity cycle.',
    'Upside risk: a fall in rubber prices with prices held would lift margins faster than we model.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 11-Nov-2026: the 10-Nov-2026 results filing and press release (BSE), results-day reports (Autocar Professional, Motilal Oswal 10-Nov-2026), and the 11-Nov closing price (Screener.in daily series). MRF holds no earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MRF Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${Math.round(act.ebitda)}/${act.pat}; EPS chg ${epsChg}`);
