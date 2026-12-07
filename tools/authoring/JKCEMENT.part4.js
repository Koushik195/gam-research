// JK Cement report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JKCEMENT.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +18%, EBITDA ₹${n0(QC.ebitdaScreener)} cr (−6%), EBITDA per tonne down 20% on costs`,
  blocks: [
    { p: `In the Jun-2026 quarter JK Cement sold ${n1(sq('Q1FY27').salesMt)} MT (grey +19%, white +11%), at 75% cement utilisation on the enlarged 32.3 MTPA base. Revenue rose 20% to ₹${n0(QC.revenue)} cr; EBITDA fell 6% to ₹${n0(QC.ebitdaScreener)} cr, ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne on our basis (₹${n0(sq('Q1FY26').ebitdaPerT)} a year earlier), as maintenance (₹50-60 cr pulled forward from Q2), packing and diesel costs rose; grey realisation was ₹${n0(QC.greyNsrStd)}/t (standalone, +5% QoQ). Profit to owners was ₹${n0(QC.patOwners)} cr (EPS ₹${QC.eps}). Net debt rose to ₹${n0(QC.netDebtCompany)} cr (company basis), ${QC.netDebtToEbitda}x EBITDA.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Sales volume, grey + white (MT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).salesMt))],
      ['Grey volume (MT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).greyMt))],
      ['Revenue (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).ebitdaPerT))],
      ['Grey realisation (₹/t, consolidated)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).greyNsr))],
      ['Net profit to owners (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); company volumes and net sales from the Q1FY27 and Q4FY26 presentations' } },
    { exhibit: { type: 'table', title: 'What management said on 20-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Capacity', CALL.capacity], ['White and UAE', CALL.white], ['Paints', CALL.paints], ['Capex and debt', CALL.capex],
    ], source: 'Q1FY27 earnings call transcript (20-Jul-2026, filed 21-Jul-2026); Q1FY27 presentation (18-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 EBITDA per tonne falls by roughly the ~₹150 guided and H2 recovers as fuel eases: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; incentives are a tenth of EBITDA; a merger restated FY25',
  blocks: [
    { p: 'The accounts are audited by S.R. Batliboi & Co. LLP with an unqualified opinion for FY26 and an emphasis of matter on the CCI case. Five things to watch: (1) **state incentives** of ~₹230 cr in FY26 (~10% of EBITDA) are booked in operating income; they are accrued only once a sanction letter arrives, ~₹300 cr was outstanding at Mar-26, and one unit\'s 10-year scheme has ended (Q4FY26 call), so the stream moves with new plants and state policy; (2) **restatement**: Toshali was merged with an appointed date of 1-Apr-2024, so FY25 standalone numbers were restated; (3) **one-offs**: a ₹102 cr exceptional gain in FY25 and a ₹48 cr Labour Code charge in FY26 (AR FY26 note 45), which Screener nets into other income; (4) **minorities**: Saifco\'s 40% (₹4.5 cr loss share in FY26) means profit to owners (₹992 cr) is above total profit (₹988 cr); we use the owners\' figure; (5) **contingent liabilities** of ₹334 cr (standalone) plus the ₹128.5 cr CCI penalty under appeal since 2016.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (consolidated)', '2,374', 'Q4FY26 presentation'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', `**${n0(X.A26.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['of which state incentives', '~230', 'Q4FY26 call'],
      ['Other income (AR) / after the Labour Code charge (Screener)', '194.5 / 142', 'AR FY26; Screener nets the ₹47.8 cr exceptional item'],
      ['Profit: total / to owners', '988.0 / 992.5', 'Saifco minorities −₹4.5 cr'],
      ['EPS (₹)', '128.44', '7.73 cr shares'],
    ], source: 'AR FY26 (consolidated statements, note 45); Q4FY26 presentation and call; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items and keep incentives inside EBITDA per tonne (~₹250 cr in FY27E rising towards ~₹300 cr by FY29E, management). Our P/E history uses reported EPS to owners; the one-offs (₹102 cr gain in FY25, ₹48 cr charge in FY26) are under 10% of profit, too small to change the medians. We do not deduct contingent liabilities from the value.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Singhania promoter group owned ${CT.promoters}% at Jun-2026, mostly through Yadu International (40.19% at Mar-26). Indian institutions held ${CT.dii}% and foreign investors ${CT.fii}%; retail and others ${CT.public}% across ${(CT.shareholders / 1e3).toFixed(0)},000 shareholders. ${OH.note.split('. ').slice(1).join('. ')}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run company with a clean record and small related-party dealings',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution and capital allocation', 'Good', '6 MTPA commissioned in FY26 as planned; Panna under budget; small, cheap acquisitions.', 'Delivers what it guides.'],
      ['Balance sheet discipline', 'Watch', 'Net debt ₹4,272 cr (1.8x EBITDA, AR basis) at Mar-26, rising with ₹3,500 cr of FY27 capex; next leg still to be funded.', 'Leverage limits room for error.'],
      ['Control and minority interests', 'Moderate', 'Family control (45.7%); the MD and the JMD-CEO are brothers, their father is Vice Chairperson.', 'Aligned so far; succession inside the family.'],
      ['Board', 'Good', 'Independent directors 54% (AR board snapshot); one auditor (S.R. Batliboi).', 'Standard for a mid-cap family company.'],
      ['Related parties', 'Good', D.governance.relatedParty, 'Small.'],
      ['Disclosure', 'Moderate', 'Quarterly volumes, costs per tonne and segment net sales; no regional or white-cement profitability; paints numbers only on calls.', 'Enough for a volume model, not for a margin split.'],
      ['Dividends', 'Moderate', '₹20 a share for FY26 (₹155 cr, ~16% of profit).', 'Cash goes to capex first.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E, ₹${n0(F.eps[1])} in FY28E, ₹${n0(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We build revenue from grey volume × realisation and white volume × revenue per tonne, and EBITDA from total volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (FY28-29E include the start of the next leg to 50 MTPA, not yet approved); depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}%; dividends 15% of profit. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => ({ '@GAM_EB27': n0(bld[0].ebitda), '@GAM_EB28': n0(bld[1].ebitda), '@GAM_EPS27': n0(F.eps[0]), '@GAM_EPS28': n0(F.eps[1]), '@GAM_VOL27': n1(bld[0].vol), '@GAM_EPT27': n0(bld[0].ept), '@GAM_EPT28': n0(bld[1].ept), '@GAM_MULT': MULT.base + 'x Sep-28E' }[c] ?? c))), source: 'Broker notes as cited in the street table (ICICI Direct, PL, BOBCAPS own PDFs; Choice via DSIJ); GAM Research. BOBCAPS volume is on its own (grey-led) basis.' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
