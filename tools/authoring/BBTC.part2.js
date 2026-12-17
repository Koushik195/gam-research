// Bombay Burmah report, part B-2: the story in charts, what the company owns, history.
const X = require('./BBTC.ctx');
const { C, D, SA, n0, n1, price, sh, ps, pBrit, pBd, pNap, pNfa, pOps, pDisc, other, ltv, all, now, medAll, derived, V, SC, qlab, tpAt, MB, ROLL, H, ASOF_TXT } = X;
const wf = [pBrit, pBd, pNfa, { value: pNap.value + pOps.value }, pDisc].map(p => ps(p.value)); wf.push(wf.reduce((s, v) => s + v, 0));
const BSt = D.street.britanniaStreet, yrs = Object.keys(MB), base = `Base: ${derived.base}% discount, Britannia ₹4,830`;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: mostly Britannia, then an ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['Britannia stake', 'Bombay Dyeing', 'Net financial assets', 'Other', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; listed stakes at NSE closes on 30-Sep-2026' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median over five years, ${n1(now.disc)}% now`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 70, max: 92, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'Behind each share: about ₹9,000 of assets, priced at ₹1,357', unit: '₹ per Bombay Burmah share at quarter-end', x: all.slice(-8).map(r => qlab(r.d)), series: [{ name: 'Look-through value', values: all.slice(-8).map(r => Math.round(r.ltv / H.shares)), fmt: 'num' }, { name: 'Share price', values: all.slice(-8).map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'NSE closes; annual reports; GAM Research' },
      { type: 'hbar', title: 'What decides the rating: the discount and the Britannia price', unit: `Target under each input, ₹; price ₹${n0(price)}`, x: [base, 'Britannia at our ₹4,660 target', `Discount stays at ${n1(now.disc)}%`, 'Both', `Discount ${derived.bull}% (lower quartile)`], series: [{ name: 'Value', values: [tpAt(), tpAt({ br: 4660 }), tpAt({ d: now.disc }), tpAt({ br: 4660, d: now.disc }), tpAt({ d: derived.bull })], fmt: 'inr' }], labels: 'all', highlight: base, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Britannia pays the group ₹900-1,100 cr a year; holders here get ₹119 cr', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Britannia dividend to the group', values: [73.5, 75].map(d => Math.round(d * H.britanniaShares)), fmt: 'num' }, { name: 'Paid to Bombay Burmah holders', values: [Math.round(17 * H.shares), Math.round(C.dividends.fy26Outflow)], fmt: 'num' }], labels: 'all', source: 'Annual reports of Britannia and Bombay Burmah, FY25-FY26' },
      { type: 'column', title: 'Go Airlines emptied the group\'s cash outside Britannia; dividends have refilled it', unit: 'Net financial assets outside Britannia (₹ crore)', x: [...yrs.map(d => `Mar-${d.slice(2, 4)}`), 'Sep-26E'], series: [{ name: 'Net financial assets', values: [...yrs.map(y => Math.round(MB[y].nfa)), Math.round(ROLL.nfa)], fmt: 'num' }], labels: 'all', source: 'Consolidated balance sheets of Bombay Burmah less those of Britannia; Sep-26E is our roll-forward' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit for shareholders: a ₹1,676 cr loss in FY23, ₹1,243 cr in FY26', unit: 'Profit after minorities (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Profit', values: SA.map(a => Math.round(a.patAttr)), fmt: 'num' }], labels: 'all', source: 'Screener.in; annual reports' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'Share price', 'GAM base', 'GAM bull', 'Univest blog (Jun-26)'], series: [{ name: '₹/share', values: [SC.bear.tp, Math.round(price), V.tp, SC.bull.tp, 1800], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; univest.in (5-Jun-2026). Look-through value is ₹' + n0(ps(ltv)) + ' a share' },
    ] },
  ],
};

