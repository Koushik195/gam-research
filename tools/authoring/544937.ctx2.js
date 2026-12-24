// NSE (544937) context, part 2: the peer set's forward multiples at the 30-Sep-2026 close (base), trailing cross-check, derived
// multiples (checked against assumptions.json unless NSE_NOCHECK=1, which 544937.val.js uses while syncing), rating, sensitivity
// rows, street helpers. Called from 544937.ctx.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, D, F, V, AS, A, b, C, price, sh, median, half, epsSep28, sep, yi, ttmEps, ttmNormEps, t } = X;
  const CM = D.peers.capMkt, FWD = D.peers.fwd;
  const shortName = s => ({ 544937: 'NSE', 544467: 'NSDL', BSE: 'BSE', MCX: 'MCX', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);
  // Forward multiples from GAM's published models (price = the 30-Sep-2026 close in each model)
  const PM = {};
  FWD.forEach(s => {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${s}.json`), 'utf8')), f = m.forecast.F, a = m.annual, as = m.forecast.assumptions, k = a.labels.length - 1;
    if (m.price.lastDate !== ASOF || as.asOf !== ASOF) throw new Error(`${s}: model not frozen at ${ASOF}`);
    const j = f.years.indexOf('FY28E'), j2 = f.years.indexOf('FY29E'), mc = m.price.last * f.shares;
    const own = a.cash[k] + a.investments[k] + (as.otherTreasury?.base || 0) - (a.borrowings[k] || 0);
    const eps28 = f.eps[j], epsSep = (f.eps[j] + f.eps[j2]) / 2;
    PM[s] = { price: m.price.last, eps28, epsSep, pe: m.price.last / eps28, peSep: m.price.last / epsSep, ev: (mc - own) / f.ebitda[j], mcap: mc, own, tp: m.forecast.dcf.tp };
  });
  // Distortion test for an as-of forward multiple: forward EPS positive and P/E under 100x (computed, not typed)
  FWD.forEach(s => { if (!(PM[s].eps28 > 0) || PM[s].pe > 100) throw new Error(`${s} forward multiple distorted`); });
  const sorted = k => FWD.map(s => PM[s][k]).sort((x, y) => x - y);
  const fwdPe = sorted('pe'), fwdEv = sorted('ev');
  const medPe = median(fwdPe), medEv = median(fwdEv);
  // Trailing cross-check: all six names, Screener TTM P/E at the 30-Sep close (asof-peers). NSDL has no NSE close: rescale.
  const PR = Object.fromEntries(peersAsOf(CM, ASOF).map(p => [p.symbol, p]));
  { const p = PR['544467'], k = PM['544467'].price / p.price; Object.assign(p, { price: PM['544467'].price, mcapCr: Math.round(p.mcapCr * k), pe: Math.round(p.pe * k * 10) / 10, evEbitda: Math.round(p.evEbitda * k * 10) / 10 }); }
  const trailMed = median(CM.map(s => PR[s].pe));

  // Derived multiples (nearest half-turn): base = the set's median forward P/E; bull / bear = the highest / lowest in the set
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(medPe), bull: half(fwdPe.at(-1)), bear: half(fwdPe[0]) }, ev: { base: half(medEv), bull: half(fwdEv.at(-1)), bear: half(fwdEv[0]) } };
  if (process.env.NSE_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`544937 ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, mult, eps = epsSep28) => { const m = half(mult), tp = r5(m * eps); return { name, raw: mult, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const sub = set => median(set.map(s => PM[s].pe));
  const VAR = [
    mk('Without NSDL (listed Aug-2025): MCX, CAMS, KFin', sub(['MCX', 'CAMS', 'KFINTECH'])),
    mk('The other exchange only (MCX)', PM.MCX.pe),
    mk('Registrars and depository only (CAMS, KFin, NSDL)', sub(['CAMS', 'KFINTECH', '544467'])),
    mk('Peers on Sep-28E EPS instead of FY28E', median(FWD.map(s => PM[s].peSep))),
    mk('Six-name trailing median (with BSE, CDSL), put on NSE\'s forward basis', trailMed * ttmEps / F.eps[yi('FY28E')]),
    mk('Six-name trailing median on normalised trailing EPS, same conversion', trailMed * ttmNormEps / F.eps[yi('FY28E')]),
  ];
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', X.peSep), mk('The IPO price\'s multiple of Sep-28E EPS', X.peIssue),
    mk('Macquarie\'s 29.5x (FY29E, at the issue price)', 29.5), mk('PL Capital\'s 35x', 35), mk('Emkay\'s 38x', 38), mk('Asian Markets\' 40x', 40),
  ];
  // Earnings cases at our base multiple (our arithmetic): options premium turnover 10% lower in FY28-29E (net of ~5% SEBI fees);
  // treasury yield 7.0% instead of 7.5%; Emkay's implied Sep-28E EPS
  const optCut = 0.10 * sep(X.optRev) * 0.95 * t / sh;
  const yieldCut = 0.005 * X.netSep28 * t / sh;
  const emkay = D.street.estimates.find(e => /Emkay/.test(e.broker)).Sep28E.eps;
  const VAR3 = [
    mk('Options premium turnover 10% lower in FY28-29E (share falls further)', pem.base, epsSep28 - optCut),
    mk('Treasury yield 7.0% instead of 7.5%', pem.base, epsSep28 - yieldCut),
    mk('Emkay\'s implied Sep-28E EPS (₹53.95) at our multiple', pem.base, emkay),
    mk('Bear multiple on base earnings', pem.bear), mk('Bull multiple on base earnings', pem.bull),
  ];

  // Street on 30-Sep-2026: dated targets; post-listing ones separately (Dolat was published before the IPO was priced)
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp));
  const post = ST.filter(s => !s.preIpo), medPost = median(post.map(s => s.tp)), minSt = Math.min(...ST.map(s => s.tp)), maxSt = Math.max(...ST.map(s => s.tp));
  const below = ST.filter(s => s.tp < V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const normEps26 = X.FY26.normPbt * (1 - X.FY26.tax / X.FY26.pbtCont) / C.shares.count; // FY26 normalised PBT (RHP) at the reported tax rate
  const epsCagr = cagr(normEps26, F.eps[2], 3), epsCagrRep = cagr(A.eps[b], F.eps[2], 3), revCagr = cagr(A.sales[b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { CM, FWD, PM, PR, fwdPe, fwdEv, medPe, medEv, trailMed, shortName, pem, evm, MULT, r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, VAR3,
    optCut, yieldCut, emkay, ST, medAll, post, medPost, minSt, maxSt, below, normEps26, epsCagr, epsCagrRep, revCagr, impliedWacc, ruleText };
};

if (require.main === module) {
  const X = require('./544937.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('build', X.buildRev.map(r), X.F.sales.map(r), 'rates fy26', J(X.fy26Rates), 'q1', J(X.q1Rates));
  for (const s of X.FWD) console.log(s, J(X.PM[s]));
  console.log('fwdPe', X.fwdPe.map(r), 'med', r(X.medPe), 'fwdEv', X.fwdEv.map(r), 'med', r(X.medEv), 'trailing', J(Object.fromEntries(X.CM.map(s => [s, X.PR[s].pe]))), 'trailMed', r(X.trailMed));
  console.log('MULT', JSON.stringify(X.MULT), 'own', X.ownPe.map(([d, v]) => `${d} ${r(v)}`).join(', '), 'peNow', r(X.peNow), 'peSep', r(X.peSep), 'peIssue', r(X.peIssue), 'ttm', r(X.ttmEps), r(X.trailingPe), 'norm', r(X.ttmNormEps), r(X.trailingNormPe), 'ownCash0', r(X.ownCash0));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medPost, X.minSt, X.maxSt, 'normEps26', r(X.normEps26), 'cagr', r(X.epsCagr), r(X.epsCagrRep), r(X.revCagr));
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | ${r(v.raw)} -> ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
