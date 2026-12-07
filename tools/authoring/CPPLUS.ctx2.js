// Aditya Infotech: derived multiples, sensitivities, rating and street figures (second half of CPPLUS.ctx.js).
module.exports = X => {
  const { OWN, OWNL, OWNB, EVS, EVB, k, kEv, sector, sectorB, sectorEvB, sectorL, SUB, half, F, V, SC, D, sep, price, medOf, qipPerShare, ratingFor, buyAt, sellAt } = X;
  // Multiples (derived, nearest half-turn): base = own forward median since 1-Oct-2025 x same-window peers' move;
  // bull = no sector move; bear = own 25th percentile x the move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const ALT = {
    postBreak: half(OWNB.med * (1 + sectorB / 100)), listing: half(OWNL.med * (1 + sectorL / 100)),
    ems: half(OWN.med * (1 + SUB.ems / 100)), appl: half(OWN.med * (1 + SUB.appl / 100)), withLG: half(OWN.med * (1 + SUB.withLG / 100)),
    withDixon: half(OWN.med * (1 + SUB.withDixon / 100)), allSet: half(OWN.med * (1 + SUB.allSet / 100)), mosl: 50, isec: 48,
  };
  const evAlt = { postBreak: half(EVB.med * (1 + sectorEvB / 100)) };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / X.A.eps[X.b], 1 / 3) - 1) * 100;
  // Street as it stood on 30-Sep-2026 (latest note per broker; 'current' = after the Q4FY26 results)
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const mosl = ST.find(s => s.broker === 'Motilal Oswal');
  const dcfPlusQip = mv('dcf').value + qipPerShare, evPlusQip = mv('ev').value + qipPerShare;
  return { MULT, evMULT, epsSep, tpAt, ALT, evAlt, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, mosl, dcfPlusQip, evPlusQip };
};

if (require.main === module) {
  const X = require('./CPPLUS.ctx');
  const { n1, n0, OWN, OWNL, OWNB, OWNH1, FMH, EVS, EVB, drW, drB, evW, sector, sectorEv, sectorB, sectorL, SUB, MULT, evMULT, ALT, evAlt, epsSep, V, rating, medTp } = X;
  console.log('OWN', OWN, 'H1', OWNH1.med, 'listing', OWNL.med, 'postBreak', OWNB.med, 'house', FMH.median, 'now fwd27', n1(X.fwd27), 'fwd28', n1(X.fwdNow), 'sep', n1(X.sepNow), 'trail', n1(X.trailPe), 'ipoPe', n1(X.ipoPe));
  console.log('EV', EVS, 'postBreak', EVB.med);
  console.log('drW', JSON.stringify(Object.fromEntries(Object.entries(drW).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('drB', JSON.stringify(Object.fromEntries(Object.entries(drB).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('evW', JSON.stringify(Object.fromEntries(Object.entries(evW).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'break', sectorB.toFixed(2), 'listing', sectorL.toFixed(2), 'SUB', JSON.stringify(Object.fromEntries(Object.entries(SUB).map(([a, v]) => [a, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'evMULT', evMULT, 'ALT', JSON.stringify(ALT), 'evAlt', evAlt, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'dcf+qip', n0(X.dcfPlusQip), 'ev+qip', n0(X.evPlusQip));
}
