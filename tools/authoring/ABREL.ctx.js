// Aditya Birla Real Estate (ABREL) initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js; realty set at the top of EMBDL.ctx.js):
// 1. STREET METHOD, verified from dated notes (May-Aug 2026): every broker read values ABREL on a sum of the parts / NAV:
//    homes at the present value of project cash flows (Axis Capital WACC 10.7%, Nomura 11-13%), leased offices at a 7.0-8.0%
//    cap rate, some add other land; Motilal Oswal applies no premium, Nomura 20%, Emkay expresses its target as 6x
//    "EV / embedded EBITDA" (a 23% premium to its NAV). No broker uses P/E or P/B.
// 2. TARGET = Sep-28E book value per share x [own median one-year-forward P/B x (1 + realty set's P/B move)], to 0.05x:
//    the DLF form, because a like-for-like NAV history cannot be rebuilt (the Worli land and the pipeline have no dated
//    value; the company's "surplus" covers launched projects only). NAV at 1.0x is the cross-check (ABREL.nav.js).
// 3. WHERE THIS REPORT DIFFERS FROM DLF, AND WHY: the own window starts on 1-Apr-2025, not Apr-2021. Until the sale of Century
//    Pulp and Paper to ITC was signed on 31-Mar-2025 this was a paper and textile company (structural break, PLAYBOOK 4/7c).
//    A window shorter than five years pairs with the peers' move over the SAME window, on every weekly close (short window).
//    The since-Apr-2021 value x the five-year factor is the first, flagged sensitivity row. ABREL is not in the realty set,
//    so the factor is the median of all eight names. Code: ABREL.mult.js.
// 4. PAPER SALE: closed 1-Aug-2026 (before the as-of date). FY27E carries our estimate of the gain (price Rs3,498 cr less net
//    assets Rs2,671 cr at 31-Mar-2026) and of the tax on it; the company had published neither by 30-Sep-2026. The forward
//    book used in the own P/B series includes it for every date in the window (the price was public from the first day).
// 5. ENGINE: no developer working-capital model: neutralised with otherTreasury as EMBDL and DLF did; engine net cash, cash
//    flow and DCF are not shown. The one-off gain sits in otherIncome with the tax rate set so profit reconciles.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./ABREL.mult'), N = require('./ABREL.nav');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'ABREL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = X.M, F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SH = X.SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, pbMult = mv('pb').mult;
const SRC = 'Aditya Birla Real Estate results presentations and earnings calls (Q4FY26, Q1FY27), annual report FY26 (BSE filings); Screener.in (consolidated); GAM Research';

// ---- Builds the assumptions file must carry: working-capital neutraliser, other income, tax rate, NAV parts, P/B multiples
const OB = ASJ.oiBuild, oneOff = OB.paperGain.map((v, i) => v + OB.paperProfitQ1[i]), oi = OB.recurring.map((v, i) => v + OB.treasury[i] + oneOff[i]);
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];
const TXB = F.years.map((y, i) => { const pbtEx = F.pbt[i] - oneOff[i], tax = pbtEx * N.TAX / 100 + OB.paperGain[i] * OB.gainTaxRate / 100; return { y, pbtEx, gain: OB.paperGain[i], disc: OB.paperProfitQ1[i], tax, rate: Math.round(tax / F.pbt[i] * 1000) / 10, pat: F.pbt[i] - tax }; });
const N3 = { base: N.now, bull: N.bullN, bear: N.bearN }, r1 = v => Math.round(v * 10) / 10;
const wantParts = N.now.parts.map((_, i) => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])));
const wantPb = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear };
const AF = path.join(RD, 'assumptions.json'), VP = ASJ.valuation.parts, PBm = ASJ.valuation.blend.methods[0];
const drift = Math.abs(ASJ.otherTreasury.base - wantOT) > 0.5 || ASJ.taxRate.some((t, i) => Math.abs(t - TXB[i].rate) > 0.05) || ASJ.otherIncome.some((v, i) => Math.abs(v - oi[i]) > 0.5)
  || VP.some((p, i) => ['base', 'bull', 'bear'].some(c => Math.abs(p.adj[c] - wantParts[i][c]) > 0.06)) || ['base', 'bull', 'bear'].some(c => Math.abs(PBm.multiple[c] - wantPb[c]) > 0.001);
