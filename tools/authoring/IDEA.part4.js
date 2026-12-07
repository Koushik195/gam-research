// Vodafone Idea report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./IDEA.ctx');
const { C, D, F, QS, Q1, Q1Y, n0, n1, n2, cashEb, opsSep } = X;
const QC = C.q1fy27, Q4 = QS[QS.length - 2];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +6%, EBITDA +9%, first net additions since the merger; capex slowed by supply delays`,
  blocks: [
    { p: `In the Jun-2026 quarter revenue was ₹${n0(QC.revenue)} cr (+6.0% YoY, +3.2% QoQ) on customer ARPU of ₹${QC.arpu} (+10.2% YoY). EBITDA crossed ₹5,000 cr (₹${n0(QC.ebitda)} cr, 43.1% margin, +9.1% YoY) and cash EBITDA was ₹${n0(QC.cashEbitda)} cr (+13.5%). Depreciation was ₹${n0(QC.dep)} cr and net finance cost ₹${n0(QC.netFinance)} cr; a ₹${n0(QC.clamGain)} cr fair-value gain on the CLAM-earmarked shares (net exceptional items ₹${n0(QC.exceptional)} cr) cut the loss to ₹${n0(-QC.pat)} cr. Capex was only ₹${n0(QC.capex)} cr because of supply problems linked to geopolitical constraints. Bank debt fell to ₹${n0(QC.bankDebt)} cr; cash was ₹${n0(QC.cash)} cr after the warrant money.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue (₹ cr)', n0(Q1Y.sales), n0(Q4.sales), n0(Q1.sales)], ['EBITDA (₹ cr)', n0(Q1Y.ebitda), n0(Q4.ebitda), n0(Q1.ebitda)], ['Cash EBITDA (₹ cr)', n0(Q1Y.cashEbitda), n0(Q4.cashEbitda), n0(Q1.cashEbitda)],
      ['Customer ARPU (₹)', Q1Y.arpu, Q4.arpu, Q1.arpu], ['Subscribers (mn)', n1(Q1Y.subs), n1(Q4.subs), n1(Q1.subs)], ['4G/5G subscribers (mn)', n1(Q1Y.subs4g), n1(Q4.subs4g), n1(Q1.subs4g)],
      ['Capex (₹ cr)', n0(Q1Y.capex), n0(Q4.capex), n0(Q1.capex)], ['Bank debt + NCDs (₹ cr)', n0(Q1Y.bankDebt), n0(Q4.bankDebt + Q4.ncd), n0(Q1.bankDebt + Q1.ncd)], ['Cash and bank (₹ cr)', n0(Q1Y.cash), n0(Q4.cash), n0(Q1.cash)],
    ], source: 'Quarterly Report Q1FY27 (10-Aug-2026); Sep-2026 investor presentation p.17' } },
    { exhibit: { type: 'table', title: 'What management said on 11-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Funding', QC.funding], ['Guidance', QC.guidance],
      ['ARPU', 'Organic ARPU growth to continue at a similar pace or a little better from ₹195; 66% of customers on 4G/5G smartphones, 34% on 2G.'],
      ['Subscribers', 'Positive net additions led by postpaid and M2M; Q1 is seasonally weak for prepaid (urban-to-rural migration); no impact seen from Airtel\'s priority 5G plan.'],
      ['Costs', 'Network opex held flat despite more sites; some diesel inflation may show in coming quarters.'],
      ['Debt', '"Our debt as we speak is only ₹3,489 crore" (bank ₹211 cr + NCDs ₹3,300 cr), i.e. excluding government dues and leases.'],
    ], source: 'Q1FY27 earnings call transcript (11-Aug-2026, filed 18-Aug-2026)' } },
    { callout: `**After the call (to 30-Sep):** no tariff increase; Airtel withdrew its ₹299 plan and Jio launched its Prime offer (Aug-2026); HSBC (Reduce, ₹8.25) and Jefferies (Buy, ₹20) published opposite views in September; the bank loan was still not announced. We forecast FY27E revenue of ₹${n0(F.sales[0])} cr (+${n1(F.salesGrowth[0])}%) and EBITDA of ₹${n0(F.ebitda[0])} cr. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: FY26\'s profit is an accounting gain; the real result is a ₹24,000 cr loss',
  blocks: [
    { p: 'The accounts are audited by S.R. Batliboi & Associates LLP (EY network) and are unqualified; the FY26 key audit matters are the AGR remeasurement, ₹12,743 cr of regulatory, tax and legal contingent liabilities, and an ₹8,780 cr liability for one-time spectrum charges. Four items distort reported numbers: (1) **the AGR gain**: ₹55,622 cr (₹58,786 cr of exceptional items in all) in Q4FY26, from replacing an ₹80,502 cr liability with the present value (₹24,880 cr) of a smaller, later one; the discount will unwind through finance cost for 15 years; (2) **CLAM fair value**: the 328 cr Vi shares earmarked by Vodafone are marked to market every quarter through exceptional items (+₹1,816 cr in Q1FY27), so Vi\'s profit moves with its own share price; (3) **Ind AS 116**: tower rentals (~₹9,800 cr a year) are not in EBITDA but in depreciation and finance cost, so EBITDA (43% margin) overstates cash earnings (cash EBITDA margin 21%); (4) **interest capitalised into dues**: interest on spectrum dues is accrued, not paid, so operating cash flow flatters the cash position until instalments are paid.' },
    { exhibit: { type: 'table', title: 'From reported profit to the run-rate (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net profit (reported)', '34,552', 'Includes the AGR gain'],
      ['Less: exceptional items after tax', '−58,794', 'Mostly the ₹55,622 cr AGR modification gain'],
      { hl: true, cells: ['**Profit before exceptional items**', '**−24,242**', 'Screener schedule'] },
      ['EBITDA (company) / cash EBITDA', '19,003 / 9,217', 'Difference = lease rentals'],
      ['EPS reported / before exceptional items (₹)', `3.19 / ${n2(-24242 / 10834.3)}`, '10,834 cr shares'],
    ], source: 'Q4FY26 call (18-May-2026); AR FY26; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items after Q1FY27 (FY27E other income includes the ₹1,816 cr Q1 CLAM gain as booked) and no tax. We value on EBITDA, so the AGR gain does not enter the target, but the AGR liability enters net debt at its present value (₹25,254 cr), not at the ₹64,655 cr nominal amount: on a nominal basis net debt would be ~₹39,400 cr higher, ~₹3.5 a share.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The **Government of India owns ${CT.government}%** (5,308 cr shares from the 2023 and 2025 conversions), classified as a public shareholder, not a promoter, in the BSE filings; the promoters keep management control under their shareholders' agreement. The promoters own ${CT.promoters}%: **Vodafone Group ${CT.vodafone}%** and **Aditya Birla Group ${CT.abg}%**; 328 cr of Vodafone's shares are earmarked for five years to settle its CLAM obligations, and ABG's 430 cr warrants would take ABG to ~13% if exercised. Foreign funds hold ${CT.fii}%, Indian institutions ${CT.dii}%, and ~${n1(OH.shareholders / 1e5)} lakh individuals the rest. ${OH.history}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Foreign investors', CT.fii + '%'], ['Domestic institutions', CT.dii + '%'], ['Retail and others', CT.public + '%']], source: 'Quarterly Report Q1FY27 p.16; BSE shareholding pattern via Screener.in (Jun-2026)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: two foreign/Indian promoters with 26%, the state with 49%, and a history of rescues',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Strategy and execution', 'Improving', 'Seven KPIs all positive in Q1FY27; capex orders placed; but supply delays and the unclosed loan slowed the roll-out.', 'Credible plan; delivery is the test.'],
      ['Promoter support', 'Moderate', D.governance.relatedParty, 'Promoters put in money, but far less than the state.'],
      ['The government as 49% holder', 'Watch', 'Supportive (conversions, AGR cut) but also the creditor for ~₹1.45 lakh cr of dues; its interests and minority shareholders\' are not the same.', 'Future help may again come as dilution.'],
      ['Audit and accounts', 'Adequate', 'EY-network auditor; complex regulatory provisions and contingent liabilities (₹12,743 cr).', 'Read the notes on dues and CLAM.'],
      ['Disclosure', 'Good', 'Quarterly report with KPIs, cash EBITDA, bank debt and capex; detailed dues schedules in the annual report.', 'Easy to track.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; Quarterly Report Q1FY27' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E; losses continue`,
  blocks: [
    { p: `We forecast one business: revenue = average subscribers × revenue per user (+${F.salesGrowth.map(v => n1(v) + '%').join(' / ')}), EBITDA margin ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} (Screener basis), capex ₹${F.capex.map(n0).join(' / ')} cr, depreciation at 6.15% of gross block, finance cost ₹21,000-21,500 cr, no tax. EPS is on 11,264 cr fully diluted shares. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow (after interest)', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Street', 'Source'], wide: [3], rows: [
      ['Revenue growth FY26-29E (CAGR)', n1((Math.pow(F.sales[2] / 44873, 1 / 3) - 1) * 100) + '%', '11%', 'Jefferies (10-Sep-2026); management plan ~16.8%'],
      ['Cash EBITDA FY29E (₹ cr)', n0(Math.round(cashEb[2] / 100) * 100), '~27,600', 'Management 3x FY26 (₹9,217 cr)'],
      ['Sep-28E EBITDA (₹ cr)', n0(opsSep), 'n.d.', 'Motilal Oswal values it at ~14.3x (11-Aug-2026)'],
      ['Q1FY27 revenue (₹ cr), pre-results', n0(Q1.sales), '11,502', 'Bloomberg consensus (10-Aug-2026)'],
    ], source: 'As cited; GAM Research. Full broker estimate sets were not available to us.' } },
    { callout: '**Where we differ:** we are below management on everything that needs a price increase, and roughly in line with the cautious brokers on EBITDA. The biggest single difference is cash EBITDA: management\'s plan needs ~₹27,600 cr by FY29, we have about half of that.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
