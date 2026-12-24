// HDFC Bank Q2FY27 results update (dated 19-Oct-2026, the trading day after the Saturday 17-Oct-2026 results and call).
// Writes data/raw/HDFCBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/HDFCBANK.json; old estimates are the initiation's (public/frozen/HDFCBANK.json,
// the 30-Sep-2026 model as published, and history.json events[0]).
// Usage: node src/model.js HDFCBANK && node tools/authoring/HDFCBANK.update-Q2FY27.js && node src/model.js HDFCBANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HDFCBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HDFCBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'HDFCBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`HDFCBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, O = FZ.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The call was held on 17-Oct-2026 (transcript later filed with the exchanges).
const SRC = {
  ppt: { t: 'HDFC Bank Q2FY27 earnings presentation and standalone results, 17-Oct-2026', url: 'https://www.hdfc.bank.in/about-us/investor-relations' },
  call: { t: 'HDFC Bank Q2FY27 earnings call, 17-Oct-2026 (transcript filed with NSE/BSE)', url: 'https://www.hdfc.bank.in/about-us/investor-relations' },
  gr: { t: 'Goodreturns, 17-Oct-2026 17:57 IST (results, pre-results BSE close ₹728.10)', url: 'https://www.goodreturns.in/news/hdfc-bank-q2-results-good-or-bad-largest-indian-bank-earns-rs-19-510-crore-profit-nii-up-10-yoy-1542241.html' },
  pre: { t: 'Multibagg results preview, 17-Oct-2026 (analyst ranges: PAT ₹18,850-18,930 cr, NII ₹34,310-34,410 cr)', url: 'https://www.multibagg.ai/market-pulse/articles/hdfc-bank-q2-results-preview-cmvc5mh3k00043dnupc0ljvad' },
  bt: { t: 'Business Today, 19-Oct-2026 08:19 IST (Bernstein, JP Morgan, Nomura, Goldman Sachs targets)', url: 'https://www.businesstoday.in/markets/stocks/story/hdfc-bank-q2-review-earnings-in-line-with-estimates-brokerages-share-price-targets-562326-2026-10-19' },
  gr2: { t: 'Goodreturns, 19-Oct-2026 11:53 IST (Emkay, PL Capital, Jefferies, JM Financial targets)', url: 'https://www.goodreturns.in/news/hdfc-bank-shares-fall-2-3-after-q2-results-jefferies-pl-jm-emkay-see-up-to-44-upside-better-than-fds-1542415.html' },
  nt: { t: 'NiftyTrader, 19-Oct-2026 (stock move; Citi target cut)', url: 'https://www.niftytrader.in/markets/?p=32342' },
};

// Q2FY27 actual (standalone, ₹ cr, deck p.4), Q1FY27 and Q2FY26.
const act = { nii: 34620, oi: 13830, opex: 18970, prov: 3570, pat: 19510, eps: 12.7, adv: 3195600, nim: 3.16, gnpa: 1.11, cc: 0.44 };
const q1 = { nii: 33530, oi: 12820, opex: 18190, prov: 3060, pat: 19060, eps: 12.4, adv: 3037300, nim: 3.26, gnpa: 1.17, cc: 0.40 };
const yq = { nii: 31550, oi: 14350, opex: 17980, prov: 3500, pat: 18640, eps: 12.1, adv: 2746400, nim: null, gnpa: 1.24, cc: 0.51 };
for (const o of [act, q1, yq]) { o.ppop = o.nii + o.oi - o.opex; o.pbt = o.ppop - o.prov; }

