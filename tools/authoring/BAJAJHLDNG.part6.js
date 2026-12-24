// Bajaj Holdings report, part B-6: valuation (method, sum of the parts, discount derivation, sensitivities, P/E cross-check, scenarios).
const X = require('./BAJAJHLDNG.ctx');
const { C, D, V, SC, n0, n1, n2, price, sh, ps, P, VP, pIns, ltv, listed, all, hist, now, medAll, medHist, medPre, medPost, since26, medListed, weekly, wkMed, wkPre, wkPost, derived, tpAt, up, chg, sens, beDisc, beBuy, peSer, peV, peDer, pe, q, med, rating, qlab, ASOF_TXT, mv, X0 } = X;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const rowD = r => [qlab(r.d), n0(r.px), n0(r.ba), n0(r.bf), n0(r.bal + r.bfs), n0(r.msl), n0(r.oth), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const med26 = med(since26.map(r => r.disc)), impl = D.street.impliedDiscount.value;
const S = [
  sens('**Base case**', {}, `Median of 22 points since Jun-2021, ${derived.base}%`),
  sens(`Discount stays at today's ${n1(now.disc)}%`, { d: now.disc }, 'Nothing changes: today\'s price, rounded'),
  sens(`Median before the re-rating, ${n1(medPre)}% (Jun-2021 to Sep-2024)`, { d: medPre }, 'Used in the bear case'),
  sens(`Since Dec-2024 (8 points): median ${n1(medPost)}%`, { d: medPost }, '**Regime-break flag.** The 2024-25 holding-company re-rating; mostly reversed by Mar-2026'),
  sens(`Since Mar-2026 (three points): ${n1(med26)}%`, { d: med26 }, 'After the re-rating unwound. Too short to use'),
  sens(`Weekly median since Apr-2021, ${n1(wkMed)}%`, { d: wkMed }, `${weekly.length} weekly Screener prices; Maharashtra Scooters interpolated. **Changes the rating**`),
  sens(`Street: Sharekhan's implied ~${Math.round(impl)}%`, { d: impl }, 'Our inference from its Mar-2025 target; the note is 18 months old'),
  sens('Discount 20%', { d: 20 }, 'The cut we use for listed stakes inside operating companies; never seen at a quarter-end here'),
  sens('Bajaj Auto at our ₹10,030 target', { ba: 10030 }, 'Our Bajaj Auto rating is SELL'),
  sens('Bajaj Auto and Bajaj Finserv both +10%', { ba: X0['BAJAJ-AUTO'] * 1.1, bf: X0.BAJAJFINSV * 1.1 }, 'Market move'),
  sens('Insurance stakes at cost (₹16,333 cr)', { ins: C.stakes.insurance.cost }, 'Ignores the March mark-up'),
  sens('Deduct tax on a sale of the stakes (~₹2,160 a share before discount)', { x: -24000 }, 'Illustrative: 12.5% long-term gains tax on ~₹1.9 lakh cr of gains (Mar-26 market value less cost); the history is measured before tax, so not used'),
];
const listedOnly = Math.round(listed * (1 - medListed / 100) / sh / 10) * 10;
S.push({ name: `Listed stakes only, at their own median discount of ${n1(medListed)}%`, t: listedOnly, up: up(listedOnly), rating: X.ratingFor(up(listedOnly)), why: 'Bajaj Auto and Bajaj Finserv only; ignores everything else' });

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the holdings less a ${derived.base}% discount give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value BHIL as a **sum of the parts**: listed stakes at the 30-Sep-2026 close, the insurance stakes, other group companies and financial investments at their audited March 2026 values, other net assets rolled forward for the dividends paid and received since, less one holding-company discount. The discount is the median of this stock\'s own discount since April 2021 (our house rule for holding companies). The only broker we found, Sharekhan, also used a sum of the parts. We show no cash-flow valuation: BHIL\'s cash flow is the dividends it receives and says little about the value of its stakes.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE closes on 30-Sep-2026; FY26 annual report; GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The market value of BHIL is ₹${n0(now.mcap)} cr, so the discount on ${ASOF_TXT} was ${n1(now.disc)}%. We do not deduct tax on a sale of the stakes: the company has no plan to sell, and the history below is measured the same way. Check: the company put its investments at ₹2,34,401 cr at market on 30-Jun-2026 (results press release, as reported); our method gives ₹2,34,612 cr for the same date.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'BHIL (₹)', 'Bajaj Auto (₹)', 'Bajaj Finserv (₹)', 'Two stakes', 'Mah. Scooters', 'Other, net', 'Look-through', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 22 points**', '', '', '', '', '', '', '', '', `**${n1(medAll)}%**`] }],
      source: 'NSE bhavcopies (Bajaj Finserv before its Sep-2022 split at the old price); annual reports FY21-FY26. "Other, net" = insurers, other group companies, financial investments, properties and other net assets at audited March values, interpolated between Marches and held at Mar-2026 after it; the 30-Sep-2026 row adds the dividends paid and received' } },
    { p: `From June 2021 to September 2024 the discount sat between 50% and 69% (median ${n1(medPre)}%). Then holding companies re-rated across the market: by June 2025 BHIL traded at a 31% discount, though the company itself had not changed. By March 2026 it was back at 55%. Over the whole window the median is ${n1(medAll)}% (${n1(medHist)}% without the ${ASOF_TXT} reading; weekly prices give ${n1(wkMed)}%). **We use ${derived.base}%**, as the rule requires.` },
    { pair: [
      { type: 'line', title: 'Weekly discount since April 2021', unit: 'Discount to look-through value (%)', x: weekly.map(w => w[0]), series: [{ name: 'Discount', values: weekly.map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 20, max: 75, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bull, text: `Today ${derived.bull}%` }], source: 'Screener.in weekly prices; non-stake items interpolated between audited Marches; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case holdings)', x: [`${Math.round(medPost)}% (since Dec-2024)`, `${derived.bull}% (today, bull)`, `${n1(wkMed)}% (weekly)`, `${derived.base}% (base)`, `${derived.bear}% (bear)`, '60%'], series: [{ name: 'Value', values: [medPost, derived.bull, wkMed, derived.base, derived.bear, 60].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { p: `**Judged against today.** At ${n1(now.disc)}% the stock trades at a slightly narrower discount than its median and its pre-2024 history (${n1(medPre)}%; weekly ${n1(wkPre)}%). The company has changed in two ways since 2024: it now holds unlisted insurance stakes instead of liquid bonds, and it is becoming a core investment company that must keep 90% of its assets in the group. Neither argues for a narrower discount. **Regime-break flag:** if the 2024-25 re-rating of holding companies had lasted, the post-2024 median (${n1(medPost)}%) would apply and the stock would be a HOLD. We show that window as a sensitivity row.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the SELL? Not very.** It turns to HOLD if the discount settles below ${n1(beDisc)}%, only ${n1(derived.base - beDisc)} points below our base, or if the two stakes rise about 3%. The weekly median and the post-2024 window both give HOLD. It needs a discount below ${n1(beBuy)}% to become a BUY. We publish the rule's answer and say plainly that it is close.` },
    { h: 'Step 4: cross-check on P/E' },
    { pair: [
      { type: 'line', title: 'Price to next-year EPS (before one-offs) since April 2021', unit: 'P/E (x)', x: peSer.map(x => x[0]), series: [{ name: 'Forward P/E', values: peSer.map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pe.multiple.base, text: `Median ${n1(med(peV))}x` }], source: 'Screener.in prices; consolidated EPS before exceptional items (FY25-26), GAM estimates FY27-29E' },
      { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
        ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
        ['P/E', 'Cross-check only', `${pe.mult}x × Sep-28E EPS of ₹${n0(pe.metric)} (own median ${n1(med(peV))}x; bull ${peDer.bull}x, bear ${peDer.bear}x)`, '{{dcf.blend.methods.1.value|num}}', '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
        { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' },
    ] },
    { p: `The P/E check gives more (₹${n0(mv('pe').value)}), because it rolls a year of associate profit growth forward, which the sum of the parts does not (the stakes stay at today\'s prices). Today the stock trades at ${n1(price / X.F.eps[0])}x FY27E EPS against a median forward P/E of ${n1(med(peV))}x. The two methods are about 20% apart, inside the usual range for a holdco.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', X.AS.scenarios.bull.narrative.replace(/Rs(?=[0-9])/g, '₹')], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `The stakes hold their 30-Sep-2026 prices; the rest at March 2026 values; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', X.AS.scenarios.bear.narrative.replace(/Rs(?=[0-9])/g, '₹')]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by stake prices and discount (₹ a share)', head: ['Discount', 'Stakes −20%', '−10%', 'At 30-Sep', '+10%', '+20%'], rows: [Math.round(medPost), derived.bull, derived.base, derived.bear, 60].map(d => [`${d}%`, ...[0.8, 0.9, 1, 1.1, 1.2].map(f => n0(tpAt({ d, ba: X0['BAJAJ-AUTO'] * f, bf: X0.BAJAJFINSV * f })))]), source: 'GAM Research; "stakes" = Bajaj Auto and Bajaj Finserv together; other holdings at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
