// Grasim Industries Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026 results and call).
// Two modes:
//   node tools/authoring/GRASIM.update-Q2FY27.js --assumptions   revises data/raw/GRASIM/research/assumptions.json (drivers with
//        _q2Why notes, listed stakes re-marked to the 16-Nov-2026 close, AV Group charge, holding-company discount re-applied to
//        the current model's look-through value). Run twice with a model build in between: build -> --assumptions -> build ->
//        --assumptions -> build (the second pass only refreshes the discount line).
//   node tools/authoring/GRASIM.update-Q2FY27.js                 writes data/raw/GRASIM/research/updates/Q2FY27.json from the model.
// Model is STANDALONE (Grasim's own businesses); subsidiaries enter through dividends and the SOTP.
// Do NOT run tools/authoring/GRASIM.js after this: it rewrites the 30-Sep-2026 initiation text and the 30-Sep SOTP.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRASIM', 'research'), AF = path.join(RD, 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'GRASIM.json');
const DATE = '2026-11-16';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// 16-Nov-2026 closes (Screener.in daily series, NSE), used to re-mark the listed stakes.
const PX = { GRASIM: 3084.4, ULTRACEMCO: 12270, ABCAPITAL: 408.5, HINDALCO: 923.3, IDEA: 12.53, ABFRL: 38.34, ABLBL: 77.29 };
const PX30 = { ULTRACEMCO: 10956, ABCAPITAL: 380.6, HINDALCO: 941.8, IDEA: 12.95, ABFRL: 46.32, ABLBL: 76.52 };

// Q2FY27 actual (standalone, Rs cr; deck p.9, p.17, p.22, p.27, p.29, p.37). Operating EBITDA = Screener 'Operating Profit'
// (company EBITDA 4,615 less dividend income 4,017 and other income 104).
const act = { rev: 12747, ebitda: 494, oi: 4017 + 104, int: 297, dep: 552, pbt: 3765, tax: 634, pat: 3132, patRep: 2306, exc: 825,
  vsfRev: 5344, vsfE: 522, chemRev: 2759, chemE: 326, paints: 1337, b2b: 2785, othRev: 729 + 158 };
act.othE = 67; // textiles not disclosed: Q1FY27 textiles margin 6.5% on Rs729 cr (~47) + insulators Rs20 cr (deck p.34)
act.nbE = act.ebitda - act.vsfE - act.chemE - act.othE; // ~-421 incl. corporate costs and the brand royalty
act.eps = act.pat / 68.04; act.epsRep = 33.89;
const q1 = { rev: 11795, ebitda: 950, oi: 144, int: 269, dep: 527, pbt: 298, pat: 247, eps: 3.62, vsfRev: 4530, vsfE: 632, chemRev: 2640, chemE: 491, paints: 1661, b2b: 2548, nbE: -225 };
const y1 = { rev: 9610, ebitda: 366, oi: 1419, int: 203, dep: 502, pbt: 1081, pat: 805, eps: 11.82, vsfRev: 4149, vsfE: 350, chemRev: 2399, chemE: 365, paints: 1337 / 1.35, b2b: 2785 / 1.66, nbE: null };

