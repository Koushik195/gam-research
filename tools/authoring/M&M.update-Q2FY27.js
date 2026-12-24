// M&M Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and analyst meet).
// Writes data/raw/M&M/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/M&M.json; old estimates are the initiation's (history.json). The SOTP roll to the 6-Nov closes
// (core multiples and holding discounts unchanged) was written into assumptions.json as the implied multiple of
// standalone Sep-28E EPS; its arithmetic is repeated below for the valuation table.
// Usage: node src/model.js "M&M" && node "tools/authoring/M&M.update-Q2FY27.js" && node src/model.js "M&M"
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'M&M', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'M&M.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`M&M model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const t = AS.taxRate[0] / 100, sep = a => (a[1] + a[2]) / 2;

// Sources (all public by the 6-Nov-2026 close). The analyst meet was held and webcast on 5-Nov-2026; its transcript
// was posted on mahindra.com and filed with NSE on 11-Nov-2026: quotes are cited to the meet itself.
const SRC = {
  pr: { t: 'M&M Q2F27 results press release and factsheet, 5-Nov-2026 (mahindra.com)', url: 'https://www.mahindra.com/print/pdf/node/7998' },
  call: { t: 'M&M Q2F27 analyst meet, 5-Nov-2026 (webcast; transcript later posted on mahindra.com)', url: 'https://www.mahindra.com/sites/default/files/2026-11/M%26M%20Q2F27%20Analyst%20Meet%20-Transcript.pdf' },
  vent: { t: 'Ventura Securities, "M&M Q2 FY27: SUVs power a 25% profit jump", 6-Nov-2026 (core margin ex investment income, 5-Nov prices)', url: 'https://www.venturasecurities.com/news/stocks/fundamental-stock-analysis/mm-q2-fy27-suvs-power-a-25-profit-jump-tractors-and-auto-margins-the-soft-spots/' },
  acp: { t: 'Autocar Professional, results-day report (standalone revenue from operations Rs42,477 cr), 5-Nov-2026', url: 'https://www.autocarpro.in/news/mahindra-mahindra-q2-net-profit-rises-129-percent-to-rs-5102-crore-135748' },
  scr: { t: 'Screener.in standalone quarterly results and daily closes (M&M and listed group companies, 30-Sep and 6-Nov-2026)', url: 'https://www.screener.in/company/M&M/' },
  tl: { t: 'Trendlyne broker reports, 6-Nov-2026 (ICICI Securities Buy Rs3,800; BOB Capital Markets Buy Rs4,387)', url: 'https://trendlyne.com/research-reports/stock/807/M&M/mahindra-mahindra-ltd' },
};

