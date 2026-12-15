// Travel Food Services context, part 2: peers and sector moves over the own window (1-Oct-2025 to 30-Sep-2026), the derived
// multiples (checked against assumptions.json unless TRAVELFOOD_NOCHECK=1, which TRAVELFOOD.val.js uses while syncing), rating from
// the house rule, sensitivity rows, what the price implies, street helpers. Called from TRAVELFOOD.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN11, LISTED, D, F, V, AS, HPE, HPElist, HPE11, HEV, price, sh, mcap, median, half, epsSep28, ebitdaSep28, netSep28, yi } = X;
  const QSR = D.peers.qsr, RET = D.peers.retail, HOT = D.peers.hotels, EXTRA = ['IRCTC', 'VMM'];
  const ALL = [...new Set(['TRAVELFOOD', ...QSR, ...RET, ...HOT, ...EXTRA])];
  const PR = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const CH = {}; ALL.forEach(s => (CH[s] = scr(s).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const maxFrom = (s, chart, key, from) => Math.max(...pts(s, chart, key, from).map(x => x[1]));
  const bad = (s, chart, key, from) => pts(s, chart, key, from).filter(([, x]) => !(x > 0)).length;
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  const drPe = {}, drEv = {}, MEDPE = {}, MEDEV = {};
  ALL.forEach(s => { drPe[s] = peMove(s, WIN); drEv[s] = evMove(s, WIN); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', WIN); MEDEV[s] = medFrom(s, 'evEbitda', 'EV Multiple', WIN); });
  // Why the QSR names have no usable P/E over the window (evidence for the widening; computed, not typed)
  const qsrPe = Object.fromEntries(QSR.map(s => [s, { bad: bad(s, 'pe', 'Price to Earning', WIN), max: maxFrom(s, 'pe', 'Price to Earning', WIN), now: PR[s].pe }]));
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(RET, peMove, WIN), sectorEv = medOf(QSR, evMove, WIN);
  const sens = {
    qsrEv: sectorEv, jubl: drPe.JUBLFOOD, hotelsPe: medOf(HOT, peMove, WIN), irctc: drPe.IRCTC, retailVmm: medOf([...RET, 'VMM'], peMove, WIN),
    retailListing: medOf(RET, peMove, LISTED), retail11: medOf(RET, peMove, WIN11), widest: medOf([...RET, 'JUBLFOOD', ...HOT, 'IRCTC'], peMove, WIN),
    qsrExRba: medOf(QSR.filter(s => s !== 'RBA'), evMove, WIN), retail5y: medOf(RET, peMove, '2021-09-30'),
  };
  const shortName = s => ({ TRAVELFOOD: 'Travel Food Services', JUBLFOOD: 'Jubilant FoodWorks', DEVYANI: 'Devyani', WESTLIFE: 'Westlife', SAPPHIRE: 'Sapphire Foods', RBA: 'Restaurant Brands Asia', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', INDHOTEL: 'IHCL', EIHOTEL: 'EIH', LEMONTREE: 'Lemon Tree', ITCHOTELS: 'ITC Hotels', IRCTC: 'IRCTC', VMM: 'Vishal Mega Mart' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own median x sector move; bull = own median, no move; bear = own 25th percentile x
  // move (THELEELA / HYUNDAI rule for 12-13 month windows, whose middle half is too narrow for a bull case).
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.med, peBear = HPE.p25 * kpe, evAfter = HEV.med * kev, evBull = HEV.med, evBear = HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.TRAVELFOOD_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`TRAVELFOOD ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = L.ratingFor(V.upside), rateOf = tp => L.ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(L.buyAt(V.tp)), sellAbove = r5(L.sellAt(V.tp));
  const impliedPe = price / epsSep28, perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const tpOf = (mult, eps = epsSep28) => r5(mult * eps);
  const mk = (name, own, move, mult, eps) => { const m = mult ?? half(own * (1 + move / 100)), tp = tpOf(m, eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since listing (14-Jul-2025), retail peers over the same window', HPElist.med, sens.retailListing),
    mk('From 1-Nov-2025 (11 months), same window for peers', HPE11.med, sens.retail11),
    mk('Closest business, other metric: QSR peers\' EV/EBITDA move applied to P/E', HPE.med, sens.qsrEv),
    mk('Jubilant FoodWorks alone (the one QSR name with a P/E, up to 154x)', HPE.med, sens.jubl),
    mk('Hotel peers\' P/E move (IHCL, EIH, Lemon Tree, ITC Hotels)', HPE.med, sens.hotelsPe),
    mk('IRCTC (railway catering concessions) alone', HPE.med, sens.irctc),
    mk('Retail set plus Vishal Mega Mart (listed Dec-2024)', HPE.med, sens.retailVmm),
    mk('Widest set: retail, Jubilant, hotels and IRCTC', HPE.med, sens.widest),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const KOTAK = D.street.brokers.find(s => /Kotak/.test(s.broker)), kotakEps = KOTAK.tp / 33;
  const lossEps = (() => { const lost = 0.15 * F.sales[yi('FY28E')], e = lost * 0.30 * (1 - 0.2517); return { lost, eps: epsSep28 - e / sh }; })();
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('Kotak\'s 33x', null, null, 33), mk('B&K\'s and MNCL\'s 40x', null, null, 40), mk('ICICI Securities\' 42x', null, null, 42),
  ];
  VAR.splice(VAR.length - 1, 0, mk('Retail peers against their five-year medians (the retail reports\' window, not ours)', HPE.med, sens.retail5y));
  const VAR3 = [
    mk('Kotak\'s Sep-28E EPS (₹1,365 ÷ 33x) at our multiple', null, null, pem.base, kotakEps),
    mk('Lose an airport worth 15% of FY28E revenue (contribution margin 30%)', null, null, pem.base, lossEps.eps),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = median(firm.map(s => s.tp));
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), ebitdaCagr = cagr(X.FY26.ebitda, F.ebitda[2], 3);
  // DCF: discount rate at which our cash flows justify today's price
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { QSR, RET, HOT, PR, drPe, drEv, MEDPE, MEDEV, qsrPe, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, impliedPe, perTurn, multForBuy, multForSell, tpOf, VAR, VAR2, VAR3, KOTAK, kotakEps, lossEps, ST, medAll, firm, medFirm, epsCagr, ebitdaCagr, impliedWacc, ruleText: L.ruleText };
};

if (require.main === module) {
  process.env.TRAVELFOOD_NOCHECK = process.env.TRAVELFOOD_NOCHECK || '0';
  const X = require('./TRAVELFOOD.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HPE', J(X.HPE), 'list', J(X.HPElist), '11', J(X.HPE11), 'HEV', J(X.HEV), 'now pe', r(X.peNow), 'ev', r(X.evNow), 'peSep', r(X.peSep), 'FM', X.FM.median, X.FM.medianAll);
  console.log('drPe', J(Object.fromEntries(X.RET.map(s => [s, X.drPe[s]]))), 'sectorPe', r(X.sectorPe), '| drEv', J(Object.fromEntries(X.QSR.map(s => [s, X.drEv[s]]))), 'sectorEv', r(X.sectorEv));
  console.log('qsrPe', JSON.stringify(X.qsrPe), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult for buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
