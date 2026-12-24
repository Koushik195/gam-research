// HDB Financial Services Q2FY27 results update (dated 15-Oct-2026: results filed and earnings call held on 14-Oct-2026,
// after market hours; Thursday 15-Oct-2026 is the next trading day).
// Writes data/raw/HDBFS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/HDBFS.json; the old (initiation) figures from the frozen initiation model public/frozen/HDBFS.json and
// history.json. Usage: node src/model.js HDBFS && node tools/authoring/HDBFS.update-Q2FY27.js && node src/model.js HDBFS
// Do NOT run tools/authoring/HDBFS.js (or its parts) after this: it has no as-of guard and would rewrite the 30-Sep text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'HDBFS';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

// Sources (all public by the 15-Oct-2026 close). HDB's own site (hdbfs.com) refused our automated download (HTTP 406) and
// the NSE archive did not answer, so presentation figures are taken as reported on results day.
const SRC = {
  bt: { t: 'BusinessToday, "HDB Financial Q2 PAT climbs 34% to Rs 780 crore; stock slips 4%", 14-Oct-2026 17:11 IST (company release: PAT, NII, AUM, gross loans, Stage 3, PCR, dividend)', url: 'https://www.businesstoday.in/markets/stocks/story/hdb-financial-q2-pat-climbs-34-to-rs-780-crore-stock-slips-4-561614-2026-10-14' },
  ao: { t: 'Angel One, "HDB Financial Services share price falls over 7% after Q2 FY27 results", 15-Oct-2026 (filed results: interest income, finance cost, impairment, BPO revenue, CRAR)', url: 'https://www.angelone.in/news/stocks/hdb-financial-services-share-price-falls-over-7-after-q2-fy27-earnings-results' },
  call: { t: 'HDB Financial Services Q2FY27 earnings call, 14-Oct-2026 (as summarised by Sovrenn and CompoundingAI, 14/15-Oct-2026; transcript filed with NSE on 20-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/hdb-financial-services-concall-q2-fy27-results-30-lap-enterprise-growth-ai-efficiency-outlook' },
  cai: { t: 'CompoundingAI, "HDBFS Q2 FY27 earnings call", 14-Oct-2026 (NIM, cost of borrowing, disbursements by product, guidance)', url: 'https://compoundingai.in/market-news/hdbfs-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in (standalone quarterly results; daily closing price)', url: 'https://www.screener.in/company/HDBFS/' },
};

// Quarterly P&L on the model's (Screener) basis, ₹ cr: revenue = interest income + fees & other income + BPO revenue;
// opex = Screener expenses less loan losses plus depreciation (includes BPO costs); PBT ties to Screener in every quarter.
// Loan losses = impairment on financial instruments (Q2FY27 and Q2FY26: filed results; Q1FY27: initiation, Q1 presentation).
// AUM: company; Q1FY27 AUM = gross loans ₹1,21,846 cr scaled by the Mar-26 AUM/gross-loan ratio (Jun-26 AUM not on file).
const q2fy26 = { aum: 111721, gl: 111409, rev: 4545, int: 1694, ii: 3886.5, opex: 2017 - 748 + 52, prov: 748, pbt: 782, pat: 581, eps: 7.01, bpo: 320 };
const q1 = { aum: 121846 * 118733 / 118493, gl: 121846, rev: 4938, int: 1753, ii: null, opex: 2075 - 697 + 55, prov: 697, pbt: 1055, pat: 785, eps: 9.46, bpo: 313 };
const act = { aum: 124638, gl: 124469, rev: 5005, int: 1817, ii: 4350.8, opex: 2087 - 730 + 57, prov: 730, pbt: 1044, pat: 780, eps: 9.39, bpo: 297 };
for (const o of [q2fy26, q1, act]) { o.nti = o.rev - o.int; o.ppop = o.nti - o.opex; o.nii = o.ii ? o.ii - o.int : null; }
q1.nii = null;

