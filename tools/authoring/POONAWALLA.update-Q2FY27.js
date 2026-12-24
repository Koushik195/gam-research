// Poonawalla Fincorp Q2FY27 results update (dated 12-Oct-2026: board meeting and results on Friday 9-Oct-2026, presentation
// filed 16:28 IST after the close, earnings call the same evening; Monday 12-Oct-2026 is the next trading day).
// Writes data/raw/POONAWALLA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/POONAWALLA.json; the old (initiation) figures from the frozen initiation model
// public/frozen/POONAWALLA.json and history.json.
// Usage: node src/model.js POONAWALLA && node tools/authoring/POONAWALLA.update-Q2FY27.js && node src/model.js POONAWALLA
// Do NOT run tools/authoring/POONAWALLA.js (or its parts) after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'POONAWALLA';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-12';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Poonawalla Fincorp Q2FY27 investor presentation, 9-Oct-2026 (BSE filing, 16:28 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8d759fd3-bf0b-48c5-b228-4a0250f226da.pdf' },
  call: { t: 'Poonawalla Fincorp Q2FY27 earnings call, 9-Oct-2026 (transcript filed with BSE/NSE on 14-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77d2dc45-5b79-41e0-b2e5-2d7162fb4842.pdf' },
  q1: { t: 'Poonawalla Fincorp Q1FY27 investor presentation, 17-Jul-2026 (previous-quarter figures)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9abf7375-c455-4237-9767-e00999e6fce8.pdf' },
  bt: { t: 'Business Today, "Poonawalla Fincorp shares surge on Q2 earnings: here\'s what brokerages say", 12-Oct-2026 (JM Financial, HDFC Securities)', url: 'https://www.businesstoday.in/markets/trending-stocks/story/poonawalla-fincorp-shares-surge-on-q2-earnings-heres-what-brokerages-say-560923-2026-10-12' },
  tl: { t: 'Trendlyne research-report list: Motilal Oswal Q2FY27 result update, 10-Oct-2026 (BUY, ₹570)', url: 'https://trendlyne.com/research-reports/stock/813/POONAWALLA/poonawalla-fincorp-ltd/' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price)', url: 'https://www.screener.in/company/POONAWALLA/consolidated/' },
};

// Quarterly P&L on the engine's basis (consolidated, Screener; ₹ cr). Revenue = interest income + fees (cross-sell, servicing,
// assignment gains); opex includes depreciation; provisions = the company's "credit cost" line. NII incl. fees = revenue −
// finance cost (= the company's "NII incl. fees and other income" ₹1,589 cr). AUM = company AUM. Jun-25 AUM ₹41,264 cr is
// derived from Q1FY27's reported 62.5% YoY growth; Mar-26 ₹60,348 cr.
const q1 = { aum: 67054, ii: 2118, rev: 2330, int: 922, opex: 631, prov: 373, oi: 7, pbt: 411, pat: 308, eps: 3.49 };
const q2fy26 = { aum: 47701, ii: 1402, rev: 1542, int: 638, opex: 518, prov: 288, oi: 0, pbt: 99, pat: 74, eps: 0.91 };
const act = { aum: 74008, ii: 2416, rev: 2624, int: 1035, opex: 712, prov: 376, oi: 0, pbt: 501, pat: 375, eps: 4.26 };
q1.avg = (60348 + q1.aum) / 2; q2fy26.avg = (41264 + q2fy26.aum) / 2; act.avg = (q1.aum + act.aum) / 2;
for (const o of [q1, q2fy26, act]) { o.nii = o.rev - o.int; o.ppop = o.nii - o.opex; o.fee = o.rev - o.ii; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E ₹84,487 cr
// (+40%). Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM; other income a third.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.fee = est.rev - est.ii; est.nii = est.rev - est.int; est.ppop = est.nii - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / 88.0;
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Fees and other op. income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'NII incl. fees (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII incl. fees / avg. AUM, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: 1.20, e: null, c: null, y: 1.59, q: 1.37, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+40%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, EPS on 88.0 cr shares. Lines are consolidated (Screener), tied to the company's P&L; opex includes depreciation; credit cost is the company's line (impairment plus loss on sale of NPAs). Ratios are GAM's on average AUM (company: NIM incl. fees 9.26%, opex 4.15%, credit cost 2.19%). Higher is worse for finance cost, opex, credit cost and GNPA: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.q1, SRC.scr],
};

