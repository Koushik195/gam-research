// Eris Lifesciences Q2FY27 (Jul-Sep 2026; financial year ends 31-Mar) results update, dated 27-Oct-2026: the trading day after
// the Monday 26-Oct-2026 board meeting (11:00-13:40 IST; results filed during market hours, earnings call 16:30 IST that day).
// Writes data/raw/ERIS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/ERIS.json; old estimates from history.json (initiation) and old drivers from the frozen initiation model
// (public/frozen/ERIS.json). Modelled on TCS.update-Q2FY27.js, ATUL.update-Q2FY27.js and MANKIND.update-Q2FY27.js.
// Usage: node src/model.js ERIS && node tools/authoring/ERIS.update-Q2FY27.js && node src/model.js ERIS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ERIS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ERIS.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ERIS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`ERIS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OA = FZ.research.assumptions, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const ab = v => Math.abs(Math.round(v));
const MIN = [6, 7, 8]; // minorities (₹ cr a year, Eris M.J. Biopharm's 30% outside holders): ERIS.ctx.js, unchanged
const own = eps => eps.map((x, i) => x - MIN[i] / sh), sep = a => (a[1] + a[2]) / 2;

// Close on 27-Oct-2026 (Screener.in daily series, NSE): ₹1,198.40 (26-Oct ₹1,105.20, 23-Oct ₹1,095.50). The engine has no exchange
// close for ERIS on this date and falls back to Screener's weekly point (23-Oct), so price and upside are set here.
const PRICE = 1198.4, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 27-Oct close ${PRICE}; Team A adds it to data/market/closes/${DATE}.json before publishing`);

// Sources (all public by the 27-Oct-2026 close). BSE refused automated fetches of the filing and the investor presentation (HTTP 403),
// so their figures are taken as reported on results day and cross-checked against Screener's quarterly table and PL's note.
const SRC = {
  res: { t: 'Eris Lifesciences, unaudited consolidated and standalone results for the quarter ended 30-Sep-2026, approved by the board on 26-Oct-2026 (11:00-13:40 IST), as reported by InvestyWise (26-Oct-2026)', url: 'https://www.investywise.com/?p=123111' },
  ppt: { t: 'Eris Lifesciences, Q2 & H1 FY27 investor presentation (filed with BSE on 26-Oct-2026), as summarised by InvestyWise (26-Oct-2026)', url: 'https://www.investywise.com/eris-investor-presentation-for-q2-h1-fy27/' },
  call: { t: 'Eris Q2FY27 earnings call, 26-Oct-2026 16:30 IST (scheduled by the company\'s 19-Oct-2026 intimation; transcript as published by Multibagg)', url: 'https://www.multibagg.ai/deep-dive/concall-monitor/eris-lifesciences-ltd-MBEQU2612/q2-fy27' },
  pl: { t: 'Prabhudas Lilladher, Eris Lifesciences Q2FY27 result update, 27-Oct-2026 (BUY, TP ₹1,500; its pre-results Q2 estimate, results table and call highlights)', url: 'https://plindia.com/ResReport/ERIS-27-10-26-PL.pdf' },
  ao: { t: 'Angel One, 26-Oct-2026 15:39 IST (DBF and EBITDA, Zorvia, H1 cash flow and net debt)', url: 'https://www.angelone.in/news/stocks/eris-lifesciences-share-price-in-focus-q2-fy27-net-profit-rises-39-2' },
  sov: { t: 'Sovrenn results page, 26-Oct-2026 17:09 IST (line items: exceptional charge, tax credit, share of associates)', url: 'https://www.sovrenn.com/financial-results/eris-lifesciences' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income; profit for EPS after minorities) and daily closing prices', url: 'https://www.screener.in/company/ERIS/consolidated/' },
};

// Actuals (₹ cr, consolidated). EBITDA before other income (as Screener and our model). PAT is to shareholders (after minorities,
// as our historical data). Q2FY27 one-offs: ₹35.9 cr exceptional write-off of "at-risk" products (pre-tax; ~₹28.4 cr after tax at 21%)
// and a ₹65 cr tax write-back after the NCLT-approved merger of subsidiaries Aprica, Oaknet and ETL (PL). Before them, PAT to
// shareholders = 183.8 + 28.4 − 65.0 = ₹147.2 cr; tax on PBT before the write-off is then ~21.5%, in line with the 20-21% guidance.
const act = { rev: 892.37, dbf: 809, intl: 83, mat: 225.7, emp: 149.2, oth: 208.1, ebitda: 309.35, dep: 73.4, int: 46.4, oi: 3.2, pat: 183.8, eps: 13.25, dbfE: 288, dbfM: 35.7 };
act.patX = act.pat + 35.9 * 0.79 - 65; act.epsX = act.patX / (act.pat / act.eps);
const q1 = { rev: 873.3, dbf: 801, intl: 72, mat: 239.3, emp: 153.4, oth: 184.4, ebitda: 296.2, dep: 72.1, int: 46.7, oi: 2.4, pat: 142.4, eps: 10.28, dbfE: 279, dbfM: 34.8 };
const ly = { rev: 792.4, dbf: 708, intl: 83, mat: 202.4, emp: 137.5, oth: 164.3, ebitda: 288.21, dep: 69.1, int: 49.6, oi: 2.8, pat: 120.2, eps: 8.82, dbfE: 266, dbfM: 37.6 }; // DBF EBITDA margins as reported (deck / PL)
q1.patX = q1.pat; ly.patX = ly.pat; q1.epsX = q1.eps; ly.epsX = ly.eps;
const cons = { rev: 886.3, ebitda: 307.9, margin: 34.7, pat: 148.3, gm: 100 - 26.9 }; // PL's pre-results Q2 estimate (27-Oct note)

// GAM's implied Q2FY27 estimate = the path stated at initiation: FY27E line growth on Q2FY26 (DBF +13.5%, International +1%), DBF
// EBITDA margin at Q1's ~35% ("management expects Q2 similar, recovery from Q3": lineMargins._why), International at its FY27E 29%;
// D&A, finance cost and other income = FY27E less Q1, spread over three quarters; tax 21%; minorities ₹1.5 cr (FY27E ₹6 cr / 4).
const OG = OA.businessLines.growth, OLM = OA.lineMargins;
const est = { dbf: ly.dbf * (1 + OG.dbf[0] / 100), intl: ly.intl * (1 + OG.intl[0] / 100) };
est.rev = est.dbf + est.intl; est.dbfE = est.dbf * 0.35; est.dbfM = 35; est.ebitda = est.dbfE + est.intl * OLM.intl[0] / 100;
est.dep = (OF.dep[0] - q1.dep) / 3; est.int = (OA.interest[0] - q1.int) / 3; est.oi = (OA.otherIncome[0] - q1.oi) / 3;
est.patX = (est.ebitda - est.dep - est.int + est.oi) * (1 - OA.taxRate[0] / 100) - MIN[0] / 4; est.epsX = est.patX / sh;
const mg = (o, k = 'ebitda', r = 'rev') => o[k] / o[r] * 100;
const gm = o => 100 - o.mat / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Domestic branded formulations', a: act.dbf, e: est.dbf, c: null, y: ly.dbf, q: q1.dbf, f: 'n0' },
    { k: '  International (Swiss Parenterals)', a: act.intl, e: est.intl, c: null, y: ly.intl, q: q1.intl, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: cons.gm, y: gm(ly), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.margin, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: '  DBF EBITDA margin (%)', a: act.dbfM, e: est.dbfM, c: null, y: ly.dbfM, q: q1.dbfM, f: 'pct', bp: true },
    { k: 'PAT to shareholders, before one-offs (₹ cr)', a: act.patX, e: est.patX, c: cons.pat, y: ly.patX, q: q1.patX, f: 'n0' },
    { k: 'PAT to shareholders, reported (₹ cr)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before one-offs (₹)', a: act.epsX, e: est.epsX, c: null, y: ly.epsX, q: q1.epsX, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E line growth on Q2FY26 (DBF +${OG.dbf[0]}%, International +${OG.intl[0]}%), DBF EBITDA margin at Q1's ~35% (as stated at initiation) and International at ${OLM.intl[0]}%; D&A, finance cost and other income = FY27E less Q1 over three quarters (₹${r1(est.dep)} / ${r1(est.int)} / ${r1(est.oi)} cr); tax ${OA.taxRate[0]}%. One-offs: a ₹35.9 cr write-off of at-risk products (exceptional) and a ₹65 cr tax write-back on the merger of three subsidiaries; reported EPS ₹${act.eps}. Consensus = PL's pre-results estimate. Q2FY26 PAT is after ₹14 cr of minorities (Swiss Parenterals' outside holders, bought out in Jan-2026).`,
  src: [SRC.res, SRC.ppt, SRC.pl, SRC.sov, SRC.scr],
};

