// Prime Focus context, part 2: the widened peer set and its move, the derived multiples, one value function for every
// sensitivity (with the rating each would give), what the price implies. Called from PFOCUS.ctx.js.
// `node tools/authoring/PFOCUS.ctx2.js` prints the derivation; PFOCUS_NOCHECK=1 skips the equality checks while deriving.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN5, WIN12, WIN26, C, D, F, V, AS, SC, HEV, HEVall, HEVnoNci, HEV12, HEV26, price, mcap, sh, vpart, part, E28, nd28, SETTLE, MINPCT, median, stat, half } = X;
  const MEDIA = D.peers.media, IT = D.peers.it, SET = D.peers.set, PE_SET = [...SET, 'DEN'];
  if (SET.length !== MEDIA.length + IT.length) throw new Error('PFOCUS peer set does not tie');
  const PEERS = L.peersAsOf(PE_SET, ASOF), PR = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  PEERS.forEach(p => { if (p.missing) throw new Error(`PFOCUS peer ${p.symbol} has no data file`); });
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const medFrom = (sym, chart, key, w) => median((scr(sym).charts?.[chart]?.[key] || []).filter(([d, x]) => d <= ASOF && d >= w && x > 0).map(x => x[1]));
  const evMove = (s, w) => (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', w) - 1) * 100;
  const MED = {}, drEv = {};
  SET.forEach(s => { MED[s] = medFrom(s, 'evEbitda', 'EV Multiple', WIN5); drEv[s] = evMove(s, WIN5); });
  const mEv = (set, w = WIN5) => median(set.map(s => evMove(s, w)));
  const sectorDrEv = mEv(SET), mvMedia = mEv(MEDIA), mvIt = mEv(IT), mv12 = mEv(SET, WIN12), mv26 = mEv(SET, WIN26);
  const SHORT = { SAREGAMA: 'Saregama', TIPSMUSIC: 'Tips Music', DBCORP: 'DB Corp', JAGRAN: 'Jagran Prakashan', HATHWAY: 'Hathway Cable', DEN: 'DEN Networks', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCL Tech', WIPRO: 'Wipro', LTM: 'LTIMindtree', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Tech Services' };
  const shortName = s => SHORT[s] || s;

  // Derived multiples (nearest half-turn): own median x the peers' move; bull and bear from the own quartiles
  const k = 1 + sectorDrEv / 100, evAfter = HEV.med * k, evBull = HEV.p75 * k, evBear = HEV.p25 * k;
  const MULT = { base: half(evAfter), bull: half(evBull), bear: half(evBear) };
  const peS = stat(PE_SET.map(s => PR[s].pe).filter(v => v > 0)), PEMULT = { base: half(peS.med), bull: half(peS.med), bear: half(peS.med) }; // one multiple; the scenarios change the EPS
  const hm = vpart(/^Group/).multiple, pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, minAdj = vpart(/outside holders/).adj;
  const NOCHECK = process.env.PFOCUS_NOCHECK === '1';
  const chk = (n, got, want) => ['base', 'bull', 'bear'].forEach(c => { if (!NOCHECK && got[c] !== want[c]) throw new Error(`PFOCUS ${n} (${c}) not derived: ${got[c]} vs ${want[c]}; run PFOCUS.val.js`); });
  chk('EV/EBITDA', MULT, hm); chk('P/E', PEMULT, pem);

  // One value function for every row. Enterprise value (multiple x Sep-28E EBITDA, or a stated EV), less net debt and the
  // settlement, less outside holders' 11.7% of what is left (never below zero), over the shares in issue.
  const FX = C.fx.usdInr, usd = m => m * FX / 10; // $ million to Rs crore
  const val = o => { const q = { x: hm.base, E: E28, nd: nd28, settle: SETTLE, minPct: MINPCT, add: 0, parentCash: 0, newShares: 0, ev: null, ...o };
    const ev = q.ev ?? q.x * q.E, eqPre = ev - q.nd - q.settle + q.add, min = Math.max(eqPre, 0) * q.minPct, eq = eqPre - min + q.parentCash;
    const ps = eq / (sh + q.newShares), tp = Math.round(ps / 5) * 5, up = (tp / price - 1) * 100;
    return { ev, eqPre, min, eq, ps, tp, up, upRaw: (ps / price - 1) * 100, rating: L.ratingFor(up), ratingRaw: L.ratingFor((ps / price - 1) * 100) }; };
  const base = val({});
  if (!NOCHECK && base.tp !== V.tp) throw new Error(`PFOCUS value helper ${base.tp} != model ${V.tp}`);
  if (!NOCHECK && Math.round(-base.min) !== minAdj.base) throw new Error(`PFOCUS minority line ${minAdj.base} vs ${Math.round(-base.min)}; run PFOCUS.val.js`);
  // Scenario minority lines: each scenario's own equity before the deduction (read back from the built scenario)
  const scenMin = name => { const v = SC[name].blend.methods.find(m => m.key === 'sotp').value * sh, pre = v - minAdj[name]; return Math.round(-Math.max(pre, 0) * MINPCT); };
  const MINADJ = { base: Math.round(-base.min), bull: scenMin('bull'), bear: scenMin('bear') };
  chk('minority line', MINADJ, minAdj);

  const xk = (med, mv) => half(med * (1 + mv / 100));
  const TECH28 = C.brahma.financials.techRevFY26 * AS.segments[0].marginPct[1] / 100; // technology revenue at the group margin (our assumption)
  const BRAHMA = usd(C.brahma.round.postMoneyUsdBn * 1000) * C.brahma.after.dnegEconomicPct / 100, UASG_EV = usd(2000), RAISE = C.capital.fundRaise.amount, RAM = C.balance.ramayana.total;
  const SENS = [
    ['own', 'Own median, no sector move (not the house rule)', half(HEV.med), {}],
    ['media', 'Media peers only', xk(HEV.med, mvMedia), {}], ['it', 'IT-services peers only', xk(HEV.med, mvIt), {}],
    ['noNci', 'History without the gross-up for DNEG\'s outside holders', xk(HEVnoNci.med, sectorDrEv), {}],
    ['all', 'Strike year kept in the history', xk(HEVall.med, sectorDrEv), {}],
    ['w12', 'Re-rating window: since 1-Oct-2025 (after the share swap), peers over the same window', xk(HEV12.med, mv12), {}],
    ['w26', 'Since 1-Apr-2026, peers over the same window', xk(HEV26.med, mv26), {}],
  ].map(([key, name, h, o]) => ({ key, name, h, ...val({ x: h, ...o }) }));
  const row = (key, name, h, o) => SENS.push({ key, name, h, ...val(o) });
  row('ram', 'Ramayana balances (Rs1,705 cr) collected and not replaced', hm.base, { add: RAM });
  row('nd26', 'Net debt at Mar-2026 instead of Sep-28E', hm.base, { nd: -(X.A.cash[X.b] + X.A.investments[X.b] - X.A.borrowings[X.b]) });
  row('min8', 'Outside holders at 7.79% (accounts) instead of 11.7%', hm.base, { minPct: C.structure.nciEffectivePctFY26 / 100 });
  row('raise', 'Rs3,000 cr of new shares sold at the current price', hm.base, { parentCash: RAISE, newShares: RAISE / price });
  row('brahma', 'Brahma AI at the price of the signed round; the rest at our multiple', hm.base, { ev: hm.base * (E28 - TECH28) + BRAHMA });
  row('uasg', 'DNEG at UASG\'s entry value ($2 billion enterprise value, Jul-2024)', null, { ev: UASG_EV });
  const SWAP = { key: 'swap', name: 'The Rs120 a share of the Sep-2025 share swap', h: null, ps: 120, tp: 120, up: (120 / price - 1) * 100, rating: L.ratingFor((120 / price - 1) * 100) };
  SENS.push(SWAP);
  const S = key => SENS.find(s => s.key === key);

  const perTurn = E28 * (1 - MINPCT) / sh, impliedX = (mcap / (1 - MINPCT) + nd28 + SETTLE) / E28, impliedEv = mcap / (1 - MINPCT) + nd28 + SETTLE;
  const rating = L.ratingFor(V.upside), buyBelow = Math.round(L.buyAt(V.tp) / 5) * 5, sellAbove = Math.round(L.sellAt(V.tp) / 5) * 5;
  const holdX = (() => { let lo = 1, hi = 40; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (val({ x: m }).ps < price * 0.95) lo = m; else hi = m; } return (lo + hi) / 2; })();
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0), last = V.rows.at(-1), tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / sh * Math.pow(1 + V.ke / 100, 0.5); };
  let lo = V.terminalGrowth + 0.3, hi = 20; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > price) lo = m; else hi = m; }
  const cagr = (a, c, n) => (Math.pow(c / a, 1 / n) - 1) * 100;
  return { MEDIA, IT, SET, PE_SET, PEERS, PR, MED, drEv, sectorDrEv, mvMedia, mvIt, mv12, mv26, shortName, k, evAfter, evBull, evBear, MULT, peS, PEMULT, hm, pem, MINADJ, val, base, SENS, S, TECH28, BRAHMA, UASG_EV, FX, usd,
    perTurn, impliedX, impliedEv, holdX, rating, ratingFor: L.ratingFor, buyBelow, sellAbove, ruleText: L.ruleText, impliedWacc: (lo + hi) / 2, dcfAt, cagr };
};

if (require.main === module) {
  const X = require('./PFOCUS.ctx'), r = v => Math.round(v * 100) / 100, J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  ['HEV', 'HEVall', 'HEVnoNci', 'HEV12', 'HEV26', 'drEv', 'MED', 'ebBy', 'MULT', 'PEMULT', 'MINADJ', 'peS'].forEach(k => console.log(k, J(X[k])));
  console.log('trough', X.TROUGH, 'now', J(X.evNow), 'byFy', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `${y}:${r(X.byFy(y).med)}`).join(' '));
  console.log('move', r(X.sectorDrEv), 'media', r(X.mvMedia), 'it', r(X.mvIt), '12m', r(X.mv12), 'fy27', r(X.mv26), '| EV', r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('E28', r(X.E28), 'nd28', r(X.nd28), 'base', J(X.base), 'TP', X.V.tp, X.rating, r(X.V.upside), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'implied x', r(X.impliedX), 'holdX', r(X.holdX), 'perTurn', r(X.perTurn), 'wacc', r(X.impliedWacc), 'brahma', r(X.BRAHMA));
  X.SENS.forEach(s => console.log(`${s.name} | ${s.h}x | ${r(s.ps)} | ${s.tp} | ${r(s.up)}% | ${s.rating}`));
}
