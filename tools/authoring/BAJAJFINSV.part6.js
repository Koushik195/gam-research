// Bajaj Finserv report, part B-6: valuation (method, sum of the parts, discount derivation, sensitivities, P/E cross-check, scenarios).
const X = require('./BAJAJFINSV.ctx');
const { C, D, V, SC, n0, n1, price, sh, ps, P, VP, ltv, all, hist, now, medAll, medHist, medPre, medPost, post, medListed, weekly, wkMed, wkPre, wkPost, derived, tpAt, up, chg, sens, beHold, beBuy, peSer, peV, peDer, pe, med, rating, qlab, ASOF_TXT, mv, X0, pBaf, IV = D.street.insurerValues100 } = { ...X, IV: X.D.street.insurerValues100 };
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const rowD = r => [qlab(r.d), n0(r.px), n1(r.bf), n0(r.baf), n0(r.gen), n0(r.life), n0(r.oth), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const EMK = 7025 + 2208 + 6500, EMK_X = EMK - 3008;
const S = [
  sens('**Base case**', {}, `Median of 22 points since Jun-2021, ${derived.base}%`),
  sens(`Discount stays at today's ${n1(now.disc)}%`, { d: now.disc }, 'Used in the bear case: nothing changes'),
  sens(`Median before late 2024, ${n1(medPre)}% (Jun-2021 to Sep-2024)`, { d: medPre }, 'Used in the bull case'),
  sens(`Since Sep-2025 (${post.length} points): median ${n1(medPost)}%`, { d: medPost }, '**Regime-break flag.** The gap widened as Bajaj Finance hit regulatory and capital news and Allianz left. **Changes the rating**'),
  sens(`Weekly median since Apr-2021, ${n1(wkMed)}%`, { d: wkMed }, `${weekly.length} weekly Screener prices`),
  sens('Street: 20% discount (Motilal Oswal, Emkay)', { d: 20 }, 'Their discount on our parts'),
  sens('Street: 15% discount (ICICI Direct)', { d: 15 }, 'Their discount on our parts'),
  sens('Bajaj Finance at our ₹1,150 target', { bf: 1150 }, 'Our Bajaj Finance rating is BUY'),
  sens('Bajaj Finance 10% lower', { bf: X0.BAJFINANCE * 0.9 }, 'Market move'),
  sens('Insurers at the brokers\' median values', { gen: IV.general.median, life: IV.life.median }, `100% of both ₹${n0(IV.general.median + IV.life.median)} cr`),
  sens('Insurers at the Allianz deal price (Mar-2025)', { gen: 53000, life: 40000 }, '100% of both ₹93,000 cr; the history keeps the base insurer values'),
  sens('Emerging businesses at Emkay\'s values', { x: EMK_X }, `Health, Direct, AMC ₹${n0(EMK)} cr against ~₹3,008 cr at cost in the holdco's books`),
];
const listedOnly = Math.round(pBaf.value * (1 - medListed / 100) / sh / 10) * 10;
S.push({ name: `Bajaj Finance stake only, at its own median gap of ${n1(medListed)}%`, t: listedOnly, up: up(listedOnly), rating: X.ratingFor(up(listedOnly)), why: 'The stock has usually traded above its Bajaj Finance stake alone; it now trades below it' });

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the holdings less a ${derived.base}% discount give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value Bajaj Finserv as a **sum of the parts**: Bajaj Finance at the 30-Sep-2026 close, the two insurers at the audited March 2026 fair value used in our Bajaj Holdings report (less the dividend Bajaj General paid since), and the holding company\'s other net assets at book, less one holding-company discount. The discount is the median of this stock\'s own discount since April 2021 (our house rule for holding companies). Every broker note we read also uses a sum of the parts with a holding-company discount. We do not value Bajaj Finance or the insurers from their own forecasts here, and we show no cash-flow valuation: the holdco\'s cash flow is a trickle of dividends.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE close on 30-Sep-2026; FY26 annual reports of Bajaj Finserv and Bajaj Holdings; Q1FY27 presentation; GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. Bajaj Finserv\'s market value is ₹${n0(now.mcap)} cr, so the discount on ${ASOF_TXT} was ${n1(now.disc)}%. We do not deduct tax on a sale of the stakes: there is no plan to sell, and the history below is measured the same way.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'BFS (₹)', 'Bajaj Fin. (₹)', 'Bajaj Finance stake', 'Bajaj General', 'Bajaj Life', 'Holdco, other', 'Look-through', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 22 points**', '', '', '', '', '', '', '', '', `**${n1(medAll)}%**`] }],
      source: 'NSE bhavcopies (prices before the Sep-2022 and Jun-2025 splits as traded, with the share counts of the time); annual reports FY21-FY26. Insurers: Bajaj Finserv\'s stake (74%, 77.33% from Mar-2026) at the Mar-2026 multiples (5.69x Bajaj General\'s net assets, 2.14x Bajaj Life\'s embedded value) on each March\'s figures, interpolated; Jun-26 and Sep-26 use the Q1FY27 figures' } },
    { p: `From June 2021 to September 2024 the discount moved between 6% and 27% (median ${n1(medPre)}%). It stayed near 16-20% until mid-2025, then widened: ${n1(post[0].disc)}% in September 2025, ${n1(post[2].disc)}% in March 2026 and ${n1(now.disc)}% now, the widest since 2021, while Bajaj Finance fell and then faced the RBI draft and an equity raise. Over the whole window the median is ${n1(medAll)}% (${n1(medHist)}% without the ${ASOF_TXT} reading; weekly prices ${n1(wkMed)}%). **We use ${derived.base}%**, as the rule requires.` },
    { pair: [
      { type: 'line', title: 'Weekly discount since April 2021', unit: 'Discount to look-through value (%)', x: weekly.map(w => w[0]), series: [{ name: 'Discount', values: weekly.map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, max: 40, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bear, text: `Today ${derived.bear}%` }], source: 'Screener.in weekly prices (split-adjusted); insurers and holdco items interpolated between audited Marches; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case holdings)', x: [`${derived.bull}% (bull)`, `${n1(wkMed)}% (weekly)`, `${derived.base}% (base)`, '20% (street)', `${n1(medPost)}% (since Sep-2025)`, `${derived.bear}% (bear, today)`], series: [{ name: 'Value', values: [derived.bull, wkMed, derived.base, 20, medPost, derived.bear].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { p: `**Judged against today.** At ${n1(now.disc)}% the stock trades well outside its range. Some of the widening has reasons that may last: Allianz has left, so the group alone funds the insurers; Bajaj Finance may call on Bajaj Finserv for capital; the insurer value we use is a group company\'s estimate that the market may not accept. Some looks like a dislocation: the discount jumped as Bajaj Finance\'s price fell, which a holdco price often lags. **Regime-break flag:** if the post-September 2025 level (median ${n1(medPost)}%) is the new normal, the stock is worth ₹${n0(tpAt({ d: medPost }))}, a HOLD. We publish the rule\'s BUY and say plainly that this is the main risk to it.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: BUY needs a value above ₹${n0(price * 1.15)}; HOLD above ₹${n0(price * 0.95)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the BUY? Moderately.** It needs the discount to settle below ${n1(beBuy)}%, ${n1(beBuy - derived.base)} points wider than our base but ${n1(now.disc - beBuy)} points narrower than today. The recent window and insurer values at the Allianz price both give HOLD. Nothing we tested gives SELL unless the discount widens past ${n1(beHold)}%.` },
    { h: 'Step 4: cross-check on P/E' },
    { pair: [
      { type: 'line', title: 'Price to next-year EPS (after minorities) since April 2021', unit: 'P/E (x)', x: peSer.map(x => x[0]), series: [{ name: 'Forward P/E', values: peSer.map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pe.multiple.base, text: `Median ${n1(med(peV))}x` }], source: 'Screener.in prices; consolidated EPS after minorities; GAM estimates FY27-29E' },
      { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
        ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
        ['P/E', 'Cross-check only', `${pe.mult}x × Sep-28E EPS of ₹${n0(pe.metric)} (own median ${n1(med(peV))}x; bull ${peDer.bull}x, bear ${peDer.bear}x)`, '{{dcf.blend.methods.1.value|num}}', '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
        { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' },
    ] },
    { p: `The P/E check gives far more (₹${n0(mv('pe').value)}) and we do not lean on it. It rolls two years of fast Bajaj Finance profit growth forward at Bajaj Finserv\'s own history multiple, which was set when Bajaj Finance itself traded at twice today\'s P/E. Today the stock trades at ${n1(price / X.F.eps[0])}x our FY27E EPS. The gap says the market has de-rated the whole group, which the sum of the parts already captures through Bajaj Finance\'s price.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', X.AS.scenarios.bull.narrative.replace(/Rs(?=[0-9])/g, '₹')], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Bajaj Finance holds its 30-Sep-2026 price; insurers at audited fair value; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', X.AS.scenarios.bear.narrative.replace(/Rs(?=[0-9])/g, '₹')]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by Bajaj Finance price and discount (₹ a share)', head: ['Discount', 'Bajaj Finance −20%', '−10%', 'At 30-Sep', '+10%', '+20%'], rows: [derived.bull, derived.base, 20, Math.round(medPost), derived.bear].map(d => [`${d}%`, ...[0.8, 0.9, 1, 1.1, 1.2].map(f => n0(tpAt({ d, bf: X0.BAJFINANCE * f })))]), source: 'GAM Research; other holdings at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