function revise() {
  const A = JSON.parse(fs.readFileSync(AF, 'utf8'));
  const M = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF, 'utf8')) : null;
  A.asOf = DATE;
  const S = k => A.segments.find(s => s.key === k);
  Object.assign(S('vsf'), { growth: [18, 3, 8], marginPct: [10.8, 11.5, 12],
    _q2Why: 'Q2FY27 revenue Rs5,344 cr (+29% YoY; CSF volume 224 KT +7%, specialty 26%, global CSF US$1.85/kg +23% YoY); H1 Rs9,874 cr is already 53% of our old FY27E. Management holds prices into Q3. FY27E +18% (was +9%), FY28E +3% (prices normalise from a four-quarter rise), FY29E +8% (Lyocell phase 1).',
    _q2MarginWhy: 'Q2 margin 9.8% (Q1 14.0%) on a sulphur and pulp cost spike only partly passed on; management: Q3 "range-bound" like Q2, sulphur easing from October. FY27E 10.8% (H1 11.7%, H2 ~10%; was 13.0%), FY28E 11.5%, FY29E 12.0% (was 12.5%).' });
  Object.assign(S('chem'), { growth: [16.5, 8, 6], marginPct: [13.8, 14.5, 15],
    _q2Why: 'Q2FY27 revenue Rs2,759 cr (+15% YoY; caustic volume 317 KT +8%); CPVC (Aug-26) and ECH (Oct-26) now add H2 volume. FY27E +16.5% (was +9%), then +8% / +6%.',
    _q2MarginWhy: 'Q2 margin 11.8% (Q1 18.6%): power cost in caustic, CFR SEA caustic at a five-year low of ~US$390/t, epoxy margins squeezed by BPA/ECH costs. Management sees no Q3 change and "a bit better" Q4. FY27E 13.8% (was 16.5%), FY28E 14.5%, FY29E 15.0% (was 16.0%) as chlorine integration rises to ~67%.' });
  Object.assign(S('oth'), { growth: [12, 8, 8], _q2Why: 'Textiles +24% YoY (Rs729 cr) and insulators +17% (Rs158 cr) in Q2FY27: FY27E +12% (was +10%).' });
  const NB = A.nbBuild;
  Object.assign(NB, { paints: [7000, 9600, 11500], b2b: [12000, 15600, 19500], ebitda: [-1100, -500, 100],
    _q2PaintsWhy: 'Q2FY27 Rs1,337 cr (+35% YoY, volume +20%, realisation flat QoQ despite list-price increases); H1 Rs2,999 cr (+50%). Management keeps the +50% FY27 guidance on a strong October and a 57-58% H2 share, and now targets a Rs10,000 cr brand by exit-FY28. FY27E Rs7,000 cr (+46%, was +52%): we do not take the full guidance after a +35% quarter; FY28-29E unchanged.',
    _q2B2bWhy: 'Q2FY27 Rs2,785 cr (+66%), ARR above Rs11,000 cr; management aims to cross Rs12,000 cr in FY27. FY27E Rs12,000 cr (was Rs11,570 cr), then +30% / +25%.',
    _q2EbitdaWhy: 'Residual new-business EBITDA (paints + B2B + corporate costs and royalty) ~Rs-421 cr in Q2FY27 vs Rs-225 cr in Q1 (derived: standalone EBITDA less fibres, chemicals and ~Rs67 cr textiles/insulators). Paints cut its price gap to the leader to 2-4% and buys crude-linked inputs at higher prices; B2B had ~Rs10 cr one-time staff costs and still guides break-even in H2FY27. H1 ~Rs-646 cr, H2 ~Rs-450 cr: FY27E Rs-1,100 cr (was -800), FY28E Rs-500 cr (was -250), FY29E Rs+100 cr (was +300): paints break-even at ~Rs10,000 cr revenue (management) but at a lower price point.' });
  const tot = NB.paints.map((p, i) => p + NB.b2b[i]), nb = S('nb');
  nb.growth = tot.map((t, i) => (t / (i ? tot[i - 1] : nb.base) - 1) * 100);
  nb.marginPct = NB.ebitda.map((e, i) => e / tot[i] * 100);
  A.interest = [1180, 1250, 1270];
  A._q2InterestWhy = 'Q2FY27 finance cost Rs297 cr (Q1 Rs269 cr); H2 also funds ~Rs625 cr for AV Group NB. FY27E Rs1,180 cr (was 1,100), FY28-29E Rs1,250 / 1,270 cr.';
  A.otherIncome = [4465, A.otherIncome[1], A.otherIncome[2]];
  A._q2OtherIncomeWhy = 'H1FY27 actual: dividend income Rs4,017 cr (UltraTech Rs240/share and Hindalco) + other income Rs248 cr; H2 ~Rs200 cr. FY27E Rs4,465 cr (was 4,412). FY28-29E unchanged (UltraTech dividends on our cement EPS).';
  A._q2Exceptional = 'Q2FY27 exceptional Rs825 cr (impairment and estimated funding for the AV Group NB pulp JV, Canada, idled from Oct-2026) is not in our forecast P&L (pre-exceptional PAT); it is deducted in the SOTP.';

  // SOTP: listed stakes at the 16-Nov-2026 close; new businesses on the same multiples with the new build; AV Group charge.
  const P = A.valuation.parts, part = re => P.find(p => re.test(p.name));
  const KE = A.dcf.rf + A.dcf.beta * A.dcf.erp, H1LOSS = q1.nbE + act.nbE;
  const nbPath = k => { const d = A.scenarios[k]?.segments?.nb || {}; let r = nb.base; return A.years.map((y, i) => { r *= 1 + (nb.growth[i] + (d.growthDelta || 0)) / 100; return { rev: r, e: r * (nb.marginPct[i] + (d.marginDelta || 0)) / 100 }; }); };
  const pvLoss = k => nbPath(k).reduce((pv, r, i) => pv + Math.min(0, i === 0 ? r.e - H1LOSS : r.e) / Math.pow(1 + KE / 100, i === 0 ? 0.25 : i), 0);
  const sepOf = k => { const p = nbPath(k); return (p[1].rev + p[2].rev) / 2; }, sc = k => sepOf(k) / sepOf('base');
  const of = f => ({ base: Math.round(f('base')), bull: Math.round(f('bull')), bear: Math.round(f('bear')) });
  const sepP = (NB.paints[1] + NB.paints[2]) / 2, sepB = (NB.b2b[1] + NB.b2b[2]) / 2, OX = { base: 3, bull: 5, bear: 1 }, BX = { base: 1, bull: 1.5, bear: 0.5 };
  Object.assign(part(/Birla Opus/), { adj: of(k => OX[k] * sepP * sc(k)), metricLabel: `Sep-28E paints revenue Rs${n0(sepP)} cr x 3x (bull 5x, bear 1x)` });
  Object.assign(part(/Birla Pivot/), { adj: of(k => BX[k] * sepB * sc(k)), metricLabel: `Sep-28E B2B revenue Rs${n0(sepB)} cr x 1x (bull 1.5x, bear 0.5x)` });
  Object.assign(part(/PV of new-business losses/), { adj: of(pvLoss), metricLabel: 'Paints + B2B EBITDA losses from Oct-2026 (our revised build), discounted at 12.5%' });
  const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')).stakes;
  const L = [['ULTRACEMCO', /UltraTech/, C.ULTRACEMCO.shares, C.ULTRACEMCO.bookMar26], ['ABCAPITAL', /Aditya Birla Capital/, C.ABCAPITAL.sharesMar26 + C.ABCAPITAL.addedJun26Cr / C.ABCAPITAL.addedPrice, C.ABCAPITAL.bookMar26 + C.ABCAPITAL.addedJun26Cr],
    ['HINDALCO', /Hindalco/, C.HINDALCO.shares, C.HINDALCO.bookMar26], ['IDEA', /Vodafone/, C.IDEA.shares, C.IDEA.bookMar26], ['ABFRL', /Fashion & Retail/, C.ABFRL.shares, C.ABFRL.bookMar26], ['ABLBL', /Lifestyle/, C.ABLBL.shares, C.ABLBL.bookMar26]];
  for (const [sym, re, sh, book] of L) { const mv = sh * PX[sym], adj = Math.round(mv - book); Object.assign(part(re), { adj: { base: adj, bull: adj, bear: adj }, metricLabel: `${sh.toFixed(2)} cr shares x Rs${PX[sym]} (16-Nov-2026) = Rs${n0(mv)} cr, less Rs${n0(book)} cr book already in net cash` }); }
  part(/FY28E dividends/).note = 'Their 16-Nov-2026 prices already carry these dividends.';
  let av = part(/AV Group/);
  if (!av) { av = { name: 'Less: AV Group NB (pulp JV, Canada) impairment and funding', adj: { base: -825, bull: -825, bear: -825 }, metricLabel: 'Q2FY27 exceptional charge (standalone), not in our forecast net cash', note: 'Mill idled from Oct-2026; Grasim funds ~Rs625 cr of closure costs and liabilities (Q2FY27 call).' }; P.splice(P.findIndex(p => /holding-company/.test(p.name)), 0, av); }
  // Holding-company discount: same rates (base 30%, bull 28%, bear 31%) on the current look-through value.
  const D = { base: 30, bull: 28, bear: 31 }, disc = part(/holding-company discount/);
  if (M && M.meta.asOf === DATE) {
    const sh = M.forecast.F.shares, eq = k => (k === 'base' ? M.forecast.dcf.sotp.equity : M.forecast.scenarios[k].blend.methods[0].value * sh);
    disc.adj = of(k => -D[k] / 100 * (eq(k) - disc.adj[k]));
  }
  disc.note = 'Rates unchanged from the initiation (derived from Grasim\'s own discount to its look-through value at 21 quarter-ends since Jun-2021); applied to the 16-Nov-2026 look-through value.';
  fs.writeFileSync(AF, JSON.stringify(A, null, 1));
  console.log('assumptions revised; discount', JSON.stringify(disc.adj), 'PV', JSON.stringify(part(/PV of new/).adj), 'H1 nb loss', H1LOSS);
}
if (process.argv.includes('--assumptions')) { revise(); process.exit(0); }

