// NALCO Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results, filed after market hours).
// Writes data/raw/NATIONALUM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NATIONALUM.json; old estimates are the initiation's (history.json). Usage:
// node src/model.js NATIONALUM && node tools/authoring/NATIONALUM.update-Q2FY27.js && node src/model.js NATIONALUM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NATIONALUM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NATIONALUM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`NATIONALUM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 3-Nov-2026 close). NALCO's filing PDF was not fetched; figures as reported on results day.
const SRC = {
  pr: { t: 'NALCO Q2FY27 results and press release, 2-Nov-2026, as reported by PSU Connect (3-Nov-2026)', url: 'https://www.psuconnect.in/financial/nalco-q2-pat-up-28-to-1-835-cr-best-ever-h1-performance' },
  smm: { t: 'SMM News, 3-Nov-2026 (production, sales, EBITDA, LME averages, presentation outlook)', url: 'https://news.metal.com/newscontent/104202421-nalco-q2-net-sales-rise-262-to-rs-5380-crore-alumina-exports-fall-164-yoy' },
  seg: { t: 'Ventura Securities, results analysis dated 3-Nov-2026 (segment results, costs, cash flow, record date)', url: 'https://www.venturasecurities.com/news/stocks/fundamental-stock-analysis/nalco-nationalum-q2-fy27-results-record-h1-profit-but-margin-compression-exposes-the-mix-risk/' },
  call: { t: 'NALCO Q2FY27 earnings call, 3-Nov-2026 (per AlCircle; a call summary dates it 2-Nov), via Cofacto/CompoundingAI summary', url: 'https://compoundingai.in/market-news/nationalum-q2-fy27-earnings-call' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 3-Nov-2026 (BUY, TP ₹385 at 5x EV/EBITDA)', url: 'https://www.plindia.com/pl-research/national-aluminium-co-nacl-in-q2fy27-result-update-war-led-cost-strain-lt-growth-hinges-on-execution-upgrade-to-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/NATIONALUM/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E (revenue ₹21,742 cr, EBITDA ₹10,338 cr, PAT ₹7,582 cr) less the reported Q1
// (₹5,302 / 2,708 / 2,003 cr), spread evenly over Q2-Q4. The initiation's LME path ($3,250 for FY27 with Q1 at $3,577 and
// H2 ~$3,100) implies ~$3,225 in Q2, close to the actual ~$3,237, so the even split does not flatter Q2.
const q1 = { rev: 5302, ebitda: 2708, oi: 174, pbt: 2690, pat: 2003, eps: 10.91 };
const est = { rev: (init.estimates.sales[0] - q1.rev) / 3, ebitda: (init.estimates.ebitda[0] - q1.ebitda) / 3, pat: (init.estimates.pat[0] - q1.pat) / 3 };
est.eps = est.pat / sh;
const act = { rev: 5419, ebitda: 2411, oi: 248, pbt: 2471, pat: 1835, eps: 9.99 };
const yoy = { rev: 4292, ebitda: 1923, oi: 151, pbt: 1892, pat: 1430, eps: 7.79 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yoy.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yoy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yoy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: yoy.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: yoy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yoy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yoy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less reported Q1FY27, spread evenly over Q2-Q4 (implied Q2 LME ~$3,225 vs actual ~$3,237). No pre-results consensus was found by the update date. EBITDA excludes other income (Screener operating profit); including it, EBITDA was ₹2,659 cr. Q2FY26 EBITDA ₹1,923 cr.`,
  src: [SRC.pr, SRC.scr, SRC.smm],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; for NALCO they are plain QoQ / YoY % changes.
  verticals: [['Aluminium segment revenue', null, 44.6], ['Aluminium segment result', null, 73.0], ['Chemicals (alumina) segment revenue', null, -7.7], ['Chemicals segment result', null, -54.8]],
  geos: [['Metal production (120 kt)', null, r1((120 / 119 - 1) * 100)], ['Metal domestic sales (119 kt)', null, 6.3], ['Alumina hydrate production (556 kt)', null, -3.5], ['Alumina exports (305 kt)', null, -16.4], ['Alumina domestic sales (35 kt)', null, 12.9], ['Bauxite production (1,622 kt)', null, -8.9]],
  kpis: [
    ['LME aluminium (US$/t, avg)', '~3,237', '~3,577', 'Jul 3,156 / Aug 3,250 / Sep 3,305; presentation sees 2,950-3,150 for Q4 CY26'],
    ['Alumina export realisation (US$/t)', '~370', '~323', 'Q3 guided 370-380; FY28 not above 350'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), '-660 bp QoQ: lower LME, input costs up ~15% YoY'],
    ['Raw materials (₹ cr)', '~808', '', '+43% YoY (caustic, CPC)'],
    ['Power and fuel (₹ cr)', '1,066', '', '+23% YoY; H1 fuel oil +₹256 cr'],
    ['Caustic / CPC / LDO (₹/t)', '46,900 / 63,700 / 84,000', '42,000 / 44,600 / 60,000', 'H1FY27 vs FY26 averages; Q3 ~49,000 / 70,600 / 1,15,000'],
    ['Other income (₹ cr)', '248', '174', 'Fund base ~₹8,500 cr rising to ~₹12,000 cr by end-FY27'],
    ['H1 capex / CWIP (₹ cr)', '~646 / 6,412', '', 'PP&E payments; ~₹800 cr spent in H1 per the call; FY27 plan ~₹1,800 cr to be exceeded'],
    ['Interim dividend (₹/share)', '4.50', '', '₹826 cr; record date 6-Nov-2026'],
  ],
  src: [SRC.smm, SRC.seg, SRC.call, SRC.pl],
};

const quotes = [
  ['NALCO management, Q2FY27 call', 'Export alumina guided at US$370-380/t for Q3; ~US$400/t only if smelters ramp quickly; FY28 not expected above US$350/t (summary, not verbatim).', 'call'],
  ['NALCO management, Q2FY27 call', '5th stream: integrated trial late December 2026 or early January 2027, 3-5 months to rated capacity; FY28 output 0.75-0.8 Mt; FY27 alumina production 2.45 Mt (was 2.5 Mt) (summary).', 'call'],
  ['NALCO management, Q2FY27 call', 'H2 alumina cost broadly flat: the caustic increase is offset by lower consumption; H2 margin bridge ₹300-350 cr from the new refinery, techno-economics and royalty (summary).', 'call'],
  ['NALCO management, Q2FY27 call', 'Smelter (₹17,000-18,000 cr, EGA licence): DPR Jan-Feb 2027, board approval Feb 2027, commissioning Q1 2031; pay revision ~15% from Q4FY27 (summary).', 'call'],
  ['NALCO CMD, Q2FY27 call (on the Panchpatmali lease)', 'a government company\'s captive mine cannot be taken out and put to bidding', 'call'],
  ['Prabhudas Lilladher (3-Nov-2026)', 'A tad weaker operating performance on weak LME, a sharp jump in input costs mainly caustic soda, CPC and usage of HFO/LDO in rainy quarter.', 'pl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = { aluminaKt: [1600, 1950, 2200], aluminaUsd: [355, 350, 350], lmeUsd: [3250, 3100, 3100], metalCashCost: [161000, 163000, 166000] };
const NB = A.build;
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
    ['Alumina sold (kt)', OB.aluminaKt, NB.aluminaKt],
    ['Alumina (US$/t)', OB.aluminaUsd, NB.aluminaUsd],
    ['LME (US$/t)', OB.lmeUsd, NB.lmeUsd],
    ['Metal cash cost (₹ 000/t)', OB.metalCashCost.map(v => v / 1000), NB.metalCashCost.map(v => v / 1000)],
  ],
};

const pc = (a, b) => Math.round((a / b - 1) * 1000) / 10;
const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'NATIONALUM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Costs bite as LME cools; the 5th stream slips again. Estimates cut, SELL retained',
  verdict: `PAT in line, EBITDA 5% below our path. We cut FY27-29E EPS by ${Math.abs(pc(F.pat[0], old.pat[0]))}-${Math.abs(pc(F.pat[2], old.pat[2]))}% and the target by ${Math.abs(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${r1(M.price.last)} the target is ${Math.abs(Math.round(up))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+26% YoY, +2% QoQ), 1% below our path; EBITDA ₹${n0(act.ebitda)} cr (+25% YoY, -11% QoQ) was 5% below, margin ${r1(mg(act))}% (our ${r1(mg(est))}%, Q1 ${r1(mg(q1))}%). LME (~$3,237) was where we had it: the miss is costs (raw materials +43% YoY, power and fuel +23%) and lower alumina exports (305 kt, -16% YoY).`,
    `PAT ₹${n0(act.pat)} cr (+28% YoY) was ${Math.abs(pc(act.pat, est.pat))}% below our ₹${n0(est.pat)} cr, rescued by other income of ₹248 cr (+43% QoQ) on a growing cash pile. H1 PAT ₹3,837 cr is a record; interim dividend ₹4.50.`,
    'Aluminium carried the quarter (segment result +73% YoY) while chemicals (alumina) fell 55%: alumina realisations of ~$370/t were better than Q1, but volumes and costs were worse.',
    'What changed: FY27 alumina production guidance cut to 2.45 Mt, the 5th stream trial moved to late Dec/Jan and FY28 new-stream output guided at 0.75-0.8 Mt; management plans on LME near $3,000 and FY28 alumina at or below $350. We cut volumes, LME and raise metal costs; the 3.5x Sep-28E EV/EBITDA is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that FY26-27 margins are a cyclical peak: LME near $3,500 after the Gulf war disruption and alumina above $350 would fade, while input costs and the pay revision would not. Q2 is that thesis starting to play out: a 660 bp QoQ margin fall on a ~10% lower LME and higher caustic, carbon and fuel-oil prices, with Q3 input prices (CPC ₹70,600/t, LDO ₹1,15,000/t) higher still.',
    `Volumes: the 5th stream has slipped again (trial late Dec-2026/Jan-2027, 3-5 month ramp) and FY27 alumina production is now guided at 2.45 Mt. We cut FY27E alumina sales to 1.5 Mt (was 1.6 Mt) and FY28E to 1.9 Mt (was 1.95 Mt). Prices: alumina $365 for FY27E (was $355; Q2 ~$370, Q3 guided $370-380) but $340 from FY28E (was $350); LME $3,225 for FY27E and $3,000 from FY28E (was $3,250 / $3,100), in line with management's business plan.`,
    `Costs: metal cash cost ₹1,68,000/t in FY27-28E (was ₹1,61,000 / 1,63,000) and ₹1,71,000 in FY29E, net of the ₹300-350 cr H2 bridge management expects. Other income rises (₹${n0(F.otherIncome?.[0] ?? 877)} cr in FY27E) on cash of ~₹12,000 cr by March 2027; FY27E capex ₹2,000 cr (was ₹1,700 cr). Net: FY27E EBITDA ${pc(F.ebitda[0], old.ebitda[0])}%, FY28E ${pc(F.ebitda[1], old.ebitda[1]).toFixed(1)}%, FY29E ${pc(F.ebitda[2], old.ebitda[2]).toFixed(1)}%.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 3.5x multiple (derived at initiation from NALCO's own forward EV/EBITDA history, troughs out, and the non-ferrous peers' de-rating); one quarter does not change that evidence. Lower Sep-28E EBITDA takes the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 3-Nov-2026 close of ₹${r1(M.price.last)}. The stock fell 3.2% on 3-Nov from ₹328 on 2-Nov. The street is far higher: PL raised to BUY with ₹385 (5x EV/EBITDA) on 3-Nov; our gap is the multiple, as we value peak-cycle EBITDA below the street.`,
    scen: [['Bear', SC.bear.tp, '3x: LME ~$2,800, alumina ~$320, costs stay high, the 5th stream and Pottangi slip further'], ['Base', V.tp, '3.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '4x: LME holds ~$3,400, alumina ~$400, cost inflation fades']],
  },
  risks: [
    'Upside risk: LME stays above $3,200 (Gulf smelters slow to restart, Chinese cap binds) or alumina holds near $400 in FY28.',
    'Upside risk: input costs (caustic, CPC, fuel oil) ease faster than we assume; captive coal supply normalises.',
    'Downside risk to volumes: the 5th stream ramp and Pottangi bauxite (land acquisition, deferred public hearing) slip again.',
    'Capital allocation: the ₹17,000-18,000 cr smelter plus power (~₹25,000 cr over FY28-31) absorbs cash; pay revision from Q4FY27.',
    'Rupee depreciation lifts realisations (each 1% ≈ 1% of revenue).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results (filed after market hours) and press release, the earnings call, results-day news and broker notes, and the 3-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NATIONALUM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
