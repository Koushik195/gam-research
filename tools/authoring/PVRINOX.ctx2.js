// PVR INOX context, part 2: the widened peer set and its EV/EBITDA move over the own window (from 1-Apr-2024), the derived
// multiples on both bases (checked against assumptions.json unless PVRINOX_NOCHECK=1, which PVRINOX.val.js uses while syncing),
// the lease add-back check, the street table and the rating. Called from PVRINOX.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN23, WIN25, D, F, V, AS, HEV, HEV23, HEV25, HREP, price, shares, medOf, half, sep, preSep28, repSep28, bankNetCashSep28, leasesSep28 } = X;
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const evSeries = (sym, from) => (scr(sym).charts?.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]);
  const PS = D.peers, QSR = PS.qsr, RET = PS.retail, HOT = PS.hotels, MED = PS.media, EXCL = Object.keys(PS.excluded);
  const CONS = [...QSR, ...RET, ...HOT], USED = [...CONS, ...MED], ALL = [...USED, ...EXCL];
  const P = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const WIN5 = '2021-09-30', MEDW = {}, drW = {}, dr5 = {}, dr23 = {}, dr25 = {}, cnt = {};
  ALL.forEach(s => { const mv = from => { const v = evSeries(s, from); return v.length && P[s].evEbitda > 0 ? (P[s].evEbitda / medOf(v) - 1) * 100 : null; };
    const w = evSeries(s, WIN); MEDW[s] = w.length ? medOf(w) : null; cnt[s] = w.length; drW[s] = mv(WIN); dr5[s] = mv(WIN5); dr23[s] = mv(WIN23); dr25[s] = mv(WIN25); });
  const mo = (arr, dr) => medOf(arr.map(s => dr[s]).filter(v => v != null)), sectorEv = mo(USED, drW), kEv = 1 + sectorEv / 100, k = v => 1 + v / 100;
  const sens = { consumer: mo(CONS, drW), media: mo(MED, drW), qsr: mo(QSR, drW), retail: mo(RET, drW), hotels: mo(HOT, drW), exZee: mo([...USED, 'ZEEL', 'TVTODAY'], drW), withExcl: mo(ALL, drW),
    five: mo(USED, dr5), w23: mo(USED, dr23), w25: mo(USED, dr25) };
  const names = { JUBLFOOD: 'Jubilant FoodWorks', WESTLIFE: 'Westlife', DEVYANI: 'Devyani', SAPPHIRE: 'Sapphire Foods', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries',
    INDHOTEL: 'Indian Hotels', EIHOTEL: 'EIH', CHALET: 'Chalet Hotels', LEMONTREE: 'Lemon Tree', SUNTV: 'Sun TV', DBCORP: 'DB Corp', JAGRAN: 'Jagran Prakashan', HATHWAY: 'Hathway', TVTODAY: 'TV Today', DEN: 'DEN Networks', ZEEL: 'Zee Entertainment', SAREGAMA: 'Saregama', TIPSMUSIC: 'Tips Music', NETWORK18: 'Network18', NAZARA: 'Nazara', ITCHOTELS: 'ITC Hotels', RBA: 'Restaurant Brands Asia' };
  const shortName = s => names[s] || s, groupOf = s => (QSR.includes(s) ? 'QSR' : RET.includes(s) ? 'Retail' : HOT.includes(s) ? 'Hotels' : MED.includes(s) ? 'Media' : 'Excluded');

  // Derived multiples (nearest half-turn): base = own median × sector move; bull = 75th percentile × move; bear = 25th × move
  const evMULT = { base: half(HEV.med * kEv), bull: half(HEV.p75 * kEv), bear: half(HEV.p25 * kEv) };
  const repMULT = { base: half(HREP.med * kEv), bull: half(HREP.p75 * kEv), bear: half(HREP.p25 * kEv) };
  const evALT = { consumer: half(HEV.med * k(sens.consumer)), media: half(HEV.med * k(sens.media)), qsr: half(HEV.med * k(sens.qsr)), retail: half(HEV.med * k(sens.retail)), hotels: half(HEV.med * k(sens.hotels)), exZee: half(HEV.med * k(sens.exZee)),
    five: half(HEV.med * k(sens.five)), w23: half(HEV23.med * k(sens.w23)), w25: half(HEV25.med * k(sens.w25)), noMove: half(HEV.med) };
  const VP = AS.valuation.parts, part = re => VP.find(p => re.test(p.name)), em = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple, pm = part(/^Cinema/).multiple, la = part(/^Add back/).adj;
  if (process.env.PVRINOX_NOCHECK !== '1') {
    if (pm.base !== evMULT.base || pm.bull !== evMULT.bull || pm.bear !== evMULT.bear) throw new Error(`PVRINOX EV/EBITDA not derived: ${JSON.stringify(evMULT)} vs ${JSON.stringify(pm)}`);
    if (em.base !== repMULT.base || em.bull !== repMULT.bull || em.bear !== repMULT.bear) throw new Error(`PVRINOX reported-basis multiple not synced: ${JSON.stringify(repMULT)} vs ${JSON.stringify(em)}`);
    if (Math.abs(la.base - leasesSep28) > 0.5) throw new Error(`PVRINOX lease add-back ${la.base} vs roll ${leasesSep28}`);
  }
  const SP = V.sotp?.parts || [], rawTp = V.sotp ? V.sotp.equity / shares : null, rawUp = rawTp ? (rawTp / price - 1) * 100 : null;
  const evAt = mult => (preSep28 * mult + bankNetCashSep28) / shares; // value per share at a pre-Ind AS multiple
  const multAt = tp => (tp * shares - bankNetCashSep28) / preSep28, repMultAt = tp => (tp * shares - sep(F.treasury)) / repSep28;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = L.ratingFor(V.upside), buyBelow = Math.round(L.buyAt(V.tp) / 5) * 5, sellAbove = Math.round(L.sellAt(V.tp) / 5) * 5;
  const buyTp = price * 1.15, sellTp = price * 0.95, buyMult = multAt(buyTp), sellMult = multAt(sellTp);
  // Street as it stood on 30-Sep-2026 (latest dated note per broker)
  const ST = (D.street?.brokers || []).filter(s => s.date <= ASOF), latest = ST.filter(s => s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const withMult = latest.filter(s => s.mult), medMult = withMult.length ? medOf(withMult.map(s => s.mult)) : null;
  const nBuy = latest.filter(s => /Buy|Outperform|Overweight|Add|Accumulate/i.test(s.rating)).length;
  return { QSR, RET, HOT, MED, CONS, USED, EXCL, ALL, P, MEDW, drW, dr5, cnt, sectorEv, kEv, sens, shortName, groupOf, evMULT, repMULT, evALT, VP, part, SP, rawTp, rawUp, evAt, multAt, repMultAt, BM, mv, rating, buyBelow, sellAbove,
    buyTp, sellTp, buyMult, sellMult, ST, latest, medTp, withMult, medMult, nBuy };
};

