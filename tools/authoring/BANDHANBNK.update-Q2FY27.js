// Bandhan Bank Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/BANDHANBNK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BANDHANBNK.json; the old (initiation) estimates from public/frozen/BANDHANBNK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js BANDHANBNK && node tools/authoring/BANDHANBNK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANDHANBNK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANDHANBNK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BANDHANBNK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`BANDHANBNK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/BANDHANBNK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => (a / b - 1) * 100;
const sg = v => (v >= 0 ? '+' : '') + r1(v);

// Sources (all public by the 29-Oct-2026 close). Results and presentation filed 28-Oct-2026 (presentation 16:12 IST);
// the call was held the same evening (transcript filed 3-Nov-2026: cited by the call date).
const SRC = {
  ppt: { t: 'Bandhan Bank Q2FY27 investor presentation, 28-Oct-2026 (BSE filing BBL/SEC/190/2026-27)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3e8fe292-7a71-4b28-85cf-8fc4b5f63767.pdf' },
  call: { t: 'Bandhan Bank Q2 and H1 FY27 earnings call, 28-Oct-2026 (transcript on bandhan.bank.in and BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0c68a567-ac8b-4b7d-b3f9-13cdb199f643.pdf' },
  bt1: { t: 'Business Today, 28-Oct-2026 16:50 IST (results; close ₹155.80 on 28-Oct)', url: 'https://www.businesstoday.in/markets/stocks/story/bandhan-bank-q2-earnings-net-profit-rises-five-times-npas-fall-564328-2026-10-28' },
  bt2: { t: 'Business Today, 29-Oct-2026 11:36 IST (Nuvama, Jefferies, Elara views and targets)', url: 'https://www.businesstoday.in/markets/stocks/story/bandhan-bank-stock-gets-upgrade-from-nuvama-jefferies-trims-target-post-q2-earnings-564456-2026-10-29' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price (29-Oct-2026 ₹161.84)', url: 'https://www.screener.in/company/BANDHANBNK/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, the remaining three quarters split in
// proportion to average net advances on the initiation's loan path (Jun-26 ~₹1,51,750 cr, i.e. Mar-26 ₹1,50,100 cr +1.1%
// as stated in the initiation, compounding evenly to the FY27E Mar-27 ₹1,71,114 cr). Tax 25.5% (the initiation's rate).
const jun = 151750, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 5631, ie: 2710, nii: 2921, oi: 604, opex: 2170, prov: 680, pat: 502, eps: 3.11, adv: jun, gross: 155560, dep: 164890, nim: 6.2, cof: 6.4, gnpa: 3.15, nnpa: 0.93, casa: 29.4 };
q1.op = q1.nii + q1.oi - q1.opex;
q1.cc = q1.prov * 4 / ((jun + 150100) / 2) * 100;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pat = (est.op - est.prov) * (1 - 0.255); est.eps = est.pat / sh;
est.cc = est.prov * 4 / avg[0] * 100;
const sepAdv = 154600;
const act = { ii: 5754, ie: 2793, nii: 2961, oi: 705, opex: 2109, prov: 717, pat: 622, eps: 3.86, adv: sepAdv, gross: 158370, dep: 172690, nim: 6.1, cof: 6.4, gnpa: 3.11, nnpa: 0.92, casa: 26.7 };
act.op = act.nii + act.oi - act.opex;
act.cc = act.prov * 4 / ((sepAdv + jun) / 2) * 100;
const y = { nii: 2589, oi: 546, opex: 1830, prov: 1147, pat: 112, eps: 0.69, adv: 134590, gross: 140040, dep: 158070, nim: 5.8, cof: 6.9, gnpa: 5.02, nnpa: 1.37, casa: 28.0 };
y.op = y.nii + y.oi - y.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, favourable)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)})`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr; Jun-26 derived)', a: act.adv, e: est.adv, c: null, y: y.adv, q: q1.adv, f: 'n0' },
    { k: 'Gross advances incl. PTC (₹ cr)', a: act.gross, e: null, c: null, y: y.gross, q: q1.gross, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: act.dep, e: null, c: null, y: y.dep, q: q1.dep, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true },
    { k: 'Cost of funds, reported (%)', a: act.cof, e: null, c: null, y: y.cof, q: q1.cof, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. net advances (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: q1.nnpa, f: 'n2', bp: true },
    { k: 'CASA ratio (%)', a: act.casa, e: null, c: null, y: y.casa, q: q1.casa, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average net advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; net advances +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at 25.5% tax. Opex and provisions: our estimate is in the row label (the page tags a higher figure as a beat), so opex was ${r1(chg(act.opex, est.opex))}% vs our path (favourable) and provisions ${sg(chg(act.prov, est.prov))}%. Jun-26 net advances are derived (Mar-26 +1.1%, as stated in the initiation); Q1 opex includes a ₹61 cr one-off gratuity provision. Other income includes treasury gains of ₹33 cr (Q1 ₹24 cr, Q2FY26 ₹19 cr). No published consensus found: brokers called the quarter "decent" (Elara) and in line on profit, with margin and deposits the soft spots.`,
  src: [SRC.ppt, SRC.scr, SRC.bt1],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan books and deposits/fees with plain QoQ / YoY growth, labelled in the row.
