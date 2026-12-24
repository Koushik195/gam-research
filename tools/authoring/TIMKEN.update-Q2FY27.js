// Timken India Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and earnings call).
// Writes data/raw/TIMKEN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/TIMKEN.json; old estimates from history.json (initiation); the implied Q2 estimate from the frozen
// initiation model (public/frozen/TIMKEN.json). Usage: node src/model.js TIMKEN && node tools/authoring/TIMKEN.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TIMKEN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TIMKEN.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TIMKEN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`TIMKEN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 2-Nov-2026 close). Results-day news and a pre-results consensus could not be collected
// (web search unavailable to this run); the call was held on 30-Oct-2026 (transcript filed with BSE/NSE on 3-Nov-2026).
const SRC = {
  call: { t: 'Timken India Q2FY27 earnings call, 30-Oct-2026 (hosted by Avendus Spark; recording on timken.com, transcript later filed with BSE/NSE)', url: 'https://www.timken.com/wp-content/uploads/2026/10/Investor-Call_30-October-2026.mp3' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excludes other income)', url: 'https://www.screener.in/company/TIMKEN/consolidated/' },
  px: { t: 'Screener.in daily price series (closes 30-Oct-2026 ₹2,852.00 and 2-Nov-2026 ₹3,016.70)', url: 'https://www.screener.in/company/TIMKEN/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E spread over the remaining nine months. FY27E revenue ₹3,894 cr less
// Q1 actual ₹943 cr = ₹2,951 cr for Q2-Q4, +11.1% on Q2-Q4 FY26 (₹2,656 cr); Q2 = Q2FY26 ₹786 cr x 1.111. EBITDA margin =
// the remaining-year margin, (₹740 cr - Q1 ₹178 cr) / ₹2,951 cr = 19.0%. Depreciation and other income = (FY27E less Q1) / 3;
// finance cost ₹1 cr; tax 25.2%.
const q1 = { rev: 943, ebitda: 178, oi: 11, dep: 31, pbt: 156, pat: 120, eps: 15.91 };
const q2fy26 = { rev: 786, ebitda: 143, oi: 11, dep: 27, pbt: 126, pat: 94, eps: 12.44 };
const act = { rev: 986, ebitda: 184, oi: 9, dep: 29, pbt: 163, pat: 121, eps: 16.07 };
const rest = OF.sales[0] - q1.rev, restLy = 786 + 780 + 1090;
const est = { rev: q2fy26.rev * rest / restLy };
est.ebitda = est.rev * (OF.ebitda[0] - q1.ebitda) / rest;
est.dep = (OF.dep[0] - q1.dep) / 3; est.oi = (OF.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda - est.dep + est.oi - 1; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0', note: 'Q2 includes a ₹1.3 cr reclassification to other expenses (CFO)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual (₹${n0(rest)} cr for Q2-Q4) is +${r1((rest / restLy - 1) * 100)}% on Q2-Q4 FY26, applied to Q2FY26; EBITDA margin ${r1((OF.ebitda[0] - q1.ebitda) / rest * 100)}% for the rest of the year; depreciation and other income = (FY27E - Q1) / 3; tax 25.2%. Consolidated (Timken India + Timken GGB). No pre-results consensus collected. Standalone: revenue ₹969.3 cr (+25.4%), PBT ₹156 cr, PAT ₹116 cr (+29.7%), EBITDA margin ~19.2% (call).`,
  src: [SRC.scr, SRC.call],
};

// End-markets (standalone, ₹ cr, stated on the calls): Q2FY27, Q1FY27, Q2FY26.
const em = { rail: [156.7, 200, 178.2], mobile: [204, 184, 153.2], distribution: [148.8, 154, 135.9], process: [190.9, 186, 141.5], exports: [262.7, 200, 161.2] };
const dom = [0, 1, 2].map(i => em.rail[i] + em.mobile[i] + em.distribution[i] + em.process[i]);
const sa = [969.3, 1898.4 - 969.3, 969.3 / 1.254];
const row = (k, v) => [`${k} (₹${v[0].toFixed(1)} cr)`, g(v[0], v[1]), g(v[0], v[2])];
const ops = {
  verticals: [row('Rail', em.rail), row('Mobile & others', em.mobile), row('Distribution', em.distribution), row('Process industries', em.process), row('Exports (to Timken group)', em.exports)],
  geos: [row('Domestic (four end-markets)', dom), row('Exports', em.exports), row('Standalone revenue', sa), [`Consolidated revenue (₹${act.rev} cr)`, g(act.rev, q1.rev), g(act.rev, q2fy26.rev)]],
  kpis: [
    ['Growth tables above', 'Reported ₹', '', 'End-markets: QoQ and YoY growth in reported rupees (no constant-currency measure for Timken); standalone, as stated on the call'],
    ['Bharuch utilisation (%)', '~60', '<70', 'SRB lines 70% (the target set in Q1); CRB lines below 60%; heavily export (intercompany) for now'],
    ['Bharuch revenue (₹ cr)', '~75', '~50', 'Management expects Q3 to be "much better"; overall plant 70-75% by year-end'],
    ['Raw material / revenue', '+130 bp QoQ', '', 'Half unfavourable mix (low rail), half cost-price lag (carbides, steel, gas): CFO'],
    ['EBITDA margin, consolidated (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'Standalone ~19.2% (CMD); standalone PBT margin 16.1% (15.6% in Q2FY26)'],
    ['Export share of standalone revenue (%)', '27', '22', 'Exports +63% YoY, +31% QoQ on US tapered-bearing demand'],
    ['H1FY27 consolidated', '₹1,929 cr', '', 'PAT ₹240 cr; standalone revenue ₹1,898 cr (+20%)'],
    ['Jamshedpur rail line (₹120 cr)', 'Trials Nov-Dec', '', 'PPAP and qualification follow; rail tender committee expected within 2-3 weeks; interim wagon orders placed'],
    ['GGB amalgamation', 'In progress', '', 'Regulatory (NCLT) process on; GGB plain-bearing line at Bharuch not yet capitalised'],
  ],
  src: [SRC.call, SRC.scr],
};

const quotes = [
  ['Sanjay Koul, Chairman & MD', 'The cost is going up and will still go up and nobody can absorb it. Industry -- bearing industry cannot absorb it. They might absorb it for a quarter or so, but overall, they have to pass it on.'],
  ['Sujit Kumar Pattanaik, CFO', 'Probably I would say 50% is because of unfavorable mix and 50% is because of input cost difference between price and cost timing difference.'],
  ['Sanjay Koul, Chairman & MD', 'Rail was low in the quarter. That is the unfavorable mix because the global -- the rail tender was delayed.'],
  ['Sujit Kumar Pattanaik, CFO', 'SRB lines, we have already reached 70% for the quarter, what we promised in the last quarter. CRB lines are still below 60%.'],
  ['Sanjay Koul, Chairman & MD', 'The momentum is going to be pretty healthy in quarters to come for sure.'],
  ['Sujit Kumar Pattanaik, CFO', 'The seasonality for the last quarter of the calendar year is always a little bit of softening because of the export and the year end of December.'],
  ['Sanjay Koul, Chairman & MD', 'Domestic demand would be the king maker. But overall, bad days of exports, I think, are slowly getting over.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = AS.businessLines, yrs = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const grow = k => [1, 2, 3].map(i => r1((BL[yrs[i]][k] / BL[yrs[i - 1]][k] - 1) * 100));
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
    ['Rail growth (%)', [6, 10, 9], grow('rail')],
    ['Mobile & others growth (%)', [12, 9, 8], grow('mobile')],
    ['Distribution growth (%)', [9, 10, 10], grow('distribution')],
    ['Process growth (%)', [18, 14, 12], grow('process')],
    ['Exports growth (%)', [15, 12, 10], grow('exports')],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'TIMKEN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Exports and process carry a 25% quarter; rail and costs dent the margin. Estimates up ~4%, BUY retained',
  verdict: `A clear beat on revenue and profit, a small miss on margin. We raise FY27-29E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+25.4% YoY, +4.5% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Exports (+63% YoY, 27% of standalone revenue), process (+35%, wind gearboxes and Bharuch SRB/CRB) and mobile (+33%, trucks, tractors, off-highway) did the work; rail fell 12% as the Railways tender slipped.`,
    `EBITDA margin ${r1(mg(act))}% (our ${r1(mg(est)).toFixed(1)}%, Q1 ${r1(mg(q1)).toFixed(1)}%): raw material up 130 bp of revenue QoQ, half mix (low rail) and half a lag in passing on carbide, steel and gas costs. PAT ₹${act.pat} cr (+29% YoY) was ${r1((act.pat / est.pat - 1) * 100)}% above our path on volume.`,
    'Bharuch reached ~60% utilisation (SRB 70%, CRB <60%) and ~₹75 cr of revenue in the quarter (~₹50 cr in Q1), mostly exported to the group; the Jamshedpur rail line starts trials in Nov-Dec 2026.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% (exports +36%, process +23%, rail flat), margins 10-20 bp lower on cost inflation. The 47.5x Sep-28E P/E is unchanged; the stock rose 5.8% on 2-Nov.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that capacity (Bharuch SRB/CRB, then the Jamshedpur rail line) and the Timken group\'s sourcing shift to India would carry low-teens growth while margins recover from FY26\'s 18.2%. Q2 delivered the growth, faster and more export-heavy than we had assumed: exports are running at ~₹1,050 cr a year (FY26: ₹707 cr), and management sees the momentum continuing, with North American rail as the next leg. The weak spot is rail at home, where the order tender was delayed; interim wagon orders are being placed and the tender committee was expected within weeks.',
    'Margin is where we are more cautious. Costs are rising across carbides, steel, gas and labour, and autos pass on price increases with a delay. Q2 consolidated EBITDA margin was 18.7%, below our 19.0% path despite 25% growth. We now model 18.8% for FY27E (was 19.0%), 19.4% for FY28E (19.6%) and 19.7% for FY29E (19.8%), still assuming that the mix shifts towards industrial SRB/CRB as Bharuch fills, which management says is accretive.',
    `Revenue: H1 consolidated ₹1,929 cr (+20%). For H2 we assume +14% YoY (Q3 is seasonally soft for exports, per the CFO): FY27E ₹${n0(F.sales[0])} cr (+${r1(AS.revenueGrowth[0])}%), FY28E ₹${n0(F.sales[1])} cr (+${r1(AS.revenueGrowth[1])}%) as the rail line qualifies, FY29E ₹${n0(F.sales[2])} cr. Higher revenue outweighs the lower margin: EPS rises ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (47.5x P/E on Sep-28E EPS, derived at initiation from the street's FY28E multiples and Timken's own forward-P/E history) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell from ₹3,136 at initiation to ₹2,852 on 30-Oct, then rose 5.8% after the results.`,
    scen: [['Bear', SC.bear.tp, '39x: truck/tractor cycle turns, rail orders stay slow, export surge fades, steel not passed on'], ['Base', V.tp, '47.5x Sep-28E'], ['Bull', SC.bull.tp, '53.5x: Bharuch fills fast, rail line wins export orders, margin towards 21%']],
  },
  risks: [
    'Exports (27% of revenue) depend on the Timken group\'s sourcing and US tariffs; Q3 is seasonally soft and the surge may prove temporary.',
    'Input costs (carbides, steel, gas, labour) rise faster than price increases, especially with auto OEMs.',
    'Rail: the Railways tender slips further, or the Jamshedpur line qualifies later than Q4FY27.',
    'Bharuch CRB utilisation stays below 60%, delaying the margin benefit; heavy truck and tractor cycle.',
    'Related-party terms: royalty to The Timken Company (~2.5% of revenue) and intercompany export pricing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the Q2FY27 results and the 30-Oct-2026 earnings call (as held; the transcript was filed later), Screener.in quarterly figures and the 2-Nov closing price. No results-day news or pre-results consensus was collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TIMKEN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}`);
