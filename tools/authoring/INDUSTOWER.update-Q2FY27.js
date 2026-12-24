// Indus Towers Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; the board
// approved them on 27-Oct and the earnings call was held on 28-Oct-2026 afternoon, during market hours).
// Writes data/raw/INDUSTOWER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/INDUSTOWER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js INDUSTOWER && node tools/authoring/INDUSTOWER.update-Q2FY27.js && node src/model.js INDUSTOWER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDUSTOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDUSTOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`INDUSTOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026).
const SRC = {
  call: { t: 'Indus Towers Q2FY27 earnings call, 28-Oct-2026 (held live; transcript filed with BSE/NSE on 2-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1243172b-4994-4f5f-892b-6c4cf1fd854c.pdf' },
  pti: { t: 'PTI via HDFC Sky, 28-Oct-2026 11:37 IST (results, EBITDA, towers, co-locations, CEO quotes)', url: 'https://hdfcsky.com/news/indus-towers-q2-net-profit-slips-2-5-pc-to-rs-1793-cr' },
  fin: { t: 'Q2FY27 financial results approved by the board on 27-Oct-2026, as reported by Investywise (27-Oct-2026)', url: 'https://www.investywise.com/indus-towers-limited-q2-fy27-financial-results-announced/' },
  mosl: { t: 'Motilal Oswal results note, 28-Oct-2026 (Neutral, TP ₹410; "in line"), via Trendlyne', url: 'https://trendlyne.com/research-reports/stock/629/INDUSTOWER/indus-towers-ltd' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated; EBITDA = operating profit)', url: 'https://www.screener.in/company/INDUSTOWER/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions as of 30-Sep-2026): FY27E revenue ₹34,118 cr less Q1
// actual ₹8,431 cr, spread over Q2-Q4 at a constant QoQ rate (x + x² + x³ = 25,687 / 8,431, x ≈ 1.008); FY27E EBITDA
// ₹18,253 cr less Q1 ₹4,478 cr at the remaining-year margin (53.6%); other income (₹500 cr less Q1 ₹121 cr) / 3,
// finance cost (₹1,500 cr less Q1 ₹358 cr) / 3, depreciation (₹7,508 cr less Q1 ₹1,894 cr) / 3, 25.5% tax.
const q1 = { rev: 8431, ebitda: 4478, oi: 121, int: 358, dep: 1894, pat: 1746, eps: 6.62, core: 5370, rep: 4521 };
let x = 1.01; for (let i = 0; i < 50; i++) x -= (x + x * x + x ** 3 - (34118 - q1.rev) / q1.rev) / (1 + 2 * x + 3 * x * x);
const mRest = (18253 - q1.ebitda) / (34118 - q1.rev);
const est = { rev: q1.rev * x };
est.ebitda = est.rev * mRest;
est.pbt = est.ebitda + (500 - q1.oi) / 3 - (1500 - q1.int) / 3 - (7508 - q1.dep) / 3;
est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 8516, ebitda: 4590, oi: 106, int: 342, dep: 1944, pbt: 2411, pat: 1793, eps: 6.80, core: 5450, rep: 4633 };
const q2fy26 = { rev: 8188, ebitda: 4572, pat: 1839, eps: 6.97, core: 5450 / 1.039 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Core rental revenue (₹ cr)', a: act.core, e: null, c: null, y: q2fy26.core, q: q1.core, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA, company-reported (₹ cr)', a: act.rep, e: null, c: null, y: Math.round(act.rep / 1.004), q: q1.rep, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (FY27E less Q1 actual, spread over Q2-Q4: revenue +${r1((x - 1) * 100)}% QoQ, EBITDA margin ${r1(mRest * 100)}%, 25.5% tax). No pre-results consensus was found on file; Motilal Oswal called the quarter in line. Q2FY26 included a ₹195 cr write-back of Vodafone Idea provisions and a one-off revenue benefit of ~0.8% (CFO): before it, EBITDA rose ~5% and PAT ~6% YoY. Company-reported EBITDA (54.4% margin) differs from Screener's by CSR/other items; Q2FY26 reported figure derived from the +0.4% YoY growth.`,
  src: [SRC.fin, SRC.pti, SRC.scr, SRC.call],
};

