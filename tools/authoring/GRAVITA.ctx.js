// Gravita India initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research
// JSONs and the built model, checks the volume x price x EBITDA-per-tonne build against model revenue and EBITDA, reconciles
// other income, and derives the P/E and EV/EBITDA multiples (PLAYBOOK §4, §7c) once.
//
// ===== PEER SET FOR THE SECTOR MOVE (thin peer set; brief "Thin peer sets") ======================================
// Gravita's natural peers are listed secondary-lead recyclers: only Pondy Oxides (POCL), a small cap, so fewer than three
// usable names. We widen to the groups the market uses for Gravita: non-ferrous metals (Screener files it under Minerals &
// Mining; Emkay under Metals & Mining) and lead-acid battery makers (its customers and the other end of the lead chain).
// Base = full widened set HINDZINC, NATIONALUM, HINDCOPPER, HINDALCO, EXIDEIND, ARE&M (trailing P/E at the 30-Sep close vs
// own five-year median, sector-factor.js method). Excluded: GRAVITA itself; VAML (Screener's P/E series is positive only
// from Jun-2026: no five-year median). Sensitivity rows: non-ferrous only, battery makers only, with POCL.
// ================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRAVITA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRAVITA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GRAVITA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;

// 1) Build: volume x revenue per kg, volume x adjusted EBITDA per tonne, less hedging gains booked in other income
function runBuild(BL) {
  const out = []; let prev = BL.base.sales;
  for (let i = 0; i < 3; i++) {
    const rev = { lead: BL.leadT[i] * BL.leadRpk[i] / 1e4, al: BL.alT[i] * BL.alRpk[i] / 1e4, pl: BL.plT[i] * BL.plRpk[i] / 1e4, cu: BL.cuT[i] * BL.cuRpk[i] / 1e4, oth: BL.othRev[i] };
    const eb = { lead: BL.leadT[i] * BL.leadEpt[i] / 1e7, al: BL.alT[i] * BL.alEpt[i] / 1e7, pl: BL.plT[i] * BL.plEpt[i] / 1e7, cu: BL.cuT[i] * BL.cuEpt[i] / 1e7, oth: BL.othEbitda[i] };
    const sales = Object.values(rev).reduce((s, x) => s + x, 0), adj = Object.values(eb).reduce((s, x) => s + x, 0), ebitda = adj - BL.hedgeInOI[i];
    const oi = BL.hedgeInOI[i] + BL.treasuryInc[i] + BL.miscOI[i];
    out.push({ y: ['FY27E', 'FY28E', 'FY29E'][i], rev, eb, sales, adj, ebitda, oi, growth: (sales / prev - 1) * 100, margin: ebitda / sales * 100, adjMargin: adj / sales * 100,
      vol: BL.leadT[i] + BL.alT[i] + BL.plT[i] + BL.cuT[i] });
    prev = sales;
  }
  return out;
}
const BL = AS.build, bld = runBuild(BL);
bld.forEach((r, i) => { r.gap = (F.sales[i] / r.sales - 1) * 100; r.gapE = (F.ebitda[i] / r.ebitda - 1) * 100; });
const assertBuild = () => bld.forEach((r, i) => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.5 || Math.abs(F.otherIncome[i] - r.oi) > 0.5) throw new Error(`GRAVITA build check failed ${r.y}: revenue ${n0(F.sales[i])} vs ${n0(r.sales)}, EBITDA ${n0(F.ebitda[i])} vs ${n0(r.ebitda)}, OI ${F.otherIncome[i]} vs ${r.oi}. Run syncBuild().`); });
const cuShare = bld.map(r => r.rev.cu / r.sales * 100), leadShareE = bld.map(r => r.eb.lead / r.adj * 100);

// 2) Other income: FY27E vs the run-rate (Q1FY27 x4, four quarters to Jun-26, FY26)
const QO = M.quarterly.otherIncome, ttmOI = QO.slice(-4).reduce((s, x) => s + x, 0);
const oiCheck = { fy27: F.otherIncome[0], q1x4: QO.at(-1) * 4, ttm: ttmOI, fy26: A.otherIncome[b] };
const assertOi = () => { if (F.otherIncome[0] < 0.8 * oiCheck.fy26 || F.otherIncome[0] > oiCheck.q1x4) throw new Error(`GRAVITA other income FY27E ${n0(F.otherIncome[0])} off the run-rate`); };
const nd0 = (A.borrowings[b] || 0) - (A.cash[b] || 0) - (A.investments[b] || 0); // Mar-26 net debt (Screener basis)

// 3) Forward P/E history (house forwardMedian from Apr-2021)
const FM = forwardMedian('GRAVITA', M, { from: FROM });
const FMapr22 = forwardMedian('GRAVITA', M, { from: '2022-04-01' });
const fmP25 = pct(FM.series.map(x => x[1]), 0.25), fmP75 = pct(FM.series.map(x => x[1]), 0.75);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const fwdWeekly = pxAll.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const weeklyMed = medOf(fwdWeekly.map(x => x[1]));
const byBucket = {}; fwdWeekly.forEach(([d, x]) => (byBucket[fyOf(d)] ||= []).push(x));
const buckets = Object.entries(byBucket).map(([fy, v]) => ({ fy: `FY${String(fy).slice(2)}`, n: v.length, med: medOf(v), lo: Math.min(...v), hi: Math.max(...v) }));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.pat.slice(-4).reduce((s, x) => s + x, 0) / shares, trailPe = price / trailEps;
const px52 = S.charts.price.Price.filter(([d]) => d > '2025-09-30' && d <= ASOF).map(x => x[1]);
const hi52 = Math.max(...px52, price), lo52 = Math.min(...px52, price);

