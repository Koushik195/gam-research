// KEC International Q2FY27 (Jul-Sep 2026) results update, dated 3-Nov-2026: the trading day after the 2-Nov-2026 results (filed
// with the investor presentation on 2-Nov; the earnings call was held on the morning of 3-Nov). Writes
// data/raw/KEC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/KEC.json; old estimates are the initiation's (history.json, and the frozen 30-Sep model for finance costs).
// Usage: node src/model.js KEC && node tools/authoring/KEC.update-Q2FY27.js && node src/model.js KEC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KEC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KEC.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'KEC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`KEC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = x => `${x >= 0 ? '+' : '−'}${Math.abs(r1(x))}`;
// Price: NSE bhavcopy close (ClsPric) on 3-Nov-2026. The engine's weekly Screener series has no 3-Nov point (30-Oct: ₹329.65).
const PX = 316.35, PXDATE = DATE, PX_PREV = 349.0;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 3-Nov-2026 close). Kotak Neo's results page refused our tool's honest user agent, so the results are
// taken from the filed presentation, the call, Screener's quarterly table and other results-day reports. No pre-results consensus found.
const SRC = {
  ppt: { t: 'KEC International Q2FY27 investor presentation (consolidated and standalone P&L, revenue by business, debt, orders), filed with NSE/BSE on 2-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=81f89c56-1641-4a90-8590-a4e775f5c23e.pdf' },
  call: { t: 'KEC International Q2FY27 results conference call, 3-Nov-2026 (morning; we cite the call as held; the transcript was posted later on kecrpg.com)', url: 'https://www.kecrpg.com/public/media/earningsCallRecordingFilesMedia/KEC%20Q2%20FY27%20Earnings%20Call%20Transcript.pdf' },
  angel: { t: 'Angel One, 3-Nov-2026 11:10 IST (results filed 2-Nov-2026; PAT ₹29.74 cr, −81.5%; stock −7% in early trade)', url: 'https://www.angelone.in/news/stocks/kec-international-share-price-falls-over-7-post-q2-fy27-earnings-results-net-profit-down-81-5-yoy' },
  pl: { t: 'Prabhudas Lilladher, "KEC International (KECI IN) Q2FY27 result update: Disappointing Q2; Margin recovery key monitorable", 3-Nov-2026 (BUY, TP ₹406 from ₹451, 11x Sep-28E P/E)', url: 'https://www.plindia.com/pl-research/kec-international-keci-in-q2fy27-result-update-disappointing-q2-margin-recovery-key-monitorable-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income, as the company reports it)', url: 'https://www.screener.in/company/KEC/consolidated/' },
  nse: { t: 'NSE equity bhavcopies, 2-Nov and 3-Nov-2026 (KEC close ₹349.00 and ₹316.35)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261103_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate: the initiation's stated path after Q1 (assumptions _revenueWhy / _marginWhy): FY27E revenue
// ₹25,150 cr "needs +9% in the remaining nine months" and EBITDA margin 6.5% "needs 6.7% in the remaining nine months". So Q2 =
// Q2FY26 revenue x (FY27E less Q1FY27) / (FY26 less Q1FY26); margin = (FY27E EBITDA less Q1) / nine-month revenue; other income,
// finance costs and depreciation = (FY27E less Q1) / 3; tax 23% (the initiation's FY27E rate).
const q1 = { rev: 5024, ebitda: 291, oi: 14, int: 164, dep: 51, pbt: 90, pat: 73, eps: 2.73 };
const act = { rev: 5468, ebitda: 271, oi: 13, int: 191, dep: 53, pbt: 41, pat: 29.74, eps: 1.12 };
const ly = { rev: 6092, ebitda: 430, oi: 5, int: 171, dep: 51, pbt: 213, pat: 161, eps: 6.04 };
const g9 = (init.estimates.sales[0] - q1.rev) / (23506 - 5023), mg9 = (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
const est = { rev: ly.rev * g9, oi: (OF.otherIncome[0] - q1.oi) / 3, int: (OF.interest[0] - q1.int) / 3, dep: (OF.dep[0] - q1.dep) / 3 };
est.ebitda = est.rev * mg9; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - NA.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E after Q1 (nine-month revenue +${r1((g9 - 1) * 100)}% YoY applied to Q2FY26; EBITDA margin ${r1(mg9 * 100)}%, the stated nine-month need; other income, finance costs and depreciation spread evenly; tax 23%). Finance costs ₹${act.int} cr (GAM ₹${n0(est.int)} cr, Q2FY26 ₹${ly.int} cr) took ${Math.round(act.int / act.ebitda * 100)}% of EBITDA; tax rate 27%. No pre-results consensus figure was found.`,
  src: [SRC.ppt, SRC.scr, SRC.angel],
};

// Operating metrics: revenue by business (presentation; Q1FY27 = H1 less Q2) and orders, profit and debt.
const biz = [['T&D (KEC)', 3193, 2767, 3651], ['SAE Towers (Americas)', 493, 450, 429], ['Civil', 957, 994, 968], ['Transportation', 224, 259, 425],
  ['Cables & conductors', 613, 601, 524], ['Oil & gas pipelines', 92, 117, 52], ['Renewables', 13, 56, 190], ['Total (after inter-business)', act.rev, q1.rev, ly.rev]];
const other = [['Order intake', 13528 - 6303, 6303, 10533], ['Order book (end of quarter)', 39946, 37697, 39325], ['Net debt incl. acceptances', 7793, 6568, 6480],
  ['Working capital (days)', 155, 134, 138], ['Finance costs', act.int, q1.int, ly.int], ['Standalone revenue', 4161, 3898, 4949]];
const ops = {
  verticalsHead: 'Revenue by business, Q2FY27 (₹ cr)', geosHead: 'Orders, debt and costs, Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: biz.map(([k, a, q, y]) => [`${k} ${n0(a)}`, pc(a, q), pc(a, y)]),
  geos: other.map(([k, a, q, y]) => [`${k} ${n0(a)}`, pc(a, q), pc(a, y)]),
  kpis: [
    ['Order book + L1 (₹ cr)', '~43,500', '~40,700', 'Record book ₹39,946 cr plus ~₹3,500 cr L1; 65% T&D. Tender pipeline over ₹2 lakh cr'],
    ['Order intake, FY27 to date (₹ cr)', '13,528', '6,303', '~70% T&D; after the quarter, PGCIL orders and L1 of over ₹3,000 cr (largest India T&D order, ~₹1,200 cr)'],
    ['Middle East share of book + L1', '~22%', '~25%', '~₹9,000 cr; awards slow, supplies delayed; clients paid ~₹300 cr of advances against cost claims'],
    ['Middle East hit in Q2', '₹300-350 cr', '–', 'Revenue deferred; 1.25-1.5 pp of EBITDA margin (management)'],
    ['Net debt incl. acceptances (₹ cr)', '7,793', '6,568', '₹600 cr of collections slipped into October; target ~₹6,000 cr by Mar-27 (was ~₹5,500 cr)'],
    ['Net working capital (days)', '155', '134', 'Target ~125 days by Mar-27 (was ~110); Saudi retention 20%'],
    ['FY27 revenue growth guidance', '8-10%', '12-15%', 'H1 −6%: needs ~+20% in H2. No margin guidance'],
    ['Water (Jal Jeevan) receivables (₹ cr)', '800-900', '–', '~₹150 cr collected a quarter; ~₹1,000-1,100 cr of JJM work still in the book'],
    ['Cables revenue, FY27 (₹ cr)', '2,500-2,600', '–', 'Margin 5.5-6%; elastomeric and E-beam lines start production in Q3'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vimal Kejriwal, MD & CEO', 'The impact on revenues has been around INR300 crores to INR350 crores for the quarter. And on margins, it is approximately between 1.25% to 1.5%.', 'call'],
  ['Vimal Kejriwal, MD & CEO', 'On the top line, I think we do expect that we should have around 8% to 10% growth because we have lost around INR600 crores of revenue.', 'call'],
  ['Vimal Kejriwal, MD & CEO', 'My expectation is that this is the lowest number which we have got to. I don\'t see that we will go below this in our margins.', 'call'],
  ['Vimal Kejriwal, MD & CEO', 'Every quarter we have been having a hit of 2%, 3% on account of that, which is why we have not been talking about 9% or 10% margin.', 'call'],
  ['Rajeev Aggarwal, CFO (working capital)', 'We are expecting to be in the region of about 125 days by end of March.', 'call'],
  ['Vimal Kejriwal, MD & CEO (on the cables subsidiary, asked about debt)', 'At some point of time there would be some form of dilution in that business.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const tdOld = ['FY27E', 'FY28E', 'FY29E'].map(y => FZ.research.assumptions.businessLines[y].td), tdNew = ['FY27E', 'FY28E', 'FY29E'].map(y => NA.businessLines[y].td);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', OF.salesGrowth.map(r1), F.salesGrowth.map(r1)],
    ['T&D (KEC) revenue (₹ cr)', tdOld, tdNew],
    ['Finance costs (₹ cr)', OF.interest, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgE = i => r1((ne[i] / oe[i] - 1) * 100), tpch = r1((V.tp / prev.tp - 1) * 100), v = (a, b) => Math.round((a / b - 1) * 100);
const ppEps = F.sales[1] / 100 * (1 - NA.taxRate[1] / 100) / sh; // FY28E EPS per 1pp of EBITDA margin
const at = m => Math.round(m * pe.metric / 5) * 5, upAt = m => Math.round((at(m) / PX - 1) * 100);
const out = {
  symbol: 'KEC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin 5%, profit −82%, debt at a record: a deep miss. Estimates cut 15-38%; BUY kept on the house multiple, flagged',
  verdict: `A heavy miss against our path: revenue ${-v(act.rev, est.rev)}% and EBITDA ${-v(act.ebitda, est.ebitda)}% below it, PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr. We cut FY27E EPS by ${-chgE(0)}% and FY28-29E by ${-chgE(1)}% / ${-chgE(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${sg(tpch)}%). At ₹${PX.toFixed(2)} the house rule still gives ${Math.round(up)}% upside: BUY. That rests on a 30x multiple the market has not paid since early 2026; on PL's 11x it is fairly priced.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pc(act.rev, ly.rev))}% YoY, ${sg(pc(act.rev, q1.rev))}% QoQ) against our ₹${n0(est.rev)} cr. Middle East supply delays cost ₹300-350 cr and land and right-of-way problems held back India T&D: T&D (KEC) −13%, civil −1%, transportation −47%, renewables −93%. SAE Towers (+15%) and cables (+17%) grew.`,
    `EBITDA ₹${act.ebitda} cr, margin ${mg(act).toFixed(1)}% (${mg(ly).toFixed(1)}% a year ago, ${mg(q1).toFixed(1)}% in Q1; our ${mg(est).toFixed(1)}%): freight and war surcharges (1.25-1.5 pp), metro and railway closure costs and claims still unsettled. Finance costs of ₹${act.int} cr took ${Math.round(act.int / act.ebitda * 100)}% of EBITDA; PAT ₹${n0(act.pat)} cr (−82%).`,
    'Orders are strong: a record book of ₹39,946 cr plus ~₹3,500 cr of L1, FY27 intake ₹13,528 cr (~70% T&D) and over ₹3,000 cr of PGCIL orders and L1 after the quarter. Cash is weak: net debt including acceptances ₹7,793 cr (₹6,722 cr in March), working capital 155 days.',
    `What changed: management cut FY27 growth guidance to 8-10% (from 12-15%), raised its March net-debt target to ~₹6,000 cr and gave no margin guidance. We cut revenue ~5-6% and EBITDA margin 40-80 bp for FY27-29E and raise finance costs; the 30x Sep-28E P/E is unchanged (house rule, flagged since initiation).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter hit the thesis where the initiation said it was weak: margin and cash, not orders. H1 order intake was ₹13,528 cr (Q2 ₹7,225 cr, ~70% T&D), the book is a record and the T&D pipeline (PGCIL, the Gulf, Africa, the Americas) is real. But KEC again converted it into thin profit: EBITDA margin fell to 5.0%, finance costs rose to 3.5% of revenue and net debt reached a record. Management could not quantify the remaining closure costs on old railway, metro and water jobs, only that they have cost 2-3% of margin a quarter and should be finished by Q2FY28.',
    `Revenue: H1 was ₹10,491 cr (−6%). We model H2 +7% (T&D lifts in Q4 as the PGCIL orders start), so FY27E is ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), well below management's 8-10%, which needs ~20% growth in H2 while Middle East supplies are still disrupted. FY28E +${r1(F.salesGrowth[1])}% and FY29E +${r1(F.salesGrowth[2])}% on the record book and the Middle East catch-up; civil and transportation shrink by choice (11% of FY27 intake) as KEC turns to T&D.`,
    `Margin and below: FY27E EBITDA margin ${F.ebitdaMargin[0].toFixed(1)}% (needs 6.0% in H2), FY28E ${F.ebitdaMargin[1].toFixed(1)}% (closure costs into H1FY28), FY29E ${F.ebitdaMargin[2].toFixed(1)}%. Finance costs ₹${F.interest.join(' / ')} cr: we do not assume the ₹6,000 cr debt target, which leans on one-off collections and advances. EPS ₹${ne.map(x => x.toFixed(1)).join(' / ')}. Each 1 pp of FY28E margin is worth ~₹${r1(ppEps)} of EPS, so the estimates remain very sensitive to the margin path.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['P/E since Apr-2026 (sensitivity)', `14x Sep-28E EPS (the bear multiple)`, at(14)],
      ['Street P/E (sensitivity)', '11x Sep-28E EPS (PL, 3-Nov-2026)', at(11)],
    ],
    text: `We keep the method and the multiple: 30x Sep-28E EPS, set at initiation by the house rule (KEC's own forward-P/E median since Apr-2021, FY23 trough left out, x the capital-goods peers' move). The quarter cuts earnings; it does not change that derivation. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 3-Nov-2026 close of ₹${PX.toFixed(2)}; the stock fell ${Math.abs(pc(PX, PX_PREV))}% that day from ₹${PX_PREV.toFixed(2)} on about nine times normal volume. As at initiation we flag the multiple: since Apr-2026 the market has paid ~14x (₹${n0(at(14))}, +${upAt(14)}%, still BUY); PL's 11x gives ₹${n0(at(11))} (${upAt(11) >= 0 ? '+' : '−'}${Math.abs(upAt(11))}%, HOLD). The DCF (₹${Math.round(dcf.value)}) says today's working-capital intensity leaves almost nothing for equity.`,
    scen: [['Bear', SC.bear.tp, `14x: disruption and closures last, revenue ${sg(F.salesGrowth[0] - 4)}% / ${sg(F.salesGrowth[1] - 4)}%, margin ${(F.ebitdaMargin[0] - 1).toFixed(1)}-${(F.ebitdaMargin[2] - 1).toFixed(1)}%`], ['Base', V.tp, '30x Sep-28E'], ['Bull', SC.bull.tp, `30.5x: Middle East settles, deferred revenue returns, margin to ${(F.ebitdaMargin[2] + 0.8).toFixed(1)}% by FY29E`]],
  },
  risks: [
    'Balance sheet: record net debt including acceptances (₹7,793 cr) and finance costs at 3.5% of revenue; the ₹6,000 cr March target leans on one-off collections; a stake sale in the cables subsidiary is the stated fallback.',
    'Legacy closure costs (railways, metros, water) that management cannot quantify; ₹800-900 cr of Jal Jeevan receivables; claims against Middle East cost increases to be settled only after the war ends.',
    'Middle East (~22% of book plus L1): logistics, freight and war surcharges; slower Saudi awards.',
    'Execution: land and right-of-way delays in India T&D and wind projects; management\'s 8-10% FY27 growth needs ~20% in H2.',
    'Valuation: our 30x is the house rule on KEC\'s own history; the market (11-14x) prices a low-return, indebted contractor. Upside risks: fast PGCIL execution, claim recoveries, a cables stake sale that cuts debt.',
  ],
  estimates,
  keyFinNote: 'EBITDA on the company\'s lines (bank guarantee charges inside operating costs; Screener\'s annual table counts them as interest). No minorities.',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results and investor presentation filed with NSE/BSE, the earnings call held on the morning of 3-Nov-2026 (cited as held; the transcript was posted later), results-day reports (Angel One), Prabhudas Lilladher\'s 3-Nov-2026 result note, and the 2-3 Nov NSE closing prices (bhavcopy). No pre-results consensus was found; Kotak Neo\'s results page refused our tool, so we used the filed presentation and other reports. Later events are in later-facts.json.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KEC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} (${r1(mg(est))}%) PBT ${n0(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(chgE).join('/')}%`);
