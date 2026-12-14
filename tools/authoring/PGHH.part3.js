// P&G Hygiene and Health Care report, part 3: the two product lines (hygiene, health care) and the parent.
const X = require('./PGHH.ctx');
const { C, SG, FY26, n0, n1, build, BL, SHARES } = X;
const JY = SG.juneYears, J = Object.fromEntries(JY.map(j => [j.fy, j])), J26 = J.FY26;
const PA = C.parent, R = PA.rows, R26 = R.at(-1), R25 = R.at(-2), R24 = R.find(r => r.period === 'Jun24'), R23 = R.find(r => r.period === 'Jun23'), GD = PA.gdopl;
const pct = (a, c) => Math.round(a / c * 1000) / 10, g = (a, c) => Math.round((c / a - 1) * 1000) / 10;
const full = JY.filter(j => j.months === 12), XJ = JY.map(j => j.fy), cogs26 = FY26.rmConsumed + FY26.tradedGoods + FY26.inventoryChange;
const SPLIT = 'Annual reports FY2020-21 to FY2025-26, revenue-by-product notes; FY25 = nine months';

const hygiene = {
  id: 'hygiene', nav: 'Hygiene (Whisper)', kicker: 'Product line 1 · 67.5% of revenue', title: `Hygiene: ₹${n0(J26.hygiene)} cr, no higher than two years ago, with Whisper's share down about 2.5 points to 44%`,
  blocks: [
    { p: `The annual report gives revenue by product once a year, with no profit. "Other hygiene products", mainly Whisper with a little Old Spice, grew from ₹${n0(J['Jun-20'].hygiene)} cr in the June-2020 year to ₹${n0(J['Jun-24'].hygiene)} cr in the June-2024 year. It was ₹${n0(J26.hygiene)} cr in FY26. At the AGM on 8-Sep-2026 the CFO gave most of the explanation in numbers: Whisper's share is about 44% as measured by Nielsen, and "in the last couple of years, 3 years, we have lost about 250 bips" (2.5 percentage points). In June 2025 management had spoken of "nearly half the market".` },
    { pair: [
      { type: 'column', title: 'Hygiene revenue has been flat since the June-2024 year', unit: '₹ crore; June years, then FY25 (nine months) and FY26', x: XJ, series: [{ name: 'Hygiene', values: JY.map(j => Math.round(j.hygiene)), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SPLIT },
      { type: 'hbar', title: 'Where Whisper says the growth will come from', unit: '% of Indian women or users, as described by management', x: ['Use any sanitary product', 'Pad users who wear one at night (below)', 'Use period pants (below)', 'Whisper value share'], series: [{ name: 'Share', values: [50, 50, 5, 44], fmt: 'pct0' }], labels: 'all', highlight: 'Whisper value share', source: 'AGM transcript 8-Sep-2026 (approximate figures given orally; two are upper limits)' },
    ] },
    { p: `The growth products are working: 10 crore Whisper Period Pants were sold last year, about three times the year before. But they have only replaced sales lost elsewhere. Management's plan is to put more money behind night pads, period pants and product upgrades during FY27. It also says results in the short term "will still be mixed". Higher spending will hit the margin before it helps sales.` },
    { callout: `**Our forecast:** hygiene +${BL.growth.hygiene[0]}% / +${BL.growth.hygiene[1]}% / +${BL.growth.hygiene[2]}% in FY27-29E (₹${n0(build.hygiene[0])} cr to ₹${n0(build.hygiene[2])} cr). That is at or below the category growth management describes, so it assumes share keeps slipping, but more slowly.` },
  ],
};

const healthcare = {
  id: 'healthcare', nav: 'Health care (Vicks)', kicker: 'Product line 2 · 32.5% of revenue', title: `Health care: ₹${n0(J26.healthcare)} cr of mostly Vicks, a strong brand in a slow, weather-driven market`,
  blocks: [
    { p: `Health care is Vicks: ointments and creams (VapoRub) ₹${n0(J26.ointments)} cr, cough drops ₹${n0(J26.coughDrops)} cr and tablets ₹${n0(J26.tablets)} cr in FY26. Revenue jumped ${n0(g(J['Jun-20'].healthcare, J['Jun-21'].healthcare))}% in the June-2021 year and reached ₹${n0(J['Jun-22'].healthcare)} cr a year later. FY26 was only ${n0(g(J['Jun-22'].healthcare, J26.healthcare))}% above that. Management says Vicks is gaining share and holds over half of the cough and cold market, but the market itself is small and grows slowly. The CFO described low single-digit growth over three years and 6-7% a year over five to ten.` },
    { pair: [
      { type: 'stacked', title: 'Health care revenue by product', unit: '₹ crore; June years, then FY25 (nine months) and FY26', x: XJ, series: [{ name: 'Ointments and creams', values: JY.map(j => Math.round(j.ointments)), fmt: 'num' }, { name: 'Cough drops', values: JY.map(j => Math.round(j.coughDrops)), fmt: 'num' }, { name: 'Tablets', values: JY.map(j => Math.round(j.tablets)), fmt: 'num' }], source: SPLIT },
      { type: 'line', title: 'Health care is 31-34% of sales, year after year', unit: 'Health care, % of revenue', x: XJ, series: [{ name: 'Health care share', values: JY.map(j => j.healthcareSharePct), fmt: 'pct' }], labels: 'all', min: 25, max: 40, source: SPLIT },
    ] },
    { p: `Two things could change the pace. The Vicks cough syrup, which management calls the online market leader, is now going into shops. And P&G is adding sleep products. Neither is large enough yet to be reported. The company does not say whether Vicks earns more or less than Whisper, so we cannot tell which line drove the fall in margin in Q1FY27.` },
    { callout: `**Our forecast:** health care +${BL.growth.healthcare[0]}% / +${BL.growth.healthcare[1]}% / +${BL.growth.healthcare[2]}% (₹${n0(build.healthcare[0])} cr to ₹${n0(build.healthcare[2])} cr), with a normal winter from FY28E.` },
  ],
};

const tot26 = R26.royalty + R26.bpo + R26.computer;
const parent = {
  id: 'parent', nav: 'The parent: P&G', kicker: 'The parent', title: `The parent: ₹${n0(tot26)} cr of royalty and service fees in FY26, and ₹${n0(R26.purchaseGoods + R26.processing)} cr of goods and processing bought inside the group`,
  blocks: [
    { p: `P&G owns 70.64% and earns from PGHH in several ways besides dividends. The **royalty** for brands and technology was ₹${n0(R26.royalty)} cr in FY26, ${pct(R26.royalty, R26.revenue)}% of revenue, down from ${pct(R25.royalty, R25.revenue)}% in the nine months before. **Goods** worth ₹${n0(R26.purchaseGoods)} cr came from group companies, ₹${n0(R26.purchaseGoodsPghp)} cr of it from P&G Home Products. **Processing** of Vicks products by Gillette Diversified Operations (GDOPL) cost ₹${n0(R26.processing)} cr. **Services** (back office and computers) cost ₹${n0(R26.bpo + R26.computer)} cr. PGHH also sells goods to the group and shares costs with it. The amounts are disclosed; how the prices are set is not.` },
    { exhibit: { type: 'table', title: 'Payments to and from P&G group companies (₹ crore; periods as reported)', head: ['', 'Year to Jun-2024', 'Nine months to Mar-2025', 'FY26', '% of FY26 revenue'], rows: [
      ...[['Royalty', 'royalty'], ['Back-office services', 'bpo'], ['Computer services', 'computer'], ['Purchase of goods', 'purchaseGoods'], ['Processing by GDOPL (Vicks)', 'processing'], ['Shared expenses charged to PGHH', 'sharedExpense'], ['Shared expenses recovered by PGHH', 'sharedIncome'], ['Sale of products to P&G companies', 'saleProducts']].map(([nm, k]) => [nm, n1(R24[k]), n1(R25[k]), n1(R26[k]), `${pct(R26[k], R26.revenue).toFixed(1)}%`]),
      { hl: true, cells: ['**Dividends to the promoters**', `**${n0(R24.dividendsToPromoters)}**`, `**${n0(R25.dividendsToPromoters)}**`, `**${n0(R26.dividendsToPromoters)}**`, `${pct(R26.dividendsToPromoters, R26.revenue)}%`] },
    ], source: 'AR FY2023-24, FY2024-25 and FY26, related-party notes; royalty as charged in the profit and loss account' } },
    { pair: [
      { type: 'column', title: 'Royalty: 4.4% of revenue in FY26, the lowest in seven periods', unit: 'Royalty, % of revenue; June years, then FY25 (nine months) and FY26', x: XJ, series: [{ name: 'Royalty', values: JY.map(j => j.royaltyPct), fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Annual reports, other-expenses notes' },
      { type: 'column', title: 'Goods and processing bought from the group', unit: '₹ crore; FY25 = nine months', x: ['Jun-23', 'Jun-24', 'FY25 (9m)', 'FY26'], series: [{ name: 'Goods and processing', values: [R23, R24, R25, R26].map(r => Math.round(r.purchaseGoods + r.processing)), fmt: 'num' }], labels: 'all', source: 'Annual reports, related-party notes' },
    ] },
    { h: 'The new Vicks contract' },
    { p: `At the AGM on 8-Sep-2026 shareholders approved a change in how GDOPL makes Vicks. Today PGHH owns the materials and pays a processing fee. In future GDOPL will buy the materials and sell finished goods to PGHH at cost plus 5%, up to ₹${n0(GD.capPerYear)} cr a year for five years (about ${GD.pctOfTurnover}% of turnover). The company's reasons are less working capital and the end of a tax mismatch: processing is taxed at 18% and materials at 12-18%, against 5% on the finished product. The promoters did not vote. Institutions voted entirely in favour and 99.98% of votes cast were for.` },
    { callout: `**How to think about it.** The terms look reasonable and minority holders agreed, so this is not a red flag. But about ${n0((R26.purchaseGoods + R26.processing) / (cogs26 + FY26.processing) * 100)}% of the cost of goods and processing is already priced inside the group, and the new contract will raise that share, because the materials will pass through GDOPL too. One past item deserves a mention: in the year to June 2024 PGHH lent ₹${n0(R24.loanGiven)} cr to GDOPL, repaid within the year, for ₹${n1(R24.loanInterest)} cr of interest. That was more than its whole year-end cash balance. It was repaid with interest, but for a time the company's cash was financing a sister company.` },
  ],
};

module.exports = { hygiene, healthcare, parent, _u: { full, SHARES } };