const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`GRASIM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];

const SRC = {
  ppt: { t: 'Grasim Q2FY27 earnings presentation, filed with BSE/NSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ff99dd9f-4491-4b13-a13f-38c84593d7ae.pdf' },
  call: { t: 'Grasim Q2FY27 earnings call, 13-Nov-2026 (audio on grasim.com the same day; transcript filed with BSE later)', url: 'https://www.grasim.com/Upload/PDF/earnings-call-audio-q2fy27.mp3' },
  scr: { t: 'Screener.in standalone quarterly results and daily prices (Grasim and listed stakes, 16-Nov-2026 closes)', url: 'https://www.screener.in/company/GRASIM/' },
  brk: { t: 'Broker updates of 16-Nov-2026 as reported: Choice Institutional Equities (BUY, Rs3,740), ICICI Securities (BUY, Rs4,000), Motilal Oswal (BUY, Rs3,540)', url: 'https://investmentguruindia.com/newsdetail/buy-grasim-industries-ltd-for-target-rs-3-740-by-choice-institutional-equities-ltd817386' },
};

// GAM's Q2 estimate = the initiation's FY27E path: the rest of FY27E (FY27E less Q1 actual) spread evenly over Q2-Q4 for revenue,
// EBITDA and segments (at the FY27E segment margins); new businesses at the initiation's stated H1 loss of ~Rs450 cr (Rs-225 cr a
// quarter); paints and B2B at the FY27E growth rates (+52%, +45%) on Q2FY26; other income = the Rs3,968 cr UltraTech dividend
// paid Aug-2026 + Hindalco Rs44 cr + ~Rs100 cr treasury; finance cost and depreciation at a quarter of FY27E; tax 25%.
const I = init.estimates;
const est = { rev: (I.sales[0] - q1.rev) / 3, ebitda: (I.ebitda[0] - q1.ebitda) / 3, oi: 3968 + 44 + 100, int: 1100 / 4, dep: 2201 / 4,
  vsfRev: (18644 - q1.vsfRev) / 3, chemRev: (10455 - q1.chemRev) / 3, paints: y1.paints * 1.52, b2b: y1.b2b * 1.45, nbE: -225 };
est.vsfE = est.vsfRev * 0.13; est.chemE = est.chemRev * 0.165; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const mg = (e, r) => e / r * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y1.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y1.ebitda, q: q1.ebitda, f: 'n0', note: 'Excludes dividend and other income' },
    { k: 'EBITDA margin (%)', a: mg(act.ebitda, act.rev), e: mg(est.ebitda, est.rev), c: null, y: mg(y1.ebitda, y1.rev), q: mg(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Fibres revenue (₹ cr)', a: act.vsfRev, e: est.vsfRev, c: null, y: y1.vsfRev, q: q1.vsfRev, f: 'n0' },
    { k: 'Fibres EBITDA (₹ cr)', a: act.vsfE, e: est.vsfE, c: null, y: y1.vsfE, q: q1.vsfE, f: 'n0' },
    { k: 'Chemicals revenue (₹ cr)', a: act.chemRev, e: est.chemRev, c: null, y: y1.chemRev, q: q1.chemRev, f: 'n0' },
    { k: 'Chemicals EBITDA (₹ cr)', a: act.chemE, e: est.chemE, c: null, y: y1.chemE, q: q1.chemE, f: 'n0' },
    { k: 'Birla Opus revenue (₹ cr)', a: act.paints, e: est.paints, c: null, y: y1.paints, q: q1.paints, f: 'n0' },
    { k: 'Birla Pivot revenue (₹ cr)', a: act.b2b, e: est.b2b, c: null, y: y1.b2b, q: q1.b2b, f: 'n0' },
    { k: 'Dividend + other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y1.oi, q: null, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: y1.pat, q: q1.pat, f: 'n0', note: 'Reported PAT ₹2,306 cr after the ₹825 cr AV Group charge' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: y1.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Standalone. GAM est. = the initiation\'s FY27E less Q1 actual, spread evenly over Q2-Q4 (segments at FY27E margins of 13.0% / 16.5%); new businesses at the stated H1 loss of ~₹450 cr; paints/B2B at the FY27E growth rates on Q2FY26; other income = the ₹3,968 cr UltraTech dividend + Hindalco + treasury. No pre-results consensus found for standalone Grasim. Q2 PAT is mostly the annual UltraTech dividend: compare operating lines.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['Fibres revenue, ₹ (QoQ | YoY)', r1((act.vsfRev / q1.vsfRev - 1) * 100), r1((act.vsfRev / y1.vsfRev - 1) * 100)],
    ['Chemicals revenue, ₹', r1((act.chemRev / q1.chemRev - 1) * 100), r1((act.chemRev / y1.chemRev - 1) * 100)],
    ['Birla Opus (paints) revenue, ₹', r1((act.paints / q1.paints - 1) * 100), 35],
    ['Birla Pivot (B2B) revenue, ₹', r1((act.b2b / q1.b2b - 1) * 100), 66],
    ['Textiles revenue, ₹', null, 24],
    ['Insulators revenue, ₹', null, 17],
  ],
  geos: [
    ['CSF sales volume (224 KT)', r1((224 / 202 - 1) * 100), r1((224 / 209 - 1) * 100)],
    ['CFY sales volume (11.6 KT)', r1((11.6 / 9.3 - 1) * 100), 2],
    ['Caustic soda sales (317 KT)', r1((317 / 284 - 1) * 100), r1((317 / 294 - 1) * 100)],
    ['Paints volume', null, 20],
    ['Global CSF price (US$1.85/kg)', 2.6, 23],
  ],
  kpis: [
    ['Tables above', 'Segments', 'Volumes', 'Growth in rupees (not constant currency): left by business, right by volume/price; columns are QoQ then YoY'],
    ['Fibres EBITDA margin (%)', r1(mg(act.vsfE, act.vsfRev)).toFixed(1), r1(mg(q1.vsfE, q1.vsfRev)).toFixed(1), 'Sulphur and pulp spike, partly passed on; specialty fibre share 26% (24% a year ago)'],
    ['Chemicals EBITDA margin (%)', r1(mg(act.chemE, act.chemRev)).toFixed(1), r1(mg(q1.chemE, q1.chemRev)).toFixed(1), 'Power cost in caustic; CFR SEA caustic ~US$390/t (five-year low); epoxy squeeze'],
    ['Chlorine integration (%)', '64 (H1)', '64 (FY26)', 'CPVC 50 KTPA (Aug-26) and ECH 50 KTPA (Oct-26) commissioned; ~67% by FY27 exit'],
    ['Paints: realisation', 'Flat QoQ', '', 'Price gap to the leader cut to 2-4% by September; H1 revenue ₹2,999 cr (+50%)'],
    ['Paints: franchise stores / dealers', '1,760+ / 61,000+', '', '~300 stores added in Q2; >44,000 dealers billed in the quarter'],
    ['B2B annualised revenue (₹ cr)', '>11,000', '>10,000', 'FY27 aim >₹12,000 cr; break-even in H2FY27 (management)'],
    ['Standalone capex (₹ cr)', '1,022 (H1)', '', 'FY27 plan ₹3,157 cr maintained; Lyocell phase 1 (55 KTPA) capex ₹420 cr to date'],
    ['New-business EBITDA, derived (₹ cr)', '(' + n0(-act.nbE) + ')', '(225)', 'GAM est. (225): standalone EBITDA less fibres, chemicals and ~₹67 cr textiles/insulators; losses widened on paints pricing and inputs'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Himanshu Kapania, MD', 'Our ambition remains unchanged, to become India\'s second-largest decorative paints company and build 10,000 crores brand by exit of FY28.', 'call'],
  ['Hemant Kadel, CFO', 'We have said on a year-on-year basis, we will deliver 50% growth. We maintain that guidance, and you can do the maths based on that.', 'call'],
  ['Himanshu Kapania, MD', 'We have reduced the price gap that existed with the market leader as much as down to 2%-4%, and which will help us improve our overall profitability.', 'call'],
  ['Himanshu Kapania, MD', 'We are being buying our raw material at a much higher price than what we had originally anticipated.', 'call'],
  ['Vadiraj Kulkarni, Business Head, Cellulosic Fibres', 'I would say quarter 3 would be also range-bound, but I can\'t give you an exact number.', 'call'],
  ['Jayant Dhobley, Business Head, Chemicals', 'Caustic pricing remains under pressure. We do believe that chlorine demand-supply dynamics will improve. I do not see the epoxy value chain changing significantly this quarter, but I suspect that fourth quarter will be a bit better.', 'call'],
  ['Hemant Kadel, CFO', 'If you continue to operate the mill at this level, you will continue to have losses. So to avoid those losses, we are taking a one-time contribution and closing the mill.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = (F2, k) => F2.seg[k].adjEbitda.map((e, i) => r1(e / F2.seg[k].revenue[i] * 100));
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
    ['Fibres EBITDA margin (%)', [13.0, 12.5, 12.5], segM(F, 'vsf')],
    ['Chemicals EBITDA margin (%)', [16.5, 16.0, 16.0], segM(F, 'chem')],
    ['Paints revenue (₹ \'00 cr)', [72.8, 96, 115], [70, 96, 115]],
    ['B2B revenue (₹ \'00 cr)', [115.7, 150, 187.5], [120, 156, 195]],
    ['New-business EBITDA (₹ cr)', [-800, -250, 300], F.seg.nb.adjEbitda.map(v => Math.round(v))],
  ],
};

const part = re => V.sotp.parts.find(p => re.test(p.name));
const pv = re => Math.round(part(re).perShare);
const ups = V.upside, rating = ups >= 15 ? 'BUY' : ups >= -5 ? 'HOLD' : 'SELL';
const chg = r1((V.tp / prev.tp - 1) * 100);
const ebCut = F.ebitda.map((v, i) => Math.round((v / old.ebitda[i] - 1) * 100));
const utPs = part(/UltraTech/).perShare, utMv = 16.533515 * PX.ULTRACEMCO;
const STK = { ULTRACEMCO: 16.533515, ABCAPITAL: 136.9809351 + 2880 / 356, HINDALCO: 8.8048812, IDEA: 331.7566167, ABFRL: 9.7593931, ABLBL: 9.7593931 };
const stakeGain = Object.keys(STK).reduce((t, k) => t + STK[k] * (PX[k] - PX30[k]), 0) / sh;
const out = {
  symbol: 'GRASIM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(ups), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Core margins crack and paints losses nearly double; UltraTech's rally carries the SOTP. Estimates cut, ${rating === prev.rating ? `${rating} retained` : `upgraded to ${rating}`}`,
  verdict: `A miss where it matters: operating EBITDA ₹${n0(act.ebitda)} cr vs our ₹${n0(est.ebitda)} cr, with fibre and chemical margins down 4-7 pts QoQ and new-business losses near ₹420 cr. We cut operating EBITDA by ${ebCut.map(v => Math.abs(v)).join('% / ')}% for FY27-29E; the target moves ${chg >= 0 ? 'up' : 'down'} ${Math.abs(chg)}% to ₹${n0(V.tp)} only because the listed stakes (UltraTech +12%) are re-marked. At ₹${n0(M.price.last)}, ${Math.round(ups)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+33% YoY, +8% QoQ), above our ₹${n0(est.rev)} cr: fibres +29% (volume +7%, specialty 26%), chemicals +15%, B2B +66%. Growth is not the problem.`,
    `Profit is: operating EBITDA ₹${n0(act.ebitda)} cr (3.9% margin) vs ₹950 cr in Q1. Fibres 9.8% (Q1 14.0%) on sulphur and pulp; chemicals 11.8% (Q1 18.6%) on power, a five-year-low caustic price and epoxy squeeze. PAT before the ₹825 cr AV Group pulp-JV charge was ₹${n0(act.pat)} cr, in line only because the ₹4,017 cr UltraTech dividend fell in this quarter.`,
    `Birla Opus revenue ₹${n0(act.paints)} cr (+35%, volume +20%, realisation flat QoQ) after cutting its price gap to the leader to 2-4%; with higher crude-linked inputs, new-business losses rose to ~₹420 cr from ₹225 cr. Management keeps +50% FY27 growth and now targets a ₹10,000 cr brand by exit-FY28.`,
    `What changed: we lower fibre margins to 10.8% / 11.5% / 12.0% and chemicals to 13.8% / 14.5% / 15.0%, widen new-business losses (FY27E ₹-1,100 cr, FY28E ₹-500 cr) and raise revenue. Multiples and the 30% holding-company discount are unchanged; the stakes are re-marked to the 16-Nov close.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said the standalone businesses were worth little next to the stakes and that the bet was paints reaching scale. Q2 sharpened both halves: the core is more cyclical than our 13% / 16.5% FY27E margins allowed (fibres and chemicals both fell back to FY24-25 levels within a quarter), and Birla Opus is buying share with price rather than earning it at the old gap.',
    `Fibres and chemicals: management sees Q3 "range-bound" in fibres and no change in epoxy before Q4, so H2 margins stay near Q2. Volume is better than we had (CPVC and ECH now on stream, CSF volume up), so fibre and chemical revenue rise 16-18% in FY27E while their EBITDA falls. Fibres + chemicals FY28E EBITDA is now ₹${n0(F.seg.vsf.adjEbitda[1] + F.seg.chem.adjEbitda[1])} cr (was ₹${n0(2470 + 1807)} cr).`,
    'New businesses: a flat QoQ realisation in a quarter of list-price increases says the schemes were heavy; the 2-4% price gap is now structural. We keep paints revenue near guidance in FY28-29E (₹9,600 / 11,500 cr) but push break-even out: FY29E new-business EBITDA ₹+100 cr (was ₹+300 cr). B2B is on track (ARR >₹11,000 cr, FY27 aim >₹12,000 cr) and we raise it ~4%.',
    `The holding company: UltraTech rose 12% and ABCL 7% since 30-Sep, adding ~₹${n0(stakeGain * 0.7)}/share to our SOTP after the 30% discount; this, not the quarter, lifts the target. The ₹825 cr AV Group charge (Grasim funds ~₹625 cr to idle the Nackawic mill) costs ~₹${n0(825 / sh * 0.7)}/share after the discount. The upgrade is mechanical: a rule-based BUY at ${Math.round(ups)}% upside, just over the 15% line, resting on the listed stakes rather than on better operating news.`,
  ],
  valuation: {
    rows: [
      ['Fibres + chemicals + textiles (EV/EBITDA)', `7x Sep-28E EBITDA (peer set, unchanged)`, pv(/Cellulosic/) + pv(/Chemicals/) + pv(/Textiles/)],
      ['Birla Opus + Birla Pivot (EV/sales), less losses', '3x paints, 1x B2B Sep-28E revenue; PV of losses', pv(/Birla Opus/) + pv(/Birla Pivot/) + pv(/PV of new/)],
      ['Listed stakes at 16-Nov-2026 close, net of book', 'UltraTech, ABCL, Hindalco, Vodafone Idea, ABFRL, ABLBL', pv(/UltraTech/) + pv(/Aditya Birla Capital/) + pv(/Hindalco/) + pv(/Vodafone/) + pv(/Fashion/) + pv(/Lifestyle/)],
      ['Net cash at book, royalty, dividends, AV Group', 'Sep-27E; AV Group charge ₹825 cr', pv(/Net cash/) + pv(/royalty/) + pv(/FY28E dividends/) + pv(/AV Group/)],
      ['Less: holding-company discount (30%)', 'Grasim\'s own recent median, unchanged', pv(/holding-company/)],
    ],
    text: `Method unchanged: sum of the parts on Sep-28E, standalone businesses at 7x EV/EBITDA (chlor-alkali and fibre peer set), paints at 3x and B2B at 1x revenue (broker-anchored), listed stakes at market net of the book value already in net cash, and a 30% holding-company discount derived from Grasim's own history. We re-mark the stakes to the 16-Nov-2026 close (UltraTech ₹12,270 vs ₹10,956 at initiation) and deduct the AV Group charge. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(ups)}% above the 16-Nov close of ₹${n0(M.price.last)}; the stock fell 2.6% on results day to ₹3,034 and recovered to ₹3,084. Post-results broker targets we found run ₹3,540-4,000 (Motilal Oswal ₹3,540, Choice ₹3,740, ICICI Securities ₹4,000): we sit near the bottom of that range because of our 30% holding-company discount and 3x paints multiple.`,
    scen: [['Bear', SC.bear.tp, 'Fibre ~9%, chemicals ~12% margins persist; paints slows, losses into FY29; paints 1x sales; 31% discount'], ['Base', V.tp, 'SOTP, Sep-28E'], ['Bull', SC.bull.tp, 'Fibre and caustic recover; paints break-even early at 5x sales; 28% discount']],
  },
  risks: [
    `The stakes: UltraTech is ~${Math.round(utPs / (V.tp - pv(/holding-company/)) * 100)}% of our SOTP before the discount; each 10% move in UltraTech moves the target ~₹${n0(utMv / sh * 0.1 * 0.7)}.`,
    'Paints price war: the leader responds to the narrower gap; losses stay above ₹1,000 cr a year beyond FY28.',
    'Input costs: sulphur, pulp and crude-linked paint inputs; caustic oversupply from China and lost Middle East alumina demand.',
    'Capital allocation: further funding of ABCL, Aditya Birla Renewables (Sprng acquisition) or the pulp JVs from standalone debt.',
    'Upside: VSF and caustic prices recover with lower sulphur from December, or paints reaches double-digit share in H2 at better pricing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results and presentation, the 13-Nov-2026 earnings call (audio posted that day; quotes checked against the transcript filed later), broker updates published 16-Nov-2026, and 16-Nov closes for Grasim and its listed stakes (Screener.in daily series). Forecasts are standalone and before exceptional items.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GRASIM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; bull ${out.bull} bear ${out.bear}; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs ${act.pat}; nb ${act.nbE}`);
