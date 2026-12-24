// CARBORUNIV (Carborundum Universal, CUMI) Q2FY27 results update, dated 3-Nov-2026: the trading day after the
// 2-Nov-2026 board meeting (results approved 2:00-4:45 pm, after market close). Writes
// data/raw/CARBORUNIV/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CARBORUNIV.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js CARBORUNIV && node tools/authoring/CARBORUNIV.update-Q2FY27.js && node src/model.js CARBORUNIV
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CARBORUNIV', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CARBORUNIV.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`CARBORUNIV model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 3-Nov-2026).
const SRC = {
  res: { t: 'CUMI outcome of board meeting, unaudited standalone and consolidated results and press release, 2-Nov-2026 (filed with BSE/NSE)', url: 'https://www.cumi-murugappa.com/wp-content/uploads/2026/11/outcome_sd.pdf' },
  call: { t: 'CUMI Q2FY27 earnings call hosted by Kotak Securities, 3-Nov-2026 (morning; transcript filed with BSE 6-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/75088676-a4f9-4aad-a1d7-9dc2780bf34e.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (EBITDA = revenue from operations less operating expenses)', url: 'https://www.screener.in/company/CARBORUNIV/consolidated/' },
};

// Quarterly figures, Rs crore, consolidated (results filing, Rs lakh / 100). Revenue = revenue from operations
// (incl. other operating income, Screener basis); EBITDA excludes other income and the share of JV/associate.
// PAT = profit attributable to owners; "before exceptional" adds back the Rs80.26 cr Awuko closure charge (Q2FY27).
const SHR = 19.05; // weighted shares, crore (basic EPS Rs0.66 on Rs12.45 cr)
const act = { rev: 1469.05, ebitda: 184.14, ab: 40.01, ce: 101.30, em: 25.88, abR: 607.24, ceR: 410.27, emR: 443.02, pbt: 138.28, pat: 92.71, patRep: 12.45, exc: 80.26 };
const q1 = { rev: 1426.63, ebitda: 135.10, ab: 39.61, ce: 74.47, em: 21.97, abR: 609.78, ceR: 348.95, emR: 472.82, pbt: 119.21, pat: 76.40, patRep: 76.40 };
const q2fy26 = { rev: 1298.08, ebitda: 156.41, ab: 33.12, ce: 62.48, em: 32.70, abR: 583.72, ceR: 301.47, emR: 398.61, pbt: 112.51, pat: 74.51, patRep: 74.51 };
for (const o of [act, q1, q2fy26]) { o.seg = o.ab + o.ce + o.em; o.eps = o.pat / SHR; }

// GAM's Q2 estimate: the initiation's FY27E less the Q1FY27 actual, spread evenly over the remaining three quarters
// (the initiation assumed Awuko and Foskor gone from Q2 and stated no quarterly seasonality). Initiation FY27E
// (data/models at 30-Sep-2026): revenue Rs5,538 cr, EBITDA Rs739 cr, PAT Rs389 cr; segments Abrasives Rs2,430 cr /
// PBIT Rs194 cr, Ceramics Rs1,560 cr / Rs320 cr, Electrominerals Rs1,558 cr / Rs125 cr.
const I = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], pat: init.estimates.pat[0], abR: 2429.5, ab: 194.4, ceR: 1559.6, ce: 319.7, emR: 1558.4, em: 124.7 };
const est = {};
for (const k of ['rev', 'ebitda', 'pat', 'abR', 'ab', 'ceR', 'ce', 'emR', 'em']) est[k] = (I[k] - q1[k]) / 3;
est.seg = est.ab + est.ce + est.em; est.eps = est.pat / SHR;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Segment PBIT, 3 segments (₹ cr)', a: act.seg, e: est.seg, c: null, y: q2fy26.seg, q: q1.seg, f: 'n0' },
    { k: '  Ceramics PBIT', a: act.ce, e: est.ce, c: null, y: q2fy26.ce, q: q1.ce, f: 'n0' },
    { k: '  Abrasives PBIT', a: act.ab, e: est.ab, c: null, y: q2fy26.ab, q: q1.ab, f: 'n0', note: 'Q1 incl. Rs25 cr Sterling gain' },
    { k: '  Electrominerals PBIT', a: act.em, e: est.em, c: null, y: q2fy26.em, q: q1.em, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Reported PAT (₹ cr)', a: act.patRep, e: null, c: null, y: q2fy26.patRep, q: q1.patRep, f: 'n0' },
  ],
  note: 'GAM est. = initiation FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (Awuko and Foskor assumed gone from Q2). PAT = attributable to owners; Q2FY27 reported PAT is after an ₹80.3 cr exceptional charge for the Awuko closure (asset write-down, social plan). Q1FY27 PAT includes a ₹25 cr gain at Sterling Abrasives. No pre-results consensus was collected (gap).',
  src: [SRC.res, SRC.scr],
};

