// New India Assurance report, part B-2: the story in charts, what the company does, history.
const X = require('./NIACL.ctx');
const { C, D, SG, MU, K, K6, Q1, F, V, SC, n0, n1, n2, price, sh, bookT, mult, S5, ST, stMed, NM, mlab, nsePs, SRC } = X;
const LN = SG.lines, FY26 = SG.annual.at(-1), FY24 = SG.annual[0], QQ = SG.quarterly;
const pbNowH = price / MU.BV[MU.fyOf(MU.ASOF)]; // as-of point on the same basis as the series (book at Mar-28E for a Sep-26 date)
const pbPts = [...MU.sPb, [MU.ASOF, pbNowH]].map(([d, v]) => [d, Math.round(v * 100) / 100]);
const moveRows = [...MU.PB.rows].sort((a, b) => a.move - b.move);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `New India has traded at ${n2(MU.HPB.med)}x forward book (median) since 2021; it is at ${n2(pbNowH)}x now`, unit: 'Price ÷ book per share at the end of the next full fiscal year (x); last point 30-Sep-2026', x: pbPts.map(p => p[0]), series: [{ name: 'Forward P/B', values: pbPts.map(p => p[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(MU.HPB.med * 100) / 100, text: `Median ${n2(MU.HPB.med)}x` }, { v: mult, text: `Our multiple ${mult}x`, color: '#cf8f1f' }], source: 'NSE/Screener prices; audited book (excl. FVCA); GAM estimates for FY27E-FY28E book' },
      { type: 'hbar', title: `Listed insurers trade a median ${n1(-MU.PB.f)}% below their own P/B history`, unit: 'P/B on 30-Sep-2026 vs own median since Apr-2021 (%)', x: moveRows.map(r => NM[r.s]), series: [{ name: 'Move', values: moveRows.map(r => Math.round(r.move * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in book value and prices; NSE closes 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the sector move', unit: `Value on Sep-28E book ₹${n1(bookT)}, ₹ per share; price ₹${n0(price)}`, x: ['Base: 0.85x (own median x set move)', 'Non-life peers only', 'Adjusted book (with unrealised gains)', 'No sector move', 'Base + NSE stake (press valuation, after tax)'], series: [{ name: 'Value', values: [V.tp, S5[1].tp, S5[6].tp, S5[4].tp, Math.round((V.tp + X.nseAfterTax[0]) / 5) * 5], fmt: 'inr' }], labels: 'all', highlight: 'Base: 0.85x (own median x set move)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research (NIACL.mult.js)' },
      { type: 'hbar', title: `We are below the street: LSEG median ₹${stMed}, J.P. Morgan ₹175`, unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'LSEG median (3 brokers, 8-Sep)', 'J.P. Morgan (13-May)', 'Share price'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, stMed, 175, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'Reuters (LSEG data) 08-Sep-2026 and 13-May-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Health is now nearly half the book; fire and crop shrank in Q1FY27', unit: 'Gross written premium, ₹ crore', x: LN, series: [{ name: 'FY24', values: LN.map(l => FY24.gwp[l]), fmt: 'num' }, { name: 'FY26', values: LN.map(l => FY26.gwp[l]), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
      { type: 'hbar', title: 'Claims took more than the premium in motor and health in Q1FY27', unit: 'Incurred claims ratio, Q1FY27 (%)', x: LN.filter(l => l !== 'Crop'), series: [{ name: 'Q1FY27', values: LN.filter(l => l !== 'Crop').map(l => QQ[1].icr[l]), fmt: 'pct' }, { name: 'Q1FY26', values: LN.filter(l => l !== 'Crop').map(l => QQ[0].icr[l]), fmt: 'pct' }], labels: 'all', source: `${SRC.q1}, slide 10` },
    ] },
    { pair: [
      { type: 'line', title: 'Market share: 12.6-12.7% of the domestic market, a rise only in the property-heavy Q1', unit: 'Share of industry gross direct premium (%)', x: [...K.map(k => k.fy), 'Q1FY27'], series: [{ name: 'New India', values: [...K.map(k => k.marketShare), Q1.marketShareQ1], fmt: 'pct' }], labels: 'all', min: 10, max: 16, source: 'Company presentations (domestic business)' },
      { type: 'column', title: 'Our forecasts: profit recovers slowly from a weak FY27', unit: 'Net profit, ₹ crore', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net profit', values: [...K.map(k => k.pat), ...F.pat], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest general insurer by premium and net worth, owned 85% by the government',
  blocks: [
    { p: `New India Assurance sells non-life insurance: health and personal accident, motor, fire and property, marine, engineering, liability and crop. In FY26 it wrote ₹${n0(K6.gwp)} cr of gross premium, of which ₹${n0(K6.gdpi)} cr was direct business in India (${n1(K6.marketShare)}% of the industry's ₹${n0(K6.industryGdpi)} cr) and the rest foreign business and reinsurance accepted. It has ${n0(C.offices.india)} offices in India, operations in ${C.offices.countries} countries and ${n0(C.employees.mar26)} employees (Mar-26). CRISIL rates it AAA; AM Best B++ (Good).` },
    { exhibit: { type: 'table', title: 'Lines of business, FY26', head: ['Line', 'GWP (₹ cr)', 'Share', 'Growth', 'Claims ratio', 'Market share (domestic)'], rows: [
      ...LN.map(l => [l, n0(FY26.gwp[l]), `${n1(FY26.gwp[l] / FY26.total * 100)}%`, `${n1((FY26.gwp[l] / SG.annual[1].gwp[l] - 1) * 100)}%`, `${n1(FY26.icr[l])}%`, l.startsWith('Motor') ? `${n1(C.fy26Segments.marketShare.Motor)}% (motor)` : C.fy26Segments.marketShare[l] != null ? `${n1(C.fy26Segments.marketShare[l])}%` : '—']),
      { hl: true, cells: ['**Total**', `**${n0(FY26.total)}**`, '100%', `${n1((FY26.total / SG.annual[1].total - 1) * 100)}%`, `**${n1(FY26.icrTotal)}%**`, `**${n1(K6.marketShare)}%**`] },
    ], source: `${SRC.fy26}, slides 10-11, 14` } },
    { p: `**Channels.** Brokers bring ${n1(C.fy26Segments.channels.Broker)}% of domestic premium, direct business (mostly government and corporate accounts) ${n1(C.fy26Segments.channels.Direct)}%, agents ${n1(C.fy26Segments.channels.Agency)}%, motor dealers ${n1(C.fy26Segments.channels.Dealer)}% and banks only ${n1(C.fy26Segments.channels.Bancassurance)}%. Private insurers lean on banks and online sales; New India has almost no bank channel.` },
    { callout: '**What it is, in one line:** a very large, under-priced underwriter sitting on a large, old investment portfolio. Size gives it the biggest share of government and corporate business; it does not give it pricing power.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a century-old insurer, a 2017 listing that has never recovered its issue price, and a costly wage settlement',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['1919', 'Incorporated in Mumbai (company identification number L66000MH1919GOI000526); state-owned', 'Its "107th year of operation" in 2026'],
      ['Nov-2017', 'Listed on NSE and BSE; the government keeps 85.44%', 'First weekly close ₹338 (Screener series), before the bonus'],
      ['FY19', '1:1 bonus issue (equity capital ₹412 cr to ₹824 cr)', '164.8 crore shares since'],
      ['FY22', 'Profit falls to ₹164 cr (EPS ₹1.0) from ₹1,605 cr', 'Trailing P/E above 100x from Nov-2022 to Feb-2023'],
      ['FY24-FY25', 'PSU stock rally: weekly closes near ₹290 in Feb-2024 and Jul-2024', 'Forward P/B peaked at 2.2x'],
      ['FY25', 'One-time ₹802 cr provision for legacy non-moving reinsurance balances', 'Profit ₹988 cr'],
      ['FY26', 'Wage revision and family-pension revision: ₹3,525 cr charged in the year', 'Combined ratio 122.6% (116.7% without it); ₹5,477 cr gains realised'],
      ['Feb/Aug-2026', 'S. Sivasankar appointed Executive Director (from 20-Feb-2026); given additional charge as CMD from 1-Aug-2026 for three months (Ministry of Finance order)', 'Leadership in transition at the as-of date'],
      ['Jul-2026', 'Q1FY27: net loss ₹257 cr', 'Motor TP claims 122% of premium; property premium down'],
      ['Sep-2026', 'Offers 1.05 crore NSE shares (29.83% of its NSE holding) in NSE\'s IPO; shares in escrow from 8-Sep-2026', 'A large gain when the sale completes; not in our forecasts'],
    ], source: `${SRC.ar}; company presentations; Screener.in; Reuters items via zerodha.com (11-Sep-2026); tradebrains.in (09-Sep-2026)` } },
    { callout: '**Why the history matters.** The stock has never been a compounder: book value per share has grown about 4.5% a year since FY21, and reported ROE has stayed between 1% and 9%. The 2024 rerating was a PSU-wide move, not a change in the business, and it reversed.' },
  ],
};
module.exports = { narrative, business, history };
