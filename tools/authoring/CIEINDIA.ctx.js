// CIE Automotive India initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the two-region revenue build (India, Europe incl. Mexico) against model revenue and margin, reconciles other
// income, builds EPS before one-offs (continuing operations before exceptional items) and derives the P/E and EV/EBITDA
// multiples (PLAYBOOK §4, §7c, §7d) once. syncBuild() writes growth and margin from the build into assumptions.json;
// syncMultiples() writes the derived multiples. December year-end: forward EPS at date d = the next full calendar year.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CIEINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CIEINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CIEINDIA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // CY25 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = ¼ CY27E + ¾ CY28E (PLAYBOOK §7d)

// 1) Two-region build vs model revenue and margin
function runBuild(BL) {
  let ind = BL.base.india, eur = BL.base.europe, prev = ind + eur + BL.base.elim; const out = [];
  for (let i = 0; i < 3; i++) {
    ind *= 1 + BL.indiaGrowth[i] / 100; eur *= 1 + BL.europeGrowth[i] / 100;
    const rev = ind + eur + BL.base.elim, eb = ind * BL.indiaMargin[i] / 100 + eur * BL.europeMargin[i] / 100;
    out.push({ y: ['CY26E', 'CY27E', 'CY28E'][i], ind, eur, rev, eb, margin: eb / rev * 100, growth: (rev / prev - 1) * 100, indShare: ind / (ind + eur) * 100 }); prev = rev;
  }
  return out;
}
const BL = AS.build, bld = runBuild(BL), baseGap = (A.sales[b] / (BL.base.india + BL.base.europe + BL.base.elim) - 1) * 100;
bld.forEach((r, i) => { r.gap = (F.sales[i] / r.rev - 1) * 100 - baseGap; r.mGap = F.ebitdaMargin[i] - r.margin; });
const assertBuild = () => bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.mGap) > 0.06) throw new Error(`CIEINDIA build check ${r.y}: gap ${r.gap.toFixed(2)}%, margin gap ${r.mGap.toFixed(2)}pp. Run syncBuild().`); });

// 2) Other income: treasury yield on the engine's net cash + built non-treasury items; check CY26E vs the H1 CY26 run-rate
const H1 = { sales: 2612 + 2621, ebitda: 402 + 390, oi: 31 + 31, interest: 9 + 10, dep: 94 + 97, pbt: 329 + 313, pat: 249 + 236 }; // Screener quarters Mar-26, Jun-26
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const oiTreasury = F.otherIncome.map((x, i) => x - AS.otherIncome[i]);
const assertOi = () => { const r = F.otherIncome[0] / (2 * H1.oi); if (r < 0.85 || r > 1.15) throw new Error(`CIEINDIA other income CY26E ${n0(F.otherIncome[0])} vs 2x H1 ${2 * H1.oi}`); };

// 3) EPS before one-offs (continuing operations before exceptional items; company PAT series, Q4CY25 deck) and the forward P/E
const repBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Dec \d{4}$/.test(p)) repBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { repBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const cleanBy = { ...repBy }; C.annualKpis.forEach(k => { if (k.cleanEps != null) cleanBy[2000 + +k.fy.slice(2, 4)] = k.cleanEps; });
const cyOf = d => +d.slice(0, 4) + 1; // next full calendar year
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pxW = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0); // the house grid (forwardSeries)
const onEps = (by, from = FROM) => { const all = pxW.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[cyOf(d)] * 10) / 10, cyOf(d)]);
  const kept = all.filter(x => !trough(by, x[2])); const v = kept.map(x => x[1]);
  return { all, kept, med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), troughYears: [...new Set(all.filter(x => trough(by, x[2])).map(x => `CY${String(x[2]).slice(2)}`))] }; };
