// Star Health report, part 5b: cross-checks (residual income, scenarios) and risks / honest summary.
const X = require('./STARHEALTH.ctx');
const { V, SC, AS, n0, n1, pc, price, mv, rating, pem, epsSep28, VAR, VAR2, buyBelow, sellAbove } = X;
const ri = mv('ri');
const p24 = VAR[2];

const blocks = [
  { h: 'Cross-checks' },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${X.n2(epsSep28)} × ${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['Residual income', 'Cross-check', `Ind AS book ₹{{dcf.book|num}} (Mar-27E) + value of returns above a {{dcf.ke|pct}} cost of equity; sustainable ROE ${AS.valuation.sustainableRoe}%`, '{{dcf.blend.methods.1.value|num}}', `${pc(ri.vsTarget)}`, '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**The residual-income check disagrees, and we say so.** On a ${AS.valuation.sustainableRoe}% long-run ROE and a {{dcf.ke|pct}} cost of equity, intrinsic value is ₹${n0(ri.value)}, ${pc((ri.value / price - 1) * 100)} vs the price; the market price already implies a long-run ROE of about {{dcf.impliedRoe|pct}}. Emkay's residual income reaches ₹700 by assuming profit grows ~20% a year to FY38. The P/E target therefore rests on the market continuing to pay for growth: ROE has to climb to the high teens and stay there for the BUY to be backed by fundamentals rather than by the multiple.` },
  { h: 'Scenarios' },
  { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['', 'Bear', 'Base', 'Bull'], rows: [
    ['GWP growth FY27-29E', `${AS.gwpGrowth.map(g => g - 4).join(' / ')}%`, `${AS.gwpGrowth.join(' / ')}%`, `${AS.gwpGrowth.map(g => g + 3).join(' / ')}%`],
    ['Combined ratio', '{{scen.bear.combinedRatio.1|pct}}', '{{F.combinedRatio.1|pct}}', '{{scen.bull.combinedRatio.1|pct}}'],
    ['FY28E EPS (₹)', '{{scen.bear.eps.1|n2}}', '{{F.eps.1|n2}}', '{{scen.bull.eps.1|n2}}'],
    ['P/E multiple', `${pem.bear}x`, `${pem.base}x`, `${pem.bull}x`],
    { hl: true, cells: ['**Target (₹)**', '**{{scen.bear.tp|num}}**', '**{{dcf.tp|num}}**', '**{{scen.bull.tp|num}}**'] },
    ['vs price', '{{scen.bear.upside|chg}}', '{{dcf.upside|chg}}', '{{scen.bull.upside|chg}}'],
    ['Story', SC.bear.narrative, 'Claims ratio near Q1FY27, growth easing to mid-teens, 8% yield', SC.bull.narrative],
  ], source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks and summary', title: `What you buy, what you pay: a recovering retail health franchise at ${n1(X.peSep)}x Sep-28E earnings; ${rating} on the rule, with a regime-break flag`,
  blocks: [
    { exhibit: { type: 'table', title: 'Risks', head: ['Risk', 'What would happen', 'Signpost'], wide: [1, 2], rows: [
      ['Claims inflation', 'Each point of claims ratio is ~₹180 cr of FY28E profit after tax (~10%)', 'Q2FY27 claims ratio (seasonal peak); senior-citizen pricing'],
      ['Investment marks', 'Each point of portfolio yield is ~₹195 cr of FY28E profit (~11%); equity is 18% of investments', 'Equity markets; Q4FY26 showed a ₹558 cr hit in one quarter'],
      ['Regulation', 'Revised EoM rules, claim-settlement rules, the open show-cause notice on claims practices', 'IRDAI orders and circulars'],
      ['Ownership overhang', 'WestBridge (~40%) reportedly exploring an exit: a block or a change of control', 'Exchange filings; any IRDAI approval for a transfer of shares'],
      ['Trust and data', 'Another breach or claims controversy would hit renewals (persistency 102% in Q1FY27)', 'Renewal ratio, complaint ratios'],
      ['Competition', 'Multi-line insurers and Niva Bupa price aggressively for the same retail customers', 'Market share (31.3% FY26)'],
    ], source: 'GAM Research' } },
    { p: `**What you buy:** the leader in Indian retail health insurance, growing premiums ~19% with its own agents, whose underwriting turned profitable again in FY26 and Q1FY27. **What you pay:** ₹${price}, ${n1(X.peSep)}x our Sep-28E EPS and 3.3x Ind AS book (Mar-2026). **Our view:** the house rule gives **{{dcf.tp|inr}} (${rating})**; the street (median ₹${n0(X.medAll)}; ₹${n0(X.medPost)} after Q1) is a little lower. The rule leans on the 2022-25 multiples; on the post-break window from Apr-2024 the stock is worth ₹${n0(p24.tp)} (${p24.rating}). **Triggers:** Q2FY27 results (due by mid-November 2026), the claims ratio through the monsoon quarter, IRDAI's EoM rules, and any filing on WestBridge's stake. **How we would act:** BUY below ₹${n0(buyBelow)} on our target; we would cut to HOLD if the claims ratio returns above ~69% or the market keeps the stock at ~16x through FY27 results; SELL only above ₹${n0(sellAbove)}.` },
  ],
};

module.exports = { blocks, risks };
