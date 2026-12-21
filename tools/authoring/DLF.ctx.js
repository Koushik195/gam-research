// DLF initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===== METHOD NOTE FOR LARGE DEVELOPERS (DLF is the first; LODHA, PRESTIGE, OBEROIRLTY, GODREJPROP, BRIGADE read this) =====
// 1. STREET METHOD (verified from dated notes, Jun-Aug 2026): every broker that discloses a method values DLF on a sum of
//    the parts / net asset value (NAV): homes business at the present value of project cash flows (Motilal Oswal 10.8% WACC,
//    ICICI Direct 12.5%, Elara 13.5%), rental assets at a 7.5-8% cap rate on FY28E rental income or EBITDA, land bank at
//    "market value", and NO premium to NAV in 2026 (Motilal Oswal, ICICI Direct). So the street's lever is the value put on
//    assets, not an earnings multiple.
// 2. WHY OUR TARGET IS NOT NAV x A PREMIUM: the house rule needs the stock's own median premium/discount to OUR NAV since
//    Apr-2021. That history cannot be rebuilt like-for-like for a land-rich developer: (a) half or more of a broker NAV is
//    land outside the launch plan (ICICI Direct: Rs401 of Rs810), and there is no dated, rule-based land value for past
//    quarters; (b) the company's disclosed project surplus only covers launched projects, so a NAV built from it jumps each
//    time land is launched and the price-to-NAV ratio falls for a reason that has nothing to do with the market's mood;
//    (c) development potential was restated (TOD/TDR), so even the square feet are not comparable across years.
//    (EMBDL could use price-to-NAV only because its whole pipeline surplus is disclosed, and only from Sep-2025.)
// 3. SO THE BASE IS THE CLOSEST RULE-BASED FORM (brief of 17-Dec; NHPC/NTPC precedent for P/B):
//       target = Sep-28E book value per share (half FY28E + half FY29E)
//                x [ own median one-year-forward P/B since 1-Apr-2021 (price / next March's book; exact book, house points)
//                    x (1 + realty set's five-year P/B move, each peer's P/B at the 30-Sep-2026 close vs its own median since
//                       30-Sep-2021, exact book, median of the moves, the company itself excluded) ], rounded to 0.05x.
//    Bull / bear = 75th / 25th percentile of the own series x the same factor. No blend, no growth or land uplift.
//    P/B measures the same thing as price-to-NAV (what the market pays for the assets) but against a number that exists for
//    every past date. Its weakness: book carries old land at cost, so the multiple is high; the own-history median handles that.
// 4. REALTY SET (EMBDL.ctx.js): DLF, LODHA, GODREJPROP, PRESTIGE, OBEROIRLTY, PHOENIXLTD, BRIGADE, SOBHA; each report
//    excludes itself. P/E is not usable for the set (six names above 100x in the window). Factor excluding DLF: computed below
//    (PB5.f). GODREJPROP and BRIGADE show the largest falls (-44%, -33%); both issued new shares in FY25 (Screener: equity capital and
//    reserves step up), which lifts book. They stay in (full set, no hand-picking); the set without them (-0.9%) and without
//    PHOENIXLTD (-16.7%) are sensitivity rows. Code: DLF.mult.js (multiple), DLF.nav.js (NAV), this file (builds, sync, street).
// 5. REGIME BREAK: DLF's forward P/B stepped up from ~2.3x (FY22-FY23) to 3-4.5x after the Gurugram luxury cycle began (The
//    Arbour sold out in Feb-2023). EPS was never a loss or near zero, so this is a re-rating, not a turnaround (1-Dec and
//    14-Dec decisions): publish on the since-Apr-2021 rule; the window from 1-Apr-2023 x the peers' same-window move is a
//    FLAGGED sensitivity row.
// 6. NAV IS THE CROSS-CHECK (blend method 'sotp', role cross-check), built the way the street builds it, at 1.0x:
//      (i) sold homes: cash + receivables - cost to complete - tax on the margin not yet booked;  (ii) launched, unsold stock;
//      (iii) the launch pipeline (sales value x surplus margin, less overheads and tax, discounted);  (iv) land outside the
//      pipeline at the PV of developing it at the company's recent pace (NOT at a broker "market value": shown as a
//      sensitivity row, it is the single biggest swing);  (v) own rental assets and the 66.67% of DCCDL at a cap rate on
//      Sep-28E EBITDA less net debt (DCCDL is equity-accounted: its debt is not on DLF's balance sheet).
//    Later developers: keep (1)-(5) unless your street method differs (say where and why); the NAV parts will differ by company.
// 7. ENGINE: no developer working-capital model (inventory and customer advances follow construction and collections, not
//    revenue): neutralised with otherTreasury as EMBDL did; engine net cash / cash flow / DCF are not shown. No associate/JV
//    line: the share of DCCDL profit (post-tax) is carried in otherIncome and the tax rate is set so PAT reconciles.
// =========================================================================================================================
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./DLF.mult'), N = require('./DLF.nav');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'DLF', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, lakhCr = v => `₹${n2(v / 100000)} lakh crore`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const SRC = 'DLF results presentations and earnings calls (Q4FY26, Q1FY27), annual report FY26 (BSE filings); Screener.in (consolidated); GAM Research';

