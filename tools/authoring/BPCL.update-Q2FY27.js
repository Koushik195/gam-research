// BPCL Q2FY27 results update (dated 26-Oct-2026, the trading day after the Friday 23-Oct-2026 results).
// Writes data/raw/BPCL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BPCL.json; the old estimates are the initiation's (history.json events[0]) and the old
// quarterly path is read from the frozen initiation model (public/frozen/BPCL.json).
// Usage: node src/model.js BPCL && node tools/authoring/BPCL.update-Q2FY27.js && node src/model.js BPCL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BPCL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BPCL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BPCL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`BPCL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). bharatpetroleum.in refuses automated fetches (HTTP 403), so the
// results and call are taken as reported. Call date: CompoundingAI dates the call 23-Oct-2026, Sovrenn 26-Oct-2026.
const SRC = {
  psu: { t: 'PSU Connect, 23-Oct-2026 (standalone results; board meeting 23-Oct-2026, 16:30-19:00 IST)', url: 'https://www.psuconnect.in/financial/bpcl-q2-results-net-profit-surges-to-4-993-cr-after-q1-loss/67017' },
  icn: { t: 'Indian Chemical News, 24-Oct-2026 (consolidated results, downstream segment result, physicals, LPG buffer)', url: 'https://www.indianchemicalnews.com/petro-chemical/bpcl-q2-fy27-pat-registers-21-drop-to-rs-4863-cr-32395' },
  call: { t: 'BPCL Q2FY27 earnings call (hosted by Antique), as summarised by CompoundingAI and Sovrenn, 26-Oct-2026', url: 'https://compoundingai.in/market-news/bpcl-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn, BPCL Q2FY27 concall summary, 26-Oct-2026', url: 'https://www.sovrenn.com/knowledge/bharat-petroleum-corporation-q2-fy27-concall-rs-4-993-cr-standalone-pat-saf-project-launch-outlook' },
  icici: { t: 'ICICI Securities Q2FY27 OMC preview (standalone PAT ~₹4,520 cr), via PSU Connect, 23-Sep-2026', url: 'https://www.psuconnect.in/market/iocl-bpcl-hpcl-q2-recovery-2026-14-470-cr-combined-profit-likely' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue net of excise; EBITDA = operating profit) and daily close for 26-Oct-2026', url: 'https://www.screener.in/company/BPCL/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation said Q2-Q4
// needed ~₹5,700/t of downstream EBITDA every quarter, a flat path). Other income: FY27E ₹4,800 cr less Q1's ₹1,650 cr
// before the ₹1,885 cr FCTR gain; PAT = (EBITDA + other income - finance cost - D&A) x (1 - 26%). Consolidated, ₹ cr.
const q1 = { rev: 151277, ebitda: -4055, oi: 3535, oiCore: 1650, int: 627, dep: 2069, pbt: -3216, pat: -1873, sa: -3962 };
const est = { rev: (OF.sales[0] - q1.rev) / 3, ebitda: (OF.ebitda[0] - q1.ebitda) / 3, oi: (OF.otherIncome[0] - q1.oiCore) / 3, int: (OF.interest[0] - q1.int) / 3, dep: (OF.dep[0] - q1.dep) / 3 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
const act = { rev: 149080, ebitda: 8973, oi: 675, int: 991, dep: 2097, pbt: 6560, pat: 4863, sa: 4993 };
act.eps = act.pat / sh;
const y = { rev: 104946, ebitda: 9761, oi: 1375, int: 833, dep: 1958, pbt: 8345, pat: 6191, sa: 6443 }; y.eps = y.pat / sh;
q1.eps = q1.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: null, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JVs (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oiCore, f: 'n0', note: 'Q1 before the ₹1,885 cr FCTR gain' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: null, f: 'n2' },
    { k: 'Standalone PAT (₹ cr)', a: act.sa, e: null, c: 4520, y: y.sa, q: null, f: 'n0', note: 'Consensus = ICICI Securities preview' },
  ],
  note: `Consolidated unless stated; revenue net of excise (Screener; reported revenue from operations ₹1,57,818 cr, +30% YoY). GAM est. = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (EBITDA ₹${n0(est.ebitda)} cr a quarter, ~₹5,700/t of downstream EBITDA), other income ex-Q1's FCTR gain, tax 26%. Finance cost ₹991 cr vs our ₹${n0(est.int)} cr (Q1 ₹627 cr). EPS on ${r1(sh)} cr shares outside the BPCL treasury trust. Q1FY27 was a loss (EBITDA ₹(4,055) cr, PBT ₹(3,216) cr, PAT ₹(1,873) cr, EPS ₹(${Math.abs(q1.eps).toFixed(2)}), standalone PAT ₹(3,962) cr), so QoQ change is not meaningful. Q2 revenue includes ₹1,899 cr of LPG compensation (three monthly instalments). Consensus for standalone PAT only.`,
  src: [SRC.scr, SRC.psu, SRC.icn, SRC.icici],
};

