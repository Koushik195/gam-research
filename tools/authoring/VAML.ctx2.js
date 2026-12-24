// Vedanta Aluminium Metal initiation: second half of the shared context (valuation outputs, street, notes written into
// assumptions.json by VAML.val.js). Called by VAML.ctx.js with its first-half exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { D, F, V, SC, n0, n1, n2, pc1, medOf, sep, seg, shares, price, MULT, PEMULT, OWN, OWNPE, own, k, kPe, sectorMv, peMv, SET, EVL, PEL, shortName, MI_ADJ, FY26, OWN_BALCO, LISTED } = X;

  // Valuation outputs (engine)
  const BM = V.blend.methods, bm = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const vaSep = sep(seg('va').adjEbitda), balSep = sep(seg('balco').adjEbitda), unSep = sep(F.unalloc), ebSep = sep(F.ebitda);
  const ownSep = vaSep + OWN_BALCO * balSep + unSep;
  const netSep = SP.find(p => /Net debt/.test(p.name))?.value ?? 0;
  const tpAt = m => Math.round((ownSep * m + netSep + MI_ADJ) / shares); // proportionate EV/EBITDA at any multiple
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const impliedNow = (price * shares - netSep - MI_ADJ) / ownSep; // price ÷ Sep-28E owners' EBITDA (EV at Sep-27E net debt)

  // Street on 30-Sep-2026
  const ST = D.street.brokers.filter(s => s.current), medTp = medOf(ST.map(s => s.tp));
  const buys = ST.filter(s => /BUY|OUTPERFORM/.test(s.rating)).length, sells = ST.filter(s => s.rating === 'SELL').length;
  const mults = ST.map(s => parseFloat(s.multiple)).filter(x => x > 0), medMult = medOf(mults);
  const withE = ST.filter(s => s.ebitda?.FY28E), medE28 = medOf(withE.map(s => s.ebitda.FY28E));
  const withEps = ST.filter(s => s.eps?.FY28E), medEps28 = withEps.length ? medOf(withEps.map(s => s.eps.FY28E)) : null;

  // Notes written into assumptions.json by VAML.val.js
  const mvTxt = SET.map(s => `${shortName(s)} ${pc1(EVL[s])}`).join(', ');
  const peTxt = SET.map(s => `${shortName(s)} ${pc1(PEL[s])}`).join(', ');
  const WHY = {
    va: `Own one-year-forward EV/EBITDA (owners' basis: price × 391.04 cr shares + net debt less 49% of BALCO's, over FY28E EBITDA less 49% of BALCO's) on ${OWN.n} daily closes since listing (${LISTED}; no trough year): median ${n2(OWN.med)}x, × the non-ferrous peers' EV/EBITDA move against their own medians over the same window (${mvTxt}; median ${pc1(sectorMv)}) = ${n2(OWN.med * k)}x → ${MULT.base}x (bull ${MULT.bull}x = no move; bear ${MULT.bear}x = 25th percentile ${n2(OWN.p25)}x × move).`,
    balco: `Same ${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x) on BALCO's Sep-28E EBITDA × VAML's 51% (the Government of India owns 49%), so the multiple field is ${MULT.base} × 0.51.`,
    unalloc: `Company EBITDA less Screener operating profit (a negative line) at the same ${MULT.base}x.`,
    mi: `Our net debt is consolidated; the minorities own 49% of BALCO's Mar-26 net debt of ₹${n0(FY26.netDebtBalco)} cr (BALCO turned net cash of ₹1,167 cr by Jun-26), so 49% × ₹${n0(FY26.netDebtBalco)} cr = ₹${n0(MI_ADJ)} cr is added back. Minorities' share of later profits is already out of our net profit (tax line), so the forecast net debt is close to the owners' share.`,
    pe: `Own one-year-forward P/E (FY28E EPS) on ${OWNPE.n} daily closes since listing: median ${n2(OWNPE.med)}x × the peers' same-window P/E move (${peTxt}; median ${pc1(peMv)}) = ${n2(OWNPE.med * kPe)}x → ${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x).`,
  };
  WHY.sotp = `How the street values VAML: EV/EBITDA on FY28E (Kotak 7x Mar-28E, CLSA 6x, Emkay 6x, Nuvama 6.5x, Investec 7x; MOFSL 7.5x and ICICI Direct 7x on a sum of the parts with BALCO at 51%). Ours is proportionate: Sep-28E EBITDA of Vedanta Aluminium at 100% and of BALCO at 51%, × ${MULT.base}x; less consolidated net debt at Sep-27E; plus the minorities' share of BALCO's net debt. ${WHY.va}`;

  return { BM, bm, SP, vaSep, balSep, unSep, ebSep, ownSep, netSep, tpAt, rating, buyBelow, sellAbove, impliedNow, ST, medTp, buys, sells, mults, medMult, withE, medE28, withEps, medEps28, WHY };
};
