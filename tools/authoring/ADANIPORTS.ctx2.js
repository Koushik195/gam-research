// Adani Ports: second half of the shared context (sector move, multiples, P/E cross-check, street, valuation outputs).
// Called from ADANIPORTS.ctx.js with the first half's exports.
module.exports = (X, { peersAsOf, forwardMedian, buyAt, sellAt, ratingFor, fs, path }) => {
  const { ROOT, D, M, S, F, V, SC, ASOF, FROM, OWN, OWN_POST, half, medOf, pct, sep, weekly, fyOf, price, shares, n0 } = X;
  // 2) Sector move (EV/EBITDA and P/E) vs five-year medians at the 30-Sep-2026 close (the set at the top of ADANIPORTS.ctx.js)
  const NAT = ['GPPL', 'CONCOR'], POWER = D.peers.power, USED = D.peers.used, OUTSIDE = ['JSWINFRA', 'GMRAIRPORT'];
  const ALL = ['ADANIPORTS', ...USED, ...OUTSIDE];
  const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
  // same median as tools/authoring/sector-factor.js (interpolated), positive points from 30-Sep-2021
  const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const med5 = (sym, ch, k, from = '2021-09-30') => med(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
  const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
  const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
  const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
  const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
  const mvOf = (list, mv = evMove) => med(list.map(s => mv[s]).filter(v => v != null));
  const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
  const POST_FROM = '2023-02-03', evMovePost = Object.fromEntries(USED.map(s => { const m = med5(s, 'evEbitda', 'EV Multiple', POST_FROM); return [s, P[s]?.evEbitda && m ? (P[s].evEbitda / m - 1) * 100 : null]; }));
  const SENSMV = { nat: mvOf(NAT), natSelf: mvOf([...NAT, 'ADANIPORTS']), withGmr: mvOf([...USED, 'GMRAIRPORT']), power: mvOf(POWER), pe: mvOf(USED, peMove), post: mvOf(USED, evMovePost) };
  const shortName = s => ({ ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav', CONCOR: 'Concor', JSWINFRA: 'JSW Infrastructure', GMRAIRPORT: 'GMR Airports', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

  // 3) Multiples: base = own median × move; bull = the larger of base and the own median; bear = 25th percentile × move
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  // P/E cross-check on EPS to owners (Screener EPS; our FY27E-FY28E), every weekly close, trough years out
  const pl = S.tables['profit-loss'], epsBy = {};
  pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
  F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
  const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
  const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
  const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
  const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
  const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
  const FM = forwardMedian('ADANIPORTS', M); // house function on Screener's reported EPS: reference

  // 4) Valuation outputs and the street
  const NCI = X.q26.nci;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-29'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
  const fwdPe = price / F.eps[1];
  const r10 = v => Math.round(v / 10) * 10;
  const atMult = (m, eb = ebSep) => n0(r10((eb * m - nd27 - NCI) / shares));
  return { NAT, POWER, USED, OUTSIDE, ALL, PEERS, P, EVMED5, PEMED5, evMove, peMove, mvOf, sectorMv, k, SENSMV, shortName, MULT,
    epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, NCI, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, r10, atMult,
    sotpTxt: { OWN_POST } };
};
