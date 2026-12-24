// Sammaan Capital Q2FY27 results update (March year-end: FY27 = Apr-2026 to Mar-2027, per the Annual Report FY26 and the
// "quarter and half year ended September 30, 2026" filing). Board meeting and earnings call on Saturday 14-Nov-2026 (results
// and earnings update filed the same day; the company now releases results on Saturdays). Monday 16-Nov-2026 is the next
// trading day; close ₹137.36 (Screener.in daily series; not in data/market/closes, so the engine's last weekly point,
// ₹137.52 on 13-Nov, is replaced here by the actual close for price and upside).
// Writes data/raw/SAMMAANCAP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/SAMMAANCAP.json; the old (initiation) figures from the frozen model public/frozen/SAMMAANCAP.json and history.json.
// Usage: node src/model.js SAMMAANCAP && node tools/authoring/SAMMAANCAP.update-Q2FY27.js && node src/model.js SAMMAANCAP
// Do NOT run the initiation scripts' parts after this: SAMMAANCAP.js is guarded, its parts are not needed for the update.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SAMMAANCAP';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16', CLOSE = 137.36;
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  eu: { t: 'Sammaan Capital earnings update (investor presentation) for the quarter and half year ended 30-Sep-2026, filed with BSE/NSE on 14-Nov-2026 (consolidated income statement p27, balance sheet p28-29, provisions p26, product mix p15, shareholding p24)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/023b6071-a5dc-40c3-8029-03903aba3672.pdf' },
  call: { t: 'Sammaan Capital Q2FY27 earnings call, 14-Nov-2026 (audio on the company website; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=60700304-8c83-443f-a6f6-1c163ea54fda.pdf' },
  iw: { t: 'Investywise, "Sammaan Capital reports consolidated financial results for Q2 FY27" (14-Nov-2026): board approval on 14-Nov-2026', url: 'https://www.investywise.com/sammaan-capital-q2-fy27-financial-results-approved/' },
  q1: { t: 'Sammaan Capital Q1FY27 earnings update (13-Aug-2026): Q1 product mix and disbursals (p9)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=25de6c80-e886-445c-a653-67b786ff6d7e.pdf' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing prices, 13-Nov-2026 ₹137.52 and 16-Nov-2026 ₹137.36)', url: 'https://www.screener.in/company/SAMMAANCAP/consolidated/' },
};

// Quarter lines, company consolidated income statement (₹ cr). fee = fees and commission + gain on derecognition (assignment);
// rec = net gain on fair-value changes + impairment (a write-back is positive) + other income: the provided pool's recoveries,
// treasury gains and new-book credit cost together. core = NII + fee - opex (pre-tax, before recoveries). PBT = core + rec.
const mk = o => { o.nii = o.ii - o.ie; o.core = o.nii + o.fee - o.opex; o.pbt = o.core + o.rec; return o; };
const act = mk({ aum: 59188, disb: 6278, ii: 1161.25, ie: 1299.32, fee: 33.41 + 7.19, opex: 243.74 + 79.44 + 20.44, rec: 648.11 + 216.66 + 0.88, pat: 312.34, eps: 2.69, gnpa: 0.15, nnpa: 0.11, cof: 9.8 });
const q1 = mk({ aum: 56239, disb: 3875, ii: 1078.17, ie: 1335.26, fee: 58.77 + 24.01, opex: 176.61 + 65.29 + 20.11, rec: 490.98 + 240.47 + 30.88, pat: 243.30, eps: 2.09, gnpa: 0.21, nnpa: 0.15, cof: 10.0 });
const q2fy26 = mk({ aum: 64004, ii: 1449.02, ie: 1286.00, fee: 41.13 + 468.81, opex: 201.71 + 97.51 + 21.24, rec: 291.64 - 229.03 + 9.92, pat: 308.47, eps: 3.72, gnpa: 1.4, nnpa: 0.8, cof: 10.9 });
q1.avg = (53160 + q1.aum) / 2; act.avg = (q1.aum + act.aum) / 2;

