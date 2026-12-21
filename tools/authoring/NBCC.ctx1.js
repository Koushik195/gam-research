// NBCC context, part 1: sector move. Peers' trailing P/E (and EV/EBITDA) at the 30-Sep-2026 close against their own medians
// (sector-factor.js method: moves rounded to 0.1pp, interpolated median), for the base construction set, the PSU-consultant
// group and the railway-PSU set, and for other windows. Called by NBCC.ctx.js with its exports.
module.exports = X => {
  const { fs, path, ROOT, ASOF, FIVE, BREAK, R12, W26, CONS, PSU, RAIL, BASE, peersAsOf, qmed } = X;
  const ALLN = [...new Set(['NBCC', ...CONS, ...PSU, ...RAIL])];
  const PEERS = peersAsOf(ALLN, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = (sym, key, name) => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[key]?.[name] || []);
  const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const mvF = (from, ev) => Object.fromEntries(ALLN.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
  const dr5 = mvF(FIVE), drPost = mvF(BREAK), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true);
  const med5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE)])), evMed5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE, true)]));
  const setMed = (dr, set = BASE) => qmed(set.map(s => dr[s]));
  const sector5 = setMed(dr5), sectorEv = setMed(ev5);
  BASE.forEach(s => { if (dr5[s] == null) throw new Error(`NBCC: no five-year P/E move for ${s}`); });
  const subsets = {
    cons: setMed(dr5, CONS), consNoNcc: setMed(dr5, CONS.filter(s => s !== 'NCC')), psu: setMed(dr5, PSU), fee: setMed(dr5, ['RITES', 'ENGINERSIN']), rail: setMed(dr5, RAIL),
    all: setMed(dr5, [...CONS, ...PSU]), post: setMed(drPost), psuPost: setMed(drPost, PSU), r12: setMed(dr12), w26: setMed(dr26), own: dr5.NBCC,
  };
  const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
  const peerPe = BASE.map(s => P[s]?.pe).filter(v => v > 0), peerPeMed = qmed(peerPe), peerPeMin = Math.min(...peerPe), peerPeMax = Math.max(...peerPe);
  const peerMinName = BASE.find(s => P[s]?.pe === peerPeMin);
  const psuPe = PSU.map(s => P[s]?.pe).filter(v => v > 0), psuPeMed = qmed(psuPe);
  const peerEv = BASE.map(s => P[s]?.evEbitda).filter(v => v > 0), peerEvMed = qmed(peerEv);
  const shortName = s => ({ NBCC: 'NBCC', RITES: 'RITES', CONCOR: 'Container Corporation', IRCON: 'Ircon International', RAILTEL: 'RailTel', RVNL: 'Rail Vikas Nigam', ENGINERSIN: 'Engineers India',
    LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC' }[s] || s);
  return { ALLN, PEERS, P, dr5, drPost, dr12, dr26, ev5, med5, evMed5, setMed, sector5, sectorEv, subsets, k5, kEv, peerPe, peerPeMed, peerPeMin, peerPeMax, peerMinName, psuPe, psuPeMed, peerEv, peerEvMed, shortName };
};
