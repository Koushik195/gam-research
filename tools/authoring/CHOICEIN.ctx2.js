// CHOICEIN context, part 2: broking-and-wealth peers and sector moves (five-year from 30-Sep-2021, from listing for NUVAMA and
// ANANDRATHI; same-window moves for the post-break windows), derived multiples (checked against assumptions.json unless
// CHOICEIN_NOCHECK=1, which CHOICEIN.val.js uses while syncing), rating, sensitivity rows, the NH-price sum-of-the-parts cross-check.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, ASOF, FIVE, B24, B25, L12, D, F, V, AS, HPE, HPB, HPE24, HPE25, HPE12, price, median, half, tenth, epsSep28, sep, NH, FY26, MB, sh, mcap } = X;
  const BASE = D.peers.base, MOF = [...BASE, 'MOTILALOFS'], WEALTH = ['NUVAMA', '360ONE', 'ANANDRATHI'], BROK = ['ANGELONE', 'IIFLCAPS'];
  const CAPM = D.peers.capMkt, AMCW = [...CAPM, ...D.peers.amc], OUT = ['MOTILALOFS', '5PAISA', 'GROWW'];
  const ALL = [...new Set(['CHOICEIN', ...MOF, ...OUT, ...CAPM, ...AMCW])];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  const pts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const medFrom = (s, chart, key, from) => { const v = pts(s, chart, key, from).filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  // Choice's own trailing P/E: the peer tool mixes share bases for Choice (see ctx.js), so use Screener's last P/E point to 30-Sep
  const peNowOf = s => (s === 'CHOICEIN' ? pts(s, 'pe', 'Price to Earning', FIVE).at(-1)[1] : PR[s].pe);
  const peMove = (s, from) => (peNowOf(s) > 0 ? (peNowOf(s) / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const pbMove = (s, from) => { const p = pts(s, 'pb', 'Price to book value', from), last = p.at(-1)?.[1]; return last > 0 ? (last / medFrom(s, 'pb', 'Price to book value', from) - 1) * 100 : null; };
  const CHECK = {}; [...MOF, '5PAISA', 'CHOICEIN'].forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0], now: peNowOf(s) }; });
  BASE.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, drPb = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drPb[s] = pbMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(BASE, peMove, FIVE), sectorPb = medOf(BASE, pbMove, FIVE);
  const sens = { b24: medOf(BASE, peMove, B24), b25: medOf(BASE, peMove, B25), l12: medOf(BASE, peMove, L12), mof: medOf(MOF, peMove, FIVE), wealth: medOf(WEALTH, peMove, FIVE), brok: medOf(BROK, peMove, FIVE),
    capm: medOf(CAPM, peMove, FIVE), amcw: medOf(AMCW, peMove, FIVE), self: drPe.CHOICEIN };
  const NAME = { CHOICEIN: 'Choice Intl', ANGELONE: 'Angel One', NUVAMA: 'Nuvama', '360ONE': '360 ONE WAM', ANANDRATHI: 'Anand Rathi Wealth', IIFLCAPS: 'IIFL Capital', MOTILALOFS: 'Motilal Oswal', '5PAISA': '5paisa', GROWW: 'Groww', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin', 'NAM-INDIA': 'Nippon AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'ABSL AMC' };
  const shortName = s => NAME[s] || s;

  // Derived multiples: own forward median since Apr-2021 x five-year set move (nearest half-turn; P/B nearest 0.1x).
  // Bull / bear = own 75th / 25th percentile x the same move (ANGELONE / NEWGEN practice).
  const kpe = 1 + sectorPe / 100, kpb = 1 + sectorPb / 100;
  const peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe, pbAfter = HPB.med * kpb, pbBull = HPB.p75 * kpb, pbBear = HPB.p25 * kpb;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, pbm = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, pb: { base: tenth(pbAfter), bull: tenth(pbBull), bear: tenth(pbBear) } };
  if (process.env.CHOICEIN_NOCHECK !== '1') for (const k of ['pe', 'pb']) { const m = k === 'pe' ? pem : pbm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`CHOICEIN ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Apr-2024 (post-break), peers over the same window', HPE24.med, sens.b24),
    mk('Since 1-Apr-2025 (post-break), peers over the same window', HPE25.med, sens.b25),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('With Motilal Oswal in the set (reported EPS swings with treasury gains)', HPE.med, sens.mof),
    mk('Wealth managers only (Nuvama, 360 ONE, Anand Rathi)', HPE.med, sens.wealth),
    mk('Brokers only (Angel One, IIFL Capital)', HPE.med, sens.brok),
    mk('Capital-market set (CDSL, CAMS, KFin)', HPE.med, sens.capm),
    mk('AMC-widened set (CDSL, CAMS, KFin, Nippon, UTI, ABSL AMC)', HPE.med, sens.amcw),
    mk('Choice\'s own move instead of the peers\'', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  const PB = VAR.slice(0, 3);
  // Earnings cases at our base multiple
  const minShare = i => MB.amount[i] / X.patPre[i];
  const mgmtEps = (() => { const p27 = FY26.patCo * 1.3, p28 = p27 * 1.5, p29 = p28 * 1.3; return { fy28: p28 * (1 - minShare(1)) / sh, fy29: p29 * (1 - minShare(2)) / sh, p27, p28, p29 }; })();
  const mgmtSep = (mgmtEps.fy28 + mgmtEps.fy29) / 2;
  const noNhMin = i => AS.revenueBuild.minority.brokingPbt[i] * 0.75 * (AS.revenueBuild.minority.cebOutside[i] - 10) / 100;
  const noNhSep = epsSep28 + (noNhMin(1) + noNhMin(2)) / 2 / sh;
  const VAR2 = [mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep))];
  const VAR3 = [
    mk('Management\'s guide (PAT +30% FY27, +50% FY28, +30% FY29; our minority share) at our multiple', null, null, pem.base, mgmtSep),
    mk('NH\'s CCPS take no profit until conversion (minorities stay ~10%) at our multiple', null, null, pem.base, noNhSep),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Sum of the parts with NH's price for broking (cross-check). Broking: Choice's as-converted 61.0% of the Rs2,796 cr post-money.
  // NBFC at 1.0x its FY26 segment net assets (ROE ~3%, below the cost of equity). Advisory: Choice's 90% of Sep-28E PAT at our
  // base P/E. Unallocated assets less liabilities at book (AR FY26 note 44).
  const brokingMark = NH.postMoneyCr * NH.choiceHoldingAsConverted / 100;
  const nbfcBook = FY26.seg.nbfc.assets - FY26.seg.nbfc.liab, unalloc = 364.72 - 32.51;
  const advPat = sep(MB.advisoryPbt) * 0.75 * 0.9, advVal = advPat * pem.base;
  const sotp = brokingMark + nbfcBook + unalloc + advVal, sotpPs = sotp / sh;
  const impliedAdv = mcap - brokingMark - nbfcBook - unalloc, impliedAdvPe = impliedAdv / (MB.advisoryPbt[0] * 0.75 * 0.9);
  const nhPreMoneyPe = NH.preMoneyCr / (FY26.seg.broking.pbt * 0.75);

  // Street: no dated targets; ST kept for the template (empty)
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF);
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3), patPreCagr = cagr(FY26.patCo, X.patPre[2], 3);

  return { BASE, MOF, WEALTH, BROK, CAPM, AMCW, OUT, PR, drPe, drPb, MEDPE, CHECK, sectorPe, sectorPb, sens, shortName, peNowOf, kpe, kpb, peAfter, peBull, peBear, pbAfter, pbBull, pbBear, pem, pbm, MULT,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, PB, VAR2, VAR3, mgmtEps, mgmtSep, noNhSep, brokingMark, nbfcBook, unalloc, advPat, advVal, sotp, sotpPs, impliedAdv, impliedAdvPe, nhPreMoneyPe,
    ST, epsCagr, revCagr, patPreCagr, ruleText };
};

if (require.main === module) {
  const X = require('./CHOICEIN.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.troughYears, 'HPE', J(X.HPE), 'HPB', J(X.HPB), 'weekly', J(X.HPEw), '24', J(X.HPE24), '25', J(X.HPE25), '12', J(X.HPE12));
  console.log('byYear', X.byYear.map(y => `${y.fy} ${r(y.med)} (${r(y.min)}-${r(y.max)})`).join(' | '));
  console.log('now pe', r(X.peNow), 'pb', r(X.pbNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'ttm', r(X.ttmEps), 'mcap', r(X.mcap));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drPb', J(X.drPb), 'sectorPb', r(X.sectorPb));
  console.log('MEDPE', J(X.MEDPE), 'check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.pbAfter), r(X.pbBull), r(X.pbBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell));
  console.log('SOTP', r(X.brokingMark), r(X.nbfcBook), r(X.unalloc), r(X.advVal), r(X.sotp), 'ps', r(X.sotpPs), 'impliedAdv', r(X.impliedAdv), r(X.impliedAdvPe), 'nhPrePE', r(X.nhPreMoneyPe), 'mgmt', J(X.mgmtEps), r(X.mgmtSep), 'noNh', r(X.noNhSep));
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
