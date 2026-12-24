// CreditAccess Grameen Q2FY27 results update (dated 23-Oct-2026: results and investor presentation filed on 22-Oct-2026 at
// 17:46 IST, analyst call held the same evening; Friday 23-Oct-2026 is the next trading day).
// Writes data/raw/CREDITACC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CREDITACC.json; the old (initiation) figures from the frozen initiation model public/frozen/CREDITACC.json
// and history.json. Usage: node src/model.js CREDITACC && node tools/authoring/CREDITACC.update-Q2FY27.js && node src/model.js CREDITACC
// tools/authoring/CREDITACC.js now exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CREDITACC';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/CREDITACC.json is not the 30-Sep-2026 initiation model');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'CreditAccess Grameen Q2 & H1 FY27 investor presentation, filed with NSE/BSE on 22-Oct-2026 (17:46 IST)', url: 'https://www.creditaccessgrameen.in/investors/financials-and-investor-presentations/investor-presentations/' },
  call: { t: 'CreditAccess Grameen Q2FY27 earnings call, 22-Oct-2026, evening (hosted by Motilal Oswal; transcript filed with NSE/BSE later)', url: 'https://nsearchives.nseindia.com/corporate/CREDITACC_26102026125458_Transcript.pdf' },
  news: { t: 'IndiaIPO, "CreditAccess Grameen Q2 results: profit jumps 4-fold as credit costs fall 43%, FY27 guidance raised", 22-Oct-2026', url: 'https://www.indiaipo.in/news/detail/creditaccess-grameen-q2-results-profit-jumps-4-fold-as-credit-costs-fall-43-fy27-guidance-raised' },
  tl: { t: 'Broker result notes of 22-23 Oct-2026 (Motilal Oswal, ICICI Securities, Emkay, Axis Direct), as listed by Trendlyne', url: 'https://trendlyne.com/research-reports/stock/100478/CREDITACC/creditaccess-grameen-ltd/' },
  scr: { t: 'Screener.in (consolidated quarterly results, balance sheet, closing prices)', url: 'https://www.screener.in/company/CREDITACC/consolidated/' },
};

