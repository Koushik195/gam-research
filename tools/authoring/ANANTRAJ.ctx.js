// ANANTRAJ initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Basis: consolidated.
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; read that first). Where Anant Raj differs:
// 1. STREET METHOD (verified from dated notes): sum of the parts. Motilal Oswal (22-Jul and 11-Aug-2026, PDFs read): homes at
//    the present value of cash flows (12.4% WACC) + 25% premium = Rs281 a share; rented buildings at an 8.0% cap rate = Rs73;
//    DATA CENTRES ON A DCF = Rs341 (48% of value); net cash Rs10; target Rs710. Emkay (Nov-2025): NAV + 75% premium Rs410 +
//    data-centre DCF equity Rs367. JM Financial (Oct-2025): homes Rs12,000 cr + data centres Rs16,800 cr. No broker uses P/E or
//    P/B. So the street's method differs from DLF's in ONE way: about half the value is a long-dated DCF of a business that
//    earned Rs176 cr of revenue in FY26.
// 2. WHY WE KEEP THE DLF FORM (P/B primary, NAV at 1.0x as cross-check): the rules cannot follow a DCF (no own-history median,
//    no sector factor), there is no listed Indian data-centre company with a five-year history to take a multiple from, and a
//    like-for-like NAV history cannot be rebuilt (the company publishes no pre-sales, collections or project cash-flow table;
//    data centres had 3 MW in FY24). P/B on forward book is the one measure that exists for every past date and covers both
//    businesses; the market's view of the data centres since 2023 is inside the own-history median. The street's parts are
//    rebuilt on our inputs in ANANTRAJ.nav.js (data centres on a DCF of the funded 117 MW) and shown at 1.0x.
// 3. WINDOW: TURNAROUND RULE (24-Nov, 14-Dec decisions), not the 1-Dec regime-break rule. EPS was Rs0.36 in FY21 (near zero:
//    0.4% on equity), Rs1.86 in FY22, Rs4.73 in FY23 (first full recovery year). Own window from 1-Apr-2023 x the realty set's
//    move over the SAME window. The since-Apr-2021 rule as written x the five-year factor is the first flagged row. Both SELL.
// 4. SHARE ISSUES: four issues above book inside the window (Rs1,725 cr in all): share-issue-neutral series (ANANTRAJ.mult.js,
//    GODREJPROP method). It moves the median by 0.02x; the unadjusted series is a flagged row.
// 5. REALTY SET: all eight names of EMBDL.ctx.js (Anant Raj is not in the set; none unusable on exact-book P/B).
// 6. ENGINE: no developer working-capital model (neutralised with otherTreasury, as EMBDL / DLF / PRESTIGE); engine net cash,
//    cash flow and DCF are not shown. Net profit = profit attributable to owners (ANANTRAJ.patch.js).
// 7. The demerger of data centres into Ashok Cloud (board approval 21-Jul-2026; NCLT and other approvals pending) is NOT in
//    forecasts or book value: Anant Raj would keep 51% and consolidate it, and holders get the other 49% directly.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./ANANTRAJ.mult'), N = require('./ANANTRAJ.nav');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'ANANTRAJ', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const navPs = mv('sotp').value; // the engine's figure (its share count differs in the fourth decimal), so every page shows one NAV
const SRC = 'Anant Raj annual report FY26, investor presentations (Q3FY26 to Q1FY27), Q2FY26 earnings call; Screener.in (consolidated); GAM Research';

