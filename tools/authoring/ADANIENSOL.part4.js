// Adani Energy Solutions report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./ADANIENSOL.ctx');
const { C, D, F, AS, n0, n1, n2, Q1, QS, epsAdj, segE } = X;
const Q = C.q1fy27, G = C.governance, OH = D.ownership, CT = OH.categories, Q0 = QS[0];
const PLx = { ebitda: [11961, 15113], pat: [4035, 5191], eps: [33.6, 43.2], sales: [36655, 43847] };

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: EBITDA +58% and profit +130%, but ₹590 cr of it came from a trading book that barely existed a year ago',
  blocks: [
    { p: `In the Jun-2026 quarter revenue from operations was ₹${n0(Q.revenue)} cr (+42%), EBITDA before other income ₹${n0(Q1.segEbitda)} cr (+${Math.round((Q1.segEbitda / Q0.segEbitda - 1) * 100)}%) and the company's total EBITDA (incl. other income) ₹${n0(Q.totalEbitda)} cr (+58%); excluding SCA construction margins, the company's operational EBITDA was ₹${n0(Q.opEbitda)} cr (₹1,632 cr a year earlier); profit was ₹${n0(Q.pat)} cr (+130%), ₹${n0(Q.patOwners)} cr to owners. Transmission EBITDA rose ${Math.round((Q1.transEbitda / Q0.transEbitda - 1) * 100)}% on newly commissioned lines, distribution ${Math.round((Q1.distEbitda / Q0.distEbitda - 1) * 100)}% in a heatwave, smart metering ${Math.round((Q1.smEbitda / Q0.smEbitda - 1) * 100)}%. The ESP made ₹${n0(Q1.espEbitda)} cr vs ₹${n0(Q0.espEbitda)} cr. Without it, EBITDA before other income grew ${Math.round(((Q1.segEbitda - Q1.espEbitda) / (Q0.segEbitda - Q0.espEbitda) - 1) * 100)}%. Capex was ₹${n0(Q.capex)} cr.` },
    { exhibit: { type: 'table', title: 'Q1FY27 by segment (₹ crore)', head: ['', 'Revenue Q1FY26', 'Revenue Q1FY27', 'EBITDA Q1FY26', 'EBITDA Q1FY27', 'EBITDA YoY'], rows: [
      ...[['Transmission', 'trans'], ['Distribution', 'dist'], ['Smart metering', 'sm'], ['ESP / trading', 'esp'], ['Others', 'oth']].map(([nm, k]) => [nm, n0(Q0[k + 'Rev']), n0(Q1[k + 'Rev']), n0(Q0[k + 'Ebitda']), n0(Q1[k + 'Ebitda']), (Q1[k + 'Ebitda'] / Q0[k + 'Ebitda'] > 4 ? 'n.m. (×' + Math.round(Q1[k + 'Ebitda'] / Q0[k + 'Ebitda']) + ')' : `${Q1[k + 'Ebitda'] >= Q0[k + 'Ebitda'] ? '+' : '−'}${Math.abs(Math.round((Q1[k + 'Ebitda'] / Q0[k + 'Ebitda'] - 1) * 100))}%`)]),
      { hl: true, cells: ['**Total (before other income)**', `**${n0(Q0.revenue)}**`, `**${n0(Q1.revenue)}**`, `**${n0(Q0.segEbitda)}**`, `**${n0(Q1.segEbitda)}**`, `**+${Math.round((Q1.segEbitda / Q0.segEbitda - 1) * 100)}%**`] },
      ['Other income', '', '', n0(Q0.otherIncome), n0(Q1.otherIncome), ''],
    ], source: 'Q1FY27 results presentation (21-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 22-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['ESP', '~5 GW of take-or-pay supply, ~4 GW from the group renewable company, market-linked prices; ₹570 cr of the ₹590 cr from 3,325 MU at ~₹1.7/unit; only 400-500 MU under contract; variability expected while positions are open'],
      ['HVDC timing', 'Bhadla-Fatehpur at the beginning of 2029; KPS-III (Khavda-South Olpad) around Dec-2029'],
      ['Bidding', '≥₹1 lakh cr a year of transmission bids; 25% share means ₹20,000-25,000 cr of new projects a year; state networks another ₹20,000-25,000 cr a year'],
      ['Smart meters', '100-120 mn meters still to be tendered; IntelliSmart awaiting CCI'],
      ['Distribution', 'Parallel licences stalled pending the tariff-policy amendment'],
      ['Right of way', 'A continuing industry-wide constraint'],
    ], source: 'Q1FY27 earnings call transcript' } },
    { callout: `**What we take from it:** the grid businesses grew ~${Math.round(((Q1.segEbitda - Q1.espEbitda) / (Q0.segEbitda - Q0.espEbitda) - 1) * 100)}% on commissioning and a hot summer, a good base for FY27. We do not annualise the ESP: our FY27E ESP EBITDA of ₹${n0(segE('esp')[0])} cr assumes a strong Q2 (prices to date up ~14% per Jefferies) and a much weaker second half.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: construction booked as revenue, a big one-off in FY25, minorities, and a trading line',
  blocks: [
    { p: 'The accounts are unqualified, with notes on the US matters and audit-trail gaps. Four things to know: (1) **SCA accounting**: construction of transmission lines and smart meters is booked as revenue with matching cost and a small margin, so revenue and EBITDA rise with capex before the assets earn tariffs (FY26 SCA margin ₹500 cr, 6% of EBITDA); (2) **one-offs**: FY25 carried a ₹1,506 cr loss on the Dahanu carve-out, a ₹148 cr regulatory true-up and a ₹469 cr deferred-tax reversal; FY26 a ₹72 cr gain on a bond buy-back and ₹56 cr of exceptional income; (3) **minorities**: QIA\'s 25.1% of AEML takes ~₹110 cr a year, which Screener\'s net profit includes; (4) **trading**: the ESP\'s Q1FY27 profit depends on open positions and on supply bought from a group company.' },
    { exhibit: { type: 'table', title: 'From reported to our basis (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], wide: [0], rows: [
      ['Net profit (Screener, before minorities)', '1,196', '922', '2,393'],
      ['Profit to owners (Screener "Profit for EPS")', '1,137', '1,060', '2,283'],
      ['One-offs to owners (after tax)', '+94 exceptional gain', '−1,506 Dahanu (no tax shield), +469 deferred tax, +148 true-up; owners\' 74.9%', '+43 exceptional gain'],
      { hl: true, cells: ['**Owners\' profit before one-offs**', `**${n0(epsAdj[2024] * 111.5)}**`, `**${n0(epsAdj[2025] * 120.1)}**`, `**${n0(epsAdj[2026] * 120.1)}**`] },
      ['EPS before one-offs (₹, shares at the time)', n2(epsAdj[2024]), n2(epsAdj[2025]), n2(epsAdj[2026])],
    ], source: 'Q4FY26 presentation; AR FY26 notes 37, 53, 59, 61-62; Screener.in schedules; GAM' } },
    { callout: `**Our approach:** forecasts carry no one-offs, tax at 26% including QIA's AEML minority, other income built from its parts (₹${F.otherIncome.map(n0).join(' / ')} cr) and EPS on the 122.3 cr post-QIP shares. FY26 EPS on that basis is ₹18.67 (reported ₹19.0 on 120.1 cr shares).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.history} ${OH.afterQip} GQG Partners cut its holding to 3.46% (4.23 cr shares) at end-Aug-2026 from 4.98 cr shares at end-June (Business Today, 3-Sep-2026). ${OH.qia}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter group (Adani family entities)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in. The Jul-2026 QIP (1.8% of the enlarged equity) went to institutions.' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a strong operator inside a group with legal history, related-party dealings and an audit-trail gap',
  blocks: [
    { p: `${G.board} ${G.ssr} ${G.usdoj}` },
    { verdicts: [
      ['Execution', 'Good', 'Availability 99.6%+; Mumbai HVDC commissioned; AEML rated the top distribution utility for four years (q4call).', 'The operating team is strong.'],
      ['Group legal history', 'Watch', 'Short-seller report (2023); US case against a director (2024), dismissed Aug-2026 per press; SEBI settlements in Sep-2026.', 'Headline and funding-cost risk is lower than in 2023-25 but not gone.'],
      ['Related parties', 'Poor', G.relatedParty, 'Value can move between group companies; the ESP\'s supply terms are not disclosed.'],
      ['Controls', 'Watch', G.auditTrail, 'A control gap the auditor reported; no evidence of tampering was found.'],
      ['Disclosure', 'Good', 'Segment tables with SCA and operating EBITDA every quarter; project-level order book and tariffs.', 'Better than most utilities.'],
      ['Shareholder returns', 'Weak', 'No dividend; two QIPs in two years.', 'Growth first; minority holders fund part of it.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 notes 62-64; Q1FY27 presentation and call; press as cited' },
    { callout: `**Effect on the stock and on funding:** ${D.events.hindenburg} ${D.events.usdoj} ${D.events.funding}` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E, ₹${n2(F.eps[1])} in FY28E, ₹${n2(F.eps[2])} in FY29E; below PL Capital in FY28E`,
  blocks: [
    { p: `Five segments built bottom-up (Segment economics chapter). Capex ₹${AS.capexGuided.map(n0).join(' / ')} cr guided (of which ₹${F.capex.map(n0).join(' / ')} cr goes through fixed assets in the model and the rest through SCA working capital); depreciation at 3.6% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${F.interest.map(n0).join(' / ')} cr as lines are commissioned and interest stops being capitalised; tax 26% incl. minorities; no dividend.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. exceptional items)', ref: 'fin.otherIncome' }, { name: 'Finance cost', fn: "g('fin.ebitda')[i] - g('fin.dep')[i] + g('fin.otherIncome')[i] - g('fin.pbt')[i]" },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (fixed assets)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported, owners\' profit; FY25 other income after the ₹1,506 cr Dahanu loss); GAM estimates (FY27-29E)' } },
    { exhibit: { type: 'table', title: 'GAM vs PL Capital (22-Jul-2026), ₹ crore; EPS ₹', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY27E', 'PL FY28E'], rows: [
      ['Revenue', ...F.sales.map(n0), ...PLx.sales.map(n0)],
      ['EBITDA', ...F.ebitda.map(n0), ...PLx.ebitda.map(n0)],
      ['Net profit', ...F.pat.map(n0), ...PLx.pat.map(n0)],
      ['EPS', ...F.eps.map(n2), ...PLx.eps.map(n2)],
    ], source: 'PL Capital Q1FY27 update (EPS on 120.1 cr shares); GAM. Jefferies expects ESP contracting to rise to 57% of volume by FY28E.' } },
    { callout: `**Where we differ:** FY27E is close to PL. In FY28E our EBITDA is ~${Math.round((1 - F.ebitda[1] / PLx.ebitda[1]) * 100)}% lower and profit ~${Math.round((1 - F.pat[1] / PLx.pat[1]) * 100)}% lower: our smart-meter EBITDA stays on the Ind AS basis (₹${n0(segE('sm')[1])} cr, with construction revenue falling as the order book completes), our ESP falls back to ₹${n0(segE('esp')[1])} cr, and our finance cost rises with ~₹15,000 cr a year of new borrowing.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