// 4) Sector move (see header): trailing P/E at the 30-Sep close vs five-year median (from 30-Sep-2021, positive points)
const NONFER = ['HINDZINC', 'NATIONALUM', 'HINDCOPPER', 'HINDALCO'], BATT = ['EXIDEIND', 'ARE&M'];
const PEER_SYMS = [...NONFER, ...BATT], ALL = ['GRAVITA', ...PEER_SYMS, 'VAML', 'POCL'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, k1, k2) => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return (X.charts?.[k1]?.[k2] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]); };
const MED5 = Object.fromEntries(ALL.map(s => [s, medOf(ser(s, 'pe', 'Price to Earning'))]));
const derate = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sectorDr = medOf(PEER_SYMS.map(s => derate[s]));
const drNonfer = medOf(NONFER.map(s => derate[s])), drBatt = medOf(BATT.map(s => derate[s])), drPocl = medOf([...PEER_SYMS, 'POCL'].map(s => derate[s]));
const k = 1 + sectorDr / 100;
const shortName = s => ({ GRAVITA: 'Gravita', HINDZINC: 'Hindustan Zinc', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', HINDALCO: 'Hindalco', EXIDEIND: 'Exide', 'ARE&M': 'Amara Raja', VAML: 'Vedanta (VAML)', POCL: 'Pondy Oxides' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median x sector move; bull = own median; bear = 25th percentile x move
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(fmP25 * k) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evHist = ser('GRAVITA', 'evEbitda', 'EV Multiple').concat(); const evAll = (S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evAll), evP25 = pct(evAll, 0.25), evNow = P.GRAVITA.evEbitda;
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), evConv = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * evConv), bull: half(evMed * evConv), bear: half(evP25 * k * evConv) };
const SENS = { apr22: half(FMapr22.median * k), weekly: half(weeklyMed * k), nonfer: half(FM.median * (1 + drNonfer / 100)), batt: half(FM.median * (1 + drBatt / 100)), pocl: half(FM.median * (1 + drPocl / 100)), street: 27 };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const patCagrHist = (Math.pow(A.pat[b] / A.pat[b - 5], 1 / 5) - 1) * 100;
const peg = MULT.base / epsCagrFwd;
const ST = D.street.brokers, postQ1 = ST.filter(s => s.date >= '2026-07-27' && s.tp);
const medTp = medOf(postQ1.map(s => s.tp));

function syncBuild() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const r = runBuild(as.build), g = r.map(x => Math.round(x.growth * 1000) / 1000), m = r.map(x => Math.round(x.margin * 1000) / 1000), oi = r.map(x => x.oi);
  if ([[g, as.revenueGrowth], [m, as.ebitdaMargin], [oi, as.otherIncome]].every(([a, c]) => JSON.stringify(a) === JSON.stringify(c))) { console.log('GRAVITA build unchanged'); return false; }
  as.revenueGrowth = g; as.ebitdaMargin = m; as.otherIncome = oi; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`GRAVITA build UPDATED: growth ${g}, margin ${m}, OI ${oi}. Re-run node src/model.js GRAVITA.`); return true;
}
function syncMultiples() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(x => x.key === 'pe'), ev = as.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(x => a?.[x] === c[x]);
  if (same(pe.multiple, MULT) && same(ev.multiple, evMULT)) { console.log(`GRAVITA multiples unchanged: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}`); return false; }
  pe.multiple = MULT; ev.multiple = evMULT; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`GRAVITA multiples UPDATED: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js GRAVITA.`); return true;
}

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, shortDate, medOf, pct, SA, SQ, QL, yr, b, price, shares, mcap, sep,
  BL, bld, assertBuild, assertOi, cuShare, leadShareE, oiCheck, ttmOI, nd0, FM, FMapr22, fmP25, fmP75, fyOf, epsBy, fwdWeekly, weeklyMed, buckets, fwdNow, sepNow, fwd27, trailEps, trailPe, hi52, lo52,
  NONFER, BATT, PEER_SYMS, PEERS, P, MED5, derate, sectorDr, drNonfer, drBatt, drPocl, k, shortName, MULT, epsSep, evMed, evP25, evNow, evMULT, evConv, ttmEbitda, ebitdaSep28, SENS,
  BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, patCagrHist, peg, ST, postQ1, medTp, syncBuild, syncMultiples };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.sales), n1(r.growth), Math.round(r.adj), Math.round(r.ebitda), n1(r.margin), r.oi, r.gap.toFixed(2), r.gapE.toFixed(2)]), 'oi', oiCheck, 'nd0', n0(nd0));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, FM.series.length, 'apr22', FMapr22.median, 'weekly', weeklyMed, 'p25/75', fmP25, fmP75, buckets.map(x => `${x.fy}:${n1(x.med)}(${x.n})`).join(' '));
  console.log('derate', Object.entries(derate).map(([s, v]) => `${s} ${v?.toFixed(1)} (now ${P[s]?.pe}, med ${MED5[s]?.toFixed(1)})`).join(', '));
  console.log('sector', sectorDr.toFixed(2), 'nonfer', drNonfer.toFixed(2), 'batt', drBatt.toFixed(2), 'pocl', drPocl.toFixed(2));
  console.log('MULT', MULT, 'ev', evMed, evP25, evNow, evConv.toFixed(3), evMULT, 'SENS', SENS, 'epsSep', epsSep, 'tp', V.tp, 'upside', V.upside.toFixed(1), rating, 'medTp', medTp, 'fwd', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), '52w', hi52, lo52, 'peg', peg.toFixed(2));
}
