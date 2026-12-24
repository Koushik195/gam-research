// IEX context, part 2: peers and sector moves (five-year, from 30-Sep-2021; and over the post-order window), derived multiples
// (checked against assumptions.json unless IEX_NOCHECK=1, which IEX.val.js uses while syncing), rating, sensitivity rows, street.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, BREAK, W24, L12, D, F, V, AS, HPE, HPEbrk, HPE24, HPE12, HEV, HEVbrk, price, sh, median, half, epsSep28, sep } = X;
  const PW = D.peers.power, CM = D.peers.capMkt, CMC = D.peers.capMktClean, ALL = ['IEX', ...PW, ...CM];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  const CHECK = {}; [...PW, ...CM].forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  PW.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  CMC.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted: revisit the clean capital-market sub-set`); });
  const drPe = {}, drEv = {}, MEDPE = {}, drBrk = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drEv[s] = evMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); drBrk[s] = peMove(s, BREAK); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(PW, peMove, FIVE), sectorEv = medOf(PW, evMove, FIVE);
  if (Math.abs(sectorPe + 5.90) > 0.1) throw new Error(`power factor ${sectorPe} does not match the settled -5.90%`);
  const sens = {
    brk: medOf(PW, peMove, BREAK), brkEv: medOf(PW, evMove, BREAK), w24: medOf(PW, peMove, W24), l12: medOf(PW, peMove, L12),
    cm: medOf(CM, peMove, FIVE), cmc: medOf(CMC, peMove, FIVE), all15: medOf([...PW, ...CM], peMove, FIVE), self: drPe.IEX, cmBrk: medOf(CMC, peMove, BREAK),
  };
  const shortName = s => ({ IEX: 'IEX', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own five-year forward median x five-year power move. Bull = own five-year median,
  // no sector move (544467 convention: the rule's starting point). Bear = own 25th percentile since the CERC order x the power set's
  // move over that window: the coupling regime priced in. Same construction for EV/EBITDA.
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.med, peBear = HPEbrk.p25 * (1 + sens.brk / 100);
  const evAfter = HEV.med * kev, evBull = HEV.med, evBear = HEVbrk.p25 * (1 + sens.brkEv / 100);
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.IEX_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`IEX ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since the CERC order (from 24-Jul-2025), power set over the same window', HPEbrk.med, sens.brk),
    mk('Since 1-Apr-2024, same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Capital-market set (CDSL, BSE, MCX, CAMS, KFin) instead of power', HPE.med, sens.cm),
    mk('Capital-market names without distortion (CDSL, CAMS, KFin)', HPE.med, sens.cmc),
    mk('All 15 names (power and capital-market sets)', HPE.med, sens.all15),
    mk('IEX\'s own move instead of the sector\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('PL\'s 20x', null, null, 20), mk('JM\'s 35x FY30E discounted three years (~25x FY28E)', null, null, 25),
  ];
  // Earnings cases (our arithmetic): the fee cap cut from 2 to 1.5 paise a side from FY28; DAM coupled in FY28 with 40% of DAM
  // volume lost (the top of the CMD's 20-40% range); PL's earnings
  const feeCut = 0.25 * sep(F.sales) * X.t / sh; // a quarter of revenue, costs unchanged, after tax
  const damShare = 62.8 / 141.1, coupleCut = 0.40 * damShare * sep(F.sales) * 0.95 * X.t / sh; // ~95% drop-through
  const PLE = D.street.estimates.find(e => /PL/.test(e.broker)), plSep = PLE.FY28E.eps * Math.sqrt(PLE.FY28E.eps / PLE.FY27E.eps);
  const VAR3 = [
    mk('PL\'s earnings (FY28E ₹6.7 standalone, rolled to Sep-28E) at our multiple', null, null, pem.base, plSep),
    mk('CERC cuts the fee cap from 2 to 1.5 paise a side (FY28 onward)', null, null, pem.base, epsSep28 - feeCut),
    mk('DAM coupled from FY28 and IEX loses 40% of DAM volume', null, null, pem.base, epsSep28 - coupleCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  const underwrite = VAR[0];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { PW, CM, CMC, PR, drPe, drEv, drBrk, MEDPE, CHECK, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, VAR3, underwrite, feeCut, coupleCut, damShare, plSep, PLE, ST, medAll, firm, medFirm, above, epsCagr, revCagr, impliedWacc, ruleText };
};

if (require.main === module) {
  const X = require('./IEX.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), 'brk', J(X.HPEbrk), 'preBrk', J(X.HPEpreBrk), '24', J(X.HPE24), '12', J(X.HPE12), '21', J(X.HPE21), 'HEV', J(X.HEV), 'HEVbrk', J(X.HEVbrk));
  console.log('byFy', JSON.stringify(X.byFyMed.map(x => [x.fy, r(x.med)])), 'now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'vol', X.vol.map(r), 'paise', X.paise.map(r));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drEv', J(X.drEv), 'sectorEv', r(X.sectorEv), '| drBrk', J(X.drBrk));
  console.log('sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
