// Axis Bank Q2FY27 results update (dated 19-Oct-2026, the trading day after the Saturday 17-Oct-2026 results).
// Writes data/raw/AXISBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AXISBANK.json; the old (initiation) estimates from public/frozen/AXISBANK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js AXISBANK && node tools/authoring/AXISBANK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AXISBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AXISBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'AXISBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`AXISBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/AXISBANK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The results, press release and presentation were filed on
// 17-Oct-2026 (Saturday board meeting); the call was held the same evening (transcript posted on the bank's site later).
const SRC = {
  pr: { t: 'Axis Bank Q2FY27 press release and investor presentation, filed with NSE/BSE 17-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f9b91f3f-2ad7-4dfd-8b9a-493256ebd3b3.pdf' },
  call: { t: 'Axis Bank Q2FY27 earnings call, 17-Oct-2026 (transcript on axis.bank.in)', url: 'https://www.axis.bank.in/docs/default-source/shareholders/financial-results-and-other-information/call-transcript/2026-2027/q2fy27-earnings-call.pdf' },
  nt: { t: 'NiftyTrader, 19-Oct-2026 (CNBC-TV18 PAT poll, NII estimate, JPMorgan/Citi/Bernstein/Jefferies targets)', url: 'https://www.niftytrader.in/markets/axis-bank-q2-fy27-results-profit/' },
  bt: { t: 'Business Today, 19-Oct-2026 15:45 IST (Jefferies, Anand Rathi, JM Financial targets; share move)', url: 'https://www.businesstoday.in/markets/stocks/story/axis-bank-shares-drop-5-after-q2-results-check-target-price-562462-2026-10-19' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price', url: 'https://www.screener.in/company/AXISBANK/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, with the remaining three quarters
// split in proportion to average advances on the initiation's loan path (Jun-26 ₹12,61,457 cr compounding evenly to
// the FY27E Mar-27 ₹14,18,606 cr: +4.0% a quarter; Q2 share 32.0%). Tax 25%.
const jun = 1373727 / 1.089, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 33986, ie: 19340, nii: 14646, oi: 6735, opex: 9722, prov: 3916 - 1694, pat: 7114, eps: 22.87, adv: jun };
q1.op = q1.nii + q1.oi - q1.opex;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pat = (est.op - est.prov) * 0.75; est.eps = est.pat / sh;
est.cc = est.prov * 4 / avg[0] * 100;
const act = { ii: 36419, nii: 15371, oi: 6531, fee: 6381, opex: 10819, op: 11083, prov: 1694, pat: 7003, eps: 22.49, adv: 1373727, nim: 3.36, gnpa: 1.16, nnpa: 0.35 };
act.cc = act.prov * 4 / ((act.adv + jun) / 2) * 100;
const y = { ii: 30970, nii: 13745, oi: 6625, fee: 6037, opex: 9957, op: 10413, prov: 10413 - 6865, pat: 5090, eps: 16.40, adv: 1116703, nim: 3.73, gnpa: 1.46, nnpa: 0.44 };
const qq = { ...q1, fee: 6156, nim: 3.46, gnpa: 1.28, nnpa: 0.39, cc: q1.prov * 4 / ((jun + 1233570) / 2) * 100 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: 14970, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, adverse)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, favourable)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 7132, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: y.adv, q: jun, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: qq.nim, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. loans (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: qq.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: qq.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: qq.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; loans +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at a 25% tax rate. Opex, provisions and credit cost: our estimate is in the row label (the page tags variances as beats when higher), so: opex ${r1((act.opex / est.opex - 1) * 100)}% above our path (adverse), provisions ${Math.abs(r1((act.prov / est.prov - 1) * 100))}% below (favourable), credit cost ${Math.round((est.cc - act.cc) * 100)}bp below (favourable). Advances include ₹43,800 cr of loans against FCNR(B) deposits (ex these, ₹13,29,927 cr, +1.4% vs our path). NIM: Q2FY27 ex FCNR 3.47%. Consensus: PAT = CNBC-TV18 poll; NII = estimate quoted by NiftyTrader (source not named). Q2FY26 provisions included the ₹1,231 cr one-time standard-asset provision.`,
  src: [SRC.pr, SRC.scr, SRC.nt],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan and deposit segments with plain QoQ / YoY growth, labelled in the row.
const ops = {
  verticals: [
    ['Loans: total', 8.9, 23.0], ['Loans: total ex FCNR(B) leverage', 5.0, 19.0], ['Loans: retail', 9.5, 16.4], ['Loans: retail ex FCNR(B) leverage', 3.0, 10.0],
    ['Loans: small business banking', 7.0, 21.0], ['Loans: rural', 4.0, 20.0], ['Loans: SME', 9.0, 25.0], ['Loans: corporate', 8.0, 34.0], ['Loans: mid-corporate', 9.0, 29.0],
  ],
  geos: [
    ['Deposits: total (period end)', 6.0, 21.0], ['Deposits: total ex FCNR(B)-backed', 2.6, 17.0], ['Deposits: term', 8.0, 27.0], ['Deposits: current account', 0.0, 7.0],
    ['Deposits: savings account', 2.0, 12.0], ['Deposits: CASA (quarterly average)', 3.0, 14.0], ['Deposits: total (quarterly average)', 7.0, 23.0], ['Fee income', 3.7, 5.7],
  ],
  kpis: [
    ['NIM, reported / ex FCNR(B) (%)', '3.36 / 3.47', '3.46', '−11bp from FCNR grossing-up and liquidity carry; +1bp lower interest reversals'],
    ['CASA ratio, period end (%)', '36', '38', '38% excluding FCNR(B) deposits backed by loans; quarterly-average CASA 35%'],
    ['Gross / net slippage ratio (%)', '1.48 / 0.75', '1.79 / 1.12', 'Gross slippages ₹4,762 cr (Q1 ₹5,566 cr); 89% retail'],
    ['Net credit cost (%, company)', '0.45', '0.63', 'Written-off recoveries ₹971 cr (+51% YoY)'],
    ['PCR (%) / all provisions ÷ GNPA (%)', '70 / 164', '70', 'Non-NPA provisions ₹15,860 cr = 1.16% of standard assets'],
    ['Cost to assets (%)', '2.14', '2.20', 'Opex incl. ₹254 cr one-offs (labour code, FCNR); Q1 had ₹271 cr write-backs'],
    ['CET1 / CAR (%)', '14.61 / 16.27', '–', '+23bp CET1 in H1; ₹8,006 cr provisions outside capital (~49bp)'],
    ['RoA / RoE, standalone annualised (%)', '1.38 / 13.30', '–', 'H1: 1.44 / 13.73; consolidated Q2 1.49 / 13.96'],
    ['Book value per share (₹)', '703', '–', '₹612 a year earlier (+15%)'],
    ['FCNR(B) deposits raised (₹ bn)', '1,018', '–', '438 backed by own international-branch loans, 449 by standby LCs'],
    ['Domestic subsidiaries H1 PAT (₹ cr)', '1,210', '–', '+29% YoY; Axis Finance ₹546 cr, Axis AMC ₹370 cr'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Rajeev Mantri, CFO', 'If we net out for that, the NIM for the quarter was at 3.47%, which was 1 basis point higher than the last quarter.', 'call'],
  ['Rajeev Mantri, CFO', 'So overall, structurally, the guidance that we had given on NIM remains unchanged. However ... from a time line perspective, we won\'t be able to specifically guide on how much time frame this will take.', 'call'],
  ['Rajeev Mantri, CFO', 'In Q3 and Q4, you should be able to see some sort of a benefit coming through due to the optimization exercise that we\'ll be doing.', 'call'],
  ['Subrat Mohanty, Executive Director', 'We know that we have to do this balancing act at a faster clip in terms of making sure that we do not further move away from the mix that we are right now and we get back to the above 55% retail mix.', 'call'],
  ['Rajeev Mantri, CFO', 'Directionally, what I can confirm is that we are on the trajectory towards improvement. I think there is some further improvement that also we can expect. Though some portion of this improvement that has come through is also because of the mix.', 'call'],
  ['Subrat Mohanty, Executive Director', 'On credit cards, fee income has been a bit weak. The spend numbers have not been strong.', 'call'],
  ['Subrat Mohanty, Executive Director', 'I think we might get about 6 to 9 months before that comes through. So, we\'ll try and mitigate the impact during that point of time.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS on the model share count.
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
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Cost of funds (bp)', O.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp of loans)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Other income (₹ \'000 cr)', O.otherIncome.map(v => v / 1000), F.otherIncome.map(v => v / 1000)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const cuts = F.pat.map((p, i) => (1 - p / O.pat[i]) * 100), epsCut = `${Math.min(...cuts).toFixed(1)}-${Math.max(...cuts).toFixed(1)}%`;
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const out = {
  symbol: 'AXISBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'FCNR-fuelled growth, thinner margin; credit cost the bright spot. Estimates broadly unchanged, HOLD retained',
  verdict: `A quality miss on operating profit (−${Math.round((1 - act.op / est.op) * 100)}% vs our path) rescued by lower provisions: PAT ₹${n0(act.pat)} cr was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below us and 1.8% below the poll. Faster loan growth and lower credit cost offset weaker fees and NIM; we trim FY27-29E EPS by ${epsCut}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Balance sheet grew fast but partly optically: advances +23% YoY / +8.9% QoQ to ₹${n0(act.adv)} cr, of which ₹43,800 cr is self-leveraged lending against FCNR(B) deposits (ex that +19% / +5%). Corporate +34% and SME +25% still outrun retail (+10% ex FCNR); the retail share is 54% against management's ">55%" aim.`,
    `NII ₹${n0(act.nii)} cr (+12% YoY, +5% QoQ) was in line with us and 2.7% above the street, but NIM fell 10bp QoQ to 3.36% (3.47% ex the FCNR carry, +1bp). Operating profit ₹${n0(act.op)} cr was ${Math.abs(r1((act.op / est.op - 1) * 100))}% below our path: fees +6% YoY only, trading ₹85 cr (MTM losses), opex +11% QoQ with ₹254 cr of one-offs.`,
    `Asset quality was the positive: provisions ₹${n0(act.prov)} cr (credit cost 0.45% company basis, ${act.cc.toFixed(2)}% on our basis vs ${est.cc.toFixed(2)}% assumed), gross slippage ratio 1.48% (−31bp QoQ), GNPA 1.16% / NNPA 0.35%, written-off recoveries +51% YoY. PAT +38% YoY on a Q2FY26 base hit by the one-time provision.`,
    `What changed: we raise loan growth to 18% / 15% for FY27-28E, add 5bp to cost of funds (FCNR carry), cut credit cost to 0.65% / 0.75% and other income by ₹0.6-1.1k cr. EPS falls ${epsCut}; the SOTP P/B method (1.40x effective on Sep-28E book) is kept.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Axis is a well-capitalised bank growing faster than the system but paying for it in margin, because corporate and SME outgrow retail and deposits stay dear. Q2 reinforced both halves: market share rose on loans and deposits, while reported NIM fell to 3.36%, 44bp below the 3.8% "through-cycle" target, which management again declined to put a date on.',
    'The FCNR(B) window changes the optics more than the economics. ₹1,018 bn raised (8% market share) grossed up both sides of the balance sheet by ~₹43,800 cr and cost 11bp of NIM in Q2; management expects some of it back in Q3-Q4 as dearer NR term deposits are retired, and repo hikes reprice the loan book from Q4. We take only 5bp on cost of funds for FY27-28E and leave yield unchanged.',
    'Credit is better than we assumed: H1 provisions are ~0.6% of loans annualised against our 0.75% for FY27E, slippages are falling across retail and recoveries are strong. We cut FY27E credit cost to 0.65% but keep 0.75% for FY28-29E for the ECL transition. Fees are the soft spot (cards spend, the IRDAI draft on bancassurance commissions): other income comes down ~2-3% a year. Net, PAT moves within ±2.5% and book value barely changes, so the target is near-unchanged.',
  ],
  valuation: {
    rows: [
      ['SOTP P/B (primary)', `${pb.mult.toFixed(2)}x Sep-28E standalone BVPS ₹${n0(pb.metric)} (core 1.25x + subsidiaries ₹137/share)`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E standalone EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged (effective 1.40x P/B on Sep-28E standalone book: core bank 1.25x from Axis's own forward P/B history and the large-bank de-rating, plus subsidiaries at ₹137 a share). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 19-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell 4.2% on the day from ₹1,290. Post-results broker targets run from ₹1,575 (JM Financial, 1.7x FY28E book) to ₹1,700 (Jefferies); every one is above ours, because brokers capitalise the core bank at ~1.7x against our 1.25x (we apply the sector's ~20% de-rating since 2021).`,
    scen: [['Bear', SC.bear.tp, 'Core 1.15x: NIM stays ~3.4%, credit cost ~1.05% with ECL, loans +15%'], ['Base', V.tp, `${pb.mult.toFixed(2)}x Sep-28E book`], ['Bull', SC.bull.tp, 'Core 1.3x: retail mix recovers, NIM toward 3.8%, credit cost ~0.55%']],
  },
  risks: [
    'Margin: NIM recovery from the FCNR carry and mix takes longer; corporate keeps outgrowing retail.',
    'Fees: the IRDAI draft on bancassurance commissions (management: 6-9 months away) and weak card spends.',
    'Credit: unsecured retail and the ECL transition from FY28; credit cost is now below the through-cycle level.',
    'Funding: term-deposit-led growth (CASA ratio 36%) keeps cost of funds high; FCNR(B) deposits reprice or run off after 3-5 years.',
    'Upside risk to our HOLD: the street values the core bank far above our multiple; a re-rating of private banks would lift the stock.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 17-Oct-2026 results, press release, investor presentation and earnings call, results-day news and broker targets, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AXISBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est OP ${Math.round(est.op)} NII ${Math.round(est.nii)} prov ${Math.round(est.prov)}`);
