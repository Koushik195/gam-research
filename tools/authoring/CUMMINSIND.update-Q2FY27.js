// CUMMINSIND Q2FY27 results update (dated 17-Nov-2026, the trading day after the 16-Nov-2026 earnings call;
// the board approved the results on 4-Nov-2026 and the call was held after Diwali).
// Writes data/raw/CUMMINSIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios are read from data/models/CUMMINSIND.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js CUMMINSIND && node tools/authoring/CUMMINSIND.update-Q2FY27.js && node src/model.js CUMMINSIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CUMMINSIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUMMINSIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-17';
if (M.meta.asOf !== DATE) throw new Error(`CUMMINSIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 17-Nov-2026).
const SRC = {
  call: { t: 'Cummins India Q2FY27 earnings call, 16-Nov-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9790470d-eb12-4f57-bcc0-5353cfd4847b.pdf' },
  pr: { t: 'Cummins India Q2FY27 results (board meeting 4-Nov-2026), as reported by IANS/Investment Guru India, 5-Nov-2026', url: 'https://investmentguruindia.com/newsdetail/cummins-india-q2-result-net-profit-falls-27-pc-to-rs-467-crore604580' },
  pl: { t: 'PL Capital, Q2FY27 result update, 5-Nov-2026 (BUY, TP ₹5,334 from ₹5,414; FY27E EPS cut 15%)', url: 'https://www.plindia.com/pl-research/cummins-india-kkc-in-q2fy27-result-update-muted-q2-pricing-benefits-yet-to-flow-through-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, other income includes JV/associate share) and daily closes', url: 'https://www.screener.in/company/CUMMINSIND/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (assumptions of 30-Sep-2026): FY27E revenue +15.8% applied
// to Q2FY26 (₹3,170 cr); EBITDA margin 20.0%, the step from Q1's 18.0% towards the ~21.6% H2 implied by the 20.3%
// FY27E margin (FY27E EBITDA ₹2,855 cr less Q1 ₹616 cr, spread over the remaining ₹10,636 cr of revenue);
// other income ₹200 cr (a quarter of FY27E ~₹790 cr), interest ₹4 cr, depreciation ₹54 cr, tax 24%.
const est = { rev: 3170 * 1.158 };
est.ebitda = est.rev * 0.20; est.pbt = est.ebitda + 200 - 4 - 54; est.pat = est.pbt * 0.76; est.eps = est.pat / sh;
const act = { rev: 3301, ebitda: 506, oi: 192, pbt: 641, pat: 507, eps: 18.30 };
const q1 = { rev: 3426, ebitda: 616, oi: 227, pbt: 787, pat: 609, eps: 21.98 };
const yq = { rev: 3170, ebitda: 695, oi: 181, pbt: 824, pat: 622, eps: 22.45 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 200, c: null, y: yq.oi, q: q1.oi, f: 'n0', note: 'Incl. JV/associate share' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated (Screener basis). GAM est. = the quarterly path implied by the initiation: Q2FY26 revenue x 1.158 (FY27E growth), EBITDA margin 20.0% (Q1 18.0% rising to ~21.6% in H2), other income ₹200 cr, tax 24%. No pre-results consensus figure was found in public sources. Standalone: revenue ₹3,247 cr (+4%), PBT ₹601 cr (−28.4%), PAT ₹467 cr (−27%).',
  src: [SRC.scr, SRC.pr],
};

const ops = {
  // Rendered under the page's fixed headers: first column = business line, then QoQ and YoY growth in rupees.
  verticals: [['Power Generation, domestic (₹1,308 cr)', -8, -2], ['Distribution (₹900 cr)', 2, 13], ['Industrial, domestic (₹406 cr)', -11, 5]],
  geos: [['Domestic sales (₹2,692 cr)', -6, 5], ['Exports (₹555 cr)', 6, 2], ['High-horsepower exports (₹268 cr)', -10, -4], ['Low-horsepower exports (₹226 cr)', 25, 3]],
  kpis: [
    ['Business-line growth', 'QoQ / YoY, ₹', '', 'The two tables above show ₹ growth QoQ and YoY (not constant currency); standalone, from the Q2 call'],
    ['EBITDA margin, consolidated (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(yq)).toFixed(1)}%; −${Math.round((mg(yq) - mg(act)) * 100)} bp YoY`],
    ['Gross margin change', '~(400) bp', '(350) bp YoY', 'Analyst on the call; management: "most of it is inflationary pressures"'],
    ['Data centres, % of Power Generation', '30-40', '40', 'MD: range varies by quarter; pipeline "robust"'],
    ['Power Gen mix (₹ cr)', 'LHP 98, MR 236, HD 142', '', 'Remainder (~₹830 cr) is data centres incl. HHP'],
    ['Industrial mix (₹ cr)', 'Constr. 131, rail 117', 'Constr. 148, rail 145', 'Compressor 54, mining 49, marine 27; rail soft on coach-factory inventory'],
    ['Export mix (%)', 'Europe 29, LatAm 28', '', 'Asia-Pacific 22, Middle East 15'],
    ['Standalone PBT (₹ cr)', '601', '721', '−28.4% YoY, −16.6% QoQ'],
    ['One-offs', 'Cross-charge true-up', '', 'Cummins group management cross-charges, in other expenses; not quantified'],
  ],
  src: [SRC.call, SRC.scr],
};

