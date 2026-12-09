// COFORGE initiation, shared context part 2: the IT sector factor peer by peer (PLAYBOOK 7c, recomputed the way
// tools/authoring/sector-factor.js does it) over five years and the two deal windows, the derived multiples (must
// match assumptions.json), sensitivity rows, peer growth, street aggregates and the rating. Re-exports COFORGE.ctx.js.
const X = require('./COFORGE.ctx');
const { fs, path, ROOT, D, F, V, A, ASOF, W5F, CIG, ENC, half, medI, r1, n1, n0, F5A, F5R, F5X, F5S, FCA, FEA, FEV5, mv, price, eps, epsSep28, peersAsOf, buyAt, sellAt, ratingFor } = X;

// 1) Sector factor: each peer's trailing P/E (EV/EBITDA) at the 30-Sep close vs its own median over the window
const SET = D.peers.set, PEER_SYMS = [...SET, 'TECHM'];
const PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from) => medI((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = from => {
  const rows = PEER_SYMS.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  const used = rows.filter(r => SET.includes(r.s) && r.s !== 'COFORGE');
  return { rows, used, pe: medI(used.map(r => r.move)), ev: medI(used.map(r => r.moveEv)), own: rows.find(r => r.s === 'COFORGE') };
};
const F5 = factorOver(W5F), FC = factorOver(CIG), FE = factorOver(ENC);
const SET_FACTORS = { pe: -34.45, ev: -36.85 }; // five-year, excluding COFORGE, as set in the brief (PLAYBOOK 7c)
if (Math.abs(F5.pe - SET_FACTORS.pe) > 0.05 || Math.abs(F5.ev - SET_FACTORS.ev) > 0.05) console.warn(`WARNING: COFORGE five-year factor recomputes to ${F5.pe.toFixed(2)}% P/E, ${F5.ev.toFixed(2)}% EV/EBITDA vs ${SET_FACTORS.pe}% / ${SET_FACTORS.ev}% set`);
const K5 = 1 + F5.pe / 100, K5EV = 1 + F5.ev / 100, KC = 1 + FC.pe / 100, KE = 1 + FE.pe / 100;

// 2) Derived multiples: own five-year median (EPS before one-offs) x five-year factor; bull/bear = p75/p25 x factor
const MULT = { pe: { base: half(F5A.med * K5), bull: half(F5A.p75 * K5), bear: half(F5A.p25 * K5) }, ev: { base: half(FEV5.med * K5EV), bull: half(FEV5.p75 * K5EV), bear: half(FEV5.p25 * K5EV) } };
const mismatch = [];
['pe', 'ev'].forEach(k => ['base', 'bull', 'bear'].forEach(c => { if (Math.abs(mv(k).multiple[c] - MULT[k][c]) > 1e-9) mismatch.push(`${k} ${c} ${mv(k).multiple[c]} vs derived ${MULT[k][c]}`); }));
if (mismatch.length) console.warn('WARNING: COFORGE assumptions multiples differ from the derivation: ' + mismatch.join('; '));
const troughs = [X.FM5, X.FMC, X.FME].map(f => f.troughYears || []).flat();

// 3) Sensitivity rows (not the base): value on our Sep-28E EPS, rounded to Rs10
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENS = [
  ['Base: five-year median, EPS before one-offs × five-year factor', `${n1(F5A.med)}x × ${K5.toFixed(4)}`, MULT.pe.base],
  ['Five-year median on reported EPS', `${n1(F5R.med)}x × ${K5.toFixed(4)}`, half(F5R.med * K5)],
  ['Five-year, EPS before exceptional items only (keeps the FY26 deferred-tax credit)', `${n1(F5X.med)}x × ${K5.toFixed(4)}`, half(F5X.med * K5)],
  ['Five-year, Apr-Dec 2025 points on standalone FY27 EPS (Encora not yet announced)', `${n1(F5S.med)}x × ${K5.toFixed(4)}`, half(F5S.med * K5)],
  ['Since Cigniti (2-May-2024) × same-window factor', `${n1(FCA.med)}x × ${KC.toFixed(4)}`, half(FCA.med * KC)],
  ['Since Encora (26-Dec-2025; 8 points) × same-window factor', `${n1(FEA.med)}x × ${KE.toFixed(4)}`, half(FEA.med * KE)],
  ['Coforge\'s own five-year move instead of the sector\'s (not the rule)', `${n1(F5A.med)}x × ${(1 + F5.own.move / 100).toFixed(3)}`, half(F5A.med * (1 + F5.own.move / 100))],
].map(([k, how, m]) => ({ k, how, m, v: at(m), up: (at(m) / price - 1) * 100 }));

// 4) Growth-and-returns test: Gordon P/E at a book-adjusted ROE (forecast net worth + the Rs11,449 cr Encora share issue)
const NW_ADD = X.ENCO.swapValueCr, roeAdj = F.pat.map((p, i) => p / (((F.netWorth[i] + NW_ADD) + (i ? F.netWorth[i - 1] + NW_ADD : A.netWorth[X.b] + NW_ADD * 0.94)) / 2) * 100);
const roeFwd = roeAdj[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const impliedG = (() => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < price / epsSep28) lo = mid; else hi = mid; } return (lo + hi) / 2; })();
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services' }[s] || s);
const PG = Object.fromEntries(PEER_SYMS.map(s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return [s, { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, opm: q.rows['OPM %'][i] }]; }));

// 5) Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// 6) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, withTp = ST.filter(s => s.tp), withEps = ST.filter(s => s.eps);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const avgEps = y => { const e = withEps.filter(s => s.eps[y]); return e.reduce((t, s) => t + s.eps[y], 0) / e.length; };
const nBuy = ST.filter(s => /Buy|Long|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce/.test(s.rating || '')).length;

module.exports = { ...X, SET, PEER_SYMS, PEERS, P, factorOver, F5, FC, FE, SET_FACTORS, K5, K5EV, KC, KE, MULT, troughs, SENS, at, NW_ADD, roeAdj, roeFwd, justified, impliedG, shortName, PG,
  rating, buyBelow, sellAbove, ST, CONS, withTp, withEps, tps, medTp, avgTp, avgEps, nBuy, nHold, nSell };