// Quarterly P&L on the engine's lender basis (presentation p46 and Screener; ₹ cr). ii = interest income (loans + bank
// deposits); fee = non-interest income less ₹1 cr non-operating income, plus direct-assignment (DA) income; opex incl. D&A;
// prov = impairment of financial instruments; oi = Screener 'other income'. ti = interest + fees - interest expense + oi
// (the company's 'total net income'); ppop includes oi, as the company reports it. avg = (opening + closing AUM) / 2.
const q2fy26 = { aum: 25904, avg: (26055 + 25904) / 2, disb: 5322, ii: 1414.1, fee: 53.5 - 1 + 41.3, int: 479.5, opex: 219.3 + 99.6 + 15.8, prov: 525.7, oi: 1, pbt: 169.2, pat: 125.8, eps: 7.87 };
const q1 = { aum: 30319, avg: (29590 + 30319) / 2, disb: 6107, ii: 1714.1, fee: 70.4 - 1 - 0.1, int: 550.0, opex: 242.0 + 103.6 + 16.2, prov: 212.5, oi: 1, pbt: 660.0, pat: 493.4, eps: 30.79 };
const act = { aum: 30946, avg: (30319 + 30946) / 2, disb: 6355, ii: 1800.6, fee: 74.0 - 1 + 30.2, int: 553.0, opex: 254.5 + 110.4 + 16.7, prov: 299.2, oi: 1, pbt: 670.9, pat: 501.6, eps: 31.25 };
for (const o of [q2fy26, q1, act]) { o.rev = o.ii + o.fee; o.ti = o.rev - o.int + o.oi; o.ppop = o.ti - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual (₹30,319 cr) to the FY27E
// ₹35,804 cr (+21%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM; tax 25.2%.
// (The initiation stated the path behind this: yield fading from Q1 as ~50bp rate cuts start in Q3, credit cost ~3.5%
// annualised in Q2-Q4, opex 4.9% of AUM.)
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const bk = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: bk[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share; est.oi = (F0.otherIncome[0] - q1.oi) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.ti = est.rev - est.int + est.oi; est.ppop = est.ti - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest + fee income (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'NII + fees (₹ cr)', a: act.ti, e: est.ti, c: null, y: q2fy26.ti, q: q1.ti, f: 'n0' },
    { k: 'NII + fees, % avg. AUM (ann.)', a: ann(act, 'ti'), e: ann(est, 'ti'), c: null, y: ann(q2fy26, 'ti'), q: ann(q1, 'ti'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: 1.79, e: null, c: null, y: 3.65, q: 2.18, f: 'n2', bp: true, lowerBetter: true },
    { k: 'PAR 90+ (%)', a: 1.11, e: null, c: null, y: 2.50, q: 1.46, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+21%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Fees include direct-assignment income (₹30 cr in Q2, nil in Q1); NII + fees and PPOP include ₹1 cr of other income and match the company's 'total net income' (₹1,352 cr) and PPOP (₹970 cr). Ratios are on the average of opening and closing AUM. GNPA is at 60+ dpd for group loans and 90+ dpd for retail. No pre-results consensus (poll or broker preview) was found, so the consensus columns are blank; the brokers' post-results targets are in the valuation section.`,
  src: [SRC.ppt, SRC.scr, SRC.tl],
};

// AUM by product (₹ cr: Q1FY27, Q2FY27, Q2FY26; presentation p43) and franchise / balance-sheet lines (p40, p47), growth QoQ and YoY.
const prod = [['Group loans', 24061, 23746, 23035], ['GL: income generation', 21751, 20982, 22079], ['GL: other life-cycle', 2310, 2764, 956], ['Retail finance', 6258, 7200, 2869], ['RF: individual business + OLL', 5669, 6504, 2437], ['RF: secured business', 296, 321, 256], ['RF: affordable housing', 272, 311, 164], ['RF: two-wheeler', 20, 63, 12], ['Total AUM', 30319, 30946, 25904]];
const fran = [['Borrowers, lakh', 44.51, 44.98, 44.40, x => x.toFixed(2)], ['Branches', 2276, 2326, 2209], ['Employees', 21981, 22677, 21701], ['Loan officers', 14455, 15089, 14496], ['Disbursements, ₹ cr', 6107, 6355, 5322], ['Borrowings, ₹ cr', 1346.9 + 23805.6, 1661.4 + 23467.0, 1187.8 + 18890.1 + 25.3], ['Total equity, ₹ cr', 8346.6, 8919.0, 7164.4]];
const gr = ([k, a, b, c, fm]) => [`${k} (${fm ? fm(b) : n0(b)})`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticalsHead: 'AUM by product (Sep-2026, ₹ cr)', geosHead: 'Franchise and balance sheet', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: prod.map(gr),
  geos: fran.map(gr),
  kpis: [
    ['Portfolio yield / cost of borrowing (%)', '22.3 / 9.1', '21.8 / 9.2', 'Spread 13.2% (12.6%); Stage 3 interest de-recognised ₹37.8 cr (₹76.9 cr a year ago); 50 bp rate cut from Oct-2026'],
    ['NIM, company (%)', '15.1', '14.4', 'H1 14.7%; FY27 guidance raised to 14.4-14.7% (was 12.8-13.2%)'],
    ['Cost-to-income / opex-to-AUM (%)', '28.2 / 5.0', '29.3 / 4.8', 'FY27 guidance 29-30% (was 33-35%); 60 branches opened in Q2'],
    ['Credit cost, non-annualised (%)', '0.99', '0.72', '0.77% new PAR + 0.22% higher ECL; write-offs ₹250 cr (Q1 ₹364 cr); H1 3.43% annualised'],
    ['GNPA / NNPA (%)', '1.79 / 0.59', '2.18 / 0.76', 'Best in 10 quarters; ECL cover 3.31% incl. a 45 bp (₹137 cr) macro-prudential buffer'],
    ['Monthly PAR 15+ accretion (%)', '0.26 (Sep)', '0.16 (Jun)', '0.07% in Mar-2026; floods in Bihar, UP, Chhattisgarh, MP; Oct: drought requests in ~6 Maharashtra districts'],
    ['Retail finance, % of AUM', '23.3', '20.6', 'Secured book ₹695 cr (+60.9% YoY); retail borrowers 6.8 lakh (15% of base)'],
    ['New borrowers added (lakh)', '2.3', '2.5', '35% new to credit; ~80,000 a month against a 1 lakh target; retention 88% (FY26 85%)'],
    ['Karnataka / Maharashtra, % of group-loan AUM', '24.0 / 21.9', '–', 'Karnataka group loans −9.5% YoY, Tamil Nadu −5.6%; other states +29.1%; Karnataka 29.4% of total AUM'],
    ['ROA / ROE (%)', '5.8 / 23.2', '5.9 / 24.4', 'FY27 guidance raised to 5.2-5.8% / 21-24% (was 4.0-4.8% / 16-20%)'],
    ['CRAR / Tier 1 (%)', '26.9 / 26.2', '24.9 / 24.2', 'Debt/equity 2.8x (3.0x); US$175 m ECB signed in October'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ganesh Narayanan, MD & CEO', 'We are seeing a few signs of drought-related challenges in October around certain pockets of Maharashtra, wherein the borrowers are requesting for additional time for repayment, including restructuring options.', 'call'],
  ['Nilesh Dalvi, CFO', 'Historically, our data at least indicates that we\'ve not had any significant impact because of drought. But now this year, we\'ll have to watch out because it\'s very widespread.', 'call'],
  ['Ganesh Narayanan, MD & CEO', 'So, you should assume that it will be somewhere between 3.5% to 4%.', 'call'],
  ['Nilesh Dalvi, CFO', 'In Q2, the yields have peaked out, but the decline will happen over 4 to 6 quarters.', 'call'],
  ['Nilesh Dalvi, CFO', 'The subsequent rate cuts will only happen if the credit cost hold at 3%. If there is any increase, then we may have to revisit.', 'call'],
  ['Ganesh Narayanan, MD & CEO', 'But the impact we see is around 25 bps to 30 bps on our ROA, which I think we are better placed than anywhere else in case we need to cover it through pricing to protect our ROAs.', 'call'],
  ['Nilesh Dalvi, CFO', 'So that\'s where we are of a view that our borrowing cost will stay in this 9.2% to 9.3% range till March.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income excl. fees (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4 (the page's EPS sidebar falls back to rows[4])
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp where one decimal would hide the change.
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on avg. AUM, engine basis (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Fee income (bp of avg. AUM)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Cost of funds, engine basis (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Opex (bp of avg. AUM)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.eps.map((x, i) => (x / F0.eps[i] - 1) * 100); // EPS change (shares unchanged, so PAT moves the same)
const px = M.price.last, fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 7 / 12; // book at Oct-27E, one year forward
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margins carry a record quarter; drought is the new risk. Upgrade to ${rating}, target ₹${n0(V.tp)}`,
  verdict: `A clear beat: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr path (${sp(v(act.pat, est.pat))}), all of it from margins. We raise FY27-29E EPS ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} (higher yield and fees, lower opex) despite more credit cost, and the target ${sp((V.tp / prev.tp - 1) * 100)} to ₹${n0(V.tp)}. After a ${r1(Math.abs((px / prev.price - 1) * 100))}% fall since our initiation, ₹${n0(px)} leaves ${Math.round(upside)}% upside: ${rating} (from ${prev.rating}).`,
  takeaways: [
    `Record PAT ₹${n0(act.pat)} cr (+${Math.round(v(act.pat, q2fy26.pat))}% YoY on a stressed base, +${r1(v(act.pat, q1.pat))}% QoQ). Interest and fee income rose ${r1(v(act.rev, q1.rev))}% QoQ while AUM grew ${r1(v(act.aum, q1.aum))}%: company NIM 15.1% (Q1 14.4%) as Stage 3 interest reversals halved, individual loans grew and ₹30 cr of assignment income came back. PPOP ₹970 cr, +40% YoY; cost-to-income 28.2%.`,
    `Growth is the soft spot: AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY but only +4.6% in H1. Group loans fell 1.3% QoQ after ₹250 cr of write-offs; retail finance is now 23.3% of AUM (20.6% in June). Borrowers +1.3% YoY, 2.3 lakh added.`,
    `Asset quality is the best in 10 quarters (GNPA 1.79%, PAR 90+ 1.11%) but the flow has turned: monthly PAR 15+ accretion rose to 0.26% in September (0.07% in March) and in October borrowers in ~6 central-Maharashtra districts asked for time or restructuring (drought). Credit cost ₹${n0(act.prov)} cr, ${ann(act, 'prov').toFixed(1)}% annualised (Q1 ${ann(q1, 'prov').toFixed(1)}%), incl. a 45 bp buffer built.`,
    `What changed: guidance up (NIM 14.4-14.7%, ROA 5.2-5.8%, ROE 21-24%), credit cost kept at 3-4% and steered to 3.5-4%. We raise yield and fees, trim opex, add credit cost (FY27E ${F.creditCost[0]}%, FY28E ${F.creditCost[1]}%) and cut FY27E growth to ${F.aumGrowth[0]}%. Method and 1.8x Sep-28E book unchanged; the bear multiple falls to 1.5x.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation was too cautious on margins. We had assumed the Q1 yield would fade as rate cuts began and credit cost rose to ~3.5% (annualised) for the rest of the year, which put Q2 PAT near ₹${n0(est.pat)} cr. Instead yields peaked (portfolio yield 22.3%), funding cost stayed at 9.1% and opex stayed at 5% of AUM; only one 50 bp rate cut has been made, and the CFO ties any further cut to credit cost holding at 3%. Credit cost was a little above our path (${ann(act, 'prov').toFixed(1)}% annualised vs ${ann(est, 'prov').toFixed(1)}%), and management raised every profitability guide while keeping credit cost at 3-4%.`,
    `We therefore lift the FY27E yield to ${F.yieldOnAum[0]}% on our basis (H1 ~23%), fading to ${F.yieldOnAum[2]}% by FY29E as the October cut flows through and mortgages and two-wheeler loans grow; fees rise to ${F.feePct[0]}% of AUM in FY27E then ${F.feePct[1]}% for IRDAI's draft cap on credit-linked insurance commission (management: up to 25-30 bp of ROA). Against that we add credit cost: FY27E ${F.creditCost[0]}% (H2 ~4% annualised) and FY28E ${F.creditCost[1]}%: the drought is 'very widespread' (CFO) and monthly PAR 15+ accretion rose from 0.07% in March to 0.26% in September. FY27E growth goes to ${F.aumGrowth[0]}%, the bottom of guidance. EPS rises ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])}; Sep-28E book ₹${n0(pb.metric)} (was ₹${n0(pb0.metric)}).`,
    `The market has gone the other way. The stock fell ${r1(Math.abs((px / 1233.2 - 1) * 100))}% in the results week (₹1,233.2 on 16-Oct to ₹${n0(px)} on 23-Oct: −11% in the two sessions before the after-hours results, −5.6% the day after) as lenders sold off: Manappuram −11.6%, Bandhan −10.5%, Muthoot −8.7%, Shriram −8.0%, Cholamandalam −7.0% (Screener). At ~${r1(px / fwdBook)}x one-year-forward book it trades below the stress-cycle low (1.7x) and at our new bear value. Our upgrade to ${rating} is mostly that price fall: if the drought turns into another FY25-style cycle (credit cost 6-7%), the stock is not cheap. The test is November-December collections in Maharashtra and Karnataka (together ~46% of group loans).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 18 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 18%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method, base (${pb.mult}x Sep-28E book, the street's method) and bull (2.4x) multiples unchanged. The bear multiple falls to 1.5x from 1.7x: it is defined as the low since the stress began, and the 23-Oct close (~${r1(px / fwdBook)}x our one-year-forward book) is a new low. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 23-Oct-2026 close of ₹${n0(px)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The street is in the same place: Motilal Oswal ₹1,450, Axis Direct ₹1,405, ICICI Securities and Emkay ₹1,500, all BUY (22-23 Oct).`,
    scen: [['Bear', SC.bear.tp, '1.5x: drought starts a new cycle; credit cost ~5-5.7%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.4x: top of guidance; credit cost 2.4-2.7% after FY27']],
  },
  risks: [
    'Drought: Maharashtra (21.9% of group loans) already wants time to pay; a dry rabi season could start a new cycle (FY25-26 credit cost 6.4-7.3%).',
    'Concentration: Karnataka is 29.4% of AUM; the top three states ~63% of group loans. State-level shocks (Karnataka\'s 2025 ordinance) hit hard.',
    'Regulation: IRDAI\'s draft caps on credit-linked insurance commission (25-30 bp of ROA); MFIN guardrails already bind many borrowers.',
    'Growth: group loans shrank in H1; growth relies on retail loans not yet tested by a cycle (individual loans +167% YoY).',
    'Funding and pricing: repo- (30%) and MCLR-linked (40%) borrowings reprice up after the recent repo hike while lending rates are cut.',
    'Upside: credit cost holds near 3%, borrower additions reach 1 lakh a month, or the promoters\' talks with a strategic investor succeed.',
  ],
  estimates,
  keyFinNote: 'Lender layout: Revenue = interest income plus fees; \'EBITDA\' is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric.',
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and investor presentation (filed after market hours), the earnings call held on the evening of 22-Oct-2026 (the transcript was filed later and is quoted for the call), results-day news, broker result notes of 22-23 Oct-2026 as listed by Trendlyne, and the 23-Oct-2026 closing price (Screener.in). The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est TI ${Math.round(est.ti)} vs ${Math.round(act.ti)}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${Math.round(act.opex)}; int ${Math.round(est.int)} vs ${act.int}; AUM ${Math.round(est.aum)}; fwd P/B ${r1(px / fwdBook)}x`);
