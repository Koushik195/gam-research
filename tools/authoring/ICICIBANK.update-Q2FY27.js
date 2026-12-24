// ICICIBANK Q2FY27 results update (dated 19-Oct-2026, the trading day after the Saturday 17-Oct-2026 results and call).
// Writes data/raw/ICICIBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ICICIBANK.json; old estimates are the initiation's (public/frozen/ICICIBANK.json,
// the 30-Sep-2026 model as published; rating/TP from history.json).
// Usage: node src/model.js ICICIBANK && node tools/authoring/ICICIBANK.update-Q2FY27.js && node src/model.js ICICIBANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ICICIBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ICICIBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ICICIBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`ICICIBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, O = FZ.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The bank's own site and BSE PDFs were used where they could be
// fetched; the call was held on 17-Oct-2026 (transcript filed later), so call remarks are as reported that day.
const SRC = {
  ppt: { t: 'ICICI Bank Q2-2027 performance review / investor presentation, filed with BSE/NSE 17-Oct-2026 (standalone P&L slides 7-8, ratios 9 and 44, loans 14-15, NPAs 17-18, capital 35)', url: 'https://www.icici.bank.in/about-us/qfr' },
  call: { t: 'ICICI Bank Q2FY27 earnings call, 17-Oct-2026, as summarised by CompoundingAI (17-Oct-2026)', url: 'https://compoundingai.in/market-news/icicibank-q2-fy27-earnings-call' },
  nt: { t: 'NiftyTrader, "ICICI Bank Q2 FY27 results", 17-Oct-2026 17:02 IST (LSEG consensus via Reuters)', url: 'https://www.niftytrader.in/markets/icici-bank-q2-fy27-results-profit-loan-growth/' },
  bt: { t: 'Business Today, 19-Oct-2026 16:18 IST (Macquarie, Jefferies, Goldman Sachs post-results calls; close)', url: 'https://www.businesstoday.in/markets/stocks/story/icici-bank-shares-close-lower-after-q2-earnings-3-brokerages-remain-bullish-562481-2026-10-19' },
  ipo: { t: 'IndiaIPO, 19-Oct-2026 (Elara Capital, Nirmal Bang post-results targets)', url: 'https://www.indiaipo.in/news/detail/icici-bank-gains-1-post-q2-results-analysts-upbeat-on-asset-quality' },
  scr: { t: 'Screener.in standalone results and daily closing price (NSE)', url: 'https://www.screener.in/company/ICICIBANK/' },
};