// ---- Builds the assumptions file must carry: working-capital neutraliser, tax rate (tax at 25.17% on profit excluding
//      the post-tax JV share, as a share of PBT including it), NAV parts and the derived P/B multiples.
const OB = ASJ.oiBuild, jv = OB.jvDccdl.map((v, i) => v + OB.jvOther[i]), ownOi = OB.interestOnCash.map((v, i) => v + OB.otherInterestAndMisc[i]);
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];
const TXB = F.years.map((y, i) => { const pbtEx = F.pbt[i] - jv[i], tax = pbtEx * N.TAX / 100; return { y, pbtEx, tax, jv: jv[i], rate: Math.round(tax / F.pbt[i] * 1000) / 10, pat: F.pbt[i] - tax }; });
const N3 = { base: N.now, bull: N.bullN, bear: N.bearN }, r1 = v => Math.round(v * 10) / 10;
const wantParts = N.now.parts.map((_, i) => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])));
const wantPb = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear };
const AF = path.join(RD, 'assumptions.json'), VP = ASJ.valuation.parts, PBm = ASJ.valuation.blend.methods[0];
const drift = Math.abs(ASJ.otherTreasury.base - wantOT) > 0.5 || ASJ.taxRate.some((t, i) => Math.abs(t - TXB[i].rate) > 0.05) || ASJ.otherIncome.some((v, i) => Math.abs(v - jv[i] - ownOi[i]) > 0.5)
  || VP.some((p, i) => ['base', 'bull', 'bear'].some(c => Math.abs(p.adj[c] - wantParts[i][c]) > 0.06)) || ['base', 'bull', 'bear'].some(c => Math.abs(PBm.multiple[c] - wantPb[c]) > 0.001);
if (process.argv.includes('--sync')) {
  ASJ.otherTreasury.base = wantOT; ASJ.taxRate = TXB.map(t => t.rate); ASJ.otherIncome = jv.map((v, i) => v + ownOi[i]); VP.forEach((p, i) => (p.adj = wantParts[i])); PBm.multiple = wantPb;
  fs.writeFileSync(AF, JSON.stringify(ASJ, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'tax', ASJ.taxRate, 'pb', JSON.stringify(wantPb), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('DLF: assumptions.json differs from the derived values (otherTreasury, taxRate, otherIncome, NAV parts or P/B multiple); run node tools/authoring/DLF.ctx.js --sync, then rebuild the model');
if (!drift && Math.round(X.MULT.base * bvSep28 / 5) * 5 !== V.tp) throw new Error(`DLF: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. NAV rows: our NAV at 1.0x with one input changed.
const rnd5 = v => Math.round(v / 5) * 5, row = (name, v, why, m) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m }; };
const SENS_PB = X.SENS.map(s => row(s.name, s.m * bvSep28, `${n2(s.med)}x × (1 ${chg(s.f)}) → ${n2(s.m)}x. ${s.why}`, s.m));
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const ICICI_LAND = 401, impliedLand = mcap - N.exLand, impliedLandPs = impliedLand / SH;
const SENS_NAV = [
  nv('**Our NAV at 1.0x (cross-check)**', {}, 'Land outside the launch pipeline at the present value of developing it at today\'s pace'),
  nv('Land at ICICI Direct\'s "market value" (₹401 a share)', { landPs: ICICI_LAND }, '**The biggest swing.** A broker\'s land value in place of ours; everything else ours'),
  nv('Land developed twice as fast (13 msf a year)', { pace: 13 }, 'Needs bookings of about ₹40,000 cr a year; management targets ₹20,000 cr'),
  nv('Land outside the pipeline at nil', { landOff: true }, 'Only what is launched or in the launch plan, plus rentals'),
  nv('Discount rate 10.8% (Motilal Oswal)', { r: 10.8 }, 'Base 12.5% (ICICI Direct)'), nv('Discount rate 13.5% (Elara)', { r: 13.5 }, ''),
  nv('Rental cap rate 7.5%', { cap: 7.5 }, 'Base 7.75%; brokers use 7.5-8.0%'), nv('DCCDL at the valuer\'s gross asset value (₹99,080 cr)', { dccdlGav: true }, 'Includes land and buildings not yet earning rent'),
  nv('Selling prices 10% lower on unsold stock, pipeline and land', { priceCut: 10 }, 'Costs unchanged'),
];
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');

// ---- Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell, BK = name => ST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, lakhCr, price, b, mcap, up, BM, mv, bvSep28, pbMult, SRC, OB, jv, ownOi, TXB, rnd5,
  fx, SENS_PB, SENS_NAV, ICICI_LAND, impliedLand, impliedLandPs, ST, tps, medTp, avgTp, nBuy, nHold, nSell, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| NAV x-check', n0(mv('sotp').value), 'navPs', n1(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'tax', TXB.map(t => t.rate), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, 'avg', n0(avgTp), nBuy, nHold, nSell);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied), '| implied land', n0(impliedLand), 'per share', n0(impliedLandPs), 'vs ours', n0(N.now.by.land.v));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
