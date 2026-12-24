// MCX context, part 2: peers and sector moves (five-year, from 30-Sep-2021), derived multiples (checked against
// assumptions.json unless MCX_NOCHECK=1, which MCX.val.js uses while syncing), rating, sensitivity rows, street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, W23, W24, L12, D, F, V, AS, HPE, HPE23, HPE24, HPE12, HPEall, HEV, FM, price, sh, median, half, epsSep28, sep } = X;
  const CM = D.peers.capMkt, WB = D.peers.withBse, RTA = D.peers.rta, ALL = ['MCX', ...WB];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  const CHECK = {}; WB.forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  CM.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  if (!(CHECK.BSE.max > 100)) throw new Error('BSE no longer distorted: revisit the exclusion');
  const drPe = {}, drEv = {}, MEDPE = {}, MEDEV = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drEv[s] = evMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); MEDEV[s] = medFrom(s, 'evEbitda', 'EV Multiple', FIVE); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(CM, peMove, FIVE), sectorEv = medOf(CM, evMove, FIVE);
  const sens = {
    w23: medOf(CM, peMove, W23), w24: medOf(CM, peMove, W24), l12: medOf(CM, peMove, L12), withBse: medOf(WB, peMove, FIVE),
    rta: medOf(RTA, peMove, FIVE), cdsl: drPe.CDSL, self: drPe.MCX,
  };
  const shortName = s => ({ MCX: 'MCX', CDSL: 'CDSL', BSE: 'BSE', CAMS: 'CAMS', KFINTECH: 'KFin Technologies', 544467: 'NSDL' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own forward median (FY24 trough excluded) x five-year peer move.
  // Bull / bear = own 75th / 25th percentile x the same move (NEWGEN / KEC practice).
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe, evAfter = HEV.med * kev, evBull = HEV.p75 * kev, evBear = HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.MCX_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`MCX ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  // Post-break windows (the 1-Dec regime-break rows): own median over the window x peers' move over the same window
  const VAR = [
    mk('Since 1-Apr-2023 (options volumes take off), peers over the same window', HPE23.med, sens.w23),
    mk('Since 1-Apr-2024 (the re-rated period), same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('With BSE in the peer set (distorted: P/E above 100x inside the window)', HPE.med, sens.withBse),
    mk('Registrars only (CAMS, KFin)', HPE.med, sens.rta),
    mk('CDSL alone (the other market-infrastructure name)', HPE.med, sens.cdsl),
    mk('MCX\'s own move instead of the peers\'', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
    mk('FY24 trough year kept in the window (forwardMedian medianAll)', FM.medianAll, sectorPe),
  ];
  const UW = VAR.slice(0, 3); // the post-break values shown on the cover
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL 38x', null, null, 38), mk('ICICI Securities / Morgan Stanley 40x', null, null, 40), mk('UBS 44x', null, null, 44), mk('HSIE / Jefferies 45x', null, null, 45),
  ];
  // Earnings cases at our base multiple: MOSL / HSIE EPS rolled to Sep-28E; options premium ADT 20% lower (SEBI action)
  const MO = D.street.estimates.find(e => e.broker === 'MOSL'), HS = D.street.estimates.find(e => e.broker === 'HSIE');
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps), hsieSep = (HS.FY28E.eps + HS.FY29E.eps) / 2;
  const optCut = 0.20 * sep(X.optRev) * 0.95 * X.t / sh; // 20% less options fees, ~5% variable cost (SGF contribution), after tax
  const VAR3 = [
    mk('MOSL\'s earnings (FY28E Rs73.5, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('HSIE\'s earnings (FY28-29E average) at our multiple', null, null, pem.base, hsieSep),
    mk('Options premium turnover 20% lower than our base in FY28-29E', null, null, pem.base, epsSep28 - optCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months; firm = targets read in the broker's own note
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length, minSt = Math.min(...ST.map(s => s.tp));
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { CM, WB, RTA, PR, drPe, drEv, MEDPE, MEDEV, CHECK, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT, HPEall,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, UW, VAR2, VAR3, optCut, moslSep, hsieSep, MO, HS, ST, medAll, firm, medFirm, above, minSt, epsCagr, revCagr, impliedWacc, ruleText };
};

if (require.main === module) {
  const X = require('./MCX.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), '23', J(X.HPE23), '24', J(X.HPE24), '12', J(X.HPE12), 'pre', J(X.HPEpre), 'all', J(X.HPEall), 'HEV', J(X.HEV));
  console.log('now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'ttm', r(X.ttmEps), 'ownCash0', r(X.ownCash0), 'build', X.buildRev.map(r), X.F.sales);
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drEv', J(X.drEv), 'sectorEv', r(X.sectorEv), 'MEDPE', J(X.MEDPE), 'MEDEV', J(X.MEDEV));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value), m.weight]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm, X.above, X.minSt);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
