// NLCINDIA Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 board meeting; results were
// filed with NSE/BSE during market hours on 4-Nov). Writes data/raw/NLCINDIA/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/NLCINDIA.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js NLCINDIA && node tools/authoring/NLCINDIA.update-Q2FY27.js
// No earnings call by the update date: NLC India held its Q2FY27 call on 20-Nov-2026, after this note, so nothing from it
// is used. Management commentary is replaced by the results-filing disclosures (summarised, not verbatim).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NLCINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NLCINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`NLCINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close).
const SRC = {
  fpj: { t: 'Free Press Journal, "NLC India Q2 profit jumps 83% to Rs1,328 crore, revenue rises 13%", 4-Nov-2026 16:38 IST (results filing, dividend, bonds, Ghatampur unit 4, NIRL offer for sale)', url: 'https://www.freepressjournal.in/business/nlc-india-q2-profit-jumps-83-to-1328-crore-revenue-rises-13' },
  oq: { t: 'Oquilia, "NLC India Q2 results: net profit more than doubles to Rs1,380.67 crore", 4-Nov-2026 14:18 IST (owners\' profit, minorities, deferred tax, EPS)', url: 'https://www.oquilia.com/news/nlc-india-q2-results-net-profit-more-than-doubles-to-rs-1380-crore' },
  mb: { t: 'Multibagg, NLC India Q2 FY27 results, 5-Nov-2026 (expense lines, regulatory deferral, segment results, BGRESL provision)', url: 'https://www.multibagg.ai/market-pulse/articles/nlc-india-q2-tax-credit-announcement-cmw38oqjl003h2hmnln203l4j' },
  ppd: { t: 'Power Peak Digest, NLC India Q2 FY27 results, dividend, bond issue, 5-Nov-2026', url: 'https://powerpeakdigest.com/nlc-india-q2-fy27-results-dividend-bond-issue/' },
  axis: { t: 'Axis Securities, NLC India Q2FY27 result update, 5-Nov-2026 (BUY, target Rs305 from Rs350)' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = operating profit before other income and regulatory-deferral movements); daily close 5-Nov-2026', url: 'https://www.screener.in/company/NLCINDIA/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation's FY27E (assumptions of 30-Sep-2026) after Q1's actuals:
// revenue: FY27E Rs20,672 cr less Q1 Rs4,717 cr, spread over Q2-Q4 in FY26's Q2-Q4 pattern (Q2 = 4,178 / 13,663 = 30.6%);
// EBITDA: FY27E Rs6,925 cr less Q1 Rs1,471 cr over the remaining revenue (34.2%); other income ex-regulatory deferral
// (FY27E Rs411 cr less Q1 Rs151 cr) / 3; finance cost (FY27E Rs1,620 cr less Q1 Rs382 cr) / 3; D&A (FY27E Rs2,536 cr less
// Q1 Rs666 cr) / 3; tax 31% (taxBuild); minorities (FY27E Rs266 cr less Q1 -Rs48 cr) / 3. Core PAT = before
// regulatory-deferral movements and the deferred-tax remeasurement (house rule: both exceptional).
const I = { sales: 20672, ebitda: 6925, oi: 411, int: 1620, dep: 2536, mi: 266 };
const Q1 = { rev: 4716.75, ebitda: 1471, oi: 151.10, int: 382.12, dep: 666, rda: 77.09, pbt: 652, mi: -47.94, own: 484.27, eps: 3.49 };
const est = { rev: (I.sales - Q1.rev) * 4178 / (4178 + 4443 + 5042) };
est.ebitda = est.rev * (I.ebitda - Q1.ebitda) / (I.sales - Q1.rev);
est.oi = (I.oi - Q1.oi) / 3; est.int = (I.int - Q1.int) / 3; est.dep = (I.dep - Q1.dep) / 3; est.mi = (I.mi - Q1.mi) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.core = est.pbt * 0.69 - est.mi;
// Q2FY27 actual (results filing via FPJ / Oquilia / Multibagg; EBITDA from Screener = revenue less operating expenses)
const act = { rev: 4732.35, ebitda: 1368, oi: 94.26, int: 437.57, dep: 728.53, pbtx: 295.95, rda: 168.70, pbt: 464.65, mi: -52.66, own: 1380.67, eps: 9.96, dtl: 714.17 };
act.core = act.pbtx * 0.69 - act.mi;
const q1 = { ...Q1, pbtx: Q1.pbt - Q1.rda }; q1.core = q1.pbtx * 0.69 - q1.mi;
const y = { rev: 4178.41, ebitda: 1400, oi: 4346.72 - 4178.41, int: 289.18, dep: 547.94, pbtx: 731.00, mi: 724.80 - 665.12, own: 665.12, eps: 4.80 };
y.core = y.pbtx * 0.69 - y.mi;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['₹ cr', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (ex reg. deferral)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before reg. deferral', a: act.pbtx, e: est.pbt, c: null, y: y.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'Core PAT to owners', a: act.core, e: est.core, c: null, y: y.core, q: q1.core, f: 'n0' },
    { k: 'Reported PAT to owners', a: act.own, e: null, c: null, y: y.own, q: q1.own, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: null, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, spread in FY26's quarterly pattern (revenue 30.6% of Q2-Q4, EBITDA margin 34.2%, tax 31%); finance cost ₹${n0(act.int)} cr vs our ₹${n0(est.int)} cr and D&A ₹${n0(act.dep)} cr vs ₹${n0(est.dep)} cr. Core PAT = PBT before regulatory-deferral movements (₹${n0(act.rda)} cr in Q2) at a 31% tax rate, less minorities; reported PAT carries a one-off ₹${n0(act.dtl)} cr deferred-tax credit from moving to the new tax regime and the regulatory-deferral income. No published consensus found; Axis Securities (5-Nov) called revenue a beat, EBITDA a miss and PAT a beat against its own numbers.`,
  src: [SRC.oq, SRC.mb, SRC.fpj, SRC.scr],
};

const ops = {
  // page columns are labelled QoQ/YoY; Q1 segment figures were not collected, so QoQ is blank
  verticals: [['Thermal power revenue', null, r1((3760.93 / 3394.65 - 1) * 100)], ['Mining revenue (incl. inter-segment)', null, r1((2295.88 / 2164.42 - 1) * 100)], ['Renewable power revenue', null, r1((242.26 / 194.11 - 1) * 100)], ['Group revenue from operations', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / y.rev - 1) * 100)]],
  geos: [['Segment profit: thermal', null, r1((358.82 / 483.72 - 1) * 100)], ['Segment profit: mining', null, r1((321.87 / 411.41 - 1) * 100)], ['Segment profit: renewables', null, r1((132.61 / 116.75 - 1) * 100)], ['Segment profit: total', null, r1((813.30 / 1011.88 - 1) * 100)]],
  kpis: [
    ['Segment revenue: thermal / mining / RE (₹ cr)', '3,761 / 2,296 / 242', 'Q2FY26: 3,395 / 2,164 / 194', 'Inter-segment sales ₹1,567 cr eliminated (lignite and coal to own plants)'],
    ['Segment profit before interest and tax (₹ cr)', '813', 'Q2FY26: 1,012', 'Thermal ₹359 cr (−26%), mining ₹322 cr (−22%), RE ₹133 cr (+14%)'],
    ['Fuel cost (₹ cr)', '1,164', 'Q2FY26: 825', '+41% YoY on 13% revenue growth: Ghatampur coal'],
    ['Net regulatory-deferral income (₹ cr)', '169', '77', 'Exceptional under the house rule; not in core PAT'],
    ['Deferred-tax credit (₹ cr)', '988', 'n.a.', '₹714 cr from remeasuring deferred tax under the new tax regime'],
    ['Minorities (₹ cr)', '(53)', '(48)', 'NUPPL (Ghatampur) loss-making for a second quarter'],
    ['BGRESL advances (NUPPL) (₹ cr)', '1,537', 'n.a.', 'Fully provided, incl. ₹567 cr accrued interest and LDs'],
    ['Interim dividend (₹/share)', '1.50', 'n.a.', 'Record date 12-Nov-2026 (FY26 interim ₹3.60)'],
    ['Bonds approved (₹ cr)', '2,500', 'n.a.', 'Private placement in tranches'],
  ],
  src: [SRC.mb, SRC.oq, SRC.fpj, SRC.ppd],
};

