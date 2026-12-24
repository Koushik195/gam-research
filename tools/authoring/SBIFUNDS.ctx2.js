// SBI Funds Management context, part 2: the AMC set's forward multiples on 30-Sep-2026 (from our published models), derived multiples
// (checked against assumptions.json unless SBIFUNDS_NOCHECK=1, which SBIFUNDS.val.js uses while syncing), rating, sensitivity rows,
// street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { SYM, ROOT, ASOF, D, F, V, AS, A, b, price, sh, median, stat, half, epsSep28, coreSep28, HPElist } = X;
  const AMC = D.peers.amc, ALL = [SYM, ...AMC, 'CRAMC'];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  // Each peer's forward multiples on 30-Sep-2026 from its published GAM model (price / FY28E; EV = market value less cash and
  // investments at its last March year-end; core EPS = (EBITDA - dep - lease interest) x (1 - tax) / shares)
  const FW = {};
  AMC.forEach(s => {
    const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${s}.json`), 'utf8'));
    const G = M.forecast.F, H = M.annual, j = H.labels.length - 1, i = G.years.indexOf('FY28E'), k = G.years.indexOf('FY29E');
    if (M.price.lastDate !== ASOF) throw new Error(`${s}: model not frozen at ${ASOF}`);
    const p = M.price.last, mc = p * G.shares, tr = (H.cash[j] || 0) + H.investments[j], tx = M.forecast.assumptions.taxRate;
    const core = n => (G.ebitda[n] - G.dep[n] - G.interest[n]) * (1 - tx[n] / 100) / G.shares;
    FW[s] = { price: p, mcap: mc, tr, trPct: tr / mc * 100, eps28: G.eps[i], pe: p / G.eps[i], peSep: p / ((G.eps[i] + G.eps[k]) / 2), ev: (mc - tr) / G.ebitda[i],
      core: p / core(i), tp: M.forecast.dcf.tp, mult: M.forecast.assumptions.valuation.blend.methods.find(m => m.key === 'pe').multiple.base, roe: H.roe[j] };
    if (!(FW[s].pe > 0) || FW[s].pe > 100) throw new Error(`${s} forward P/E ${FW[s].pe}: distorted, revisit the set`);
  });
  const col = (set, k) => set.map(s => FW[s][k]);
  const SPE = stat(col(AMC, 'pe')), SPS = stat(col(AMC, 'peSep')), SEV = stat(col(AMC, 'ev')), SCORE = stat(col(AMC, 'core'));
  const shortName = s => ({ HDFCAMC: 'HDFC AMC', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', ICICIAMC: 'ICICI Prudential AMC', CRAMC: 'Canara Robeco AMC', SBIFUNDS: 'SBI Funds Management' }[s] || s);

  // Derived multiples (nearest half-turn). Base = the set's median forward P/E; bull / bear = its 75th / 25th percentile.
  const MULT = { pe: { base: half(SPE.med), bull: half(SPE.p75), bear: half(SPE.p25) }, ev: { base: half(SEV.med), bull: half(SEV.p75), bear: half(SEV.p25) } };
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  if (process.env.SBIFUNDS_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`${SYM} ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, raw, mult, eps = epsSep28) => { const m = mult ?? half(raw), tp = r5(m * eps); return { name, raw, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const without = x => AMC.filter(s => !x.includes(s));
  const big3 = ['HDFCAMC', 'ICICIAMC', 'NAM-INDIA'];
  const VAR = [
    mk('Set median on Sep-28E EPS instead of FY28E', SPS.med),
    mk('Four AMCs with five-year histories (without ICICI Prudential AMC)', median(col(without(['ICICIAMC']), 'pe'))),
    mk('Set without UTI AMC (39% of its value is cash and investments)', median(col(without(['UTIAMC']), 'pe'))),
    mk('The three largest listed AMCs (HDFC, ICICI Prudential, Nippon)', median(col(big3, 'pe'))),
    mk('Median of our published AMC target multiples', median(col(AMC, 'mult'))),
    mk('SBI Funds\' own forward median since listing (21-Jul to 30-Sep, IPO months kept; against the rule)', HPElist.med),
  ];
  const coreMult = half(SCORE.med);
  const MO = D.street.estimates.find(e => /MOSL/.test(e.broker)), EK = D.street.estimates.find(e => /Emkay/.test(e.broker));
  const moslSep = Math.sqrt(MO.FY28E.eps * MO.FY28E.eps * MO.FY28E.eps / MO.FY27E.eps); // FY28E rolled half a year at its FY28 growth
  const VAR2 = [
    mk('Core P/E: set\'s median forward core P/E on Sep-28E core EPS (MOSL / Jefferies basis)', SCORE.med, coreMult, coreSep28),
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', X.peSep),
    mk('MOSL 42x on our Sep-28E core EPS', null, 42, coreSep28),
    mk('Jefferies 40x on our Sep-28E core EPS', null, 40, coreSep28),
    mk('Emkay 39x on our Sep-28E EPS', null, 39),
  ];
  const aumSep = X.sep(X.aaum) * 100, revPerBp = aumSep / 1e4;
  const yieldCut = 1 * revPerBp * 0.97 * X.t / sh; // 1 bp of Sep-28E AUM, ~3% variable cost, after tax
  const aumCut = 0.10 * X.sep(F.sales) * 0.80 * X.t / sh; // 10% less AUM: revenue -10%, ~80% drop-through
  const VAR3 = [
    mk(`MOSL's earnings (FY28E Rs${MO.FY28E.eps}, rolled to Sep-28E) at our multiple`, null, pem.base, moslSep),
    mk('Fee yield 1 bp lower than our base in FY28-29E (another SEBI cut)', null, pem.base, epsSep28 - yieldCut),
    mk('AUM 10% lower (a ~15% fall in equity markets)', null, pem.base, epsSep28 - aumCut),
    mk('Bear multiple on base earnings', null, pem.bear), mk('Bull multiple on base earnings', null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(A.eps[b], F.eps[2], 3), revCagr = cagr(A.sales[b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { AMC, PR, FW, SPE, SPS, SEV, SCORE, shortName, MULT, pem, evm, coreMult, r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, VAR3,
    yieldCut, aumCut, moslSep, MO, EK, ST, medAll, firm, medFirm, above, epsCagr, revCagr, impliedWacc, ruleText, big3 };
};

if (require.main === module) {
  const X = require('./SBIFUNDS.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100);
  console.log('FW', JSON.stringify(Object.fromEntries(Object.entries(X.FW).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([a, c]) => [a, r(c)]))]))));
  console.log('SPE', JSON.stringify(X.SPE), 'SPS', r(X.SPS.med), 'SEV', JSON.stringify(X.SEV), 'SCORE', r(X.SCORE.med), 'MULT', JSON.stringify(X.MULT), 'core', X.coreMult);
  console.log('own since listing', JSON.stringify(X.HPElist), 'peNow', r(X.peNow), 'peSep', r(X.peSep), 'evNow', r(X.evNow), 'trailing', r(X.trailingPe), 'ttm', r(X.ttmEps), 'PR', X.PR.SBIFUNDS.pe);
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'core', r(X.coreSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | ${v.raw != null ? r(v.raw) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
