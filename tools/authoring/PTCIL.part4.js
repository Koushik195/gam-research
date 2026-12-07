// PTC Industries report, part 4: earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./PTCIL.ctx');
const { C, D, F, A, AS, b, n0, n1, pc, rup, isec, epsCagr, epsSep, QIP, FY26 } = X;
const gap = (a, s) => (s ? pc((a / s - 1) * 100) : 'n.a.');

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: profits are real but not yet cash; FY26 relied on other income and an inventory build',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow −₹69 cr in FY26 against ₹102 cr of profit; cumulative FY24-26 CFO −₹151 cr vs profit ₹205 cr`, 'RED'],
      ['Inventory', `₹${n0(FY26.inventories)} cr (+44%), of which ₹${n0(FY26.wip)} cr work in progress; the P&L shows a ₹237 cr inventory credit against ₹343 cr of material bought (AR FY26)`, 'AMBER'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26 (32% of PBT): QIP-cash interest and a ₹${n1(FY26.forexGain)} cr forex gain; Q1FY27 only ₹5 cr`, 'AMBER'],
      ['Tax rate', 'FY26 20%; Aerolloy on the 17% new-manufacturing regime', 'GREEN'],
      ['Auditor', `${C.governance.auditor}; no qualification reported`, 'GREEN'],
      ['Related parties / acquisitions', 'Trac bought for an undisclosed price; goodwill ₹63 cr. Omnibus approval for routine related-party transactions', 'AMBER'],
      ['Disclosure', 'No earnings calls since 2023; no order book; segment data only by entity in presentations', 'AMBER'],
    ], source: 'AR FY26 (MD&A pp. 98-102, notes); Screener.in' } },
    { callout: '**What this means:** the profit is not fiction (Aerolloy\'s margin is visible in its own accounts), but the group has not yet turned profit into cash, and a third of FY26 pre-tax profit came from other income that is now largely gone. We flag accounting AMBER: nothing wrong, but a lot rests on inventory valuation for parts still in qualification.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Agarwal family and its companies) held ${D.ownership.promoter}%, domestic institutions ${D.ownership.dii}%, foreign investors ${D.ownership.fii}% and the public ${D.ownership.public}% (${n0(D.ownership.shareholders)} shareholders). ${rup(D.ownership.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest promoter holdings (31-Mar-2026)', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([h, p]) => [h, `${p}%`]), source: 'AR FY26 note 19 (no change by Jun-2026 per the BSE pattern: promoters 59.72%)' } },
  { callout: `**Float and dilution:** the free float is ~40%, and only ~13% is held by institutions. The ₹1,800 cr equity raise approved on 29-Jun-2026 (QIP, preferential issue or warrants) would cut the promoters to ~56-57% and add ~${n1(QIP.pctShares)}% to the share count at the as-of price; it is not in our numbers because it had not been launched by 30-Sep-2026 (house rule: only issues completed by the as-of date).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management: a capable founder-family team that runs everything; pay rising with profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, m.note]), source: 'AR FY26 (Board\'s report Annexure III; note 19)' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Comment'], wide: [2], rows: [
      ['Track record', 'GREEN', 'Built a titanium/superalloy complex from scratch in five years; ICRA A (Stable)'],
      ['Board and family', 'AMBER', 'Four executive directors from the promoter family (CMD, CFO, two whole-time directors)'],
      ['Pay', 'AMBER', 'CMD pay ₹4.92 cr in FY26 (+48%), 4.85% of consolidated profit'],
      ['Disclosure', 'AMBER', 'No calls, no order book, no numerical guidance; presentations are mostly milestones'],
      ['Capital allocation', 'AMBER', 'Repeated equity raises at rising prices (good for existing holders) but ROE still ~7%; Trac price undisclosed'],
      ['Dividends', 'n.a.', 'None for FY26; cash retained for capex'],
    ], source: 'AR FY26; ICRA (27-Apr-2026); GAM Research' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ${F.salesGrowth.map(g => pc(g)).join(" / ")}, EPS ~${Math.round(epsCagr)}% a year, well below the street`,
  blocks: [
    { p: 'We forecast revenue by entity (castings, Aerolloy, Trac, less intra-group sales), each with its own EBITDA margin; the sum drives a single-segment model. Depreciation is 6% of gross block, other income ₹14-16 cr (the QIP cash is spent), interest 8.5% on the model\'s average net debt (growth is funded with borrowings because working capital is ~112% of revenue), tax 19-20% and no dividend. The Excel model\'s Assumptions sheet holds every input with our reasoning.' },
    { exhibit: { type: 'rows', title: 'Group P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts show net cash (negative = net debt).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'Date', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA margin FY28E', 'EPS FY27E', 'EPS FY28E', 'GAM vs broker, FY28E EPS'], rows: [
      ['ICICI Securities', '2-Jun-26', n0(isec.revenue.FY27E), n0(isec.revenue.FY28E), `${isec.ebitdaMargin.FY28E}%`, n1(isec.eps.FY27E), n1(isec.eps.FY28E), gap(F.eps[1], isec.eps.FY28E)],
      ['S&P Global poll (2 analysts, FY27E only)', 'Feb-26', '~1,062', '–', '–', '138.5 (131-146)', '–', '–'],
      { hl: true, cells: ['**GAM Research**', '**30-Sep-26**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '–'] },
    ], source: 'ICICI Securities results update (2-Jun-2026); StockAnalysis/S&P Global consensus (forecasts dated Feb-2026). Goldman Sachs\' estimates are not public.' } },
    { callout: `We are far below the street: our FY28E EPS of ₹{{F.eps.1|num}} is about a third of I-Sec's ₹${n1(isec.eps.FY28E)}. Three reasons. (1) Revenue: I-Sec has ₹${n0(isec.revenue.FY28E)} cr in FY28E (doubling in a year); we have ₹{{F.sales.1|num}} cr, because we time serial aerospace supply later. (2) Margin: I-Sec has 38.4% in FY28E (Goldman: above 40% by FY29); we have {{F.ebitdaMargin.1|pct}}, with Trac and the castings business diluting Aerolloy's ~42%. (3) Funding: we charge interest on the debt that working capital needs (₹{{F.interest.1|num}} cr in FY28E); I-Sec models little. On I-Sec's FY28E EPS our ${X.MULT.base}x would be worth over ₹50,000; on ours, I-Sec's 50x is worth ~₹${n0(X.altTp.isec)}. Neither combination is the one the market is paying for.` },
  ],
};

module.exports = { quality, ownership, governance, forecasts };