// AUM by product (₹ cr): Jun-26, Sep-26. The page labels the two tables "Industry vertical" and "Geography" and the columns
// "QoQ CC" / "YoY CC": here they are AUM by product and new-product disbursement run-rates, growth QoQ and YoY in %. The company
// gives no product split for Sep-25, so YoY is shown only for total AUM.
const aum = [['Loan against property', 18965, 20013], ['Instant consumer loans', 12973, 15168], ['Mid-market lending', 9858, 11142], ['Business loans', 7295, 7303], ['Prime personal loans', 5793, 6662], ['Pre-owned car loans', 5309, 5096], ['Gold loans', 1825, 2355], ['Education loans', 1295, 1915], ['Commercial vehicle loans', 1171, 1459], ['Consumer durable loans', 580, 859]];
const ops = {
  verticals: [...aum.map(([k, a, b]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), null]), [`Total AUM (₹${n0(act.aum)} cr)`, r1(v(act.aum, q1.aum)), r1(v(act.aum, q2fy26.aum))]],
  geos: [
    ['Prime PL, avg. monthly disb. (₹577 cr)', r1((577 / 537 - 1) * 100), null],
    ['Gold loans, quarterly disb. (₹1,066 cr)', r1((1066 / 875 - 1) * 100), null],
    ['Consumer durables, quarterly disb. (₹606 cr)', r1((606 / 433 - 1) * 100), null],
    ['Gold loan branches (550)', r1((550 / 460 - 1) * 100), null],
    ['Net worth (₹13,703 cr)', r1((13703 / 13060 - 1) * 100), r1((13703 / (161 + 9661) - 1) * 100)],
    ['Borrowings (₹58,865 cr)', r1((58865 / 49866 - 1) * 100), r1((58865 / 35717 - 1) * 100)],
  ],
  kpis: [
    ['NIM incl. fees, company (%)', '9.26', '9.10', '+86 bp YoY; portfolio yield 14.08% (+45 bp QoQ)'],
    ['Cost of borrowing (%)', '7.76', '7.72', 'NCDs ~31% of borrowings; ₹2,265 cr NCDs raised in Q2'],
    ['Opex / avg. AUM, company (%)', '4.15', '4.06', 'Collections, AI and 90 new gold branches; within the 10-25 bp guided swing'],
    ['Credit cost / avg. AUM, company (%)', '2.19', '2.40', 'Q4FY26 2.51%, Q2FY26 2.67%; no accelerated write-off'],
    ['GNPA / NNPA (%)', '1.20 / 0.61', '1.37 / 0.70', 'PCR 49.1%; Stage 2 0.94% (1.03%)'],
    ['6-MoB 30+, latest cohort (%)', '0.35', '0.67', 'Retail ex mid-market and gold'],
    ['ROA, annualised (%)', '2.18', '1.98', 'Q2FY26 0.69%'],
    ['Cost to income (%)', '44.8', '44.6', 'Q2FY26 57.3%'],
    ['CAR / Tier 1 (%)', '18.68 / 17.15', '19.46 / n.a.', 'Debt / equity 4.30x (4.25x in Jun-26)'],
    ['New products, share of disbursements (%)', '28', '26', 'New-product disbursement ₹4,400+ cr in Q2'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.call],
};

