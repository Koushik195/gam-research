// Bharti Hexacom Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results, released after
// market hours; the joint Bharti Airtel / Bharti Hexacom earnings webinar was held on 6-Nov-2026 at 12:00 IST).
// Writes data/raw/BHARTIHEXA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BHARTIHEXA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js BHARTIHEXA && node tools/authoring/BHARTIHEXA.update-Q2FY27.js && node src/model.js BHARTIHEXA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BHARTIHEXA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHARTIHEXA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`BHARTIHEXA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ir: { t: 'Bharti Hexacom quarterly report (IR pack) for the quarter ended 30-Sep-2026, 5-Nov-2026', url: 'https://www.bhartihexacom.in/docs/results/2026_27/Q2/Quarterly-IR-Pack.pdf' },
  pr: { t: 'Bharti Hexacom Q2 FY27 highlights (press release), CXOToday, 5-Nov-2026 17:17 IST', url: 'https://cxotoday.com/media-coverage/bharti-hexacom-limited-q2-fy27-highlights/' },
  call: { t: 'Bharti Airtel and Bharti Hexacom Q2FY27 earnings webinar, 6-Nov-2026 12:00 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=33743966-01ee-43c3-b002-d7b32ec0ba27.pdf' },
  emkay: { t: 'Emkay Global telecom 2QFY27 preview, via InvestmentGuruIndia (7-Oct-2026): Hexacom ARPU ₹265, EBITDA margin 53.4%; REDUCE, TP ₹1,600', url: 'https://investmentguruindia.com/newsdetail/telecommunications-sector-update-2qfy27-preview-action-packed-quarter-by-emkay-global-financial-services-ltd364030' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = revenue less operating expenses) and daily closes (5-Nov ₹1,698.6; 6-Nov ₹1,664.4)', url: 'https://www.screener.in/company/BHARTIHEXA/' },
};

// GAM's implied Q2 estimate = the quarterly path in the initiation (assumptions as of 30-Sep-2026):
// mobile = average customers 29.05 m × ARPU ₹262 (path ₹259 / 262 / 267 / 277) × 3 + other ~₹150 cr;
// homes = average 959k (918k at Jun-26 + ~82k adds a quarter) × ₹482 × 3; eliminations −₹10 cr.
// Screener EBITDA = mobile × 55.5% (rising to the 56% FY average after the assumed Q3 hike) + homes × 40% − ¼ of the ₹210 cr
// unallocated bridge. PAT = EBITDA − ¼ FY27E depreciation (₹600 cr) − ¼ finance cost (₹147.5 cr) + ¼ other income (₹75 cr), tax 25.5%.
const est = { mob: 29.05 * 262 * 0.3 + 150, homes: 959 * 482 * 3 / 1e4, elim: -10, arpu: 262, subs: 29.12, hsubs: 1000 };
est.rev = est.mob + est.homes + est.elim;
est.ebitda = est.mob * 0.555 + est.homes * 0.40 - 52.5;
est.pat = (est.ebitda - 600 - 147.5 + 75) * (1 - 0.255); est.eps = est.pat / 50;
const act = { rev: 2581.8, mob: 2461.0, homes: 131.2, ebitda: 1377, pat: 566.1, eps: 11.32, arpu: 264, subs: 28.968, hsubs: 989, coEbitda: 1416.6, mobM: 55.4, homesM: 40.5 };
const q1 = { rev: 2509.9, mob: 2395.3, homes: 126.5, ebitda: 1322, pat: 482.4, eps: 9.65, arpu: 259, subs: 28.984, hsubs: 918 };
const y = { rev: 2317.3, mob: 2238.5, homes: 88.0, ebitda: 1208, pat: 421.2, eps: 8.42, arpu: 251, subs: 28.036, hsubs: 561 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Mobile revenue (₹ cr)', a: act.mob, e: est.mob, c: null, y: y.mob, q: q1.mob, f: 'n0' },
    { k: 'Homes, office & other (₹ cr)', a: act.homes, e: est.homes, c: null, y: y.homes, q: q1.homes, f: 'n0' },
    { k: 'Mobile ARPU (₹)', a: act.arpu, e: est.arpu, c: 265, y: y.arpu, q: q1.arpu, f: 'n0', note: 'Consensus = Emkay preview' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 53.4, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `EBITDA on the Screener/street basis (revenue less operating expenses; company-reported EBITDA ₹1,417 cr, 54.9%, includes USOF grants and other operating income). GAM est. = the quarterly path implied by the initiation: mobile = 29.05 m average customers × ARPU ₹262 × 3 + ~₹150 cr other; homes = ~959k average customers × ₹482 × 3; mobile margin 55.5%, homes 40%, less ¼ of the unallocated bridge; tax 25.5%. Consensus = Emkay preview (7-Oct-2026): ARPU ₹265, margin 53.4%; no PAT poll found. PAT beat is mostly tax: 19.3% (deferred tax credit ₹96.6 cr) vs our 25.5%; at 25.5% PAT would have been ~₹522 cr.`,
  src: [SRC.ir, SRC.scr, SRC.emkay],
};

const qq = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's table headers are fixed ("Industry vertical" / "Geography", "QoQ CC" / "YoY CC"); for Hexacom the left
  // table holds segment revenue growth and the right table operating-metric growth, both in rupee/unit terms (no CC).
  verticals: [
    ['Mobile services revenue', qq(act.mob, q1.mob), qq(act.mob, y.mob)],
    ['Homes, office & other revenue', qq(act.homes, q1.homes), qq(act.homes, y.homes)],
    ['Total revenue', qq(act.rev, q1.rev), qq(act.rev, y.rev)],
    ['Mobile EBITDA (company basis)', qq(1363.5, 1324.7), qq(1363.5, 1226.6)],
    ['Homes EBITDA (company basis)', qq(53.1, 50.2), qq(53.1, 29.7)],
  ],
  geos: [
    ['Mobile ARPU', qq(264, 259), qq(264, 251)],
    ['Mobile customers', qq(act.subs, q1.subs), qq(act.subs, y.subs)],
    ['Smartphone data customers', qq(23119, 23071), qq(23119, 21967)],
    ['Data usage per customer', qq(38.1, 36.2), qq(38.1, 30.7)],
    ['Homes customers', qq(989, 918), qq(989, 561)],
    ['Homes ARPU', qq(475, 482), qq(475, 484)],
  ],
  kpis: [
    ['Mobile customers (m)', '28.97', '28.98', 'Net −16k (Q2FY26 −110k): postpaid price increase and Northeast floods'],
    ['Monthly churn (%)', '2.6', '2.3', 'Same as Q2FY26; management sees early improvement'],
    ['Mobile ARPU (₹)', '264', '259', '+2.2% QoQ, +5.4% YoY; one extra day; Emkay est. ₹265'],
    ['Smartphone share of customers (%)', '80.0', '79.8', '23.1 m smartphone data customers'],
    ['Data usage per customer (GB/month)', '38.1', '36.2', '+23.9% YoY'],
    ['Homes customers (000s) / net adds', '989 / 71', '918 / 75', 'Adds were 134-148k in Q3-Q4FY26; low-ARPU acquisition cleaned up'],
    ['Homes ARPU (₹)', '475', '482', '−1.4% QoQ; management calls it a one-off'],
    ['Segment EBITDA margin: mobile / homes (%)', '55.4 / 40.5', '55.3 / 39.7', 'Company basis'],
    ['Capex (₹ cr)', '336', '382', 'H1 ₹719 cr; towers 26,940 (+51 QoQ)'],
    ['Net debt incl. leases / excl. leases (₹ cr)', '4,950 / 1,576', '4,393 / 960', 'Rose on the ₹900 cr final dividend paid in Q2; 0.87x annualised EBITDA'],
  ],
  src: [SRC.ir, SRC.call],
};

