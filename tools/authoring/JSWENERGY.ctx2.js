// JSW Energy initiation, shared context part 2: valuation outputs, sensitivity rows (PLAYBOOK §7c: shown, never used
// for the target), street-style segment multiples applied to our EBITDA, rating. Called by JSWENERGY.ctx.js.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, D, S, H, W, NCI, QIP, warAdj, OWN, OWNW, sectorMv, SENSMV, half, medOf, shares, price, sep } = X;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
  const segSep = { thermal: sep(F.seg.thermal.adjEbitda), hydro: sep(H.ebitda), ws: sep(W.ebitda), oth: sep(F.seg.oth.adjEbitda) };
  segSep.re = sep(F.seg.re.adjEbitda);
  const eqOf = ev => ev - ndSep + QIP - NCI;
  const perShare = eq => (eq + warAdj(eq)) / shares;
  const tpAt = (x, eb = ebSep) => perShare(eqOf(x * eb));
  const tpMix = m => perShare(eqOf(m.thermal * segSep.thermal + (m.hydroValue ?? m.hydro * segSep.hydro) + m.ws * segSep.ws + m.oth * segSep.oth));
  const row = (label, med, mvp) => ({ label, med, mvp, mult: half(med * (1 + mvp / 100)), tp: tpAt(half(med * (1 + mvp / 100))) });
  const SENS = [
    row('Base: own median since Apr-2021 × five-year peer move', OWN.med, sectorMv),
    row('Post-break: own median since Apr-2025 (after KSK Mahanadi and O2 Power) × same-window peer move', OWNW.post.med, SENSMV.post),
    row('Own median since Apr-2023 (after Mytrah) × same-window peer move', OWNW.a23.med, SENSMV.a23),
    row('Last 12 months: own median since Oct-2025 × same-window peer move', OWNW.ltm.med, SENSMV.ltm),
  ];
  // Street segment multiples (FY28E in their notes) applied to our Sep-28E segment EBITDA
  const STREETX = [
    { who: 'HDFC Securities', m: { thermal: 11, hydro: 11, ws: 12, oth: 12 }, txt: 'thermal 11x, hydro 11x, renewables 12x' },
    { who: 'Motilal Oswal', m: { thermal: 9.5, hydroValue: 12951, ws: 12.5, oth: 12.5 }, txt: 'thermal 9.5x, renewables 12.5x, hydro at its ₹12,951 cr (2x FY28E book)' },
    { who: 'PL Capital', m: { thermal: 12, hydro: 12.5, ws: 15, oth: 15 }, txt: 'thermal 12x, hydro 12.5x, renewables 15x' },
    { who: 'Jefferies', m: { thermal: 15, hydro: 15, ws: 15, oth: 15 }, txt: '15x on all EBITDA' },
  ].map(s => ({ ...s, tp: tpMix(s.m) }));
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), fwdPe = price / F.eps[1];
  const pxOn = d => (S.charts.price.Price.find(([x]) => x >= d) || [])[1];
  const ndA = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => X.at('borrowings', f) - X.at('cash', f) - X.at('investments', f));
  const ndF = F.treasury.map(t => Math.round(-t - QIP)); // our model's net debt incl. the May-2026 QIP cash (Screener basis)
  return { BM, mv, SP, ebSep, ndSep, segSep, eqOf, perShare, tpAt, tpMix, SENS, STREETX, rating, buyBelow, sellAbove, ST, medTp, fwdPe, pxOn, ndA, ndF };
};