const OWN = onEps(cleanBy), POST23 = onEps(cleanBy, '2023-01-01');
const FM = forwardMedian('CIEINDIA', M); // house function, reported EPS
const buckets = [...new Set(OWN.all.map(x => x[2]))].map(y => { const v = OWN.all.filter(x => x[2] === y).map(x => x[1]), r = pxW.filter(([d]) => d >= FROM && cyOf(d) === y).map(([d, p]) => Math.round(p / repBy[y] * 10) / 10);
  return { cy: `CY${String(y).slice(2)}`, period: `${y - 1 === 2021 ? 'Apr' : 'Jan'}-${String(y - 1).slice(2)}–${y - 1 === 2026 ? 'Sep' : 'Dec'}-${String(y - 1).slice(2)}`, n: v.length, clean: cleanBy[y], rep: repBy[y], med: medOf(v), repMed: medOf(r), trough: trough(cleanBy, y), repTrough: trough(repBy, y) }; });
const fwdPe = forwardSeries('CIEINDIA', M, 'eps').filter(x => x[0] >= '2016-01-01');
const sepNow = price / sep(F.eps), fwd26 = price / F.eps[0], fwd27 = price / F.eps[1];
const ttmEps = M.quarterly.pat.slice(-4).reduce((s, x) => s + x, 0) / shares, trailPe = price / ttmEps;

// 4) Sector factor: auto-component set (published RKFORGE / CRAFTSMAN / SONACOMS / UNOMINDA union), CIE outside it (§7c),
//    reproduced the way tools/authoring/sector-factor.js does (interpolated median of positive weekly points; close via asof-peers).
const PEER_SYMS = D.peers.set, FORG = D.peers.forging, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const ALL = [...new Set([...PEER_SYMS, ...FORG, 'CIEINDIA'])];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const imed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const histMed = (sym, metric, from) => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const ser = metric === 'pe' ? X.charts?.pe?.['Price to Earning'] : X.charts?.evEbitda?.['EV Multiple'];
  const v = (ser || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? +imed(v).toFixed(1) : null; };
const moveOf = (sym, metric, from) => { const cur = metric === 'pe' ? P[sym]?.pe : P[sym]?.evEbitda, m = histMed(sym, metric, from); return cur && m ? +((cur / m - 1) * 100).toFixed(1) : null; };
const factorTbl = (syms, metric, from) => syms.map(s => ({ s, cur: metric === 'pe' ? P[s]?.pe : P[s]?.evEbitda, med: histMed(s, metric, from), move: moveOf(s, metric, from) }));
const PE5 = factorTbl(PEER_SYMS, 'pe', '2021-09-30'), EV5 = factorTbl(PEER_SYMS, 'ev', '2021-09-30'), PE23 = factorTbl(PEER_SYMS, 'pe', '2023-01-01'), FPE = factorTbl(FORG, 'pe', '2021-09-30');
const fac = T => imed(T.filter(r => USED.includes(r.s) && r.move != null).map(r => r.move));
const sectorDr = fac(PE5), evDr = fac(EV5), post23Dr = fac(PE23), forgDr = imed(FPE.filter(r => r.move != null).map(r => r.move));
const k = 1 + sectorDr / 100;
const shortName = s => ({ MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', SONACOMS: 'Sona BLW', UNOMINDA: 'Uno Minda', SCHAEFFLER: 'Schaeffler India', ENDURANCE: 'Endurance Tech', ZFCVINDIA: 'ZF CV Control', TIINDIA: 'Tube Investments', MSUMI: 'Motherson Sumi Wiring', GABRIEL: 'Gabriel India', BHARATFORG: 'Bharat Forge', HAPPYFORGE: 'Happy Forgings', RKFORGE: 'Ramkrishna Forgings', CRAFTSMAN: 'Craftsman Automation', CIEINDIA: 'CIE Automotive India' }[s] || s);

// 5) Multiples (nearest half-turn): base = own clean median x sector move; bull/bear = 75th/25th percentile x the same move
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const SENS = { house: half(FM.median * k), post23: half(POST23.med * (1 + post23Dr / 100)), noFactor: half(OWN.med), forg: half(OWN.med * (1 + forgDr / 100)), street: 18 };
const evAll = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), evHist = evAll.map(x => x[1]);
const evMed = pct(evHist, 0.5), evP25 = pct(evHist, 0.25), evP75 = pct(evHist, 0.75), evNow = P.CIEINDIA.evEbitda;
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), evConv = ttmEbitda / ebitdaSep28;
const ekx = 1 + evDr / 100;
const evMULT = { base: half(evMed * ekx * evConv), bull: half(evP75 * ekx * evConv), bear: half(evP25 * ekx * evConv) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));

