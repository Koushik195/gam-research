// Torrent Power report, part 4: Q1FY27, earnings quality (one-offs, LNG, regulatory deferrals), ownership, governance.
const X = require('./TORNTPOWER.ctx');
const { C, D, Q, QS, A, n0, n1, n2, pc1, ia, X: MX } = X;
const Q1 = C.q1fy27, P0 = Q1.q1fy26, OH = D.ownership, CT = OH.categories, GV = D.governance;
const chg = (a, b) => pc1((a / b - 1) * 100);
const ql = Q.labels, qx = k => Q[k].map(v => Math.round(v));

const quarter = {
  id: 'quarter', nav: 'Latest quarter', kicker: 'Q1FY27', title: 'Q1FY27: distribution and renewables up, gas down 31%, profit to owners −13% as interest rose 38%',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (${chg(Q1.revenue, P0.revenue)}), operating EBITDA ₹1,538 cr (+3.7%), PBDIT ₹${n0(Q1.pbdit)} cr (${chg(Q1.pbdit, P0.pbdit)}). Segment revenue: T&D +11% to ₹7,200 cr, renewables +17.6% to ₹434 cr, generation −31% to ₹1,710 cr as spot LNG near US$20/MMBtu cut the gas fleet's load factor to 19.3% (31.7%) and merchant sales to ~445 MU. Finance cost rose to ₹${Q1.finance} cr (₹${P0.finance} cr) on the renewables debt and the first days of Nabha's; PBT ₹${Q1.pbt} cr (${chg(Q1.pbt, P0.pbt)}) and profit to owners ₹${Q1.patOwners} cr (₹731 cr). The base quarter carried a ₹${P0.fxLoss} cr foreign-exchange loss and ₹${P0.reLpsOneOff} cr of one-time late-payment income in renewables, which roughly cancel. Nabha contributed ~₹${Q1.nabhaProfit} cr of profit for 5-6 days. Capex ~₹2,300 cr (renewables ₹1,550 cr).` },
    { pair: [
      { type: 'column', title: 'Quarterly operating EBITDA: seasonal, Q1 the peak', unit: 'EBITDA before other income (₹ crore)', x: ql, series: [{ name: 'EBITDA', values: qx('ebitda'), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly profit to owners: Q4FY25 lifted by the tax one-off', unit: 'Net profit, owners (₹ crore)', x: ql, series: [{ name: 'Profit', values: qx('pat'), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS)' },
    ] },
    { callout: '**Read-across:** the quarter showed the two halves of the company pulling apart. The regulated and contracted parts (T&D, renewables, AMGEN) grew; gas fell with LNG prices. The new drag is interest: finance cost will roughly double over FY27E as Nabha\'s debt and the capex programme land, and that is before Raigad and Anuppur earn anything.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: good cash conversion; one large tax one-off (FY25), two impairments, and LNG sales we treat as recurring',
  blocks: [
    { exhibit: { type: 'table', title: 'Profit to owners: reported and before material one-offs (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Reported profit to owners', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(A.pat[ia(f)]))],
      ['DGEN impairment (after tax)', '+928', '–', '–', '–', '–'],
      ['One-time deferred-tax reversal', '–', '–', '–', '−637', '–'],
      { hl: true, cells: ['**Before material one-offs**', '**1,382**', `**${n0(A.pat[ia('FY23')])}**`, `**${n0(A.pat[ia('FY24')])}**`, '**2,351**', `**${n0(A.pat[ia('FY26')])}**`] },
      ['EPS before one-offs (₹)', '28.8', n2(MX.EPSA[2023]), n2(MX.EPSA[2024]), n2(MX.EPSA[2025]), n2(MX.EPSA[2026])],
    ], source: 'AR FY23 (FY22 impairment ₹928 cr net of deferred tax), AR FY25 (₹637.09 cr deferred-tax reversal on income-tax refunds for earlier years); Screener.in. FY22 EPS on 48.06 cr shares.' } },
    { p: '**LNG and merchant gas: recurring, not one-off.** RLNG sales happened every year from FY22 to FY26 (₹548 cr to ₹3,069 cr of revenue) and merchant gas sales are what the 1.5 GW of untied gas capacity is for; Torrent holds 20-year regasification capacity and new 10-year supply contracts precisely to do this. FY23\'s RLNG year was exceptional in size, not in kind, and we do not strip it. What we do instead is forecast it at a normal level: existing-fleet PBDIT of ₹1,000-1,200 cr, below the FY23-FY26 average (₹1,420 cr).' },
    { p: '**Smaller items we leave in:** FY25 other income included a ₹78.5 cr gain on selling non-current investments, ₹69.5 cr of interest on tax refunds and ₹79.8 cr of prompt-payment discounts (together ~₹180 cr pre-tax, <5% of profit); Q1FY26 a ₹59 cr exchange loss and ₹46 cr of one-time late-payment income. None is in our forecasts. Screener tags ₹94-206 cr a year of FY23-FY26 profit as "exceptional"; the company reports no exceptional items after FY22, so we ignore the tag.' },
    { p: '**Regulatory accounting.** Distribution revenue includes regulatory deferral balances: the tariff gap the regulator has allowed but not yet put into tariffs (₹2,348 cr accrued at Mar-26). A further ₹1,053 cr of carrying cost is disputed and not booked. These are normal for an Indian licensee, but they mean reported profit runs ahead of cash in years when the gap grows. Cash conversion has been good: operating cash was 93%, 90% and 98% of EBITDA in FY24-FY26.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.note} Pledged shares: none.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026; categories at 31-Mar-2026 from the annual report)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter: Torrent Investments Ltd (Mehta family)', CT.promoters.toFixed(2) + '%'], ['Mutual funds (Mar-26)', OH.mar26.mutualFunds.toFixed(2) + '%'], ['Insurance companies (Mar-26)', OH.mar26.insurance.toFixed(2) + '%'],
    ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Central / state government', CT.government.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026) via Screener.in; AR FY26 corporate governance report (Mar-2026 categories)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run, conservative group with a clean record; the gas bet was its big capital mistake',
  blocks: [
    { p: `${GV.board} ${GV.auditor} ${GV.dividend}` },
    { verdicts: [
      ['Board and control', 'Good', 'Mehta family (51.09%) runs the group (pharma, gas, power); independent directors include Usha Sangwan and Radhika Haribhakti', 'Long-term owners; succession already in the next generation'],
      ['Capital allocation', 'Mixed', 'DGEN/SUGEN gas bet (₹2,300 cr impaired) vs DNH&DD, franchises and Nabha at ~7x EBITDA', 'Good buyer of regulated/contracted assets; the new plan is the largest ever'],
      ['Related parties', 'Watch', GV.relatedParties, 'LNG flows between group companies need watching; terms not easy to test'],
      ['Disclosure', 'Average', 'Segment results and city-level losses disclosed; no regulated equity, no franchise or Nabha P&L, transcripts on the company site', 'The street has to estimate the parts of the SOTP'],
      ['Shareholder returns', 'Good', 'Dividends every year (~40% payout policy; ₹20/share in FY26); QIP at ₹1,503 in Dec-2024', 'Payout may be squeezed by the capex plan'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 presentation; BSE filings' },
  ],
};

module.exports = { quarter, quality, ownership, governance };