const g = (a, b) => r1(pct(a, b));
const gp = o => o.rev - o.mat;
const ops = {
  verticalsHead: 'Business lines (revenue and EBITDA)', geosHead: 'Cost and profit lines (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['DBF revenue', g(act.dbf, q1.dbf), 14.1], ['DBF revenue excl. Zorvia portfolio', null, 16.5], ['International revenue', g(act.intl, q1.intl), g(act.intl, ly.intl)], ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)], ['DBF EBITDA', g(act.dbfE, q1.dbfE), g(act.dbfE, ly.dbfE)], ['Consolidated EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)]],
  geos: [['Materials', g(act.mat, q1.mat), g(act.mat, ly.mat)], ['Gross profit', g(gp(act), gp(q1)), g(gp(act), gp(ly))], ['Employee costs', g(act.emp, q1.emp), g(act.emp, ly.emp)], ['Other expenses', g(act.oth, q1.oth), g(act.oth, ly.oth)], ['Depreciation and amortisation', g(act.dep, q1.dep), g(act.dep, ly.dep)], ['Finance cost', g(act.int, q1.int), g(act.int, ly.int)]],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(ly)).toFixed(1)}%: product mix; Bhopal and the Zorvia exit each worth ~100 bp from H2 (company)`],
    ['DBF EBITDA (₹ cr) / margin (%)', `${act.dbfE} / ${act.dbfM}`, `${q1.dbfE} / ${q1.dbfM}`, `Q2FY26 ${ly.dbfE} / ${ly.dbfM}%; H1 ₹567 cr / 35.2%`],
    ['International EBITDA margin (%)', '25.0', '25.0', 'FY26 32%; guided ~25% for FY27 with revenue within ±5% of FY26'],
    ['Diabetes (share of DBF / growth)', '37% / +18.5%', '', 'Its market +16.1% (company); OAD +12% (Q1 +1.9%) as the discontinued brand\'s base passes'],
    ['Semaglutide sales (₹ cr)', '~16-18', '~12', 'Generic market ex-oral ~₹45-50 cr a month, expected to roughly double next year (call)'],
    ['Zorvia out-licensing', '~₹100 cr a year', '', 'Injectables and part of the acute portfolio; Eris keeps the brands and earns a 7% royalty; revenue leaves from Q3'],
    ['Net debt (₹ cr)', '~2,145', '2,255 (Mar-26)', 'H1 −₹111 cr; FY27 target −₹150-200 cr; H1 capex ₹220 cr, ~₹100 cr more in H2'],
    ['Receivable days', '70', '80 (Mar-26)', 'Operating cash flow 105% of EBITDA in H1; H1 ROCE 19% (company)'],
    ['One-off items (₹ cr)', '−35.9 / +65.0', '', 'Write-off of at-risk products (exceptional) / tax write-back on the NCLT-approved merger of Aprica, Oaknet and ETL'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pl, SRC.ao],
};
const quotes = [
  ['Amit Bakshi, Chairman & MD', 'We guided that in H2, the EBITDA margins will be around 35%, which have moved to 36%', 'H2 guidance'],
  ['Amit Bakshi, Chairman & MD', '... this business which we outsourced was not EBITDA positive for us', 'the Zorvia portfolio'],
  ['Sachin Shah, CFO', '30 more crores on an annual basis is what should be added to the depreciation', 'Bhopal capitalisation'],
  ['Amit Bakshi, Chairman & MD', '... almost 20% of that, finally we were not able to sell', 'the at-risk products behind the ₹35.9 cr write-off'],
  ['Amit Bakshi, Chairman & MD', '... we have given a guidance of, you know, 300 basis points ahead of the market', 'domestic growth'],
].map(([who, text, what]) => ({ who, text, src: `Q2FY27 earnings call, 26-Oct-2026 (${what})` }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep-2026 assumptions), new = this build. PAT is the
// engine's (before ₹6-8 cr of minorities); EPS to shareholders deducts them, the basis of the 30x P/E. Both before one-off items.
const old = init.estimates, oeU = old.pat.map(p => p / sh), oe = own(oeU), ne = own(F.eps), chg = ne.map((v, i) => pct(v, oe[i]));
const NA = A, NL = NA.businessLines.growth, NM = NA.lineMargins;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT before minorities (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS to shareholders (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['DBF revenue growth (%)', OG.dbf, NL.dbf],
    ['DBF EBITDA margin (%)', OLM.dbf, NM.dbf],
    ['International revenue growth (%)', OG.intl, NL.intl],
    ['International EBITDA margin (%)', OLM.intl, NM.intl],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
    ['Depreciation and amortisation (₹ cr)', OF.dep, F.dep],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const ownSep = sep(ne), oldSep = sep(oe);
const dInt = NA.interest.map((v, i) => v - OA.interest[i]), dDep = F.dep.map((v, i) => v - OF.dep[i]);
const epsHit = i => (dInt[i] + dDep[i]) * (1 - NA.taxRate[i] / 100) / sh;
const vs = (a, b) => Math.round(pct(a, b));
const ND = [2055, 1605, 855]; // our net-debt path (company basis; assumptions._q2InterestWhy); engine basis is ~₹25 cr lower (investments)
const evGap = ((ND[0] + ND[1]) / 2 - 25) + (F.treasury[0] + F.treasury[1]) / 2; // ₹ cr by which the engine's Sep-27 net debt is lower
const h1 = { rev: 1765.6, ebitda: act.ebitda + q1.ebitda, patX: act.patX + q1.patX };
const out = {
  symbol: 'ERIS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Domestic growth holds and margins turn up; slower deleveraging trims EPS ${ab(chg[2])}-${ab(chg[0])}%. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `In line on revenue and EBITDA, ${ab(pct(act.patX, est.patX))}% below our path on profit before one-offs (more interest). We cut FY27-29E EPS by ${ab(chg[2])}-${ab(chg[0])}% and the target ${ab(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(PRICE)} the stock offers ${Math.round(UP)}% upside: ${rating}${rating === prev.rating ? ' retained' : ` (was ${prev.rating})`}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, ly.rev))}% YoY, +${r1(pct(act.rev, q1.rev))}% QoQ), in line with our ₹${n0(est.rev)} cr and PL's ₹${n0(cons.rev)} cr. Domestic branded formulations (DBF) ₹${act.dbf} cr, +14.1% YoY and +16.5% excluding the portfolio handed to Zorvia: diabetes +18.5%, oral antidiabetics back to +12%, semaglutide ~₹16-18 cr. Swiss Parenterals was flat at ₹${act.intl} cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${r1(pct(act.ebitda, ly.ebitda))}% YoY), margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, our ${r1(mg(est))}%), with gross margin up ${Math.round((gm(act) - gm(q1)) * 100)} bp QoQ. PAT to shareholders before one-offs ~₹${n0(act.patX)} cr (+${vs(act.patX, ly.patX)}% YoY) against our ₹${n0(est.patX)} cr and PL's ₹${n0(cons.pat)} cr: finance cost was ₹${act.int} cr, not the ~₹${n0(est.int)} cr our debt path implied. Reported ₹${n0(act.pat)} cr adds a ₹65 cr tax write-back and deducts a ₹35.9 cr write-off of at-risk products.`,
    `News from the call: a ~₹100 cr a year injectables and acute portfolio that made no EBITDA goes to Zorvia Healthcare (Eris keeps the brands, 7% royalty); H2 EBITDA margin guidance up to ~36% from ~35%; in-house insulin at Bhopal worth ~100 bp of gross margin over two quarters and 150-200 bp by Q2FY28. Swiss Parenterals: FY27 within ±5% of FY26 at ~25% margin, a November shutdown for EU-GMP remediation, no turnaround before Q1FY28.`,
    `What changed: revenue −1% (Zorvia, Swiss), margins +40-60 bp from FY28E, EBITDA unchanged; but net debt fell only ₹111 cr in H1 (FY27 target ₹150-200 cr vs ~₹410 cr in our path), so we raise interest by ₹${n0(dInt[0])}-${n0(dInt[2])} cr a year and D&A by ~₹${n0(dDep[1])} cr (Bhopal). EPS to shareholders FY27-29E ₹${ne[0].toFixed(1)} / ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)} (was ₹${oe[0].toFixed(1)} / ₹${oe[1].toFixed(1)} / ₹${oe[2].toFixed(1)}). The 30x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case rested on the domestic franchise compounding at ~3x the market's pace in its chronic therapies while two fixes (Bhopal insulin and the Swiss EU-GMP re-inspection) came through later than management promised. Q2 supports the first part: DBF grew 16.5% before the Zorvia transfer, diabetes outgrew its market, and gross margin recovered ${Math.round((gm(act) - gm(q1)) * 100)} bp from Q1's dip. Bhopal is on the slower track we assumed (only a negligible share of volumes moved so far; full benefit by Q2FY28), and Swiss Parenterals slipped further: we now model −2% in FY27E (was +1%) at a 25% margin (was 29%), and a partial recovery in FY28E (+12% at 28%).`,
    `Zorvia is the new element. Giving away ~3% of DBF revenue that made no EBITDA cuts FY27-29E revenue by ~1% but lifts the DBF margin: we take ${NM.dbf[0]}% / ${NM.dbf[1]}% / ${NM.dbf[2]}% for FY27-29E (was ${OLM.dbf[0]}% / ${OLM.dbf[1]}% / ${OLM.dbf[2]}%), still short of what the guidance arithmetic gives (Q2 35.7% plus ~2 pt from Zorvia and Bhopal), because semaglutide and biologics carry lower gross margins. Our H2FY27 consolidated margin is ${r1((F.ebitda[0] - h1.ebitda) / (F.sales[0] - h1.rev) * 100)}% against the ~36% guided. The cut to EPS comes from below EBITDA: finance cost ₹${NA.interest.join(' / ')} cr (was ₹${OA.interest.join(' / ')} cr) on management's slower debt paydown, and D&A ~₹${n0(dDep[1])} cr higher on Bhopal's capitalisation. Together they take ₹${epsHit(1).toFixed(1)} / ₹${epsHit(2).toFixed(1)} off FY28-29E EPS.`,
    `Why still ${rating}: at ₹${n0(PRICE)} the stock trades at ${r1(PRICE / ownSep)}x Sep-28E EPS to shareholders, against its own 27.6x median since Apr-2021, and earnings before one-offs grew ${vs(act.patX, ly.patX)}% YoY in Q2. The stock rose 8.4% on 27-Oct (₹1,105.20 to ₹${n0(PRICE)}) and is ${r1(pct(PRICE, prev.price))}% above our initiation price; the upside still needs only the 30x multiple we derived at initiation. PL keeps BUY but cuts its target to ₹1,500 (15x FY28E EV/EBITDA). What would change our view: generic semaglutide turning into a price war, the Swiss re-inspection slipping beyond FY28, or debt falling slower than the guided ₹150-200 cr this year.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `30x Sep-28E EPS to shareholders ₹${r1(ownSep)} (engine: ${pe.mult}x on ₹${r1(pe.metric)} before minorities)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 30x P/E on Sep-28E EPS to shareholders before one-off items (Eris's 27.6x one-year-forward median since Apr-2021 × the pharma factor of 1.082; set at initiation and not re-derived; only its translation onto the engine's pre-minority EPS moves, to ${pe.mult}x from 29.75x). Four weeks on, only the earnings change: Sep-28E EPS to shareholders ₹${r1(ownSep)} (was ₹${r1(oldSep)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 27-Oct-2026 close of ₹${n0(PRICE)}. EV/EBITDA (₹${n0(ev.value)}) uses the engine's net debt, which assumes all free cash repays debt: at Sep-27 it is ~₹${Math.round(evGap / 10) * 10} cr below our path (~₹${Math.round(evGap / sh)} a share); the DCF gives ₹${n0(dcf.value)}.`,
    scen: [['Bear', SC.bear.tp, '26.5x: semaglutide price war, gross margin stays low as biologics grow, EU re-inspection slips beyond FY28, slower deleveraging'], ['Base', V.tp, '30x Sep-28E EPS to shareholders'], ['Bull', SC.bull.tp, '37x: semaglutide a ₹300 cr+ brand, insulin analogs on time from Bhopal, Swiss clears re-inspection early FY28']],
  },
  risks: [
    'Semaglutide: more generic entrants or price cuts; the market is expected to double next year, but Eris is #2 by value with ~₹16-18 cr a quarter.',
    'Swiss Parenterals: the November shutdown and EU-GMP re-inspection; a further delay keeps International flat into FY28 (our FY28E +12%).',
    'Deleveraging: net debt ₹2,145 cr; if FY27 paydown misses ₹150-200 cr (capex, working capital, the Levim joint venture), interest stays higher.',
    'Margins: the Zorvia and Bhopal gains (~100 bp each) arrive later or are absorbed by lower-margin biologics and launch spending.',
    'Upside: DBF keeps growing 16%+ ex Zorvia, H2 margin beats ~36%, and insulin analogs (three launches planned in FY28) add to growth.',
  ],
  estimates,
  keyFinNote: 'Actual PAT and EPS are to shareholders (FY26 includes a ₹150 cr deferred-tax credit). Estimates are before ₹6-8 cr a year of minorities and exclude Q2FY27\'s ₹35.9 cr write-off and ₹65 cr tax write-back.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results (board meeting ended 13:40 IST), the investor presentation and the 16:30 IST earnings call that day, results-day news (InvestyWise, Angel One, Sovrenn), Prabhudas Lilladher\'s 27-Oct-2026 note (for its pre-results estimate and call highlights), and the 27-Oct closing price (Screener.in daily series). BSE refused automated access to the filing and the deck, so their figures are as reported on results day.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ERIS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PATx ${r1(est.patX)} EPSx ${est.epsX.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${r1(act.patX)}/${act.epsX.toFixed(2)}; owners EPS old ${oe.map(r1)} new ${ne.map(r1)} chg ${chg.map(r1)}; Sep-28E own ${r1(ownSep)} (was ${r1(oldSep)})`);
