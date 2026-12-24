// CMPDI context, part 2: sector move (same window), multiples, EV/EBITDA cross-check, sensitivities, street and rating.
// Called by CMPDI.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { fs, path, ROOT, ASOF, WIN, W5, FIVE, LISTED, F, V, A, b, SC, D, AS, PEW, PEL, PE5, half, medOf, qmed, pct, px, fyOf, shares, TRE0, price, sep, mcap } = X;
  const BASE = D.peers.base, MINE = D.peers.mining, CONSULT = ['ENGINERSIN', 'RITES'];
  const ALLN = [...new Set([...BASE, ...MINE])];
  const PEERS = peersAsOfSafe(X, ['CMPDI', ...ALLN]), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = (sym, key, name) => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[key]?.[name] || []);
  const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const mvF = (from, ev) => Object.fromEntries(ALLN.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
  const drW = mvF(WIN), dr5w = mvF(W5), drL = mvF(LISTED), dr5 = mvF(FIVE), evW = mvF(WIN, true);
  const medW = Object.fromEntries(ALLN.map(s => [s, medFrom(s, WIN)])), med5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE)]));
  const setMed = (dr, set = BASE) => qmed(set.map(s => dr[s]));
  const sectorW = setMed(drW), sectorEvW = setMed(evW);
  const subsets = { consult: setMed(drW, CONSULT), mining: setMed(drW, MINE), noRvnl: setMed(drW, BASE.filter(s => s !== 'RVNL')), may: setMed(dr5w), listing: setMed(drL), five: setMed(dr5) };
  const k = 1 + sectorW / 100, kEv = 1 + sectorEvW / 100, kx = v => 1 + v / 100;

  // Multiples (derived, nearest half-turn). Base = own forward P/E median since 1-Apr-2026 x the set's same-window move.
  const MULT = { base: half(PEW.med * k), bull: half(PEW.med), bear: half(PEW.p25 * k) };
  if (!(MULT.bear < MULT.base && MULT.base <= MULT.bull)) throw new Error(`CMPDI multiples out of order ${JSON.stringify(MULT)}`);
  const ALT = {
    listing: half(PEL.med * kx(subsets.listing)), may: half(PE5.med * kx(subsets.may)), five: half(PEW.med * kx(subsets.five)), consult: half(PEW.med * kx(subsets.consult)),
    mining: half(PEW.med * kx(subsets.mining)), noRvnl: half(PEW.med * kx(subsets.noRvnl)), noMove: half(PEW.med), p75: half(PEW.p75 * k), street: 23.75,
    peers: half(qmed(BASE.map(s => P[s]?.pe))),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  altTp.street = Math.round(23.75 * F.eps[1] / 5) * 5; // HDFC Securities' 23.75x FY28E on our FY28E EPS

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2026 = (price x shares - net treasury at Mar-26) / FY28E
  // EBITDA, x the set's same-window EV/EBITDA move; bull no move, bear 25th percentile x the move.
  const ebBy = {}; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = px.filter(([d]) => d >= WIN).map(([d, p]) => [d, Math.round((p * shares - TRE0) / ebBy[fyOf(d)] * 10) / 10]);
  const evv = fwdEv.map(x => x[1]), EVW = { med: medOf(evv), p25: pct(evv, 0.25), min: Math.min(...evv), max: Math.max(...evv) };
  const evMULT = { base: half(EVW.med * kEv), bull: half(EVW.med), bear: half(EVW.p25 * kEv) };
  const evNow = (mcap - TRE0) / F.ebitda[1];

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside), ratingAt = t => ratingFor((t / price - 1) * 100);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, fund = ST.filter(s => s.tp && !s.technical), medTp = medOf(fund.map(s => s.tp)), medTpAll = medOf(ST.filter(s => s.tp).map(s => s.tp));
  const HD = ST.find(s => s.broker === 'HDFC Securities');
  const peerPe = BASE.map(s => P[s]?.pe).filter(v => v > 0), peerPeMed = qmed(peerPe), peerPeMin = Math.min(...peerPe), peerPeMax = Math.max(...peerPe);
  const peerEvMed = qmed(BASE.map(s => P[s]?.evEbitda).filter(v => v > 0));
  const shortName = s => ({ CMPDI: 'CMPDI', ENGINERSIN: 'Engineers India', RITES: 'RITES', IRCON: 'Ircon International', RVNL: 'RVNL', NBCC: 'NBCC', COALINDIA: 'Coal India', NMDC: 'NMDC', GMDCLTD: 'GMDC' }[s] || s);
  return { BASE, MINE, CONSULT, ALLN, PEERS, P, drW, dr5w, drL, dr5, evW, medW, med5, setMed, sectorW, sectorEvW, subsets, k, kEv, kx, MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVW, evMULT, evNow,
    BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, fund, medTp, medTpAll, HD, peerPe, peerPeMed, peerPeMin, peerPeMax, peerEvMed, shortName };
};

function peersAsOfSafe(X, syms) { return X.peersAsOf(syms, X.ASOF); }
