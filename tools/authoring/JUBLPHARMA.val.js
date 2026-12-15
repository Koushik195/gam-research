// Jubilant Pharmova: valuation context (SOTP check, P/E and DCF cross-checks, sensitivities, checks, street). Builds on
// JUBLPHARMA.ctx.js. Primary = sum of the parts on Sep-28E (segment multiples from ctx §8); cross-checks = P/E on Sep-28E EPS
// (own one-year-forward median on EPS before one-offs, trough years out, x 1.082) and DCF. As of 30-Sep-2026.
const X = require('./JUBLPHARMA.ctx');
const { F, V, AS, SC, D, half, medOf, HB, HEV, k, kev, FM, sep, t27, price, SHARES, YRS, ratingFor, buyAt, sellAt, SM, SMX, BLM, PND, ICICI, metricSep, blendOf, epsSep, ndSep27 } = X;

// 1) P/E cross-check multiple: median one-year-forward P/E on EPS before one-offs x the pharma factor, nearest half-turn
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };

// 2) SOTP replicated outside the engine (for sensitivities): Σ parts + corporate costs and other income at the blended multiple
const corpSep = sep(F.seg.corp.adjEbitda), oiSep = sep(F.unalloc);
const sotpPs = (mm, c = 'base', blm = blendOf(c, mm), pnd = PND[c]) => (Object.keys(ICICI).reduce((t, s) => t + metricSep(s) * mm[s][c], 0) + (corpSep + oiSep) * blm + pnd - ndSep27) / SHARES;
const PARTS = AS.valuation.parts, part = n => PARTS.find(p => p.seg === n || (n === 'oi' && p.unalloc));
const sotpOk = Object.keys(ICICI).every(s => ['base', 'bull', 'bear'].every(c => part(s).multiple[c] === SM[s][c]))
  && ['base', 'bull', 'bear'].every(c => part('corp').multiple[c] === BLM[c] && part('oi').multiple[c] === BLM[c] && part('pnd').adj[c] === PND[c]);
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const sotpV = V.sotp, sotpPart = n => sotpV.parts.find(p => p.name === n);
if (!process.env.TP_NOCHECK) {
  if (!X.cdmoOk) throw new Error(`JUBLPHARMA CDMO build ${X.cdmoRev} / ${X.cdmoE} vs model ${F.seg.cdmo.revenue} / ${F.seg.cdmo.adjEbitda}`);
  if (!sotpOk || !multOk) throw new Error('JUBLPHARMA: assumptions multiples differ from the derivation; run node tools/authoring/JUBLPHARMA.mult.js');
  if (Math.abs(sotpPs(SM) - sotpV.equity / SHARES) > 1) throw new Error(`JUBLPHARMA SOTP replication ${sotpPs(SM)} vs engine ${sotpV.equity / SHARES}`);
  if (V.tp !== Math.round(sotpV.equity / SHARES / 10) * 10) throw new Error('JUBLPHARMA target is not the SOTP value');
}

// 3) Sensitivities (₹ per share)
const ebitdaT27 = t27(F.ebitda);
const SENS = {
  noMove: Math.round(sotpPs(SMX, 'base', blendOf('base', SMX)) / 10) * 10, // ICICI's multiples as published
  groupEvMult: half(HEV.med * kev),
  repPe: half(FM.median * k), // house forwardMedian on reported EPS
};
SENS.groupEv = Math.round((SENS.groupEvMult * ebitdaT27 - ndSep27) / SHARES / 10) * 10;
SENS.repPeVal = Math.round(SENS.repPe * epsSep / 10) * 10;
SENS.pnd0 = Math.round(sotpPs(SM, 'base', BLM.base, 0) / 10) * 10;
SENS.oiIn = Math.round((sotpPs(SM) - oiSep * BLM.base / SHARES) / 10) * 10; // other income left inside segment EBITDA (as reported)
const segPs = Object.fromEntries(Object.keys(ICICI).map(s => [s, metricSep(s) * SM[s].base / SHARES]));
const segShare = s => segPs[s] / Object.values(segPs).reduce((t, x) => t + x, 0) * 100;
// EV/EBITDA implied by the target (Sep-28E, company and model basis)
const evAtTp = V.tp * SHARES + ndSep27, impliedEvSep = evAtTp / sep(F.ebitda);

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ebitdaCagr = X.cagr(X.A.ebitda[X.b], F.ebitda[2], 3), salesCagr = X.cagr(X.A.sales[X.b], F.sales[2], 3), epsCagr = X.cagr(X.byBase[2026], F.eps[2], 3);

