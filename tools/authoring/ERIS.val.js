// Eris Lifesciences: valuation context (target multiples, the engine translation, EV/EBITDA cross-check, sensitivities,
// checks, street). Builds on ERIS.ctx.js. The P/E is derived on EPS to shareholders BEFORE one-off items (base) and applied to
// Sep-28E EPS to shareholders; the engine values its own EPS (before minorities), so the multiple written to assumptions.json
// is the equivalent on engine EPS (MULT x owners' EPS ÷ engine EPS). As of 30-Sep-2026.
const X = require('./ERIS.ctx');
const { F, V, A, AS, SC, D, half, medOf, statOf, HB, HR, HP, HW, post24, k, kev, SECTOR, derate, sectorDom, FM, epsU, ownersEps, epsSep, ownersSep, scenOwners, preAmEps, sep, price, SHARES, mcap, YRS, b, intOk, intBuild, buildOk, growthFromBuild, marginFromBuild, ratingFor, buyAt, sellAt, ROOT, fs, path, FROM, ASOF, ndCo, ndEngine, minPs } = X;

// 1) Target multiples (derived): base = median x factor; bull / bear = 75th / 25th percentile x factor; nearest half-turn
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const EPSC = { base: { eng: epsSep, own: ownersSep }, bull: { eng: sep(SC.bull.eps), own: scenOwners('bull') }, bear: { eng: sep(SC.bear.eps), own: scenOwners('bear') } };
const ENGINE = Object.fromEntries(Object.entries(MULT).map(([c, m]) => [c, Math.round(m * EPSC[c].own / EPSC[c].eng * 100) / 100]));
const tpOwn = Object.fromEntries(Object.entries(MULT).map(([c, m]) => [c, Math.round(m * EPSC[c].own / 10) * 10]));
const val = m => Math.round(m * ownersSep / 10) * 10;

// 2) Sensitivities (P/E on Sep-28E EPS to shareholders unless stated)
const preAmSep = sep(preAmEps);
const SENS = {
  reported: half(FM.median * k), // house forwardMedian on reported EPS (FY26 incl. the ₹150 cr DTL credit)
  repOwn: half(HR.med * k),
  preAm: half(HP.med * k), // EPS before brand amortisation, history and forecast on the same basis
  weekly: half(HW.med * k),
  post24: half(post24.med * k),
  dom: half(HB.med * (1 + sectorDom / 100)),
  noFactor: half(HB.med),
  own: half(HB.med * (1 + derate.ERIS / 100)),
};
const sensVal = { preAm: Math.round(SENS.preAm * preAmSep / 10) * 10 };

