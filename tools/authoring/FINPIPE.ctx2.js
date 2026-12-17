// Finolex Industries context, part 2: sector move (building-materials set), the core multiple, the SOTP (core P/E + Finolex Cables
// stake at market less 20%), the implied multiple carried into the engine, sensitivities, EV/EBITDA cross-check, street, rating.
// Called by FINPIPE.ctx.js with its exports.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, D, F, V, A, SC, ASOF, FROM, FROM5, BREAK, half, medOf, pct, sep, shares, price, CO, CO50, CO0, COP, ADJ, FM, stakePs, stakeMkt, DISC, divSep, M, S, fyOf } = X;
  // 4) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their five-year medians
  const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), PIPES = D.peers.pipes;
  const ALLS = ['FINPIPE', ...SET, 'APOLLOPIPE'];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
  const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
  const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
  const EVMED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5, 'evEbitda', 'EV Multiple')]));
  const ev5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
  const mv5 = set => medOf(set.map(s => dr5[s]));
  const sector = mv5(USED), sectorEv = medOf(USED.map(s => ev5[s])), k = 1 + sector / 100;
  const SUB = { pipes: mv5(PIPES), tiles: mv5(['KAJARIACER', 'CERA', 'SOMANYCERA']), panels: mv5(['CENTURYPLY', 'STYLAMIND']), all: mv5(SET) };
  const own5 = dr5.FINPIPE, ownMed5 = MED5.FINPIPE;
  const drB = Object.fromEntries(USED.map(s => { const m = medFrom(s, BREAK); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; })), sectorB = medOf(USED.map(s => drB[s]));

  // 5) Core multiple (nearest half-turn) and the SOTP
  const MULT = { base: half(CO.med * k), bull: half(CO.med), bear: half(CO.p25 * k) };
  const primOf = B => B?.methods?.find(m => m.role === 'primary')?.metric;
  const EPS = { base: primOf(V.blend) ?? sep(F.eps), bull: primOf(SC.bull.blend) ?? sep(SC.bull.eps), bear: primOf(SC.bear.blend) ?? sep(SC.bear.eps) };
  const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(s => { const ce = EPS[s] - divSep, cv = MULT[s] * ce, tot = cv + stakePs; return [s, { eps: EPS[s], coreEps: ce, mult: MULT[s], core: cv, stake: stakePs, perShare: tot, implied: tot / EPS[s] }]; }));
  const r5 = x => Math.round(x / 5) * 5;
  const sotpAt = (m, disc = DISC) => r5(m * SOTP.base.coreEps + stakeMkt * (1 - disc / 100) / shares);
  // PL's stake basis: 50% off the consensus-target value of FCL; FCL consensus target not known to us, so shown at market less 50%
  const ALT = { plainRep: half(FM.median * k), plainAdj: half(ADJ.med * k), pipes: half(CO.med * (1 + SUB.pipes / 100)), tiles: half(CO.med * (1 + SUB.tiles / 100)), all: half(CO.med * (1 + SUB.all / 100)),
    ownMove: half(CO.med * (1 + own5 / 100)), noMove: MULT.bull, d50: half(CO50.med * k), d0: half(CO0.med * k), post: half(COP.med * (1 + sectorB / 100)), street18: 18, street20: 20 };
  const altTp = { plainRep: r5(ALT.plainRep * EPS.base), plainAdj: r5(ALT.plainAdj * EPS.base), pipes: sotpAt(ALT.pipes), tiles: sotpAt(ALT.tiles), all: sotpAt(ALT.all), ownMove: sotpAt(ALT.ownMove), noMove: sotpAt(ALT.noMove),
    disc50: sotpAt(MULT.base, 50), d50: r5(ALT.d50 * SOTP.base.coreEps + stakeMkt * 0.5 / shares), d0: r5(ALT.d0 * SOTP.base.coreEps + stakeMkt / shares), disc0: sotpAt(MULT.base, 0), post: sotpAt(ALT.post),
    pl18: r5(18 * F.eps[1] + stakeMkt * 0.5 / shares), street20: r5(20 * EPS.base), street18Sotp: sotpAt(18, 50) };

  // 6) EV/EBITDA cross-check: one-year-forward EV/EBITDA since Apr-2021 (EV = price × shares − cash, investments less borrowings at the
  //    last March, Screener; EBITDA of the next full year, ours for FY27-28E), house grid, trough years (EBITDA below half of the
  //    previous three years' high) out, × the peers' five-year EV/EBITDA move. The treasury includes the FCL stake at fair value.
  const ebitdaFy = {}, treasFy = {}; A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaFy[y] = A.ebitda[i]; treasFy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
  F.years.forEach((y, i) => (ebitdaFy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
  const evTrough = fy => { const pk = Math.max(...[1, 2, 3].map(j => ebitdaFy[fy - j]).filter(v => v != null)); return ebitdaFy[fy] < 0.5 * pk; };
  const lastMar = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() : dt.getFullYear() - 1; };
  const evSeries = X.grid.filter(([d]) => !evTrough(fyOf(d))).map(([d, p]) => [d, Math.round((p * shares - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)] * 10) / 10]).filter(x => x[1] > 0);
  const evTroughs = [...new Set(X.grid.filter(([d]) => evTrough(fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
  const evHist = evSeries.map(x => x[1]), evMed = medOf(evHist), evP25 = pct(evHist, 0.25), ke = 1 + sectorEv / 100;
  const evMULT = { base: half(evMed * ke), bull: half(evMed), bear: half(evP25 * ke) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp), postQ1 = latest.filter(s => s.date >= '2026-08-06');
  const medTp = medOf(latest.map(s => s.tp)), medTpQ1 = medOf(postQ1.map(s => s.tp));
  const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
  const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price);
  const shortName = s => ({ FINPIPE: 'Finolex Industries', KAJARIACER: 'Kajaria Ceramics', CERA: 'Cera Sanitaryware', SOMANYCERA: 'Somany Ceramics', ASTRAL: 'Astral', SUPREMEIND: 'Supreme Industries', CENTURYPLY: 'Century Plyboards', STYLAMIND: 'Stylam Industries', PRINCEPIPE: 'Prince Pipes', GREENPANEL: 'Greenpanel', GREENLAM: 'Greenlam', APOLLOPIPE: 'Apollo Pipes' }[s] || s);
  return { SET, EXCL, USED, PIPES, PEERS, P, MED5, dr5, EVMED5, ev5, sector, sectorEv, k, SUB, own5, ownMed5, drB, sectorB, MULT, EPS, SOTP, sotpAt, ALT, altTp,
    evSeries, evTroughs, evMed, evP25, evMULT, BM, mv, rating, buyBelow, sellAbove, ST, latest, postQ1, medTp, medTpQ1, hi52, lo52, shortName };
};