// Q2FY27 actual (standalone, ₹ cr; presentation slides 7-8). Other income = non-interest income + treasury
// (Screener 'Other Income' basis, as in the model); PPOP = NII + other income − opex.
const q = (nii, oi, tr, opex, prov, pbt, pat, adv, dep, nim) => ({ nii, oi: oi + tr, opex, ppop: nii + oi + tr - opex, prov, pbt, pat, eps: pat / sh, adv, dep, nim });
const act = q(25339, 8277, -230, 12811, 851, 19724, 14843, 1831580, 2049874, 4.18);
const q1 = q(24384, 8425, 151, 12574, 1260, 19126, 14805, 1631260, 1833586, 4.36);
const y = q(21529, 7356, 220, 11807, 914, 16384, 12359, 1408456, 1612825, 4.30);
// GAM Q2 estimate = the initiation's FY27E less the Q1 actual, spread evenly over Q2-Q4 (NII, other income, opex,
// provisions); tax 25.2%. Advances follow the initiation's Mar-27E book (₹18,18,055 cr, +17%) compounding from
// Jun-26 (+3.7% a quarter). NIM: Q1's 4.28% ex tax-refund interest, guided "range bound" at initiation.
const est = { nii: (O.nii[0] - q1.nii) / 3, oi: (O.otherIncome[0] - q1.oi) / 3, opex: (O.opex[0] - q1.opex) / 3, prov: (O.provisions[0] - q1.prov) / 3, nim: 4.28 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
est.adv = q1.adv * Math.pow(O.aum[0] / q1.adv, 1 / 3);
const cons = { pat: 14251 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: est.nim, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true, note: '' },
    { k: 'Other income incl. treasury (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹, quarterly)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: y.adv, q: q1.adv, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: act.dep, e: null, c: null, y: y.dep, q: q1.dep, f: 'n0' },
    { k: 'Gross NPA (%)', a: 1.20, e: null, c: null, y: 1.58, q: 1.38, f: 'n2', bp: true },
    { k: 'Credit cost, annualised (%)', a: 0.20, e: null, c: null, y: 0.26, q: 0.32, f: 'n2', bp: true },
  ],
  note: `Standalone. GAM est. = the initiation's FY27E less the Q1 actual, spread evenly over Q2-Q4 (NII, other income, opex, provisions), tax 25.2%; advances on the path to our Mar-27E book (+3.7% a quarter); NIM at Q1's 4.28% ex tax-refund interest. Our provisions path was ₹${n0((O.provisions[0] - q1.prov) / 3)} cr (about 40bp): lower provisions (₹851 cr) are the main source of the PBT beat; opex ₹12,811 cr was ${r1((act.opex / est.opex - 1) * 100)}% vs our ₹${n0(est.opex)} cr. Consensus = LSEG standalone PAT (Reuters). EPS on ${r1(sh)} cr shares. Q2 other income includes a ₹230 cr treasury loss and only ₹463 cr of subsidiary dividends (Q1 ₹1,110 cr).`,
  src: [SRC.ppt, SRC.nt, SRC.scr],
};

// Operating metrics. The page's two small tables carry IT-services labels ("Industry vertical", "Geography", "QoQ CC",
// "YoY CC"); here the left table is the loan book and the right one deposits, both QoQ / YoY growth in %.
const ops = {
  verticals: [['Loans: retail and rural', 3.2, 14.8], ['  Mortgages', 3.5, 15.3], ['  Personal loans', 4.7, 16.6], ['  Credit cards', -0.2, -9.7], ['  Jewel loans', 4.5, 79.4], ['Loans: business banking', 11.1, 33.8], ['Loans: domestic corporate', 10.4, 30.6], ['Loans: overseas (FCNR-funded)', 184.3, 330.6], ['Total advances', 12.3, 30.0], ['Advances ex FCNR-linked loans', 7.3, 24.1]],
  geos: [['Deposits: current account', 7.0, 28.3], ['Deposits: savings account', -0.2, 5.2], ['Deposits: term', 18.0, 37.2], ['Total deposits', 11.8, 27.1], ['Deposits ex FCNR(B)', 3.1, 17.0], ['Average CASA deposits', 1.4, 10.7], ['Average total deposits', 8.0, 21.2]],
  kpis: [
    ['NIM: total / domestic (%)', '4.18 / 4.32', '4.36 / 4.45', 'Overseas NIM 1.07%; Q1 included 8bp of tax-refund interest'],
    ['Cost of deposits (%)', '4.50', '4.41', 'FCNR(B) landed cost ~6.5% incl. hedging (call)'],
    ['Average CASA ratio (%)', '35.8', '38.1', 'Term deposits 63.9% of period-end deposits'],
    ['Core operating profit (₹ cr)', '20,805', '20,235', '+21.8% YoY; +25.0% ex subsidiary dividends'],
    ['Fee income (₹ cr)', '7,795', '7,286', '+20.1% YoY'],
    ['Cost-to-income (%)', '38.4', '38.1', 'Opex +8.5% YoY'],
    ['Gross / net NPA additions (₹ cr)', '4,833 / 1,213', '5,552 / 2,707', 'Write-offs ₹1,592 cr; incl. ₹706 cr from KCC'],
    ['GNPA / NNPA / PCR (%)', '1.20 / 0.30 / 75.0', '1.38 / 0.35 / 74.7', 'Contingency buffer ₹13,100 cr unchanged'],
    ['CET1 (%)', '16.01', '16.19', 'Incl. H1 profit; RWA +4.6% QoQ vs loans +12.3%'],
    ['Standalone ROE / ROA (%)', '16.6 / 2.26', '17.1 / 2.49', 'Annualised'],
    ['Domestic credit-deposit ratio (%)', '84.0', '87.5', 'Overseas borrowings ₹1,10,904 cr (Q1 ₹29,910 cr)'],
  ],
  src: [SRC.ppt, SRC.call],
};

