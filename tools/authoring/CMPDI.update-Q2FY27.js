// CMPDI (Central Mine Planning & Design Institute) Q2FY27 results update (Jul-Sep 2026; March year-end, FY 2026-27),
// dated 26-Oct-2026: the trading day after the 23-Oct-2026 results (filed in market hours; presentation 14:43 IST).
// Writes data/raw/CMPDI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CMPDI.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js CMPDI && node tools/authoring/CMPDI.update-Q2FY27.js && node src/model.js CMPDI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CMPDI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CMPDI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`CMPDI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 26-Oct-2026 close). CMPDI holds no earnings calls (none listed for any quarter since the
// 30-Mar-2026 listing; Screener's concall page shows presentations only), so there are no call quotes. No pre-results
// poll or broker preview was found; HDFC Securities' retail note (2-Aug-2026) has annual estimates only.
const SRC = {
  ppt: { t: 'CMPDI results presentation for the quarter and half-year ended 30-Sep-2026, filed with BSE/NSE 23-Oct-2026 (14:43 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8ddd05e1-f5fc-44bc-94fe-3f4231bc0fbb.pdf' },
  eb: { t: 'Equitybulls, 23-Oct-2026 17:02 IST (exchange filing: Q2FY27, Q1FY27 and Q2FY26 results, expense lines, tax)', url: 'https://www.equitybulls.com/news/377577/central-mine-planning-design-institute-ltd-achieves-q2-fy27-revenue-from-operati' },
  wb: { t: 'Whalesbook, 23-Oct-2026 14:58 IST (second interim dividend: record date 29-Oct, paid by 22-Nov-2026)', url: 'https://www.whalesbook.com/corporate-news/English/industrial-goodsservices/Central-Mine-Planning-and-Design-Institute-Q2-Profit-Hits-Rs-19484-Crore/6adb285ec6c6dccbb90560f5' },
  jul: { t: 'CMPDI Q1FY27 results presentation, filed 20-Jul-2026 (Q1 service-line revenue and profit)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=29dec9f5-cb83-4996-8dec-c0d11374fda5.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (26-Oct-2026 close)', url: 'https://www.screener.in/company/CMPDI/' },
};

// Quarters (Rs crore, standalone). EBITDA on the model's (Screener) basis: revenue less all expenses except depreciation
// and finance cost. Q2FY27 service lines = H1 (Oct deck p.8) less Q1 (Jul deck); Q2FY26 likewise.
const LN = ['pd', 'ex', 'geo', 'env'], LB = { pd: 'Planning & design', ex: 'Exploration', geo: 'Geomatics', env: 'Environment' };
const act = { rev: 593.31, exp: 357.47, dep: 8.04, fin: 0.02, oi: 23.67, pbt: 259.51, tax: 64.67, pat: 194.84, eps: 2.73,
  line: { pd: 219.47 - 100.48, ex: 498.00 - 254.92, geo: 175.40 - 39.16, env: 181.81 - 86.81 },
  prof: { pd: 51.83 - 27.49, ex: 52.51 - 25.16, geo: 143.69 - 25.85, env: 125.30 - 58.99 } };
const q1 = { rev: 481.37, exp: 343.88, dep: 7.94, fin: 0.02, oi: 22.65, pbt: 160.14, pat: 116.27, eps: 1.63,
  line: { pd: 100.48, ex: 254.92, geo: 39.16, env: 86.81 }, prof: { pd: 27.49, ex: 25.16, geo: 25.85, env: 58.99 } };
const q2y = { rev: 551.87, exp: 330.31, dep: 8.32, fin: 0.02, oi: 21.61, pbt: 243.17, pat: 177.13, eps: 2.48,
  line: { pd: 179.06 - 79.49, ex: 440.23 - 216.78, geo: 166.43 - 42.86, env: 175.40 - 70.12 },
  prof: { pd: 12.05 + 0.69, ex: 37.15 - 12.61, geo: 131.94 - 25.43, env: 121.77 - 44.00 } };
