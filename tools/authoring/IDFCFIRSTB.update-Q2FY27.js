// IDFC First Bank Q2FY27 results update (dated 26-Oct-2026, the trading day after the Saturday 24-Oct-2026 results).
// Writes data/raw/IDFCFIRSTB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/IDFCFIRSTB.json; the old (initiation) estimates from public/frozen/IDFCFIRSTB.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js IDFCFIRSTB && node tools/authoring/IDFCFIRSTB.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDFCFIRSTB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDFCFIRSTB.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IDFCFIRSTB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`IDFCFIRSTB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/IDFCFIRSTB.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). Results, press release and presentation were filed on Saturday
// 24-Oct-2026; the call was held the same day (the transcript was filed on 30-Oct; quotes are cited to the call).
const SRC = {
  ppt: { t: 'IDFC First Bank Q2FY27 investor presentation, filed with NSE/BSE 24-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/9caec708-657c-4b43-bae3-26b9a4bf5ec3.pdf' },
  call: { t: 'IDFC First Bank Q2FY27 earnings call, 24-Oct-2026 (V. Vaidyanathan, MD & CEO; Sudhanshu Jain, CFO)', url: 'https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/financial-results/Concall-Recording-of-IDFC-FIRST-Bank-Q2-FY27-Results.mp3' },
  news: { t: 'Kotak Neo news, results day 24-Oct-2026 (PAT ₹1,045 cr, asset quality)', url: 'https://www.kotakneo.com/news/stocks/idfc-first-bank-q2-results-net-profit-income-asset-quality/' },
  isec: { t: 'ICICI Securities Q1FY27 result note, 28-Jul-2026 (BUY, target ₹100; latest broker target found)', url: 'https://mailcontent.icicidirect.com/mailcontent/idirect_idfcfirst_q1fy27.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/IDFCFIRSTB/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, with the remaining three quarters
// split in proportion to average loans on the initiation's path (Jun-26 ₹3,01,731 cr compounding evenly to the
// FY27E Mar-27 ₹3,43,963 cr). Tax 25%. Company (standalone) basis, as in the deck.
const jun = 301731, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 11051, nii: 5972, fee: 2128, tr: 181, opex: 5729, prov: 1144, pat: 1075, adv: jun, dep: 311892, nim: 5.96, gnpa: 1.52, nnpa: 0.44, cc: 1.53, casa: 50.1 };
q1.op = q1.nii + q1.fee + q1.tr - q1.opex; q1.core = q1.op - q1.tr;
const est = {
  nii: (O.nii[0] - q1.nii) * sh2, fee: (O.feeIncome[0] - q1.fee) * sh2, tr: (O.otherIncome[0] - q1.tr) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.op = est.nii + est.fee + est.tr - est.opex; est.core = est.op - est.tr; est.pat = (est.op - est.prov) * 0.75;
const act = { ii: 11922, nii: 6184, fee: 2285, tr: 11, opex: 5942, op: 2539, core: 2527, prov: 1137, pat: 1045, adv: 343353, dep: 348583, nim: 5.58, gnpa: 1.32, nnpa: 0.40, cc: 1.38, casa: 48.4 };
const y = { ii: 9937, nii: 5113, fee: 1836, tr: 56, opex: 5124, op: 1880, core: 1825, prov: 1452, pat: 352, adv: 262692, dep: 276771, gnpa: 1.86, nnpa: 0.53, casa: 48.6 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Fee & other income (₹ cr)', a: act.fee, e: est.fee, c: null, y: y.fee, q: q1.fee, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)})`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Core operating profit, ex trading (₹ cr)', a: act.core, e: est.core, c: null, y: y.core, q: q1.core, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, favourable)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'Net loans incl. credit investments (₹ cr)', a: act.adv, e: est.adv, c: null, y: y.adv, q: q1.adv, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: act.dep, e: null, c: null, y: y.dep, q: q1.dep, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: null, q: q1.nim, f: 'n2', bp: true },
    { k: 'Credit cost, % avg. funded assets (company)', a: act.cc, e: null, c: null, y: null, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: q1.nnpa, f: 'n2', bp: true },
    { k: 'CASA ratio, quarterly average (%)', a: act.casa, e: null, c: null, y: y.casa, q: q1.casa, f: 'n1', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average loans on the initiation's path (Q2 share ${r1(sh2 * 100)}%; loans +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at a 25% tax rate. Opex and provisions: our estimate is in the row label (the page tags higher as a beat): opex ${r1((act.opex / est.opex - 1) * 100)}% vs our path (in line), provisions ${Math.abs(r1((act.prov / est.prov - 1) * 100))}% below (favourable). Loans include ₹24,885 cr lent against FCNR(B) deposits through the IBU (ex these ₹3,18,468 cr, ${r1((318468 / est.adv - 1) * 100)}% vs our path). Q1 NIM 5.96% incl. ~6bp of interest on an income-tax refund (5.90% ex). No PAT/NII poll was found for this bank; consensus left blank.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" with "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan and liability segments with plain QoQ / YoY growth, labelled in the row.
const ops = {
  verticals: [
    ['Loans: total (net of IBPC)', 13.6, 30.1], ['Loans: ex FCNR(B)-backed, gross of IBPC', 5.7, 22.2], ['Loans: retail finance', 18.1, 35.4], ['Loans: retail ex FCNR(B)-backed', 4.2, 19.5],
    ['Loans: mortgages', 2.8, 8.7], ['Loans: vehicle', 3.9, 17.3], ['Loans: consumer', 4.3, 25.3], ['Loans: credit cards', 3.1, 14.3],
    ['Loans: rural finance', 3.4, 7.2], ['Loans: microfinance', 1.9, -6.6], ['Loans: MSME', 8.2, 26.8], ['Loans: wholesale', 9.4, 33.5],
  ],
  geos: [
    ['Deposits: total', 11.8, 25.9], ['Deposits: customer', 14.0, 26.9], ['Deposits: customer ex FCNR(B)', 2.5, 14.1], ['Deposits: CASA (period end)', 4.7, 19.8],
    ['Fee & other income', 7.4, 24.5], ['Operating expenses', 3.7, 16.0], ['Core operating profit', 6.6, 38.5], ['Provisions', -0.6, -21.7],
  ],
  kpis: [
    ['NIM, reported (%)', '5.58', '5.96', '−32bp ex the Q1 tax-refund interest: FCNR loans −16bp, excess liquidity −7bp, days −4bp, mix −5bp; Q4 seen at ~5.8%'],
    ['FCNR(B) deposits raised (₹ cr)', '34,390', '–', '~US$3.6 bn, 3-5 year tenor; ₹24,885 cr lent on via the IBU; ~1% cheaper than domestic deposits all-in'],
    ['CASA ratio, average / period end (%)', '48.4 / 47.6', '50.1', 'Diluted by FCNR(B) term money; average CASA +23.3% YoY'],
    ['GNPA / NNPA (%)', '1.32 / 0.40', '1.52 / 0.44', 'Ex FCNR leverage 1.42 / 0.43; PCR 70.1%'],
    ['Credit cost, % avg. funded / total assets', '1.38 / 1.01', '1.53 / 1.13', '1.30% ex ₹100 cr standard provision on FCNR loans; ₹515 cr contingency kept'],
    ['SMA-1+2, RAM book (%)', '0.72', '0.77', 'Bank level 0.58% (0.62%); collection efficiency 99.5%'],
    ['Cost-to-income, ex trading (%)', '70.2', '70.7', 'H1 incremental C:I 55%; opex +16% YoY vs core income +22%'],
    ['RoA, reported / core (%)', '0.93 / 0.92', '1.06 / 0.88', 'Core PAT ₹1,036 cr (+15.5% QoQ)'],
    ['CET1 / CRAR (%)', '13.00 / 14.67', '13.33 / 15.05', 'RWA +4.9% QoQ; −33bp CET1 in the quarter'],
    ['Book value per share (₹)', '57.34', '55.05 (Mar-26)', 'Net worth ₹49,445 cr'],
    ['Credit cards in force (m)', '5.0', '–', 'Card book ₹9,875 cr, +14.3% YoY'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['V. Vaidyanathan, MD & CEO', 'So if you look at it like that, it shows 30%, but actually think of it more like 22%.', 'call'],
  ['V. Vaidyanathan, MD & CEO', 'The loan growth continues strong at least 20% is clearly in a visibility.', 'call'],
  ['Sudhanshu Jain, CFO', 'Just in terms of how do we see NIMs going forward, we see this recovering to approximately 5.8% by Q4.', 'call'],
  ['V. Vaidyanathan, MD & CEO', 'On the credit cost, we have now come down to about 1.3% or so of the loans or about 1% of assets ... we are very cautious about it because Q3, Q4, El Nino full effect is yet to show.', 'call'],
  ['Sudhanshu Jain, CFO', 'If this has to come, this will definitely reduce our fee income. But we feel that, to a large extent, the impact can be offset by the expected repo increase and the FCNR benefit.', 'call'],
  ['V. Vaidyanathan, MD & CEO', 'I always said that we\'ll be in kissing distance of 1% ROA. It looks like we will get there.', 'call'],
  ['V. Vaidyanathan, MD & CEO', 'Our own blended cost of funds of FY28, don\'t take it as a guidance ... should be able to manage about 5 basis points.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates (EPS must stay rows[4]: the page sidebar reads it): old = 30-Sep initiation model (public/frozen), new = this build. EPS on the model share count.
const ppop = X => X.nii.map((v, i) => v + X.feeIncome[i] + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Loan (AUM) growth (%)', O.aumGrowth, F.aumGrowth],
    ['Fee & other income (₹ cr)', O.feeIncome.map(Math.round), F.feeIncome.map(Math.round)],
    ['Yield on AUM (bp)', O.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Opex ÷ AUM (bp)', O.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
    ['Credit cost (bp of AUM)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const ch = F.pat.map((p, i) => (p / O.pat[i] - 1) * 100), epsUp = `${Math.min(...ch).toFixed(0)}-${Math.max(...ch).toFixed(0)}%`;
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const out = {
  symbol: 'IDFCFIRSTB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Credit cost falls faster than we assumed; FCNR money muddies the margin, not the earnings. EPS up, BUY retained',
  verdict: `A beat on PAT (₹${n0(act.pat)} cr, +${r1((act.pat / est.pat - 1) * 100)}% vs our path) from lower provisions and stronger fees; NII and opex were in line. We raise FY27-29E EPS by ${epsUp}; book value moves little, so the target stays ₹${n0(V.tp)} on 1.75x Sep-28E book. At ₹${r1(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Loans +30% YoY / +14% QoQ to ₹${n0(act.adv)} cr, but ₹24,885 cr of that is lending against FCNR(B) deposits raised in Q2; the core book grew +5.7% QoQ / +22% YoY, in line with "20% plus". Deposits +26% YoY; ex FCNR customer deposits grew only 2.5% QoQ as the bank cut costly money.`,
    `NII ₹${n0(act.nii)} cr (+21% YoY, +3.5% QoQ; +4.5% ex Q1's tax-refund interest) matched our path, but reported NIM fell 32bp to 5.58% as the FCNR loans and surplus liquidity swelled the denominator. Management sees ~5.8% by Q4 with two more repo hikes assumed.`,
    `Asset quality was the positive: provisions ₹${n0(act.prov)} cr were ${Math.abs(r1((act.prov / est.prov - 1) * 100))}% below our path; credit cost 1.38% of funded assets (1.30% ex FCNR), GNPA 1.32% / NNPA 0.40%, SMA-1+2 down to 0.72% of the RAM book. Core PAT crossed ₹1,000 cr (₹1,036 cr) with RoA 0.93%.`,
    `What changed: FY27E credit cost cut to ~1.45% of core loans (was 1.6%) and fees raised; we add the FCNR book to AUM (FY27E growth 31%, was 20%). EPS +${epsUp}; CET1 slipped 33bp to 13.0%, so capital is the constraint to watch.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was operating leverage: opex growing ~500bp slower than income, with credit cost normalising after the microfinance cycle. Q2 delivered both: core cost-to-income fell to 70.2% (H1 incremental 55%), core operating profit rose 38.5% YoY, and provisions fell 22% YoY. That moves FY27 RoA to about 1%, which management had called "kissing distance".',
    'The FCNR(B) window changes the optics more than the economics. ₹34,390 cr was raised at ~1% below domestic deposit cost, and ₹24,885 cr was lent back to the depositors through the IBU at a thin spread: it adds to loans and NII but cuts NIM, opex/assets and credit cost/assets. We now carry it in AUM, so our ratios per ₹ of AUM all fall; on the core book our FY27E NIM (~5.8% exit) and cost growth are close to the initiation.',
    `Where we are more cautious than management: the El Nino and the drought in Maharashtra and Karnataka (the bank's rural and microfinance book), the IRDAI paper on bancassurance commissions from FY28 (we cut FY28E fees by ~₹300 cr), and capital. At ~20% core growth and an ROE of ${r1(F.roe[0])}-${r1(F.roe[2])}%, CET1 keeps falling (13.0% now); a raise in FY28-29 remains likely but is not in our base case.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${r1(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged (1.75x P/B on Sep-28E book: own forward P/B median × the bank set's re-rating, set at initiation). Higher earnings lift Sep-28E book only ~1%, so the target stays ₹${n0(V.tp)} (rounded to ₹5), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${r1(M.price.last)}. The stock had fallen 11% since initiation (₹81.4) into the results and slipped 0.8% on 26-Oct from ₹72.3. The justified P/B and residual-income cross-checks remain far below (₹${Math.round(jpb.value)}-${Math.round(ri.value)}) because ROE is still below the 13.7% cost of equity: the target depends on the market keeping the bank-set multiple. No post-results broker target was found by 26-Oct; the latest we have is ICICI Securities' ₹100 (BUY, 1.55x FY28E book, 28-Jul-2026), below ours.`,
    scen: [['Bear', SC.bear.tp, '1.0x: unsecured / rural stress returns, credit cost ~2%, loans +14-15%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.85x: faster operating leverage, credit cost ~1.1-1.2%, ROE ~13-14% by FY29']],
  },
  risks: [
    'Credit: El Nino and drought in Maharashtra / Karnataka hit rural, microfinance and small-business borrowers; credit cost is now at an all-time low for the bank.',
    'Capital: CET1 13.0% and falling ~1pp a year at 20% growth; an equity raise would dilute EPS and book per share.',
    'Fees: the IRDAI consultation paper on insurance commissions (from FY28) and card regulation.',
    'Rates: management\'s NIM path assumes two more 25bp repo hikes; a pause delays the recovery, faster deposit repricing erodes it.',
    'FCNR(B) deposits (3-5 years) reprice or run off at maturity; hedging cost and rupee moves.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results, investor presentation and earnings call, results-day news, and the 26-Oct closing price (Screener.in daily series). The call transcript was filed on 30-Oct; quotes are from the call as held.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IDFCFIRSTB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} fee ${Math.round(est.fee)} opex ${Math.round(est.opex)} prov ${Math.round(est.prov)} core ${Math.round(est.core)}`);
