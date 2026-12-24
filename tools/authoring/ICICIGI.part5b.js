// ICICI Lombard report, part 5b: cross-checks (residual income, scenarios) and risks / honest summary.
const X = require('./ICICIGI.ctx');
const { V, SC, AS, n0, n1, pc, price, mv, rating, pem, epsSep28, VAR, buyBelow, sellAbove } = X;
const ri = mv('ri');
const RS = require('../../data/raw/ICICIGI/research/assumptions.json').scenarios; // raw deltas (the model keeps only outputs)
const strict = VAR[0];

const blocks = [
  { h: 'Cross-checks' },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${X.n2(epsSep28)} × ${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['Residual income', 'Cross-check', `Book ₹{{dcf.book|num}} (Mar-27E) + value of returns above a {{dcf.ke|pct}} cost of equity; sustainable ROE ${AS.valuation.sustainableRoe}%`, '{{dcf.blend.methods.1.value|num}}', `${pc(ri.vsTarget)}`, '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**The residual-income check disagrees, and we say so.** On a ${AS.valuation.sustainableRoe}% long-run ROE (the FY24-26 average, a little lower) and a {{dcf.ke|pct}} cost of equity, intrinsic value is ₹${n0(ri.value)}, ${pc((ri.value / price - 1) * 100)} vs the price; the price already implies a long-run ROE of about {{dcf.impliedRoe|pct}}, above anything ICICI Lombard has earned except FY25. Emkay's residual-earnings model reaches ₹1,900 by assuming earnings grow 13% a year to FY30E and 17% a year from FY30E to FY40E. Like the market, our P/E target pays for long-duration growth that the book-and-ROE arithmetic alone does not support.` },
  { h: 'Scenarios' },
  { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['', 'Bear', 'Base', 'Bull'], rows: [
    ['GWP growth FY27-29E', `${AS.gwpGrowth.map(g => g + RS.bear.gwpGrowthDelta).join(' / ')}%`, `${AS.gwpGrowth.join(' / ')}%`, `${AS.gwpGrowth.map(g => g + RS.bull.gwpGrowthDelta).join(' / ')}%`],
    ['Combined ratio FY28E', '{{scen.bear.combinedRatio.1|pct}}', '{{F.combinedRatio.1|pct}}', '{{scen.bull.combinedRatio.1|pct}}'],
    ['FY28E EPS (₹)', '{{scen.bear.eps.1|n2}}', '{{F.eps.1|n2}}', '{{scen.bull.eps.1|n2}}'],
    ['P/E multiple', `${pem.bear}x`, `${pem.base}x`, `${pem.bull}x`],
    { hl: true, cells: ['**Target (₹)**', '**{{scen.bear.tp|num}}**', '**{{dcf.tp|num}}**', '**{{scen.bull.tp|num}}**'] },
    ['vs price', '{{scen.bear.upside|chg}}', '{{dcf.upside|chg}}', '{{scen.bull.upside|chg}}'],
    ['Story', SC.bear.narrative, 'Q1 one-offs do not recur; claims ratio back to ~71% by FY28E; no TP tariff hike; 8.3% yield', SC.bull.narrative],
  ], source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks and summary', title: `What you buy, what you pay: India's best-run general insurer at ${n1(X.peSep)}x Sep-28E earnings; ${rating} on the rule, HOLD on the strictest peer reading`,
  blocks: [
    { exhibit: { type: 'table', title: 'Risks', head: ['Risk', 'What would happen', 'Signpost'], wide: [1, 2], rows: [
      ['Claims and courts', 'Each point of combined ratio is ~₹215 cr of FY28E profit after tax (~7%); more court-driven TP reserving would recur', 'Q2-Q3FY27 claims ratio; motor TP judgments; any TP tariff notification'],
      ['Commercial pricing', 'Fire and engineering prices keep falling; large losses are not covered by price', 'Fire premium growth vs industry; large-loss disclosures'],
      ['Investment returns', 'Each 0.5 point of yield is ~₹260 cr of FY28E profit (~8%); equities are 18% of the book', 'Realised gains; the fair value change account'],
      ['Regulation', 'Revised EoM rules could reset commissions; 1/n and other rule changes move reported growth', 'IRDAI circulars'],
      ['Tax', '₹1,901 cr GST order (stayed) on co-insurance and reinsurance commission; ~11% of net worth if upheld in full', 'Bombay High Court hearings; GST Council circulars'],
      ['Health claims', 'Claims incidence has been elevated for two quarters; retail health growth brings newer, less seasoned business', 'Health loss ratio (83.5% in Q1FY27)'],
    ], source: 'GAM Research' } },
    { p: `**What you buy:** the largest and most consistently profitable private general insurer in India, ROE 17-19% for three years, a 2.7x solvency ratio and a diversified book, coming off its worst quarter since COVID. **What you pay:** ₹${price}, ${n1(X.peSep)}x our Sep-28E EPS and ${n1(X.pb26)}x Mar-2026 book. **Our view:** the house rule gives **{{dcf.tp|inr}} (${rating})**, a little above the street median (₹${n0(X.medAll)}); on GIC Re alone as the peer it is ₹${n0(strict.tp)} (${strict.rating}). **Triggers:** Q2FY27 results, any motor TP tariff revision, fire pricing in the next renewals, IRDAI's EoM rules. **How we would act:** BUY below ₹${n0(buyBelow)} on our target; we would cut to HOLD if the combined ratio stays above ~104% through FY27 without one-offs; SELL only above ₹${n0(sellAbove)}.` },
  ],
};

module.exports = { blocks, risks };
