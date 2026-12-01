// Tata Consumer Products initiation: shared context, part 2. Re-exports TATACONSUM.ctx.js and adds the FMCG sector factor
// (PLAYBOOK §7c, 1-Dec-2026: -28.95% P/E / -30.0% EV/EBITDA for TATACONSUM, set excluding itself; reproduced per peer at the
// 30-Sep close), the same-window peer move since the Capital Foods acquisition (sensitivity only), the derived multiples,
// Screener's EV/EBITDA history, the checks that assumptions carry the derived multiples, the rating and the street.
const X1 = require('./TATACONSUM.ctx');
const { fs, path, ROOT, D, M, S, F, V, SC, AS, ASOF, n0, n1, half, cagr, medI, statOf, pctl, price, mcap, SHARES, sep, HB, HP, HR, HA, HBW, FM, POST_FROM, peSep28, peFY28, epsBase, epsAdj, AMORT_FWD, netCash26, FROM } = X1;
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

// ---------------------------------------------------------------- 4) Sector factor (FMCG set of 1-Dec-2026, TATACONSUM excluded from its own factor)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), ALL = ['TATACONSUM', ...SET, ...EXCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = {}; const rawOf = sym => (RAW[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')));
const medFrom = (sym, key, sub, from) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'pe', 'Price to Earning', '2021-09-30')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (cur, med) => (cur && med ? rnd1((cur / med - 1) * 100) : null);
const derate = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].pe, MED5[s])])), derateEv = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].evEbitda, MED5EV[s])]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s])), sectorAll = medI(['TATACONSUM', ...SET].map(s => derate[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const ownDrScr = derate.TATACONSUM, ownDr = X1.fwdNowVsMed;
const MEDPOST = Object.fromEntries(SET.map(s => [s, medFrom(s, 'pe', 'Price to Earning', POST_FROM)]));
const derPost = Object.fromEntries(SET.map(s => [s, moveOf(P[s].pe, MEDPOST[s])])), sectorPost = medI(SET.map(s => derPost[s])); // same-window move (sensitivity)
const LARGE = [...SET].sort((a, c) => P[c].mcapCr - P[a].mcapCr).slice(0, 5), sectorLarge = medI(LARGE.map(s => derate[s]));
const FOODS = ['BRITANNIA', 'MARICO', 'DABUR', 'ITC'], sectorFoods = medI(FOODS.map(s => derate[s])); // food-and-beverage-heavy names (sensitivity)
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', JYOTHYLAB: 'Jyothy Labs' }[s] || s);

// ---------------------------------------------------------------- 5) Derived P/E multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const epsCagrHist = cagr(epsBase[2022], epsBase[2026], 4), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const fwdGrowthWin = cagr(epsBase[2023], epsBase[2028], 5);
const epsSepAdj = epsSep.base + AMORT_FWD;
const SENS = {
  house: half(FM.median * k), rep: half(HR.med * k), allWeeks: half(HBW.med * k), noFactor: half(HB.med),
  own: half(HB.med * (1 + ownDr / 100)), ownScr: half(HB.med * (1 + ownDrScr / 100)), mid: half(HB.med * (1 + (SET_FACTOR + ownDrScr) / 2 / 100)),
  all11: half(HB.med * (1 + sectorAll / 100)), large: half(HB.med * (1 + sectorLarge / 100)), foods: half(HB.med * (1 + sectorFoods / 100)),
  post: half(HP.med * (1 + sectorPost / 100)), gordon: half(justPe), adj: half(HA.med * k),
};
const valAdj = Math.round(SENS.adj * epsSepAdj / 10) * 10; // amortisation-adjusted multiple on amortisation-adjusted Sep-28E EPS

// ---------------------------------------------------------------- 6) EV/EBITDA cross-check: Screener's trailing EV/EBITDA since Apr-2021 x the EV factor
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEV = statOf(scrEv.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - netCash26, evTtmNow = evNow / ttmEbitda;

// ---------------------------------------------------------------- 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`TATACONSUM: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/TATACONSUM.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`TATACONSUM ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 8) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, br = nm => ST.find(s => s.broker === nm);
const mosl = br('Motilal Oswal'), isec = br('ICICI Securities'), idir = br('ICICI Direct'), bob = br('BOB Capital Markets'), dc = br('Deven Choksey'), sys = br('Systematix');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const peStreet = ST.filter(s => s.method === 'P/E'), CONS = D.street.consensus;
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const atOurs = s => { const x = parseFloat(s.multiple), on = s.on || ''; const adj = /adjusted/.test(on) ? AMORT_FWD : 0; const e = /Sep-28/.test(on) ? sep(F.eps) : /Jun-28/.test(on) ? F.eps[1] * 0.75 + F.eps[2] * 0.25 : /FY28/.test(on) ? F.eps[1] : null; return x && e ? Math.round(x * (e + adj) / 10) * 10 : null; };

module.exports = { ...X1, SET, EXCL, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, sectorAll, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, MEDPOST, derPost, sectorPost, LARGE, sectorLarge, FOODS, sectorFoods, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, fwdGrowthWin, epsSepAdj, SENS, valAdj, scrEv, HEV, EVM, ttmEbitda, evNow, evTtmNow, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, mosl, isec, idir, bob, dc, sys, withTp, medTp, peStreet, CONS, divYield, fcfYield, atOurs };

if (require.main === module) {
  const X = module.exports;
  console.log('seg', X.SK.map(s => `${s} ${X.YRS.map((_, i) => X.segShare(s, i).toFixed(1)).join('/')} m ${X.YRS.map((_, i) => X.segMargin(s, i).toFixed(1)).join('/')}`).join(' | '), 'growth share', X.YRS.map((_, i) => X.growthShare(i).toFixed(1)));
  console.log('net cash 26', n0(netCash26), 'OI treas', X.oiTreas.map(n0), 'total', F.otherIncome.map(n0), 'treas26', X.treas26.toFixed(1), 'yield gross/net', X.yieldGross26.toFixed(2), X.yieldNet26.toFixed(2), 'TTM OI', X.ttmOi.toFixed(1), 'tax line', X.taxLine.map(t => t.toFixed(2)), 'debt-like/sh', X.debtLikePs.toFixed(1));
  console.log('base', JSON.stringify(HB), '| wk', HBW.med, '| rep', HR.med, '| adj', HA.med, '| post', HP.med, HP.n, '| house', FM.median, FM.medianAll, FM.troughYears, '| troughs', X.troughBase, X.troughRep);
  console.log('by fwd FY', X.FWDFY.map(f => `${f.fy} ${f.med}x (${f.n}, eps ${n1(f.eps)})`).join(', '), '| now FY27', n1(X.peFY27), 'FY28', n1(peFY28), 'Sep-28E', n1(peSep28), 'vs med', n1(X.fwdNowVsMed));
  console.log('factor calc', sectorCalc.toFixed(3), 'EV', sectorEv.toFixed(3), 'all11', sectorAll.toFixed(2), 'large', sectorLarge.toFixed(2), 'foods', sectorFoods.toFixed(2), 'post', sectorPost.toFixed(2), 'own scr', ownDrScr, 'own fwd', ownDr.toFixed(1));
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'SENS', JSON.stringify(SENS), 'valAdj', valAdj, 'gordon', justPe.toFixed(1), 'EV', JSON.stringify(HEV), EVM, 'now', n1(evTtmNow));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, BMs(), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'eps', F.eps.map(n1), 'sep', n1(epsSep.base), 'medTp', medTp);
  function BMs() { return V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '); }
}