// GAM's implied Q2 estimate = the initiation's FY27E path (assumptions as of 30-Sep-2026):
// net advances +13.5% in FY27E from ₹29.37 lakh cr (Mar-26) = ₹33.34 lakh cr at Mar-27; from Q1's ₹30.37 lakh cr a straight
// line gives ₹31.36 lakh cr at Sep-26, i.e. average Q2 advances ₹30.87 lakh cr (+3.3% on Q1's ₹29.87 lakh cr).
// NII = Q1 NII x growth in average advances (margin flat on Q1); other income = (FY27E ₹57,500 cr - Q1 ₹12,822 cr) / 3;
// opex 2.45% and provisions 0.45% of average advances, annualised; tax 24.8%.
const mar26 = 2937166, adv27 = mar26 * 1.135, sepE = q1.adv + (adv27 - q1.adv) / 3;
const avgQ1 = (mar26 + q1.adv) / 2, avgE = (q1.adv + sepE) / 2;
const est = { adv: sepE, nii: q1.nii * avgE / avgQ1, oi: (57500 - 12822) / 3, opex: avgE * 0.0245 / 4, prov: avgE * 0.0045 / 4, cc: 0.45 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.248); est.eps = est.pat / sh;
const cons = { nii: 34360, pat: 18890 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: cons.nii, y: yq.nii, q: q1.nii, f: 'n0', note: '' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: yq.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: yq.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: yq.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: yq.adv, q: q1.adv, f: 'n0' },
    { k: 'NIM, on total assets (%)', a: act.nim, e: null, c: null, y: yq.nim, q: q1.nim, f: 'n2', bp: true },
    { k: 'Credit cost, gross (%)', a: act.cc, e: est.cc, c: null, y: yq.cc, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: yq.gnpa, q: q1.gnpa, f: 'n2', bp: true },
  ],
  note: 'Standalone. GAM est. = the quarterly path implied by the initiation: net advances on a straight line to FY27E (+13.5%), NII up with average advances at Q1\'s margin, other income = the rest of FY27E (₹57,500 cr) spread evenly, opex 2.45% and credit cost 45 bp of average advances, tax 24.8%. Consensus = mid-point of analyst ranges in a results-day preview (PAT ₹18,850-18,930 cr, NII ₹34,310-34,410 cr). Lower provisions, credit cost and GNPA are better: read their "beat" tags inversely. NIM YoY not disclosed on a comparable basis in the deck.',
  src: [SRC.ppt, SRC.gr, SRC.pre],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry growth by loan segment (left) and by deposit/funding line (right): QoQ and YoY, %.
