// TDPOWERSYS Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results; investor
// presentation filed with BSE/NSE 12-Nov-2026 17:19 IST, earnings call 13-Nov-2026). Writes
// data/raw/TDPOWERSYS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/TDPOWERSYS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TDPOWERSYS && node tools/authoring/TDPOWERSYS.update-Q2FY27.js && node src/model.js TDPOWERSYS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TDPOWERSYS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TDPOWERSYS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`TDPOWERSYS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  ppt: { t: 'TD Power Systems Q2 & H1 FY27 investor presentation, filed with BSE/NSE 12-Nov-2026 (consolidated P&L, order inflow, order book, balance sheet)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5a12caf6-cf27-425c-8a63-9300311df871.pdf' },
  call: { t: 'TD Power Systems Q2 & H1 FY27 earnings call, 13-Nov-2026 (transcript filed with BSE/NSE 19-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/dab07915-b382-4b02-bbe8-f8b5724cb3c4.pdf' },
  scr: { t: 'Screener.in quarterly results and shareholding (consolidated; EBITDA = operating profit, excl. other income)', url: 'https://www.screener.in/company/TDPOWERSYS/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions._revenueWhy / _marginWhy): FY27E Rs2,650 cr =
// Q1 Rs640 cr plus ~Rs670 cr a quarter; EBITDA margin 19.0%; PAT = (EBITDA + other income ~Rs3 cr - depreciation
// ~Rs7.5 cr - finance cost ~Rs0.75 cr) x (1 - 26.5% tax); EPS on 31.371 cr shares. Order inflow: FY27E Rs2,850 cr less
// Q1 Rs736 cr, spread over three quarters.
const est = { rev: 670, ebitda: 670 * 0.19, inflow: (2850 - 736.1) / 3 };
est.pat = (est.ebitda + 3 - 7.5 - 0.75) * 0.735; est.eps = est.pat / 31.371;
// Company presentation (Rs mn / 10). EBITDA includes 'other operational income' (Rs0.1 cr in Q2FY27, Rs3.2 cr in Q2FY26).
const act = { rev: 841.3, ebitda: 173.7, pat: 123.6, eps: 3.94, inflow: 822.4, pbt: 167.8, dep: 7.75, oi: 2.1 };
const q1 = { rev: 640.0, ebitda: 121.7, pat: 86.0, eps: 2.76, inflow: 736.1, pbt: 116.9, dep: 7.16, oi: 2.6 };
const q2fy26 = { rev: 452.5, ebitda: 85.8, pat: 60.7, eps: 1.93, inflow: 524.1, pbt: 81.8, dep: 5.2, oi: 1.9 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pat / 0.735, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Order inflow (₹ cr)', a: act.inflow, e: est.inflow, c: null, y: q2fy26.inflow, q: q1.inflow, f: 'n0' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (FY27E ₹2,650 cr = Q1 ₹640 cr + ~₹670 cr a quarter; EBITDA margin 19.0%; 26.5% tax; FY27E inflow ₹2,850 cr). No published consensus for the quarter was found. EBITDA on the company basis (includes other operational income). EPS split-adjusted (2:1, Aug-2026).',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['Gross profit', pc(281.7, 222.1), pc(281.7, 152.2)],
    ['Employee cost', pc(61.7, 54.5), pc(61.7, 41.0)],
    ['Other expenses', pc(46.4, 45.9), pc(46.4, 25.4)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  geos: [
    ['Order inflow, Q2 (₹822 cr)', pc(act.inflow, q1.inflow), pc(act.inflow, q2fy26.inflow)],
    ['Order inflow, H1 (₹1,559 cr)', null, pc(1558.5, 915.9)],
    ['Export share of H1 inflow (90%)', null, null],
    ['Revenue, H1 (₹1,481 cr)', null, pc(1481.4, 824.4)],
    ['EBITDA, H1 (₹295 cr)', null, pc(295.4, 156.6)],
  ],
  kpis: [
    ['Order book (₹ cr)', '2,319', 'n.a.', 'At 30-Sep-2026: generators ₹2,088 cr, railways ₹170 cr, Turkey ₹45 cr, spares ₹16 cr'],
    ['Gross margin (%)', '33.5', '34.7', 'H1 34.0%; price-variation clauses pass copper through'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Record; +${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY on operating leverage`],
    ['Employee + other cost (% of revenue)', r1((61.7 + 46.4) / act.rev * 100).toFixed(1), r1((54.5 + 45.9) / q1.rev * 100).toFixed(1), 'Fixed costs grew far slower than revenue'],
    ['Units installed (cumulative)', '8,772', '~8,370', '~400 units shipped in Q2 (320 in Q1); 114 countries'],
    ['Cash and bank (₹ cr, 30-Sep)', '419', '198 (Mar)', 'Customer advances (other current liabilities ₹430 cr vs ₹190 cr) and the ₹75 cr preferential'],
    ['Trade receivables (₹ cr, 30-Sep)', '742', '599 (Mar)', '~80 days of Q2 revenue annualised, down from ~118 days in FY26'],
    ['FY27 revenue guidance (₹ cr)', '2,900-3,000', '2,600', 'H2 ₹725-750 cr a quarter; FY28 initial ₹3,400-3,500 cr'],
    ['Share price (₹)', '637.55', '786.05 (30-Sep)', 'Close 13-Nov; (18.9%) since our 30-Sep initiation'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Nikhil Kumar, MD', 'We revised our final guidance for FY27 ... to INR2,900 crores-INR3,000 crores, and H2 sales will be more or less distributed equally between Q3 and Q4.', 'call'],
  ['Nikhil Kumar, MD', 'For next year, we give an initial conservative guidance of INR3,400 crores, INR3,500 crores, with a very, very high likelihood of upward revision.', 'call'],
  ['Nikhil Kumar, MD', 'We see clear visibility on real projects and real demand up to around 2030 ... no slowing down for production slots and bookings beyond 2030.', 'call'],
  ['Nikhil Kumar, MD', 'The margin range to look at would be around 19% sustainable ... short term, next few quarters, yes, between 19%, 20%, and then there could be a small drop, and then there will be a again pickup.', 'call'],
  ['Nikhil Kumar, MD', 'Pricing is not going to go up drastically. Pricing will go up to the extent of the ... price variation formulas that we have based on raw materials.', 'call'],
  ['Nikhil Kumar, MD', '(Siemens plant) That is the absolute outer limit (June 2028). We are gunning to be ready in calendar Q1 of 2028 ... By FY30, we should be around 70%-80% utilization.', 'call'],
  ['Nikhil Kumar, MD', 'You should not read too much into a monthly performance or a quarter performance. On a half-year basis ... H2 will be approximately plus-minus equal.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / 31.371), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', [42.8, 18.9, 20.0], F.salesGrowth.map(r1)],
    ['Order inflow (₹ cr)', [2850, 3300, 3800], [3050, 3600, 4100]],
    ['Share count (cr)', [31.37, 31.37, 31.37], [0, 1, 2].map(() => Math.round(sh * 100) / 100)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside), epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'TDPOWERSYS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A blow-out quarter and a higher guide; we raise EPS 15-19% and the target to ₹' + n0(V.tp) + ', but the price still discounts far more: SELL',
  verdict: `A big beat: revenue +26% and PAT +38% above our path. We raise FY27-29E EPS by ${epsChg[0]}% / ${epsChg[1]}% / ${epsChg[2]}% (after ~2.4% QIP dilution) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above it: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+86% YoY, +31% QoQ) against our ₹670 cr; EBITDA ₹${n0(act.ebitda)} cr at a record ${r1(mg(act))}% margin (our 19.0%); PAT ₹${n0(act.pat)} cr (+104% YoY), 38% above our ₹${n0(est.pat)} cr. Management says customer delivery schedules pulled revenue into Q2; H2 is guided at ₹725-750 cr a quarter.`,
    'Orders stay strong: Q2 inflow ₹822 cr (+57% YoY), H1 ₹1,559 cr (+70%), 90% exports; order book ₹2,319 cr, nearly all executable in 12 months. Wins span gas-engine generators for data centres, a second global gas-turbine OEM, steel-plant steam generators and Nepal hydro.',
    'Guidance up again: FY27 ₹2,900-3,000 cr (was ₹2,600 cr) and an "initial conservative" FY28 ₹3,400-3,500 cr. We now model ₹2,950 / 3,550 / 4,260 cr for FY27-29E and EBITDA margin of 19.7 / 19.3 / 19.5% (Siemens-plant costs ahead of revenue in FY28-29).',
    `Valuation is the issue, not the business: at ₹${n0(M.price.last)} the stock trades at ${r1(M.price.last / pe.metric)}x Sep-28E EPS against our 21.5x. The ~₹600 cr October QIP adds cash but ~2.4% more shares.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation case on every operating line. Revenue is running ~₹300 cr a year above the capacity ceiling we had assumed (~₹3,200 cr): management is getting more out of the three plants through automation and in-house work, and the FY28 guide of ₹3,400-3,500 cr says so. Margin has stepped up with scale (H1 20.0% on Screener basis), not with price: management repeats that pricing is "stable" and moves only through raw-material formulas.',
    'Our two concerns from the initiation are weaker but not gone. Receivables fell to ~80 days of annualised Q2 revenue from ~118 days in FY26, and cash rose to ₹419 cr on customer advances. Concentration on US data-centre power is unchanged: management argues OEMs sell to all segments and see slots booked beyond 2030, but also confirms that OEM capacity additions only arrive from 2028, so the next leg of growth depends on new TDPS capacity that is not yet decided for the sub-60 MW range.',
    'We still exclude the Siemens Energy >100 MW plant (revenue and capex): construction began in Nov-2026, the plant is targeted for calendar Q1 2028 and 70-80% utilisation by FY30, but no revenue or capex figures are published. It is the main upside to FY29E+ and is in our bull case.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, derived at initiation from TD Power's own forward-P/E history and the move in its peers' multiples) and roll nothing forward: six weeks on, only the earnings and the share count change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 13-Nov-2026 close of ₹${n0(M.price.last)}. The stock has fallen ~19% since our initiation (₹786 on 30-Sep) but still prices ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS, which needs both the Siemens ramp and 20%+ growth well beyond FY29.`,
    scen: [['Bear', SC.bear.tp, '14x: data-centre ordering pauses, revenue growth ~10% after FY27, margin back to ~17%'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '26x: capacity round early, inflow above ₹3,500 cr a year, margin toward 20-21%']],
  },
  risks: [
    'Upside risk to our SELL: guidance has been raised every quarter, and management calls the FY28 number conservative; the Siemens plant could add revenue from FY29.',
    'The market may keep paying 35-40x forward earnings for data-centre power exposure (MNCL used 50x Mar-28E at initiation).',
    'Downside: US data-centre power ordering slows (SoftBank cancelled turbine reservations, raised on the call); OEM slots prove softer than orders.',
    'Copper and execution: price-variation clauses lag; ramp of headcount and capacity; customer concentration (top ten ~84% of FY26 revenue).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and investor presentation, the 13-Nov-2026 earnings call, Screener.in quarterly data and the Oct-2026 shareholding filing (QIP), and the 13-Nov closing price (Screener.in). No post-results broker targets or consensus were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TDPOWERSYS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg}`);
