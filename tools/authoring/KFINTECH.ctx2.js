// KFin Technologies (KFINTECH) context, part 2: peers and sector moves over the own window (1-Apr-2023 to 30-Sep-2026), the derived
// multiples (checked against assumptions.json unless KFIN_NOCHECK=1, which KFINTECH.val.js uses while syncing), rating from the
// house rule, sensitivity rows, what the price implies, street helpers. Called from KFINTECH.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN_LOCK, WIN_BRK, WIN12, LISTED, D, F, V, AS, HPE, HPElist, HPElock, HPEbrk, HPE12, price, median, half, epsSep28, sep } = X;
  const BASE = D.peers.base, CAP = D.peers.capMkt, AMC = D.peers.amc, EXTRA = ['HDFCAMC'];
  const ALL = ['KFINTECH', ...new Set([...CAP, ...BASE, ...EXTRA])];
  const PR = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const CH = {}; ALL.forEach(s => (CH[s] = scr(s).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  // Distortion test over the own window (pharma rule: loss points, i.e. missing or negative P/E weeks, or P/E above 100x): computed
  const prices = s => (CH[s].price.Price || []).filter(([d]) => d >= WIN && d <= ASOF).length;
  const CHECK = {}; ALL.forEach(s => { const p = pts(s, 'pe', 'Price to Earning', WIN); CHECK[s] = { weeks: prices(s), pePts: p.length, neg: p.filter(([, x]) => !(x > 0)).length, over100: p.filter(([, x]) => x > 100).length, max: Math.max(...p.map(x => x[1])) }; });
  const distorted = s => CHECK[s].neg > 0 || CHECK[s].over100 > 0 || CHECK[s].pePts < CHECK[s].weeks - 2;
  BASE.forEach(s => { if (distorted(s)) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  ['BSE', 'MCX', 'HDFCAMC'].forEach(s => { if (!distorted(s)) throw new Error(`${s} passes the distortion test now: revisit the peer set`); });
  const drPe = {}, drEv = {}; ALL.forEach(s => { drPe[s] = peMove(s, WIN); drEv[s] = evMove(s, WIN); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, peMove, WIN), sectorEv = medOf(BASE, evMove, WIN);
  const sens = {
    listing: medOf(BASE, peMove, LISTED), lock: medOf(BASE, peMove, WIN_LOCK), brk: medOf(BASE, peMove, WIN_BRK), m12: medOf(BASE, peMove, WIN12),
    capAsWritten: medOf(CAP, peMove, WIN), capClean: medOf(['CDSL', 'CAMS'], peMove, WIN), amc: medOf(AMC, peMove, WIN), withHdfc: medOf([...BASE, 'HDFCAMC'], peMove, WIN),
    cams: drPe.CAMS, fiveYcap: medOf(['CDSL', 'CAMS'], peMove, '2021-09-30'),
  };
  const shortName = s => ({ KFINTECH: 'KFin', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', CAMS: 'CAMS', 'NAM-INDIA': 'Nippon Life AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla SL AMC', HDFCAMC: 'HDFC AMC' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own median x sector move; bull/bear = own 75th/25th percentile x the same move
  // (HDFCAMC precedent for a multi-year window).
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe, evAfter = X.HEV.med * kev, evBull = X.HEV.p75 * kev, evBear = X.HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.KFIN_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`KFINTECH ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = L.ratingFor(V.upside), rateOf = tp => L.ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(L.buyAt(V.tp)), sellAbove = r5(L.sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const tpOf = (mult, eps = epsSep28) => r5(mult * eps);
  const mk = (name, own, move, mult, eps, adj = 0) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * (eps ?? epsSep28) + adj); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since listing (29-Dec-2022), peers over the same window', HPElist.med, sens.listing),
    mk('From 1-Jul-2023 (after the pre-IPO lock-in), same window', HPElock.med, sens.lock),
    mk('Post-re-rating: from 1-Apr-2024, same window (flagged)', HPEbrk.med, sens.brk),
    mk('Last 12 months (from 1-Oct-2025), same window (flagged)', HPE12.med, sens.m12),
    mk('Capital-market set as written (CDSL, BSE, MCX, CAMS; no distortion test)', HPE.med, sens.capAsWritten),
    mk('Clean capital-market names only (CDSL, CAMS)', HPE.med, sens.capClean),
    mk('Listed AMCs only (Nippon, UTI, Aditya Birla SL)', HPE.med, sens.amc),
    mk('Base set plus HDFC AMC', HPE.med, sens.withHdfc),
    mk('CAMS alone (the other registrar)', HPE.med, sens.cams),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const liabPerShare = 640.3 / F.shares; // Ascent 49% liability + stamp duty, Rs cr / cr shares
  const moslSep = 29.3 * Math.sqrt(29.3 / 25.3), emkaySep = (28.5 + 34.6) / 2;
  const guideEps = (() => { const pat27 = X.C.fy26.pat * 1.135, g = F.eps[2] / F.eps[1]; const e27 = pat27 / F.shares, e28 = e27 * (F.eps[1] / F.eps[0]); return (e28 + e28 * g) / 2; })();
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL\'s 39x', null, null, 39),
  ];
  const VAR3 = [
    mk('MOSL\'s earnings (FY28E Rs29.3, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Emkay\'s earnings (FY28-29E Rs28.5 / 34.6) at our multiple', null, null, pem.base, emkaySep),
    mk('Management\'s FY27 PAT guidance (+13.5% mid-point), our growth after', null, null, pem.base, guideEps),
    mk('Deduct the Ascent 49% liability and stamp duty (Rs640 cr)', null, null, pem.base, null, -liabPerShare),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: dated targets only, stale ones out of the median
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp));
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  // DCF: discount rate at which our cash flows justify today's price
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { BASE, CAP, AMC, PR, CHECK, distorted, drPe, drEv, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, tpOf, VAR, VAR2, VAR3, liabPerShare, moslSep, emkaySep, guideEps, ST, medAll, epsCagr, revCagr, impliedWacc, ruleText: L.ruleText };
};

if (require.main === module) {
  const X = require('./KFINTECH.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HPE', J(X.HPE), 'list', J(X.HPElist), 'lock', J(X.HPElock), 'brk', J(X.HPEbrk), '12', J(X.HPE12), 'HEV', J(X.HEV), 'now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'FM', X.FM.median, X.FM.medianAll);
  console.log('drPe', J(Object.fromEntries(Object.keys(X.drPe).map(s => [s, X.drPe[s]]))), 'sectorPe', r(X.sectorPe), '| drEv', J(Object.fromEntries(X.BASE.map(s => [s, X.drEv[s]]))), 'sectorEv', r(X.sectorEv));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, 'liab/sh', r(X.liabPerShare), 'guideEps', r(X.guideEps), 'ttmPE', r(X.trailingPe));
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
