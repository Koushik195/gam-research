// Cochin Shipyard Q2FY27 results update (dated 11-Nov-2026, the trading day after the 10-Nov-2026 results;
// the board met 11:30-13:00 IST on 10-Nov, a market holiday). Writes data/raw/COCHINSHIP/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/COCHINSHIP.json; the old
// estimates are the initiation's (history.json). Usage: node src/model.js COCHINSHIP && node tools/authoring/COCHINSHIP.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COCHINSHIP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COCHINSHIP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-11';
if (M.meta.asOf !== DATE) throw new Error(`COCHINSHIP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 11-Nov-2026). Cochin Shipyard held no earnings call for Q2FY27 by the update
// date; management guidance quoted is from the Q1FY27 call (10-Sep-2026, transcript filed 18-Sep-2026).
const SRC = {
  bo: { t: 'Cochin Shipyard, outcome of board meeting and unaudited results for the quarter ended 30-Sep-2026 (BSE/NSE filing, 10-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6cd914fe-b3f8-4989-a9bf-6f9a086618d8.pdf' },
  ians: { t: 'IANS via NewKerala, "Cochin Shipyard\'s Q2 profit halves as shipbuilding segment slips" (10-Nov-2026, 16:18 IST)', url: 'https://www.newkerala.com/news/a/cochin-shipyards-q2-profit-halves-as-shipbuilding-segment-595.htm' },
  choice: { t: 'Choice Institutional Equities, Cochin Shipyard Q2FY27 result update (11-Nov-2026; BUY, TP ₹1,565), via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/cochin-shipyard-ltd/46154' },
  order: { t: 'Cochin Shipyard, receipt of order for normal refit-cum-re-powering of an Indian naval vessel (BSE filing, 11-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=07ea2455-8915-44c2-a148-f6e8298f7619.pdf' },
  q1call: { t: 'Cochin Shipyard Q1FY27 investor call, 10-Sep-2026 (transcript filed with BSE/NSE 18-Sep-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e06e8723-5411-4d65-bcb8-fb93356261ff.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue less expenses before finance cost and depreciation) and daily price (11-Nov-2026 close ₹1,202)', url: 'https://www.screener.in/company/COCHINSHIP/consolidated/' },
};

// Q2FY27 actual (consolidated, Rs crore, from the filing), our implied Q2 estimate and Choice's estimate.
// GAM's Q2 estimate = the initiation's FY27E less reported Q1FY27, spread over Q2-Q4 on FY26's quarterly revenue pattern
// (Q2FY26 = 28.3% of Q2-Q4FY26 revenue), with the rest-of-year EBITDA margin the initiation implied ((876-193)/(5,650-1,094) = 15.0%),
// rest-of-year other income ((261-67)/3), finance cost ((100-25)/3), depreciation ((147-32)/3) and a 26% tax rate.
const I = { sales: 5650, ebitda: 876, oi: 261, int: 100, dep: 147 }, q1 = { rev: 1094.21, ebitda: 193.18, oi: 67.04, int: 25.36, dep: 32.37, pbt: 202.49, pat: 151.45, eps: 5.76 };
const est = { rev: (I.sales - q1.rev) * 1118.59 / (1118.59 + 1350 + 1484) };
est.ebitda = est.rev * (I.ebitda - q1.ebitda) / (I.sales - q1.rev);
est.oi = (I.oi - q1.oi) / 3; est.pbt = est.ebitda + est.oi - (I.int - q1.int) / 3 - (I.dep - q1.dep) / 3; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
const act = { rev: 1249.19, ebitda: 1249.19 - (682.78 + 275.80 + 127.90 + 103.36 + 8.41), oi: 82.62, pbt: 75.08, pat: 53.77, eps: 2.04 };
const q2fy26 = { rev: 1118.59, ebitda: 1118.59 - (554.76 - 0.01 + 242.02 + 114.27 + 113.33 + 20.56), oi: 127.30, pbt: 149.91, pat: 107.53, eps: 4.09 };
const cho = { rev: 1228.9, ebitda: 210.7, pat: 170.7 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cho.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cho.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cho.ebitda / cho.rev * 100, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cho.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E (revenue ₹5,650 cr, EBITDA ₹876 cr) less reported Q1, spread over Q2-Q4 on FY26\'s quarterly pattern, at the implied 15.0% rest-of-year margin. Consensus = Choice Institutional Equities\' estimate (the only one found). Q2FY26 EBITDA 6.6% was itself a weak quarter; Q2FY27 has no exceptional items.',
  src: [SRC.bo, SRC.ians, SRC.choice, SRC.scr],
};

// Segment table (consolidated, Rs crore): Q2FY27 / Q1FY27 / Q2FY26.
const seg = { sbRev: [783.14, 700.04, 758.98], srRev: [466.05, 394.17, 359.60], sbP: [-6.08, 63.89, 149.71], srP: [143.34, 135.02, 67.20] };
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // Rendered under the page's "Industry vertical / Geography" headers with QoQ / YoY columns (reported growth, not CC).
  verticals: [['Shipbuilding revenue', g(seg.sbRev[0], seg.sbRev[1]), g(seg.sbRev[0], seg.sbRev[2])], ['Ship repair revenue', g(seg.srRev[0], seg.srRev[1]), g(seg.srRev[0], seg.srRev[2])], ['Total revenue', g(act.rev, q1.rev), g(act.rev, q2fy26.rev)]],
  geos: [['Ship repair PBIT', g(seg.srP[0], seg.srP[1]), g(seg.srP[0], seg.srP[2])], ['Shipbuilding PBIT (loss in Q2)', null, null], ['Material cost', g(682.78, 453.26), g(682.78, 554.76)], ['Subcontract and direct exp.', g(275.80, 227.78), g(275.80, 242.02)], ['Employee cost', g(127.90, 127.07), g(127.90, 114.27)]],
  kpis: [
    ['Shipbuilding revenue / PBIT (₹ cr)', `${n0(seg.sbRev[0])} / (${n0(-seg.sbP[0])})`, `${n0(seg.sbRev[1])} / ${n0(seg.sbP[1])}`, `PBIT margin (0.8)% vs 9.1% in Q1 and 19.7% in Q2FY26; standalone shipbuilding PBIT (₹46 cr)`],
    ['Ship repair revenue / PBIT (₹ cr)', `${n0(seg.srRev[0])} / ${n0(seg.srP[0])}`, `${n0(seg.srRev[1])} / ${n0(seg.srP[1])}`, 'PBIT margin 30.8% (Q1 34.3%, Q2FY26 18.7%): ISRF and dry-dock work'],
    ['Material cost / revenue (%)', '54.7', '41.4', 'Q2FY26 49.6%; gross margin 45.3% (Choice)'],
    ['Provision for anticipated losses (₹ cr)', '8.4', '11.8', 'Q2FY26 ₹20.6 cr'],
    ['Other income (₹ cr)', '82.6', '67.0', 'Q2FY26 ₹127.3 cr: cash spent on the dry dock and ISRF'],
    ['Debt / equity (x)', '0.29', '0.21', 'Mar-2026 0.19; interest cover 3.5x (Q1 9.0x)'],
    ['Net worth (₹ cr)', '6,070', '6,043', ''],
    ['A&N passenger vessels: cumulative LD (₹ cr)', '215.7', '', '~55% complete; work abated; A&N and Lakshadweep willing to take them over with modifications'],
    ['Order book (₹ cr)', '~22,125', '~21,900', 'Choice; 4.4x FY26 revenue. ₹500 cr naval refit order on 11-Nov'],
    ['Interim dividend (₹/share)', '3.00', '', 'Record date 16-Nov-2026, paid by 9-Dec-2026'],
  ],
  src: [SRC.bo, SRC.ians, SRC.choice, SRC.order],
};

const quotes = [
  ['Results filing, note 5 (A&N vessels)', 'Both administrations have confirmed their willingness to take over each vessel in its current under-construction state, subject to the necessary modifications.', 'bo'],
  ['Results filing, note 5 (A&N vessels)', 'The holding Company continues to monitor developments related to this contract and will review its accounting estimates and provisioning requirements in subsequent periods as more information becomes available.', 'bo'],
  ['Jose V J, Chairman & MD (Q1 call, guidance in force)', 'In shipbuilding margin is around 10% to 12%, and in ship repair, we get around 20% to 22%. ... So, blended will be around 14%, 15%, something like that on a very conservative basis.', 'q1call'],
  ['Jose V J, Chairman & MD (Q1 call)', 'Going forward, we cannot expect such margins from the commercial orders or the defense order, because now all the tenders from the defense is also on a tender basis.', 'q1call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = A.businessLines;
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
    ['Shipbuilding revenue (₹ cr)', [3950, 4600, 5250], F.years.map(y => BL[y].shipbuilding)],
    ['Ship repair revenue (₹ cr)', [1700, 1850, 2000], F.years.map(y => BL[y].shipRepair)],
    ['Finance cost (₹ cr)', [100, 120, 150], F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const tpChg = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'COCHINSHIP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-10', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Shipbuilding slips into a loss; ship repair carries the quarter. EPS cut 10-22%, target to ₹' + n0(V.tp) + ', HOLD',
  verdict: `A heavy miss: revenue ${r1((1 - act.rev / est.rev) * 100)}% below our path, but EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr (margin 4.1%) and PAT ₹${n0(act.pat)} cr against ₹${n0(est.pat)} cr. We cut FY27-29E EPS by ${Math.round((1 - ne[0] / oe[0]) * 100)}% / ${Math.round((1 - ne[1] / oe[1]) * 100)}% / ${Math.round((1 - ne[2] / oe[2]) * 100)}% and the target ${Math.abs(Math.round(tpChg))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.7% YoY, +14.2% QoQ): ${r1((1 - act.rev / est.rev) * 100)}% below our path, 1.7% above Choice. Ship repair +30% YoY to ₹466 cr; shipbuilding only +3% to ₹783 cr.`,
    'Shipbuilding swung to a segment loss of ₹6 cr (Q2FY26 profit ₹150 cr; standalone loss ₹46 cr) as material cost jumped to 55% of revenue (Q1 41%). EBITDA ₹51 cr, margin 4.1% vs our 15.0%; ship repair earned a 31% PBIT margin and was the only profit engine.',
    `PAT ₹${n0(act.pat)} cr (-50% YoY), 63% below our path and 69% below Choice's ₹171 cr; other income down 35% YoY and finance cost up 32% as debt/equity rose to 0.29. Interim dividend ₹3.`,
    'What changed: H1 EBITDA margin is 10.4% against management\'s "14-15% conservatively". We cut FY27E margin to 12.5% (was 15.5%) and FY28-29E to 14.0% (was 15.0%), trim shipbuilding revenue and raise ship repair. Method and 56x Sep-28E P/E unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation said FY23-25 margins would not come back and set FY27E at 15.5%; Q2 shows the downside is larger than we allowed for. With no Q2 call and no explanation in the filing, we read the loss as cost overruns or low-margin revenue recognition on the tendered and export shipbuilding book (material cost +23% YoY on revenue +3%), not a one-off charge: provisions for anticipated losses were small (₹8 cr). That is why we cut FY28-29E too, not only FY27E.',
    `Ship repair is better than we thought: ₹860 cr in H1 at a ~32% PBIT margin, with ISRF and the new dry dock filling, and a ₹500 cr naval refit-cum-repowering order signed on 11-Nov. We raise ship repair to ₹1,750 / 1,900 / 2,050 cr and cut shipbuilding to ₹3,800 / 4,450 / 5,100 cr; revenue falls ~2% a year. EBITDA falls ${Math.abs(Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100))}% in FY27E and ~8% in FY28-29E; finance cost rises ₹10 cr a year.`,
    'Still open: the A&N passenger vessels (₹216 cr of LD booked, ~55% complete, revenue ₹341 cr recognised) may need further provisions once the modification terms are agreed; the NGSV order (CSL L1, ~₹5,000 cr) and the ISRF transfer to the Drydocks World JV are not in our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (56x P/E on Sep-28E EPS, derived at initiation from CSL's own forward-P/E median since Apr-2021 scaled by the defence peer set's five-year move; not re-derived): one weak quarter cuts earnings but does not change the order-book and capacity case the multiple prices. Sep-28E EPS falls to ₹${r1(pe.metric)} (was ₹25.3). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 11-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 6.8% on the day from ₹1,290 (9-Nov). The DCF (₹${Math.round(dcf.value)}) is far below the price, as at initiation: the stock prices in order wins well beyond our forecasts. Choice (BUY, ₹1,565) is the only post-results target we found.`,
    scen: [['Bear', SC.bear.tp, '10.5x: shipbuilding margins stay low, Navy orders slip, A&N write-down'], ['Base', V.tp, '56x Sep-28E'], ['Bull', SC.bull.tp, '72x: NGSV/LPD wins, shipbuilding back to 10-12%, repair ramps']],
  },
  risks: [
    'Shipbuilding margins: further losses on fixed-price export and tendered defence contracts (the Q2 cause is not disclosed).',
    'A&N passenger vessels: modification costs or a write-down beyond the ₹216 cr of LD already booked.',
    'Order timing: NGSV, LPD and MCMV awards slip; export deliveries run late with liquidated damages.',
    'Balance sheet: debt-funded capex (debt/equity 0.29) without the 25% subsidy; lower treasury income.',
    'Upside risk: ship repair (ISRF/DDW JV) keeps growing at 30%+ margins; large defence orders re-rate the stock.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 11-Nov-2026: the 10-Nov-2026 results filing (board meeting 11:30-13:00 IST), results-day news (IANS), Choice Institutional Equities\' 11-Nov note, the 11-Nov naval refit order, and the 11-Nov closing price (Screener.in daily series). Cochin Shipyard held no Q2 earnings call by the update date; management guidance quoted is from the 10-Sep-2026 Q1 call. The operating-metrics tables show segment and cost lines with reported QoQ/YoY growth under the template\'s "Industry vertical / Geography / CC" headers.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COCHINSHIP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)}/${Math.round(act.ebitda)}/${act.pat}`);
