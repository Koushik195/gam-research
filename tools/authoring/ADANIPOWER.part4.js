// Adani Power report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ADANIPOWER.ctx');
const { C, D, F, ST, n0, n1, n2, bld, epsAdj, shares, Q1 } = X;
const Q = C.q1fy27, G = C.governance, OH = D.ownership, CT = OH.categories;
const MO = ST.find(s => s.broker === 'Motilal Oswal');

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: continuing EBITDA +22% on 78% PLF and dear merchant power; plus ₹1,386 cr of old energy charges',
  blocks: [
    { p: `In the Jun-2026 quarter Adani Power sold ${n0(Q.salesMu)} MU (+17%), with PLF at 78% against 67% a year earlier, as a hot summer and the Middle East supply shock lifted demand and exchange prices. Continuing revenue was ₹${n0(Q.contRevenue)} cr (+28%; PPA realisation ₹5.93/kWh, +8%, mostly dearer imported coal passed through), continuing EBITDA ₹${n0(Q.contEbitda)} cr (+22%) and operating EBITDA per kWh ₹${n2(Q1.ebitdaPerKwh)}. Reported EBITDA of ₹${n0(Q.repEbitda)} cr and profit of ₹${n0(Q.pat)} cr (+47%) include ₹${n0(Q.oneTime)} cr of prior-period income, mainly a revision of historic energy charges. Other operating expenses jumped 85% to ₹2,800 cr with the acquired plants.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Units sold (MU)', '24,604', '27,316', n0(Q.salesMu), '+17%'],
      ['Continuing revenue', '13,703', '14,560', n0(Q.contRevenue), '+28%'],
      ['Fuel cost', '7,319', '–', n0(Q.fuel), '+30%'],
      ['Continuing EBITDA (incl. other income)', '5,744', '5,573', n0(Q.contEbitda), '+22%'],
      ['One-time prior-period income', '406', '930', n0(Q.oneTime), 'n.m.'],
      ['Reported EBITDA', '6,150', '6,498', n0(Q.repEbitda), '+36%'],
      ['Depreciation / finance cost', '1,089 / 857', '–', `${n0(Q.dep)} / ${n0(Q.interest)}`, '+7% / +5%'],
      ['Profit after tax', '3,305', '4,271', n0(Q.pat), '+47%'],
      ['Net debt (period end)', '–', '45,022', n0(Q.netDebt), '2.12x TTM EBITDA'],
    ], source: 'Q1FY27 results presentation (23-Jul-2026); Q4FY26 presentation; Q3FY26 presentation for Q4 derivation' } },
    { exhibit: { type: 'table', title: 'What management said on 23-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Projects', 'Korba Ph-II 1,320 MW by Dec-2026; Mahan Ph-II unit 1 in Q1FY28, unit 2 in Q2/Q3FY28; Raipur Ph-II 62% and Raigarh Ph-II 54% complete; Mirzapur started; all 24 GW of BTG ordered'],
      ['Targets', 'Capacity goal raised from 42 GW to 45 GW by FY32 (+3 GW at planning stage); 95% of operating capacity tied'],
      ['Capex and funding', 'FY27 ~₹25,000 cr, FY28 ~₹33,000 cr, then >₹35,000 cr; FFO ~₹20,000 cr a year; ~₹60,000 cr gap from debt; net debt/EBITDA 2-3x, never above 3x; QIP enabling resolution'],
      ['New bids', 'UP 4,000 MW, Gujarat 4,000 MW, Uttarakhand 1,320 MW, West Bengal ~3,800 MW'],
      ['Bangladesh', 'Receivable ~US$400 mn at end-June; collections ~US$100 mn a month; disputed items not booked as revenue'],
      ['JAL assets', '24% of JPVL is an associate (share of profit only); Churk needs ~6 months to revive; Bina and Nigri sites offer land for thermal or nuclear'],
      ['Nuclear', '10 GW by 2035 intended; waiting for government rules'],
    ], source: 'Q1FY27 earnings call transcript' } },
    { callout: '**What we take from it:** the quarter shows what the fleet earns when demand is high: ₹2.29 of operating EBITDA per kWh. We do not annualise it. Q1 is the seasonal peak (Q1FY26 was 27% of FY26 continuing EBITDA), and merchant prices were lifted by a supply shock. Our FY27E assumes the remaining three quarters run ~15% above last year.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: one-offs, low tax and perpetual securities flattered FY24-FY26 profit',
  blocks: [
    { p: 'The accounts are unqualified. Four things make reported profit a poor guide to the run-rate: (1) **prior-period regulatory income**: ₹9,322 cr in FY24, ₹2,433 cr in FY25, ₹2,146 cr in FY26 and ₹1,386 cr in Q1FY27, part in revenue and part in other income (late-payment surcharge and carrying cost); (2) **tax**: FY26 tax was 16.3% of profit before tax because deferred tax assets were recognised in subsidiaries; FY24 profit exceeded PBT; (3) **perpetual securities** of up to ₹13,215 cr, held by promoter entities, sat in equity while their distributions (₹840 cr in FY25, ₹1,385 cr in FY26) bypassed the P&L; all redeemed by Mar-26; (4) **minorities**: Screener\'s net profit is before minorities (Tuticorin is 49% owned but fully consolidated).' },
    { exhibit: { type: 'table', title: 'From Screener to our basis (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net profit (Screener, before minorities)', '12,971', 'Company PAT'],
      ['Less: minorities', '−137', 'Screener "Profit for EPS" schedule'],
      { hl: true, cells: ['**Profit to owners**', '**12,834**', 'Our "net profit" (ADANIPOWER.patch.js); EPS ₹6.65 on 1,928.5 cr shares'] },
      ['Of which one-time (pre-tax, net)', '2,146', 'Continuing PBT ₹13,354 cr vs reported ₹15,500 cr'],
      ['Profit to owners before one-offs (pro rata to continuing PBT)', n0(epsAdj[2026] * shares), `EPS ₹${n2(epsAdj[2026])}: the basis of our P/E history`],
      ['Same at a normal 25% tax rate', n0(13354 * 0.75 - 137), `EPS ₹${n2((13354 * 0.75 - 137) / shares)}`],
    ], source: 'Q4FY26 presentation; AR FY26 notes 37-38 and 20; Screener.in schedules; GAM' } },
    { callout: `**Our approach:** forecasts carry no one-time income, tax at 25% (incl. minorities) and other income built from its parts (deposits, grant amortisation, a falling current-period LPS, associates). So our FY27E EPS of ₹${n2(F.eps[0])} will sit ~₹0.55 below reported FY27 if no further one-offs arrive after Q1's ₹1,386 cr (≈₹1,040 cr after tax).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.mps} ${OH.history}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter group (Adani family entities)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable operator inside a group under legal and regulatory clouds',
  blocks: [
    { p: `${G.board} ${G.ssr} ${G.usdoj}` },
    { verdicts: [
      ['Execution', 'Good', 'Acquired plants turned round fast; availability ~90%; ratings up 8 notches to AA in six years.', 'The operating team is strong.'],
      ['Legal overhang', 'Poor', 'A sitting non-executive director is indicted in the US (securities and wire fraud conspiracy) and faces an SEC complaint; APL is not named.', 'Headline and funding-cost risk for the whole group.'],
      ['Minimum public shareholding', 'Watch', 'Promoters at 74.96%; SEBI notices alleging that some "public" holders were wrongly classified were still pending at Mar-26.', 'An adverse finding could force share sales by promoters.'],
      ['Related parties', 'Watch', D.governance.relatedParties, 'Value can move to group companies; the terms are not easy to test from outside.'],
      ['Disclosure', 'Good', 'Continuing vs one-time split every quarter; plant pipeline and PPA status in detail; no plant-wise P&L.', 'Better than most; plant economics still opaque.'],
      ['Shareholder returns', 'Weak', 'No equity dividend ever paid; perpetuals redeemed to promoter entities first.', 'Growth first; minority holders wait.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 notes 69, 70, 75; investor presentation (Aug-2026); BSE shareholding' },
    { callout: `**Effect on the stock and on funding:** the Jan-2023 short-seller report almost halved the stock within five weeks; the Nov-2024 US case cut it ~16% in a week, recovered the next. Neither cut off funding: borrowings rose from ₹34,862 cr (Mar-24) to ₹54,670 cr (Mar-26), mostly after the US case, and ratings rose to AA/Stable from four agencies. The risk we price is not a funding freeze but a higher cost of capital for a company about to borrow ~₹60,000 cr.` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E, ₹${n2(F.eps[1])} in FY28E, ₹${n2(F.eps[2])} in FY29E, below the street`,
  blocks: [
    { p: `One fleet build: units sold × continuing revenue per kWh, and units sold × operating EBITDA per kWh. Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at 3.9% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${F.interest.map(n0).join(' / ')} cr as new units start and interest stops being capitalised; tax 25%; no dividend.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported incl. one-offs); GAM estimates (FY27-29E, none)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; EPS ₹)', head: ['', ...F.years.map(y => 'GAM ' + y), ...F.years.map(y => 'MOFSL ' + y)], rows: [
      ['EBITDA (before other income)', ...F.ebitda.map(n0), ...F.years.map(y => n0(MO.ebitda[y]))],
      ['EPS', ...F.eps.map(n2), ...F.years.map(y => n2(MO.eps[y]))],
      ['Capacity added (GW)', '1.3', '1.6', '~1.5 of 4.0 (avg)', '1.3', '1.6', '3.2'],
    ], source: 'Motilal Oswal initiation (3-Sep-2026); GAM. PL Capital assumes 1.3 / 1.6 / 4.0 GW and 21% EBITDA CAGR FY26-29E; IIFL 20%; Jefferies 22% (FY26-30E).' } },
    { callout: `**Where we differ:** FY27E is close to the street. By FY29E our EBITDA (₹${n0(F.ebitda[2])} cr) is ~${n0((1 - F.ebitda[2] / MO.ebitda.FY29E) * 100)}% below MOFSL's ₹${n0(MO.ebitda.FY29E)} cr, mainly because we assume part of the FY29 capacity slips into FY30 and merchant prices normalise. Our EPS is lower still because we depreciate capex faster (the engine adds it to gross block at once) and carry no one-offs.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
