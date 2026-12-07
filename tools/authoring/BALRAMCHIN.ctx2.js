// Balrampur initiation: shared context, part 2. Re-exports BALRAMCHIN.ctx.js and adds the sugar sector factor (PLAYBOOK §7c;
// the sugar set is set here: TRIVENI, DALMIASUG, DHAMPURSUG, EIDPARRY, RENUKA, BAJAJHIND, with EIDPARRY/RENUKA/BAJAJHIND
// excluded as distorted; EV/EBITDA factor from the three usable names; P/E factor with Triveni also excluded, widened under the
// thin-peer rule; reproduced per peer at the 30-Sep close as tools/authoring/sector-factor.js does), per-peer trough
// diagnostics, the derived EV/EBITDA (primary) and P/E (cross-check) multiples, sensitivities, the checks that
// assumptions.json carries the derived multiples, the rating and the street table.
const X1 = require('./BALRAMCHIN.ctx');
const { fs, path, ROOT, RD, M, F, V, SC, AS, ASOF, n0, n1, half, medI, statOf, price, SHARES, sep, HB, H5, HP, HPR, SEGF, ebH, evSeries, PX, netDebtSep28, fwdNowVsMed, C } = X1;
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const D = JSON.parse(fs.readFileSync(path.join(RD, 'deep.json'), 'utf8'));

