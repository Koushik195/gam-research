// Sundram Fasteners initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the channel build (domestic, exports, other operating revenue, subsidiaries) against model revenue, reconciles other
// income, and derives the P/E and EV/EBITDA multiples (house rule, PLAYBOOK §4 and §7c) once. syncBuild() writes the
// build's growth path and syncMultiples() the derived multiples into assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the auto-component set of the published Bosch / Motherson / Uno Minda / Sona / Craftsman / CIE India reports
// (deep.json peers): MOTHERSON, BOSCHLTD, UNOMINDA, SONACOMS, ENDURANCE, MSUMI, SCHAEFFLER, TIINDIA, ZFCVINDIA;
// BHARATFORG (exceptional-charge-depressed EPS) and GABRIEL (no five-year P/E history) excluded, as in those reports.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUNDRMFAST', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUNDRMFAST.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SUNDRMFAST', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Channel build vs model revenue (base FY26 = company consolidated revenue Rs6,288.8 cr; Screener Rs6,289 cr)
const BL = AS.build, CH = ['domestic', 'exports', 'otherOp', 'subs'];
const CHN = { domestic: 'Domestic (standalone)', exports: 'Exports (standalone)', otherOp: 'Other operating revenue', subs: 'Subsidiaries (net)' };
const base26 = CH.reduce((t, k) => t + BL.base[k], 0);
const bld = []; { const cur = { ...BL.base };
  F.years.forEach((y, i) => { CH.forEach(k => (cur[k] *= 1 + BL.growth[k][i] / 100)); const rev = CH.reduce((t, k) => t + cur[k], 0);
    bld.push({ y, ...Object.fromEntries(CH.map(k => [k, cur[k]])), rev, model: F.sales[i], gap: (F.sales[i] / rev - 1) * 100 }); }); }
const growthPath = bld.map((r, i) => Math.round(((r.rev / (i ? bld[i - 1].rev : base26)) - 1) * 1e5) / 1e3);
function assertBuild() { bld.forEach(r => { if (Math.abs(r.gap) > 0.3) throw new Error(`SUNDRMFAST build check failed ${r.y}: revenue ${n0(r.model)} vs build ${n0(r.rev)}`); }); }
const expShare = bld.map(r => r.exports / r.rev * 100), divCagr = k => (Math.pow(bld[2][k] / BL.base[k], 1 / 3) - 1) * 100;

// 2) Other income: FY27E vs FY26 (before the exceptional) and the four quarters to Jun-2026
const QO = M.quarterly.otherIncome, ttmOI = QO.slice(-4).reduce((s, x) => s + x, 0) + 13.11; // add back the Dec-2025 labour-code exceptional
const oiCheck = { fy27: F.otherIncome[0], fy26normal: 79, ttmNormal: ttmOI, q1x4: QO.at(-1) * 4 };
function assertOi() { if (F.otherIncome[0] > oiCheck.ttmNormal || F.otherIncome[0] < 0.5 * oiCheck.ttmNormal) throw new Error(`SUNDRMFAST other income FY27E ${n0(F.otherIncome[0])} off the run-rate ${n0(oiCheck.ttmNormal)}`); }
const netDebt26 = (A.borrowings[b] || 0) - (A.cash[b] || 0) - (A.investments[b] || 0);

