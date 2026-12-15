// Adani Green report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ADANIGREEN.ctx');
const { C, D, F, n0, n1, n2, epsAdj, shares, Q1, bld, ebSep } = X;
const O = C.ops, OH = D.ownership, CT = OH.categories, GV = C.governance, DG = D.governance;
const jef29 = Math.round(10865 * 1.3 ** 3);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: energy sold +30%, EBITDA from power +33%; profit to owners only +19% as interest and depreciation climb',
  blocks: [
    { p: `In the Jun-2026 quarter AGEL sold ${n0(Q1.salesMu)} MU (+30%) from 20,142 MW of operating capacity (+27% YoY). Wind and hybrid output jumped in the windy season (CUF 44.4% and 49.0%), solar CUF was 25.3%. Revenue from power supply was ₹${n0(O.Q1FY27.powerRev)} cr (+29%) and EBITDA from power supply ₹${n0(O.Q1FY27.powerEbitda)} cr (+33%), a 93.7% margin on the company's basis. Below EBITDA the build-out shows: finance cost ₹2,001 cr (+31%), depreciation ₹1,026 cr (+34%), and profit to owners ₹845 cr (+19%). Capex in the quarter was ₹8,826 cr (+41%).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Operating capacity (MW)', '15,816', '19,294', '20,142', '+27%'], ['Energy sold (MU)', '10,479', '–', n0(Q1.salesMu), '+30%'],
      ['Revenue from power supply', n0(O.Q1FY26.powerRev), n0(O.Q4FY26.powerRev), n0(O.Q1FY27.powerRev), '+29%'], ['EBITDA from power supply', n0(O.Q1FY26.powerEbitda), n0(O.Q4FY26.powerEbitda), n0(O.Q1FY27.powerEbitda), '+33%'],
      ['Revenue (Screener; incl. equipment sales)', '3,800', '3,502', '4,431', '+17%'], ['Operating EBITDA (Screener)', '3,042', '2,882', '3,985', '+31%'],
      ['Finance cost / depreciation', '1,525 / 767', '1,626 / 885', '2,001 / 1,026', '+31% / +34%'], ['Share of associates (Mundra Solar)', '117', '82', '58', '−50%'],
      ['Profit to owners', '713', '397', '845', '+19%'], ['Cash profit (company)', n0(O.Q1FY26.cashProfit), n0(O.Q4FY26.cashProfit), n0(O.Q1FY27.cashProfit), '+28%'],
    ], source: 'Q1FY27 presentation (22-Jul-2026); Screener.in quarterly results and schedules' } },
    { exhibit: { type: 'table', title: 'What management said on 22-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 delivery', '5 GW of greenfield renewables; 10+ GWh of batteries cumulative; Chitravathi 500 MW pumped storage'], ['Capex', '~₹42,000 cr in FY27'],
      ['EBITDA run-rate', '~₹17,000 cr now; ~₹21,000 cr by the end of FY27 including storage'], ['Curtailment', '5-7% of EBITDA; 7 GW of new evacuation at Khavda by end-CY2026 should end it'],
      ['AESL contracts', 'New merchant/C&I and storage capacity contracted to AESL: renewables 25-year fixed at "benchmark" tariffs, storage 15-year fixed; approved by the Board and Audit Committee; target equity IRR 15-16%'],
      ['Merchant', 'Infirm (daytime) merchant power realises ~₹2.5/kWh'], ['2030', '50 GW renewables, 50 GWh batteries, 5 GW pumped storage'],
    ], source: 'Q1FY27 earnings call transcript' } },
    { callout: `**What we take from it:** Q1 is the strongest quarter of the year for wind, so we do not annualise it (Q1FY26 was 28% of FY26 energy sold). Management's ₹21,000 cr run-rate by Mar-27 is a year-end annualised figure; our FY28E operating EBITDA of ₹${n0(F.ebitda[1])} cr (Screener basis) is consistent with it once ~5 GW more is added through FY28.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: minorities, FX and hedging costs, a disputed tariff and a tiny tax charge all move reported profit',
  blocks: [
    { p: 'The FY26 accounts carry an unmodified audit opinion. Seven things to know before using reported profit: (1) **minorities**: TotalEnergies\' 50% of three platforms took ₹335 cr of FY26 profit (₹557 cr in FY25); Screener\'s "net profit" includes it, so we patch to profit to owners; (2) **FX and derivatives** sit in finance cost: FX loss on foreign-currency debt ₹2,343 cr and derivative gain ₹1,941 cr in FY26 (net cost ₹402 cr; ₹508 cr in FY25, ₹681 cr in FY24): it recurs every year as the cost of hedging; (3) **exceptional items**: ₹219 cr in FY26 (debt prepayment ₹178 cr, a project write-off, damages to SECI), ₹326 cr in FY25; (4) **tax** was only ₹14 cr in FY26 (deferred-tax credits), 25% in FY25; (5) **associates**: the 26% stake in group module-maker Mundra Solar added ₹417 cr in FY26 but only ₹58 cr in Q1FY27; (6) **a disputed tariff**: ₹1,077 cr of revenue has been booked since FY17 at TANGEDCO\'s ₹7.01/kWh PPA tariff while TANGEDCO\'s appeal sits in the Supreme Court; (7) **controls**: the auditors flagged that the ERP audit trail was purged for 27-May to 12-Dec-2025.' },
    { exhibit: { type: 'table', title: 'From Screener to our basis (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net profit (Screener, before minorities)', '1,987', 'Company PAT'], ['Less: minorities', '−335', 'Screener "Profit for EPS" schedule'],
      { hl: true, cells: ['**Profit to owners**', '**1,652**', 'Our "net profit" (ADANIGREEN.patch.js); EPS ₹10.03 on 164.7 cr shares'] },
      ['Add back: exceptional items after tax', '+215', 'AR note 41 (₹219 cr pre-tax)'], ['Add back: net FX and derivative cost (×0.75)', '+302', 'AR note 27 (₹402 cr pre-tax)'],
      ['Profit to owners before one-offs', n0(epsAdj[2026] * 164.7), `EPS ₹${n2(epsAdj[2026])}: the basis of our own-P/E sensitivity`],
      ['Memo: share of associates inside it', '417', 'Falling: ₹58 cr in Q1FY27'], ['Memo: tax charge', '14', '0.7% of PBT; a normal 25% would be ~₹500 cr'],
    ], source: 'AR FY26 notes 25, 27, 41, 43; Screener.in schedules; GAM' } },
    { callout: `**Our approach:** forecasts carry no exceptional items and no FX or derivative items (the house rule), tax plus minorities at 30% of PBT, and other income built from its parts with associates cut to ₹250 cr. The hedging cost is the judgement to watch: if the ₹400-700 cr a year of the last three years recurs, our FY27-29E EPS (₹${F.eps.map(n2).join(' / ')}) is ~₹2-3 a share too high each year.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.history} ${OH.total}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter group (Adani family entities)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'],
    ['Public and others (incl. TotalEnergies ~17.25%)', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in; TotalEnergies\' stake from its Feb-2026 statement (category not verified)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the US case is largely behind it; group control of buyers, suppliers and lenders is not',
  blocks: [
    { p: `${GV.board} ${GV.auditor} ${DG.usCase} ${DG.sebi}` },
    { verdicts: [
      ['Execution', 'Good', 'Record 5.1 GW in FY26; 99.5% solar availability; India\'s largest fleet built in seven years', 'The operating team delivers'],
      ['Legal overhang', 'Improving', 'US criminal case against the three AGEL directors dismissed (10-Aug-2026); SEC settlement proposed without admission; SEBI case settled (22-Sep-2026)', 'Lower headline risk; approval of the SEC judgments still to confirm'],
      ['Related parties', 'Poor', DG.relatedParties, 'The key terms (AESL tariffs, EPC prices) cannot be tested from outside'],
      ['Capital structure', 'Watch', 'Promoter perpetuals at 11%; promoter warrants at ₹1,480.75; TotalEnergies 50% inside three platforms', 'Several claims rank between the plants and minority shareholders'],
      ['Controls', 'Watch', 'ERP audit trail purged for 27-May to 12-Dec-2025 (auditor\'s report)', 'A small but unusual flag'],
      ['Shareholder returns', 'Weak', 'No dividend ever paid', 'All cash reinvested'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (note 48, auditor\'s report); SEC, court and SEBI sources in deep.json' },
    { callout: '**Effect on funding:** the Nov-2024 US case cost AGEL a planned US-dollar bond (~US$600 mn, dropped on 21-Nov-2024) and TotalEnergies\' new money, but not its build-out: borrowings rose from ₹80,040 cr (Mar-25) to ₹1,03,545 cr (Mar-26) and FY26 was a record year for additions. The risk we see is not a funding freeze but a cost of capital above NTPC Green\'s or Tata Power\'s for a company that must borrow ~₹35,000 cr a year.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} in FY27-29E`,
  blocks: [
    { p: `One capacity build (energy sold × realisation, plus storage): see the growth chapter. Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at 3.2% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr (deposits, interest, fund gains, associates); finance cost ₹${F.interest.map(n0).join(' / ')} cr (~7% of average net debt, no FX or derivatives); tax plus minorities 30%; no dividend. Net debt reaches ~₹${n0(Math.round(-F.treasury[2] / 1000) * 1000)} cr by FY29E (~${n1(-F.treasury[2] / F.ebitda[2])}x EBITDA).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported); GAM estimates (FY27-29E, no exceptional, FX or derivative items)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street and management (₹ crore)', head: ['Measure', 'GAM', 'Street / management signpost'], wide: [2], rows: [
      ['Capacity, end-FY29E (GW)', n1(bld[2].end / 1000), 'Jefferies 37.3 GW; company target 50 GW by 2030'],
      ['EBITDA FY29E', n0(F.ebitda[2]), `Jefferies and Macquarie ~30% EBITDA CAGR: ~₹${n0(jef29)} cr on FY26 ₹10,865 cr (company basis)`],
      ['EBITDA, Sep-28E', n0(ebSep), 'Jefferies 20x and JM 18x on Sep-28E EBITDA; targets imply ~₹21,000-22,000 cr (our estimate from their targets)'],
      ['Run-rate EBITDA, end-FY27', `FY28E ${n0(F.ebitda[1])}`, 'Management ~₹21,000 cr incl. storage'],
      ['EPS FY29E (₹)', n2(F.eps[2]), 'Jefferies EPS CAGR 26% FY26-30E (~₹20 in FY29E on FY26 ₹10.03)'],
    ], source: 'Broker coverage as cited in the Street chapter (year-by-year broker forecasts not available to us); Q1FY27 call; GAM' } },
    { callout: '**Where we differ:** our EBITDA is close to the street (the broker targets imply roughly what we have on Sep-28E). We are below management\'s 50 GW path on capacity (5-5.5 GW a year, not 7.7) but include storage at the low end of management\'s ₹25-30 lakh per MWh. The bigger difference is below EBITDA: we carry no hedging cost and a 30% tax-plus-minorities rate; either could move EPS by 10-15%.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