// Operating metrics. The page's two small tables are headed "Industry vertical" / "Geography" with QoQ/YoY columns:
// here they carry the consolidated segments and the main entities (growth in reporting currency, not CC).
const ops = {
  verticals: [
    [`Ceramics (₹${n0(act.ceR)} cr)`, g(act.ceR, q1.ceR), g(act.ceR, q2fy26.ceR)],
    [`Electrominerals (₹${n0(act.emR)} cr)`, g(act.emR, q1.emR), g(act.emR, q2fy26.emR)],
    [`Abrasives (₹${n0(act.abR)} cr)`, g(act.abR, q1.abR), g(act.abR, q2fy26.abR)],
    [`Consolidated revenue (₹${n0(act.rev)} cr)`, g(act.rev, q1.rev), g(act.rev, q2fy26.rev)],
  ],
  geos: [
    ['Standalone India (₹911 cr)', g(911, 846), g(911, 712)],
    ['  Standalone Ceramics (₹313 cr)', g(313, 274), 37.2],
    ['  Standalone EMD (₹279 cr)', g(279, 282), 31.3],
    ['  Standalone Abrasives (₹357 cr)', g(357, 328), 15.9],
    ['Rhodius, Germany (EUR14.5 mn)', g(14.5, 15.6), -16.8],
    ['VAW Russia (RUB1.55 bn)', g(1.55, 1.58), null],
  ],
  kpis: [
    ['Segment PBIT margin: Ceramics (%)', r1(act.ce / act.ceR * 100).toFixed(1), r1(q1.ce / q1.ceR * 100).toFixed(1), 'Guidance raised to 22.5-23.5% for FY27 (was 20.5-21%)'],
    ['Segment PBIT margin: Abrasives (%)', r1(act.ab / act.abR * 100).toFixed(1), r1(q1.ab / q1.abR * 100).toFixed(1), 'Q1 2.4% before the Sterling gain; guidance cut to 8-8.5% ex-Awuko (was 9.5-10%)'],
    ['Segment PBIT margin: Electrominerals (%)', r1(act.em / act.emR * 100).toFixed(1), r1(q1.em / q1.emR * 100).toFixed(1), 'Foskor still running (ZAR24 mn loss); standalone EMD 10.4%'],
    ['Standalone PBIT: Ceramics / EMD / Abrasives (₹ cr)', '67 / 29 / 37', '59 / 39 / 34', 'Standalone Abrasives -19.9% YoY: resin and fuel costs'],
    ['Rhodius loss after tax (EUR mn)', '0.3', '0.7', 'FY27 sales now flat (was +5%); break-even by Q1FY28'],
    ['VAW Russia PAT (RUB mn)', '98.7', '52.1', 'Q2FY26: RUB222 mn; sanctions status quo'],
    ['Exceptional item (₹ cr)', '80.3', '–', 'Awuko closure: assets sold for ₹5.3 cr, social plan; "no further" write-offs'],
    ['Capex, H1 (₹ cr)', '127', '53 (Q1)', 'FY27 guidance ₹400 cr retained'],
    ['Net debt excl. VAW cash (₹ cr)', '111', '–', 'Debt ₹362 cr, cash ₹251 cr; H1 working capital absorbed ~₹250 cr'],
  ],
  src: [SRC.res, SRC.call],
};

