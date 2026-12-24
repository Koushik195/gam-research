// CESC Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results: the board met 10:30-11:15 IST
// and the results and investor update were filed the same day). CESC's financial year ends 31 March (results "for the quarter
// and half-year ended 30-Sep-2026"), so Jul-Sep 2026 is Q2FY27. Writes data/raw/CESC/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/CESC.json; old estimates are the initiation's
// (history.json); the initiation's FY27E lines (D&A, interest, other income, segment EBITDA) from public/frozen/CESC.json.
// Drivers were revised in assumptions.json (_q2Why notes); the SOTP parts were recomputed at the initiation multiples.
// Usage: node src/model.js CESC && node tools/authoring/CESC.update-Q2FY27.js && node src/model.js CESC
// Do NOT run tools/authoring/CESC.js, CESC.val.js or CESC.build.js after the as-of moved (CESC.js is guarded; the build
// would restore the old depreciation base, see assumptions._q2DepWhy).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CESC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CESC.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CESC.json'), 'utf8')).forecast.F;
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`CESC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => (b ? r1((a - b) / Math.abs(b) * 100) : null);
// 6-Nov-2026 close (Screener.in daily series, NSE). data/market/closes/2026-11-06.json has no CESC close yet, so the engine
// still prices at the last weekly point (₹124.63, 30-Oct); the note uses the actual close.
const PX = 126.25;

// Sources (all public by the close on 6-Nov-2026). No earnings-call transcript or recording was found for the quarter;
// commentary is the company's own text in the 5-Nov investor update.
const SRC = {
  ppt: { t: 'CESC Investors Update Q2 FY27 (filed with BSE/NSE 5-Nov-2026; consolidated and standalone P&L, subsidiary table, operating data, Sep-26 balance sheet)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/56500120-9b78-4594-bd94-cf7d81717aae.pdf' },
  mb: { t: 'Multibagg, 5-Nov-2026 (results filing: tax, regulatory provision, H1 cash flow and balance sheet)', url: 'https://www.multibagg.ai/market-pulse/articles/cesc-limited-q2-profit-slips-announcement-cmw3iygwm0040jk2r9igps59s' },
  iw: { t: 'InvestyWise, 5-Nov-2026 (board meeting 10:30-11:15 IST, 5-Nov-2026)', url: 'https://www.investywise.com/?p=131386' },
  nuv: { t: 'Business Today, 13-Oct-2026: Nuvama Q2 preview (CESC PAT +8% YoY)', url: 'https://www.businesstoday.in/markets/stocks/story/suzlon-iex-tata-power-ntpc-power-grid-cesc-acme-what-to-watch-in-q2-561191-2026-10-13' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 6-Nov-2026 (BUY, target ₹195 from ₹204; PAT 7% below its estimate; Bhadla transmission in Q4FY27)', url: 'https://www.plindia.com/pl-research/cesc-cesc-in-q2fy27-result-update-transmission-to-address-re-curtailment-buy/' },
  ko: { t: 'Kotak Securities Rating Monitor, 9-Oct-2026 (ADD from REDUCE, fair value ₹145 from ₹172)', url: 'https://www.kotakneo.com/uploads/Rating_Monitor_CESC_9_Oct_2026_3667937c70.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit before other and regulatory income; owners\' EPS) and daily closes (6-Nov-2026: ₹126.25)', url: 'https://www.screener.in/company/CESC/consolidated/' },
};

// GAM's implied Q2FY27 = the initiation's FY27E less the reported Q1FY27, split on last year's Q2 share of Q2-Q4 (FY26 quarters:
// revenue 5,267 / 4,005 / 4,096; company EBITDA 1,217 of Q2-Q4 3,527; finance cost 337 / 343 / 317; D&A 311 / 308 / 304).
// Company EBITDA (incl. other and regulatory income, after deposit interest) FY27E = engine EBITDA + other income − deposit
// interest (₹185 cr); finance cost FY27E = engine interest − deposit interest. Tax 23.6% and minorities 3.4% of PBT (27% in all).
const DI = 185, fy = { rev: FZ.sales[0], coEb: FZ.ebitda[0] + FZ.otherIncome[0] - DI, fc: FZ.interest[0] - DI, dep: FZ.dep[0], oi: 300, reg: 600 };
const q1 = { rev: 5485, coEb: 1149, oi: 74, reg: 180, fc: 312, dep: 291, pbt: 546, pat: 419, own: 3.03 * sh, eps: 3.03 };
const w = { rev: 5267 / (5267 + 4005 + 4096), coEb: 1217 / (4707 - 1180), fc: 337 / (337 + 343 + 317), dep: 311 / (311 + 308 + 304), oi: 84 / (357 - 78), reg: 72 / (903 - 233) };
const est = Object.fromEntries(['rev', 'coEb', 'fc', 'dep', 'oi', 'reg'].map(k => [k, (fy[k] - q1[k]) * w[k]]));
est.pbt = est.coEb - est.fc - est.dep; est.pat = est.pbt * 0.764; est.own = est.pbt * 0.73; est.eps = est.own / sh; est.op = est.coEb - est.oi - est.reg;
const act = { rev: 5607, coEb: 1217, oi: 79, reg: 99, fc: 335, dep: 296, pbt: 586, pat: 438, own: 423, eps: 3.19 };
const ly = { rev: 5267, coEb: 1217, oi: 84, reg: 72, fc: 337, dep: 311, pbt: 569, pat: 448, own: 428, eps: 3.23 };
for (const o of [act, ly, q1]) o.op = o.coEb - o.oi - o.reg;
const mg = o => o.op / o.rev * 100, cons = { pat: 448 * 1.08 }, plEst = 438 / 0.93;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, company basis (₹ cr)', a: act.coEb, e: est.coEb, c: null, y: ly.coEb, q: q1.coEb, f: 'n0', note: 'Includes other and regulatory income' },
    { k: 'Operating EBITDA, Screener basis (₹ cr)', a: act.op, e: est.op, c: null, y: ly.op, q: q1.op, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other + regulatory income (₹ cr)', a: act.oi + act.reg, e: est.oi + est.reg, c: null, y: ly.oi + ly.reg, q: q1.oi + q1.reg, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fc, e: est.fc, c: null, y: ly.fc, q: q1.fc, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.own, e: est.own, c: null, y: ly.own, q: q1.own, f: 'n0' },
    { k: 'EPS, owners (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less the reported Q1, on FY26's Q2 share of Q2-Q4 (revenue ${r1(w.rev * 100)}%, company EBITDA ${r1(w.coEb * 100)}%, finance cost and D&A ~34%); tax and minorities 27% of PBT. Company EBITDA includes other income (₹79 cr) and net regulatory income (₹99 cr); Screener's operating EBITDA excludes both. Consensus = Nuvama's preview (PAT +8% YoY); Prabhudas Lilladher's estimate was ~₹${n0(plEst)} cr (PAT 7% below it). Minorities ₹15 cr (Noida, Crescent, Purvah).`,
  src: [SRC.ppt, SRC.mb, SRC.scr, SRC.nuv, SRC.pl],
};

