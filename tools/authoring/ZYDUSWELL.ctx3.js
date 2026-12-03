// Zydus Wellness initiation: shared context, part 3 (re-exports ZYDUSWELL.ctx2.js). Derived multiples (base = own median
// x FMCG factor, nearest half-turn; bull/bear = 75th/25th percentile x factor), the sensitivity rows on the other EPS
// bases and windows, the EV/EBITDA cross-check multiple, the checks that assumptions.json carries the derived multiples
// and that the targets come from the P/E value, the rating (house rule) and the street on 30-Sep-2026.
const X2 = require('./ZYDUSWELL.ctx2');
const { D, M, S, F, V, SC, AS, ASOF, FROM, n0, n1, half, cagr, medI, statOf, price, mcap, SHARES, sep, YRS, HB, HBW, HR, HA, HT, HN, HP, FM, k, kev, SET_FACTOR, sectorPost, sectorFoods, ownDr, epsBase, epsAdj, epsSepAdj, epsSepTax, epsSepNorm, netDebt, netDebt26, ttmEbitda, AMORT } = X2;
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const r10 = v => Math.round(v / 10) * 10;

// ---------------------------------------------------------------- 6) Derived P/E multiples and sensitivity rows
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => r10(m * epsSep.base);
const row = (label, med, factor, eps, note) => { const m = half(med * factor); return { label, med, factor, mult: m, eps, value: r10(m * eps), note }; };
const SENS = {
  rep: row('Reported EPS incl. exceptional items', HR.med, k, epsSep.base, 'FY26 carried ₹40.8 cr of deal, liquidation and labour-code costs'),
  house: row('House routine (Screener reported EPS)', FM.median, k, epsSep.base, 'forwardMedian; no trough years'),
  allWeeks: row('All weekly closes instead of every fifth', HBW.med, k, epsSep.base, `${HBW.n} points`),
  adj: row('Adjusted EPS: before brand amortisation (company, Motilal Oswal)', HA.med, k, epsSepAdj, 'history and forecasts before amortisation; tax as booked'),
  tax: row('EPS at a normal 25.17% tax rate in every year', HT.med, k, epsSepTax, 'history paid ~0% tax (FY22-FY25); forecasts pay ~26%'),
  norm: row('Both: before amortisation and at normal tax', HN.med, k, epsSepNorm, 'the cleanest like-for-like EPS'),
  post: row('Window since the Comfort Click deal (1-Sep-2025), same-window peer move', HP.med, 1 + sectorPost / 100, epsSep.base, `${HP.n} weekly closes; the eleven peers moved ${sectorPost.toFixed(1)}% against their own medians over the same window`),
  noFactor: row('Own median, no sector factor', HB.med, 1, epsSep.base, 'ignores the FMCG de-rating'),
  own: row("Zydus Wellness' own move instead of the sector's", HB.med, 1 + ownDr / 100, epsSep.base, `the stock is ${Math.abs(ownDr).toFixed(1)}% ${ownDr < 0 ? 'below' : 'above'} its own forward median`),
  foods: row('Factor from five Indian food and wellness brand owners only', HB.med, 1 + sectorFoods / 100, epsSep.base, 'Britannia, Marico, Dabur, Tata Consumer, Emami'),
};
const epsCagrHist = cagr(epsBase[2022], epsBase[2026], 4), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3), adjCagrFwd = cagr(epsAdj[2026], epsAdj[2029], 3);
const keV = V.ke, roeSus = F.roe[2];

// ---------------------------------------------------------------- 7) EV/EBITDA cross-check: Screener's trailing EV/EBITDA since Apr-2021 x the EV factor
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEV = statOf(scrEv.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const evNow = mcap + netDebt26, evTtmNow = evNow / ttmEbitda, evFy28 = (mcap + netDebt[1]) / F.ebitda[1];
const ebitdaSep27 = (F.ebitda[0] + F.ebitda[1]) / 2, netDebtSep27 = (netDebt[1] + netDebt[2]) / 2;

// ---------------------------------------------------------------- 8) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`ZYDUSWELL: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/ZYDUSWELL.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, Y]) => { const pv = Y.blend.methods.find(m => m.key === 'pe').value; if (tp !== r10(pv)) throw new Error(`ZYDUSWELL ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 9) Rating (house rule, never typed) and the street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers, br = nm => ST.find(s => s.broker === nm);
const mosl = br('Motilal Oswal'), isec = br('ICICI Securities'), ar = br('Anand Rathi'), skn = br('Sharekhan'), phil = br('PhillipCapital');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp)), dated = withTp.filter(s => s.date);
const arAtOurs = r10(30 * F.eps[1]), moslAtOurs = r10(30 * epsAdj[2028]), sknAtOurs = r10(skn.tp / skn.eps.FY28E * F.eps[1]);
const moslRepEps = { FY27E: mosl.eps.FY27E - mosl.amortisationAssumed / SHARES, FY28E: mosl.eps.FY28E - mosl.amortisationAssumed / SHARES };
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const PEAK = Math.max(...S.charts.price.Price.filter(([d]) => d >= '2025-10-01' && d <= ASOF).map(x => x[1])), fromPeak = (price / PEAK - 1) * 100;

module.exports = { ...X2, r10, MULT, derived, epsSep, val, SENS, epsCagrHist, epsCagrFwd, adjCagrFwd, keV, roeSus, scrEv, HEV, EVM, evNow, evTtmNow, evFy28, ebitdaSep27, netDebtSep27, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, mosl, isec, ar, skn, phil, withTp, dated, medTp, arAtOurs, moslAtOurs, sknAtOurs, moslRepEps, divYield, fcfYield, PEAK, fromPeak };

if (require.main === module) {
  const X = module.exports;
  console.log('build', X.LINES.map(l => `${l} ${X.YRS.map((_, i) => n0(X.build[l][i])).join('/')} share ${X.YRS.map((_, i) => X.shareOf(l, i).toFixed(0)).join('/')}`).join(' | '), 'CC lfl FY27E', X.ccLfl27.toFixed(1));
  console.log('net debt', X.netDebt.map(n0), 'x EBITDA', X.ndToEbitda.map(n1), 'term debt', X.termDebt.map(n0), 'interest build', X.intBuild.map(n1), 'vs', AS.interest, 'OI build', X.oiBuild, 'TTM OI', X.ttmOi.toFixed(1), 'cover', X.intCover.map(n1));
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'eps Sep-28E', n1(epsSep.base), n1(epsSep.bull), n1(epsSep.bear), 'val', val(MULT.base));
  Object.entries(SENS).forEach(([key, s]) => console.log('  ', key.padEnd(9), `${n1(s.med)}x x ${s.factor.toFixed(3)} = ${s.mult}x on ${n1(s.eps)} -> ${s.value}`));
  console.log('EV', JSON.stringify(HEV), EVM, 'now TTM', n1(evTtmNow), 'FY28E', n1(evFy28), 'Sep-27 EBITDA', n0(ebitdaSep27), 'net debt', n0(netDebtSep27));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'medTp', medTp, 'at ours AR/MOSL/SKN', X.arAtOurs, X.moslAtOurs, X.sknAtOurs, 'peak', PEAK, X.fromPeak.toFixed(0));
}
