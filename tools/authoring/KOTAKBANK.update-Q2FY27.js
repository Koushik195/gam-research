// KOTAKBANK Q2FY27 results update (dated 26-Oct-2026, the trading day after the Saturday 24-Oct-2026 results).
// Writes data/raw/KOTAKBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/KOTAKBANK.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js KOTAKBANK && node tools/authoring/KOTAKBANK.update-Q2FY27.js && node src/model.js KOTAKBANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KOTAKBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KOTAKBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const OLD = { aumGrowth: [15, 15, 15], yieldOnAum: [12.7, 12.6, 12.6], costOfFunds: [4.55, 4.5, 4.55], creditCost: [0.62, 0.68, 0.7] };
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`KOTAKBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.sharesOut[0];
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 26-Oct-2026 close). Kotak's results, press release and presentation were released on
// Saturday 24-Oct-2026 and the earnings call held the same evening; the transcript was filed later.
const SRC = {
  call: { t: 'Kotak Mahindra Bank Q2FY27 earnings call, 24-Oct-2026, as summarised by Cofacto/CompoundingAI (25-Oct-2026)', url: 'https://compoundingai.in/market-news/kotakbank-q2-fy27-earnings-call' },
  pr: { t: 'Kotak Mahindra Bank Q2FY27 press release (24-Oct-2026), as reported by Ventura Securities (26-Oct-2026)', url: 'https://www.venturasecurities.com/news/stocks/kotak-mahindra-bank-q2-fy27-profit-climbs-29-nim-dips/' },
  psu: { t: 'PSU Connect, "Kotak Mahindra Bank Q2FY27 results", 24-Oct-2026 (standalone Q1/Q2 PAT)', url: 'https://www.psuconnect.in/financial/kotak-mahindra-bank-q2fy27-results-standalone-pat-rises-29-to-4212-crore' },
  lseg: { t: 'Reuters via New Straits Times, "India\'s Kotak Bank Q2 profit rises 29pct, beats estimates", 25-Oct-2026 (LSEG consensus)', url: 'https://www.nst.com.my/amp/business/corporate/2026/10/1563048/indias-kotak-bank-q2-profit-rises-29pct-beats-estimates' },
  pl: { t: 'PL Capital, Kotak Mahindra Bank Q2FY27 result update, 25-Oct-2026 (BUY, TP ₹510)', url: 'https://www.plindia.com/pl-research/kotak-mahindra-bank-kmb-in-q2fy27-result-update-sustained-healthy-loan-growth-a-key-to-re-rating-buy/' },
  bt: { t: 'Business Today brokerage round-up, 26-Oct-2026 (HDFC Securities ₹480, Elara ₹485)', url: 'https://www.businesstoday.in/markets/stocks/story/kotak-mahindra-bank-jsw-steel-jindal-steel-shree-cement-nuvoco-au-bank-brokerage-outlook-share-price-targets-563742-2026-10-26' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/KOTAKBANK/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener basis: NII = interest earned − interest expended), our implied Q2 estimate
// and the street. GAM's Q2 estimate = the initiation's FY27E less the reported Q1, spread evenly over Q2-Q4
// (the initiation modelled a steady year: 15% advances growth, flat-to-lower yields, credit cost 0.62%).
const FY = { ii: init.estimates.sales[0], nii: 44714, oi: 43600, pbt: 29805, pat: init.estimates.pat[0] };
const q1 = { ii: 18355, nii: 18355 - 7703, oi: 11714, pbt: 7509, pat: 5480, eps: 5.51, patS: 4123, nim: 4.53, cc: 0.46 };
const est = { ii: (FY.ii - q1.ii) / 3, nii: (FY.nii - q1.nii) / 3, oi: (FY.oi - q1.oi) / 3, pbt: (FY.pbt - q1.pbt) / 3, pat: (FY.pat - q1.pat) / 3 };
est.eps = est.pat / 995;
const act = { ii: 19856, nii: 19856 - 8681, oi: 9571, pbt: 7530, pat: 5645, eps: 5.67, niiS: 8459, patS: 4212, nim: 4.31, cc: 0.35, adv: 21.9 };
const y = { ii: 17199, nii: 17199 - 7333, oi: 7703, pbt: 5963, pat: 4468, eps: 4.49, niiS: 7311, patS: 3253, nim: 4.54, cc: 0.79 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Interest earned, consol. (₹ cr)', a: act.ii, e: est.ii, c: null, y: y.ii, q: q1.ii, f: 'n0' },
    { k: 'NII, consol. (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income, consol. (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'incl. life premium and MTM' },
    { k: 'PBT, consol. (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consol. (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, consol. (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'PAT, bank standalone (₹ cr)', a: act.patS, e: null, c: 4104, y: y.patS, q: q1.patS, f: 'n0' },
    { k: 'NII, bank standalone (₹ cr)', a: act.niiS, e: null, c: null, y: y.niiS, q: null, f: 'n0' },
    { k: 'NIM, bank (%)', a: act.nim, e: 4.5, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true },
    { k: 'Credit cost, bank (%)', a: act.cc, e: 0.46, c: null, y: y.cc, q: q1.cc, f: 'n2', bp: true },
    { k: 'Consol. advances growth YoY (%)', a: act.adv, e: 15, c: null, y: null, q: null, f: 'pct', pp: true },
  ],
  note: `GAM est. = the initiation's FY27E (interest earned ₹${n0(FY.ii)} cr, NII ₹${n0(FY.nii)} cr, other income ₹${n0(FY.oi)} cr, PBT ₹${n0(FY.pbt)} cr, PAT ₹${n0(FY.pat)} cr) less the reported Q1, spread evenly over Q2-Q4; bank NIM ~4.5% (Q1's 4.53% with EBLR repricing still flowing through), bank credit cost at Q1's 0.46%, advances +15% YoY. Consensus = LSEG standalone PAT. Lower credit cost is better: the tag shows direction only. Consolidated other income and expenses both include Kotak Life's premium, benefits and reserve changes.`,
  src: [SRC.pr, SRC.scr, SRC.psu, SRC.lseg],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry growth in %: left = balance sheet (QoQ, YoY), right = bank P&L lines (QoQ, YoY).
const ops = {
  verticals: [
    ['Net advances (bank)', 13, 25],
    ['Core advances ex FCNR(B) loans and KMIL', 8, 19],
    ['Consolidated advances', null, act.adv],
    ['Deposits, period-end', 14, 23],
    ['Average deposits', 8, 19],
    ['Average CASA', null, 15],
  ],
  geos: [
    ['NII (bank)', null, pc(act.niiS, y.niiS)],
    ['Fee and services income', null, 21],
    ['Operating expenses', 3, 14],
    ['Operating profit (bank)', null, pc(6382, 5268)],
    ['Provisions (bank)', pc(803, 668), pc(803, 947)],
    ['PAT (bank)', pc(act.patS, q1.patS), pc(act.patS, y.patS)],
    ['PAT (consolidated)', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
    ['PAT (subsidiaries, ₹1,450 cr)', null, 18],
  ],
  kpis: [
    ['NIM (%)', '4.31', '4.53', '−22 bp QoQ: ~15 bp from FCNR(B) liquidity, rest day count; core margin broadly flat'],
    ['Cost of funds (%)', '4.52', '4.46', 'FCNR(B) ₹55,344 cr (US$5.78 bn, 9.7% of June deposits)'],
    ['CASA ratio ex FCNR(B) (%)', '41.8', '40.3', 'Average CASA +15% YoY'],
    ['Credit cost, annualised (%)', '0.35', '0.46', 'Q2FY26: 0.79%; provisions ₹803 cr'],
    ['GNPA / NNPA (%)', '1.04 / 0.24', '1.39 / 0.32 (Q2FY26)', 'PCR above 78%; net slippages ₹1,230 cr (−24% YoY)'],
    ['Slippage ratio (%)', '0.85', '1.03', ''],
    ['Cost-to-income (%)', '45.2', '46.8 (Q2FY26)', 'Cost-to-assets 2.4% (2.67%); opex +11% YoY ex one-offs'],
    ['Unsecured retail share of loans (%)', '8.1', '', 'Unsecured book +₹1,730 cr in Q2 (Q1: +₹707 cr)'],
    ['Capital adequacy / CET1 (%)', '21.9 / 21.4', '', 'No growth capital needed; ECL transition <2% of net worth'],
    ['Subsidiaries PAT (₹ cr)', '1,450', '', '26% of group profit; Securities 348, AMC 287, Prime 251, Life 198; equity/debt MTM negative'],
  ],
  src: [SRC.pr, SRC.call, SRC.lseg],
};

const quotes = [
  ['Kotak Mahindra Bank, results release', 'The moderation in NIM was largely on account of FCNR(B) mobilisation during the quarter.', 'pr'],
  ['Management, Q2FY27 call', '[Margins] should be significantly different [once repo-rate transmission plays out].', 'call'],
  ['Management, Q2FY27 call (on the FCNR(B) funds)', '[The remaining FCNR(B) liquidity will be deployed] over the next few quarters.', 'call'],
  ['Management, Q2FY27 call (on costs)', '[Costs other than acquisition, technology and marketing will be cut] clinically ... [between acquisition cost and origination the] correlation is very sharp.', 'call'],
  ['Retail banking head, Q2FY27 call (paraphrase)', 'The bank will not rush unsecured growth after the recent cycle; unsecured lending is not a customer-acquisition tool.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / 995), ne = F.pat.map(p => p / sh);
const OLDM = { nii: [44714, 50861, 57715], oi: [43600, 49600, 56600], prov: [3771, 4756, 5630], bv: [203.73, 227.9, 255.3] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'NII, consol. (₹ cr)', old: OLDM.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OLDM.oi, neu: F.otherIncome, f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OLDM.prov, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Book value per share (₹)', old: OLDM.bv, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Advances growth, consol. (%)', OLD.aumGrowth, AS.aumGrowth],
    ['Yield on advances (bp)', OLD.yieldOnAum.map(v => v * 100), AS.yieldOnAum.map(v => v * 100)],
    ['Cost of funds (bp)', OLD.costOfFunds.map(v => v * 100), AS.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp)', OLD.creditCost.map(v => v * 100), AS.creditCost.map(v => v * 100)],
  ],
};

const BM = V.blend.methods, mk = k => BM.find(m => m.key === k);
const sotp = mk('sotp'), jpb = mk('jpb'), ri = mk('ri'), pbc = mk('pbc');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const d = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'KOTAKBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'FCNR windfall swells the book and dents the margin; credit cost at a cycle low. Target ₹490, now HOLD on the rally',
  verdict: `In line on group profit (+1% vs our path), a beat on standalone PAT (+3% vs LSEG) and asset quality, a miss on NIM. We raise FY27E EPS ${d(0)}% (FY28-29E ${d(1)}% / ${d(2)}%) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a ${Math.round(pc(M.price.last, prev.price))}% rise since initiation the stock at ₹${n0(M.price.last)} offers ${Math.round(V.upside)}%: HOLD (was BUY).`,
  takeaways: [
    `Consolidated PAT ₹${n0(act.pat)} cr (+${r1(pc(act.pat, y.pat))}% YoY, +${r1(pc(act.pat, q1.pat))}% QoQ) vs our ₹${n0(est.pat)} cr; bank PAT ₹${n0(act.patS)} cr (+29% YoY) beat the LSEG ₹4,104 cr on lower provisions (credit cost 0.35% vs 0.46% in Q1). Subsidiaries ₹1,450 cr (+18%) despite negative MTM.`,
    'Balance sheet jumped: US$5.78 bn (₹55,344 cr) of FCNR(B) deposits, ₹16,100 cr lent via international branches plus the ₹8,900 cr KMIL book took net advances +25% YoY / +13% QoQ (core +19% / +8%) and deposits +23%.',
    `The cost: NIM 4.31% (−22 bp QoQ, ~15 bp from FCNR liquidity), consolidated NII ₹${n0(act.nii)} cr, ${Math.abs(r1(pc(act.nii, est.nii)))}% below our path. Management sees recovery from Q4 as liquidity is deployed and repo cuts finish transmitting.`,
    'What changed: advances growth FY27E 15% → 21% (FY28E 16%), credit cost 0.62% → 0.55%; yields and cost of funds re-based to the H1 run-rate. Method unchanged (SOTP: 1.9x Sep-28E core bank + ₹150 subsidiaries).',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Kotak had worked through its unsecured-retail stress and would compound at 15% with a falling credit cost. Q2 confirms the credit side (credit cost 0.35%, slippage ratio 0.85%, GNPA 1.04%) and adds an unplanned growth boost: the FCNR(B) window delivered three years of cheap, fixed-rate dollar funding, deployed into international-branch loans and a bought book.',
    'Margins are the debate, as for every rupee-rate-cut bank, plus a self-inflicted 15 bp of liquidity drag. We assume NIM troughs in Q2-Q3 and recovers from Q4 as management guides; we do not assume a return to the 4.9-5.0% of FY25. Core growth of 19% is above our 15% and the 1.5-2x nominal-GDP ambition; unsecured is rebuilding carefully (8.1% of loans).',
    `Net effect on estimates: FY27E consolidated PAT ₹${n0(F.pat[0])} cr (+${d(0)}%: lower credit cost, bigger book); FY28-29E ${d(1)}% / ${d(2)}% as the ECL step-up (+12-15 bp, from 1-Apr-2027) and lower-yielding FCNR assets offset the faster growth. Book per share Sep-28E ₹${r1(sotp.metric)} (was ₹241.6).`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `1.9x Sep-28E core bank book + ₹150 subsidiaries = ${sotp.mult}x consolidated book ₹${r1(sotp.metric)}`, Math.round(sotp.value)],
      ['P/B, consolidated (cross-check)', `${pbc.mult}x Sep-28E consolidated book`, Math.round(pbc.value)],
      ['Justified P/B (cross-check)', `ROE ${AS.valuation.sustainableRoe}%, Ke ${r1(V.ke)}%, g ${AS.valuation.g}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method, core multiple (1.9x, own core forward P/B median × the large-four de-rating) and the ₹150 subsidiaries value are unchanged; only the Sep-28E book moves, so the equivalent group multiple is ${sotp.mult}x (was 2.01x). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)} (+2.4% on the day from ₹430.5). The rally since initiation (+${Math.round(pc(M.price.last, prev.price))}%) takes the stock to HOLD. Post-results targets public by 26-Oct: HDFC Securities ₹480, Elara ₹485, PL Capital ₹510.`,
    scen: [['Bear', SC.bear.tp, '1.6x core + ₹127: leadership transition wobbles, CASA slips, credit cost +30 bp'], ['Base', V.tp, '1.9x Sep-28E core + ₹150'], ['Bull', SC.bull.tp, '2.55x core + ₹155: 17%+ growth, NIM recovers, credit cost stays near 35-45 bp']],
  },
  risks: [
    'NIM recovery slips: FCNR liquidity deployed slower or at thinner spreads; faster repo transmission on the EBLR book.',
    'ECL transition (from 1-Apr-2027): the recurring +12-15 bp credit cost is still to be clarified.',
    'Unsecured retail and microfinance rebuild too fast, or vehicle/SME stress returns.',
    'Leadership transition and execution of the Deutsche Bank India acquisition (not in our numbers).',
    'Capital-market subsidiaries: brokerage and AMC earnings and Kotak Life MTM swing with markets.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results, press release and earnings call, results-day news and broker notes of 25-26 Oct, and the 26-Oct closing price (Screener.in daily series). The call transcript (filed later) was not used; quotes are from call summaries published 25-Oct.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KOTAKBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}, NII ${Math.round(est.nii)} vs ${act.nii}`);