const quotes = [
  ['Gbile Adewunmi, Managing Director', 'Demand continues to be robust in all the segments across our key end markets, and we have sustained order execution supporting year-over-year revenue growth.', 'call'],
  ['Gbile Adewunmi, Managing Director', 'For this particular quarter, most of the deterioration was on inflationary commodity costs.', 'call'],
  ['Gbile Adewunmi, Managing Director', 'Any price changes that we will make, they will take some lag for us to start realizing those prices.', 'call'],
  ['Gbile Adewunmi, Managing Director', 'I can\'t provide any forward-looking statements in terms of where margins will go, but what I want to assure you is the team is working very hard to continue to improve our margins.', 'call'],
  ['Soma Ghosh, CFO', 'We have had one major one-off on the corporate cost allocations, the management cross charges that come ... there has been a true-up there.', 'call'],
  ['Gbile Adewunmi, Managing Director', 'The data center boom hasn\'t slowed down meaningfully, so we\'re happy where the pipeline is.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Revenue growth (%)', [15.8, 15.0, 13.6], A0.revenueGrowth.map(r1)],
    ['Power Gen growth (%)', [22, 16, 14], [12.2, 15.0, 14.0]],
    ['EBITDA margin (%)', [20.3, 21.2, 21.4], A0.ebitdaMargin],
  ],
};
const PM = A0.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const epsChg =ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CUMMINSIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin falls to 15%: inflation outruns pricing and Power Generation slips. EPS cut 11-14%, SELL retained',
  verdict: `A clear miss: EBITDA 31% and PAT 24% below our path on a 15.3% margin. We cut FY27-29E EPS by ${-epsChg[2]}-${-epsChg[0]}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock still implies ${Math.round(-V.upside)}% downside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+4% YoY, −4% QoQ), 10% below our ₹${n0(est.rev)} cr: domestic Power Generation fell 2% YoY (₹1,308 cr) against a +49% base (data-centre deliveries are lumpy); Distribution +13% and Industrial +5% held up; exports +2%.`,
    `EBITDA margin 15.3% (our 20.0%; Q2FY26 21.9%; Q1 18.0%): gross margin down ~400 bp on steel, copper and pig-iron inflation, plus a one-off true-up of Cummins group cross-charges. PAT ₹${n0(act.pat)} cr (−18% YoY) vs our ₹${n0(est.pat)} cr.`,
    'Management (new MD from 1-Nov) calls demand "robust" in all segments and the data-centre pipeline intact, but would not say margins have bottomed: pricing lags because the backlog executes at contracted prices, and suppliers are passing on costs while adding capacity.',
    `What changed: we now model a slower margin recovery (FY27E 17.6%, FY28E 19.3%, was 20.3% / 21.2%) and FY27E revenue +10.5% (was +15.8%). The 25.5x Sep-28E P/E is unchanged; the stock fell 14% on 5-Nov but trades at ~${Math.round(M.price.last / pe.metric)}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation SELL rested on two points: the market priced data-centre growth and a return to 21-22% margins as permanent, and commodity inflation would not be fully recovered. Q2 confirmed both faster than we expected: the margin fell another 270 bp QoQ to 15.3%, the lowest in at least three years, and domestic Power Generation shrank 2% YoY against a +49% base.',
    'Margins are the debate. Management took one price increase at the start of Q2 and refuses to quantify more; on the call analysts pointed out that engine prices rose only single digits while alternator makers pushed through more, and asked whether the 10-15% pricing premium is being competed away under CPCB IV+. We assume H2FY27 18.5% (pricing catches up, cross-charge true-up does not recur), FY28E 19.3% and FY29E 19.8%: still below the 20-21% of FY24-26.',
    'Revenue: H1FY27 grew 10.7%. We cut FY27E growth to 10.5% (Power Generation +12%, Distribution +14%, Industrial +8%, exports +3%) and keep FY28-29E at ~14% as data-centre orders (30-40% of Power Generation) and the distribution annuity continue. Broker targets after the results (₹4,500-5,450; PL uses 43x Sep-28E) still capitalise peak-cycle margins; we stay at 25.5x.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25.5x P/E on Sep-28E EPS, derived at initiation from Cummins India's own forward-P/E history and the capital-goods de-rating); seven weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 17-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 14% on 5-Nov (₹4,726 to ₹4,059) and has traded at ₹4,000-4,400 since. The bull-case multiple moves to ${PM.bull}x (from 38x) as the house derivation (CUMMINSIND.val.js) is re-run on the 17-Nov price history; base and bear multiples are unchanged.`,
    scen: [['Bear', SC.bear.tp, `${PM.bear}x: data-centre pause extends, margin stuck at 16-18%`], ['Base', V.tp, `${PM.base}x Sep-28E`], ['Bull', SC.bull.tp, `${PM.bull}x: pricing restores 21%+ margin, PG growth 20%+`]],
  },
  risks: [
    'Upside risk to a SELL: a large data-centre order or delivery quarter, or a quick margin rebound as price increases flow through the backlog.',
    'The market keeps paying 40-50x two-year-forward EPS for India data-centre exposure (the street\'s targets sit 11-34% above the price).',
    'Commodities ease (steel, copper, pig iron), restoring gross margin faster than we assume.',
    'Parent decisions: localising QSK60/95 capacity, export allocations (related-party sales headroom ₹2,591 cr) and royalty or cross-charge changes.',
    'Downside: CPCB IV+ competition (Kirloskar Oil Engines, Mahindra Powerol, others) caps pricing; exports weak on West Asia.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 17-Nov-2026: the 4-Nov-2026 results, results-day news and broker notes, the 16-Nov-2026 earnings call, and the 17-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CUMMINSIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg}`);