const q1y = { rev: 409.25, exp: 327.90, dep: 8.44, fin: 0.02, oi: 35.65 - 21.61, line: { pd: 79.49, ex: 216.78, geo: 42.86, env: 70.12 } };
const fy26 = { rev: 2316.53, exp: 1573.81, dep: 34.76, fin: 0.08, oi: 80.92, line: { pd: 453.13, ex: 1110.55, geo: 348.73, env: 404.12 } };
[act, q1, q2y, q1y, fy26].forEach(o => { o.ebitda = o.rev - (o.exp - o.dep - o.fin); });
const ARR = 90.13; // one-time executive pay arrears in Q4FY26 (pre-tax), taken out of last year's quarterly pattern
const mg = o => o.ebitda / o.rev * 100;

// GAM's implied Q2FY27 estimate (the ENGINERSIN / ABB method): the initiation's FY27E less Q1FY27 actual, spread in
// FY26's pattern (Q2FY26's share of Q2-Q4FY26, before the arrears). Revenue by service line; EBITDA, depreciation and
// other income each on their own share; PAT = (EBITDA - depreciation + other income) taxed at the initiation's 25.6%.
const I0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CMPDI.json'), 'utf8')).forecast.F; // initiation model
const BL0 = { pd: 508, ex: 1244, geo: 366, env: 453 }; // initiation FY27E service lines (assumptions.businessLines)
const share = k => q2y[k] / (fy26[k] - q1y[k] + (k === 'ebitda' ? ARR : 0));
const est = { line: {} };
LN.forEach(k => { est.line[k] = (BL0[k] - q1.line[k]) * q2y.line[k] / (fy26.line[k] - q1y.line[k]); });
est.rev = LN.reduce((s, k) => s + est.line[k], 0);
est.ebitda = (I0.ebitda[0] - q1.ebitda) * share('ebitda');
est.dep = (I0.dep[0] - q1.dep) * share('dep');
est.oi = (I0.otherIncome[0] - q1.oi) * share('oi');
est.pbt = est.ebitda - est.dep + est.oi - 0.02;
est.pat = est.pbt * (1 - 0.256); est.eps = est.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2y.rev, q: q1.rev, f: 'n0' },
    ...LN.map(k => ({ k: `  ${LB[k]} (₹ cr)`, a: act.line[k], e: est.line[k], c: null, y: q2y.line[k], q: q1.line[k], f: 'n0' })),
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.ebitda / est.rev * 100, c: null, y: mg(q2y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2y.oi, q: q1.oi, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (CMPDI has no subsidiaries). EBITDA before other income (Screener basis). Service lines: H1 less Q1 from the two results presentations. GAM est. = the initiation's FY27E less Q1FY27, spread in FY26's pattern (Q2's share of Q2-Q4FY26, before the ₹90.13 cr Q4 pay arrears): revenue by service line, EBITDA margin ${r1(est.ebitda / est.rev * 100)}%, tax 25.6%. Geomatics is billed mostly from Q2 (Q1 ₹39 cr), hence the QoQ jump. No pre-results poll or broker preview found: consensus not available.`,
  src: [SRC.ppt, SRC.eb, SRC.jul, SRC.scr],
};

// Operating metrics: service-line revenue and segment profit (after allocated depreciation), Q2 and H1 YoY.
const h1 = { line: { pd: 219.47, ex: 498.00, geo: 175.40, env: 181.81 }, prof: { pd: 51.83, ex: 52.51, geo: 143.69, env: 125.30 } };
const h1y = { line: { pd: 179.06, ex: 440.23, geo: 166.43, env: 175.40 }, prof: { pd: 12.05, ex: 37.15, geo: 131.94, env: 121.77 } };
const sum = o => LN.reduce((s, k) => s + o[k], 0);
const sm = (o, k) => r1(o.prof[k] / o.line[k] * 100).toFixed(1);
const ops = {
  verticalsHead: 'Service-line revenue', geosHead: 'Segment profit (after depreciation)', cols: ['Q2 YoY (%)', 'H1 YoY (%)'],
  verticals: [...LN.map(k => [LB[k], r1(pct(act.line[k], q2y.line[k])), r1(pct(h1.line[k], h1y.line[k]))]), ['Total', r1(pct(act.rev, q2y.rev)), r1(pct(1074.68, 961.12))]],
  geos: [...LN.map(k => [LB[k], r1(pct(act.prof[k], q2y.prof[k])), r1(pct(h1.prof[k], h1y.prof[k]))]), ['Total', r1(pct(sum(act.prof), sum(q2y.prof))), r1(pct(373.33, 302.91))]],
  kpis: [
    ['Segment margin: P&D / exploration / geomatics / environment (%)', LN.map(k => sm(act, k)).join(' / '), LN.map(k => sm(q1, k)).join(' / '), `Q2FY26 ${LN.map(k => sm(q2y, k)).join(' / ')}; H1 23.6 / 10.5 / 81.9 / 68.9 (FY27E now 23.5 / 15.5 / 79 / 67.5)`],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(q2y))}%; H1 ${r1((act.ebitda + q1.ebitda) / 1074.68 * 100)}% (H1FY26 ${r1((q2y.ebitda + q1y.ebitda) / 961.12 * 100)}%)`],
    ['Employee cost (₹ cr)', '162.93', '161.33', 'Q2FY26 ₹162.20 cr; H1 +1.5% with the new pay scales in force (non-executive wage provision ₹4.01 cr)'],
    ['Exploration (outsourced drilling) cost (₹ cr)', '130.43', '127.46', '+25% YoY against exploration revenue +8.8%; H1 +18%'],
    ['Other income (₹ cr)', '23.67', '22.65', 'Fixed deposits ₹1,075 cr at Sep-26 (₹755 cr a year earlier)'],
    ['Trade receivables (₹ cr)', '984', '1,089 (Mar-26)', '4.66 months of sales (4.43); dues over six months ₹286 cr (₹268 cr); Coal India group ₹738 cr'],
    ['Net worth (₹ cr)', '2,444', '', 'No debt; H1 capex ₹24.15 cr (₹28.45 cr), against our ₹70 cr for FY27E'],
    ['Tax rate (%)', r1(act.tax / act.pbt * 100).toFixed(1), r1((160.14 - 116.27) / 160.14 * 100).toFixed(1), 'H1 25.9%; we keep 25.6%'],
    ['Interim dividend (₹/share)', '1.05', '1.05', 'Second interim; record date 29-Oct-2026. H1 ₹2.10 = 48% of H1 EPS'],
  ],
  src: [SRC.ppt, SRC.jul, SRC.eb, SRC.wb],
};

// No earnings call: the company's own explanations in the results presentation (verbatim).
const quotes = [
  ['CMPDI, results presentation (P&D sales)', 'P&D Sales grew by ₹40.40 Cr, driven primarily by ED-based jobs (+₹15.37 Cr), R&D/S&T Jobs (+₹15.08 Cr), Outside Consultancy (+₹7.08 Cr), E-auction services (+₹3.10 Cr) ...'],
  ['CMPDI, results presentation (exploration cost)', 'Exploration Expenses grew by ₹40.02 Cr, driven primarily by an increase in outsourced drilling meterage.'],
  ['CMPDI, results presentation (employee cost)', 'Employee Benefit Expenses grew by ₹4.64 Cr, primarily due to Non Executive Salary Revision Provision of ₹4.01 Cr.'],
  ['CMPDI, results presentation (other income)', 'Other Income grew by ₹10.67 Cr, primarily due to ₹10.09 Cr surge in FD interest (FDs increased from ₹755 Cr to ₹1,075.14 Cr).'],
  ['CMPDI, results presentation (environment)', 'Environment Sales grew by ₹6.41 Cr, driven by increases in other Environment Jobs (+₹2.19 Cr) and Sample-based revenue (+₹4.22 Cr).'],
  ['CMPDI, results presentation (major events of H1)', 'Agreement signed with ICVL to provide consultancy regarding preparation of DPR for Tete East Coal Project at Mozambique, Africa ... Exploration to soon start in REE EL block won by CMPDI.'],
].map(([who, text]) => ({ who, text, src: SRC.ppt.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = A.businessLines, SM = A.segmentBuild.margins, Y = F.years;
const estimates = {
  years: Y,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Planning & design revenue (₹ cr)', [508, 553, 598], Y.map(y => BL[y].pd)],
    ['Environment revenue (₹ cr)', [453, 498, 543], Y.map(y => BL[y].env)],
    ['Planning & design segment margin (%)', [18, 18.5, 18.5], Y.map(y => SM[y].pd)],
    ['Geomatics segment margin (%)', [76, 75, 74], Y.map(y => SM[y].geo)],
    ['Environment segment margin (%)', [67, 66.5, 66], Y.map(y => SM[y].env)],
    ['Interest yield on net treasury (%)', [6.2, 6.2, 6.2], A.treasuryYield],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const P = M.price.last, up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ech = i => r1((ne[i] / oe[i] - 1) * 100);
const v = (a, e) => Math.round((a / e - 1) * 100);
const sg = x => (x >= 0 ? '+' : '−') + Math.abs(x) + '%'; // signed % for text
const out = {
  symbol: 'CMPDI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: P, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Flat pay bill and richer planning work lift margins; environment slips. FY27E EPS +${ech(0)}%, target ₹${n0(V.tp)}: ${rating === prev.rating ? rating : 'upgraded to ' + rating} on the lower price`,
  verdict: `A profit beat on a small revenue miss: revenue ${Math.abs(r1(pct(act.rev, est.rev)))}% below our path, but EBITDA ${v(act.ebitda, est.ebitda)}% and PAT ${v(act.pat, est.pat)}% above it as employee cost stayed flat. We raise FY27E EPS by ${ech(0)}% and FY28-29E by ${ech(1) === ech(2) ? ech(1) + '% each' : ech(1) + '% and ' + ech(2) + '%'}; the target stays ₹${n0(V.tp)}. The share price has fallen ${Math.abs(Math.round(pct(P, prev.price)))}% since our initiation, so at ₹${P} the stock offers ${Math.round(V.upside)}% upside: ${rating === prev.rating ? rating : 'upgraded to ' + rating}.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+${r1(pct(act.rev, q2y.rev))}% YoY, +${r1(pct(act.rev, q1.rev))}% QoQ), ${Math.abs(r1(pct(act.rev, est.rev)))}% below our ₹${n0(est.rev)} cr; H1 ₹1,074.7 cr (+11.8%) is on our +11% for FY27E. Planning & design +${r1(pct(act.line.pd, q2y.line.pd))}% (engineering design, R&D/S&T jobs), geomatics +${r1(pct(act.line.geo, q2y.line.geo))}%, exploration +${r1(pct(act.line.ex, q2y.line.ex))}%; environment fell ${Math.abs(r1(pct(act.line.env, q2y.line.env)))}%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(est.ebitda / est.rev * 100)}%, Q2FY26 ${r1(mg(q2y))}%). Employee cost was flat YoY at ₹162.9 cr with the new pay scales in force; outsourced drilling cost rose 25%. PAT ₹${r1(act.pat)} cr (+${r1(pct(act.pat, q2y.pat))}% YoY), ${v(act.pat, est.pat)}% above our ₹${n0(est.pat)} cr, with other income +${Math.round(pct(act.oi, q2y.oi))}% on larger deposits. Second interim dividend ₹1.05.`,
    'H1 segment margins: planning & design 23.6% (6.7% a year ago), geomatics 81.9% (79.3%), environment 68.9% (69.4%), exploration 10.5% (8.4%; H1 is its weak half). Receivables fell to ₹984 cr (₹1,089 cr at March), but dues over six months rose to ₹286 cr. No earnings call and no drilling update with the results.',
    `What changed: the pay drag we built in has not appeared. We raise planning & design and geomatics margins, cut FY27E environment revenue to +6% (was +12%) and lift FY27E interest income: EBITDA ${sg(r1(pct(F.ebitda[0], old.ebitda[0])))} in FY27E and ${sg(r1(pct(F.ebitda[1], old.ebitda[1])))} / ${sg(r1(pct(F.ebitda[2], old.ebitda[2])))} in FY28-29E. The 21x Sep-28E P/E is unchanged; the move to ${rating} comes from the price, not the earnings.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case had three parts: secure work by nomination from Coal India and the Ministry of Coal, a main client whose coal output is slowing, and margins reset lower by new pay scales and outsourced drilling. Q2 bears out the first two (exploration revenue +8.8%, H1 +13%; the Coal India group owes ₹738 cr of the ₹984 cr of receivables) and challenges the third: H1 employee cost rose only 1.5% with the revised executive pay in force all half-year, as fewer employees and a lower actuarial charge (Q1 presentation) offset it.',
    `Revenue: planning & design is the surprise (H1 +22.6%, on engineering-design jobs, Ministry-funded R&D/S&T work and outside consultancy); we raise FY27E to ₹${n0(BL.FY27E.pd)} cr (+15%, was +12%). Environment is the miss (Q1 +24%, Q2 −10%, H1 +3.7%): we cut FY27E to ₹${n0(BL.FY27E.env)} cr (+6%). Exploration and geomatics are on our path and unchanged. FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr).`,
    `Margins: FY27E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), which implies about 36% for H2 against 40.4% in H2FY26 before the arrears: room for a second quarter of the revised executive pay (about ₹12 cr), the non-executive wage revision (₹4 cr provided in H1) and dearer outsourced drilling. We carry about half of the FY27E gain into FY28-29E (${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%): one strong half-year, and R&D/S&T jobs are lumpy. Interest yield 6.8% for FY27E (was 6.2%) on H1's ₹46.3 cr of other income.`,
    `Why ${rating}: earnings barely move beyond FY27E, so the target holds at ₹${n0(V.tp)}; the stock fell from ₹209.21 at initiation to ₹184.95 before the results (we found no company announcement behind the fall) and closed at ₹${P} on 26-Oct: ${r1(P / ne[1])}x our FY28E EPS, against the 21.9x median of that one-year-forward P/E since listing. The rule gives ${rating}, but read it with two cautions: the multiple rests on six months of trading, and the DCF (₹${n0(dcf.value)}) is below the price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 21x P/E on Sep-28E EPS, the house rule for a recent listing (CMPDI's 21.9x median one-year-forward P/E since 1-Apr-2026, × the government consultants' −4.0% move over the same months). Four weeks on, only the earnings change: Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹11.10). Target ₹${n0(V.tp)} (unchanged), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${P}. The stock closed at ₹183.97 on results day (23-Oct, results out in market hours; ₹184.95 on 22-Oct). HDFC Securities (Buy, ₹265, 2-Aug) is still the only fundamental target we found.`,
    scen: [['Bear', SC.bear.tp, '19x: Coal India trims exploration and planning; pay and drilling costs take margin to ~33%'], ['Base', V.tp, '21x Sep-28E'], ['Bull', SC.bull.tp, '22x: budgets keep rising, non-coal and mine-closure work scale up, margin ~37-38%']],
  },
  risks: [
    'Coal India produced less coal in FY26 and early FY27; a cut in its exploration or planning budgets would reach two-thirds of revenue.',
    'Thin history: the 21x multiple comes from six months of trading (14-26x range); one turn of P/E is about ₹11 a share.',
    'Margins: H2 carries a second quarter of the revised executive pay and the non-executive wage revision; outsourced drilling cost (+25% in Q2) is growing faster than exploration revenue.',
    'Receivables: dues over six months rose to ₹286 cr; government clients pay slowly.',
    'Control: Coal India owns 85% and sets the terms of most of CMPDI\'s work; the board had no independent directors in FY26.',
  ],
  estimates,
  keyFinNote: 'Standalone (CMPDI has no subsidiaries). FY26 PAT is after ₹90.13 cr of one-time executive pay arrears (EPS ₹9.53 before them).',
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results (exchange filing and results presentation), results-day news, and the 26-Oct closing price (Screener.in daily series). CMPDI holds no earnings calls; no pre-results poll or broker preview was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CMPDI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%`);
console.log(`est rev ${est.rev.toFixed(1)} EBITDA ${est.ebitda.toFixed(1)} (${(est.ebitda / est.rev * 100).toFixed(1)}%) OI ${est.oi.toFixed(1)} PBT ${est.pbt.toFixed(1)} PAT ${est.pat.toFixed(1)} EPS ${est.eps.toFixed(2)}; act ${act.rev}/${act.ebitda.toFixed(1)}/${act.pat}; lines ${LN.map(k => est.line[k].toFixed(1)).join('/')}`);
