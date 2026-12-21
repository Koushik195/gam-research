// IRB Infrastructure Developers initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// ===== METHOD NOTE =====
// 1. STREET METHOD (dated notes, 30/31-Jul-2026): sum of the parts. Anand Rathi: construction at 15x FY28E EPS, discounted
//    cash flows for the two toll assets and the Private InvIT, market value for the Public InvIT, 1.5x book for the two
//    hybrid-annuity roads. Motilal Oswal and HDFC Securities also state SOTP targets (parts not disclosed in what we read).
// 2. WHY THE TARGET IS NOT THE SOTP: the house rule needs the stock's own median premium/discount to OUR sum of the parts
//    since Apr-2021. That history cannot be rebuilt: the Private InvIT's valuer NAV exists only from its listing, the asset
//    mix changed every year (roads moved between IRB, the Private InvIT and the Public InvIT), and until Dec-2024 the trust
//    was equity-accounted at cost. So, as DLF.ctx.js did for developers, the base is the closest rule-based form:
//       target = Sep-28E book value per share (half FY28E + half FY29E)
//                x [ own median one-year-forward P/B since 1-Apr-2021 x (1 + peer set's five-year P/B move) ], to 0.05x.
//    P/B rather than EV/EBITDA or P/E: (a) since Dec-2024 "revenue" and EBITDA include unrealised fair-value gains on the
//    trust units (Rs1,128 cr of FY26 EBITDA of Rs4,008 cr) while before that the trust was a one-line share of loss, so an
//    EBITDA or EPS history is not like-for-like; (b) EPS was Rs0.17-0.60 for most of the window and FY25 carries a Rs5,804 cr
//    one-off; (c) 85% of book is now trust units and receivables at fair value plus toll rights, so P/B asks what the
//    street's SOTP asks; (d) management itself frames the stock on P/B (Q1FY27 presentation p.7).
//    Bull / bear = 75th / 25th percentile of the own series x the same factor. No blend, no growth uplift.
// 3. PEER SET (thin-peer rule). No listed toll-road owner has a usable five-year history in our data (the InvITs are not
//    companies; IRB InvIT is IRB's own affiliate). Brokers cover IRB with road builders, but a P/B factor should come from
//    companies whose book is what IRB's is: long-lived, tariff-regulated infrastructure. FY26 segment EBITDA: toll 56%,
//    trusts 29%, construction 15%; construction is 7% of segment assets. So the base is the two settled sets together:
//    construction (NCC.ctx.js: LT, KPIL, HGINFRA, AHLUCONT, plus NCC itself) and power (PLAYBOOK 7c: NTPC, POWERGRID,
//    TATAPOWER, JSWENERGY, NHPC, TORNTPOWER, NLCINDIA, SJVN, CESC, NAVA): 15 names, full set, median move (IRCTC precedent:
//    use the full widened set, sub-sets as sensitivity rows). Excluded as in those sets: PNCINFRA, KNRCON, KEC, IRCON, RVNL,
//    AFCONS; RPOWER, ADANIPOWER, JPPOWER, ADANIGREEN, ADANIENSOL, NTPCGREEN, ACMESOLAR. Not added: GMRAIRPORT (book near nil,
//    P/B 18x), JSWINFRA (listed Oct-2023). NCC's screener.json is the standalone fetch.
//    THE RATING TURNS ON THIS CHOICE: the widened set gives about -6.6% and a BUY; the construction set alone gives -19.9%
//    and a HOLD. The construction-only row is the first sensitivity row and is on the cover.
// 4. SOTP IS THE CROSS-CHECK (blend method 'sotp', role cross-check): adjusted book, IRB.sotp.js. Listed InvIT stake at
//    market less 20% (7c). Mumbai-Pune and Ahmedabad-Vadodara stay at book because the inputs for a cash-flow value were
//    not found (see deep.json gaps).
// 5. ENGINE: no associate line needed (the trust is at fair value through revenue since Dec-2024). Working capital
//    neutralised with otherTreasury (other assets/liabilities are claims, NHAI premium and deferred tax, not working
//    capital); engine net cash, cash flow and DCF are not shown. One depreciation rate (see assumptions _depWhy).
//    The engine ignores other comprehensive income (mark-to-market on Public InvIT units, hedge reserve).
// ========================
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./IRB.mult'), N = require('./IRB.sotp');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'IRB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const SRC = 'IRB annual report FY26, Q1FY27 presentation and earnings calls; Screener.in (consolidated); GAM Research';
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/US\$/g, 'US$').replace(/ x /g, ' × ');

