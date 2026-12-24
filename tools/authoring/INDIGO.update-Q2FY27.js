// InterGlobe Aviation (IndiGo) Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026
// results and earnings call). Writes data/raw/INDIGO/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/INDIGO.json; old estimates from history.json (initiation).
// Usage: node src/model.js INDIGO && node tools/authoring/INDIGO.update-Q2FY27.js && node src/model.js INDIGO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIGO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIGO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`INDIGO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Oct-2026 close). The earnings call was held on 29-Oct-2026; the transcript was filed
// on 4-Nov-2026, so quotes are cited to the call itself.
const SRC = {
  ppt: { t: 'IndiGo Q2FY27 earnings presentation and results, filed with NSE/BSE 29-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=181078cd-3bd8-4130-8f41-b80cf9dcbb31.pdf' },
  call: { t: 'IndiGo Q2FY27 earnings call, 29-Oct-2026 (W. Walsh, CEO; K. Thadimarri, CFO)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b25e1dd6-770a-4a6a-92c9-becd48554bb5.pdf' },
  fpj: { t: 'Free Press Journal, results-day report, 29-Oct-2026', url: 'https://www.freepressjournal.in/business/indigo-posts-1879-crore-net-loss-in-q2-fy27-amid-high-fuel-costs-revenue-up-259' },
  brk: { t: 'Equentis, broker reactions (Jefferies, Nomura, UBS), 30-Oct-2026', url: 'https://www.equentis.com/blog/indigo-shares-jump-3-after-q2-results-jefferies-nomura-retain-buy-ubs-stays-neutral/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and weekly closes', url: 'https://www.screener.in/company/INDIGO/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions _why / initiation text): ASK flat YoY ('flattish'
// guidance) on Q2FY26's 41.22 bn; revenue per ASK +25% YoY (PRASK guided 'more than 25%'); fuel per ASK easing from
// Q1's Rs2.49 towards the Rs2.12 FY27E average (Rs2.30 for Q2); non-fuel cost per ASK +8% on Q2FY26's Rs2.213;
// forex loss, depreciation, finance cost and other income at a quarter of the FY27E figures (Rs1,600 / 11,733 /
// 6,500 / 4,150 cr); no tax (losses carried forward). Non-fuel cost here = expenses less fuel, forex, depreciation
// and finance cost (aircraft rentals included), as in the initiation's cost build.
const q2fy26 = { ask: 41.22, rev: 18555, fuel: 5962, fx: 2892, op: 580, dep: 2640, int: 1465, oi: 1044, pat: -2582, eps: -66.79 };
const q1 = { ask: 43.5, rev: 24584, fuel: 10833, fx: 82.5, op: 3267, dep: 2970, int: 1565, oi: 1030, pat: -238, eps: -6.14 };
const act = { ask: 40.8, rev: 23364, fuel: 9967, fx: 1333, op: 1907, dep: 3074, int: 1658, oi: 948, pat: -1879, eps: -48.58 };
for (const o of [q2fy26, q1, act]) { o.exfx = o.op + o.fx; o.nonfuel = o.rev - o.fuel - o.exfx; }
const est = { ask: q2fy26.ask };
est.rev = q2fy26.rev * 1.25; est.fuel = est.ask * 2.30 * 100; est.nonfuel = est.ask * 2.213 * 1.08 * 100;
est.exfx = est.rev - est.fuel - est.nonfuel; est.fx = 1600 / 4; est.op = est.exfx - est.fx;
est.dep = 11733 / 4; est.int = 6500 / 4; est.oi = 4150 / 4; est.pat = est.op - est.dep - est.int + est.oi; est.eps = est.pat / sh;
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'ASK (bn)', a: act.ask, e: est.ask, c: null, y: q2fy26.ask, q: q1.ask, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per ASK (₹)', a: act.rev / act.ask / 100, e: est.rev / est.ask / 100, c: null, y: q2fy26.rev / q2fy26.ask / 100, q: q1.rev / q1.ask / 100, f: 'n2' },
    { k: 'Revenue less fuel (₹ cr)', a: act.rev - act.fuel, e: est.rev - est.fuel, c: null, y: q2fy26.rev - q2fy26.fuel, q: q1.rev - q1.fuel, f: 'n0' },
    { k: 'EBITDA before forex (₹ cr)', a: act.exfx, e: est.exfx, c: null, y: q2fy26.exfx, q: q1.exfx, f: 'n0' },
    { k: 'EBITDA before forex margin (%)', a: mg(act, 'exfx'), e: mg(est, 'exfx'), c: null, y: mg(q2fy26, 'exfx'), q: mg(q1, 'exfx'), f: 'pct', bp: true },
    { k: 'Forex loss (₹ cr)', a: act.fx, e: null, c: null, y: q2fy26.fx, q: q1.fx, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.op, e: est.op, c: null, y: q2fy26.op, q: q1.op, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: null, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: ASK flat YoY, revenue per ASK +25% YoY, fuel ₹2.30 per ASK, non-fuel cost per ASK +8% YoY, a quarter of the FY27E forex loss (₹400 cr), depreciation, finance cost and other income, no tax. Fuel cost ₹${n0(act.fuel)} cr vs our ₹${n0(est.fuel)} cr (+${r1((act.fuel / est.fuel - 1) * 100)}%). Forex loss ₹${n0(act.fx)} cr vs our ₹${n0(est.fx)} cr. PAT and EPS: our path was a loss of ₹${n0(-est.pat)} cr (EPS ₹(${(-est.eps).toFixed(2)})), so a miss of ₹${n0(est.pat - act.pat)} cr; % variances on losses are not meaningful and are not shown. No pre-results consensus was found on public sources. EBITDA before forex = Screener operating profit plus the forex loss in expenses (Q2FY27 ₹${n0(act.fx)} cr). Loss-making quarters: YoY/QoQ % changes on PAT and EPS are not meaningful.`,
  src: [SRC.ppt, SRC.scr, SRC.fpj],
};

const pcv = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['ASK', pcv(40.8, 43.5), -1.0], ['RPK', pcv(32.8, 36.2), -3.7], ['Yield', pcv(6.30, 6.04), 34.3],
    ['RASK (net of finance income)', pcv(5.76, 5.66), 26.4], ['CASK (net of finance income)', pcv(6.22, 5.71), 20.6],
    ['Fuel CASK', pcv(2.44, 2.49), pcv(2.44, 1.45)], ['CASK ex fuel ex forex', pcv(3.45, 3.20), 14.6],
  ],
  geos: [
    ['Revenue', pcv(act.rev, q1.rev), pcv(act.rev, q2fy26.rev)], ['Fuel cost', pcv(act.fuel, q1.fuel), pcv(act.fuel, q2fy26.fuel)],
    ['Non-fuel cost ex forex (GAM basis)', pcv(act.nonfuel, q1.nonfuel), pcv(act.nonfuel, q2fy26.nonfuel)],
    ['Depreciation', pcv(act.dep, q1.dep), pcv(act.dep, q2fy26.dep)], ['Finance cost', pcv(act.int, q1.int), pcv(act.int, q2fy26.int)],
    ['Domestic ASK', null, 0.0], ['International ASK', null, -2.9],
  ],
  kpis: [
    ['Load factor (%)', '80.3', '83.3', 'Down 2.2 pts YoY (Q2FY26: 82.5%); yield +34% YoY'],
    ['PRASK growth YoY (%)', '+31', '', 'Guided "more than 25%"; Q3 guided above 25% again'],
    ['EBITDAR ex forex (₹ cr) / margin', '3,615 / 15.5%', '4,065 / 16.5%', 'Q2FY26: 3,800 / 20.5% (company basis)'],
    ['PAT ex forex (₹ cr)', '(724)', '(6)', 'Q2FY26: +104; the loss is fuel and costs, not only the rupee'],
    ['Closing fleet', '442', '432', '22 inducted (all via GIFT City), 10 + 2 damp leases redelivered; owned 41'],
    ['Free cash / total cash (₹ cr)', '39,929 / 52,685', '39,039 / 52,885', 'Restricted cash ₹12,756 cr'],
    ['Total debt / lease liabilities (₹ cr)', '87,303 / 55,159', '81,531 / 53,756', 'Rupee at ₹95.85/US$ at Sep-26 (₹94.66 at Jun-26)'],
    ['Cargo revenue growth YoY (%)', '+37', '', 'Ancillary and premium ("Stretch") also growing'],
    ['Widebody damp lease', 'Ends 1-Nov', '', '787 (Norse) operations concluded; management sees it as spread-accretive'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Willie Walsh, CEO', 'Our pricing actions and disciplined capacity deployment, together with a 5 percent reduction in industry seats, supported stronger revenue performance. However, due to the elevated cost environment, we reported a net loss of 19 billion rupees.', 'call'],
  ['Kiran Thadimarri, CFO', 'Based on the trends observed in October, we expect PRASK to grow by more than 25 percent year-on-year.', 'call'],
  ['Kiran Thadimarri, CFO', 'For the full financial year 2027, we expect capacity to grow in the early single digits. On the cost side, we expect CASK ex fuel ex forex MTM to increase in the high single digits to early double digits range.', 'call'],
  ['Willie Walsh, CEO', 'Historically the crack spread has been around 20%, a little over 20%. This year, it will probably average around 60%-65%.', 'call'],
  ['Willie Walsh, CEO', 'Right now, we\'re not changing the financial year \'28 growth guidance of mid-teens. But clearly, we\'ll keep that under review.', 'call'],
  ['Willie Walsh, CEO', 'We think load factors in the third quarter, and remember, it is seasonally stronger, will be flat [year-on-year] based on our current position and forward bookings.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldSeg = [18.545, 23.589, 24.129];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['ASK growth (%)', [5, 12, 14], AS.businessLines.askGrowth],
    ['Revenue per ASK growth (%)', [13, -1, 0], AS.businessLines.revPerAskGrowth],
    ['Fuel cost per ASK (INR)', [2.12, 1.70, 1.62], AS.costBuild.fuelPerAsk],
    ['Non-fuel cost per ASK growth (%)', [8, 4, 2], AS.costBuild.nonFuelGrowth],
    ['EBITDA before forex margin (%)', oldSeg, AS.segments[0].marginPct],
  ],
};

const sp = V.sotp.parts, ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'INDIGO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Fares did their job; fuel, costs and the rupee did not. Estimates cut, target to ₹' + n0(V.tp) + ', HOLD',
  verdict: `Revenue in line, a clear miss on profit: a ₹${n0(-act.pat)} cr loss against our near-breakeven path. We cut FY28E EBITDA by ${Math.abs(Math.round((F.ebitda[1] / old.ebitda[1] - 1) * 100))}% on a slower fall in fuel and higher non-fuel costs, and the target by ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+25.9% YoY) on 1% less capacity: yield +34%, PRASK +31% (guided >25%), load factor 80.3% (−2.2 pts). In line with our path (+0.7%).`,
    `Costs missed: fuel ₹2.44 per ASK (+68% YoY; our ₹2.30), CASK ex fuel ex forex +14.6% YoY (rupee −9%, idle capacity). EBITDA before forex ₹${n0(act.exfx)} cr, ${r1(mg(act, 'exfx'))}% margin (our ${r1(mg(est, 'exfx'))}%; Q2FY26 ${r1(mg(q2fy26, 'exfx'))}%).`,
    `A ₹${n0(act.fx)} cr forex loss (rupee ₹94.66 to ₹95.85/US$) took PAT to a ₹${n0(-act.pat)} cr loss (Q2FY26: ₹${n0(-q2fy26.pat)} cr loss; our path: ₹${n0(Math.abs(est.pat))} cr loss). Ex forex the loss was ₹724 cr, against a ₹104 cr profit a year ago.`,
    'Guidance: Q3 capacity +early single digits, PRASK >25%, flat load factor; FY27 capacity early single digits and CASK ex fuel ex forex up high single to early double digits; FY28 mid-teens capacity kept "under review". Widebody damp lease ends 1-Nov.',
  ],
  results, ops, quotes,
  view: [
    'Pricing has worked better than we assumed: revenue per ASK rose 27% YoY and management expects more than 25% again in Q3 on a base hit by the December 2025 disruption. The industry cut seats ~5% and demand held. We raise FY27E revenue per ASK growth to 21% (was 13%) but trim capacity growth to 2.5% (was 5%): H1 was +1%, Q3 is guided at early single digits and the widebody damp lease ends. FY27E revenue rises ~5%.',
    `Costs are the problem, and they look stickier than we thought. Jet fuel crack spreads are running at 60-65% against ~20% historically (CEO), and crude is at US$110-115. We raise fuel per ASK to ₹${AS.costBuild.fuelPerAsk[0]} / ${AS.costBuild.fuelPerAsk[1]} / ${AS.costBuild.fuelPerAsk[2]} for FY27-29E (was ₹2.12 / 1.70 / 1.62) and non-fuel cost per ASK growth to ${AS.costBuild.nonFuelGrowth[0]}% / ${AS.costBuild.nonFuelGrowth[1]}% (H1 ~13% on the company measure; guided mid-single digits ex rupee from FY28). FY28E fares give back 3% (was 1%) as fuel eases. EBITDA before forex margin falls to ${r1(AS.segments[0].marginPct[0])}% / ${r1(AS.segments[0].marginPct[1])}% / ${r1(AS.segments[0].marginPct[2])}% (was 18.5% / 23.6% / 24.1%).`,
    `Below EBITDA: FY27E forex loss raised to ₹${n0(AS.unallocated[0])} cr (₹1,416 cr in H1), depreciation rate 11.9% of gross block (H1 annualises to ~₹12,100 cr), finance cost ₹${n0(AS.interest[0])} cr, other income ₹${n0(AS.otherIncome[0])} cr. FY27E PAT ₹${n0(F.pat[0])} cr needs an H2 profit of about ₹${n0(F.pat[0] + 238 + 1879)} cr: Q3 is the strong quarter, and the base is weak. FY28E PAT falls ${Math.abs(Math.round((F.pat[1] / old.pat[1] - 1) * 100))}%, mostly from fuel and higher depreciation.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA before forex (primary)', `${sp[0].mult}x Sep-28E EBITDA before forex ₹${n0(sp[0].metric)} cr, less net debt incl. leases ₹${n0(-sp[1].metric)} cr`, Math.round(V.tp)],
      ['EV/EBITDA reported (cross-check)', `${ev.mult}x Sep-28E reported EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Discount rate ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (8x Sep-28E EBITDA before forex, after aircraft rentals, with lease liabilities in net debt; derived at initiation from the stock's own forward EV/EBITDA since 2023): one month on, only the earnings change. Sep-28E EBITDA before forex falls 6% to ₹${n0(sp[0].metric)} cr. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose ~7% in the week to 30-Oct (₹4,549 on 23-Oct); post-results broker targets we found run from ₹5,050 (UBS, Neutral) to ₹6,200 (Nomura, Buy), with Jefferies at ₹5,650 (Buy): we are below all three because we assume fuel eases more slowly.`,
    scen: [['Bear', SC.bear.tp, '6.5x; fuel stays high, fares cannot cover it, margin ~3 pts lower'], ['Base', V.tp, '8x Sep-28E EBITDA before forex'], ['Bull', SC.bull.tp, '10x; fuel normalises within a year while fares hold, margin +1.5 pts']],
  },
  risks: [
    'Jet fuel and crack spreads: each ₹0.10 per ASK on FY28E is about ₹2,000 cr of EBITDA (~₹400 a share at 8x).',
    'Rupee: dollar lease liabilities revalue (₹800-900 cr per rupee), and most non-fuel costs are dollar-linked.',
    'Fares: a government price-stabilisation mechanism or capacity additions by Air India and Akasa could cap the yield gains.',
    'Upside risk: a fall in crack spreads to historical levels with fares holding would lift margins sharply (bull case).',
    'Capacity: Airbus and P&W delays, and the FY28 mid-teens growth plan being "under review".',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, presentation and earnings call, results-day news and broker reactions, and the 30-Oct closing price (Screener.in weekly series). Page gaps: the stock-data box, the ops table headers ("QoQ CC / YoY CC", "Industry vertical", "Geography") and the key-financials footnote are fixed by the page template; for IndiGo read the ops tables as unit metrics and cost lines, QoQ and YoY % change.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDIGO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est exfx ${Math.round(est.exfx)} vs act ${act.exfx}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
