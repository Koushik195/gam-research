// Nuvama Wealth context, part 2: peers and the set's move since 1-Apr-2024 (same window as the own median), derived multiples
// (checked against assumptions.json unless NUVAMA_NOCHECK=1, which NUVAMA.val.js uses while syncing), rating, sensitivity rows,
// street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, LIST, FROM, FIVE, L12, D, F, V, AS, HPE, HPEL, HPE12, HPB, price, median, half, tenth, epsSep28 } = X;
  const BASE = D.peers.base, AMC = D.peers.amc, CM = D.peers.capMkt;
  const EXTRA = ['MOTILALOFS'];
  const ALL = ['NUVAMA', ...BASE, ...EXTRA, ...AMC, ...CM];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; [...BASE, ...EXTRA].forEach(s => { const p = pts(s, FROM); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FROM); MEDPE[s] = medFrom(s, FROM); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FROM);
  const sens = {
    list: medOf(BASE, LIST), five: medOf(BASE, FIVE), l12: medOf(BASE, L12), wealth: medOf(['360ONE', 'ANANDRATHI'], FROM),
    noAngel: medOf(BASE.filter(s => s !== 'ANGELONE'), FROM), mosl: medOf([...BASE, 'MOTILALOFS'], FROM), cm: medOf(CM, FROM), amc: medOf(AMC, FROM), self: drPe.NUVAMA,
  };
  const shortName = s => ({ '360ONE': '360 ONE WAM', NUVAMA: 'Nuvama Wealth', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital Services', ANGELONE: 'Angel One', MOTILALOFS: 'Motilal Oswal Fin.', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples. P/E: own forward median (every weekly close since 1-Apr-2024) x set move over the same window, nearest
  // half-turn; bull / bear = own 75th / 25th percentile x same move. P/B (cross-check only): own forward P/B median, no sector move,
  // nearest 0.1x; bull / bear = 75th / 25th percentiles.
  const kpe = 1 + sectorPe / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, pbm = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, pb: { base: tenth(HPB.med), bull: tenth(HPB.p75), bear: tenth(HPB.p25) } };
  if (process.env.NUVAMA_NOCHECK !== '1') for (const k of ['pe', 'pb']) { const m = k === 'pe' ? pem : pbm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`NUVAMA ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and sensitivity rows
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since listing (29-Sep-2023), set over the same window', HPEL.med, sens.list),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Own median since 1-Apr-2024, set\'s five-year move', HPE.med, sens.five),
    mk('Wealth managers only (360 ONE, Anand Rathi)', HPE.med, sens.wealth),
    mk('Set without Angel One', HPE.med, sens.noAngel),
    mk('Set with Motilal Oswal (reported EPS)', HPE.med, sens.mosl),
    mk('AMC set (Nippon, UTI, ABSL AMC)', HPE.med, sens.amc),
    mk('Capital-market set (CDSL, CAMS, KFin)', HPE.med, sens.cm),
    mk('Nuvama\'s own move instead of the set\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const MO = D.street.estimates[0];
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps);
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL\'s implied 23x', null, null, 23),
    mk('MOSL\'s earnings (FY28E Rs90, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per third-party broker (Nuvama's own desk excluded)
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);

  return { BASE, AMC, CM, EXTRA, PR, drPe, MEDPE, CHECK, sectorPe, sens, shortName, kpe, peAfter, peBull, peBear, pem, pbm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, multForBuy, multForSell, mk, VAR, VAR2, moslSep, MO, ST, medAll, firm, medFirm, above, epsCagr, revCagr, ruleText };
};

if (require.main === module) {
  const X = require('./NUVAMA.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', r(X.FM.median), X.FM.series.length, X.FM.troughYears, 'HPE', J(X.HPE), 'list', J(X.HPEL), '12', J(X.HPE12), 'PB', J(X.HPB));
  console.log('now pe', r(X.peNow), 'pb', r(X.pbNow), 'peSep', r(X.peSep), 'pbSep', r(X.pbSep), 'trailing', r(X.trailingPe), 'ttmEps', r(X.ttmEps));
  console.log('drPe', J(X.drPe), 'MEDPE', J(X.MEDPE), 'sectorPe', r(X.sectorPe), 'check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'bv', r(X.bvSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
