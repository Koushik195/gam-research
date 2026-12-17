// JSW Holdings report, part B-6: valuation (method, sum of the parts, discount derivation, sensitivities, P/B cross-check, scenarios).
const X = require('./JSWHL.ctx');
const { C, V, SC, n0, n1, n2, price, sh, ps, P, VP, pJsw, pOthL, pUnq, pNoa, ltv, listed, all, hist, now, medAll, medHist, medPre, medPost, since26, medListed, weekly, wkMed, wkPre, wkPost, derived, tpAt, up, chg, sens, beDisc, beJs, pbSer, pbV, pbDer, pb, q, med, pbNow, rating, qlab, ASOF_TXT, mv, X0 } = X;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const rowD = r => [qlab(r.d), n0(r.px), n1(r.js), n0(r.stake), n0(r.othq), n0(r.nq), n0(r.noa), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const med26 = med(since26.map(r => r.disc)), listedOnly = Math.round(listed * (1 - medListed / 100) / sh / 10) * 10;
const S = [
  sens('**Base case**', {}, `Median since Apr-2021 (22 quarter-ends), ${derived.base}%`),
  sens(`Discount stays at today's ${n1(now.disc)}%`, { d: now.disc }, 'Nothing changes: today\'s price, rounded'),
  sens(`Median before the re-rating, ${n1(medPre)}% (Jun-2021 to Sep-2024)`, { d: medPre }, 'Used in the bear case'),
  sens(`Re-rating window, Dec-2024 to Sep-2026: median ${n1(medPost)}%`, { d: medPost }, '**Regime-break flag.** The 2024-25 holding-company re-rating; mostly reversed by Mar-2026'),
  sens(`Since Mar-2026 (three quarter-ends): ${n1(med26)}%`, { d: med26 }, 'After the re-rating unwound. Too short to use'),
  sens(`Weekly median since Apr-2021, ${n1(wkMed)}%`, { d: wkMed }, `${weekly.length} weekly prices; private holdings interpolated between Marches`),
  sens('Discount 20%', { d: 20 }, 'The cut we use for listed stakes inside operating companies. Seen here only briefly in 2025 (weekly low 14%); not a holding-company norm'),
  sens('JSW Steel at our ₹1,320 target', { js: 1320 }, 'Our JSW Steel rating is HOLD'),
  sens('JSW Steel at the street\'s ₹1,400', { js: 1400 }, 'Median broker target, as shown in our JSW Steel report'),
  sens('JSW Steel at our ₹880 bear case', { js: 880 }, 'A steel downturn'),
  sens('Private holdings +10%', { nq: pUnq.value * 1.1 }, 'If they rose with JSW Steel after March'),
  sens('Private holdings −20%', { nq: pUnq.value * 0.8 }, 'A haircut for opacity'),
];
const SL = { name: `Listed shares only, at their own median discount of ${n1(medListed)}%`, t: listedOnly, up: up(listedOnly), rating: X.ratingFor(up(listedOnly)), why: 'Ignores the private holdings and loans entirely' };
S.push(SL);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the holdings less a ${derived.base}% discount give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value JSW Holdings as a **sum of the parts**: listed shares at the 30-Sep-2026 close, private holdings, associates and loans at their audited March 2026 values, less one holding-company discount. The discount is not our opinion: it is the median of this stock\'s own discount since April 2021 (our house rule for holding companies). No broker covers the stock, so there is no street method to follow. We show no cash-flow valuation: the company\'s own cash flow is interest from group companies and says nothing about the value of 7.42% of JSW Steel.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE closes on 30-Sep-2026; FY26 annual report; GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The market value of the company is ₹${n0(now.mcap)} cr, so the discount on ${ASOF_TXT} was ${n1(now.disc)}%. We do not deduct the ₹4,183 cr of deferred tax on paper gains: the company has no plan to sell, and the history below is measured the same way.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'JSWHL (₹)', 'JSW Steel (₹)', 'JSW Steel stake', 'Other listed', 'Private holdings', 'Loans, other', 'Look-through', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 22 quarter-ends**', '', '', '', '', '', '', '', '', `**${n1(medAll)}%**`] }],
      source: 'NSE closes; consolidated balance sheets FY21-FY26. Private holdings and loans are audited March values, interpolated in a straight line between Marches and held at Mar-2026 after it' } },
    { p: `The answer depends on which years you look at. From June 2021 to September 2024 the discount sat between 70% and 82% (median ${n1(medPre)}%). Then holding companies re-rated across the market: by March 2025 JSW Holdings traded at a 28% discount and the price had risen two and a half times in six months, though nothing had changed in the company. By March 2026 the discount was back at 66%. Over the whole window the median is ${n1(medAll)}% (${n1(medHist)}% without the ${ASOF_TXT} reading; weekly prices give ${n1(wkMed)}%). **We use ${derived.base}%**, as the rule requires.` },
    { pair: [
      { type: 'line', title: 'Weekly discount since April 2021', unit: 'Discount to look-through value (%)', x: weekly.map(w => w[0]), series: [{ name: 'Discount', values: weekly.map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, max: 90, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bear, text: `Bear ${derived.bear}%` }], source: 'Screener.in weekly prices; private holdings and loans interpolated between audited Marches; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case holdings)', x: [`${Math.round(medPost)}% (2025 window)`, `${derived.bull}% (today, bull)`, '70%', `${derived.base}% (base)`, '75%', `${derived.bear}% (bear)`], series: [{ name: 'Value', values: [medPost, derived.bull, 70, derived.base, 75, derived.bear].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { p: `**Judged against today.** At ${n1(now.disc)}% the stock trades at a narrower discount than its median, and much narrower than its pre-2024 history (${n1(medPre)}%; weekly ${n1(wkPre)}%). Nothing about the company has improved since 2024: no payout, more loans to the group and new pledge approvals. We read the gap as what is left of the 2024-25 re-rating. **Regime-break flag:** if the market has re-priced holding companies for good, the post-2024 median (${n1(medPost)}%) would apply and the stock would be a BUY. We do not think about 15 months that ended with the price halving from its March 2025 level establish a new normal, and we show the window as a sensitivity row.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base. We found no street or press estimate of the discount to show' } },
    { callout: `**How firm is the SELL?** It turns to HOLD if the discount settles below ${n1(beDisc)}% or if JSW Steel rises above about ₹${n0(beJs)} (${chg((beJs / X0.JSWSTEEL - 1) * 100)}). Both are within reach. What would not change it is better steel results on their own.` },
    { h: 'Step 4: cross-check on P/B' },
    { pair: [
      { type: 'line', title: 'Price to next year-end book since April 2021', unit: 'P/B (x)', x: pbSer.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbSer.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pb.multiple.base, text: `Median ${n2(med(pbV))}x` }], source: 'Screener.in prices; consolidated book value (actual), GAM estimates for FY27-29E' },
      { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
        ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
        ['P/B', 'Cross-check only', `${pb.mult}x × Sep-28E book of ₹${n0(pb.metric)} (own median ${n2(med(pbV))}x; bull ${pbDer.bull}x, bear ${pbDer.bear}x)`, '{{dcf.blend.methods.1.value|num}}', '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
        { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' },
    ] },
    { p: `The P/B check gives a lower value (₹${n0(mv('pb').value)}). Book value is after deferred tax and stops at March 2026 prices, so it is below our look-through value; and the P/B history, like the discount, is dominated by the years before 2024. Today the stock trades at ${n2(pbNow)}x book against a median of ${n2(med(pbV))}x. Both methods say the same thing: the price is above this stock's normal relationship with its assets.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', X.AS.scenarios.bull.narrative.replace(/Rs(?=[0-9])/g, '₹')], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `JSW Steel holds ₹${n0(X0.JSWSTEEL)}; private holdings at March 2026 book; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', X.AS.scenarios.bear.narrative.replace(/Rs(?=[0-9])/g, '₹')]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by JSW Steel price and discount (₹ a share)', head: ['Discount', 'JSW Steel ₹880', '₹1,100', `₹${n0(X0.JSWSTEEL)} (now)`, '₹1,320 (our target)', '₹1,480'], rows: [Math.round(medPost), 60, derived.bull, derived.base, derived.bear].map(d => [`${d}%`, ...[880, 1100, X0.JSWSTEEL, 1320, 1480].map(js => n0(tpAt({ js, d })))]), source: 'GAM Research; other holdings at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