if (process.argv.includes('--sync')) {
  ASJ.otherTreasury.base = wantOT; ASJ.taxRate = TXB.map(t => t.rate); ASJ.otherIncome = oi; VP.forEach((p, i) => (p.adj = wantParts[i])); PBm.multiple = wantPb;
  fs.writeFileSync(AF, JSON.stringify(ASJ, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'tax', ASJ.taxRate, 'pb', JSON.stringify(wantPb), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('ABREL: assumptions.json differs from the derived values (otherTreasury, taxRate, otherIncome, NAV parts or P/B multiple); run node tools/authoring/ABREL.ctx.js --sync, then rebuild the model');
const rnd5 = v => Math.round(v / 5) * 5;
if (!drift && rnd5(X.MULT.base * bvSep28) !== V.tp) throw new Error(`ABREL: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

// ---- Sensitivity rows. P/B rows: multiple x Sep-28E book. NAV rows: our NAV at 1.0x with one input changed.
const row = (name, v, why, m) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why, m }; };
const SENS_PB = X.SENS.map(s => row(s.name, s.m * (s.bv || bvSep28), `${n2(s.med)}x × (1 ${chg(s.f)}) → ${n2(s.m)}x. ${s.why}`, s.m));
const nv = (name, o, why) => row(name, N.navOf(o).navPs, why);
const LAND = D.street.landValues;
const SENS_NAV = [
  nv('**Our NAV at 1.0x (cross-check)**', {}, 'Launched projects, the Worli land, other pipeline, two leased offices and the planned office tower, less net debt'),
  nv('Without the planned Worli office tower', { officeOff: true }, 'Nothing is built or approved yet; the rent figure is management\'s hope'),
  nv('Only what is launched or leased (no pipeline, no office tower)', { officeOff: true, pipeOff: true }, 'The part that can be counted today'),
  nv(`Other land at Nomura's value (₹${LAND.nomura} a share)`, { landPs: LAND.nomura }, 'Talegaon, Kalyan and other parcels; our base counts none'),
  nv('Discount rate 10.7% (Axis Capital)', { r: 10.7 }, 'Base 12.5%, as for DLF'), nv('Discount rate 13.5%', { r: 13.5 }, ''),
  nv('Worli margin 40% after overheads', { mWorli: 40 }, 'Base 35%; management guides above 40% before overheads'),
  nv('Selling prices 10% lower on unsold stock and pipeline', { priceCut: 10 }, 'Costs unchanged'),
];

// ---- Street as it stood on 30-Sep-2026
const medI = X.medI, ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.filter(s => s.inMedian !== false).map(s => s.tp).filter(Boolean).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell, BK = name => ST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const pbForHold = price * (1 + RULE.sell / 100) / bvSep28, pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbImplied = price / bvSep28;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');
module.exports = { ...X, X, N, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, SH, n0, n1, n2, chg, price, b, mcap, up, BM, mv, bvSep28, pbMult, SRC, OB, oneOff, oi, TXB, rnd5,
  fx, SENS_PB, SENS_NAV, LAND, ST, tps, medTp, avgTp, nBuy, nHold, nSell, BK, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, pbForHold, pbForBuy, pbImplied, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| bv Sep-28E', n2(bvSep28), 'mult', pbMult, '| NAV x-check', n0(mv('sotp').value), 'navPs', n1(N.now.navPs));
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'tax', TXB.map(t => t.rate), 'wantOT', wantOT, 'street', tps.join(','), 'median', medTp, 'avg', n0(avgTp), nBuy, nHold, nSell);
  console.log('P/B needed: HOLD', n2(pbForHold), 'BUY', n2(pbForBuy), 'implied now', n2(pbImplied));
  [...SENS_PB, ...SENS_NAV].forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