// No call by the update date: the commentary section carries the filing's disclosures, summarised by GAM (not verbatim).
const quotes = [
  ['Results filing, 4-Nov-2026: tax (GAM summary, not a quote)', 'Deferred tax remeasured on moving to the new tax regime: a credit of ₹714.17 cr in the half-year; total deferred-tax credit ₹987.74 cr in Q2 against current tax of ₹94.49 cr.', 'oq'],
  ['Results filing, 4-Nov-2026: NUPPL (GAM summary, not a quote)', 'A 100% provision has been made for ₹1,537.12 cr of advances recoverable from BGRESL on the NUPPL (Ghatampur) project, including ₹567.41 cr of accrued interest and liquidated damages.', 'mb'],
  ['Board, 4-Nov-2026 (GAM summary, not a quote)', 'Approved an additional 660 MW unit at Ghatampur (NUPPL), up to ₹2,500 cr of bonds, a further ₹2,000 cr equity in NIRL (total ₹5,119.75 cr) and an offer for sale of up to 10 crore NIRL shares in its IPO.', 'fpj'],
  ['Board, 4-Nov-2026 (GAM summary, not a quote)', 'Interim dividend of 15% (₹1.50 per share), record date 12-Nov-2026; 708.96 MW of renewable assets moved to NIRL for ₹853.97 cr under a second addendum (3-Sep-2026).', 'ppd'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD = { growth: [18, 6, 6], margin: [33.5, 34, 34.5], etr: [31, 30.5, 30] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', OLD.growth, AS.revenueGrowth],
    ['EBITDA margin (%)', OLD.margin, AS.ebitdaMargin],
    ['Income-tax rate (%), before minorities', OLD.etr, AS.taxBuild.etr],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pc = (a, b) => Math.round((a / b - 1) * 1000) / 10;
const cut = i => pc(F.pat[i], old.pat[i]);
const out = {
  symbol: 'NLCINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A tax credit hides a weak quarter: Ghatampur still short of coal. Core estimates cut 12-20%, SELL retained',
  verdict: `Reported profit doubled on a one-off ₹${n0(act.dtl)} cr deferred-tax credit, but core profit was a third below our path: EBITDA missed by ${Math.round((1 - act.ebitda / est.ebitda) * 100)}% and interest and depreciation ran higher. We cut FY27-29E PAT by ${Math.abs(Math.round(cut(1)))}-${Math.abs(Math.round(cut(2)))}%; a lower tax rate and the book-led SOTP leave the target at ₹${n0(V.tp)}, ${Math.abs(Math.round(V.upside))}% below the ₹${r1(M.price.last)} close: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13.3% YoY, +0.3% QoQ), ${Math.abs(Math.round(pc(act.rev, est.rev)))}% below our ₹${n0(est.rev)} cr; EBITDA ₹${n0(act.ebitda)} cr (−2% YoY) against our ₹${n0(est.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, Q2FY26 ${r1(mg(y))}%). Fuel cost rose 41% YoY; thermal segment profit fell 26% and mining 22%.`,
    `PBT before regulatory deferral ₹${n0(act.pbtx)} cr vs our ₹${n0(est.pbt)} cr: finance cost ₹${n0(act.int)} cr and D&A ₹${n0(act.dep)} cr as all of Ghatampur's interest and depreciation hit the P&L while it ran below capacity. Minorities were again a loss (−₹53 cr): NUPPL is losing money.`,
    `Reported PAT to owners ₹${n0(act.own)} cr (EPS ₹${act.eps}) includes a ₹${n0(act.dtl)} cr deferred-tax remeasurement on moving to the new tax regime and ₹${n0(act.rda)} cr of regulatory-deferral income; core PAT ~₹${n0(act.core)} cr vs our ₹${n0(est.core)} cr.`,
    `What changed: the lower tax rate (25.17% regime) is a lasting gain, but the Ghatampur ramp-up and the end of fixed-cost under-recovery move a year later. We cut FY27E revenue growth to 12.5% (from 18%) and EBITDA margin to 31% (from 33.5%), and raise finance cost and depreciation. Target ₹${n0(V.tp)} unchanged (method and component multiples unchanged).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's SELL rested on two points: the street (and the company's plan) assumed capacity that is not yet producing, and reported earnings are flattered by regulatory true-ups. Q2 supports both. Revenue was flat QoQ despite Ghatampur's third unit being declared commercial in June, segment profit fell 20% YoY, and the headline profit came from tax remeasurement and regulatory-deferral income. The stock rose 7.5% on results day (₹230.31 to ₹247.68) on the headline and gave back 2.5% on 5-Nov.`,
    `Estimates: we now take FY27E revenue ₹${n0(F.sales[0])} cr (H2 +8% YoY), EBITDA margin 31.0% (H1 30.0%, H2 ~32%), finance cost ₹1,730 cr and a 4.4% depreciation rate (Q2's ₹729 cr runs at ~₹2,900 cr a year). FY28E revenue growth rises to 9% (from 6%) because Ghatampur's full output, Pachwara and ~950 MW of NIRL capacity arrive a year later on a lower base; FY28-29E margins are 100 bp below our initiation while CERC's 2024-29 tariffs and NUPPL's final tariff are pending. The tax rate falls to 25.5% from FY28E (was 30-30.5%), and NUPPL's minorities turn from a ₹209 cr charge to a ₹60 cr credit in FY27E.`,
    `Net: PAT to owners falls ${Math.abs(cut(0))}% / ${Math.abs(cut(1))}% / ${Math.abs(cut(2))}% for FY27-29E (FY29E also carries the engine's higher depreciation). We ignore the ₹${n0(act.dtl)} cr tax credit in our forecasts; it adds ~₹5 a share to FY27 reported EPS and to book value. The BGRESL provision (₹1,537 cr) does not show in the quarter's operating expenses; we read it as a provision against advances on the balance sheet and have not changed NUPPL's capital cost.`,
  ],
  valuation: {
    rows: [
      ['SOTP, P/B-led (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (core 1.25x book + NIRL 9.5x EV/EBITDA)`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', 'WACC 8.8%, terminal growth 5%: negative while capex runs at 50-65% of revenue', Math.round(dcf.value)],
    ],
    text: `We keep the method and the component multiples (core book at 1.25x from NLC's own forward P/B history and the power peers' de-rating, NIRL at 9.5x EV/EBITDA). Lower earnings trim Sep-28E book to ₹${r1(pb.metric)} (from ₹178.8); NIRL's value does not move, so the blend rises to ${pb.mult}x book (was 1.242x) and the SOTP still rounds to a target of ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${r1(M.price.last)}. Street: Axis Securities (5-Nov) BUY, target ₹305 (from ₹350); we remain well below it.`,
    scen: [['Bear', SC.bear.tp, 'Ghatampur stays short of coal, CERC trims tariffs, Talabira TPP slips: core at 0.6x book'], ['Base', V.tp, `${pb.mult}x Sep-28E book (SOTP: core 1.25x, NIRL 9.5x)`], ['Bull', SC.bull.tp, 'Under-recovery ends, Ghatampur and NIRL deliver the company plan: core at 1.5x book']],
  },
  risks: [
    "Upside: Ghatampur's coal supply normalises faster and CERC issues NUPPL's final tariff (RCE-III ₹23,267 cr) in full.",
    "Upside: NIRL's IPO prices the renewables arm well above our 9.5x EV/EBITDA, re-rating the SOTP.",
    "Upside: CERC's 2024-29 tariff orders bring large true-ups (cash and arrears interest), as in FY26.",
    'Downside: DISCOM power surrender at Neyveli rises again; e-auction coal prices fall further.',
    'Execution: the ₹1.0-1.6 lakh cr capex plan (Talabira TPP, Ghatampur unit 4, 16 GW of RE) stretches the balance sheet (D/E 1.2x).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results filing and board outcome as reported on results day, the Axis Securities note of 5-Nov-2026 and the 5-Nov closing price (Screener.in daily series). The earnings call was held on 20-Nov-2026, after this note, and is not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NLCINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} core PAT ${Math.round(est.core)} vs act ${Math.round(act.core)}`);
