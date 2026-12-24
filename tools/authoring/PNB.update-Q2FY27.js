// PNB Q2FY27 results update (dated 19-Oct-2026, the trading day after the Friday 16-Oct-2026 results and analyst call).
// Writes data/raw/PNB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PNB.json; old estimates are the initiation's (public/frozen/PNB.json, the model as published on
// 30-Sep-2026). Consolidated basis, as in the initiation (Screener consolidated quarterly rows); standalone figures
// from the bank's release are labelled as such.
// Usage: node src/model.js PNB && node tools/authoring/PNB.update-Q2FY27.js && node src/model.js PNB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PNB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PNB.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PNB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`PNB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.sharesOut[0];
const OF = O.forecast.F, OV = O.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The call transcript was not used (filed later); management remarks
// are verbatim where a news agency quoted them (PTI via Devdiscourse) and otherwise reported speech.
const SRC = {
  scr: { t: 'Screener.in consolidated quarterly results (Sep-2026 quarter) and daily closing price', url: 'https://www.screener.in/company/PNB/consolidated/' },
  res: { t: 'PNB Q2FY27 results (Reg. 33 filing and press release, 16-Oct-2026), as reported by PSU Connect, 16-Oct-2026', url: 'https://www.psuconnect.in/financial/pnb-q2-net-profit-rises-12-8-to-5-532-crore-gnpa-improves-to-2-55' },
  pti: { t: 'PTI via Devdiscourse, 16-Oct-2026 18:56 IST (results press conference: MD & CEO Ashok Chandra)', url: 'https://www.devdiscourse.com/article/business/3993700-pnb-q2-profit-rises-128-to-rs-5532-crore-bank-in-no-hurry-to-increase-deposit-rates-despite-rbi-rate-hike' },
  call: { t: 'PNB Q2FY27 earnings call, 16-Oct-2026, as summarised by Sovrenn, 19-Oct-2026', url: 'https://www.sovrenn.com/knowledge/punjab-national-bank-concall-q2-fy27-results-14-7-advances-growth-strong-nim-expansion-outlook' },
  mosl: { t: 'Business Today, 17-Oct-2026 (Motilal Oswal post-results note: guidance, ECL, rate sensitivity)', url: 'https://www.businesstoday.in/markets/stocks/story/punjab-national-bank-buy-hold-or-sell-post-q2-results-mofsl-shares-target-562216-2026-10-17' },
  brk: { t: 'Business Today, 19-Oct-2026 10:09 IST (Motilal Oswal, Jefferies, Elara, JM Financial targets)', url: 'https://www.businesstoday.in/markets/stocks/story/pnb-shares-hit-seven-month-high-as-q2-earnings-beat-estimates-check-price-targets-562346-2026-10-19' },
  eq: { t: 'Equentis, 19-Oct-2026 (CLSA and Citi post-results views)', url: 'https://www.equentis.com/blog/pnb-shares-jump-over-6-after-q2-results-should-you-chase-the-rally-clsa-citi-explain/' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less
// Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1;
// other income (excluding associates, which Screener books below the tax line in quarters: ~₹400 cr a quarter, the
// initiation's ₹1,600 cr FY27E) and opex + provisions are one-third each of FY27E less Q1; PAT = PBT × (1 − 25.2%) +
// ₹400 cr associates. Consensus: no poll found; brokers (CLSA, Jefferies, MOSL) said profit beat their estimates.
const ASSOC = 400;
const q1 = { nii: 33589 - 22583, oi: 4365, exp: 8262, pbt: 7108, pat: 5835, eps: 5.06 };
const y = { nii: 32513 - 21858, oi: 4171, exp: 8299, pbt: 6527, pat: 5121, eps: 4.46 }; // Q2FY26
const act = { nii: 35267 - 23464, oi: 3524, exp: 7839, pbt: 7488, pat: 5918, eps: 5.13 };
const rest = OF.nii[0] - q1.nii;
let q = 1.03; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - 4 * ASSOC - q1.oi) / 3, exp: (OF.opex[0] + OF.provisions[0] - q1.exp) / 3 };
est.pbt = est.nii + est.oi - est.exp; est.pat = est.pbt * (1 - 0.252) + ASSOC; est.eps = est.pat / sh;
const ppop = o => o.nii + o.oi - o.exp; // PBT before associates = operating profit less provisions on Screener's lines
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Consolidated; standalone ₹11,601 cr (+10.8% YoY, +7.4% QoQ)' },
    { k: 'Other income ex-associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Treasury ~₹750 cr vs ₹1,716 cr YoY' },
    { k: 'PBT before associates (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Standalone ₹5,532 cr (+12.8% YoY)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Global NIM (%)', a: 2.58, e: null, c: null, y: null, q: 2.5, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: 2.55, e: null, c: null, y: 3.45, q: 2.78, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.25, e: null, c: null, y: 0.36, q: 0.28, f: 'n2', bp: true },
    { k: 'Slippage ratio, annualised (%)', a: 0.77, e: 0.9, c: null, y: 0.71, q: null, f: 'n2', bp: true, note: 'GAM est. = management ceiling (<0.9%)' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income ex-associates, opex + provisions one-third each), tax 25.2%, associates ~₹${ASSOC} cr a quarter added to PAT. Consolidated rows are Screener's (interest earned less interest expended; "expenses" = opex + provisions; share of associates sits below the tax line in quarters). Opex + provisions ₹${n0(act.exp)} cr vs GAM ₹${n0(est.exp)} cr (${r1((act.exp / est.exp - 1) * 100)}%, favourable; standalone provisions ₹97 cr vs ₹541 cr in Q1), shown as a note because the tag logic treats lower as a miss. No consensus poll found: CLSA said profit beat its estimate by ~20%, Jefferies and MOSL (NII +4% vs MOSL) also called a beat. Variance tags are favourable for income and profit; for NPAs and slippage a negative variance is good.`,
  src: [SRC.scr, SRC.res, SRC.pti, SRC.mosl],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry loan growth by segment (left) and deposits/business (right): QoQ (not disclosed) and YoY.
