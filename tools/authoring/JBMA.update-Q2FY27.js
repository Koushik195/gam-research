// JBM Auto (JBMA) Q2FY27 results update, dated 27-Oct-2026: the trading day after the results (board meeting Monday
// 26-Oct-2026, concluded 2:40 pm; results and press release (signed 14:50 IST) filed with BSE/NSE during market hours). JBM Auto
// holds no earnings calls. Writes data/raw/JBMA/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/JBMA.json; old estimates are the initiation's (history.json); old drivers and
// valuation lines come from the frozen initiation model (public/frozen/JBMA.json).
// Usage: node src/model.js JBMA && node tools/authoring/JBMA.update-Q2FY27.js && node src/model.js JBMA
// Does NOT touch initiation.json (tools/authoring/JBMA.js is guarded once the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JBMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JBMA.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JBMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`JBMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.research.assumptions;
const F0 = M0.forecast.F, V0 = M0.forecast.dcf, A0 = M0.research.assumptions, B = A.build, B0 = A0.build;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const p1 = v => r1(v).toFixed(1);
const g = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(r1(v));
const px2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Price: NSE close on 27-Oct-2026 (bhavcopy ClsPric ₹483.85; 26-Oct ₹485.10; 23-Oct ₹487.15). The engine's Screener series is
// weekly and stops at 23-Oct, so the update carries the actual close and computes the upside on it.
const PX = 483.85, PXDATE = DATE, PXRES = 485.10, PXPRE = 487.15;
const up = r1((V.tp / PX - 1) * 100);
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  res: { t: 'JBM Auto, outcome of board meeting and unaudited standalone and consolidated results for Q2/H1FY27 (segment results, Sep-26 balance sheet, H1 cash flow), 26-Oct-2026, BSE/NSE filing', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=100dfe63-eda1-44e3-a01e-1a868be111b0.pdf' },
  pr: { t: 'JBM Auto Q2FY27 press release, 26-Oct-2026 (filed 14:50 IST), BSE/NSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5e26e5ad-5de7-4df3-9063-4598cf64a118.pdf' },
  ac: { t: 'Autocar Professional, results-day report, 26-Oct-2026 (578 e-buses delivered)', url: 'https://www.autocarpro.in/news/jbm-auto-q2-net-profit-rises-12-percent-to-rs-59-crore-135472' },
  px: { t: 'NSE equity bhavcopy, 26-Oct and 27-Oct-2026 (JBMA close ₹485.10 and ₹483.85)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261027_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit after the share of JV losses, before other income) and weekly prices', url: 'https://www.screener.in/company/JBMA/consolidated/' },
};

// Quarters (consolidated, ₹ cr, from the 26-Oct-2026 filing; Q1FY27 and Q2FY26 as restated there). EBITDA on the Screener
// basis used in the model: revenue less operating expenses less the share of JV losses (excludes other income). PAT = profit
// attributable to owners (the press release's ₹58.76 cr is total comprehensive income attributable to owners). EPS as reported.
const act = { rev: 1656.37, co: 1036.97, tr: 71.14, ev: 548.33, coE: 85.20, trE: 11.54, evE: 55.66, unal: 3.58, ebitda: 1656.37 - (1583.70 - 73.06 - 45.37) - 8.74, oi: 10.25, int: 73.06, dep: 45.37, jv: -8.74, pbt: 74.18, tax: 12.88, mi: 2.66, pat: 58.64, eps: 2.49 };
const q1 = { rev: 1442.45, co: 894.12, tr: 89.19, ev: 460.04, coE: 69.43, trE: 14.79, evE: 48.60, unal: 18.02, ebitda: 1442.45 - (1405.98 - 82.88 - 44.04) - 7.94, oi: 31.49, int: 82.88, dep: 44.04, jv: -7.94, pbt: 60.02, pat: 42.20, eps: 1.78 };
const yq = { rev: 1368.24, co: 831.69, tr: 87.02, ev: 450.05, coE: 68.84, trE: 17.24, evE: 42.51, unal: 21.85, ebitda: 1368.24 - (1327.03 - 70.43 - 44.28) - 5.62, oi: 38.80, int: 70.43, dep: 44.28, jv: -5.62, pbt: 74.39, pat: 52.63, eps: 2.23 };
const seg3 = o => o.coE + o.trE + o.evE, bridge = o => seg3(o) - (o.ebitda - o.dep);

