// IndusInd Bank Q2FY27 results update (dated 26-Oct-2026, the trading day after the Friday 23-Oct-2026 results,
// released after market hours, with the earnings call the same evening).
// Writes data/raw/INDUSINDBK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/INDUSINDBK.json; the old (initiation) estimates from public/frozen/INDUSINDBK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js INDUSINDBK && node tools/authoring/INDUSINDBK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDUSINDBK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDUSINDBK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INDUSINDBK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`INDUSINDBK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/INDUSINDBK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v))}%`;

// Sources (all public by the 26-Oct-2026 close). The bank's own site and the exchange PDFs were not fetched: figures
// are the filed results as reported on results day; the call was held on 23-Oct-2026 (transcript filed later).
const SRC = {
  pr: { t: 'IndusInd Bank Q2FY27 results, press release and investor presentation, filed with NSE/BSE 23-Oct-2026, as reported by Business Today (23-Oct-2026, 17:01 IST) and InvestyWise (23-Oct-2026)', url: 'https://www.businesstoday.in/markets/stocks/story/indusind-bank-q2-profit-at-rs-1242-crore-nii-up-4-yoy-563338-2026-10-23' },
  psu: { t: 'PSU Connect, 23-Oct-2026 (consolidated results: provisions, EPS, CET1, H1)', url: 'https://www.psuconnect.in/financial/indusind-bank-q2-results-pat-at-1-242-cr-gross-npa-improves-to-2-73' },
  call: { t: 'IndusInd Bank Q2FY27 earnings call, 23-Oct-2026 (call summaries: Sovrenn, Quartr; lines below are as reported, not transcript quotes)', url: 'https://www.sovrenn.com/knowledge/indusind-bank-q2-fy27-concall-loan-growth-in-line-with-system-outlook' },
  pl: { t: 'PL Capital, IndusInd Bank Q2FY27 result update, 24-Oct-2026 (PPOP 5.3% above PL estimate; TP ₹1,100)', url: 'https://www.plindia.com/pl-research/indusind-bank-iib-in-q2fy27-result-update-growth-back-in-reckoning-casa-accretion-a-key-upgrade-to-buy/' },
  uv: { t: 'Univest, brokerages on IndusInd Bank after Q2 (26-Oct-2026 trading; HSBC, Jefferies, Bernstein, CLSA, UBS, Macquarie)', url: 'https://univest.in/blogs/indusind-bank-shares-rise-over-2-percent-after-q2-results-should-you-buy-sell-or-hold-brokerages-weigh-in-check-target-price' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (23-Oct ₹835.00; 26-Oct ₹844.50)', url: 'https://www.screener.in/company/INDUSINDBK/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, the remaining three quarters split
// in proportion to average advances on the initiation's loan path (Jun-26 ₹3,26,274 cr compounding evenly to the
// FY27E Mar-27 ₹3,53,776 cr: +2.7% a quarter). Tax 25.3% (initiation FY27E).
const jun = 326274, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 11310, ie: 6625, oi: 1787, opex: 3698, prov: 1384, pat: 1037, eps: 13.31, adv: jun, nim: 3.57, gnpa: 3.25, nnpa: 0.95 };
q1.nii = q1.ii - q1.ie; q1.op = q1.nii + q1.oi - q1.opex; q1.cc = q1.prov * 4 / ((jun + 315871) / 2) * 100;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pat = (est.op - est.prov) * (1 - 0.253); est.eps = est.pat / sh;
est.cc = est.prov * 4 / avg[0] * 100;
const act = { ii: 11796, ie: 7227, oi: 2248, opex: 3943, prov: 1223, pat: 1242, eps: 15.94, adv: 363104, nim: 3.23, gnpa: 2.73, nnpa: 0.83 };
act.nii = act.ii - act.ie; act.op = act.nii + act.oi - act.opex; act.cc = act.prov * 4 / ((act.adv + jun) / 2) * 100;
const y = { nii: 11609 - 7199, oi: 1651, opex: 4013, pat: -437, eps: -5.61, nim: 3.32, gnpa: 3.60, nnpa: 1.04 };
y.op = y.nii + y.oi - y.opex; y.prov = y.op + 584;
const consOp = act.op / 1.053; // PL Capital: PPOP 5.3% above its estimate
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, adverse)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: consOp, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, favourable)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: null, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: null, q: jun, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. loans (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `Consolidated (bank + Bharat Financial Inclusion). GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; loans +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at 25.3% tax. Opex, provisions and credit cost: our estimate is in the row label (the page tags higher as a beat), so opex ${pc((act.opex / est.opex - 1) * 100)} vs our path (adverse), provisions ${pc((act.prov / est.prov - 1) * 100)} (favourable), credit cost ${Math.round((est.cc - act.cc) * 100)}bp below (favourable). Q2FY26 was a loss (PAT −₹437 cr, EPS −₹5.61): YoY not meaningful. Net advances +11% YoY (company; Sep-25 base not in our sources) and +6.2% QoQ excluding loans funded by FCNR(B) deposits (PL Capital). Q1FY27 interest income included ₹284 cr of interest on an income-tax refund (normalised Q1 NIM 3.35%, PAT ₹824 cr). Consensus: PPOP implied by PL Capital's "5.3% beat"; no PAT poll found.`,
  src: [SRC.pr, SRC.psu, SRC.scr, SRC.pl],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan and deposit lines with plain QoQ / YoY growth (%), labelled in the row.
const ops = {
  verticals: [
    ['Loans: net advances (period end)', r1((act.adv / jun - 1) * 100), 11.0], ['Loans: average advances ex FCNR(B)', 6.0, null],
    ['Loans: net advances ex FCNR(B)-funded', 6.2, null], ['Loans: mid-market and SME', 13.0, null], ['Loans: micro loans (₹17,571 cr)', 8.0, null],
  ],
  geos: [
    ['Deposits: total (₹4,28,832 cr)', null, 10.1], ['Deposits: retail', 12.0, null], ['Deposits: affluent and NRI (~₹1.05 lakh cr)', 23.0, null],
    ['Other income', 25.8, 36.2], ['Operating expenses', 6.6, -1.7], ['Operating profit (PPOP)', r1((act.op / q1.op - 1) * 100), r1((act.op / y.op - 1) * 100)],
  ],
  kpis: [
    ['NIM, reported (%)', '3.23', '3.57', 'Q1 normalised 3.35% (ex tax-refund interest): −12bp on FCNR(B) mobilisation and repo pass-through'],
    ['Cost of deposits (%)', '5.96', '5.95', 'Certificates of deposit 3.3% of deposits (Q1 5.9%)'],
    ['Gross slippage ratio (%)', '1.8', '2.1', 'Q2FY26 3.0%; micro-loan net slippage 2.2% annualised (Q1 3.4%)'],
    ['GNPA / NNPA (%)', '2.73 / 0.83', '3.25 / 0.95', 'PCR 70.2% (Q2FY26 71.8%)'],
    ['Credit cost, our basis (%)', act.cc.toFixed(2), q1.cc.toFixed(2), 'Provisions ₹1,223 cr, −12% QoQ, −54% YoY'],
    ['RoA / RoE, annualised (%)', '0.87 / 7.37', '–', 'FY27 exit RoA ambition 1%; medium term 1.75-1.80%'],
    ['CRAR / Tier 1 (%)', '16.59 / 15.55', '–', 'Sep-25 CRAR 17.10%; net worth ₹65,985 cr'],
    ['Average LCR (%)', '127', '–', 'Q2FY26 132%'],
    ['Wholesale bank fees (₹ cr)', '446', '–', 'Non-interest income ₹2,248 cr, +26% QoQ'],
    ['Network and people', '100 branches in H2', '–', '~4,300 employees added, mainly sourcing; ~3.6 lakh new-to-bank accounts (+12% QoQ)'],
  ],
  src: [SRC.pr, SRC.call, SRC.pl],
};

const quotes = [
  ['Rajiv Anand, MD & CEO (press release)', 'Q2 reflects the growing strength of the IndusInd Bank franchise.', 'pr'],
  ['Rajiv Anand, MD & CEO (as reported)', 'We are focusing on granular growth rather than pushing growth just due to available liquidity.', 'call'],
  ['Rajiv Anand, MD & CEO (as reported)', 'We will pay down high-cost deposits when opportunities exist and replenish from the market later.', 'call'],
  ['Rajiv Anand, MD & CEO (as reported)', 'We expect to build momentum as we enter the seasonally strong second half.', 'call'],
  ['Management (as reported)', 'Credit cost to asset ratio is expected to further drop due to balance sheet growth.', 'call'],
  ['Management (summary, not a quote)', 'NIM to be recouped over the next two quarters through retail asset growth, liability optimisation and CASA; deposit rates expected to rise in H2; FY27 exit RoA ambition 1%.', 'call'],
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
    ['Yield on advances, our basis (%)', O.yieldOnAum, F.yieldOnAum],
    ['Credit cost (bp of loans)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Other income (₹ \'000 cr)', O.otherIncome.map(v => v / 1000), F.otherIncome.map(v => v / 1000)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const chg = F.pat.map((p, i) => (p / O.pat[i] - 1) * 100);
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'INDUSINDBK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth is back and credit is cleaner; the margin paid for it. FY27E EPS +${Math.round(chg[0])}%, ${rating} retained`,
  verdict: `A beat on profit, not on quality of earnings: PAT ₹${n0(act.pat)} cr was ${pc((act.pat / est.pat - 1) * 100)} vs our path on other income (${pc((act.oi / est.oi - 1) * 100)}) and lower provisions, while NII was only in line (${pc((act.nii / est.nii - 1) * 100)}): an 11% QoQ jump in loans was offset by NIM falling to 3.23%. We raise FY27E EPS ${pc(chg[0])} (FY28-29E ${pc(chg[1])} / ${pc(chg[2])}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `Loan growth came back fast: net advances ₹${n0(act.adv)} cr, +11% YoY and +${r1((act.adv / jun - 1) * 100)}% QoQ (+6.2% excluding loans funded by FCNR(B) deposits), with mid-market/SME +13% and micro loans +8% QoQ. Deposits ₹4,28,832 cr (+10% YoY), affluent/NRI +23% QoQ; certificates of deposit cut to 3.3% of deposits.`,
    `The cost was margin: NII ₹${n0(act.nii)} cr (+4% YoY, −2% QoQ) was ${pc((act.nii / est.nii - 1) * 100)} vs our path; NIM 3.23% (Q1 3.57%, 3.35% normalised) on low-yield FCNR(B)-funded lending and repo pass-through. Other income ₹${n0(act.oi)} cr (+26% QoQ) carried PPOP to ₹${n0(act.op)} cr (+40% YoY), ${pc((act.op / est.op - 1) * 100)} vs us and ~5% above PL Capital.`,
    `Credit is improving: provisions ₹${n0(act.prov)} cr (−54% YoY; credit cost ${act.cc.toFixed(2)}% on our basis vs ${est.cc.toFixed(2)}% assumed), gross slippage 1.8% (Q1 2.1%), micro-loan net slippage 2.2% (3.4%), GNPA 2.73% / NNPA 0.83%. PAT ₹${n0(act.pat)} cr (Q2FY26 loss ₹437 cr); RoA 0.87%.`,
    `What changed: FY27E loan growth 18% (was 12%), yield −15bp, other income +₹0.8k cr, credit cost 1.5% (was 1.6%): FY27E PAT ${pc(chg[0])}; FY28-29E almost unchanged (lower yield and the bancassurance-fee risk offset a bigger book). Method and multiple (1.9x Sep-28E book) unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a repair story: a bank whose franchise survived the FY25 accounting break, now run by new management for steadier, lower-risk earnings, with RoA rebuilt toward 1% by credit cost falling and growth resuming. Q2 moved both levers the right way: provisions fell to ~1.4% of loans and the book grew 11% in a quarter. PAT is now running at ~₹5,000 cr a year, above our FY27E.',
    'The quality of the growth is the debate. Roughly half of the QoQ loan growth is lending funded by FCNR(B) deposits, which earns a thin spread and cost NIM ~12bp; the core book grew ~6%, led by wholesale and SME rather than the higher-yielding vehicle and micro lines. Management guides to NIM recovery over Q3-Q4 (retail mix, paying down dear deposits, CASA) but also to higher deposit rates in H2. We take only part of it: yield on our basis 13.65% for FY27E (H2 ~13.4%), 10bp below the initiation for FY28-29E.',
    `Other income was the surprise (+36% YoY, wholesale fees ₹446 cr). We lift FY27E to ₹8,300 cr but trim FY28-29E growth to ~8-11% because the IRDAI draft on bancassurance commissions (flagged by Jefferies and PL Capital) hits a fee line IndusInd depends on. Net: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(O.pat[0])} cr) implies H2 at ~₹${n0((F.pat[0] - 2279) / 2)} cr a quarter, below Q2's ₹1,242 cr, so we leave room for NIM to stay low; FY28-29E PAT barely moves and Sep-28E book is ₹${n0(pb.metric)} (was ₹${n0(FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric)}).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${n0(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.9x P/B on Sep-28E book, the house rule (IndusInd's own one-year-forward P/B median since Apr-2021, 1.4x, times the mid-size bank set's re-rating). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 1.1% on the day from ₹835 (23-Oct). Post-results broker targets run from ₹760 (Macquarie, Underperform) to ₹1,180 (HSBC, Buy), with Jefferies ₹1,130, PL Capital ₹1,100 (1.1x Sep-28E ABV), Bernstein ₹1,000, CLSA ₹910 and UBS ₹870. Our target is far above every one: the street capitalises IndusInd at ~1.0-1.3x book against our 1.9x, because the house rule ignores the stock's own de-rating since the FY25 break. The cross-checks (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}, P/E ₹${n0(pe.value)}) sit with the street; our bear case (₹${n0(SC.bear.tp)}, 1.1x) is the value the street underwrites.`,
    scen: [['Bear', SC.bear.tp, '1.1x: NIM stays ~3.2%, a vehicle or micro-loan stress round lifts credit cost to ~2%, growth slows to 8-10%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.2x: retail and micro growth restore NIM toward 3.6%, credit cost ~1.1-1.4%, RoA past 1.1% in FY28']],
  },
  risks: [
    'Margin: NIM recovery depends on retail mix and paying down dear deposits; FCNR(B)-funded lending and higher H2 deposit rates may keep NIM near 3.2%.',
    'Fees: the IRDAI draft on bancassurance commissions; Q2 other income may not repeat.',
    'Credit: vehicle and micro-loan slippages are seasonal and cyclical; the ECL transition on 1-Apr-2027 needs a one-time provision.',
    'Governance and regulation: new legacy findings or regulatory action would hurt deposits and the multiple.',
    'Valuation: our 1.9x P/B target sits ~60% above the highest broker target; a market that keeps the post-break discount caps the stock near our bear case.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release and investor presentation (as reported on results day), the 23-Oct-2026 earnings call (as summarised; management lines marked "as reported" are not transcript quotes), PL Capital\'s 24-Oct-2026 result note, broker targets published by 26-Oct-2026, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDUSINDBK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est OP ${Math.round(est.op)} NII ${Math.round(est.nii)} OI ${Math.round(est.oi)} prov ${Math.round(est.prov)} cc ${est.cc.toFixed(2)} vs ${act.cc.toFixed(2)}; PAT chg ${chg.map(r1).join('/')}`);
