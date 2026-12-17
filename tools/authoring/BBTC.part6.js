// Bombay Burmah report, part B-6: valuation (method, sum of the parts, discount derivation, regime check, sensitivities, P/E cross-check, scenarios).
const X = require('./BBTC.ctx');
const { C, D, V, SC, AS, n0, n1, price, sh, ps, P, VP, ltv, all, hist, now, medAll, medHist, medSimple, medGo, medPost, med24, med25, medExGo, weekly, wkMed, wkMin, wkMax, wkPost, derived, tpAt, up, chg, sens, beBuy, beSell, beBrBuy, beBrSell, peSer, q, peV, fm, FMCG, pe, ttmEps, rating, qlab, ASOF_TXT, other } = X;
const R = s => s.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ').replace(/ - /g, ' − '), BS = D.street.britanniaStreet;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, R(VP[i].metricLabel)]);
const rowD = r => [qlab(r.d), n0(r.px), n0(r.br), n0(r.stake), n0(r.bdv + r.nap), n0(r.nfa), n0(r.ops), n0(r.ltv), n0(r.mcap), `${n1(r.disc)}%`];
const postEx = X.med(X.post.filter(r => !(r.d >= '2024-06-01' && r.d <= '2025-03-31')).map(r => r.disc));
const S = [
  sens('**Base case**', {}, `Britannia ₹4,830, discount ${derived.base}%`),
  sens(`Discount stays at ${n1(now.disc)}%`, { d: now.disc }, 'Nothing changes: this is today\'s price, rounded'),
  sens(`Britannia at our own target, ₹${n0(BS.our)}`, { br: BS.our }, 'We rate Britannia HOLD'),
  sens(`Both: ₹${n0(BS.our)} and ${n1(now.disc)}%`, { br: BS.our, d: now.disc }, 'Our Britannia view, and no change in the discount'),
  sens(`Britannia at the street's median, ₹${n0(BS.median)}`, { br: BS.median }, `${BS.n} brokers, August 2026`),
  sens(`Weekly median since Apr-2021, ${n1(wkMed)}%`, { d: wkMed }, `Same window, ${weekly.length} weekly prices`),
  sens(`**Sub-window:** Go Airlines period, ${n1(medGo)}%`, { d: medGo }, 'Mar-2022 to Jun-2023, six quarter-ends. Flagged: a different regime'),
  sens(`**Sub-window:** since Dec-2023, ${n1(medPost)}%`, { d: medPost }, 'After the write-offs and the Bombay Dyeing land sale. Flagged'),
  sens(`**Sub-window:** Jun-2024 to Mar-2025, ${n1(med24)}%`, { d: med24 }, 'The holding-company rally. Flagged: it did not last'),
  sens(`**Sub-window:** since Jan-2025, ${n1(med25)}%`, { d: med25 }, 'After the dividend was raised'),
  sens(`Whole window without the Go Airlines period, ${n1(medExGo)}%`, { d: medExGo }, '16 quarter-ends'),
  sens('Discount 20%', { d: 20 }, 'The cut we use for listed stakes inside operating companies. Never seen here; not realistic'),
  sens('Cash outside Britannia valued at nil', { x: -X.pNfa.value }, 'If one assumes it is spent as the last pile was'),
  sens('Go Airlines claim recovered in full', { x: C.goAir.claimAccepted }, 'Not our view: carried at nil in the accounts'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the stakes and the cash, less an ${derived.base}% discount, give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: 'We value Bombay Burmah as a **sum of the parts**: what it owns outside its own shares, at market prices where they exist, less one holding-company discount. A holding company trades below its assets because its shareholders cannot sell those assets or force a payout. The discount is not our opinion. It is the median of this stock\'s own history. We found no broker coverage, so there is no street method to compare with.' },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'NSE closes on 30-Sep-2026; FY26 annual reports of Bombay Burmah and Britannia; Q1FY27 results; GAM Research' } },
    { p: `Value before the discount is ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The market value of the company is ₹${n0(now.mcap)} cr. So the discount on ${ASOF_TXT} was ${n1(now.disc)}%. The value is before any tax that would fall due if the Britannia shares were sold; that tax is not disclosed, and no sale is planned.` },
    { h: 'Step 2: the discount, from the stock\'s own history' },
    { exhibit: { type: 'table', title: 'Discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'Bombay Burmah (₹)', 'Britannia (₹)', 'Britannia stake', 'Bombay Dyeing, Naperol', 'Net financial assets', 'Own businesses', 'Look-through value', 'Market value', 'Discount'], rows: [...hist.map(rowD), { hl: true, cells: rowD(now).map(c => `**${c}**`) }, { hl: true, cells: [`**Median, ${all.length} quarter-ends**`, '', '', '', '', '', '', '', '', `**${n1(medAll)}%**`] }],
      source: 'NSE closes; consolidated balance sheets FY21-FY26 of Bombay Burmah and Britannia. Net financial assets, own businesses and the Naperol stakes are taken from each March balance sheet and spread evenly between Marches; Sep-2026 adds the August dividend from Britannia' } },
    { p: `The window is the house one: every quarter-end since April 2021, plus the as-of date. The median is ${n1(medAll)}%, and ${n1(medHist)}% without the ${ASOF_TXT} reading. Weekly prices give ${n1(wkMed)}%, with a range of ${n1(wkMin)}% to ${n1(wkMax)}%. Measured against the Britannia stake alone, ignoring everything else, the median is ${n1(medSimple)}%. **We use ${derived.base}%.** Bull and bear use the lower and upper quartiles, ${derived.bull}% and ${derived.bear}%.` },
    { pair: [
      { type: 'line', title: 'Weekly discount since April 2021', unit: 'Discount to look-through value (%)', x: weekly.map(w => w[0]), series: [{ name: 'Discount', values: weekly.map(w => Math.round(w[1] * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 68, max: 92, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bull, text: `Bull ${derived.bull}%` }], source: 'Screener.in weekly prices of Bombay Burmah, Britannia and Bombay Dyeing; balance-sheet items as in the table; GAM Research' },
      { type: 'hbar', title: 'What each discount is worth', unit: '₹ per share (base-case parts)', x: [`${n1(med24)}% (2024 rally)`, `${derived.bull}% (bull)`, `${n1(medPost)}% (since Dec-23)`, `${derived.base}% (base)`, `${n1(now.disc)}% (now)`, `${derived.bear}% (bear)`, `${n1(medGo)}% (Go Airlines period)`], series: [{ name: 'Value', values: [med24, derived.bull, medPost, derived.base, now.disc, derived.bear, medGo].map(d => tpAt({ d })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { h: 'Has the regime changed?' },
    { p: `We checked, because a median across two different regimes would mislead. Two periods stand apart. From March 2022 to June 2023, while Go Airlines was failing, the discount was 86-90% (median ${n1(medGo)}%). From June 2024 to March 2025, when holding companies were in favour and Bombay Dyeing had sold its land, it was 75-80% (median ${n1(med24)}%). Neither lasted. Since January 2025 the median is ${n1(med25)}%, the same as the full window. So we see two passing episodes, not a lasting break, and we publish on the full window. The sub-windows are shown as flagged rows below so you can see what each would give.` },
    { callout: `**A flag for the reader.** One sub-window would change the rating. If you believe the Go Airlines years are over for good and start in December 2023, the median of those ${X.post.length} quarter-ends is ${n1(medPost)}%, the value is ₹${n0(tpAt({ d: medPost }))} and the stock is a BUY by a whisker (${chg(up(tpAt({ d: medPost })))}). But that window is pulled down by the four quarter-ends of the 2024 rally; without them its median is ${n1(postEx)}%. We stay with the full window and HOLD.` },
    { p: `**Is the median fair today?** At ${n1(now.disc)}% the discount is one point wider than normal. The group is in better shape than at any time in the window: no net debt outside Britannia, about ₹2,800 cr of financial assets, a dividend fourteen times higher. Against that, the Supreme Court took up SEBI's appeal on Bombay Dyeing in July 2026, and the payout is still small. We think ${derived.base}% is fair and see no reason to argue for less.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: BUY needs a value above ₹${n0(price * 1.15)}; SELL is below ₹${n0(price * 0.95)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base. Values rounded to ₹10' } },
    { callout: `**The rating is sensitive to small moves.** One point of discount is worth about ₹${n0(ps(ltv) / 100)} a share, or ${n1(ps(ltv) / price)}% of the price. The stock is a BUY if the discount settles below ${n1(beBuy)}% and a SELL above ${n1(beSell)}%. At ${derived.base}%, Britannia would need to reach ₹${n0(beBrBuy)} for a BUY or fall to ₹${n0(beBrSell)} for a SELL. HOLD is the honest reading of a stock sitting in the middle of its own range.` },
    { h: 'Step 4: cross-check on P/E' },
    { pair: [
      { type: 'line', title: 'P/E on next year\'s EPS since April 2021', unit: 'Price ÷ next full-year EPS (x)', x: peSer.map(x => x[0]), series: [{ name: 'Forward P/E', values: peSer.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: fm.median, text: `Median ${fm.median}x` }], source: 'Screener.in prices; reported EPS, GAM estimates for FY27-29E. Weeks that look forward to the FY23 loss are left out' },
      { type: 'table', title: 'From own history to the multiple used', head: ['Step', 'Value'], rows: [['Median price ÷ next-year EPS since Apr-2021', `${fm.median}x`], ['FMCG sector P/E against its five-year median, 30-Sep-2026', `${FMCG}%`], { hl: true, cells: ['**Multiple used**', `**${pe.mult}x**`] }, ['Sep-28E EPS', `₹${n0(pe.metric)}`], ['Value', `₹${n0(pe.value)}`], ['Trailing P/E today (EPS ₹' + n1(ttmEps) + ')', `${n1(price / ttmEps)}x`]], source: 'GAM Research; house FMCG factor for companies outside the sector set' },
    ] },
    { exhibit: { type: 'table', title: 'Target and cross-check', head: ['Method', 'Role', 'Basis', 'Value (₹)', 'Bull (₹)', 'Bear (₹)'], wide: [2], rows: [
      ['**Sum of the parts**', '**Target**', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check only', `${pe.mult}x × Sep-28E EPS of ₹${n0(pe.metric)} (bull ${pe.multiple.bull}x, bear ${pe.multiple.bear}x)`, '{{dcf.blend.methods.1.value|num}}', '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '{{dcf.upside|chg}} vs price', '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] }], source: 'GAM Research' } },
    { p: 'The P/E lands within 5% of the target. That is weak support, not independent proof: it compares the stock with its own past, as the discount does, and the earnings are Britannia\'s, which shareholders here mostly do not receive. We show no cash-flow valuation. The consolidated cash flow belongs to Britannia, and the holding company\'s own cash flow is whatever the family chooses to send up.' },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', R(AS.scenarios.bull.narrative)], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Britannia holds ₹4,830; cash outside Britannia as rolled forward; discount at its ${derived.base}% median.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', R(AS.scenarios.bear.narrative)]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target by Britannia price and discount (₹ a share)', head: ['Discount', 'Britannia ₹4,200', `₹${n0(BS.our)} (our target)`, '₹4,830 (now)', '₹5,500', `₹${n0(BS.median)} (street)`], rows: [78, derived.bull, derived.base, derived.bear, 88].map(d => [`${d}%`, ...[4200, BS.our, 4830, 5500, BS.median].map(br => n0(tpAt({ br, d })))]), source: 'GAM Research; other parts at base' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
