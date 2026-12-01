// JSW Steel report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JSWSTEEL.ctx');
const { C, D, F, SG, ST, n0, n1, medTp, epsSep, ebSep, bld } = X;
const QC = C.q1fy27.consolidated, CALL = C.q1fy27.call, qm = X.M.quarterly, qi = qm.labels.length - 1;
const qv = (k, lab) => qm[k][qm.labels.indexOf(lab)];
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: record EBITDA per tonne (₹${n0(sq('Q1FY27').adjEbitdaPerT)}) on lagged price gains; Q2 brings dearer coal and more volume`,
  blocks: [
    { p: `In the Jun-2026 quarter, the first without BPSL, JSW sold 6.25 MT (+4% YoY pro forma; −12% QoQ as Vijayanagar BF-3 was shut for its upgrade) and reported revenue of ₹${n0(QC.revenue)} cr (+19% YoY pro forma), adjusted EBITDA of ₹${n0(QC.adjEbitda)} cr (₹${n0(QC.pfQ1fy26.adjEbitda)} cr a year earlier) and profit of ₹${n0(QC.pat)} cr (EPS ₹${QC.eps}). Realisations rose because part of Q4's price increases were billed in Q1 and HRC averaged 9% more than in Q4; coking coal cost US$17/t more. Finance cost fell 17% YoY on lower debt; the tax rate fell as JVML is in the concessional regime. JFE paid the second ₹7,875 cr tranche on 30-Jun-2026, and net debt fell to ₹46,157 cr (1.46x LTM EBITDA).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26 PF', 'Q4FY26 PF', 'Q1FY27'], rows: [
      ['Steel sales (MT)', '6.03', '7.07', '6.25'],
      ['Revenue (₹ cr)', n0(QC.pfQ1fy26.revenue), n0(QC.pfQ4fy26.revenue), n0(QC.revenue)],
      ['Adjusted EBITDA (₹ cr)', n0(QC.pfQ1fy26.adjEbitda), n0(QC.pfQ4fy26.adjEbitda), n0(QC.adjEbitda)],
      ['Adjusted EBITDA per tonne (₹)', n0(QC.pfQ1fy26.adjEbitda * 10 / 6.03), n0(QC.pfQ4fy26.adjEbitda * 10 / 7.07), n0(QC.adjEbitda * 10 / 6.25)],
      ['Profit after tax (₹ cr)', n0(QC.pfQ1fy26.pat), n0(QC.pfQ4fy26.pat), n0(QC.pat)],
      ['India operations: sales (MT) / adjusted EBITDA (₹ cr)', '5.78 / 6,913', '6.94 / 8,504', `6.02 / ${n0(C.q1fy27.india.adjEbitda)}`],
      ['Net debt, company basis (₹ cr)', '79,850 (Jun-25, reported)', '53,870 (Mar-26)', '46,157 (Jun-26)'],
    ], source: 'Q1FY27 presentation (17-Jul-2026) p.27, 34, 37-38. PF = pro forma excluding BPSL.' } },
    { exhibit: { type: 'table', title: 'What management said on 17-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Prices', CALL.prices], ['Costs', CALL.costs], ['Volumes', CALL.volumes], ['Demand and imports', CALL.demand], ['JVML', CALL.jvml], ['Coated products', CALL.coated], ['Debt', CALL.debt],
    ], source: 'Q1FY27 earnings call transcript (17-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** HRC kept rising, to ~₹58,000/t in mid-August (Nomura) and ~₹62,000/t, a multi-year high, in early September (IDBI Capital), while rebar recovered from ~₹48,000/t to ~₹53,000/t. Coking coal was guided US$12-15/t higher in Q2. We therefore assume ~₹13,700/t for Q2-Q4, a little below Q1: FY27E adjusted EBITDA ₹${n0(bld[0].ebitda)} cr on 28.6 MT. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: FY26 profit is two-thirds one-off; FX and the JV accounting need adjusting',
  blocks: [
    { p: 'The accounts are audited by S R B C & Co LLP (EY network) and are unqualified; the BPSL loss-of-control accounting was a key audit matter. Four items make reported profit a poor guide to the run-rate: (1) **the BPSL gain**: ₹18,051 cr booked as an exceptional item in Q4FY26 (₹15,383 cr after tax in Screener\'s data), of which ₹2,873 cr belonged to BPSL\'s minority holders; normalised FY26 profit was ₹8,698 cr; (2) **a deferred gain** of ₹2,301 cr held as a liability, released into profit as the JV earns: a non-cash boost to future other income; (3) **unrealised FX** on foreign-currency borrowings (₹2,584 cr between adjusted EBITDA and Screener\'s operating profit in FY26): the company\'s "adjusted EBITDA" excludes it, Screener does not; (4) **Screener adds exceptional items** to other income (FY26 ₹18,489 cr including ₹17,241 cr of exceptional items).' },
    { exhibit: { type: 'table', title: 'From Screener to our basis (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net profit (Screener, before minorities)', '25,508', 'Includes the BPSL gain'],
      ['Less: minorities', '−3,192', 'Mostly BPSL\'s outside holders\' share of the gain'],
      { hl: true, cells: ['**Profit to owners**', '**22,316**', 'Our "net profit" (JSWSTEEL.patch.js)'] },
      ['Less: exceptional items after tax and minorities', '−12,129', '₹15,002 cr (Screener) less ₹2,873 cr minorities'],
      ['Profit to owners before exceptional items (Screener basis)', '10,187', 'Company normalised figure: ₹8,698 cr'],
      ['EPS: reported / before the gain (₹)', '91.26 / ~41.7', '244.5 cr shares'],
    ], source: 'AR FY26 consolidated P&L and note 48; Q4FY26 presentation; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, ₹400 cr a year of FX and other items below adjusted EBITDA, and no release of the deferred gain beyond what sits in our other-income assumption. Our P/E history uses FY26 EPS before the BPSL gain. Note that "normalised" profit differs between the company (₹8,698 cr) and Screener\'s schedule (₹10,506 cr before minorities): the definitions of exceptional items differ.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Jindal family's promoter entities own ${CT.promoters}% (Jun-2026; 45.31% from Jun-2025 to Mar-2026): the largest are JSW Techno Projects Management (10.82%), JSW Holdings (7.42%) and Vividh Finvest (5.86%). **JFE Steel of Japan owns 15.00%** (at both Mar-2025 and Mar-2026) and is classified with foreign holders, so the "FII" figure of ${CT.fii}% includes it: free-floating foreign funds hold ~11%. Indian institutions own ${CT.dii}% (LIC 5.13% at Mar-2026, down from 6.45%) and ~6.1 lakh individuals the rest. Promoter shares are not pledged on the data we have (PL's note shows nil). Two pending deals would raise the promoter stake: the Piombino merger (to ~46.7%) and the BMM Ispat merger.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors incl. JFE (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', (CT.public + CT.others + CT.government).toFixed(2) + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 consolidated note 20 (31-Mar-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: strong execution, a promoter who controls the group, and frequent related-party dealings',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution and capital allocation', 'Good', 'Projects broadly on time (BF-3 Jun-2026; Dolvi Phase-III on track for Sep-2027); the JFE deal crystallised BPSL\'s value at the right moment; leverage caps lowered.', 'Management delivers on volume.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Value can leak to group companies; each deal needs checking.'],
      ['Promoter transactions', 'Watch', 'BMM Ispat (promoter-group owned, EV ₹6,400 cr) and Piombino (17.35% owned by a promoter entity) are being merged in for new JSW shares.', 'Shareholder approval obtained for Piombino (98.59%); terms look close to fair on our numbers.'],
      ['Audit and accounts', 'Good', 'EY-network auditor, unqualified; complex consolidation (JVs, deferred gain, FX).', 'Readable, but adjust for one-offs.'],
      ['Disclosure', 'Good', 'Detailed quarterly presentations (volumes, EBITDA by entity, capex, net debt), pro forma restatements.', 'Better than most Indian industrials.'],
      ['Dividends', 'Moderate', '~20% of normalised profit; growth first.', 'Low yield (~0.6%).'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 materials; company filings via press' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: 'We forecast one consolidated steel business: volume × revenue per tonne and volume × adjusted EBITDA per tonne, less ₹400 cr a year of FX and other items to reach Screener\'s EBITDA. Capex ₹23,000 / 30,000 / 30,000 cr; depreciation at 5.0% of gross block; other income ₹2,000-2,600 cr; finance cost ₹6,900-7,400 cr; tax (with minorities) 25%; payout 20%. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Motilal Oswal (17-Jul)', 'BOB Capital (18-Jul)', 'Street method'], rows: [
      ['FY27E sales volume (MT)', n1(bld[0].vol), '–', '–', 'Guidance 28.6'],
      ['FY28E sales volume (MT)', n1(bld[1].vol), '~30', '–', ''],
      ['FY28E adjusted EBITDA (₹ cr)', n0(bld[1].ebitda), '44,100', '44,250 (Jun-28E)', '7.8-9.5x EV/EBITDA'],
      ['FY28E EBITDA per tonne (₹)', n0(bld[1].ept), '~14,000', '–', ''],
    ], source: 'Motilal Oswal (17-Jul-2026), BOB Capital (18-Jul-2026) as cited in the street table; GAM Research. Other brokers\' estimates were not available to us in full.' } },
    { callout: `**Where we differ:** volumes, no; margins, yes. Our Sep-28E adjusted EBITDA is ₹${n0(X.adjSep)} cr against ~₹44,000 cr for the street's FY28E, because we assume EBITDA per tonne eases to ₹12,000-12,500 rather than holding ~₹14,000. Our multiple (${X.MULT.base}x) is inside the street's 7.8-9.5x range.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