// Standalone, revenue from operations and EBITDA EXCLUDING investment income from group companies (dividends, which
// Screener and the company report inside revenue): our model's basis. Q2FY27 investment income = 44,282 - 42,477 =
// Rs1,805 cr; Q2FY26 = 35,080 - 33,425 = Rs1,655 cr (segment revenue 24,929 + 8,540 less 0.13% elimination); Q1FY27 ~nil.
// GAM Q2 estimate = the path stated at initiation: auto revenue +4% QoQ (ICE capacity 56.5k -> 60k a month from Sep,
// e-SUVs ~19.5k -> 21k), farm revenue = Q2FY26 x 1.03 price with tractors flat YoY (Jul-Aug growth, Sep-Mar ~-2%),
// 0.13% elimination; core EBITDA margin 12.8% (H1 ~12.5% with Q1 at 12.2%); PAT adds investment income at the Q2FY26
// level, Q1 other income (Rs776 cr), less Q1 interest (Rs100 cr) and depreciation (~Rs1,070 cr), tax 24.5%.
const est = { auto: 31033 * 1.04, farm: 8540 * 1.03, trac: 122936, esuv: 21000 };
est.rev = (est.auto + est.farm) * (1 - 0.0013); est.ebitda = est.rev * 0.128; est.pat = (est.ebitda + 1655 + 776 - 100 - 1070) * (1 - t); est.eps = est.pat / sh;
const act = { rev: 42477, ebitda: 6718 - 1805, rep: 6718, pat: 5102, eps: 41.03, auto: 33937, farm: 8594, trac: 116027, esuv: 22864, autoM: 7.7, farmM: 16.8 };
const q1 = { rev: 41959, ebitda: 5150, rep: 5150, pat: 3685, eps: 29.63, auto: 31033, farm: 10947, trac: 158041, esuv: 19540, autoM: 7.1, farmM: 18.5 };
const yo = { rev: 33425, ebitda: 6520 - 1655, rep: 6520, pat: 4521, eps: 36.35, auto: 24929, farm: 8540, trac: 122936, esuv: 12404, autoM: 9.2, farmM: 19.7 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Automotive revenue (₹ cr)', a: act.auto, e: est.auto, c: null, y: yo.auto, q: q1.auto, f: 'n0' },
    { k: 'Farm equipment revenue (₹ cr)', a: act.farm, e: est.farm, c: null, y: yo.farm, q: q1.farm, f: 'n0' },
    { k: 'Core EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Core EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Reported EBITDA incl. investment income (₹ cr)', a: act.rep, e: est.ebitda + 1655, c: null, y: yo.rep, q: q1.rep, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
    { k: 'Tractors (units)', a: act.trac, e: est.trac, c: null, y: yo.trac, q: q1.trac, f: 'n0' },
    { k: 'e-SUVs made for MEAL (units)', a: act.esuv, e: est.esuv, c: null, y: yo.esuv, q: q1.esuv, f: 'n0' },
  ],
  note: 'Standalone (auto + farm). Core = excluding investment income from group companies (Q2FY27 ~₹1,805 cr, Q2FY26 ~₹1,655 cr, Q1 ~nil), which the company reports inside revenue and EBITDA. GAM est. = the path implied by the initiation (auto revenue +4% QoQ, farm +3% YoY on flat tractors, core margin 12.8%). No pre-results consensus found. Q2FY26 EBITDA per Screener (press release restates it at ₹6,467 cr).',
  src: [SRC.pr, SRC.acp, SRC.vent, SRC.scr],
};