// No verbatim management transcript was available by the update date (transcript filed later); the call summary
// quotes only short phrases, given here with their subject. Broker phrases are verbatim from results-day coverage.
const quotes = [
  ['Management, on asset quality across the portfolio, including agri', 'totally stable', 'call'],
  ['Management, on the impact of drought and El Niño on the agri book', 'too early', 'call'],
  ['Management, on the P&L impact of the proposed IRDAI insurance-distribution guidelines', 'absolutely minimal', 'call'],
  ['Jefferies (Buy, TP ₹1,750), on the quarter', 'ahead of estimates', 'bt'],
  ['Goldman Sachs (Buy, TP ₹2,025), on loan growth, core revenue, NIM and provisions', 'exceeded expectations', 'bt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the initiation model (frozen 30-Sep-2026), new = this build. EPS on the model share count.
const pp = A => A.nii.map((v, i) => v + A.otherIncome[i] - A.opex[i]);
const cti = A => A.opex.map((v, i) => v / (A.nii[i] + A.otherIncome[i]) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', old: pp(O), neu: pp(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: O.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Credit cost (bp)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Cost-to-income, incl. treasury (%)', cti(O), cti(F)],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), jpb = V.blend.methods.find(m => m.key === 'jpb'), ri = V.blend.methods.find(m => m.key === 'ri');
const up = r1(V.upside);
const out = {
  symbol: 'ICICIBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'FCNR-funded loan surge lifts growth, costs 18bp of NIM; low provisions drive a 5% beat. EPS up 5-8%, target ₹' + n0(V.tp) + ', SELL kept',
  verdict: `A beat on PAT (₹${n0(act.pat)} cr, +20.1% YoY: ${r1((act.pat / est.pat - 1) * 100)}% above our path, ${r1((act.pat / cons.pat - 1) * 100)}% above LSEG consensus) built on provisions at 20bp, with core revenue in line. We raise FY27-29E EPS by 5-8% but the target only ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}: at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Loans +30.0% YoY and +12.3% QoQ to ₹${n0(act.adv)} cr, but ~US$18 bn of FCNR(B) deposits raised under the RBI swap window were lent out of overseas branches (overseas book ₹50,275 cr to ₹1,42,954 cr). Ex those loans growth was 24.1% YoY / 7.3% QoQ, still well ahead of our 17% for FY27E: business banking +33.8%, domestic corporate +30.6%, retail and rural +14.8%.`,
    `NII ₹${n0(act.nii)} cr (+17.7% YoY) was in line with our path, but NIM fell 18bp QoQ to 4.18% (10bp vs Q1 ex tax refund): the FCNR book earns ~1% and CASA slipped to 35.8% (average). Management expects the full drag in Q3 and a recovery after.`,
    `Asset quality was the positive: provisions ₹851 cr (0.20% annualised, our path ~40bp), net NPA additions ₹1,213 cr (Q1 ₹2,707 cr), GNPA 1.20%, NNPA 0.30%, the ₹13,100 cr contingency buffer intact. Other income was soft (treasury loss ₹230 cr, subsidiary dividends ₹463 cr).`,
    `What changed: FY27E loan growth to 28% (was 17%) and credit cost to 35bp (was 40bp); NII +3%/+4%/+5% for FY27-29E despite a lower margin; opex unchanged in rupees. Method and core multiple unchanged; the target moves only with Sep-28E book. The street (₹1,720-2,025) is far above us.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation path where it matters for earnings (growth, credit cost) and weaker where it matters for quality of growth (margin, CASA). Ex the FCNR-linked overseas loans, the domestic book grew 6.8% QoQ with business banking and corporate both above 10% QoQ, faster than the "somewhat lower" growth management indicated in July. Asset quality is benign: net NPA additions halved QoQ and provisions were 20bp, though gross additions (₹4,833 cr, KCC ₹706 cr) remain steady.',
    'Margin is now the debate. The FCNR leverage roughly doubles overseas borrowing and earns ~1% (overseas NIM 1.07%), so reported NIM falls further in Q3 when the balances sit in the average for a full quarter; the domestic NIM also fell 13bp to 4.32% on a lower CASA mix. We set the yield so that FY27E NII is ₹1,03,470 cr (H2 NIM ~4.1%) and assume a gradual recovery from Q4 as the surplus is deployed. Treasury and subsidiary dividends are cut for FY27E; fees (+20% YoY) are tracking ahead of our +15%.',
    `Net: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(O.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(O.pat[1])} cr): ROE ~16.5%, above our 16.5% sustainable level only marginally. The valuation is a sum of the parts on Sep-28E book, so a 5-8% EPS upgrade lifts the target by only ${r1((V.tp / prev.tp - 1) * 100)}%: the Sep-28E book rises ${r1((pb.metric / (prev.tp / 1.9057) - 1) * 100)}% and the subsidiaries are held at our initiation values. ECL from FY28E and the FCNR margin drag are the reasons we keep 50bp of credit cost from FY28E.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts, as P/B (primary)', `${pb.mult}x Sep-28E standalone book ₹${r1(pb.metric)}: core bank on its own median × the large-bank de-rating, subsidiaries at our values less 15%`, Math.round(pb.value)],
      ['Justified P/B, bank only (cross-check)', `${r1(jpb.mult)}x Sep-27E book; Ke ${r1(V.ke)}%, g ${V.g}%; subsidiaries at cost`, Math.round(jpb.value)],
      ['Residual income, bank only (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%, terminal growth ${V.terminalGrowth}%`, Math.round(ri.value)],
    ],
    text: `We keep the method, the core-bank multiple, the subsidiary values and the 15% holding discount from the initiation; nineteen days on, only the earnings and the Sep-28E book change (the implied P/B moves from 1.906x to ${pb.mult}x because the subsidiary value is a fixed rupee amount on a larger book). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 19-Oct-2026 close of ₹${n0(M.price.last)}: SELL maintained. The stock fell ~1% on 19-Oct from ₹1,397 on 16-Oct. Post-results broker targets run from ₹1,720 (Elara) to ₹2,025 (Goldman Sachs): our target is below all of them, chiefly because we apply the large-bank de-rating to ICICI's own core P/B median.`,
    scen: [['Bear', SC.bear.tp, 'Growth turns into slippage (credit cost 70-80bp), FCNR and rate cuts compress NIM; core bank at its lower quartile'], ['Base', V.tp, `SOTP ${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, 'Growth 18-19%, credit cost 30-40bp, NIM holds; large-bank de-rating reverses']],
  },
  risks: [
    'Upside risk to our SELL: the street values ICICI at 2.5-3x core book; continued 20%+ ex-FCNR growth with 20-35bp credit cost would make our multiple look too low.',
    'Margin: FCNR(B) balances (landed cost ~6.5%) may stay on the books longer or be deployed at thinner spreads; further repo cuts reprice the 57% external-benchmark book.',
    'Asset quality: business banking (+34%) and corporate (+31%) growth is fast; drought/El Niño risk to the agri and KCC book ("too early" to say, per management).',
    'ECL transition from FY28E and any RBI-directed provisions (as with the ₹1,283 cr agri provision in FY26).',
    'Subsidiary values (ICICI Pru Life, Lombard, AMC) move with markets; IRDAI distribution rules.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 17-Oct-2026 results, performance review and investor presentation, the 17-Oct-2026 earnings call (as reported that day), results-day news and broker coverage to 19-Oct-2026, and the 19-Oct closing price (Screener.in). Standalone figures unless stated.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ICICIBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}; est adv ${Math.round(est.adv)}`);