// GAM's implied Q2FY27 estimate = the initiation's FY27E segment build less the reported Q1, split over Q2-Q4 on last
// year's pattern (Q2FY26 share of Q2-Q4FY26 segment revenue; Q3-Q4FY26 from the initiation's segment file). Segment EBIT at
// the initiation's FY27E margins; bridge, depreciation, other income and interest = FY27E less Q1, over three quarters;
// PAT at the initiation's 29.5% (tax incl. minorities).
const SQ = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).quarterly, qq = k => SQ.find(x => x.q === k);
const w = k => yq[k] / (yq[k] + qq('Q3FY26')[`${k}Rev`] + qq('Q4FY26')[`${k}Rev`]);
const fy0 = k => B0.base[k] * (1 + B0[`${k}Growth`][0] / 100);
const est = { co: (fy0('co') - q1.co) * w('co'), tr: (fy0('tr') - q1.tr) * w('tr'), ev: (fy0('ev') - q1.ev) * w('ev') };
est.rev = est.co + est.tr + est.ev;
est.coE = est.co * B0.coMargin[0] / 100; est.trE = est.tr * B0.trMargin[0] / 100; est.evE = est.ev * B0.evMargin[0] / 100;
est.bridge = (B0.bridge[0] - bridge(q1)) / 3; est.dep = (F0.dep[0] - q1.dep) / 3;
est.ebitda = seg3(est) - est.bridge + est.dep;
est.oi = (A0.otherIncome[0] - q1.oi) / 3; est.int = (A0.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / F0.shares;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Components revenue (₹ cr)', a: act.co, e: est.co, c: null, y: yq.co, q: q1.co, f: 'n0' },
    { k: 'Tool room revenue (₹ cr)', a: act.tr, e: est.tr, c: null, y: yq.tr, q: q1.tr, f: 'n0' },
    { k: 'EV business revenue (₹ cr)', a: act.ev, e: est.ev, c: null, y: yq.ev, q: q1.ev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E segment build less Q1, split over Q2-Q4 on last year's pattern: components ₹${n0(est.co)} cr at ${B0.coMargin[0]}%, tool room ₹${n0(est.tr)} cr at ${B0.trMargin[0]}%, EV business ₹${n0(est.ev)} cr at ${B0.evMargin[0]}%; other income ₹${p1(est.oi)} cr, interest ₹${p1(est.int)} cr, tax incl. minorities ${A0.taxRate[0]}%. EBITDA on the model's basis: after the share of JV losses, before other income (the company's ₹201 cr adds other income and excludes JV losses). PAT is attributable to owners (press release ₹58.76 cr = total comprehensive income). No pre-results consensus was published.`,
  src: [SRC.res, SRC.pr, SRC.scr],
};

const mgS = (e, r) => p1(e / r * 100);
const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Segment profit (PBIT) and earnings', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Components', g(act.co, q1.co), g(act.co, yq.co)],
    ['Tool room', g(act.tr, q1.tr), g(act.tr, yq.tr)],
    ['EV business (e-buses)', g(act.ev, q1.ev), g(act.ev, yq.ev)],
    ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, yq.rev)],
  ],
  geos: [
    ['Components PBIT', g(act.coE, q1.coE), g(act.coE, yq.coE)],
    ['Tool room PBIT', g(act.trE, q1.trE), g(act.trE, yq.trE)],
    ['EV business PBIT', g(act.evE, q1.evE), g(act.evE, yq.evE)],
    ['EBITDA (model basis)', g(act.ebitda, q1.ebitda), g(act.ebitda, yq.ebitda)],
    ['PAT, attributable', g(act.pat, q1.pat), g(act.pat, yq.pat)],
  ],
  kpis: [
    ['E-buses delivered', '578', 'n.d.', 'Highest in any quarter; fleet on road crossed 4,000 buses, 50+ depots (press release)'],
    ['E-bus market share, H1FY27 (%)', '~24', '~25', 'Previous = Q1FY27 (Q1 press release); FY26 ~24%'],
    ['Components PBIT margin (%)', mgS(act.coE, act.co), mgS(q1.coE, q1.co), `Q2FY26 ${mgS(yq.coE, yq.co)}%; H1 ${mgS(154.63, 1931.09)}% vs our ${B0.coMargin[0]}% for FY27E`],
    ['EV business PBIT margin (%)', mgS(act.evE, act.ev), mgS(q1.evE, q1.ev), `Q2FY26 ${mgS(yq.evE, yq.ev)}%; H1 ${mgS(104.26, 1008.37)}% vs ${mgS(82.63, 844.35)}% in H1FY26 (H2FY26 ${mgS(251.16 - 82.63, 2307.37 - 844.35)}%)`],
    ['Tool room PBIT margin (%)', mgS(act.trE, act.tr), mgS(q1.trE, q1.tr), `Q2FY26 ${mgS(yq.trE, yq.tr)}%; FY26 ${mgS(66.13, 338.91)}%`],
    ['Other income (₹ cr)', p1(act.oi), p1(q1.oi), `Q2FY26 ${p1(yq.oi)}; H1 interest income ₹24.4 cr vs ₹92.4 cr in FY26 (JV loan repaid Jun-2026)`],
    ['Finance costs / JV losses (₹ cr)', `${p1(act.int)} / ${p1(-act.jv)}`, `${p1(q1.int)} / ${p1(-q1.jv)}`, `Q2FY26 ${p1(yq.int)} / ${p1(-yq.jv)}; JV losses are mainly JBM Ecolife Mobility (bus operations)`],
    ['Borrowings incl. leases (₹ cr)', '2,889', '3,029', 'Previous = Mar-26 (no Jun-26 balance sheet); ~2,620 pro forma for the Jun-2026 repayment. H1: long-term debt −457 net, short-term +321'],
    ['Receivables + other current assets (₹ cr)', '3,996', '3,975', 'Mar-26 basis. Receivables 2,351 (+165); other current assets incl. unbilled revenue 1,645 (−144). H1 operating cash flow +143 (FY26 −60)'],
  ],
  src: [SRC.res, SRC.pr, SRC.ac],
};

