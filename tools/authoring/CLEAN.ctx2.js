// Clean Science context, part 2: sector move, derived multiples, EV/EBITDA cross-check, street. Called by CLEAN.ctx.js.
module.exports = X => {
  const { fs, path, peersAsOf, buyAt, sellAt, ratingFor, ROOT, D, S, F, V, A, SC, ASOF, FROM, FROM5, BREAK, medOf, pct, half, sep, M, PE, FML, PEB, b, price } = X;
  // 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians over a window
  const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
  const PEERS = peersAsOf(['CLEAN', ...PEER_SYMS], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
  const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const mk = (from, metric = 'pe') => Object.fromEntries([...PEER_SYMS, 'CLEAN'].map(s => {
    const m = metric === 'pe' ? medFrom(s, from) : medFrom(s, from, 'evEbitda', 'EV Multiple'), cur = P[s]?.[metric === 'pe' ? 'pe' : 'evEbitda'];
    return [s, cur && m ? (cur / m - 1) * 100 : null];
  }));
  const MEDO = Object.fromEntries([...PEER_SYMS, 'CLEAN'].map(s => [s, medFrom(s, FROM)]));
  const drO = mk(FROM), dr5 = mk(FROM5), drB = mk(BREAK), drOev = mk(FROM, 'ev');
  const sectorO = medOf(USED.map(s => drO[s])), sector5 = medOf(USED.map(s => dr5[s])), sectorB = medOf(USED.map(s => drB[s]));
  const sectorOAll = medOf(PEER_SYMS.map(s => drO[s])), sectorOev = medOf(USED.map(s => drOev[s]));
  const k = 1 + sectorO / 100, kev = 1 + sectorOev / 100;
  const shortName = s => ({ CLEAN: 'Clean Science', SRF: 'SRF', NAVINFLUOR: 'Navin Fluorine', PIIND: 'PI Industries', AARTIIND: 'Aarti Industries', DEEPAKNTR: 'Deepak Nitrite', ATUL: 'Atul', VINATIORGA: 'Vinati Organics', FLUOROCHEM: 'Gujarat Fluorochemicals' }[s] || s);

  // 4) Multiples (nearest half-turn): base = own forward median since 1-Jan-2022 x the peers' move over the same window; bull = no
  //    move; bear = own 25th percentile x the move. Sensitivities shown, never blended.
  const MULT = { base: half(PE.med * k), bull: half(PE.med), bear: half(PE.p25 * k) };
  const ALT = {
    fiveYear: half(FML.median * (1 + sector5 / 100)), allEight: half(PE.med * (1 + sectorOAll / 100)), vinati: half(PE.med * (1 + drO.VINATIORGA / 100)),
    postBreak: half(PEB * (1 + sectorB / 100)), ownMove: half(PE.med * (1 + drO.CLEAN / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  // EV/EBITDA cross-check: own trailing EV/EBITDA median since 1-Jan-2022 x the peers' EV/EBITDA move over the same window,
  // restated from trailing to Sep-28E EBITDA (x TTM EBITDA / Sep-28E EBITDA) so it can be applied to Sep-28E EBITDA.
  const evHist = ser('CLEAN', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
  const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
  const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
  const evMULT = { base: half(evMed * kev * rest), bull: half(evMed * rest), bear: half(evP25 * kev * rest) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

  // Street as it stood on 30-Sep-2026 (latest note per broker; post-Q1FY27 notes are current)
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null, withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
  const stEps = y => { const v = withEps.filter(s => s.eps[y]).map(s => s.eps[y]); return v.length ? medOf(v) : null; };
  return { PEER_SYMS, EXCL, USED, PEERS, P, MEDO, drO, dr5, drB, drOev, sectorO, sector5, sectorB, sectorOAll, sectorOev, k, kev, shortName,
    MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, epsCagr, tpAt, ST, latest, medTp, withEps, stEps, price };
};
