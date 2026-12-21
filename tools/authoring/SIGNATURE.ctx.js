// Signatureglobal initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===== METHOD NOTE (read with the large-developer note at the top of DLF.ctx.js and the realty set in EMBDL.ctx.js) =====
// 1. STREET METHOD (dated notes, May-Aug 2026): two of the three brokers that have disclosed a method value Signature on a
//    multiple of the EBITDA EMBEDDED IN PRE-SALES (Axis Direct: 5.5x then 3.5x FY28E pre-sales EBITDA; ICICI Securities: 7x
//    embedded EBITDA, last seen Aug-2025). Motilal Oswal uses a project DCF (NAV Rs1,000, 12.6% WACC, no premium).
// 2. WHY NOT P/B (the DLF form). Tested honestly in SIGNATURE.mult.js and shown in the report. Book was Rs45-52 a share
//    until Mar-2026 (the company was loss-making to FY23 and books profit only at handover), then jumped to Rs132 when a
//    Rs1,267 cr gain on the RMZ joint venture was booked in one quarter. Forward P/B on exact book therefore runs from 31x
//    to 5x inside the window; its median (9.4x) describes neither period. Rule as written = a flagged cross-check row only.
// 3. WHY NOT PRICE-TO-NAV (the EMBDL form). EMBDL's management publishes a project surplus for the whole pipeline; Signature
//    does not. A NAV for past dates would need a dated selling price and margin for every parcel, which the company began
//    to give only recently, and land bought each year would make the NAV jump (DLF note, point 2).
// 4. WHY NOT P/E or EV/EBITDA ON REPORTED NUMBERS. Reported EBITDA was negative in FY24 and FY26 and P/E has been above 100x.
// 5. SO THE BASE IS THE STREET'S OWN FORM, DERIVED BY THE HOUSE RULE:
//       target = [ Sep-28E embedded EBITDA (half FY28E + half FY29E pre-sales x 35%)
//                  x ( own median EV / forward embedded EBITDA on all weekly closes, 1-Jan-2024 to 30-Sep-2026
//                      x (1 + realty set's P/B move over the same window, exact book, all eight names) ), to the half-turn
//                  - net debt at 30-Jun-2026 ] / shares.
//    EV = price x shares + the latest reported net debt (company definition). Forward embedded EBITDA = the company's own
//    figure for the year ending next March (FY24 Rs2,326 cr, FY25 Rs3,600 cr, FY26 Rs2,890 cr; disclosed each year since the
//    Q3FY24 presentation), and our pre-sales x 35% for FY27E. Listed 27-Sep-2023: window starts 1-Jan-2024 (three months
//    skipped, as LODHA and ANTHEM). Short window, so the peers' move is over the SAME window (HYUNDAI / EMBDL precedent).
//    Bull / bear = 75th / 25th percentile x the same factor, on bull / bear pre-sales. No blend, no growth uplift.
// 6. The RMZ joint-venture stake stays inside the multiple (the market paid the same multiple when the company owned all
//    of that land); adding it separately is a sensitivity row. Net debt is the last reported figure, not a forecast.
// 7. NAV at 1.0x (SIGNATURE.nav.js) is the cross-check. ENGINE: no developer working-capital model, neutralised with
//    otherTreasury (EMBDL / DLF); engine net cash, cash flow and DCF are not shown. Realty factor: all eight names
//    (-20.2% over the window); "without GODREJPROP and BRIGADE" and "no sector factor" are sensitivity rows (brief, 17-Dec).
// =========================================================================================================================
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./SIGNATURE.mult'), N = require('./SIGNATURE.nav');
const { fs, path, RD, D, ASJ, M, SH, price, MULT, OWN, OWN12, PBF, eeSep28, psSep28, tpOf, rnd5, rHalf, up, ndNow, PBM, PB } = X;
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8')), C = N.C, SG = rd('segments.json');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', b = A.labels.length - 1, mcap = price * SH;
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, fx = s => String(s).replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ');
const SRC = 'Company investor presentations and earnings calls (Q4FY26, Q1FY27); annual report FY26; CARE Ratings (22-Sep-2026); Screener.in (consolidated); GAM Research';
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k), bvSep28 = mv('pb').metric;

