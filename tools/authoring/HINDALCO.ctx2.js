// Hindalco initiation: second half of the shared context (listed stakes, valuation outputs, street, sensitivities).
// Called by HINDALCO.ctx.js with its first-half exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { C, D, F, V, SC, CL, n0, n1, n2, pc1, medOf, sep, seg, indE, shares, price, MULT, NAL, NOV, CONS, k, sectorMv, USED, evMove, shortName, nalTroughs, ownTroughs, kept, nalRows } = X;

  // Listed group stakes at the 30-Sep-2026 close; base less 20% (§7c), bull at market, bear less 30%; minus Mar-26 book
  const DISC = { base: 20, bull: 0, bear: 30 };
  const STK = C.profile.listedStakes.map(s => ({ ...s, px: CL[s.sym], mv: s.shares * CL[s.sym] }));
  const listedMv = STK.reduce((t, s) => t + s.mv, 0), listedBook = STK.reduce((t, s) => t + s.book, 0);
  const reval = Object.fromEntries(Object.entries(DISC).map(([c, d]) => [c, listedMv * (1 - d / 100) - listedBook]));

  // Valuation outputs
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const novSep = sep(seg('nov').adjEbitda), indSep = sep([0, 1, 2].map(indE)), unSep = sep(F.unalloc), ebSep = sep(F.ebitda);
  const upSep = sep(seg('up').adjEbitda), dnSep = sep(seg('dn').adjEbitda), cuSep = sep(seg('cu').adjEbitda);
  const netSep = SP.find(p => /net debt/i.test(p.name))?.value ?? 0;
  const sotpAt = (mN, mI, disc = 20, mCu = null) => Math.round((novSep * mN + (indSep - cuSep) * mI + cuSep * (mCu ?? mI) + unSep * mI + listedMv * (1 - disc / 100) - listedBook + netSep) / shares);
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

  // Street on 30-Sep-2026
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), withEps = ST.filter(s => s.eps);
  const epsMed = y => medOf(withEps.map(s => s.eps[y]));
  const split = ST.filter(s => s.mInd != null);

  // Notes written into assumptions.json by HINDALCO.val.js
  const mvTxt = USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ');
  const WHY = {
    ind: `NALCO's one-year-forward EV/EBITDA on ${nalRows.length} weekly closes, Apr-2021 to Mar-2025 (forward FY23-FY26 reported${nalTroughs.length ? '; trough years out: ' + nalTroughs.join(', ') : '; no trough years'}): median ${n2(NAL.med)}x, × the non-ferrous EV/EBITDA move vs five-year medians (${mvTxt}; median ${pc1(sectorMv)}) = ${n2(NAL.med * k)}x → ${MULT.ind.base}x (bull ${MULT.ind.bull}x = no move; bear ${MULT.ind.bear}x = 25th percentile ${n2(NAL.p25)}x × move).`,
    nov: `Novelis multiple implied by Hindalco's own price on ${kept.length} weekly closes since Apr-2021 (India at NALCO's ${n2(NAL.med)}x${ownTroughs.length ? '; trough years out: ' + ownTroughs.join(', ') : ''}): median ${n2(NOV.med)}x, × the non-ferrous move (${pc1(sectorMv)}) = ${n2(NOV.med * k)}x → ${MULT.nov.base}x (bull ${MULT.nov.bull}x; bear ${MULT.nov.bear}x = 25th percentile ${n2(NOV.p25)}x × move).`,
    ev: `Hindalco's own one-year-forward core EV/EBITDA since Apr-2021 (EV less all investments at book; Screener-basis forward EBITDA): median ${n2(CONS.med)}x × move (${pc1(sectorMv)}) = ${n2(CONS.med * k)}x → ${MULT.ev.base}x Sep-28E (bull ${MULT.ev.bull}x; bear ${MULT.ev.bear}x).`,
    stakesLabel: `${STK.map(s => `${s.name} ${n2(s.shares)} cr × ₹${s.px}`).join('; ')} = ₹${n0(listedMv)} cr at market; less ${DISC.base}% (bull ${DISC.bull}%, bear ${DISC.bear}%), minus Mar-26 book ₹${n0(listedBook)} cr already inside net debt`,
    stakes: 'PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20% (BAJAJ-AUTO / M&M precedent). Motilal Oswal uses 10% off; JM adds them separately.',
  };
  WHY.sotp = `How the street values Hindalco (Motilal Oswal India 7.0x / Novelis 7.5x FY28E; PL 7x / 6.5x Mar-28E; BOB 6.0x / 6.5x Jun-28E; JM aluminium 7.5x, copper 5.5x, Novelis 7.0x). Segment EBITDA on Sep-28E: Novelis × ${MULT.nov.base}x, India (upstream, downstream, copper, unallocated) × ${MULT.ind.base}x; plus listed group stakes at market less 20%; less net debt at Sep-27E. ${WHY.ind} ${WHY.nov}`;

  return { DISC, STK, listedMv, listedBook, reval, BM, mv, SP, novSep, indSep, unSep, ebSep, upSep, dnSep, cuSep, netSep, sotpAt, rating, buyBelow, sellAbove, ST, medTp, withEps, epsMed, split, WHY };
};
