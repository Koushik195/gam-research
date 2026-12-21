// GMR Airports: second half of the shared context (sector move, multiples, street, valuation outputs, sensitivities).
// Called from GMRAIRPORT.ctx.js with the first half's exports.
module.exports = (X, { peersAsOf, buyAt, sellAt, ratingFor, fs, path }) => {
  const { ROOT, D, F, V, SC, ASOF, FROM, OWN, OWN21, OWN_POST, POST_FROM, half, medOf, sep, price, shares, SH, SH1, DIL, n0 } = X;
  // 2) Sector move: trailing EV/EBITDA at the 30-Sep-2026 close vs each name's median over OUR window (from 11-Feb-2022),
  //    all 13 names of the ADANIPORTS infrastructure-asset set (GMR Airports is outside it). Same median as sector-factor.js.
  const SET = D.peers.set, NAT = D.peers.natural, POWER = D.peers.power, OUTSIDE = ['GMRAIRPORT', 'JSWINFRA'];
  const ALL = [...SET, ...OUTSIDE];
  const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
  const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const medW = (sym, from, ch = 'evEbitda', k = 'EV Multiple') => med(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
  const moveOver = (from, ch = 'evEbitda', k = 'EV Multiple', key = 'evEbitda') => Object.fromEntries(ALL.map(s => { const m = medW(s, from, ch, k); return [s, P[s]?.[key] && m ? (P[s][key] / m - 1) * 100 : null]; }));
  const evMove = moveOver(FROM), evMove5 = moveOver('2021-09-30'), evMovePost = moveOver(POST_FROM), evMove21 = moveOver('2021-04-01');
  const mvOf = (list, mv = evMove) => med(list.map(s => mv[s]).filter(v => v != null));
  const sectorMv = mvOf(SET), k = 1 + sectorMv / 100;
  const SENSMV = { five: mvOf(SET, evMove5), nat: mvOf(NAT), power: mvOf(POWER), post: mvOf(SET, evMovePost), y21: mvOf(SET, evMove21), withJsw: mvOf([...SET, 'JSWINFRA']) };
  const shortName = s => ({ ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav', CONCOR: 'Concor', JSWINFRA: 'JSW Infrastructure', GMRAIRPORT: 'GMR Airports', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

  // 3) Multiples: base = own median × move; bull = the larger of base and the own median; bear = 25th percentile × move
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };

  // 4) Valuation outputs and the street
  const NCI = X.q26.nci;
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
  const ebSep = sep(F.ebitda), ebSepBull = sep(SC.bull.F ? SC.bull.F.ebitda : F.ebitda), ebSepBear = sep(SC.bear.F ? SC.bear.F.ebitda : F.ebitda);
  const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-08-12'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
  const r1 = v => Math.round(v);
  const atMult = (m, eb = ebSep) => r1((eb * m - nd27 - NCI) / shares);
  // Fully diluted construction (history and target both on 1,066.1 + 250.2 OCRPS + 67.1 FCCB shares, FCCB out of debt)
  const MULT_DIL = half(OWN.dil * k), dilShares = SH1 + DIL;
  const dilTp = r1((ebSep * MULT_DIL - (nd27 - SH.fccb.carry) - NCI) / dilShares);
  const naiveDil = r1((ebSep * MULT.base - nd27 - NCI) / dilShares); // target equity spread over diluted shares (double counts)
  const perShareOfEv = r1(ebSep * MULT.base / shares), equityShare = (ebSep * MULT.base - nd27 - NCI) / (ebSep * MULT.base) * 100;
  const evSens = d => r1((ebSep * MULT.base * (1 + d / 100) - nd27 - NCI) / shares); // ±% on EV
  return { SET, NAT, POWER, OUTSIDE, ALL, PEERS, P, evMove, evMove5, evMovePost, mvOf, sectorMv, k, SENSMV, shortName, MULT,
    NCI, BM, mv, SP, ebSep, ebSepBull, ebSepBear, nd27, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, atMult, MULT_DIL, dilShares, dilTp, naiveDil,
    perShareOfEv, equityShare, evSens, OWN21 };
};