// GAM's implied Q2 estimate (initiation, frozen model). AUM compounds evenly from the Q1 actual to the FY27E ₹64,855 cr. The engine
// keeps ~₹50 cr a quarter of fair-value gains as recurring treasury income (in fees) and books the pool's recoveries as other income,
// so Q1 on the engine basis is: fee ₹132.8 cr, other income ₹712.3 cr, new-book provisions nil (Q1's net write-back counted as recovery).
// Interest income, fees, opex and provisions = FY27E less Q1, spread over Q2-Q4 in proportion to average AUM; finance cost and recoveries =
// FY27E less Q1 in three equal parts (borrowings were flat; the initiation took recoveries "fading to ~₹570 cr a quarter"); tax 25.2%.
const TRE = 50, g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]], avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const q1e = { fee: q1.fee + TRE, oi: q1.rec - TRE };
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.ie = (F0.interest[0] - q1.ie) / 3;
est.fee = (F0.feeIncome[0] - q1e.fee) * share - TRE; est.opex = (F0.opex[0] - q1.opex) * share;
est.prov = F0.provisions[0] * share; est.pool = (F0.otherIncome[0] - q1e.oi) / 3; est.rec = est.pool + TRE - est.prov;
mk(est); est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / (act.pat / act.eps);
const ann = (o, k) => o[k] * 4 / o.avg * 100, v = (a, e) => (a / e - 1) * 100, vs = (a, e) => (a - e) / Math.abs(e) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursals (₹ cr)', a: act.disb, e: null, c: null, y: null, q: q1.disb, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance costs (₹ cr)', a: act.ie, e: est.ie, c: null, y: q2fy26.ie, q: q1.ie, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Fees & assignment income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Opex incl. depreciation (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Core profit before recoveries (₹ cr)', a: act.core, e: est.core, c: null, y: q2fy26.core, q: q1.core, f: 'n0' },
    { k: 'Recoveries & fair-value gains, net (₹ cr)', a: act.rec, e: est.rec, c: null, y: q2fy26.rec, q: q1.rec, f: 'n0', lowerBetter: false },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, basic (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Cost of funds, coupon (%)', a: act.cof, e: null, c: null, y: q2fy26.cof, q: q1.cof, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr; interest income, fees, opex and new-book provisions = FY27E less Q1, spread over Q2-Q4 by average AUM (Q2 share ${r1(share * 100)}%); finance cost and pool recoveries = FY27E less Q1 in equal thirds (₹${n0(est.ie)} cr and ₹${n0(est.pool)} cr); tax 25.2%. Fees & assignment income = fees and commission + gain on derecognition. Recoveries & fair-value gains, net = net gain on fair-value changes (incl. ~₹50 cr a quarter of treasury gains) + impairment (a ₹217 cr net write-back in Q2, ₹240 cr in Q1; a ₹229 cr charge in Q2FY26) + other income. Core profit = NII + fees − opex; PBT = core profit + recoveries. Q2FY26 includes ₹469 cr of assignment gains on the pre-reset book. EPS on the weighted share count (116.1 cr). No pre-results consensus was published.`,
  src: [SRC.eu, SRC.iw, SRC.scr],
};

// AUM and disbursals by product (Q2 earnings update p15; Q1 from the Q1FY27 earnings update p9). YoY not disclosed by product.
const P = [['Residential housing incl. affordable', 31445, 31390, 2059, 664], ['Secured business & home-equity loans', 14741, 12526, 2585, 2010],
  ['CRE, project, plot & LRD loans', 11188, 10747, 1266, 840], ['Other incl. unsecured & personal loans', 1543, 1314, 367, 99], ['Loans against securities', 270, 262, null, null]];
const ops = {
  verticalsHead: 'AUM by product (₹ cr, 30-Sep-2026)', geosHead: 'Disbursals by product (₹ cr, Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [...P.map(p => [`${p[0]} (${n0(p[1])})`, r1(v(p[1], p[2])), null]),
    [`Total AUM (${n0(act.aum)})`, r1(v(act.aum, q1.aum)), r1(v(act.aum, q2fy26.aum))], ['Loan book (46,482)', r1(v(46482, 43532)), null]],
  geos: [...P.filter(p => p[3]).map(p => [`${p[0]} (${n0(p[3])})`, r1(v(p[3], p[4])), null]), [`Total disbursals (${n0(act.disb)})`, r1(v(act.disb, q1.disb)), null]],
  kpis: [
    ['Loan book / AUM (₹ cr)', '46,482 / 59,188', '43,532 / 56,239', 'On-book 78.5% of AUM (77.4%); FY27 targets ₹53,000 / ₹70,700 cr'],
    ['Disbursals, H1 (₹ cr)', '10,153', '3,875 (Q1)', 'Plan ~₹10,000 cr in H1 and ~₹20,000 cr in H2; 94% secured in Q2 (97%)'],
    ['Interest income / avg. AUM, ann. (%)', ann(act, 'ii').toFixed(2), ann(q1, 'ii').toFixed(2), 'GAM calc.; whole book repriced +25 bp from 1-Nov-2026'],
    ['Cost of funds, coupon (%)', '9.8', '10.0', '~9.6% guided for Sep-26; 9.3% Mar-27 target "may be revised upwards"'],
    ['Opex / avg. AUM, ann. (%)', ann(act, 'opex').toFixed(2), ann(q1, 'opex').toFixed(2), 'Employee cost ₹244 cr (+38% QoQ); company cost-to-income 61.8% (68.4%)'],
    ['GNPA / NNPA (%); stage 2 (% of loans)', '0.15 / 0.11; 1.3', '0.21 / 0.15; 2.8', 'Stage 2 ₹615 cr (₹1,206 cr); stage 3 ₹91 cr'],
    ['Total provisions, ₹ cr (% of loan book)', '4,746 (10.2)', '5,290 (12.2)', 'Fair-value provision ₹1,977 cr (−₹550 cr); overlay ₹1,862 cr; ECL ₹907 cr'],
    ['Net worth (₹ cr) / CRAR (%)', '19,445 / 20.0', '19,129 / 20.1', 'Before ₹906 cr Tranche I money (30-Oct); book ₹162.6/share after it'],
    ['Equity shares (cr) / promoter (%)', '116.46 / 28.34', '', '125.14 / 33.32% after Tranche I; 147.12 / 43.28% after Tranche II (₹2,291 cr by Sep-27)'],
    ['Branches / manpower', '245 / 4,552', '217 (Mar-26)', 'FY27 targets: 270-300 branches, 8,000 people incl. associates'],
  ],
  src: [SRC.eu, SRC.q1, SRC.call],
};

