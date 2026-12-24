// Engineers India Q2FY27 results update (dated 2-Nov-2026: the trading day after the 30-Oct-2026 results, which were filed
// and discussed on the earnings call that afternoon). Writes data/raw/ENGINERSIN/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/ENGINERSIN.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js ENGINERSIN && node tools/authoring/ENGINERSIN.update-Q2FY27.js && node src/model.js ENGINERSIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ENGINERSIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ENGINERSIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`ENGINERSIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const r5 = v => Math.round(v / 5) * 5;
// Price: the 2-Nov-2026 NSE close from Screener's daily series (₹289.65; ₹251.85 on 30-Oct). The engine takes an exact close
// only from data/market/closes/<date>.json; until ENGINERSIN is added there, the model's last price is the 30-Oct weekly point.
const PX = M.price.lastDate === DATE ? M.price.last : 289.65;
const up = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  res: { t: 'Engineers India unaudited standalone and consolidated results for Q2/H1FY27 (board meeting and NSE/BSE filing 30-Oct-2026), as reported by Indian Masterminds (30-Oct-2026) and PSU Watch (30-Oct-2026, 16:37 IST)', url: 'https://indianmasterminds.com/news/engineers-india-q2-fy27-results-net-profit-rises-136-percent-rs-1-50-dividend-246850/' },
  ppt: { t: 'Engineers India investor presentation, Q2FY27 (standalone segments, order book, orders secured), filed with NSE/BSE 30-Oct-2026', url: 'https://engineersindia.com/Investor/Landing' },
  call: { t: 'Engineers India Q2FY27 earnings conference call, 30-Oct-2026 (hosted by DAM Capital; Sanjay Jindal, Director (Finance); Vivek Midha, Chief General Manager); transcript later posted on the company website', url: 'https://www.engineersindia.com/Investor/Reports/Transcripts' },
  pl: { t: 'PL Capital, Engineers India Q2FY27 result update, "Strong Q2; Consultancy mix underpins margin resilience", BUY, TP ₹328 (SOTP on Sep-28E), 31-Oct-2026: pre-results estimates and consolidated segment figures', url: 'https://plindia.com/ResReport/ENGR-31-10-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily price series (NSE close)', url: 'https://www.screener.in/company/ENGINERSIN/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path the initiation stated. FY27E consolidated consultancy Rs2,300 cr and turnkey Rs1,750 cr,
// less Q1FY27 actuals (Rs518 cr / Rs302 cr), spread over the last three quarters in FY26's pattern (Q2FY26 share of Q2-Q4FY26
// standalone segment revenue: consultancy 29.9%; turnkey 35.1%, without the Rs226.5 cr price adjustment booked in Q3FY26).
// EBITDA from the initiation's margin build: consultancy 24.5%, turnkey 7.0%, unallocated Rs150 cr a year, plus depreciation
// (segments are struck after it; FY27E Rs45 cr). Other income incl. the Ramagundam share = (FY27E Rs324 cr - Q1 Rs80.7 cr) / 3, of
// which the Ramagundam share ~Rs31 cr a quarter (as stated at initiation). Finance cost Rs0.5 cr; tax 19.8% of PBT (FY27E).
const shC = 411.3 / (411.3 + 473.53 + 489.09), shT = 489.11 / (489.11 + (720.1 - 226.5) + 409.58);
const est = { cons: (2300 - 518.0) * shC, turn: (1750 - 301.86) * shT };
est.rev = est.cons + est.turn; est.ebitda = est.cons * 0.245 + est.turn * 0.07 - 150 / 4 + 45.06 / 4;
est.jv = 31; est.oi = (324 - 80.7) / 3 - est.jv; est.pbt = est.ebitda + est.oi + est.jv - 0.5 - 45.06 / 4;
est.pat = est.pbt * (1 - 0.198); est.eps = est.pat / 56.204; est.cm = 24.5; est.tm = 7.0;
// Actuals, consolidated: filing (revenue, PBT, PAT, EPS) and PL Capital's consolidated table (segments, EBITDA, other income before
// the joint-venture share, the share of Ramagundam). Q2FY26 PBT and PAT include a Rs35.2 cr exceptional gain and a Rs25.6 cr loss at
// Ramagundam (shutdown).
const act = { rev: 824.2, cons: 616.2, turn: 208.0, ebitda: 172.8, oi: 65.8, jv: 20.9, pbt: 248.87, pat: 196.68, eps: 3.50, cm: 31.6, tm: 4.3 };
const q1 = { rev: 819.8, cons: 518.0, turn: 301.9, ebitda: 126.4, oi: 38.2, jv: 42.5, pbt: 196.8, pat: 157.94, eps: 2.81, cm: 24.9, tm: 7.5 };
const yy = { rev: 921.29, cons: 432.2, turn: 489.1, ebitda: 84.6, oi: 36.9, jv: null, pbt: 120.36, pat: 83.49, eps: 1.49, cm: 20.7, tm: 5.0 };
const con = { rev: 1043.7, cons: 592.2, turn: 451.5, ebitda: 146.1, oi: 45.0, jv: 25.0, pbt: 204.6, pat: 159.7, eps: 159.7 / 56.204, cm: 25.0, tm: 6.5 }; // PL Capital's pre-results estimates (31-Oct note)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: con.rev, y: yy.rev, q: q1.rev, f: 'n0', note: 'Consensus = PL Capital estimate' },
    { k: '  Consultancy and engineering (₹ cr)', a: act.cons, e: est.cons, c: con.cons, y: yy.cons, q: q1.cons, f: 'n0' },
    { k: '  Turnkey projects (₹ cr)', a: act.turn, e: est.turn, c: con.turn, y: yy.turn, q: q1.turn, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: con.ebitda, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(con), y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Consultancy segment margin (%)', a: act.cm, e: est.cm, c: con.cm, y: yy.cm, q: q1.cm, f: 'pct', bp: true },
    { k: 'Turnkey segment margin (%)', a: act.tm, e: est.tm, c: con.tm, y: yy.tm, q: q1.tm, f: 'pct', bp: true },
    { k: 'Other income, before JV share (₹ cr)', a: act.oi, e: est.oi, c: con.oi, y: yy.oi, q: q1.oi, f: 'n0' },
    { k: 'Share of Ramagundam profit (₹ cr)', a: act.jv, e: est.jv, c: con.jv, y: yy.jv, q: q1.jv, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: con.pbt, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: con.pat, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: con.eps, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated. EBITDA before other income, exceptional items and the joint-venture share (Q2FY26 on this basis: ₹85 cr; Screener shows ₹94 cr because it nets the ₹35.2 cr exceptional gain and the ₹25.6 cr Ramagundam loss into costs). Segment margins are segment profit after depreciation. Q2FY26 PBT and PAT include the exceptional gain and the Ramagundam loss (shown as "–"). GAM est. = the initiation\'s FY27E path: segment revenue less Q1, spread in FY26\'s quarterly pattern, at the initiation\'s segment margins and tax rate. No pre-results poll found; PL Capital\'s pre-results estimates shown as consensus.',
  src: [SRC.res, SRC.pl, SRC.scr],
};

const ops = {
  verticalsHead: 'Segment revenue (consolidated; domestic / overseas split standalone)', geosHead: 'Order book (Sep-26) and order inflow', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Consultancy (₹616 cr)', g(616.2, 518.0), g(616.2, 432.2)], ['  Domestic, standalone (₹375 cr)', g(374.72, 345.83), g(374.72, 341.43)],
    ['  Overseas, standalone (₹220 cr)', g(219.67, 153.18), g(219.67, 69.87)], ['Turnkey (₹208 cr)', g(208.0, 301.9), g(208.0, 489.1)],
    ['Consolidated revenue (₹824 cr)', g(act.rev, q1.rev), g(act.rev, yy.rev)], ['H1 consultancy (₹1,134 cr)', null, g(1134.2, 853.5)], ['H1 turnkey (₹510 cr)', null, g(509.8, 938.1)],
  ],
  geos: [
    ['Order book (₹20,421 cr)', g(20421, 14424), g(20421, 13131)], ['  Consultancy, domestic (₹3,894 cr)', g(3894, 4046), g(3894, 4455)],
    ['  Consultancy, overseas (₹11,418 cr)', g(11418, 6452), g(11418, 3231)], ['  Turnkey (₹5,109 cr)', g(5109, 3926), g(5109, 5446)],
    ['Order inflow in Q2 (₹6,915 cr)', null, g(6915, 2335)], ['  Consultancy (₹5,395 cr)', null, g(5395, 1390)], ['  Turnkey (₹1,520 cr)', null, g(1520, 945)],
  ],
  kpis: [
    ['Consultancy segment margin (%)', '31.6', '24.9', 'Consolidated; Q2FY26 20.7%; H1 28.5%; no one-time item (call)'],
    ['Turnkey segment margin (%)', '4.3', '7.5', 'New jobs 4-5% until cost progress builds; 6-7% normal'],
    ['Consultancy share of revenue (%)', '74.8', '63.2', 'H1 69% (H1FY26 48%); management: ~60% for FY27'],
    ['Unallocated costs (₹ cr)', '41', '35', 'Segment profit + depreciation - EBITDA'],
    ['Share of Ramagundam profit (₹ cr)', '20.9', '42.5', 'Q2FY26: loss of ₹25.6 cr (shutdown); H1 ₹63.4 cr'],
    ['Dividends in other income (₹ cr)', '21', '–', 'Numaligarh Refinery; plus ₹11 cr from CEIL (standalone)'],
    ['Effective tax rate (%)', '22.9', '25.2', 'On profit before the joint-venture share'],
    ['Order inflow, FY27 to date (₹ cr)', '~8,100', '514', 'At the 30-Oct call (H1 ₹7,428 cr); FY27 target ₹8,000 cr'],
    ['First interim dividend FY27 (₹/share)', '1.50', '–', 'Declared with the results'],
  ],
  src: [SRC.ppt, SRC.pl, SRC.call, SRC.res],
};
const SJ = 'Sanjay Jindal, Director (Finance)', VM = 'Vivek Midha, Chief General Manager';
const quotes = [
  [SJ, 'Our segment profit from consultancy segment is 30%, and it does not include any onetime item. It is from the regular business.'],
  [SJ, '25% is the minimum figure I have given on the conservative side ... we will definitely maintain our traditional figure of 25%. And definitely, this time, this figure will be higher than the 25%. But exactly, I cannot commit that it will be 30%.'],
  [SJ, 'Most of the big ticket project of LSTK segment is already over and new projects have been started, and it will take some time to get full revenue from the LSTK segment.'],
  [SJ, 'Generally, in the new projects, cost progress are not there. Therefore, profits are a little 4% to 5%, right? But as the project gets momentum, the profit will be a bit more.'],
  [SJ, 'We have already given that we\'ll be achieving a revenue of around INR 4,200 crores during the current financial year. And going forward, definitely, we are taking into consideration the order book, the further growth of around 10% in the revenue side.'],
  [SJ, 'Definitely, with the Dangote project, our margins will move upside only. But the Dangote project is still picking momentum.'],
  [VM, 'In Saudi, we are still waiting because the situation is not good there, because the attacks are still there ... We\'ll have to wait for some more months.'],
].map(([who, text]) => ({ who, text, src: 'Q2FY27 earnings call, 30-Oct-2026' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = i => r1((ne[i] / oe[i] - 1) * 100);
const YRS = ['FY27E', 'FY28E', 'FY29E'], BL = AS.businessLines, MB = AS.marginBuild, OB = AS.otherIncomeBuild;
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
    ['Consultancy revenue (₹ cr)', [2300, 2715, 3070], YRS.map(y => BL[y].cons)],
    ['Turnkey revenue (₹ cr)', [1750, 1925, 2060], YRS.map(y => BL[y].turn)],
    ['Consultancy segment margin (%)', [24.5, 24.5, 24.0], MB.consMargin],
    ['Turnkey segment margin (%)', [7.0, 6.5, 6.5], MB.turnMargin],
    ['Share of Ramagundam profit (₹ cr)', [135, 125, 125], OB.rfclShare],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), pc = V.blend.methods.find(m => m.key === 'pecons'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const stakePs = 1522 / sh, stakeSep = (OB.nrlDividend[1] + OB.rfclShare[1] + OB.nrlDividend[2] + OB.rfclShare[2]) / 2 / sh, coreSep = pe.metric - stakeSep;
const coreNow = (PX - stakePs) / coreSep, postTp = r5(20 * coreSep + stakePs), icici = r5(22 * F.eps[1]);
const fm = i => r1(F.ebitda[i] / F.sales[i] * 100), om = i => r1(old.ebitda[i] / old.sales[i] * 100), sc = i => r1((F.sales[i] / old.sales[i] - 1) * 100);
const eMin = Math.min(chg(0), chg(1), chg(2)).toFixed(1), eMax = Math.max(chg(0), chg(1), chg(2)).toFixed(1), rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const h2 = F.sales[0] - 1644.04, h2t = BL.FY27E.turn - 509.8;
const out = {
  symbol: 'ENGINERSIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Consultancy carries the quarter as turnkey halves; record ₹20,421 cr order book. EPS +${eMin}-${eMax}%, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `A margin beat on a revenue miss: revenue ${Math.abs(g(act.rev, est.rev))}% below our path (and PL Capital's) as turnkey halved, but consultancy (+43% YoY at a 31.6% margin) put EBITDA ${g(act.ebitda, est.ebitda)}% and PAT ${g(act.pat, est.pat)}% above it. We cut revenue ${Math.abs(sc(2))}-${Math.abs(sc(0))}%, raise EBITDA margins by ${r1(fm(1) - om(1))}-${r1(fm(0) - om(0))} points and EPS by ${eMin}-${eMax}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a 15% jump on 2-Nov the stock, at ₹${PX}, is ${Math.abs(r1(up))}% above our target: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−11% YoY, +0.5% QoQ) against our ₹${n0(est.rev)} cr and PL Capital's ₹${n0(con.rev)} cr. Turnkey ₹${n0(act.turn)} cr (−57% YoY; our path ₹${n0(est.turn)} cr): the big jobs finished and the new ones are early. Consultancy ₹${n0(act.cons)} cr (+43%; our path ₹${n0(est.cons)} cr), with standalone overseas consultancy tripling to ₹220 cr as the Dangote work ramps.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%, Q2FY26 ${r1(mg(yy))}%) on a 75% consultancy mix and a 31.6% consultancy margin, which management says has no one-offs but guides back to about 25% for the year. PAT ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr, PL ₹${n0(con.pat)} cr), with the Numaligarh dividend (₹21 cr) and ₹21 cr from Ramagundam (Q1 ₹42.5 cr).`,
    'Q2 orders ₹6,915 cr, incl. the ₹4,409 cr Dangote refinery job in Kenya; order book a record ₹20,421 cr (+42% QoQ), 75% consultancy and 56% overseas consultancy. FY27 inflow about ₹8,100 cr by the call, above the ₹8,000 cr target; Middle East awards still on hold.',
    `What changed: turnkey is lower and later, consultancy larger and richer. FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr; management "around ₹4,200 crores"), EBITDA margin ${fm(0)}% (was ${om(0)}%), FY27-29E EPS +${eMin}-${eMax}%. Method and the 18x core multiple are unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `Our initiation case was a good consultant whose re-rating had run ahead of earnings. The quarter is better in quality than its revenue line: consultancy, which earned 91% of segment profit in H1, grew 33% in H1 with a 28.5% margin and, management says, no one-offs. Two caveats. Management guides the full-year consultancy margin to "at least 25%", which implies about 22-25% in H2 (we take ~24.8%); and H1 turnkey revenue was ₹510 cr, about half of last year's. Management wants turnkey at "at least 40%" of H2 execution; we model ₹${n0(h2t)} cr in H2 (+${r1((h2t / 509.8 - 1) * 100)}% on H1), about ${r1(h2t / h2 * 100)}% of H2 revenue.`,
    `The order book has changed character. Overseas consultancy is ₹11,418 cr (56% of the book) against ₹3,231 cr a year ago. Dangote awards since Jan-2026 add up to about ₹8,250 cr (our sum: Nigeria refinery about ₹3,270 cr, Ethiopia ₹286 cr, Kenya ₹4,409 cr, Nigeria LAB ₹287 cr), so one private client now carries much of the growth, and the Kenya site faces a court case (management: work continues and the owner handles the legal issues). The work runs four to five years, so the book (${r1(20421 / F.sales[0])}x FY27E revenue) supports ${r1(F.salesGrowth[1])}% and ${r1(F.salesGrowth[2])}% growth in FY28-29E rather than a step change.`,
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (${sc(0)}%), 11% below management's ₹4,200-4,300 cr; even ours needs H2 revenue of ₹${n0(h2)} cr, +${r1((h2 / 1644.04 - 1) * 100)}% on H1. Higher consultancy margins (${MB.consMargin.join('% / ')}%) and mix offset the lower turnkey revenue: EBITDA ${fm(0)}% / ${fm(1)}% / ${fm(2)}% (was ${om(0)}% / ${om(1)}% / ${om(2)}%), PAT ₹${n0(F.pat[0])} / ${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(old.pat[0])} / ${n0(old.pat[1])} / ${n0(old.pat[2])} cr). The Ramagundam share is cut to ₹125 cr for FY27E (was ₹135 cr).`,
    `Why still ${rating}: Sep-28E core EPS rises to ₹${coreSep.toFixed(2)} (₹11.03 at initiation) and the target to ₹${n0(V.tp)}. The price rose 15% on 2-Nov to ₹${PX}: ${r1(coreNow)}x Sep-28E core EPS after taking out the stakes, against the stock's own median of 18x. The post-Jul-2023 window (about 20x core: ₹${postTp}) and the bull case (₹${SC.bull.tp}) are near the price; only ICICI Direct's 22x consolidated FY28E EPS (₹${icici} on our numbers) gives HOLD. PL Capital (31-Oct) is BUY at ₹328, with consultancy at 24x.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `Core 18x Sep-28E core EPS ₹${coreSep.toFixed(2)} + stakes ₹${stakePs.toFixed(1)}/share (= ${pe.mult}x EPS ₹${pe.metric.toFixed(2)})`, Math.round(pe.value)],
      ['Consolidated P/E (cross-check)', `${pc.mult}x Sep-28E EPS ₹${pc.metric.toFixed(2)}`, Math.round(pc.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts: core business on P/E, Numaligarh Refinery at EIL's fair value and Ramagundam Fertilizers at carrying value, both at Mar-26 book), the 18x core multiple (own core forward P/E median since Apr-2021 x the capital-goods move, set at initiation) and the stake values; only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% against the 2-Nov-2026 close of ₹${PX} (₹251.85 on 30-Oct; the stock fell 19% in October from ₹${prev.price} at our initiation, then rose 15% on 2-Nov).`,
    scen: [['Bear', SC.bear.tp, '10x core: Middle East shut, Dangote slows, consultancy margin back below 24%, pay revision'], ['Base', V.tp, '18x Sep-28E core EPS + stakes at book'], ['Bull', SC.bull.tp, '20.5x core: Dangote on schedule, turnkey recovers, EBITDA margin ~17.8%']],
  },
  risks: [
    'Upside: the consultancy margin holds near H1\'s 28.5% instead of ~25%; each point on FY28E consultancy is about ₹29 cr of EBITDA (₹0.4 of EPS).',
    'Upside: change orders under negotiation are settled this year (management expects so), as in FY25-26; turnkey reaches management\'s 40% share in H2.',
    'Upside: Middle East awards resume (Aramco agreement), coal gasification and nuclear balance-of-plant orders from FY28.',
    'Downside: concentration on the Dangote group (about ₹8,250 cr of awards) and the court case at the Kenya site; overseas collections.',
    'Downside: a public-sector pay revision (no commission yet), stoppages at the Ramagundam urea plant, slower turnkey ramp-up.',
  ],
  estimates,
  keyFinNote: 'Consolidated; PAT and EPS include the share of Ramagundam Fertilizers (26%, equity-accounted) and the Numaligarh dividend; no minorities.',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, investor presentation and earnings call (held that afternoon; transcript posted later), PL Capital\'s 31-Oct result update, results-day news, and the 2-Nov closing price (Screener.in daily series, NSE). No pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ENGINERSIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model price ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${chg(0)} / ${chg(1)} / ${chg(2)}%`);
