// Star Health context, part 2: the set's P/E move over the own window (1-Jul-2022 to 30-Sep-2026), derived multiples (checked
// against assumptions.json unless STARHEALTH_NOCHECK=1, which STARHEALTH.val.js uses while syncing), rating, sensitivity rows, street.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FROM, P24, L12, D, F, V, AS, H, HPE, FM, price, median, half, epsSep28 } = X;
  const BASE = D.peers.base, NONLIFE = D.peers.nonLife, SENS = D.peers.sens;
  const ALL = ['STARHEALTH', ...BASE, ...SENS];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; ALL.forEach(s => { const p = pts(s, FROM); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, over100: p.filter(([, x]) => x > 100).length, max: Math.max(...p.map(x => x[1] || 0)), first: p.find(([, x]) => x > 0)?.[0] }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].over100 || CHECK[s].first > '2022-07-31') throw new Error(`${s} distorted or short over the window: revisit the set`); });
  const drPe = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FROM); MEDPE[s] = medFrom(s, FROM); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FROM);
  const sens = { nonLife: medOf(NONLIFE, FROM), lici: medOf([...BASE, 'LICI'], FROM), five: medOf(BASE, '2021-10-01'), p24: medOf(BASE, P24), l12: medOf(BASE, L12),
    recent: medOf([...BASE, 'NIVABUPA', 'GODIGIT'], L12), self: peMove('STARHEALTH', FROM) };
  const shortName = s => ({ STARHEALTH: 'Star Health', ICICIGI: 'ICICI Lombard', GICRE: 'GIC Re', SBILIFE: 'SBI Life', NIACL: 'New India Assurance', GODIGIT: 'Go Digit', NIVABUPA: 'Niva Bupa', LICI: 'LIC', HDFCLIFE: 'HDFC Life', ICICILIFE: 'ICICI Pru Life' }[s] || s);

  // Derived multiples. P/E: own forward median on normalised Ind AS EPS (every weekly close since 1-Jul-2022) x set move over the same
  // window, nearest half-turn; bull / bear = own 75th / 25th percentile x the same move.
  const kpe = 1 + sectorPe / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) } };
  if (process.env.STARHEALTH_NOCHECK !== '1' && ['base', 'bull', 'bear'].some(c => MULT.pe[c] !== pem[c])) throw new Error(`STARHEALTH pe not derived: ${JSON.stringify(MULT.pe)} vs ${JSON.stringify(pem)}`);

  // Rating, bands and sensitivity rows
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28, flag) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp), flag }; };
  const VAR = [
    mk('Reported Ind AS EPS (mark-to-market left in)', H.rep.med, sectorPe),
    mk('Rule as written: Screener IGAAP EPS history (forwardMedian)', FM.median, sectorPe),
    mk('Post-break window from 1-Apr-2024, set over the same window', H.p24.med, sens.p24, null, epsSep28, true),
    mk('Last 12 months (from 1-Oct-2025), same window', H.l12.med, sens.l12, null, epsSep28, true),
    mk('Non-life names only (ICICI Lombard, GIC Re)', HPE.med, sens.nonLife),
    mk('Set with LIC', HPE.med, sens.lici),
    mk('Set\'s five-year move (from Oct-2021)', HPE.med, sens.five),
    mk('Star Health\'s own move instead of the set\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp));
  const post = ST.filter(s => s.postQ1), medPost = median(post.map(s => s.tp));
  const above = ST.filter(s => s.tp >= V.tp).length;
  const MO = ST.find(s => /Motilal/.test(s.broker)), EM = ST.find(s => /Emkay/.test(s.broker));
  const moslEps = MO.patFY28E / F.shares, moslSep = moslEps * Math.sqrt(moslEps / (MO.patFY27E / F.shares));
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL\'s 25x', null, null, 25),
    mk('Emkay\'s implied 22.4x', null, null, 22.4),
    mk('MOSL\'s earnings (FY28E PAT Rs1,814 cr, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  return { BASE, NONLIFE, SENS, PR, drPe, MEDPE, CHECK, sectorPe, sens, shortName, kpe, peAfter, peBull, peBear, pem, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, multForBuy, multForSell, mk, VAR, VAR2, ST, medAll, post, medPost, above, MO, EM, moslEps, moslSep, ruleText };
};

if (require.main === module) {
  const X = require('./STARHEALTH.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('H', Object.entries(X.H).map(([k, v]) => `${k}:${J(v)}`).join(' '), 'FM', r(X.FM.median), X.FM.troughYears, 'BYFY', JSON.stringify(X.BYFY.map(y => [y.fy, y.n, r(y.med)])));
  console.log('epsNorm27', r(X.epsNorm27), 'peNow', r(X.peNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'pbNow', r(X.pbNow), 'pbSep', r(X.pbSep));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), 'sens', J(X.sens), 'check', JSON.stringify(X.CHECK));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medPost, X.above);
  [...X.VAR, ...X.VAR2].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
