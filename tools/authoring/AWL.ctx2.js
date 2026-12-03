// AWL initiation: shared context, part 2. Re-exports AWL.ctx.js and adds the sector factor (PLAYBOOK §7c: AWL is outside the
// FMCG set and its only natural peer, Patanjali Foods, is one name, so the base uses the eleven FMCG set names' move over
// AWL's own window, from 1-Apr-2023; reproduced per peer at the 30-Sep close as tools/authoring/sector-factor.js does), the
// derived EV/EBITDA (primary) and P/E (cross-check) multiples, the sensitivities (other window starts with the peers'
// same-window moves, reported EBITDA, Patanjali's move, the five-year factor, a street-shaped sum of the parts), the checks
// that assumptions.json carries the derived multiples, the rating and the street table.
const X1 = require('./AWL.ctx');
const { fs, path, ROOT, D, M, F, V, SC, AS, ASOF, FROM, n0, n1, half, cagr, medI, statOf, price, mcap, SHARES, sep, HB, HR, H5, HP, HPR, SEGF, ebOp, ebRep, epsBase, evSeries, peSeries, PX, netCash26, netDebtSep28, evFY28, fy26 } = X1;
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

// ---------------------------------------------------------------- 4) Sector factor: FMCG set, same window as AWL's own history
const SET = D.peers.set, ALL = [...SET, 'PATANJALI', 'AWL'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = {}; const rawOf = sym => (RAW[sym] ||= JSON.parse(fs.readFileSync(sym === 'PATANJALI' ? path.join(ROOT, 'data', 'raw', 'PATANJALI', 'research', 'screener-standalone.json') : path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')));
const KEY = { ev: ['evEbitda', 'EV Multiple', 'evEbitda'], pe: ['pe', 'Price to Earning', 'pe'] };
const medFrom = (sym, m, from) => medI((rawOf(sym).charts?.[KEY[m][0]]?.[KEY[m][1]] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (sym, m, from) => { const cur = P[sym]?.[KEY[m][2]], med = medFrom(sym, m, from); return cur && med ? rnd1((cur / med - 1) * 100) : null; };
const winMove = (m, from) => medI(SET.map(s => moveOf(s, m, from)));
const MEDW = Object.fromEntries(ALL.map(s => [s, { ev: medFrom(s, 'ev', FROM), pe: medFrom(s, 'pe', FROM) }]));
const derate = Object.fromEntries(ALL.map(s => [s, { ev: moveOf(s, 'ev', FROM), pe: moveOf(s, 'pe', FROM) }]));
const sectorEv = winMove('ev', FROM), sectorPe = winMove('pe', FROM);
const SET_EV = D.peers.factorEvSame, SET_PE = D.peers.factorPeSame, FIVE_EV = D.peers.factorEvFive, FIVE_PE = D.peers.factorPeFive;
const FACTOR_DIFF = Math.abs(sectorEv - SET_EV) > 0.05 || Math.abs(sectorPe - SET_PE) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced same-window FMCG factor EV ${sectorEv.toFixed(2)}% / P/E ${sectorPe.toFixed(2)}% differs from sector-factor.js ${SET_EV}% / ${SET_PE}%`);
const k = 1 + SET_EV / 100, kpe = 1 + SET_PE / 100;
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', AWL: 'AWL Agri Business', PATANJALI: 'Patanjali Foods' }[s] || s);

// ---------------------------------------------------------------- 5) Derived multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) }, derived = HB.med * k;
const PEM = { base: half(HP.med * kpe), bull: half(HP.p75 * kpe), bear: half(HP.p25 * kpe) }, derivedPe = HP.med * kpe;
const ebSepBase = sep(F.ebitda), epsSep = sep(F.eps);
const r5 = v => Math.round(v / 5) * 5;
const val = m => r5((m * ebSepBase - netDebtSep28) / SHARES); // value per share at a given EV/EBITDA multiple (engine basis)
const perTurn = ebSepBase / SHARES; // ₹ per share for each 1x of EV/EBITDA
// Other window starts, each paired with the peers' move over the same window (sensitivities)
const WIN = { jul22: '2022-07-01', apr24: '2024-04-01', ltm: '2025-10-01', exit: '2025-12-01' }; // exit = after Adani's last sale (21-Nov-2025): the post-break window
const HW = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, statOf(evSeries(ebOp, f).map(x => x[1]))]));
const WMOVE = Object.fromEntries(Object.entries(WIN).map(([kk, f]) => [kk, winMove('ev', f)]));
const patMove = { ev: derate.PATANJALI.ev, pe: derate.PATANJALI.pe }, ownScr = { ev: derate.AWL.ev, pe: derate.AWL.pe };
const ownDr = X1.fwdNowVsMed;
const SENS = {
  rep: half(HR.med * k), every5: half(H5.med * k), noFactor: half(HB.med), five: half(HB.med * (1 + FIVE_EV / 100)), pat: patMove.ev == null ? null : half(HB.med * (1 + patMove.ev / 100)),
  own: half(HB.med * (1 + ownDr / 100)), mid: half(HB.med * (1 + (SET_EV + ownDr) / 2 / 100)),
  jul22: half(HW.jul22.med * (1 + WMOVE.jul22 / 100)), apr24: half(HW.apr24.med * (1 + WMOVE.apr24 / 100)), ltm: half(HW.ltm.med * (1 + WMOVE.ltm / 100)), exit: half(HW.exit.med * (1 + WMOVE.exit / 100)),
};
// Street-shaped sum of the parts (Nuvama's part multiples of 15-Jul-2025 on our Sep-28E numbers): sensitivity only
const NV = D.street.nuvamaJul25, sepSeg = (key, f) => sep(SEGF[key][f]);
const sotpEv = NV.eoEvEbitda * sepSeg('eo', 'adjEbitda') + NV.ieEvEbitda * sepSeg('ie', 'adjEbitda') + NV.foodEvSales * sepSeg('food', 'revenue');
const sotpStreet = r5((sotpEv - netDebtSep28) / SHARES), sotpStreetK = r5((sotpEv * k - netDebtSep28) / SHARES), sotpImplied = sotpEv / ebSepBase;
const ebCagrHist = cagr(ebOp[2022], ebOp[2026], 4), ebCagrFwd = cagr(ebOp[2026], F.ebitda[2], 3), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2];

// ---------------------------------------------------------------- 6) Checks: assumptions carry the derived multiples; target = the EV/EBITDA value
const EVA = AS.valuation.blend.methods.find(x => x.key === 'ev'), PEA = AS.valuation.blend.methods.find(x => x.key === 'pe');
const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
const multOk = same(EVA.multiple, MULT), peOk = same(PEA.multiple, PEM);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !peOk) throw new Error(`AWL: assumptions multiples differ from the derivation (EV ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}); run node tools/authoring/AWL.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'ev').value; if (tp !== r5(pv)) throw new Error(`AWL ${c} target ${tp} is not the EV/EBITDA value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 7) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
const ST = D.street.brokers, br = nm => ST.find(s => s.broker === nm), nuv = br('Nuvama'), isec = br('ICICI Securities'), jef = br('Jefferies');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const isecEvAtOurs = n => (n * ebSepBase - netDebtSep28) / SHARES;

module.exports = { ...X1, SET, ALL, PEERS, P, MEDW, derate, sectorEv, sectorPe, SET_EV, SET_PE, FIVE_EV, FIVE_PE, FACTOR_DIFF, k, kpe, shortName, winMove, moveOf,
  MULT, derived, PEM, derivedPe, ebSepBase, epsSep, r5, val, perTurn, WIN, HW, WMOVE, patMove, ownScr, ownDr, SENS, NV, sotpEv, sotpStreet, sotpStreetK, sotpImplied, ebCagrHist, ebCagrFwd, epsCagrFwd, keV, roeSus, multOk, peOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, nuv, isec, jef, withTp, medTp, divYield, fcfYield, isecEvAtOurs };

if (require.main === module) {
  const X = module.exports;
  console.log('build eo', X.BUILD.eo.map(y => `${y.growth.toFixed(3)}/${y.margin.toFixed(3)}`).join(' '), '| ie', X.BUILD.ie.map(y => `${y.growth.toFixed(3)}/${y.margin.toFixed(3)}`).join(' '));
  console.log('EV own', JSON.stringify(HB), '| reported', HR.med, '| every5', H5.med, '| by fwd FY', X.FWDFY.map(f => `${f.fy} ${f.med} (${f.n})`).join(', '));
  console.log('P/E own', JSON.stringify(HP), '| reported', HPR.med, '| troughs EBITDA', X.troughEb, 'EPS', X.troughEps, JSON.stringify(X.troughRows.map(t => [t.fy, +t.ebRatio.toFixed(2), +t.epsRatio.toFixed(2)])));
  console.log('factor EV', sectorEv.toFixed(2), 'P/E', sectorPe.toFixed(2), '| PATANJALI', JSON.stringify(patMove), '| AWL scr', JSON.stringify(ownScr), '| own fwd', ownDr.toFixed(1), '| windows', JSON.stringify(Object.fromEntries(Object.entries(HW).map(([kk, v]) => [kk, v.med]))), JSON.stringify(WMOVE));
  console.log('MULT', MULT, derived.toFixed(2), 'PEM', PEM, derivedPe.toFixed(2), 'SENS', JSON.stringify(SENS), 'sotp', sotpStreet, sotpStreetK, n1(sotpImplied));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, V.blend.methods.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, peOk, 'EBITDA', F.ebitda.map(n0), 'sep', n0(ebSepBase), 'ND sep28', n0(netDebtSep28), 'EV/EBITDA now FY28E', n1(evFY28), 'per turn', n1(perTurn));
}
