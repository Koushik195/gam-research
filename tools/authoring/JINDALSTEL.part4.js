// Jindal Steel report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JINDALSTEL.ctx');
const { C, D, F, SG, n0, n1, bld } = X;
const QC = C.q1fy27.consolidated, CALL = C.q1fy27.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: EBITDA per tonne up to ₹${n0(sq('Q1FY27').adjEbitdaPerT)} despite a shutdown; the Angul ramp-up, not prices, decides the rest of the year`,
  blocks: [
    { p: `In the Jun-2026 quarter Jindal produced 2.40 MT and sold ${sq('Q1FY27').salesMt} MT (−15% QoQ; +17% YoY), because a BOF converter at Angul had to be relined (~0.3 MT of hot metal lost). Net revenue was ₹${n0(QC.netRevenue)} cr (+26% YoY), adjusted EBITDA ₹${n0(QC.adjEbitda)} cr (₹${n0(QC.adjEbitdaPerT)}/t, up ₹1,843/t QoQ) and profit ₹${n0(QC.pat)} cr. Realisations rose ~₹7,500/t on the average (flats +₹7,000, longs +₹4,500) and the value-added share reached 66%; costs rose ~₹5,500/t (coking coal +US$23/t, the Middle East conflict ~US$12-13/t on freight and fuel, iron ore +₹500/t, ~₹2,000/t of lost fixed-cost absorption). Depreciation (₹${n0(QC.dep)} cr) and finance cost (₹${n0(QC.financeCost)} cr) jumped because BF-2, BOF-3, the CRM and the power plant were capitalised in Q4FY26. Net debt was ₹${n0(QC.netDebt)} cr (${QC.netDebtToEbitda}x LTM EBITDA).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Steel sales (MT)', String(sq('Q1FY26').salesMt.toFixed(2)), String(sq('Q4FY26').salesMt.toFixed(2)), String(sq('Q1FY27').salesMt.toFixed(2))],
      ['Net revenue (₹ cr)', n0(QC.q1fy26.netRevenue), n0(QC.q4fy26.netRevenue), n0(QC.netRevenue)],
      ['Adjusted EBITDA (₹ cr)', n0(QC.q1fy26.adjEbitda), n0(QC.q4fy26.adjEbitda), n0(QC.adjEbitda)],
      ['Adjusted EBITDA per tonne (₹)', n0(sq('Q1FY26').adjEbitdaPerT), n0(sq('Q4FY26').adjEbitdaPerT), n0(sq('Q1FY27').adjEbitdaPerT)],
      ['Profit after tax (₹ cr)', n0(QC.q1fy26.pat), n0(QC.q4fy26.pat), n0(QC.pat)],
      ['Net debt, company basis (₹ cr)', '14,400', '16,019', n0(QC.netDebt)],
    ], source: 'Q1FY27 presentation (24-Jul-2026) p.19-23. Adjusted EBITDA excludes one-off FX (−₹6 cr in Q1FY27, +₹292 cr in Q4FY26, +₹21 cr in Q1FY26).' } },
    { exhibit: { type: 'table', title: 'What management said on 25-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Prices', CALL.prices], ['Costs', CALL.costs], ['Volumes', CALL.volumes], ['Capex', CALL.capex], ['Debt', CALL.debt], ['Management', CALL.management], ['Jharkhand', CALL.jharkhand],
    ], source: 'Q1FY27 earnings call transcript (25-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.events.afterCall} We therefore assume ~₹11,700/t for Q2-Q4, about Q1's level: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: three years of exceptional write-downs, two overseas subsidiaries with going-concern flags',
  blocks: [
    { p: `The accounts are audited by Lodha & Co LLP and are unqualified, but the consolidated audit report carries two emphasis-of-matter paragraphs: **Jindal Steel (Mauritius) (JSML)**, the overseas holding company, had accumulated losses of ₹6,966 cr and a negative net worth of ₹5,379 cr at Mar-26, and is a going concern only with the parent's support; and **Wollongong Resources (Australia)**, where the auditors flagged the ₹207 cr mine-restoration provision as subject to significant estimation uncertainty. Four items make reported profit a poor guide to the run-rate: (1) **exceptional items**: ₹871 cr in FY26 (the Australian mine write-down of ₹834 cr plus the labour-code provision), ₹1,229 cr in FY25; (2) **Screener adds exceptional items to other income** (FY26 −₹603 cr = ₹269 cr of normal other income less ₹872 cr); (3) **one-off FX** inside Screener's EBITDA (+₹561 cr in FY26); (4) **standalone write-offs** of loans to JSML (₹3,311 cr in FY26, partly offset by ₹1,878 cr of provisions written back), which cancel in the consolidated accounts but show how much the parent has sunk into the overseas businesses.` },
    { exhibit: { type: 'table', title: 'From reported to underlying profit (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Net profit (Screener)', '5,943', '2,846', '3,361'],
      ['Exceptional items after tax (Screener)', '+75', '−711', '−664'],
      { hl: true, cells: ['**Profit before exceptional items, owners (Screener "profit for PE")**', '**5,863**', '**3,515**', '**4,031**'] },
      ['EPS before exceptional items (₹)', n1(X.epsBy[2024]), n1(X.epsBy[2025]), n1(X.epsBy[2026])],
      ['Reported EPS (₹)', '58.21', '27.57', '33.01'],
    ], source: 'Screener.in schedules; AR FY26 note 64; GAM. EPS on Screener\'s share count (net of ESOP-trust treasury shares).' } },
    { callout: '**Our approach:** forecasts carry no exceptional items and no FX; our P/E history uses EPS before exceptional items (the reported-EPS median is a cross-reference). Watch the overseas businesses: JSML\'s negative net worth means more support from the parent may be needed, and closure costs in Australia are an estimate.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Naveen Jindal promoter group owns ${CT.promoters}% (Jun-2026; 62.36% a year earlier), mainly through OPJ Trading (18.47%), Opelina Sustainable Services (14.42%), Siddeshwari Tradex (7.69%) and Virtuous Tradecorp (6.31%) at Mar-2026. Indian institutions own ${CT.dii}% and rising (18.09% at Jun-2025); foreign investors ${CT.fii}% and falling (9.76%); about ${n0(OH.shareholders / 1000)} thousand individuals and others the rest. ${OH.pledge} The ESOP trust sold most of its treasury shares in FY25-FY26 (0.26 cr left at Mar-26).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Retail and others (Jun-26)', (CT.public + CT.others).toFixed(2) + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 note 21 (31-Mar-2026); pledge from Anand Rathi (26-Jul-2026) and CARE (7-Jul-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a promoter who has sold assets to himself, and a third leadership team in two years',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution', 'Mixed', 'Angul built in stages (BF-2 and BOF-2 in Sep-2025, BOF-3 in Mar-2026); the slurry pipeline missed its Q1FY27 target (still in trials in late July); utilisation still ~60% of steelmaking capacity in Q1FY27.', 'Delivery of the ramp-up is the key test for the new team.'],
      ['Management stability', 'Weak', 'CFO post vacant Jul-2025; interim CFO Oct-2025; CEO from Oct-2025 resigned Jul-2026; new MD, CFO and COO from 24-Jul-2026. Analysts asked about it on the call.', 'Strategy continuity risk; the new MD ran the company in 2019-22.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Value can leak to the promoter group; each deal needs checking.'],
      ['Audit and accounts', 'Moderate', 'Lodha & Co LLP, unqualified; emphasis of matter on JSML (negative net worth ₹5,379 cr) and Wollongong; exceptional items in FY23, FY25 and FY26.', 'Readable, but adjust for one-offs and watch the overseas subsidiaries.'],
      ['Disclosure', 'Good', 'Quarterly presentations with volumes, adjusted EBITDA per tonne, net debt bridges and a capital-allocation scorecard.', 'Enough to track the ramp-up.'],
      ['Dividends', 'Low', '₹2 a share (~6% of profit) while capex runs.', 'Yield ~0.2%.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 materials; press as cited in the history chapter' },
  ],
};