// ops.verticals / ops.geos: the page's two growth tables (headed "QoQ CC / YoY CC" for IT; here plain QoQ % / YoY %).
const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['Domestic market sales (13.47 MMT)', g(13.47, 13.62), 6.3],
    ['Export sales (0.59 MMT)', null, 64],
    ['Refinery throughput (10.41 MMT)', g(10.41, 10.15), 6],
    ['Bulk gas sales, H1 (979 TMT)', null, 53],
  ],
  geos: [
    ['Revenue, consolidated net of excise', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['Downstream segment result (₹7,067 cr)', null, -13],
    ['PAT, standalone (₹4,993 cr)', null, g(4993, 6443)],
    ['PAT, consolidated (₹4,863 cr)', null, g(4863, 6191)],
  ],
  kpis: [
    ['GRM, US$/bbl', '32.5 gross / ~14 net', '~17 net', 'Net of special additional excise duty (SAED) on exports'],
    ['Capacity utilisation (%)', '117-118', '~115', 'Distillate yield 84.4%'],
    ['LPG under-recovery (₹/cylinder)', '~290', '~507', 'Jul 490, Aug 179, Sep 199; Oct ~245 and Nov ~328 expected'],
    ['Cumulative LPG under-recovery (₹ cr)', '17,334', '12,319 (Mar-26)', 'After ₹3,797 cr of compensation booked in H1; ₹633 cr/month support ends Oct-2026'],
    ['MTM loss on spread derivatives (₹ cr)', '~1,200-1,300', '-', 'Hedging item, per the call summary'],
    ['Standalone gross borrowings (₹ cr)', '15,246', '17,396', 'Net ~₹7,106 cr; debt/equity 0.16 (0.19)'],
    ['Capex (₹ cr)', '~9,300', '4,430', 'H1 ₹13,749 cr vs FY27 target ₹25,000 cr (+5-10% possible)'],
    ['Retail outlets', '25,592', '25,485', '~1,000 a year; up to 3,000 over three years'],
    ['Russian crude in procurement (%)', '37', '-', 'Spot crude 67% of procurement'],
  ],
  src: [SRC.call, SRC.sov, SRC.icn],
};

