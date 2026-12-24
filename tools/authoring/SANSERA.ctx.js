// Sansera Engineering initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the four-line end-use revenue build (Auto-ICE, tech-agnostic & xEV, ADS, other non-auto) against model revenue,
// reconciles other income, and derives the P/E and EV/EBITDA multiples once (house rule, PLAYBOOK §4 and §7c).
// PEER SET: the auto-component set of the published Uno Minda / Sona / Bosch / Craftsman / CIE India initiations (deep.json
// peers.set), Sansera outside it; BHARATFORG (exceptional-charge-distorted TTM EPS) and GABRIEL (P/E series from May-2024)
// excluded, as in every auto-component report. Forgers/machinists (BHARATFORG, RKFORGE, HAPPYFORGE, CRAFTSMAN, CIEINDIA) are
// a reference sub-set (sensitivity row). Own window: from listing (24-Sep-2021); the peers' five-year window starts
// 30-Sep-2021, so the windows match. Regime break: the stock re-rated from ~25x to 40-55x forward in FY26 on ADS; per the
// 1-Dec rule we publish on the rule and show the post-break window (from 1-Apr-2025, paired with the peers' move over the
// same window) as a flagged sensitivity row. syncBuild() writes revenue growth from the build; syncMultiples() writes the
// derived multiples (EPS does not depend on them, so one pass converges). As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SANSERA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SANSERA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SANSERA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2021-09-24', FROM = '2021-04-01', POST = '2025-04-01', PEER5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const imed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const yr = fy => SA.find(a => a.fy === fy);
const Q1 = C.q1fy27, b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) End-use revenue build vs model revenue
const LINES = ['ice', 'tax', 'ads', 'ona'];
function runBuild(BL) {
  const v = { ...BL.base }, out = []; let prev = LINES.reduce((s, k) => s + v[k], 0);
  for (let i = 0; i < 3; i++) {
    LINES.forEach(k => { v[k] *= 1 + BL[k + 'Growth'][i] / 100; });
    const rev = LINES.reduce((s, k) => s + v[k], 0);
    out.push({ y: ['FY27E', 'FY28E', 'FY29E'][i], ...Object.fromEntries(LINES.map(k => [k, v[k]])), rev, growth: (rev / prev - 1) * 100, adsShare: v.ads / rev * 100, nonIce: (1 - v.ice / rev) * 100 }); prev = rev;
  }
  return out;
}
const BL = AS.build, bld = runBuild(BL);
const baseGap = (A.sales[b] / LINES.reduce((s, k) => s + BL.base[k], 0) - 1) * 100;
bld.forEach((r, i) => { r.gap = (F.sales[i] / r.rev - 1) * 100 - baseGap; });
const assertBuild = () => bld.forEach(r => { if (Math.abs(r.gap) > 0.3) throw new Error(`SANSERA build check ${r.y}: gap ${r.gap.toFixed(2)}%. Run syncBuild().`); });

// 2) Other income: FY27E vs the run-rate (Q1FY27 before the exceptional charge x4; the four quarters to Jun-26, normal)
const QO = M.quarterly.otherIncome, ttmOI = QO.slice(-4).reduce((s, x) => s + x, 0);
const oiCheck = { fy27: F.otherIncome[0], q1x4: Q1.otherIncome * 4, ttmScreener: ttmOI, fy26: C.otherIncomeFY26.total };
const assertOi = () => { if (F.otherIncome[0] < 0.6 * oiCheck.fy26 || F.otherIncome[0] > 1.05 * oiCheck.q1x4) throw new Error(`SANSERA other income FY27E ${n0(F.otherIncome[0])} off the run-rate`); };
const nd0 = -((A.cash[b] || 0) + (A.investments[b] || 0) - A.borrowings[b]); // net debt at Mar-26, Screener basis incl. leases
const ndEbitda = F.treasury.map((t, i) => -t / F.ebitda[i]);