// GAM's implied Q2 estimate (initiation, frozen model): gross loans compound evenly from the Q1 actual to the FY27E level
// (FY26 gross loans ₹1,18,493 cr × 1.14). Each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion
// to average loans; tax 25.2%; 83.03 cr shares.
const glFY27 = 118493 * F0.aum[0] / 118733;
const g = Math.pow(glFY27 / q1.gl, 1 / 3);
const bk = [q1.gl * g, q1.gl * g * g, glFY27];
const avgQ = [(q1.gl + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { gl: bk[0], aum: bk[0] * 118733 / 118493 };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.nti = est.rev - est.int; est.ppop = est.nti - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Gross loans (₹ cr)', a: act.gl, e: est.gl, c: null, y: q2fy26.gl, q: q1.gl, f: 'n0' },
    { k: 'Revenue incl. BPO (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: null, c: null, y: q2fy26.nii, q: null, f: 'n0' },
    { k: 'NIM, company (%)', a: 8.23, e: null, c: null, y: 7.95, q: 8.34, f: 'n2', bp: true },
    { k: 'Net total income (₹ cr)', a: act.nti, e: est.nti, c: null, y: q2fy26.nti, q: q1.nti, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Loan losses (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, company (%, ann.)', a: 2.37, e: F0.creditCost[0], c: null, y: null, q: 2.32, f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: 2.43, e: null, c: null, y: 2.81, q: 2.34, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: gross loans compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E level (AUM +14%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average loans (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Lines on Screener's standalone basis: revenue includes BPO services to HDFC Bank (₹${act.bpo} cr; Q1 ₹${q1.bpo} cr, Q2FY26 ₹${q2fy26.bpo} cr) and opex includes BPO costs and depreciation. Net interest income = interest income less finance cost (Q1 split not on file). Q1FY27 AUM is estimated from gross loans. Higher is worse for interest expense, opex, loan losses, credit cost and Stage 3: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.bt, SRC.ao, SRC.cai, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC": here they are
// loan book growth by product and disbursement growth by product, in % (QoQ, YoY); '–' where not disclosed in the sources.
const ops = {
  verticals: [
    ['Gross loan book (total)', 2.2, 11.7],
    ['Consumer finance', null, 22], ['  Consumer durables', null, 49], ['  Auto loans', null, 22], ['  Relationship personal loans', null, 16],
    ['Commercial vehicles', null, 8], ['Construction equipment', null, 12], ['Unsecured loans', 0.2, null],
  ],
  geos: [
    ['Disbursements (₹18,522 cr)', null, 18.7], ['Enterprise lending', null, 25.5], ['LAP and mortgages', null, 30],
    ['Gold loans', null, 60], ['Consumer finance', null, 25],
  ],
  kpis: [
    ['NIM (%)', '8.23', '8.34', 'Q2FY26 7.95%; FY27 guide 8.2%+'],
    ['Cost of borrowing (%)', '7.04', '6.93', 'First rise in five quarters; new NCDs at 8.2-8.25%'],
    ['Cost-to-income, lending (%)', '39.3', '39.9', 'Q2FY26 40.7%; AI-led onboarding and collections'],
    ['Credit cost (%, ann.)', '2.37', '2.32', `Loan losses ₹${act.prov} cr; FY27 guide ~2.3% ±`],
    ['Gross / net Stage 3 (%)', '2.43 / 1.09', '2.34 / 1.04', 'PCR 55%; Stage 2 build in CV/CE (seasonal, per management)'],
    ['ROA / ROE (%, ann.)', '2.42 / 14.4', '2.5 / 15.0', 'Target ROA 2.5%+'],
    ['CRAR (%)', '21.37', '21.29', 'Debt/equity ~4.9x'],
    ['Secured share of book (%)', '73.9', '73.9', 'Customers 24.8 m'],
    ['BPO revenue (₹ cr)', String(act.bpo), String(q1.bpo), 'Services to HDFC Bank; down 7% YoY'],
    ['Interim dividend (₹/share)', '2', '–', 'Record date 23-Oct-2026'],
  ],
  src: [SRC.cai, SRC.call, SRC.bt, SRC.ao],
};

// Verbatim transcripts were not reachable (see SRC); the lines below are management's statements as reported by the
// call summaries (paraphrase marked).
const quotes = [
  ['Management (call)', 'We have certain plans in place, which as and when they crystallize, we\'ll come and talk to, talk about it.', 'cai'],
  ['Management (call, as reported)', 'On new vehicle asset finance, hitting budgeted numbers with no stress; challenges exist only on the used piece due to weak replacement demand and internal actions taken.', 'call'],
  ['Jaykumar Shah, CFO (as reported)', 'Credit cost of 2.37% this quarter is expected to revert; full-year FY27 credit cost around 2.3%, plus or minus.', 'cai'],
  ['Jaykumar Shah, CFO (as reported)', 'NIM for FY27 at 8.2%-plus, with possible swings of 5-6 basis points; the aim is to deliver an annualised ROA of 2.5%-plus consistently.', 'cai'],
  ['Management (as reported)', 'High repayment rates are constraining net AUM growth; LAP and enterprise disbursements to move up from Q3, with Q4 expected to show strength, and growth to reach 17-18%.', 'call'],
  ['G Ramesh, MD & CEO (as reported)', 'Investments in AI are aimed at improving productivity.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Loan losses (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['NIM on avg. AUM (bp)', F0.nim.map(x => x * 100), F.nim.map(x => x * 100)],
    ['Fees incl. BPO (bp of avg. AUM)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.pat.map((x, i) => (x / F0.pat[i] - 1) * 100);
const px = M.price.last, drop = (px / prev.price - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Profit in line, growth still missing. Estimates cut ${r1(Math.abs(chgPat[0]))}-${r1(Math.abs(chgPat[1]))}%, target ₹${n0(V.tp)}; the ${r1(Math.abs(drop))}% fall makes it a BUY`,
  verdict: `In line on profit, a miss on growth: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr, ${r1(Math.abs(v(act.pat, est.pat)))}% below, but AUM grew only 2.1% QoQ against our ~3.5% path and funding cost turned up. We cut FY27-29E PAT by ${r1(Math.abs(chgPat[0]))}% / ${r1(Math.abs(chgPat[1]))}% / ${r1(Math.abs(chgPat[2]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock fell to ₹${n0(px)}, ${r1(Math.abs(drop))}% below our initiation price: ${r1(upside)}% upside, so the house rule moves us to BUY.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ; disbursements ₹18,522 cr (+18.7% YoY) did not reach the book because repayments stayed high. New engines are moving (LAP/enterprise disbursements +30%, gold +60%, consumer durables book +49%) but CVs (+8%) and unsecured loans (flat QoQ) still hold the total back.`,
    `NII ₹${n0(act.nii)} cr (+${r1(v(act.nii, q2fy26.nii))}% YoY); NIM 8.23% (Q1 8.34%) as the cost of borrowing rose 11 bp to 7.04%, the first rise in five quarters. Cost-to-income fell to 39.3% (40.7% a year ago), so PPOP was ₹${n0(act.ppop)} cr, ${r1(v(act.ppop, est.ppop))}% vs our path.`,
    `Asset quality steady: loan losses ₹${act.prov} cr (credit cost 2.37%, Q1 2.32%, guide ~2.3%), gross Stage 3 2.43% (2.81% a year ago, 2.34% in Q1), PCR 55%. PAT ₹${n0(act.pat)} cr (+34% YoY, flat QoQ); ROA 2.42%, ROE 14.4%; interim dividend ₹2.`,
    `What changed: FY27E AUM growth to 12% (from 14%) and FY28E to 15% (16%), cost of funds +10-20 bp, BPO revenue trimmed. Book value per share and the 2.0x Sep-28E P/B are barely changed, so the target falls only ${r1(Math.abs((V.tp / prev.tp - 1) * 100))}%; the rating moves on price, not on a better view.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was a well-run, well-funded lender whose weak spot is growth. Q2 confirmed both halves. Profit was in line with our path (PAT ${r1(Math.abs(v(act.pat, est.pat)))}% and PPOP ${r1(Math.abs(v(act.ppop, est.ppop)))}% below it) and asset quality held through a seasonally weak quarter. But the book grew 2.1% QoQ, not the ~3.5% our 14% FY27E needed, and management again pushed the growth turn (LAP/enterprise from Q3, "Q4 to show strength", asset finance later). H2 would now need ~4.2% a quarter to reach 14%; we assume ~3.3% and cut FY27E AUM growth to 12%, and FY28E to 15% because the exit rate is lower. We keep FY29E at 17%: the new products (gold, LAP, consumer durables) are growing 30-60%.`,
    'Funding has turned. Cost of borrowing rose 11 bp to 7.04% and new NCDs are pricing at 8.2-8.25%; with repo hikes expected and a mostly fixed-rate book, the 2025 tailwind to NIM is over. We raise cost of funds to 7.05% / 7.15% / 7.15% (was 6.95% / 6.95% / 7.00%), which takes our NIM on average AUM to 8.1% / 8.0% / 7.9%, inside management\'s 8%+ floor. Credit cost stays 2.35% / 2.30% / 2.30% (management ~2.3% ±; Stage 2 build in CV/CE described as seasonal). BPO revenue was ₹297 cr (down 7% YoY): we trim it to ₹1,200 cr for FY27E, which has no effect on profit (cost-plus).',
    `Net, PAT falls ${r1(Math.abs(chgPat[0]))}% / ${r1(Math.abs(chgPat[1]))}% / ${r1(Math.abs(chgPat[2]))}% for FY27-29E and ROE settles at ~13.5-14% (was ~14.5%). Sep-28E book per share is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}): book is driven by retained profit, so lower growth barely dents it. The market has taken a harsher view: the stock fell 4% on results day before the numbers and 7.6% on 15-Oct, ${r1(Math.abs(drop))}% below our 30-Sep price and a record low, at ~${r1(px / F.bvps[1])}x FY28E book.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 15 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 2.3x, bear 1.6x), HDB's median one-year-forward P/B over the twelve months to Sep-2026 adjusted for the sector's de-rating. The quarter changes growth and funding cost, not the evidence behind the multiple: ROE 14.4% against a 13.1% cost of equity. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 15-Oct-2026 close of ₹${n0(px)}: BUY under the house rule (≥15%). The upgrade is mechanical, driven by the fall in the price; the cross-checks (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) sit well below the target, so the BUY rests on the market paying 2x book again once growth turns.`,
    scen: [['Bear', SC.bear.tp, '1.6x: weak monsoon and repo hikes hit CV and small-business borrowers; credit cost ~2.8%, growth 8-13%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.3x: growth reaches 17-18% by FY28 as LAP, gold and asset finance turn; credit cost ~2.15%']],
  },
  risks: [
    'Growth: repayments stay high and asset finance does not turn, so AUM growth stays ~11-12% into FY28 (our biggest estimate risk).',
    'Funding: two repo hikes and NCDs at 8.2%+ squeeze NIM faster than the fixed-rate book reprices; NIM below management\'s 8% floor.',
    'Credit: the Stage 2 build in CV/CE does not revert; a weak monsoon or used-vehicle stress lifts credit cost above 2.5%.',
    'Regulation: IRDAI\'s draft rules on loan-linked insurance commission (we already remove a third of it from FY28E).',
    'Upside: the festive quarter and LAP/gold lift growth to 15%+ in H2; HDFC Bank parentage keeps funding cheaper than peers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results (filed after market hours), the earnings call held on 14-Oct-2026 (quoted as reported by results-day call summaries; the transcript was filed on 20-Oct-2026), results-day news and the 15-Oct-2026 closing price (Screener.in daily series). HDB\'s website refused our automated download of the investor presentation, so presentation figures are as reported by the news sources cited. Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric). The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; rev ${Math.round(est.rev)} vs ${act.rev}; int ${Math.round(est.int)} vs ${act.int}; opex ${Math.round(est.opex)} vs ${act.opex}; prov ${Math.round(est.prov)} vs ${act.prov}; ppop ${Math.round(est.ppop)} vs ${act.ppop}; AUM ${Math.round(est.aum)} vs ${act.aum}; PAT chg ${chgPat.map(r1)}`);
