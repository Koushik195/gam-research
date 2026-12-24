// Aptus Value Housing Finance Q2FY27 results update, dated 5-Nov-2026. The board approved the Q2/H1 FY27 results and a ₹2
// interim dividend on Wednesday 4-Nov-2026; the investor presentation was filed that day and the earnings call held that
// evening (results-day coverage from 19:16 IST). Thursday 5-Nov-2026 is the next trading day: close ₹179.93 (NSE bhavcopy
// ClsPric; 4-Nov ₹206.28). The engine's price for 5-Nov is the weekly 30-Oct point (₹191.28) because no exchange-close file
// for 5-Nov holds APTUS, so price and upside here use CLOSE.
// Writes data/raw/APTUS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/APTUS.json; the old (initiation) figures from the frozen initiation model public/frozen/APTUS.json and
// history.json. Usage: node src/model.js APTUS && node tools/authoring/APTUS.update-Q2FY27.js && node src/model.js APTUS
// tools/authoring/APTUS.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'APTUS';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error(`public/frozen/${SYM}.json is not the 30-Sep-2026 initiation model`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 179.93, PREV_CLOSE = 206.28; // 5-Nov and 4-Nov-2026 closes, NSE bhavcopy (ClsPric)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`; // prose: signed, true minus
const rel = v => `${Math.abs(r1(v)).toFixed(1)}% ${v < 0 ? 'below' : 'above'}`;
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  deck: { t: 'Aptus Value Housing Finance, Investor Presentation Q2/H1 FY27, filed with BSE/NSE 4-Nov-2026: snapshots p3-5, historical performance p11, AUM split p14, highlights p25, yield and spread p26, opex p27, asset quality p28, ECL stages p29, P&L p31-33, balance sheet p34, funding p36, liquidity and CRAR p38', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=772190e2-913a-423a-8c1c-5d4bb25f1862.pdf' },
  call: { t: 'Aptus Value Housing Finance Q2/H1 FY27 earnings call, 4-Nov-2026, evening (transcript filed with the exchanges later)', url: 'https://aptusindia.s3.us-east-1.amazonaws.com/Aptus+Value+Housing+Finance+India+Limited+Q2+H1+FY27+Concall+Transcript.pdf' },
  q1: { t: 'Aptus Value Housing Finance Q1FY27 investor presentation (31-Jul-2026) and earnings call (1-Aug-2026): Q1 interest income, opex, credit cost by entity, collection efficiency, liquidity', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bae8d6d8-dbcc-442e-ac22-0d5cf35c1cbe.pdf' },
  news: { t: 'Equitybulls, "Aptus Value Housing Finance reports 20% AUM growth and 18% PAT growth in Q2 FY27", 4-Nov-2026 19:16 IST (results-day coverage)', url: 'https://www.equitybulls.com/news/378529/aptus-value-housing-finance-reports-20-aum-growth-and-18-pat-growth-in-q2-fy27' },
  nse: { t: 'NSE equity bhavcopy (closing prices), 30-Sep, 4-Nov and 5-Nov-2026: Aptus ₹232.53 / ₹206.28 / ₹179.93 and housing-finance peers', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261105_F_0000.csv.zip' },
  scr: { t: 'Screener.in (consolidated quarterly results: revenue from operations and other income)', url: 'https://www.screener.in/company/APTUS/consolidated/' },
};

// Quarter lines in ₹ cr on the company's consolidated P&L (deck p31; Q1 = H1 less Q2, opex and credit cost from the Q1 call).
// nonii = assignment gain + fees and other income (incl. other income) = net income margin + interest expense − interest
// income; nim = the company's 'net income margin' (total income less interest expense). PBT and PAT as reported.
const mk = o => { o.nonii = o.nim + o.int - o.ii; o.ppop = o.nim - o.opex; return o; };
const q2fy26 = mk({ aum: 11767, open: 11267, disb: 963, ii: 473, int: 165, nim: 389, opex: 76, prov: 18, pbt: 294, pat: 226.55, eps: 4.53, gnpa: 1.55, nnpa: 1.17, dpd30: 6.34 });
const q1 = mk({ aum: 13648, open: 13107, disb: 1053, ii: 529, int: 170, nim: 440.5, opex: 90.4, prov: 21.5, pbt: 329, pat: 261, eps: 5.21, gnpa: 1.70, nnpa: 1.29, dpd30: 6.87 });
const act = mk({ aum: 14177, open: 13648, disb: 1153, ii: 551, int: 172, nim: 463, opex: 99, prov: 24, pbt: 340, pat: 267.38, eps: 5.34, gnpa: 1.68, nnpa: 1.27, dpd30: 7.08 });
for (const o of [q2fy26, q1, act]) o.avg = (o.open + o.aum) / 2;

// GAM's implied Q2 estimate (initiation, frozen model). FY27E AUM +22% (₹15,991 cr): AUM compounds evenly from the Q1 actual;
// each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (as in the FIVESTAR update);
// non-interest income = FY27E fees + other income; tax 21.5% (FY27E).
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const bk = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: bk[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.int = (F0.interest[0] - q1.int) * share;
est.nonii = (F0.feeIncome[0] + F0.otherIncome[0] - q1.nonii) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.nim = est.ii + est.nonii - est.int; est.ppop = est.nim - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100, ci = o => o.opex / o.nim * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Assignment gain, fees, other (₹ cr)', a: act.nonii, e: est.nonii, c: null, y: q2fy26.nonii, q: q1.nonii, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0', lowerBetter: true },
    { k: 'Net income margin (₹ cr)', a: act.nim, e: est.nim, c: null, y: q2fy26.nim, q: q1.nim, f: 'n0' },
    { k: 'Net income margin, % avg. AUM (ann.)', a: ann(act, 'nim'), e: ann(est, 'nim'), c: null, y: ann(q2fy26, 'nim'), q: ann(q1, 'nim'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Cost-to-income (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0', lowerBetter: true },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
    { k: '30+ DPD (%)', a: act.dpd30, e: null, c: null, y: q2fy26.dpd30, q: q1.dpd30, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `Consolidated (housing finance company plus the NBFC subsidiary). GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+22%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Net income margin = interest income plus assignment gain, fees and other income, less interest expense (the company's measure); opex includes depreciation; cost-to-income = opex ÷ net income margin. Ratios on the average of opening and closing AUM. In Q2 Aptus sold ₹89 cr of loans (some overdue, some NPA) to an asset reconstruction company at a ₹0.9 cr loss (MD, call), which flatters gross NPA and 30+ DPD. No pre-results consensus (poll or broker preview) was published, so the consensus columns are blank.`,
  src: [SRC.deck, SRC.q1, SRC.scr],
};

// Entity lines (deck p14, p31-33; Q1 = H1 less Q2) and balance sheet (deck p11, p34): [Q2FY27, Q1FY27, Q2FY26].
const ent = { hfcPat: [201, 192, 202], nbfcPat: [67, 68, 50], hfcCc: [6, 6, 5], nbfcCc: [17, 16, 13] };
const qy = a => [pc(a[0], a[1]), pc(a[0], a[2])];
const ops = {
  verticalsHead: 'AUM, disbursements and profit by entity', geosHead: 'Income, costs and balance sheet', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['AUM: housing finance company (₹10,086 cr, 71%)', null, 20],
    ['AUM: NBFC, small-business loans (₹4,091 cr, 29%)', null, 22],
    [`AUM: total (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)],
    [`Disbursements, Q2 (₹${n0(act.disb)} cr)`, pc(act.disb, q1.disb), pc(act.disb, q2fy26.disb)],
    ['Disbursements, H1: housing finance co. (₹1,526 cr)', null, 35],
    ['Disbursements, H1: NBFC (₹680 cr)', null, 12],
    ['PAT: housing finance co. (₹201 cr; Q2FY26 incl. ₹25 cr NBFC dividend)', ...qy(ent.hfcPat)],
    ['PAT: NBFC (₹67 cr)', ...qy(ent.nbfcPat)],
  ],
  geos: [
    [`Net income margin (₹${n0(act.nim)} cr)`, pc(act.nim, q1.nim), pc(act.nim, q2fy26.nim)],
    [`Assignment gain, fees, other (₹${n0(act.nonii)} cr)`, pc(act.nonii, q1.nonii), pc(act.nonii, q2fy26.nonii)],
    [`Operating expenses (₹${n0(act.opex)} cr)`, pc(act.opex, q1.opex), pc(act.opex, q2fy26.opex)],
    ['Credit cost: housing finance co. (₹6 cr)', ...qy(ent.hfcCc)],
    ['Credit cost: NBFC (₹17 cr)', ...qy(ent.nbfcCc)],
    ['Borrowings (₹8,386 cr)', null, pc(8386, 7284)],
    ['Net worth (₹5,467 cr)', null, pc(5467, 4657)],
    ['Branches (397)', pc(397, 372), pc(397, 321)],
  ],
  kpis: [
    ['Portfolio yield / cost of borrowing / spread (%)', '17.0 / 8.1 / 8.9', '17.1 / 8.0 / 9.0', 'H1FY26 17.3 / 8.5 / 8.8; NBFC rates trimmed on new loans; repo hike ~7-8 bp off spreads (CFO)'],
    ['Gross / net NPA (%)', '1.68 / 1.27', '1.70 / 1.29', 'Housing finance co. 1.48% (Sep-25 1.53%); NBFC 2.17% (Jun-26 2.49%, Sep-25 1.59%)'],
    ['Stage 2, % of loans / Stage 3 cover (%)', '5.4 / 25.0', '5.2 / 25.0', 'Sep-25 4.8%; NBFC Stage 2 6.88%'],
    ['30+ DPD (%)', '7.08', '6.87', 'Mar-26 6.21%, Sep-25 6.34%; the rise is in the NBFC (Karnataka worst)'],
    ['Collection efficiency (%)', '98.35', '98.52', 'Q2FY26 99.36%; management expects normal levels by Mar-27'],
    ['Credit cost, H1: HFC / NBFC / total (bp of avg. AUM)', '25 / 169 / 67', '24 / 140 / 64', 'FY27 guide raised 5-10 bp from 50 ± 10 bp; ₹89 cr of loans sold to an ARC'],
    ['Opex / avg. AUM (%)', '2.8', '2.7', 'Guide 2.6-2.8%; 58 branches opened in H1, 79 under a year old'],
    ['ROA / ROE (%)', '7.7 / 20.1', '7.8 / 20.4', 'Q2FY26 7.9 / 20.0'],
    ['Liquidity incl. unused bank lines (₹ cr)', '1,759', '1,933', 'Unused lines ₹1,028 cr (₹1,257 cr); CRAR 69.2% (housing finance co.)'],
    ['Connector share of business (%)', '12', '8', 'Some Bandhu referral partners became connectors'],
  ],
  src: [SRC.deck, SRC.call, SRC.q1],
};

// Verbatim from the 4-Nov-2026 call (speaker attribution from the transcript).
const quotes = [
  ['P. Balaji, Managing Director', 'Factoring in the elevated overdues in the NBFC, we have revised our consolidated FY27 credit cost guidance by around 5 to 10 basis points.'],
  ['P. Balaji, Managing Director', 'While business momentum remains healthy, factoring in recent weather-related interruptions and tightening of NBFC underwriting, AUM growth is likely to moderate a bit in Q3. However, we are confident of achieving the momentum back in Q4 FY27.'],
  ['P. Balaji, Managing Director', 'If you look at the credit cost of housing finance company, it is around 0.23% and it is 1.6%, 1.7% in terms of the NBFC. But we are not satisfied with that. We will try to bring that down.'],
  ['M. Anandan, Executive Chairman', 'But then the loans that were done prior to April \'24, it is taking a little more time than what we had anticipated in terms of resolution and recovery.'],
  ['M. Anandan, Executive Chairman', 'That, you are right, what we have promised in the first quarter, we are not fully able to realize.'],
  ['Sanjay Mittal, CFO', 'So our 25 basis points will have an impact of around 7, 8 basis points on my spreads, on an overall basis.'],
  ['P. Balaji, Managing Director', 'No, it is actually the competition. If you look at, there is a slight increase in the pre-closure rate, and we will try to maximize it by doing more volumes.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

const bp = a => a.map(v => Math.round(v * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income excl. fees (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rates in basis points (the page prints drivers to one decimal).
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Interest income / avg. AUM, engine basis (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Fees and assignment gain (bp of avg. AUM)', bp(F0.feePct), bp(F.feePct)],
    ['Cost of funds, engine basis (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Opex (bp of avg. AUM)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost (bp of avg. AUM)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const vsPat = pc(act.pat, est.pat), vsInt = pc(act.int, est.int), vsProv = pc(act.prov, est.prov), vsAum = pc(act.aum, est.aum);
const dayMove = pc(CLOSE, PREV_CLOSE), preRun = pc(PREV_CLOSE, prev.price), sinceInit = pc(CLOSE, prev.price);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 8 / 12; // book at Nov-27E, one year forward
const h1Pat = q1.pat + act.pat;
const cut = [Math.min(...chgEps), Math.max(...chgEps)].map(v => Math.abs(Math.round(v)));
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NBFC stress overshadows an in-line quarter; FY27-29E EPS cut ${cut[1]}-${cut[0]}%, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `In line on profit, worse on the trend. PAT ₹${n0(act.pat)} cr was ${rel(vsPat)} our ₹${n0(est.pat)} cr path (no consensus was published): cheaper funding made up for credit cost ${Math.round(vsProv)}% above our path and AUM ${Math.abs(vsAum).toFixed(1)}% short. Overdues in the small-business NBFC rose again and management raised its credit-cost guide by 5-10 bp. We cut FY27-29E EPS by ${Math.abs(r1(chgEps[0])).toFixed(1)}-${Math.abs(r1(chgEps[2])).toFixed(1)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a ${Math.abs(dayMove).toFixed(1)}% fall on 5-Nov, at ₹${CLOSE.toFixed(2)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, ${sg(pc(act.aum, q2fy26.aum))} YoY and ${sg(pc(act.aum, q1.aum))} QoQ (our path ${sg((g - 1) * 100)}); disbursements ₹${n0(act.disb)} cr, ${sg(pc(act.disb, q2fy26.disb))} YoY. Housing finance company AUM +20%, NBFC +22%; 58 branches opened in H1. Management keeps its ~22% FY27 growth guide but expects a softer Q3 (weather, tighter NBFC underwriting) and a Q4 catch-up.`,
    `Margins and costs: net income margin ₹${n0(act.nim)} cr, ${sg(pc(act.nim, q2fy26.nim))} YoY, ${ann(act, 'nim').toFixed(1)}% of average AUM; spread 8.9% (−10 bp QoQ) after rate cuts on new NBFC loans. Interest expense ₹${n0(act.int)} cr was ${rel(vsInt)} our path (cost of borrowing 8.1%). Opex ₹${n0(act.opex)} cr, ${sg(pc(act.opex, q2fy26.opex))} YoY (2.8% of AUM) as new branches opened.`,
    `Asset quality: credit cost ₹${n0(act.prov)} cr = ${ann(act, 'prov').toFixed(2)}% of AUM (our path ${ann(est, 'prov').toFixed(2)}%): 25 bp in the housing finance company, 169 bp in the NBFC (H1). 30+ DPD ${act.dpd30.toFixed(2)}% (Q1 ${q1.dpd30.toFixed(2)}%), Stage 2 5.4% (5.2%), collection efficiency 98.35%. Gross NPA ${act.gnpa.toFixed(2)}% held flat with help from an ₹89 cr loan sale to an ARC; NBFC Stage 2 is 6.88%.`,
    `What changed: credit-cost guide up 5-10 bp, a weaker Q3 and the October repo hike (~7-8 bp off spreads). We cut AUM growth to ${F.aumGrowth.join('/')}% (was ${F0.aumGrowth.join('/')}%), raise credit cost to ${F.creditCost.map(x => x.toFixed(2)).join('/')}% (was ${F0.creditCost.map(x => x.toFixed(2)).join('/')}%) and opex slightly; FY27E funding cost falls (H1 was cheaper than we assumed). Method and ${pb.mult}x Sep-28E book unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter splits the thesis in two. The housing finance company (71% of AUM) is doing what we expected: AUM +20%, credit cost 25 bp in H1 and gross NPA 1.48% (1.53% a year ago). The NBFC is not: gross NPA 2.17% (1.59%), Stage 2 6.88% and credit cost 1.69%, from loans written before Apr-2024 that are taking longer to recover than management promised in August. Against our path PAT was ${rel(vsPat)}: interest expense ${Math.abs(vsInt).toFixed(0)}% lower offset credit cost ${Math.round(vsProv)}% higher, AUM ${Math.abs(vsAum).toFixed(1)}% short and opex ${rel(pc(act.opex, est.opex))}. H1 PAT ₹${n0(h1Pat)} cr is ${r1(h1Pat / F0.patAttrib[0] * 100)}% of our old FY27E.`,
    `FY27E is H1 actual plus a bottom-up H2: AUM +20% (H2 +10.9%, against +11.4% in H2FY26, with a softer Q3), credit cost 0.65% of AUM (was 0.58%; H1 0.67%), opex 2.76% (2.72%) and other income ₹44 cr (₹50 cr). Funding costs less than we had (H1 cost of borrowing 8.1%), though the repo hike adds ~12 bp from H2. FY28-29E: AUM growth 20/19% (21/20%), credit cost 0.60/0.58% (0.55%), cost of funds +5 bp. EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}; ROE ${F.roe.map(x => x.toFixed(1)).join(' / ')}%, still above the 18% we use for the long run.`,
    `The market is pricing worse than our bear case: the stock fell ${Math.abs(dayMove).toFixed(1)}% on 5-Nov after a second straight quarter of rising overdues and a missed promise of recovery. We think it reads the NBFC as the whole company: H1 ROE was 20.1% with the NBFC at a 1.69% credit cost. Upward: NBFC Stage 2 and 30+ DPD falling in Q3-Q4 and H2 credit cost at or below 0.6%. Downward: overdues rising in the housing finance company, NBFC credit cost above 2%, or AUM growth below 18%; any of these would argue for a lower multiple.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 18 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 18%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (the street's method), set at initiation from Aptus's own one-year-forward P/B median since listing (3.21x) × the housing-finance set's 29.4% de-rating; the quarter changes earnings, not that evidence. Sep-28E BVPS ₹${mth0('pb').metric.toFixed(1)} → ₹${pb.metric.toFixed(1)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the 5-Nov close of ₹${CLOSE.toFixed(2)}: ${rating}. The stock fell ${Math.abs(dayMove).toFixed(1)}% on 5-Nov while listed housing financiers rose (Aavas +0.8%, Home First +1.9%, Aadhar +1.6%, Can Fin Homes +2.5%); it had already slipped ${Math.abs(preRun).toFixed(1)}% from our initiation price (₹${prev.price}) before the results as small-business lenders sold off (Five-Star −23.2% over the same days). At ~${r1(CLOSE / fwdBook)}x one-year-forward book for a ~20% ROE it trades below our 1.7x bear multiple, ${Math.abs(sinceInit).toFixed(1)}% under our initiation price.`,
    scen: [['Bear', SC.bear.tp, '1.7x: competition in Tamil Nadu and Andhra Pradesh and weak small-business collections; AUM +15/15/14%, yield −30 bp, credit cost ~0.95-1.0%; long-run ROE 15%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.8x: AUM +22/22/21%, yield +10 bp, opex −5 bp, credit cost ~0.5% as NBFC collections normalise; long-run ROE 20%']],
  },
  risks: [
    'NBFC asset quality: Stage 2 6.88%, gross NPA 2.17% and a 1.69% credit cost in H1; the recovery management promised in August did not come, and loans written before Apr-2024 are slow to resolve.',
    'Contagion: if overdues spread to the housing finance company (71% of AUM, credit cost 25 bp today), our 0.6% credit cost and 2.3x multiple are both too high.',
    'Growth: the 22% guide needs +12.8% AUM growth in H2 with a softer Q3; competition, mainly from small finance banks, is lifting balance transfers, and rivals are hiring Aptus staff.',
    'Rates and fees: one-third of borrowings are repo-linked and only ~20% of loans float, so each 25 bp hike costs ~7-8 bp of spread; IRDAI\'s draft cut to insurance commissions and a lower assignment margin could shrink fees.',
    'Concentration and weather: Andhra Pradesh, Tamil Nadu and Telangana are ~91% of AUM; management flagged weather-related interruptions for Q3.',
  ],
  estimates,
  keyFinNote: 'Lender layout: Revenue = interest income plus fees and assignment income; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric.',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the Q2FY27 results and investor presentation (filed 4-Nov-2026), the earnings call held on the evening of 4-Nov-2026 (quotes from the transcript filed later), results-day news, and the 5-Nov-2026 closing price (NSE bhavcopy). No pre-results consensus or broker preview was published. The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vsPat)}); NIM est ${r1(est.nim)} act ${act.nim}; int est ${r1(est.int)}; opex est ${r1(est.opex)}; prov est ${r1(est.prov)}; AUM est ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}; fwd P/B ${r1(CLOSE / fwdBook)}x`);
