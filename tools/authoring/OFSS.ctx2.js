// OFSS initiation, shared context part 2: the IT sector factor peer by peer (PLAYBOOK 7c, recomputed the way
// tools/authoring/sector-factor.js does it; OFSS is outside the set, so all nine names count), the derived multiples
// (must match assumptions.json), sensitivity rows, the product-peer check, peers, street aggregates and the rating.
// Re-exports OFSS.ctx.js. As of 30-Sep-2026.
const X = require('./OFSS.ctx');
const { fs, path, ROOT, D, F, V, A, ASOF, W5, half, medI, r1, pct, F5A, F5R, FEV5, fwdAdj, mv, price, eps, epsSep28, peersAsOf, buyAt, sellAt, ratingFor } = X;

// 1) Sector factor: each peer's trailing P/E (EV/EBITDA) at the 30-Sep close vs its own median over five years
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], PROD = ['INTELLECT', 'NEWGEN'];
const PEER_SYMS = [...SET, 'TECHM', 'OFSS', ...PROD];
const PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from) => medI((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = from => {
  const rows = PEER_SYMS.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  const used = rows.filter(r => SET.includes(r.s)), prod = rows.filter(r => PROD.includes(r.s));
  return { rows, pe: medI(used.map(r => r.move)), ev: medI(used.map(r => r.moveEv)), own: rows.find(r => r.s === 'OFSS'), prodPe: medI(prod.map(r => r.move)), prodEv: medI(prod.map(r => r.moveEv)) };
};
const F5 = factorOver(W5);
const SET_FACTORS = { f5: { pe: -31.30, ev: -34.60 } }; // as set in the brief (full nine-name median, PLAYBOOK 7c outside-the-set rule)
if (Math.abs(F5.pe - SET_FACTORS.f5.pe) > 0.05 || Math.abs(F5.ev - SET_FACTORS.f5.ev) > 0.05) console.warn(`WARNING: OFSS five-year factor recomputes to ${F5.pe.toFixed(2)}% P/E, ${F5.ev.toFixed(2)}% EV/EBITDA vs ${SET_FACTORS.f5.pe}% / ${SET_FACTORS.f5.ev}% set`);
const K5 = 1 + F5.pe / 100, K5EV = 1 + F5.ev / 100;

// 2) Derived multiples: own median since Apr-2021 (EPS before one-offs) x factor; bull/bear = p75/p25
const MULT = { pe: { base: half(F5A.med * K5), bull: half(F5A.p75 * K5), bear: half(F5A.p25 * K5) }, ev: { base: half(FEV5.med * K5EV), bull: half(FEV5.p75 * K5EV), bear: half(FEV5.p25 * K5EV) } };
const mismatch = [];
['pe', 'ev'].forEach(k => ['base', 'bull', 'bear'].forEach(c => { if (Math.abs(mv(k).multiple[c] - MULT[k][c]) > 1e-9) mismatch.push(`${k} ${c} ${mv(k).multiple[c]} vs derived ${MULT[k][c]}`); }));
if (mismatch.length) console.warn('WARNING: OFSS assumptions multiples differ from the derivation: ' + mismatch.join('; '));

// 3) Regime check: the Feb-2024 re-rating (forward P/E ~15x -> ~30x within weeks). Rule window stays (1-Dec decision);
//    the post-break window is a sensitivity row only.
const BREAK = '2024-02-01', postV = fwdAdj.filter(x => x[0] >= BREAK).map(x => x[1]), preV = fwdAdj.filter(x => x[0] >= '2021-04-01' && x[0] < BREAK).map(x => x[1]);
const POSTB = { med: pct(postV, 0.5), p25: pct(postV, 0.25), p75: pct(postV, 0.75), n: postV.length }, PREB = { med: pct(preV, 0.5), n: preV.length };

// 4) Sensitivity rows (not the base): value on our Sep-28E EPS, rounded to Rs10
const at = m => Math.round(m * epsSep28 / 10) * 10;
const KPROD = 1 + F5.prodPe / 100;
const SENS = [
  ['Base: median since Apr-2021, EPS before one-offs × nine-name services factor', `${X.n1(F5A.med)}x × ${K5.toFixed(3)}`, MULT.pe.base],
  ['Median on reported EPS (one-offs left in)', `${X.n1(F5R.med)}x × ${K5.toFixed(3)}`, half(F5R.med * K5)],
  ['Post-break window: from Feb-2024 (after the re-rating) × same factor', `${X.n1(POSTB.med)}x × ${K5.toFixed(3)}`, half(POSTB.med * K5)],
  [`OFSS's own move (${X.pc1(F5.own.move)}, reported trailing P/E) instead of the sector's (not the rule)`, `${X.n1(F5A.med)}x × ${(1 + F5.own.move / 100).toFixed(3)}`, half(F5A.med * (1 + F5.own.move / 100))],
  [`Indian product peers' move (Intellect, Newgen: ${X.pc1(F5.prodPe)}) instead of services (not the rule)`, `${X.n1(F5A.med)}x × ${KPROD.toFixed(3)}`, half(F5A.med * KPROD)],
  ['Street multiple (Choice 28x FY28E, headline P/E; not the rule)', '28x × our FY28E EPS', 28],
].map(([k, how, m], i) => { const v = i === 5 ? Math.round(m * eps[1] / 10) * 10 : at(m); return { k, how, m, v, up: (v / price - 1) * 100 }; });

// 5) Growth-and-returns test: Gordon P/E at our ROE and cost of equity; growth implied by the price
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const impliedG = solveG(price / epsSep28);
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', OFSS: 'OFSS', INTELLECT: 'Intellect Design Arena', NEWGEN: 'Newgen Software' }[s] || s);
const PG = Object.fromEntries(PEER_SYMS.map(s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return [s, { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100 }]; }));
PG.OFSS.q1yoyAdj = (X.Q1.revenueRsM / 10 - X.OO.FY27.dealLicence) / 1852.2 * 100 - 100; // ex the deal licence

// 6) Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const divYield = X.C.dps.FY26 / price * 100, divFwd = F.dps[0]; // FY26 DPS Rs400; FY27E DPS at 100% payout

// 7) Street as it stood on 30-Sep-2026 (one readable note)
const ST = D.street.brokers, CH = ST[0], chEps = CH.eps;
const gapEps = y => (F.eps[F.years.indexOf(y)] / chEps[y] - 1) * 100;
const gapRev = y => (F.sales[F.years.indexOf(y)] / CH.revenue[y] - 1) * 100;

module.exports = { ...X, SET, PROD, PEER_SYMS, PEERS, P, raw, factorOver, F5, K5, K5EV, KPROD, MULT, BREAK, POSTB, PREB, SENS, at, roeFwd, justified, solveG, impliedG, shortName, PG,
  rating, buyBelow, sellAbove, divYield, divFwd, ST, CH, chEps, gapEps, gapRev };
