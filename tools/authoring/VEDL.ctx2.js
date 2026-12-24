// Vedanta Ltd initiation: second half of the shared context (valuation outputs, sensitivities, street, notes written
// into assumptions.json by VEDL.val.js). Called by VEDL.ctx.js with its first-half exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { D, F, V, n0, n1, n2, pc1, medOf, sep, seg, shares, price, mcap, HZ_SH, HZ_PX, HZV, HZ_TP, MULT, NDX, NDX_MAR, OPS, LT, DS, now, DISC, DISC_ADJ, hist,
    OWNPE, PEMULT, peMv, kPe, SET, PEL, shortName, OWN_ZI, EXDATE, Q1 } = X;

  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const BM = V.blend.methods, bm = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const perSh = v => v / shares;
  // value per share at any discount (base parts)
  const tpAtDisc = d => Math.round(LT.base * (1 - d / 100) / shares);
  const impliedDisc = (1 - mcap / LT.base) * 100;

  // Sensitivities (not the target)
  const ltAt = (hzPx, ziM, cuM, nd = NDX) => HZ_SH * hzPx + sep(seg('zi').adjEbitda) * OWN_ZI * ziM + (sep(seg('cu').adjEbitda) + sep(seg('oth').adjEbitda) + sep(F.unalloc)) * cuM - nd;
  const SENS = {
    nuvama30: tpAtDisc(30),
    noDisc: Math.round(LT.base / shares),
    hzLess20: Math.round((HZV * 0.8 + OPS.base.ev - NDX) / shares), // 'market less 20%' on the stake only, no holdco discount
    hzAtTp: Math.round(ltAt(HZ_TP, MULT.zi.base, MULT.cu.base) * (1 - DISC.base / 100) / shares),
    idirect: Math.round(ltAt(HZ_PX, 5, 4) * (1 - 0.2) / shares), // ICICI Direct's multiples (ZI 5x, copper and FACOR 4x) and 20% discount
    zi5: Math.round(ltAt(HZ_PX, 5, MULT.cu.base) * (1 - DISC.base / 100) / shares),
    ndMar: Math.round((LT.base + NDX - NDX_MAR) * (1 - DISC.base / 100) / shares),
    hzPer10: Math.round(HZ_SH * HZ_PX * 0.1 * (1 - DISC.base / 100) / shares),
  };

  // Street on 30-Sep-2026
  const ST = D.street.brokers.filter(s => s.current && s.tp), medTp = medOf(ST.map(s => s.tp)), minTp = Math.min(...ST.map(s => s.tp)), maxTp = Math.max(...ST.map(s => s.tp));
  const postQ1St = ST.filter(s => s.date >= '2026-07-30'), medPostQ1 = medOf(postQ1St.map(s => s.tp));
  const buys = ST.filter(s => /BUY|OUTPERFORM/.test(s.rating)).length, sells = ST.filter(s => s.rating === 'SELL').length;

  const discTxt = `${DS.n} weekly closes from ${EXDATE} (ex-date) to 30-Sep-2026: median ${n1(DS.med)}%, 25th percentile ${n1(DS.p25)}%, 75th percentile ${n1(DS.p75)}%, range ${n1(DS.min)}-${n1(DS.max)}%, ${n1(now.disc)}% at 30-Sep`;
  const peTxt = SET.map(s => `${shortName(s)} ${PEL[s] == null ? 'n/a' : pc1(PEL[s])}`).join(', ');
  const WHY = {
    hzLabel: `${n2(HZ_SH)} cr shares × ₹${HZ_PX.toFixed(2)} (NSE close, 30-Sep-2026)`,
    hz: `256,52,71,353 HZL shares (60.71%; AR FY26 and Q1FY27 deck). 4.28 cr of them (~1.0% of HZL) are pledged for a copper-division facility. Our own HINDZINC target is ₹${HZ_TP} (HOLD): at that price the stake would be worth ₹${n0(HZ_SH * HZ_TP)} cr.`,
    zi: `Vedanta's 74% of Black Mountain and Gamsberg (Skorpion, 100%, is on care and maintenance) × Sep-28E EBITDA × the EV/EBITDA we already apply to Hindustan Zinc (${MULT.zi.base}x; bull ${MULT.zi.bull}x, bear ${MULT.zi.bear}x; HINDZINC report), so the multiple field is ${MULT.zi.base} × 0.74. Same metal and owner; ZI's higher cost is in its lower EBITDA, its ramp-up risk in the bear case.`,
    cu: `HINDALCO's copper (India) multiple (${MULT.cu.base}x; bull ${MULT.cu.bull}x, bear ${MULT.cu.bear}x), the only listed Indian copper refining business we value. Copper is ~₹${n0(OPS.base.cu)} cr of value: the 'at least 5%' margin management talks of is not in our numbers.`,
    oth: `Same ${MULT.oth.base}x (HINDALCO's Indian aluminium and copper parts) for FACOR, the port, glass substrate, nickel and cables: small, mixed, mostly commodity businesses.`,
    unalloc: `Segment EBITDA less Screener operating profit (a negative line) at ${MULT.oth.base}x.`,
    ndLabel: `Group net debt ₹${n0(Q1.netDebt)} cr + HZL's net cash ₹${n0(-Q1.entityNetDebt.zincIndia)} cr (Jun-26)`,
    nd: `HZL's own cash is inside its market value, so only the debt outside HZL is deducted: Vedanta standalone ₹${n0(Q1.entityNetDebt.standalone)} cr, THL Zinc Ventures ₹${n0(Q1.entityNetDebt.thlzv)} cr, Zinc International ₹${n0(Q1.entityNetDebt.zincInt)} cr, Fujairah ₹${n0(Q1.entityNetDebt.fujairah)} cr and others (Q1FY27 deck, entity-wise net debt). Mar-26: ₹${n0(NDX_MAR)} cr.`,
    discLabel: `Discount × look-through value (base ${DISC.base}%, bull ${DISC.bull}%, bear ${DISC.bear}%)`,
    disc: `Derived from Vedanta's own discount to its look-through value (HZL at each weekly close, the unlisted businesses at our base value, net debt as published by that date) on ${discTxt}. Base = median ${DISC.base}%; bull = 25th percentile ${DISC.bull}%; bear = the 30-Sep level ${DISC.bear}%. Only five months of history exist since the demerger: Nuvama uses 30% and ICICI Direct used 20% before the demerger.`,
    pe: `Own one-year-forward P/E (FY28E EPS ₹${n2(F.eps[1])}) on the same ${OWNPE.n} weekly closes since ${EXDATE}: median ${n2(OWNPE.med)}x × the non-ferrous peers' P/E move over the same window (${peTxt}; median ${pc1(peMv)}; VAML listed only on 15-Jun) = ${n2(OWNPE.med * kPe)}x → ${PEMULT.base}x (bull ${PEMULT.bull}x = no move, bear ${PEMULT.bear}x = 25th percentile × move). Rough: Vedanta's EPS is ~95% HZL's profit after minorities, at a price that carries the holding-company discount.`,
  };
  WHY.sotp = `How the street values Vedanta: a sum of the parts with Hindustan Zinc at market less a holding-company discount (Nuvama 30% on the HZL stake; ICICI Direct 20% before the demerger), the rest at EV/EBITDA. HZL is ${n1(X.hzShare * 100)}% of our look-through value of ₹${n0(LT.base)} cr (₹${n0(LT.base / shares)} a share). ${WHY.disc}`;

  return { rating, buyBelow, sellAbove, BM, bm, SP, perSh, tpAtDisc, impliedDisc, ltAt, SENS, ST, medTp, minTp, maxTp, postQ1St, medPostQ1, buys, sells, discTxt, peTxt, WHY };
};
