// HPCL (HINDPETRO) Q2FY27 results update (dated 23-Oct-2026, the trading day after the Thursday 22-Oct-2026 results).
// Writes data/raw/HINDPETRO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/HINDPETRO.json; the old estimates are the initiation's (history.json events[0]) and the old
// quarterly path is read from the frozen initiation model (public/frozen/HINDPETRO.json).
// Usage: node src/model.js HINDPETRO && node tools/authoring/HINDPETRO.update-Q2FY27.js && node src/model.js HINDPETRO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDPETRO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDPETRO.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'HINDPETRO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`HINDPETRO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const br = v => (v < 0 ? `(${n0(-v)})` : n0(v));

// Sources (all public by the 23-Oct-2026 close). The results were filed on 22-Oct-2026 after market hours; the call was
// held on 23-Oct-2026 (Sovrenn's summary, 23-Oct-2026). No verbatim transcript was available: call points are summaries.
const SRC = {
  psu: { t: 'PSU Watch, 22-Oct-2026 20:20 IST (standalone and consolidated results, physicals, LPG buffer, debt)', url: 'https://psuwatch.com/amp/story/newsupdates/hpcl-q2-net-profit-falls-9-to-rs-3483-cr-h1-swings-to-rs-8044-cr-loss' },
  pio: { t: 'The Pioneer, 22-Oct-2026 (consolidated PAT, GRM, marketing losses)', url: 'https://dailypioneer.com/india/hpcl-quarter-profit-falls-6-on-fuel-losses' },
  icn: { t: 'Indian Chemical News, 23-Oct-2026 (refinery-wise throughput, sales, HRRL rating and refinancing)', url: 'https://www.indianchemicalnews.com/general/lite/hpcl-posts-rs-3483-crore-q2-profit-amid-west-asia-crisis-32379' },
  call: { t: 'HPCL Q2FY27 earnings call, 23-Oct-2026, as summarised by Sovrenn (23-Oct-2026 22:17 IST)', url: 'https://www.sovrenn.com/knowledge/hindustan-petroleum-corporation-q2-fy27-concall-45-50-000-cr-debt-refinancing-outlook' },
  icici: { t: 'ICICI Securities Q2FY27 OMC preview (HPCL standalone PAT ~₹2,647 cr), via PSU Connect, 23-Sep-2026', url: 'https://www.psuconnect.in/market/iocl-bpcl-hpcl-q2-recovery-2026-14-470-cr-combined-profit-likely' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue net of excise; EBITDA = operating profit) and the 23-Oct-2026 close', url: 'https://www.screener.in/company/HINDPETRO/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation said Q2-Q4
// needed ~₹5,000/t of EBITDA every quarter, a flat path). Same for other income, finance cost and D&A. The initiation set
// FY27E tax at 0% only because the full year was a loss; a profitable quarter is taxed at 25.2%. Consolidated, ₹ cr.
const q1 = { rev: 140584, ebitda: -16122, oi: 648, int: 818, dep: 1878, pbt: -18170, pat: -12265, eps: -57.64 };
const est = { rev: (OF.sales[0] - q1.rev) / 3, ebitda: (OF.ebitda[0] - q1.ebitda) / 3, oi: (OF.otherIncome[0] - q1.oi) / 3, int: (OF.interest[0] - q1.int) / 3, dep: (OF.dep[0] - q1.dep) / 3 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const act = { rev: 134407, ebitda: 9048, oi: 935, int: 1259, dep: 1904, pbt: 6820, pat: 3625, eps: 17.04, sa: 3483 };
const y = { rev: 100856, ebitda: 6852, oi: 715, int: 824, dep: 1612, pbt: 5131, pat: 3859, eps: 18.14, sa: 3830 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: null, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JVs (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: null, f: 'n2' },
    { k: 'Standalone PAT (₹ cr)', a: act.sa, e: null, c: 2647, y: y.sa, q: null, f: 'n0', note: 'Consensus = ICICI Securities preview' },
  ],
  note: `Consolidated unless stated; revenue net of excise (Screener; reported revenue from operations ₹1,39,114 cr, +26% YoY). GAM est. = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (EBITDA ₹${n0(est.ebitda)} cr a quarter, ~₹5,000/t), tax 25.2%. Q1FY27 was a loss (EBITDA ₹${br(q1.ebitda)} cr, PBT ₹${br(q1.pbt)} cr, PAT ₹${br(q1.pat)} cr, EPS ₹(57.64)), so QoQ change is not meaningful. Finance cost ₹1,259 cr vs our ₹${n0(est.int)} cr (Q1 ₹818 cr). Tax was ₹3,195 cr (47% of PBT), all deferred, against Q1's ₹5,905 cr credit: at 25.2% PAT would have been ~₹5,100 cr. Consensus for standalone PAT only.`,
  src: [SRC.scr, SRC.psu, SRC.pio, SRC.icici],
};

const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['Market sales incl. exports (12.73 MMT)', null, 5.5],
    ['Domestic sales (11.71 MMT)', null, 4.9],
    ['Petrol + diesel (7.78 MMT)', null, 10],
    ['Exports (1.02 MMT)', null, g(1.02, 0.91)],
    ['Refinery throughput (6.20 MMT)', g(6.20, 6.52), -5.6],
    ['Pipeline throughput (6.99 MMT)', null, 14.2],
  ],
  geos: [
    ['Revenue, consolidated net of excise', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['EBITDA, consolidated (₹9,048 cr)', null, g(act.ebitda, y.ebitda)],
    ['PBT, consolidated (₹6,820 cr)', null, g(act.pbt, y.pbt)],
    ['PAT, standalone (₹3,483 cr)', null, g(3483, 3830)],
    ['PAT, consolidated (₹3,625 cr)', null, g(act.pat, y.pat)],
  ],
  kpis: [
    ['GRM, US$/bbl (before export cess/SAED)', '32.15', 'Q2FY26: 8.80', 'H1 US$27.89; Q2 EBITDA ~₹7,100/t of sales'],
    ['Capacity utilisation (%)', '100.4', '~107 (Q1)', 'Visakh 3.60 MMT at 95%, Mumbai 2.60 MMT at 109%'],
    ['Unrecognised LPG buffer (₹ cr)', '18,049', '~16,410 (Jun-26)', '₹12,799 cr at Mar-26; Q2 LPG under-recovery ~₹500 cr (call)'],
    ['LPG compensation booked (₹ cr)', '3,960 (H1)', '-', 'Six instalments of the ₹7,920 cr package, in sales; ~₹660 cr a month (call)'],
    ['Share of JV/associate profit (₹ cr)', '473', '29 (Q1)', 'HMEL, MRPL on high cracks; HRRL ramping up'],
    ['Standalone debt (₹ cr)', '65,458', '72,597 (Jun-26)', 'D/E 1.38x (1.52x); consolidated ₹68,855 cr'],
    ['Capex (₹ cr)', '2,085', '1,734 (Q1)', 'H1 ₹3,819 cr vs the ₹9,700 cr FY27 cap'],
    ['H1 operating cash flow (₹ cr)', '(7,832)', '19,100 (H1FY26)', 'Inventories ₹45,354 cr (Mar-26: 39,409)'],
    ['HRRL (Barmer) utilisation', '55-60%', '-', 'Target 8-9 MMTPA run rate by end-Q3; CRISIL AA+'],
  ],
  src: [SRC.psu, SRC.icn, SRC.call],
};

