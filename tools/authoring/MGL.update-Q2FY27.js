// Mahanagar Gas Q2FY27 results update (dated 4-Nov-2026: results approved by the board on Tuesday 3-Nov-2026 and filed with
// NSE at 14:35 IST during market hours; the update is dated the next trading day, Wednesday 4-Nov-2026). MGL's year ends in
// March, so Jul-Sep 2026 is Q2FY27. The earnings call was held at 16:00 IST on 4-Nov-2026 (after the close, on the update
// date; audio filed with the exchanges that day): it is used, and its transcript (filed 6-Nov) is cited only for exact wording.
// Writes data/raw/MGL/research/updates/Q2FY27.json and later-facts.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MGL.json; the old (initiation) figures from the frozen initiation model public/frozen/MGL.json
// and history.json. Consolidated basis, PAT to owners before exceptional items (as the initiation).
// Close: the house price is the NSE bhavcopy close (ClsPric) for 4-Nov-2026, ₹1,059.20; the engine's price for 4-Nov is
// Screener's 30-Oct weekly point (no exchange-close file for 4-Nov holds MGL), so price and upside here use CLOSE.
// Usage: node src/model.js MGL && node tools/authoring/MGL.update-Q2FY27.js && node src/model.js MGL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MGL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MGL.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'MGL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`MGL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/MGL.json is not the 30-Sep initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const F0 = M0.forecast.F, A0 = M0.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const f1 = v => (Math.round(v * 10) / 10).toFixed(1), f2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = (a, b) => r1((a / b - 1) * 100);
const CLOSE = 1059.20, PREV_CLOSE = 1055.90, PRE_RESULTS = 1037.90; // NSE bhavcopy ClsPric: 4-Nov, 3-Nov, 2-Nov-2026
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, up = (V.tp / price - 1) * 100;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the end of 4-Nov-2026).
const SRC = {
  fil: { t: 'MGL unaudited standalone and consolidated results for the quarter and half year ended 30-Sep-2026, limited review reports and performance statement, filed with NSE/BSE on 3-Nov-2026 (14:35 IST)', url: 'https://nsearchives.nseindia.com/corporate/MGL25_03112026143523_OutcomeBM03112026.pdf' },
  ppt: { t: 'MGL investor presentation, Q2FY27 (filed 4-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f8079827-cf1b-4d61-b0c7-d07d3cf40ddf.pdf' },
  call: { t: 'MGL Q2FY27 earnings call, 4-Nov-2026 16:00 IST (audio filed the same day; wording from the transcript filed 6-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e65e71a0-4da2-45a0-b93d-c09c767bde2f.pdf' },
  emk: { t: 'Emkay Global, Oil & Gas "2QFY27 preview: Sequential improvement across players", 7-Oct-2026', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/c73172ff_Oil%20n%20Gas%20Sector%20Report%20Q2FY27%20Preview_071026_Others.pdf' },
  pl: { t: 'Prabhudas Lilladher, Oil & Gas sector update (Q2FY27 preview), 9-Oct-2026, via Investmentguruindia', url: 'https://investmentguruindia.com/newsdetail/oil-gas-sector-update-omcs-lead-earnings-recovery-cgds-under-pressure-by-prabhudas-liladhar-capital516012' },
  fpj: { t: 'Free Press Journal, 1-Oct-2026 (MGL raises Mumbai CNG by ₹1/kg to ₹89 from 1-Oct; ₹8/kg in five rises since April)', url: 'https://www.freepressjournal.in/mumbai/mumbai-cng-price-rises-8-per-kg-since-april-hits-89-auto-fares-under-pressure' },
  gr: { t: 'Goodreturns, 1-Nov-2026 09:10 IST (Mumbai CNG +₹1/kg to ₹90 from 1-Nov)', url: 'https://www.goodreturns.in/news/cng-png-prices-from-november-1-2026-cng-prices-in-mumbai-bangalore-hiked-re-1-kg-png-rates-unchanged-1544459.html' },
  im: { t: 'Indian Masterminds, 3-Nov-2026 (results-day report; share price ₹1,068.70 at 15:26 IST)', url: 'https://indianmasterminds.com/news/mahanagar-gas-q2-fy27-results-revenue-profit-share-price-247982/' },
  nse: { t: 'NSE equity bhavcopy (ClsPric): 2-Nov-2026 ₹1,037.90, 3-Nov ₹1,055.90, 4-Nov ₹1,059.20', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261104_F_0000.csv.zip' },
};

// Consolidated quarters from the filing (₹ cr; revenue net of excise; gas = purchases plus change in inventories; EBITDA =
// revenue less gas, employee and other costs, before the exceptional item). Volumes from the performance statement and
// presentation: MMSCM (Q2FY26 = 4.593 mmscmd × 92 days). PAT to owners before the ₹17.33 cr exceptional impairment of the
// 3EV Industries investment, which carried no tax credit (tax ₹50.0 cr = 24.7% of profit before it).
const EXC = 17.33;
const Q = {
  act: { vol: 450.02, d: 4.892, rev: 2778.05 - 239.67, gas: 1914.85 - 3.34, emp: 60.42, oth: 261.61, oi: 23.55, dep: 116.65, int: 7.83, assoc: -1.18, pat: 135.62 + EXC },
  q1: { vol: 433.71, d: 4.766, rev: 2598.90 - 226.18, gas: 1734.25 - 0.84, emp: 46.42, oth: 250.11, oi: 30.43, dep: 108.96, int: 5.93, assoc: -0.31, pat: 193.00 },
  yq: { vol: 4.593 * 92, d: 4.593, rev: 2256.36 - 205.96, gas: 1425.86 - 0.12, emp: 48.88, oth: 237.92, oi: 29.02, dep: 103.98, int: 5.12, assoc: -1.87, pat: 191.37 },
};
for (const o of Object.values(Q)) { o.ebitda = o.rev - o.gas - o.emp - o.oth; o.eps = o.pat / sh; }
const { act, q1, yq } = Q;

// GAM's Q2 estimate = the path in the initiation (assumptions as of 30-Sep-2026): volume +7.5% YoY (FY27E growth) on Q2FY26;
// realisation = FY27E revenue less Q1 over FY27E volume less Q1; EBITDA ₹6.75/scm (the middle of "Q2 ~₹6.5-7");
// other income and interest a quarter of FY27E; depreciation = FY27E less Q1, over three quarters; tax at the FY27E rate.
const B0 = A0.build, vol27 = B0.base.volume * (1 + B0.volumeGrowth[0] / 100);
const est = { vol: yq.vol * (1 + B0.volumeGrowth[0] / 100), per: 6.75 };
est.real = (F0.sales[0] - q1.rev) / (vol27 - q1.vol) * 10; est.rev = est.vol * est.real / 10; est.ebitda = est.vol * est.per / 10;
est.gas = est.real - est.per - (q1.emp + q1.oth) / q1.vol * 10; // ₹/scm, at Q1's unit opex
est.pat = (est.ebitda + F0.otherIncome[0] / 4 - (F0.dep[0] - q1.dep) / 3 - F0.interest[0] / 4) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Street = Emkay's preview (7-Oct-2026): 4.9 mmscmd (+8% YoY), net sales ₹2,497.6 cr, EBITDA ₹344.7 cr (₹7.6/scm), PAT ₹191.1 cr, EPS ₹19.3.
const st = { vol: 4.9 * 92, rev: 2497.6, ebitda: 344.7, per: 7.6, pat: 191.1, eps: 19.3 };
st.real = st.rev / st.vol * 10; st.mg = st.ebitda / st.rev * 100;
for (const o of [est, act, q1, yq]) { o.real = o.real || o.rev / o.vol * 10; o.per = o.per || o.ebitda / o.vol * 10; o.mg = o.ebitda / o.rev * 100; }
for (const o of [act, q1, yq]) { o.gpu = o.gas / o.vol * 10; o.opu = (o.emp + o.oth) / o.vol * 10; }
est.gpu = est.gas;

const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street (Emkay)', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gas volume (MMSCM)', a: act.vol, e: est.vol, c: st.vol, y: yq.vol, q: q1.vol, f: 'n0' },
    { k: 'Net realisation (₹/scm)', a: act.real, e: est.real, c: st.real, y: yq.real, q: q1.real, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: st.rev, y: yq.rev, q: q1.rev, f: 'n0', note: 'Net of excise; gross ₹2,778 cr (+23% YoY)' },
    { k: 'Gas cost (₹/scm)', a: act.gpu, e: est.gpu, c: null, y: yq.gpu, q: q1.gpu, f: 'n2' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: st.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA (₹/scm)', a: act.per, e: est.per, c: st.per, y: yq.per, q: q1.per, f: 'n2' },
    { k: 'EBITDA margin (%)', a: act.mg, e: est.mg, c: st.mg, y: yq.mg, q: q1.mg, f: 'pct', bp: true },
    { k: 'PAT to owners, before exceptional (₹ cr)', a: act.pat, e: est.pat, c: st.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, before exceptional (₹)', a: act.eps, e: est.eps, c: st.eps, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: volume +7.5% YoY, realisation ₹${f2(est.real)}/scm (FY27E less Q1), EBITDA ₹6.75/scm (our "₹6.5-7" for Q2), gas cost at Q1's unit opex, other income ₹26 cr, depreciation ₹111 cr, interest ₹6 cr, tax 25.5%. Street = Emkay Global's preview (7-Oct-2026; 4.9 mmscmd, ₹7.6/scm); PL (9-Oct) expected ₹7.0/scm. Consolidated. Reported PAT to owners ₹${f1(act.pat - EXC)} cr and EPS ₹13.73, after a ₹17.33 cr impairment of the 3EV Industries investment (exceptional, no tax credit).`,
  src: [SRC.fil, SRC.ppt, SRC.emk, SRC.pl],
};

// Operating metrics: volume by segment (mmscmd, QoQ / YoY) and unit economics (₹/scm, QoQ / YoY).
const seg = { cng: [3.552, 3.496, 3.255], dom: [0.639, 0.623, 0.582], ic: [0.700, 0.648, 0.757] };
const row = (k, [a, b, c]) => [k, pc(a, b), pc(a, c)];
const spr = o => o.real - o.gpu;
const liq = { sep: 892 + 42 + 73, mar: 1036 + 57 + 57 }; // standalone current investments + cash + other bank balances
const ops = {
  verticalsHead: 'Sales volume, mmscmd (Q2FY27)', geosHead: 'Unit economics (₹/scm)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [row('CNG', seg.cng), row('PNG: domestic', seg.dom), row('PNG: industrial & commercial', seg.ic), row('Total volume', [act.d, q1.d, yq.d])],
  geos: [row('Net realisation', [act.real, q1.real, yq.real]), row('Gas cost', [act.gpu, q1.gpu, yq.gpu]), row('Gross spread', [spr(act), spr(q1), spr(yq)]), row('Operating cost', [act.opu, q1.opu, yq.opu]), row('EBITDA', [act.per, q1.per, yq.per])],
  kpis: [
    ['Average daily sales (mmscmd)', '4.892', '4.766', `+${f1(pc(act.d, yq.d))}% YoY; CNG +9.1%, domestic PNG +9.8%, industrial & commercial −7.5%`],
    ['CNG share of volume (%)', f1(seg.cng[0] / act.d * 100), f1(seg.cng[1] / q1.d * 100), 'Industrial & commercial 14.3%; RLNG supply to them restricted to ~70%'],
    ['Net realisation (₹/scm)', f1(act.real), f1(q1.real), 'Mumbai CNG ₹86/kg → ₹88 on 1-Sep; ₹89 on 1-Oct and ₹90 on 1-Nov'],
    ['Gas cost (₹/scm)', f1(act.gpu), f1(q1.gpu), `Purchases ₹${n0(act.gas)} cr, +${Math.round(pc(act.gas, q1.gas))}% QoQ, +${Math.round(pc(act.gas, yq.gas))}% YoY`],
    ['EBITDA (₹/scm)', f2(act.per), f2(q1.per), `Q2FY26 ₹${f2(yq.per)}; ~₹7.0 before a ₹10-12 cr one-off employee cost`],
    ['Operating cost (₹/scm)', f2(act.opu), f2(q1.opu), `Employee cost ₹${f1(act.emp)} cr (Q1 ₹${f1(q1.emp)} cr): pay revision and actuarial charge`],
    ['Spot RLNG in the gas mix', '~2.5%', 'n.a.', '~4% of CNG gas at $22-23/MMBtu; ~11% including HPHT gas bought on IGX'],
    ['Exceptional item (₹ cr)', '17.33', '–', '3EV Industries (EV three-wheelers) investment impaired; ₹84.5 cr invested'],
    ['Liquid funds, standalone (₹ cr)', n0(liq.sep), `${n0(liq.mar)} (Mar-26)`, 'No borrowings; lease liabilities ₹329 cr (Mar-26 ₹218 cr)'],
    ['Network added in Q2', '70,501 PNG homes', 'n.a.', '9 CNG stations (528), 248 I&C customers (6,409), 65 km of pipe (8,542 km)'],
    ['Capex, H1 (₹ cr)', '~643', 'n.a.', 'FY27 guidance ₹1,500-1,800 cr kept; work picks up after the monsoon'],
  ],
  src: [SRC.fil, SRC.ppt, SRC.call, SRC.fpj, SRC.gr],
};

const quotes = [
  ['Rajesh Patel, CFO', 'my current quarter margin also, it is slightly lower than INR7. Around 6.77. So, we are not very far.', 'call'],
  ['Rajesh Patel, CFO', 'even if I do INR1, INR 1.5, if everything remains same, INR7 is achievable.', 'call'],
  ['Rajesh Patel, CFO, on FY27-28 margin guidance', 'I think it\'s a very difficult question to answer under current scenario where lot of factors are so much volatile that nobody is able to predict.', 'call'],
  ['Rajesh Patel, CFO, on the new HPHT allocation formula', 'with this phasing out, we see that good amount of HPHT allocation will be available to us.', 'call'],
  ['Praveer Kumar Srivastava, MD', 'Gas supplies to industrial and commercial customers are partly curtailed. Gas prices may remain volatile in the near term, but are expected to gradually decline as geopolitical tensions ease.', 'call'],
  ['Rajesh Patel, CFO, on funding capex', 'Debt may not be warranted.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const realPath = B => { let r = B.base.revenue / B.base.volume * 10; return B.realisationGrowth.map(g => r2(r *= 1 + g / 100)); };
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
    ['Volume growth (%)', B0.volumeGrowth, A.build.volumeGrowth],
    ['Net realisation (₹/scm)', realPath(B0), realPath(A.build)],
    ['EBITDA per scm (₹)', B0.ebitdaPerScm, A.build.ebitdaPerScm],
  ],
};
const chgEps = ne.map((v, i) => (v / oe[i] - 1) * 100);
const cut = chgEps.map(v => Math.abs(Math.round(v))).join('/');

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const dayMove = pc(CLOSE, PREV_CLOSE), resMove = pc(PREV_CLOSE, PRE_RESULTS), sinceInit = pc(CLOSE, prev.price);
const h1 = { ebitda: act.ebitda + q1.ebitda, vol: act.vol + q1.vol, pat: act.pat + q1.pat };
const vol27n = A.build.base.volume * (1 + A.build.volumeGrowth[0] / 100), h2 = { vol: vol27n - h1.vol, ebitda: F.ebitda[0] - h1.ebitda };
const sgn = v => (v < 0 ? '−' : '+') + Math.abs(v);
const out = {
  symbol: 'MGL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Q2 landed on our cautious path, not the street's: ₹${f1(act.per)} EBITDA per scm. H2 recovery is slower; EPS cut ${cut}%, target ₹${n0(V.tp)}, HOLD`,
  verdict: `In line with us, a miss for the street: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path and Emkay's ₹${n0(st.ebitda)} cr; PAT to owners before an exceptional write-down ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr). We cut FY27-29E EPS by ${cut}% because H2 margins now look nearer ₹7.3 per scm than ₹8, and the target by ${Math.abs(Math.round(pc(V.tp, prev.tp)))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(CLOSE)} the stock is ${Math.abs(Math.round(up))}% above the target: HOLD, at the low end of the band.`,
  takeaways: [
    `Volume ${f1(act.vol)} MMSCM, 4.892 mmscmd (+${f1(pc(act.d, yq.d))}% YoY, +${f1(pc(act.d, q1.d))}% QoQ), just below our ${n0(est.vol)} MMSCM path: CNG +9.1% and domestic PNG +9.8% YoY, but industrial and commercial PNG −7.5% as RLNG supply to them stayed restricted to ~70%.`,
    `EBITDA ₹${f2(act.per)}/scm (Q1 ₹${f2(q1.per)}, Q2FY26 ₹${f2(yq.per)}): inside the "₹6.5-7" we wrote at initiation; Emkay had ₹7.6 and PL ₹7.0. Gas cost rose ₹${f1(act.gpu - q1.gpu)}/scm QoQ to ₹${f1(act.gpu)} and realisation only ₹${f1(act.real - q1.real)}, as the ₹2/kg CNG rise came on 1-Sep. About ₹10-12 cr of one-off employee cost (₹0.2-0.3/scm) is in the quarter.`,
    `Reported PAT to owners ₹${f1(act.pat - EXC)} cr (−${Math.round(-pc(act.pat - EXC, yq.pat))}% YoY) after a ₹17.33 cr impairment of the 3EV Industries (EV three-wheeler) investment; before it ₹${f1(act.pat)} cr, ${Math.abs(Math.round(pc(act.pat, est.pat)))}% below our path on higher depreciation and finance cost (new leases) and lower other income.`,
    `What changed: H2 now looks like ~₹${f1(h2.ebitda / h2.vol * 10)}/scm, not ~₹8: MGL raised CNG by ₹1/kg on 1-Oct and again on 1-Nov, citing dearer imported LNG. EBITDA per scm cut to ₹${A.build.ebitdaPerScm.map(f1).join('/')} for FY27-29E (was ₹${B0.ebitdaPerScm.map(f1).join('/')}). Method and multiple (${pe.mult}x Sep-28E P/E) unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said MGL's earnings question was the cost of gas and how much of it MGL passes on, and that Q2 would be worse than Q1 (pool gas withdrawn in July, Henry Hub cargoes under force majeure, spot buying). That is what happened: EBITDA per scm fell from ₹${f2(q1.per)} to ₹${f2(act.per)}, within our ₹6.5-7, while the street (Emkay ₹7.6) had looked through it. Demand is not the problem: CNG and domestic PNG grew ~9-10%, and the industrial and commercial fall is supply-led (RLNG restricted to ~70%) and price-led (Brent-linked pricing). Spot exposure is small (~2.5% of total gas at $22-23/MMBtu), so the margin squeeze came mostly from term LNG and the lost pool gas.`,
    `Our new path: H1 EBITDA was ₹${n0(h1.ebitda)} cr (₹${f2(h1.ebitda / h1.vol * 10)}/scm). We assume ~₹${f1(h2.ebitda / h2.vol * 10)}/scm in H2 on ~4.98 mmscmd, giving FY27E EBITDA ₹${n0(F.ebitda[0])} cr (₹${f1(A.build.ebitdaPerScm[0])}/scm, was ₹${n0(old.ebitda[0])} cr). The ₹1/kg rises of 1-Oct and 1-Nov only "partially" offset dearer gas (MGL), spot LNG rose further in Q3 (an analyst on the call), and the CFO's own marker is that a ₹1-1.5 rise makes ₹7 "achievable". For FY28E (₹${f1(A.build.ebitdaPerScm[1])}/scm) and FY29E (₹${f1(A.build.ebitdaPerScm[2])}) we keep a recovery as LNG eases, now helped by the new HPHT allocation formula (phased in from Nov-2026, in full from July 2027; ~16,000-18,000 MMBtu a day for MGL against 5,000-6,000 before) and ~40,000 MMBtu a day of new term gas, but we take less than before: management no longer gives a range, and the CNG discount to diesel is down to ~8-9% after six rises since April.`,
    `What holds: no borrowings and ~₹${n0(liq.sep)} cr of liquid funds (standalone, Sep-26); capex of ₹1,500-1,800 cr leaves free cash flow ₹200-300 cr negative this year and next (CFO), funded from cash, not debt; the ₹30 dividend is maintained (FY27E ₹${n0(F.dps[0])} a share on EPS of ₹${f1(ne[0])}). The 3EV write-down (₹17.33 cr of the ₹84.5 cr MGL has put in) is a reminder that the non-core bets (EV three-wheelers, a battery venture, a captive solar stake) can cost money.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${pe.mult}x Sep-28E P/E, set at initiation from MGL's own one-year-forward P/E median since Apr-2021 × the gas peers' move) and roll nothing forward: five weeks on, only the earnings change. Sep-28E EPS falls ${Math.abs(Math.round(pc(pe.metric, pe0.metric)))}% to ₹${f1(pe.metric)} (was ₹${f1(pe0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(up))}% below the 4-Nov-2026 close of ₹${CLOSE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}: HOLD, as the house band runs to −5%. The stock rose ${resMove}% on results day and ${dayMove}% on 4-Nov, and is level with our initiation price (₹${n0(prev.price)}). At ${r1(CLOSE / ne[1])}x FY28E EPS (${r1(CLOSE / ne[0])}x FY27E) it already prices in our recovery; EV/EBITDA (₹${n0(ev.value)}) agrees, and only the DCF (₹${n0(dcf.value)}), which assumes ~₹8.6 per scm in the long run, sits higher.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.blend.methods[0].multiple.bear}x; ~₹6.9-7.3/scm in FY28-29E: LNG stays dear, APM cut further, EVs speed up`], ['Base', V.tp, `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`], ['Bull', SC.bull.tp, `${A.valuation.blend.methods[0].multiple.bull}x; ~₹8.9-9.3/scm as LNG normalises and HPHT and term gas flow in full`]],
  },
  risks: [
    'Gas cost: spot and Brent-linked LNG (Brent averaged $91-97 in Q2 per PL and Emkay, then rose sharply in September), further APM cuts, and cuts to RLNG supplied under signed term contracts, which the CFO says MGL has no control over.',
    'Pricing: six CNG rises since April (₹81 to ₹90/kg) have cut the discount to diesel to ~8-9% (10% in September); a further squeeze could slow commercial-vehicle conversions and the large-vehicle incentive scheme.',
    `Our FY28-29E recovery is an assumption; another year near ₹7/scm would take the target towards the bear case (₹${n0(SC.bear.tp)}).`,
    'Upside risk: LNG easing faster, or the HPHT formula adding more than we assume, could lift unit margin back to ₹8-9 sooner (bull ₹' + n0(SC.bull.tp) + ').',
    'Non-core investments (3EV, International Battery Company, FPEL Reliant) and contingent claims: GAIL\'s ₹331.8 cr UTNGPL transport-tariff demand (₹50 cr deposited) and a ₹54.33 cr GST demand, both before the courts.',
  ],
  estimates,
  keyFinNote: `FY27E includes H1FY27 actuals (EBITDA ₹${n0(h1.ebitda)} cr; PAT to owners ₹${n0(h1.pat)} cr before the ₹17.33 cr 3EV impairment). EPS on profit to owners. Historical DPS is from Screener's payout row, which runs a year late (actual ₹30 a share in both FY25 and FY26).`,
  asOfNote: 'Written with information public by the end of 4-Nov-2026: the results and performance statement approved and filed on 3-Nov-2026 (14:35 IST), the Q2FY27 investor presentation (4-Nov), the earnings call held at 16:00 IST on 4-Nov-2026 (after the close; the transcript filed on 6-Nov is cited only for wording), results-day news, the Emkay (7-Oct) and PL (9-Oct) previews, MGL\'s CNG price changes of 1-Sep, 1-Oct and 1-Nov, and the 4-Nov closing price (NSE bhavcopy). Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
const later = {
  symbol: 'MGL', asOf: DATE,
  _note: 'Facts published after the Q2FY27 update date (4-Nov-2026). NOT used in that update (as-of rule); kept for the next one.',
  facts: [
    { date: '2026-11-05', fact: 'NSE close ₹1,106.00 (+4.4%) on the day after the earnings call (4-Nov close ₹1,059.20).', src: 'NSE equity bhavcopy 2026-11-05 (ClsPric)' },
    { date: '2026-11-06', fact: 'Transcript of the 4-Nov-2026 earnings call filed with BSE/NSE (cited in the update only for the wording of what was said on the call).', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e65e71a0-4da2-45a0-b93d-c09c767bde2f.pdf' },
    { date: '2026-11-10', fact: 'MGL to attend JM Financial and CLSA investor conferences on 16-17 Nov-2026.', src: 'BSE announcement (Regulation 30, analyst/investor meet intimation)' },
    { date: '2026-11-15', fact: 'Mumbai CNG raised by ₹1.50/kg to ₹91.50 from 15-Nov-2026 (the seventh rise of 2026).', src: 'https://www.oneindia.com/mumbai/cng-price-hike-mumbai-motorists-to-pay-rs-91-50-per-kg-from-november-15-8260137.html' },
    { date: '2026-12-22', fact: 'Closure of trading window announced (Q3FY27 results ahead).', src: 'BSE announcement' },
  ],
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(RD, 'updates', 'later-facts.json'), JSON.stringify(later, null, 1));
console.log(`MGL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${r1(est.vol)} real ${r2(est.real)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${r2(est.eps)}; act EBITDA ${r1(act.ebitda)} (${r2(act.per)}/scm) PAT ${r1(act.pat)} (reported ${r1(act.pat - EXC)}); EPS chg ${chgEps.map(r1).join('/')}; Sep-28E EPS ${r2(pe.metric)} (was ${r2(pe0.metric)})`);