// Operating metrics. EBITDA by business (company basis, ₹ cr) [Q2FY27, Q1FY27, Q2FY26] from the subsidiary tables of the Q1 and Q2
// investor updates; Purvah Green was first shown in Q2 (Q2FY26 ₹(4) cr).
const EB = [['Kolkata licence (standalone)', 688, 631, 705], ['Haldia Energy', 199, 201, 220], ['Dhariwal Infrastructure', 250, 223, 195],
  ['Crescent Power', 21, 32, 30], ['Noida Power', 114, 109, 118], ['Chandigarh Power', 12, 18, 20], ['Rajasthan franchises', 24, 40, 25],
  ['Malegaon franchise', -38, -40, -32], ['Purvah Green (renewables)', 24, null, null], ['Consolidated', 1217, 1149, 1217]];
const lbl = (k, a) => `${k}: ${a < 0 ? `loss ₹${n0(-a)}` : `₹${n0(a)}`} cr`;
const ops = {
  verticalsHead: 'EBITDA by business, Q2FY27 (company basis)', geosHead: 'Volumes, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: EB.map(([k, a, q, y]) => [lbl(k, a), q == null ? null : pch(a, q), y == null ? null : pch(a, y)]),
  geos: [['Kolkata units sold incl. export (3,468 MU)', pch(3468, 3610), pch(3468, 3226)], ['Kolkata own generation (1,728 MU)', pch(1728, 1668), pch(1728, 1494)],
    ['Kolkata power purchased (2,142 MU)', pch(2142, 2332), pch(2142, 2128)], ['Noida units sold (1,285 MU)', pch(1285, 1169), pch(1285, 1154)],
    ['Chandigarh units sold (603 MU)', pch(603, 435), pch(603, 569)], ['Rajasthan franchises units sold (761 MU)', null, pch(761, 737)],
    ['Malegaon units sold (256 MU)', null, pch(256, 240)], ['Budge Budge units sent out (1,365 MU)', null, pch(1365, 1295)],
    ['Haldia units sent out (1,216 MU)', null, pch(1216, 1234)], ['Dhariwal units sent out (1,085 MU)', null, pch(1085, 1044)]],
  kpis: [
    ['Kolkata T&D loss (%)', '6.61 (H1)', '6.85', 'FY26 6.11%: still ~2 points inside the norm, a gap that narrows as norms tighten'],
    ['Noida / Chandigarh T&D loss (%)', '6.98 / 7.0', '8.5 / n.a.', 'Q2FY26 8.16% / 10.99%; Noida revenue +14% YoY, PAT ₹53 cr (₹59 cr)'],
    ['Malegaon T&D loss (%)', '35.7', '35.9', 'Q2FY26 37.3%; loss after tax ₹42 cr (Q1 ₹43 cr)'],
    ['PLF: Budge Budge / Southern (%)', '90.4 / 83.8', '87.3 / 80.9', 'Southern 29.8% a year ago: Kolkata bought less power (+1% YoY)'],
    ['PLF: Haldia / Dhariwal (%)', '99.2 / 88.1', '98.4 / 82.3', 'Dhariwal EBITDA ₹250 cr (+28% YoY) on its medium-term PPAs'],
    ['Purvah Green revenue / EBITDA / PAT (₹ cr)', '36 / 24 / (28)', 'n.a.', 'Bhadla 300 MW curtailed until permanent transmission in Q4FY27 (PL); loss ₹3 cr a year ago'],
    ['Net regulatory income (₹ cr)', '99', '180', 'Standalone ₹29 cr (₹54 cr); deferral balance ₹9,014 cr (Mar-26 ₹8,666 cr)'],
    ['Net debt (₹ cr)', '~17,680', '15,593 (Mar-26)', 'Borrowings ₹22,017 cr less cash ₹4,243 cr and investments; H1 dividends ₹804 cr'],
    ['Capex, H1 (₹ cr)', '2,010', '', 'PP&E and work in progress; our FY27E has ~₹7,400 cr before ReNew'],
    ['Renewables contracted (GWp)', '4.9', '4.8 (Sep deck)', '1.8 operating incl. ReNew\'s 1.4 (not yet closed); +49.5 MW C&I wind PPA'],
  ],
  src: [SRC.ppt, SRC.pl],
};

