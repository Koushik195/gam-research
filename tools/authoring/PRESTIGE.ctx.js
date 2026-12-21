// PRESTIGE initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; read that first). Where Prestige differs:
// 1. STREET METHOD (verified from dated notes, May-Sep 2026): sum of the parts / NAV, as for DLF, but WITH a premium:
//    Motilal Oswal (28-Sep-2026) residential NAV + 15%, annuity at 7.5-8% cap rates, hotels 15x and services 10x FY28E
//    EV/EBITDA, land at 1.7x FSI; PL Capital (31-Jul) NAV + 20%; Nuvama (May) Q4FY28E NAV + 20%; BOB Capital (25-May) 1.0x
//    NAV; Geojit FY28E NAV. No broker found uses P/E or P/B. (DLF's brokers apply no premium.)
// 2. BASE = same rule-based form as DLF: Sep-28E book x [own median one-year-forward P/B since 1-Apr-2021 x realty set's
//    five-year exact-book P/B move, Prestige excluded], to 0.05x. A like-for-like NAV history cannot be rebuilt here either:
//    the residential cash-flow table, the rent schedule and the land bank change with every land deal (Rs50,000 cr of
//    sales value added in FY26 alone), and the hotel arm was not disclosed separately while its IPO filing was open.
// 3. SHARE ISSUE: the Sep-2024 QIP (Rs5,000 cr) lifted book by a third. For dates before it we take the issue out of the
//    forward book (PRESTIGE.mult.js). The median is the same with or without the adjustment; the unadjusted series is a row.
// 4. REGIME BREAK: forward P/B stepped up from ~1.7x (FY22-FY23) to 3-5x from FY24, when pre-sales rose 63%. EPS was never a
//    loss or near zero, so this is a re-rating, not a turnaround (1-Dec and 14-Dec decisions): publish on the since-Apr-2021
//    rule; the window from 1-Apr-2023 x the peers' same-window move is a FLAGGED sensitivity row. It changes the rating.
// 5. NAV CROSS-CHECK at 1.0x (PRESTIGE.nav.js); the street's premiums are sensitivity rows.
// 6. ENGINE: no developer working-capital model (neutralised with otherTreasury, as EMBDL and DLF); no minority line (net
//    profit = profit attributable to owners via PRESTIGE.patch.js; forecast "tax rate" = tax plus minorities).
// 7. The hotel-arm stake sale to CPP Investments (signed 29-Sep-2026, not closed) is NOT in forecasts or in book value.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./PRESTIGE.mult'), N = require('./PRESTIGE.nav');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'PRESTIGE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, lakhCr = v => `₹${n2(v / 100000)} lakh crore`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const SRC = 'Prestige results presentations and earnings calls (Q4FY26, Q1FY27), annual report FY26; Screener.in (consolidated); GAM Research';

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
} else if (drift) console.warn('PRESTIGE: assumptions.json differs from the derived values (otherTreasury, NAV parts or P/B multiple); run node tools/authoring/PRESTIGE.ctx.js --sync, then rebuild the model');
if (!drift && Math.round(X.MULT.base * bvSep28 / 5) * 5 !== V.tp) throw new Error(`PRESTIGE: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. NAV rows: our NAV at 1.0x with one input changed.
const rnd5 = v => Math.round(v / 5) * 5, row = (name, v, why, m) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m }; };
const SENS_PB = X.SENS.map(s => row(s.name, s.m * bvSep28, `${n2(s.med)}x × (1 ${chg(s.f)}) → ${n2(s.m)}x. ${s.why}`, s.m));
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const MOSL_LAND = 532, PL_LAND = 50, HD = C.hotelDeal || {};
const SENS_NAV = [
  nv('**Our NAV at 1.0x (cross-check)**', {}, 'No premium; land at the present value of developing it'),
  row('Our NAV with a 20% premium (PL Capital, Nuvama)', N.now.navPs * 1.2, 'The street\'s way of paying for projects not yet signed'),
  nv('Homes at a 15% premium (Motilal Oswal)', { resiPrem: 15 }, 'Premium on the two homes parts only'),
  nv('Land at Motilal Oswal\'s value (₹532 a share)', { landPs: MOSL_LAND }, '**The biggest swing.** A broker\'s land value in place of ours; everything else ours'),
  nv('Land at PL Capital\'s value (₹50 a share)', { landPs: PL_LAND }, 'The same land bank, valued by another broker'),
  nv('Land bank at nil', { landOff: true }, 'Only projects launched or in the pipeline, plus rent, hotels and services'),
  nv('Offices and malls not yet built at nil', { pipeRentOff: true }, 'Only rent already being earned; ignores the cost to finish too'),
  nv('New offices and malls fully let on management\'s rents', { occ: 100 }, 'Base allows 10% for vacancy and shortfalls'),
  nv('Discount rate 11%', { r: 11 }, 'Base 12.5% (as in our DLF report)'), nv('Discount rate 13.5%', { r: 13.5 }, ''),
  nv('Cap rates 7.25% / 7.5%', { capOp: 7.25, capNew: 7.5 }, 'Base 7.75% on rent being earned, 8% on new assets'), nv('Cap rates 8.5% / 8.75%', { capOp: 8.5, capNew: 8.75 }, ''),
  ...(HD.impliedEv ? [nv('Hotels at the value implied by the CPP Investments deal', { hotelV: HD.impliedEv }, HD.impliedNote || '')] : []),
  nv('Selling prices 10% lower on unsold stock, pipeline and land', { priceCut: 10 }, 'Costs unchanged'),
];
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');

// ---- Street as it stood on 30-Sep-2026 (median over notes dated in the window and read or quoted with a date)
const ALLST = D.street.brokers.filter(s => !s.date || s.date <= ASOF), ST = ALLST.filter(s => s.inMedian), tps = ST.map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const tpsAll = ALLST.map(s => s.tp).filter(Boolean), medTpAll = X.medI(tpsAll);
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell, BK = name => ALLST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, lakhCr, price, b, mcap, up, BM, mv, bvSep28, pbMult, SRC, rnd5,
  fx, SENS_PB, SENS_NAV, MOSL_LAND, PL_LAND, HD, ALLST, ST, tps, medTp, medTpAll, avgTp, nBuy, nHold, nSell, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| NAV x-check', n0(mv('sotp').value), 'navPs', n1(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, 'all', medTpAll, 'avg', n0(avgTp), nBuy, nHold, nSell);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
