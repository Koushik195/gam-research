// CAPLIPOINT Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results and call).
// Writes data/raw/CAPLIPOINT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/CAPLIPOINT.json; old estimates are the initiation's (history.json events[0]); the
// initiation's FY27E other income, depreciation and interest come from the frozen initiation model (public/frozen).
// Started by Team B (22-Dec-2026); reviewed and finished by Team A (23-Dec-2026) against the BSE results filing.
// Usage: node src/model.js CAPLIPOINT && node tools/authoring/CAPLIPOINT.update-Q2FY27.js && node src/model.js CAPLIPOINT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CAPLIPOINT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CAPLIPOINT.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CAPLIPOINT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`CAPLIPOINT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, FI = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1);

// Sources (all public by the close on 13-Nov-2026).
const SRC = {
  bse: { t: 'Caplin Point, outcome of board meeting, 12-Nov-2026: unaudited consolidated results, segment information, cash flow, Q2FY27 press release and earnings presentation (BSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/bfffb8ab-bec4-478e-b4dd-eff8c93912cd.pdf' },
  call: { t: 'Caplin Point Q2FY27 earnings call, 12-Nov-2026 (hosted by 360 ONE Capital; transcript posted on the company website)', url: 'https://www.caplinpoint.net/wp-content/uploads/2026/08/360ONE-CaplinPoint-Nov12-2026_final-1.pdf' },
  ao: { t: 'Angel One, 12-Nov-2026 14:02 IST (results and intraday share price)', url: 'https://www.angelone.in/news/stocks/caplin-point-laboratories-share-price-falls-over-3-after-q2-fy27-earnings-results-total-income-up-17-5-yoy' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series', url: 'https://www.screener.in/company/CAPLIPOINT/consolidated/' },
};

// Reported (BSE filing). EBITDA = revenue less expenses before depreciation and finance cost (Screener basis, before
// other income); the company's own EBITDA includes other income. PAT = profit attributable to Caplin's shareholders.
const q2fy26 = { row: 427.08, us: 106.96, rev: 534.04, ebitda: 534.04 - (363.43 - 18.40 - 0.16), oi: 30.37, dep: 18.40, pbt: 201.00, patRep: 160.23, pat: 154.45, eps: 20.32, rowPbt: 156.10, usPbt: 14.53, gp: 323.7 };
const q1 = { row: 476.07, us: 134.29, rev: 610.36, ebitda: 610.36 - (418.68 - 21.62 - 0.18), oi: 33.55, dep: 21.62, int: 0.18, pbt: 225.22, patRep: 179.09, pat: 176.91, eps: 23.27, rowPbt: 158.40, usPbt: 33.27, gp: 365.2 };
const act = { row: 500.12, us: 129.72, rev: 629.84, ebitda: 629.84 - (430.33 - 23.49 - 0.22), oi: 33.29, dep: 23.49, pbt: 232.83, patRep: 182.35, pat: 178.10, eps: 23.44, rowPbt: 183.22, usPbt: 16.32, gp: 391.2 };
const h1 = { row: 976.19, us: 264.01, rev: 1240.20, pat: 355.01 }, h1p = { row: 830.61, us: 213.65, rev: 1044.26, pat: 307.25 };

// GAM's Q2 estimate = the path the initiation implied once Q1 was known: each segment's FY27E revenue less Q1, spread
// over Q2-Q4 in proportion to Q2-Q4FY26 (Rest of World +12.8%, USA +24.7%) and applied to Q2FY26; EBITDA margin = (FY27E
// EBITDA less Q1) / (FY27E revenue less Q1); other income, depreciation and interest = FY27E less Q1, a third each;
// tax plus minorities at the initiation's 21.55% engine rate (PAT to shareholders).
const B = FZ.research.assumptions.businessLines, G0 = B.growth;
const fy27 = { row: B.base.row * (1 + G0.row[0] / 100), us: B.base.us * (1 + G0.us[0] / 100) };
const g = { row: (fy27.row - q1.row) / (427.08 + 432.93 + 470.25), us: (fy27.us - q1.us) / (106.96 + 109.84 + 129.91) };
const est = { row: q2fy26.row * g.row, us: q2fy26.us * g.us };
est.rev = est.row + est.us; est.ebitda = est.rev * (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.oi = (FI.otherIncome[0] - q1.oi) / 3; est.dep = (FI.dep[0] - q1.dep) / 3; est.int = (FI.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - FZ.research.assumptions.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Rest of World (₹ cr)', a: act.row, e: est.row, c: null, y: q2fy26.row, q: q1.row, f: 'n0' },
    { k: 'USA (₹ cr)', a: act.us, e: est.us, c: null, y: q2fy26.us, q: q1.us, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Reported PAT incl. minorities ₹182.4 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path the initiation implied after Q1: segment FY27E revenue less Q1 spread over Q2-Q4 (Rest of World ${sg((g.row - 1) * 100)}%, USA ${sg((g.us - 1) * 100)}% YoY), EBITDA margin ${r1(mg(est))}% (FY27E less Q1), FY27E other income, depreciation and interest less Q1 a third each, tax plus minorities 21.55% of PBT. EBITDA is before other income (the company's 38.7% includes it). No pre-results consensus or broker preview was found for this thinly covered stock. Reported PAT ₹182.4 cr (+13.8% YoY) includes ₹4.3 cr of minorities.`,
  src: [SRC.bse, SRC.scr],
};

const pm = (p, r) => p / r * 100;
const ops = {
  verticalsHead: 'Segments and P&L (₹ cr)', geosHead: 'Segment profit (PBT) and half-year', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Rest of World, LatAm + Africa (₹${n0(act.row)} cr)`, pc(act.row, q1.row), pc(act.row, q2fy26.row)],
    [`USA, Caplin Steriles (₹${n0(act.us)} cr)`, pc(act.us, q1.us), pc(act.us, q2fy26.us)],
    [`Revenue (₹${n0(act.rev)} cr)`, pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    [`Gross profit (₹${n0(act.gp)} cr)`, pc(act.gp, q1.gp), pc(act.gp, q2fy26.gp)],
    [`EBITDA before other income (₹${n0(act.ebitda)} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    [`PAT to shareholders (₹${n0(act.pat)} cr)`, pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  geos: [
    [`Rest of World PBT (₹${n0(act.rowPbt)} cr, ${r1(pm(act.rowPbt, act.row))}%)`, pc(act.rowPbt, q1.rowPbt), pc(act.rowPbt, q2fy26.rowPbt)],
    [`USA PBT (₹${n0(act.usPbt)} cr, ${r1(pm(act.usPbt, act.us))}%)`, pc(act.usPbt, q1.usPbt), pc(act.usPbt, q2fy26.usPbt)],
    [`H1 Rest of World (₹${n0(h1.row)} cr)`, null, pc(h1.row, h1p.row)],
    [`H1 USA (₹${n0(h1.us)} cr)`, null, pc(h1.us, h1p.us)],
    [`H1 revenue (₹${n0(h1.rev)} cr)`, null, pc(h1.rev, h1p.rev)],
    [`H1 PAT to shareholders (₹${n0(h1.pat)} cr)`, null, pc(h1.pat, h1p.pat)],
  ],
  kpis: [
    ['Gross margin (company, %)', '62.1', '59.8', 'Q2FY26 60.6%: CIF orders at higher prices; the freight and agents\' commissions behind them sit in other expenses (+16.6% QoQ)'],
    ['EBITDA margin before other income (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'H1 35.2%; company figure incl. other income 38.7% (H1 38.5%)'],
    ['Segment PBT margin: RoW / USA (%)', `${r1(pm(act.rowPbt, act.row))} / ${r1(pm(act.usPbt, act.us))}`, `${r1(pm(q1.rowPbt, q1.row))} / ${r1(pm(q1.usPbt, q1.us))}`, 'US: Q1 milestone income not repeated; lines 1 and 3 slowed for upgrades until December'],
    ['CSU own-label sales', 'H1 ₹103 cr', 'FY26 ₹92 cr', 'US$61,330 a day vs US$32,936 in FY26; 5,600+ customers; revenue to double in FY27'],
    ['Caplin Steriles B2B / B2C revenue (%)', '60 / 40', '–', 'Milestone + profit share 18% of CSL\'s H1 revenue; no new B2B deals'],
    ['US products launched', '40', '–', '10 launches planned in FY28 (14+ earlier); 2 pre-filled syringes at exhibit batches'],
    ['H1 operating cash flow / capex (₹ cr)', '205 / 135', '254 / 94', 'H1FY26 in the second column; inventory +₹115 cr (₹45 cr El Salvador tender), receivables +₹71 cr; FCF ₹70 cr'],
    ['Inventory / receivables', '₹544 cr / 129 days', '₹429 cr (Mar-26)', '45% of stock in overseas warehouses near customers, 18% in transit'],
    ['Free cash reserves (₹ cr)', '1,534', '1,471 (Mar-26)', 'No bank debt; total liquid assets ₹2,967 cr'],
    ['Tax rate (%)', r1(50.48 / 232.83 * 100).toFixed(1), r1(46.13 / 225.22 * 100).toFixed(1), 'H1 21.1%; CFO targets 20-21% for FY27'],
  ],
  src: [SRC.bse, SRC.call],
};

const quotes = [
  ['Vivek Partheeban, Vice Chairman', 'Especially this quarter and next quarter, there will be some amount of slowdown that we have put on ourselves because we are upgrading two of the lines that are some of the older lines that were there from the inception of the facility.'],
  ['Vivek Partheeban, Vice Chairman', 'We are still targeting around 20%-25% growth with this year, and I think we should be on target to achieve that.'],
  ['Vivek Partheeban, Vice Chairman', 'Our daily average sales has nearly doubled from 33,000 USD last year to 61,000 USD on a daily basis currently ... Our expectation is that CSU will double its revenue and profitability in FY27.'],
  ['Vivek Partheeban, Vice Chairman', 'It will take probably about 15-18 months from the time we complete the facility. You can expect something meaningful in FY28-2029 and beyond for COL-II.'],
  ['Vivek Partheeban, Vice Chairman', 'We have responded comprehensively to FDA ... The classification is pending as we speak. Probably over the next few weeks, there may be some clarity on that.'],
  ['D. Muralidharan, CFO', 'Whatever we have spent more on freight has been recovered from the customers in terms of pricing.'],
  ['C.C. Paarthipan, Chairman', 'In the next one and a half year, we will maintain actually what is happening now. The best of the best will happen actually starting from 2030.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const IA = FZ.research.assumptions, G1 = A.businessLines.growth;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to shareholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Rest of World growth (%)', IA.businessLines.growth.row, G1.row],
    ['USA growth (%)', IA.businessLines.growth.us, G1.us],
    ['EBITDA margin (%)', IA.ebitdaMargin, A.ebitdaMargin],
    ['Tax on PBT (%)', IA.taxBuild.taxOnPbt, A.taxBuild.taxOnPbt],
    ['Minorities (₹ cr)', IA.taxBuild.minorities, A.taxBuild.minorities],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, px = M.price.last;
const vs = k => sg(pc(act[k], est[k]));
const out = {
  symbol: 'CAPLIPOINT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: px, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Latin America carries the quarter; the US slows for line upgrades and COL-II revenue moves out. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `A beat on our path: revenue ${vs('rev')}%, EBITDA ${vs('ebitda')}% and PAT to shareholders ${vs('pat')}%, about half of it other income. Latin America is stronger than we modelled, the US weaker. FY27E EPS rises ${epsChg(0)}%, FY28-29E move ${sg(epsChg(1))}% / ${sg(epsChg(2))}%, and the target ${V.tp === prev.tp ? 'stays' : 'moves to'} ₹${n0(V.tp)}${V.tp === prev.tp ? '' : ` (was ₹${n0(prev.tp)})`}. At ₹${n0(px)} our target is ${Math.abs(r1(up))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, q2fy26.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), ${vs('rev')}% vs our ₹${n0(est.rev)} cr. Rest of World ₹${n0(act.row)} cr, +${pc(act.row, q2fy26.row)}% YoY (our ${sg((g.row - 1) * 100)}%): the El Salvador tender, new Central American (US$5.3 mn) and Chilean (US$5 mn) tenders and CIF orders at higher prices. USA ₹${n0(act.us)} cr, +${pc(act.us, q2fy26.us)}% YoY but down ${Math.abs(pc(act.us, q1.us))}% QoQ and ${Math.abs(pc(act.us, est.us))}% below our path.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%): gross margin rose to 62.1% (Q1 59.8%) but freight and agents' commissions absorbed most of it. Other income ₹${n0(act.oi)} cr (our ₹${n0(est.oi)} cr) took PBT ${pc(act.pbt, est.pbt)}% above our path; PAT to shareholders ₹${n0(act.pat)} cr (+${pc(act.pat, q2fy26.pat)}% YoY).`,
    `The US is the soft spot: FY27 guidance now "around 20%-25%" (25-30% in May), lines 1 and 3 slowed for upgrades until December, Q1 milestone income not repeated (US segment PBT ₹${n0(act.usPbt)} cr vs ₹${n0(q1.usPbt)} cr in Q1), COL-II completes in Aug-2027 and needs 15-18 months before it sells, and FY28 launches are cut to 10 (14+). The own label (CSU) is the bright spot: H1 ₹103 cr, more than all of FY26 (₹92 cr).`,
    'H1 operating cash flow fell to ₹205 cr (₹254 cr) as inventory rose ₹115 cr (₹45 cr for the El Salvador tender) and receivables ₹71 cr (129 days); free cash reserves ₹1,534 cr. The USFDA classification of the Aug-2026 inspection (10 observations) was still pending on results day.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of our initiation thesis. Latin America is better than its dollar history suggested: Rest of World grew 17.5% in H1, against 9.5% in FY26, on tenders, CIF pricing and the weak rupee. The US, the part of the story that justified the premium, is slowing: the plant is capacity-bound, two old lines are down for upgrades until December, B2B milestone income is being given up for the own label, and the next capacity (COL-II) completes in Aug-2027 and then needs 15-18 months of site transfers and filings, so little of it sells before late FY29.',
    `We raise Rest of World growth for FY27E to 16% (from 14%) and cut USA to 22% (from 25%) for FY27E and to 18% (from 20%) for FY28-29E. FY27E EBITDA margin moves to the H1 level of 35.2% (from 35.0%); FY27E other income takes the reported H1 (₹67 cr) plus our H2 treasury build; tax rises to 21% of PBT (H1 21.1%) and minorities to ₹11.5 cr. Net: FY27E revenue ${sg(pc(F.sales[0], old.sales[0]))}% and EPS ${sg(epsChg(0))}%; FY28-29E EPS ${sg(epsChg(1))}% / ${sg(epsChg(2))}%, as slower US growth offsets the stronger Latin American base.`,
    'What we do not model: the Mexico distributor acquisition (in due diligence; the Chairman aims to complete it on his January visit) and the 12+ US oncology ANDAs under evaluation; both would use the ₹1,534 cr of free cash, which we leave earning treasury yield. Capex may run above our numbers: the CFO\'s project figures (COL-II ₹500-600 cr over 12-18 months, Pondicherry OSD ₹120-150 cr, Thervoy API ₹100-120 cr) exceed our ₹485 cr for H2FY27-FY28. Freight, working capital and the pending USFDA classification are the near-term watch items.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27E, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x Sep-28E EPS (Caplin's 17.7x median one-year-forward P/E since Apr-2021 times the pharma sector factor of 1.082, set at initiation). The quarter changes earnings, not the evidence behind the multiple, and six weeks on we roll nothing forward. Target ₹${n0(V.tp)} (${V.tp === prev.tp ? 'unchanged' : `was ₹${n0(prev.tp)}`}), ${Math.abs(r1(up))}% below the 13-Nov-2026 close of ₹${px.toLocaleString('en-IN')}: SELL under the house rule. The stock fell 5.3% on results day (₹2,520.30 to ₹2,386.30) and is down ${Math.abs(Math.round(pc(px, prev.price)))}% since our 30-Sep initiation (₹${prev.price.toLocaleString('en-IN')}), but still trades at ~${Math.round(px / ne[1])}x FY28E EPS against its 17.7x history. Our bull case (₹${n0(SC.bull.tp)}) is ${Math.round((SC.bull.tp / px - 1) * 100)}% above the price; the DCF (₹${n0(dcf.value)}) is well below it.`,
    scen: [['Bear', SC.bear.tp, '13.5x: the 483 escalates and the US stalls; tenders lapse, receivables stretch'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '23x: LatAm mid-teens, a clean USFDA outcome, COL-II on time, US 25-30%']],
  },
  risks: [
    'Upside: a value-accretive Mexico distributor acquisition or US oncology ANDA purchase; more Latin American tender wins; a weaker rupee.',
    'Upside: a clean USFDA classification of the Aug-2026 inspection would remove the main US overhang.',
    'Downside: an adverse classification (OAI, warning letter) would delay US approvals and the COL-II site transfers; the US Q4 catch-up after the line upgrades may not come.',
    'Downside: Central American government receivables and tender inventory stretch working capital further; freight stays high.',
    'Downside: capex above our numbers (COL-II, Pondicherry OSD, Thervoy API) and new plants carrying costs ahead of revenue for longer.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS are to Caplin Point\'s shareholders: minorities (mainly 31% of the Guatemala distributor) are carried in the tax line.',
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing (consolidated results, segment information, press release and earnings presentation), the 12-Nov-2026 earnings call, results-day reports, and the 13-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CAPLIPOINT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);