const quotes = [
  ['CESC, Investors Update (ReNew portfolio)', 'Transaction expected to close before 21st Nov\'26', 'p. 7'],
  ['CESC, Investors Update (ReNew portfolio)', 'This acquisition accelerates the journey towards becoming a 10GW RE company in few years', 'p. 7'],
  ['CESC, Investors Update (Purvah Green)', 'The acquisition converts Purvah from a development-led platform into one generating recurring contracted cash flows today', 'p. 9'],
  ['CESC, Investors Update (Malegaon)', 'T&D Loss reduced to 35.7% in Q2 FY27 from 37.3% in Q2 FY26 driven by vigilance and various loss reduction initiatives', 'p. 4'],
].map(([who, text, p]) => ({ who, text, src: `Investors Update Q2 FY27, 5-Nov-2026, ${p}` }));

// Change in estimates: old = initiation (history.json; segment EBITDA, D&A and interest from the frozen initiation model).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => F.seg[k].adjEbitda.map(Math.round), segO = k => FZ.seg[k].adjEbitda.map(Math.round);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Kolkata licence EBITDA (₹ cr)', segO('kol'), seg('kol')],
    ['Thermal subsidiaries EBITDA (₹ cr)', segO('gen'), seg('gen')],
    ['Other distribution EBITDA (₹ cr)', segO('dist'), seg('dist')],
    ['Renewables EBITDA (₹ cr)', segO('re'), seg('re')],
    ['Depreciation (₹ cr)', FZ.dep.map(Math.round), F.dep.map(Math.round)],
    ['Interest incl. deposit interest (₹ cr)', FZ.interest, F.interest],
  ],
};