// ---- Values the assumptions file must carry (node tools/authoring/SIGNATURE.ctx.js --sync; a build warns if they drift).
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];
const cs = ['base', 'bull', 'bear'], eeC = c => eeSep28(c === 'base' ? null : c), r1 = v => Math.round(v * 10) / 10;
const wantEV = Object.fromEntries(cs.map(c => [c, r1(MULT[c] * eeC(c))]));
const AF = path.join(RD, 'assumptions.json'), VP = ASJ.valuation.parts, PBm = ASJ.valuation.blend.methods[1];
const drift = Math.abs(ASJ.otherTreasury.base - wantOT) > 0.5 || cs.some(c => Math.abs(VP[0].adj[c] - wantEV[c]) > 0.06 || Math.abs(PBm.multiple[c] - PBM[c]) > 0.001 || VP[1].adj[c] !== -ndNow);
if (process.argv.includes('--sync')) {
  ASJ.otherTreasury.base = wantOT; VP[0].adj = wantEV; VP[1].adj = Object.fromEntries(cs.map(c => [c, -ndNow])); PBm.multiple = PBM;
  VP[0].metricLabel = `${MULT.base}x Sep-28E embedded EBITDA of Rs${n0(eeSep28())} cr (pre-sales Rs${n0(psSep28())} cr x 35%). Bull ${MULT.bull}x on Rs${n0(eeC('bull'))} cr; bear ${MULT.bear}x on Rs${n0(eeC('bear'))} cr`;
  VP[0].note = `Own median EV / forward embedded EBITDA on ${OWN.n} weekly closes since 1-Jan-2024 (${OWN.med.toFixed(2)}x) x realty peers' P/B move over the same window (${PBF.f.toFixed(1)}%), to the half-turn.`;
  ASJ.valuation.blend.methods[0].why = 'Two of the three brokers that disclose a method value Signature on a multiple of the EBITDA embedded in pre-sales (Axis Direct, ICICI Securities); Motilal Oswal uses a project DCF. Reported profit lags sales by three to four years and book value tripled on a one-off gain, so P/E and P/B have no usable history. The multiple is the stock\'s own median since 1-Jan-2024 x the realty peers\' move over the same window.';
  PBm.why = `Rule as written, shown for reference and not used: own median price to next March's book since 1-Jan-2024 (${PB.med.toFixed(2)}x; range ${PB.min.toFixed(1)}x to ${PB.max.toFixed(1)}x) x the same peer move. Book went from Rs52 to Rs132 a share in one quarter on the RMZ gain, so the median describes neither period.`;
  fs.writeFileSync(AF, JSON.stringify(ASJ, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'EV', JSON.stringify(wantEV), 'pb', JSON.stringify(PBM), '(rebuild the model)');
} else if (drift) console.warn('SIGNATURE: assumptions.json differs from the derived values; run node tools/authoring/SIGNATURE.ctx.js --sync, then rebuild the model');
if (!drift && rnd5(tpOf(MULT.base)) !== V.tp) throw new Error(`SIGNATURE: ${MULT.base}x does not reproduce the engine target ${V.tp} (ours ${rnd5(tpOf(MULT.base))})`);

// ---- Sensitivity rows: one input changed at a time.
const row = (name, v, why) => { const t = rnd5(v); return { name, t, up: up(t), rating: ratingFor(up(t)), why }; };
const mRow = (name, m, why, e) => row(name, tpOf(m, e ?? eeSep28()), why), flat = ASJ.preSales.FY27E, fy26ps = D.evHistory.preSales.FY26;
const eeMapAt = ps27 => ({ ...X.EE, 2027: ps27 * 0.35 }), medAt = ps27 => X.stats(X.serOf(X.WIN, eeMapAt(ps27)).map(x => x[1])).med;
const SENS = [
  mRow('**Base case**', MULT.base, `Own median ${n2(OWN.med)}x × (1 ${chg(PBF.f)}) = ${n2(X.RAW)}x → ${n1(MULT.base)}x on ₹${n0(eeSep28())} cr`),
  mRow(`Today's multiple (${n2(OWN.now)}x on FY27E)`, OWN.now, 'No re-rating: the value then rises only with pre-sales'),
  mRow(`Last 12 months only (median ${n2(OWN12.med)}x × ${chg(PBF.f12)})`, rHalf(OWN12.med * (1 + PBF.f12 / 100)), '**Window flag.** The multiple has stepped down each year since listing'),
  mRow(`Peers without Godrej Properties and Brigade (${chg(PBF.exIss)})`, X.mOf(OWN.med, PBF.exIss), 'Both raised equity in 2024, which lifted their book and lowered their P/B'),
  mRow(`Peers without Phoenix Mills (${chg(PBF.exPhx)})`, X.mOf(OWN.med, PBF.exPhx), 'Phoenix is a mall owner'),
  mRow('No sector factor', rHalf(OWN.med), 'Own median alone'),
  mRow(`Lower quartile of own history (${n2(OWN.p25)}x)`, MULT.bear, 'Bear-case multiple on base pre-sales'),
  mRow('Pre-sales flat at the FY26 level (₹8,250 cr)', X.mOf(medAt(fy26ps)), 'No growth at all; own median recomputed on the lower FY27 figure', fy26ps * 0.35),
  mRow('Pre-sales at management guidance (bull path)', MULT.base, '₹10,000 cr in FY27, then +15% and +10%', eeSep28('bull')),
  mRow('Embedded margin 30%, not 35%', MULT.base, 'Selling prices slip or costs rise by five points of sales value', psSep28() * 0.30),
  row('RMZ joint-venture stake added at book (₹1,293 cr)', tpOf(MULT.base) + N.JV / SH, 'We keep it inside the multiple; this row counts it on top'),
  row('**Our NAV at 1.0x (cross-check)**', N.now.navPs, 'Book value plus the present value of profit not yet booked; nothing for future land'),
  row('NAV without the homes still to be launched', N.navOf({ fwd: false }).navPs, 'Only what is already launched, plus book value'),
  row('NAV with selling prices 10% lower on unsold homes', N.bearN.navPs, 'Costs unchanged'),
  row(`P/B, rule as written (${n2(PBM.base)}x × Sep-28E book ₹${n0(bvSep28)})`, PBM.base * bvSep28, '**Not usable.** Forward P/B ran from 31x to 5x in the window (see text)'),
];

// ---- Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = X.med(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const STV = ST.filter(s => !/Kotak/.test(s.broker)), medTpEx = X.med(STV.map(s => s.tp)), BK = name => ST.find(s => s.broker.startsWith(name));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const mForHold = X.multFor(price * (1 + RULE.sell / 100)), mForBuy = X.multFor(price * (1 + RULE.buy / 100)), mImplied = X.multFor(price);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
module.exports = { ...X, X, N, C, SG, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, b, mcap, n0, n1, n2, chg, fx, SRC, BM, mv, bvSep28, SENS, row, mRow, ST, STV, tps, medTp, medTpEx, avgTp, BK,
  rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, mForHold, mForBuy, mImplied, shortDate, eeC, wantOT };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, 'tp', V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| mult', MULT, 'NAV', n1(N.now.navPs), '| street', tps.join(','), 'median', medTp, 'ex-Kotak', medTpEx);
  console.log('mult needed: HOLD', n2(mForHold), 'BUY', n2(mForBuy), 'implied on Sep-28E', n2(mImplied), '| eps', F.eps.map(n1), 'bvps', F.bvps.map(n1), 'pb x-check', n0(mv('pb').value));
  SENS.forEach(s => console.log(' ', String(s.t).padStart(5), chg(s.up).padStart(7), s.rating.padEnd(5), s.name));
}
