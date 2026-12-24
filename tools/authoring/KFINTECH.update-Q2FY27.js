// KFin Technologies Q2FY27 results update (dated 27-Oct-2026: results approved and filed with BSE/NSE on the evening of
// 26-Oct-2026, the earnings call held on the morning of 27-Oct-2026). KFin's year ends in March (AR FY26 = year ended
// 31-Mar-2026; results "for the quarter and half year ended September 30, 2026"), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/KFINTECH/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/KFINTECH.json; old ones from history.json (initiation). The engine's price for 27-Oct is Screener's weekly
// point (23-Oct, ₹799), so the actual NSE close (₹869.65) is set here and the upside and rating use it.
// Usage: node src/model.js KFINTECH && node tools/authoring/KFINTECH.update-Q2FY27.js && node src/model.js KFINTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KFINTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KFINTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`KFINTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;
const PX = 869.65, PXDATE = DATE; // NSE close 27-Oct-2026 (bhavcopy; Screener daily series agrees)
const UP = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  pr: { t: 'KFin Technologies Q2FY27 press release, investor presentation and fact sheet, filed with BSE/NSE 26-Oct-2026 (with the board-approved consolidated results, segment table and balance sheet)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4d766a2e-e508-429e-9b63-cfe86c32c866.pdf' },
  call: { t: 'KFin Technologies Q2 FY27 earnings call, 27-Oct-2026 morning, hosted by IIFL Capital (transcript later filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c4d03bf1-11d1-4073-98e0-33eff7d6300d.pdf' },
  eb: { t: 'Equitybulls, 26-Oct-2026 23:46 IST: "KFin Technologies Ltd - Strong Performance Driven by Broad-Based Revenue Growth and Margin Expansion"', url: 'https://www.equitybulls.com/news/377759' },
  emkay: { t: 'Emkay Global, BFSI-Capital Markets Q2FY27 preview, 9-Oct-2026, Exhibit 3 (KFINTECH 2QFY27E; BUY, TP ₹1,100), via Investment Guru India (11-Oct-2026)', url: 'https://investmentguruindia.com/newsdetail/bfsi---capital-markets-steady-aum-growth-mtm-hits-profitability-by-emkay-global-financial-services831950' },
  hdfc: { t: 'HDFC AMC Q2FY27 investor presentation, 15-Oct-2026, p.5 (AMFI industry QAAUM ₹87.2 tn; closing AUM ₹82.6 tn at 30-Sep-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=eeddc2ea-4793-41df-88fc-b09e41cd0585.pdf' },
  nse: { t: 'NSE equity bhavcopy, 27-Oct-2026 (KFINTECH close ₹869.65, previous close ₹829.00, volume 38.5 lakh shares); Screener.in daily price series', url: 'https://www.screener.in/company/KFINTECH/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr; results statement and deck pp.21-22). EBITDA = revenue less employee and other expenses
// (company and Screener basis). GAM's implied Q2 estimate = the initiation's stated path (assumptions.revenueBuild._why,
// _marginWhy, _otherIncomeWhy, _depWhy): MF AAUM Q1 then +3% a quarter, yield for Q2-Q4 so that FY27E MF revenue is ₹891.1 cr
// (3.11 bps); issuer FY27E ₹167.8 cr less Q1, on last year's Q2 share of Q2-Q4 (41.69 / 123.44); international and other Q1 +4%;
// other operating revenue (₹28.5 cr less Q1) / 3; EBITDA margin for Q2-Q4 = (FY27E EBITDA less Q1) / (FY27E revenue less Q1);
// other income ~₹9 cr; depreciation (₹111 cr less Q1 ₹27.3 cr) / 3; lease interest (₹6 cr less Q1 ₹1.37 cr) / 3; tax 27%.
const est = { aum: 27306.2 * 1.03 };
est.yld = (891.1 - 215.20) / ((27306.2 * (1.03 + 1.03 ** 2 + 1.03 ** 3)) * 0.0025);
est.dmf = est.aum * est.yld * 0.0025; est.iss = (167.8 - 31.93) * 41.69 / (41.69 + 81.75); est.intl = 103.08 * 1.04; est.ope = (28.5 - 6.33) / 3;
est.rev = est.dmf + est.iss + est.intl + est.ope;
est.ebitda = est.rev * (init.estimates.ebitda[0] - 121.98) / (init.estimates.sales[0] - 356.54);
est.oi = 9; est.pbt = est.ebitda + est.oi - (111 - 27.31) / 3 - (6 - 1.37) / 3; est.pat = est.pbt * (1 - 0.27);
const DSH = 100.342 / 5.78; // diluted shares (crore) implied by reported Q2 PAT and diluted EPS
est.eps = est.pat / DSH;
const yl = o => o.dmf * 4 / (o.aum * 0.01);
const act = { aum: 28840.8, dmf: 232.47, iss: 50.89, intl: 110.81, rev: 401.80, ebitda: 161.03, oi: 8.20, pbt: 138.98, pat: 100.34, eps: 5.78 };
const q1 = { aum: 27306.2, dmf: 215.20, iss: 31.93, intl: 103.08, rev: 356.54, ebitda: 121.98, oi: 10.36, pbt: 103.41, pat: 75.21, eps: 4.34 };
const q2fy26 = { aum: 25048.5, dmf: 216.42, iss: 41.69, intl: 42.97, rev: 309.23, ebitda: 135.71, oi: 10.77, pbt: 126.94, pat: 93.31, eps: 5.38 };
const cons = { rev: 392.5, ebitda: 152.7, pat: 96.6 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF AAUM serviced (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'MF yield (bps, annualised)', a: yl(act), e: est.yld, c: null, y: yl(q2fy26), q: yl(q1), f: 'n2' },
    { k: 'Domestic MF revenue (₹ cr)', a: act.dmf, e: est.dmf, c: null, y: q2fy26.dmf, q: q1.dmf, f: 'n0' },
    { k: 'Issuer solutions (₹ cr)', a: act.iss, e: est.iss, c: null, y: q2fy26.iss, q: q1.iss, f: 'n0' },
    { k: 'International & other (₹ cr)', a: act.intl, e: est.intl, c: null, y: q2fy26.intl, q: q1.intl, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 38.9, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: MF AAUM +3% QoQ, yield ${est.yld.toFixed(2)} bps, issuer revenue on last year's seasonality, international +4% QoQ, EBITDA margin ${r1(mg(est))}% (FY27E 38.0% less Q1), other income ~₹9 cr, 27% tax. Consensus = Emkay's preview (9-Oct-2026), the only pre-results estimate found. Q2FY26 had no Ascent (consolidated from 13-Oct-2025): ex-Ascent, revenue +10.9% and EBITDA +15.6% YoY. PBT after a ₹0.26 cr share of the MF Central JV loss; Q2 tax 27.8%. Yield = MF revenue ÷ AAUM, annualised (GAM calc.). EPS est. on the diluted share count (17.36 crore).`,
  src: [SRC.pr, SRC.emkay, SRC.eb],
};

const g = (a, b) => r1(pc(a, b));
const ops = {
  verticalsHead: 'Revenue by business line', geosHead: 'Volumes, assets and clients', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Revenue from operations (₹402 cr)', g(401.80, 356.54), g(401.80, 309.23)], ['Domestic MF investor solutions (₹232 cr)', g(232.47, 215.20), g(232.47, 216.42)],
    ['Issuer solutions (₹51 cr)', g(50.89, 31.93), g(50.89, 41.69)], ['International & other (₹111 cr)', g(110.81, 103.08), g(110.81, 42.97)],
    ['International & other ex-Ascent (₹52 cr)', g(51.93, 46.96), g(51.93, 42.97)], ['Alternatives, wealth & PMS (₹23 cr)', g(22.61, 20.17), g(22.61, 19.76)],
    ['NPS (₹4 cr)', g(4.05, 5.38), g(4.05, 3.22)], ['Other operating revenue (₹8 cr)', g(7.63, 6.33), g(7.63, 8.16)]],
  geos: [['KFin MF AAUM (₹28.8 tn)', g(28840.8, 27306.2), g(28840.8, 25048.5)], ['KFin equity AAUM (₹16.7 tn)', g(16732.5, 15512.2), g(16732.5, 14642.7)],
    ['Industry MF AAUM (₹87.2 tn)', 4.9, 13.1], ['SIP inflows (₹354 bn)', g(353.8, 341.7), g(353.8, 330.9)], ['MF transactions (177 mn)', g(177.0, 159.1), g(177.0, 144.7)],
    ['Issuer folios (182 mn)', g(181.8, 174.8), g(181.8, 163.6)], ['NPS subscribers (2.53 mn)', g(2525108, 2328318), g(2525108, 1788654)], ['Ascent AAUM (US$38.0 bn)', g(38.0, 36.3), g(38.0, 27.5)]],
  kpis: [
    ['MF AAUM market share (%)', '33.1', '32.8', 'Equity 32.8% (32.4%); SIP book 32.5%; share of SIP inflows ~37% (CEO)'],
    ['MF yield (bps, GAM calc.)', yl(act).toFixed(2), yl(q1).toFixed(2), 'Pricing held; AMC and asset mix helped (CEO)'],
    ['EBITDA margin ex-Ascent (%)', '45.8', '39.4', 'Group 40.1% (34.2%); Ascent ~8% (7-7.5%), -10% to -12% a year ago'],
    ['Non-domestic-MF share of revenue (%)', '42.1', '39.6', 'Value-added services 7.5% of revenue (5.4%)'],
    ['Main-board IPO share by issue size (%)', '49.7', '79.2', '31 IPOs handled (8); NSE-500 share 50.2% of market cap'],
    ['International clients', '515', '511', 'Ascent 394 (394), SEA 121 (117); 18 in transition; pipeline ~US$47 mn'],
    ['Effective tax rate (%)', '27.8', '27.3', 'No deferred-tax credit on new loss-making entities (CFO)'],
    ['Cash and equivalents (₹ cr)', '551', '687', 'After the ₹12 FY26 dividend (~₹207 cr) paid in Q2'],
    ['Other non-current financial liabilities (₹ cr)', '676', '631 (Mar)', 'Mostly the earn-out for Ascent\'s other 49%'],
  ],
  src: [SRC.pr, SRC.call, SRC.hdfc],
};

const quotes = [
  ['Sreekanth Nadella, MD & CEO', 'I believe that yields will remain largely consistent.', 'call'],
  ['Sreekanth Nadella, MD & CEO', 'On the issuer solutions, I think, we are looking at a 20% total year-on-year growth.', 'call'],
  ['Vivek Mathur, CFO', 'Sequentially, expenses have gone up only by 3% quarter-on-quarter, while the revenue quarter-on-quarter went up by about 13%.', 'call'],
  ['Sreekanth Nadella, MD & CEO', 'We are working towards basically having a full year average of 40% and not just the running quarter.', 'call'],
  ['Sreekanth Nadella, MD & CEO', 'As per our base case, we will touch double digits, and we are looking at about 20% plus thereabouts into the next fiscal year.', 'call'],
  ['Vivek Mathur, CFO', 'This year for FY \'27, there will be an impact of about Rs. 7 crores. Next full year it will be about Rs. 18 crores.', 'call'],
  ['Sreekanth Nadella, MD & CEO', 'I am still confident that we do not have to change any of the estimates at this point in time, unless there is a continual protracted downturn from here on as well.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), RB = AS.revenueBuild;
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
    ['MF AAUM growth (%)', [12.8, 14, 14], RB.dmf.aaumBn.map((v, i) => r1(pc(v, i ? RB.dmf.aaumBn[i - 1] : 25323)))],
    ['MF yield, YoY change (%)', [-7.4, -2.9, -3.0], RB.dmf.yieldBps.map((v, i) => r1(pc(v, i ? RB.dmf.yieldBps[i - 1] : 3.37)))], // FY26 3.37 bps
    ['Issuer solutions growth (%)', [9, 14, 14], RB.issuer.growth],
    ['International & other growth (%)', [63.6, 25, 22], RB.intl.growth],
    ['Finance cost incl. new office (₹ cr)', [6, 6, 6], F.interest],
    ['Tax rate (%)', [27, 26.5, 26.5], AS.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => r1(pc(ne[i], oe[i])), sg = v => (v >= 0 ? '+' : '') + v;
// A 5% cut in the MF yield (a deep renewal price cut) on FY28E domestic MF revenue, after FY28E tax, as % of FY28E PAT.
const cut = Math.round(RB.dmf.revenue[1] * 0.05 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100);
const own = Math.round(pe.metric * 37.5 / 5) * 5;
const out = {
  symbol: 'KFINTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: PX, priceDate: PXDATE,
  rating: UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin back to 40% as costs held flat and the MF yield firmed: EPS up 0-4%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `A beat: revenue ${r1(pc(act.rev, est.rev))}% and PAT ${r1(pc(act.pat, est.pat))}% above our path, and above Emkay's preview. We raise FY27-29E EPS by ${chg(0)}% / ${chg(1)}% / ${chg(2)}% and the target by ${r1(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the stock offers ${Math.round(UP)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+29.9% YoY, +12.7% QoQ; +10.9% YoY without Ascent), ${r1(pc(act.rev, est.rev))}% above our path and ${r1(pc(act.rev, cons.rev))}% above Emkay. Domestic MF ₹232 cr (+7.4% YoY) as AAUM grew 15.1% (industry 13.1%) and the yield rose ~2% QoQ to ${yl(act).toFixed(2)} bps; issuer solutions ₹51 cr (+22% YoY) on AGM-season corporate actions and new clients; international and other ₹111 cr (+7.5% QoQ).`,
    `EBITDA ₹${r1(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%, Emkay 38.9%; ex-Ascent 45.8%): operating costs rose only 2.6% QoQ. PAT ₹${r1(act.pat)} cr (+7.5% YoY, +33% QoQ), against our ₹${r1(est.pat)} cr and Emkay's ₹96.6 cr. PAT grew less than EBITDA (+18.7%) because depreciation and amortisation rose 54% (Ascent), other income fell to ₹8.2 cr and tax was 27.8%.`,
    'Guidance held on the call: FY27 revenue +18-20%, a 40% EBITDA margin as the full-year average (H2 needs ~42.5%), issuer solutions ~+20%, Ascent at double-digit margins within a couple of quarters and ~20% in FY28. The stock rose 4.9% on 27-Oct to ₹869.65 (NSE) on about four times its usual volume.',
    `What changed: the large-AMC price cut we had pencilled in for FY27 has not come (FY27E yield ${RB.dmf.yieldBps[0].toFixed(2)} bps, was 3.12) and issuer grows 15% (was 9%); against that, a lower AUM path after the September and October market falls, the new Hyderabad office (₹7 cr in FY27, ₹18 cr in FY28) and a higher tax rate. The 40.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that the domestic MF registry is the engine but its fee yield falls every year, while Ascent dilutes group margins until it scales, making FY27 a transition year (we modelled a 38% margin against the 40% guided). Q2 was better on both counts: the yield rose instead of falling (management says pricing was settled with clients and mix helped), and costs barely moved, so the ex-Ascent margin reached 45.8%. Ascent itself is still at ~8%, and its client count did not grow in the quarter (Middle East slower; 80-90 contracted funds not yet launched).',
    `Our numbers. Domestic MF: the industry ended September 5.3% below the quarter's average AUM and markets fell again in October, so we take Q3 AAUM ~2.4% below Q2 and Q4 +2.6% (the same path as our CAMS update); FY27E AAUM grows ${r1(pc(RB.dmf.aaumBn[0], 25323))}% (was 12.8%), with the yield at ~3.2 bps. FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr), within the company's 18-20%. EBITDA margin ${F.ebitdaMargin[0].toFixed(1)}% (was 38.0%): H2 at ~40.6%, near Q2's level, not the ~42.5% the 40% guide needs, because AUM-linked revenue is lower while costs are largely fixed and cloud costs are rising. FY28-29E margins ${F.ebitdaMargin[1].toFixed(1)}% / ${F.ebitdaMargin[2].toFixed(1)}% (+50 bp each) as Ascent moves towards the mid-teens.`,
    `Net: EPS ${sg(chg(0))}% / ${sg(chg(1))}% / ${sg(chg(2))}% for FY27-29E. FY28E barely moves because the new office (₹18 cr a year, carried in our finance-cost line) and a 27% tax rate absorb the higher margin. The risks we flagged at initiation remain: markets drive ~58% of revenue, and a deep price cut at a large-AMC renewal (a 5% lower yield) would take ~${cut}% off FY28E EPS. The earn-out for Ascent's other 49% (other non-current financial liabilities ₹676 cr at 30-Sep, ₹631 cr in March) grows as Ascent does well.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, net cash after the Ascent liability`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (40.5x P/E on Sep-28E EPS: KFin's own forward-P/E median since 1-Apr-2023, 37.7x, times the widened peer set's move of +7.3%, derived at initiation); four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 27-Oct-2026 close of ₹${PX.toFixed(2)} (NSE). The stock trades at ${(PX / pe.metric).toFixed(1)}x Sep-28E EPS, below its own median. The de-rating flag from initiation stands (own P/E down ~19% while peers rose): at the own median with no peer move (37.5x) the value is ₹${n0(own)}, still BUY (+${Math.round(pc(own, PX))}%). Emkay's preview (9-Oct) had BUY ₹1,100; no post-results broker target dated by 27-Oct-2026 was found. DCF (₹${n0(dcf.value)}) remains below the price.`,
    scen: [['Bear', SC.bear.tp, '33.5x on lower earnings: market fall, deep price cut at a large-AMC renewal, Ascent stuck near 8%'], ['Base', V.tp, '40.5x Sep-28E'], ['Bull', SC.bull.tp, '55x: markets and SIP flows lift AUM, yield holds, IPO pipeline lands, Ascent to ~20%']],
  },
  risks: [
    'Markets: about 58% of revenue is linked to MF assets, which move with equity markets; H2 starts below Q2\'s average AUM.',
    `Price: yield cuts at large-AMC renewals or from SEBI expense-ratio changes; a 5% cut would take ~${cut}% off FY28E EPS.`,
    'Ascent: the Middle East (~25% of its revenue) stays slow, launches of contracted funds slip, the margin stays near 8%; the earn-out for the other 49% rises if it does well.',
    'Issuer solutions: weak markets delay IPOs and corporate actions; Q2\'s AGM-season revenue does not repeat in H2.',
    'Costs and tax: cloud and compute inflation, the new office and platform rebuilds outrun productivity; the tax rate stays near 28% until the GIFT City move.',
  ],
  estimates,
  keyFinNote: 'EPS on the FY26 share count (17.27 crore; 17.29 crore outstanding at 30-Sep-2026 after ESOP allotments, ₹10 face value). FY27-29E finance cost includes the new Hyderabad office lease (₹7 / 18 / 16.7 cr).',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, press release, investor presentation and fact sheet, the earnings call held on the morning of 27-Oct (quoted from the transcript the company filed afterwards), results-day news, Emkay\'s Q2FY27 preview (9-Oct-2026), HDFC AMC\'s 15-Oct-2026 deck for industry AUM, and the 27-Oct closing price (NSE bhavcopy; Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KFINTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} vs ${act.rev}; EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) vs ${act.ebitda} (${r1(mg(act))}%); PAT ${r1(est.pat)} vs ${act.pat}; EPS est ${est.eps.toFixed(2)}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; cut ${cut}%; own ${own}`);
