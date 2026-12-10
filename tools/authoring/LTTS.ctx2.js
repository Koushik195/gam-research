// LTTS initiation, shared context part 2: the IT sector factor peer by peer (PLAYBOOK 7c, recomputed the way
// tools/authoring/sector-factor.js does it), the derived multiples (must match assumptions.json), sensitivity rows
// (incl. the Intelliswift window and the SWC variant), peers incl. the ER&D context set, street aggregates and the
// rating. Re-exports LTTS.ctx.js.
const X = require('./LTTS.ctx');
const { fs, path, ROOT, D, F, V, A, ASOF, W5, DEAL, half, medI, r1, F5A, F5R, FDA, F5S, FEV5, mv, price, eps, epsSep28, peersAsOf, buyAt, sellAt, ratingFor } = X;

// 1) Sector factor: each peer's trailing P/E (EV/EBITDA) at the 30-Sep close vs its own median over the window
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], PEER_SYMS = [...SET, 'TECHM'];
const ERD = ['TATAELXSI', 'KPITTECH', 'CYIENT', 'TATATECH'];
const PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ERDP = peersAsOf(ERD, ASOF);
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from) => medI((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = from => {
  const rows = PEER_SYMS.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  const used = rows.filter(r => SET.includes(r.s) && r.s !== 'LTTS');
  return { rows, pe: medI(used.map(r => r.move)), ev: medI(used.map(r => r.moveEv)), own: rows.find(r => r.s === 'LTTS') };
};
const F5 = factorOver(W5), FBD = factorOver(DEAL);
const SET_FACTORS = { f5: { pe: -32.10, ev: -34.20 } }; // as set for this batch (brief, PLAYBOOK 7c)
if (Math.abs(F5.pe - SET_FACTORS.f5.pe) > 0.05 || Math.abs(F5.ev - SET_FACTORS.f5.ev) > 0.05) console.warn(`WARNING: LTTS five-year factor recomputes to ${F5.pe.toFixed(2)}% P/E, ${F5.ev.toFixed(2)}% EV/EBITDA vs ${SET_FACTORS.f5.pe}% / ${SET_FACTORS.f5.ev}% set`);
const K5 = 1 + SET_FACTORS.f5.pe / 100, K5EV = 1 + SET_FACTORS.f5.ev / 100, KD = 1 + FBD.pe / 100;

// 2) Derived multiples: own five-year median (EPS before the FY26 exceptional items) x five-year factor; bull/bear = p75/p25
const MULT = { pe: { base: half(F5A.med * K5), bull: half(F5A.p75 * K5), bear: half(F5A.p25 * K5) }, ev: { base: half(FEV5.med * K5EV), bull: half(FEV5.p75 * K5EV), bear: half(FEV5.p25 * K5EV) } };
const mismatch = [];
['pe', 'ev'].forEach(k => ['base', 'bull', 'bear'].forEach(c => { if (Math.abs(mv(k).multiple[c] - MULT[k][c]) > 1e-9) mismatch.push(`${k} ${c} ${mv(k).multiple[c]} vs derived ${MULT[k][c]}`); }));
if (mismatch.length) console.warn('WARNING: LTTS assumptions multiples differ from the derivation: ' + mismatch.join('; '));

// 3) Sensitivity rows (not the base): value on our Sep-28E EPS, rounded to Rs10 (street row on FY28E EPS)
const at = m => Math.round(m * epsSep28 / 10) * 10;
const STREET_FY28 = D.street.brokers.filter(s => s.on === 'FY28E' && s.multiple).map(s => parseFloat(s.multiple));
const STREET_MULT = r1(STREET_FY28.reduce((s, x) => s + x, 0) / STREET_FY28.length); // MOSL 20x, PL 21x, Nomura 20x
const SENS = [
  ['Base: five-year median (from Apr-2021), EPS before the FY26 exceptional items × five-year factor', `${X.n1(F5A.med)}x × ${K5.toFixed(3)}`, MULT.pe.base],
  ['Five-year median on reported EPS', `${X.n1(F5R.med)}x × ${K5.toFixed(3)}`, half(F5R.med * K5)],
  [`Deal window: since Intelliswift closed (3-Jan-2025; ${FDA.n} points) × same-window factor`, `${X.n1(FDA.med)}x × ${KD.toFixed(3)}`, half(FDA.med * KD)],
  ['SWC variant: FY26-dated points on FY27E EPS incl. SWC\'s ~₹' + X.n1(X.SWC_EPS) + ' a share', `${X.n1(F5S.med)}x × ${K5.toFixed(3)}`, half(F5S.med * K5)],
  ['LTTS\'s own move (' + X.pc1(F5.own.move) + ') instead of the sector\'s (not the rule)', `${X.n1(F5A.med)}x × ${(1 + F5.own.move / 100).toFixed(3)}`, half(F5A.med * (1 + F5.own.move / 100))],
  [`Street average multiple on FY28E (MOSL 20x, PL 21x, Nomura 20x; not the rule)`, `${STREET_MULT}x × our FY28E EPS`, STREET_MULT],
].map(([k, how, m], i) => { const v = i === 5 ? Math.round(m * eps[1] / 10) * 10 : at(m); return { k, how, m, v, up: (v / price - 1) * 100 }; });

// 4) Growth-and-returns test: Gordon P/E at our ROE and cost of equity; growth implied by the price
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const impliedG = solveG(price / epsSep28);
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', TATAELXSI: 'Tata Elxsi', KPITTECH: 'KPIT Technologies', CYIENT: 'Cyient', TATATECH: 'Tata Technologies' }[s] || s);
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const PG = Object.fromEntries([...PEER_SYMS, ...ERD].map(s => [s, growthOf(s)]));

// 5) Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// 6) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, withTp = ST.filter(s => s.tp), withEps = ST.filter(s => s.eps);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const avgEps = (y, set = withEps) => { const e = set.filter(s => s.eps[y]); return e.reduce((t, s) => t + s.eps[y], 0) / e.length; };
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;

module.exports = { ...X, SET, PEER_SYMS, ERD, PEERS, ERDP, P, factorOver, F5, FBD, K5, K5EV, KD, MULT, SENS, STREET_MULT, at, roeFwd, justified, solveG, impliedG, shortName, PG,
  rating, buyBelow, sellAbove, ST, withTp, withEps, tps, medTp, avgTp, avgEps, nBuy, nHold, nSell };