// The page's two small tables are headed "Industry vertical" / "Geography" with QoQ / YoY columns (TCS layout):
// for Indus they carry revenue lines and the portfolio (QoQ % / YoY %).
const ops = {
  verticals: [['Revenue', r1((act.rev / q1.rev - 1) * 100), 4.0], ['Core rental revenue', 1.3, 3.9], ['Energy and other revenue', r1(((act.rev - act.core) / (q1.rev - q1.core) - 1) * 100), null], ['EBITDA (company-reported)', 2.5, 0.4], ['PAT', r1((act.pat / q1.pat - 1) * 100), -2.5]],
  geos: [['Macro towers (270,480)', r1(2900 / (270480 - 2900) * 100), 5.6], ['Co-locations (440,153)', r1(7900 / (440153 - 7900) * 100), 5.9], ['Co-locations incl. lean sites (~454,200)', null, null]],
  kpis: [
    ['Macro towers added', '~2,900', '~3,000', 'Tower base 270,480 (+5.6% YoY)'],
    ['Co-locations added', '~7,900', '', 'Strongest in several quarters; "pickup in rollouts by a major customer" (CEO)'],
    ['Tenancy ratio (x)', '1.63', '1.62', 'Second tenants on existing towers'],
    ['Energy margin (%)', '−3.6', '−4.6', 'Q2FY26 −4.8%; diesel use −11% YoY'],
    ['Solar sites', '~49,000', '~46,000', '~3,000 added in Q2; installed solar 297 MW (Q1 259 MW)'],
    ['Network uptime (%)', '99.97', '99.955', 'Despite floods in the North-East, Bihar and UP East'],
    ['Free cash flow (₹ cr)', '~1,400', '', 'CWIP up ~₹250 cr QoQ on the order book'],
    ['Pre-tax ROCE, TTM (%)', '25.3', '', 'Post-tax ROE 19.2% (CFO)'],
    ['Africa', 'First towers live', 'Pre-launch', 'Zambia and Uganda in service; Nigeria from Q3; Airtel the anchor'],
  ],
  src: [SRC.call, SRC.pti],
};

