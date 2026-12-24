// L&T Finance Q2FY27 results update (dated 16-Oct-2026: results and presentation filed on 15-Oct-2026 after market hours,
// analyst call on the morning of 16-Oct-2026; Friday 16-Oct-2026 is the next trading day).
// Writes data/raw/LTF/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/LTF.json; the old (initiation) figures from the frozen initiation model public/frozen/LTF.json and
// history.json. Usage: node src/model.js LTF && node tools/authoring/LTF.update-Q2FY27.js && node src/model.js LTF
// Do NOT run tools/authoring/LTF.js (or its parts) after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'LTF';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'L&T Finance Q2FY27 investor presentation, filed with NSE/BSE on 15-Oct-2026 (20:02 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ee663646-7588-444a-ba45-fc2a27981457.pdf' },
  call: { t: 'L&T Finance Q2FY27 earnings call, 16-Oct-2026 (morning; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=beee00f0-3cc9-4229-a0ca-ee527e60220d.pdf' },
  pr: { t: 'L&T Finance press release, "Highest-ever consolidated PAT of ₹975 crore", 15-Oct-2026 (via Outlook Business PR wire)', url: 'https://www.outlookbusiness.com/spotlight/pr-wire/lt-finance-records-highest-ever-consolidated-pat-of-rs-975-crore-for-the-second-quarter-ended-september-30-2026-up-33-year-on-year' },
  fpj: { t: 'Free Press Journal, "L&T Finance Reports 33% Profit Jump To ₹975 Crore In Q2 FY27", 15-Oct-2026', url: 'https://freepressjournal.in/business/lt-finance-reports-33-profit-jump-to-975-crore-in-q2-fy27-retail-book-grows-29-to-134600-crore' },
  scr: { t: 'Screener.in (consolidated quarterly results, balance sheet, closing price)', url: 'https://www.screener.in/company/LTF/consolidated/' },
};

