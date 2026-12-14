// TVS Holdings report, part B-6: valuation (method, sum of the parts, discount derivation, sensitivities, P/E cross-check, scenarios).
const X = require('./TVSHLTD.ctx');
const { C, D, V, SC, n0, n1, price, sh, ps, P, VP, pTvs, pHc, gross, ltv, claims, all13, hist, now, med13, med12, weekly, wkMed, wkMed21, wkRange, derived, tpAt, up, chg, sens, beDisc, beTv, peSer, q, peV, oem, peMove, pe, rating, qlab, ASOF_TXT, mv, TS } = X;
const so = mv('sotp'), bookShare = C.homeCredit.netWorthJun26 * C.homeCredit.stakeJul26 / 100, fees = C.holdco.pl.FY26.services;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ').replace(/ - /g, ' − ')]);
const rowD = r => [qlab(r.d), n0(r.close), n0(r.tv), n0(r.stake), n0(r.oth), n0(r.nd), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const netFees = fees * (1 - 0.252);
const S = [
  sens('**Base case**', {}, `TVS Motor ₹4,106, discount ${derived.base}%`),
  sens('TVS Motor at our own target, ₹3,330', { tv: 3330 }, 'We rate TVS Motor SELL'),
  sens('TVS Motor at the street\'s median, ₹4,265', { tv: 4265 }, '11 brokers, July-August 2026'),
  sens(`Discount stays at ${n1(now.disc)}%`, { d: now.disc }, 'Nothing changes: this is today\'s price, rounded'),
  sens(`Both: ₹3,330 and ${n1(now.disc)}%`, { tv: 3330, d: now.disc }, 'The risk that matters most'),
  sens('Discount 72%', { d: 72 }, 'Halfway back to the median'),
  sens(`Weekly median since Sep-2023, ${n1(wkMed)}%`, { d: wkMed }, 'Same window, 161 weekly prices'),
  sens(`Weekly median since Apr-2021, ${n1(wkMed21)}%`, { d: wkMed21 }, 'House window. Earlier prices are Screener\'s demerger-adjusted ones, so only a rough guide'),
  sens('Discount 62%, the December 2024 level', { d: 62 }, 'Used in the bull case'),
  sens('Discount 20%', { d: 20 }, 'The cut used for listed stakes inside operating companies. Never seen here; not realistic'),
  sens('Home Credit India at book', { hc: bookShare }, `₹${n0(bookShare)} cr`),
  sens('Home Credit India at ~₹31 a share', { hc: X.adjOf(/^Home Credit/).bull }, 'Our inference of the later round'),
  sens('Royalty and fees valued at 10x after tax', { x: netFees * 10 }, `₹${n0(fees)} cr a year, taxed at 25.2%. Holding-company costs ignored, so generous`),
  sens('Tax on the TVS Motor preference shares', { x: -139 }, 'Our estimate, ~₹139 cr; not disclosed'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the stakes, less debt, less a ${derived.base}% discount, give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value TVS Holdings as a **sum of the parts**: what its stakes are worth, less what it owes, less one holding-company discount. A holding company always trades below its assets, because its shareholders cannot sell those assets or force a payout. The discount is not our opinion. It is the median of this stock\'s own history. We found no broker coverage, so there is no street method to compare with.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE closes on 30-Sep-2026; FY26 annual report; company filings of 2-Jul and 9-Sep-2026; CARE (8-Sep-2026); GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The market value of the company is ₹${n0(now.mcap)} cr. So the discount on ${ASOF_TXT} was ${n1(now.disc)}%.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'TVS Holdings (₹)', 'TVS Motor (₹)', 'TVS Motor stake', 'Other assets', 'Debt and pref. shares', 'Look-through value', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: ['**Median, 13 quarter-ends**', '', '', '', '', '', '', '', `**${n1(med13)}%**`] }],
      source: 'NSE closes; annual reports FY24-FY26; filed debt ratios. Other assets: TVS Emerald at its sale price until Dec-2024, Home Credit India at the last price paid, TVS Motor preference shares at face. Debt between year-ends is estimated' } },
    { p: `The window starts in September 2023 because the die-casting business left in August 2023. The answer is steady. Nine of the twelve earlier quarter-ends sit between 66% and 70%. The exception is June to December 2024, when the stock ran up and the discount fell to 53-62% before it widened again. Without the ${ASOF_TXT} reading the median is still ${n1(med12)}%. Weekly prices give ${n1(wkMed)}%. **We use ${derived.base}%.**` },
    { pair: [
      { type: 'line', title: 'Weekly discount since the demerger', unit: 'Discount to look-through value (%)', x: weekly.filter(w => w[0] >= '2023-09-01').map(w => w[0]), series: [{ name: 'Discount', values: weekly.filter(w => w[0] >= '2023-09-01').map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 40, max: 80, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bear, text: `Bear ${derived.bear}%` }], source: 'Screener.in weekly prices; other assets and debt stepped at each deal and balance-sheet date; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case parts)', x: ['62% (bull)', '66%', `${derived.base}% (base)`, '70%', '72%', `${derived.bear}% (bear)`], series: [{ name: 'Value', values: [62, 66, derived.base, 70, 72, derived.bear].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { p: `**Is the median fair today?** The discount went from 67.8% at the end of June to 75.6% at the end of September 2026. In that time TVS Motor rose 19% and TVS Holdings fell 11%, of which about 3 points is the preference-share bonus. We found no bad news about TVS Holdings to explain it. Two readings are possible. Either the market is slow to follow TVS Motor up, and the gap closes as it did before. Or it does not believe TVS Motor's price, which is also our view. The base case assumes the first. The bear case assumes the second.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: BUY needs a value above ₹${n0(price * 1.15)}; SELL is below ₹${n0(price * 0.95)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**The BUY is fragile.** It turns to HOLD if the discount settles above ${n1(beDisc)}%, or if TVS Motor falls below about ₹${n0(beTv)} (${chg((beTv / 4106 - 1) * 100)}). Our own TVS Motor target is lower than that. The rating follows our house rule, which takes listed stakes at market. An investor who agrees with our TVS Motor view should treat this stock as a HOLD.` },
    { h: 'Step 4: cross-check on P/E' },
    { pair: [
      { type: 'line', title: 'P/E on next year\'s EPS since the demerger', unit: 'Price ÷ next full-year EPS (x)', x: peSer.map(x => x[0]), series: [{ name: 'Forward P/E', values: peSer.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: q(peV, .5), text: `Median ${q(peV, .5)}x` }], source: 'Screener.in prices; reported EPS, GAM estimates for FY27-29E' },
      { type: 'table', title: 'Auto makers have de-rated over the same window', head: ['Company', 'P/E on 30-Sep-2026', 'Median since Sep-2023', 'Change'], rows: [...oem.map(o => [o.name.replace(/ (Ltd|Limited)$/, ''), `${n1(o.pe)}x`, `${n1(o.med)}x`, `${Math.round(o.move)}%`]), { hl: true, cells: ['**Median**', '', '', `**${n1(peMove)}%**`] }], source: 'Screener.in, trailing P/E at the 30-Sep-2026 close. TVS Motor left out because it is already 96% of the value' },
    ] },
    { exhibit: { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], wide: [2], rows: [
      ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check only', `${pe.mult}x × Sep-28E EPS of ₹${n0(pe.metric)}: own median ${q(peV, .5)}x less the auto makers' ${n1(Math.abs(peMove))}% de-rating`, '{{dcf.blend.methods.1.value|num}}', '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' } },
    { p: 'The P/E gives the same answer. That is a coincidence, not independent proof. It compares the stock with its own past, as the discount does, and its history is only three years long. We show no cash-flow valuation: the accounts mix two lenders with a manufacturer, and the holding company\'s own cash flow is not what drives its price.' },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', X.AS.scenarios.bull.narrative.replace(/Rs(?=[0-9])/g, '₹')], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `TVS Motor holds ₹4,106; Home Credit India at the last price paid; discount back to its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', X.AS.scenarios.bear.narrative.replace(/Rs(?=[0-9])/g, '₹')]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target by TVS Motor price and discount (₹ a share)', head: ['Discount', 'TVS Motor ₹3,000', '₹3,330 (our target)', '₹3,700', '₹4,106 (now)', '₹4,500'], rows: [62, 65, derived.base, 72, derived.bear].map(d => [`${d}%`, ...[3000, 3330, 3700, 4106, 4500].map(tv => n0(tpAt({ tv, d })))]), source: 'GAM Research; other parts at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
