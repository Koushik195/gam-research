// Sagility Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results, declared after the
// close, and the 7:30 pm webinar the same evening). Writes data/raw/SAGILITY/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/SAGILITY.json; old estimates are the
// initiation's (history.json events[0]; D&A, other income and drivers from public/frozen/SAGILITY.json and
// versions/2026-09-30-initiation.json). Usage: node src/model.js SAGILITY && node tools/authoring/SAGILITY.update-Q2FY27.js && node src/model.js SAGILITY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAGILITY', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'SAGILITY.json'));
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'SAGILITY.json'));
const H = rj(path.join(RD, 'history.json'));
const AS = rj(path.join(RD, 'assumptions.json')), AI = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`SAGILITY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Update-date price: NSE close on 23-Oct-2026 (Screener.in daily series, fetched with the app's identity on 23-Dec-2026;
// the same value is the 23-Oct point of the weekly series the model uses). 22-Oct close Rs45.39.
const CLOSE = 44.18;
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is Rs${M.price.last} on ${M.price.lastDate}, not the ${DATE} close Rs${CLOSE}.`);
const price = onFile ? M.price.last : CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 23-Oct-2026 close). The webinar was held on 22-Oct-2026; its transcript was filed later and
// is cited for the call date. Consensus: no pre-results poll was found; the rows use the brokers' own pre-results
// estimates as stated in their 23-Oct-2026 result notes.
const SRC = {
  deck: { t: 'Sagility Q2FY27 investor presentation (results, KPIs, P&L, go-forward table, balance sheet, cash flow), filed with NSE/BSE 22-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=324e9523-b481-4523-9624-dd4145dc77fb.pdf' },
  call: { t: 'Sagility Q2FY27 earnings webinar, 22-Oct-2026 19:30 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7f26afc1-ab6b-48e7-8a12-80b0af6e4638.pdf' },
  isec: { t: 'ICICI Securities Q2FY27 result note, 23-Oct-2026 (its estimates: US$ revenue +14.2% YoY, EBITDA margin 25.2%; target Rs55), as summarised by DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/sagility-ltd/45789' },
  pl: { t: 'PL Capital (Prabhudas Lilladher) Q2FY27 result update, 23-Oct-2026 (its adjusted EBITDA margin estimate 24.7%; BUY, target Rs60 at 18x Sep-28E)', url: 'https://www.plindia.com/pl-research/sagility-sagility-in-q2fy27-result-update-strong-execution-seasonality-to-impact-organic-growth-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (NSE close 23-Oct-2026)', url: 'https://www.screener.in/company/SAGILITY/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions.usdBuild._why, _marginWhy, _otherIncomeWhy,
// _interestWhy): steady-state US$ revenue +2.75% QoQ from Q1's US$207.8 m, no seasonal work in Q2, Rs95.3/US$; adjusted
// EBITDA margin 24.3%; FY27E earn-outs, SARs and ESOS less Q1, spread over Q2-Q4; D&A = FY27E less Q1, over three
// quarters; other income = 4.5% on Rs1,042 cr for a quarter + security deposits + Q1's FX loss; finance cost = bonds
// Rs8.5 cr + a quarter of Rs42.5 cr of lease interest; tax 25%. EPS on the model share count.
const UBo = AI.usdBuild, OBo = AI.otherIncomeBuild;
const est = { usd: UBo.q1Fy27UsdM * (1 + UBo.ssQoQPct / 100) };
est.rev = est.usd * UBo.inrPerUsd.q2Fy27 / 10; est.adj = est.rev * UBo.adjMarginPct[0] / 100;
est.ebitda = est.adj - ((UBo.earnoutsM[0] + 8) + (UBo.sarM[0] - 60) + UBo.esosM[0]) / 3 / 10;
est.dep = (OF.dep[0] - 128.0) / 3;
est.oi = OBo.avgGrossCashCr[0] * OBo.yieldPct / 100 / 4 + OBo.securityDepositCr[0] / 4 + OBo.fxCr[0] / 4;
est.int = AI.interestBuild.ncbCr[0] - 11.3 - 8.7 + AI.interestBuild.leaseCr[0] / 4;
est.pbt = est.ebitda - est.dep + est.oi - est.int; est.pat = est.pbt * (1 - AI.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation, Rs M / 10). EBITDA here = our model's line: adjusted EBITDA less earn-outs and share-based pay,
// before FX (Q2: 5,353 - 27 - 16). Other income = other income + FX. Q1FY27 PBT after the Rs15.1 cr minimum-wage charge.
const act = { rev: 2032.1, usd: 212.6, adj: 535.3, ebitda: 531.0, dep: 132.4, oi: 12.8 - 18.6, int: 18.5, pbt: 374.2, pat: 284.2, eps: 0.61, adjPat: 325.4 };
const q1 = { rev: 1963.5, usd: 207.8, adj: 471.6, ebitda: 466.4, dep: 128.0, oi: 14.3 - 28.3, int: 21.9, pbt: 287.5, pat: 216.8, eps: 0.46, adjPat: 269.7 };
const ly = { rev: 1658.5, usd: 189.4, adj: 435.2, ebitda: 415.2, dep: 121.5, oi: 6.5 + 51.6, int: 25.0, pbt: 326.8, pat: 250.8, eps: 0.54, adjPat: 301.0 };
const am = o => o.adj / o.rev * 100, mg = o => o.ebitda / o.rev * 100, yy = (a, b) => (a / b - 1) * 100;
const cons = { usd: 189.4 * 1.142, usdYoY: 14.2, adjPct: 24.7, ebitdaPct: 25.2 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: cons.usd, y: ly.usd, q: q1.usd, f: 'n1', note: 'Consensus = ICICI Securities' },
    { k: 'US$ revenue growth YoY (%)', a: yy(act.usd, ly.usd), e: yy(est.usd, ly.usd), c: cons.usdYoY, y: null, q: yy(q1.usd, 180.4), f: 'pct', pp: true },
    { k: 'Adjusted EBITDA (₹ cr, company)', a: act.adj, e: est.adj, c: null, y: ly.adj, q: q1.adj, f: 'n0' },
    { k: 'Adjusted EBITDA margin (%)', a: am(act), e: am(est), c: cons.adjPct, y: am(ly), q: am(q1), f: 'pct', bp: true, note: 'Consensus = PL Capital' },
    { k: 'EBITDA after earn-outs & share-based pay (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.ebitdaPct, y: mg(ly), q: mg(q1), f: 'pct', bp: true, note: 'Consensus = ICICI Securities' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: steady-state US$ revenue +2.75% QoQ, ₹95.3/US$, adjusted EBITDA margin 24.3%, earn-outs and share-based pay ₹${r1((est.adj - est.ebitda))} cr, D&A ₹${r1(est.dep)} cr, other income incl. FX ₹${r1(est.oi)} cr (Q1's FX loss repeated), finance cost ₹${r1(est.int)} cr, tax 25%. Actual other income incl. FX −₹5.8 cr (FX loss ₹18.6 cr; Q1 −₹28.3 cr). Q1FY27 PBT and PAT after a ₹15.1 cr minimum-wage gratuity charge. Consensus: no pre-results poll found; rows use ICICI Securities' and PL Capital's own estimates as stated in their 23-Oct-2026 notes (ICICI's EBITDA is after earn-outs and share-based pay, like ours). Company adjusted PAT ₹${n0(act.adjPat)} cr (+8.1% YoY).`,
  src: [SRC.deck, SRC.scr, SRC.isec, SRC.pl],
};
// Operating metrics (presentation and webinar, 22-Oct-2026). Segment US$ growth derived from the revenue mix x US$ revenue
// (Q2FY26 US$189.4 m: payer 88.5%; Q1FY27 US$207.8 m: payer 89.6%; Q2FY27 US$212.6 m: payer 89.9%).
const seg = (s2, s1, s0) => [r1(yy(s2 * act.usd, s1 * q1.usd)), r1(yy(s2 * act.usd, s0 * ly.usd))];
const ops = {
  verticalsHead: 'Revenue (segments in US$, from the mix)', geosHead: 'Profit and cash', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Payer (89.9% of revenue)', ...seg(0.899, 0.896, 0.885)], ['Provider (10.1%)', ...seg(0.101, 0.104, 0.115)], ['Total, US$', r1(yy(act.usd, q1.usd)), r1(yy(act.usd, ly.usd))], ['Total, constant currency (organic)', null, 11.9], ['Total, ₹', r1(yy(act.rev, q1.rev)), r1(yy(act.rev, ly.rev))]],
  geos: [['Adjusted EBITDA (company)', r1(yy(act.adj, q1.adj)), r1(yy(act.adj, ly.adj))], ['EBITDA after earn-outs & share-based pay', r1(yy(act.ebitda, q1.ebitda)), r1(yy(act.ebitda, ly.ebitda))], ['PAT, reported', r1(yy(act.pat, q1.pat)), r1(yy(act.pat, ly.pat))], ['Adjusted PAT (company)', r1(yy(act.adjPat, q1.adjPat)), r1(yy(act.adjPat, ly.adjPat))], ['Operating cash flow', r1(yy(318.2, 316.1)), null]],
  kpis: [
    ['ACV won (US$ m)', '40.2', '35.3', '+18.2% YoY; 31 existing clients and one new logo; incl. a payment-integrity deal with a Big Ten plan worth over US$10 m of ACV, billed on recoveries, so revenue builds over time'],
    ['Adjusted EBITDA margin (%)', '26.3', '24.0', 'Highest in six quarters; full-quarter minimum-wage cost ₹14.8 cr (Q1 ₹7.0 cr); FY27 guide raised to 25-26%'],
    ['Seasonal OE/AEP revenue', 'nil', 'nil', 'Falls in Q3-Q4: FY26 US$50.0 m (~6% of revenue); FY27 seen ~100 bp lower as a share, "marginally lower than flattish"'],
    ['Headcount', '51,486', '47,307', 'Net +4,179 (+16.5% YoY); Chirok adds 750+ (mostly India) from 21-Oct'],
    ['Voluntary attrition, annualised (%)', '25.7', '28.6', 'Q2FY26 26.3%'],
    ['Active client groups / >US$20 m (TTM)', '105 / 10', '82 / 9 (FY26)', '30 clients came with CareSeed; every top-10 client group now above US$20 m'],
    ['Top-3 / top-10 clients, TTM (% of revenue)', '60.1 / 84.4', '59.9 / 83.9 (FY26)', 'Concentration unchanged'],
    ['DSO (days)', '78', '80', ''],
    ['OCF / FCF (₹ cr)', '318 / 276', '316 / 242', 'H1 OCF 64.9% of reported EBITDA; M&A cash ₹134 cr in H1 (CareSeed)'],
    ['Net cash incl. leases (₹ cr)', '113', '−111', 'Mar-26 −₹196 cr; promoter bonds ₹425.5 cr left, repaid in FY27; interim dividend ₹0.15'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Ramesh Gopalan, MD & Group CEO', 'Building on the strong Q2 execution, including our highest adjusted EBITDA margin in six quarters, despite minimum wage increases in Karnataka and Telangana, we are raising our FY \'27 adjusted EBITDA margin guidance from our earlier 24% to 25% to a new 25% to 26%.', 'call'],
  ['Ramesh Gopalan, MD & Group CEO', 'We expect OE and AEP revenue to be slightly lower than last year. But in spite of this, we are continuing with our guidance of low double-digit organic revenue growth in constant currency for FY \'27.', 'call'],
  ['Srinivas Mattapalli, Group CFO', 'It\'s been a combination of very good operating efficiencies that\'s kicked in during this quarter. Plus, a little bit of FX tailwind that we have got from quarter one to quarter two, and we also added a favourable geo mix.', 'call'],
  ['Ramesh Gopalan, MD & Group CEO', 'I think it will still continue to be in the 24% to 26% range, but over a period of time, it could marginally increase if we manage to retain the benefits of AI.', 'call'],
  ['Ramesh Gopalan, MD & Group CEO', 'We\'ve also had some revenue tapering off from some discrete projects from one of our provider clients. That\'s offset some part of the growth that we had in the provider business.', 'call'],
  ['Ramesh Gopalan, MD & Group CEO', 'No, that\'s organic growth. But, yes, Chirok and CareSeed will be on top of that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; D&A, other income from the frozen model; drivers from the initiation's
// assumptions), new = this build. EPS on the model share count. US$ revenue rebuilt from each usdBuild.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = i => r1((ne[i] / oe[i] - 1) * 100);
const usdOld = (() => { const g = 1 + UBo.ssQoQPct / 100, u2 = UBo.q1Fy27UsdM * g, u3 = u2 * g, u4 = u3 * g, a = [UBo.q1Fy27UsdM + u2 + u3 + u4 + UBo.seasonalUsdM[0] + UBo.seasonalUsdM[1]]; a[1] = a[0] * (1 + UBo.growthPct[1] / 100); a[2] = a[1] * (1 + UBo.growthPct[2] / 100); return a; })();
const UB = AS.usdBuild, usdNew = (() => { const g = 1 + UB.ssQoQPct / 100, u3 = UB.q2Fy27UsdM * g, u4 = u3 * g, a = [UB.q1Fy27UsdM + UB.q2Fy27UsdM + u3 + u4 + UB.seasonalUsdM[0] + UB.seasonalUsdM[1] + UB.chirokUsdM[0]]; a[1] = (a[0] - UB.chirokUsdM[0]) * (1 + UB.growthPct[1] / 100) + UB.chirokUsdM[1]; a[2] = a[1] * (1 + UB.growthPct[2] / 100); return a; })();
const ug = a => a.map((v, i) => r1((v / (i ? a[i - 1] : UB.fy26UsdM) - 1) * 100));
const adjOld = [24.2, 24.2, 24.3], adjNew = [r1(((UB.h1AdjEbitdaM + UB.adjMarginPct[0] / 100 * (F.sales[0] * 10 - UB.q1Fy27RevM - UB.q2Fy27RevM)) / (F.sales[0] * 10)) * 100), UB.adjMarginPct[1], UB.adjMarginPct[2]];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['US$ revenue (US$ m)', usdOld.map(r1), usdNew.map(r1)],
    ['US$ revenue growth (%)', ug(usdOld), ug(usdNew)],
    ['Adjusted EBITDA margin, company (%)', adjOld, adjNew],
    ['Other income incl. FX (₹ cr)', OF.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
    ['Capex incl. acquisitions (₹ cr)', AI.capex, AS.capex],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const sinceInit = r1((price / prev.price - 1) * 100), pxPe = r1(price / pe.metric), pv = (a, e) => r1((a / e - 1) * 100);
const out = {
  symbol: 'SAGILITY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin steps up to 26% and the guide follows; growth is a shade slower. EPS up 5-9%, target ₹${n0(V.tp)}, ${rating}`,
  verdict: `Revenue in line, margin well ahead: adjusted EBITDA margin 26.3% (our path 24.3%) and the FY27 guide raised to 25-26%. PAT ₹${n0(act.pat)} cr was ${pv(act.pat, est.pat)}% above our path. We raise FY27-29E EPS by ${chg(0)}% / ${chg(1)}% / ${chg(2)}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}) on the same 13.5x Sep-28E P/E. At ₹${price.toFixed(2)} the upside is ${r1(upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+22.5% YoY, +3.5% QoQ); US$212.6 m, +2.3% QoQ and +12.2% YoY in constant currency (organic +11.9%), a touch below our US$${r1(est.usd)} m and ICICI Securities' US$${r1(cons.usd)} m. Payer revenue rose ~2.7% QoQ in US$; provider (10% of revenue) slipped ~0.6% as one client's discrete projects tapered off.`,
    `Adjusted EBITDA ₹${n0(act.adj)} cr, margin 26.3% (Q1 24.0%; our 24.3%, PL Capital 24.7%), the highest in six quarters despite a full quarter of the minimum-wage increase (₹14.8 cr): efficiencies, a small FX tailwind and geography mix. After earn-outs and share-based pay, EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%; ICICI Securities 25.2%), ${pv(act.ebitda, est.ebitda)}% above our path; a smaller FX loss took PAT to ₹${n0(act.pat)} cr (+13.3% YoY).`,
    'FY27 adjusted EBITDA margin guidance raised to 25-26% (from 24-25%); "low double-digit" organic CC growth kept although seasonal enrolment work will be slightly below last year. ACV wins US$40.2 m (+18% YoY), incl. a payment-integrity deal worth over US$10 m a year. Chirok Health (provider coding and CDI; US$13 m revenue at a 35.8% margin) bought on 21-Oct for US$20 m plus up to US$12.35 m. Net cash ₹113 cr at Sep-26.',
    `What changed: adjusted EBITDA margin +130 bp in FY27E (to ${adjNew[0]}%) and +100 bp in FY28-29E (to 25.2% / 25.3%); US$ revenue −0.6% in FY27E (slower Q3-Q4 and less seasonal work, part offset by Chirok), about flat in FY28-29E. Target ₹${n0(V.tp)} on the unchanged 13.5x Sep-28E P/E; the stock is up ${sinceInit}% since our initiation, so the rating stays ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    'We initiated at HOLD: a well-run, cash-generative US healthcare operations business, fairly priced once the IT sector\'s de-rating is applied, with the risks in a 60% top-3 client share, AI price give-backs, seasonal volumes and promoter selling. Q2 improves the margin half of that case and slightly weakens the growth half: organic US$ revenue rose only ~1.8% QoQ, provider revenue fell and the enrolment season looks smaller. The beat is good quality (efficiency, not one-offs) but leaves the concentration and AI risks where they were.',
    `Estimates: Q3-Q4 steady-state growth 2.0% a quarter (was 2.75%), seasonal work US$48 m (was US$52 m) and Chirok US$6 m give FY27E US$${r1(usdNew[0])} m (+${ug(usdNew)[0]}%, ~10.8% organic; was US$${r1(usdOld[0])} m); FY28E adds Chirok's full year (US$15 m). H2 adjusted margin 25.8% gives FY27E ${adjNew[0]}%, mid-guide (was 24.2%); FY28-29E +100 bp to 25.2% / 25.3%, not 26%, as management keeps a 24-26% range and passes most AI gains to clients. A smaller FX loss (₹84 cr, was ₹113 cr) helps; Chirok (₹191 cr upfront, ₹121 cr contingent, in capex as for CareSeed) trims treasury income. EPS +${chg(0)}% / +${chg(1)}% / +${chg(2)}%.`,
    `Why ${rating}: Sep-28E EPS rises from ₹${peOld.metric.toFixed(2)} to ₹${pe.metric.toFixed(2)} and the target to ₹${n0(V.tp)}, but the stock has also risen (₹${price.toFixed(2)}, ${pxPe}x Sep-28E). Brokers pay 17-20x (PL Capital BUY ₹60 at 18x Sep-28E, ICICI Securities BUY ₹55 at 17x); we apply the IT sector's ~26% de-rating to Sagility's own 18x median. BUY needs margins near 26% into FY28 with organic growth back above 12%, or a lower price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the street's method and our multiple: 13.5x Sep-28E reported EPS (Sagility's own 18.2x median forward P/E since May-2025, cut by the nine IT peers' 25.6% move). Only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 23-Oct-2026 close of ₹${price.toFixed(2)} (down 2.7% on the day from ₹45.39). The DCF (₹${n0(dcf.value)}) stays above: it credits a long run of 10%+ US$ growth.`,
    scen: [['Bear', SC.bear.tp, '11x: a top-3 client re-tenders or insources with AI, enrolment shrinks, adjusted margin back below 24%'], ['Base', V.tp, '13.5x Sep-28E'], ['Bull', SC.bull.tp, '15x: US$ growth 13-14% on mid-market and clinical cross-sell, adjusted margin ~26%']],
  },
  risks: [
    'Upside: margins hold at 26% and the payment-integrity and Chirok deals lift organic growth to 13%+; each 50 bp of FY28E margin is ~2.5% of EPS.',
    'Concentration: the top three client groups are 60% of revenue; a re-tender, insourcing with AI or a merger at one would cut growth and margin.',
    'Seasonal volumes: enrolment and AEP work (~5% of revenue) is guided lower; Medicaid and exchange enrolment may shrink further.',
    'AI pricing: most productivity gains go back to clients; faster give-backs would erase the margin gain.',
    'Rupee and supply: a stronger rupee cuts revenue and margin, and hedge losses sit in other income; the promoter (51% at Jun-26) may keep selling blocks at a discount.',
  ],
  estimates,
  keyFinNote: 'EPS is reported: after ₹200-220 cr a year of acquired-intangible amortisation and share-based pay (company go-forward table), which the company\'s adjusted EPS (₹0.70 in Q2) excludes. FY27E includes Q1\'s ₹15.1 cr minimum-wage gratuity charge, shown in other income as Screener does.',
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and investor presentation, the 22-Oct-2026 earnings webinar, the 23-Oct-2026 result notes of ICICI Securities and PL Capital, and the 23-Oct NSE close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SAGILITY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(3)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; US$ ${usdNew.map(r1).join('/')} (old ${usdOld.map(r1).join('/')}); adj% ${adjNew.join('/')}`);
