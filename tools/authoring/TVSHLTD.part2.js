// TVS Holdings report, part B-2: the story in charts, what the company owns, history and the 2023 demerger.
const X = require('./TVSHLTD.ctx');
const { C, D, SA, n0, n1, price, sh, ps, pTvs, pHc, pOth, pNd, pPref, pDisc, gross, ltv, claims, all13, hist, now, med13, derived, V, SC, qlab, tpAt, weekly } = X;
const wf = [pTvs, pHc, pOth, pNd, pPref, pDisc].map(p => ps(p.value)); wf.push(wf.reduce((s, v) => s + v, 0));
const U = D.tvsMotor.units, HC = C.homeCredit;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: 'Our target: almost all TVS Motor, then a 68% discount', unit: '₹ per share (base case)', x: ['TVS Motor stake', 'Home Credit India', 'Other', 'Net debt', 'Own pref. shares', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; TVS Motor at the NSE close on 30-Sep-2026' },
      { type: 'line', title: `The discount: ${n1(med13)}% median, ${n1(now.disc)}% now, the widest since the demerger`, unit: 'Discount to look-through value (%)', x: all13.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all13.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 40, max: 80, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'TVS Motor rose 19% in the September quarter; TVS Holdings fell 11%', unit: '₹ per share at quarter-end', x: all13.slice(-6).map(r => qlab(r.d)), series: [{ name: 'TVS Motor x 3', values: all13.slice(-6).map(r => Math.round(r.tv * 3)), fmt: 'num' }, { name: 'TVS Holdings', values: all13.slice(-6).map(r => Math.round(r.close)), fmt: 'num' }], labels: 'none', source: 'NSE closes; TVS Motor scaled by 3 to fit. TVS Holdings also went ex a ₹460 preference-share bonus on 8-Sep-2026' },
      { type: 'hbar', title: 'What decides the rating: the discount and the TVS Motor price', unit: `Target under each input, ₹; price ₹${n0(price)}`, x: ['Base: 68% discount, TVS Motor ₹4,106', 'TVS Motor at our ₹3,330 target', `Discount stays at ${n1(now.disc)}%`, 'Both'], series: [{ name: 'Value', values: [tpAt(), tpAt({ tv: 3330 }), tpAt({ d: now.disc }), tpAt({ tv: 3330, d: now.disc })], fmt: 'inr' }], labels: 'all', highlight: 'Base: 68% discount, TVS Motor ₹4,106', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'TVS Motor sold 5.9 million vehicles in FY26, up 24%', unit: 'Vehicles sold (million)', x: Object.keys(U), series: [{ name: 'Vehicles', values: Object.values(U).map(v => Math.round(v / 1e4) / 100), fmt: 'n1' }], labels: 'all', source: 'TVS Motor press releases' },
      { type: 'column', title: 'Home Credit India: the price paid is now over four times the first', unit: '₹ per Home Credit share paid by TVS Holdings', x: ['Feb-25', 'Mar-25', 'Jun-25', 'Mar-26', 'Jul-26'], series: [{ name: 'Price paid', values: [6.29, 12.28, 12.85, 22.99, 26.78], fmt: 'n1' }], labels: 'all', source: 'Company filings; amount paid ÷ shares received' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit for shareholders has risen five times since FY21', unit: 'Profit after minorities (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Profit', values: SA.map(a => Math.round(a.patAttr)), fmt: 'num' }], labels: 'all', source: 'Screener.in; annual reports' },
      { type: 'hbar', title: 'Our target against the price and the stakes', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Univest blog (Jun-26)', 'Look-through value'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, 16500, Math.round(ps(ltv))], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; univest.in (26-Jun-2026)' },
    ] },
  ],
};