const ops = {
  verticals: [
    ['Retail advances (ex-IBPC)', null, 16.3],
    ['  of which housing', null, 14.3],
    ['  of which vehicle', null, 29.6],
    ['Agriculture (PS)', null, 18.1],
    ['MSME', null, 19.8],
    ['Core advances (ex-IBPC)', null, 17.4],
    ['Global advances (₹13.41 lakh cr)', null, 14.7],
  ],
  geos: [
    ['Global deposits (₹17.77 lakh cr)', null, 9.9],
    ['CASA deposits (₹6.26 lakh cr)', null, 7.3],
    ['Individual savings', null, 8.1],
    ['Fee-based income (₹1,954 cr)', null, 16.0],
    ['Global business (₹31.18 lakh cr)', null, 11.9],
  ],
  kpis: [
    ['NIM: global / domestic (%)', '2.58 / 2.74', '2.50 / 2.64', '56% of loans repo-linked: rate hikes lift NIM'],
    ['CASA ratio (%)', '36.6', '–', 'CASA +7.3% YoY vs deposits +9.9%'],
    ['Cost-to-income, standalone (%)', '50.45', '50.3', 'Q2FY26 51.20%'],
    ['Operating profit, standalone (₹ cr)', '7,532', '–', '+4.2% YoY; core (ex-treasury, recoveries) +29.4%'],
    ['Provisions, standalone (₹ cr)', '97', '541', 'Q2FY26 ₹643 cr; buffer provisions for ECL inside'],
    ['Slippages (₹ cr) / recoveries (₹ cr)', '2,395 / 2,805', '–', 'Slippage +15% QoQ: one road account'],
    ['GNPA / NNPA (%)', '2.55 / 0.25', '2.78 / 0.28', 'GNPA ₹34,190 cr; PCR incl. TWO 97.32%'],
    ['CRAR / CET1 (%)', '17.95 / 14.44', '– / 14.52', 'CRAR 17.19% a year ago'],
    ['RoA / RoE, standalone (%)', '1.05 / 17.32', '–', 'Guidance: RoA ~1%'],
    ['CD ratio (%)', '75.5', '73.8', 'IBPC cut by ₹23,700 cr; FCNR raised US$2.7 bn'],
  ],
  src: [SRC.res, SRC.call, SRC.pti, SRC.scr],
};

