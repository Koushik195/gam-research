// PG Electroplast Q2FY27 results update, dated 28-Oct-2026: the trading day after the 27-Oct-2026 results (board meeting;
// results and presentation filed with BSE/NSE on 27-Oct). Writes data/raw/PGEL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/PGEL.json; old estimates and drivers are the
// initiation's (history.json events[0] and the frozen initiation model public/frozen/PGEL.json).
// Usage: node src/model.js PGEL && node tools/authoring/PGEL.update-Q2FY27.js && node src/model.js PGEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PGEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PGEL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PGEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`PGEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('frozen PGEL model is not the initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const F0 = FZ.forecast.F, A0 = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const yoy = (a, b) => r1((a / b - 1) * 100);
// Actual close on the update date: NSE bhavcopy (the engine's Screener series is weekly: 23-Oct ₹470.05). Prior closes for context.
const PX = 536.4, PX_PREV = 500.55, PX_PRE = 475.0; // 28-Oct, 27-Oct and 26-Oct-2026 NSE closes

// Sources (all public by the 28-Oct-2026 close). The call was held on the morning of 28-Oct-2026; its transcript was filed on
// 4-Nov-2026 (we cite the call date). No pre-results consensus or broker preview was found.
const SRC = {
  ppt: { t: 'PG Electroplast Q2 & H1FY27 investor presentation, filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0210739f-0926-46e4-b73a-2da7d6a6cadc.pdf' },
  call: { t: 'PG Electroplast Q2FY27 earnings call, 28-Oct-2026 (morning; hosted by JM Financial; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3dffaced-75c8-47e6-8828-faaff9e9f819.pdf' },
  jm: { t: 'JM Financial Services market news, 28-Oct-2026 12:56 IST ("PG Electroplast soars as Q2 PAT jumps 395% YoY")', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1740512' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/PGEL/consolidated/' },
  nse: { t: 'NSE bhavcopy 26-28 Oct 2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261028_F_0000.csv.zip' },
};