const quotes = [
  ['JBM Auto', 'Delivered 578 buses, the highest number of electric buses in a quarter.'],
  ['JBM Auto', 'EV Business retains its leadership registering ~24% market share in H1FY27.'],
  ['JBM Auto', 'The auto components business demonstrated a sustained growth at 24.68% in revenues to Rs. 1,036.97 crore in Q2FY27 as compared to Rs. 831.69 crore in the corresponding quarter last year.'],
  ['JBM Auto', 'Total electric bus fleet on road crossed 4000 buses pan India.'],
].map(([who, text]) => ({ who: `${who} (company statement; no earnings call is held and the release names no speaker)`, text, src: 'Q2FY27 press release, 26-Oct-2026' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Components growth (%)', B0.coGrowth, B.coGrowth],
    ['Components EBIT margin (%)', B0.coMargin, B.coMargin],
    ['Tool room growth (%)', B0.trGrowth, B.trGrowth],
    ['Tool room EBIT margin (%)', B0.trMargin, B.trMargin],
    ['EV business growth (%)', B0.evGrowth, B.evGrowth],
    ['EV business EBIT margin (%)', B0.evMargin, B.evMargin],
    ['Other income (₹ cr)', A0.otherIncome, A.otherIncome],
    ['Interest (₹ cr)', A0.interest, A.interest],
  ],
};

const mth = (VV, k) => VV.blend.methods.find(m => m.key === k);
const pe = mth(V, 'pe'), ev = mth(V, 'ev'), dcf = mth(V, 'dcf'), pe0 = mth(V0, 'pe');
const v = (a, b) => Math.round((a / b - 1) * 100); // % variance, whole
const h2ev = F.sales[0] ? (B.base.ev * (1 + B.evGrowth[0] / 100) - 1008.37) / (2307.37 - 844.35) * 100 - 100 : 0;
const out = {
  symbol: 'JBMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Components drive a revenue beat and record e-bus deliveries, but other income fades. FY28-29E EPS trimmed 2-4%, BUY retained',
  verdict: `Revenue ${v(act.rev, est.rev)}% and EBITDA ${v(act.ebitda, est.ebitda)}% above our path; PBT in line (other income ₹${p1(act.oi)} cr vs our ₹${p1(est.oi)} cr); PAT ${v(act.pat, est.pat)}% above on a low tax charge. We raise FY27E EPS by ${ch(0)}% and cut FY28-29E by ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% (less other income); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${px2(PX)} the stock offers ${Math.round(up)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${g(act.rev, yq.rev)}% YoY, +${g(act.rev, q1.rev)}% QoQ), ${v(act.rev, est.rev)}% above our path. Components ₹${n0(act.co)} cr (+${g(act.co, yq.co)}% YoY; our ₹${n0(est.co)} cr) as car and UV output stayed strong; EV business ₹${n0(act.ev)} cr (+${g(act.ev, yq.ev)}%, in line) on a record 578 e-buses delivered; tool room ₹${n0(act.tr)} cr (${sg(g(act.tr, yq.tr))}%) missed.`,
    `EBITDA (after JV losses, before other income) ₹${n0(act.ebitda)} cr (+${g(act.ebitda, yq.ebitda)}% YoY), ${v(act.ebitda, est.ebitda)}% above our ₹${n0(est.ebitda)} cr; margin ${p1(mg(act))}% (our ${p1(mg(est))}%). Segment margins: components ${mgS(act.coE, act.co)}% (Q1 ${mgS(q1.coE, q1.co)}%), EV ${mgS(act.evE, act.ev)}% (Q2FY26 ${mgS(yq.evE, yq.ev)}%). The company's "EBITDA +3.4%" includes other income, which fell from ₹${p1(yq.oi)} cr to ₹${p1(act.oi)} cr.`,
    `PBT ₹${p1(act.pbt)} cr was flat YoY and in line with our ₹${p1(est.pbt)} cr: lower other income offset the EBITDA beat. PAT ₹${p1(act.pat)} cr (+${g(act.pat, yq.pat)}% YoY) beat our ₹${p1(est.pat)} cr because tax and minorities took only ${p1((act.tax + act.mi) / act.pbt * 100)}% of PBT (tax ${p1(act.tax / act.pbt * 100)}%; our ${A0.taxRate[0]}%); the filing does not explain the low tax charge.`,
    `Balance sheet, the catalyst we flagged: borrowings ₹2,889 cr at Sep-26 (Mar-26 ₹3,029 cr), still ~₹270 cr above the pro forma for the June repayment as short-term debt rose; receivables +₹165 cr. What changed: components up, other income down; method and 47x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was a leader in e-buses with a steady components business whose profit comes with a heavy balance sheet (receivables, unbilled revenue, loans to the group's own bus operator) and a large slice of other income. Q2 sharpened both halves. Operations beat our path: components +${g(act.co, yq.co)}%, a record 578 buses and EV margins above last year's. But other income, much of it interest from the JV, has largely gone now that the JV has repaid its loan. Profit now leans more on operations, which is better quality, but our FY28-29E PBT is lower.`,
    `Revenue: H1 ₹3,099 cr (+${g(3098.82, 2622.12)}%). Components grew ${g(1931.09, 1605.60)}% in H1: we model +${B.coGrowth[0]}% for FY27E (was +${B0.coGrowth[0]}%), which needs only +12% in H2 against a base lifted by the Sep-2025 GST cut. EV business +${g(1008.37, 844.35)}% in H1; our unchanged +${B.evGrowth[0]}% needs +${Math.round(h2ev)}% in H2, which record deliveries and the ~24% share support, but bus revenue is lumpy (booked as buses are built; Q4FY26 ₹831 cr). Tool room ${sg(g(160.33, 174.15))}% in H1: ${sg(B.trGrowth[0])}% for FY27E. FY27E revenue ₹${n0(F.sales[0])} cr (${sg(g(F.sales[0], old.sales[0]))}%).`,
    `Margins and below the line: FY27E EBITDA margin ${p1(F.ebitda[0] / F.sales[0] * 100)}% (was ${p1(old.ebitda[0] / old.sales[0] * 100)}%): components +10 bp, tool room −150 bp and a smaller bridge (JV losses and other income booked in segments, ₹${n0(bridge(act))} cr in Q2). Other income goes to ₹${A.otherIncome.join(' / ')} cr (was ₹${A0.otherIncome.join(' / ')} cr): Q2's ₹10 cr is the run-rate until the filings show the 8% JBM Ecolife preference-share income we had counted. Interest FY27E ₹${A.interest[0]} cr (was ₹${A0.interest[0]} cr); FY27E tax incl. minorities ${A.taxRate[0]}% (H1 24.9%, H2 ${A0.taxRate[0]}%). Net EPS: FY27E ${sg(ch(0))}%, FY28-29E ${sg(ch(1))}% / ${sg(ch(2))}%.`,
    'The H1 balance sheet is mixed. Operating cash flow turned positive (₹143 cr vs −₹60 cr in FY26) and the JV repaid ₹373 cr of loans, which cut long-term debt by ₹457 cr; but short-term borrowings rose ₹321 cr and receivables ₹165 cr. Receivables plus other current assets (mostly unbilled revenue) were flat at ~₹4,000 cr while revenue grew 18%: a start, but not yet the fall Crisil expects (on its definition, debt falls by ₹650-700 cr in FY27, to ₹2,500-2,550 cr; ours fell ₹140 cr in H1).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)} (was ₹${pe0.metric.toFixed(1)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (47x Sep-28E P/E, set at initiation from JBM Auto's own forward-P/E median since Apr-2021 adjusted for the auto-component sector's de-rating): four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 27-Oct-2026 close of ₹${px2(PX)} (₹${px2(PXRES)} on results day, ₹${px2(PXPRE)} on 23-Oct). The stock is ${Math.round((1 - PX / prev.price) * 100)}% below the initiation price and 33% below its Jun-2026 weekly high of ₹727.30; we found no company news behind the October fall. As at initiation, the EV/EBITDA (₹${n0(ev.value)}) and DCF (₹${n0(dcf.value)}) cross-checks sit far below the target: the P/E prices a long runway of growth that cash flows, with working capital at ~30% of revenue, do not yet show. Hence the bear case of ₹${n0(SC.bear.tp)}.`,
    scen: [['Bear', SC.bear.tp, 'City payments slow, the JV needs JBM Auto funding again, thinner bus prices, vehicle downturn: growth −5 pp, margin −1.2 pp, 31x'], ['Base', V.tp, '47x Sep-28E'], ['Bull', SC.bull.tp, 'Deliveries beat plan, private and export buses lift EV margin toward 13%, receivables fall: growth +4 pp, margin +0.7 pp, 51.5x']],
  },
  risks: [
    'Working capital and debt: receivables and unbilled revenue of ~₹4,000 cr keep borrowings near ₹2,900 cr; short-term debt rose in H1.',
    'Related party: JBM Ecolife (the group\'s bus operator, a JV) is a large customer; if its fund-raising stalls, JBM Auto may have to fund it again, as in FY26.',
    'Bus revenue is lumpy and booked as buses are built, on tender schedules; city and state payments can be slow.',
    'Earnings quality: the low Q2 tax charge and falling other income make PAT harder to forecast; JV losses (₹8.7 cr in Q2) may grow with the fleet.',
    'Upside risk: receivables fall as Crisil expects and interest drops faster than our ₹300 cr a year; components keep growing 20%.',
  ],
  estimates,
  keyFinNote: 'EBITDA is after the share of JV losses and before other income (Screener basis); PAT and EPS are attributable to owners.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results filing and press release (filed during market hours), results-day news (Autocar Professional) and the 27-Oct NSE closing price (bhavcopy). JBM Auto holds no earnings calls, so commentary is from the press release. No pre-results consensus was published.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JBMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
