// ICICI Lombard context, part 2: the insurer set's P/E move over our window (1-Apr-2021 to 30-Sep-2026), derived multiples (checked
// against assumptions.json unless ICICIGI_NOCHECK=1), rating, sensitivity rows, street. Method note at the top of ICICIGI.ctx.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FROM, STAR0, L12, D, F, V, AS, H, HPE, FM, price, median, half, epsSep28 } = X;
  const BASE = D.peers.base, SENS = D.peers.sens;
  const ALL = ['ICICIGI', ...BASE, ...SENS];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; ALL.forEach(s => { const p = pts(s, FROM); CHECK[s] = { n: p.length, bad: p.filter(([, x]) => !(x > 0)).length, over100: p.filter(([, x]) => x > 100).length, max: Math.max(...p.map(x => x[1] || 0)), first: p.find(([, x]) => x > 0)?.[0] }; });
  // Guard the two judgements recorded in deep.json: SBI Life one print over 100x; Star Health's series from Feb-2023; GIC Re clean.
  if (CHECK.GICRE.bad || CHECK.GICRE.over100 || CHECK.SBILIFE.over100 > 1 || CHECK.STARHEALTH.first !== STAR0) throw new Error('ICICIGI: peer checks changed, revisit the set');
  const drPe = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FROM); MEDPE[s] = medFrom(s, FROM); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FROM);
  const sens = { strict: medOf(D.peers.strict, FROM), two: medOf(['GICRE', 'SBILIFE'], FROM), five: medOf([...BASE, 'HDFCLIFE', 'ICICILIFE'], FROM),
    star: medOf(BASE, STAR0), l12: medOf(BASE, L12), self: peMove('ICICIGI', FROM) };
  const shortName = s => ({ ICICIGI: 'ICICI Lombard', STARHEALTH: 'Star Health', GICRE: 'GIC Re', SBILIFE: 'SBI Life', NIACL: 'New India Assurance', GODIGIT: 'Go Digit', NIVABUPA: 'Niva Bupa', LICI: 'LIC', HDFCLIFE: 'HDFC Life', ICICILIFE: 'ICICI Pru Life' }[s] || s);

  const kpe = 1 + sectorPe / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) } };
  if (process.env.ICICIGI_NOCHECK !== '1' && ['base', 'bull', 'bear'].some(c => MULT.pe[c] !== pem[c])) throw new Error(`ICICIGI pe not derived: ${JSON.stringify(MULT.pe)} vs ${JSON.stringify(pem)}`);

  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28, flag) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp), flag }; };
  const VAR = [
    mk('Strict usable test: GIC Re only', HPE.med, sens.strict),
    mk('GIC Re and SBI Life (Star Health left out)', HPE.med, sens.two),
    mk('Five insurers: the base plus HDFC Life and ICICI Pru Life', HPE.med, sens.five),
    mk('Common window from 3-Feb-2023 (Star Health\'s first P/E), own and peers', H.star.med, sens.star),
    mk('Last 12 months (from 1-Oct-2025), own and peers', H.l12.med, sens.l12, null, epsSep28, true),
    mk('FY27E EPS before the Q1 one-offs (fire losses, motor TP reserve)', H.exOne.med, sectorPe),
    mk('ICICI Lombard\'s own move instead of the set\'s', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp));
  const above = ST.filter(s => s.tp >= V.tp).length;
  const MO = ST.find(s => /Motilal/.test(s.broker)), EM = ST.find(s => /Emkay/.test(s.broker)), HS = ST.find(s => /HSIE/.test(s.broker));
  const moslEps28 = MO.patFY28E / AS.base.shares, moslSep = moslEps28 * Math.sqrt(moslEps28 / (MO.patFY27E / AS.base.shares));
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('MOSL\'s 25x', null, null, 25),
    mk('Emkay\'s implied 29.3x', null, null, 29.3),
    mk('MOSL\'s earnings (FY28E PAT Rs3,448 cr, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];
  return { BASE, SENS, PR, drPe, MEDPE, CHECK, sectorPe, sens, shortName, kpe, peAfter, peBull, peBear, pem, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, multForBuy, multForSell, mk, VAR, VAR2, ST, medAll, above, MO, EM, HS, moslEps28, moslSep, ruleText };
};

if (require.main === module) {
  const X = require('./ICICIGI.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HPE', J(X.HPE), 'H', Object.entries(X.H).map(([k, v]) => `${k}:${J(v)}`).join(' '), 'BYFY', JSON.stringify(X.BYFY.map(y => [y.fy, y.n, r(y.med)])));
  console.log('peNow', r(X.peNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'pb26', r(X.pb26), 'oneOffEps', r(X.oneOffEps));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), 'sens', J(X.sens), 'check', JSON.stringify(X.CHECK));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.above);
  [...X.VAR, ...X.VAR2].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
