// Max Financial Services report, part B-6: valuation (method, parts, discount derivation, sensitivities, cross-checks, scenarios).
const X = require('./MFSL.ctx');
const { C, D, V, SC, AS, n0, n1, n2, price, sh, ps, P, VP, all, hist, now, medAll, medPre, medPost, post, derived, tpAt, up, chg, sens, beDisc, beBuy, rating, qlab, ASOF_TXT, ownPev, sectorMove, xMult, xVal, streetVal, evJun26, evJun27, evMar28, sNow, cNow, ltvT, peerMed, med, ST, PS } = X;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const rowD = r => [qlab(r.d), n0(r.px), `${n2(r.s * 100)}%`, n0(r.ev), `${n2(r.ppm)}x`, n0(r.ltv), n0(r.mcap), `${n2(r.pev)}x`, `${n1(r.disc)}%`];
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const S = [
  sens('**Base case**', {}, `Median of 22 points since Jun-2021, ${derived.base}%`),
  sens(`Discount at today's level, ${n1(now.disc)}%`, { d: now.disc }, 'Today\'s premium to look-through value held (bull case)'),
  sens(`Median Jun-2021 to Sep-2024, ${n1(medPre)}%`, { d: medPre }, 'Before the break (bear case)'),
  sens(`Since Dec-2024 (${post.length} points): median ${n1(medPost)}%`, { d: medPost }, '**Regime-break flag.** MFSL re-rated against the listed insurers as they de-rated and the merger route opened. **Changes the rating**'),
  sens('No discount (merger on look-through terms)', { d: 0 }, 'What the merger would do if it closed by the target date'),
  sens('Discount 20%', { d: 20 }, 'The cut we use for listed stakes inside operating companies'),
  ...[7, 10, 15].map(d => sens(`Street discount ${d}%`, { d }, { 7: 'PL Capital', 10: 'Emkay', 15: 'Systematix (press summary)' }[d])),
  ...PS.map((k, i) => sens(`Axis Max Life at ${NM[k]}'s P/EV (${n2(now.pp[i])}x)`, { pev: now.pp[i] }, 'One insurer instead of the median')),
  sens(`Peers' P/EV halfway back to their medians (${n2((now.ppm + med(peerMed)) / 2)}x)`, { pev: (now.ppm + med(peerMed)) / 2 }, 'A partial sector re-rating'),
  sens('EV growth 14% instead of 17%', { ev: evJun26 * 1.14 }, 'FY26-like year (GST hit)'),
  sens('EV not rolled forward (Jun-26 EV)', { ev: evJun26 }, 'Value today, as our other holdco reports do'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: Axis Max Life at the listed insurers' P/EV, less a ${derived.base}% discount, gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: `Every broker that discloses a method values MFSL as its share of Axis Max Life\'s embedded value times a P/EV (or an appraisal value that comes to the same), less a holding-company discount. We use the same structure with our house holding-company rule (PLAYBOOK §4; our Bajaj Holdings and Tata Investment reports): **the asset at market, less one discount taken from the stock\'s own history.** Axis Max Life has no market price, so we mark it at the median P/EV of the three listed private life insurers on ${ASOF_TXT} (${n2(now.ppm)}x), the closest thing to a market price. The discount is the median of MFSL\'s own discount to that look-through value since April 2021. For a 12-month target we apply it to the EV the market will know in September 2027 (June 2027, ₹${n0(evJun27)} cr at 17% growth). We show no P/E or cash-flow valuation: MFSL\'s profit is a poor measure of a life insurer and its cash flow is almost nil.` },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'MFSL Q1FY27 investor release; NSE closes 30-Sep-2026; GAM Research' } },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'MFSL\'s discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'MFSL (₹)', 'Stake', 'EV known', 'Peers\' P/EV', 'Look-through', 'Market value', 'MFSL P/EV', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 22 points**', '', '', '', '', '', '', `**${n2(ownPev)}x**`, `**${n1(medAll)}%**`] }],
      source: 'BSE bhavcopies (quarter-ends), NSE close (30-Sep-2026); EV = latest published before the date plus Axis capital put in since; look-through = stake × EV × peers\' median P/EV + holdco cash; MFSL P/EV = market value ÷ (stake × EV + cash); GAM Research' } },
    { p: `From March 2022 to September 2024 MFSL traded 17-38% below its look-through value (median before Oct-2024 ${n1(medPre)}%). From December 2024 the gap closed and turned into a premium: the listed insurers de-rated while MFSL held, and in 2025-26 the merger route opened. Over the whole window the median is ${n1(medAll)}%. **We use ${derived.base}%**, as the rule requires. Today the stock is at a ${n1(-now.disc)}% premium.` },
    { callout: `**Regime-break flag (1-Dec rule).** MFSL\'s discount moved from 17-38% (2022-Sep 2024) to between −17% and +11% (Dec-2024 onwards). If the merger closes, a holdco discount stops existing, and the post-break median (${n1(medPost)}%) would give ₹${n0(tpAt({ d: medPost }))}, a HOLD. We publish the rule\'s answer and show that window as a sensitivity row. **The value we would underwrite is ₹${n0(tpAt({ d: 0 }))}-${n0(tpAt({ d: medPost }))} (no discount to the post-break premium), a HOLD**, because the merger is approved in principle and the holdco layer is likely to go; the SELL comes from the rule giving weight to 2022-24.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the SELL? Not very.** It turns to HOLD if the discount is below ${n1(beDisc)}% (base ${derived.base}%), and to BUY only at a premium of ${n1(-beBuy)}% or more. It also turns to HOLD if the listed insurers\' P/EV recovers by ${n1(((0.95 * price * sh - cNow * (1 - derived.base / 100)) / (sNow * evJun27 * (1 - derived.base / 100)) / now.ppm - 1) * 100)}% with the discount unchanged.` },
    { h: 'Step 4: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**Sum of the parts (target)**', `Peers\' ${n2(now.ppm)}x on Jun-27E EV, less ${derived.base}%`, '**{{dcf.tp|num}}**', '—'],
      ['Own P/EV × sector move', `MFSL\'s own median P/EV since 2021 ${n2(ownPev)}x × peers\' move ${chg(sectorMove * 100)} = ${n2(xMult)}x on Jun-27E attributable EV`, n0(xVal), chg((xVal / V.tp - 1) * 100)],
      ['Street method', `2.0x Mar-28E EV (₹${n0(evMar28)} cr) × ${n2(sNow * 100)}% less 10%`, n0(streetVal), chg((streetVal / V.tp - 1) * 100)],
      ['Street median target', `${ST.brokers.length} brokers, standing on 30-Sep-2026`, n0(ST.median), chg((ST.median / V.tp - 1) * 100)],
    ], source: 'GAM Research; broker notes as dated' } },
    { p: `The "own P/EV × sector move" form (our house P/E rule applied to EV, the route we were asked to check) gives a lower value: MFSL\'s own P/EV has fallen far less than the peers\', so applying the full ${n1(-sectorMove * 100)}% sector de-rating to its median overstates the fall. We prefer the holdco form because it marks the asset at today\'s market and measures the holdco gap against the peers on each date. Both give SELL. The street\'s method gives a value above the price only because it uses 2.0x on EV 18 months out.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Axis Max Life EV +17% to June 2027 at the peers\' ${n2(now.ppm)}x; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by peers\' P/EV and discount (₹ a share, Jun-27E EV)', head: ['Discount', '1.2x', '1.5x', `${n2(now.ppm)}x (today)`, '2.0x', '2.5x'], rows: [derived.bull, Math.round(medPost), 0, derived.base, derived.bear].map(d => [`${d}%`, ...[1.2, 1.5, now.ppm, 2.0, 2.5].map(pev => n0(tpAt({ d, pev })))]), source: 'GAM Research' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