// 3) Forward P/E history: house forwardMedian (reported EPS, then ours), since listing; IPO months skipped; post-break
const FM = forwardMedian('SANSERA', M, { from: FROM });
const FMapr22 = forwardMedian('SANSERA', M, { from: '2022-04-01' });
const FMpost = forwardMedian('SANSERA', M, { from: POST });
const fmP25 = pct(FM.series.map(x => x[1]), 0.25), fmP75 = pct(FM.series.map(x => x[1]), 0.75);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const fwdWeekly = pxAll.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const weeklyMed = medOf(fwdWeekly.map(x => x[1]));
const byBucket = {}; fwdWeekly.forEach(([d, x]) => (byBucket[fyOf(d)] ||= []).push(x));
const buckets = Object.entries(byBucket).map(([fy, v]) => ({ fy: `FY${String(fy).slice(2)}`, eps: epsBy[fy], period: `${+fy - 2 === 2021 ? 'Sep' : 'Apr'}-${String(fy - 2).slice(2)}–${+fy - 1 === 2027 ? 'Sep-26' : 'Mar-' + String(fy - 1).slice(2)}`, n: v.length, med: medOf(v), lo: Math.min(...v), hi: Math.max(...v) }));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.pat.slice(-4).reduce((s, x) => s + x, 0) / shares, trailPe = price / trailEps; // four quarters to Jun-26
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pxYr = px.filter(([d]) => d <= '2025-09-30').at(-1)[1], ret1y = (price / pxYr - 1) * 100;
const px52 = px.filter(([d]) => d > '2025-09-30').map(x => x[1]), hi52 = Math.max(...px52, price), lo52 = Math.min(...px52, price);

// 4) Sector factor: auto-component peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians (sector-factor.js method)
const PEER_SYMS = D.peers.set, FORG = D.peers.forging, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const ALL = [...new Set(['SANSERA', ...PEER_SYMS, ...FORG])];
const PEERS = peersAsOf(['SANSERA', ...PEER_SYMS], ASOF), PALL = peersAsOf(ALL, ASOF), P = Object.fromEntries(PALL.map(p => [p.symbol, p]));
const histMed = (sym, metric, from) => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const ser = metric === 'pe' ? X.charts?.pe?.['Price to Earning'] : X.charts?.evEbitda?.['EV Multiple'];
  const v = (ser || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? +imed(v).toFixed(1) : null; };
