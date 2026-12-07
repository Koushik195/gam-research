// LTM initiation, shared context part 2: the IT sector factor peer by peer (PLAYBOOK 7c, recomputed the way
// tools/authoring/sector-factor.js does it), the derived multiples (must match assumptions.json), sensitivity rows,
// peers, street aggregates and the rating. Re-exports everything from LTM.ctx.js. As of 30-Sep-2026.
const X = require('./LTM.ctx');
const { fs, path, ROOT, D, F, V, A, ASOF, MERGER, W5, half, medI, r1, FA, FAR, F5A, F5R, FEV, FEV5, mv, price, eps, epsSep28, ebitdaSep28, peersAsOf, buyAt, sellAt, ratingFor, EPS26ADJ, F: FF } = X;

// 1) Sector factor: each peer's trailing P/E (EV/EBITDA) at the 30-Sep close vs its own median over the window
const SET = D.peers.set, PEER_SYMS = [...SET, 'TECHM'];
const PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from) => medI((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = from => {
  const rows = PEER_SYMS.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  const used = rows.filter(r => SET.includes(r.s) && r.s !== 'LTM');
  return { rows, pe: medI(used.map(r => r.move)), ev: medI(used.map(r => r.moveEv)), own: rows.find(r => r.s === 'LTM') };
};
const FW = factorOver(MERGER), F5 = factorOver(W5);
const SET_FACTORS = { w: { pe: -27.80, ev: -30.10 }, f5: { pe: -28.95, ev: -31.95 } }; // as set for this batch (brief, PLAYBOOK 7c)
[['since-merger', FW, SET_FACTORS.w], ['five-year', F5, SET_FACTORS.f5]].forEach(([nm, f, s]) => { if (Math.abs(f.pe - s.pe) > 0.05 || Math.abs(f.ev - s.ev) > 0.05) console.warn(`WARNING: LTM ${nm} factor recomputes to ${f.pe.toFixed(2)}% P/E, ${f.ev.toFixed(2)}% EV/EBITDA vs ${s.pe}% / ${s.ev}% set`); });
const KW = 1 + FW.pe / 100, KWEV = 1 + FW.ev / 100, K5 = 1 + F5.pe / 100, K5EV = 1 + F5.ev / 100;

// 2) Derived multiples: own since-merger median (EPS before the FY26 one-off) x since-merger factor; bull/bear = p75/p25
const MULT = { pe: { base: half(FA.med * KW), bull: half(FA.p75 * KW), bear: half(FA.p25 * KW) }, ev: { base: half(FEV.med * KWEV), bull: half(FEV.p75 * KWEV), bear: half(FEV.p25 * KWEV) } };
const mismatch = [];
['pe', 'ev'].forEach(k => ['base', 'bull', 'bear'].forEach(c => { if (Math.abs(mv(k).multiple[c] - MULT[k][c]) > 1e-9) mismatch.push(`${k} ${c} ${mv(k).multiple[c]} vs derived ${MULT[k][c]}`); }));
if (mismatch.length) console.warn('WARNING: LTM assumptions multiples differ from the derivation: ' + mismatch.join('; '));

// 3) Sensitivity rows (not the base): value on our Sep-28E EPS, rounded to Rs10
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENS = [
  ['Base: since-merger median, EPS before the FY26 one-off × since-merger factor', `${X.n1(FA.med)}x × ${KW.toFixed(3)}`, MULT.pe.base],
  ['Since-merger median on reported EPS', `${X.n1(FAR.med)}x × ${KW.toFixed(3)}`, half(FAR.med * KW)],
  ['Five-year window (from Apr-2021; mixes LTI-alone prices with combined EPS before Nov-2022), EPS before one-off', `${X.n1(F5A.med)}x × ${K5.toFixed(3)}`, half(F5A.med * K5)],
  ['Five-year window, reported EPS', `${X.n1(F5R.med)}x × ${K5.toFixed(3)}`, half(F5R.med * K5)],
  ['LTM\'s own move since the merger applied instead of the sector\'s (not the rule)', `${X.n1(FA.med)}x × ${(1 + FW.own.move / 100).toFixed(3)}`, half(FA.med * (1 + FW.own.move / 100))],
].map(([k, how, m]) => ({ k, how, m, v: at(m), up: (at(m) / price - 1) * 100 }));

// 4) Randstad 360 sensitivity (excluded from the base: not closed at 30-Sep-2026). ~US$480 m run-rate (BOBCAPS),
// EBIT margin 5-8% (onsite gross margin 19-20%, LTM), funded from cash (EV up to EUR160 m ~ Rs1,750 cr at ~109/EUR)
const RAND = [0.05, 0.08].map(m => { const rev = 480 * X.UB.inrPerUsd[1] / 10, ebit = rev * m, lostOi = 1750 * 0.075, pat = (ebit - lostOi) * 0.745; return { m, rev, ebit, pat, epsAdd: pat / FF.shares, groupMargin: (X.ebitM[1] * F.sales[1] / 100 + ebit) / (F.sales[1] + rev) * 100 }; });

// 5) Growth-and-returns test: Gordon P/E at our ROE and cost of equity; growth implied by the price
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const impliedG = (() => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < price / epsSep28) lo = mid; else hi = mid; } return (lo + hi) / 2; })();
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services' }[s] || s);
const PG = Object.fromEntries(PEER_SYMS.map(s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return [s, { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100 }]; }));

// 6) Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// 7) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, withTp = ST.filter(s => s.tp), withEps = ST.filter(s => s.eps), organic = withEps.filter(s => !s.randstad);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const avgEps = (y, set = withEps) => { const e = set.filter(s => s.eps[y]); return e.reduce((t, s) => t + s.eps[y], 0) / e.length; };
const nBuy = ST.filter(s => /Buy|Add|Accumulate/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length;
if (Math.abs(avgEps('FY27E') - CONS.epsFY27E) > 0.06 || Math.abs(avgEps('FY28E', organic) - CONS.organicEpsFY28E) > 0.06) console.warn('WARNING: LTM consensus in deep.json differs from the broker table');

module.exports = { ...X, SET, PEER_SYMS, PEERS, P, factorOver, FW, F5, KW, KWEV, K5, K5EV, MULT, SENS, at, RAND, roeFwd, justified, impliedG, shortName, PG,
  rating, buyBelow, sellAbove, ST, CONS, withTp, withEps, organic, tps, medTp, avgTp, avgEps, nBuy, nHold };
