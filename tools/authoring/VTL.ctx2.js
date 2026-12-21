// Vardhman Textiles: valuation outputs, street figures and what-if helpers built on VTL.ctx.js.
module.exports = X => {
  const { V, F, SC, D, C, sep, shares, price, MULT, RAWMULT, OWN, OWN_12M, OWN_STRICT, k, SENSMV, half, medOf, NCI, buyAt, sellAt, ratingFor } = X;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const ncPart = SP.find(p => /net cash|net debt/i.test(p.name)), nc27 = ncPart ? ncPart.metric : 0; // + = net cash
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, LIVE = ST.filter(s => s.current), medTp = medOf(LIVE.map(s => s.tp));
  const fwdPe = price / F.eps[1], fwdPe27 = price / F.eps[0];
  const rawAt = (m, eb = ebSep, extra = 0) => (eb * m + nc27 - NCI + extra) / shares; // unrounded value per share at a multiple
  const atMult = (m, eb = ebSep, extra = 0) => Math.round(rawAt(m, eb, extra) / 10) * 10;
  const up = v => (v / price - 1) * 100;
  // Unrounded target at the rounded multiple, and at the unrounded multiple
  const TP = { rounded: V.tp, unroundedAtRoundedMult: rawAt(MULT.base), atRawMult: rawAt(RAWMULT), atRawMultRounded: atMult(RAWMULT) };
  TP.upRounded = up(TP.rounded); TP.upUnrounded = up(TP.unroundedAtRoundedMult); TP.upRawMult = up(TP.atRawMult);
  TP.ratingUnrounded = ratingFor(TP.upUnrounded); TP.ratingRawMult = ratingFor(TP.upRawMult);
  TP.turnsOnRounding = TP.ratingUnrounded !== rating || TP.ratingRawMult !== rating;
  // Multiple the price needs, and the EBITDA it needs at our multiple
  const evAt = p => p * shares - nc27 + NCI;
  const need = { mult: evAt(price) / ebSep, ebitda: evAt(price) / MULT.base, sellMult: evAt(price * 0.95) / ebSep, buyMult: evAt(price * 1.15) / ebSep };
  // Associate at market: 20.08% of Vardhman Special Steels at the 30-Sep close less a 20% holding discount, in place of book
  const vs = C.associates.vsslMarket, vsBook = C.associates.rows[0][3];
  const VSSL = { market: vs.value, book: vsBook, after: vs.value * 0.8, extra: vs.value * 0.8 - vsBook };
  VSSL.perShare = VSSL.extra / shares; VSSL.tp = atMult(MULT.base, ebSep, VSSL.extra);
  const mofslEb28 = 1823; // MOFSL FY28E EBITDA after the 1-Aug-2026 cut of 3.5% from Rs1,890 cr (deep.json street.estimates)
  const SENS = {
    m12: half(OWN_12M * (1 + SENSMV.m12 / 100)), strict: half(OWN_STRICT * k), ownOnly: half(OWN.med), withWel: half(OWN.med * (1 + SENSMV.withWel / 100)),
    withPage: half(OWN.med * (1 + SENSMV.withPage / 100)), all7: half(OWN.med * (1 + SENSMV.all7 / 100)), mofsl11: 11, mofsl10: 10, elara: 7.5,
  };
  const trailEps = X.M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0);
  return { BM, mv, SP, ebSep, epsSep, nc27, rating, buyBelow, sellAbove, ST, LIVE, medTp, fwdPe, fwdPe27, rawAt, atMult, up, TP, need, SENS, VSSL, mofslEb28, trailEps };
};

if (require.main === module) {
  const X = require('./VTL.ctx');
  const { n0, n1, n2, OWN, OWN_12M, OWN_STRICT, evByFy, sectorMv, SENSMV, MULT, RAWMULT, PEOWN, PEMULT, peTroughFy, evTroughFy, FM, V, F, TP, need, SENS, evMove, peMove, bld } = X;
  console.log('build', bld.map(r => `${r.y} rev ${n0(r.rev)} ebitda ${n0(r.ebitda)} eps ${n2(F.eps[F.years.indexOf(r.y)])}`).join(' | '), 'shares', F.shares.toFixed(4), 'treasury', F.treasury.map(n0).join('/'));
  console.log('OWN', JSON.stringify(OWN), '12m', n2(OWN_12M), 'strict', n2(OWN_STRICT), 'trough', evTroughFy);
  console.log('byFY', Object.entries(evByFy).map(([f, v]) => `${f}:${n1(v.med)}x eb ${n0(v.eb)} toPeak ${n2(v.toPeak)} n${v.n}`).join(' '));
  console.log('evMove', Object.entries(evMove).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sectorMv.toFixed(2), JSON.stringify(SENSMV));
  console.log('peMove', Object.entries(peMove).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('peers', X.PEERS.map(p => `${p.symbol} pe ${p.pe && p.pe.toFixed(1)} ev ${p.evEbitda && p.evEbitda.toFixed(1)} med5 ${X.EVMED5[p.symbol] && X.EVMED5[p.symbol].toFixed(1)}/${X.PEMED5[p.symbol] && X.PEMED5[p.symbol].toFixed(1)}`).join(' | '));
  console.log('MULT', MULT, 'raw', n2(RAWMULT), 'PE own', JSON.stringify(PEOWN), peTroughFy, PEMULT, 'house', FM.median, FM.troughYears);
  console.log('TP', JSON.stringify(TP), 'need', JSON.stringify(need), 'SENS', JSON.stringify(SENS), 'nc27', n0(X.nc27), 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'pe', n0(X.mv('pe').value), 'dcf', n0(X.mv('dcf').value), 'now', n1(X.fwdEvNow), n1(X.fwdPe), 'VSSL', JSON.stringify(X.VSSL), 'evNow', n0(X.evCoreNow), 'nd26', X.nd26);
}