// 3) Forward P/E history (house forwardMedian from Apr-2021) and year buckets
const FM = forwardMedian('SUNDRMFAST', M);
const fmP25 = pct(FM.series.map(x => x[1]), 0.25), fmP75 = pct(FM.series.map(x => x[1]), 0.75);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const pxAll = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const fwdWeekly = pxAll.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]); // every weekly close (house series keeps every 5th)
const weeklyMed = medOf(fwdWeekly.map(x => x[1]));
const byBucket = {}; fwdWeekly.forEach(([d, x]) => (byBucket[fyOf(d) - 1] ||= []).push(x));
const buckets = Object.entries(byBucket).map(([fy, v]) => ({ fy: `FY${String(fy).slice(2)}`, period: `Apr-${String(fy - 1).slice(2)}–Mar-${String(fy).slice(2)}`, n: v.length, med: medOf(v), lo: Math.min(...v), hi: Math.max(...v) }));
const post25 = medOf(fwdWeekly.filter(x => x[0] >= '2025-04-01').map(x => x[1])); // after the 2025 de-rating (sensitivity)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: auto-component peers' trailing P/E at the 30-Sep close vs their five-year median (PLAYBOOK §7c)
const PEER_SYMS = D.peers.set, WIDE = D.peers.widened;
const PEERS = peersAsOf(['SUNDRMFAST', ...PEER_SYMS, ...WIDE], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = sym => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return pct((X.charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5); };
const ALL = ['SUNDRMFAST', ...PEER_SYMS, ...WIDE];
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s)]));
const derate = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const sectorDr = medOf(USED.map(s => derate[s])), sectorDrAll = medOf(PEER_SYMS.filter(s => derate[s] != null).map(s => derate[s]));
const sectorDrWide = medOf([...USED, 'CIEINDIA', 'CRAFTSMAN'].map(s => derate[s]));
const k = 1 + sectorDr / 100;
const shortName = s => ({ SUNDRMFAST: 'Sundram Fasteners', MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', SONACOMS: 'Sona BLW', BHARATFORG: 'Bharat Forge', UNOMINDA: 'Uno Minda', SCHAEFFLER: 'Schaeffler India', TIINDIA: 'Tube Investments', ENDURANCE: 'Endurance Tech', ZFCVINDIA: 'ZF CV Control', MSUMI: 'Motherson Sumi Wiring', GABRIEL: 'Gabriel India', CIEINDIA: 'CIE Automotive India', CRAFTSMAN: 'Craftsman Automation', HAPPYFORGE: 'Happy Forgings' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median x sector move; bull = no sector move; bear = 25th pct x sector move
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(fmP25 * k) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0).map(x => x[1]);
const evMed = pct(evHist, 0.5), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), evConv = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * evConv), bull: half(evMed * evConv), bear: half(evP25 * k * evConv) };
const SENS = { weekly: half(weeklyMed * k), post25: half(post25 * k), allPeers: half(FM.median * (1 + sectorDrAll / 100)), wide: half(FM.median * (1 + sectorDrWide / 100)), mncl: 30 };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 7], 1 / 7) - 1) * 100;
const salesCagrHist = (Math.pow(A.sales[b] / A.sales[b - 7], 1 / 7) - 1) * 100;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, postQ1 = ST.filter(s => s.date >= '2026-08-04' && s.tp), medTp = medOf(postQ1.map(s => s.tp));

function syncBuild() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  if (JSON.stringify(as.revenueGrowth) === JSON.stringify(growthPath)) return false;
  as.revenueGrowth = growthPath; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`SUNDRMFAST revenue growth synced to the build: ${growthPath}`); return true;
}
function syncMultiples() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(x => a?.[x] === c[x]);
  if (same(pe.multiple, MULT) && same(ev.multiple, evMULT)) return false;
  pe.multiple = MULT; ev.multiple = evMULT; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SUNDRMFAST multiples UPDATED: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}.`); return true;
}

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep,
  BL, CH, CHN, base26, bld, growthPath, assertBuild, expShare, divCagr, oiCheck, assertOi, ttmOI, netDebt26,
  FM, fmP25, fmP75, fyOf, epsBy, fwdWeekly, weeklyMed, buckets, post25, fwdNow, sepNow, fwd27, trailEps, trailPe,
  PEER_SYMS, WIDE, PEERS, P, MED5, derate, EXCL, USED, sectorDr, sectorDrAll, sectorDrWide, k, shortName,
  MULT, epsSep, evMed, evP25, evMULT, evConv, ttmEbitda, ebitdaSep28, SENS, BM, mv, rating, buyBelow, sellAbove,
  epsCagrFwd, epsCagrHist, salesCagrHist, ST, postQ1, medTp, syncBuild, syncMultiples };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), r.gap.toFixed(2)]), 'path', growthPath, 'base26', n1(base26), 'oi', oiCheck, 'netDebt26', netDebt26);
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, FM.series.length, 'weekly', weeklyMed, 'post25', post25, 'p25/75', fmP25, fmP75, buckets.map(x => `${x.fy}:${n1(x.med)}(${x.lo}-${x.hi})`).join(' '));
  console.log('derate', Object.entries(derate).map(([s, v]) => `${s} ${v == null ? 'na' : v.toFixed(1)}`).join(', '), 'sector', sectorDr.toFixed(2), 'all', sectorDrAll.toFixed(2), 'wide', sectorDrWide.toFixed(2));
  console.log('MULT', MULT, 'ev', evMed, evP25, evConv.toFixed(3), evMULT, 'SENS', SENS, 'epsSep', epsSep, 'tp', V.tp, 'upside', V.upside.toFixed(1), rating, 'medTp', medTp, 'fwd', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), trailEps);
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'cagr', n1(epsCagrFwd), n1(epsCagrHist), n1(salesCagrHist));
}
