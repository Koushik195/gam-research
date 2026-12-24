// JM Financial: sensitivity rows, street, rating and checks (inputs from JMFINANCIL.ctx1.js).
module.exports = X => {
  const { AS, D, V, F, price, sh, med, half, PE21, PB21, PE24, PEpre, setMove, base4Move, wealthMove, setMove24, setPeNow, hfcPb, sotp, SOTP, feeMult, feeSep, book, jpbPm, ROE, ke, epsSep, bvSep, buyAt, sellAt, ratingFor } = X;
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const rateOf = tp => ratingFor((tp / price - 1) * 100);
  const row = (name, o, note = '') => { const s = sotp('base', o), tp = r5(s.perShare); return { name, tp, up: (tp / price - 1) * 100, rating: rateOf(tp), note }; };
  const SENS = [
    row('Base: fee P/E ' + feeMult.base + 'x, Private Markets ' + (jpbPm(ROE.pm.base)).toFixed(2) + 'x, home loans ' + X.jpbHl(ROE.hl.base).toFixed(2) + 'x, treasury 1.0x', {}),
    row('Fee P/E with the four-name set (no Angel One)', { mult: half(PE21.med * (1 + base4Move / 100)) }),
    row('Fee P/E with wealth managers only', { mult: half(PE21.med * (1 + wealthMove / 100)) }),
    row('Fee P/E: own median, no sector move', { mult: half(PE21.med) }),
    row('Fee P/E: own median since Apr-2024 x same-window move', { mult: half(PE24.med * (1 + setMove24 / 100)) }),
    row(`Fee P/E at the set's 30-Sep median (${setPeNow.toFixed(1)}x): peer pricing`, { mult: half(setPeNow) }),
    row('Private Markets at 1.0x book', { pmPb: 1 }),
    row('Private Markets on Gordon P/B with g 6% (ROE ' + ROE.pm.base.toFixed(1) + '%)', { pmPb: Math.max(0, (ROE.pm.base - 6) / (ke - 6)) }),
    row(`Home loans at the affordable-HFC peers' P/B (${hfcPb.toFixed(1)}x)`, { hlPb: hfcPb }),
    row('Home loans at the Bajaj Life deal value (~₹3,100 cr, Aug-2025) x 96.5%', { hlPb: 3100 * 0.965 / book.hl }),
    row('Home loans at the Bajaj Life deal value less 20%', { hlPb: 3100 * 0.965 * 0.8 / book.hl }),
    row('20% conglomerate discount on the whole', { disc: 0.2 }),
  ];
  const peMult = half(PE21.med * (1 + setMove / 100));
  const peA = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
  if (peA.base !== peMult) console.warn(`JMFINANCIL: group P/E cross-check multiple should be ${peMult}x (assumptions ${peA.base}x)`);
  const peBull = half(PE21.p75 * (1 + setMove / 100)), peBear = half(PE21.p25 * (1 + setMove / 100));
  if (peA.bull !== peBull || peA.bear !== peBear) console.warn(`JMFINANCIL: P/E bull/bear should be ${peBull}/${peBear}`);
  const ST = D.street.brokers, live = ST.filter(s => s.tp && !s.stale), tpMed = med(live.map(s => s.tp));
  const pbRule = Math.round(PB21.med * 20) / 20;
  const NAME = { ANGELONE: 'Angel One', NUVAMA: 'Nuvama', '360ONE': '360 ONE WAM', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital', MOTILALOFS: 'Motilal Oswal', AAVAS: 'Aavas', HOMEFIRST: 'Home First', APTUS: 'Aptus', IIFL: 'IIFL Finance', PIRAMALFIN: 'Piramal Finance', POONAWALLA: 'Poonawalla Fincorp', JMFINANCIL: 'JM Financial' };
  const shortName = s => NAME[s] || s;
  return { ...X, r5, rating, buyBelow, sellAbove, rateOf, SENS, peMult, peBull, peBear, ST, live, tpMed, pbRule, shortName };
};
if (require.main === module) {
  const X = require('./JMFINANCIL.ctx');
  const r = v => Math.round(v * 100) / 100;
  console.log('PE21', X.PE21, 'FM', X.FM.median, X.FM.troughYears, 'PB21', X.PB21, 'PE24', X.PE24, 'PEpre', X.PEpre);
  console.log('moves', X.SET.map(s => [s, r(X.MOVE[s])]), 'set', r(X.setMove), 'base4', r(X.base4Move), 'wealth', r(X.wealthMove), 'set24', r(X.setMove24), 'setPeNow', X.setPeNow, 'hfcPb', X.hfcPb, X.hfcRoe);
  console.log('fee', X.feePat, r(X.feeSep), 'book0', X.book0, 'book', X.book, 'grow', r(X.grow), 'pmRoe', r(X.pmRoe), 'mult', X.feeMult, 'peMult', X.peMult, X.peBull, X.peBear);
  for (const k of ['base', 'bull', 'bear']) console.log(k, Object.fromEntries(Object.entries(X.SOTP[k]).map(([a, v]) => [a, r(v)])));
  X.SENS.forEach(s => console.log(s.name, s.tp, r(s.up), s.rating));
  console.log('tp', X.V.tp, 'up', r(X.V.upside), X.rating, 'street', X.tpMed, 'epsSep', r(X.epsSep), 'bvSep', r(X.bvSep));
}
