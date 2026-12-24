// CHENNPETRO Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results).
// Writes data/raw/CHENNPETRO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CHENNPETRO.json; the old estimates are the initiation's (history.json events[0]) and the old
// FY27E path is read from the frozen initiation model (public/frozen/CHENNPETRO.json).
// Usage: node src/model.js CHENNPETRO && node tools/authoring/CHENNPETRO.update-Q2FY27.js && node src/model.js CHENNPETRO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CHENNPETRO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHENNPETRO.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CHENNPETRO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`CHENNPETRO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F, GB = A.grmBuild;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 23-Oct-2026). We found no earnings call for the quarter by 23-Oct; the
// commentary below is the company's results release as reported on results day.
const SRC = {
  eb: { t: 'Equity Bulls, 22-Oct-2026 21:36 IST (CPCL results release: throughput, utilisation, turnaround, Q2 and H1 GRM, H1 consolidated PAT)', url: 'https://www.equitybulls.com/news/377498' },
  pc: { t: 'PSU Connect, 22-Oct-2026 (board meeting 12:00-13:35 IST; standalone PAT, revenue, EPS, H1 PAT, interim dividend and record date)', url: 'https://www.psuconnect.in/financial/cpcl-posts-strong-q2-profit-declares-25-interim-dividend' },
  im: { t: 'Indian Masterminds, 22-Oct-2026 (standalone Q1/Q2 figures, cash and cash equivalents at 30-Sep-2026, market consensus)', url: 'https://indianmasterminds.com/news/cpcl-q2-fy27-results-net-profit-2271-crore-25-interim-dividend-244678/' },
  sahi: { t: 'Sahi, 22-Oct-2026 13:58 IST (consensus standalone PAT ₹2,010 cr; the poll is not named)', url: 'https://www.sahi.com/news/chennai-petroleum-reports-q2-standalone-net-profit-of-2-300-crore-up-qoq' },
  duty: { t: 'Asianet Newsable, 1-Sep-2026 20:32 IST (diesel export SAED ₹19/litre and road cess ₹1/litre from 1-Sep, from ₹24 + ₹3)', url: 'https://newsable.asianetnews.com/business/centre-cuts-windfall-tax-cess-on-diesel-exports-effective-sept-1-articleshow-x26dcn0' },
  scr: { t: 'Screener.in quarterly results and 30-Sep-2026 balance sheet (consolidated; revenue net of excise; EBITDA = operating profit) and the 23-Oct-2026 close (daily series)', url: 'https://www.screener.in/company/CHENNPETRO/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E less Q1FY27 actuals, spread evenly over Q2-Q4 (the initiation gave a
// full-year path: 11.3 MMT, GRM US$9.0 with Q1 at 8.78, so ~US$9.1 for Q2-Q4). Consolidated, ₹ cr.
const q1 = { vol: 2.848, grm: 8.78, rev: 27369, ebitda: 1555, oi: 32, int: 52, dep: 155, pbt: 1380, pat: 1031, eps: 69.26, sa: 1016.67 };
const rest = (k, q) => (OF[k][0] - q) / 3;
const est = { vol: (11.3 - q1.vol) / 3, rev: rest('sales', q1.rev), ebitda: rest('ebitda', q1.ebitda), oi: rest('otherIncome', q1.oi), int: rest('interest', q1.int), dep: rest('dep', q1.dep), pat: rest('pat', q1.pat) };
est.grm = (9.0 * 11.3 - q1.grm * q1.vol) / (11.3 - q1.vol); est.pbt = est.ebitda + est.oi - est.int - est.dep; est.eps = est.pat / sh;
const act = { vol: 2.590, grm: 20.41, rev: 20558, ebitda: 3201, oi: 30, int: 62, dep: 161, pbt: 3007, pat: 2247, eps: 150.9, sa: 2271.29 };
const ly = { vol: 3.009, grm: 9.04, rev: 16327, ebitda: 1144, oi: 23, int: 34, dep: 152, pbt: 982, pat: 719, eps: 48.3, sa: 731.55 };
const ept = o => o.ebitda / o.vol * 10, mg = o => o.ebitda / o.rev * 100, g = (a, b) => r1((a / b - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Crude throughput (MMT)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'GRM (US$/bbl)', a: act.grm, e: est.grm, c: null, y: ly.grm, q: q1.grm, f: 'n2' },
    { k: 'Revenue, net of excise (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per tonne (₹)', a: ept(act), e: ept(est), c: null, y: ept(ly), q: ept(q1), f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Standalone PAT (₹ cr)', a: act.sa, e: null, c: 2010, y: ly.sa, q: q1.sa, f: 'n0', note: 'Consensus = Sahi (22-Oct-2026; poll not named)' },
  ],
  note: `Consolidated unless stated; revenue net of excise (Screener; standalone revenue from operations ₹22,055 cr). GAM est. = the initiation's FY27E less Q1FY27 actuals, spread evenly over Q2-Q4 (${est.vol.toFixed(2)} MMT, GRM ~US$${est.grm.toFixed(1)}/bbl, EBITDA ₹${n0(ept(est))}/t). Q1FY27 EBITDA includes a ₹385 cr retrospective price revision (₹4,108/t before it). Q2FY26 GRM as restated in the Q2FY27 release (the initiation showed US$9.1). CPCL does not disclose inventory gains or losses.`,
  src: [SRC.scr, SRC.eb, SRC.pc, SRC.im, SRC.sahi],
};

const ops = {
  verticalsHead: 'Refining (Q2FY27)', geosHead: 'Below EBITDA (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Crude throughput (${act.vol.toFixed(2)} MMT)`, g(act.vol, q1.vol), g(act.vol, ly.vol)],
    [`GRM (US$${act.grm}/bbl)`, g(act.grm, q1.grm), g(act.grm, ly.grm)],
    [`Net sales per tonne (₹${n0(act.rev / act.vol * 10)})`, g(act.rev / act.vol, q1.rev / q1.vol), g(act.rev / act.vol, ly.rev / ly.vol)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)],
    [`EBITDA per tonne (₹${n0(ept(act))})`, g(ept(act), ept(q1)), g(ept(act), ept(ly))],
  ],
  geos: [
    [`PAT (₹${n0(act.pat)} cr)`, g(act.pat, q1.pat), g(act.pat, ly.pat)],
    [`Finance cost (₹${act.int} cr)`, g(act.int, q1.int), g(act.int, ly.int)],
    [`Depreciation (₹${act.dep} cr)`, g(act.dep, q1.dep), g(act.dep, ly.dep)],
    [`Other income incl. JV (₹${act.oi} cr)`, g(act.oi, q1.oi), g(act.oi, ly.oi)],
  ],
  kpis: [
    ['Capacity utilisation (%)', '98', '~108', 'One crude unit in planned turnaround; H1 5.438 MMT at 103% of 10.5 MMTPA'],
    ['GRM, H1 (US$/bbl)', '14.34', '6.17 (H1FY26)', 'Our FY27E was US$9.0 for the year; now US$12.6'],
    ['Standalone PAT (₹ cr)', '2,271', '1,017', 'EPS ₹152.53; 13% above the ₹2,010 cr consensus'],
    ['Borrowings (₹ cr)', '2,202', '1,964 (Mar-26)', 'Cash and equivalents ₹0.28 cr (Mar-26 ₹905 cr): payables fell, receivables rose'],
    ['Operating working capital (₹ cr)', '~6,220', '~2,360 (Mar-26)', 'Other assets less cash and CBRPL assets, less other liabilities: ~₹3,860 cr absorbed in H1'],
    ['Net worth (₹ cr)', '13,593', '11,109 (Mar-26)', 'H1 PAT ₹3,278 cr less the ₹54/share FY26 final dividend'],
    ['CWIP (₹ cr)', '602', '346 (Mar-26)', 'H1 capex ~₹370 cr (our estimate from the balance sheet); FY27E ₹800 cr'],
    ['Diesel export levy (₹/litre)', '20 (from 1-Sep)', '27 (15-Aug)', 'SAED ₹19 + road cess ₹1; reviewed fortnightly'],
    ['Interim dividend (₹/share)', '25', '–', 'Record date 30-Oct-2026; paid by 21-Nov-2026'],
  ],
  src: [SRC.eb, SRC.pc, SRC.im, SRC.scr, SRC.duty],
};
const rel = 'CPCL Q2FY27 results release, 22-Oct-2026, as reported by Equity Bulls (22-Oct-2026)';
const quotes = [
  ['CPCL, results release', 'Achieving a crude throughput of 2.590 million metric tonnes (MMT) ... considering planned turnaround maintenance of one of the crude units during the current quarter.', rel],
  ['CPCL, results release', 'This translates to a capacity utilisation of 98% ... highlighting the company\'s operational efficiency and superior plant reliability.', rel],
  ['CPCL, results release', 'For the half year ended September 30, 2026, crude throughput stood at 5.438 MMT maintaining a capacity utilisation of 103%.', rel],
  ['Indian Masterminds (press view, not management)', 'Better product spreads and possible inventory gains may have contributed to the improvement.', SRC.im.t],
].map(([who, text, src]) => ({ who, text, src }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const eptOf = i => GB.grm[i] * GB.bblPerTonne * GB.fx[i] - GB.costPerTonne[i];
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
    ['Crude throughput (MMT)', [11.3, 11.5, 11.5], GB.throughput],
    ['GRM (US$/bbl)', [9.0, 8.0, 7.5], GB.grm],
    ['EBITDA per tonne before one-offs (₹ 000)', [4.32, 3.65, 3.33], F.years.map((_, i) => Math.round(eptOf(i) / 10) / 100)],
    ['Realisation (₹ 000 per tonne)', [82.0, 68.0, 68.7], F.sales.map((s, i) => r1(s / GB.throughput[i] / 100))],
    ['Finance cost (₹ cr)', [170, 110, 100], A.interest],
  ],
};

