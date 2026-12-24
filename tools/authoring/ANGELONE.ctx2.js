// ANGELONE context, part 2: broking-and-wealth peers and sector moves (five-year, from 30-Sep-2021; from listing for NUVAMA and
// ANANDRATHI), derived multiples (checked against assumptions.json unless ANGELONE_NOCHECK=1, which ANGELONE.val.js uses while
// syncing), rating, sensitivity rows, street helpers. Set and exclusions: top of ANGELONE.ctx.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, BRK, L12, D, F, V, AS, HPE, HPB, HPEbrk, HPE12, FM, price, median, half, tenth, epsSep28, bvSep28, sep } = X;
  const BASE = ['NUVAMA', '360ONE', 'ANANDRATHI', 'IIFLCAPS'], MOF = [...BASE, 'MOTILALOFS'], WEALTH = ['NUVAMA', '360ONE', 'ANANDRATHI'], BROK = ['IIFLCAPS', '5PAISA'];
  const CAPM = ['CDSL', 'CAMS', 'KFINTECH'], AMCW = ['CDSL', 'CAMS', 'KFINTECH', 'NAM-INDIA', 'UTIAMC', 'ABSLAMC'], OUT = ['MOTILALOFS', 'CHOICEIN', '5PAISA', 'GROWW'];
  const ALL = [...new Set(['ANGELONE', ...MOF, ...BROK, ...CAPM, ...AMCW, 'CHOICEIN', 'GROWW'])];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  // P/B (cross-check only): Screener's weekly P/B series, latest point on or before 30-Sep vs its median (rounded to 0.1x by Screener)
  const pbMove = (s, from) => { const p = pts(s, 'pb', 'Price to book value', from), last = p.at(-1)?.[1]; return last > 0 ? (last / medFrom(s, 'pb', 'Price to book value', from) - 1) * 100 : null; };
  const CHECK = {}; [...MOF, ...BROK, 'CHOICEIN', 'GROWW'].forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0], now: PR[s].pe }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  if (!(CHECK.CHOICEIN.max > 100)) throw new Error('CHOICEIN no longer above 100x: revisit the exclusion');
  const drPe = {}, drPb = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drPb[s] = pbMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, peMove, FIVE), sectorPb = medOf(BASE, pbMove, FIVE);
  const sens = { brk: medOf(BASE, peMove, BRK), l12: medOf(BASE, peMove, L12), mof: medOf(MOF, peMove, FIVE), wealth: medOf(WEALTH, peMove, FIVE), brok: medOf(BROK, peMove, FIVE),
    capm: medOf(CAPM, peMove, FIVE), amcw: medOf(AMCW, peMove, FIVE), self: drPe.ANGELONE };
  const NAME = { ANGELONE: 'Angel One', NUVAMA: 'Nuvama', '360ONE': '360 ONE WAM', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital', MOTILALOFS: 'Motilal Oswal', '5PAISA': '5paisa', CHOICEIN: 'Choice Intl', GROWW: 'Groww', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin', 'NAM-INDIA': 'Nippon AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'ABSL AMC' };
  const shortName = s => NAME[s] || s;

  // Derived multiples. Base = own forward median since Apr-2021 x five-year peer move (nearest half-turn; P/B nearest 0.1x).
  // Bull / bear = own 75th / 25th percentile x the same move (NEWGEN / KEC / MCX practice).
  const kpe = 1 + sectorPe / 100, kpb = 1 + sectorPb / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe, pbAfter = HPB.med * kpb, pbBull = HPB.p75 * kpb, pbBear = HPB.p25 * kpb;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, pbm = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, pb: { base: tenth(pbAfter), bull: tenth(pbBull), bear: tenth(pbBear) } };
  if (process.env.ANGELONE_NOCHECK !== '1') for (const k of ['pe', 'pb']) { const m = k === 'pe' ? pem : pbm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`ANGELONE ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Dec-2024 (after SEBI\'s F&O rules), peers over the same window', HPEbrk.med, sens.brk),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('With Motilal Oswal in the set (reported EPS swings with treasury gains)', HPE.med, sens.mof),
    mk('Wealth managers only (Nuvama, 360 ONE, Anand Rathi)', HPE.med, sens.wealth),
    mk('Brokers only (IIFL Capital, 5paisa)', HPE.med, sens.brok),
    mk('Capital-market set (CDSL, CAMS, KFin; as MCX)', HPE.med, sens.capm),
    mk('AMC-widened set (CDSL, CAMS, KFin, Nippon, UTI, ABSL AMC)', HPE.med, sens.amcw),
    mk('Angel One\'s own move instead of the peers\'', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const UW = VAR.slice(0, 2);
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('JM Financial 20x', null, null, 20), mk('MOSL 24x', null, null, 24),
  ];
  // Earnings cases at our base multiple: MOSL's FY28E EPS rolled to Sep-28E; orders back at Q1FY27's 6.8 mn a day
  const MO = D.street.estimates.find(e => e.broker === 'MOSL');
  const moslSep = MO.FY28E.eps * Math.sqrt(MO.FY28E.eps / MO.FY27E.eps);
  const q1Uplift = (6.77 / 5.8 - 1) * sep(AS.revenueBuild.broking) * (1 - AS.costBuild.feesPct / 100) * (1 - AS.taxRate[1] / 100) / X.sh; // broking at Q1's order rate, less AP fees, after tax
  const fnoCut = 0.2 * 0.75 * sep(AS.revenueBuild.broking) * (1 - AS.costBuild.feesPct / 100) * (1 - AS.taxRate[1] / 100) / X.sh; // F&O ~75% of broking, 20% lower
  const VAR3 = [
    mk('MOSL\'s earnings (FY28E Rs17.6, rolled to Sep-28E) at our multiple', null, null, pem.base, moslSep),
    mk('Orders back at Q1FY27\'s 6.8 mn a day (vs our ~5.8 mn) at our multiple', null, null, pem.base, epsSep28 + q1Uplift),
    mk('F&O broking 20% below our base (new SEBI action) at our multiple', null, null, pem.base, epsSep28 - fnoCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months; low = secondary source only
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length, minSt = Math.min(...ST.map(s => s.tp)), maxSt = Math.max(...ST.map(s => s.tp));
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);

  return { BASE, MOF, WEALTH, BROK, CAPM, AMCW, OUT, PR, drPe, drPb, MEDPE, CHECK, sectorPe, sectorPb, sens, shortName, kpe, kpb, peAfter, peBull, peBear, pbAfter, pbBull, pbBear, pem, pbm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, UW, VAR2, VAR3, moslSep, q1Uplift, fnoCut, MO, ST, medAll, firm, medFirm, above, minSt, maxSt, epsCagr, revCagr, ruleText };
};

if (require.main === module) {
  const X = require('./ANGELONE.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'HPB', J(X.HPB), 'weekly', J(X.HPEw), 'brk', J(X.HPEbrk), '12', J(X.HPE12), 'pre', J(X.HPEpre));
  console.log('now pe', r(X.peNow), 'pb', r(X.pbNow), 'peSep', r(X.peSep), 'pbSep', r(X.pbSep), 'trailing', r(X.trailingPe), 'ttm', r(X.ttmEps));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drPb', J(X.drPb), 'sectorPb', r(X.sectorPb));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.pbAfter), r(X.pbBull), r(X.pbBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'street', X.medAll, X.medFirm, X.above, X.minSt);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
