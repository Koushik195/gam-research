// CG Power Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and call).
// Writes data/raw/CGPOWER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/CGPOWER.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js CGPOWER && node tools/authoring/CGPOWER.update-Q2FY27.js && node src/model.js CGPOWER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CGPOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CGPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`CGPOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 26-Oct-2026). Results and the call were on 23-Oct-2026.
const SRC = {
  pr: { t: 'CG Power Q2FY27 results press release, 23-Oct-2026, as reported by Equitybulls (23-Oct-2026)', url: 'https://www.equitybulls.com/news/377573' },
  seg: { t: 'Electrical Mirror, 23-Oct-2026 (standalone segment revenue, PBIT, orders; CEO statement)', url: 'https://electricalmirror.net/cg-power-reports-32-revenue-growth-and-46-pat-growth-in-q2-fy27/' },
  call: { t: 'CG Power Q2FY27 earnings call, 23-Oct-2026 (Amar Kaul, CEO & MD; Sushil Todi, CFO), as summarised by Cofacto/CompoundingAI', url: 'https://compoundingai.in/market-news/cgpower-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income) and daily closing price', url: 'https://www.screener.in/company/CGPOWER/consolidated/' },
};

// GAM's implied Q2 estimate: each consolidated segment's Q2FY26 revenue grown at the initiation's FY27E rate
// (Power +30%, Industrial +9%, Semiconductors +19.3%, Others +8%, eliminations ~-Rs2 cr), at the FY27E segment
// EBITDA margins (23.5% / 9.8% / -20% / 19%) less a quarter of the Rs240 cr reconciling item; other income
// Rs80 cr (a quarter of FY27E ~Rs320 cr), depreciation Rs57 cr (Q1 Rs54 cr plus capitalisation), interest Rs4 cr,
// tax 26.5%; EPS on 157.44 cr shares.
const q2fy26s = { pw: 1254.49, in: 1533.33, sm: 127.89, ot: 7.44 };
const est = { pw: q2fy26s.pw * 1.30, in: q2fy26s.in * 1.09, sm: q2fy26s.sm * 1.193, ot: q2fy26s.ot * 1.08, el: -2.1 };
est.rev = est.pw + est.in + est.sm + est.ot + est.el;
est.ebitda = est.pw * 0.235 + est.in * 0.098 + est.sm * -0.20 + est.ot * 0.19 - 60;
est.pbt = est.ebitda + 80 - 57 - 4; est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / 157.44;
const act = { rev: 3802, ebitda: 540, oi: 82, pbt: 559, pat: 409, eps: 2.62 };
const q1 = { rev: 3281, ebitda: 397, pbt: 423, pat: 308, eps: 1.99 };
const q2fy26 = { rev: 2923, ebitda: 377, pbt: 388, pat: 284, eps: 1.82 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = Q2FY26 consolidated segment revenue grown at the initiation's FY27E rates (Power +30%, Industrial +9%, Semiconductors +19%) at FY27E segment margins, less a quarter of the reconciling item; other income ₹80 cr, tax 26.5%. EBITDA excludes other income (Screener basis); the company's reported EBITDA, which includes it, was ₹621 cr (16.3%). No pre-results consensus was found.`,
  src: [SRC.pr, SRC.scr],
};

// Segment figures are standalone (as disclosed in the release); Power Systems is essentially all standalone.
const seg = { pwRev: 1769, pwRevPy: 1254, pwRevQ1: 1398.24, pwPbit: 443, pwPbitPy: 260, inRev: 1738, inRevPy: 1395, inPbit: 164, inPbitPy: 135 };
const ops = {
  verticals: [
    ['Power Systems revenue', r1((seg.pwRev / seg.pwRevQ1 - 1) * 100), r1((seg.pwRev / seg.pwRevPy - 1) * 100)],
    ['Industrial Systems revenue (standalone)', null, r1((seg.inRev / seg.inRevPy - 1) * 100)],
    ['Power Systems PBIT', r1((seg.pwPbit / 324.09 - 1) * 100), r1((seg.pwPbit / seg.pwPbitPy - 1) * 100)],
    ['Industrial Systems PBIT (standalone)', null, r1((seg.inPbit / seg.inPbitPy - 1) * 100)],
  ],
  geos: [
    ['Order intake (consolidated)', r1((8485 / 5211 - 1) * 100), 78],
    ['Order backlog (consolidated)', r1((23646 / 18965 - 1) * 100), 58],
    ['Power Systems backlog (standalone)', r1((18964 / 14434 - 1) * 100), 81],
    ['Industrial Systems intake (standalone)', null, 12],
  ],
  kpis: [
    ['Power Systems revenue / PBIT (₹ cr)', `${n0(seg.pwRev)} / ${seg.pwPbit}`, '1,398 / 324', 'PBIT margin 25.0% (Q1 23.2%, Q2FY26 20.7%)'],
    ['Industrial Systems revenue / PBIT (₹ cr, standalone)', `${n0(seg.inRev)} / ${seg.inPbit}`, '', 'PBIT margin 9.4% (+60 bp QoQ; Q2FY26 9.7%)'],
    ['Power Systems order intake (₹ cr)', '6,258', '3,106', 'Utilities, AI and data centres; management: not recurring'],
    ['Consolidated order intake / backlog (₹ cr)', '8,485 / 23,646', '5,211 / 18,965', 'Backlog ~1.5x FY27E revenue'],
    ['Export order inflow', '~+200% YoY', '', 'Share not disclosed (call)'],
    ['Other income (₹ cr)', String(act.oi), '84', 'Treasury on QIP proceeds'],
    ['ROCE, annualised incl. QIP cash (%)', '25', '', 'Standalone 27%'],
    ['Core capex FY27 (₹ cr)', '~1,000', '', 'H1 ₹550-600 cr; FY28 ₹700-800 cr; OSAT ~₹2,000 cr of ₹7,500 cr deployed'],
  ],
  src: [SRC.seg, SRC.call, SRC.scr],
};

const quotes = [
  ['Amar Kaul, Group CEO & MD (results statement)', 'This is an exceptional quarter for us, with standalone revenues growing by 32% YoY.', 'seg'],
  ['Management, Q2FY27 call', 'Power Systems intake came from utility companies, AI and data centres, and the inflow is not recurring.', 'call'],
  ['Management, Q2FY27 call (paraphrased)', 'Further Power Systems margin gains must come from internal efficiency: customers have a threshold beyond which they will not go.', 'call'],
  ['Management, Q2FY27 call (paraphrased)', 'Industrial margins should improve at least 50-60 bp every quarter; railways stay flat or down for about a year.', 'call'],
  ['Management, Q2FY27 call (paraphrased)', 'CG Semi G2 targets qualification from mid-FY28, with commercial production toward end-FY28 or FY29.', 'call'],
  ['Sushil Todi, CFO', 'Guidance, we don\'t give that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Power Systems revenue growth (%)', [30, 30, 22], [38, 32, 22]],
    ['Power Systems EBITDA margin (%)', [23.5, 22.7, 21.7], [25.0, 23.8, 22.5]],
    ['Industrial Systems revenue growth (%)', [9, 11, 11], [13, 11, 11]],
    ['Semiconductors revenue growth (%)', [19.3, 100, 83.3], [19.3, 50, 70]],
    ['Semiconductors EBITDA margin (%)', [-20, -3, 8], [-20, -12, -2]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'CGPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Power Systems runs hot: 25% margin and a record order book. FY27-28E EPS up 9-12%, OSAT later; HOLD, TP ₹870',
  verdict: `A clear beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr, on Power Systems revenue (+41%) and margin (25%). We raise FY27E/FY28E EPS by ${ch(0)}%/${ch(1)}% but only ${ch(2)}% for FY29E as the OSAT ramp slips a year; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+30% YoY, +16% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path; EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%, +130 bp YoY, ex other income); PAT ₹${n0(act.pat)} cr (+44%).`,
    'Power Systems did it: revenue ₹1,769 cr (+41%), PBIT 25.0% (+430 bp), intake ₹6,258 cr, backlog ₹18,964 cr (+81%). Sehore shipped its first transformer in September; exports inflow ~3x.',
    'Industrial Systems (standalone) +25% on motor price increases; PBIT 9.4%, rising 50-60 bp a quarter per management, but railways stay weak and Kavach certification is still pending.',
    'What changed: Power growth and margins higher (FY27E +38%, EBITDA 25%), Industrial FY27E growth 13%; but CG Semi G2 now qualifies from mid-FY28 with commercial output end-FY28/FY29, so we cut OSAT revenue and push its breakeven out. The 64x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation said the stock already priced in Power Systems at peak: the quarter shows the peak is higher and later than we assumed. Segment PBIT of 25% (from 21.9% in FY26) came with 41% growth, and the backlog of ₹18,964 cr is ~2.7x FY27E Power revenue, so FY27-28 revenue is largely booked. We still expect margins to fade from FY28 as industry transformer capacity rises; management itself points to price thresholds.',
    'Industrial is recovering on price, not volume: LT motor prices are up 30%+ in a year and management sees no further increases. We raise FY27E growth to 13% and keep the margin path (EBITDA 9.8-11.3%).',
    `Semiconductors are the offset. G2 slips from end-CY26 to qualification in mid-FY28, so we cut FY28-29E segment revenue and keep it loss-making to FY29E (EBITDA -12% / -2%). Net: EPS FY27E ₹${r1(ne[0])} (was ₹${r1(oe[0])}), FY28E ₹${r1(ne[1])} (₹${r1(oe[1])}), FY29E ₹${r1(ne[2])} (₹${r1(oe[2])}).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (64x P/E on Sep-28E EPS, from the street's segment P/E methods and CG Power's own forward-P/E history at initiation): the quarter raises earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)} (23-Oct: ₹813.35). The DCF (₹${n0(dcf.value)}) still says the price needs decades of high growth. Pre-results broker targets we found (MOSL ₹975, Nomura ₹1,100, Emkay ₹925, all Jul-2026) are above ours; we found no post-results revisions.`,
    scen: [['Bear', SC.bear.tp, '51.5x: transformer pricing normalises, T&D ordering pauses, OSAT losses persist'], ['Base', V.tp, '64x Sep-28E'], ['Bull', SC.bull.tp, '71x: Power pricing holds through FY29, exports ~25% of orders, OSAT turns profitable sooner']],
  },
  risks: [
    'Transformer and switchgear margins: industry capacity additions (and Chinese bidders) could pull Power Systems back toward 20% faster than our fade.',
    'Order-intake normalisation: management calls Q2 intake non-recurring; a slower T&D or data-centre ordering cycle hits FY29 growth.',
    'Semiconductors: further G2 delays, customer qualification and Renesas off-take; ~₹5,500 cr of the OSAT outlay still to be spent.',
    'Railways and Kavach: certification slippage could see orders lapse and be re-tendered.',
    'Valuation: at ~60x+ earnings the stock is exposed to any de-rating of Indian power-equipment names.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results release and earnings call (via results-day reports), and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CGPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
