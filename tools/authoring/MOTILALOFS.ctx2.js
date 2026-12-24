// MOFSL context, part 2: broking-and-wealth peers and sector moves (five-year, from 30-Sep-2021; from listing for NUVAMA and
// ANANDRATHI), derived multiples (checked against assumptions.json unless MOFSL_NOCHECK=1, which MOTILALOFS.val.js uses while
// syncing), the sum of the parts, rating, sensitivity rows, street helpers. Set and exclusions: top of MOTILALOFS.ctx.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, W24, L12, D, F, V, AS, HPE, HPE24, HPE12, HPEpre, HPE5, HRE, price, sh, median, half, tenth, epsSep28, opSep, opSepBull, opSepBear, hfcBookSep, trBookTarget, TR, HFC_PB, BU, sep, Q1 } = X;
  const BASE = ['NUVAMA', '360ONE', 'ANANDRATHI', 'IIFLCAPS'], WEALTH = ['NUVAMA', '360ONE', 'ANANDRATHI'], BROK = ['IIFLCAPS', '5PAISA'];
  const CAPM = ['CDSL', 'CAMS', 'KFINTECH'], AMC = ['NAM-INDIA', 'UTIAMC', 'ABSLAMC'];
  const ALL = [...new Set(['MOTILALOFS', ...BASE, 'ANGELONE', ...BROK, 'CHOICEIN', 'GROWW', ...CAPM, ...AMC])];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, from) => (CH[s]?.pe?.['Price to Earning'] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, from) => { const v = pts(s, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s]?.pe > 0 && medFrom(s, from) ? (PR[s].pe / medFrom(s, from) - 1) * 100 : null);
  const CHECK = {}; [...BASE, 'ANGELONE', 'MOTILALOFS', 'CHOICEIN', '5PAISA', 'GROWW'].forEach(s => { const p = pts(s, FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0], now: PR[s].pe }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); MEDPE[s] = medFrom(s, FIVE); });
  const medOf = (set, from) => median(set.map(s => peMove(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, FIVE);
  const sens = { w24: medOf(BASE, W24), l12: medOf(BASE, L12), wealth: medOf(WEALTH, FIVE), brok: medOf(BROK, FIVE), angel: medOf([...BASE, 'ANGELONE'], FIVE),
    capm: medOf(CAPM, FIVE), amc: medOf(AMC, FIVE), self: drPe.MOTILALOFS };
  const NAME = { MOTILALOFS: 'Motilal Oswal', ANGELONE: 'Angel One', NUVAMA: 'Nuvama', '360ONE': '360 ONE WAM', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital', '5PAISA': '5paisa', CHOICEIN: 'Choice Intl', GROWW: 'Groww', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin', 'NAM-INDIA': 'Nippon AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'ABSL AMC' };
  const shortName = s => NAME[s] || s;

  // Derived multiples. Operating P/E = own forward ex-treasury median since Apr-2021 x five-year set move, nearest half-turn; bull /
  // bear = own 75th / 25th percentile x the same move. Reported-EPS P/E (cross-check) = house forwardMedian x the same move.
  const kpe = 1 + sectorPe / 100;
  const opAfter = HPE.med * kpe, opBull = HPE.p75 * kpe, opBear = HPE.p25 * kpe;
  const MULT = { op: { base: half(opAfter), bull: half(opBull), bear: half(opBear) }, pe: { base: half(HRE.med * kpe), bull: half(HRE.p75 * kpe), bear: half(HRE.p25 * kpe) } };
  const hfcVal = HFC_PB * hfcBookSep, trVal = trBookTarget;
  const SOTP = { parts: [
    { name: 'Operating businesses ex-housing finance: P/E on Sep-28E operating PAT', adj: { base: Math.round(MULT.op.base * opSep), bull: Math.round(MULT.op.bull * opSepBull), bear: Math.round(MULT.op.bear * opSepBear) },
      metricLabel: `Sep-28E operating PAT ex-HFC Rs${Math.round(opSep).toLocaleString('en-IN')} cr x ${MULT.op.base}x (bull Rs${Math.round(opSepBull).toLocaleString('en-IN')} cr x ${MULT.op.bull}x; bear Rs${Math.round(opSepBear).toLocaleString('en-IN')} cr x ${MULT.op.bear}x)` },
    { name: 'Motilal Oswal Home Finance: P/B on Sep-28E book', adj: { base: Math.round(hfcVal), bull: Math.round(hfcVal), bear: Math.round(hfcVal) }, metricLabel: `Sep-28E book Rs${Math.round(hfcBookSep).toLocaleString('en-IN')} cr x ${HFC_PB}x` },
    { name: 'Treasury investments at book (30-Sep-2027E)', adj: { base: Math.round(trVal), bull: Math.round(trVal), bear: Math.round(trVal * 0.85) }, metricLabel: `Jun-26 book Rs${TR.bookJun26.toLocaleString('en-IN')} cr grown at ${TR.postTaxReturnPct}% to Sep-27 = Rs${Math.round(trVal).toLocaleString('en-IN')} cr x 1.0 (bear: 15% lower)` },
  ] };
  const pm = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, parts = AS.valuation.parts;
  if (process.env.MOFSL_NOCHECK !== '1') {
    if (['base', 'bull', 'bear'].some(c => MULT.pe[c] !== pm[c])) throw new Error(`MOFSL pe not derived: ${JSON.stringify(MULT.pe)} vs ${JSON.stringify(pm)}`);
    parts.forEach((p, i) => { if (JSON.stringify(p.adj) !== JSON.stringify(SOTP.parts[i].adj)) throw new Error(`MOFSL SOTP part ${i} not synced (run MOTILALOFS.val.js)`); });
  }

  // Rating, bands and sensitivity rows. A row = operating multiple x operating PAT + HFC + treasury, optionally less a holdco discount.
  const r10 = v => Math.round(v / 10) * 10;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
  const fixedVal = hfcVal + trVal;
  const multFor = tp => (tp * sh - fixedVal) / opSep, multForBuy = multFor(price * 1.15), multForSell = multFor(price * 0.95);
  const mk = (name, own, move, mult, o = {}) => { const m = mult ?? half(own * (1 + move / 100)), eq = (m * (o.op ?? opSep) + (o.hfc ?? hfcVal) + (o.tr ?? trVal)) * (1 - (o.hold || 0)), tp = r10(eq / sh); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Apr-2024 (after the re-rating), peers over the same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Wealth managers only (Nuvama, 360 ONE, Anand Rathi)', HPE.med, sens.wealth),
    mk('Brokers only (IIFL Capital, 5paisa)', HPE.med, sens.brok),
    mk('Set with Angel One', HPE.med, sens.angel),
    mk('AMC set (Nippon, UTI, ABSL AMC)', HPE.med, sens.amc),
    mk('Capital-market set (CDSL, CAMS, KFin)', HPE.med, sens.capm),
    mk('MOFSL\'s own move (reported P/E, distorted by MTM)', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
    mk('Every 5th weekly point (house forwardMedian sampling)', HPE5.med, sectorPe),
  ];
  // Street-style segment multiples on OUR Sep-28E segment PAT (interco in Wealth Management). Asset & PWM split 73:27 (Q1FY27: asset
  // management Rs245 cr of Rs335 cr).
  const seg = k => sep(AS.build.segPat[k]), ap = seg('apwm'), wm = seg('wm') + seg('interco'), cmv = seg('cm');
  const segVal = (mAp, mWm, mCm) => mAp * ap + mWm * wm + mCm * cmv;
  const blendUbsAp = 0.73 * 28 + 0.27 * 25;
  const street = (name, opv, o = {}) => { const eq = (opv + hfcVal + (o.tr ?? trVal)) * (1 - (o.hold || 0)), tp = r10(eq / sh); return { name, mult: opv / opSep, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR2 = [
    street('ICICI Securities\' multiples (25x / 15x / 15x), no holdco discount', segVal(25, 15, 15)),
    street('ICICI Securities\' multiples less its 20% holdco discount (Jul-2026)', segVal(25, 15, 15), { hold: 0.2 }),
    street('UBS multiples (AMC ~28x, PWM 25x, wealth 18x, capital markets 14x)', segVal(blendUbsAp, 18, 14)),
    mk('Our base less a 20% holdco discount', null, null, MULT.op.base, { hold: 0.2 }),
    mk('Treasury at its allocated net worth (Rs3,239 cr, Jun-26) instead of book', null, null, MULT.op.base, { tr: Q1.treasuryNw }),
    mk('Treasury at the Jun-26 book (no roll-forward)', null, null, MULT.op.base, { tr: TR.bookJun26 }),
    mk('Housing finance at 0.6x (justified P/B at ~8-10% ROE)', null, null, MULT.op.base, { hfc: 0.6 * hfcBookSep }),
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSepNow)),
    mk('Bear multiple on base earnings', null, null, MULT.op.bear), mk('Bull multiple on base earnings', null, null, MULT.op.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months; low = secondary source only
  const ST = (D.street?.brokers || []).filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = ST.length ? median(ST.map(s => s.tp)) : null;
  const firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length, minSt = ST.length ? Math.min(...ST.map(s => s.tp)) : null, maxSt = ST.length ? Math.max(...ST.map(s => s.tp)) : null;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const opCagr = cagr(2360, BU.opPat[2], 3), epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3);

  return { BASE, WEALTH, BROK, CAPM, AMC, PR, drPe, MEDPE, CHECK, sectorPe, sens, shortName, kpe, opAfter, opBull, opBear, MULT, SOTP, hfcVal, trVal, fixedVal,
    r10, rating, rateOf, buyBelow, sellAbove, multFor, multForBuy, multForSell, mk, VAR, VAR2, seg, ap, wm, cmv, blendUbsAp, ST, medAll, firm, medFirm, above, minSt, maxSt, opCagr, epsCagr, ruleText };
};

if (require.main === module) {
  const X = require('./MOTILALOFS.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HPE', J(X.HPE), '24', J(X.HPE24), '12', J(X.HPE12), 'pre24', J(X.HPEpre), 'every5', J(X.HPE5), 'reported FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, J(X.HRE));
  console.log('now ex-pe', r(X.peNow), 'peSepNow', r(X.peSepNow), 'trailing', r(X.trailingPe), 'ttmEps', r(X.ttmEps), 'opSep', r(X.opSep), 'hfcBookSep', r(X.hfcBookSep), 'trBook', r(X.trBookTarget));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), 'check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.opAfter), r(X.opBull), r(X.opBear), 'SOTP', JSON.stringify(X.SOTP.parts.map(p => p.adj)));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'core', r(X.coreEpsSep28), 'methods', X.V.blend?.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull?.tp, X.SC.bear?.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${r(v.mult)}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
