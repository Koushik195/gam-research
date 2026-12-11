// Gallantt Ispat report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts.
const X = require('./GALLANTT.ctx');
const { C, D, F, A, b, n0, n1, MULT, A26, A25 } = X;
const Q = C.q1fy27, GU = C.guidance, G = D.governance, FY = C.fy26, OI = FY.otherIncomeDetail, T = C.treasury;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: flat volume, EBITDA −25% YoY to ₹${n0(Q.opEbitdaScreener)} cr; management says Q2 will be "muted"`,
  blocks: [
    { p: `Revenue was ₹${n0(Q.revenue)} cr (+2% YoY, −5% QoQ). Operating EBITDA was ₹${n0(Q.opEbitdaScreener)} cr (−25% YoY, flat QoQ) at ${n1(Q.opEbitdaScreener / Q.revenue * 100)}%, and net profit ₹${n0(Q.pat)} cr (−29% YoY; EPS ₹${Q.eps}). TMT sales were ${Q.tmtSalesKt} kt, the same as a year earlier and 8% below Q4. ${Q.drivers} The company's EBITDA (with other income of ₹${Q.otherIncome} cr) was ₹${Q.ebitdaCompany} cr, or ₹${n0(Q.ebitdaPerTonne)} a tonne. Capex was ₹${Q.capexQ1} cr. Cash fell ~20% in the quarter as receivables and inventory built up.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(Q.q1fy26.revenue), n0(Q.q4fy26.revenue), n0(Q.revenue)],
      ['Operating EBITDA (Screener)', '247', '184', n0(Q.opEbitdaScreener)],
      ['Company EBITDA (incl. other income)', n0(Q.q1fy26.ebitdaCompany), n0(Q.q4fy26.ebitdaCompany), n1(Q.ebitdaCompany)],
      ['EBITDA per tonne (company, ₹)', n0(Q.q1fy26.ebitdaPerTonne), n0(Q.q4fy26.ebitdaPerTonne), n0(Q.ebitdaPerTonne)],
      ['TMT sold (kt)', '191.8', '207.5', String(Q.tmtSalesKt)],
      ['Pellet production (kt)', '174.5', '221.6', String(Q.pelletProdKt)],
      ['Net profit', n0(Q.q1fy26.pat), n0(Q.q4fy26.pat), n0(Q.pat)],
    ], source: 'Q1FY27 investor presentation pp.12-17, 25 (27-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said (known by 30-Sep-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Q2 and H2', GU.q2], ['Capacity', GU.capacity], ['Revenue', GU.revenue], ['Margin', GU.margin], ['Solar', GU.solar], ['Funding', `${GU.funding} ${GU.mediumTermPlan}`],
    ], source: 'Q1FY27 call (28-Jul-2026; transcript filed 4-Aug-2026); Q4FY26 call (6-May-2026)' } },
    { callout: `**What we assume for the rest of FY27:** Q2-Q4 operating EBITDA of ~₹${n0(F.ebitda[0] - Q.opEbitdaScreener)} cr (~₹${n0((F.ebitda[0] - Q.opEbitdaScreener) / 3)} cr a quarter) against ₹470 cr in the same quarters of FY26: a weak Q2 (monsoon, lower rebar prices), then the new capacity in H2. FY27E EBITDA ₹${n0(F.ebitda[0])} cr (${n0((F.ebitda[0] / A.ebitda[b] - 1) * 100)}% vs FY26) and EPS ₹${n1(F.eps[0])} (FY26 ₹${A.eps[b]}). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but incentive income inside revenue is fading and FY26 profit had help below EBITDA',
  blocks: [
    { p: `Maroti & Associates gave an unmodified opinion on the FY26 accounts, with an emphasis of matter on the 2023 income-tax search (assessments closed with no addition). Four things to adjust for. (1) **Headline EBITDA includes other income:** the company's FY26 EBITDA of ₹${n0(FY.ebitdaCompany)} cr adds ₹${n1(FY.otherIncome)} cr of other income to operating EBITDA of ₹${n0(A.ebitda[b])} cr; we value the latter. (2) **Incentive income is fading:** "other operating revenue" fell from ₹${n0(FY.otherOperatingRevenueFY25)} cr (FY25) to ₹${n0(FY.otherOperatingRevenue)} cr (FY26). It includes state incentives (the company calls itself a "consistent recipient of state-level incentives and tax reimbursements"). The ₹${T.sgstRefund} cr UP SGST reimbursement received in Apr-2026 covered the period up to Jun-2025. The split is not disclosed, but at least part of the FY25-26 margin rested on incentives that are ending (gap). (3) **FY26 profit growth came partly below EBITDA:** EBITDA rose ${n1((A.ebitda[b] / A.ebitda[b - 1] - 1) * 100)}%, but net profit rose ${n1((A.pat[b] / A.pat[b - 1] - 1) * 100)}% because other income jumped from ₹${n0(A.otherIncome[b - 1])} cr to ₹${n0(A.otherIncome[b])} cr (interest on loans ₹${n1(OI.loanInterest)} cr, fixed deposits ₹${n1(OI.fdInterest)} cr) and the tax rate fell from ~29% to ~20%. (4) **Cash conversion is good:** cash from operations was 84% of EBITDA in FY25-26 (Screener).` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (incl. other income)', n0(FY.ebitdaCompany), 'Q4FY26 call; AR FY26'],
      ['Less: other income', `−${n1(FY.otherIncome)}`, 'AR FY26 note 27'],
      { hl: true, cells: ['**Operating EBITDA (our basis, = Screener)**', `**${n0(A.ebitda[b])}**`, 'Includes other operating revenue (₹115 cr)'] },
      ['Other operating revenue FY25 / FY26', `${n0(FY.otherOperatingRevenueFY25)} / ${n0(FY.otherOperatingRevenue)}`, 'AR FY26 note 26; incentives inside, split not disclosed'],
      ['Tax rate FY25 / FY26', '29.5% / 19.8%', 'AR FY26 directors\' report'],
      ['Cash from operations / capex (Screener)', `${n0(A.cfo[b])} / ${n0(A.capex[b])}`, 'Free cash flow positive since FY24'],
    ], source: 'AR FY26 accounts and notes (7-Sep-2026); Screener.in; GAM' } },
    { callout: '**Our approach:** we value operating EBITDA, count cash, investments and the ₹297 cr of ICDs at book in net cash (without the ICDs is a sensitivity row) and carry no one-offs. The patch file starts history in FY22 (merged company) and restates FY22 EPS to the merged share count (₹7.29); nothing in the forecasts changes.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter families (Agrawal, Jalan, Kandoi) own ${CT.promoters}% (Jun-2026), up from 68.9% in FY24-25. About half of that, ~35%, now sits in one family trust (Gallantt Trust) after an FY26 family arrangement. Institutions own almost nothing: foreign investors ${CT.fii}%, Indian funds ${CT.dii}%. The public owns ${CT.public}% through ~${n0(CT.shareholders)} holders, up from ~18,000 in Mar-2025 as the stock ran. **So what:** with ~30% free float, no institutional holders and no broker coverage, the price is set by retail and HNI flows; it can stay far from any estimate of value for a long time, in either direction.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(1) + '% (AR FY26)']), ['Promoter group, total', CT.promoters + '%'], ['Domestic institutions', CT.dii + '%'], ['Foreign investors', CT.fii + '%'], ['Public', CT.public + '%']], source: `BSE shareholding pattern via Screener.in; AR FY26. ${OH.namedNote}` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean balance sheet and a better board, but loans to the real-estate partner and a quick CFO change',
  blocks: [
    { p: `${G.board} ${G.positives}` },
    { verdicts: [
      ['Execution and capital discipline', 'Good', 'Pellet plant, DRI kiln and power built from internal cash; no term debt; net debt cut from ₹525 cr (Mar-23) to ~zero.', 'Earns the benefit of the doubt on the steel expansion.'],
      ['Treasury loans to the real-estate partner', 'Weak', G.flags[0], 'Shareholders\' cash lent to a group business partner; small vs net worth (8%) but the wrong direction for a company with ₹2,200 cr of capex ahead.'],
      ['Real-estate venture beside the steel business', 'Watch', G.flags[1], 'Risk of capital drifting into non-core assets.'],
      ['Income-tax search (2023)', 'Resolved, watch', G.flags[2], 'No financial impact so far.'],
      ['Finance leadership', 'Watch', G.flags[3], 'A CFO hired for the investor push left within months.'],
      ['Minority shareholders', 'Mixed', G.flags[4], 'Promoters waive dividends, which favours minorities a little; the payout is still tiny.'],
      ['Disclosure and audit', 'Improving', G.flags[5], 'Quarterly calls since May-2026 and plant-level volumes are new; still no plant economics.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Annexure D, note 50, MD&A, corporate-governance report); Q4FY26 and Q1FY27 calls; exchange filings (Jul-2026)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ${n0((F.ebitda[0] / A.ebitda[b] - 1) * 100)}% in FY27E, then +${n0((F.ebitda[1] / F.ebitda[0] - 1) * 100)}% and +${n0((F.ebitda[2] / F.ebitda[1] - 1) * 100)}%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast one line on revenue growth and EBITDA margin (the unit-economics chapter gives the reasoning), then add depreciation (4.5% of gross block: ₹${F.dep.map(n0).join(' / ')} cr), other income (₹55 / 35 / 30 cr as cash goes into capex), finance cost (₹40 / 55 / 60 cr), tax at 25.5% and a 4% payout. Capex is ₹900 / 900 / 500 cr. Net cash (with ICDs) of ~₹${n0(-X.netDebt26)} cr at Mar-26 becomes net debt of ₹${n0(-F.treasury[0])} / ${n0(-F.treasury[1])} / ${n0(-F.treasury[2])} cr. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs management (what was said by 30-Sep-2026)', head: ['', 'GAM', 'Management'], wide: [2], rows: [
      ['Revenue after the expansion', `₹${n0(F.sales[1])} cr (FY28E)`, '~₹5,300-5,400 cr (Q4 call)'],
      ['EBITDA margin', `${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} (operating)`, '15-17% now; ~20% after projects and mines (incl. other income)'],
      ['Mines', 'A third of the benefit in FY29E', 'FY28 start; ~₹2,000/t'],
      ['Funding', `Net debt ₹${n0(-F.treasury[1])} cr by Mar-28E`, 'Internal accruals; debt or equity for the next plan'],
      ['Broker estimates', '–', 'None published that we could date and verify'],
    ], source: 'Q4FY26 call (6-May-2026); Q1FY27 call (28-Jul-2026); GAM Research' } },
    { callout: `**Where we differ from management:** mainly on margin. Management's ~20% includes other income and the full mine benefit; our operating margin of 17% in FY29E is ~17.5% on the company's definition (with other income). If the mines start on time and deliver ₹2,000 a tonne, FY29E EBITDA would be ~₹150 cr higher than ours, worth ~₹${n0(150 * MULT.base / X.shares)} a share at our multiple. That is the bull case.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
