// Muthoot Finance Q2FY27 results update (dated 2-Nov-2026: board meeting Saturday 31-Oct-2026, results and press
// release filed that afternoon; Monday 2-Nov-2026 is the next trading day).
// Writes data/raw/MUTHOOTFIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MUTHOOTFIN.json; the old (initiation) figures from the frozen initiation model
// public/frozen/MUTHOOTFIN.json and history.json events[0].
// Usage: node src/model.js MUTHOOTFIN && node tools/authoring/MUTHOOTFIN.update-Q2FY27.js && node src/model.js MUTHOOTFIN
// Do NOT run tools/authoring/MUTHOOTFIN.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'MUTHOOTFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  pr: { t: 'Muthoot Finance press release on unaudited results for the quarter and half year ended 30-Sep-2026, 31-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b352b257-615f-42e5-a428-6d26a7a7b3ca.pdf' },
  res: { t: 'Muthoot Finance unaudited standalone and consolidated financial results, Q2 FY27, 31-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f7cdbb14-4086-46bc-bc9b-813a6fa3f66d.pdf' },
  ppt: { t: 'Muthoot Finance investor presentation Q2 FY27, 31-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=511c0d4e-8263-406d-918c-484e74f17299.pdf' },
  mosl: { t: 'Motilal Oswal, Muthoot Finance 2QFY27 results update (Neutral, ₹2,550), 1-Nov-2026: management commentary from the post-results call, as summarised by DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/muthoot-finance-ltd/45968' },
  news: { t: 'IndiaIPO, "Muthoot Finance Q2 net profit rises 27% to ₹2,978 crore, NII up 34%, beats estimates" (31-Oct-2026; CNBC-TV18 poll)', url: 'https://www.indiaipo.in/news/detail/muthoot-finance-q2-net-profit-rises-27-to-2978-crore-nii-up-34-beats-estimates' },
  brk: { t: 'Broker targets to 2-Nov-2026 as listed by Trendlyne: Motilal Oswal (Neutral, ₹2,550, 1-Nov), IDBI Capital (Hold, ₹2,700, 2-Nov)', url: 'https://trendlyne.com/research-reports/stock/897/MUTHOOTFIN/muthoot-finance-ltd' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price)', url: 'https://www.screener.in/company/MUTHOOTFIN/consolidated/' },
};