const quotes = [
  ['Arvind Kapil, MD & CEO', 'This quarter, in my view, marks an inflection point in establishing a self-sustaining earnings engine through the structural improvements across four key dimensions.', 'call'],
  ['Arvind Kapil, MD & CEO', 'On the credit cost, we\'ve reached a substantial, I would call it, the first level of milestones of 2.19%, which looks more structural and stable.', 'call'],
  ['Arvind Kapil, MD & CEO', 'Not only can I pass this 25 basis point, which we\'ve already passed effective a week back, we also if you see the difference, we have a 2.18% ROA, and there\'s almost a 200 basis point difference between my portfolio yield of 14.08% and my disbursement yield, at the minimum.', 'call'],
  ['Arvind Kapil, MD & CEO', 'Annualized, our aim is that to create a structural operating leverage, and opex to AUM should become one of the important contributors to ROA, if I keep a two-year window.', 'call'],
  ['Shriram Iyer, Chief Credit and Analytics Officer', 'Our Stage 1 slippage ratio improved by 16% quarter-on-quarter, while our Stage 3 slippage ratio delivered a matching 16% quarter-on-quarter improvement.', 'call'],
  ['Arvind Kapil, MD & CEO (on the proposed insurance-commission rules)', 'We all saw the possibility of that fee compression, if I can use that word, if that framework comes alive.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'NII excl. fees (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Fees (bp of avg. AUM)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Opex (bp of avg. AUM)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const h2 = F.patAttrib[0] - q1.pat - act.pat;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-09', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Clean beat: faster growth, lower credit cost, ROA past 2%. FY27E PAT +11%; BUY, target ₹520 unchanged',
  verdict: `A beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (+${r1(v(act.pat, est.pat))}%), on faster AUM growth (+${r1(v(act.aum, q1.aum))}% QoQ vs our ${r1((g - 1) * 100)}%), a higher yield and lower credit cost. We raise FY27E AUM growth to 46% and cut credit cost, partly offset by lower fees and dearer funding: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (unchanged: the gain is mostly in FY27, while the target rests on Sep-28E book); at ₹${r1(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ, already +22.6% over March (guidance ~35-40% CAGR). New products are 28% of disbursements (26% in Q1): gold AUM +29% QoQ (550 branches), consumer durables +48%, education +48%, Prime PL +15%.`,
    `NII incl. fees ₹${n0(act.nii)} cr (+${r1(v(act.nii, q2fy26.nii))}% YoY, +${r1(v(act.nii, q1.nii))}% QoQ), ${r1(Math.abs(v(act.nii, est.nii)))}% ${act.nii >= est.nii ? 'above' : 'below'} our path: portfolio yield rose 45 bp to 14.08% while cost of borrowing rose only 4 bp. Fees were weaker (₹${n0(act.fee)} cr, no assignment gain vs ₹51 cr in Q1).`,
    `Credit cost ₹${n0(act.prov)} cr, flat QoQ on a book 10% larger: ${ann(act, 'prov').toFixed(2)}% of average AUM (Q1 ${ann(q1, 'prov').toFixed(2)}%, our ${ann(est, 'prov').toFixed(2)}%; company 2.19%). GNPA 1.20% (1.37%), Stage 2 0.94%, 6-MoB 30+ of the latest cohort 0.35% (0.67%). ROA 2.18%; PAT +${r1(v(act.pat, q1.pat))}% QoQ.`,
    `What changed: FY27E AUM growth to 46% (from 40%), yield +15-20 bp, credit cost (10-15) bp; fees (10) bp and FY28-29E funding +15 bp on the rate cycle. FY27E PAT ₹${n0(F.patAttrib[0])} cr (${sp(chgPat[0])}) implies H2 ₹${n0(h2)} cr, ~₹${n0(h2 / 2)} cr a quarter vs Q2's ₹${n0(act.pat)} cr. The ₹3,000 cr FY28E raise stays our assumption.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is the cleanest evidence yet for the initiation thesis that Poonawalla can grow fast and lower its credit cost at the same time. All three asset-quality stages improved while the book grew 10% in the quarter, the newest cohorts are performing better than the ones before them (6-MoB 30+ 0.35% from 0.67%), and there was no accelerated write-off flattering the numbers. Yield rose on mix (gold, consumer durables, Prime PL, CV) and on the rate cycle being passed through to new loans.',
    'What keeps us from extrapolating further: about 60-65% of the book is less than a year old (as an analyst pointed out on the call) and 46-47% is unsecured, so credit cost at 2.1-2.2% is not yet tested through a cycle; fees fell without assignment gains and face the proposed cap on insurance commission; opex is still rising as the company adds ~200 gold branches this year and spends on AI and collections; and rising rates add to the cost of the ~70% of borrowings that are not fixed-rate NCDs. Capital will bind sooner at this pace (D/E 4.3x, CAR 18.68%).',
    `Net: FY27E PAT rises ${r1(chgPat[0])}% to ₹${n0(F.patAttrib[0])} cr (ROE ${r1(F.roe[0])}%) and FY28-29E by ${r1(chgPat[1])}-${r1(chgPat[2])}%. FY28E growth is held back by the assumed ₹3,000 cr raise (dilution and lower leverage), so ROE stays in the 12-14% range (${r1(F.roe[0])}/${r1(F.roe[1])}/${r1(F.roe[2])}% for FY27-29E) against a 14% cost of equity: the stock is a BUY on growth and improving returns, not yet on returns themselves. Book per share at Sep-28E moves to ₹${r1(pb.metric)} (from ₹${r1(pb0.metric)}), not enough to move the rounded target.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 15 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 2.8x, bear 1.9x). The quarter raises near-term earnings but does not change the evidence behind the multiple (ROE 12-14% against a 14% cost of equity, growth inside the 32-55% range the multiple's window priced). Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 12-Oct-2026 close of ₹${r1(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. Results came after the 9-Oct close (₹447.3); the stock closed +0.4% on 12-Oct. Post-results broker targets we found range from ₹395 (HDFC Securities, Reduce) to ₹570 (Motilal Oswal, Buy), with JM Financial at ₹550 (upgraded to Buy); ours sits inside that range.`,
    scen: [['Bear', SC.bear.tp, '1.9x: a second credit event in the unseasoned unsecured books, credit cost near 3%, AUM growth cut to +36/22/17%, funding 20 bp dearer; long-run ROE 12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.8x: AUM +49/35/30%, yields +20 bp, opex (15) bp, credit cost ~1.7-1.8%; long-run ROE 18%']],
  },
  risks: [
    'Credit: most of the book is under a year old and ~46% unsecured (instant consumer, Prime PL, business loans, consumer durables); the H1 improvement has not been tested by a downturn. FY25 credit cost was 4.4%.',
    'Rates: the repo hike cycle lifts the cost of the ~70% of borrowings that are bank and short-term funding; management says it can pass it on, but competition in prime PL and LAP limits that.',
    'Fees and regulation: the proposed cap on insurance commission would cut cross-sell income (₹118 cr in Q2, ~0.7% of average AUM).',
    'Capital: at 46% growth leverage rises fast; our ₹3,000 cr FY28E raise is not announced, and its timing and price change EPS and ROE.',
    'Upside: management targets ROA of 3-3.5% in new businesses; credit cost falling below 2% with operating leverage would put FY28E ROE nearer 15% and the bull case in play.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Oct-2026: the 9-Oct-2026 results and investor presentation, the earnings call held on 9-Oct-2026 (the transcript was filed on 14-Oct-2026 and is quoted for the call held on 9-Oct), broker notes of 10-12 Oct-2026 as reported, and the 12-Oct-2026 closing price (Screener.in daily series). The Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric). NII in Change in Estimates excludes fees; the results table\'s NII includes them, as the company reports it.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; fee ${Math.round(est.fee)} vs ${act.fee}; AUM ${Math.round(est.aum)} vs ${act.aum}; H2 PAT ${Math.round(h2)}`);