// ---- Values the assumptions file must carry: working-capital neutraliser, SOTP parts, derived P/B multiples
const wantOT = Math.round(A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b]);
const N3 = { base: N.now, bull: N.bullN, bear: N.bearN }, r1 = v => Math.round(v * 10) / 10;
const wantParts = N.now.parts.map((_, i) => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])));
const wantPb = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear };
const AF = path.join(RD, 'assumptions.json'), VP = ASJ.valuation.parts, PBm = ASJ.valuation.blend.methods[0];
const drift = Math.abs(ASJ.otherTreasury.base - wantOT) > 0.5 || VP.some((p, i) => ['base', 'bull', 'bear'].some(c => Math.abs(p.adj[c] - wantParts[i][c]) > 0.06)) || ['base', 'bull', 'bear'].some(c => Math.abs(PBm.multiple[c] - wantPb[c]) > 0.001);
if (process.argv.includes('--sync')) {
  ASJ.otherTreasury.base = wantOT; VP.forEach((p, i) => (p.adj = wantParts[i])); PBm.multiple = wantPb;
  fs.writeFileSync(AF, JSON.stringify(ASJ, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'pb', JSON.stringify(wantPb), 'parts', JSON.stringify(wantParts.map(p => p.base)), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('IRB: assumptions.json differs from the derived values; run node tools/authoring/IRB.ctx.js --sync, then rebuild the model');
const rnd = v => Math.round(v * 2) / 2; // targets to the nearest Rs0.5
if (!drift && rnd(X.MULT.base * bvSep28) !== V.tp) throw new Error(`IRB: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Segment build must sum to model revenue
['bot', 'invit', 'cons'].reduce((s, k2) => s + F.seg[k2].revenue[0], 0) - F.sales[0] > 0.5 && (() => { throw new Error('IRB segments do not sum'); })();

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. SOTP rows: adjusted book with one input changed.
const row = (name, v, why, m) => { const t = rnd(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m }; };
const SENS_PB = X.SENS.map(s => row(s.name, s.m * bvSep28, `${n2(s.med)}x × (1 ${chg(s.f)}) → ${n2(s.m)}x. ${s.why}`, s.m));
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const SENS_NAV = [
  nv('**Our adjusted book (cross-check)**', {}, 'Trust at the valuer\'s NAV, Public InvIT at market less 20%, construction at 15x'),
  nv('Private InvIT 20% below the valuer\'s NAV', { navF: 0.8 }, '**The biggest swing.** A discount for a stake that cannot be sold in the market, or a discount rate about one point higher'),
  nv('Private InvIT NAV rolled forward one year (+6%)', { navF: 1.06 }, 'Management: a mature road gains 6-8% a year in value'),
  nv('Half the receivable from the trust not collected', { recvCut: 50 }, 'It depends on claims against NHAI being paid'),
  nv('Construction arm at book', { pe: null }, 'No value for the O&M order book beyond net assets'),
  nv('Construction arm at 17.5x', { pe: 17.5 }, 'About the construction set\'s median trailing P/E on 30-Sep-2026'),
  nv('Public InvIT at market, no discount', { hair: 0 }, 'Small either way'),
];

// ---- Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), nBuy = ST.filter(s => isBuy(s.rating)).length, BK = name => ST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = buyAt(V.tp), sellAbove = sellAt(V.tp);
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
// Cash earnings: reported figures less the unrealised fair-value gain (FY26 annual report, note 25)
const f26 = C.fy26, cashPbt26 = f26.pbtBeforeExc - f26.fvGain, cashEbitda26 = A.ebitda[b] - f26.fvGain;
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, price, b, mcap, up, BM, mv, bvSep28, pbMult, SRC, fx, rnd,
  SENS_PB, SENS_NAV, ST, tps, medTp, avgTp, nBuy, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate, cashPbt26, cashEbitda26 };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| SOTP x-check', n2(mv('sotp').value), 'navPs', n2(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n2), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, nBuy);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied), 'cash PBT FY26', n0(cashPbt26));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