// Quarterly P&L on the company's consolidated summary basis (presentation p48-50; ₹ cr). Total income = NIM + fee & other
// income (includes treasury income and Screener's 'other income'); opex includes depreciation; credit cost after macro-
// prudential utilisation. Book = consolidated book; average book = the company's (monthly) average.
const q2fy26 = { book: 107096, avg: 104527, ii: 3852, int: 1634, fee: 474, opex: 1068, prov: 635, pbt: 989, pat: 735, eps: 2.94, disb: 18883 };
const q1 = { book: 129634, avg: 126074, ii: 4654, int: 1970, fee: 605, opex: 1267, prov: 800, pbt: 1223, pat: 902, eps: 3.60, disb: 23852 };
const act = { book: 136635, avg: 132909, ii: 4945, int: 1970, fee: 537, opex: 1368, prov: 824, pbt: 1321, pat: 975, eps: 3.89, disb: 24027 };
for (const o of [q2fy26, q1, act]) { o.rev = o.ii + o.fee; o.nii = o.ii - o.int; o.ti = o.nii + o.fee; o.ppop = o.ti - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): the book compounds evenly from the Q1 actual to the FY27E
// ₹1,50,943 cr (+24%). Each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average book
// (fees include the FY27E other income of ₹30 cr, which the company reports inside fee & other income); tax 25.3%.
const g = Math.pow(F0.aum[0] / q1.book, 1 / 3);
const bk = [q1.book * g, q1.book * g * g, F0.aum[0]];
const avgQ = [(q1.book + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { book: bk[0], avg: avgQ[0] };
est.rev = (F0.sales[0] + F0.otherIncome[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.ti = est.rev - est.int; est.ppop = est.ti - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Consolidated book (₹ cr)', a: act.book, e: est.book, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest + fee income (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'NIM + fees (₹ cr)', a: act.ti, e: est.ti, c: null, y: q2fy26.ti, q: q1.ti, f: 'n0' },
    { k: 'NIM + fees, % avg. book (ann.)', a: ann(act, 'ti'), e: ann(est, 'ti'), c: null, y: ann(q2fy26, 'ti'), q: ann(q1, 'ti'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. book (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Retail Gross Stage 3 (%)', a: 2.43, e: null, c: null, y: 2.92, q: 2.48, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: the book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+24%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average book (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Lines are the company's consolidated summary (opex incl. depreciation; credit cost after macro-prudential utilisation, ₹150 cr released in Q2FY26, none in FY27). Ratios are on the company's average book. Screener's reported PAT is ₹973 cr (the presentation rounds to ₹975 cr). Higher is worse for interest expense, opex, credit cost and Stage 3: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.pr, SRC.scr],
};

// Book by business (₹ cr): Q1FY27, Q2FY27, Q2FY26. The page labels the two tables "Industry vertical" and "Geography" and the
// columns "QoQ CC" / "YoY CC": here they are consolidated book by business and disbursements by business, growth QoQ and YoY in %.
const book = [['Rural Business Finance', 32493, 33465, 27460], ['Farmer Finance', 17514, 17397, 15943], ['Two-wheeler', 15068, 16158, 13013], ['Personal loans', 16917, 18664, 10878], ['Home loans', 23008, 23810, 20626], ['LAP', 8622, 9036, 6781], ['SME', 8884, 9495, 7465], ['Gold', 3829, 5043, 1475], ['Wholesale (run-off)', 2098, 2036, 2489]];
const disb = [['Rural Business Finance', 6961, 6356, 6316], ['Farmer Finance', 2453, 1643, 1654], ['Urban Finance (2W, PL, HL, LAP)', 10787, 10329, 8143], ['SME', 1567, 1820, 1468], ['Gold', 1928, 3237, 983], ['Total disbursements', 23852, 24027, 18883]];
const gr = ([k, a, b, c]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: book.map(gr),
  geos: disb.map(gr),
  kpis: [
    ['Yield, company (%)', '14.76', '14.81', 'Q2FY26 14.62%'],
    ['NIM / fee & other income (%)', '8.88 / 1.60', '8.54 / 1.93', 'Q1 fees included ~20 bp of treasury income on surplus liquidity'],
    ['Weighted avg. cost of borrowing (%)', '6.95', '7.20', 'Lowest ever; CP share 8% (5%); FY26 7.35%'],
    ['Opex, % avg. book (%)', '4.08', '4.03', 'Cost-to-income ~39%; 172 gold branches opened in H1'],
    ['Credit cost, % avg. book (%)', '2.46', '2.54', 'No macro-prudential release; guide 2.0-2.2% by Q4FY27'],
    ['Retail GS3 / NS3 (%)', '2.43 / 0.73', '2.48 / 0.77', 'Stage 3 PCR 70.5% (69.6%); consolidated NS3 0.85% (0.90%)'],
    ['RGL & MFI PAR 90+ (%)', '2.6', '2.6', 'Drought-declared areas: ₹1,033 cr, 3.3% of the RGL book'],
    ['ROA / ROE (%)', '2.60 / 13.56', '2.48 / 12.71', 'Q2FY26 2.41 / 11.33 (after macro release)'],
    ['CRAR / Tier 1 (%)', '18.67 / 17.50', '~18 / 17.14', 'Debt/equity 4.21x (4.09x)'],
    ['Book value per share (₹)', '116.8', '112.6', 'Net worth ₹29,267 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sudipta Roy, MD & CEO', 'We consciously chose to attenuate our Rural disbursement momentum and raised risk guardrails in view of the uncertain progression of the monsoons. Now that we have reasonable clarity on the monsoon outcome, we will carefully increase our risk-calibrated rural disbursement momentum.', 'call'],
  ['Sudipta Roy, MD & CEO', 'We would like to reiterate that we are confident of achieving our guided credit cost corridor of 2%-2.2% by Q4FY27.', 'call'],
  ['Sudipta Roy, MD & CEO', 'As the framework is still a draft consultation paper, it would be premature to quantify the final impact ... we expect L&T Finance to navigate the IRDAI consultation paper related impact with minimal disruption to our Lakshya 2031 goals.', 'call'],
  ['Sudipta Roy, MD & CEO', 'We remain hopeful that our RoA trajectory will achieve our guided objective of 2.8% - 3% exit Q4FY27.', 'call'],
  ['Sachinn Joshi, CFO', 'All I can say is 2 quarters left, 2 repo rate increases expected ... we never expected to go below 7%. Since we have gone below 7%, we stand a better chance compared to where [we were].', 'call'],
  ['Sachinn Joshi, CFO', 'We really don\'t see any major movement of this opex to book in the near term. We will continue to ensure that our branch rollout will continue. We want to set up 500 branches for Gold. We want to set up 200 branches for Micro LAP.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Consolidated book (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['Book growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Cost of funds, GAM basis (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Opex (bp of avg. book)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. book)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Fee income (bp of avg. book)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Cheaper funding carries a clean quarter; the IRDAI question is still open. SELL, target ₹${n0(V.tp)} unchanged`,
  verdict: `A small beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}), with a 25 bp fall in borrowing cost offsetting slightly higher opex and credit cost than our path. We trim FY27E cost of funds and raise opex: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (unchanged); at ₹${n0(M.price.last)} the stock is ${r1(Math.abs(upside))}% above it: SELL.`,
  takeaways: [
    `Book ₹${n0(act.book)} cr, +${r1(v(act.book, q2fy26.book))}% YoY and +${r1(v(act.book, q1.book))}% QoQ (our path +${r1((g - 1) * 100)}%). The mix moved further to urban and new products: personal loans +72% YoY (14% of book), gold ₹5,043 cr (Q1 ₹3,829 cr), while rural business finance disbursements fell 9% QoQ and farmer finance 33% QoQ as management tightened rural lending ahead of a weak monsoon (87% of LPA).`,
    `NIM + fees ${ann(act, 'ti').toFixed(2)}% of average book (Q1 ${ann(q1, 'ti').toFixed(2)}%; company 10.48%): the weighted cost of borrowing fell 25 bp to 6.95%, the lowest ever, as CP and repriced bank lines replaced costlier money; interest expense was flat QoQ while the book grew 5%. Fee & other income fell 11% QoQ (Q1 had treasury income on surplus liquidity).`,
    `Credit cost ${ann(act, 'prov').toFixed(2)}% (Q1 ${ann(q1, 'prov').toFixed(2)}%, our path ${ann(est, 'prov').toFixed(2)}%), with no macro-prudential release; retail GS3 2.43%, NS3 0.73%. Opex rose to ${ann(act, 'opex').toFixed(2)}% on branch roll-outs. PBT ₹${n0(act.pbt)} cr (+34% YoY), ROA 2.60%, ROE 13.6%.`,
    `What changed: little. Lower funding cost (we cut FY27E cost of funds 10 bp, FY28-29E 5 bp) is offset in part by higher FY27E opex (+5 bp); book growth, credit cost and the IRDAI fee assumption are unchanged. The stock (₹${n0(M.price.last)}) trades at ~${r1(M.price.last / F.bvps[1])}x FY28E book, still above the 1.6x we think a 13-15% ROE lender earns.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is what the initiation assumed, a little better on funding. Growth came from urban (personal loans, two-wheelers) and gold, with rural business finance and farm equipment held back on purpose; collection efficiency and RGL PAR 90+ (2.6%) were steady, and drought-declared districts are only 3.3% of the rural group-loan book. Credit cost is gliding down as guided (2.54% to 2.46%) and the 2.0-2.2% Q4FY27 exit stays plausible, but it is not yet below our 2.40% FY27E average, so we leave the credit path unchanged.',
    'Funding is the upside. The CFO cut WACB by 25 bp in one quarter by leaning on CPs and repricing short bank lines; two repo hikes are still expected in H2 and incremental money costs 30-40 bp more, so we take only part of the gain: cost of funds 6.65% for FY27E on our basis (H1 actual 6.73% annualised). Opex is running at 4.1% of book as gold and micro-LAP branches open; we raise FY27E to 4.05%.',
    `The open risk is unchanged: IRDAI\'s draft caps on credit-linked insurance commission (distribution income was ~26% of FY26 PBT). Management would not quantify it and expects to offset it over Lakshya 2031 with cross-sell (Hercules), payments and direct insurance distribution; we keep losing a third of distribution income from FY28E. Net, EPS rises ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} and Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}): the target stays ₹${n0(V.tp)}. The stock fell 4% from our 30-Sep price but remains above fair value.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 15 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 2.2x, bear 1.2x), LTF's median forward P/B since it became a retail lender, adjusted for the sector's de-rating. The quarter does not change the evidence: ROE 13.6% against a 13.4% cost of equity, and the IRDAI outcome still unknown. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(Math.abs(upside))}% below the 16-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The street is far more bullish (Motilal Oswal and Emkay kept BUY with ₹330 targets on results day, ~2.2-2.7x FY28E book); our target sits below every broker target we found.`,
    scen: [['Bear', SC.bear.tp, '1.2x: weak monsoon and another microfinance cycle, credit cost ~3%, most insurance income lost'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.2x: Lakshya 2031 on schedule, credit cost below 2.0% by FY29E, IRDAI caps softened']],
  },
  risks: [
    'Upside: credit cost reaches the 2.0-2.2% corridor in Q4FY27 and the 2.8-3.0% ROA exit is met; the market keeps paying 2x+ book (the street\'s view).',
    'Upside: IRDAI\'s final rules are softer than the draft, or come with a glide path; funding stays below 7% despite repo hikes.',
    'Downside: rural stress from the 87%-of-LPA monsoon (drought in Karnataka and Maharashtra) reaches group loans and farm equipment.',
    'Downside: personal loans (+72% YoY) and gold (new, scaling fast) season into higher losses than the Cyclops-based cohorts suggest.',
    'Rates: two repo hikes expected in H2; most of the book is fixed-rate.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, press release and investor presentation, the earnings call held on the morning of 16-Oct-2026 (the transcript was filed later and is quoted for the call), results-day news and the 16-Oct-2026 closing price (Screener.in). Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric). The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est TI ${Math.round(est.ti)} vs ${act.ti}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; book ${Math.round(est.book)}`);
