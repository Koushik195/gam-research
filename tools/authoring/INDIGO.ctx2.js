// IndiGo context, part 2: the transport / infrastructure-asset peer set (ADANIPORTS.ctx.js) and its EV/EBITDA move over the
// own window (from 1-Apr-2023), the alternatives shown as sensitivity rows, the derived multiples on both bases (checked
// against assumptions.json unless INDIGO_NOCHECK=1, which INDIGO.val.js uses while syncing), the street table and the rating.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN24, WIN21, D, F, V, AS, HEV, HEV24, HEV21, HREP, price, shares, medOf, half, sep, fxSep28, repSep28, ndSep28 } = X;
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const evSeries = (sym, from) => (scr(sym).charts?.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]);
  const PS = D.peers, BASE = PS.base, NAT = PS.natural, POW = BASE.filter(s => !NAT.includes(s)), LEI = PS.leisure, HOT = PS.hotels, EXTRA = ['GMRAIRPORT', 'JSWINFRA', 'PVRINOX'];
  const ALL = [...new Set([...BASE, ...LEI, ...EXTRA])];
  const P = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const WIN5 = '2021-09-30', MEDW = {}, drW = {}, dr5 = {}, dr24 = {}, dr21 = {}, cnt = {};
  ALL.forEach(s => { const mv = from => { const v = evSeries(s, from); return v.length && P[s]?.evEbitda > 0 ? (P[s].evEbitda / medOf(v) - 1) * 100 : null; };
    const w = evSeries(s, WIN); MEDW[s] = w.length ? medOf(w) : null; cnt[s] = w.length; drW[s] = mv(WIN); dr5[s] = mv(WIN5); dr24[s] = mv(WIN24); dr21[s] = mv(WIN21); });
  const mo = (arr, dr) => medOf(arr.map(s => dr[s]).filter(v => v != null)), sectorEv = mo(BASE, drW), kEv = 1 + sectorEv / 100, k = v => 1 + v / 100;
  const sens = { natural: mo(NAT, drW), power: mo(POW, drW), withGmr: mo([...BASE, 'GMRAIRPORT'], drW), leisure: mo(LEI, drW), hotels: mo(HOT, drW), withPvr: mo([...LEI, 'PVRINOX'], drW),
    five: mo(BASE, dr5), w24: mo(BASE, dr24), w21: mo(BASE, dr21) };
  const names = { ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav', CONCOR: 'Container Corp', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava',
    GMRAIRPORT: 'GMR Airports', JSWINFRA: 'JSW Infrastructure', PVRINOX: 'PVR INOX', JUBLFOOD: 'Jubilant FoodWorks', WESTLIFE: 'Westlife', DEVYANI: 'Devyani', SAPPHIRE: 'Sapphire Foods', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries',
    INDHOTEL: 'Indian Hotels', EIHOTEL: 'EIH', CHALET: 'Chalet Hotels', LEMONTREE: 'Lemon Tree', SUNTV: 'Sun TV', SAREGAMA: 'Saregama', TIPSMUSIC: 'Tips Music', DBCORP: 'DB Corp', JAGRAN: 'Jagran Prakashan', HATHWAY: 'Hathway' };
  const shortName = s => names[s] || s, groupOf = s => (NAT.includes(s) ? 'Transport' : POW.includes(s) ? 'Power' : HOT.includes(s) ? 'Hotels (sens.)' : LEI.includes(s) ? 'Leisure (sens.)' : 'Excluded');

  // Derived multiples (nearest half-turn): base = own median x sector move; bull = 75th percentile x move; bear = 25th x move
  const evMULT = { base: half(HEV.med * kEv), bull: half(HEV.p75 * kEv), bear: half(HEV.p25 * kEv) };
  const repMULT = { base: half(HREP.med * kEv), bull: half(HREP.p75 * kEv), bear: half(HREP.p25 * kEv) };
  const evALT = { natural: half(HEV.med * k(sens.natural)), power: half(HEV.med * k(sens.power)), withGmr: half(HEV.med * k(sens.withGmr)), leisure: half(HEV.med * k(sens.leisure)), hotels: half(HEV.med * k(sens.hotels)),
    five: half(HEV.med * k(sens.five)), w24: half(HEV24.med * k(sens.w24)), w21: half(HEV21.med * k(sens.w21)), noMove: half(HEV.med) };
  const VP = AS.valuation.parts, pm = VP.find(p => p.seg).multiple, em = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  if (process.env.INDIGO_NOCHECK !== '1') {
    if (pm.base !== evMULT.base || pm.bull !== evMULT.bull || pm.bear !== evMULT.bear) throw new Error(`INDIGO EV/EBITDA not derived: ${JSON.stringify(evMULT)} vs ${JSON.stringify(pm)}`);
    if (em.base !== repMULT.base || em.bull !== repMULT.bull || em.bear !== repMULT.bear) throw new Error(`INDIGO reported-basis multiple not synced: ${JSON.stringify(repMULT)} vs ${JSON.stringify(em)}`);
  }
  const SP = V.sotp?.parts || [], rawTp = V.sotp ? V.sotp.equity / shares : null, rawUp = rawTp ? (rawTp / price - 1) * 100 : null;
  const evAt = mult => (fxSep28 * mult - ndSep28) / shares; // value per share at an EV/EBITDA-before-forex multiple
  const multAt = tp => (tp * shares + ndSep28) / fxSep28;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = L.ratingFor(V.upside), buyBelow = Math.round(L.buyAt(V.tp) / 5) * 5, sellAbove = Math.round(L.sellAt(V.tp) / 5) * 5;
  const buyMult = multAt(price * 1.15), sellMult = multAt(price * 0.95);
  // Street as it stood on 30-Sep-2026 (latest dated note per broker)
  const ST = (D.street?.brokers || []).filter(s => s.date <= ASOF), latest = ST.filter(s => s.tp), medTp = medOf(latest.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Add|Accumulate/i.test(s.rating)).length;
  const atOurs = s => (s.mult && s.basis === 'EBITDA' ? evAt(s.mult) : s.pe ? s.pe * F.eps[1] : null);
  return { BASE, NAT, POW, LEI, HOT, EXTRA, ALL, P, MEDW, drW, dr5, cnt, sectorEv, kEv, sens, shortName, groupOf, evMULT, repMULT, evALT, SP, rawTp, rawUp, evAt, multAt, BM, mv, rating, buyBelow, sellAbove,
    buyMult, sellMult, ST, latest, medTp, nBuy, atOurs };
};