// ---------------------------------------------------------------- 4) Sugar sector factor (five-year, as sector-factor.js)
const FIVE = '2021-09-30', SET = D.peers.set, EVSET = D.peers.evUsed, PESET = D.peers.peWidened, WIDE = ['BANARISUG', 'AVADHSUGAR', 'MAGADSUGAR', 'DWARKESH', 'UTTAMSUGAR'];
const ALL = [...SET, ...WIDE, 'BALRAMCHIN'];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const RAW = {}; const rawOf = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const KEY = { ev: ['evEbitda', 'EV Multiple', 'evEbitda'], pe: ['pe', 'Price to Earning', 'pe'] };
const medFrom = (s, m, from) => medI((rawOf(s).charts?.[KEY[m][0]]?.[KEY[m][1]] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (s, m, from = FIVE) => { const cur = P[s]?.[KEY[m][2]], med = medFrom(s, m, from); return cur && med ? rnd1((cur / med - 1) * 100) : null; };
const MED5 = Object.fromEntries(ALL.map(s => [s, { ev: medFrom(s, 'ev', FIVE), pe: medFrom(s, 'pe', FIVE) }]));
const derate = Object.fromEntries(ALL.map(s => [s, { ev: moveOf(s, 'ev'), pe: moveOf(s, 'pe') }]));
const setMove = (set, m, from = FIVE) => medI(set.map(s => moveOf(s, m, from)).filter(v => v != null));
const sectorEv = setMove(EVSET, 'ev'), sectorPe = setMove(PESET, 'pe');
const SET_EV = D.peers.factorEvFive, SET_PE = D.peers.factorPeFive;
const FACTOR_DIFF = Math.abs(sectorEv - SET_EV) > 0.05 || Math.abs(sectorPe - SET_PE) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced sugar factor EV ${sectorEv.toFixed(2)}% / P/E ${sectorPe.toFixed(2)}% differs from deep.json ${SET_EV}% / ${SET_PE}%`);
const k = 1 + SET_EV / 100, kpe = 1 + SET_PE / 100;
// Trough diagnostics at the as-of date: TTM (four quarters to Jun-2026) vs the highest of FY24-26
function diag(s) {
  const X = rawOf(s), pl = X.tables['profit-loss'], q = X.tables.quarters, qi = q.periods.indexOf('Jun 2026');
  const ttm = r => (qi >= 3 ? q.rows[r].slice(qi - 3, qi + 1).reduce((t, v) => t + (v || 0), 0) : null);
  const fy = (r, y) => { const j = pl.periods.findIndex(p => p.startsWith(`Mar ${y}`)); return j >= 0 ? pl.rows[r][j] : null; };
  const pk = r => Math.max(...[2024, 2025, 2026].map(y => fy(r, y)).filter(v => v != null));
  const e = ttm('Operating Profit'), eps = ttm('EPS in Rs');
  return { ttmEb: e, pkEb: pk('Operating Profit'), ebRatio: e / pk('Operating Profit'), ttmEps: eps, pkEps: pk('EPS in Rs'), epsRatio: eps / pk('EPS in Rs') };
}
const DIAG = Object.fromEntries([...SET, ...WIDE].filter(s => s !== 'DWARKESH').map(s => [s, diag(s)]));
const cycleMove = s => { const d = DIAG[s]; return rnd1((P[s].evEbitda * d.ebRatio / MED5[s].ev - 1) * 100); }; // EV on the three-year peak EBITDA vs median
const sectorEvCycle = medI(EVSET.map(cycleMove));
const shortName = s => ({ TRIVENI: 'Triveni Engineering', DALMIASUG: 'Dalmia Bharat Sugar', DHAMPURSUG: 'Dhampur Sugar', EIDPARRY: 'EID Parry', RENUKA: 'Shree Renuka Sugars', BAJAJHIND: 'Bajaj Hindusthan Sugar', BANARISUG: 'Bannari Amman Sugars', AVADHSUGAR: 'Avadh Sugar & Energy', MAGADSUGAR: 'Magadh Sugar & Energy', DWARKESH: 'Dwarikesh Sugar', UTTAMSUGAR: 'Uttam Sugar', BALRAMCHIN: 'Balrampur Chini' }[s] || s);

// ---------------------------------------------------------------- 5) Derived multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) }, derived = HB.med * k;
const PEM = { base: half(HP.med * kpe), bull: half(HP.p75 * kpe), bear: half(HP.p25 * kpe) }, derivedPe = HP.med * kpe;
const ebSepBase = sep(F.ebitda), epsSep = sep(F.eps);
const r5 = v => Math.round(v / 5) * 5;
const val = m => r5((m * ebSepBase - netDebtSep28) / SHARES); // value per share at a given EV/EBITDA multiple (engine basis)
const perTurn = ebSepBase / SHARES;
const WIN = { pla: '2024-03-01', ltm: '2025-10-01' }; // window since the PLA announcement (Feb-2024); last 12 months
const HW = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, statOf(evSeries(f).map(x => x[1]))]));
const WMOVE = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, setMove(EVSET, 'ev', f)]));
const exTri = setMove(['DALMIASUG', 'DHAMPURSUG'], 'ev'), wideEv = setMove([...EVSET, 'BANARISUG', 'AVADHSUGAR', 'MAGADSUGAR'], 'ev');
const SENS = {
  every5: half(H5.med * k), noFactor: half(HB.med), exTri: half(HB.med * (1 + exTri / 100)), wide: half(HB.med * (1 + wideEv / 100)), cycle: half(HB.med * (1 + sectorEvCycle / 100)),
  own: half(HB.med * (1 + fwdNowVsMed / 100)), mid: half(HB.med * (1 + (SET_EV + fwdNowVsMed) / 2 / 100)),
  pla: half(HW.pla.med * (1 + WMOVE.pla / 100)), ltm: half(HW.ltm.med * (1 + WMOVE.ltm / 100)),
};
// Street-shaped sum of the parts (Elara, Feb-2026: 11x sugar & distillery, 15x PLA, FY28E) on our Sep-28E numbers: sensitivity only
const coreSep = sep(SEGF.sugar.adjEbitda) + sep(SEGF.dist.adjEbitda) - sep(AS.unallocated), plaSep = sep(SEGF.pla.adjEbitda);
const sotpEv = 11 * coreSep + 15 * plaSep, sotpStreet = r5((sotpEv - netDebtSep28) / SHARES), sotpImplied = sotpEv / ebSepBase;
const auxUplift = (C.auxilo.lastRoundValueCr - C.auxilo.bookMar26) / SHARES;
const keV = V.ke, roeSus = F.roe[2];

// ---------------------------------------------------------------- 6) Checks: assumptions carry the derived multiples; target = the EV/EBITDA value
const EVA = AS.valuation.blend.methods.find(x => x.key === 'ev'), PEA = AS.valuation.blend.methods.find(x => x.key === 'pe');
const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
const multOk = same(EVA.multiple, MULT), peOk = same(PEA.multiple, PEM);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !peOk) throw new Error(`BALRAMCHIN: assumptions multiples differ from the derivation (EV ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}); run node tools/authoring/BALRAMCHIN.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'ev').value; if (tp !== r5(pv)) throw new Error(`BALRAMCHIN ${c} target ${tp} is not the EV/EBITDA value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 7) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
const ST = D.street.brokers, br = nm => ST.find(s => s.broker.startsWith(nm)), dam = br('DAM'), hdfc = br('HDFC'), elara = br('Elara'), jm = br('JM');
const withTp = ST.filter(s => s.tp), standing = ST.filter(s => s.standing), medTp = medI(standing.map(s => s.tp));
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / (price * SHARES) * 100;

module.exports = { ...X1, D, SET, EVSET, PESET, WIDE, ALL, P, MED5, derate, sectorEv, sectorPe, SET_EV, SET_PE, FACTOR_DIFF, k, kpe, DIAG, cycleMove, sectorEvCycle, shortName, moveOf, setMove,
  MULT, derived, PEM, derivedPe, ebSepBase, epsSep, r5, val, perTurn, WIN, HW, WMOVE, exTri, wideEv, SENS, coreSep, plaSep, sotpEv, sotpStreet, sotpImplied, auxUplift, keV, roeSus, multOk, peOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, dam, hdfc, elara, jm, withTp, standing, medTp, divYield, fcfYield };

if (require.main === module) {
  const X = module.exports;
  console.log('EV own', JSON.stringify(HB), '| every5', H5.med, '| by fwd FY', X.FWDFY.map(f => `${f.fy} ${f.med} (${f.n})`).join(', '));
  console.log('P/E own', JSON.stringify(HP), '| reported', HPR.med, '| troughs EBITDA', X.troughEb, 'EPS', X.troughEps, 'rep', X.troughEpsRep);
  console.log('factor EV', sectorEv.toFixed(2), 'P/E', sectorPe.toFixed(2), '| exTri', exTri, 'wide', wideEv, 'cycle', sectorEvCycle, '| moves', JSON.stringify(derate));
  console.log('diag', JSON.stringify(Object.fromEntries(Object.entries(DIAG).map(([s, d]) => [s, [Math.round(d.ttmEb), +d.ebRatio.toFixed(2), +d.ttmEps.toFixed(2), +d.epsRatio.toFixed(2)]]))));
  console.log('MULT', MULT, derived.toFixed(2), 'PEM', PEM, derivedPe.toFixed(2), 'SENS', JSON.stringify(SENS), 'windows', JSON.stringify(HW.pla.med), HW.ltm.med, JSON.stringify(WMOVE), 'sotp', sotpStreet, n1(sotpImplied), 'aux', auxUplift.toFixed(1));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, peOk, 'EBITDA', F.ebitda.map(n0), 'sep', n0(ebSepBase), 'ND sep28', n0(netDebtSep28), 'per turn', n1(perTurn));
}