const ops = {
  verticals: [
    ['Loans: gross advances incl. PTC (₹1,58,370 cr)', 1.8, 13.1], ['Loans: EEB micro-loans (33% of book)', 0.0, 1.7], ['Loans: EEB group lending', -0.6, 5.8],
    ['Loans: small business and agri (SBAL)', 1.0, -5.5], ['Loans: housing (22% of book)', -0.5, 4.0], ['Loans: retail assets (vehicle, gold, PL)', 9.5, 41.9],
    ['Loans: wholesale banking (34% of book)', 4.8, 31.6], ['Loans: non-EEB book', 2.8, 19.8],
  ],
  geos: [
    ['Deposits: total', 4.7, 9.2], ['Deposits: current account', 18.2, 36.9], ['Deposits: savings account', -10.0, -2.5], ['Deposits: retail term', 8.0, 16.8],
    ['Deposits: bulk incl. CDs', 10.0, 2.8], ['Fees: processing fees', 30.3, 29.6], ['Fees: third-party distribution', 25.9, 26.0], ['Operating profit (PPOP)', 14.6, 18.8],
  ],
  kpis: [
    ['NIM, reported (%)', '6.1', '6.2', 'Yield 11.9% (−10bp), cost of funds 6.4% (flat); secured mix up 42bp to 57.3%, SA run-off'],
    ['CASA ratio (%)', '26.7', '29.4', 'SA rate cut drove run-off; West Bengal Annapurna scheme flows fell outside quarter-end'],
    ['Net credit-deposit ratio (%)', '89.5', '~92', 'Deposits +4.7% QoQ; ₹3,400 cr of costlier borrowings replaced by bulk deposits'],
    ['Gross slippages (₹ cr)', '1,125', '1,079', 'EEB ₹655 cr; recoveries and upgrades ₹481 cr; write-offs ₹607 cr'],
    ['Credit cost, reported (%)', '1.8', '1.8', 'Incl. standard-asset provisions; 3.4% in Q2FY26'],
    ['PCR / incl. SRs / incl. write-offs (%)', '71.2 / 74.3 / 86.7', '71.1 / 74.3 / 85.9', '5% extra provision on ₹406 cr of Assam flood moratorium loans'],
    ['EEB collection efficiency (%)', '99.3', '98.9', 'Excl. NPA; West Bengal 99.4%, Assam 99.5%'],
    ['EEB DPD pool (₹ cr)', '1,529', '1,842', '−17% QoQ; 2.9% of EEB book (3.5% in Q1)'],
    ['Opex ÷ average assets (%)', '4.1', '4.3', 'Cost-income 57.5% (61.5%); ~₹12 cr a quarter platform saving'],
    ['RoA / RoE, annualised (%)', '1.2 / 9.3', '1.0 / 7.7', 'Exit-FY27 RoA guide 1.2-1.4% reached at its lower end'],
    ['CRAR / CET1 incl. profit (%)', '18.3 / 17.7', '18.2 / 17.5', 'ECL transition ~₹2,200 cr through capital, five-year amortisation'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Partha Pratim Sengupta, MD & CEO', 'An encouraging development this quarter has been the stabilization of the EEB portfolio. Following the moderation witnessed in the last few quarters, the de-growth in EEB has now been arrested.', 'call'],
  ['Partha Pratim Sengupta, MD & CEO', 'We set a full-year loan growth target of around 14% at the beginning of the year, and we continue to maintain it.', 'call'],
  ['Partha Pratim Sengupta, MD & CEO', 'Our performance in savings bank account in the quarter was below our expectations. We saw some balances move out following the recalibration of interest rates across certain savings bank buckets.', 'call'],
  ['Partha Pratim Sengupta, MD & CEO', 'Overall, we remain hopeful of maintaining NIM in the 6.1%-6.2% range envisaged earlier.', 'call'],
  ['Vinay Jain, CFO (interim)', 'On ECL, we currently estimate the transition impact at around INR 2,200 crore. It will go through capital and will not affect the P&L ... On a flow basis, we estimate an impact of 15-20 basis points.', 'call'],
  ['Partha Pratim Sengupta, MD & CEO', 'On bancassurance, the proposed changes will create headwinds across the industry, and Bandhan Bank cannot be insulated.', 'call'],
  ['Vikash Mundhra, Head IR', 'The Q4 exit ROA guidance of 1.2%-1.4% remains unchanged ... Our medium-term aspiration of 1.6%-1.8% remains; the timing is something we need to assess.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build.
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n0' },
    { k: 'NII ÷ avg. net advances (%)', old: O.nim, neu: F.nim, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances (bp)', O.yieldOnAum.map(v => Math.round(v * 100)), F.yieldOnAum.map(v => Math.round(v * 100))],
    ['Cost of funds (bp)', O.costOfFunds.map(v => Math.round(v * 100)), F.costOfFunds.map(v => Math.round(v * 100))],
    ['Credit cost (bp of advances)', O.creditCost.map(v => Math.round(v * 100)), F.creditCost.map(v => Math.round(v * 100))],
    ['Other income (₹ cr)', O.otherIncome, F.otherIncome],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const cuts = F.pat.map((p, i) => (1 - p / O.pat[i]) * 100);
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const opb = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BANDHANBNK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'In line: credit holds at 1.8% and RoA reaches 1.2%; ECL and banca fees cut FY28-29E EPS ~12-14%. BUY on the rule, ₹220 is what we would underwrite',
  verdict: `PAT ₹${n0(act.pat)} cr (5.5x YoY, +24% QoQ) was in line with our path (${sg(chg(act.pat, est.pat))}%): NII and PPOP on track, opex lower, provisions as modelled. We keep FY27E almost intact but add ECL credit cost and a bancassurance haircut from FY28, cutting EPS by ${cuts[0].toFixed(1)}% / ${cuts[1].toFixed(1)}% / ${cuts[2].toFixed(1)}% for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${M.price.last} the rule gives ${rating} (+${Math.round(V.upside)}%), but every post-results broker sits at ₹200-205 and our own book-based cross-checks near the price.`,
  takeaways: [
    `Earnings on our path: NII ₹${n0(act.nii)} cr (+14% YoY, ${sg(chg(act.nii, est.nii))}% vs us), PPOP ₹${n0(act.op)} cr (+19% YoY, ${sg(chg(act.op, est.op))}% vs us) with opex ${r1(chg(act.opex, est.opex))}% below our path and fees strong (processing +30%, third-party +26%). Reported RoA 1.2% / RoE 9.3%, the bottom of the exit-FY27 RoA guide two quarters early.`,
    `Credit held: provisions ₹${n0(act.prov)} cr (${act.cc.toFixed(2)}% of average advances vs our ${est.cc.toFixed(2)}%), GNPA 3.11% / NNPA 0.92%, EEB collection efficiency 99.3% and the EEB DPD pool −17% QoQ. The EEB book stopped shrinking (flat QoQ) and management targets 8-10% growth in H2.`,
    `Funding is the soft spot: SA balances fell 10% QoQ after a rate cut (CASA 26.7%, −269bp), bulk deposits rose ₹4,300 cr, NIM slipped 9bp to 6.1%. Net advances grew 1.9% QoQ (+3.0% in H1; ${r1(chg(act.adv, est.adv))}% vs our path), so the reaffirmed ~14% FY27 growth needs a strong H2, as in FY26 (+11.5% in H2).`,
    `What changed: FY28-29E credit cost +15bp / +10bp (ECL from Apr-2027; management's 15-20bp flow impact), other income −₹200-250 cr (draft IRDAI cap on bancassurance commissions), cost of funds +10bp and yield +5bp (repo hike). The 2.1x Sep-28E P/B is kept; Sep-28E book falls ${r1(chg(pb.metric, opb.metric))}%, so the target moves only ₹${prev.tp - V.tp}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a recovery from the 2024-26 micro-loan cycle: credit cost falling from ~3% toward 1.6-1.8%, the book diversifying to roughly a third each in micro-loans, housing/retail and wholesale, and RoA rebuilding toward 1.2-1.4% by exit-FY27. Q2 supports all three legs: credit cost was 1.8% for the third quarter running, the EEB stress pool keeps shrinking, secured loans are 57.3% of the book, and RoA has reached 1.2%.',
    `What is weaker is the liability side. Deposits grew 9.2% YoY against 13-15% loan growth; savings balances ran off after a rate cut and the bank leaned on bulk deposits. In a rising-rate cycle (repo +25bp in October; CD rates up) we no longer assume funding costs fall in FY28-29; half the loan book is repo-linked and reprices only from the next quarter, so the yield benefit is partial. We add 10bp to cost of funds and 5bp to yield for FY28-29E.`,
    `The bigger change is FY28. ECL provisioning starts in April 2027: the ~₹2,200 cr transition goes through capital (amortised over five years; CET1 17.7% today), but management guides 15-20bp of extra credit cost on a flow basis, which our initiation did not carry. With the bancassurance cap on top, FY28E PAT falls ${r1(cuts[1])}% to ₹${n0(F.pat[1])} cr and RoE to ${r1(F.roe[1])}% (was ${r1(O.roe[1])}%). FY27E is little changed (${sg(-cuts[0])}%): H1 PAT ₹1,124 cr leaves ₹${n0(F.pat[0] - 1124)} cr for H2, about the Q2 run-rate.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 2.1x P/B on Sep-28E book, Bandhan's own forward P/B median since Apr-2021 adjusted for the mid-size bank set's re-rating (derivation in the initiation). The quarter changes the earnings path, not that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${M.price.last} (+3.9% on the day). Post-results broker targets are ₹200 (Jefferies, Buy, cut from ₹240, 0.8x FY28 adjusted book), ₹200 (Elara, Buy, 1.1x Sep-28 adjusted book) and ₹205 (Nuvama, upgraded to Buy, cut from ₹235, 1x Sep-28 adjusted book). Our target is about twice every one of them: the rule pays 2.1x book, the street 0.8-1.1x. As at initiation, the cross-checks that do not lean on Bandhan's pre-2024 history (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) sit at or below the price; the bear case (₹${SC.bear.tp}, 1.3x) is the value we would underwrite, and on it the stock is a BUY too.`,
    scen: [['Bear', SC.bear.tp, '1.3x: another micro-loan stress round, credit cost ~2.5-2.7%, RoA below 1%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.7x: micro-loan cycle normalises, RoA reaches the 1.6-1.8% aspiration']],
  },
  risks: [
    'Funding: deposit growth (9% YoY) trails loans; SA run-off and more bulk deposits in a rising-rate cycle could push NIM below the 6.1-6.2% guide.',
    'Asset quality: EEB is 33% of the book and concentrated in the east; Assam floods (₹406 cr under moratorium), an uneven monsoon or another over-leverage round.',
    'ECL: the transition (~₹2,200 cr) and 15-20bp of flow credit cost from Apr-2027; the final number depends on Mar-27 flow rates.',
    'Fees: the draft IRDAI cap on bancassurance commissions (third-party income ~₹620 cr a year).',
    'Valuation: our 2.1x P/B is about twice every post-results broker multiple; a rule that keeps paying the pre-2024 multiple may never be met by the market.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and presentation, the 28-Oct earnings call, results-day news and broker targets of 29-Oct, and the 29-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BANDHANBNK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} OP ${Math.round(est.op)} opex ${Math.round(est.opex)} prov ${Math.round(est.prov)} OI ${Math.round(est.oi)}; adv ${Math.round(est.adv)} vs ${sepAdv}; EPS cut ${cuts.map(c => c.toFixed(1)).join('/')}`);
