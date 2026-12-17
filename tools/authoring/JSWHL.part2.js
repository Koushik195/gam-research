// JSW Holdings report, part B-2: the story in charts, what the company owns, history.
const X = require('./JSWHL.ctx');
const { C, n0, n1, price, sh, ps, pJsw, pOthL, pUnq, pNoa, pDisc, ltv, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, X0 } = X;
const H = C.holdings, wf = [pJsw, pOthL, pUnq, pNoa, pDisc].map(p => ps(p.value)); wf.push(wf.reduce((s, v) => s + v, 0));

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the holdings less a ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['JSW Steel stake', 'Other listed', 'Private holdings', 'Loans, other', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; listed shares at NSE closes on 30-Sep-2026, the rest at Mar-2026 book' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 20, max: 90, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'The stock tripled in 2024-25 and gave it all back', unit: 'JSW Holdings share price at quarter-end (₹)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'JSW Holdings', values: all.slice(-12).map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'NSE closes' },
      { type: 'column', title: 'JSW Steel did not: the stake rose steadily', unit: 'Value of the JSW Steel stake at quarter-end (₹ crore)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'JSW Steel stake', values: all.slice(-12).map(r => Math.round(r.stake)), fmt: 'num' }], labels: 'none', source: 'NSE closes × 18.14 crore shares' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the discount', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: pre-2024 median)`, `${derived.base}% (base: median since 2021)`, `${derived.bull}% (today)`, `${Math.round(medPost)}% (2025 re-rating window)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bear }), tpAt(), tpAt({ d: now.disc }), tpAt({ d: medPost })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; holdings at base values' },
      { type: 'stacked', title: 'What one share holds (₹)', unit: '₹ per JSW Holdings share, 30-Sep-2026', x: ['Holdings', 'Price'], series: [{ name: 'JSW Steel', values: [Math.round(ps(pJsw.value)), 0], fmt: 'num' }, { name: 'Private holdings', values: [Math.round(ps(pUnq.value)), 0], fmt: 'num' }, { name: 'Loans and other', values: [Math.round(ps(pNoa.value + pOthL.value)), 0], fmt: 'num' }, { name: 'Share price', values: [0, price], fmt: 'num', color: '#b4232a' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Loans to promoter companies keep rising', unit: 'Loans (₹ crore, March)', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Loans', values: [485, 619, 919, 1033, 1212, 1345], fmt: 'num' }], labels: 'all', source: 'Annual reports' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'Look-through value'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, Math.round(ps(ltv))], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research. No broker covers the stock' },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A JSW group holding company: one big listed stake, a pile of private ones, and loans to the family\'s companies',
  blocks: [
    { p: `JSW Holdings was incorporated in 2001 to hold shares of the Jindal family's steel companies. Today it has three employees. Its main asset is 18.14 crore shares of JSW Steel, ${H.quoted[0].pct}% of JSW Steel, one of India's largest steelmakers. It also owns shares in private promoter-group companies, preference shares of one of them, small stakes in Jindal Steel and Jindal Stainless, and ₹${n0(C.loans.mar26)} cr of loans to group companies. It is a core investment company: RBI rules require at least 90% of its assets to be in group companies.` },
    { exhibit: { type: 'table', title: `What JSW Holdings owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('JSW Steel', '18.14 crore shares, 7.42% of the company', pJsw, `NSE close ₹${n1(X0.JSWSTEEL)}`),
      vr('Other listed shares', 'Jindal Steel, Jindal Stainless, Nalwa Sons', pOthL, 'NSE closes'),
      vr('Private promoter-group companies', 'Sahyog Holdings, Virtuous Tradecorp, Siddeshwari Tradex, Indusglobe and others; OPJ Trading preference shares; two associates', pUnq, 'Audited fair value, Mar-26'),
      vr('Loans and other net assets', 'Unsecured loans to five group companies', pNoa, 'Book, Mar-26'),
      { hl: true, cells: ['**Look-through value**', 'No debt', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, '100%', `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report (note 8); NSE closes on 30-Sep-2026; GAM Research' } },
    { p: `**JSW Steel is ${Math.round(pJsw.value / ltv * 100)}% of the value; the private companies are ${Math.round(pUnq.value / ltv * 100)}%.** The private part is the hard one. These companies belong to the promoter group and hold shares in listed group companies: three of them are also promoters of Jindal Steel (with 18.5%, 7.7% and 6.3%), and two hold JSW Cement. JSW Holdings does not disclose what share of each it owns or what each owns, so we cannot value them at market prices ourselves. We take the audited March 2026 value.` },
    { p: '**Four of these companies also own JSW Holdings** (33.6% together). The structure is circular: part of what JSW Holdings owns is, indirectly, itself.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: no restructuring, but a price bubble in 2024-25',
  blocks: [
    { p: 'Unlike many holding companies, JSW Holdings has not changed shape in our window. It has held the same 18.14 crore JSW Steel shares since at least March 2021, issued no new shares and made no scheme of arrangement (FY26 annual report). What changed was the market price, not the business.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['12-Jul-2001', 'Incorporated; today a core investment company of the JSW group', 'Listed on NSE and BSE (Screener prices from 2005)'],
      ['FY23', 'Jindal Stainless (Hisar) merged into Jindal Stainless', 'Holding became 13.59 lakh Jindal Stainless shares'],
      ['FY24', 'Preference shares in six private group companies converted into equity, 1:1', 'No change in value'],
      ['14-Oct-2024', 'NSE names eight holding companies for a special call auction to discover prices; JSW Holdings is not one of them', 'Holding-company shares re-rate across the market'],
      ['Nov-2024', 'Stock rises 70% in four sessions to a record ₹16,966; exchanges ask about volumes; short-term ASM applied', 'Discount falls from ~70% to ~47% by December'],
      ['Mar-2025 to Jun-2025', 'Price peaks near ₹26,000 (Apr-2025)', 'Discount ~28%, the narrowest at any quarter-end'],
      ['Jan to Mar-2026', 'Price falls from ~₹20,000 to ₹11,302; −22% in the week to 27-Mar-2026', 'Discount back to 66%. We found no announcement explaining the fall'],
      ['28-May-2026', 'AGM notice: loans of up to ₹2,000 cr to group companies; pledge of up to 10 crore JSW Steel shares', 'Voted on at the AGM on 6-Aug-2026'],
    ], source: 'Annual reports FY22-FY26; NSE circular NSE/CML/64544 (14-Oct-2024); Business Today (11-Nov-2024); NSE closes' } },
    { callout: '**Why the history matters for valuation.** Our discount rule takes the median since April 2021. That window includes a 16-month spell (Nov-2024 to Feb-2026) when the stock traded at a 28-51% discount, far narrower than before or after. We keep it, as the rule says, and show the windows before and after it separately in Valuation.' },
  ],
};
module.exports = { narrative, business, history };