const quotes = [
  ['Prachur Sah, MD & CEO', 'With healthy order book visibility and accelerating rollout activity, we expect the growth momentum to continue.', 'call'],
  ['Prachur Sah, MD & CEO', 'Q3 and for the next coming quarters, we do see that we have a strong order book from the major customers that we have.', 'call'],
  ['Prachur Sah, MD & CEO', 'As far as the tenancy renewal is concerned ... that is something that is in discussions, and I don\'t have any incremental updates to share on that aspect.', 'call'],
  ['Prachur Sah, MD & CEO', 'Sometimes the co-location additions for a quarter don\'t see the full quarter of revenue ... the full quarter revenue comes in the subsequent quarter.', 'call'],
  ['Prachur Sah, MD & CEO', 'These are structural cost initiatives that have been taken that are making an impact. Of course, at the scale, we have more room to go.', 'call'],
  ['Abhishek Maheshwari, CFO', 'Last year Q2 ... we had reported one-off benefit of around 0.8% on the overall revenue. That is also impacting the YoY performance for this quarter.', 'call'],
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
    ['Revenue growth (%)', [5, 5.5, 5], F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', [53.5, 54, 54], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Depreciation (₹ cr)', [7508, 8318, 9135], F.dep],
    ['Finance cost (₹ cr)', [1500, 1550, 1600], F.interest],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'INDUSTOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Co-location adds accelerate and energy losses narrow; depreciation eats the gain. HOLD, target ₹360 unchanged',
  verdict: `In line: revenue and EBITDA on our path, PAT 1% light on higher depreciation. We raise EBITDA margin by 20 bp but cut FY27-29E EPS by ${Math.min(...chgEps.map(Math.abs))}-${Math.max(...chgEps.map(Math.abs))}% on depreciation; target unchanged at ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above it: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+4.0% YoY, +1.0% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path; core rental ₹5,450 cr (+1.3% QoQ, +3.9% YoY; ~0.8 pt of YoY growth lost to last year's one-off). Screener EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%) was ${r1((act.ebitda / est.ebitda - 1) * 100)}% above our ₹${n0(est.ebitda)} cr; company-reported ₹4,633 cr at 54.4% (+80 bp QoQ).`,
    `PAT ₹${n0(act.pat)} cr (−2.5% YoY on a ₹195 cr write-back base; +2.7% QoQ) was ${Math.abs(r1((act.pat / est.pat - 1) * 100)).toFixed(1)}% below our ₹${n0(est.pat)} cr: depreciation ₹${n0(act.dep)} cr against ~₹${n0((7508 - q1.dep) / 3)} cr in our path.`,
    'Volumes are the good news: ~7,900 co-locations and ~2,900 towers added, tenancy ratio up to 1.63x, and the full revenue of Q2 additions arrives in Q3. Energy margin improved to −3.6% (Q1 −4.6%) on diesel savings that management calls structural.',
    'What did not change: no update on the expired tenancy agreement or Vodafone Idea\'s bank funding ("would not speculate"). We keep revenue growth at 5.0/5.5/5.0%, the 5.5x Sep-28E EV/EBITDA and HOLD.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis of steady, low-growth rental annuity: co-location growth stepped up (+5.9% YoY) and management says the order book is strong "for Q3 and the next coming quarters". The faster loading of existing towers (7,900 tenancies on 2,900 new towers) lifts the tenancy ratio and is the cheapest growth Indus has.',
    `Margins: the energy business is losing less (−3.6% vs −4.8% a year ago) thanks to solar, Li-ion batteries and digital diesel control. We raise EBITDA margin by 20 bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% (FY27-29E). Rental growth still trails co-location growth as renewal discounts offset escalations (CFO), so we do not raise revenue.`,
    `Below EBITDA: depreciation is running at ~₹7,800 cr a year (Q2 ₹${n0(act.dep)} cr), above our ₹7,508 cr; we lift the rate to 7.45% of gross block (FY27E ₹${n0(F.dep[0])} cr). Finance cost is lower (H1 ₹700 cr) and other income a little lower. Net: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr). Dividends unchanged at ₹14/15/16 a share.`,
    'Open questions for H2: the renewal of the expired tenancy contract and the 2016-17 renewal cycle, Jio tenancy exits (our bear case), Vodafone Idea\'s funding, and the scale and capex of Africa (Zambia, Uganda live; Nigeria next).',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash incl. leases`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (5.5x Sep-28E EV/EBITDA: own forward median 5.9x times the telecom sector's de-rating) because the quarter did not change the evidence on growth or risk. Sep-28E EBITDA rises ~0.4%, lifting the EV/EBITDA value to ₹${Math.round(ev.value)} (was ~₹359), and the target still rounds to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 28-Oct-2026 close of ₹${n0(M.price.last)}: HOLD by the house rule. The stock fell 3.2% on results day, from ₹385.30 on 27-Oct. Motilal Oswal (Neutral) cut its target to ₹410 from ₹435.`,
    scen: [['Bear', SC.bear.tp, '4.5x: deeper renewal discounts, ~10k Jio exits, Vi funding stalls; margin ~51-52%'], ['Base', V.tp, '5.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '6x: Vi rolls out on Indus, no Jio exits, co-locations +7% a year, margin ~55-56%']],
  },
  risks: [
    'Contract renewals: the expired tenancy agreement and the 2016-17 cycle may come with deeper discounts or exits (no update on the call).',
    'Customer concentration: Jio tenancy exits in H2FY27; Vodafone Idea\'s funding and dues.',
    'Energy: diesel and power prices and pass-through terms; the energy margin is still negative.',
    'Capex and depreciation: growth capex per tower is rising (CWIP +₹250 cr), Li-ion replacement and Africa capex.',
    'Africa execution: an early-stage, debt-funded build with one anchor customer.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the results approved on 27-Oct-2026, results-day news, the earnings call held on 28-Oct-2026 (transcript filed later), and the 28-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDUSTOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgEps}`);
