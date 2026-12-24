// Zen Technologies Q2FY27 (Jul-Sep 2026) results update, dated 2-Nov-2026: results filed Saturday 31-Oct-2026 (17:34 IST),
// investor presentation filed 1-Nov; 2-Nov was the first trading day after them, with the earnings call held that evening
// after the close. March year-end. Writes data/raw/ZENTEC/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/ZENTEC.json; old estimates are the initiation's (history.json); the
// implied quarterly estimate uses the frozen initiation model (public/frozen/ZENTEC.json).
// Usage: node src/model.js ZENTEC && node tools/authoring/ZENTEC.update-Q2FY27.js && node src/model.js ZENTEC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZENTEC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZENTEC.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ZENTEC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`ZENTEC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, A0 = FZ.research.assumptions;
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const p1 = v => r1(v).toFixed(1);
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const pct = (a, b) => r1((a - b) / Math.abs(b) * 100);
const inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// The engine has no exchange close for ZENTEC on 2-Nov (its price is the 30-Oct point), so price and upside use CLOSE.
const CLOSE = 1720.6, PRE_RESULTS = 1588.4; // NSE closes (bhavcopy ClsPric) on 2-Nov and 30-Oct-2026
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const SH_REP = 89.54 / 9.97; // weighted shares behind the reported Q2 basic EPS (crore)

// Sources (all public by 2-Nov-2026; the call was held on the evening of 2-Nov, after the close).
const SRC = {
  res: { t: 'Free Press Journal, 1-Nov-2026 10:03 IST: Zen Q2FY27 consolidated results as filed on 31-Oct-2026 (PBT, total and owners\' PAT, minority interests, basic EPS, H1)', url: 'https://www.freepressjournal.in/business/zen-technologies-q2-fy27-profit-jumps-51-to-895-crore-revenue-surges-99-to-345-crore' },
  ppt: { t: 'Zen Technologies Q2 & H1FY27 investor presentation, filed with NSE/BSE 1-Nov-2026 (P&L summary, order book)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=489491dd-3b6c-4400-b809-56d8f9b846e8.pdf' },
  call: { t: 'Zen Technologies Q2FY27 earnings call, 2-Nov-2026 (held in the evening after the close; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50a5ff5f-7ac9-48a2-9089-50264dd507a7.pdf' },
  std: { t: 'Multibagg, 31-Oct-2026: standalone Q2FY27 results (revenue ₹309.25 cr, PAT ₹79.19 cr)', url: 'https://www.multibagg.ai/market-pulse/articles/zen-technologies-q2-revenue-growth-cmvwlea5c000a2gmt486s1iiy' },
  sov: { t: 'Sovrenn results calendar: Q2FY27 results declared 31-Oct-2026, 17:34 IST', url: 'https://www.sovrenn.com/financial-results/zen-technologies?view=consolidated' },
  cog: { t: 'Zen filing of 17-Oct-2026 (via Arthneeti): 51.98% of Cogknit Semantics for up to ₹135.15 cr in cash, completion by 13-Dec-2026', url: 'https://www.arthneeti.com/announcements/zen-technologies-ltd-announcement-under-regulation-30-lodr-press-release-media-release-18-oct-2026' },
  scr: { t: 'Screener.in consolidated quarterly cost split and 30-Sep-2026 balance sheet; NSE bhavcopy closes (30-Oct and 2-Nov-2026)', url: 'https://www.screener.in/company/ZENTEC/consolidated/' },
};

