// DOMS report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in DOMS.part5v.js
// (re-exported here) and its tail (scenarios, DCF, risks) in DOMS.part5b.js.
const X = require('./DOMS.ctx');
const { D, F, A, AS0, n0, n1, pc, ST, withTp, medTp, medPost, pl, axis, isec, nb, jm, ant, price, shortDate, SB, FY26, OI, OI_PARTS, b } = X;
const V5 = require('./DOMS.part5v');
const dv = (a, c) => pc((a / c - 1) * 100), gr = (a, c) => `+${n1((a / c - 1) * 100)}%`, base = A.sales[b], mg = (e, s) => `${n1(e / s * 100)}%`;
const P = pl, AX = axis;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E; ${dv(F.eps[1], P.eps.FY28E)} vs PL Capital and ${dv(F.eps[1], AX.eps.FY28E)} vs Axis in FY28E: same growth, lower other income, a slower margin recovery than PL`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; EBITDA before other income)', head: ['', 'GAM FY27E', 'PL FY27E', 'Axis FY27E', 'GAM FY28E', 'PL FY28E', 'Axis FY28E', 'GAM FY29E', 'Axis FY29E'], rows: [
      ['Revenue', '{{F.sales.0|num}}', n0(P.sales.FY27E), n0(AX.sales.FY27E), '{{F.sales.1|num}}', n0(P.sales.FY28E), n0(AX.sales.FY28E), '{{F.sales.2|num}}', n0(AX.sales.FY29E)],
      ['  growth', '{{F.salesGrowth.0|chg}}', gr(P.sales.FY27E, base), gr(AX.sales.FY27E, base), '{{F.salesGrowth.1|chg}}', gr(P.sales.FY28E, P.sales.FY27E), gr(AX.sales.FY28E, AX.sales.FY27E), '{{F.salesGrowth.2|chg}}', gr(AX.sales.FY29E, AX.sales.FY28E)],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(P.ebitda.FY27E), n0(AX.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(P.ebitda.FY28E), n0(AX.ebitda.FY28E), '{{F.ebitda.2|num}}', n0(AX.ebitda.FY29E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', mg(P.ebitda.FY27E, P.sales.FY27E), mg(AX.ebitda.FY27E, AX.sales.FY27E), '{{F.ebitdaMargin.1|pct}}', mg(P.ebitda.FY28E, P.sales.FY28E), mg(AX.ebitda.FY28E, AX.sales.FY28E), '{{F.ebitdaMargin.2|pct}}', mg(AX.ebitda.FY29E, AX.sales.FY29E)],
      ['Net profit (attributable)', '{{F.pat.0|num}}', n0(P.pat.FY27E), n0(AX.pat.FY27E), '{{F.pat.1|num}}', n0(P.pat.FY28E), n0(AX.pat.FY28E), '{{F.pat.2|num}}', n0(AX.pat.FY29E)],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${P.eps.FY27E.toFixed(1)}**`, `**${AX.eps.FY27E.toFixed(1)}**`, '**{{F.eps.1|n1}}**', `**${P.eps.FY28E.toFixed(1)}**`, `**${AX.eps.FY28E.toFixed(1)}**`, '**{{F.eps.2|n1}}**', `**${AX.eps.FY29E.toFixed(1)}**`] },
      ['GAM vs broker, EPS', '', dv(F.eps[0], P.eps.FY27E), dv(F.eps[0], AX.eps.FY27E), '', dv(F.eps[1], P.eps.FY28E), dv(F.eps[1], AX.eps.FY28E), '', dv(F.eps[2], AX.eps.FY29E)],
    ], source: 'PL Capital (4-Aug-2026); Axis Securities (5-Aug-2026); GAM Research. No published consensus EPS standing on 30-Sep was available to us' } },
    { bullets: [
      `**Revenue.** Two segments (AR FY26 note 41): Stationery +${AS0.segmentBuild.stationery.growth.join('% / +')}% and Hygiene +${AS0.segmentBuild.hygiene.growth.join('% / +')}%, giving +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (CAGR ${n1(X.revCagr)}%). Q1FY27 was +19.2%; guidance 18-20%; the new building adds volume from H2. Brokers are at +19.5-22% a year: the same story.`,
      `**Margin.** {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: below PL Capital (14.2% / 16.8%), above Axis (13.4% / 14.1% / 14.9%). Our FY28E assumes the next round of price increases lands and inputs stop rising, but keeps new-plant fixed costs and a growing Hygiene mix.`,
      `**Other income** is built from sourced parts, not held flat: ₹${n1(OI[0].total)} cr a year = ${AS0.treasuryYield[0]}% on ₹${OI_PARTS.cash} cr of working cash and bank balances (₹${n1(OI[0].cash)} cr) + other interest ₹${OI_PARTS.otherInterest} cr + foreign-exchange gain at the FY26 level ₹${OI_PARTS.fx} cr + miscellaneous ₹${OI_PARTS.misc} cr (AR FY26 note 28). FY26 was ₹${n1(FY26.otherIncome)} cr, of which ₹${n1(FY26.otherIncomeNote.depositInterest)} cr was interest on IPO deposits that have since been spent on capex; the twelve months to Jun-26 were ₹${n1(X.oiTtm)} cr. The engine's own treasury yield adds nothing because DOMS is in net debt (−₹${n0(-OI[0].open)} cr at Mar-26 on the engine's basis). Brokers carry ~₹20 cr: that is ~₹1 of EPS of our gap to PL.`,
      `**Below EBITDA:** depreciation ₹${n0(F.dep[0])} / ${n0(F.dep[1])} / ${n0(F.dep[2])} cr (the street ₹106-128 cr), interest ₹${F.interest.join(' / ')} cr (falling as debt is repaid), and a 28.5% tax-plus-minorities line (tax ~25.7% + minorities ~4% of profit).`,
      `**Growth.** EPS {{F.epsGrowth.0|chg}} / {{F.epsGrowth.1|chg}} / {{F.epsGrowth.2|chg}}: ${n1(X.epsCagr)}% a year from FY26's ₹${A.eps[b]}. Per-share figures use ${X.n2(X.SHARES)} cr shares (FY26 attributable profit ÷ EPS), within 0.01% of the 6.07 cr in issue at 30-Sep.`,
      '**What would make us wrong (upside):** crude falls back in H2FY27, prices go up again without share loss, the new plant fills faster, Reynolds adds volume rather than replacing DOMS pens, F.I.L.A. orders recover. **Downside:** costs stay high and DOMS keeps holding prices, a slower plant ramp, Uniclan losses, a weak back-to-school season.',
    ] },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}; ₹${n0(medPost)} for the three notes after Q1FY27); all positive, mostly BUY; P/E at 50-55x forward EPS in the latest notes`,
  blocks: [
    { p: `Coverage is thin (DOMS is "not a very highly covered industry", as the CFO put it) and uniformly positive. After the Q1FY27 results: **PL Capital** BUY ₹${P.tp} (4-Aug; 50x FY28E EPS, cut from ₹2,850 as it lowered FY27E/FY28E EPS by 13%/5%; "prioritising market share over margins"), **Axis Securities** BUY ₹${AX.tp} (5-Aug; 55x Jun-28E EPS, cut from ₹2,920; EBITDA estimates −6%/−12%) and **ICICI Securities** BUY ₹${isec.tp} (5-Aug, per Trendlyne; a DCF in its earlier notes, implied 43x FY28E in March). Earlier: **Nirmal Bang** BUY ₹${nb.tp} (17-Apr; channel check: ~30% of pencils, capacity-constrained), **JM Financial** Add ₹${jm.tp} (Nov-2025; an aggregator shows Neutral ₹2,700 in June 2026, which we could not confirm) and **Antique** BUY ₹${ant.tp} (initiation, Dec-2025, DCF). The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} against ₹${n0(price)}); the three post-Q1 notes average ~₹${n0(X.postQ1.reduce((t, s) => t + s.tp, 0) / X.postQ1.length)}. The street's case is capacity-led ~20% growth and a margin back at 16-17% by FY28; the debate is how fast. Our target is close to the post-Q1 notes; the difference is that our multiple is derived (own history × the FMCG de-rating), theirs are judgement calls at 50-55x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(X.rup)), source: 'Call transcripts, broker notes and filings to 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { forecasts, street, valuation: V5.valuation };
