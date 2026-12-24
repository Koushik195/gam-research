// GIC Re report, part B-2: the story in charts, what the company does, history.
const X = require('./GICRE.ctx');
const { C, n0, n1, n2, chg, price, sh, V, SC, HPB, PB, OWN, mult, multPost, tpPost, bookT, sPb, byFy, ST, K, Q1, sens, adjJun, exJun, BH, tpOf, streetVal } = X;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], lab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const NM = { ICICIGI: 'ICICI Lombard', NIACL: 'New India Assurance', HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICILIFE: 'ICICI Pru Life', GICRE: 'GIC Re' };
const moves = [...PB.rows.map(r => [NM[r.s], r.move]), ['GIC Re', OWN.move]].sort((a, b) => a[1] - b[1]);
const brokers = [...ST.brokers].sort((a, b) => a.target - b.target), MX = C.mix.product;
const bookRows = BH.filter(r => r.date >= '2021-03-31'), adjOf = r => r.adjusted || r.nwExFvca + r.fvcaSh + r.fvcaPh;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `GIC Re's forward P/B: ${n2(HPB.med)}x median since Apr-2021; our multiple ${mult}x`, unit: 'Price ÷ next full year\'s book incl. unrealised gains (x)', x: sPb.map(([d]) => lab(d)), series: [{ name: 'GIC Re', values: sPb.map(([, v]) => Math.round(v * 100) / 100), fmt: 'x' }], labels: 'last', min: 0, max: 1.1, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: mult, text: `Our multiple ${mult}x`, color: '#b4232a' }, { v: multPost, text: `Post-2023 ${multPost}x` }], source: 'NSE closes; book from annual reports and our forecasts; 58 house points; GAM Research' },
      { type: 'hbar', title: `Insurers have de-rated against their own history; median ${chg(PB.f)}`, unit: 'P/B on 30-Sep-2026 vs own median since Apr-2021', x: moves.map(m => m[0]), series: [{ name: 'Move', values: moves.map(m => Math.round(m[1] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'GIC Re', source: 'Screener.in weekly closes and book value; NSE close 30-Sep-2026. GIC Re shown, not in the median' },
    ] },
    { pair: [
      { type: 'column', title: 'The re-rating: 0.27x in FY23 to 0.81x in FY25', unit: 'Median forward P/B in each fiscal year (x)', x: byFy.map(b => b[0]), series: [{ name: 'Median P/B', values: byFy.map(b => Math.round(b[1] * 100) / 100), fmt: 'x' }], labels: 'all', source: 'GAM Research (house points; FY27 to 30-Sep-2026)' },
      { type: 'line', title: 'What drove it: the combined ratio fell six points', unit: 'Combined ratio (%)', x: K.map(k => k.fy), series: [{ name: 'Combined ratio', values: K.map(k => k.combinedRatio), fmt: 'pct' }], labels: 'all', min: 100, max: 115, source: 'GIC Re results presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share: unrealised gains are a third of it', unit: '₹ per share', x: bookRows.map(r => lab(r.date)), series: [{ name: 'Net worth (company)', values: bookRows.map(r => Math.round(r.nwExFvca / sh)), fmt: 'num' }, { name: 'Incl. unrealised gains', values: bookRows.map(r => Math.round(adjOf(r) / sh)), fmt: 'num' }], labels: 'ends', source: 'GIC Re annual reports FY21-FY26; Q1FY27 deck' },
      { type: 'column', title: 'Health and life have grown; fire and motor shrank', unit: '% of GWP', x: ['Fire', 'Health', 'Motor', 'Agriculture', 'Life', 'Other'], series: MX._cols.map((c, i) => ({ name: c, values: [MX.fire[i], MX.health[i], MX.motor[i], MX.agriculture[i], MX.life[i], MX.misc[i]], fmt: 'pct' })), labels: 'none', source: 'BOB Capital Markets (2-Mar-2026); Q1FY27: health 25%, life 10% (HSIE)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the window and the peer set', unit: `Value, ₹ a share; price ₹${n1(price)}`, x: sens.map(s => s.t.replace(/ \(.*$/, '').slice(0, 60)), series: [{ name: 'Value', values: sens.map(s => s.tp), fmt: 'inr' }], labels: 'all', highlight: sens[0].t.replace(/ \(.*$/, '').slice(0, 60), lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; one input changed at a time' },
      { type: 'hbar', title: 'We are below both brokers; they use 0.8x book or 7.8x EPS on FY28E', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM post-2023 window', 'GAM bull', 'Share price', ...brokers.map(b => b.broker)], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, tpPost, SC.bull.tp, price, ...brokers.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (Street view)' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s national reinsurer: half the domestic market by law and habit, a quarter of its premium from abroad',
  blocks: [
    { p: `GIC Re reinsures the risks that Indian and foreign insurers do not want to keep: fire and engineering, health, motor, crop, life, marine and aviation. Indian insurers must cede it 4% of every policy (the obligatory cession) and offer it their reinsurance first; HSIE puts its domestic share at 52%. About 75% of premium is Indian and 25% foreign (FY26) (domestic and overseas offices). It wrote ₹${n0(K.at(-1).gwp)} cr of GWP in FY26 and ₹${n0(Q1.gwp)} cr in Q1FY27. The Government of India owns ${X.D.ownership.jun26.promoters}%.` },
    { exhibit: { type: 'table', title: 'The business on 30-Jun-2026', head: ['Item', 'Q1FY27', 'FY26', 'Note'], wide: [3], rows: [
      ['Gross written premium (₹ cr)', n0(Q1.gwp), n0(K.at(-1).gwp), `Domestic +${Q1.domesticGrowth}%, foreign ${Q1.intlGrowth}% in Q1`],
      ['Combined ratio', `${Q1.combinedRatio}%`, `${K.at(-1).combinedRatio}%`, `Domestic ${Q1.domesticCR}%, foreign ~${Q1.intlCR}% in Q1`],
      ['Investment income (₹ cr)', n0(Q1.investmentIncome), n0(K.at(-1).investmentIncome), 'Interest, dividends and realised gains'],
      ['Net profit (₹ cr)', n0(Q1.pat), n0(K.at(-1).pat), 'Standalone'],
      ['Book incl. unrealised gains (₹ a share)', n1(adjJun), n1(BH.at(-2).nwExFvca / sh + (BH.at(-2).fvcaSh + BH.at(-2).fvcaPh) / sh), `Company net worth ₹${n1(exJun)} a share in June`],
      ['Solvency ratio', `${Q1.solvency}x`, `${K.at(-1).solvency}x`, 'Minimum 1.5x'],
    ], source: 'GIC Re Q1FY27 deck (corrigendum 19-Aug-2026) and call (20-Aug-2026); FY26 annual report' } },
    { callout: '**A reinsurer is a balance sheet first.** It collects premium years before it pays claims and invests the money in between. GIC Re has ₹1.7 lakh cr of investments and cash against ₹40,571 cr of net premium (FY26): about four years of premium. The underwriting decides whether that float is cheap or expensive; in every year we examined (FY21-FY26) it has been a cost, not a gain.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: listed in 2017, cleaned up in FY22-23, sold down by the Government since 2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ...C.events.map(e => [e.date.length > 7 ? e.date.split('-').reverse().join('-') : e.date.split('-').reverse().join('-'), e.event.replace(/Rs(?=[0-9])/g, '₹'), /bonus/.test(e.event) ? 'Shares doubled to 175.44 cr; per-share history adjusted' : /offer for sale/i.test(e.event) ? 'No new shares; free float up' : /AM Best/.test(e.event) ? 'Helps foreign business' : /IPO/.test(e.event) ? 'Listed' : 'Management continuity'] ),
      ['FY22-FY23', 'Foreign motor and aviation and the crop book pruned (Angel One, 1-Sep-2026; company calls)', 'GWP −8% (FY22) and −15% (FY23); international combined ratio 138% in FY23, 120% by FY26'],
    ], source: 'Company filings and annual reports; press reports as dated in company.json' } },
    { callout: '**Share count: one change only.** The 1:1 bonus in 2018 took shares from 87.72 cr to 175.44 cr; there has been no issue or buyback since, and the two Government offers for sale moved shares between holders. Per-share figures before FY19 in this report are bonus-adjusted.' },
  ],
};
module.exports = { narrative, business, history, NM, lab };
