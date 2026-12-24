// NBCC Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results).
// Writes data/raw/NBCC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/NBCC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NBCC && node tools/authoring/NBCC.update-Q2FY27.js && node src/model.js NBCC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NBCC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NBCC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = { revenueGrowth: [9, 15, 14], ebitdaMargin: [5.8, 6.0, 6.3], realEstate: [250, 450, 800] }; // initiation drivers
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`NBCC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). Results and presentation filed 5-Nov-2026 (presentation signed
// 20:43 IST); the call was held 6-Nov-2026 at 11:00 IST (transcript filed with NSE/BSE later: cite the call date).
const SRC = {
  ppt: { t: 'NBCC Q2FY27 & H1FY27 results presentation, filed with NSE/BSE 5-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4c4623b3-c09e-47e8-90e2-248588468621.pdf' },
  call: { t: 'NBCC Q2FY27 earnings call, 6-Nov-2026 11:00 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ffb89fc1-4d3e-46c2-be1f-c041795264b4.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily prices', url: 'https://www.screener.in/company/NBCC/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (revenue Rs14,049 cr, EBITDA Rs815 cr, other income Rs256 cr,
// depreciation Rs13 cr) less Q1 actuals (revenue Rs2,260 cr, EBITDA Rs155 cr, other income Rs61 cr, dep Rs4 cr)
// leaves Rs11,789 cr for Q2-Q4, +12.3% on Q2-Q4 FY26 (Rs10,496 cr). Q2 = Q2FY26 x 1.123; EBITDA margin = the
// remaining EBITDA over the remaining revenue (5.6%); other income and depreciation a third of the remainder;
// tax 25.2% (before minorities; the reported PAT line includes HSCL's minorities).
const remRev = 14049 - 2260, growth = remRev / (2914 + 3022 + 4560), remM = (815 - 155) / remRev;
const est = { rev: 2914 * growth };
est.ebitda = est.rev * remM; est.oi = (256 - 61) / 3; est.dep = (13.5 - 4) / 3;
est.pbt = est.ebitda + est.oi - est.dep; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat * 0.984 / 269.66;
const act = { rev: 3395.78, ebitda: 225.16, oi: 60, pbt: 282.03, pat: 209.85, eps: 0.76 };
const q1 = { rev: 2260, ebitda: 154.94, oi: 61, pbt: 212.79, pat: 158.01, eps: 0.57 };
const ly = { rev: 2913.94, ebitda: 104.59, oi: 103, pbt: 204.75, pat: 156.69, eps: 0.57 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT incl. minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual leaves +${r1((growth - 1) * 100)}% growth for Q2-Q4 on the year before, at a ${r1(remM * 100)}% EBITDA margin; other income and depreciation a third of the FY27E remainder; tax 25.2%. EPS is after minorities (about 1.6% of PAT). No pre-results consensus found on file.`,
  src: [SRC.ppt, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // the page labels these two tables "Industry vertical" / "Geography" with QoQ/YoY columns: used here for the
  // consolidated P&L and the standalone vs subsidiary split (growth in %, not constant currency)
  verticals: [
    ['Consolidated revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['Consolidated EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['Other income', pc(act.oi, q1.oi), pc(act.oi, ly.oi)],
    ['Profit before tax', pc(act.pbt, q1.pbt), pc(act.pbt, ly.pbt)],
    ['Net profit (incl. minorities)', pc(act.pat, q1.pat), pc(act.pat, ly.pat)],
  ],
  geos: [
    ['Standalone revenue (NBCC)', pc(2889.62, 1823.04), pc(2889.62, 2097.25)],
    ['Subsidiaries revenue (HSCC, HSCL, NSL)', pc(3395.78 - 2889.62, 2260 - 1823.04), pc(3395.78 - 2889.62, 2913.94 - 2097.25)],
    ['Standalone EBITDA', pc(219.03, 159.9), pc(219.03, 86.24)],
    ['Standalone PAT', pc(225.24, 150.65), pc(225.24, 172.55)],
  ],
  kpis: [
    ['Order book, consolidated (₹ cr)', '1,26,181', '1,26,964', 'NBCC 1,12,181; HSCC 6,684; HSCL 6,979; NSL 333. Redevelopment 53% / PMC 47%'],
    ['Running (awarded) projects (₹ cr)', '33,102', '33,241', 'Only 26% of the book is on site; ~₹40,000 cr targeted by Mar-27'],
    ['New business secured, NBCC (₹ cr)', '2,965', '1,211', 'H1 consolidated ₹5,159 cr vs ₹50,000-60,000 cr FY27 target'],
    ['Works awarded to contractors, NBCC (₹ cr)', '1,185', '1,352', 'H1 consolidated ₹3,166 cr; ₹15,000-16,000 cr guided for H2 incl. Supertech ₹9,600 cr'],
    ['Marketing fee (₹ cr)', '~12', '88', 'H1 ~₹100 cr; H2 another ~₹100 cr, FY28 ~₹250 cr guided'],
    ['Standalone EBITDA margin (%)', '7.6', '8.8', 'Q2FY26: 4.1%'],
    ['Land parcels sold in Q3 (₹ cr)', '433', '–', 'Jaipur, book value ~₹195 cr; revenue and ~₹239 cr profit to be booked in Q4'],
    ['Employees', '1,117', '1,182 (Sep-25)', 'Standalone H1 revenue per employee ₹4.2 cr (₹3.2 cr)'],
    ['Interim dividend (₹/share)', '0.25', '0.15', 'Second interim for FY27; H1 total ₹0.40'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['K. P. Mahadevaswamy, CMD', "I'm assuring we will achieve INR 13,000-14,000 on standalone basis. Usually, our first and second quarter will be in a slow pace.", 'call'],
  ['Anjeev Kumar Jain, Director (Finance)', 'No one-off. It is perennial income. It will come up. Because our stand is like that, we work on a fixed cost structure.', 'call'],
  ['Anjeev Kumar Jain, Director (Finance)', 'In Q3 itself, we conducted sale of two land parcels, and ... we are going to book approximately INR 433 crores of the revenue from sale of land parcel.', 'call'],
  ['K. P. Mahadevaswamy, CMD', 'Q4, we are going to get because it has to be realized once. Already we sell it, we are going to get the cash in Q3, but the turnover as well as profit will be booked in the Q4.', 'call'],
  ['K. P. Mahadevaswamy, CMD', 'INR 15,000-16,000 there on top line, around INR 1,100-1,200 on PAT.', 'call'],
  ['K. P. Mahadevaswamy, CMD', 'MAHAPREIT could not take up, and Jammu & Kashmir also got delayed ... due to approvals and the financial arrangement, it is getting delayed.', 'call'],
  ['K. P. Mahadevaswamy, CMD', 'H2, we\'ll going to get another INR 100 crores. And next year, around 20-25% increase and INR 250 crore we\'ll going to get through marketing.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const RE = ['FY27E', 'FY28E', 'FY29E'].map(y => A.businessLines[y].realEstate);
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
    ['Revenue growth (%)', A0.revenueGrowth, A.revenueGrowth],
    ['Real estate revenue incl. land sales (₹ cr)', A0.realEstate, RE],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'NBCC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Operating leverage shows up at last; land sales lift FY27E. Target to ₹80, HOLD on a fully priced stock',
  verdict: `A clear beat: revenue +16.5% YoY and EBITDA margin 6.6% against our 5.6%. We raise FY27E EPS by ${epsChg(0)}% (a one-off ₹238 cr land gain in Q4) and FY28-29E by ${epsChg(1)}%/${epsChg(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the stock offers ${r1(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16.5% YoY, +50% QoQ), 4% above our implied ₹${n0(est.rev)} cr; standalone NBCC +38% to ₹2,890 cr while the subsidiaries (HSCC, HSCL) fell 38% YoY. H1 revenue is still only +6.6%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 6.6% (Q2FY26 3.6%; our 5.6%): with marketing fees only ~₹12 cr in Q2 (₹88 cr in Q1), this is operating leverage on a fixed cost base. PAT ₹${n0(act.pat)} cr (+34% YoY) beat our ₹${n0(est.pat)} cr by ${r1((act.pat / est.pat - 1) * 100)}% despite other income falling to ₹60 cr (₹103 cr).`,
    'Orders are the weak spot: consolidated book ₹1,26,181 cr (flat for a year), H1 business secured ₹5,159 cr against a ₹50,000-60,000 cr FY27 target, and running projects ₹33,102 cr. Management promises ₹15,000-16,000 cr of awards in H2 (Supertech ₹9,600 cr).',
    'What changed: Jaipur land parcels sold in Q3 for ₹433 cr (book ~₹195 cr) will be booked in Q4, and more parcels (₹1,400 cr market value) are for sale. We raise FY27E EBITDA margin to 7.2% (was 5.8%; ~1.6 pp is the land gain) and FY28-29E to 6.4%/6.5%; the 21.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers part of our initiation worry: the cost base is largely fixed, so when execution picks up the margin rises with it. Standalone revenue grew 38% and the standalone EBITDA margin was 7.6% with almost no marketing fee in the quarter. The subsidiaries (HSCC, HSCL) remain a drag, down 38% YoY, and H1 consolidated growth is just 6.6%.',
    `We raise FY27E revenue growth to 13% (₹${n0(F.sales[0])} cr, was ₹${n0(old.sales[0])} cr): H2 needs +17.5% on the year before including ₹433 cr of land sales, still below the ₹15,000-17,000 cr guidance; NBCC guided ~₹14,000 cr for FY26 and delivered ₹12,889 cr. FY27E EBITDA rises to ₹${n0(F.ebitda[0])} cr, of which ~₹238 cr is the one-off land gain; underlying H2 margin about 5.6%.`,
    `FY28-29E: marketing fees (~₹250 cr guided for FY28, 1% of the 7 GPRA bulk sales) and further land sales support a 6.4-6.5% margin (was 6.0-6.3%), still below the 6.5-7% management calls its minimum. Revenue growth stays ~13.5-14% because the conversion of the order book into running work is the binding constraint: H1 awards were ₹3,166 cr, and Supertech, J&K, MAHAPREIT and 5 GPRA have all slipped before.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, set at initiation from NBCC's own forward-P/E history and peers) and roll nothing forward: five weeks on, only the earnings change. The FY27E land gain does not enter the Sep-28E EPS. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 6-Nov-2026 close of ₹${r1(M.price.last)}: HOLD. The stock rose 3.3% to ₹80.33 on results day (5-Nov) and gave back 2.9% on 6-Nov; it is up 12% from ₹69.66 on 30-Oct.`,
    scen: [['Bear', SC.bear.tp, 'Awards keep slipping, revenue +9-10% a year, margin back to ~5.5% once land gains stop; 16.5x'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, 'Supertech, J&K and 5 GPRA convert on time, margin 6.6-7.1% on marketing fees and real estate; 25x']],
  },
  risks: [
    'Order conversion: H1 inflows ₹5,159 cr against a ₹50,000-60,000 cr target; 5 GPRA, MAHAPREIT and state redevelopment depend on cabinet approvals and funding.',
    'Guidance credibility: FY26 came in 8% below the ~₹14,000 cr management had indicated; we are below FY27 guidance again.',
    'Lumpy income: marketing fees and land sales depend on property auctions (7 GPRA bulk sales of ₹8,000-10,000 cr) and can move a quarter by 1-2 pp of margin.',
    'Delhi construction bans (GRAP, AQI) in Q3 and subsidiary weakness (HSCC, HSCL revenue -38% YoY).',
    'Upside risk: a 5 GPRA (₹30,000-35,000 cr) or large state award would lift the order book and the multiple.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and presentation, the 6-Nov-2026 earnings call, and the 6-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker target was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NBCC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);
