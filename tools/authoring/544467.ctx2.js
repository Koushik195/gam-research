// NSDL (544467) context, part 2: peers and sector moves over the own window (1-Oct-2025 to 30-Sep-2026), the derived multiples
// (checked against assumptions.json unless NSDL_NOCHECK=1, which 544467.val.js uses while syncing), rating from the house rule,
// sensitivity rows, what the price implies, street helpers. Called from 544467.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN11, LISTED, D, F, V, AS, HPE, HPElist, HPE11, price, sh, median, half, epsSep28, yi, all, sep } = X;
  const CM = D.peers.capMkt, ALL = ['544467', ...CM];
  const PR = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  // NSDL has no NSE close: asof-peers falls back to Screener's 25-Sep weekly point; rescale its row to the BSE close of 30-Sep.
  { const p = PR['544467'], k = price / p.price; Object.assign(p, { price, mcapCr: Math.round(p.mcapCr * k), pe: Math.round(p.pe * k * 10) / 10, evEbitda: Math.round(p.evEbitda * k * 10) / 10 }); }
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const CH = {}; ALL.forEach(s => (CH[s] = scr(s).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const maxFrom = (s, chart, key, from) => Math.max(...pts(s, chart, key, from).map(x => x[1]));
  const bad = (s, chart, key, from) => pts(s, chart, key, from).filter(([, x]) => !(x > 0)).length;
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  const drPe = {}, drEv = {}, MEDPE = {}, MEDEV = {}, CHECK = {};
  ALL.forEach(s => { drPe[s] = peMove(s, WIN); drEv[s] = evMove(s, WIN); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', WIN); MEDEV[s] = medFrom(s, 'evEbitda', 'EV Multiple', WIN);
    CHECK[s] = { bad: bad(s, 'pe', 'Price to Earning', WIN), max: maxFrom(s, 'pe', 'Price to Earning', WIN) }; });
  // Distortion test over the window (pharma rule: loss points or P/E above 100x): computed, not typed
  CM.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(CM, peMove, WIN), sectorEv = medOf(CM, evMove, WIN);
  const LOCK = '2026-02-01'; // first month after the six-month lock-in on pre-IPO shares (listing 6-Aug-2025)
  const sens = {
    listing: medOf(CM, peMove, LISTED), m11: medOf(CM, peMove, WIN11), cdsl: drPe.CDSL, rta: medOf(D.peers.rta, peMove, WIN), exEx: medOf(['CDSL', ...D.peers.rta], peMove, WIN),
    fiveY: medOf(CM, peMove, '2021-09-30'), lock: medOf(CM, peMove, LOCK), evCdsl: drEv.CDSL,
  };
  const HPElock = X.stat(all.filter(x => x.d >= LOCK).map(x => x.pe));
  const shortName = s => ({ 544467: 'NSDL', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own median x sector move; bull = own median, no move; bear = own 25th percentile x
  // move (TRAVELFOOD / THELEELA / HYUNDAI rule for 12-13 month windows).
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.med, peBear = HPE.p25 * kpe, evAfter = X.HEV.med * kev, evBull = X.HEV.med, evBear = X.HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.NSDL_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`544467 ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = L.ratingFor(V.upside), rateOf = tp => L.ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(L.buyAt(V.tp)), sellAbove = r5(L.sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const tpOf = (mult, eps = epsSep28) => r5(mult * eps);
  const mk = (name, own, move, mult, eps) => { const m = mult ?? half(own * (1 + move / 100)), tp = tpOf(m, eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since listing (6-Aug-2025), peers over the same window', HPElist.med, sens.listing),
    mk('From 1-Nov-2025 (after the 90-day anchor lock-in), same window', HPE11.med, sens.m11),
    mk('From 1-Feb-2026 (after the six-month pre-IPO lock-in), same window', HPElock.med, sens.lock),
    mk('CDSL alone (the other depository)', HPE.med, sens.cdsl),
    mk('Registrars only (CAMS, KFin)', HPE.med, sens.rta),
    mk('Without the exchanges (CDSL, CAMS, KFin)', HPE.med, sens.exEx),
    mk('Peers against five-year medians (a longer window than our own history)', HPE.med, sens.fiveY),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  // Earnings cases (our arithmetic): the payments bank at zero profit; a 10% cut in custody fees; MOSL's earnings
  const t = 1 - AS.taxRate[1] / 100, bankEps = (sep(X.segEb('bs')) - 11.5) * t / sh; // bank EBITDA less ~Rs11.5 cr of its depreciation (FY26 Rs10.9 cr)
  const custodyCut = 0.10 * 0.56 * sep(X.segRev('dp')) * t / sh; // custody = ~56% of depository revenue (Q1FY27), all margin
  const moslSep = 23.4 * Math.sqrt(23.4 / 21.0); // MOSL FY28E EPS rolled half a year at its own FY27-28E growth
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('ICICI Securities\' 35x', null, null, 35), mk('MOSL\'s 40x', null, null, 40),
  ];
  const VAR3 = [
    mk('MOSL\'s earnings (FY28E Rs23.4, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Payments bank earns nothing (its profit taken out of EPS)', null, null, pem.base, epsSep28 - bankEps),
    mk('SEBI cuts custody fees by 10%', null, null, pem.base, epsSep28 - custodyCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  const bankValue = bankEps * pem.base;

  // Street on 30-Sep-2026 (Equirus is older than 12 months; JM's target is not legible): dated targets only
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  // DCF: discount rate at which our cash flows justify today's price
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { CM, PR, drPe, drEv, MEDPE, MEDEV, CHECK, sectorPe, sectorEv, sens, HPElock, LOCK, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, tpOf, VAR, VAR2, VAR3, bankEps, bankValue, custodyCut, moslSep, ST, medAll, firm, medFirm, epsCagr, revCagr, impliedWacc, ruleText: L.ruleText };
};

if (require.main === module) {
  const X = require('./544467.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HPE', J(X.HPE), 'list', J(X.HPElist), '11', J(X.HPE11), 'lock', J(X.HPElock), 'HEV', J(X.HEV), 'now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'FM', X.FM.median, X.FM.medianAll);
  console.log('drPe', J(Object.fromEntries(X.CM.map(s => [s, X.drPe[s]]))), 'sectorPe', r(X.sectorPe), '| drEv', J(Object.fromEntries(X.CM.map(s => [s, X.drEv[s]]))), 'sectorEv', r(X.sectorEv), 'self', r(X.drPe['544467']));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm, 'bankEps', r(X.bankEps), 'bankVal', r(X.bankValue), 'custodyCut', r(X.custodyCut), 'moslSep', r(X.moslSep));
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