const quotes = [
  ['Ashok Chandra, MD & CEO (press conference)', 'The bank recorded a net profit of Rs 5,532 crore in Q2, which is an all-time high, and it has grown at 12.8% year-on-year.', 'pti'],
  ['Ashok Chandra, MD & CEO (press conference)', 'We are not in a hurry to go in the market, raise the deposit rate, because as of now, we are quite comfortable.', 'pti'],
  ['Ashok Chandra, MD & CEO (call, reported)', 'The bank will continue to replace low-yielding advances with new corporate loans; corporate book to grow 17-18% in FY27, pipeline ₹1.5 lakh crore.', 'call'],
  ['Management (call, reported)', 'Credit cost of 0.25-0.30% and RoA of ~1%; one-time ECL impact lowered to ~₹8,000 crore; a 25 bp repo hike adds 7-9 bp to NIM.', 'mosl'],
  ['Motilal Oswal (Buy, ₹140)', 'Earnings beat led by controlled provisions and opex.', 'brk'],
  ['JM Financial (upgraded to Buy, ₹140)', 'Upgrading the stock to BUY with a revised TP of INR 140.', 'brk'],
  ['Citi (Sell, ₹110; reported)', 'Concerns about the sustainability of the bank\'s earnings improvement.', 'eq'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/PNB.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OF.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
    { k: 'Operating expenses (₹ cr)', old: OF.opex, neu: F.opex, f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
    ['Credit cost (bp, unchanged)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), jpb = m('jpb'), ri = m('ri'), pe = m('pe');
const opb = OV.blend.methods.find(x => x.key === 'pb');
const chg = (a, b) => r1((a / b - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'PNB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat on margin and provisions; earnings up, but the stock already sits at our value. HOLD',
  verdict: `Beat: consolidated PAT ₹${n0(act.pat)} cr was ${Math.round(chg(act.pat, est.pat))}% above our path, on NII ${r1(chg(act.nii, est.nii))}% ahead (global NIM +8 bp QoQ to 2.58%) and near-zero standalone provisions (₹97 cr); treasury was weak. We raise FY27E EPS ${r1(chg(ne[0], oe[0]))}% and FY28-29E ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}%, but the 0.70x Sep-28E P/B target stays ₹${n0(V.tp)}; after a ${r1(chg(M.price.last, 116.3))}% jump to ₹${M.price.last} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: HOLD.`,
  takeaways: [
    `Margin turned: consolidated NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), global NIM 2.58% (Q1 2.50%), domestic 2.74%. With 56% of loans repo-linked and the RBI raising rates, management sees 7-9 bp of NIM per 25 bp hike, and is in no hurry to raise deposit rates.`,
    `Growth ahead of plan: advances +14.7% YoY (core ex-IBPC +17.4%; MSME +20%, agri +18%, retail +16%) against deposits +9.9%; CD ratio 75.5%. Corporate guided at 17-18% with a ₹1.5 lakh crore pipeline.`,
    `Asset quality: GNPA 2.55% (−90 bp YoY), NNPA 0.25%, PCR 97%; slippage ₹2,395 cr (0.77%, one road account) more than covered by ₹2,805 cr of recoveries, so provisions fell to ₹97 cr even after ECL buffers. The one-time ECL hit is now guided at ~₹8,000 cr (was ₹9,500-10,000 cr).`,
    `What changed: loan growth FY27E 14% (was 12.5%), yield +4-8 bp, opex/advances −6-8 bp, other income cut ₹${n0(OF.otherIncome[0] - F.otherIncome[0])} cr in FY27E (treasury ~₹750 cr vs ₹1,716 cr YoY). Credit cost and the P/B method unchanged; ROE FY28E ${r1(F.roe[1])}% (was ${r1(OF.roe[1])}%).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was a cheap, re-rated PSU bank whose margin was still falling and whose profits leaned on write-back recoveries and treasury. Q2 removes the first worry sooner than we expected: NIM rose 8 bp as repo-linked loans repriced upward and the FCNR campaign (US$2.7 bn) and IBPC run-down cut funding cost. Core operating profit (ex-treasury and recoveries) rose 29% YoY to 79% of the total, so earnings quality improved even as treasury fell.`,
    `We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28E to ₹${n0(F.pat[1])} cr (was ₹${n0(OF.pat[1])} cr). The second half is lower than H1 (₹${n0(q1.pat + act.pat)} cr consolidated) in our numbers because we keep FY27E credit cost at 0.21%: H1 provisions were close to nil only because recoveries exceeded slippage, and the bank's own credit-cost guidance (0.25-0.30%) is above our full-year figure.`,
    `What we do not change: deposits still grow ~10% against 14-15% loans, so growth needs liquidity run-down that cannot last; FY28-29E credit cost (0.32-0.35%) still carries ~11 bp a year of running ECL; and the one-time ECL transition (~₹8,000 cr, about ₹7 a share before tax) is outside the P&L numbers, as in the initiation.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}); own forward P/B median × PSU-set move`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.70x Sep-28E book, PNB's own forward P/B median since 2021 adjusted for the PSU-bank set's re-rating; the quarter improves earnings but does not change that evidence. Book rises ~1% on higher profit, which leaves the rounded target at ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'below' : 'above'} the 19-Oct-2026 close of ₹${M.price.last} (+4.8% on the day from ₹116.30). The street moved up: CLSA, Jefferies, MOSL, Elara and JM Financial all at ₹140 (Buy/Outperform), Citi ₹110 (Sell). Our target is inside that ₹110-140 range; the gap to the buy side is the multiple (they pay 0.8-0.9x forward book for an ROE we put at 12-13%).`,
    scen: [['Bear', SC.bear.tp, SC.bear.narrative || 'Agri/MSME stress and ECL lift credit cost to ~0.55-0.8%; slower growth; ROE 11%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, SC.bull.narrative || 'NIM reaches 2.6-2.7%, faster growth, credit cost near 0.3%; ROE 14.5%']],
  },
  risks: [
    'Upside: rate hikes keep lifting NIM for several quarters and recoveries stay above slippage, holding credit cost near H1\'s level; the market pays the street\'s 0.8-0.9x book.',
    'Treasury: rising bond yields cut treasury income further (Q2 ~₹750 cr vs ₹1,716 cr YoY) or force mark-to-market losses.',
    'Deposits: loans (+14.7%) outgrow deposits (+9.9%); CASA grew only 7.3%, so a deposit-rate response to RBI hikes would squeeze the margin gain.',
    'ECL transition (~₹8,000 cr): if routed through the P&L rather than reserves, FY28E PAT falls sharply; agri (GNPA highest in the book) and one-off corporate slippages like Q2\'s road account.',
    'State ownership: directed lending, wage revision from Nov-2027, dividend demands.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results, press conference and analyst call as reported that day and on 17-19 Oct, post-results broker views (17-19 Oct), Screener\'s consolidated quarterly rows, and the 19-Oct NSE closing price (Screener daily series). The call transcript was not used; no pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PNB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, exp ${Math.round(est.exp)} vs ${act.exp}, PBT ${Math.round(est.pbt)} vs ${act.pbt}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);
