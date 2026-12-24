// Cholamandalam Financial Holdings report, part B-6: valuation (method, sum of the parts, discount derivation, sensitivities,
// P/E cross-check on consolidated EPS, scenarios).
const X = require('./CHOLAHLDNG.ctx');
const { C, D, V, SC, n0, n1, n2, price, sh, ps, P, VP, pCms, ltv, all, hist, now, medAll, medHist, medPre, medPost, medListed, p25, maxD, minD, weekly, wkMed, wkPre, wkPost, derived, tpAt, up, chg, sens, beDisc, beBuy, peSer, peV, peDer, peVal, eps28, med, rating, qlab, ASOF_TXT, X0, CIFC_TP, CS } = X;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const rowD = r => [qlab(r.d), n0(r.px), n0(r.c), n0(r.cifc), n0(r.cms), n0(r.oth), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const CM = C.cms;
const S = [
  sens('**Base case**', {}, `Median of 22 points since Jun-2021, ${derived.base}% (${n2(medAll)}% unrounded)`),
  sens(`Discount stays at today's ${n1(now.disc)}%`, { d: now.disc }, 'Nothing changes. Used in the bear case'),
  sens(`25th percentile of the 22 points, ${n1(p25)}%`, { d: p25 }, 'Used in the bull case'),
  sens(`Since Dec-2024 (8 points): median ${n1(medPost)}%`, { d: medPost }, '**Regime-break flag.** The window after the 2024-25 holding-company re-rating; the discount has widened in every quarter since Jun-2025'),
  sens(`Before the re-rating, ${n1(medPre)}% (Jun-2021 to Sep-2024)`, { d: medPre }, 'The older window'),
  sens(`Weekly median since Apr-2021, ${n1(wkMed)}%`, { d: wkMed }, `${weekly.length} weekly Screener prices; Chola MS and other assets interpolated`),
  sens('HDFC Securities 2021 average, 37%', { d: 37 }, 'Dec-2019 to Jul-2021 average from its initiation; five years old'),
  sens('Discount 20%', { d: 20 }, 'The cut we use for listed stakes inside operating companies; never seen at a quarter-end here'),
  sens(`CIFCL at our ₹${n0(CIFC_TP)} target`, { c: CIFC_TP }, 'Our CIFCL rating is BUY'),
  sens('CIFCL 10% lower', { c: X0.CHOLAFIN * 0.9 }, 'Market move'),
  sens('Chola MS at 28x (ICICI Direct\'s Bajaj General multiple)', { cms: pCms.value * 28 / 25 }, 'Street range for an unlisted general insurer'),
  sens(`Chola MS at 25x FY25 profit (₹${CM.fy25.pat} cr)`, { cms: 0.6 * 25 * CM.fy25.pat }, 'Before the FY26 claims spike'),
  sens('Chola MS at 1.5x net worth', { cms: 0.6 * 1.5 * CM.q1fy27.netWorth }, 'A low multiple for a 10% ROE insurer'),
  sens('Chola MS at zero', { cms: 0 }, 'Listed stake and net assets only'),
  sens('Deduct tax on a sale of the CIFCL stake', { x: -0.125 * (CS * X0.CHOLAFIN - C.structure.stakes.cifcl.cost) }, 'Illustrative: 12.5% long-term gains tax on ~₹59,400 cr of gain; the history is measured before tax, so not used'),
];
const listedOnly = Math.round(CS * X0.CHOLAFIN * (1 - medListed / 100) / sh / 10) * 10;
S.push({ name: `CIFCL stake only, at its own median discount of ${n1(medListed)}%`, t: listedOnly, up: up(listedOnly), rating: X.ratingFor(up(listedOnly)), why: 'Ignores Chola MS and everything else' });

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the holdings less a ${derived.base}% discount give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value CFHL as a **sum of the parts**: the CIFCL stake at the 30-Sep-2026 close; 60% of Chola MS at the multiple brokers use for an unlisted general insurer; Chola MS Risk Services and other net assets at book; less one holding-company discount. The discount is the median of this stock\'s own discount since April 2021 (our house rule for holding companies; no sector factor). The last broker to initiate on CFHL, HDFC Securities in 2021, also used a sum of the parts with a holdco discount. We do not build a lender or insurer model here: our CIFCL report does the lender, and the insurer is valued on the street\'s multiple. We show no cash-flow valuation: CFHL\'s cash flow is a dividend that says little about the value of its stakes.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE closes on 30-Sep-2026; FY26 annual report; Q1FY27 presentation; Motilal Oswal (1-Aug-2026); GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The market value of CFHL is ₹${n0(now.mcap)} cr, so the discount on ${ASOF_TXT} was ${n1(now.disc)}%; against the CIFCL stake alone it was ${n1(now.discListed)}%. We do not deduct tax on a sale of the stakes: the company has no plan to sell, and the history below is measured the same way.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'CFHL (₹)', 'CIFCL (₹)', 'CIFCL stake', 'Chola MS (60%)', 'Other, net', 'Look-through', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 22 points**', '', '', '', '', '', '', '', `**${n1(medAll)}%**`] }],
      source: 'NSE bhavcopies; annual reports FY21-FY26. Chola MS at our base value scaled by its net worth (annual-report series, interpolated between Marches); "Other, net" = standalone net worth less the cost of the stakes (negative from 2021 to early 2023, while CFHL still had ₹50-150 cr of borrowings) plus Chola MS Risk Services' } },
    { p: `The discount ran ${n1(minD)}% to ${n1(maxD)}% at quarter-ends: 43-46% in 2021, 52-67% from March 2022 to June 2024 as CIFCL re-rated and CFHL did not keep up, 38-47% during the 2024-25 holding-company re-rating, then wider every quarter since June 2025 to ${n1(now.disc)}% now. Over the whole window the median is ${n1(medAll)}% (${n1(medHist)}% without the ${ASOF_TXT} reading; weekly prices give ${n1(wkMed)}%). **We use ${derived.base}%**, as the rule requires.` },
    { pair: [
      { type: 'line', title: 'Weekly discount since April 2021', unit: 'Discount to look-through value (%)', x: weekly.map(w => w[0]), series: [{ name: 'Discount', values: weekly.map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 30, max: 75, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bear, text: `Today ${derived.bear}%` }], source: 'Screener.in weekly prices; Chola MS and other assets interpolated between audited Marches; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case holdings)', x: [`${derived.bull}% (bull)`, `${Math.round(medPost)}% (since Dec-2024)`, `${n1(wkMed)}% (weekly)`, `${derived.base}% (base)`, `${derived.bear}% (bear, today)`, '65%'], series: [{ name: 'Value', values: [derived.bull, medPost, wkMed, derived.base, derived.bear, 65].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { p: `**Judged against today.** At ${n1(now.disc)}% the discount is wider than its median and close to the widest since March 2023. Two things explain much of the widening: CIFCL\'s price went sideways while holdcos de-rated after their 2024-25 run, and Chola MS had its worst year in the window. Neither changes what CFHL owns. A discount wider than the median is what makes the stock look cheap on our rule; it is also the trend, which is why our bear case simply holds today\'s level. **Regime-break flag:** the 2024-25 re-rating (median ${n1(medPost)}% since December 2024; weekly ${n1(wkPost)}%) is shown as a sensitivity row; before it, the weekly median was ${n1(wkPre)}%.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the HOLD? Not very, on the upside.** The base gives ${chg(up(tpAt()))}; it turns BUY if the discount settles below ${n1(beBuy)}% (the rule gives ${n2(medAll)}%), if Chola MS is worth its FY25 profit at 25x, or if CIFCL rises about 2%. It turns SELL only above a ${n1(beDisc)}% discount, wider than today. We publish the rule\'s answer and say plainly that it sits just under the BUY line.` },
    { h: 'Step 4: cross-check on consolidated P/E' },
    { pair: [
      { type: 'line', title: 'Price to next-year consolidated EPS since April 2021', unit: 'P/E (x)', x: peSer.map(x => x[0]), series: [{ name: 'Forward P/E', values: peSer.map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: peDer.base, text: `Median ${n1(med(peV))}x` }], source: 'Screener.in prices; consolidated EPS for owners (Screener), GAM estimates FY27-29E' },
      { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
        ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
        ['Consolidated P/E', 'Cross-check only', `${peDer.base}x × Sep-28E EPS of ₹${n0(eps28)} (own median ${n1(med(peV))}x; bull ${peDer.bull}x, bear ${peDer.bear}x)`, n0(peVal('base')), n0(peVal('bull')), n0(peVal('bear'))],
        { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' },
    ] },
    { p: `The P/E check gives more (₹${n0(peVal('base'))}), because it rolls two years of CIFCL profit growth forward at CFHL\'s own multiple, which the sum of the parts does not (CIFCL stays at today\'s price). Today CFHL trades at ${n1(price / X.eps[2027])}x FY27E consolidated EPS against a median forward P/E of ${n1(med(peV))}x. The gap is the same point as the bull case: if CIFCL delivers our forecasts and its price follows, CFHL is worth more. The P/E is computed outside our model (the model is standalone) and is not a weight in the target. **Two P/Es, two bases:** the cover\'s "implied P/E" (about ${n0(X.V.tp / X.F.eps[1])}x) divides our target by standalone FY28E EPS of ₹${n2(X.F.eps[1])}, the holdco\'s own dividend income, and says nothing about value; on consolidated Sep-28E EPS our target is ${n1(X.V.tp / eps28)}x.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', X.AS.scenarios.bull.narrative.replace(/Rs(?=[0-9])/g, '₹')], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `CIFCL at its 30-Sep-2026 price; Chola MS at 25x FY26 profit; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', X.AS.scenarios.bear.narrative.replace(/Rs(?=[0-9])/g, '₹')]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by CIFCL price and discount (₹ a share)', head: ['Discount', 'CIFCL −20%', '−10%', 'At 30-Sep', '+10%', '+20%'], rows: [derived.bull, Math.round(medPost), derived.base, derived.bear, 65].map(d => [`${d}%`, ...[0.8, 0.9, 1, 1.1, 1.2].map(f => n0(tpAt({ d, c: X0.CHOLAFIN * f })))]), source: 'GAM Research; other holdings at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
