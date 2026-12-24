// WELSPUNLIV Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/WELSPUNLIV/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/WELSPUNLIV.json; old estimates are the initiation's (history.json), the old drivers
// and the implied Q2 path come from the frozen initiation (versions/2026-09-30-initiation.json, public/frozen).
// Started by Team B (22-Dec-2026), reviewed and finished by Team A (23-Dec-2026) from the company's own documents.
// Usage: node src/model.js WELSPUNLIV && node tools/authoring/WELSPUNLIV.update-Q2FY27.js && node src/model.js WELSPUNLIV
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WELSPUNLIV', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'WELSPUNLIV.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'WELSPUNLIV.json')); // the initiation model as published
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`WELSPUNLIV model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 235 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 2-Nov-2026 close). The company's own documents are primary; the transcript file was
// posted later, so the call is cited by its date (held on the evening of 30-Oct-2026).
const W = 'https://www.welspunliving.com/uploads/investor_data/';
const SRC = {
  res: { t: 'Welspun Living, unaudited consolidated results, quarter and half year to 30-Sep-2026 (BSE/NSE filing, 30-Oct-2026; board approval 1:30 pm)', url: W + 'WLL-Quarter-ended-September-30-2026.pdf' },
  rel: { t: 'Welspun Living Q2FY27 results release, 30-Oct-2026', url: W + '2Q-FY27-WLL-Results-Release.pdf' },
  ppt: { t: 'Welspun Living Q2FY27 earnings presentation, 30-Oct-2026', url: W + 'Q2-FY27-WLL-Earning-Presentation.pdf' },
  call: { t: 'Welspun Living Q2FY27 earnings call, 30-Oct-2026 (evening)', url: W + 'Q2-FY27-Earning-conference-call-03.pdf' },
  q1: { t: 'Welspun Living Q1FY27 earnings presentation (Aug-2026), for quarter-on-quarter comparisons' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series', url: 'https://www.screener.in/company/WELSPUNLIV/consolidated/' },
  uv: { t: 'Univest, 2-Nov-2026 11:57 IST: share-price reaction; one brokerage, cited by Business Standard, kept Buy with a ₹260 target', url: 'https://univest.in/blogs/welspun-living-share-price-jumps-after-q2-results-profit-13x-net-cash-buy-sell-or-hold-2-november-2026' },
  jef: { t: 'Business Today, 1-Oct-2026: Jefferies Buy, ₹260 target on 14x one-year-forward EV/EBITDA', url: 'https://www.businesstoday.in/markets/stocks/story/welspun-living-shares-gain-5-jefferies-retains-buy-call-check-target-price-559101-2026-10-01' },
};

// Reported (results filing, ₹ cr). EBITDA = revenue less expenses before depreciation and finance cost (Screener's
// basis, before other income); the company's EBITDA adds other income. PAT and EPS to owners, after exceptional items.
const q = (rev, oi, totExp, dep, fin, pbt, pat, eps) => { const ebitda = rev - (totExp - dep - fin); return { rev, oi, ebitda, coEbitda: ebitda + oi, pbt, pat, eps }; };
const act = q(2838.12, 31.78, 2636.77, 102.75, 33.89, 232.98, 169.10, 1.80);
const q1 = q(2795.45, 32.71, 2609.15, 100.42, 34.36, 220.36, 160.73, 1.69);
const y = q(2440.91, 14.75, 2431.84, 100.91, 43.35, 23.82, 12.98, 0.13);

// GAM's implied Q2 estimate, the path the initiation stated: FY27E revenue ₹10,834 cr and EBITDA ₹1,224 cr (11.3%),
// "Q1 11.5%, a weaker Q2, ~12% in H2". Revenue after Q1 split as in FY26 (Q2 = 34.2% of Q2-Q4); Q2 EBITDA = FY27E
// less Q1 less 12% of H2 revenue. Below EBITDA: a quarter of the initiation's FY27E other income, finance cost and
// depreciation; tax and minorities at the initiation's 26.3%.
const fy26H2 = 9399.11 - 4701.48, s2 = 2440.91 / (2440.91 + fy26H2), rest = F0.sales[0] - q1.rev;
const est = { rev: rest * s2 };
est.ebitda = (F0.ebitda[0] - q1.ebitda) - 0.12 * (rest - est.rev);
est.oi = F0.otherIncome[0] / 4; est.coEbitda = est.ebitda + est.oi;
est.pbt = est.ebitda + est.oi - F0.interest[0] / 4 - F0.dep[0] / 4;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA incl. other income, company basis (₹ cr)', a: act.coEbitda, e: est.coEbitda, c: null, y: y.coEbitda, q: q1.coEbitda, f: 'n0' },
    { k: 'PBT before exceptional item (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path stated at initiation: FY27E less Q1, the rest of the revenue split as in FY26 (Q2 ₹${n0(est.rev)} cr), H2 margin ~12%, so a flood-hit Q2 at ${r1(mg(est))}% (the initiation's test: "whether the margin held above 10%"); other income, finance cost and depreciation at a quarter of FY27E, tax and minorities 26.3%. PAT and EPS are after a ₹7.2 cr flood charge (net of ₹125 cr of on-account insurance), which our estimate did not include; EPS before it ₹1.86. Consensus: no pre-results poll or broker preview with quarterly numbers was found.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Operating metrics: net sales by business and by channel (presentation p.9; Q1 from the Q1FY27 presentation p.9),
// segment revenue (p.8), growth rates as reported (₹ terms).
const g2 = (a, b) => r1(pct(a, b));
const ops = {
  verticalsHead: 'Business line, Q2FY27 net sales', geosHead: 'Channel and market', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Home textiles B2B (₹1,744 cr)', g2(1744, 1852), 12],
    ['Home textiles branded (₹516 cr)', g2(516, 407), 31],
    ['Advanced textiles (₹104 cr)', g2(104, 103), -7],
    ['Flooring B2B (₹170 cr)', g2(170, 132), 45],
    ['Flooring branded (₹52 cr)', g2(52, 43), 35],
    ['Home textiles segment (₹2,689 cr)', 0.3, 15.8],
    ['Flooring segment (₹216 cr)', 15.3, 19.3],
  ],
  geos: [
    ['Global B2B innovation (₹639 cr)', g2(639, 638), 46],
    ['Global B2B other (₹1,213 cr)', g2(1213, 1304), -1],
    ['Domestic B2B (₹165 cr)', g2(165, 146), 42],
    ['Global branded (₹383 cr)', g2(383, 301), 33],
    ['Domestic branded (₹185 cr)', g2(185, 148), 29],
    ['Home-textile exports', null, 18.3],
    ['Domestic business', null, 28.2],
    ['US pillows (2.4x)', null, 140],
  ],
  kpis: [
    ['EBITDA margin incl. other income (%)', '12.9', '12.5', 'Q2FY26 6.8%; H1 12.7%. Aim: "low teens" in FY27, 15% in two years'],
    ['Home textiles / flooring EBITDA margin (%)', '12.0 / 10.8', '11.7 / 10.4', 'Q2FY26 6.6% / 2.1%; flooring "low double-digit" is sustainable (MD)'],
    ['Net debt (₹ cr)', '(2)', '775 (Mar-26)', 'Cash and investments ₹1,906 cr, gross debt ₹1,905 cr; after the ₹254 cr June buyback'],
    ['Cash conversion cycle (days)', '44', '82 (Mar-26)', 'H1 working capital released ₹617 cr (payables +₹525 cr); CFO: 50-60 days sustainable'],
    ['Cash from operations, H1 (₹ cr)', '1,101', '366 (H1FY26)', 'Capex ₹151 cr (FY27: ₹400-500 cr); ₹125 cr flood insurance on account'],
    ['ROCE / ROE (%)', '12.7 / 13.4', '5.6 / 4.2 (FY26)', 'FY27 goal of a low-teens ROCE reached ahead of schedule (CFO)'],
    ['Utilisation, bath / bed linen (%)', '83 / 77', '83 / 60', 'Bed linen 20.7 mn m (Q1 16.1); bath ~100% outside Vapi (MD)'],
    ['Utilisation, flooring / US pillows (%)', '51 / 67', '40 / 55', 'Pillows ~breakeven; Ohio 83%, Nevada 52%; US$80-100 mn by FY29 (MD)'],
    ['Branded share of revenue (%)', '~22', '~18', 'Domestic business +28.2%; the Welspun brand +37%'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.res, SRC.call],
};

const quotes = [
  ['Dipali Goenka, MD & CEO', 'Because of the Vapi flood, we had a blip. So we couldn\'t do too much of dispatch to U.K. and Europe. And hence, our top line also got impacted by INR100 crores to INR250 crores.', 'call'],
  ['Manish Bansal, CFO', 'Overall, cash conversion cycle, which is looking 44 days, probably this will be more sustainable at 50 by 60 days.', 'call'],
  ['Dipali Goenka, MD & CEO', 'At the moment, we are at 10% and the conversations are happening. ... we will be at par at Pakistan, Bangladesh, China and Vietnam and the neighbouring countries.', 'call'],
  ['Dipali Goenka, MD & CEO', 'US will not grow at 20%. US will grow mid to upper single digit.', 'call'],
  ['Dipali Goenka, MD & CEO', 'We have around 4 to 5 months of inventory covers beyond December. ... the prices will be shared.', 'call'],
  ['Dipali Goenka, MD & CEO', 'Looking ahead, we remain focused on sustaining double-digit growth, maintaining margins in the low teens, improving returns on capital and generating strong cash flows.', 'rel'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the initiation's assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const gl = (as, k) => as.lineBuild.lines.find(l => l.key === k).growth;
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
    ['Home textiles B2B growth (%)', gl(A0, 'htB2B'), gl(A, 'htB2B')],
    ['Home textiles branded growth (%)', gl(A0, 'htBranded'), gl(A, 'htBranded')],
    ['Advanced textiles growth (%)', gl(A0, 'adv'), gl(A, 'adv')],
    ['Flooring growth (%)', gl(A0, 'flooring'), gl(A, 'flooring')],
    ['Other operating income (% of lines)', A0.lineBuild.otherPct, A.lineBuild.otherPct],
  ],
};

// Valuation: same method and multiple; the target bridge compares the per-share parts with the frozen initiation's.
const P = V.sotp.parts, P0 = FZ.forecast.dcf.sotp.parts, part = (ps, re) => ps.find(p => re.test(p.name)) || { perShare: 0, value: 0, metric: 0 };
const evP = part(P, /EBITDA/), ndP = part(P, /net debt/i), wcP = part(P, /working capital/i), miP = part(P, /minorit/i);
const ev0 = part(P0, /EBITDA/), nd0 = part(P0, /net debt/i), mi0 = part(P0, /minorit/i);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), sotp = V.blend.methods.find(m => m.key === 'sotp');
const PX0 = 212.17, PX1 = 219.08; // closes on 29-Oct (before the results) and 30-Oct (results at 1:30 pm), Screener daily series
const ech = i => Math.round(pct(ne[i], oe[i]));
const mgo = i => old.ebitda[i] / old.sales[i] * 100, mgn = i => F.ebitda[i] / F.sales[i] * 100, dbp = i => Math.round((mgn(i) - mgo(i)) * 100);
const out = {
  symbol: 'WELSPUNLIV', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Vapi cost sales, not margin: 11.9% and net cash. EPS up ${ech(2)}-${ech(0)}%, target ₹${n0(V.tp)}; HOLD after a ${Math.round(pct(M.price.last, PX0))}% rally`,
  verdict: `A clear beat: Q2 EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%) against our flood-hit ₹${n0(est.ebitda)} cr (${r1(mg(est))}%), and Welspun turned net cash. We raise FY27-29E EPS by ${ech(0)}%/${ech(1)}%/${ech(2)}% and the target by ${r1(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${M.price.last.toFixed(2)}, ${Math.round(pct(M.price.last, PX0))}% above the pre-results close, the upside is ${r1(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${r1(pct(act.rev, y.rev))}% YoY and +${r1(pct(act.rev, q1.rev))}% QoQ, ${r1(pct(act.rev, est.rev))}% above our path although Vapi cost ₹100-250 cr of UK and European dispatches (MD): home-textile B2B +12%, branded +31%, flooring B2B +45%, domestic business +28%. Only advanced textiles fell (−7%), on man-made-fibre costs.`,
    `EBITDA before other income ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(y)) * 100)} bp YoY, +${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ; 12.9% on the company's basis), ${Math.round(pct(act.ebitda, est.ebitda))}% above our ₹${n0(est.ebitda)} cr: the initiation's test, a margin above 10% through the flood, was passed with room. PAT to owners ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr.`,
    'Net cash at Sep-26 against net debt of ₹775 cr in March: H1 cash from operations ₹1,101 cr, ₹617 cr of it from working capital (mostly payables), after the ₹254 cr buyback. The CFO sees the 44-day cash cycle settling at 50-60 days. ROCE 12.7%.',
    `What changed: FY27E revenue +${r1(pct(F.sales[0], old.sales[0]))}% and margin ${f1(mgn(0))}% (was ${f1(mgo(0))}%), FY28-29E margins +${dbp(1)}/+${dbp(2)} bp. Target +${r1(pct(V.tp, prev.tp))}% on the same ${evP.mult}x Sep-28E EV/EBITDA plus a ₹${n0(wcP.value)} cr working-capital line; the stock has already moved, so HOLD stays.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation set one test for this quarter: did the margin hold above 10% through the Vapi flood? It held at ${r1(mg(act))}%, above Q1, although the flood cost ₹100-250 cr of sales. Bed-linen utilisation rose to 77% (60% in Q1), half of what we said would change our mind; the other half, a signed India-US trade agreement, has not come. The US duty stays at 10% under Section 301, the same as Pakistan and Bangladesh.`,
    `We raise FY27E revenue to ₹${n0(F.sales[0])} cr (+${f1(F.salesGrowth[0])}%: B2B +22%, branded +25%, flooring +12%, advanced textiles −2%) and the margin to ${f1(mgn(0))}% (H2 ~${f1((F.ebitda[0] - act.ebitda - q1.ebitda) / (F.sales[0] - act.rev - q1.rev) * 100)}%), with ${f1(mgn(1))}% / ${f1(mgn(2))}% for FY28-29E, below FY24's 14.1% and management's 15%. Management still calls its ₹15,000 cr FY28 revenue goal "intact"; we have ₹${n0(F.sales[1])} cr. We hold back because cotton and fibre are dearer, the RoSCTL rebate runs only to Dec-2026, and management sees the US growing at mid-to-high single digits.`,
    `Cash is the new element. The model carries working capital at the Mar-26 ratio, so we add ₹${n0(wcP.value)} cr (₹${Math.round(wcP.perShare)} a share) as a separate valuation line: the H1 release, trimmed for the CFO's 50-60 day cycle. Not in our numbers: the loss-of-profit insurance claim and the US tariff refunds the CFO says are being reconciled.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${evP.mult}x Sep-28E EBITDA ₹${n0(evP.metric)} cr; net debt Sep-27E ₹${n0(-ndP.value)} cr; working capital +₹${n0(wcP.value)} cr; minorities ₹${n0(-miP.value)} cr`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%, margin fading to 12.5%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${evP.mult}x one-year-forward EV/EBITDA on Sep-28E, from Welspun's own forward history since 2021 and the textile set's re-rating): one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): +₹${Math.round(evP.perShare - ev0.perShare)} a share from Sep-28E EBITDA (₹${n0(evP.metric)} cr, was ₹${n0(ev0.metric)} cr), +₹${Math.round(wcP.perShare)} from working capital, +₹${Math.round(ndP.perShare - nd0.perShare + miP.perShare - mi0.perShare)} from lower net debt and minorities. The close on 2-Nov was ₹${M.price.last.toFixed(2)} (Screener), after ₹${PX0} on 29-Oct and ₹${PX1} on 30-Oct (results out at 1:30 pm). Street: Jefferies Buy, ₹260 (1-Oct); one brokerage kept Buy at ₹260 after the results.`,
    scen: [['Bear', SC.bear.tp, '11x: US duty rises or rivals get better terms, RoSCTL lapses, margin 10-11%; half the working-capital release reverses'], ['Base', V.tp, `${evP.mult}x Sep-28E EBITDA plus ₹${n0(wcP.value)} cr of working capital`], ['Bull', SC.bull.tp, `${evP.mult}x on higher numbers: India-US deal, UK/EU programmes, margin towards 14.5%; cash cycle near 50 days`]],
  },
  risks: [
    'US trade terms: the 10% Section 301 duty rises, or Pakistan, Bangladesh or Vietnam get better terms; the US is ~60% of sales.',
    'RoSCTL export rebate extended only to 31-Dec-2026; a lapse would cut margin from Q4FY27.',
    'Cotton, man-made fibre and freight: costs are passed to retailers programme by programme, with a lag.',
    'Working capital: the H1 release leaned on payables (+₹525 cr) and may reverse faster than the CFO\'s 50-60 days.',
    'Vapi restoration slips or the insurer\'s assessment (including loss of profit) comes in low; advanced textiles stay weak.',
  ],
  estimates,
  keyFinNote: `Profit and EPS to owners; estimates on the post-buyback count of 94.47 crore shares. FY27E DPS includes the ₹254 cr June 2026 buyback (₹${(254.5 / sh).toFixed(1)} a share); the cash dividend is about ₹0.1.`,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results filing (board approval at 1:30 pm), results release, earnings presentation and the evening earnings call, results-day news, and the 2-Nov closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`WELSPUNLIV Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) / PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)} / ${Math.round(act.ebitda)} / ${act.pat}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')}`);
