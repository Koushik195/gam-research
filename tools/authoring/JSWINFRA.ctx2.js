// JSW Infrastructure: second half of the shared context (sector moves over our window, multiples, P/E cross-check, street,
// valuation outputs). Called from JSWINFRA.ctx.js with the first half's exports.
module.exports = (X, { peersAsOf, forwardMedian, buyAt, sellAt, ratingFor, fs, path }) => {
  const { ROOT, D, M, F, V, SC, ASOF, FROM, R12, OWN, OWN_LIST, OWN_12, half, medOf, sep, price, shares, n0, NCI, QIP_CASH } = X;
  // 2) Sector move: the 13-name infrastructure-asset set (ADANIPORTS.ctx.js), each name vs its own median over OUR window
  const NAT = D.peers.natural, POWER = D.peers.power, USED = [...NAT, ...POWER], ALL = ['JSWINFRA', ...USED, 'GMRAIRPORT'];
  const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
  // same median as tools/authoring/sector-factor.js (interpolated), positive points only
  const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const medW = (sym, ch, k, from) => med(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
  const moveOf = (sym, from, metric = 'ev') => { const cur = metric === 'ev' ? P[sym]?.evEbitda : P[sym]?.pe; const m = metric === 'ev' ? medW(sym, 'evEbitda', 'EV Multiple', from) : medW(sym, 'pe', 'Price to Earning', from); return cur && m ? (cur / m - 1) * 100 : null; };
  const movesFrom = (from, metric) => Object.fromEntries(ALL.map(s => [s, moveOf(s, from, metric)]));
  const evMove = movesFrom(FROM, 'ev'), peMove = movesFrom(FROM, 'pe'), evMove5 = movesFrom('2021-09-30', 'ev');
  const mvOf = (list, mv = evMove) => med(list.map(s => mv[s]).filter(v => v != null));
  const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
  const evMoveList = movesFrom('2023-10-06', 'ev'), evMove12 = movesFrom(R12, 'ev');
  const SENSMV = { nat: mvOf(NAT), withGmr: mvOf([...USED, 'GMRAIRPORT']), power: mvOf(POWER), pe: mvOf(USED, peMove), list: mvOf(USED, evMoveList), r12: mvOf(USED, evMove12), five: mvOf(USED, evMove5) };
  const shortName = s => ({ ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav', CONCOR: 'Concor', JSWINFRA: 'JSW Infrastructure', GMRAIRPORT: 'GMR Airports', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

  // 3) Multiples: base = own median x move; bull = the larger of base and the own median; bear = 25th percentile x move
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  // P/E cross-check: own forward P/E (market value / next full year's profit to owners, QIP-neutral), same window
  const kPe = 1 + SENSMV.pe / 100;
  const PEOWN = { med: OWN.peMed, p25: OWN.peP25, n: OWN.n };
  const PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
  const FM = forwardMedian('JSWINFRA', M); // house function on Screener's reported EPS: reference only

  // 4) Valuation outputs and the street
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0, nd27Qip = nd27 - QIP_CASH;
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
  const r5 = v => Math.round(v / 5) * 5;
  const atMult = (m, eb = ebSep) => n0(r5((eb * m - nd27Qip - NCI) / shares));
  return { NAT, POWER, USED, ALL, PEERS, P, evMove, peMove, evMove5, mvOf, sectorMv, k, SENSMV, shortName, MULT, kPe, PEOWN, PEMULT, FM,
    BM, mv, SP, ebSep, epsSep, nd27, nd27Qip, rating, buyBelow, sellAbove, ST, medTp, r5, atMult, OWN_LIST, OWN_12 };
};
