// Sun TV context, part 2: derived multiples, the sum of the parts as the engine computes it, sensitivities, street summary, rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, SC, D, EVS, EVP, PES, FM, kEv, kPe, sectorEvPost, altEv, half, qmed, shares, sep, sep27, seg, DEALS, price } = X;
  // Core (broadcasting + movies) EV/EBITDA: own forward median x the peers' five-year EV/EBITDA move; bull/bear = own 75th/25th
  // percentile x the same move. P/E cross-check: house forward median x the peers' P/E move; percentiles of the weekly series.
  const MULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };
  const peMULT = { base: half(FM.median * kPe), bull: half(PES.p75 * kPe), bear: half(PES.p25 * kPe) };
  const SRH = { rr: DEALS.rr.value, rcb: DEALS.rcb.value, discount: 0.2 };
  SRH.base = Math.round(SRH.rr * (1 - SRH.discount)); SRH.bull = SRH.rr; SRH.mofsl = 4830; SRH.elara = 8557; SRH.rcbLess20 = Math.round(SRH.rcb * 0.8);
  const LEEDS = { base: 1185, bear: 592 };

  const coreEb = sep(seg('tv').adjEbitda) + sep(seg('movies').adjEbitda), cricketEb = sep(seg('cricket').adjEbitda), cash = sep27(F.treasury);
  const sotpAt = ({ m = MULT.base, srh = SRH.base, leeds = LEEDS.base, cashX = 1 } = {}) => (coreEb * m + srh + leeds + cash * cashX) / shares;
  const tpRaw = sotpAt(), r5 = v => Math.round(v / 5) * 5;
  if (Math.abs(tpRaw - (V.sotp || V).equity / shares) > 0.5 && V.sotp?.parts?.[0]?.mult === MULT.base) throw new Error(`SUNTV: ctx SOTP ${tpRaw.toFixed(1)} != engine ${((V.sotp || V).equity / shares).toFixed(1)}`);
  const PARTS = { coreEb, cricketEb, cash, core: coreEb * MULT.base, srh: SRH.base, leeds: LEEDS.base, perShare: { core: coreEb * MULT.base / shares, srh: SRH.base / shares, leeds: LEEDS.base / shares, cash: cash / shares } };
  const ALT = {
    srhFull: sotpAt({ srh: SRH.rr }), srhRcb: sotpAt({ srh: SRH.rcbLess20 }), srhElara: sotpAt({ srh: SRH.elara }), srhMofsl: sotpAt({ srh: SRH.mofsl, leeds: LEEDS.bear }),
    srhEarnings: sotpAt({ srh: cricketEb * MULT.base, leeds: 0 }),
    noMove: sotpAt({ m: half(EVS.med) }), peFactor: sotpAt({ m: half(EVS.med * kPe) }), post24: sotpAt({ m: half(EVP.med * (1 + sectorEvPost / 100)) }),
    oldMedia: sotpAt({ m: half(EVS.med * (1 + altEv.old / 100)) }), music: sotpAt({ m: half(EVS.med * (1 + altEv.music / 100)) }), mofslCore: sotpAt({ m: 4 }), cash80: sotpAt({ cashX: 0.8 }),
  };
  const altMult = { noMove: half(EVS.med), peFactor: half(EVS.med * kPe), post24: half(EVP.med * (1 + sectorEvPost / 100)), oldMedia: half(EVS.med * (1 + altEv.old / 100)), music: half(EVS.med * (1 + altEv.music / 100)) };
  const altTp = Object.fromEntries(Object.entries(ALT).map(([k, v]) => [k, r5(v)]));
  const srhBreakeven = { hold: (price * 1.15 * shares - coreEb * MULT.base - LEEDS.base - cash), sell: (price * 0.95 * shares - coreEb * MULT.base - LEEDS.base - cash) }; // SRH value at which the rating changes

  const mv = key => V.blend.methods.find(m => m.key === key);
  const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const rating = ratingFor(V.upside), ratingRaw = ratingFor((tpRaw / price - 1) * 100);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers, medTp = qmed(ST.map(s => s.tp)), postQ1 = ST.filter(s => s.date && s.date >= '2026-08-12');
  return { MULT, peMULT, SRH, LEEDS, coreEb, cricketEb, cash, sotpAt, tpRaw, PARTS, ALT, altMult, altTp, srhBreakeven, mv, epsSep, rating, ratingRaw, ratingFor, buyBelow, sellAbove, ST, medTp, postQ1 };
};