const SB = D.street.brokers.filter(s => s.ebitda?.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E; FY28E EBITDA ~${Math.round((1 - F.ebitda[1] / X.medOf(SB.map(s => s.ebitda.FY28E))) * 100)}% below the street`,
  blocks: [
    { p: `We forecast one consolidated steel business: volume × revenue per tonne and volume × EBITDA per tonne (company adjusted basis; no FX). Capex ₹8,500 / 8,000 / 8,000 cr; depreciation at 3.7% of gross block (~₹3,900-4,500 cr); other income ₹150 cr; finance cost ₹2,200 / 2,050 / 1,950 cr; tax 28%; payout ~6%. One engine effect to know: the model holds working capital at FY26's −11.5% of revenue (other liabilities include deferred tax and capex creditors), so revenue growth releases ~₹${n0(-F.owcChange.reduce((s, v) => s + v, 0))} cr of cash over FY27-29E; without it, net debt at Sep-27E would be ~₹${n0(-(F.owcChange[0] + F.owcChange[1] / 2))} cr higher. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (post-Q1 estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...SB.map(s => `${s.broker} (${s.date.slice(8)}-Jul)`)], rows: [
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), ...SB.map(s => n0(s.ebitda.FY27E))],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), ...SB.map(s => n0(s.ebitda.FY28E))],
      ['FY28E EBITDA per tonne (₹)', n0(bld[1].ept), ...SB.map(s => s.ept28 ? n0(s.ept28) : '–')],
      ['FY28E sales volume (MT)', n1(bld[1].vol), ...SB.map(s => s.vol28 ? n1(s.vol28) : '–')],
      ['Multiple and basis', `${X.MULT.base}x Sep-28E`, ...SB.map(s => `${s.multiple} ${s.on}`)],
    ], source: 'Broker notes as cited in the street table (25-27 Jul-2026); GAM Research. Emkay\'s volume is production (12.8 MT); its multiple was not visible to us.' } },
    { callout: `**Where we differ:** volumes, a little (our ${n1(bld[1].vol)} MT for FY28E vs 11.5-12.4 MT); margins, a lot. The street's FY28E EBITDA per tonne is ₹13,300-16,900; ours is ₹${n0(bld[1].ept)}, about the FY23-26 average plus part of the promised savings. Jindal has not printed above ₹12,000 a tonne in a full year since FY24. Our multiple (${X.MULT.base}x) is inside the street's 7-9x range; it comes from the stock's own history.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
