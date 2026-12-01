// Nestlé India initiation, shared context part 2 (re-exports part 1): the FMCG sector factor (PLAYBOOK §7c, set 1-Dec-2026:
// Nestlé is outside the eleven-name set, so the median of all eleven: P/E −28.3%, EV/EBITDA −27.9%, reproduced per peer at the
// 30-Sep close), the derived multiples (own rebuilt forward median x factor, nearest half-turn), Nestlé's own trailing
// EV/EBITDA history (Screener-basis EBITDA, company net cash), the checks that assumptions.json carries the derived multiples
// and that targets equal the P/E value, the rating (house rule) and the street. Usage: node tools/authoring/NESTLEIND.ctx2.js
const X1 = require('./NESTLEIND.ctx');
const { fs, path, ROOT, D, F, V, A, AS, SC, ASOF, FROM, FROM5, n0, n1, pc2, half, medOf, pctl, statOf, sep, price, SHARES, mcap, releasedBy, qEbitda, PX, HB, HR, HBW, epsBase, peFY28, cagr } = X1;
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

// ---------------------------------------------------------------- 4) Sector factor: median of all eleven FMCG set names (Nestlé is outside the set)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), ALL = [...SET, ...EXCL, 'NESTLEIND'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => { const v = (rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= FROM5 && x > 0).map(x => x[1]); return v.length > 200 ? medOf(v) : null; };
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const mv5 = (cur, m) => (cur && m ? (cur / m - 1) * 100 : null);
const derate = Object.fromEntries(ALL.map(s => [s, mv5(P[s].pe, MED5[s])])), derateEv = Object.fromEntries(ALL.map(s => [s, mv5(P[s].evEbitda, MED5EV[s])]));
const sectorCalc = medOf(SET.map(s => derate[s])), sectorEv = medOf(SET.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const noColpal = medOf(SET.filter(s => s !== 'COLPAL').map(s => derate[s])), noColPg = medOf(SET.filter(s => !['COLPAL', 'PGHH'].includes(s)).map(s => derate[s]));
const FOODS = ['BRITANNIA', 'TATACONSUM', 'MARICO', 'ITC'], sectorFoods = medOf(FOODS.map(s => derate[s]));
const shortName = s => ({ HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive India', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', JYOTHYLAB: 'Jyothy Labs', VBL: 'Varun Beverages', NESTLEIND: 'Nestlé India' }[s] || s);

// ---------------------------------------------------------------- 5) Derived P/E multiples (base = rebuilt median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const epsCagrHist = cagr(epsBase[2023], epsBase[2026], 3), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const pegWin = HB.med / cagr(epsBase[2021], epsBase[2026], 5), pegMult = pegWin * epsCagrFwd;
const FM = forwardMedian('NESTLEIND', X1.M); // house function on Screener reported EPS: FY23-24 missing (labels "Dec"/"15m"), so dropped as "troughs"
const SENS = {
  rep: half(HR.med * k), allWeeks: half(HBW.med * k), noFactor: half(HB.med), own: half(HB.med * (1 + X1.ownDr / 100)), ownFwd: half(HB.med * (1 + X1.ownFwdDr / 100)),
  mid: half(HB.med * (1 + (SET_FACTOR + X1.ownDr) / 2 / 100)), noColpal: half(HB.med * (1 + noColpal / 100)), foods: half(HB.med * (1 + sectorFoods / 100)), peg: half(pegMult), gordon: half(justPe), house: FM.median ? half(FM.median * k) : null,
};

// ---------------------------------------------------------------- 6) Own EV/EBITDA history: (market value − company net cash) / trailing EBITDA (Screener basis)
const NC = { '2021-02-28': 3200, '2022-02-28': 1475, '2023-02-28': 1693, '2024-05-30': 1211, '2025-05-30': -677, '2026-05-30': 1296 }; // year-end net cash (cash + treasury investments − bank borrowings), usable from results
const ncAt = d => { let v = 3200; for (const [from, x] of Object.entries(NC)) if (from <= d) v = x; return v; };
const ttmEbitdaAt = d => { const rel = Object.keys(qEbitda).sort().filter(q => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, q) => s + qEbitda[q], 0); };
const evHist = PX.filter(([d]) => d >= FROM).map(([d, p]) => { const e = ttmEbitdaAt(d); return e ? [d, Math.round((p * SHARES - ncAt(d)) / e * 10) / 10] : null; }).filter(Boolean);
const HEV = statOf(evHist.map(x => x[1]));
const scrEv = (X1.S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = scrEv.length ? statOf(scrEv.map(x => x[1])) : null;
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const ttmEbitda = ttmEbitdaAt(ASOF), evNow = mcap - X1.netCash26, evTtmNow = evNow / ttmEbitda, evFy28 = (mcap - F.treasury[0]) / F.ebitda[1];

// ---------------------------------------------------------------- 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`NESTLEIND: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/NESTLEIND.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`NESTLEIND ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 8) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, br = n => ST.find(s => s.broker === n);
const mosl = br('Motilal Oswal'), hsie = br('HDFC Securities'), idir = br('ICICI Direct'), bob = br('BOB Capital Markets'), pl = br('PL Capital'), mncl = br('MNCL');
const withTp = ST.filter(s => s.tp), medTp = medOf(withTp.map(s => s.tp)), peHouses = ST.filter(s => s.method === 'P/E'), medStreetPe = medOf(peHouses.map(s => parseFloat(s.multiple)));
const CONS = D.street.consensus, divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const streetPeOurs = Math.round(medStreetPe * F.eps[1] / 10) * 10;

module.exports = { ...X1, SET, EXCL, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, noColpal, noColPg, FOODS, sectorFoods, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, pegWin, pegMult, FM, SENS, NC, evHist, HEV, scrEv, HEVS, EVM, ttmEbitda, evNow, evTtmNow, evFy28, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, mosl, hsie, idir, bob, pl, mncl, withTp, medTp, peHouses, medStreetPe, CONS, divYield, fcfYield, streetPeOurs };

if (require.main === module) {
  const X = module.exports;
  console.log('build', X.buildTot.map(n0), 'model', F.sales.map(n0), '| netCash26', n0(X.netCash26), 'OI treas', X.oiTreas.map(n0), 'total', F.otherIncome.map(n0), 'ttmOi', n1(X.ttmOi));
  console.log('eps base', JSON.stringify(Object.fromEntries(Object.entries(X.epsBase).map(([a, c]) => [a, +c.toFixed(2)]))), 'rep', JSON.stringify(Object.fromEntries(Object.entries(X.epsRep).map(([a, c]) => [a, +c.toFixed(2)]))));
  console.log('HB', JSON.stringify(HB), 'HR', JSON.stringify(HR), 'HBW', JSON.stringify(HBW), 'troughs', X.troughFys, X.troughRows.map(t => `${t.fy} ${t.ratio.toFixed(2)}`).join(' '));
  console.log('by fwd FY', X.FWDFY.map(f => `${f.fy} ${f.med}x (${f.n})`).join(', '), '| FY27', n1(X.peFY27), 'FY28', n1(peFY28), 'Sep28', n1(X.peSep28), 'TTM', n1(X.peTtm), 'TTM before', n1(X.peTtmBefore), 'ttm eps before', X.ttmEpsBefore.toFixed(2));
  console.log('own trailing 5y median', n1(X.ownMed5), 'own move', n1(X.ownDr), 'own fwd move', n1(X.ownFwdDr), '| factor', sectorCalc.toFixed(2), sectorEv.toFixed(2), 'noColpal', noColpal.toFixed(2), 'noColPg', noColPg.toFixed(2), 'foods', sectorFoods.toFixed(2));
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'SENS', JSON.stringify(SENS), 'house FM', FM.median, FM.troughYears, 'gordon', justPe.toFixed(1), 'peg', pegWin.toFixed(2), pegMult.toFixed(1), 'eps cagr', X.epsCagrHist.toFixed(1), X.epsCagrFwd.toFixed(1));
  console.log('EV own', JSON.stringify(HEV), 'scr', JSON.stringify(HEVS), 'EVM', EVM, 'now ttm', n1(evTtmNow), 'fy28', n1(evFy28));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, X.BM.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'medTp', medTp, 'street PE med', medStreetPe, 'at ours', streetPeOurs);
}