// Q2FY27 actual, Q1FY27 and Q2FY26 (consolidated, ₹ cr). EBITDA = the company's "operational EBITDA" (revenue less operating
// costs, before other income), the same basis as Screener's operating profit. PBT before exceptional items; PAT to owners.
// Q1 total PAT = H1 ₹133.7 cr less Q2 ₹101.88 cr; Q1 had a ₹3.37 cr exceptional loss (fire at a subsidiary, insured stock).
const q = (rev, ebitda, oi, fin, dep, pbt, patTot, pat, eps) => ({ rev, ebitda, oi, fin, dep, pbt, patTot, pat, eps, nci: patTot - pat });
const act = q(345.13, 131.99, 16.71, 1.13, 8.73, 137.69, 101.88, 89.54, 9.97);
const q1 = q(141.64, 38.72, 19.16, 1.09, 7.86, 48.62, 31.82, 34.46, 3.83);
const ly = q(173.57, 64.74, 25.31, 2.04, 5.71, 82.19, 61.9, 59.40, 6.61);
act.lk = (act.pbt - act.pat) / act.pbt * 100; ly.lk = (ly.pbt - ly.pat) / ly.pbt * 100; q1.lk = (48.62 - 3.37 - q1.pat) / (48.62 - 3.37) * 100;
// GAM's Q2 estimate = the initiation's FY27E path: FY27E revenue less Q1, with Q2 and Q3 each 3/8 of the Q2-Q4 remainder and Q4
// 1/4 (the initiation: deliveries "weighted towards Q2 and Q3", CFO); EBITDA margin = the Q2-Q4 margin needed to reach FY27E
// after Q1; a third of FY27E other income, depreciation and finance cost after Q1; tax plus minorities 27.5% of PBT.
const rest = F0.sales[0] - q1.rev;
const est = { rev: rest * 0.375, m: (F0.ebitda[0] - q1.ebitda) / rest * 100 };
est.ebitda = est.rev * est.m / 100; est.oi = (F0.otherIncome[0] - q1.oi) / 3; est.dep = (F0.dep[0] - q1.dep) / 3; est.fin = (F0.interest[0] - q1.fin) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.fin; est.lk = A0.taxRate[0]; est.pat = est.pbt * (1 - est.lk / 100); est.eps = est.pat / SH_REP;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n1' },
    { k: 'Tax + minorities (% of PBT)', a: act.lk, e: est.lk, c: null, y: ly.lk, q: q1.lk, f: 'pct', bp: true, lowerBetter: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. EBITDA = operational EBITDA (before other income). GAM est. = the initiation's FY27E path: revenue ₹${n0(F0.sales[0])} cr less Q1's ₹${p1(q1.rev)} cr, 3/8 of the rest in Q2 (deliveries "weighted towards Q2 and Q3"); the ${p1(est.m)}% Q2-Q4 margin that FY27E's ${p1(F0.ebitdaMargin[0])}% needs after Q1; a third of the rest of FY27E other income, depreciation and finance cost; tax plus minorities ${est.lk}%. Q1FY27 PAT and its tax-plus-minorities rate are after a ₹3.37 cr exceptional loss (minorities were a ₹2.6 cr credit). No pre-results consensus was found in the sources we could reach.`,
  src: [SRC.res, SRC.ppt, SRC.sov],
};
// Operating metrics. One reported segment; the cost split is Screener's (% of revenue x revenue), order book from the
// presentation (Jun-26: equipment ₹920.6 cr, AMC ₹318.4 cr; Sep-25 book ₹675 cr; Q2FY26 inflow ₹94 cr, Q1FY27 ₹45 cr).
const cost = (rev, m, e, o) => ({ mat: rev * m / 100, emp: rev * e / 100, oth: rev * o / 100 });
const cA = cost(act.rev, 32.82, 12.95, 16.33), cQ = cost(q1.rev, 18.28, 24.34, 30.26), cY = cost(ly.rev, 27.95, 12.58, 22.22);
const BK = { inflow: 481.81, inflowQ1: 45, inflowLy: 94, book: 1375.70, bookQ1: 1239.02, bookLy: 675, eq: 995.0, eqQ1: 920.6, amc: 380.70, amcQ1: 318.42 };
const h1 = { rev: 486.77, ebitda: 170.71, pat: 124.0 }, h1ly = { rev: 331.79, ebitda: 129.45, pat: 107.15 };
const ops = {
  verticalsHead: 'Revenue and costs, Q2FY27 (₹ cr)', geosHead: 'Orders and the half-year (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Revenue (${p1(act.rev)})`, pct(act.rev, q1.rev), pct(act.rev, ly.rev)],
    [`Material cost (${n0(cA.mat)})`, pct(cA.mat, cQ.mat), pct(cA.mat, cY.mat)],
    [`Employee cost (${n0(cA.emp)})`, pct(cA.emp, cQ.emp), pct(cA.emp, cY.emp)],
    [`Other expenses (${n0(cA.oth)})`, pct(cA.oth, cQ.oth), pct(cA.oth, cY.oth)],
    [`Operational EBITDA (${p1(act.ebitda)})`, pct(act.ebitda, q1.ebitda), pct(act.ebitda, ly.ebitda)],
    [`Other income (${p1(act.oi)})`, pct(act.oi, q1.oi), pct(act.oi, ly.oi)],
    [`PAT to owners (${p1(act.pat)})`, pct(act.pat, q1.pat), pct(act.pat, ly.pat)],
  ],
  geos: [
    [`Order inflow (${p1(BK.inflow)})`, pct(BK.inflow, BK.inflowQ1), pct(BK.inflow, BK.inflowLy)],
    [`Order book (${n0(BK.book)})`, pct(BK.book, BK.bookQ1), pct(BK.book, BK.bookLy)],
    [`of which equipment (${n0(BK.eq)})`, pct(BK.eq, BK.eqQ1), null],
    [`of which AMC (${n0(BK.amc)})`, pct(BK.amc, BK.amcQ1), null],
    [`H1 revenue (${p1(h1.rev)})`, null, pct(h1.rev, h1ly.rev)],
    [`H1 operational EBITDA (${p1(h1.ebitda)})`, null, pct(h1.ebitda, h1ly.ebitda)],
    [`H1 PAT to owners (${p1(h1.pat)})`, null, pct(h1.pat, h1ly.pat)],
  ],
  kpis: [
    ['Operational EBITDA margin (%)', p1(mg(act)), p1(mg(q1)), `Q2FY26 ${p1(mg(ly))}%; H1 ${p1(h1.ebitda / h1.rev * 100)}% against FY27 guidance of "mid-30s"`],
    ['Material cost (% of revenue)', p1(cA.mat / act.rev * 100), p1(cQ.mat / q1.rev * 100), `Q2FY26 ${p1(cY.mat / ly.rev * 100)}%: counter-drone (ADS) heavy mix; warranty provision ₹9.3 cr higher than a year ago`],
    ['Order inflow (₹ cr)', p1(BK.inflow), n0(BK.inflowQ1), `More than revenue executed (₹${p1(act.rev)} cr), so the book grew; H1 ₹${n0(BK.inflow + BK.inflowQ1)} cr vs ₹1,175 cr in FY26`],
    ['Order book (₹ cr)', n0(BK.book), n0(BK.bookQ1), 'Equipment ₹995.0 cr, AMC ₹380.7 cr; domestic ₹1,283.8 cr, export ₹91.9 cr'],
    ['Working-capital cycle (days)', '379', '255', 'Receivables from the back-ended quarter and supplier advances; H1 operating cash flow negative (CFO)'],
    ['Receivables / inventories (₹ cr)', '479 / 343', '224 / 188 (Mar-26)', 'Loans and advances ₹158 cr (₹76 cr); receivables mostly government and defence (CFO)'],
    ['Cash and bank balances (₹ cr)', '~968', '1,308 (Mar-26)', 'Debt-free; up to ₹135 cr committed to 51.98% of Cogknit Semantics (17-Oct-2026)'],
    ['Minority interests (₹ cr)', p1(act.nci), `(${p1(-q1.nci)}) credit`, `${p1(act.nci / act.pbt * 100)}% of Q2 PBT; ₹24 cr in FY26`],
    ['Capex budget (₹ cr)', '~150', '–', 'For FY27, and a similar amount for FY28 (CFO); FY26 capex ₹59 cr'],
    ['FY27 revenue outlook (₹ cr)', '1,200-1,300', '–', 'CFO and CMD on the 2-Nov call; H2 must deliver ₹713-813 cr'],
  ],
  src: [SRC.ppt, SRC.call, SRC.res, SRC.scr, SRC.cog],
};

