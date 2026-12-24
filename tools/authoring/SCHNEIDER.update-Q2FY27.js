// Schneider Electric Infrastructure Q2FY27 results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 board
// meeting that approved the results (investor presentation filed and earnings call held on 6-Nov-2026, before the close of
// the update day's reporting). Writes data/raw/SCHNEIDER/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/SCHNEIDER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SCHNEIDER && node tools/authoring/SCHNEIDER.update-Q2FY27.js && node src/model.js SCHNEIDER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SCHNEIDER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SCHNEIDER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`SCHNEIDER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pctChg = (a, b) => Math.round((a / b - 1) * 100);

// Sources (all public by the 6-Nov-2026 close). No pre-results consensus was found.
const SRC = {
  ppt: { t: 'Schneider Electric Infrastructure Q2FY27 investor presentation, 6-Nov-2026 (filed with NSE/BSE; results approved by the board on 5-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8d0bdfd8-0436-49c9-ade3-acc131cad09f.pdf' },
  call: { t: 'Schneider Electric Infrastructure Q2 & H1 FY27 earnings call, 6-Nov-2026 (webcast; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ad4183c9-78cf-4fcb-95a6-222a86fec1a2.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit excl. other income) and daily price (6-Nov-2026 close)', url: 'https://www.screener.in/company/SCHNEIDER/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1FY27 actuals (revenue Rs3,354 - 651 cr; EBITDA Rs352 - 34 cr,
// i.e. ~11.8% for Q2-Q4, the "~12% for Q2-Q4" stated in assumptions._marginWhy), split on FY26's Q2 share of Q2-Q4 revenue
// (Rs650 cr of Rs2,269 cr = 28.6%). PAT adds a quarter of FY27E other income (Rs4.5 cr), less a quarter of finance cost
// (Rs14.5 cr) and of the remaining FY27E depreciation (Rs9.5 cr), taxed at 26.5%.
const q2w = 650 / (650 + 1029 + 590);
const est = { rev: (init.estimates.sales[0] - 651) * q2w };
est.ebitda = est.rev * (init.estimates.ebitda[0] - 34) / (init.estimates.sales[0] - 651);
est.pat = (est.ebitda + 4.5 - 14.5 - 9.5) * (1 - 0.265); est.eps = est.pat / sh;
const act = { rev: 779, ebitda: 60, pat: 30, eps: 1.24, orders: 1265, backlog: 2701, gm: 35.3 };
const yo = { rev: 650, ebitda: 84, pat: 52, eps: 2.19, orders: 1265 / 1.509, backlog: 2701 / 1.496, gm: 39.7 };
const qo = { rev: 651, ebitda: 34, pat: 12, eps: 0.52, orders: 915, backlog: 2100, gm: 36.4 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Orders (₹ cr)', a: act.orders, e: null, c: null, y: yo.orders, q: qo.orders, f: 'n0' },
    { k: 'Order backlog (₹ cr)', a: act.backlog, e: null, c: null, y: yo.backlog, q: qo.backlog, f: 'n0', note: 'Q1FY27 backlog ~₹2,100 cr (Q1 call)' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: qo.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: yo.gm, q: qo.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: qo.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(qo), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: qo.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: qo.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, on FY26's Q2 share of Q2-Q4 revenue (${r1(q2w * 100)}%), at the ~${r1(mg(est))}% EBITDA margin the initiation assumed for Q2-Q4. EBITDA excludes other income (company's "EBITDA" incl. other income: ₹65 cr, 8.4%). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Orders', r1((act.orders / qo.orders - 1) * 100), 50.9], ['Revenue', r1((act.rev / qo.rev - 1) * 100), 19.8], ['Order backlog', r1((act.backlog / qo.backlog - 1) * 100), 49.6], ['H1FY27 orders (₹2,180 cr)', null, 24.7], ['H1FY27 revenue (₹1,430 cr)', null, 12.5]],
  geos: [['Material cost (65.3% of sales)', null, 28.3], ['Gross margin (₹275 cr)', null, 6.6], ['Employee cost', null, 25.2], ['Other expenses', null, 22.4], ['Depreciation', null, 30.7], ['Finance cost', null, 36.7], ['PAT', null, -43.3]],
  kpis: [
    ['Orders (₹ cr)', n0(act.orders), n0(qo.orders), 'Highest ever; emerging sectors (data centres, semiconductors, renewables) contributed; "not really" a large one-off order'],
    ['Order backlog (₹ cr)', n0(act.backlog), '~2,100', '+49.6% YoY; ~0.9x TTM revenue; 20-25% generally executes beyond one year'],
    ['Gross margin (%)', '35.3', '36.4', '39.7% in Q2FY26: copper, transformer oil and steel up double digits; rupee weaker'],
    ['EBIT margin, company basis (%)', '7.2', '~4', 'H1FY27 6.2%; "improving sequentially from Q1"'],
    ['Projects with price-variation clauses', '20-25%', '20-25%', 'Projects ~60-65% of revenue; PSU tenders mostly firm-price'],
    ['Exports (% of revenue)', '12-13%', '~12%', 'Mix expected to stay similar as both markets grow'],
    ['KMVC capex approved (₹ cr)', '211', '-', 'Phase II: vacuum interrupters 2.5 lakh to 3.75 lakh units a year; capitalisation started'],
    ['Finance cost (₹ cr)', '15', '15', 'No new borrowing; group ICD rate ~6.1% to ~6.7%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Omkar Prasad, CFO', 'We see that this is not coming down, unfortunately. The backlog we had started in this year had a good solid impact. Then again, we move on, the impact again keep increasing. It\'s not reducing.', 'call'],
  ['Omkar Prasad, CFO', 'If you look at our projects, overall business is almost 60%-65% ... Out of that, we are close to, I will say, 20%-25% we are able to protect.', 'call'],
  ['Omkar Prasad, CFO', 'Overall, the profit we close, PAT, we close at INR30 crore compared to INR52 crores. Largely, the 43% drop you see, one obviously is coming from material cost ... we expect that in H2 we will be able to leverage it through the operations and revenue for sure.', 'call'],
  ['Udai Singh, MD & CEO', 'We are conscious of this fact that RM is going to be slightly volatile in days to come ... We are becoming a bit choosy and perhaps not taking an exposure where we see larger risk.', 'call'],
  ['Udai Singh, MD & CEO', 'We are seeing the demand ... by the time these facilities will come up, there would be demand globally of these elements which we are making in Kolkata.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const O = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const oa = O.assumptions;
const oldDrv = { g: oa.revenueGrowth || [16, 20, 18], m: oa.ebitdaMargin || [10.5, 13, 14], c: oa.capex || [150, 120, 70] };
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
    ['Revenue growth (%)', oldDrv.g, A.revenueGrowth],
    ['EBITDA margin (%)', oldDrv.m, A.ebitdaMargin],
    ['Capex (₹ cr)', oldDrv.c, A.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => pctChg(ne[i], oe[i]);
const out = {
  symbol: 'SCHNEIDER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record orders, revenue back on track, but commodities eat the margin. EPS cut ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}%, ${rating} ${rating === prev.rating ? 'retained' : ''}`.trim(),
  verdict: `Revenue in line, a heavy miss on margin: EBITDA margin ${r1(mg(act))}% against the ~${r1(mg(est))}% our FY27E needed. We cut FY27E/FY28E/FY29E EPS by ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% and the target by ${Math.abs(pctChg(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19.8% YoY, +19.7% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% vs our path, as Q1's customer-delayed deliveries were executed. H1 revenue ₹1,430 cr (+12.5%).`,
    `EBITDA ₹${act.ebitda} cr (−29% YoY), margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(yo))}%, Q1 ${r1(mg(qo))}%; our ${r1(mg(est))}%). Gross margin fell 440 bp YoY to 35.3% on copper, transformer oil and steel; employee and other costs grew 22-25%. PAT ₹${act.pat} cr (−43% YoY) against our ~₹${n0(est.pat)} cr.`,
    `Orders a record ₹${n0(act.orders)} cr (+50.9% YoY) and backlog ₹${n0(act.backlog)} cr (+49.6%): demand is not the problem. The board added ₹211 cr of Kolkata capex (vacuum interrupters to 3.75 lakh units a year).`,
    `What changed: management says the commodity hit on the backlog "keeps increasing", and only 20-25% of project orders are protected. We cut EBITDA margin by 200 / 150 / 100 bp for FY27-29E and raise FY28E revenue growth to 21%; the 83.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that revenue would catch up with a fast-growing order book (true in Q2: +20% revenue, backlog +50%) and that margins would recover from Q1\'s 5.2% to ~12% for the rest of FY27 as legacy fixed-price orders ran off and price increases flowed through. The second half of that did not happen: Q2 recovered only to 7.7%, and the CFO said the commodity impact on the backlog "keeps increasing".',
    `Margin: costs reprice into new tenders with a 3-6 month lag, and PSU tenders are mostly firm-price, so the ~₹2,700 cr backlog carries some cost inflation into H2. We now model H2FY27 EBITDA margin ~9.6% and FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), FY28E ${r1(F.ebitda[1] / F.sales[1] * 100)}% and FY29E ${r1(F.ebitda[2] / F.sales[2] * 100)}%, still below FY25's 14.5% peak.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+16%, unchanged) needs H2 growth of ~19%, which the backlog supports. We raise FY28E growth to 21% (revenue ₹${n0(F.sales[1])} cr) on the larger backlog; FY29E stays +18%. Capex rises to ₹180 / 170 / 100 cr for the Kolkata phase II.`,
    `Why still ${rating}: EPS falls ${Math.abs(ch(1))}% in FY28E but the stock fell 6.4% on results day and ~12% since initiation; at ₹${n0(M.price.last)} it trades on ${Math.round(M.price.last / ne[1])}x FY28E EPS, close to our 83.5x target multiple, which already assumes a margin recovery.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (83.5x P/E on Sep-28E EPS, set at initiation from the stock's own forward-P/E history and the electrical-equipment peers) and roll nothing forward: five weeks on, only the earnings change. The quarter dents near-term margins but not the order evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 6.4% on 6-Nov from ₹1,135.80 on 5-Nov. The DCF (₹${n0(dcf.value)}) remains far below the price, as at initiation: the market prices growth well beyond our 15-year path.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.blend.methods[0].multiple.bear}x: firm-price PSU orders keep margins near 8-10%; revenue lags orders`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${A.valuation.blend.methods[0].multiple.bull}x: commodities ease, price increases stick, margin above 14% by FY29`]],
  },
  risks: [
    'Commodities: copper, aluminium, steel and transformer-oil prices keep rising against a firm-price backlog (only 20-25% of projects protected).',
    'Upside risk: metal prices fall or price increases stick faster, returning margins to 12-14% sooner than we model.',
    'Execution: revenue lags orders again (customer site readiness, as in Q1); 20-25% of the backlog runs beyond a year.',
    'Group terms: royalty, shared-service and management charges (~7% of revenue) and the group ICD rate are set with the parent.',
    'Valuation: at ~90x FY28E EPS, a further margin miss could de-rate the stock sharply (our bear case ₹' + n0(SC.bear.tp) + ').',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the results approved on 5-Nov-2026, the investor presentation and the earnings call of 6-Nov-2026, and the 6-Nov closing price (Screener.in daily series). Quotes are from the call as held on 6-Nov; the transcript was filed later.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SCHNEIDER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