const vr = (nm, what, stake, p, how) => [`**${nm}**`, what, stake, n0(p.value), n0(ps(p.value)), how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A holding company: one big listed stake, one growing lender, no operations',
  blocks: [
    { p: `TVS Holdings is the family holding company above TVS Motor, India's third-largest two-wheeler maker. Until August 2023 it was called Sundaram-Clayton and also made die castings. Today it has 60 employees and no factory. It holds 50.26% of TVS Motor and the majority of Home Credit India, a consumer lender. The RBI registered it as a core investment company in March 2024.` },
    { exhibit: { type: 'table', title: `What TVS Holdings owns and owes on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Stake', 'Value (₹ cr)', '₹ / share', 'How we value it'], wide: [1, 5], rows: [
      vr('TVS Motor', 'Two-wheelers, three-wheelers, electric scooters; also owns ~85% of TVS Credit', '50.26%', pTvs, 'Market price ₹4,106'),
      vr('Home Credit India', 'Loans for phones and appliances, cash loans; ₹6,483 cr of loans at Mar-26', '74-80%', pHc, 'Last price TVS Holdings paid, ₹26.78 a share'),
      vr('Other stakes', 'TVS Digital, TVS Training and Services, a private-equity fund', 'various', pOth, 'Cost or fair value'),
      { hl: true, cells: ['**Gross value**', '', '', `**${n0(gross)}**`, `**${n0(ps(gross))}**`, ''] },
      ['Net debt', 'Bonds less cash, after TVS Motor\'s preference shares were redeemed', '', n0(pNd.value), n0(ps(pNd.value)), 'Our roll-forward'], ['Own preference shares', '6%, due by 9-Dec-2027', '', n0(pPref.value), n0(ps(pPref.value)), 'Face value'],
      { hl: true, cells: ['**Look-through value**', '', '', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report; company filings of 2-Jul and 9-Sep-2026; CARE (8-Sep-2026); NSE close; GAM Research' } },
    { p: `**TVS Motor is ${n1(pTvs.value / gross * 100)}% of the gross value.** Everything else is small. Anyone who wants TVS Motor can buy it directly. The only reason to buy TVS Holdings instead is the discount: the market lets you pay about ₹24 for each ₹100 of net assets.` },
    { p: `**No real estate is left.** The housing business, TVS Emerald, was sold on 31-Dec-2024 to a promoter-group company for ₹486 cr. TVS Holdings also owned 2.3% of TVS Credit and sold it during FY24. TVS Credit is now held through TVS Motor, so its value is already in the TVS Motor price.` },
  ],
};

const history = {
  id: 'history', nav: 'History & the 2023 demerger', kicker: 'History', title: 'History: why we start the clock in September 2023',
  blocks: [
    { p: 'Before August 2023 this was a different company. It made die castings for car makers and also held TVS Motor. A scheme approved in March 2023 merged the family\'s old holding companies into it and moved the die-casting factories into a new listed company, also called Sundaram-Clayton. Prices, profits and discounts from before that date cannot be compared with today\'s.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['9-Feb-2022', 'Board approves the three-step scheme', 'Court approval on 6-Mar-2023'],
      ['24-Mar-2023', 'Bonus issue of 9% preference shares, ₹2,347 cr', '₹1,160 a share. ₹873 cr was redeemed in March 2024; the rest was cancelled in the mergers'],
      ['16-Jun and 4-Aug-2023', 'Two family holding companies merged in', 'Share count unchanged at 2.02 crore (19 shares added)'],
      ['11-Aug-2023', '**Die-casting business demerged**, one new share for each old one', 'First day without it, 24-Aug-2023: ₹5,876 to ₹5,097'],
      ['14-Mar-2024', 'Registered as a core investment company', 'RBI rules now apply; spare-parts trading (₹381 cr revenue in FY24) had to close by October 2024'],
      ['31-Dec-2024', 'Housing business sold to a promoter company for ₹486 cr', 'No property left; one-off gain of ₹103 cr'],
      ['3-Feb-2025', 'Buys 80.74% of Home Credit India for ₹554 cr', 'A second large asset; net debt starts to rise'],
      ['1-Sep-2025', 'TVS Motor gives its holders 6% preference shares', 'TVS Holdings gets ₹955 cr of them; paid out in September 2026'],
      ['9-Sep-2026', 'TVS Holdings gives its holders 6% preference shares', '₹460 a share, ₹931 cr in total; a liability until redeemed'],
    ], source: 'Company filings of 4-Aug-2023, 31-Aug-2023 and 9-Sep-2026; annual reports FY24-FY26; NSE closes; CARE (8-Sep-2026)' } },
    { callout: '**How Screener shows it.** Screener lowers the share prices before 24-Aug-2023 to allow for the demerger, but it does not remove die casting from the old sales and profits. FY23 and earlier, and FY24 up to 10 August 2023, therefore include it. We use only prices from September 2023 for the discount and the P/E, and show the longer window as a check.' },
  ],
};
module.exports = { narrative, business, history };