const vr = (nm, what, stake, p, how) => [`**${nm}**`, what, stake, n0(p.value), n0(ps(p.value)), how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A holding company with one great asset, a pile of cash abroad and four small businesses',
  blocks: [
    { p: `Bombay Burmah is the Wadia family's main holding company. It was founded in 1863 to trade Burmese teak and is one of the oldest listed companies in India. Today its value is a 50.54% stake in Britannia Industries, India's largest biscuit maker. The stake is held through wholly owned companies in the UK, Singapore and Mauritius. Because it controls Britannia, it adds all of Britannia's sales and profit to its own accounts. It also owns 44.6% of Bombay Dyeing, and runs tea estates, an auto-parts unit, a dental-products unit and a plant nursery business.` },
    { exhibit: { type: 'table', title: `What Bombay Burmah owns on ${ASOF_TXT}`, head: ['Item', 'What it is', 'Stake', 'Value (₹ cr)', '₹ / share', 'How we value it'], wide: [1, 5], rows: [
      vr('Britannia Industries', 'Biscuits, cakes, bread, dairy; FY26 revenue ₹19,152 cr, profit ₹2,537 cr', '50.54%', pBrit, 'Market price ₹4,830'),
      vr('Bombay Dyeing', 'Polyester fibre, home textiles, Mumbai real estate; the family\'s other listed company', '44.60%', pBd, 'Market price ₹105.62'),
      vr('Naperol Investments, National Peroxide', 'A group investment company and a hydrogen-peroxide maker', '24.28% each', pNap, 'Fair value at Mar-2026'),
      vr('Net financial assets outside Britannia', 'Bonds, funds, gold and deposits, mostly in Leila Lands (Mauritius); less the parent\'s debt', '100%', pNfa, 'Mar-2026 books plus the August dividend'),
      vr('Own businesses', 'Tea, auto electric parts, dental products, horticulture', '100%', pOps, 'Book capital employed, Jun-2026'),
      { hl: true, cells: ['**Look-through value**', '', '', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'Annual reports FY26 of Bombay Burmah and Britannia; Q1FY27 results; NSE closes; GAM Research' } },
    { p: `**Britannia is ${n1(pBrit.value / ltv * 100)}% of the value.** Anyone who wants Britannia can buy it directly. The only reason to buy Bombay Burmah instead is the discount: you pay about ₹15 for each ₹100 of assets. The question this report tries to answer is whether that is a bargain or just the going rate.` },
    { p: 'The four operating businesses had ₹387 cr of revenue in FY26, 2% of the total. Tea lost ₹14 cr. Auto electric parts, dental products and horticulture earned about ₹19 cr between them. After head-office costs there is no profit left. They do not move the valuation, but they matter in one way: the tea estates sit on land, and sales of estates and other property have produced about ₹173 cr of gains since April 2024.' },
    { callout: '**Two odd features.** First, the group owns 44.6% of Bombay Dyeing and 48.14% of what was Go Airlines, but says it controls neither, so neither is consolidated. Second, two of its associates own shares in Bombay Burmah itself: Naperol holds 9.44% and Bombay Dyeing 3.25%. These cross-holdings count as promoter shares. They help the family keep 74% without owning it all directly.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 163 years old, and still shaped by the last five',
  blocks: [
    { p: 'The company has outlived teak, the Raj and most of its plantations. What matters for today\'s share price happened since 2021: the Go Airlines loss, the Bombay Dyeing land sale that helped clear the debt, and the first real dividend.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: C.history.map(h => h.map(c => c.replace(/Rs(?=[0-9])/g, '₹'))), source: 'Annual reports FY22-FY26; Q1FY27 results (13-Aug-2026); India Ratings (14-Nov-2025)' } },
    { callout: '**What the history says about the discount.** The gap to asset value was 80% in June 2021, before Go Airlines failed. It widened to 89% in March 2023 when the losses were booked, narrowed to 75% in late 2024 when holding companies were in fashion and Bombay Dyeing had sold its land, and is 85% now. It has never been below 70% in this period. The discount is old and stable; events move it by ten points, not fifty.' },
  ],
};
module.exports = { narrative, business, history };