const quotes = [
  ['HPCL results statement', 'A "resilient and robust performance by the Refineries and the Marketing divisions", while "suppressed marketing margins on certain petroleum products" weighed on April-September profitability.', 'psu'],
  ['Management (call summary)', 'Q2 LPG under-recovery was about ₹500 cr; November under-recovery is running at ₹327 a cylinder (clarified as ₹340); current compensation is about ₹660 cr a month.', 'call'],
  ['Management (call summary)', 'The Visakh residue upgradation unit is adding ~US$0.7/bbl to GRM this month with 40-50% of the expected benefit realised; stabilisation in December and full benefit by March-April 2027.', 'call'],
  ['CFO (call summary)', 'The Rajasthan refinery (HRRL) ran at 55-60% in Q2 and should be at full steam by the end of Q3, stabilising in December; its GRM is ~US$16/bbl now and expected above US$20 after December.', 'call'],
  ['Management (call summary)', 'HRRL loan agreements of ₹45,000-50,000 cr were signed at end-September, effective 3-Oct, at 105 bp lower rates (₹470-500 cr a year), without HPCL corporate guarantees.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.eps, ne = F.pat.map(p => p / sh);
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
    ['EBITDA per tonne of market sales (₹)', [700, 4300, 4500], [1480, 4300, 4500]],
    ['Market sales volume growth (%)', [2, 3, 3], [3, 3, 3]],
    ['Realisation growth (%)', [16, -7, 1], [20, -9, 1]],
    ["Finance cost (₹ '000 cr)", [3.8, 3.6, 3.4], F.interest.map(v => v / 1000)],
    ["Other income incl. JVs (₹ '000 cr)", [2.6, 2.75, 3.2], F.otherIncome.map(v => v / 1000)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), so = V.blend.methods.find(m => m.key === 'sotp');
const P = V.sotp.parts;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'HINDPETRO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record US$32 GRM pulls HPCL back into profit; FY27E loss much smaller. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), upgraded to ${rating}`,
  verdict: `A beat: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path, PAT ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr) despite a 47% deferred-tax charge. We cut the FY27E loss to ₹${n0(-F.pat[0])} cr (was ₹${n0(-old.pat[0])} cr) and keep FY28-29E broadly unchanged; the smaller loss lowers net debt, so the target rises to ₹${n0(V.tp)}. At ₹${r1(M.price.last)} that is ${V.upside < 0 ? `a ${r1(-V.upside)}% downside` : `${r1(V.upside)}% upside`}: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Consolidated EBITDA ₹${n0(act.ebitda)} cr (Q1: ₹${br(q1.ebitda)} cr), ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path; PAT ₹${n0(act.pat)} cr (−6% YoY) was ${Math.round((act.pat / est.pat - 1) * 100)}% above it and standalone PAT ₹3,483 cr was ${Math.round((3483 / 2647 - 1) * 100)}% above the ICICI Securities preview (₹2,647 cr).`,
    'Why: a record GRM of US$32.15/bbl (Q2FY26: 8.80), smaller LPG losses (~₹500 cr; buffer up ~₹1,640 cr to ₹18,049 cr), six months of compensation (₹3,960 cr in H1) and JV profits of ₹473 cr. EBITDA was ~₹7,100/t of sales even with marketing margins still "suppressed".',
    'Volumes were good: market sales 12.73 MMT (+5.5% YoY), petrol and diesel +10%; refinery run 6.20 MMT (100%), down 5% QoQ with Visakh at 95%. Standalone debt fell to ₹65,458 cr (June ₹72,597 cr), but H1 operating cash flow was negative.',
    'What did not change: crude is above US$100, retail prices are frozen and November LPG losses are rising again (₹327-340/cylinder). HRRL and the Visakh residue upgrade ramp up through Q3-Q4. We raise FY27E only and keep the 3.5x EV/EBITDA SOTP.',
  ],
  results, ops, quotes,
  view: [
    'The initiation called Q1 the trough and assumed Q2-Q4 at ~₹5,000/t of EBITDA as LPG losses fell. Q2 delivered ~₹7,100/t, mainly through a record refining margin that HPCL\'s marketing-heavy model (sales twice its refining) normally cannot fully capture; marketing was still loss-making on some products.',
    `We raise FY27E EBITDA to ₹1,480/t (was ₹700): H1 is in hand at ₹(7,074) cr and we assume ~₹5,500/t in H2 (27.1 MMT), below Q2 because GRMs should ease from US$32 and November LPG losses are climbing. Volume growth goes to 3% (H1 +2.9%) and realisation to +20% (H1 ~+26%). FY27E EBITDA rises to ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr); with higher other income (₹3,400 cr) and finance cost (₹4,400 cr), the FY27E loss narrows to ₹${n0(-F.pat[0])} cr (was ₹${n0(-old.pat[0])} cr).`,
    'FY28-29E stay at ₹4,300 / 4,500/t: one record-GRM quarter is not a new mid-cycle, and the Q3 set-up (US$100+ crude, frozen prices) is the risk the initiation flagged. Realisation falls 9% in FY28E (was 7%) from the higher FY27 base; finance cost is ₹300 cr higher in FY28E. The target rises because the smaller FY27 loss cuts Sep-27E net debt by ~₹4,900 cr (₹23 a share); FY28-29E EPS are within 1% of the initiation.',
  ],
  valuation: {
    rows: [
      ['SOTP EV/EBITDA (primary)', `3.5x Sep-28E EBITDA ₹${n0(P[0].metric)} cr = ₹${Math.round(P[0].perShare)}; less Sep-27E net debt ₹${Math.round(-P[1].perShare)}; listed stakes ₹${Math.round(P[2].perShare)}; HRRL loan ₹${Math.round(P[3].perShare)}`, Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method, the 3.5x multiple (HPCL's own forward core EV/EBITDA median since 2021, adjusted for the OMC/refiner de-rating) and the 30-Sep-2026 marks on MRPL and Oil India; three weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(-V.upside)}% below the 23-Oct-2026 close of ₹${r1(M.price.last)}: inside the −5% to +15% HOLD band, so we upgrade from SELL. The P/E cross-check is lower because it ignores the HRRL loan and listed stakes; the DCF is higher because it capitalises a mid-cycle margin we do not yet see.`,
    scen: [['Bear', SC.bear.tp, '2x: crude stays >US$90 with frozen prices, LPG buffer uncompensated, HRRL slow'], ['Base', V.tp, '3.5x Sep-28E SOTP'], ['Bull', SC.bull.tp, '4x: cracks hold, marketing margins normalise, LPG buffer compensated, HRRL at full run']],
  },
  risks: [
    'Downside: Brent stays above US$100 with retail prices frozen into state elections; November LPG losses (₹327-340/cylinder) persist.',
    'Downside: the ₹18,049 cr LPG buffer is not compensated, or monthly support (~₹660 cr) stops.',
    'Downside: HRRL or the Visakh residue upgrade stabilise later; debt (D/E 1.38x) stays high.',
    'Upside: refining cracks stay near Q2 levels, or retail prices are raised; GRM before export duty/SAED may overstate the net benefit.',
    'Upside: compensation of the LPG buffer, a faster HRRL ramp-up (GRM above US$20 from Q4).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results, the 23-Oct-2026 earnings call (as summarised by Sovrenn; no transcript was available), results-day news, a pre-results broker preview and the 23-Oct-2026 close (Screener.in price series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HINDPETRO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
