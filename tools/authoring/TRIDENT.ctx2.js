// Trident: valuation outputs, street figures and what-if helpers built on TRIDENT.ctx.js.
module.exports = X => {
  const { V, F, SC, D, sep, shares, price, MULT, RAWMULT, OWN, OWN_12M, OWN_30M, SENSMV, half, medOf, NCI, buyAt, sellAt, ratingFor } = X;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
  const fwdPe = price / F.eps[1], fwdPe27 = price / F.eps[0];
  const rawAt = (m, eb = ebSep) => (eb * m - nd27 - NCI) / shares; // unrounded value per share at a multiple
  const atMult = (m, eb = ebSep) => Math.round(rawAt(m, eb));
  const up = v => (v / price - 1) * 100;
  // Unrounded target at the rounded multiple, and at the unrounded multiple
  const TP = { rounded: V.tp, unroundedAtRoundedMult: rawAt(MULT.base), atRawMult: rawAt(RAWMULT), atRawMultRounded: atMult(RAWMULT) };
  TP.upRounded = up(TP.rounded); TP.upUnrounded = up(TP.unroundedAtRoundedMult); TP.upRawMult = up(TP.atRawMult);
  TP.ratingUnrounded = ratingFor(TP.upUnrounded); TP.ratingRawMult = ratingFor(TP.upRawMult);
  TP.turnsOnRounding = TP.ratingUnrounded !== rating || TP.ratingRawMult !== rating;
  // Multiple the price needs, and the multiples at the rating lines
  const need = { mult: (price * shares + nd27 + NCI) / ebSep, ebitda: (price * shares + nd27 + NCI) / MULT.base, holdMult: (price * 0.95 * shares + nd27 + NCI) / ebSep, buyMult: (price * 1.15 * shares + nd27 + NCI) / ebSep };
  // Sensitivity multiples: shorter own windows pair with the peers' move over the same window (PLAYBOOK §7c)
  const SENS = {
    m30: half(OWN_30M * (1 + SENSMV.m30 / 100)), m12: half(OWN_12M * (1 + SENSMV.m12 / 100)), ownOnly: half(OWN.med), ht: half(OWN.med * (1 + SENSMV.ht / 100)),
    withWel: half(OWN.med * (1 + SENSMV.withWel / 100)), withPage: half(OWN.med * (1 + SENSMV.withPage / 100)), all7: half(OWN.med * (1 + SENSMV.all7 / 100)), mofsl: 12,
  };
  const trailEps = X.M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0);
  return { BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, fwdPe27, rawAt, atMult, up, TP, need, SENS, trailEps };
};

if (require.main === module) {
  const X = require('./TRIDENT.ctx');
  const { n0, n1, n2, OWN, OWN_12M, OWN_30M, evByFy, sectorMv, SENSMV, MULT, RAWMULT, PEOWN, PEMULT, peTroughFy, evTroughFy, FM, V, F, TP, need, SENS, evMove, peMove, bld } = X;
  console.log('build', bld.map(r => `${r.y} rev ${n0(r.rev)} ebitda ${n0(r.ebitda)} eps ${n2(F.eps[F.years.indexOf(r.y)])}`).join(' | '), 'shares', F.shares.toFixed(3), 'treasury', F.treasury.map(n0).join('/'));
  console.log('OWN', JSON.stringify(OWN), '12m', n2(OWN_12M), '30m', n2(OWN_30M), 'trough', evTroughFy);
  console.log('byFY', Object.entries(evByFy).map(([f, v]) => `${f}:${n1(v.med)}x px ${n1(v.px)} eb ${n0(v.eb)} toPeak ${n2(v.toPeak)}`).join(' '));
  console.log('evMove', Object.entries(evMove).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sectorMv.toFixed(2), JSON.stringify(SENSMV));
  console.log('peMove', Object.entries(peMove).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('MULT', MULT, 'raw', n2(RAWMULT), 'PE own', JSON.stringify(PEOWN), peTroughFy, PEMULT, 'house', FM.median, FM.troughYears);
  console.log('TP', JSON.stringify(TP), 'need', JSON.stringify(need), 'SENS', JSON.stringify(SENS), Object.entries(SENS).map(([k, m]) => `${k}:${X.atMult(m)}`).join(' '), 'nd27', n0(X.nd27), 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'pe', n0(X.mv('pe').value), 'dcf', n0(X.mv('dcf').value), 'now', n1(X.fwdEvNow), n1(X.fwdPe));
}
