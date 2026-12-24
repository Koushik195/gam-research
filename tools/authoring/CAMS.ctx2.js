// CAMS context, part 2: peers and sector moves (five-year, from 30-Sep-2021), derived multiples (checked against assumptions.json
// unless CAMS_NOCHECK=1, which CAMS.val.js uses while syncing), rating, sensitivity rows, street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, W23, L12, D, F, V, AS, HPE, HPE23, HPE12, HEV, price, sh, median, half, epsSep28, ebitdaSep28, netSep28, sep } = X;
  const BASE = D.peers.base, CM = D.peers.capMkt, AMC = D.peers.amc, ALL = ['CAMS', ...new Set([...BASE, ...CM, ...AMC, 'HDFCAMC'])];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  // distortion test (PLAYBOOK 7c pharma rule) on every candidate; the base set must pass it
  const CHECK = {}; ALL.filter(s => s !== 'CAMS').forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); const v = p.map(x => x[1]); CHECK[s] = { bad: v.filter(x => !(x > 0)).length, max: Math.max(...v.filter(x => x > 0)), over100: v.filter(x => x > 100).length, first: p[0]?.[0] }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100 || CHECK[s].first > '2021-10-31') throw new Error(`${s} fails the base-set test: revisit the peer set`); });
  ['BSE', 'MCX'].forEach(s => { if (!(CHECK[s].max > 100)) throw new Error(`${s} no longer above 100x: revisit the exclusion`); });
  const drPe = {}, drEv = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drEv[s] = evMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, peMove, FIVE), sectorEv = medOf(BASE, evMove, FIVE);
  const sens = {
    w23: medOf(BASE, peMove, W23), l12: medOf(BASE, peMove, L12), lead: medOf(CM, peMove, FIVE), clean: medOf(['CDSL', 'KFINTECH'], peMove, FIVE),
    kfin: drPe.KFINTECH, amc: medOf(AMC, peMove, FIVE), withHdfc: medOf([...BASE, 'HDFCAMC'], peMove, FIVE), self: drPe.CAMS,
  };
  const shortName = s => ({ CAMS: 'CAMS', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', HDFCAMC: 'HDFC AMC', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own forward median x five-year move of the widened set. Bull / bear = own 75th /
  // 25th percentile x the same move (NEWGEN / KEC / HDFCAMC practice).
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe, evAfter = HEV.med * kev, evBull = HEV.p75 * kev, evBear = HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.CAMS_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`CAMS ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Apr-2023 (after the 2021-22 listing premium faded), same set over the same window', HPE23.med, sens.w23),
    mk('Last 12 months (from 1-Oct-2025, after the FY25-26 price resets), same window', HPE12.med, sens.l12),
    mk('Lead\'s capital-market set as written (CDSL, BSE, MCX, KFin; no distortion test)', HPE.med, sens.lead),
    mk('Clean capital-market names only (CDSL, KFin since listing)', HPE.med, sens.clean),
    mk('The other registrar alone (KFin, since listing)', HPE.med, sens.kfin),
    mk('Listed AMCs alone (Nippon, UTI, ABSL)', HPE.med, sens.amc),
    mk('Base set plus HDFC AMC (its available points)', HPE.med, sens.withHdfc),
    mk('CAMS\'s own move instead of the sector\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale);
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL 36x', null, null, 36), mk('Nuvama 35x (EV/NOPLAT, as P/E)', null, null, 35), mk('Emkay ~34x (its DCF, as P/E)', null, null, 34),
  ];
  // Earnings cases (our arithmetic): another 5% price reset on the asset-based yield in FY28-29E; equity markets ~15% lower (AUM -10%)
  const assetSep = sep(X.assetRev), yieldCut = 0.05 * assetSep * 0.97 * X.t / sh; // 5% of asset-based revenue, ~3% variable cost, after tax
  const aumCut = 0.10 * assetSep * 0.85 * X.t / sh; // 10% less AUM: asset-based revenue -10%, ~85% drop-through
  const MO = D.street.estimates.find(e => /MOSL/.test(e.broker));
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps);
  const VAR3 = [
    mk('MOSL\'s earnings (FY28E Rs25.6, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Another 5% price reset on asset-based fees in FY28-29E', null, null, pem.base, epsSep28 - yieldCut),
    mk('AUM 10% lower (a ~15% fall in equity markets)', null, null, pem.base, epsSep28 - aumCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months
  const medAll = median(ST.map(s => s.tp)), above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { BASE, CM, AMC, PR, drPe, drEv, MEDPE, CHECK, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, VAR3, yieldCut, aumCut, moslSep, MO, ST, medAll, above, epsCagr, revCagr, impliedWacc, ruleText };
};

if (require.main === module) {
  const X = require('./CAMS.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), '23', J(X.HPE23), '24', J(X.HPE24), '12', J(X.HPE12), 'pre', J(X.HPEpre), 'HEV', J(X.HEV));
  console.log('now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drEv', J(X.drEv), 'sectorEv', r(X.sectorEv));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.above);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