// Quotes: verbatim from the transcript of the 14-Nov-2026 call (spacing errors of the PDF text removed).
const quotes = [
  ['Himanshu Mody, Deputy CEO', 'A part of our loan book is now carried as a fair value book, which means a portion of what we would otherwise be economically interest income is reflected under net gain on fair value changes rather than in the interest income line.', 'call'],
  ['Gagan Banga, MD & CEO', 'The company has just recently increased with effect from November, the whole book by 25 basis points, while our cost of funds are still declining, which is also evident in the interest expense line.', 'call'],
  ['Ramnath Shenoy, Head, Analytics and FP&A (on assignment income)', 'In this quarter, the banks increased their rates, so the spreads got squeezed.', 'call'],
  ['Gagan Banga, MD & CEO', 'And how things are placed today, we are fairly confident that we should be able to meet targets around disbursals and profits and so on and so forth.', 'call'],
  ['Gagan Banga, MD & CEO', 'The one strong correlation that I have over the years realized is that with a little bit of a lag, a declining cost of funds will typically result in the multiple, as in price to book, improving.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const bp = a => a.map(x => Math.round(x * 1000) / 10);
const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'Recoveries, other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // rates in basis points: the page prints drivers to one decimal
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on avg. AUM (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Fees / avg. AUM (bp)', bp(F0.feePct), bp(F.feePct)],
    ['Opex / avg. AUM (bp)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost, new book (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe'), pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = (V.tp / CLOSE - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const ihc = 0.8 * pb.metric; // post-IHC window sensitivity at initiation (0.80x), flagged
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: CLOSE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Recoveries carry the beat; before them the lending book still loses money. FY28E cut ${r1(Math.abs(chgPat[1]))}%, SELL ₹${n0(V.tp)} retained`,
  verdict: `A beat made entirely of recoveries: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr path, as write-backs and fair-value gains on the provided pool (₹${n0(act.rec)} cr) ran ₹${n0(act.rec - est.rec)} cr ahead; before them the business lost ₹${n0(-act.core)} cr pre-tax (our path ₹${n0(-est.core)} cr). We raise FY27E PAT ${sp(chgPat[0])} on recoveries and cut FY28-29E ${sp(chgPat[1])} / ${sp(chgPat[2])} on costs and fees; Sep-28E book barely moves, so the target stays ₹${n0(V.tp)}. At ₹${CLOSE}, ${Math.abs(Math.round(upside))}% downside: SELL.`,
  takeaways: [
    `Growth on plan: AUM ₹${n0(act.aum)} cr (+${r1(v(act.aum, q1.aum))}% QoQ, ${sp(v(act.aum, q2fy26.aum))} YoY), 0.4% above our path; disbursals ₹${n0(act.disb)} cr (+62% QoQ; H1 ₹10,153 cr against the ~₹10,000 cr plan), 94% secured, led by secured business loans (+18% QoQ AUM). GNPA 0.15%, NNPA 0.11%; stage 2 halved to 1.3% of loans.`,
    `The lending business is weaker than our path: interest income ₹${n0(act.ii)} cr (${ann(act, 'ii').toFixed(2)}% of AUM; ${sp(v(act.ii, est.ii))} vs path) against finance cost ₹${n0(act.ie)} cr (cost of funds 9.8% vs ~9.6% guided), so NII was negative at ₹${n0(-act.nii)} cr; fees and assignment income fell to ₹${n0(act.fee)} cr (Q1 ₹${n0(q1.fee)} cr) as banks repriced sold-down pools; opex rose ${r1(v(act.opex, q1.opex))}% QoQ to ₹${n0(act.opex)} cr on hiring.`,
    `Recoveries saved the quarter: a ₹217 cr net impairment write-back and ₹648 cr of fair-value gains (the fair-value provision fell ₹550 cr to ₹1,977 cr) gave ₹${n0(act.rec)} cr vs our ₹${n0(est.rec)} cr. PBT ₹${n0(act.pbt)} cr (our ₹${n0(est.pbt)} cr), PAT ₹${n0(act.pat)} cr, +28% QoQ and +1% YoY.`,
    `What changed: recoveries ₹2,900 cr in FY27E (was ₹2,400 cr), AUM +26% (was +22%), FY27E yield −10 bp, fees −20/−10 bp and opex +30/+30/+10 bp for FY27-29E. PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])}; management still targets ₹1,400 cr for FY27 (our ₹${n0(F.patAttrib[0])} cr). Avenir converted Tranche I on 30-Oct (8.69 cr shares at ₹139, ₹906 cr), as modelled.`,
  ],
  results, ops, quotes,
  view: [
    `Profit still comes from the written-down pool, not from lending. Before recoveries Sammaan lost ₹${n0(-act.core)} cr pre-tax in Q2 (Q1 ₹${n0(-q1.core)} cr): NII is negative because nearly a third of the balance sheet (₹22,360 cr of security receipts, investments and cash) earns fair-value gains rather than interest, and costs are growing ahead of the book. Management's "gross margin" of ₹517 cr (2.9% of assets) counts the fair-value line as margin; we treat most of it as recoveries because it moves with the release of the fair-value provision (₹550 cr in Q2) and will end when the pool is worked out.`,
    `Growth is real but early. H1 disbursals met the plan, and at Q2's pace with H1's run-off AUM reaches ~₹67,000 cr by Mar-27: we now model +26% (company ₹70,700 cr). H2 asks for ₹20,000 cr of disbursals while gold loans, business instalment loans and own-origination personal loans launch: execution and early credit cost are unproven. Rates moved against the company (RBI +25 bp on 7-Oct; coupon 9.8% vs ~9.6% guided), but it repriced the whole book +25 bp from 1-Nov. We keep cost of funds on our basis (H1 ~10.4% on actual borrowings, which fell ₹2,300 cr) and trim FY27E yield to 8.1%.`,
    `Net: FY27E PAT ₹${n0(F.patAttrib[0])} cr, ${sp(chgPat[0])}, on ₹2,900 cr of recoveries; FY28E ₹${n0(F.patAttrib[1])} cr, ${sp(chgPat[1])}, as recoveries fall to ₹1,200 cr while opex rises to 2.8% of AUM with the branch plan (FY28E ROE ${r1(F.roe[1])}%); FY29E ₹${n0(F.patAttrib[2])} cr, ${sp(chgPat[2])}. Book per share is set by ₹20,351 cr of equity after Tranche I, not by these changes: Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). The quarter does not change the evidence behind the 0.45x multiple.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}; rounded to ₹5`, r1(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 11 − g 6) ÷ (Ke ${r1(V.ke)} − g 6)`, r1(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 11%`, r1(ri.value)],
      ['P/E (cross-check, weak)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, r1(pe.value)],
      ['P/B, post-IHC window (flag)', `0.80x Sep-28E BVPS (sensitivity, not base)`, r1(ihc)],
    ],
    text: `Method and multiple unchanged: 0.45x Sep-28E book (Sammaan's own forward P/B median since Apr-2021, 0.69x, × the housing-finance set's −32.2% move at initiation). The P/B value is ₹${r1(pb.value)} (was ₹${r1(pb0.value)}), rounded to ₹${n0(V.tp)}: it sits on the rounding line, so a slightly lower book would print ₹70. Target ₹${n0(V.tp)} (unchanged), ${Math.abs(r1(upside))}% below the 16-Nov-2026 close of ₹${CLOSE} (0.84x the ₹162.6 book after Tranche I). Justified P/B (₹${Math.round(jpb.value)}) and residual income (₹${Math.round(ri.value)}) bracket the target; the P/E cross-check falls with FY28E EPS. Flag kept from the initiation: the post-IHC window (0.80x) gives ~₹${Math.round(ihc)}, a HOLD. The one broker with a dated target (Ventura, Buy ₹377.7, 2-Sep-2026) is far above us. The stock is up 0.6% since initiation and fell 0.1% on 16-Nov.`,
    scen: [['Bear', SC.bear.tp, '0.30x: growth stalls (AUM +12-18%), funding stays dear (+40 bp), new-book credit cost rises toward 1.3-1.5%; long-run ROE 8%'], ['Base', V.tp, '0.45x Sep-28E book'], ['Bull', SC.bull.tp, '0.60x: plan largely delivered (AUM +32-38%), AAA a year early (−40 bp funding), fee programmes build; long-run ROE 14%']],
  },
  risks: [
    `Upside risk to our SELL: the market keeps re-rating the stock on IHC support and falling funding costs (the CEO links P/B to cost of funds and a AAA rating); the post-IHC window gives ~₹${Math.round(ihc)}.`,
    'Recoveries larger or faster than our ₹4,700 cr over FY27-29E (management: ~₹7,000 cr "in due course"); they lift book only modestly (each ₹500 cr pre-tax ≈ ₹2.5 a share).',
    'Execution: H2FY27 needs ₹20,000 cr of disbursals and three product launches (gold, business instalment, own-origination personal loans) on an unseasoned book; credit cost could rise above our 0.8-1.0% for FY28-29E.',
    'Rates: further repo hikes; ~44% of borrowings are term loans rather than bonds; assignment income depends on the spread banks leave on sold-down pools.',
    'Governance and transition: new chairperson after the interim chairman leaves on 22-Nov, statutory auditor rotation next year, legacy court matters about the former promoters (alleged).',
  ],
  estimates,
  keyFinNote: 'Lender layout: FY25-FY26 revenue is Screener\'s (incl. fair-value and assignment gains); FY27-29E revenue = interest income plus fees and assignment income (fair-value gains, which carry most recoveries, sit in other income), so FY27E growth is not like for like; "EBITDA" is the engine\'s proxy (pre-provision profit after credit cost, before recoveries, depreciation and tax), not a lender metric. FY25-FY26 are loss years (FY26 after the ₹6,499 cr exceptional loss); FY26 EPS on year-end shares; FY27-28E EPS on shares after the warrant conversions.',
  asOfNote: `Written with information public by the close on 16-Nov-2026: the Q2FY27 results and earnings update (board meeting on Saturday 14-Nov-2026, filed the same day), the earnings call held on 14-Nov-2026 (quoted from the transcript, filed later), results-day news, and the 16-Nov-2026 closing price of ₹${CLOSE} (Screener.in daily series). No pre-results consensus was published. The sidebar's market cap uses the 116.15 cr shares of Jun-2026 (initiation patch); on the 125.14 cr shares after the 30-Oct-2026 Tranche I conversion it is ₹${n0(125.145 * CLOSE)} cr.`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; PBT ${Math.round(est.pbt)} vs ${Math.round(act.pbt)}; NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; II ${Math.round(est.ii)} vs ${act.ii}; IE ${Math.round(est.ie)} vs ${act.ie}; fee ${Math.round(est.fee)} vs ${act.fee}; opex ${Math.round(est.opex)} vs ${act.opex}; rec ${Math.round(est.rec)} vs ${act.rec}; core ${Math.round(est.core)} vs ${Math.round(act.core)}; AUM ${Math.round(est.aum)}; chgPat ${chgPat.map(r1)}; pb ${pb.value}`);