const quotes = [
  ['Sridharan Rangarajan, MD', 'Consolidated Ceramics, we initially communicated a growth of 15% to 15.5%. In the last earnings call, we revised this to 23% to 25%. We further now revise upward to 25% to 28%.', 'call'],
  ['Sridharan Rangarajan, MD', 'Considering the standalone margin drop in H1, the cost pressures, we expect the full year margin to be 8% to 8.5%, excluding AWUKO.', 'call'],
  ['Sridharan Rangarajan, MD', 'Consolidated Ceramics margins were expected to be 20.5% to 21% as per the last guidance. We expect this to go up to 22.5% to 23.5%.', 'call'],
  ['Sridharan Rangarajan, MD', 'The answer is the margins is bottomed out is my view ... the trajectory we should aim to get to, a level of say, 15%, that is our normal trajectory.', 'call'],
  ['Sridharan Rangarajan, MD', 'We expect the top line from this segment [semiconductor-equipment components] could be somewhere in the range of about INR 300 crores to INR 350 crores.', 'call'],
  ['Sridharan Rangarajan, MD', 'Let me say that realistically think that we can complete it [the Foskor Zirconia exit] in this quarter.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t.split(' hosted')[0] }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segPct = (k, f) => F.seg[k][f].map((v, i) => r1(v / F.seg[k].revenue[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT before exceptional (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Ceramics revenue growth (%)', [23, 15, 14], F.seg.ce.revenue.map((v, i) => r1((v / (i ? F.seg.ce.revenue[i - 1] : 1268) - 1) * 100))],
    ['Ceramics PBIT margin (%)', [20.5, 21, 21.5], segPct('ce', 'adjEbitda')],
    ['Abrasives PBIT margin (%)', [8, 9.5, 10.5], segPct('ab', 'adjEbitda')],
    ['Electrominerals PBIT margin (%)', [8, 9.5, 10], segPct('em', 'adjEbitda')],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'CARBORUNIV', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Ceramics re-rates the mix; Abrasives margin reset and an Awuko charge. Target ₹1,215, HOLD retained',
  verdict: `Revenue beat, EBITDA miss, segment profit in line. Ceramics now carries the story (guidance raised again to 25-28% growth at 22.5-23.5% margin) while Abrasives guidance is cut by ~150 bp. FY27E EPS ${epsChg[0]}%, FY28-29E ${epsChg[1] >= 0 ? '+' : ''}${epsChg[1]}% / ${epsChg[2] >= 0 ? '+' : ''}${epsChg[2]}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(up)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13.2% YoY, +3.0% QoQ), 7% above our path, mostly because Foskor Zirconia is still trading (we had it gone from Q2). Standalone +28% YoY to a record ₹911 cr; Ceramics +36% consolidated.`,
    `EBITDA ₹${n0(act.ebitda)} cr (12.5% margin, +18% YoY) was 8% below our ₹${n0(est.ebitda)} cr: segment PBIT of ₹${n0(act.seg)} cr was in line, but unallocable costs ran higher. Ceramics PBIT ₹101 cr (24.7%) beat by ~24%; Abrasives ₹40 cr (6.6%) and EMD ₹26 cr (5.8%) missed.`,
    `PAT before exceptional items ₹${n0(act.pat)} cr (+24% YoY) vs our ₹${n0(est.pat)} cr; reported PAT ₹${n0(act.patRep)} cr after an ₹80 cr Awuko closure charge (assets sold, social plan signed; management expects no further write-offs).`,
    'What changed: Ceramics guidance raised for the second time (growth 25-28%, margin 22.5-23.5%); Abrasives margin guidance cut to 8-8.5% (resin and fuel costs not passed on); Foskor exit slips to Q3. We raise Ceramics, cut Abrasives and EMD margins; the 40.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s mix argument and moves it faster: Ceramics (28% of revenue) earned 61% of segment profit in Q2, growing 36% with a 24.7% margin as engineered ceramics (SOFC parts) and metallised cylinders scaled and all three regions grew. Management raised growth guidance to 25-28% and margin to 22.5-23.5%; we now model 26.5% growth at 23% for FY27E and 23-23.5% for FY28-29E (from 20.5-21.5%), adding ~₹50-60 cr a year of Ceramics PBIT.',
    'The offset is Abrasives. Standalone volume grew 16%, but oil-linked resin and fuel costs cut standalone PBIT 20% YoY, and FY27 margin guidance falls to 8-8.5% ex-Awuko (from 9.5-10%). Management calls this a pass-through lag and says margins have bottomed, but Rhodius only reaches break-even by Q1FY28. We cut the Abrasives margin by 100 bp in each year (7% / 8.5% / 9.5%). In Electrominerals, Foskor runs one more quarter at a loss: FY27E revenue goes up (+6% vs -4.5%) and the margin down to 6.5%.',
    'Net: FY27E EBITDA falls 4% (Abrasives, EMD and higher unallocable costs: we cut the reconciling item to -₹60 cr), FY28-29E are flat to +1%, and Sep-28E EPS is broadly unchanged. Not in our numbers: the semiconductor-equipment parts business (₹300-350 cr potential around FY30-31) and the AMB/DBC substrate and armour lines, which management has not yet sized.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (40.5x Sep-28E EPS, set at initiation from CUMI's own forward-P/E history adjusted for the peers' de-rating; the street's PL note uses a segment P/E on Mar-28E). The quarter shifts the mix toward Ceramics, which argues for a higher multiple, but the Abrasives cut and the delayed Foskor exit argue against moving it on one quarter. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 3-Nov-2026 close of ₹${n0(M.price.last)} (+2.8% on the day, on 6x normal volume). The DCF (15-year fade to a 17% EBITDA margin) remains far below the price: the market pays for the Ceramics runway, not today's group margin.`,
    scen: [['Bear', SC.bear.tp, '33.5x: Abrasives stays near 7%, Rhodius loss-making, Ceramics slows to ~12%'], ['Base', V.tp, '40.5x Sep-28E'], ['Bull', SC.bull.tp, '56.5x: Ceramics 25-30% a year at 24%+, Abrasives back to 10%+']],
  },
  risks: [
    'Abrasives margins: oil-linked resin and fuel costs, Chinese competition (eased by China\'s export-rebate withdrawal and the weak rupee, "the threat continues").',
    'Ceramics concentration: SOFC and metallised-cylinder demand rests on a few global customers; new lines (semiconductor parts, AMB/DBC substrates, armour) qualify slowly and dilute margins at first.',
    'Foskor exit and Rhodius turnaround slip; further restructuring charges (management: none expected for Awuko).',
    'VAW Russia (OFAC-listed): profit at a third of pre-sanction levels, cash trapped; any tightening hits EMD.',
    'Working capital: H1 absorbed ~₹250 cr (receivables, inventory); management expects it to reverse in H2.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results, press release and board outcome, the 3-Nov-2026 earnings call (transcript filed 6-Nov-2026), and the 3-Nov-2026 NSE close (Screener.in daily series). Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CARBORUNIV Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} / PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)} / ${Math.round(act.ebitda)} / ${Math.round(act.pat)}; EPS chg ${epsChg.join(' / ')}`);
