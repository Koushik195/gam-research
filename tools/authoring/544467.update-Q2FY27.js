// NSDL (BSE 544467) Q2FY27 results update, dated 2-Nov-2026: the trading day after the results, which the board approved and
// filed with BSE on Saturday 31-Oct-2026 (meeting 14:30-18:15 IST). NSDL's year ends in March (AR FY26; results "for the
// quarter and half year ended September 30, 2026"), so the quarter is Q2FY27 (Jul-Sep 2026). Writes
// data/raw/544467/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/544467.json; old ones from the frozen initiation model (public/frozen/544467.json) and history.json.
// Usage: node src/model.js 544467 && node tools/authoring/544467.update-Q2FY27.js && node src/model.js 544467
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', '544467', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', '544467.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', '544467.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`544467 model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => r1((a / b - 1) * 100);
// NSDL trades on BSE only. The engine's as-of price is Screener's weekly point of 30-Oct (Rs701.10); the update uses the
// exact BSE close of 2-Nov-2026 from the BSE equity bhavcopy (scrip 544467: open 710.10, high 734.00, low 710.10, close 720.60).
const PRICE = 720.6, PREV_CLOSE = 701.1;
const UP = (V.tp / PRICE - 1) * 100;

// Sources (all public by the 2-Nov-2026 close). The Q2 earnings call was held at 16:30 IST on 2-Nov (after the close) and is
// not used; the management quotes are from the Q1FY27 call (31-Jul-2026), which set the path that Q2 tests.
const SRC = {
  res: { t: 'NSDL unaudited standalone and consolidated results, quarter ended 30-Sep-2026 (outcome of board meeting, filed with BSE 31-Oct-2026): consolidated P&L p.9, balance sheet p.10, cash flow p.11, segment note p.12', url: 'https://nsdl.com/nsdl/2026-10/Outcome%20of%20BM_signed.pdf' },
  pr: { t: 'NSDL press release, Q2 and H1 FY27 results, 31-Oct-2026', url: 'https://nsdl.com/nsdl/2026-10/Signed%20Press%20Release%20-%20Q2%20and%20H1%20FY27%20Financial%20Results.pdf' },
  deck: { t: 'NSDL Q2FY27 earnings presentation, filed with BSE 31-Oct-2026 (standalone p.14-16, revenue breakdown p.16, NPBL p.26)', url: 'https://nsdl.com/nsdl/2026-10/Signed%20Intimation_Presentation_ICICI%20sec.pdf' },
  q1call: { t: 'NSDL Q1FY27 earnings call, 31-Jul-2026 (transcript filed with BSE 5-Aug-2026)', url: 'https://nsdl.com/nsdl/2026-08/Outcome_Transcript%20signed.pdf' },
  callint: { t: 'NSDL intimation of the Q2FY27 conference call, 22-Oct-2026 (Monday 2-Nov-2026, 16:30 IST)', url: 'https://nsdl.com/nsdl/2026-10/Reg%2030%20-%20ICICI%20Conference%20Call%20-%2002.11.2026%20signed.pdf' },
  bse: { t: 'BSE equity bhavcopy, 2-Nov-2026 (scrip 544467: close ₹720.60, previous close ₹701.10)', url: 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261102_F_0000.CSV' },
};

// Actuals, Rs crore (filing p.9 and p.12, Rs lakh / 100). PAT to owners (the model's basis: the 4.95% minority in the bank sits
// in the tax line). EBITDA on Screener's basis = revenue less employee cost, investor-protection-fund contribution and other
// expenses. Segment EBITDA = segment result + depreciation (standalone D&A from the deck; the subsidiaries' D&A split between
// NDML and the bank on the FY26 segment ratio, 41:59, a GAM estimate).
const Q = (o) => ({ ...o, ebitda: o.rev - o.emp - o.ipf - o.oth });
const act = Q({ rev: 545.8933, dp: 227.7988, dm: 25.3901, bs: 292.7045, dpRes: 109.9209, dmRes: 8.5255, bsRes: 5.8342, emp: 53.4827, ipf: 5.661, oth: 344.445, da: 14.8984, sDa: 9.8, oi: 36.6815, pbt: 161.9181, pat: 122.223, eps: 6.11 });
const q1 = Q({ rev: 516.6257, dp: 182.1383, dm: 20.6467, bs: 313.8407, dpRes: 80.0099, dmRes: 3.1592, bsRes: 1.8821, emp: 54.0024, ipf: 3.8808, oth: 357.7784, da: 14.497, sDa: 9.6, oi: 43.8661, pbt: 128.8403, pat: 98.1879, eps: 4.91, fin: 1.7016 });
const yago = Q({ rev: 400.0417, dp: 204.144, dm: 19.344, bs: 176.5537, dpRes: 108.0265, dmRes: 4.6446, bsRes: 1.5866, emp: 44.6385, ipf: 5.4137, oth: 222.0503, da: 11.1027, sDa: 6.5, oi: 32.1793, pbt: 146.1876, pat: 110.3885, eps: 5.52 });
const W = 7.59 / (7.59 + 10.9);
const segE = o => ({ dp: o.dpRes + o.sDa, dm: o.dmRes + (o.da - o.sDa) * W, bs: o.bsRes + (o.da - o.sDa) * (1 - W) });
const eA = segE(act), e1 = segE(q1), e0 = segE(yago);

// GAM's implied Q2 estimate = the initiation's FY27E less Q1FY27 actual, per segment: depository on last year's Q2 share of
// Q2-Q4 (Rs204.2 cr of Rs543.8 cr = 37.6%) at the margin the rest of FY27E implied; NDML evenly; the bank at the ~Rs270 cr a
// quarter the initiation took from management's Q1 guidance; Rs1 cr a quarter of unallocated cost; other income Rs36 cr (the
// initiation's stated quarterly run-rate); depreciation and finance cost evenly; 24.6% tax incl. minorities.
const S0 = OF.seg, sh2 = 204.2 / (204.2 + 169 + 170.6);
const est = { dp: (S0.dp.revenue[0] - q1.dp) * sh2, dm: (S0.dm.revenue[0] - q1.dm) / 3, bs: (S0.bs.revenue[0] - q1.bs) / 3 };
est.dpM = (S0.dp.adjEbitda[0] - e1.dp) / (S0.dp.revenue[0] - q1.dp);
est.dmM = (S0.dm.adjEbitda[0] - e1.dm) / (S0.dm.revenue[0] - q1.dm);
est.bsM = (S0.bs.adjEbitda[0] - e1.bs) / (S0.bs.revenue[0] - q1.bs);
est.rev = est.dp + est.dm + est.bs;
est.ebitda = est.dp * est.dpM + est.dm * est.dmM + est.bs * est.bsM - 1;
est.oi = 36;
est.pbt = est.ebitda - (OF.dep[0] - q1.da) / 3 + est.oi - (OF.interest[0] - q1.fin) / 3;
est.pat = est.pbt * (1 - 0.246); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yago.rev, q: q1.rev, f: 'n0' },
    { k: 'Depository revenue (₹ cr)', a: act.dp, e: est.dp, c: null, y: yago.dp, q: q1.dp, f: 'n1' },
    { k: 'Payments bank revenue (₹ cr)', a: act.bs, e: est.bs, c: null, y: yago.bs, q: q1.bs, f: 'n1' },
    { k: 'NDML revenue (₹ cr)', a: act.dm, e: est.dm, c: null, y: yago.dm, q: q1.dm, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yago.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.ebitda / est.rev * 100, c: null, y: mg(yago), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depository segment EBITDA margin (%)', a: eA.dp / act.dp * 100, e: est.dpM * 100, c: null, y: e0.dp / yago.dp * 100, q: e1.dp / q1.dp * 100, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yago.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yago.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yago.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 actual, by segment: depository ₹${r1(est.dp)} cr (last year's Q2 share of Q2-Q4) at the ${r1(est.dpM * 100)}% margin the rest of FY27E implied; payments bank ₹${n0(est.bs)} cr (management's Q1-call guidance: back to about the Q4FY26 level); NDML ₹${r1(est.dm)} cr; other income ₹36 cr; 24.6% tax. No pre-results consensus or broker preview published by the 2-Nov close was found. EBITDA on Screener's basis (before other income; the company's own EBITDA, ₹178.5 cr, includes it). Segment EBITDA margin = segment result + depreciation (subsidiary depreciation split is a GAM estimate). PAT to owners (reported ₹122.5 cr incl. ₹0.2 cr minority).`,
  src: [SRC.res, SRC.deck],
};

// Depository revenue lines (standalone; deck p.16, growth as the deck states it) and subsidiary/segment lines (filing p.12).
const ops = {
  verticalsHead: 'Depository revenue lines (standalone)', geosHead: 'Segments and subsidiaries', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Annual custody fee (₹101.8 cr)', 0.8, 14.5], ['Corporate action / IPO (₹36.5 cr)', 93.1, 24.2], ['e-Voting (₹31.9 cr)', 258.3, 10.2], ['Other transaction charges (₹25.0 cr)', 17.4, -12.4], ['Pledge fee (₹17.2 cr)', -0.3, 18.1], ['Settlement fee (₹15.5 cr)', 4.4, 11.2], ['Depository revenue (₹227.8 cr)', 25.1, 11.6]],
  geos: [
    [`Payments bank revenue (₹${r1(act.bs)} cr)`, pct(act.bs, q1.bs), pct(act.bs, yago.bs)],
    ['NPBL total income, bank basis (₹292.3 cr)', pct(292.3, 314.1), 62.9],
    [`NDML revenue (₹${r1(act.dm)} cr)`, pct(act.dm, q1.dm), pct(act.dm, yago.dm)],
    [`Depository segment result (₹${r1(act.dpRes)} cr)`, pct(act.dpRes, q1.dpRes), pct(act.dpRes, yago.dpRes)],
    [`NDML segment result (₹${r1(act.dmRes)} cr)`, pct(act.dmRes, q1.dmRes), pct(act.dmRes, yago.dmRes)],
    [`Payments bank segment result (₹${r1(act.bsRes)} cr)`, pct(act.bsRes, q1.bsRes), pct(act.bsRes, yago.bsRes)],
    [`Other income (₹${r1(act.oi)} cr)`, pct(act.oi, q1.oi), pct(act.oi, yago.oi)],
  ],
  kpis: [
    ['Demat (BO) accounts (lakh)', '471.8', '456.3', 'Net adds 15.6 lakh (Q2FY26: 13.9 lakh); +12.7% YoY'],
    ['Share of net new demat accounts (%)', '17.2', '17.6', 'H1FY27 17.4% (H1FY26 16.6%); ~18.3% on a gross basis'],
    ['Unlisted companies admitted (no.)', '3,197', '3,406', 'Q2FY26: 11,552 (small-company definition changed 1-Dec-2025); unlisted share 72.5%'],
    ['Demat custody value (₹ lakh cr)', '536.5', '535.0', 'Share by value 85.8% (individuals and HUFs 66.3%); 118,679 issuers; 320 DPs'],
    ['Depository segment EBITDA margin (%)', r1(eA.dp / act.dp * 100).toFixed(1), r1(e1.dp / q1.dp * 100).toFixed(1), `Q2FY26 ${r1(e0.dp / yago.dp * 100)}%; H1FY27 ${r1((eA.dp + e1.dp) / (act.dp + q1.dp) * 100)}% (our FY27E 50.5%)`],
    ['Standalone employee / technology cost (₹ cr)', '35.1 / 32.4', '34.7 / 27.6', '+22% / +52% YoY; total standalone expenses +22.5% YoY'],
    ['Payments bank CASA customers (lakh)', '54.3', '49.5', '1.6x YoY; customer balances ₹378.1 cr (1.4x)'],
    ['Payments bank UPI acquiring volume (₹ cr)', '23,182', '20,740', '2.4x YoY; MSRTC NCMC cards from 1-Sep-2026 (1.3 cr registrations)'],
    ['Consolidated capex, H1 (₹ cr)', '33.0', '', 'H1FY26 ₹49.8 cr; FY26 ₹124.2 cr; H1 operating cash flow ₹300 cr'],
  ],
  src: [SRC.deck, SRC.res, SRC.pr],
};

const quotes = [
  ['Vijay Chandok, MD & CEO (Q1 call, on costs)', 'As these investments mature over the medium term, we expect operating leverage to support normalized margins going forward.', 'q1call'],
  ['Jigar Shah, CFO (Q1 call, on hiring)', 'As far as the peak is concerned, we are now going to go very cautious in terms of our hiring.', 'q1call'],
  ['Vijay Chandok, MD & CEO (Q1 call, on the bank\'s card project)', 'So, it\'s virtually a pass through. So therefore, the margins are low there.', 'q1call'],
  ['Vijay Chandok, MD & CEO (Q1 call, on the bank)', 'Thereafter, the transaction related turnover comes in. And the transaction related profitability comes in, which is better than the joining related profitability ratios.', 'q1call'],
  ['NSDL, Q2FY27 earnings presentation', 'Net incremental accounts opened in H1 FY27 stood at 27.9 lakh, with incremental market share at 17.4% aided by incremental accounts from new DPs', 'deck'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the frozen initiation model (same numbers as history.json, unrounded); new = this build.
const OA = FZ.research.assumptions, NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const sg = (A, k) => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: OF.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: OF.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: OF.ebitda.map((v, i) => v / OF.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Depository EBITDA (₹ cr)', old: OF.seg.dp.adjEbitda, neu: F.seg.dp.adjEbitda, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: OF.pat.map(p => p / OF.shares), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Depository revenue growth (%)', sg(OA, 'dp').growth, sg(NA, 'dp').growth],
    ['Payments bank revenue growth (%)', sg(OA, 'bs').growth, sg(NA, 'bs').growth],
    ['Payments bank EBITDA margin (%)', sg(OA, 'bs').marginPct, sg(NA, 'bs').marginPct],
    ['NDML revenue growth (%)', sg(OA, 'dm').growth, sg(NA, 'dm').growth],
    ['NDML EBITDA margin (%)', sg(OA, 'dm').marginPct, sg(NA, 'dm').marginPct],
  ],
};
const eps = estimates.rows.find(r => r.k === 'EPS (₹)'), epsChg = i => r1((eps.neu[i] / eps.old[i] - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ope = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const sg1 = v => (v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${(-v).toFixed(1)}` : '0.0');
const tp = V.tp, fmtUp = r1(UP);

const out = {
  symbol: '544467', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: PRICE, priceDate: DATE,
  rating, tp, upside: fmtUp, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Depository margin recovers and the bank runs ahead of plan, but custody growth stalls. Target ₹${n0(tp)}; upgrade to ${rating} on price`,
  verdict: `A beat on profit (PAT ${pct(act.pat, est.pat)}% above our path), led by NDML and a seasonal recovery in the depository margin; the revenue beat is low-margin bank income. We raise FY27E EPS ${sg1(epsChg(0))}% and change FY28-29E by ${sg1(epsChg(1))}% / ${sg1(epsChg(2))}%; target ₹${n0(tp)} (was ₹${n0(prev.tp)}). At ₹720.60 (BSE close, 2-Nov) the stock offers ${fmtUp}% upside: ${rating} (from ${prev.rating}), a call on price more than on earnings.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pct(act.rev, yago.rev)}% YoY, +${pct(act.rev, q1.rev)}% QoQ), ${pct(act.rev, est.rev)}% above our path, almost all of it low-margin payments-bank income (₹${n0(act.bs)} cr vs our ₹${n0(est.bs)} cr). EBITDA ₹${r1(act.ebitda)} cr (+${pct(act.ebitda, yago.ebitda)}% YoY), margin ${r1(mg(act))}% (our ${r1(est.ebitda / est.rev * 100)}%); PAT to owners ₹${r1(act.pat)} cr (+${pct(act.pat, yago.pat)}% YoY, +${pct(act.pat, q1.pat)}% QoQ), ${pct(act.pat, est.pat)}% above our ₹${r1(est.pat)} cr.`,
    `Depository revenue ₹227.8 cr (+11.6% YoY) was in line. Its segment EBITDA margin recovered to ${r1(eA.dp / act.dp * 100)}% (Q1 ${r1(e1.dp / q1.dp * 100)}%, our path ${r1(est.dpM * 100)}%) on seasonal e-voting (₹31.9 cr) and corporate-action/IPO fees (₹36.5 cr, +24% YoY), with standalone costs still up 22.5% YoY (technology +52%). Custody, the annuity, was flat QoQ at ₹101.8 cr (+14.5% YoY, from +30% in Q1).`,
    `Subsidiaries: NDML revenue +${pct(act.dm, yago.dm)}% YoY with segment result +${pct(act.dmRes, yago.dmRes)}%. The bank's revenue fell 7% QoQ as Q1's card-onboarding fees ended, but stayed well above the ~₹270 cr implied by management's July guidance, at a ~3% margin (UPI acquiring 2.4x, CASA customers 1.6x YoY).`,
    `What changed: FY27E EPS ${sg1(epsChg(0))}% (NDML, bank revenue, other income, lower capex); FY28-29E ${sg1(epsChg(1))}% / ${sg1(epsChg(2))}% as we cut depository growth to 11% (was 13% / 12%) for slower custody. Same 33.5x Sep-28E P/E: target ₹${n0(tp)} (was ₹${n0(prev.tp)}). The stock is ${Math.abs(pct(PRICE, prev.price))}% below our initiation price, so upside is ${fmtUp}%: upgrade to ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    'The depository thesis holds: a high-quality franchise (86% of custody value) squeezed by a front-loaded cost build. Standalone costs rose 22.5% YoY (technology +52%) against revenue +11.6%, yet seasonal e-voting and IPO fees lifted the segment margin to 52.6% (Q1 49.2%; H1 51.1%). With no e-voting season in H2 and costs still rising ~20%, we keep 50.5% / 51.5% / 52.5% and wait for the operating leverage management said in July it expects.',
    'The real change is custody, about half of depository revenue: flat QoQ at ₹101.8 cr, YoY growth halved to 14.5%, and only 3,197 unlisted companies admitted in Q2 (11,552 a year earlier) after the 1-Dec-2025 change in the small-company definition (flagged in NSDL\'s deck). We now see high-single-digit custody growth from FY28E, not the high teens we assumed, and cut depository growth to 11% for FY28E-29E (was 13% / 12%); FY27E stays at 12% (H1 +12.3%).',
    `The bank ran at ₹${n0(act.bs)} cr, not the ~₹270 cr guided in July (UPI acquiring 2.4x, NCMC cards from 1-Sep), but at a ~3% margin: FY27E revenue ~₹${n0(F.seg.bs.revenue[0])} cr (+59%) with margins cut 50 bp, so its EBITDA barely moves. NDML (+31%) gets 18% FY27E growth and 33-34% margins; other income ₹155 cr; capex ₹90 cr (H1 ₹33 cr). The target slips ${Math.abs(pct(tp, prev.tp))}% to ₹${n0(tp)}; the rating moves because the price fell ${Math.abs(pct(PRICE, prev.price))}% since initiation: upside ${fmtUp}%, just over the BUY line (HOLD again above ~₹${n0(tp / 1.15)}; bear case ₹${n0(SC.bear.tp)}, ${Math.abs(pct(SC.bear.tp, PRICE))}% lower).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (was ₹${r1(ope.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA; EV excludes third-party money in cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 33.5x Sep-28E P/E (NSDL's own forward P/E median since 1-Oct-2025, 39.9x, less the capital-market peers' 16.1% de-rating). Target ₹${n0(tp)} (was ₹${n0(prev.tp)}), ${fmtUp}% above the 2-Nov-2026 BSE close of ₹720.60 (+${pct(PRICE, PREV_CLOSE)}% on the day from ₹701.10).`,
    scen: [['Bear', SC.bear.tp, '29.5x: SEBI fee cut or weak markets; costs keep rising'], ['Base', tp, '33.5x Sep-28E'], ['Bull', SC.bull.tp, '40x: IPO and demat boom; cost growth slows']],
  },
  risks: [
    'SEBI sets depository charges: a cut in custody, transaction or IPO-verification fees hits the margin directly (our bear case).',
    'Custody slows further as unlisted admissions fall; about half of depository revenue (IPOs, e-voting, pledge, settlement) moves with markets.',
    'Technology and people costs keep growing ~20% a year past FY27E, so the margin never reaches 52.5%.',
    'Payments bank: pass-through income at ~3% margins, a concentrated card project, RBI/NPCI rules. Upside: faster share gains via fintech brokers.',
  ],
  estimates,
  keyFinNote: 'EPS on profit to owners (the 4.95% minority in the payments bank sits in the tax line) and 20.01 crore shares (₹2 face value). About half of consolidated revenue is payments-bank income, mostly passed on to agents and partners.',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the results approved and filed with BSE on Saturday 31-Oct-2026 (statements and segment note), the press release and earnings presentation of the same day, the Q1FY27 call transcript (Aug-2026), and the 2-Nov BSE closing price (BSE equity bhavcopy; NSDL is listed on BSE only). The Q2FY27 earnings call was held at 16:30 IST on 2-Nov, after the close, and is not used; no pre-results consensus or broker preview published by the close was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`544467 Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${r1(act.rev)}/${r1(act.ebitda)}/${r1(act.pat)}; EPS chg ${[0, 1, 2].map(epsChg).join(' / ')}%`);
