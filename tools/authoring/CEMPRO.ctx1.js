// CEMPRO context, part 1: sector move. Peers' trailing P/E (and EV/EBITDA) at the 30-Sep-2026 close against their own medians
// (sector-factor.js method: moves rounded to 0.1pp, interpolated median), for the construction set of NCC.ctx.js, the
// capital-goods set of BHEL.ctx.js, and the shorter windows used in the sensitivity rows. Called by CEMPRO.ctx.js.
module.exports = X => {
  const { fs, path, ROOT, ASOF, FIVE, W22, W23, SPA, CONTROL, R12, W26, CONS, CG, EXTRA, BASE, peersAsOf, qmed } = X;
  const ALLN = [...new Set(['CEMPRO', ...CONS, ...CG, ...EXTRA])];
  const PEERS = peersAsOf(ALLN, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = (sym, key, name) => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[key]?.[name] || []);
  const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const mvF = (from, ev) => Object.fromEntries(ALLN.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
  const dr5 = mvF(FIVE), dr22 = mvF(W22), dr23 = mvF(W23), drSpa = mvF(SPA), drC = mvF(CONTROL), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true), evC = mvF(CONTROL, true);
  const med5 = Object.fromEntries(ALLN.map(s => [s, medFrom(s, FIVE)])), medC = Object.fromEntries(ALLN.map(s => [s, medFrom(s, CONTROL)]));
  const setMed = (dr, set = BASE) => qmed(set.map(s => dr[s]));
  const sector5 = setMed(dr5), sectorEv = setMed(ev5);
  const subsets = {
    cg: setMed(dr5, CG), noNcc: setMed(dr5, CONS.filter(s => s !== 'NCC')), epc2: setMed(dr5, ['LT', 'KPIL']),
    w22: setMed(dr22), w23: setMed(dr23), spa: setMed(drSpa), control: setMed(drC), controlAfcons: setMed(drC, [...CONS, 'AFCONS']), r12: setMed(dr12), w26: setMed(dr26), evControl: setMed(evC),
  };
  const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
  const shortName = s => ({ CEMPRO: 'Cemindia Projects', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC (standalone)', AFCONS: 'Afcons Infrastructure',
    CGPOWER: 'CG Power', THERMAX: 'Thermax', CUMMINSIND: 'Cummins India', TRITURBINE: 'Triveni Turbine' }[s] || s);
  return { ALLN, PEERS, P, dr5, dr22, dr23, drSpa, drC, dr12, dr26, ev5, evC, med5, medC, setMed, sector5, sectorEv, subsets, k5, kEv, shortName };
};