const sp = V.sotp.parts, ps = i => r1(sp[i].perShare);
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const coreLbl = AS.valuation.parts[0].metricLabel.match(/= ₹([\d,]+) cr/)[1];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = (V.tp / PX - 1) * 100, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100), vs = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: 'CESC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  keyFinNote: 'EBITDA is Screener\'s operating profit (before other income and regulatory income); PAT and EPS are owners\' profit, after the Noida, Crescent and Purvah minorities.',
  title: `Old thermal plants carry the quarter; Kolkata, Noida and Purvah lag. Lower depreciation lifts FY28-29E EPS ~${Math.round((chg(1) + chg(2)) / 2)}%; SELL, target ₹${n0(V.tp)}`,
  verdict: `Operating EBITDA was ${Math.abs(vs(act.op, est.op))}% short of our path and owners' PAT ₹${n0(act.own)} cr ${vs(act.own, est.own)}% ahead of it, on lower depreciation and interest; the street expected more (PAT ~${Math.abs(vs(act.pat, cons.pat))}% below Nuvama's preview). We cut business EBITDA by 2-3% and reset depreciation and funding cost: EPS ${chg(0) >= 0 ? '+' : ''}${chg(0)}% / +${chg(1)}% / +${chg(2)}% for FY27-29E and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${PX} the stock is ${Math.abs(Math.round(up))}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1((act.rev / ly.rev - 1) * 100)}% YoY), on our path: Kolkata +7% (units +8%, own generation +16%), Noida +14% (units +11%). Company EBITDA ₹${n0(act.coEb)} cr, flat YoY and ${Math.abs(vs(act.coEb, est.coEb))}% below our ₹${n0(est.coEb)} cr; before other and regulatory income (Screener) ₹${n0(act.op)} cr (−2% YoY), margin ${r1(mg(act))}% (${r1(mg(ly))}% a year ago, our ${r1(mg(est))}%).`,
    'Dhariwal (₹250 cr, +28% YoY on its medium-term PPAs) and Budge Budge (PLF 90%) carried the quarter. Kolkata (₹688 cr, −2%: regulatory income ₹29 cr vs ₹54 cr), Haldia (−10%), Chandigarh (₹12 cr vs ₹20 cr), Malegaon (loss ₹38 cr) and Purvah (EBITDA ₹24 cr, loss ₹28 cr: Bhadla curtailed) lagged.',
    `Below EBITDA it was better: finance cost ₹${act.fc} cr (our ₹${n0(est.fc)} cr) and D&A ₹${act.dep} cr (our ₹${n0(est.dep)} cr; standalone D&A −15% YoY). PAT ₹${act.pat} cr (−2% YoY) against Nuvama's +8% preview; owners' PAT ₹${act.own} cr (H1 ₹${n0(q1.own + act.own)} cr, +1% YoY). Net debt rose to ~₹17,700 cr (Mar-26 ₹15,593 cr) after ₹804 cr of dividends and ₹2,010 cr of H1 capex.`,
    'What changed: Kolkata EBITDA before regulatory income −3%, Noida, Chandigarh and Malegaon −₹55-60 cr a year, Dhariwal +₹40-60 cr; Bhadla curtailed until Q4FY27 and ReNew consolidated from ~21-Nov (was 1-Nov); the depreciation base ~₹120 cr a year lower and debt cost −20 bp. Method and multiples (1.25x core book, 9x renewables EBITDA) unchanged.',
  ],
  results, ops, quotes,
  view: [
    `The initiation case: CESC is a book-value compounder with a cap on returns. Kolkata, Haldia and Noida earn what their regulators allow; the new money goes into contracted renewables whose value depends on being built and run on time. Q2 fits that. H1 owners' PAT is up 1%; the beat against our path came from the old thermal plants and from depreciation and interest, while the businesses meant to grow (Purvah, Noida, Chandigarh) disappointed. Profit quality is lower than the headline: most of our EPS upgrade is depreciation, not operations.`,
    `Renewables: in its first disclosed quarter Purvah earned EBITDA of ₹24 cr on revenue of ₹36 cr from the 300 MW Bhadla plant, which runs on temporary connectivity until its transmission line arrives in Q4FY27 (PL). The ReNew SPVs (1.4 GWp, EV ₹4,859 cr) had still not closed on 5-Nov ("before 21st Nov'26"; the Aug deck said before 31-Oct). FY27E renewables EBITDA falls to ₹${n0(F.seg.re.adjEbitda[0])} cr (₹${n0(FZ.seg.re.adjEbitda[0])} cr); FY28-29E is unchanged at ₹${n0(F.seg.re.adjEbitda[1])} / ${n0(F.seg.re.adjEbitda[2])} cr, but H1 capex of ₹2,010 cr against ~₹7,400 cr of organic spend in our FY27E says the pipeline is running late.`,
    `Regulated and thermal: Kolkata's H1 EBITDA before regulatory income rose 3.6% (we had 7% for the year): FY27E ₹2,230 cr (₹2,290 cr), regulatory income kept at ₹200 cr (H1 ₹51 cr; true-ups land in H2). Noida's units grew 11% but EBITDA only 3% in H1: −₹25-35 cr a year; Chandigarh ₹60 cr (₹75 cr); Malegaon loss ₹115 cr (₹100 cr). Dhariwal ₹880 cr (₹820 cr) while its PPAs run to FY28E. Below EBITDA, H1 D&A fell 5% (standalone −16%, reason not given) and finance cost 8% despite more debt: FY27-29E D&A −₹${Math.round(Math.abs(F.dep[0] - FZ.dep[0]) / 10) * 10}-${Math.round(Math.abs(F.dep[2] - FZ.dep[2]) / 10) * 10} cr, interest −₹40 cr a year.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Kolkata, thermal and distribution: 1.25x Sep-28E owners' book ex renewables ₹${coreLbl} cr`, ps(0)],
      ['Renewables (100%)', `9x Sep-28E EBITDA ₹${n0(sp[1].metric)} cr`, ps(1)],
      ['Less renewables project net debt', `Sep-27E ₹${n0(-sp[2].value)} cr`, ps(2)],
      ['Plus FY30 projects at cost; less Purvah minorities', `₹${n0(sp[3].value)} cr; ₹${n0(-sp[4].value)} cr`, r1(sp[3].perShare + sp[4].perShare)],
      ['SOTP = target', 'Rounded to ₹1', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (the street's sum of the parts: book for the regulated and thermal businesses, EV/EBITDA for renewables) and the multiples, derived at initiation from CESC's own forward P/B and EV/EBITDA since 2021 and the power peers' five-year move; five weeks on, only the earnings change. Higher retained profit lifts the core book to ₹${coreLbl} cr (₹9,219 cr); the later ReNew close leaves more project debt at Sep-27E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(up))}% below the 6-Nov-2026 close of ₹${PX}: ${rating}. The stock fell 3.1% on 6-Nov (₹130.25 on 5-Nov). Street: PL BUY ₹195 (from ₹204, 6-Nov), Kotak ADD ₹145 (from ₹172, 9-Oct); we sit below both because we pay CESC's own 1.25x book for Kolkata, not 1.5-2.5x regulated equity, and deduct the renewables' project debt.`,
    scen: [['Bear', SC.bear.tp, '0.85x core book (the pre-2024 level); WBERC disallowances, Dhariwal back to ~₹4/unit, renewables slip, 8.5x'], ['Base', V.tp, '1.25x core book + 9x renewables Sep-28E EBITDA'], ['Bull', SC.bull.tp, '1.45x core book + 10x: renewables on time, Kolkata losses stay low, Dhariwal tariffs roll over']],
  },
  risks: [
    'Upside: Purvah commissions its 4.9 GWp on the deck\'s timeline (annualised EBITDA ~₹3,000 cr) and the market pays the street\'s 1.5-2.5x regulated equity for Kolkata.',
    'Upside: faster recovery of the ₹9,014 cr regulatory deferral balance; WBERC true-ups in cash.',
    'Downside: the ReNew completion slips again (guided before 31-Oct, then before 21-Nov); Bhadla stays curtailed beyond Q4FY27.',
    'Downside: leverage: net debt ~₹17,700 cr and rising with FY27E capex of ~₹12,000 cr incl. ReNew and the cell plant; an equity raise at Purvah.',
    'Our depreciation cut assumes H1\'s lower run-rate (standalone −16%) lasts; the company has not explained it. Malegaon losses (35.7%) persist.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and Investors Update (BSE/NSE), results-day news, Nuvama\'s 13-Oct preview, Kotak\'s 9-Oct and PL\'s 6-Nov notes, and the 6-Nov closing price (Screener.in daily series). No earnings-call transcript or recording for the quarter was found; company commentary is from the Investors Update.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CESC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} coEBITDA ${n0(est.coEb)} op ${n0(est.op)} PAT ${n0(est.pat)} own ${n0(est.own)} vs act ${act.rev}/${act.coEb}/${act.op}/${act.pat}/${act.own}; EPS chg ${[0, 1, 2].map(chg).join('/')}%`);
