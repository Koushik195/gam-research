// Dalmia Bharat report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./DALBHARAT.ctx');
const { C, D, F, SG, n0, n1, bld, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +9%, EBITDA ₹${n0(QC.ebitda)} cr (−9%), EBITDA per tonne ₹${n0(QC.ebitdaPerT)}; profit halved by deal costs`,
  blocks: [
    { p: `In the Jun-2026 quarter Dalmia sold ${n1(sq('Q1FY27').salesMt)} MT (+9%), despite state elections in its core markets. Revenue rose 7% to ₹${n0(QC.revenue)} cr; NSR was ₹${n0(QC.nsr)}/t, −1.5% YoY but +6% QoQ on price rises and a 25% premium share. EBITDA fell 9% to ₹${n0(QC.ebitda)} cr, ₹${n0(QC.ebitdaPerT)} a tonne (₹1,261 a year earlier; ₹1,023 in Q4FY26), as fuel, raw materials and packing rose; Dalmia says buying and inventory kept >₹150/t of fuel inflation out. Below EBITDA: other income ₹${QC.otherIncome} cr (bond mark-to-market gains), depreciation ₹${QC.dep} cr, finance cost ₹${QC.interest} cr (+36%), and ₹${-QC.exceptional} cr of stamp duty and deal costs for the central plants. Profit to owners was ₹${n0(QC.patOwners)} cr (EPS ₹${QC.eps}). Net debt rose to ₹${n0(QC.netDebtCompany)} cr (company basis, IEX as cash), ${QC.netDebtToEbitda}x EBITDA.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Sales volume (MT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).sales))],
      ['Revenue per tonne (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).revPerT))],
      ['EBITDA (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, company (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).repEbitdaPerT))],
      ['Net profit to owners (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); Q1FY27 earnings release (24-Jul-2026) and Q4FY26 earnings release' } },
    { exhibit: { type: 'table', title: 'What management said on 24-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Central India', CALL.central], ['Capacity', CALL.capacity], ['Capex', CALL.capex], ['Other', CALL.other],
    ], source: 'Q1FY27 earnings call transcript (24-Jul-2026, filed 28-Jul-2026); Q1FY27 earnings release' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} HDFC Securities (28-Sep-2026, after meeting management) expects Q2FY27 volume +~6%, NSR slightly down QoQ and unit costs up ₹250-300/t, for ~₹750/t of EBITDA. We assume FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but restructuring intangibles, incentives and a steady stream of exceptional items',
  blocks: [
    { p: 'The accounts are audited by Walker Chandiok & Co LLP with an unqualified opinion for FY26 and an emphasis of matter on the long-running Bawri Group dispute over Dalmia Cement (North East). Six things to watch: (1) **restructuring intangibles** of ~₹5,700 cr from the 2019 group restructuring sit in fixed assets; their amortisation added ~₹200 cr a year to depreciation in FY21-22 (company), which depresses reported EPS and flatters P/E-based history; (2) **state incentives** (₹336 cr in FY25, ₹275 cr in FY26, ~₹45-50 cr a quarter now) are booked in revenue, while ₹822 cr is owed by states; (3) **exceptional items** every year: ₹113 cr written off on JAL balances (FY25, ₹16 cr reversed in FY26), ₹182 cr of deal costs in Q1FY27; Screener nets them into other income; (4) **treasury mark-to-market** moves other income: losses in Q4FY26, gains of part of the ₹139 cr in Q1FY27; IEX gains go to OCI; (5) **tax**: full-year rates of 14-20% after year-end credits vs ~24% in quarters; (6) **minorities** in Dalmia Cement (North East): profit to owners ₹1,139 cr vs ₹1,157 cr in total for FY26; we use the owners\' figure.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      { hl: true, cells: ['**EBITDA (company = Screener basis)**', `**${n0(X.A26.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['of which state incentives', '275', 'Q4FY26 earnings release'],
      ['Other income (AR) / after exceptional items (Screener)', '222 / 195', 'AR FY26; Screener nets the exceptional items'],
      ['Exceptional items (AR, pre-tax)', '−26', 'FY25: −113 (JAL balances)'],
      ['Profit: total / to owners', '1,157 / 1,139', 'Minorities ₹18 cr'],
      ['EPS (₹)', '60.73', '18.76 cr shares'],
    ], source: 'AR FY26 (consolidated statements, directors\' report, notes 42, 47); Q4FY26 earnings release; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items (the ₹182 cr of Q1FY27 deal costs is put into FY27E capex as a cash outflow) and keep incentives inside revenue per tonne. Our P/E history uses reported EPS to owners; Screener\'s after-tax exceptional items (₹−72 to +₹72 cr a year) are under 10% of profit, too small to change the medians, but the restructuring amortisation makes Dalmia\'s P/E history look high (median 35x), one reason we prefer EV/EBITDA.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Dalmia promoter group owned ${CT.promoters}% at Jun-2026, mostly through Keshav Power (36.04% at Mar-26). Indian institutions held ${CT.dii}% and foreign investors ${CT.fii}%; retail and others ${CT.public}% across ${(CT.shareholders / 1e3).toFixed(0)},000 shareholders. ${OH.note.split('. ').slice(1).join('. ')}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional management and a stated capital-allocation framework, high promoter pay, legacy legal cases',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Capital allocation framework', 'Good', 'First cement company to publish one (company): net debt/EBITDA ceiling 2x; non-core stakes being sold (refractories, half of IEX).', 'Leverage has a ceiling.'],
      ['Execution', 'Moderate', 'Belgaum ahead of schedule; Kadapa and Pune a quarter late; the 75 MTPA milestone a year late; Rajgangpur breakdown in Mar-2026.', 'Delivers, with slippage.'],
      ['Promoter pay', 'Weak', D.governance.relatedParty, 'Large for a company earning a single-digit ROCE.'],
      ['Board', 'Moderate', 'Half independent (AR FY26); ex-Holcim and ex-Tata Sons directors; one independent director\'s law firm is a related party.', 'Standard for an Indian family company.'],
      ['Legal', 'Watch', D.governance.legal, 'Old cases, shrinking, not gone.'],
      ['Disclosure', 'Good', 'Detailed quarterly cost-per-tonne, ROCE build-up, incentives and contingent-liability disclosures; no regional volumes or margins.', 'Enough for a volume model, not a regional split.'],
      ['Dividends', 'Moderate', '₹9 a share for FY26 (~15% of profit).', 'Cash goes to growth.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls and earnings releases' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E, ₹${n0(F.eps[1])} in FY28E, ₹${n0(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We build revenue from volume × revenue per tonne and EBITDA from volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (FY27E includes the ₹2,850 cr acquisition and ~₹180 cr of deal costs); depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}%; dividends 15% of profit. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => ({ '@GAM_EB27': n0(bld[0].ebitda), '@GAM_EB28': n0(bld[1].ebitda), '@GAM_EPS27': n1(F.eps[0]), '@GAM_EPS28': n1(F.eps[1]), '@GAM_VOL28': n1(bld[1].vol), '@GAM_EPT28': n0(bld[1].ept), '@GAM_MULT': MULT.base + 'x Sep-28E' }[c] ?? c))), source: 'Broker notes as cited in the street table (PL, Emkay, ICICI Direct, HDFC Securities, BOBCAPS own PDFs); GAM Research.' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