const quotes = [
  ['Hari Haran Chalat, CFO', 'As we have consistently indicated in our earlier interactions, our revenue is expected to be weighted towards Q2 and Q3 and this quarter reflects the execution of the order book we have been building since last year.', 'call'],
  ['Ashok Atluri, CMD', 'Zen has begun delivering the Fast Track Procurement orders received last year, ahead of the contractual timelines.', 'ppt'],
  ['Hari Haran Chalat, CFO', 'Rs. 1200 Crores to Rs. 1300 Crores is what we are comfortable as a topline for this financial year. We have already done 485, so the remaining should be done in the next two quarters.', 'call'],
  ['Hari Haran Chalat, CFO', 'This quarter, we had a higher mix of ADS resulting in Rs. 9.3 Crores higher provision in Q2 FY2027.', 'call'],
  ['Ashok Atluri, CMD', 'The earliest is fourth quarter ... but for some reason, if they do not conclude the FTP process ... that may spill over into the first or maybe worst case, second quarter also. (On counter-drone fast-track orders)', 'call'],
  ['Ashok Atluri, CMD', 'We are reasonably sure about some simulator orders about Rs. 400 plus crores, but with respect to counter drone systems we are not so sure because that is a process that is taking time.', 'call'],
  ['Ashok Atluri, CMD', 'First of all, I am not very sure at all that the order book will be at Rs. 2500 Crores to Rs. 3000 Crores.', 'call'],
  ['Hari Haran Chalat, CFO', 'For this financial year, which is FY2027, we budgeted to do around Rs. 150 Crores of capex. For next financial year, which is FY2028, also we budgeted a similar amount of capex to be done.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => (v / oe[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', A0.ebitdaMargin, A.ebitdaMargin],
    ['Tax + minorities (% of PBT)', A0.taxRate, A.taxRate],
    ['Capex (₹ cr)', A0.capex, A.capex],
    ['Other income (₹ cr)', F0.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
  ],
};
const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const r5 = v => Math.round(v / 5) * 5, dTp = (V.tp / prev.tp - 1) * 100, dayMove = pct(CLOSE, PRE_RESULTS), sinceInit = pct(CLOSE, prev.price);
const vsE = k => pct(act[k], est[k]);
const h2 = F.sales[0] - h1.rev, cogEps = 135.15 * 0.058 * (1 - A.taxRate[1] / 100) / sh;
const lkEps = (F.pbt[1] + F.pbt[2]) / 2 * 0.035 / sh; // Sep-28E EPS lost to the 3.5 pt higher tax-plus-minorities rate
const out = {
  symbol: 'ZENTEC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A record quarter and a 38% margin; FY27E up, FY28-29E cut on minorities and capex. Target ₹${n0(V.tp)}, downgrade to ${rating}`,
  verdict: `A clear beat on revenue (+${p1(vsE('rev'))}%) and margin against our path, but PAT only +${p1(vsE('pat'))}% after a large minority share. We raise FY27E EPS ${sg(dE[0])} and cut FY28-29E by ${p1(-dE[1])}% / ${p1(-dE[2])}% (higher tax plus minorities, ~₹150 cr a year of capex, less cash earning interest), so the target falls ${p1(-dTp)}% to ₹${n0(V.tp)}. After an ${p1(dayMove)}% rise on 2-Nov the stock at ₹${inr2(CLOSE)} offers ${p1(upside)}% upside: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${p1(act.rev)} cr (+${p1(pct(act.rev, ly.rev))}% YoY, +${p1(pct(act.rev, q1.rev))}% QoQ), the highest ever and ${p1(vsE('rev'))}% above our ₹${n0(est.rev)} cr path, as fast-track counter-drone orders were delivered ahead of contract dates. H1 ₹${p1(h1.rev)} cr is already ${Math.round(h1.rev / old.sales[0] * 100)}% of our old FY27E. It was all Zen-made equipment: standalone revenue ₹309 cr, subsidiaries only ~₹36 cr.`,
    `Operational EBITDA ₹${p1(act.ebitda)} cr, margin ${p1(mg(act))}% (our ${p1(est.m)}%; Q1 ${p1(mg(q1))}%) despite ₹9.3 cr more warranty provision on the counter-drone mix and a bigger R&D team; H1 ${p1(h1.ebitda / h1.rev * 100)}%, in line with "mid-30s" guidance. PAT to owners ₹${p1(act.pat)} cr (+${p1(pct(act.pat, ly.pat))}% YoY): minorities took ₹${p1(act.nci)} cr and other income fell to ₹${p1(act.oi)} cr.`,
    `Orders ₹${p1(BK.inflow)} cr took the book to ₹${n0(BK.book)} cr (equipment ₹995 cr, AMC ₹381 cr). Cash paid for the ramp: cash and bank balances fell to ~₹968 cr from ₹1,308 cr in March as the working-capital cycle reached 379 days, and capex is budgeted at ~₹150 cr in each of FY27 and FY28.`,
    `Management is "comfortable" with FY27 revenue of ₹1,200-1,300 cr, but counter-drone fast-track orders come in Q4FY27 at the earliest (possibly Q1-Q2FY28), ~₹400 cr of simulator orders look likely, and the CMD is "not very sure at all" of a ₹2,500-3,000 cr March-27 book. We move FY27E revenue to ₹${n0(F.sales[0])} cr and keep FY28-29E; the 43.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter is the one the initiation waited for: the post-Sindoor order book turned into revenue, back-ended into Q2 as management said, and the margin came back to 38% on volume. The beat is real at the operating line (EBITDA +${p1(vsE('ebitda'))}% vs our path). Less of it reaches Zen's shareholders than we assumed: tax plus minorities took ${p1(act.lk)}% of PBT (our ${est.lk}%), as part-owned subsidiaries (Zen holds 45-76% of six of them) earn a share of the counter-drone work, and other income fell as cash and bank balances dropped ~₹340 cr in H1 while receivables, inventory and supplier advances rose.`,
    `FY27E: revenue ₹${n0(F.sales[0])} cr (+${p1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). H2 at ₹${n0(h2)} cr is ~3% below the low end of management's range: it needs about two-thirds of the ₹995 cr equipment book in six months, and Q1 showed deliveries can slip. Margin 35% (was 33%), tax plus minorities 32% (H1 32.2%), FY27E EPS ₹${p1(ne[0])} (${sg(dE[0])}).`,
    `FY28-29E: revenue unchanged at ₹${n0(F.sales[1])} cr and ₹${n0(F.sales[2])} cr. More of the book is used up in FY27 and orders are slower (H1 inflow ₹${n0(BK.inflow + BK.inflowQ1)} cr), but execution is faster and simulator orders look likely; FY28E still needs ~₹1,000 cr of orders in H2FY27. EPS falls ${p1(-dE[1])}% / ${p1(-dE[2])}% because we now take 31% for tax plus minorities (was 27.5%; ~₹${p1(lkEps)} of Sep-28E EPS) and capex of ₹150 cr a year lifts depreciation and cuts the cash that earns interest. Management's ₹4,000 cr two-year aim would need ~₹2,700 cr in FY28: we do not model it.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (43.5x P/E on Sep-28E EPS: Zen's own one-year-forward P/E median since the April-2023 earnings break, times the defence set's move over the same window) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${p1(upside)}% above the 2-Nov-2026 close of ₹${inr2(CLOSE)}: ${rating}. The stock rose ${p1(dayMove)}% on 2-Nov (from ₹${inr2(PRE_RESULTS)}) and is ${p1(sinceInit)}% above our initiation price; it trades at ${p1(CLOSE / ne[1])}x FY28E EPS. We would turn buyers below ~₹${n0(r5(V.tp / 1.15))}. The DCF (₹${n0(dcf.value)}) still says the price needs growth well beyond FY29. Not in our numbers: the Cogknit purchase (up to ₹135 cr; at most ~₹${p1(cogEps)} of EPS in lost interest) and Hyper-strike revenue from FY28.`,
    scen: [['Bear', SC.bear.tp, '25x: tenders stay slow, counter-drone competition, margin near 31%'], ['Base', V.tp, '43.5x Sep-28E'], ['Bull', SC.bull.tp, '46x: large counter-drone and simulator orders in FY27, exports return, margin ~37%']],
  },
  risks: [
    'Orders: counter-drone fast-track RFPs are not yet out; if orders slip to Q2FY28 or are split among more vendors, FY28E revenue (₹1,400 cr) is at risk.',
    `H2 execution: our FY27E needs ₹${n0(h2)} cr in H2, about two-thirds of the equipment book; one slipped quarter moves FY27E by ~₹150-200 cr.`,
    'Cash: the 379-day working-capital cycle, ~₹150 cr a year of capex and the Cogknit purchase cut the cash that earns ~₹55-60 cr of interest a year; collections from government buyers can be slow.',
    'Minorities: more of the profit may sit in part-owned subsidiaries (stakes 45-76%), so owners\' PAT grows slower than EBITDA.',
    'Upside: the ~₹400 cr simulator orders, export deals (Middle East, CIS, South-East Asia; Europe and US partners) and Hyper-strike (capacity for 180,000 units a year, revenue from FY28) could lift FY28-29E well above ours.',
  ],
  estimates,
  keyFinNote: `Net profit and EPS attributable to Zen's owners (after minority interests). Forecast EPS on ${sh.toFixed(2)} cr shares; the reported Q2 EPS of ₹9.97 uses ~${SH_REP.toFixed(2)} cr weighted shares. FY26 DPS is the engine's (Screener's payout row runs a year late): Zen paid ₹1 a share for FY26.`,
  asOfNote: 'Written with information public by the end of 2-Nov-2026: the Q2FY27 results filed on 31-Oct-2026 (17:34 IST, as reported on 1-Nov), the investor presentation filed 1-Nov-2026, the earnings call held on the evening of 2-Nov-2026 after the close (quoted from the transcript, filed later), the 17-Oct-2026 Cogknit filing, and the 30-Oct and 2-Nov closing prices (NSE). No pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ZENTEC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} m ${r1(est.m)} EBITDA ${r1(est.ebitda)} PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${dE.map(r1).join('/')}; H2 rev ${r1(h2)}`);