// Consolidated quarterly P&L on the engine's (Screener) basis, ₹ cr. Fee = Screener revenue − interest income;
// opex = Screener expenses − impairment + depreciation (Screener's expenses include impairment).
// PAT = profit for the period (incl. minorities); EPS = attributable (Screener / presentation).
const q2fy26 = { aum: 147673, aumPrev: 133938, ii: 7091.3, rev: 7283, int: 2571, exp: 1480, prov: 261.8, dep: 38, oi: 50, pbt: 3244, pat: 2412, eps: 60.30 };
const q1 = { aum: 191532, aumPrev: 181917, ii: 8557.0, rev: 8672, int: 3458, exp: 1408, prov: 121.3, dep: 31, oi: 23, pbt: 3797, pat: 2825, eps: 69.72 };
const act = { aum: 209317, aumPrev: 191532, ii: 9855.8, rev: 9998, int: 3717, exp: 1857, prov: 593.3, dep: 38, oi: 13, pbt: 4399, pat: 3278, eps: 80.87 };
for (const o of [q2fy26, q1, act]) {
  o.avg = (o.aum + o.aumPrev) / 2; o.fee = o.rev - o.ii; o.opex = o.exp - o.prov + o.dep;
  o.nii = o.ii - o.int; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex;
}
// Standalone asset quality (investor presentation p32; ₹ Mn ÷ 10)
const aq = { s2: [534, 1876, 23467], s3: [2.25, 2.28, 3.87], ns3: [1.86, 1.99, 3.41] }; // Sep-25, Jun-26, Sep-26 (Stage 2 ₹ cr; Stage 3 %)

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E
// ₹2,14,662 cr. Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.nti = est.nii + est.fee; est.ppop = est.nti - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat * (1 - 0.9 / 100) / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan AUM, consolidated (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fee & other operating income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', a: 2977, e: null, c: 2950, y: 2345, q: 2550, f: 'n0' },
    { k: 'NII, standalone (₹ cr)', a: 5365, e: null, c: 4525, y: 3992, q: null, f: 'n0' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3, standalone (%)', a: aq.s3[2], e: null, c: null, y: aq.s3[0], q: aq.s3[1], f: 'n2', bp: true },
    { k: 'Net Stage 3, standalone (%)', a: aq.ns3[2], e: null, c: null, y: aq.ns3[0], q: aq.ns3[1], f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: consolidated AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+18%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, minorities 0.9%, ${r1(F0.sharesOut[0])} cr shares. Consolidated lines are on Screener's basis (fee = revenue less interest income; opex includes depreciation). Consensus = CNBC-TV18 poll for the standalone company (PAT ₹2,950 cr, NII ₹4,525 cr); no consolidated poll was found. Higher is worse for finance cost, opex, impairment, credit cost and Stage 3: read their tags inversely.`,
  src: [SRC.res, SRC.ppt, SRC.news, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC":
// here they are loan AUM by group entity and gold-loan metrics, growth QoQ and YoY in %.
// Entity AUM ₹ cr: [Q1FY27, Q2FY27, Q2FY26] (presentation p19).
const ent = [['Muthoot Finance (standalone)', 172053, 187810, 132305], ['Muthoot Money', 10550, 12716, 6393], ['Belstar Microfinance', 7842, 7876, 7715], ['Muthoot Homefin', 3496, 3460, 3247], ['Asia Asset Finance (LKR→₹)', 1480, 1565, 1134], ['Group (net of intra-group)', q1.aum, act.aum, q2fy26.aum]];
const gold = [['Gold loan AUM, consolidated', 175126, 193212, 131998], ['Gold loan AUM, standalone', 163299, 178956, 124918], ['Gold held, group (t)', 210.1, 219.6, null, 't'], ['Branches, group', 7654, 7904, 7524, 'n']];
const gr = ([k, a, b, c, u]) => [`${k} (${u === 't' ? b + ' t' : u === 'n' ? n0(b) : '₹' + n0(b) + ' cr'})`, r1((b / a - 1) * 100), c ? r1((b / c - 1) * 100) : null];
const ops = {
  verticals: ent.map(gr),
  geos: gold.map(gr),
  kpis: [
    ['Yield on loans, standalone (%)', '19.41', '17.93', 'Q2FY26 19.99%; sustainable 18-18.5% per management'],
    ['NIM, standalone (%)', '11.93', '10.41', 'Q2FY26 12.66%; guide 10.5-11% retained'],
    ['Cost of borrowings, standalone (%)', '8.64', '9.28', 'Interest expense ÷ avg. loans 7.48% (Q1 7.52%); expected to rise gradually'],
    ['Stage 2, standalone (₹ cr / %)', '23,467 / 12.4', '1,876 / 1.1', 'Sep-25 ₹534 cr; Stage 2 LTV ~53%; 30+ DPD 16.4% (MOSL)'],
    ['Gross / net Stage 3, standalone (%)', '3.87 / 3.41', '2.28 / 1.99', 'ECL 1.16% of loans (Q1 1.03%); write-offs 0.05% a quarter'],
    ['Credit cost, consolidated (% avg. AUM, ann.)', ann(act, 'prov').toFixed(2), ann(q1, 'prov').toFixed(2), `Q2FY26 ${ann(q2fy26, 'prov').toFixed(2)}%; standalone impairment ~₹515 cr`],
    ['ROA / ROE, standalone (%)', '6.62 / 29.4', '6.09 / 26.6', 'Q2FY26 7.44 / 30.6'],
    ['CRAR, standalone (%)', '19.81', '20.30', 'Net worth ₹42,015 cr; BVPS ₹1,046 standalone'],
    ['Belstar (microfinance)', 'PAT ₹78 cr', 'PAT ₹66 cr', 'GS3 3.26% (Q1 2.85%); 163 gold-loan branches; AUM +2% YoY'],
    ['Muthoot Money', 'PAT ₹191 cr', 'PAT ₹172 cr', 'AUM +99% YoY; merger into the parent approved (appointed date 1-Apr-2027)'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.mosl],
};

const quotes = [
  ['Alexander George Muthoot, Managing Director', 'We are also revising our gold loan growth guidance for FY27 upward by an additional 10%.', 'pr'],
  ['Alexander George Muthoot, Managing Director', 'The RBI\'s updated gold lending guidelines, effective 1st April 2026, involves a learning curve for us as well as customers, which will get stabilized over few quarters irrespective of which growth trajectory will continue.', 'pr'],
  ['George Alexander Muthoot, Executive Vice Chairman', 'Our subsidiaries have continued the strong momentum, contributing significantly to our consolidated loan assets which now stand at 12%.', 'pr'],
  ['George Alexander Muthoot, Executive Vice Chairman', 'The merger of Muthoot Money which is now engaged only in gold loan will unlock operational and financial efficiencies.', 'pr'],
  ['Management on the post-results call (paraphrased by Motilal Oswal)', 'The Stage 2 and Stage 3 rise reflects customers moving from bullet repayment to monthly or periodic interest servicing under the new RBI rules, not borrower distress; loss given default is ~8.8% and Stage 2 loans carry an LTV of ~53%.', 'mosl'],
  ['Management on the post-results call (paraphrased by Motilal Oswal)', 'Yields should normalise near 18.5% with NIM guidance of 10.5-11% retained; borrowing costs will rise gradually and lending rates may be raised, helped by short tenures.', 'mosl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Impairment (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (% avg. AUM)', F0.opexPct, F.opexPct],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
    ['Fee income (% avg. AUM)', F0.feePct, F.feePct],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const v = (a, e) => (a / e - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth and margin beat pay for a Stage 2 shock: guidance up to 25%, credit cost reset higher; BUY',
  verdict: `Beat on profit, miss on asset quality: consolidated PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}) as AUM grew 9.3% QoQ and the yield rebounded, but impairment was ₹${n0(act.prov)} cr (1.2% of AUM, our ${ann(est, 'prov').toFixed(1)}%) and standalone Stage 2 jumped to 12.4% of loans. We raise FY27E growth to 25% and credit cost to 0.85%: EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${r1(upside)}% upside: BUY.`,
  takeaways: [
    `Growth: consolidated AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ (our path ${r1((g - 1) * 100)}%); gold held rose to 219.6 tonnes and 336 branches were added in H1. Management raised FY27 gold-loan growth guidance by 10 points to ~25%, which needs only ~8-9% in H2.`,
    `Margins: interest income ${sp(v(act.ii, est.ii))} vs our path as the standalone yield recovered to 19.4% (Q1 17.9%); NII ₹${n0(act.nii)} cr, +${r1(v(act.nii, q2fy26.nii))}% YoY, NII/AUM ${ann(act, 'nii').toFixed(1)}%. Standalone NII ₹5,365 cr was 19% above the ₹4,525 cr poll; standalone PAT ₹2,977 cr was 1% above the ₹2,950 cr poll.`,
    `Asset quality: standalone Stage 2 rose from ₹1,876 cr to ₹23,467 cr (12.4% of loans), Stage 3 from 2.28% to 3.87%, 30+ DPD to 16.4% as borrowers adjust to the periodic-servicing rules of 1-Apr-2026. Impairment ₹${n0(act.prov)} cr vs ₹${n0(q1.prov)} cr in Q1. Collateral (Stage 2 LTV ~53%) keeps write-offs at 0.05% a quarter, but the auction and collection workload is new.`,
    `What changed: we raise FY27E AUM growth to 25% and yield, cut opex and fees, and more than double FY27E credit cost to 0.85% (0.65% / 0.6% in FY28-29E). PAT ${sp((F.patAttrib[0] / F0.patAttrib[0] - 1) * 100)} / ${sp((F.patAttrib[1] / F0.patAttrib[1] - 1) * 100)} / ${sp((F.patAttrib[2] / F0.patAttrib[2] - 1) * 100)}; target ₹${n0(V.tp)} on the unchanged 1.95x Sep-28E book. The stock is 8% below our 30-Sep price, so upside widens to ${Math.round(upside)}%.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation case was that a flat gold price would slow value growth and that the new RBI rules were a growth tax, not a credit event. Q2 says the first part was too cautious and tests the second. AUM grew 9.3% in the quarter on more tonnage (204 tonnes standalone, from 196.5) and bigger tickets, and yields recovered from the Q1 dip, so revenue and NII came in well ahead of our path. The surprise is the jump in Stage 2 to 12.4% of standalone loans and 30+ DPD to 16.4%: customers used to bullet repayment are missing the new periodic interest dues.',
    'We read this as a behaviour change with collateral behind it, not a solvency event: Stage 2 loans carry ~53% LTV, LGD is ~8.8% and write-offs stayed at 0.05% a quarter. But the provisions are real money and auctions take time, so we model H2 credit cost at ~0.9% of AUM and a slower normalisation (0.65% in FY28E, 0.6% in FY29E against 0.45-0.5% before). Funding costs are guided up gradually; management says it can reprice loans fast given short tenures, which supports our yield fade of only 30-50 bp a year.',
    `Net, our PAT rises ${sp((F.patAttrib[0] / F0.patAttrib[0] - 1) * 100)} / ${sp((F.patAttrib[1] / F0.patAttrib[1] - 1) * 100)} / ${sp((F.patAttrib[2] / F0.patAttrib[2] - 1) * 100)} for FY27-29E: higher growth and yield outweigh higher credit cost. ROE ${r1(F.roe[0])}% in FY27E fading to ${r1(F.roe[2])}% in FY29E. The Muthoot Money merger (appointed date 1-Apr-2027) is neutral for consolidated numbers. The next two quarters\' Stage 2 roll-off is the swing factor for the rating.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 20 − g 8) ÷ (Ke ${r1(V.ke)} − g 8)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 20%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 2.4x, bear 1.4x). The quarter adds a new risk (Stage 2) but also faster growth at a higher yield; neither changes the history behind the multiple (own median forward P/B since 2021 ~2.0x), and ROE stays above 22% against a ${r1(V.ke)}% cost of equity. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. Post-results broker targets on file by 2-Nov are ₹2,550 (Motilal Oswal, Neutral, 1.5x Sep-28E book) and ₹2,700 (IDBI Capital, Hold): our target is above both, because we do not cut the multiple for the Stage 2 rise.`,
    scen: [['Bear', SC.bear.tp, '1.4x: gold falls ~20%, AUM +6/3/1% after FY27, rate war (yield −60 bp), Stage 2 rolls into auctions: credit cost +40 bp'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.4x: gold up another 10-15%, AUM +5 pp a year, Stage 2 normalises by Q4, long-run ROE 23%']],
  },
  risks: [
    'Asset quality: Stage 2 at 12.4% and 30+ DPD at 16.4% may not normalise quickly; if customers cannot adapt to periodic servicing, Stage 3, auctions and credit cost stay high for longer than our 0.85% / 0.65%.',
    'Gold price: AUM and collateral cover move with gold; a 20% fall would cut growth to low single digits and raise LTV breaches (our bear case).',
    'Competition and yield: banks and new NBFC entrants are growing gold loans fast; a rate war would take yields below the 18-18.5% management treats as sustainable.',
    'Regulation and governance: further RBI changes to gold lending (LTV, servicing, auction rules); a GST department search at the registered office on 29-30 Oct-2026 (operations unaffected, per the company).',
    'Upside: the Stage 2 jump reverses within two quarters and growth stays near the Q2 pace; the street values the stock at only ~1.5-1.6x book.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 31-Oct-2026 results, press release and investor presentation, management commentary from the post-results call as reported in Motilal Oswal\'s note of 1-Nov-2026 (no transcript had been filed by 2-Nov), results-day news with the CNBC-TV18 poll, broker targets to 2-Nov-2026 and the 2-Nov-2026 closing price (Screener.in daily series). Asia Asset Finance AUM is converted at the presentation\'s LKR/INR rate. The Key financials table shows PAT before minorities and divides it by the share count; our attributable EPS is in Change in Estimates.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; prov ${Math.round(est.prov)} vs ${Math.round(act.prov)}; AUM ${Math.round(est.aum)}; est ii ${Math.round(est.ii)} vs ${act.ii}`);
