// Patanjali Foods initiation: shared context, part 2. Re-exports PATANJALI.ctx.js and adds the FMCG sector factor (PLAYBOOK
// §7c, 1-Dec-2026: Patanjali Foods is outside the set, so -28.3% P/E / -27.9% EV/EBITDA, the median of all eleven names;
// reproduced per peer at the 30-Sep close), the peers' same-window moves for the post-FPO, post-HPC and last-12-month windows
// (sensitivities only), AWL as the edible-oil sensitivity, a Jefferies-style SOTP sensitivity, the derived multiples,
// Screener's EV/EBITDA history (standalone series), the checks that assumptions carry the derived multiples, rating, street.
const X1 = require('./PATANJALI.ctx');
const { fs, path, ROOT, D, M, SS, F, V, SC, AS, ASOF, FROM, n0, n1, half, cagr, medI, statOf, price, mcap, SHARES, sep, HB, HW, WIN, HR, FM, SEGF, epsBase, netCash26, netDebtSep27 } = X1;
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

// ---------------------------------------------------------------- 4) Sector factor (FMCG set of 1-Dec-2026; Patanjali outside the set: all eleven names)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), ALL = ['PATANJALI', 'AWL', ...SET, ...EXCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = {}; const rawOf = sym => (RAW[sym] ||= (sym === 'PATANJALI' ? SS : JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))));
const medFrom = (sym, key, sub, from) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'pe', 'Price to Earning', '2021-09-30')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (cur, med) => (cur && med ? rnd1((cur / med - 1) * 100) : null);
const derate = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].pe, MED5[s])])), derateEv = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].evEbitda, MED5EV[s])]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const ownDrScr = derate.PATANJALI, ownDr = X1.fwdNowVsMed;
const winMove = from => medI(SET.map(s => moveOf(P[s].pe, medFrom(s, 'pe', 'Price to Earning', from)))); // same-window rule (sensitivities)
const WMOVE = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, winMove(f)]));
const AWLW = { five: derate.AWL, fpo: moveOf(P.AWL.pe, medFrom('AWL', 'pe', 'Price to Earning', '2023-04-01')), hpc: moveOf(P.AWL.pe, medFrom('AWL', 'pe', 'Price to Earning', WIN.hpc)), ltm: moveOf(P.AWL.pe, medFrom('AWL', 'pe', 'Price to Earning', WIN.ltm)) };
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', JYOTHYLAB: 'Jyothy Labs', AWL: 'AWL Agri Business', PATANJALI: 'Patanjali Foods' }[s] || s);

// ---------------------------------------------------------------- 5) Derived P/E multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const epsCagrHist = cagr(epsBase[2022], epsBase[2026], 4), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 6, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const SENS = {
  rep: half(HR.med * k), allWeeks: half(X1.HBW.med * k), noFactor: half(HB.med), house: FM.median ? half(FM.median * k) : null,
  own: half(HB.med * (1 + ownDr / 100)), ownScr: half(HB.med * (1 + ownDrScr / 100)), mid: half(HB.med * (1 + (SET_FACTOR + ownDrScr) / 2 / 100)),
  fpo: half(HW.fpo.med * (1 + WMOVE.fpo / 100)), hpc: half(HW.hpc.med * (1 + WMOVE.hpc / 100)), ltm: half(HW.ltm.med * (1 + WMOVE.ltm / 100)),
  awl5: half(HB.med * (1 + AWLW.five / 100)), awlHpc: half(HW.hpc.med * (1 + AWLW.hpc / 100)), gordon: half(justPe),
};

// ---------------------------------------------------------------- 6) EV/EBITDA cross-check: Screener's trailing EV/EBITDA since Apr-2021 (standalone series) x the EV factor
const scrEv = (SS.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEV = statOf(scrEv.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - netCash26, evTtmNow = evNow / ttmEbitda;
// Jefferies-style SOTP (sensitivity): segment EBITDA at the target date (½ FY27E + ½ FY28E) x 30-Sep peer multiples
const tEb = key => (SEGF[key].adjEbitda[0] + SEGF[key].adjEbitda[1]) / 2, unallocT = (AS.unallocated[0] + AS.unallocated[1]) / 2;
const setEvNow = medI(SET.map(s => P[s].evEbitda)), awlEvNow = P.AWL.evEbitda;
const sotpEv = tEb('eo') * awlEvNow + tEb('wind') * awlEvNow + tEb('fmcg') * setEvNow, sotpBlend = sotpEv / (tEb('eo') + tEb('wind') + tEb('fmcg'));
const sotpVal = Math.round((sotpEv - unallocT * sotpBlend - netDebtSep27) / SHARES / 10) * 10;

// ---------------------------------------------------------------- 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`PATANJALI: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/PATANJALI.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`PATANJALI ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 8) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, br = nm => ST.find(s => s.broker === nm), sys = br('Systematix'), jef = br('Jefferies');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp)), CONS = D.street.consensus;
const sysImp = CONS.systematixImplied, sysAtOurs = Math.round(36 * (F.eps[0] * 0.25 + F.eps[1] * 0.75) / 10) * 10; // 36x Dec-27E (¼ FY27E + ¾ FY28E)
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;

module.exports = { ...X1, SET, EXCL, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, WMOVE, AWLW, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, SENS, scrEv, HEV, EVM, ttmEbitda, evNow, evTtmNow, tEb, unallocT, setEvNow, awlEvNow, sotpBlend, sotpVal, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, sys, jef, withTp, medTp, CONS, sysImp, sysAtOurs, divYield, fcfYield };

if (require.main === module) {
  const X = module.exports;
  console.log('seg', X.SK.map(s => `${s} ${X.YRS.map((_, i) => X.segShare(s, i).toFixed(1)).join('/')} m ${X.YRS.map((_, i) => X.segMargin(s, i).toFixed(2)).join('/')}`).join(' | '));
  console.log('base', JSON.stringify(HB), '| rep', HR.med, '| house', FM.median, '| windows', JSON.stringify(Object.fromEntries(Object.entries(HW).map(([kk, v]) => [kk, v.med]))), 'moves', JSON.stringify(WMOVE), 'AWL', JSON.stringify(AWLW));
  console.log('factor calc', sectorCalc.toFixed(3), 'EV', sectorEv.toFixed(3), 'own scr', ownDrScr, 'own fwd', ownDr.toFixed(1), 'PATANJALI pe/ev now', P.PATANJALI.pe, P.PATANJALI.evEbitda, 'med5', n1(MED5.PATANJALI), n1(MED5EV.PATANJALI));
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'SENS', JSON.stringify(SENS), 'EV', JSON.stringify(HEV), EVM, 'now', n1(evTtmNow), 'sotp', sotpVal, n1(setEvNow), n1(awlEvNow), n1(sotpBlend));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'eps', F.eps.map(n1), 'sep', n1(epsSep.base), 'medTp', medTp, 'sysAtOurs', sysAtOurs);
}
