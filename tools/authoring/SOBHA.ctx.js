// SOBHA initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; read that first). Where Sobha differs:
// 1. STREET METHOD (verified from dated notes, Jul-Sep 2026): asset value in every note that discloses one. Motilal Oswal
//    (21-Jul-2026) SOTP at 1.0x NAV (WACC 11.3%, cap rate 8.5%, contracts and manufacturing 10x FY27E EV/EBITDA); BOB
//    Capital (22-Jul) 0.5x its NAV per share; Emkay (21-Sep) 8x Sep-28E "embedded" EBITDA = 21% premium to its NAV of
//    Rs1,571; Choice (22-Jul) SOTP; Nuvama NAV at a 12% WACC. No broker found uses P/E or P/B on reported earnings.
//    So the street method does not differ from DLF's family; the DLF form is kept.
// 2. BASE = Sep-28E book x [own median one-year-forward P/B since 1-Apr-2021 x realty set's five-year exact-book P/B
//    move, Sobha excluded (DLF, LODHA, GODREJPROP, PRESTIGE, OBEROIRLTY, PHOENIXLTD, BRIGADE)], to 0.05x. A like-for-like
//    NAV history cannot be rebuilt: the marginal-cash-flow table changes with every launch and land deal (forthcoming
//    marginal cash flow fell from Rs8,699 cr to Rs6,838 cr in one quarter as Hoskote moved to "ongoing"), and the 1,749
//    acres outside the plan have no dated value.
// 3. SHARE ISSUE: the Jul-2024 rights issue (Rs1,999 cr at Rs1,651, 6.4x book, 80% of the book then) is neutralised in the
//    own series as the brief of 17-Dec says (SOBHA.mult.js; GODREJPROP form). It matters here: neutral median 2.43x, rule
//    as written 2.81x. The unadjusted row is the first flagged sensitivity row and it changes the rating (BUY).
//    Partly paid shares: 20,857 (0.02%) still partly paid at 30-Jun-2026; all 10.695 cr shares counted.
// 4. REGIME BREAK: forward P/B (neutral) stepped up from ~1.75x (FY22-FY23) to ~3.1x from FY24. EPS was low but never a
//    loss or near zero (Rs5.0 at the FY24 low), so this is a re-rating, not a turnaround (1-Dec and 14-Dec decisions):
//    publish on the since-Apr-2021 rule; the window from 1-Apr-2023 x the peers' same-window move is a FLAGGED row.
// 5. TROUGH RULE (PLAYBOOK 4 / 7c), year by year, applies to forward P/E: FY23, FY24 and FY25 are trough years (forward
//    EPS below half the highest of the previous three years). P/E is not used (text only); book value has no trough.
// 6. NAV CROSS-CHECK at 1.0x (SOBHA.nav.js); Emkay's premium and the brokers' land values are sensitivity rows.
// 7. ENGINE: no developer working-capital model (neutralised with otherTreasury, as EMBDL and DLF). No minorities. The
//    engine's share count is FY26 profit / EPS = 10.67 cr (0.25% below the 10.695 cr in issue); left unpatched so that
//    Excel, which ignores patches, agrees with the report. Market value and NAV per share use 10.695 cr.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./SOBHA.mult'), N = require('./SOBHA.nav');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'SOBHA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const SRC = 'Sobha investor presentations and earnings calls (Q4FY26, Q1FY27), annual report FY26; Screener.in (consolidated); GAM Research';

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
} else if (drift) console.warn('SOBHA: assumptions.json differs from the derived values (otherTreasury, NAV parts or P/B multiple); run node tools/authoring/SOBHA.ctx.js --sync, then rebuild the model');
if (!drift && Math.round(X.MULT.base * bvSep28 / 5) * 5 !== V.tp) throw new Error(`SOBHA: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. NAV rows: our NAV at 1.0x with one input changed.
const rnd5 = v => Math.round(v / 5) * 5, row = (name, v, why, m) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m }; };
const SENS_PB = X.SENS.map(s => row(s.name, s.m * bvSep28, `${n2(s.med)}x × (1 ${chg(s.f)}) → ${n2(s.m)}x. ${s.why}`, s.m));
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const BROKER_LAND = 187, EMK = D.street.brokers.find(s => s.broker.startsWith('Emkay')), MOS = D.street.brokers.find(s => s.broker.startsWith('Motilal'));
const SENS_NAV = [
  nv('**Our NAV at 1.0x (cross-check)**', {}, 'No premium; later land at the present value of developing it'),
  row('Our NAV with a 21% premium (Emkay\'s target stands 21% above its NAV)', N.now.navPs * 1.21, 'The street\'s way of paying for projects not yet signed'),
  nv('Other land at the brokers\' value (₹2,000 cr; Emkay and Motilal Oswal)', { landPs: BROKER_LAND }, `Ours is ₹${n0(N.now.by.land.v)} cr`),
  nv('Other land (1,749 acres) at nil', { landOff: true }, 'Only projects launched or named in the launch plan, plus rent, contracts and cash'),
  nv('Other land and subsequent projects at nil', { landOff: true, subOff: true }, 'Only what is launched or due for launch in six to eight quarters'),
  nv('Discount rate 11.3% (Motilal Oswal)', { r: 11.3 }, 'Base 12.5% (as in our DLF and Prestige reports); Nuvama uses 12%'), nv('Discount rate 13.5%', { r: 13.5 }, ''),
  nv('Overheads and selling cost 2 points higher', { ohSold: 7, ohNew: 10 }, 'FY26 actual: 9% of Sobha\'s share of sales'),
  nv('Contracts and manufacturing at 10x (Motilal Oswal)', { cmX: 10 }, 'Base 5x FY26 EBITDA'), nv('Contracts and manufacturing at nil (Emkay)', { cmX: 0 }, ''),
  nv('Selling prices 10% lower on unsold stock, new projects and land', { priceCut: 10 }, 'Costs unchanged'),
];
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');

// ---- Street as it stood on 30-Sep-2026 (median over notes dated in the window and read or quoted with a date)
const ALLST = D.street.brokers.filter(s => !s.date || s.date <= ASOF), ST = ALLST.filter(s => s.inMedian), tps = ST.map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|ACCUMULATE|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell, BK = name => ALLST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, price, b, mcap, up, BM, mv, bvSep28, pbMult, SRC, rnd5,
  fx, SENS_PB, SENS_NAV, BROKER_LAND, EMK, MOS, ALLST, ST, tps, medTp, avgTp, nBuy, nHold, nSell, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| NAV x-check', n0(mv('sotp').value), 'navPs', n1(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, 'avg', n0(avgTp), nBuy, nHold, nSell);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
