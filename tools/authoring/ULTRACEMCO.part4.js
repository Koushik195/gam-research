// UltraTech report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ULTRACEMCO.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT, A26 } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volumes +${n1(QC.domesticGreyGrowth)}%, EBITDA ₹${n0(QC.ebitdaScreener)} cr, per-tonne margin held through a fuel shock`,
  blocks: [
    { p: `In the Jun-2026 quarter UltraTech sold ${n1(sq('Q1FY27').salesMt)} MT of cement (domestic grey +${QC.domesticGreyGrowth}% YoY, well ahead of the industry's ~7-8%), at ${QC.utilisation}% utilisation (${QC.utilisationLY}% a year earlier) on a 200 MTPA base. Revenue rose 16% to ₹${n0(QC.revenue)} cr; EBITDA was ₹${n0(QC.ebitdaScreener)} cr on Screener's basis (₹${n0(QC.ebitdaCompany)} cr company basis, +12%), ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne on our basis, about level with a year earlier despite fuel (₹874 → ₹915 a tonne) and packing bags (₹9 → ₹12 a bag) rising with the West Asia conflict. Profit to owners was ₹${n0(QC.patOwners)} cr (EPS ₹${QC.eps}). Net debt fell to 0.87x EBITDA.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Sales volume (MT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).ebitdaPerT))],
      ['Revenue per tonne (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).revPerT))],
      ['Net profit to owners (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); company volumes as cited in segments.json; Q1FY27 call (20-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 20-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Capacity', CALL.capacity], ['India Cements', CALL.indiaCements], ['Balance sheet', CALL.balance], ['Other', CALL.other],
    ], source: 'Q1FY27 earnings call transcript (20-Jul-2026, filed 23-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 EBITDA per tonne falls by roughly the ₹130-140 guided and H2 recovers as fuel eases: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit and small one-offs; acquisitions and a tolling deal blur the per-tonne numbers',
  blocks: [
    { p: 'The accounts are audited jointly by Deloitte Haskins & Sells and KKC & Associates, with no qualification for FY26. Five things to watch: (1) **acquisitions change the base**: India Cements is in the numbers from 24-Dec-2024 and Kesoram from 1-Mar-2025, so FY25-26 growth is part bought; (2) **minorities**: consolidated profit includes 100% of India Cements, so we put net profit and EPS on the owners\' basis (₹8,166 cr in FY26 vs ₹8,188 cr before minorities); (3) **India Cements\' own margin is understated** because it makes cement for UltraTech under a tolling arrangement while marketing costs sit with UltraTech (Q4FY26 call); (4) **one-offs are small**: exceptional items were +₹193 cr in FY25 and −₹14 cr in FY26 (Screener), and a mark-to-market loss on hedged US$ debt hit Q4FY26 EBITDA (management); (5) **contingent liabilities** of ~₹6,070 cr plus the ₹1,804 cr CCI penalty under appeal since 2016.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company PBIDT (consolidated, incl. other income)', '17,598', 'AR FY26 MD&A'],
      ['Less: other income and other items', '−594', 'Screener other income ₹439 cr (after −₹14 cr exceptional)'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', `**${n0(A26.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['Net profit before / after minorities', '8,188 / 8,166', 'Minorities ₹23 cr (India Cements near break-even)'],
      ['Exceptional items after tax (Screener)', '−11', 'Kept (small)'],
      ['EPS (₹)', '277.10', '29.47 cr shares'],
    ], source: 'AR FY26 (MD&A, consolidated statements); Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items; our P/E history uses reported EPS to owners (one-offs are too small to matter). Minorities rise as India Cements becomes profitable; we carry them in the tax line (~0.3-0.5 points). We do not deduct contingent liabilities from the value; the CCI case is a risk, not a base case.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Aditya Birla promoter group owned ${CT.promoters}% at Jun-2026, almost all through Grasim Industries (56.11%). Indian institutions held ${CT.dii}% (up from 16.85% a year earlier) and foreign investors ${CT.fii}% (down from 15.23%): domestic funds have been the buyers. Retail and others hold ~${n1(CT.public + CT.others)}%, across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. The free float is ~41%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.others + CT.government) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional group company with a clean record; a planned MD handover in Dec-2026',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution and capital allocation', 'Good', '200 MTPA a year ahead of target; acquired brands converted a quarter early; capex funded from cash flow with net debt below 1x EBITDA.', 'Delivers what it guides.'],
      ['Acquisition discipline', 'Watch', 'Bought India Cements at ~₹9,700 cr for 81.5% plus debt, for a loss-making 14.45 MTPA; payback depends on the ₹1,000/t target.', 'Scale first; returns later.'],
      ['Control and minority interests', 'Moderate', 'Grasim (56%) controls; group transactions (tolling with India Cements, Hindalco rod for cables) are disclosed and approved.', 'Aligned with minorities so far.'],
      ['Board', 'Good', 'Half independent; Birla family chairs; joint statutory auditors.', 'Standard for a large group company.'],
      ['Related parties', 'Moderate', D.governance.relatedParty, 'Monitor the tolling mark-up.'],
      ['Disclosure', 'Good', 'Quarterly presentations with volumes, costs per tonne, India Cements metrics; detailed calls.', 'Enough to model per tonne.'],
      ['Dividends', 'Good', `Payout rising: ₹77.50 for FY25, ₹240 for FY26 (₹7,072 cr, ~87% of profit); policy now a % of profit.`, 'Cash returns rising with cash flow.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E, ₹${n0(F.eps[1])} in FY28E, ₹${n0(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We forecast one consolidated cement business: volume × revenue per tonne and volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr; depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}% (incl. minorities); dividends paid ₹240 a share in FY27E (the FY26 dividend, paid Aug-2026), then 35% of profit. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => (c === '@GAM_EB27' ? n0(bld[0].ebitda) : c === '@GAM_EB28' ? n0(bld[1].ebitda) : c === '@GAM_EPS27' ? n0(F.eps[0]) : c === '@GAM_EPS28' ? n0(F.eps[1]) : c === '@GAM_VOL27' ? n1(bld[0].vol) : c === '@GAM_VOL28' ? n1(bld[1].vol) : c === '@GAM_EPT28' ? n0(bld[1].ept) : c === '@GAM_MULT' ? MULT.base + 'x Sep-28E' : c))), source: 'Broker notes as cited in the street table; GAM Research.' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