const quotes = [
  ['Soumen Ray, Group CFO, Bharti Airtel', 'Whenever there is a pricing intervention, there is a temporary impact on customer continuity ... the reason we are more negative is because of very adverse weather impacts primarily in Northeast.', 'call'],
  ['Soumen Ray, Group CFO, Bharti Airtel', 'In terms of how we are seeing, we are seeing significant improvement versus what we had in the last quarter. So, let us watch this space for Q3, but we are seeing early signs of improvement.', 'call'],
  ['Soumen Ray, Group CFO, Bharti Airtel', 'On the postpaid ARPU, yes, broadly, it is a Rs.50 increase ... at ARPU level, yes, broadly, it should be a flow through.', 'call'],
  ['Soumen Ray, Group CFO, Bharti Airtel', 'An average customer could not be 3 days less recharge, so there could be a tailwind going into Q3.', 'call'],
  ['Soumen Ray, Group CFO, Bharti Airtel', 'We have now clearly decided that we will drive quality customers, driven primarily through fiber ... Will this claw back? It will certainly claw back.', 'call'],
  ['Shashwat Sharma, MD & CEO (Airtel India)', 'We have scaled back our FWA-led expansion, and it will only serve as an interim solution to capture demand till we can fiberize.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { subs: [29.1, 29.5, 30], arpu: [266, 295, 314], hsubs: [1060, 1430, 1780], mobM: [56, 58.5, 59.5] };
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
    ['Avg mobile customers (m)', OA.subs, A.mobileBuild.avgSubsM],
    ['Mobile ARPU (₹)', OA.arpu, A.mobileBuild.arpu],
    ['Avg homes customers (000s)', OA.hsubs, A.homesBuild.avgSubsK],
    ['Mobile segment margin (%)', OA.mobM, A.segments.find(s => s.key === 'mobile').marginPct],
  ],
};

const upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100), px = M.price.last;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsCh = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const meth = V.blend.methods, mv = k => meth.find(m => m.key === k);
const ev = mv('sotp'), pe = mv('pe'), dcf = mv('dcf');
const out = {
  symbol: 'BHARTIHEXA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `ARPU and margin a touch ahead, customers and homes behind. Estimates broadly unchanged; the stock has run to within 10% of our ₹${n0(V.tp)} target: HOLD`,
  verdict: `In line on revenue (+${r1((act.rev / est.rev - 1) * 100)}% vs our path), EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% ahead and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% ahead, most of it a lower tax rate. FY27E EPS rises ${epsCh[0]}% (tax, finance cost), FY28-29E move ${epsCh[1]}% / ${epsCh[2]}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${r1((px / prev.price - 1) * 100)}% since our initiation; at ₹${n0(px)} the upside is ${upside}%: HOLD (from BUY).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.4% YoY, +2.9% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Mobile ₹${n0(act.mob)} cr (+2.7% QoQ) on ARPU ₹264 (our ₹262, Emkay ₹265): one extra day and a ~₹50 postpaid increase. Customers fell 16k to 28.97 m (churn 2.6%) as Northeast floods stopped recharges.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ; our ${r1(mg(est))}%, Emkay 53.4%); mobile segment margin 55.4%, homes 40.5%. PAT ₹${n0(act.pat)} cr (+34% YoY) includes a ₹97 cr deferred tax credit (tax rate 19.3%).`,
    'Homes is the weak spot: 71k adds (134-148k a quarter in H2FY26) and ARPU down 1.4% to ₹475 as low-ARPU acquisitions are cleaned up and FWA is scaled back in favour of fibre. Homes revenue ₹131 cr was ~5% below our path.',
    `What changed: little in the numbers (FY27-29E EBITDA within ±1%), a lot in the price: the stock is up ${r1((px / prev.price - 1) * 100)}% since 30-Sep. Same 13.5x Sep-28E EV/EBITDA; ${upside}% upside puts it in our HOLD band.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis: ARPU-led growth at high incremental margins. Mobile revenue added ₹66 cr QoQ and mobile segment EBITDA ₹39 cr (~59% incremental), with almost no customer growth. The postpaid increase (~₹50) is the first price move in the cycle; the industry-wide prepaid hike that our FY28E rests on has still not been announced, and management would only say it would "come to it when it comes".',
    'Customers and homes are softer than we assumed. The Northeast floods and the postpaid increase pushed churn back to 2.6%; management sees early improvement and a recharge tailwind into Q3, but we lower average customers by ~0.1 m a year. In homes we now assume ~70k adds a quarter (was ~80-90k) and ARPU at ₹476 (was ₹480), cutting homes revenue by 8-11% in FY27-29E. Homes is ~5% of revenue, so the group effect is small.',
    'Offsetting items are below EBITDA: a lower FY27E tax rate (23.8% after the Q2 deferred credit, was 25.5%) and lower finance cost (₹140 cr in Q2). We trim other income because the ₹900 cr dividend paid in Q2 lifted net debt to ₹4,950 cr. Net effect: FY27E EPS up ~4%, FY28-29E flat. Our ARPU path is now ₹268 / 297 / 316 (was ₹266 / 295 / 314).',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult || 13.5}x Sep-28E Screener-basis EBITDA, less net debt incl. leases at Sep-27E`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (13.5x Sep-28E EV/EBITDA: Hexacom's own forward EV/EBITDA median since listing times the telecom set's de-rating, set at initiation) and roll nothing forward; the quarter does not change the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg >= 0 ? '+' : ''}${tpChg}%), ${upside}% above the 6-Nov-2026 close of ₹${n0(px)}. The stock fell 2.0% on 6-Nov (₹1,698.6 on 5-Nov) but is ${r1((px / prev.price - 1) * 100)}% above the ₹${n0(prev.price)} at initiation: the downgrade to HOLD is about price, not the business. Emkay (REDUCE, ₹1,600, 7-Oct preview) is the only pre-results broker target we found.`,
    scen: [['Bear', SC.bear.tp, '11x: no prepaid hike, churn stays high, homes keeps losing ARPU'], ['Base', V.tp, '13.5x Sep-28E EV/EBITDA; ~10% prepaid hike late in Q3FY27'], ['Bull', SC.bull.tp, '16x (own median): larger hike, faster premiumisation, homes adds recover to 100k+']],
  },
  risks: [
    'Tariffs: our FY28E ARPU (+11%) assumes an industry prepaid hike late in Q3FY27; none had been announced by 6-Nov. A delay of two quarters takes ~7% off FY28E EBITDA.',
    'Churn: price moves and weather in the Northeast (Q2 churn 2.6%) could keep customer growth near zero.',
    'Homes: slower fibre roll-out and ARPU dilution from FWA and convergence bundles.',
    'Regulation and spectrum: AGR/spectrum dues, the next spectrum auction, related-party arrangements with Bharti Airtel.',
    'Upside risk: a larger or earlier tariff hike (each ₹10 of ARPU ≈ ₹350 cr of revenue, mostly to EBITDA).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, quarterly report and press release, the 6-Nov-2026 earnings webinar, the Emkay preview of 7-Oct-2026, and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BHARTIHEXA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)}; EPS chg ${epsCh.join(' / ')}`);
