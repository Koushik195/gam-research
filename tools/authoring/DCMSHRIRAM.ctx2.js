// DCM Shriram initiation: shared context, part 2. Re-exports DCMSHRIRAM.ctx.js and adds the sector factors (sector-factor.js
// method), the derived multiples, the MAT-credit value, the sensitivities (incl. a peer-multiple sum of the parts), the checks
// that assumptions.json carries the derivation, the rating and the street.
const X1 = require('./DCMSHRIRAM.ctx');
const { fs, path, ROOT, M, F, V, SC, AS, C, D, ASOF, FIVE, FROM, half, medI, statOf, price, SHARES, sep, HB, H5, HP, HPR, SEGF, ebH, evSeries, sEvAll, PX, fwdNowVsMed, scr, peersAsOf, buyAt, sellAt, ratingFor, ruleText, r5, r10, fyOf, trough } = X1;

// ---------------------------------------------------------------- 4) Sector factors at the 30-Sep-2026 close vs five-year medians
const PS = D.peers, SETS = { base: PS.primarySet, ...Object.fromEntries(Object.entries(PS.sensitivitySets).map(([k, v]) => [k, v.set])) };
const ALL = [...new Set([...Object.values(SETS).flat(), 'KAJARIACER', 'CHEMPLASTS', 'DCMSHRIRAM'])];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const RAW = {}; const rawOf = s => (RAW[s] ||= scr(s));
const KEY = { ev: ['evEbitda', 'EV Multiple', 'evEbitda'], pe: ['pe', 'Price to Earning', 'pe'] };
const medFrom = (s, m, from = FIVE) => medI((rawOf(s).charts?.[KEY[m][0]]?.[KEY[m][1]] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const rnd1 = v => Math.round(v * 10) / 10;
const moveOf = (s, m, from = FIVE) => { const cur = P[s]?.[KEY[m][2]], med = medFrom(s, m, from); return cur && med ? rnd1((cur / med - 1) * 100) : null; };
const setMove = (set, m, from = FIVE) => medI(set.map(s => moveOf(s, m, from)).filter(v => v != null));
const MOVES = Object.fromEntries(ALL.map(s => [s, { ev: moveOf(s, 'ev'), pe: moveOf(s, 'pe'), evNow: P[s]?.evEbitda, peNow: P[s]?.pe, ev5: medFrom(s, 'ev'), pe5: medFrom(s, 'pe') }]));
const FAC = Object.fromEntries(Object.entries(SETS).map(([k, set]) => [k, { ev: setMove(set, 'ev'), pe: setMove(set, 'pe'), evNow: medI(set.map(s => P[s]?.evEbitda).filter(Boolean)) }]));
const SET_EV = FAC.base.ev, SET_PE = FAC.base.pe, k = 1 + SET_EV / 100, kpe = 1 + SET_PE / 100;
// EBITDA-weighted conglomerate factor (sensitivity): each business's FY26 PBDIT share x its sector's EV/EBITDA move
const fy26 = X1.fy26, W = { cv: fy26.chemEbitda + fy26.vinylEbitda, sugar: fy26.sugarEbitda, fen: fy26.fenEbitda, agro: fy26.sfsEbitda + fy26.bioEbitda, fert: fy26.fertEbitda };
const WSET = { cv: 'base', sugar: 'sugar', fen: 'buildingMaterials', agro: 'agro', fert: 'fert' }, Wsum = Object.values(W).reduce((t, v) => t + v, 0);
const wFactor = Object.entries(W).reduce((t, [kk, v]) => t + v / Wsum * FAC[WSET[kk]].ev, 0);

// ---------------------------------------------------------------- 5) Derived multiples
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) }, derived = HB.med * k;
const PEM = { base: half(HP.med * kpe), bull: half(HP.p75 * kpe), bear: half(HP.p25 * kpe) }, derivedPe = HP.med * kpe;
const ebSep = sep(F.ebitda), epsSep = sep(F.eps);
const ndSep27 = -(F.treasury[0] + F.treasury[1]) / 2;
const MAT = { total: C.q1fy27.matCredit, perYear: 75, ke: 11.6 }; // ~5 years of use from FY27 (CFO); value at Sep-27E of what is left
MAT.left = MAT.total - MAT.perYear * 1.5; MAT.pv = Math.round(Array.from({ length: Math.ceil(MAT.left / MAT.perYear) }, (_, i) => Math.min(MAT.perYear, MAT.left - i * MAT.perYear) / Math.pow(1 + MAT.ke / 100, i + 0.5)).reduce((t, v) => t + v, 0));
const NCI = 21;
const val = m => r10((m * ebSep - ndSep27 + MAT.pv - NCI) / SHARES), perTurn = ebSep / SHARES;
// Sensitivities on the multiple (each re-derived, never in the base)
const exFy24 = statOf(sEvAll.filter(([d]) => fyOf(d) !== 2024 && !trough(ebH, fyOf(d))).map(x => x[1]));
const capexWin = statOf(evSeries('2024-04-01').map(x => x[1])), capexMove = setMove(SETS.base, 'ev', '2024-04-01');
const SENS = {
  noFactor: half(HB.med), every5: half(H5.med * k), chlorOnly: half(HB.med * (1 + FAC.chlorOnly.ev / 100)), withGhcl: half(HB.med * (1 + FAC.withGhcl.ev / 100)),
  weighted: half(HB.med * (1 + wFactor / 100)), exFy24: half(exFy24.med * k), own: half(HB.med * (1 + fwdNowVsMed / 100)), capexWin: half(capexWin.med * (1 + capexMove / 100)),
};
// Peer-multiple sum of the parts (sensitivity): each business at its sector's median trailing EV/EBITDA at the 30-Sep close
const segSep = kk => sep(SEGF[kk].adjEbitda), unallocSep = -sep(F.unalloc);
const SOTPP = [
  ['Chemicals & Vinyl', segSep('chem') + segSep('vinyl'), FAC.base.evNow, 'chemicals set'], ['Sugar & ethanol', segSep('sugar'), FAC.sugar.evNow, 'sugar set'],
  ['Fenesta', segSep('fen'), FAC.buildingMaterials.evNow, 'building materials'], ['SFS + Bioseed', segSep('sfs') + segSep('bio'), FAC.agro.evNow, 'agrochemicals'], ['Fertiliser', segSep('fert'), FAC.fert.evNow, 'fertiliser set'],
].map(([name, eb, mult, set]) => ({ name, eb, mult: half(mult), set, ev: eb * half(mult) }));
const sotpGross = SOTPP.reduce((t, p) => t + p.ev, 0), sotpSegEb = SOTPP.reduce((t, p) => t + p.eb, 0), sotpBlend = sotpGross / sotpSegEb;
const sotpEv = sotpGross - unallocSep * sotpBlend, sotpVal = r10((sotpEv - ndSep27 + MAT.pv - NCI) / SHARES), sotpVal20 = r10((sotpEv * 0.8 - ndSep27 + MAT.pv - NCI) / SHARES);
const incentiveUplift = 80 * MULT.base / SHARES; // Gujarat incentive (other income) valued at the multiple: not in the base

