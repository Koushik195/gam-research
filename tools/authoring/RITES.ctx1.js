// RITES context, part 1: sector move. Peers' trailing P/E (and EV/EBITDA) at the 30-Sep-2026 close against their own medians
// (sector-factor.js method: moves rounded to 0.1pp, interpolated median), for the base railway-PSU set, the construction set
// of NCC.ctx.js, the government-owned consultants group, and other windows. Called by RITES.ctx.js with its exports.
module.exports = X => {
  const { fs, path, ROOT, ASOF, FIVE, BREAK, W24, R12, W26, RAIL, CONS, PSUC, EXTRA, BASE, peersAsOf, qmed } = X;
  const ALLN = [...new Set(['RITES', ...RAIL, ...CONS, ...PSUC, ...EXTRA])];
  const PEERS = peersAsOf(ALLN, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = (sym, key, name) => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[key]?.[name] || []);
  const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const mvF = (from, ev) => Object.fromEntries(ALLN.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
  const dr5 = mvF(FIVE), drPost = mvF(BREAK), dr24 = mvF(W24), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true);
  const med5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE)])), evMed5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE, true)]));
  const setMed = (dr, set = BASE) => qmed(set.map(s => dr[s]));
  const sector5 = setMed(dr5), sectorEv = setMed(ev5);
  const subsets = {
    rail: setMed(dr5, RAIL), cons: setMed(dr5, CONS), psuc: setMed(dr5, PSUC), withIrctc: setMed(dr5, [...RAIL, ...EXTRA]), both: setMed(dr5, [...new Set([...RAIL, ...CONS, ...PSUC])]), noRvnl: setMed(dr5, RAIL.filter(s => s !== 'RVNL')),
    post: setMed(drPost), w24: setMed(dr24), r12: setMed(dr12), w26: setMed(dr26),
  };
  const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
  const peerPe = BASE.map(s => P[s]?.pe).filter(v => v > 0), peerPeMed = qmed(peerPe), peerPeMin = Math.min(...peerPe), peerPeMax = Math.max(...peerPe);
  const peerEv = BASE.map(s => P[s]?.evEbitda).filter(v => v > 0), peerEvMed = qmed(peerEv);
  const shortName = s => ({ RITES: 'RITES', RVNL: 'RVNL', CONCOR: 'Container Corporation', IRCON: 'Ircon International', RAILTEL: 'RailTel', IRCTC: 'IRCTC', ENGINERSIN: 'Engineers India', NBCC: 'NBCC',
    LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC' }[s] || s);
  return { ALLN, PEERS, P, dr5, drPost, dr24, dr12, dr26, ev5, med5, evMed5, setMed, sector5, sectorEv, subsets, k5, kEv, peerPe, peerPeMed, peerPeMin, peerPeMax, peerEv, peerEvMed, shortName };
};
