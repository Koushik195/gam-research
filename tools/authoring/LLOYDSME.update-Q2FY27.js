// LLOYDSME Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 earnings call; results and
// deck filed 3-Nov-2026 evening). Writes data/raw/LLOYDSME/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/LLOYDSME.json; old estimates from history.json (initiation).
// Usage: node src/model.js LLOYDSME && node tools/authoring/LLOYDSME.update-Q2FY27.js && node src/model.js LLOYDSME
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LLOYDSME', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LLOYDSME.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`LLOYDSME model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close).
const SRC = {
  ppt: { t: 'Lloyds Metals Q2 & H1 FY27 investor presentation, filed with BSE/NSE 3-Nov-2026 (standalone, TEIPL, copper and consolidated tables)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f30e27ca-dbeb-4830-a994-e20a5c6fb88d.pdf' },
  call: { t: 'Lloyds Metals Q2 & H1 FY27 earnings call, 4-Nov-2026 (hosted by Anand Rathi; transcript filed with BSE 9-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=71fc0dea-60a9-421f-a595-b92326f0bf29.pdf' },
  scr: { t: 'Screener.in quarterly results, consolidated (profit to owners = "Profit for EPS"; prices)', url: 'https://www.screener.in/company/LLOYDSME/consolidated/' },
  q1: { t: 'Q1FY27 as reported on 10-Aug-2026 (Q1FY27 deck; the Q2 deck restates Q1 revenue to Rs7,150 cr)', url: '' },
};

// GAM's implied Q2 estimate. The initiation gave annual segment forecasts only; its quarterly path is FY27E less the
// as-reported Q1, spread over Q2-Q4 with weights 0.8 / 1.1 / 1.1 (Q2 is the monsoon quarter: lower mining, same cost
// base), i.e. Q2 = 26.7% of the nine-month remainder, segment by segment. PAT adds a quarter of the initiation's FY27E
// other income (Rs430 cr), depreciation (Rs1,145 cr) and finance cost (Rs1,200 cr), taxed at the initiation's 29.8%
// (tax plus minorities).
const W2 = 0.8 / 3;
const iniSeg = { fe: [20437, 7847], mdo: [10800, 2916], cu: [1400, 0], el: [-4600, 0] };
const q1Seg = { fe: [5413.0, 2120.2], mdo: [2671.9, 658.1], cu: [444.3, -25], el: [-1174.8, 0] };
const estSeg = Object.fromEntries(Object.keys(iniSeg).map(k => [k, iniSeg[k].map((v, i) => (v - q1Seg[k][i]) * W2)]));
const est = { rev: Object.values(estSeg).reduce((s, x) => s + x[0], 0), ebitda: Object.values(estSeg).reduce((s, x) => s + x[1], 0) };
est.pat = (est.ebitda + 430 / 4 - 1145.5 / 4 - 1200 / 4) * (1 - 0.298); est.eps = est.pat / sh;
// Actuals (Rs crore): consolidated and segment tables in the Q2 deck; profit to owners from Screener (Profit for EPS).
const act = { rev: 5672.5, ebitda: 1803.5, pat: 1046, eps: 18.57, feRev: 4132.0, feE: 1538.0, mdoRev: 1936.4, mdoE: 225.6 };
const q1 = { rev: 7354.4, ebitda: 2781.5, pat: 1727, eps: 30.68, feRev: 5412.9, feE: 2120.2, mdoRev: 2671.9, mdoE: 658.1 };
const q2fy26 = { rev: 3652.1, ebitda: 1028.0, pat: 556, eps: 10.56, feRev: 2548.0, feE: 841.7, mdoRev: 1590.8, mdoE: 210.3 };
const mg = (o, a = 'ebitda', b = 'rev') => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Ferrous (standalone) revenue (₹ cr)', a: act.feRev, e: estSeg.fe[0], c: null, y: q2fy26.feRev, q: q1.feRev, f: 'n0' },
    { k: 'Ferrous (standalone) EBITDA (₹ cr)', a: act.feE, e: estSeg.fe[1], c: null, y: q2fy26.feE, q: q1.feE, f: 'n0' },
    { k: 'MDO (TEIPL) revenue (₹ cr)', a: act.mdoRev, e: estSeg.mdo[0], c: null, y: q2fy26.mdoRev, q: q1.mdoRev, f: 'n0' },
    { k: 'MDO (TEIPL) EBITDA (₹ cr)', a: act.mdoE, e: estSeg.mdo[1], c: null, y: q2fy26.mdoE, q: q1.mdoE, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated unless stated. GAM est. = the initiation\'s FY27E less the as-reported Q1, spread over Q2-Q4 at 0.8 / 1.1 / 1.1 (monsoon) per segment; PAT after a quarter of FY27E other income, depreciation and interest, at 29.8% tax plus minorities. No pre-results consensus was found. Q1FY27 as reported on 10-Aug-2026 (the Q2 deck restates Q1 revenue to ₹7,150 cr and EBITDA to ₹2,792 cr). Copper and the inter-company elimination make up the rest of revenue.',
  src: [SRC.ppt, SRC.scr, SRC.q1],
};

