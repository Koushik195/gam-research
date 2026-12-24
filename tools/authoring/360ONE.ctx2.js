// 360 ONE WAM context, part 2: peers and sector moves (five-year, from 30-Sep-2021), derived multiples (checked against
// assumptions.json unless SYM360_NOCHECK=1, which 360ONE.val.js uses while syncing), rating, sensitivity rows, street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, W23, W24, L12, D, F, V, AS, HPE, HPE23, HPE24, HPE12, HPRE, HPB, price, sh, median, half, tenth, epsSep28, bvSep28, sep, wShares, wCash } = X;
  const BASE = D.peers.base, AMC = D.peers.amc.filter(s => s !== 'HDFCAMC'), CM = D.peers.capMkt;
  const EXTRA = ['ANGELONE', 'MOTILALOFS', 'CHOICEIN', '5PAISA', 'GROWW'];
  const ALL = ['360ONE', ...BASE, ...EXTRA, ...AMC, ...CM];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; [...BASE, ...EXTRA].forEach(s => { const p = pts(s, FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); MEDPE[s] = medFrom(s, FIVE); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FIVE);
  const sens = {
    w23: medOf(BASE, W23), w24: medOf(BASE, W24), l12: medOf(BASE, L12), wealth: medOf(['NUVAMA', 'ANANDRATHI'], FIVE),
    angel: medOf([...BASE, 'ANGELONE'], FIVE), mosl: medOf([...BASE, 'MOTILALOFS'], FIVE), cm: medOf(CM, FIVE), amc: medOf(AMC, FIVE), self: drPe['360ONE'],
  };
  const shortName = s => ({ '360ONE': '360 ONE WAM', NUVAMA: 'Nuvama Wealth', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital Services', ANGELONE: 'Angel One', MOTILALOFS: 'Motilal Oswal Fin.', CHOICEIN: 'Choice International', '5PAISA': '5paisa Capital', GROWW: 'Groww', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples. P/E: own forward median x set move, nearest half-turn; bull / bear = own 75th / 25th percentile x same move.
  // P/B (cross-check only): own forward P/B median, every weekly close, no sector move (Screener's P/B series is rounded to 0.1x
  // and brokers do not use P/B for this stock), to the nearest 0.1x; bull / bear = 75th / 25th percentiles.
  const kpe = 1 + sectorPe / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, pbm = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, pb: { base: tenth(HPB.med), bull: tenth(HPB.p75), bear: tenth(HPB.p25) } };
  if (process.env.SYM360_NOCHECK !== '1') for (const k of ['pe', 'pb']) { const m = k === 'pe' ? pem : pbm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`360ONE ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and sensitivity rows
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Apr-2023, set over the same window', HPE23.med, sens.w23),
    mk('Since 1-Apr-2024 (after the re-rating), same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Wealth managers only (Nuvama, Anand Rathi)', HPE.med, sens.wealth),
    mk('Set with Angel One', HPE.med, sens.angel),
    mk('Set with Motilal Oswal (reported EPS)', HPE.med, sens.mosl),
    mk('AMC set (Nippon, UTI, ABSL AMC)', HPE.med, sens.amc),
    mk('Capital-market set (CDSL, CAMS, KFin)', HPE.med, sens.cm),
    mk('360 ONE\'s own move instead of the set\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const MO = D.street.estimates[0];
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps);
  const dilTp = r5((V.tp * sh + wCash) / (sh + wShares));
  const VAR2 = [
    mk('FY25 EPS before the Rs88 cr exceptional charge (own median)', HPRE.med, sectorPe),
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('JM Financial 29x', null, null, 29), mk('MOSL blended / \'UBS\' 32x', null, null, 32),
    mk('MOSL\'s earnings (FY28E Rs40.8, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  const dil = { name: 'All warrants converted (UBS Rs1,030, Murarka Rs1,175): +2.38 cr shares, +Rs1,878 cr cash', mult: pem.base, tp: dilTp, up: (dilTp / price - 1) * 100, rating: rateOf(dilTp) };

  // Street on 30-Sep-2026: latest dated note per broker
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);

  return { BASE, AMC, CM, EXTRA, PR, drPe, MEDPE, CHECK, sectorPe, sens, shortName, kpe, peAfter, peBull, peBear, pem, pbm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, dil, moslSep, MO, ST, medAll, firm, medFirm, above, epsCagr, revCagr, ruleText };
};

if (require.main === module) {
  const X = require('./360ONE.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), '23', J(X.HPE23), '24', J(X.HPE24), '12', J(X.HPE12), 'pre24', J(X.HPEpre), 'preExc', J(X.HPRE), 'PB', J(X.HPB));
  console.log('now pe', r(X.peNow), 'pb', r(X.pbNow), 'peSep', r(X.peSep), 'pbSep', r(X.pbSep), 'trailing', r(X.trailingPe), 'ttmEps', r(X.ttmEps));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), 'check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'bv', r(X.bvSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2, X.dil].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