// "Operating metrics": the page's two small tables carry fixed headers ("Industry vertical" / "Geography", QoQ / YoY);
// we use them for segments and volumes (growth in %, reported, not constant currency).
const ops = {
  verticals: [['Automotive revenue (standalone)', (act.auto / q1.auto - 1) * 100, (act.auto / yo.auto - 1) * 100], ['Farm revenue (standalone)', (act.farm / q1.farm - 1) * 100, (act.farm / yo.farm - 1) * 100], ['Auto PBIT (standalone)', (2614 / 2212 - 1) * 100, (2614 / 2281 - 1) * 100], ['Farm PBIT (standalone)', (1441 / 2028 - 1) * 100, (1441 / 1684 - 1) * 100], ['Automotive revenue (consolidated)', (37756 / 34387 - 1) * 100, (37756 / 27171 - 1) * 100], ['Services revenue (consolidated)', (11821 / 12899 - 1) * 100, (11821 / 10048 - 1) * 100]],
  geos: [['Vehicles incl. LMM and MEAL', (330896 / 304421 - 1) * 100, (330896 / 261703 - 1) * 100], ['Vehicles made by M&M (ex LMM)', ((330896 - 53103) / (304421 - 42387) - 1) * 100, ((330896 - 53103) / (261703 - 38995) - 1) * 100], ['e-SUVs (MEAL)', (22864 / 19540 - 1) * 100, (22864 / 12404 - 1) * 100], ['Last Mile Mobility', (53103 / 42387 - 1) * 100, (53103 / 38995 - 1) * 100], ['Tractors', (116027 / 158041 - 1) * 100, (116027 / 122936 - 1) * 100]],
  kpis: [
    ['Standalone auto PBIT margin (%)', '7.7', '7.1', '9.1% excluding the e-SUV contract (CMA), −120 bp YoY, +80 bp QoQ'],
    ['Standalone farm PBIT margin (%)', '16.8', '18.5', '−300 bp YoY (Q2FY26 19.7%)'],
    ['SUV revenue market share (%)', '24.3', '–', 'No.1; e-SUV revenue share 30.1%'],
    ['LCV <3.5T market share (%)', '52.3', '–', 'Includes Jeeto sold by LMM'],
    ['Tractor market share (%)', '41.5', '44.9', 'Festive season later than last year'],
    ['Consolidated revenue / PAT (₹ cr)', '57,553 / 4,588', '58,188 / 5,455', 'Both +25% YoY; no stake monetisation this quarter'],
    ['Price increases taken (FY27 to date)', 'Auto ~5%, Farm ~4%', '–', 'Analyst meet, 5-Nov-2026'],
    ['FY27 outlook (management)', 'Tractor industry flattish', '+5%', 'SUVs mid-to-high teens (kept); LCV industry double digit (raised)'],
    ['SUV capacity (k a month)', '69 (61 ICE + 8 EV)', '64.5', '82 by FY27 exit, 92 in FY28; ~73k vehicles despatched in October'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Anish Shah, Group CEO & MD', "This quarter has been a tough one. It has been one where we've seen multiple issues from commodity prices to geopolitical issues to monsoon deficits and various other things.", 'call'],
  ['Anish Shah, Group CEO & MD', 'We have increased prices in Auto by 5%, in Farm by 4%.', 'call'],
  ['Anish Shah, Group CEO & MD', 'And core tractor, we\'ll see some pressure in Q3 ... We may see improvement in Q4 and normalcy in F28.', 'call'],
  ['Rajesh Jejurikar, ED & CEO, Auto and Farm', "It's a full year instead of 5, we're reducing it to flattish.", 'call'],
  ['Rajesh Jejurikar, ED & CEO, Auto and Farm', 'Demand for all our brands at the moment is extremely strong, EV and ICE. Physical stocks of everything at dealers are at very, very low levels.', 'call'],
  ['Amarjyoti Barua, Group CFO', 'Steel is up 17% year-over-year, copper is up 42%, rubber is up 40% ... those challenges are not out yet.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD_TRAC = [547.5, 536.5, 563.3], OLD_VEH = [675 + 88 + 315.9 + 57.4, 723 + 130 + 338 + 67.7, 765 + 155 + 361.7 + 77.9];
const L = Object.fromEntries(AS.businessLines.lines.map(l => [l.key, l.units]));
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
    ['Vehicles made by M&M (000 units)', OLD_VEH, [0, 1, 2].map(i => (L.iceSuv[i] + L.esuv[i] + L.lcv[i] + L.exports[i]) / 1000)],
    ['Tractors (000 units)', OLD_TRAC, L.tractors.map(u => u / 1000)],
    ['Income from group cos (₹ 100 cr)', [21, 22.5, 24], AS.groupIncome.map(v => v / 100)],
  ],
};

// SOTP (base): core 12.5x Sep-28E core EPS + stakes after a 20% discount (listed at 6-Nov closes, unlisted at cost).
const SO = { lOld: 79390, lNew: 81890 };
const core28 = sep(F.eps) - sep(AS.groupIncome) * (1 - t) / sh, coreV = 12.5 * core28;
const pe = V.blend.methods.find(m => m.key === 'pe'), stakesV = pe.value - coreV, ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'M&M', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'SUVs beat, margins and tractors miss; the stock ran 11% on it. FY27E EPS cut 3%, SELL retained',
  verdict: `Revenue beat on SUVs and e-SUVs, but core EBITDA missed our path by ~6% (margin 11.6% vs our 12.8%) and tractors fell 6%. We cut FY27E EPS by 3% and the target by ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; after an 11% two-day rally to ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (+27% YoY, +1% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path: automotive +36% YoY to ₹${n0(act.auto)} cr on SUV volumes +26%, 22,864 e-SUVs for MEAL (our ~21k) and ~5% price increases. Farm revenue flat YoY (₹${n0(act.farm)} cr): tractors −6% as the festive season moved into October.`,
    `Core EBITDA (ex ~₹1,805 cr of dividends from group companies) ₹${n0(act.ebitda)} cr, +1% YoY; margin ${r1(mg(act))}% vs our 12.8% and 14.6% a year ago. Steel +17%, copper +42%, rubber +40% YoY (CFO). Standalone auto PBIT margin 7.7% (9.1% ex the e-SUV contract), farm 16.8% (−300 bp).`,
    `Reported PAT ₹${n0(act.pat)} cr (+13% YoY) beat our ₹${n0(est.pat)} cr only because of higher dividend and treasury income (other income ₹1,062 cr). No consensus figure was found; the two brokers that published on 6-Nov (ICICI Securities, BOB Capital) stay Buy at ₹3,800-4,387.`,
    'What changed: management cut the FY27 tractor industry outlook from +5% to flattish and sees Q3 pressure; SUV demand is capacity-bound (dealer stocks "very, very low"). We cut FY27E core EBITDA margin by 60 bp to 12.2% and FY28-29E by 40/30 bp, lower FY27E tractors by 4%, raise SUV/e-SUV volumes; FY27-29E EPS −3% / −1% / −0.5%.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the initiation thesis. The franchise is winning: SUV revenue share 24.3%, e-SUVs ahead of plan, ~73k vehicles despatched in October against 69k of installed capacity, and a ~5% auto price increase that has largely stuck. But margins are lower: core EBITDA margin fell 300 bp YoY to 11.6%, below our 12.8% path, because commodities (steel, copper, rubber, precious metals) rose faster than prices and e-SUVs built for MEAL at a near-zero margin are now ~16% of auto revenue.',
    'Tractors are turning as we expected, only earlier. Management now sees a flattish FY27 industry (was +5%) after a monsoon at 87% of normal and droughts in Maharashtra and Karnataka, with "normalcy in F28". We model FY27E tractors +0% (was +4%) and FY28-29E +2% / +5%; farm pricing +4% (was +3%). In autos we add 5k ICE SUVs and 4k e-SUVs a year (capacity, not demand, sets the volume) and ~5% realisation growth in FY27E.',
    `Net: revenue +0.6% / +1.3% / +1.1% for FY27-29E, EBITDA −4% / −2% / −1%, PAT −3% / −1% / −0.5% after higher dividends from group companies (Tech Mahindra and M&M Finance profits +33% and +61%). The 11% rally since the results (₹2,962 on 4-Nov to ₹${n0(M.price.last)}) prices a margin recovery the quarter did not show: at ₹${n0(M.price.last)} the auto and farm business is valued at ~${r1((M.price.last - stakesV) / core28)}x Sep-28E core EPS after the stakes, against its 13.2x median since 2021.`,
  ],
  valuation: {
    rows: [
      ['Auto + farm (core)', `12.5x Sep-28E core EPS ₹${r1(core28)}`, Math.round(coreV)],
      ['Group stakes, after 20% discount', `Listed at 6-Nov closes (₹${n0(SO.lNew)} cr, was ₹${n0(SO.lOld)} cr), unlisted at cost`, Math.round(stakesV)],
      ['SOTP target (as P/E)', `${pe.mult}x standalone Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA; stakes at cost`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; stakes at cost`, Math.round(dcf.value)],
    ],
    text: `We keep the sum of the parts and its inputs: 12.5x Sep-28E core EPS (M&M's own 13.2x median since 2021, cut for the sector de-rating), stakes after a 20% holding discount, unlisted companies at cost. Only the earnings and the listed stakes move (Tech Mahindra +20%, M&M Finance −14% since 30-Sep). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 5.6% on 5-Nov and 5.1% on 6-Nov. Our target is below both post-results broker targets (₹3,800-4,387).`,
    scen: [['Bear', SC.bear.tp, '9.5x core; tractors fall in FY28, commodity inflation keeps margins at 11-12%; 30% holding discount'], ['Base', V.tp, '12.5x Sep-28E core EPS + stakes, 20% discount'], ['Bull', SC.bull.tp, '18x core; margins back to ~14.4% by FY28; MEAL/LMM at deal values; 10% discount']],
  },
  risks: [
    'Upside: commodities reverse (precious metals and oil already falling) while the ~5% price increases stick, lifting margins back to 13-14% faster than we model.',
    'Upside: capacity to 82k a month by FY27 exit and five launches by June 2027 (NU_IQ, INGLO, Lifestyler) sustain SUV growth in the high teens.',
    'Upside: the street values the core at 18-25x; a re-rating of the stakes (Tech Mahindra, M&M Finance) or MEAL at deal value adds ₹100-250 a share.',
    'Downside: a second weak monsoon year, Rabi sowing delays or subsidy cuts deepen the tractor downturn; international farm subsidiaries (US −15%, Brazil −18%, Turkey −36% industries).',
    'Downside: e-SUV contract revenue (near-zero margin) grows faster than ICE, diluting the standalone margin further.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, press release, factsheet and analyst meet, results-day news and broker notes, and the 6-Nov closes of M&M and its listed group companies (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`M&M Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, core EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}, PAT ${Math.round(est.pat)} vs ${act.pat}; core28 ${r1(core28)} core ${Math.round(coreV)} stakes ${Math.round(stakesV)}`);