const ops = {
  // page columns are labelled for IT services (QoQ CC / YoY CC); here they are QoQ % / YoY % change
  verticals: [['Iron ore production (3.95 MT)', -34.7, 15.5], ['Iron ore sales (2.12 MT)', -61.2, -14.2], ['Pellet sales (2.05 MT)', 53.0, 192.9], ['DRI sales (160 kt)', -12.9, 81.8], ['Copper output (1,636 t)', -40.6, null]],
  geos: [['Ferrous (standalone) revenue', -23.7, 62.2], ['MDO (TEIPL) revenue', -27.5, 21.7], ['TEIPL iron ore incl. BHQ (11.2 MT)', -41.2, 16.9], ['Consolidated revenue', -22.9, 55.3], ['Consolidated EBITDA', -35.2, 75.4]],
  kpis: [
    ['Iron ore realisation / EBITDA (₹/t)', '6,076 / 2,082', '6,068 / 2,230', 'H1 EBITDA ₹2,239/t; monthly run rate 2+ MT'],
    ['Pellet realisation / EBITDA (₹/t)', '11,348 / 4,604', '11,783 / 5,803', 'H1 ₹4,988/t vs our ₹5,400; 71% domestic, 29% export'],
    ['DRI realisation / EBITDA (₹/t)', '31,040 / 9,231', '27,376 / 6,273', 'H1 ₹7,593/t vs our ₹5,800'],
    ['Value-added share of standalone revenue / EBIT (%)', '61 / 67', '61 / 60', 'Q2FY26: 43 / 49'],
    ['TEIPL EBITDA margin (%)', '11.7', '24.6', 'Monsoon + diesel and explosives costs; H1 19.2%'],
    ['Copper: income / EBIT (US$ m)', '19.8 / 4.9', '46.8 / (2.6) EBITDA', 'FY27 target cut to 5,850 t (was 8-10 kt)'],
    ['Standalone capex (₹ cr)', '3,047', '3,005', 'H1 ₹6,052 cr; FY27 guided ~₹13,000 cr (consolidated)'],
    ['Net debt, standalone / consolidated (₹ cr)', '9,316 / 19,917', '', 'Chemaf debt (US$804 m, non-recourse) to settle for ≤US$250 m'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rajesh Gupta, MD', 'Q2 always being rainy season, it has been historically that Q2 is always low ... from Q3 and Q4, we scale up.', 'call'],
  ['S.K. Naredi, Director Finance, TEIPL', 'Due to these geopolitical issues for the pricing of HSD and explosives, we had to suffer a little bit ... now we are having the pass-on mechanism with the mine owner, NTPC.', 'call'],
  ['Rajesh Gupta, MD', 'Blast furnace and coke oven should get started in Q4. And steel plant and wire rod mill should get started in Q1 2027. It delayed by a quarter or so.', 'call'],
  ['Rajesh Gupta, MD', 'This year, our volume should touch about 8 million tons. And next year, it should be around 9.5 million tons.', 'call'],
  ['Hemankur Upadhyaya, Director, International Strategy', '5,850 is the target that we are looking for the full year ... given the challenges that we are having in Surya, a large part of the effort is going towards completing the Chemaf plant.', 'call'],
  ['Riyaz Shaikh, CFO', 'We did around INR6,000 crores in the first half ... it should be around INR13,000-odd crores in this whole year. We look at a similar figure in the next year also.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segE = (k, as) => { const s = as.segments.find(x => x.key === k); let v = s.base; return s.growth.map((g, i) => (v = v * (1 + g / 100)) * s.marginPct[i] / 100); };
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Pellet sales (MT)', [6.1, 6.6, 8], A.build.pelletMt],
    ['Pellet EBITDA (₹ 000/t)', [5.4, 5.2, 5.2], A.build.pelletEbitdaPerT.map(v => v / 1000)],
    ['DRI EBITDA (₹ 000/t)', [5.8, 5.8, 5.8], A.build.driEbitdaPerT.map(v => v / 1000)],
    ['Steel sales (kt)', [50, 700, 1000], A.build.steelMt.map(v => v * 1000)],
    ['MDO EBITDA margin (%)', [27, 28, 28], A.segments.find(s => s.key === 'mdo').marginPct],
    ['MDO EBITDA (₹ 000 cr)', [2.916, 3.568, 4.104], segE('mdo', A).map(v => v / 1000)],
    ['Copper revenue (₹ 000 cr)', [1.4, 3.0, 5.4], (() => { const s = A.segments.find(x => x.key === 'copper'); let v = s.base; return s.growth.map(g => (v = v * (1 + g / 100)) / 1000); })()],
  ],
};

const S = V.sotp, pt = i => S.parts[i];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'LLOYDSME', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Ferrous on track, Thriveni and copper are not. FY27E EPS cut 8%, target to ₹' + n0(V.tp) + ': SELL',
  verdict: `A miss: consolidated EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((1 - act.ebitda / est.ebitda) * 100)}% below our path, all of it in Thriveni (MDO EBITDA ₹${n0(act.mdoE)} cr vs our ₹${n0(estSeg.mdo[1])} cr). We cut FY27-29E EPS by ${Math.round((1 - ne[2] / oe[2]) * 100)}-${Math.round((1 - ne[0] / oe[0]) * 100)}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Standalone ferrous was in line: revenue ₹${n0(act.feRev)} cr (+62% YoY) and EBITDA ₹${n0(act.feE)} cr (37.2% margin) vs our ₹${n0(estSeg.fe[1])} cr. Pellet sales rose to 2.05 MT with the second plant, DRI earned a record ₹9,231/t, but pellet EBITDA fell to ₹4,604/t (Q1 ₹5,803) and ore to ₹2,082/t.`,
    `Thriveni (MDO) missed badly: revenue ₹${n0(act.mdoRev)} cr (+22% YoY) but EBITDA ₹${n0(act.mdoE)} cr, an 11.7% margin (Q1 24.6%), on monsoon volumes against a fixed cost base and higher diesel and explosives costs. H1 margin 19.2% vs the 28-30% FY27 guidance we had shaded to 27%.`,
    `PAT to owners ₹${n0(act.pat)} cr (EPS ₹${act.eps}), +88% YoY but 10% below our ₹${n0(est.pat)} cr; other income fell to ₹40 cr and associates lost ₹27 cr.`,
    'What changed: copper FY27 production cut to 5,850 t (was 8-10 kt); the steel plant and wire-rod mill slip a quarter into Q1FY28; capex guided up to ~₹13,000 cr a year. We lower MDO margins to 22% / 26% / 27% and add DRI and pellet volume; multiple (9x Sep-28E EV/EBITDA) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The core thesis holds: Surjagarh ore, the slurry pipeline and two pellet plants running above rated capacity make LMEL\'s standalone business one of the lowest-cost in Indian ferrous, and its Q2 margin (37.2%) held through the monsoon. Our ferrous EBITDA barely moves (FY27E ₹7,882 cr vs ₹7,847 cr): richer DRI and more pellet tonnes offset ~₹500/t lower pellet EBITDA and no steel in FY27E.',
    'Thriveni is the problem. Management blames the monsoon and fuel costs and expects pass-through from NTPC, but the guided 28-30% FY27 margin now needs ~35% in H2, which we do not model. We take FY27E MDO EBITDA to ₹2,310 cr (was ₹2,916 cr) and FY28-29E margins to 26% / 27%. The Tata Steel/BRPL equipment-rental deals (12-14 MT ore, 1.5-1.8 MT manganese) have no rates yet and stay out.',
    'Copper is later and smaller in FY27 (5,850 t), although Q2 turned EBIT-positive (US$4.9 m). We keep FY28-29E (~25 kt / ~45 kt against the company\'s 45 kt / 85 kt road map) because the Chemaf plants are guided to cathodes in early FY28; the Chemaf debt settlement (≤US$250 m against US$804 m, non-recourse) is not in our numbers and would add ~₹45 a share if closed as guided (₹5,315 cr less debt, 51% of it the partners\').',
  ],
  valuation: {
    rows: [
      ['SOTP: ferrous', `9x Sep-28E EBITDA ₹${n0(pt(0).metric)} cr`, Math.round(pt(0).perShare)],
      ['SOTP: MDO (TEIPL, 100%)', `9x Sep-28E EBITDA ₹${n0(pt(1).metric)} cr`, Math.round(pt(1).perShare)],
      ['SOTP: copper (100%)', `9x Sep-28E EBITDA ₹${n0(pt(2).metric)} cr`, Math.round(pt(2).perShare)],
      ['Less: net debt at Sep-27E', `₹${n0(-pt(3).value)} cr`, Math.round(pt(3).perShare)],
      ['Less: minorities', 'TEIPL 24.38%, copper ~51%', Math.round(pt(4).perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', 'WACC 12.2%, terminal growth 5%', Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (sum of the parts at 9x Sep-28E EV/EBITDA, derived at initiation from LMEL's own forward multiple since 2023 and the mining and steel peers' de-rating); only the earnings, net debt (higher capex) and the minorities on them change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 2.5% on 3-Nov ahead of the results and has moved little since (₹1,780 to ₹1,811).`,
    scen: [['Bear', SC.bear.tp, '7.5x: ore and pellet prices fall back, steel and BHQ slip, Chemaf near breakeven, MDO margin stalls'], ['Base', V.tp, '9x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '9.5x: pellets back to ~₹5,800/t, fast steel ramp, Chemaf on target']],
  },
  risks: [
    'Upside: Thriveni margins recover to the 28-30% guidance once fuel costs are passed through; the Tata Steel/BRPL contracts add volume.',
    'Upside: the Chemaf debt settles at ≤US$250 m (cutting group net debt by ~₹5,300 cr) and its plants hit ~70 ktpa by mid-FY28 at US$14,000/t copper.',
    'Upside: Panguna (Bougainville) and the 3 MT steel expansion; neither is in our numbers.',
    'Downside to our view is also real: pellet EBITDA/t keeps falling, the steel start slips further, capex runs above ₹13,000 cr a year.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 3-Nov-2026 results and investor presentation, the 4-Nov-2026 earnings call, and the 5-Nov closing price (Screener.in daily series). The call transcript was filed on 9-Nov-2026; quotes are from the call as held.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LLOYDSME Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; seg est ${JSON.stringify(estSeg)}`);
