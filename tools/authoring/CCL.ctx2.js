// CCL Products initiation: shared context, part 2. Re-exports CCL.ctx.js and adds the sector factor (PLAYBOOK §7c, FMCG set of
// 1-Dec-2026: CCL is outside the set and has no listed instant-coffee peer with a usable five-year history, so under the thin-
// peer-set rule the base uses the set's five-year move for names outside it: P/E −28.3%, EV/EBITDA −27.9%; reproduced per peer at
// the 30-Sep close exactly as sector-factor.js does), Tata Consumer's move (coffee-adjacent, sensitivity), the peers' same-window
// moves for post-break windows (sensitivities), the derived P/E (primary) and EV/EBITDA (cross-check) multiples, the sensitivity
// table, the checks that assumptions.json carries the derived multiples and the built finance cost, the rating and the street.
const X1 = require('./CCL.ctx');
const { fs, path, ROOT, D, M, F, V, SC, AS, ASOF, n0, half, cagr, medI, price, sep, HB, HBW, HEV, winOf, epsRep } = X1;
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

// ---------------------------------------------------------------- 7) Sector factor: FMCG set, five-year (names outside the set), plus CCL itself and table peers
const SET = D.peers.set, EXTRA = ['CCL', 'NESTLEIND', 'LTFOODS', 'AWL'], ALL = [...SET, ...EXTRA];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = {}; const rawOf = sym => (RAW[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')));
const KEY = { ev: ['evEbitda', 'EV Multiple', 'evEbitda'], pe: ['pe', 'Price to Earning', 'pe'] };
const FIVE = '2021-09-30'; // sector-factor.js default window start
const medFrom = (sym, m, from) => medI((rawOf(sym).charts?.[KEY[m][0]]?.[KEY[m][1]] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (sym, m, from) => { const cur = P[sym]?.[KEY[m][2]], med = medFrom(sym, m, from); return cur && med ? rnd1((cur / med - 1) * 100) : null; };
const winMove = (m, from) => medI(SET.map(s => moveOf(s, m, from)));
const MED5 = Object.fromEntries(ALL.map(s => [s, { ev: medFrom(s, 'ev', FIVE), pe: medFrom(s, 'pe', FIVE) }]));
const derate = Object.fromEntries(ALL.map(s => [s, { ev: moveOf(s, 'ev', FIVE), pe: moveOf(s, 'pe', FIVE) }]));
const sectorPe = winMove('pe', FIVE), sectorEv = winMove('ev', FIVE);
const SET_PE = D.peers.factorPe, SET_EV = D.peers.factorEv;
const FACTOR_DIFF = Math.abs(sectorPe - SET_PE) > 0.05 || Math.abs(sectorEv - SET_EV) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced FMCG factor P/E ${sectorPe.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_PE}% / ${SET_EV}%`);
const k = 1 + SET_PE / 100, kev = 1 + SET_EV / 100;
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', CCL: 'CCL Products', NESTLEIND: 'Nestlé India', LTFOODS: 'LT Foods', AWL: 'AWL Agri Business' }[s] || s);

// ---------------------------------------------------------------- 8) Derived multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) }, derived = HB.med * k;
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) }, derivedEv = HEV.med * kev;
const epsSep = sep(F.eps), ebSep = sep(F.ebitda);
const val = m => Math.round(m * epsSep / 10) * 10; // value per share at a P/E on base Sep-28E EPS
const perTurn = epsSep;
// Post-break windows (the FY24-25 re-rating), each with the FMCG set's same-window P/E move (sensitivities only)
const WIN = { apr23: '2023-04-01', apr24: '2024-04-01', ltm: '2025-10-01' };
const HW = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, winOf(f)]));
const WMOVE = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, winMove('pe', f)]));
const tataMove = { pe: derate.TATACONSUM.pe, ev: derate.TATACONSUM.ev }, ownScr = { pe: derate.CCL.pe, ev: derate.CCL.ev };
const ownDr = X1.fwdNowVsMed; // FY28E P/E now vs the five-year forward median
const epsCagrHist = cagr(epsRep[2021], epsRep[2026], 5), epsCagrFwd = cagr(epsRep[2026], F.eps[2], 3), ebCagrFwd = cagr(X1.A.ebitda[X1.b], F.ebitda[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 9, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const SENS = {
  tata: half(HB.med * (1 + tataMove.pe / 100)), allWeeks: half(HBW.med * k), noFactor: half(HB.med),
  own: half(HB.med * (1 + ownDr / 100)), mid: half(HB.med * (1 + (SET_PE + ownDr) / 2 / 100)),
  apr23: half(HW.apr23.med * (1 + WMOVE.apr23 / 100)), apr24: half(HW.apr24.med * (1 + WMOVE.apr24 / 100)), ltm: half(HW.ltm.med * (1 + WMOVE.ltm / 100)),
  gordon: half(justPe), idbi: 25, axis: 23,
};

// ---------------------------------------------------------------- 9) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEA = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
const multOk = same(PEA.multiple, MULT), evOk = same(EVA.multiple, EVM);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`CCL: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/CCL.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`CCL ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 10) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const r10 = v => Math.round(v / 10) * 10;
const buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers, br = nm => ST.find(s => s.broker === nm), axis = br('Axis Securities'), idbi = br('IDBI Capital'), choice = br('Choice Institutional Equities'), keynote = br('Keynote Capitals');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / X1.mcap * 100;
const epsJun28 = F.eps[1] * 0.75 + F.eps[2] * 0.25;
const streetAt = { idbi: 25 * F.eps[1], axis: 23 * epsJun28 }; // the brokers' P/E multiples on our EPS

module.exports = { ...X1, SET, ALL, PEERS, P, MED5, derate, sectorPe, sectorEv, SET_PE, SET_EV, FACTOR_DIFF, k, kev, shortName, winMove, moveOf, FIVE,
  MULT, derived, EVM, derivedEv, epsSep, ebSep, val, perTurn, WIN, HW, WMOVE, tataMove, ownScr, ownDr, epsCagrHist, epsCagrFwd, ebCagrFwd, keV, roeSus, gSus, justPe, SENS, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, axis, idbi, choice, keynote, withTp, medTp, divYield, fcfYield, epsJun28, streetAt };

if (require.main === module) {
  const X = module.exports;
  console.log('P/E own', JSON.stringify(HB), '| all weeks', HBW.med, '| by fwd FY', X.FWDFY.map(f => `${f.fy} ${f.med} [${f.min}-${f.max}] (${f.n})`).join(', '));
  console.log('EV own', JSON.stringify(HEV), '| troughs', JSON.stringify(X.troughRows.map(t => [t.fy, +t.ratio.toFixed(2)])));
  console.log('factor P/E', sectorPe.toFixed(2), 'EV', sectorEv.toFixed(2), '| Tata', JSON.stringify(tataMove), '| CCL scr', JSON.stringify(ownScr), '| own fwd', ownDr.toFixed(1), '| windows', JSON.stringify(Object.fromEntries(Object.entries(HW).map(([kk, v]) => [kk, v.med]))), JSON.stringify(WMOVE));
  console.log('MULT', MULT, derived.toFixed(2), 'EVM', EVM, derivedEv.toFixed(2), 'SENS', JSON.stringify(SENS));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'EPS', F.eps.map(e => e.toFixed(2)), 'sep', epsSep.toFixed(2), 'int', AS.interest, 'ND sep28', n0(X.netDebtSep28));
}