// 4) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, withTp = ST.filter(s => s.tp), medTp = medOf(withTp.map(s => s.tp));
const postQ4 = withTp.filter(s => s.date >= '2026-05-22'), medPost = medOf(postQ4.map(s => s.tp));
const icici = ST.find(s => s.broker.startsWith('ICICI'));
const maxTp = Math.max(...withTp.map(s => s.tp)), minTp = Math.min(...withTp.map(s => s.tp));
const peTtm = X.P.JUBLPHARMA.pe;

module.exports = { ...X, MULT, corpSep, oiSep, sotpPs, PARTS, sotpOk, multOk, BM, mv, sotpV, sotpPart, ebitdaT27, SENS, segPs, segShare, evAtTp, impliedEvSep, rating, buyBelow, sellAbove, ebitdaCagr, salesCagr, epsCagr, ST, withTp, medTp, postQ4, medPost, icici, maxTp, minTp, peTtm };

if (require.main === module) {
  const n1 = X.n1, n0 = X.n0;
  console.log('seg sum', X.segSum.map(n0), 'coEbitda', X.coEbitda.map(n0), 'model', F.ebitda.map(n0), '| cdmo', X.cdmoRev, X.cdmoE.map(n0), X.cdmoOk);
  console.log('ND engine', X.ndEngine.map(n0), 'company', X.ndCo.map(n0), 'lev', X.lev.map(x => x.toFixed(2)), 'Sep-27', n0(ndSep27));
  console.log('EPS', F.eps.map(X.n2), 'Sep-28E', X.n2(epsSep), '| byBase', JSON.stringify(Object.fromEntries(Object.entries(X.byBase).filter(([y]) => y >= 2022).map(([y, v]) => [y, +v.toFixed(2)]))), '| byRep', JSON.stringify(Object.fromEntries(Object.entries(X.byRep).filter(([y]) => y >= 2021).map(([y, v]) => [y, +(+v).toFixed(2)]))));
  console.log('HB', JSON.stringify(HB), 'troughs', X.troughBase, 'byFY', X.FWDFY.map(f => `${f.fy} ${f.med} (${f.n})`).join(' '), '| house FM', FM.median, FM.troughYears);
  console.log('HEV', JSON.stringify(HEV), 'UP', X.UP.toFixed(3), 'DN', X.DN.toFixed(3), '| sector', X.sectorCalc.toFixed(3), X.sectorEvCalc.toFixed(3), '| own', X.derate.JUBLPHARMA.toFixed(1), X.derateEv.JUBLPHARMA.toFixed(1));
  console.log('SM', JSON.stringify(SM), '| BLM', JSON.stringify(BLM), '| PND', JSON.stringify(PND), '| MULT', JSON.stringify(MULT), 'ok', sotpOk, multOk);
  console.log('SOTP ps', n1(sotpPs(SM)), 'bull', n1(sotpPs(SM, 'bull')), 'bear', n1(sotpPs(SM, 'bear')), '| segPs', JSON.stringify(Object.fromEntries(Object.entries(segPs).map(([s, v]) => [s, Math.round(v)]))), '| SENS', JSON.stringify(SENS));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, BM.map(m => `${m.key} ${Math.round(m.value)}`).join(' '), 'scen', SC.bull.tp, SC.bear.tp, '| PE fy27/28/sep28/ttm', n1(X.peFy27), n1(X.peFy28), n1(X.peSep28), peTtm, '| EV/EBITDA at TP Sep-28E', n1(impliedEvSep), '| street med', medTp, 'post-Q4', medPost);
}