const moveOf = (sym, metric, from) => { const cur = metric === 'pe' ? P[sym]?.pe : P[sym]?.evEbitda, m = histMed(sym, metric, from); return cur && m ? +((cur / m - 1) * 100).toFixed(1) : null; };
const factorTbl = (syms, metric, from) => syms.map(s => ({ s, cur: metric === 'pe' ? P[s]?.pe : P[s]?.evEbitda, med: histMed(s, metric, from), move: moveOf(s, metric, from) }));
const PE5 = factorTbl(PEER_SYMS, 'pe', PEER5), EV5 = factorTbl(PEER_SYMS, 'ev', PEER5), PEpost = factorTbl(PEER_SYMS, 'pe', POST), FPE = factorTbl(FORG, 'pe', PEER5);
const fac = T => +imed(T.filter(r => USED.includes(r.s) && r.move != null).map(r => r.move)).toFixed(2);
const sectorDr = fac(PE5), evDr = fac(EV5), postDr = fac(PEpost), forgDr = +imed(FPE.filter(r => r.move != null).map(r => r.move)).toFixed(2);
const sectorDrAll = +imed(PE5.filter(r => r.move != null).map(r => r.move)).toFixed(2);
const derate = Object.fromEntries([...PE5, ...FPE].map(r => [r.s, r.move])); derate.SANSERA = moveOf('SANSERA', 'pe', LISTED);
const MED5 = Object.fromEntries([...PE5, ...FPE].map(r => [r.s, r.med]));
const k = 1 + sectorDr / 100;
const shortName = s => ({ SANSERA: 'Sansera', MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', SONACOMS: 'Sona BLW', UNOMINDA: 'Uno Minda', SCHAEFFLER: 'Schaeffler India', ENDURANCE: 'Endurance Tech', ZFCVINDIA: 'ZF CV Control', TIINDIA: 'Tube Investments', MSUMI: 'Motherson Sumi Wiring', GABRIEL: 'Gabriel India', BHARATFORG: 'Bharat Forge', HAPPYFORGE: 'Happy Forgings', RKFORGE: 'Ramkrishna Forgings', CRAFTSMAN: 'Craftsman Automation', CIEINDIA: 'CIE Automotive India' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median x sector move; bull = 75th percentile x move; bear = 25th percentile x move
const MULT = { base: half(FM.median * k), bull: half(fmP75 * k), bear: half(fmP25 * k) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evAll = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), evHist = evAll.map(x => x[1]);
const evMed = pct(evHist, 0.5), evP25 = pct(evHist, 0.25), evP75 = pct(evHist, 0.75), evNow = P.SANSERA.evEbitda;
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), evConv = ttmEbitda / ebitdaSep28;
const ekx = 1 + evDr / 100;
const evMULT = { base: half(evMed * ekx * evConv), bull: half(evP75 * ekx * evConv), bear: half(evP25 * ekx * evConv) };
const SENS = { apr22: half(FMapr22.median * k), weekly: half(weeklyMed * k), post: half(FMpost.median * (1 + postDr / 100)), postNoF: half(FMpost.median), noFactor: half(FM.median), forg: half(FM.median * (1 + forgDr / 100)), all11: half(FM.median * (1 + sectorDrAll / 100)) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const peg = MULT.base / epsCagrFwd;

// Street as it stood on 30-Sep-2026 (post-Q1 notes with a target; Goldman's pre-Q1 initiation shown separately)
const ST = D.street.brokers, postQ1 = ST.filter(s => !s.preQ1 && s.tp);
const medTp = medOf(postQ1.map(s => s.tp)), lowTp = Math.min(...postQ1.map(s => s.tp)), hiTp = Math.max(...postQ1.map(s => s.tp));
const streetEps = { FY28E: [92.4, 84.1, 558 / 6.24], FY29E: [106.5, 113.5, 705 / 6.24] }; // Choice, Arihant, ICICI Sec (PAT / 6.24 cr shares)

function syncBuild() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const g = runBuild(as.build).map(x => Math.round(x.growth * 1000) / 1000);
  if (JSON.stringify(g) === JSON.stringify(as.revenueGrowth)) { console.log('SANSERA build unchanged'); return false; }
  as.revenueGrowth = g; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SANSERA build UPDATED: growth ${g}. Re-run node src/model.js SANSERA.`); return true;
}
function syncMultiples() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(x => x.key === 'pe'), ev = as.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(x => a?.[x] === c[x]);
  if (same(pe.multiple, MULT) && same(ev.multiple, evMULT)) { console.log(`SANSERA multiples unchanged: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}`); return false; }
  pe.multiple = MULT; ev.multiple = evMULT; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SANSERA multiples UPDATED: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js SANSERA, then node tools/authoring/SANSERA.js.`); return true;
}

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, POST, n0, n1, n2, pc, pc1, half, shortDate, medOf, pct, SA, SQ, QL, yr, Q1, b, price, shares, mcap, sep,
  BL, bld, assertBuild, assertOi, oiCheck, ttmOI, nd0, ndEbitda, FM, FMapr22, FMpost, fmP25, fmP75, fyOf, epsBy, fwdWeekly, weeklyMed, buckets, fwdNow, sepNow, fwd27, trailEps, trailPe, ret1y, pxYr, hi52, lo52,
  PEER_SYMS, FORG, EXCL, USED, PEERS, PALL, P, PE5, EV5, PEpost, FPE, MED5, derate, sectorDr, sectorDrAll, evDr, postDr, forgDr, k, shortName, MULT, epsSep, evHist, evMed, evP25, evP75, evNow, evMULT, evConv, ttmEbitda, ebitdaSep28, SENS,
  BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, peg, ST, postQ1, medTp, lowTp, hiTp, streetEps, syncBuild, syncMultiples };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), n1(r.growth), n1(r.adsShare), r.gap.toFixed(2)]), 'baseGap', baseGap.toFixed(3), 'oi', oiCheck, 'nd0', n0(nd0), 'ndEbitda', ndEbitda.map(n2));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, FM.series.length, 'apr22', FMapr22.median, 'post', FMpost.median, 'weekly', weeklyMed, 'p25/75', fmP25, fmP75, buckets.map(x => `${x.fy}:${n1(x.med)}(${x.n})`).join(' '));
  console.log('PE5', PE5.map(r => `${r.s} ${r.cur} ${r.med} ${r.move}`).join('; '), '| factor', sectorDr, 'all', sectorDrAll, 'ev', evDr, 'post', postDr, 'forg', forgDr, FPE.map(r => `${r.s} ${r.move}`).join(','), 'self', derate.SANSERA);
  console.log('MULT', MULT, 'SENS', SENS, 'ev', evMed, evP25, evP75, evNow, n2(evConv), evMULT, 'epsSep', epsSep, 'tp', V.tp, n1(V.upside), rating, 'medTp', medTp, lowTp, hiTp, 'fwd', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), 'ret1y', n1(ret1y), hi52, lo52);
}
