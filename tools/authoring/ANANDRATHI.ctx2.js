// Anand Rathi Wealth context, part 2: peers and sector moves over the own window (from 14-Jun-2022), derived multiples (checked
// against assumptions.json unless ARW_NOCHECK=1, which ANANDRATHI.val.js uses while syncing), rating, sensitivity rows, street helpers.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, LIST, FROM, FIVE, W23, W24, L12, D, F, V, AS, HPE, HPEl, HPE23, HPE24, HPE12, HPB, FMlist, price, sh, median, half, tenth, epsSep28, epsPreSep28, esopShares } = X;
  const BASE = D.peers.base, AMC = D.peers.amc.filter(s => s !== 'HDFCAMC'), CM = D.peers.capMkt;
  const EXTRA = ['MOTILALOFS', 'CHOICEIN', '5PAISA', 'GROWW'];
  const ALL = ['ANANDRATHI', ...BASE, ...EXTRA, ...AMC, ...CM];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; [...BASE, ...EXTRA].forEach(s => { const p = pts(s, FROM); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, MEDPE = {}, dr5 = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FROM); MEDPE[s] = medFrom(s, FROM); dr5[s] = peMove(s, FIVE); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FROM);
  const sens = {
    list: medOf(BASE, LIST), five: medOf(BASE, FIVE), w23: medOf(BASE, W23), w24: medOf(BASE, W24), l12: medOf(BASE, L12),
    wealth: medOf(['NUVAMA', '360ONE'], FROM), noAngel: medOf(BASE.filter(s => s !== 'ANGELONE'), FROM), mosl: medOf([...BASE, 'MOTILALOFS'], FROM),
    cm: medOf(CM, FROM), amc: medOf(AMC, FROM), self: drPe.ANANDRATHI,
  };
  const shortName = s => ({ ANANDRATHI: 'Anand Rathi Wealth', '360ONE': '360 ONE WAM', NUVAMA: 'Nuvama Wealth', IIFLCAPS: 'IIFL Capital Services', ANGELONE: 'Angel One', MOTILALOFS: 'Motilal Oswal Fin.', CHOICEIN: 'Choice International', '5PAISA': '5paisa Capital', GROWW: 'Groww', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples. P/E: own forward median x same-window set move, nearest half-turn; bull / bear = own 75th / 25th percentile x
  // same move. P/B (cross-check only): own forward P/B median over the same window, every weekly close, no sector move (no broker uses
  // P/B and Screener's P/B series is rounded), nearest 0.5x given the level (~20x); bull / bear = 75th / 25th percentiles.
  const kpe = 1 + sectorPe / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, pbm = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, pb: { base: half(HPB.med), bull: half(HPB.p75), bear: half(HPB.p25) } };
  if (process.env.ARW_NOCHECK !== '1') for (const k of ['pe', 'pb']) { const m = k === 'pe' ? pem : pbm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`ANANDRATHI ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and sensitivity rows
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('From listing (incl. the post-IPO months), same window', FMlist.median, sens.list),
    mk('Five-year set move (from 30-Sep-2021, as ANGELONE / 360ONE)', HPE.med, sens.five),
    mk('Since 1-Apr-2023, set over the same window', HPE23.med, sens.w23),
    mk('Since 1-Apr-2024 (after the re-rating), same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Wealth managers only (Nuvama, 360 ONE)', HPE.med, sens.wealth),
    mk('Set without Angel One (as 360 ONE used it)', HPE.med, sens.noAngel),
    mk('Set with Motilal Oswal (reported EPS)', HPE.med, sens.mosl),
    mk('AMC set (Nippon, UTI, ABSL AMC)', HPE.med, sens.amc),
    mk('Capital-market set (CDSL, CAMS, KFin)', HPE.med, sens.cm),
    mk('Anand Rathi\'s own move instead of the set\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const MO = D.street.estimates[0];
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps);
  const dilTp = r5(V.tp * sh / (sh + esopShares));
  const VAR2 = [
    mk('Company basis: EPS before the ESOP charge, our multiple', null, null, pem.base, epsPreSep28),
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL 50x', null, null, 50),
    mk('MOSL\'s earnings (FY28E ₹33.4, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  const dil = { name: `All ESOP 2025 options exercised (+${(esopShares * 100).toFixed(1)} lakh shares at ₹5)`, mult: pem.base, tp: dilTp, up: (dilTp / price - 1) * 100, rating: rateOf(dilTp) };

  // Street on 30-Sep-2026: latest dated note per broker (stale ones flagged)
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3), patPreCagr = cagr(X.FY26.patAdj, X.patPreEsop[2], 3);

  return { BASE, AMC, CM, EXTRA, PR, drPe, MEDPE, dr5, CHECK, sectorPe, sens, shortName, kpe, peAfter, peBull, peBear, pem, pbm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, dil, moslSep, MO, ST, medAll, firm, medFirm, above, epsCagr, revCagr, patPreCagr, ruleText };
};

if (require.main === module) {
  const X = require('./ANANDRATHI.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, X.FM.series.length, 'FMlist', X.FMlist.median, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), 'list', J(X.HPEl), '23', J(X.HPE23), '24', J(X.HPE24), '12', J(X.HPE12), 'pre24', J(X.HPEpre), 'PB', J(X.HPB));
  console.log('now pe', r(X.peNow), 'pb', r(X.pbNow), 'peSep', r(X.peSep), 'pbSep', r(X.pbSep), 'trailing', r(X.trailingPe), 'ttmEps', r(X.ttmEps));
  console.log('drPe', J(X.drPe), 'MED', J(X.MEDPE), 'dr5', J(X.dr5), 'sectorPe', r(X.sectorPe), 'check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'pre', r(X.epsPreSep28), 'bv', r(X.bvSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2, X.dil].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