if (require.main === module) {
  process.env.PVRINOX_NOCHECK = process.env.PVRINOX_NOCHECK || '0';
  const X = require('./PVRINOX.ctx');
  const { n0, n1, HEV, HEV23, HEV25, HREP, FM } = X;
  console.log('lines', X.lines.map(r => [r.y, n0(r.rev), r.gr.toFixed(2), n0(r.e), r.m.toFixed(2), n1(r.adm), n0(r.atp), n0(r.sph)]), 'leases', X.leases.map(n0), n0(X.leasesSep28), 'bank', X.bankNetCash.map(n0), n0(X.bankNetCashSep28), 'PF', n0(X.bankNetCashPF));
  console.log('HEV', HEV, 'HEV23', n1(HEV23.med), HEV23.n, 'HEV25', n1(HEV25.med), 'HREP', HREP, 'trough', X.troughYears, 'now', n1(X.evNow.pre), n1(X.evNow.rep), 'sepNow', n1(X.evPreSepNow), n1(X.evRepSepNow), 'byFy', [2026, 2027, 2028].map(y => n1(X.HEVfy(y).med)), 'FM', FM.median, FM.medianAll, FM.troughYears, 'weeks', X.weeks);
  console.log('drW', X.ALL.map(s => `${s} ${X.drW[s] == null ? 'na' : X.drW[s].toFixed(1)}(${X.cnt[s]})`).join(', '), '| sectorEv', X.sectorEv.toFixed(2), 'sens', JSON.stringify(X.sens));
  console.log('evMULT', X.evMULT, 'repMULT', X.repMULT, 'evALT', X.evALT, 'tp', X.V.tp, 'raw', X.rawTp?.toFixed(2), X.rawUp?.toFixed(2), X.rating, 'methods', X.BM.map(m => [m.key, Math.round(m.value)]), 'scen', X.SC.bull.tp, X.SC.bear.tp, 'eps', X.F.eps.map(v => v.toFixed(2)));
  console.log('medTp', X.medTp, 'medMult', X.medMult, 'n', X.latest.length, 'buy<', X.buyBelow, 'sell>', X.sellAbove, 'buyMult', n1(X.buyMult), 'sellMult', n1(X.sellMult), 'ttmOI', X.ttmOI, 'dep', X.F.dep.map(n0), 'treasury', X.F.treasury.map(n0));
}
