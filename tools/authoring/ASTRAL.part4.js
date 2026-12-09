// Astral report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ASTRAL.ctx');
const { C, D, F, SQ, QL, LINES, n0, n1, n2, pc, Q1, FY26, TREAS_INC, treas0, ST } = X;
const OH = D.ownership, G = C.guidance, MG = C.management, OI = FY26.otherIncomeSplit;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: flat pipe volume, profit +52%; guidance kept, upgrade promised after Q2',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: plumbing +${n1(Q1.plRevYoY)}% on flat tonnes (the industry fell 9-10%), paints & adhesives +${n1(Q1.paRevYoY)}%. EBITDA (Screener basis) rose 25% to ₹${n0(Q1.ebitda)} cr, a ${n1(Q1.ebitdaMargin)}% margin (${n1(Q1.ebitdaMarginLy)}%): gross margin +1.2 points to 40.6% (PL) on mix (less agri pipe) and better use of the new plants, partly offset by adhesives (raw materials up 15-16%, prices up 6-8%). Profit rose ${n1(Q1.patYoY)}% to ₹${n0(Q1.pat)} cr (EPS ₹${n2(Q1.eps)}), helped by lower interest (₹5.8 cr vs ₹12.3 cr, PL). Management said there was "not really" an inventory gain or loss. The stock rose ~9% on 13-Aug.` },
    { exhibit: { type: 'table', title: 'What management guided (Analysts\' Meet 20-May-2026; Q1FY27 call 12-Aug-2026)', head: ['Topic', 'Guidance', 'When'], wide: [1], rows: G.map(g => [g.item, g.value, g.when]), source: 'Analysts\' Meet and Q1FY27 call transcripts' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is the peak season', unit: 'Revenue (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EBITDA margin: 14-18%', unit: 'EBITDA margin (%), Screener basis', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**What to read into it:** the quarter showed the business working (share gains, a higher plumbing margin, adhesives growing 25%) but not yet the volume recovery the guidance needs. July\'s +40% is partly restocking. The real test is Q2FY27 (results due by mid-November 2026): management said it would revisit guidance then.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean; the noise is resin inventory and the definition of EBITDA',
  blocks: [
    { exhibit: { type: 'table', title: 'From EBITDA to profit (FY26, ₹ crore)', head: ['Item', 'FY26', 'Comment'], rows: [
      ['EBITDA, company basis', '1,109', 'Plumbing ₹917 cr + paints & adhesives ₹193 cr; includes allocated other income'],
      ['EBITDA, Screener / PL basis', '1,062', 'Before other income: the basis we forecast on'],
      ['Other income (AR)', n1(FY26.otherIncome), `Mutual-fund gains ₹${OI.mfGains} cr, interest ₹${OI.interest} cr, forex ₹${OI.forex} cr, other ₹${n1(OI.assetSales + OI.misc)} cr`],
      ['Exceptional items', n1(FY26.exceptional), `${FY26.exceptionalSplit}; Screener nets them inside other income (₹25 cr)`],
      ['Minority interests', n1(FY26.nci), 'Gem Paints/Astral Chemie partners, bought out in FY26: none left at Mar-2026'],
      { hl: true, cells: ['**Net profit to owners / EPS**', '**536.6 / ₹19.97**', '26.87 crore shares'] },
    ], source: 'AR FY26 consolidated P&L and note 24; Investor Presentation; JM Financial (12-Aug-2026); Screener.in' } },
    { p: 'Cash conversion is good: operating cash flow before tax was 85-123% of EBITDA in FY20-FY26 (Screener), and FY26 cash flow (₹1,117 cr) was helped by payables rising ₹296 cr. Two things to watch. First, the company\'s own "EBITDA" includes other income allocated to segments, so its margins (16.9% in FY26) run ~0.7 points above Screener\'s and PL\'s (16.2%); we use the lower basis and so does most of the street. Second, the FY26 exceptional items (₹22.6 cr, 4% of profit) are left in the EPS history; they are too small to change the multiple. We use EPS to owners (after minorities), which the patch in our model applies (Screener\'s Net Profit row is before minorities).' },
    { callout: '**Accounting flag: GREEN.** Big-four network auditor (SRBC & Co., EY), no qualifications, goodwill tested every year (₹316 cr), no minorities left, little debt. The cyclical noise is resin inventory, which the company does not quantify each quarter.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Engineer family) holds ${n2(OH.promoter)}% (Jun-2026), unpledged. Foreign institutions hold ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}%, government ${n2(OH.government)}%, the public ${n2(OH.public)}%. ${OH.trend} ${OH.named}` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-run company; the demerger U-turn is the one blot',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', MG.map(m => `${m.name}: ${m.role}`).slice(0, 4).join('; '), 'Good'],
      ['Succession', 'Both sons are executives (plumbing; adhesives & paints); a professional CFO on the board', 'Good'],
      ['Capital allocation', 'Debt-light, ~20% payout, organic build-out; but ₹1,500 cr of capex and paints/UK acquisitions have not yet earned their cost, and ROCE fell from 29% to 19%', 'Amber'],
      ['Strategy consistency', 'Chemicals demerger approved on 25-Jun-2026 and withdrawn on 29-Jul-2026 after shareholder push-back and a consultant\'s advice', 'Amber'],
      ['Disclosure', 'Segment volumes, margins and sub-segment growth every quarter; capex split; but no inventory-gain figure', 'Good'],
      ['Auditor', MG[4].role, 'Good'],
      ['Promoter pledge', 'Nil (PL, Jun-2026)', 'Good'],
    ], source: 'AR FY26; Analysts\' Meet 20-May-2026; Q1FY27 call; NSE filing 29-Jul-2026' } },
    { callout: '**On the demerger:** the board approved splitting the chemicals business into Astral Chemie on 25-Jun-2026 and the stock fell ~9-10%; five weeks later it withdrew the plan, saying an independent consultant advised that the business was too small and that large shareholders and analysts preferred one company. Listening to shareholders is good; approving a scheme that they then rejected suggests the board had not tested it first. Management says the idea is off the table for at least five years.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; in the middle of the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (plumbing ${LINES.map(r => n0(r.plVol / 1000)).join(' / ')}k tonnes; paints & adhesives ₹${LINES.map(r => n0(r.pa)).join(' / ')} cr); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr. Other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr = treasury income ₹${TREAS_INC.map(n0).join(' / ')} cr (5% on net cash, ₹${n0(treas0)} cr at the start) + ₹15 cr of forex and miscellaneous income. Interest ₹45 / ₹40 / ₹40 cr; tax {{as.taxRate.0|pct}}. FY27E EPS rises ${pc((F.eps[0] / 19.97 - 1) * 100)} on FY26's ₹19.97, helped by Q1's ₹${n2(Q1.eps)} (+48%).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. Net treasury opens at ₹${n0(treas0)} cr.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'PL (12-Aug)', 'JM Financial (12-Aug)', 'Equirus (28-Jun)'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', '7,862', '~7,600', '7,650'],
      ['EBITDA margin FY27E', '{{F.ebitdaMargin.0|pct}}', '16.8%', '~15.8%', '16.9%'],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', '28.40', '~24.7', '26.30'],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', '35.60', '~29.3', '33.30'],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', `**${pc((F.eps[1] / 35.6 - 1) * 100)}**`, `**${pc((F.eps[1] / 29.3 - 1) * 100)}**`, `**${pc((F.eps[1] / 33.3 - 1) * 100)}**`] },
    ], source: 'PL (EPS and revenue as published); JM Financial (EPS implied by its P/E of 59.2x/50.0x at ₹1,464; revenue and margin from its ₹76 bn / ₹12 bn rounded figures); Equirus (28-Jun-2026). Motilal: FY26-28E PAT CAGR 30%; BOBCAPS: FY26-29E EPS CAGR ~21%; Anand Rathi: FY26-28E EPS CAGR 31.8%.' } },
    { callout: '**Where we differ.** Our FY27E and FY28E EPS sit between JM Financial (the most cautious, ~₹29 for FY28E) and PL (₹35.6). We take guidance-level plumbing volume (+11%, then +12%) and a smaller realisation gain than management\'s "value 10 points above volume", and we give the CPVC resin plant only about half a margin point in FY28. Our FY26-28E EPS CAGR is {{F.epsGrowth.1|pct}} in FY28E after {{F.epsGrowth.0|pct}} in FY27E, i.e. ~28% a year: at the low end of the street\'s 26-34%.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