if (require.main === module) {
  process.env.INDIGO_NOCHECK = process.env.INDIGO_NOCHECK || '0';
  const X = require('./INDIGO.ctx');
  const { n0, n1, HEV, HEV24, HEV21, HREP, FM } = X;
  console.log('lines', X.lines.map(r => [r.y, n1(r.ask), r.rpa.toFixed(3), n0(r.rev), r.gr.toFixed(2), r.m.toFixed(2), n0(r.fuelCr)]));
  console.log('HEV', HEV, 'HEV24', n1(HEV24.med), HEV24.n, 'HEV21', n1(HEV21.med), HEV21.n, 'HREP', HREP, 'trough', X.troughYears, 'now', n1(X.evNow.fx), n1(X.evNow.rep), 'sepNow', n1(X.evSepNow), 'byFy', [2025, 2026, 2027, 2028].map(y => n1(X.HEVfy(y).med)), 'FM', FM.median, FM.medianAll, FM.troughYears, 'weeks', X.weeks);
  console.log('drW', X.BASE.concat(X.EXTRA).map(s => `${s} ${X.drW[s] == null ? 'na' : X.drW[s].toFixed(1)}(${X.cnt[s]})`).join(', '), '| sectorEv', X.sectorEv.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(X.sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('evMULT', X.evMULT, 'repMULT', X.repMULT, 'evALT', X.evALT, 'tp', X.V.tp, 'raw', X.rawTp?.toFixed(2), X.rawUp?.toFixed(2), X.rating, 'methods', X.BM.map(m => [m.key, Math.round(m.value)]), 'scen', X.SC.bull.tp, X.SC.bear.tp, 'eps', X.F.eps.map(v => v.toFixed(1)));
  console.log('medTp', X.medTp, 'n', X.latest.length, 'buy<', X.buyBelow, 'sell>', X.sellAbove, 'buyMult', n1(X.buyMult), 'sellMult', n1(X.sellMult), 'ndSep28', n0(X.ndSep28), 'fxSep28', n0(X.fxSep28), 'ND', JSON.stringify(X.ND));
}
