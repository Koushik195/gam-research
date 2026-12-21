// NCC context, part 1: sector move. Peers' trailing P/E (and EV/EBITDA) at the 30-Sep-2026 close against their own medians
// (sector-factor.js method: moves rounded to 0.1pp, interpolated median), for the base construction set, the capital-goods set
// of BHEL.ctx.js, and other windows. Called by NCC.ctx.js with its exports.
module.exports = X => {
  const { fs, path, ROOT, ASOF, FIVE, W23, W24, R12, W26, CONS, CG, EXCL, BASE, peersAsOf, qmed } = X;
  const ALLN = [...new Set(['NCC', ...CONS, ...CG, ...EXCL])];
  const PEERS = peersAsOf(ALLN, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = (sym, key, name) => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[key]?.[name] || []);
  const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const mvF = (from, ev) => Object.fromEntries(ALLN.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
  const dr5 = mvF(FIVE), dr23 = mvF(W23), dr24 = mvF(W24), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true);
  const med5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE)]));
  const setMed = (dr, set = BASE) => qmed(set.map(s => dr[s]));
  const sector5 = setMed(dr5), sectorEv = setMed(ev5);
  const subsets = {
    cg: setMed(dr5, CG), cons: setMed(dr5, CONS), epc2: setMed(dr5, ['LT', 'KPIL']), withExcl: setMed(dr5, [...CONS, ...EXCL]), withPnc: setMed(dr5, [...CONS, 'PNCINFRA']),
    w23: setMed(dr23), w24: setMed(dr24), r12: setMed(dr12), w26: setMed(dr26),
  };
  const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
  const shortName = s => ({ NCC: 'NCC', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', PNCINFRA: 'PNC Infratech', KNRCON: 'KNR Constructions', KEC: 'KEC International',
    CGPOWER: 'CG Power', THERMAX: 'Thermax', CUMMINSIND: 'Cummins India', TRITURBINE: 'Triveni Turbine' }[s] || s);
  return { ALLN, PEERS, P, dr5, dr23, dr24, dr12, dr26, ev5, med5, setMed, sector5, sectorEv, subsets, k5, kEv, shortName };
};
