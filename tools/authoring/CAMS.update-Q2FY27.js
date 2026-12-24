// CAMS Q2FY27 results update (dated 30-Oct-2026: results filed with BSE/NSE after market on 29-Oct-2026, the earnings
// call held on the morning of 30-Oct-2026). CAMS's year ends in March (results "for the quarter and half year ended
// September 30, 2026"), so Jul-Sep 2026 is Q2FY27. Writes data/raw/CAMS/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target come from data/models/CAMS.json; old ones from history.json (initiation).
// Usage: node src/model.js CAMS && node tools/authoring/CAMS.update-Q2FY27.js && node src/model.js CAMS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CAMS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CAMS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`CAMS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 30-Oct-2026).
const SRC = {
  ppt: { t: 'CAMS Q2FY27 investor presentation, filed with BSE/NSE 29-Oct-2026 (consolidated P&L, revenue mix, AUM, operating metrics)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ae29c181-f576-49a7-ada1-5e1da3832ae0.pdf' },
  call: { t: 'CAMS Q2 and H1 FY27 earnings call, 30-Oct-2026 morning (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f55105f6-561d-4b8a-8ca2-bbe8d1ec3853.pdf' },
  eb: { t: 'Equitybulls, 29-Oct-2026 20:33 IST: "CAMS Q2FY27 consolidated PAT up 14.4% YoY"', url: 'https://www.equitybulls.com/news/378106/cams-q2fy27-consolidated-pat-up-14-4-yoy' },
  ind: { t: 'INDmoney, 30-Oct-2026: "CAMS share falls 5% despite strong Q2 profit"', url: 'https://www.indmoney.com/blog/stocks/cams-share-price-fall-reason' },
  hdfc: { t: 'HDFC AMC Q2FY27 investor presentation, 15-Oct-2026, p.4 (AMFI industry QAAUM and closing AUM)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=eeddc2ea-4793-41df-88fc-b09e41cd0585.pdf' },
  bse: { t: 'BSE equity bhavcopy, 30-Oct-2026 (CAMS close ₹655.00, previous close ₹695.30)', url: 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261030_F_0000.CSV' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue from operations less employee and other expenses) and NSE price series (close ₹653.60 on 30-Oct-2026)', url: 'https://www.screener.in/company/CAMS/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr; deck p.25-26), model basis: profit to owners, EBITDA before other income.
// GAM's implied Q2 estimate = the initiation's stated path (assumptions.revenueBuild._why, _marginWhy, _treasuryWhy, _depWhy):
// QAAUM ~₹59 tn (Q1 55.9, "then ~59, ~61, ~62"); asset-based yield 2.09 bps (Q1 2.10 gliding to the FY27E average of 2.08);
// non-asset MF revenue = (FY27E ₹180 cr - Q1 ₹43.5 cr) / 3; non-MF +20% YoY; costs = (FY27E ₹898 cr - Q1 ₹212.3 cr) / 3;
// other income ~₹13 cr treasury + ₹0.25 cr; depreciation (₹105 cr - Q1 ₹24.5 cr) / 3; lease interest (₹6.5 cr - Q1 ₹1.5 cr) / 3;
// tax 25.5%; no minorities or JV line.
const est = { aum: 59.0, yld: 2.09 };
est.asset = est.aum * est.yld * 10 / 4; est.nonAsset = (180 - 43.49) / 3; est.nonMf = (65.91 / 1.217) * 1.2;
est.rev = est.asset + est.nonAsset + est.nonMf; est.ebitda = est.rev - (init.estimates.sales[0] - init.estimates.ebitda[0] - 212.29) / 3;
est.oi = 13.25; est.pbt = est.ebitda + est.oi - (105 - 24.55) / 3 - (6.5 - 1.48) / 3; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { aum: 58.4, asset: 303.36, rev: 414.47, ebitda: 414.47 - 133.19 - 90.92, oi: 13.69, pbt: 174.26, pat: 131.49, eps: 5.30 };
const q1 = { aum: 55.9, asset: 595.91 - 303.36, rev: 395.03, ebitda: 395.03 - 123.66 - 88.63, oi: 16.58, pbt: 173.05, pat: 128.02, eps: 5.16 };
const q2fy26 = { aum: 58.4 / 1.121, asset: 303.36 / 1.097, rev: 376.74, ebitda: 376.74 - 124.79 - 84.34, oi: 12.20, pbt: 153.37, pat: 114.94, eps: 4.65 };
const mg = o => o.ebitda / o.rev * 100, yl = o => o.asset * 4 / (o.aum * 10);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'CAMS MF QAAUM (₹ tn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n1' },
    { k: 'MF asset-based revenue (₹ cr)', a: act.asset, e: est.asset, c: null, y: q2fy26.asset, q: q1.asset, f: 'n0' },
    { k: 'Asset-based yield (bps, annualised)', a: yl(act), e: est.yld, c: null, y: yl(q2fy26), q: yl(q1), f: 'n2' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: QAAUM ~₹59 tn, asset-based yield 2.09 bps, non-MF revenue +20% YoY, costs ~₹229 cr, other income ~₹13 cr, 25.5% tax (revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr). No published consensus could be verified by the update date. EBITDA on Screener's basis (revenue less employee and other expenses, ₹190.4 cr); the company's operating EBITDA is ₹190.9 cr. PBT after the ₹0.26 cr share of the MF Central JV loss. Q2 tax 25.0% includes a ₹1.08 cr prior-year credit. Yield = asset-based revenue ÷ QAAUM, annualised (GAM calc.).`,
  src: [SRC.ppt, SRC.scr, SRC.eb],
};

const ops = {
  verticalsHead: 'Revenue by business', geosHead: 'Mutual-fund assets and flows', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Revenue from operations (₹414 cr)', 4.9, 10.0], ['MF asset-based (₹303 cr)', 3.7, 9.7], ['MF non-asset-based (₹45 cr)', 3.9, -2.0], ['Non-MF businesses (₹66 cr)', 11.7, 21.7], ['CAMSPay (payments)', 13.1, 52.2], ['CAMS KRA', 51, 2], ['CAMS Alternatives', null, 22], ['CAMS Finserv (account aggregator)', null, 19]],
  geos: [['CAMS QAAUM (₹58.4 tn)', 4.5, 12.1], ['CAMS equity QAAUM (₹33.2 tn)', 5.7, 15.5], ['Industry QAAUM (₹87.2 tn)', 4.9, 13.1], ['Industry equity QAAUM (₹50.1 tn)', 6.5, 15.2], ['Industry closing AUM, 30-Sep (₹82.6 tn)', 0.5, 9.3], ['CAMS SIP collections (₹61,369 cr)', null, 16.5]],
  kpis: [
    ['MF AUM market share (%)', '67', 'n.a.', 'Excludes fund of funds; ~70% of industry equity net sales over 12 months'],
    ['Asset-based yield (bps, GAM calc.)', yl(act).toFixed(3), yl(q1).toFixed(3), 'CFO: QoQ fall under 1%, ~3% YoY; "no big pricing corrections"'],
    ['Non-MF share of revenue (%)', '15.9', '14.9', 'CAMSPay 6.1% of revenue (Q1 5.7%); KRA 2.7% (1.9%)'],
    ['Non-MF EBITDA margin (%)', '18-19', 'below 15', 'CFO on the call; 25% plus targeted in three years'],
    ['Employee cost (₹ cr)', '133.2', '123.7', 'Includes the July pay rise (₹8.5 cr); CEO: Q2 is the run-rate'],
    ['Re-architecture cost in opex (₹ cr a quarter)', '~5', 'n.a.', 'Rises to ~8-10 in Q3-Q4; net of savings ~₹1.5-2 cr a quarter (CFO)'],
    ['Depreciation (₹ cr)', '28.1', '24.5', 'Storage servers and new modules; CFO: "keep this as the base"'],
    ['Headcount', '~8,200', '~8,450', 'April figure; ~250 fewer by not back-filling (call)'],
    ['Live SIP accounts (crore)', '6.96', 'n.a.', '+12.9% YoY; unique investors 4.98 crore (+15.1%)'],
    ['Cash and treasury (₹ cr)', '875', '971', 'After ~₹160 cr of dividends paid in Q2; interim dividend ₹3.25 a share'],
  ],
  src: [SRC.ppt, SRC.call, SRC.hdfc],
};

const quotes = [
  ['Anuj Kumar, MD & CEO', 'This time, the asset growth was just north of 12% ... However, producing this quality of results, both in the revenue and the EBITDA side, I think is fairly credible.', 'call'],
  ['Ram Charan, CFO', 'No big pricing corrections have happened ... there is no big price correction that\'s happened nor do we expect something large to happen in the next few quarters.', 'call'],
  ['Ram Charan, CFO', 'In terms of the larger customers, we will see next year, there is obviously a renewal that is going to happen with a couple of these large customers.', 'call'],
  ['Anuj Kumar, MD & CEO', 'So think more of 30%, early 30% than 50%.', 'call'],
  ['Ram Charan, CFO', 'Going forward, this INR 5 crores will become probably INR 8 crores and then INR 10 crores as we go for Q3 and Q4.', 'call'],
  ['Ram Charan, CFO', 'The overall margin for non-mutual fund is much ahead of what we had projected, because it\'s more than 18%.', 'call'],
  ['Anuj Kumar, MD & CEO', 'We\'ve always said that in normal years, we expect margins to expand by 100 to 200 bps. That trajectory should continue.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = require(path.join(RD, 'assumptions.json')), RB = AS.revenueBuild;
const yg = (y, base) => y.map((v, i) => r1((v / (i ? y[i - 1] : base) - 1) * 100));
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
    ['CAMS MF AAUM growth (%)', [12.9, 14, 14], RB.aaumGrowthPct],
    ['Asset-based yield, YoY change (%)', yg([2.08, 2.025, 1.97], 2.116), yg(RB.yieldBps, 2.116)],
    ['Non-MF revenue growth (%)', [20, 19, 18], RB.nonMfGrowthPct],
    ['Depreciation (₹ cr)', [105, 122, 137], F.dep],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => Math.round(pc(ne[i], oe[i])), px = M.price.last;
// A FY26-style price reset (asset-based yield -10%, as in FY26: 2.36 to 2.12 bps) on FY28E asset-based revenue, after 25% tax, as % of FY28E PAT.
const aaum28 = RB.baseFy26.aaumTn * (1 + RB.aaumGrowthPct[0] / 100) * (1 + RB.aaumGrowthPct[1] / 100);
const reset = Math.round(aaum28 * RB.yieldBps[1] * 10 * 0.1 * (1 - 0.25) / F.pat[1] * 100);
const out = {
  symbol: 'CAMS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Profit in line, but September's AUM fall resets the second half: EPS cut ~6%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `In line on profit (PAT ₹131 cr, +${r1(pc(act.pat, est.pat))}% vs our path) with a better margin and slightly lower AUM. We cut FY27-29E EPS by ${-chg(0)}% / ${-chg(1)}% / ${-chg(2)}% and the target by ${Math.round(-pc(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+10.0% YoY, +4.9% QoQ), ${r1(-pc(act.rev, est.rev))}% below our path: QAAUM ₹58.4 tn (+4.5% QoQ) vs our ~₹59 tn, asset-based yield ${yl(act).toFixed(2)} bps (our 2.09). Non-MF revenue +21.7% YoY to ₹66 cr (15.9% of revenue), led by CAMSPay (+52%) and a KRA rebound (+51% QoQ).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%; +${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY) after the July pay rise and ~₹5 cr of re-architecture opex; costs rose only ~7% YoY. PAT to owners ₹${act.pat} cr (+14.4% YoY), in line with our ₹${n0(est.pat)} cr. No consensus could be verified by the update date.`,
    'The stock fell 5.8% on 30-Oct (BSE ₹695.30 to ₹655.00): AUM grew faster than revenue (12.1% vs 10.0%), PAT rose only 2.7% QoQ, and management confirmed renewals with a couple of large fund houses next year.',
    `What changed: September's market fall left industry AUM 5.3% below the quarter's average at 30-Sep, so H2 starts lower. FY27E AAUM growth goes to 9% (was 12.9%), margins drop ~90-120 bp a year as costs are largely fixed, depreciation rises; the 39.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that CAMS can grow profit faster than AUM without a bull market: with average AUM up 12% YoY, revenue grew 10%, EBITDA 13.5% and PAT 14.4%. Price held: the yield fell under 1% QoQ and the CFO said no large discounts were given; the ~3% YoY fall is telescopic slabs and mix (debt replaced by passives at ~0.5 bps). Non-MF is now ~16% of revenue at an 18-19% margin, up from under 15% a quarter ago.',
    `What changed is the starting point for H2. Industry closing AUM at 30-Sep (₹82.6 tn) was 5.3% below the Q2 average (₹87.2 tn), so CAMS probably ended the quarter near ₹55 tn against a ₹58.4 tn average. We now assume Q3/Q4 QAAUM of ~₹57.0 / 58.5 tn (was ~61 / 62): FY27E AAUM ₹57.45 tn (+9.0%) and revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; H2 only ~5% YoY). Costs are largely fixed and on plan (+7% YoY; re-architecture opex rises to ₹8-10 cr a quarter, ~₹2 cr net of savings), so the lower revenue takes FY27E margin to ${r1(F.ebitdaMargin[0])}% (was 46.5%); we keep ~1 point of expansion a year after that. Our FY27E implies H2 PAT a little below H1's: cautious, and AUM-driven.`,
    `Net: EPS ${chg(0)}% / ${chg(1)}% / ${chg(2)}% for FY27-29E. The risk we flagged at initiation is still the one that matters: price resets when large contracts renew. Management confirmed a couple of large-customer renewals next year (FY28), said "our stance will prevail" and does not expect a repeat of FY26's resets. We keep the FY28-29E yield decline at ~2.7% a year; a FY26-style reset (yield −10%) would cut FY28E EPS by ~${reset}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus cash and treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (39.5x P/E on Sep-28E EPS: CAMS's own forward-P/E median since Apr-2021 times the five-year move of the widened peer set, derived at initiation); one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${px.toFixed(2)} (NSE). The stock trades at ${r1(px / pe.metric)}x Sep-28E EPS, below its own median of 33.3x. We stay above the brokers we tracked at initiation (₹850-940 on 32-36x FY28E); no post-results targets dated by 30-Oct-2026 were found. DCF (₹${n0(dcf.value)}) remains well below the target. The de-rating flag stands: on the lower multiples shown at initiation (~30x last 12 months, 30.5x capital-market set) the value is ₹${n0(pe.metric * 29.95)}-${n0(pe.metric * 30.5)}, only +${Math.round(pc(pe.metric * 29.95, px))}-${Math.round(pc(pe.metric * 30.5, px))}%.`,
    scen: [['Bear', SC.bear.tp, '37x on lower earnings: market fall, price resets at FY28 renewals, KFin wins mandates'], ['Base', V.tp, '39.5x Sep-28E'], ['Bull', SC.bull.tp, '50.5x: markets and SIP flows compound, share held, non-MF +25%']],
  },
  risks: [
    `Price resets at the large-AMC renewals due in FY28: a FY26-style 10% yield cut would take ~${reset}% off FY28E EPS.`,
    'Markets: a further fall cuts AUM and revenue at once; H2 already starts ~5% below Q2\'s average AUM.',
    'Competition: KFin wins new or switching AMCs (CAMS services 32 of 64 licensed AMCs).',
    'Re-architecture: costs run ahead of savings, or retiring the legacy platform (planned Mar/Apr-2027) slips.',
    'Regulation: SEBI expense-ratio cuts passed on to RTA fees; KRA rate revisions (~25% this year); long-run in-sourcing by large AMCs.',
  ],
  estimates,
  keyFinNote: 'EPS on profit to owners and the FY26 weighted share count (24.75 crore; 24.84 crore outstanding at 30-Sep-2026 after ESOP allotments; ₹2 face value after the 1:5 split of 5-Dec-2025).',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and investor presentation, the earnings call held on the morning of 30-Oct, results-day news, HDFC AMC\'s 15-Oct-2026 deck for AMFI industry AUM, and the 30-Oct closing price (Screener.in NSE series; BSE bhavcopy). No pre-results consensus or post-results broker note dated by 30-Oct-2026 was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CAMS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} vs ${act.rev}; est EBITDA ${r1(est.ebitda)} vs ${r1(act.ebitda)}; est PAT ${r1(est.pat)} vs ${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; reset ${reset}%`);
