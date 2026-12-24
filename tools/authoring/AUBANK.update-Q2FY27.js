// AU Small Finance Bank Q2FY27 results update (dated 26-Oct-2026, the trading day after the Saturday 24-Oct-2026 results).
// Writes data/raw/AUBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AUBANK.json; the old (initiation) estimates from public/frozen/AUBANK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js AUBANK && node tools/authoring/AUBANK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AUBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AUBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'AUBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`AUBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/AUBANK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 26-Oct-2026 close). Results, press release and presentation were filed on Saturday
// 24-Oct-2026; the call was held the same evening (transcript posted on au.bank.in).
const SRC = {
  pr: { t: 'AU Small Finance Bank Q2FY27 results and press release, 24-Oct-2026 (as carried by Equitybulls, 24-Oct-2026 16:01 IST)', url: 'https://www.equitybulls.com/news/377648/au-small-finance-bank-delivers-strong-performance-for-q2-and-h1-fy-2026-27-with' },
  call: { t: 'AU Small Finance Bank Q2FY27 earnings call, 24-Oct-2026 (transcript on au.bank.in)', url: 'https://www.au.bank.in/pdfs/quaterly-compliance/2026-27/q2/Q2FY27-Transcript.pdf' },
  q1: { t: 'AU Small Finance Bank Q1FY27 press release, 25-Jul-2026 (Q1 opex ₹1,949 cr, provisions ₹371 cr)', url: 'https://www.au.bank.in/pdfs/quaterly-compliance/2026-27/Q1FY27-Press-release.pdf' },
  bt: { t: 'Business Today, 26-Oct-2026 11:59 IST (share move; Nuvama, JM Financial, MOFSL views and targets)', url: 'https://www.businesstoday.in/markets/stocks/story/why-au-small-finance-bank-shares-slumped-post-q2-fy27-earnings-563582-2026-10-26' },
  lv: { t: 'Lapaas Voice, 26-Oct-2026 14:38 IST (Jefferies, MOFSL targets; Emkay PAT view)', url: 'https://lapaasvoice.com/au-small-finance-bank-shares-tumble-10-after-q2-results-but-brokerages-see-up-to-37-upside/' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price (26-Oct-2026 ₹869.00)', url: 'https://www.screener.in/company/AUBANK/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, the remaining three quarters split in
// proportion to average net advances on the initiation's loan path (Jun-26 ₹1,38,572 cr compounding evenly to the
// FY27E Mar-27 ₹1,65,159 cr). Tax 25.2% (the initiation's rate).
const jun = 138572, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 5303, ie: 2607, nii: 2696, oi: 689, opex: 1949, prov: 371, pat: 796, eps: 10.63, glp: 144250, nim: 5.9, cof: 6.48, gnpa: 2.10, nnpa: 0.76 };
q1.op = q1.nii + q1.oi - q1.opex;
q1.cc = q1.prov * 4 / ((jun + 134276) / 2) * 100;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pat = (est.op - est.prov) * (1 - 0.252); est.eps = est.pat / sh;
est.cc = est.prov * 4 / avg[0] * 100;
// Net advances at Sep-26 are not in the press release: derived from gross advances ₹1,50,291 cr, GNPA 1.99% and NNPA 0.81%.
const sepAdv = 150291 * (1 - 0.0199) / (1 - 0.0081);
const act = { ii: 5612, ie: 2792, nii: 2820, oi: 770, opex: 2077, prov: 359, pat: 858, eps: 11.42, glp: 153769, adv: sepAdv, nim: 5.8, cof: 6.41, gnpa: 1.99, nnpa: 0.81 };
act.op = act.nii + act.oi - act.opex;
act.cc = act.prov * 4 / ((sepAdv + jun) / 2) * 100;
const y = { nii: 2144, oi: 713, opex: 1647, prov: 481, pat: 561, eps: 7.52, glp: 153769 / 1.251, nim: 5.5, cof: 6.83, gnpa: 2.41, nnpa: 0.88 };
y.op = y.nii + y.oi - y.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, adverse)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, favourable)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances, derived (₹ cr)', a: act.adv, e: est.adv, c: null, y: null, q: jun, f: 'n0' },
    { k: 'Gross loan portfolio (₹ cr)', a: act.glp, e: null, c: null, y: y.glp, q: q1.glp, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true },
    { k: 'Cost of funds, reported (%)', a: act.cof, e: null, c: null, y: y.cof, q: q1.cof, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. net advances (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average net advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; advances +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at 25.2% tax. Opex, provisions and credit cost: our estimate is in the row label (the page tags a higher figure as a beat), so opex was ${r1(chg(act.opex, est.opex))}% above our path (adverse) and provisions ${Math.abs(r1(chg(act.prov, est.prov)))}% below (favourable). Net advances derived from gross advances ₹1,50,291 cr (+27.9% YoY) less NPA provisions implied by GNPA/NNPA. Other income includes treasury ₹34 cr (Q1 ₹9 cr); core other income ₹736 cr (+16% YoY). No published consensus found: Nuvama called PAT in line, Emkay ~2% below its estimate.`,
  src: [SRC.pr, SRC.q1, SRC.scr, SRC.bt, SRC.lv],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan books and deposits/fees with plain QoQ / YoY growth, labelled in the row.
const ops = {
  verticals: [
    ['Loans: gross loan portfolio', 6.6, 25.1], ['Loans: retail secured (66% of book)', 5, 22], ['Loans: wheels (~₹51,000 cr)', 6, 27], ['Loans: mortgages (MBL + housing)', 2, 12],
    ['Loans: gold (~₹4,700 cr)', 4, 102], ['Loans: commercial banking (~₹35,300 cr)', 8, 39], ['Loans: inclusive banking (MFI)', 6, 23], ['Loans: digital unsecured', 14, 23], ['Loans: personal loans', 31, 81],
  ],
  geos: [
    ['Deposits: total', 8.1, 28.6], ['Deposits: CASA', 11, 29.1], ['Deposits: current account', null, 55], ['Deposits: savings account', null, 23],
    ['Disbursements', null, 33], ['Core other income (fees)', r1(chg(736, 680)), 16], ['Transaction banking and forex income', null, 51], ['Core PPOP', r1(chg(1480, 1426)), 31],
  ],
  kpis: [
    ['NIM, reported (%)', '5.8', '5.9', '−9bp QoQ: higher investments share of assets, one extra day (3-4bp); loan spreads stable (yield −9bp, CoF −7bp)'],
    ['Cost of funds (%)', '6.41', '6.48', '−43bp YoY; helped by transactional CA balances and system liquidity'],
    ['CASA ratio (%)', '29.5', '28.8', 'CA +55% YoY, SA +23%; ~US$230 m FCNR raised (limited overseas footprint)'],
    ['Slippage ratio (%)', '2.6', '–', '3.3% a year ago; Q2 includes the six-monthly tractor billing cycle'],
    ['Credit cost incl. CGFMU premium (%)', '0.8', '–', 'H1 0.81% (0.73-0.74% ex CGFMU) vs ~0.9% guided; Q2FY26 1.2%'],
    ['PCR incl. technical write-offs (%)', '83', '–', 'Nuvama: specific PCR down to ~60%'],
    ['Cost-to-assets ex CGFMU premium (%)', '3.9', '4.0', '~2,400 employees, 45 deposit branches, 100+ asset centres added'],
    ['RoA / RoE, annualised (%)', '1.7 / 16.1', '–', 'H1: 1.7 / 15.8; Q2FY26 1.4 / 12.4'],
    ['Credit-deposit ratio / average LCR (%)', '80 / 116', '–', 'CD ratio adjusted for DFI refinance; 79% of deposits "stable"'],
    ['MFI collection efficiency (%)', '99.6', '99.6', '99% of the MFI book covered by CGFMU'],
    ['Touchpoints / employees', '3,103 / ~61,000', '2,920', 'ICRA outlook raised to Positive (AA), 1-Oct-2026'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Gaurav Jain, CFO', 'Sequentially, margin declined by 9 bps to 5.8% driven by higher share of investments to total assets and seasonality.', 'call'],
  ['Gaurav Jain, CFO', 'Operating leverage continues to play out on underlying basis ... We expect cost to assets ratio to improve YoY on a full year basis.', 'call'],
  ['Sanjay Agarwal, MD & CEO', 'If the country is growing this year in the range of 10%, then we are expecting around 25% plus.', 'call'],
  ['Sanjay Agarwal, MD & CEO', 'Our six-monthly credit cost is around 73 bps or 74 bps (81 bps including CGFMU premium). We have given a guidance of close to 90 bps, so we have enough room for any kind of vulnerabilities or one-off.', 'call'],
  ['Sanjay Agarwal, MD & CEO', 'Let\'s see how quarter three behaves because whatever will be there will come in the quarter three. I do not expect any surprises in quarter four.', 'call'],
  ['Management, Q&A', 'This 30% floating rate book, the recent repo hike that has happened of 25 basis points, that\'ll get transmitted over the next 3 to 4 months.', 'call'],
  ['Management, Q&A', 'Clearly, there will be some headwind from this insurance fee income consultation paper ... There are other fee pools which will help offset some of the headwinds.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS (row 4, read by the page's
// side panel) on the model share count.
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
    ['Cost of funds (bp)', O.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Opex ÷ avg. advances (bp)', O.opexPct.map(v => Math.round(v * 100)), F.opexPct.map(v => Math.round(v * 100))],
    ['Credit cost (bp of advances)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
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
  symbol: 'AUBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth and credit on track; costs and fees the soft spots. FY28-29E EPS cut ~9%, BUY retained after the 9% fall',
  verdict: `PAT ₹${n0(act.pat)} cr (+53% YoY) was in line with our path (${r1(chg(act.pat, est.pat)) >= 0 ? '+' : ''}${r1(chg(act.pat, est.pat))}%), but for the wrong reasons: lower provisions offset higher opex and softer fees. We raise loan growth but add opex, cost of funds and a fee haircut, cutting EPS by ${cuts[0].toFixed(1)}% / ${cuts[1].toFixed(1)}% / ${cuts[2].toFixed(1)}% for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `Growth stayed well ahead of the system: gross loans +25% YoY / +6.6% QoQ (wheels +27%, commercial banking +39%, gold +102%), deposits +29% YoY / +8% QoQ with CASA up 72bp to 29.5%. Net advances (derived) are ~1% ahead of our path; NII ₹${n0(act.nii)} cr (+32% YoY) was ${r1(chg(act.nii, est.nii))}% vs us.`,
    `NIM fell 9bp QoQ to 5.8% on surplus liquidity (investments share up) and a day-count effect, with loan spreads stable. Opex ₹${n0(act.opex)} cr (+26% YoY) was ${r1(chg(act.opex, est.opex))}% above our path (2,400 hires, 45 branches, brand spend) and core fees grew only 16%, so PPOP ₹${n0(act.op)} cr was ${r1(chg(act.op, est.op))}% vs us.`,
    `Credit was the offset: provisions ₹${n0(act.prov)} cr (−25% YoY; ${act.cc.toFixed(2)}% of average advances vs our ${est.cc.toFixed(2)}%), H1 credit cost 0.81% incl. CGFMU vs ~0.9% guided, GNPA 1.99% (−42bp YoY). The 2.6% slippage ratio (tractor billing) and a lower specific PCR are what the market sold on: the stock fell 8.9% to ₹869.`,
    `What changed: loan growth 25% / 23% FY27-28E (was 23% / 22%), credit cost 1.05% FY27E (was 1.15%), but opex +2-5bp, cost of funds +5-10bp (repo hike cycle) and other income −5-6% (fees, bancassurance draft). The 4.4x Sep-28E P/B is kept; Sep-28E book falls ${r1(chg(pb.metric, opb.metric))}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a fast-compounding retail franchise whose deposit engine is finally working, with credit costs normalising after the FY25 MFI/cards cycle and a universal-bank licence as optionality. Q2 supports all three operating legs: deposits grew 29% with CASA gaining share, unsecured stress keeps easing (MFI collections 99.6%, 99% CGFMU-covered), and loan growth sits at the top of the 2-2.5x GDP band.',
    'What we under-estimated is the cost of building it. Opex is running ~5.8% of average advances against our 5.65%, and management is still adding branches, people and brand; the operating leverage we modelled arrives a year later. Fees are the second soft spot: core other income +16% against our ~21%, and the IRDAI consultation paper on bancassurance commissions is a headwind management sizes at ~7-8bp of RoA. We also add 5-10bp to cost of funds: the RBI has begun hiking (repo +25bp to 5.5%), system liquidity from FCNR inflows is fading, and AU still pays an 80-90bp term-deposit premium; only ~30% of the book is floating.',
    `Credit is better than we assumed for FY27 (H1 ~1.0% of average advances on our basis against 1.15%), so we cut FY27E credit cost to 1.05%, but we keep 1.25% for FY28-29E for the ECL transition and management's 0.9-1.0% through-cycle guidance (on assets). Net: FY27E PAT ₹${n0(F.pat[0])} cr (${r1(-cuts[0])}%), FY28E ₹${n0(F.pat[1])} cr (${r1(-cuts[1])}%); RoE ${r1(F.roe[0])}% / ${r1(F.roe[1])}%. The slippage print (tractor seasonality) is a watch item for Q3, not yet a thesis change.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 4.4x P/B on Sep-28E book, AU's own forward P/B median since Apr-2021 adjusted for the bank set's re-rating (derivation in the initiation). Four weeks on, the quarter changes the earnings path, not that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)} (−8.9% on the day from ₹932.90). Post-results broker targets run from ₹925 (Nuvama, Reduce, 2.4x Sep-28E adjusted book) through ₹1,110 (JM Financial, Buy, 3.0x FY28E), ₹1,250 (Jefferies, Buy) to ₹1,275 (MOFSL, Buy, 3.4x FY28E). Our target is above every one of them: we pay 4.4x book, the street 2.4-3.4x. The cross-checks that do not lean on the peer re-rating (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) sit near the price; the bear case (3.2x) is the value we would underwrite.`,
    scen: [['Bear', SC.bear.tp, '3.2x: unsecured relapse and ECL, growth slows to high teens, deposit costs stay high'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '4.6x: universal-bank licence lowers funding cost, credit cost stays low']],
  },
  risks: [
    'Margin: a rate-hike cycle with a 70% fixed-rate book; deposit competition as FCNR-driven system liquidity fades.',
    'Asset quality: Q3 is the risk quarter (drought in parts of central India, tractor billing); specific PCR has fallen to ~60% (Nuvama).',
    'Costs: the branch, people and brand build-out runs longer, delaying operating leverage.',
    'Fees: the IRDAI bancassurance-commission consultation paper (~7-8bp RoA per management); card spends.',
    'Valuation: our 4.4x P/B is well above every post-results broker multiple; a de-rating toward the street would take the target toward the bear case.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results and press release, the 24-Oct earnings call, results-day news and broker targets of 26-Oct, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AUBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} OP ${Math.round(est.op)} opex ${Math.round(est.opex)} prov ${Math.round(est.prov)} OI ${Math.round(est.oi)}; adv ${Math.round(est.adv)} vs ${Math.round(sepAdv)}; EPS cut ${cuts.map(c => c.toFixed(1)).join('/')}`);
