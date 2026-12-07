// Ramco Cements report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./RAMCOCEM.ctx');
const { C, D, F, SG, n0, n1, bld, MULT, epsBy, epsRep } = X;
const QC = C.q1fy27, UP = QC.update;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +12%, EBITDA ₹${n0(QC.ebitdaScreener)} cr (−23%), EBITDA per tonne down 31% on fuel, packing and the limestone levy`,
  blocks: [
    { p: `In the Jun-2026 quarter Ramco sold ${n1(QC.cementMt)} MT of cement (+12%) and ${QC.ccMt.toFixed(3)} MT of construction chemicals (+13%), at 70% utilisation, despite elections in Tamil Nadu, Kerala and West Bengal. Revenue rose 10% to ₹${n0(QC.revenue)} cr; EBITDA fell 23% to ₹${n0(QC.ebitdaScreener)} cr, ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne on our basis (₹${n0(sq('Q1FY26').ebitdaPerT)} a year earlier), as power and fuel rose ₹104/t YoY and ₹254/t QoQ, packing rose 30% and the TN levy took ~₹39 cr. Cement revenue per tonne was ₹${n0(sq('Q1FY27').cementNsr)} (−2% YoY, +5% QoQ). Profit was ₹${n0(QC.pat)} cr (EPS ₹${QC.eps}) incl. a ₹${QC.exceptional} cr land gain. Net debt rose to ₹${n0(QC.netDebtStd)} cr (standalone).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...QQ], rows: [
      ['Cement volume (MT)', ...QQ.map(q => n1(sq(q).cementMt))],
      ['Total volume incl. construction chemicals (MT)', ...QQ.map(q => sq(q).salesMt.toFixed(2))],
      ['Revenue (₹ cr)', ...QQ.map(q => n0(sq(q).sales))],
      ['Cement revenue per tonne (₹, standalone)', ...QQ.map(q => n0(sq(q).cementNsr))],
      ['EBITDA, Screener basis (₹ cr)', ...QQ.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...QQ.map(q => n0(sq(q).ebitdaPerT))],
      ['Net profit, reported (₹ cr)', ...QQ.map(q => n0(sq(q).patOwners))],
      ['Net profit before exceptional items (₹ cr)', ...QQ.map(q => n0(sq(q).patExExceptional))],
    ], source: 'Screener.in (consolidated; Profit for EPS and Profit for PE schedules); company volumes and revenue by product from the Q1FY27 and Q4FY26 updates' } },
    { exhibit: { type: 'table', title: 'What the company said on 7-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', UP.demand], ['Prices', UP.prices], ['Costs', UP.costs], ['Capacity and capex', UP.capex], ['Debt and asset sales', UP.debt],
    ], source: 'Investor Update 1QFY27 (filed 7-Aug-2026). No earnings-call transcript was published for the quarter.' } },
    { callout: `**What happened after the results (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 is the weakest quarter (fuel peak, monsoon) and H2 recovers to ~₹800/t with the levy gone: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: FY25-26 profit was mostly asset sales; the operating line is clean',
  blocks: [
    { p: 'The accounts are audited jointly by Ramakrishna Raja And Co. and SRSV & Associates (unqualified opinion, FY26). Five things to watch: (1) **land and share-sale gains**: exceptional items were ₹199 cr in FY25 (₹150 cr from Ramco Industries shares, ₹50 cr land) and ₹553 cr in FY26 (₹574 cr land, less a ₹20 cr Labour Code charge), consolidated; Screener puts them into other income, so its "Net Profit" and EPS include them, but its operating profit (our EBITDA) does not; (2) **reported EPS overstates earning power**: ₹29.57 in FY26 against ₹11.0 before exceptional items; (3) **the TN limestone levy** (~₹150 cr in FY26) sat in raw-material cost and ended on 22-Aug-2026; (4) **associates** (Ramco Systems etc.) add a few crore of profit share (₹7 cr in FY26), which our forecasts ignore; (5) **contingent liabilities**: the ₹258.6 cr Competition Commission penalty (under appeal), ₹110 cr of excise disputes and ₹420 cr of bank guarantees (standalone, AR FY26 note 49).' },
    { exhibit: { type: 'table', title: 'From reported profit to earning power (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], wide: [0], rows: [
      ['EBITDA, Screener basis', '1,565', '1,234', '1,437', '306'],
      ['Exceptional items before tax (consolidated)', '4', '199', '553', '13'],
      ['Net profit, reported', '356', '270', '699', '31'],
      ['Exceptional items after tax (Screener)', '3', '168', '439', '10'],
      { hl: true, cells: ['**Net profit before exceptional items**', '**357**', '**104**', '**260**', '**22**'] },
      ['EPS reported / before exceptional items (₹)', `${n1(epsRep[2024])} / ${n1(epsBy[2024])}`, `${n1(epsRep[2025])} / ${n1(epsBy[2025])}`, `${n1(epsRep[2026])} / ${n1(epsBy[2026])}`, '1.3 / 0.9'],
    ], source: 'Screener.in schedules (Exceptional items, Profit for PE, Profit for EPS); AR FY26 note 65; Q1FY27 update' } },
    { callout: '**Our approach:** forecasts carry no exceptional items. The EV/EBITDA history uses Screener operating profit, which excludes the land gains, so the primary multiple is clean. For the P/E cross-check we show both the median on EPS before exceptional items and on reported EPS, and explain in the valuation which one we use. We do not deduct contingent liabilities from the value.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Ramco promoter group owned ${CT.promoters}% at Jun-2026, most of it through two listed group companies, Ramco Industries (21.82%) and Rajapalayam Mills (13.61%). Indian institutions held ${CT.dii}% (LIC 6.43% at Mar-26), foreign investors ${CT.fii}%, the government category ${CT.government}%, and retail and others ${CT.public}% across ${(CT.shareholders / 1e3).toFixed(0)},000 shareholders. The MD holds 0.74% directly. The holdings run both ways: Ramco Cements owns 15.98% of Ramco Systems and small stakes in Ramco Industries and Rajapalayam Mills. Kotak Mahindra MF fell from 6.24% (Mar-25) to 3.26% (Mar-26).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Government (Jun-26)', CT.government + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an independent-majority board, but group cross-holdings, an in-family share sale and steep pay rises',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Capital allocation', 'Weak', 'A debt-funded capex cycle that has not earned its cost of capital; repaired by one-off asset sales.', 'The next leg (Karnataka) must be funded by operations.'],
      ['Related parties and cross-holdings', 'Watch', D.governance.relatedParty, 'Minority holders should watch any further intra-group deals.'],
      ['Board', 'Moderate', '5 of 7 directors independent, including the chairman (AR FY26).', 'Better than most family companies on paper.'],
      ['Pay', 'Watch', D.governance.pay, 'Pay rose with profit that was mostly land gains.'],
      ['Auditors', 'Moderate', 'Two small regional firms as joint auditors; unqualified opinions.', 'No red flag; less depth than a large firm.'],
      ['Disclosure', 'Moderate', 'Quarterly volumes, costs per tonne and revenue by product; no regional or construction-chemicals profit; no call transcripts for recent quarters.', 'Enough for a volume model, not for a margin split.'],
      ['Dividends', 'Moderate', '₹2.50 a share for FY26 (₹59 cr); policy ≥10% of profit.', 'Cash goes to capex and debt first.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY25, AR FY26' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E (no land gains)`,
  blocks: [
    { p: `We build revenue from cement volume × revenue per tonne and construction-chemicals volume × revenue per tonne, and EBITDA from total volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (FY27E guided; FY28-29E include the start of the Karnataka plant, not yet approved); depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}%; dividends ${X.AS.payout.join(' / ')}% of profit. The engine holds working-capital days constant, so growth releases some cash (Ramco runs negative working capital). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => ({ '@GAM_EB27': n0(bld[0].ebitda), '@GAM_EB28': n0(bld[1].ebitda), '@GAM_EPS27': n1(F.eps[0]), '@GAM_EPS28': n1(F.eps[1]), '@GAM_EPT27': n0(bld[0].ept), '@GAM_EPT28': n0(bld[1].ept), '@GAM_MULT': MULT.base + 'x Sep-28E' }[c] ?? c))), source: 'Broker notes as cited in the street table (ICICI Direct, BOBCAPS, Emkay, Choice own PDFs; MOFSL and ICICI Securities via DSIJ summaries); GAM Research.' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@EPT28', n0(bld[1].ept)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