const part = V.sotp.parts, ev = part[0], nc = part[1], ncOld = FZ.forecast.dcf.sotp.parts[1];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside), px = M.price.last, mcap = px * sh;
// Working-capital sensitivity: operating working capital at the FY22-26 median (5.3% of sales) instead of FY26's 3.7%.
const wcGap = ((5.3 - F.owcPct) / 100 * F.sales[0] + (5.3 - F.owcPct) / 100 * F.sales[1]) / 2;
const tpWc = Math.round((ev.value + nc.value - wcGap) / sh / 5) * 5;
const gNeed = ((mcap - nc.value) / ev.mult * 10 / 11.5 + (GB.costPerTonne[1] + GB.costPerTonne[2]) / 2) / (GB.bblPerTonne * (GB.fx[1] + GB.fx[2]) / 2);
const out = {
  symbol: 'CHENNPETRO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A windfall CPCL did keep: GRM US$20.4, PAT 2.8x our path. FY27E up ${Math.round((ne[0] / oe[0] - 1) * 100)}%, mid-cycle unchanged: target ₹${n0(V.tp)}, SELL retained`,
  verdict: `A large beat on margin: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path, standalone PAT 13% above consensus. We raise FY27E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% and leave FY28-29E unchanged; the target rises ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on higher FY27 cash. At ₹${n0(px)} that is ${Math.abs(up)}% downside: SELL.`,
  takeaways: [
    `EBITDA ₹${n0(act.ebitda)} cr (₹${n0(ept(act))}/t) against our ₹${n0(est.ebitda)} cr (₹${n0(ept(est))}/t); PAT ₹${n0(act.pat)} cr (EPS ₹${act.eps}), 2.8x our path; standalone PAT ₹2,271 cr beat the ₹2,010 cr consensus by 13%. H1 PAT ₹3,278 cr is already 96% of our old FY27E (₹${n0(old.pat[0])} cr).`,
    'Why: a GRM of US$20.41/bbl (Q1 8.78, Q2FY26 9.04) even with the diesel export levy, on lower volume: throughput 2.59 MMT (98%, one crude unit in planned turnaround), −9% QoQ. Inventory gains are not disclosed (the press suggested they helped), so we do not extrapolate Q2.',
    'The cash did not follow: borrowings rose to ₹2,202 cr (Mar-26 ₹1,964 cr) and cash fell to nil as ~₹3,860 cr went into working capital (payables down, receivables up) and the ₹54 final dividend was paid. Interim dividend ₹25/share.',
    `What changed: FY27E GRM US$12.6 (was 9.0; H2 at US$11), throughput 11.1 MMT (was 11.3), EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr). FY28-29E GRMs stay at US$8.0/7.5, so Sep-28E EBITDA is unchanged; the 2x SOTP rises only through higher Sep-27E net cash.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said CPCL was priced for a windfall it does not keep, because export levies and the refinery transfer price take most of a crack spike. Q2 proved the first half wrong for the quarter: CPCL kept a GRM of US$20.41/bbl after the levies, more than double Q1, and earned ₹12,359 of EBITDA per tonne, three times our mid-cycle. The levy cut on 1-Sep (diesel ₹27 to ₹20/litre) helped, and possibly inventory gains (not disclosed). The second half stands: the price already treats margins like these as permanent.',
    `FY27E: H1 EBITDA ₹4,756 cr (incl. the ₹385 cr Q1 one-off) on 5.438 MMT. For H2 we take 5.66 MMT at Q1's ~108% run rate and a GRM of US$11/bbl (cracks off the Q2 peak but still high on the West Asia disruption; the same H2 view we took for MRPL), ~₹5,700/t. FY27E EBITDA ₹${n0(F.ebitda[0])} cr (+${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}%) and PAT ₹${n0(F.pat[0])} cr, with finance cost raised to ₹225 cr (H1 ₹114 cr). Realisation +55% (was +52%; H1 ₹88,100/t, H2 at Q2's ₹79,400/t), so FY27E revenue barely moves.`,
    `FY28-29E keep GRMs of US$8.0/7.5 (FY22-26 average US$8.6, including the 2022 boom): one peak quarter is not a new mid-cycle, and the levies are reset every fortnight. Higher FY27E profit lifts Sep-27E net cash to ₹${n0(nc.value)} cr (initiation ₹${n0(ncOld.value)} cr), the whole of the target change. That assumes H2 releases ~₹2,750 cr of the working capital H1 absorbed; at the FY22-26 median of 5.3% of sales (FY26: ${r1(F.owcPct)}%), net cash would be ~₹${n0(wcGap)} cr lower and the target ~₹${n0(tpWc)}: SELL either way.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E refining EBITDA ₹${n0(ev.metric)} cr = EV ₹${n0(ev.value)} cr`, Math.round(ev.perShare)],
      ['Plus: net cash', `Sep-27E (½ Mar-27E + ½ Mar-28E) ₹${n0(nc.value)} cr, CBRPL assets at book`, Math.round(nc.perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 2x Sep-28E EV/EBITDA multiple (CPCL's own forward core EV/EBITDA median of 2.6x since 2021, adjusted for the OMC/refiner de-rating): one peak quarter is not evidence on the mid-cycle multiple, and the valuation year does not roll three weeks on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the 23-Oct-2026 close of ₹${n0(px)} (+1.1% on results day, +1.5% on 23-Oct) is ${Math.round(px / V.tp * 100 - 100)}% above it: SELL retained. The price is ~${r1((mcap - nc.value) / ev.metric)}x our mid-cycle Sep-28E EBITDA; at 2x it needs a GRM of ~US$${r1(gNeed)}/bbl in FY28-29E against the FY22-26 average of US$8.6. The DCF is above the price only because it capitalises a ~5% margin on crude-inflated revenue for ever; we prefer the multiple.`,
    scen: [['Bear', SC.bear.tp, '1.5x: GRM ~US$6/bbl, a long shutdown at the single site, CBRPL written down to land'], ['Base', V.tp, '2x Sep-28E, mid-cycle GRM US$7.5-8'], ['Bull', SC.bull.tp, '2.5x: Gulf disruption keeps cracks high and the export levy goes, GRM ~US$9.5-10']],
  },
  risks: [
    'Upside risk to a SELL: cracks stay near Q2 levels for longer or the export levies are withdrawn; each US$1/bbl of GRM is ~₹800 cr of EBITDA at 11.5 MMT.',
    'Inventory: Q2 may have included inventory gains (not disclosed); a fall in crude would reverse them.',
    `Working capital: H1 absorbed ~₹3,860 cr; if H2 does not release it, Sep-27E net cash is lower (target ~₹${n0(tpWc)} at a 5.3% median).`,
    'Single site at Manali: cyclones and unplanned shutdowns; the turnaround\'s end date is not disclosed.',
    'Policy: fortnightly export-levy resets and RTP changes; the CBRPL (Nagapattinam) decision, ₹1,438 cr at book.',
  ],
  estimates,
  keyFinNote: 'FY27E EBITDA includes the ₹385 cr retrospective price revision booked in Q1FY27 (for Mar-26 supplies).',
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and the 30-Sep-2026 balance sheet in the filing (as reported on results day and on Screener.in), a pre-results consensus (Sahi, 22-Oct), the 1-Sep-2026 export-levy revision, and the 23-Oct-2026 close (Screener.in daily series). We found no earnings call for the quarter; commentary is from the results release. Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CHENNPETRO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}; WC sens ${Math.round(wcGap)} cr -> TP ${tpWc}; GRM needed ${r1(gNeed)}`);