// 3) EV/EBITDA cross-check: Eris's trailing EV/EBITDA since Apr-2021 (Screener) x the EV analogue (+7.5%), on trailing EBITDA
//    at the target date (½ FY27E + ½ FY28E) less net debt at Sep-27 (engine roll); minorities (₹6-8 cr a year of profit) ignored
const evHist = X.RAW.charts.evEbitda['EV Multiple'].filter(([d, x]) => d >= FROM && d <= ASOF && x > 0);
const HEV = statOf(evHist.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const EVM_PE = half(HEV.med * k);
const ebitdaT27 = (F.ebitda[0] + F.ebitda[1]) / 2, treasT27 = (F.treasury[0] + F.treasury[1]) / 2;
const evNowFy28 = (mcap + X.ND_CO0) / F.ebitda[1];
const plAtOurs = (17 * F.ebitda[1] + F.treasury[1]) / SHARES; // PL: 17x FY28E EBITDA less net debt Mar-28 on our numbers

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => Math.abs(PEM.multiple[c] - ENGINE[c]) < 0.006);
const evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
const revOk = YRS.every((_, i) => Math.abs(AS.revenueGrowth[i] - growthFromBuild[i]) < 0.051);
if (!process.env.TP_NOCHECK) {
  if (!revOk || !buildOk) throw new Error(`ERIS build: growth ${growthFromBuild} margin ${marginFromBuild} vs assumptions ${AS.revenueGrowth} ${AS.ebitdaMargin}; run node tools/authoring/ERIS.mult.js`);
  if (!intOk) throw new Error(`ERIS interest: build ${intBuild} vs assumptions ${AS.interest}; run ERIS.mult.js`);
  if (!multOk || !evOk) throw new Error(`ERIS: assumptions multiples differ from the derivation (P/E engine ${JSON.stringify(ENGINE)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/ERIS.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, S]) => { const pv = S.blend.methods.find(m => m.key === 'pe').value; if (Math.abs(pv - MULT[c] * EPSC[c].own) > (c === 'base' ? 2 : MULT[c] * 0.06)) throw new Error(`ERIS ${c} P/E value ${Math.round(pv)} != ${MULT[c]}x owners' Sep-28E EPS`); if (tp !== Math.round(pv / 10) * 10) throw new Error(`ERIS ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const epsCagr = X.cagr(X.byBase[2026], ownersEps[2], 3), ebitdaCagr = X.cagr(A.ebitda[b], F.ebitda[2], 3), salesCagr = X.cagr(A.sales[b], F.sales[2], 3);
const sensRating = m => ratingFor((val(m) / price - 1) * 100);

// 4) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, br = n => ST.find(s => s.broker.startsWith(n));
const plb = br('Prabhudas'), bob = br('BOB'), mosl = br('Motilal');
const withTp = ST.filter(s => s.tp), medTp = medOf(withTp.map(s => s.tp));
const jun28 = 0.75 * ownersEps[1] + 0.25 * ownersEps[2];
const atOurs = { bob: 28 * jun28, mosl: 25 * ownersEps[1], pl: plAtOurs };
const CONS = D.street.consensus;

// Trailing P/E: one source everywhere (the peer table's Screener-based figure at the 30-Sep close)
const peTtm = X.P.ERIS.pe, peTtmBase = price / (price / X.P.ERIS.pe - (X.DTL26 + (X.EXC_AT[2026] || 0)) / X.SHR[2026]);
module.exports = { ...X, peTtm, peTtmBase, MULT, EPSC, ENGINE, tpOwn, val, preAmSep, SENS, sensVal, evHist, HEV, EVM, EVM_PE, ebitdaT27, treasT27, evNowFy28, plAtOurs, BM, mv, multOk, evOk, revOk, rating, buyBelow, sellAbove, epsCagr, ebitdaCagr, salesCagr, sensRating, ST, br, plb, bob, mosl, withTp, medTp, jun28, atOurs, CONS };

if (require.main === module) {
  const n1 = X.n1, n0 = X.n0;
  console.log('build growth', growthFromBuild, 'vs', AS.revenueGrowth, '| margin', marginFromBuild, 'vs', AS.ebitdaMargin, '| ok', buildOk, revOk);
  console.log('ND engine', ndEngine.map(n0), 'company', ndCo.map(n0), 'lev', X.lev.map(x => x.toFixed(2)), '| interest build', intBuild, 'vs', AS.interest, intOk, '| KD26', X.KD26.toFixed(2), 'TTM OI', X.ttmOi.toFixed(2));
  console.log('EPS engine', epsU.map(X.n2), 'owners', ownersEps.map(X.n2), 'preAm', preAmEps.map(X.n2), 'Sep-28E eng/own/preAm', X.n2(epsSep), X.n2(ownersSep), X.n2(preAmSep));
  console.log('byBase', JSON.stringify(Object.fromEntries(Object.entries(X.byBase).filter(([y]) => y >= 2021).map(([y, v]) => [y, +(+v).toFixed(2)]))), 'byPreAm', JSON.stringify(Object.fromEntries(Object.entries(X.byPreAm).filter(([y]) => y >= 2021 && X.byPreAm[y]).map(([y, v]) => [y, +v.toFixed(2)]))));
  console.log('HB', JSON.stringify(HB), '| HR', JSON.stringify(HR), '| HP', JSON.stringify(HP), '| HW', JSON.stringify(HW), '| post24', JSON.stringify(post24), '| house FM', FM.median, FM.troughYears, '| troughBase', X.troughBase, '| byFY', X.FWDFY.map(f => `${f.fy} ${f.med}`).join(' '));
  console.log('sector', X.sectorCalc.toFixed(3), 'EV', X.sectorEvCalc.toFixed(3), '| dom', sectorDom.toFixed(2), '| own', derate.ERIS.toFixed(2), X.derateEv.ERIS.toFixed(2));
  console.log('MULT', MULT, 'ENGINE', ENGINE, 'tpOwn', tpOwn, 'ok', multOk, evOk, '| SENS', JSON.stringify(SENS), 'vals', JSON.stringify(Object.fromEntries(Object.entries(SENS).map(([a, m]) => [a, val(m)]))), 'preAm val', sensVal.preAm);
  console.log('EV hist', JSON.stringify(HEV), 'EVM', EVM, 'EV@PEk', EVM_PE, '| EV/EBITDA now FY28E', n1(evNowFy28), '| PL at ours', Math.round(plAtOurs));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, BM.map(m => `${m.key} ${Math.round(m.value)}`).join(' '), 'scen', SC.bull.tp, SC.bear.tp, '| PE fy27/28/sep28/ttm/ttmBase', n1(X.peFy27), n1(X.peFy28), n1(X.peSep28), n1(X.peTtm), n1(X.peTtmBase), '| at ours', JSON.stringify(Object.fromEntries(Object.entries(atOurs).map(([a, c]) => [a, Math.round(c)]))), 'medTp', medTp);
}