const ops = {
  verticals: [
    ['Retail loans (AUM)', 6.5, 11.7],
    ['  Mortgages', 2.2, 7.5],
    ['  Retail assets (incl. FCNR leverage)', 11.8, 16.9],
    ['  Retail assets ex-FCNR leverage', 4.3, 9.1],
    ['Small and mid-market', 7.7, 23.5],
    ['Business banking', 9.0, 28.1],
    ['Corporate & other wholesale', 2.8, 16.4],
    ['Gross advances', 5.2, 16.3],
  ],
  geos: [
    ['Deposits (period-end)', 4.9, 18.8],
    ['  CASA (period-end)', 2.6, 10.8],
    ['  Time deposits (period-end)', 6.1, 22.8],
    ['Average deposits', 5.1, 16.8],
    ['Average advances under management', 4.9, 14.1],
    ['Net interest income', 3.2, 9.7],
    ['Fees & commissions', 14.1, 10.2],
  ],
  kpis: [
    ['CASA ratio (%)', '32', '32', 'Sep-25: 34%; ₹1.30 lakh cr of the ₹1.57 lakh cr deposit growth was time deposits (FCNR(B) window ~4 pt of YoY growth)'],
    ['Cost of funds, company basis (%)', '4.4', '4.4', 'Flat QoQ: FCNR mix offset back-book repricing (CFO)'],
    ['NIM on interest-earning assets (%)', '3.32', '–', 'Total assets basis 3.16% (Q1 3.26%); management calls Q2 the bottom'],
    ['Core cost-to-income (%)', '39.1', '39.2', 'Cost-to-assets 1.7% (Q1 1.8%); headcount flat'],
    ['Credit cost, gross / net of recoveries (bp)', '44 / 32', '40 / 29', 'Slippages ₹6,100 cr (ex-agri ₹5,400 cr); specific PCR 67%'],
    ['GNPA / NNPA (%)', '1.11 / 0.37', '1.17 / 0.4', 'Ex-agri GNPA 0.87% (0.91%)'],
    ['Average LCR (%)', '113', '115', 'Management band 110-120%; "an important kind of a floor" for growth (CFO)'],
    ['RoA / RoE, annualised (%)', '1.78 / 13.5', '1.8 / 13.8', 'CET1 17.1%, CAR 18.9%'],
    ['Retail disbursements (₹ cr)', '>90,000', '76,000', 'ECLGS 5.0 disbursals ₹41,000 cr; 1.7 m new liability relationships'],
    ['Consolidated PAT (₹ cr)', '20,700', '19,240', '+5.6% YoY; HDB Financial PAT +34% YoY'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Srinivasan Vaidyanathan, CFO', 'Ideally, we would have expected that to be better. Better means lower. It didn\'t because of the mix of the FCNR deposits that came in.', 'call'],
  ['Srinivasan Vaidyanathan, CFO', 'The floating rate book is approximately 70% of the total book. And so, the 25 basis points change that has happened in October should largely be factored in by December.', 'call'],
  ['Srinivasan Vaidyanathan, CFO', 'Net of that, we still think that there can be neutral to positive on the margin as we go forward ... from a trajectory point of view, I think that it is at the bottom.', 'call'],
  ['Srinivasan Vaidyanathan, CFO (on LCR at 113%)', 'Your thought process and assumption that we do need to use that as an important kind of a floor somewhere around that level so that we are able to grow is correct.', 'call'],
  ['Srinivasan Vaidyanathan, CFO (on the draft insurance commission rules)', 'In its current form, when you look at only the commission, it is pretty strong, pretty high impact.', 'call'],
  ['Kaizad Bharucha, Deputy MD', 'Across the next 2 quarters, you will see that change coming through as we also grow the volumes in retail and MSME.', 'call'],
  ['Anup Bagchi, incoming MD & CEO', 'I will soon present a perspective on growth, margins, quality and productivity built on disciplined capital deployment and a strong execution culture.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the initiation model (public/frozen), new = this build. EPS on the model share count
// (rows[4] must stay EPS: the page's side box reads it).
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const oe = O.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: O.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n1' },
    { k: 'RoE (%)', old: O.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', O.aumGrowth, F.aumGrowth],
    ['NII / avg advances, margin (%)', O.nim, F.nim],
    ['Cost of funds (bp)', O.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe');
const jpb = V.blend.methods.find(m => m.key === 'jpb'), ri = V.blend.methods.find(m => m.key === 'ri');
const up = Math.round(V.upside), tpChg = V.tp === prev.tp ? 'unchanged' : `${V.tp > prev.tp ? 'up' : 'down'} from ₹${n0(prev.tp)}`;
const epsChg = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'HDFCBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Core in line, treasury light, margin at the bottom; a new CEO. EPS trimmed ~2%, BUY retained',
  verdict: `NII and costs were in line with our path; PAT missed our estimate by ${Math.round((1 - act.pat / est.pat) * 100)}% on lower treasury income but beat the street by ${r1((act.pat / cons.pat - 1) * 100)}%. We cut FY27-28E EPS by ${Math.abs(epsChg[0])}% / ${Math.abs(epsChg[1])}% (FY29E ${epsChg[2]}%); target ₹${n0(V.tp)} (${tpChg}). At ₹${n0(M.price.last)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+9.7% YoY, +3.2% QoQ), in line with our path and 0.8% above the street; NIM fell 10 bp QoQ to 3.16% (3.32% on earning assets) as ₹1.30 lakh cr of time deposits, much of it the special FCNR(B) window, kept the cost of funds flat at 4.4%.`,
    `Loans grew faster than we assumed: net advances ₹31.96 lakh cr, +16.4% YoY and +5.2% QoQ (our path +3.3%). Business banking +28% (ECLGS 5.0: ₹41,000 cr disbursed), retail assets +16.9% (9.1% ex-FCNR leverage loans).`,
    `Other income ₹${n0(act.oi)} cr fell 3.6% YoY (treasury gains small), 7% below our path; PAT ₹${n0(act.pat)} cr (+4.7% YoY; ~+12.6% ex-trading gains). Asset quality steady: GNPA 1.11%, gross credit cost 44 bp (32 bp net).`,
    'What changed: leadership. Sashidhar Jagdishan hands over to Anup Bagchi, who will set out a strategy "in about a month\'s time"; Deputy MD Kaizad Bharucha retires early in December. We raise FY27E loan growth to 15.5% and trim other income ~4%; the P/B (SOTP) method and multiple are unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation\'s core thesis: the franchise is growing again (retail ex-agri +11.2% YoY at Sep-26 from 7.4% at Mar-26, SME +23.5%) with pristine asset quality, and the margin trough is now visible. Management guides "neutral to positive" margins from Q3 as the October 25 bp repo increase reprices the ~70% floating book by December, offset in part by the full-quarter cost of FCNR(B) deposits.',
    'The constraint is liabilities, not demand. CASA is down to 32%, the average LCR is 113% against a 110-120% band the CFO now calls a floor for growth, and the deposit mix has shifted to term money. We therefore let FY27E loan growth rise to 15.5% (H1 already +8.8%) but keep FY28-29E at 14% and lift cost of funds 3-5 bp; NII is broadly unchanged, as higher volumes offset the slower margin recovery.',
    'Fee risk is new: the draft IRDAI commission rules (comments due in November) would cut bancassurance commissions, ~15-17% of fees, with an impact the CFO calls "pretty high" in their current form. With weaker treasury income as well, we cut other income by ~₹2,000-2,500 cr a year. The CEO change adds near-term uncertainty but removes the succession overhang; we await the new CEO\'s plan, which may include balance-sheet actions to protect CASA and LCR.',
  ],
  valuation: {
    rows: [
      ['P/B, SOTP (primary)', `${pb.mult.toFixed(2)}x Sep-28E standalone book ₹${r1(pb.metric)} (core 1.80x + subsidiaries ₹124/share)`, Math.round(pb.value)],
      ['P/E, SOTP (cross-check)', `${pe.mult.toFixed(1)}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B, bank only (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book; ROE 15%, Ke 12.5%, g 9%`, Math.round(jpb.value)],
      ['Residual income, bank only (cross-check)', 'Ke 12.5%, ROE fading to 15%; excludes subsidiaries', Math.round(ri.value)],
    ],
    text: `We keep the method and the multiple: SOTP on Sep-28E standalone book, the core bank at 1.80x (own forward P/B median since Apr-2021 × the large-bank de-rating) plus subsidiaries at our targets less 20% (₹123.9/share). Nineteen days on, Sep-28E book moves by under 0.5%, so the target is ₹${n0(V.tp)} (${tpChg}), ${up}% above the 19-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell 2.2% on the day from ₹728.10 (BSE). Post-results broker targets ran from ₹850 (JM Financial) to ₹1,150 (Bernstein); ours sits inside that range.`,
    scen: [['Bear', SC.bear.tp, 'Core 1.60x: loan growth ~11%, NIM stays at the trough, credit cost ~65-70 bp under ECL, leadership transition unsettles'], ['Base', V.tp, `${pb.mult.toFixed(2)}x Sep-28E book (SOTP)`], ['Bull', SC.bull.tp, 'Core 2.15x: deposits keep pace, NIM recovers towards 3.5%, ROE back to 16%+']],
  },
  risks: [
    'Liabilities: LCR at the bottom of the 110-120% band and a 32% CASA ratio could cap loan growth or force costlier funding.',
    'Margin: the repricing benefit from the October repo increase is offset by the full-quarter cost of FCNR(B) deposits; further deposit competition delays the recovery.',
    'Fees: final IRDAI commission rules for bancassurance (draft: "pretty high impact"), and weaker treasury income.',
    'Leadership transition: new MD & CEO and the early retirement of the Deputy MD; strategy changes (balance-sheet actions) are not yet known.',
    'Credit: ECL transition from 1-Apr-2027, unsecured retail and agri (uneven monsoon); ECLGS-led SME growth seasoning.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 17-Oct-2026 results, earnings presentation and call, results-day news and broker notes reported on 19-Oct-2026, and the 19-Oct closing price (Screener.in). Standalone figures; the key financials table below uses the engine\'s generic labels (Revenue = interest earned; EBITDA and EBIT rows are not meaningful for a bank).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HDFCBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)}; EPS chg ${epsChg.join('/')}`);