const quotes = [
  ['Management (call summary)', 'Lower LPG under-recoveries provided some relief to marketing margin during the quarter; the softening of Saudi CP prices during Q2 cut the average under-recovery to about ₹290 per cylinder from about ₹507 in Q1.', 'call'],
  ['Management (call summary)', 'Marketing profitability was near normal but slightly lower; the Government\'s ~₹632 cr a month of LPG support ends in October 2026 and further support is uncertain.', 'call'],
  ['MD & CEO', 'We expect MS volume growth at similar levels to previous years of 5% to 6% despite EV penetration improvements.', 'sov'],
  ['V R K Gupta, Director (Finance)', 'The SAF project Phase 1 will commission in January 2027 at Mumbai Refinery to support India\'s blending requirement.', 'sov'],
  ['Management (call summary)', 'FY27 capex target ₹25,000 cr "may increase by 5-10%"; ₹40,000-45,000 cr guided for FY28-FY29, with the Andhra Pradesh refinery added after FID. Bina petchem commissioning mid-FY28 with "no revision to schedule"; Mozambique first gas mid-2028.', 'sov'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Downstream EBITDA (₹/t of domestic sales)', [3600, 5400, 5500], [3900, 5400, 5500]],
    ['Domestic sales volume growth (%)', [1.5, 3, 3], [3, 3, 3]],
    ['Realisation growth (%)', [22, -9, 1], [27, -9, 1]],
    ["Capex (₹ '000 cr)", [26, 30, 30], F.capex.map(v => v / 1000)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), so = V.blend.methods.find(m => m.key === 'sotp');
const out = {
  symbol: 'BPCL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Back in profit on LPG relief and US$32 cracks; FY27E up 9%, but the support ends in October. Target ₹295 unchanged, HOLD',
  verdict: `A beat: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path, PAT ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr). We raise FY27E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% and leave FY28-29E broadly unchanged; higher capex offsets the better FY27 in net debt, so the target stays ₹${n0(V.tp)}. At ₹${r1(M.price.last)} that is ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Consolidated EBITDA ₹${n0(act.ebitda)} cr (Q1: ₹(4,055) cr) and PAT ₹${n0(act.pat)} cr (−21% YoY), ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% and ${Math.round((act.pat / est.pat - 1) * 100)}% above our path; standalone PAT ₹4,993 cr was ~10% above the ICICI Securities preview (₹4,520 cr).`,
    'Why: gross GRM US$32.5/bbl (~US$14 after the export duty), LPG under-recovery down to ~₹290/cylinder (Q1 ₹507) and three ₹633 cr compensation instalments; downstream EBITDA ~₹6,800/t, ~₹5,400/t without the compensation. Other income (₹675 cr) and a higher finance cost (₹991 cr) held PAT back.',
    'Volumes were good: domestic sales 13.47 MMT (+6.3% YoY), exports +64%, throughput 10.41 MMT at ~118% utilisation. Standalone gross debt fell to ₹15,246 cr (Q1 ₹17,396 cr).',
    'What did not change: the compensation ends in October, LPG losses are guided up again (₹245-328/cylinder in Oct-Nov) and the LPG buffer is ₹17,334 cr. Capex rises to ₹40-45k cr a year in FY28-29 with the Andhra refinery. We lift FY27E only and keep the 4x EV/EBITDA SOTP.',
  ],
  results, ops, quotes,
  view: [
    'The initiation said Q1 was the trough and that Q2-Q4 needed ~₹5,700/t of downstream EBITDA as LPG losses fell and the compensation accrued. Q2 delivered ~₹6,800/t, helped by very strong gross cracks and the compensation; marketing was "near normal but slightly lower" after the May retail price increases.',
    `We raise FY27E downstream EBITDA to ₹3,900/t (was ₹3,600): H1 is in hand (~₹5,250 cr after Q1's loss) and we assume ~₹5,500/t in H2 plus the last (October) instalment. Volume growth goes to 3% (H1 +3.2%) and realisation to +27% (H1 ~₹1.11 lakh/t). FY27E EBITDA rises ${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% to ₹${n0(F.ebitda[0])} cr and PAT ${Math.round((F.pat[0] / old.pat[0] - 1) * 100)}% to ₹${n0(F.pat[0])} cr, after lower other income (₹4,500 cr) and higher finance cost (₹3,500 cr).`,
    'FY28-29E stay at ₹5,400 / 5,500/t: Q2\'s underlying ~₹5,400/t is the evidence for them, not a reason to go higher, because the Q2 crack spike and the compensation do not recur. Capex goes to ₹35,000 cr in FY28-29E (was ₹30,000 cr; guidance ₹40-45k cr with the Andhra refinery), with ₹300-400 cr more interest; the extra net debt offsets the better FY27 cash flow, so the target is unchanged.',
  ],
  valuation: {
    rows: [
      ['SOTP EV/EBITDA (primary)', '4x Sep-28E downstream EBITDA, less Sep-27E net debt, plus BPRL E&P assets at invested value and listed stakes at 30-Sep market less 20%', Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method, the 4x multiple (BPCL's own forward EV/EBITDA median since 2021, adjusted for the OMC/refiner de-rating) and the 30-Sep-2026 marks on Petronet, IGL and Oil India; one quarter does not change the evidence. Target ₹${n0(V.tp)} (unchanged), ${r1(V.upside)}% above the 26-Oct-2026 close of ₹${r1(M.price.last)} (up 3% on the day from ₹281.95). The P/E and DCF cross-checks are lower because they do not add the E&P assets and listed stakes.`,
    scen: [['Bear', SC.bear.tp, '3x: crude >US$90 with frozen retail prices, LPG losses uncompensated, Bina slips'], ['Base', V.tp, '4x Sep-28E SOTP'], ['Bull', SC.bull.tp, '4.5x: cracks stay high, marketing margins normal, LPG buffer compensated']],
  },
  risks: [
    'Downside: crude rises with retail prices frozen; LPG under-recovery climbs after the compensation ends in October.',
    'Downside: the ₹17,334 cr LPG buffer is not compensated; SAED on exports stays or rises.',
    'Downside: capex overruns (Bina, Andhra refinery) lift debt faster than we model.',
    'Upside: gross cracks stay above US$30/bbl, or retail prices are raised again.',
    'Upside: further LPG compensation, or listed stakes and Mozambique re-rated.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, the Q2FY27 earnings call (as summarised by CompoundingAI and Sovrenn), results-day news, a pre-results broker preview and the 26-Oct-2026 close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BPCL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