// Revenue by line. The presentation gives H1 by line (and H1 growth); Q2 = H1 less Q1 (Q1FY27 presentation). Q2FY26 = H1FY26
// (H1FY27 / (1 + H1 growth)) less Q1FY26 (Q1FY27 / (1 + Q1 growth)); the lines then sum to the reported ₹655 cr.
const Q1 = C.q1fy27;
const h1 = { rac: [1561.1, 36.2], wm: [504.8, 60.7], coolers: [19.2, 4.8], electronics: [2967.83 - 1561.1 - 504.8 - 19.2 - 520.7, 90.3], plastic: [520.7, 7.3] };
const q1 = { rac: [Q1.rac, Q1.racYoY], wm: [Q1.wm, Q1.wmYoY], coolers: [Q1.coolers, Q1.coolersYoY], electronics: [Q1.electronics, Q1.electronicsYoY], plastic: [Q1.plastic, Q1.plasticYoY] };
const L = {};
for (const k in h1) L[k] = { a: h1[k][0] - q1[k][0], y: h1[k][0] / (1 + h1[k][1] / 100) - q1[k][0] / (1 + q1[k][1] / 100), q: q1[k][0] };
// GAM's implied Q2FY27 estimate = each line's Q2FY26 grown at the initiation's FY27E rate (no refrigerators or compressors
// until Q4); operating EBITDA margin = Q2FY26's 4.6% plus the initiation's FY27E-vs-FY26 change (8.2% vs 7.3%); depreciation,
// finance cost and other income (incl. the JV share) = the initiation's FY27E less Q1 actuals, spread over Q2-Q4; tax 22.5%.
for (const k in L) L[k].e = L[k].y * (1 + A0.businessLines.growth[k][0] / 100);
const fy26m = 387 / 5288 * 100, q2fy26 = { rev: 655.37, ebitda: 655.37 * (1 - 0.7836 - 0.0861 - 0.0844), co: 44.68, pat: 2.76 };
const q1a = { rev: 2033.95, ebitda: Q1.ebitdaOp, co: Q1.ebitdaCo, pat: 89.88 - 13.67, oi: Q1.ebitdaCo - Q1.ebitdaOp + (5.48 - 4.56) };
const est = { rev: Object.values(L).reduce((s, l) => s + l.e, 0) };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev * 100 + A0.ebitdaMargin[0] - fy26m) / 100;
est.pbt = est.ebitda - (F0.dep[0] - Q1.dep) / 3 - (F0.interest[0] - Q1.interest) / 3 + (F0.otherIncome[0] - q1a.oi) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Actual Q2FY27 (presentation): operating EBITDA = sales less raw materials (82.26%), employees (6.54%) and other expenses (4.81%).
const act = { rev: 933.88, ebitda: 933.88 * (1 - 0.8226 - 0.0654 - 0.0481), co: 69.14, pbt: 14.94 + 4.56, pat: 13.67 };
act.eps = act.pat / sh; q2fy26.eps = q2fy26.pat / sh; q1a.eps = q1a.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const LN = [['rac', 'Room AC revenue (₹ cr)'], ['wm', 'Washing machine revenue (₹ cr)'], ['electronics', 'Electronics revenue (₹ cr)'], ['plastic', 'Plastic moulding & others (₹ cr)']];
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1a.rev, f: 'n0' },
    ...LN.map(([k, t]) => ({ k: t, a: L[k].a, e: L[k].e, c: null, y: L[k].y, q: L[k].q, f: 'n0' })),
    { k: 'Operating EBITDA, excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1a.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1a), f: 'pct', bp: true },
    { k: 'PAT, incl. JV share (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1a.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1a.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: Q2FY26 revenue by line grown at our FY27E rates (room ACs +27%, washing machines +35%, electronics +30%, plastics +8%), Q2FY26 operating margin (4.6%) plus our FY27E change (+${r1(A0.ebitdaMargin[0] - fy26m)} pp), and the rest of FY27E depreciation, interest and other income spread over Q2-Q4. Our path implied about break-even (${est.pbt < 0 ? `a pre-tax loss of ₹${Math.abs(r1(est.pbt)).toFixed(1)} cr` : `PBT ₹${r1(est.pbt).toFixed(1)} cr`}). Coolers (₹0.3 cr in Q2) are in revenue only. Q2 by line = H1 (presentation) less Q1. Company EBITDA including other income ₹69.1 cr (7.4%). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr, SRC.jm],
};

// Operating metrics: Q2 and H1 YoY (QoQ is not meaningful for a seasonal AC business: Q1 is the peak quarter).
const h1y = { ebitda: [act.ebitda + q1a.ebitda, q2fy26.ebitda + 121] }; // H1FY26 operating EBITDA = Q1FY26 Rs121 cr + Q2FY26
const ops = {
  verticalsHead: 'Revenue by business line', geosHead: 'Profit and cost lines', cols: ['Q2 YoY (%)', 'H1 YoY (%)'],
  verticals: [['Room ACs', yoy(L.rac.a, L.rac.y), 36.2], ['Washing machines', yoy(L.wm.a, L.wm.y), 60.7], ['Electronics (PCB assembly)', yoy(L.electronics.a, L.electronics.y), 90.3],
    ['Plastic moulding & others', yoy(L.plastic.a, L.plastic.y), 7.3], ['Coolers', null, 4.8], ['Total revenue', 42.5, 37.4]],
  geos: [['Gross contribution', 16.9, 20.9], ['Operating EBITDA, excl. other income', yoy(act.ebitda, q2fy26.ebitda), yoy(...h1y.ebitda)], ['EBITDA incl. other income (company)', 54.8, 22.4],
    ['Depreciation', 30.0, 28.7], ['Finance cost', 55.9, 21.2], ['PBT before JV share', 136.3, 20.2], ['Net income', 395.2, 28.9]],
  kpis: [
    ['Gross contribution (% of sales)', '17.8', '14.5', 'Q2FY26 21.6%. Commodity and memory-chip costs passed through; per-unit rupee margin stable (CFO)'],
    ['Operating EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1a)).toFixed(1), `Q2FY26 ${r1(mg(q2fy26)).toFixed(1)}%: other expenses 4.8% of sales (8.4%); forex loss ~₹3 cr (~₹8 cr), no repeat of a ~₹3 cr GST item`],
    ['RAC volume growth YoY (%)', 'flat', '20-22', 'H1 ~+22%; FY27 guided at 20% ± 2-3% (2.1-2.2 mn units vs 1.7 mn); Q3 "early teens"'],
    ['RAC realisation increase YoY (%)', '~20', '10-12', 'Q2 value +22% on flat volume; FY27 average ~15% after the October and January price rises'],
    ['PLI booked (₹ cr)', 'nil', 'nil', 'FY26 PLI (~₹70 cr+) to be booked in Q3-Q4; ~₹1.55 cr a quarter of Maharashtra incentive in PGEL'],
    ['Goodworth JV (50%): revenue / share of profit (₹ cr)', `${n0(623.8 - 177.3)} / 4.6`, '177 / 0.9', 'TV memory-price inflation; H1 revenue ₹624 cr (₹483 cr); FY27 guided ₹800-900 cr'],
    ['Gross debt / cash (₹ cr)', '714 / 423', '417 / 491', 'Net debt ₹291 cr (net cash ₹74 cr at Jun-26): inventory at high commodity prices'],
    ['Cash conversion cycle (days)', '68', '', 'Inventory 97, receivables 42, payables 72 (Sep-25: 64 days)'],
    ['RoCE / RoE, TTM (%)', '12.4 / 7.2', '13.4 / 6.7', 'Sep-25: 20.8% / 12.6%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vishal Gupta, Managing Director', 'Second quarter has panned out on expected lines and we have seen good secondary sales in the Room AC business for the industry, resulting in a strong order book for us also.', 'call'],
  ['Pramod Gupta, CFO', 'On a full year basis, we are expecting about volume growth of close to 20% for the Room AC business. And as this year on the quarter, if you look at Y-o-Y basis, the volume growth is not much in this quarter. It is very flattish.', 'call'],
  ['Pramod Gupta, CFO', 'The bill of material for AC has moved from Rs. 14,000, which we used to have about 2 years back, to almost Rs. 18,500 now. While the amount of money which we used to get for making AC remains the same.', 'call'],
  ['Pramod Gupta, CFO', 'This quarter, we don\'t have any PLI ... For the full year, this year, the PLI is likely to be close to Rs. 70 crores plus for us.', 'call'],
  ['Pramod Gupta, CFO', 'So we hope to have slightly better margin in the second half than what we have reported in the first half this year.', 'call'],
  ['Pramod Gupta, CFO', 'It is the price appreciation which has led to a high number in the electronic business.', 'call'],
  ['Vishal Gupta, Managing Director', '1.2 million is the installed capacity for that and I think FY\'28, we are targeting 700k production, not more than that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; EPS from the frozen initiation model), new = this build.
const old = init.estimates, oe = F0.eps, ne = F.eps; // engine EPS (PAT / 28.59 cr shares), initiation and now
const BL0 = A0.businessLines.growth, BL1 = A.businessLines.growth;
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
    ['Room AC revenue growth (%)', BL0.rac, BL1.rac],
    ['Washing machine revenue growth (%)', BL0.wm, BL1.wm],
    ['Electronics revenue growth (%)', BL0.electronics, BL1.electronics],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
    ['Capex (₹ cr)', A0.capex, A.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe'), PM = A.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const upside = (V.tp / PX - 1) * 100, up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100), pxE = i => Math.round(PX / ne[i]);
const rng = a => { const v = a.map(Math.round); const lo = Math.min(...v), hi = Math.max(...v); return lo === hi ? `${lo}` : `${lo}-${hi}`; };
const epsR = rng([0, 1, 2].map(ch)), revR = rng([0, 1, 2].map(i => (F.sales[i] / old.sales[i] - 1) * 100)), ebR = rng([0, 1, 2].map(i => (F.ebitda[i] / old.ebitda[i] - 1) * 100));
const mgN = i => r1(F.ebitda[i] / F.sales[i] * 100).toFixed(1), mgO = i => r1(old.ebitda[i] / old.sales[i] * 100).toFixed(1);
const out = {
  symbol: 'PGEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Price pass-through lifts revenue 43%; room-AC volumes flat. EPS up ${epsR}%, target ₹${n0(V.tp)}; SELL retained`,
  verdict: `A beat against our near break-even path: revenue ₹${n0(act.rev)} cr and operating EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}% margin), but most of the growth is price, not volume. We raise FY27-29E EPS by ${ch(0)}% / ${ch(1)}% / ${ch(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toFixed(2)} (${Math.round(PX / pe.metric)}x Sep-28E EPS) the stock is ${Math.abs(Math.round(upside))}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+42.5% YoY), ${Math.round((act.rev / est.rev - 1) * 100)}% above our ~₹${n0(est.rev)} cr path. Electronics ₹${n0(L.electronics.a)} cr (about double, on memory-chip prices in TV boards) and washing machines ₹${n0(L.wm.a)} cr (+${Math.round(yoy(L.wm.a, L.wm.y))}%) carried it. Room ACs ₹${n0(L.rac.a)} cr (+${Math.round(yoy(L.rac.a, L.rac.y))}%) were all price: volume was "very flattish" in an off-season quarter.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(q2fy26))}%, our ${r1(mg(est))}%), with no PLI: other expenses fell (smaller forex loss, no GST one-off). Gross contribution fell to 17.8% (21.6%) as costs were passed on at a fixed rupee margin per unit. PAT ₹${r1(act.pat)} cr (₹${r1(q2fy26.pat)} cr) against our ~break-even, after finance cost up 56% to ₹26 cr.`,
    'Guidance (call): FY27 room-AC volume ~20% (2.1-2.2 mn units) and ~15% higher average prices, washing machines +45-50%, electronics ₹550-600 cr; ~₹70 cr of PLI to be booked in Q3-Q4 and ₹105-110 cr of incentives in FY28. Compressor trial production end-Nov, mass production Jan-Feb 2027; refrigerators 0.7 mn units in FY28.',
    `What changed: revenue +${revR}% a year (mostly pass-through), EBITDA +${ebR}%, interest higher. EPS FY27E ₹${r1(ne[0])} (₹${r1(oe[0])}), FY28E ₹${r1(ne[1])} (₹${r1(oe[1])}), FY29E ₹${r1(ne[2])} (₹${r1(oe[2])}). The 18x Sep-28E P/E is unchanged; the stock rose ${r1((PX / PX_PREV - 1) * 100)}% on 28-Oct.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that PG Electroplast is a volume business with thin, negotiated per-unit margins, priced as if FY25's growth and margin were normal. Q2 does not change that. Revenue growth is mostly commodity and memory-chip pass-through (room-AC value +${Math.round(yoy(L.rac.a, L.rac.y))}% on flat volume; electronics price-led), which adds revenue but not rupee profit per unit. The margin recovery from Q2FY26's ${r1(mg(q2fy26))}% came from lower other expenses, not from incentives or operating leverage.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr): room ACs +35% (volume ~20%, price ~15%; was +27%), washing machines +45% (was +35%), electronics +50% to ₹551 cr (was +30%). FY28E ₹${n0(F.sales[1])} cr and FY29E ₹${n0(F.sales[2])} cr (was ₹${n0(old.sales[1])} / ${n0(old.sales[2])} cr) as the higher prices carry through; FY28E electronics growth cut to 20% (memory pricing may not repeat). Refrigerators and compressors unchanged (₹50 / 750 / 1,050 cr).`,
    `Margins: FY27E EBITDA margin ${mgN(0)}% (was ${mgO(0)}%): H1 7.0% with no PLI, H2 ~7.0% before ~₹70 cr of PLI. FY28E ${mgN(1)}% (was ${mgO(1)}%) includes ₹105-110 cr of incentives (PLI for FY27, NGM's PLI, the state incentive); FY29E ${mgN(2)}% (unchanged) as white-goods PLI ends. In rupees, EBITDA rises ${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% / ${Math.round((F.ebitda[1] / old.ebitda[1] - 1) * 100)}% / ${Math.round((F.ebitda[2] / old.ebitda[2] - 1) * 100)}%. Finance cost ₹${A.interest.join(' / ')} cr (was ${A0.interest.join(' / ')}) on higher working capital; FY28E capex ₹${A.capex[1]} cr (was ₹${A0.capex[1]} cr).`,
    `Why still SELL: at ₹${PX.toFixed(2)} the stock trades at ${pxE(0)}x FY27E and ${pxE(1)}x FY28E EPS for a business earning a 7% RoE and 12% RoCE (TTM), whose FY28E EBITDA includes ~₹105-110 cr (~${Math.round(107.5 / F.ebitda[1] * 100)}%) of government incentives. Our EPS estimates rose ${epsR}%; the share price is up ${Math.round((PX / prev.price - 1) * 100)}% since initiation.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (18x P/E on Sep-28E EPS, derived at initiation from PG Electroplast's own one-year-forward P/E median since Apr-2021 and the widened appliances peer set's five-year move) and roll nothing forward: four weeks on, only the earnings change. Sep-28E EPS rises to ₹${r1(pe.metric)} (was ₹${r1(pe0.metric)}), so the target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 28-Oct-2026 close of ₹${PX.toFixed(2)}. The stock rose ${r1((PX / PX_PREV - 1) * 100)}% on 28-Oct from ₹${PX_PREV.toFixed(2)} (₹${PX_PRE.toFixed(2)} on 26-Oct) and is ${Math.round((PX / prev.price - 1) * 100)}% above the initiation price. The EV/EBITDA and DCF cross-checks are lower still.`,
    scen: [['Bear', SC.bear.tp, `${PM.bear}x: weak summer or channel overhang, brands insource, margin near FY26's 7%`], ['Base', V.tp, '18x Sep-28E'], ['Bull', SC.bull.tp, `${PM.bull}x: hot FY28 summer, outsourcing gains, refrigerators and compressors on schedule, margin near FY25's 9-10%`]],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying the street\'s 40-50x forward multiple while volumes compound 20%+ and refrigerators and compressors ramp on time.',
    'Demand: a hot FY28 summer and more outsourcing by AC brands would lift room-AC volumes above our ~18% FY28E growth.',
    'Incentives: FY28E includes ~₹105-110 cr of PLI and state incentives, booked only on sanction (the FY26 PLI claim was not yet filed in October), so timing can move profit between years.',
    'Commodities and the rupee: prices are reset each quarter on the previous quarter\'s costs, so a sharp rise in copper, aluminium or memory chips squeezes the next quarter (Q3 carries October-December costs until January).',
    'Balance sheet and execution: gross debt ₹714 cr and 97 inventory days at Sep-2026; compressors (mass production Jan-Feb 2027) and refrigerators (0.7 mn units in FY28) are new products with start-up costs.',
  ],
  estimates,
  keyFinNote: 'EBITDA excludes other income and includes government incentives (FY28E ~₹105-110 cr, management); PAT includes the share of the Goodworth JV.',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the earnings call held on the morning of 28-Oct-2026, results-day news, and the 28-Oct closing price (NSE bhavcopy). No pre-results consensus and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
const lsum = Object.values(L).reduce((s, l) => s + l.y, 0);
console.log(`PGEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} vs act ${act.rev} / ${r1(act.ebitda)} (${r1(mg(act))}%) / ${act.pat}; Q2FY26 lines sum ${r1(lsum)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; Sep-28E EPS ${r1(pe.metric)}`);