function syncBuild() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const r = runBuild(as.build), g = r.map(x => Math.round(x.growth * 1000) / 1000), m = r.map(x => Math.round(x.margin * 1000) / 1000);
  if (JSON.stringify(g) === JSON.stringify(as.revenueGrowth) && JSON.stringify(m) === JSON.stringify(as.ebitdaMargin)) { console.log('CIEINDIA build unchanged'); return false; }
  as.revenueGrowth = g; as.ebitdaMargin = m; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`CIEINDIA build UPDATED: growth ${g}, margin ${m}. Re-run node src/model.js CIEINDIA.`); return true;
}
function syncMultiples() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(x => x.key === 'pe'), ev = as.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(x => a?.[x] === c[x]);
  if (same(pe.multiple, MULT) && same(ev.multiple, evMULT)) { console.log(`CIEINDIA multiples unchanged: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}`); return false; }
  pe.multiple = MULT; ev.multiple = evMULT; fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`CIEINDIA multiples UPDATED: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js CIEINDIA, then node tools/authoring/CIEINDIA.js.`); return true;
}

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep,
  BL, bld, assertBuild, H1, treas0, oiTreasury, assertOi, repBy, cleanBy, cyOf, OWN, POST23, FM, buckets, fwdPe, sepNow, fwd26, fwd27, ttmEps, trailPe,
  PEER_SYMS, FORG, EXCL, USED, PEERS, P, PE5, EV5, PE23, FPE, sectorDr, evDr, post23Dr, forgDr, k, shortName, MULT, epsSep, SENS, evHist, evAll, evMed, evP25, evP75, evNow, evConv, ttmEbitda, ebitdaSep28, evMULT,
  BM, mv, rating, buyBelow, sellAbove, ST, medTp, syncBuild, syncMultiples };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.ind), Math.round(r.eur), Math.round(r.rev), n1(r.growth), n2(r.margin), r.gap.toFixed(2), r.mGap.toFixed(2)]), 'baseGap', baseGap.toFixed(3));
  console.log('oi', F.otherIncome.map(n0), 'treasury part', oiTreasury.map(n0), 'H1x2', 2 * H1.oi, 'treas0', n0(treas0));
  console.log('OWN', OWN.med, OWN.p25, OWN.p75, OWN.troughYears, OWN.kept.length, '| post23', POST23.med, post23Dr, '| house', FM.median, FM.medianAll, FM.troughYears, 'eps', F.eps.map(n2));
  console.log(buckets.map(x => `${x.cy} ${x.period}: clean ${x.clean} ${n1(x.med)}x${x.trough ? ' T' : ''} | rep ${x.rep} ${n1(x.repMed)}x${x.repTrough ? ' T' : ''} (${x.n})`).join('\n'));
  console.log('PE5', PE5.map(r => `${r.s} ${r.cur} ${r.med} ${r.move}`).join('; '), '| factor', sectorDr, 'ev', evDr, 'post23', post23Dr, 'forg', forgDr, FPE.map(r => `${r.s} ${r.move}`).join(','));
  console.log('MULT', MULT, 'SENS', SENS, 'ev', evMed, evP25, evP75, evNow, n2(evConv), evMULT, 'epsSep', epsSep, 'tp', V.tp, n1(V.upside), rating, 'fwd', n1(fwd26), n1(fwd27), n1(sepNow), 'trail', n1(trailPe));
}
