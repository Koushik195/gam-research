// GODIGIT Q2FY27 results update (dated 6-Nov-2026, the trading day after the results: press release and investor
// presentation filed with BSE/NSE at 16:57 IST on 5-Nov-2026, earnings call the same evening). Writes
// data/raw/GODIGIT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/GODIGIT.json; old estimates are the initiation's (history.json and the frozen initiation model
// public/frozen/GODIGIT.json). Usage: node src/model.js GODIGIT && node tools/authoring/GODIGIT.update-Q2FY27.js && node src/model.js GODIGIT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODIGIT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODIGIT.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GODIGIT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`GODIGIT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, OF = O.forecast.F, OA = O.forecast.assumptions || {}, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 6-Nov-2026 close). The call was held on 5-Nov-2026 (transcript filed 12-Nov: we cite the call).
// No pre-results consensus or post-results broker targets were collected (web search unavailable to this run).
const SRC = {
  deck: { t: 'Go Digit press release and investor presentation, Q2 & H1 FY27, filed with BSE/NSE 5-Nov-2026 16:57 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/64283bed-57b2-40f2-b3a9-b27dac9d76b0.pdf' },
  call: { t: 'Go Digit Q2FY27 earnings call, 5-Nov-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8daae6f1-e425-47cf-b5d2-e2c1166f0494.pdf' },
  q1: { t: 'Go Digit investor presentation Q1FY27 (Jul-2026), for Q1 GWP and the initiation basis', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/96c3def3-b0dd-441a-9739-e79d2296a8b3.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone, Ind AS restated) and daily closing price', url: 'https://www.screener.in/company/GODIGIT/' },
};

// Q2FY27 actual: Ind AS, standalone (Go Digit reports only under Ind AS from this quarter, transition date 1-Apr-2025;
// comparatives restated). Q1FY27 = H1 less Q2 from the Q2 deck (p.6); GWP Q1 from the Q1 deck.
const act = { gwp: 2571, gdpi: 2351, ir: 2720, clr: 62.4, er: 33.5, cisr: 99.8, cisrX: 97.4, isr: 43, inv: 368, pbt: 190, pat: 142, eps: 1.54, patX: 208, patXF: 255 };
const y = { gwp: 2667, gdpi: 2379, ir: 2675, clr: 48.2, er: 31.5, cisr: 94.9, cisrX: 94.5, isr: 162, inv: 306, pbt: 276, pat: 207, eps: 2.24, patX: 277, patXF: 285 };
const q1 = { gwp: 2731, gdpi: 2447, ir: 5386 - 2720, isr: 157 - 43, inv: 975 - 368, pbt: 696 - 190, pat: 521 - 142, eps: 4.09, patX: 447 - 208, patXF: 494 - 255 };
q1.clr = r1((3279 - 1698) / q1.ir * 100); q1.er = r1((33.3 * 5386 - 33.5 * 2720) / q1.ir); q1.cisr = r1((98.4 * 5386 - 99.8 * 2720) / q1.ir);
// GAM Q2 estimate = the path stated at initiation (assumptions of 23-Oct-2026) applied to Q2FY26:
// GWP: FY27E Rs11,407 cr less Q1 actual Rs2,731 cr leaves Rs8,676 cr for Q2-Q4, +4.4% on the same period of FY26
// (Rs11,294 - 2,982 = Rs8,312 cr), applied to Q2FY26. Insurance revenue: FY27E NEP growth (+0.3%: 8,441 / 8,414).
// Combined ratio: FY27E IGAAP 111.0% vs FY26 110.7%, +0.3 pt, added to Q2FY26 CISR. PAT/PBT: FY27E PAT growth (+5.8%).
// The initiation forecasts are IGAAP; the company now reports only Ind AS, so these are growth paths, not levels.
const gRest = (11407 - 2731) / (11294 - 2982), patG = 576 / 544.4;
const est = { gwp: y.gwp * gRest, ir: y.ir * 8441 / 8414.34, cisr: y.cisr + 0.3, pbt: y.pbt * patG, pat: y.pat * patG };
est.eps = est.pat / sh;
const um = v => (v == null ? null : 100 - v);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross written premium (₹ cr)', a: act.gwp, e: est.gwp, c: null, y: y.gwp, q: q1.gwp, f: 'n0' },
    { k: 'Gross direct premium (₹ cr)', a: act.gdpi, e: null, c: null, y: y.gdpi, q: q1.gdpi, f: 'n0' },
    { k: 'Insurance revenue (₹ cr)', a: act.ir, e: est.ir, c: null, y: y.ir, q: q1.ir, f: 'n0' },
    { k: 'Claims ratio, 100 less (%)', a: um(act.clr), e: null, c: null, y: um(y.clr), q: um(q1.clr), f: 'pct', bp: true },
    { k: 'Underwriting margin, 100 − CISR (%)', a: um(act.cisr), e: um(est.cisr), c: null, y: um(y.cisr), q: um(q1.cisr), f: 'pct', bp: true },
    { k: 'Insurance service result (₹ cr)', a: act.isr, e: null, c: null, y: y.isr, q: q1.isr, f: 'n0' },
    { k: 'Investment income incl. MTM (₹ cr)', a: act.inv, e: null, c: null, y: y.inv, q: q1.inv, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'PAT ex MTM (₹ cr)', a: act.patX, e: null, c: null, y: y.patX, q: q1.patX, f: 'n0' },
    { k: 'PAT ex MTM and floods (₹ cr)', a: act.patXF, e: null, c: null, y: y.patXF, q: q1.patXF, f: 'n0' },
  ],
  note: `Ind AS, standalone; all periods on the company's new basis. Ratios shown as 100 less the ratio so that higher is better: claims ratio (gross) ${act.clr}% (Q2FY26 ${y.clr}%, Q1 ${q1.clr}%); CISR ${act.cisr}% (GAM ${r1(est.cisr)}%, Q2FY26 ${y.cisr}%, Q1 ~${q1.cisr}%), ${act.cisrX}% excluding floods. GAM est. = the initiation's FY27E path applied to Q2FY26 (GWP +4.4% for Q2-Q4 after Q1, insurance revenue +0.3%, combined ratio +0.3 pt, PAT +5.8%); our forecasts are IGAAP, so only the growth paths carry over. MTM loss ₹88 cr in Q2 (₹94 cr in Q2FY26); net flood losses ₹63 cr (₹10 cr). No pre-results consensus found.`,
  src: [SRC.deck, SRC.scr],
};