// ---------------------------------------------------------------- 6) Checks
const PRIM = AS.valuation.parts.filter(p => p.multiple), PEA = AS.valuation.blend.methods.find(x => x.key === 'pe');
const same = (a, c) => ['base', 'bull', 'bear'].every(kk => a?.[kk] === c[kk]);
const multOk = PRIM.every(p => same(p.multiple, MULT)) && same(PEA.multiple, PEM);
const matOk = AS.valuation.parts.find(p => /MAT/.test(p.name))?.adj?.base === MAT.pv;
if (!process.env.TP_NOCHECK) {
  if (!multOk || !matOk) throw new Error(`DCMSHRIRAM: assumptions differ from the derivation (EV ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}, MAT ${MAT.pv}); run node tools/authoring/DCMSHRIRAM.mult.js`);
  if (Math.abs(val(MULT.base) - V.tp) > 10) throw new Error(`DCMSHRIRAM: engine target ${V.tp} vs derivation ${val(MULT.base)}`);
}

// ---------------------------------------------------------------- 7) Rating and street
const rating = ratingFor(V.upside), buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
const ST = D.street.brokers, mv = key => V.blend.methods.find(m => m.key === key);
const divYield = F.dps[0] / price * 100;
const shortName = s => ({ GUJALKALI: 'Gujarat Alkalies', EPIGRAL: 'Epigral', DCW: 'DCW', TATACHEM: 'Tata Chemicals', CENTENKA: 'Century Enka', GHCL: 'GHCL', CHEMPLASTS: 'Chemplast Sanmar', DCMSHRIRAM: 'DCM Shriram' }[s] || s);

module.exports = { ...X1, SETS, P, MOVES, FAC, SET_EV, SET_PE, k, kpe, W, WSET, wFactor, MULT, derived, PEM, derivedPe, ebSep, epsSep, ndSep27, MAT, NCI, val, perTurn, exFy24, capexWin, capexMove, SENS,
  SOTPP, sotpGross, sotpBlend, sotpEv, sotpVal, sotpVal20, unallocSep, incentiveUplift, multOk, rating, ruleText, buyBelow, sellAbove, ST, mv, divYield, shortName, moveOf, setMove };

if (require.main === module) {
  const X = module.exports;
  console.log('factors', JSON.stringify(FAC), 'weighted', wFactor.toFixed(2));
  console.log('moves base', JSON.stringify(Object.fromEntries(SETS.base.map(s => [s, MOVES[s]]))));
  console.log('MULT', MULT, derived.toFixed(2), 'PEM', PEM, derivedPe.toFixed(2), 'SENS', JSON.stringify(SENS), 'exFy24', exFy24.med, 'capexWin', capexWin.med, capexMove);
  console.log('MAT', MAT, 'ndSep27', Math.round(X.ndSep27), 'ebSep', Math.round(ebSep), 'val', val(MULT.base), val(MULT.bull), val(MULT.bear), 'perTurn', perTurn.toFixed(1));
  console.log('SOTP', SOTPP.map(p => `${p.name} ${Math.round(p.eb)}x${p.mult}`).join(', '), 'blend', sotpBlend.toFixed(2), 'val', sotpVal, sotpVal20, 'incentive', incentiveUplift.toFixed(0));
  console.log('TP', V.tp, V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk);
}