// ---- Values the assumptions file must carry: working-capital neutraliser, NAV parts and the derived P/B multiples.
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];
const N3 = { base: N.now, bull: N.bullN, bear: N.bearN }, r1 = v => Math.round(v * 10) / 10;
const wantParts = N.now.parts.map((_, i) => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])));
const wantPb = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear };
const AF = path.join(RD, 'assumptions.json'), VP = ASJ.valuation.parts, PBm = ASJ.valuation.blend.methods[0];
const drift = Math.abs(ASJ.otherTreasury.base - wantOT) > 0.5 || VP.some((p, i) => ['base', 'bull', 'bear'].some(c => Math.abs(p.adj[c] - wantParts[i][c]) > 0.06)) || ['base', 'bull', 'bear'].some(c => Math.abs(PBm.multiple[c] - wantPb[c]) > 0.001);
if (process.argv.includes('--sync')) {
  ASJ.otherTreasury.base = wantOT; VP.forEach((p, i) => (p.adj = wantParts[i])); PBm.multiple = wantPb;
  fs.writeFileSync(AF, JSON.stringify(ASJ, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'pb', JSON.stringify(wantPb), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('ANANTRAJ: assumptions.json differs from the derived values (otherTreasury, NAV parts or P/B multiple); run node tools/authoring/ANANTRAJ.ctx.js --sync, then rebuild the model');
if (!drift && Math.round(X.MULT.base * bvSep28 / 5) * 5 !== V.tp) throw new Error(`ANANTRAJ: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. NAV rows: our NAV at 1.0x with one input changed.
const rnd5 = v => Math.round(v / 5) * 5, row = (name, v, why, m, flag) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m, flag }; };
const SENS_PB = [row(`**Base: own forward P/B median since 1-Apr-2023 (${n2(X.HPB.med)}x) × realty same-window move (${chg(X.PBW.f)})**`, X.MULT.base * bvSep28, 'Turnaround rule; share-issue-neutral series; all eight realty names', X.MULT.base),
  ...X.SENS.map(s => row(s.name, s.m * bvSep28, `${s.f ? `${n2(s.med)}x × (1 ${chg(s.f).replace(/^([+−])/, '$1 ')}) → ${n2(s.m)}x. ` : ''}${s.why}`, s.m, s.flag))];
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const MOSL = D.street.brokers[0], MP = MOSL.parts, dcMoslCr = MP.dataCentres * SH, dcBook = C.dc.capitalEmployedSep25 + (A.grossBlock[b] - A.grossBlock[b - 1] - 187);
const SENS_NAV = [
  nv('**Our sum of parts at 1.0x (cross-check)**', {}, 'No premium; data centres on a DCF of the funded 117 MW'),
  nv(`Data centres at Motilal Oswal's value (₹${MP.dataCentres} a share)`, { dcValue: dcMoslCr }, '**The biggest swing.** A broker\'s data-centre value in place of ours; everything else ours'),
  nv('Data centres: management\'s numbers (63 MW earns ₹1,200 cr in FY28; 75% margin)', { dcScale: 1.5, dcMargin: 75 }, 'Our revenue path raised by half'),
  nv('Data centres: 25% lower revenue and a 60% margin', { dcScale: 0.75, dcMargin: 60 }, 'Slower handover and lower cloud prices'),
  nv(`Data centres at the money put in (about ₹${n0(dcBook)} cr)`, { dcValue: dcBook }, 'Capital employed ₹700 cr at Sep-2025 (management) plus the rise in the group\'s gross block in the second half of FY26 (our estimate)'),
  row('Our sum of parts with a 25% premium on the homes parts (Motilal Oswal)', N.now.navPs + 0.25 * (N.now.by.owed.v + N.now.by.gh1.v + N.now.by.pipe.v + N.now.by.land.v) / SH, 'The street\'s way of paying for land not yet bought'),
  nv('Rest of the township at nil', { landOff: true }, 'Only named projects, rent and data centres'),
  nv('Township developed at 1.5 million sq ft a year', { pace: 1.5 }, 'Base 1 million sq ft a year'),
  nv('Delhi land at ₹10 cr an acre', { delhiPerAcre: 10 }, 'Illustration only: no valuation of the 83 acres has been published; base nil'),
  nv('Birla Navya: ₹500 cr still to come', { navyaCash: 500 }, 'Half of the ₹1,000 cr the company expects in all; amount already received not disclosed; base nil'),
  nv('Anant Raj Center 2 extension counted', { center2: true }, 'Approval pending; ₹75 cr a year of rent'),
  nv('Discount rate 11.5%', { r: 11.5 }, 'Base 12.5% (as in our DLF and Prestige reports); Motilal Oswal 12.4%'), nv('Discount rate 13.5%', { r: 13.5 }, ''),
  nv('Selling prices 10% lower on unsold homes and the township', { priceCut: 10 }, 'Costs unchanged'),
];
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');

// ---- Street as it stood on 30-Sep-2026 (median over notes dated in the six months to the as-of date)
const ALLST = D.street.brokers.filter(s => !s.date || s.date <= ASOF), ST = ALLST.filter(s => s.inMedian), tps = ST.map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const tpsAll = ALLST.map(s => s.tp).filter(Boolean), medTpAll = X.medI(tpsAll);
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell, BK = name => ALLST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, price, b, mcap, up, BM, mv, bvSep28, pbMult, navPs, SRC, rnd5, MOSL, MP,
  fx, SENS_PB, SENS_NAV, ALLST, ST, tps, medTp, medTpAll, avgTp, nBuy, nHold, nSell, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| NAV x-check', n0(mv('sotp').value), 'navPs', n1(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, 'all', medTpAll, nBuy, nHold, nSell);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