// Operating metrics. The page's two small tables are headed for IT services ("QoQ CC / YoY CC"): the left table carries
// segment GWP growth (first column H1FY27 YoY, second Q2FY27 YoY; industry GDPI growth in the label), the right table Q2 P&L lines (QoQ, YoY).
const ops = {
  verticals: [
    ['Motor OD (22.5% of Q2 GWP; industry +15.9%)', -5.1, -7.0],
    ['Motor TP (38.7%; industry +10.1%)', -0.1, -2.4],
    ['Motor total (61.2%; industry +12.4%)', -2.0, -4.1],
    ['Health, travel & PA (21.7%; industry +18.9%)', 3.6, 7.4],
    ['Fire (5.7%; industry −24.4%)', -35.2, -29.9],
    ['Others (11.4%; industry −11.3%)', -8.0, -1.6],
    ['Total GWP (industry GDPI +7.0%)', -6.1, -3.6],
  ],
  geos: [
    ['Gross written premium', pc(act.gwp, q1.gwp), pc(act.gwp, y.gwp)],
    ['Gross direct premium', pc(act.gdpi, q1.gdpi), pc(act.gdpi, y.gdpi)],
    ['Insurance revenue', pc(act.ir, q1.ir), pc(act.ir, y.ir)],
    ['Claims (gross)', pc(1698, 3279 - 1698), pc(1698, 1289)],
    ['Acquisition cost', pc(720, 1424 - 720), pc(720, 658)],
    ['Investment income incl. MTM', pc(act.inv, q1.inv), pc(act.inv, y.inv)],
    ['PAT ex MTM', pc(act.patX, q1.patX), pc(act.patX, y.patX)],
  ],
  kpis: [
    ['CISR (%)', '99.8', `~${q1.cisr}`, 'Q2FY26 94.9%; 97.4% excluding floods (94.5%); H1 98.4% (95.3%)'],
    ['Net flood losses (₹ cr)', '63', 'n.a.', 'Gujarat floods and a smaller North-East event; ₹10 cr in Q2FY26'],
    ['Private-car OD attritional loss ratio (%)', '81.1', '85.3', 'Frequency fell in Aug and Sep; Q2 OD loss ratio incl. floods 93%'],
    ['Net reinsurance cost (₹ cr)', '70', 'n.a.', '₹382 cr in Q2FY26 (one-time IBNR release then); profit commission ₹4 cr (₹32 cr)'],
    ['Expense ratio, Ind AS (%)', '33.5', `~${q1.er}`, 'Q2FY26 31.5%: higher two-wheeler mix, which carries higher commission'],
    ['Net retention (%)', '84.3', 'n.a.', 'Q2FY26 79.1%; H1 80.4%'],
    ['ROE on IGAAP equity, not annualised (%)', '4.4', '~5.2', 'Q2FY26 6.5%; Ind AS net worth ₹8,137 cr'],
    ['Solvency (x)', '2.40', '2.43', 'IGAAP basis; regulatory minimum 1.50x'],
    ['AUM, book value (₹ cr)', '24,371', 'n.a.', '+15.9% YoY; H1 investment yield 7.4% annualised, debt 7.6%'],
    ['Market share, total / motor (%)', '3.0 / 5.6', 'n.a. / 5.6', 'H1FY27; total 3.4% and motor 6.3% in FY26'],
    ['Premium not renewed (₹ cr)', '95', 'n.a.', 'Government health and health reinsurance inward; ex these GWP ~flat'],
    ['Long-term advance premium (₹ cr)', '3,556', 'n.a.', 'Sep-2026; multi-year motor premium earned over the term'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Kamesh Goyal, Chairman', 'We now report only on Indian Accounting Standards, no IGAAP. Transition date, 1st of April 2025.', 'call'],
  ['Kamesh Goyal, Chairman', 'The market is still soft other than property, where since mid-September, we have seen some increase. No TP price hikes till now.', 'call'],
  ['Kamesh Goyal, Chairman', 'We are not betting on a TP price hike, on how courts read the judgment, or on capital markets.', 'call'],
  ['Kamesh Goyal, Chairman', 'The attritional loss ratio came down from 85.3% in Q1 to 81.1% in Q2. So we actually saw the improvement.', 'call'],
  ['Kamesh Goyal, Chairman', 'Why expense ratio goes up is essentially driven by two-wheeler business, where proportion of two-wheeler business is going up, and overall commissions on that are higher than the other line of business.', 'call'],
  ['Kamesh Goyal, Chairman (on IDBI Bank)', 'If the transaction goes through and we are able to become like the bank becomes a corporate agent of Digit, then obviously this is something which we would want to ... develop a bancassurance relationship with a large bank.', 'call'],
  ['Kamesh Goyal, Chairman (on the IRDAI EoM paper)', 'At this stage, based on the discussion paper, we would not like to speculate as to what the final guidelines will be.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the frozen initiation model; new = this build. IGAAP basis. The fifth row must be EPS.
const cor = (L, E) => L.map((v, i) => v + E[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Gross written premium (₹ cr)', old: OF.gwp, neu: F.gwp, f: 'n0' },
    { k: 'Combined ratio, IGAAP (%)', old: cor(OF.lossRatio, OF.expenseRatio), neu: cor(F.lossRatio, F.expenseRatio), f: 'pct', bp: true },
    { k: 'Investment income (₹ cr)', old: OF.investmentIncome, neu: F.investmentIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: init.estimates.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: init.estimates.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['GWP growth (%)', OA.gwpGrowth || [1, 13, 14], AS.gwpGrowth],
    ['Loss ratio (%)', OA.lossRatio || [73, 72.2, 71.5], AS.lossRatio],
    ['Expense ratio (%)', OA.expenseRatio || [37.8, 36.5, 35.2], AS.expenseRatio],
    ['Investment yield (%)', OA.investmentYield || [7.3, 7.3, 7.2], AS.investmentYield],
    ['ROE, IGAAP (%)', OF.roe.map(r1), F.roe.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ri = V.blend.methods.find(m => m.key === 'ri'), pb = V.blend.methods.find(m => m.key === 'pb');
const ope = O.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const ch = i => r1((F.pat[i] / init.estimates.pat[i] - 1) * 100);
const neg = v => (v < 0 ? `(${Math.abs(v)})` : `${v}`);
const out = {
  symbol: 'GODIGIT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Floods and a soft market: premiums fall again, CISR 99.8%. EPS cut, SELL retained, target ₹${n0(V.tp)}`,
  verdict: `A miss: PAT ₹${act.pat} cr (−${Math.abs(pc(act.pat, y.pat))}% YoY) against ~₹${n0(est.pat)} cr on our path, with GWP −3.6% where we needed growth. Floods (₹63 cr) explain part; higher commissions and no growth explain the rest. We cut FY27-29E EPS by ${neg(ch(0))}%, ${neg(ch(1))}% and ${neg(ch(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the downside is ${Math.abs(Math.round(V.upside))}%: SELL.`,
  takeaways: [
    `Still shrinking: GWP ₹${n0(act.gwp)} cr, −3.6% YoY (industry GDPI +7.0%), H1 −6.1%; motor −4.1%, fire −30%, health +7%. Management says growth was flat excluding ₹95 cr of government health and health reinsurance it chose not to renew. Market share 3.0% (3.4% in FY26).`,
    `Underwriting worse: CISR ${act.cisr}% vs ${y.cisr}% a year ago (our path ${r1(est.cisr)}%); ${act.cisrX}% excluding ₹63 cr of Gujarat and North-East flood losses. Expense ratio 33.5% (31.5%) on a higher two-wheeler mix; reinsurance profit commission fell to ₹4 cr (₹32 cr).`,
    `PAT ₹${act.pat} cr (₹${y.pat} cr), EPS ₹${act.eps}; ex-MTM ₹${act.patX} cr (₹${y.patX} cr), ex-MTM and floods ₹${act.patXF} cr (₹${y.patXF} cr), up on Q1's ₹${q1.patX} cr. A green shoot: private-car OD attritional loss ratio 81.1% from 85.3% in Q1.`,
    `What changed: FY27E GWP now −2% (was +1%), FY27E IGAAP combined ratio ~${r1(F.combinedRatio[0])}% (${r1(OF.combinedRatio[0])}%). FY27E EPS ₹${F.eps[0].toFixed(1)} (₹${(init.estimates.pat[0] / sh).toFixed(1)}). Method and 25x Sep-28E P/E unchanged; Go Digit now reports only Ind AS (see below).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Go Digit is a well-run digital insurer priced as if it already earns ICICI Lombard\'s returns, while it has never made an underwriting profit, its expenses exceed the regulatory cap and growth had stalled. Q2 adds evidence on each count: premiums fell for a second quarter in a market growing 7%, the expense ratio rose, and without the investment book the insurance service result was only ₹43 cr. Management\'s stance is unchanged and coherent ("profitability over growth", no bet on a TP price hike), but it means the earnings recovery we model for FY28-29 has to come from a market turn the company is not forecasting.',
    `What changed in numbers (IGAAP, the initiation basis): (1) Premiums. H1 GWP ₹5,302 cr; we assume H2 +2%, so FY27E GWP ₹${n0(F.gwp[0])} cr (−2%; was ₹${n0(OF.gwp[0])} cr), with FY28-29E growth unchanged at 13-14% off the lower base. (2) Ratios. FY27E loss ratio 73.6% (73.0%) for the floods, partly offset in H2 by the private-car OD repair; expense ratio 38.4% (37.8%) and FY28E 36.8% (36.5%). (3) Net: FY27E PAT ₹${n0(F.pat[0])} cr, ${neg(ch(0))}%; FY28E ₹${n0(F.pat[1])} cr, ${neg(ch(1))}%; FY29E ₹${n0(F.pat[2])} cr, ${neg(ch(2))}%. The positives (AUM +15.9%, solvency 2.40x, OD attritional loss ratio down 4 pt) are real but already in our FY28-29 path.`,
    'Reporting basis. From this quarter Go Digit reports only under Ind AS (transition 1-Apr-2025, comparatives restated); IGAAP results are no longer published, though solvency and distributable equity remain on IGAAP. We keep the model on IGAAP for this note so the change in estimates compares like with like, and use the Ind AS figures for the quarter. Ind AS earnings run higher (FY26 Ind AS PAT ₹769 cr vs IGAAP ₹544 cr, mainly DAC and reserve discounting), so our 25x on IGAAP EPS equals roughly 18x Ind AS EPS. We will move the model to Ind AS once two restated years are available.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (was ₹${r1(ope.metric)})`, Math.round(pe.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, Ind AS book, sustainable ROE ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
      ['P/B (cross-check)', `${pb.mult}x FY28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
    ],
    text: `We keep the method and multiple (25x Sep-28E IGAAP EPS: a ~15% discount to ICICI Lombard for half its ROE and no underwriting profit) and roll nothing forward: two weeks after initiation only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 6-Nov-2026 close of ₹${r1(M.price.last)}; the stock fell 4.3% on 6-Nov from ₹260.35 the day before. The residual-income cross-check (₹${n0(ri.value)}) also sits below the price.`,
    scen: [['Bear', SC.bear.tp, '18x: soft pricing persists, expenses stay ~38%, TP claims inflation bites'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '32x: IDBI Bank bancassurance, a TP tariff increase, costs toward ICICI Lombard']],
  },
  risks: [
    'Upside: an IRDAI motor TP tariff increase (none yet) or a hardening market would lift premiums and the loss ratio at once.',
    'Upside: Fairfax\'s sale of its stake to IDBI Bank could give Go Digit a large bancassurance partner (management: "not privy" to timing).',
    'Upside: the IRDAI expense-of-management discussion paper could ease the cap (e.g. lower weightage for group health and crop).',
    'Downside: claims inflation in motor TP and further catastrophe losses; private-car OD repair may stall.',
    'Accounting: the move to Ind AS changes reported profit, ratios and book; peers still on IGAAP are not comparable.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the Q2FY27 press release and investor presentation filed on 5-Nov-2026, the 5-Nov-2026 earnings call, and the 6-Nov closing price (Screener.in daily series). Quarter figures are Ind AS standalone; forecasts are IGAAP, as at initiation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODIGIT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est GWP ${Math.round(est.gwp)} vs ${act.gwp}; est CISR ${r1(est.cisr)} vs ${act.cisr}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}`);
