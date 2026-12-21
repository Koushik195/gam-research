// Nava report, part 4: Q1FY27, earnings quality (one-offs), ownership, governance.
const X = require('./NAVA.ctx');
const { C, D, Q, A, ia, n0, n1, n2, pc1, X: MX } = X;
const Q1 = C.q1fy27, P0 = Q1.q1fy26, OH = D.ownership, CT = OH.categories, GV = D.governance;
const chg = (a, b) => pc1((a / b - 1) * 100);
const ql = Q.labels, qx = k => Q[k].map(v => Math.round(v));
const op = q => q.ebitdaInclOi - q.otherIncome + q.ecl; // EBITDA before other income and ECL (ecl: − = write-back)
const opQ1 = op({ ...Q1, ecl: -Q1.ecl }), opP0 = op({ ...P0, ecl: -P0.ecl });

const quarter = {
  id: 'quarter', nav: 'Latest quarter', kicker: 'Q1FY27', title: 'Q1FY27: India strong, Maamba weaker, profit to owners −10% on a kwacha tax charge and Indian tax on dividends',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (${chg(Q1.revenue, P0.revenue)}); EBITDA including other income ₹${n1(Q1.ebitdaInclOi)} cr (${chg(Q1.ebitdaInclOi, P0.ebitdaInclOi)}), but the base quarter carried a ₹${n1(P0.ecl)} cr ECL write-back against ₹${n1(Q1.ecl)} cr now: before other income and ECL, EBITDA was ₹${n0(opQ1)} cr vs ₹${n0(opP0)} cr (${chg(opQ1, opP0)}). Maamba's EBITDA fell to US$34.0 m (US$51.0 m) on a lower load factor (89.3% vs 95.2%; 526 MU vs 560 MU) and higher costs; the Indian plants ran at 85.4% and sold 682 MU; silico-manganese sales were 29,133 t with Odisha shut for maintenance until 1-Aug-2026. PBT ₹${n1(Q1.pbt)} cr (${chg(Q1.pbt, P0.pbt)}); tax ₹${n1(Q1.tax)} cr included a ₹${Q1.dtl} cr deferred-tax charge on the kwacha's rise and Indian tax on Nava Global's US$15 m dividend. Profit to owners ₹${Q1.patOwners} cr (₹308 cr), EPS ₹${n2(Q1.eps)} (₹${n2(P0.eps)}).` },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA (before other income): Q1 is the strong quarter', unit: 'EBITDA (₹ crore; includes ECL write-backs)', x: ql, series: [{ name: 'EBITDA', values: qx('ebitda'), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly profit to owners: Q4FY26 hit by the ₹163 cr kwacha tax charge', unit: 'Net profit, owners (₹ crore)', x: ql, series: [{ name: 'Profit', values: qx('pat'), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS)' },
    ] },
    { callout: '**Read-across:** the quarter showed the two halves moving apart. India (power at 85% load, better alloy prices on exports) added ~₹50 cr of EBITDA year on year; Maamba lost ~US$9 m of operating EBITDA on lower output and higher costs. The arrears are nearly gone (US$13.4 m on 14-Aug), so the write-backs that flattered FY24-FY26 are over; from here reported profit should look more like underlying profit.' },
  ],
};

const OO = MX.ONEOFF, yrs = [2022, 2023, 2024, 2025, 2026];
const cat = (y, re) => OO[y].items.filter(([l]) => re.test(l)).reduce((s, [, v]) => s + v, 0);
const cell = v => (Math.abs(v) < 0.5 ? '–' : `${v > 0 ? '+' : '−'}${n0(Math.abs(v))}`);
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: five years of one-offs, mostly from Zambia; underlying EPS ₹25-33',
  blocks: [
    { exhibit: { type: 'table', title: 'Profit to owners: reported and before material one-offs (₹ crore, after tax and minorities)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Reported profit to owners', ...yrs.map(y => n0(OO[y].pat))],
      ['± ECL provision / write-back on ZESCO arrears', ...yrs.map(y => cell(cat(y, /ECL/)))],
      ['± Exchange and forward-contract gains/losses', ...yrs.map(y => cell(cat(y, /Exchange|forward/)))],
      ['± Kwacha-driven tax items (incl. FY26 deferred tax)', ...yrs.map(y => cell(cat(y, /[Tt]ax/)))],
      ['± Exceptional and other (insurance, litigation, asset sales, impairment)', ...yrs.map(y => cell(cat(y, /Insurance|restatement loss|Litigation|sale|Impairment/)))],
      { hl: true, cells: ['**Before material one-offs**', ...yrs.map(y => `**${n0(MX.PATA[y])}**`)] },
      ['EPS before one-offs (₹)', ...yrs.map(y => n2(MX.EPSA[y]))],
      ['EPS reported (₹)', ...yrs.map(y => n2(A.eps[ia('FY' + String(y).slice(2))]))],
    ], source: 'AR FY23, AR FY24, AR FY26 (ECL, exceptional items, other income, tax reconciliation notes); Q4FY26 presentation. Maamba items at 65%, untaxed until FY25 (tax holiday), 15% in FY26; Indian items at 100% less 25.17% tax. Weighted shares, split-adjusted. + adds back a charge, − takes out a gain.' } },
    { p: '**The ECL cycle is ending.** Maamba provided for ZESCO\'s arrears in FY20-FY22 and wrote the provisions back as the award was paid (₹195 / 145 / 137 cr in FY24-FY26). With US$13.4 m of arrears left in August 2026 and a residual provision of ~US$1.3 m, there is little left to write back: FY27 loses the ~₹75 cr of owners\' profit that FY26\'s write-back added.' },
    { p: '**Kwacha and tax.** Maamba keeps its books in dollars but is taxed on kwacha accounts, so currency moves change its deferred tax: the kwacha\'s rise in FY26 produced a US$29.9 m (₹262 cr) deferred-tax charge, and ₹25 cr more in Q1FY27; currency moves gave tax credits in FY23 and FY25. These are non-cash and swing with the currency, so we take them out of the base and forecast none. What is not a one-off: the end of Maamba\'s power tax holiday (15% from FY26) and Indian tax on dividends paid up from Nava Global.' },
    { p: '**Smaller items we leave in:** treasury income (₹110 cr in FY26), small FX gains outside Zambia and ZESCO\'s contractual late-payment interest in FY22-FY23 (inside other income; not split out in the accounts).' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.note} ${OH.pledge}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoters: the Devineni family and entities', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions', CT.dii.toFixed(2) + '%'],
    ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026) via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: family control, clean accounts, and a capital-allocation record that is mixed',
  blocks: [
    { p: `${GV.board} ${GV.auditor} ${GV.dividend}` },
    { verdicts: [
      ['Board and control', 'Adequate', 'Devineni family (50.03%) runs the group; five independent directors', 'Long-term owners; next generation (Ashwin and Nikhil Devineni) in executive roles'],
      ['Accounts', 'Good', 'Unmodified opinion FY26 (emphasis of matter on Brahmani Infratech litigation); clear disclosure of Maamba\'s US$ numbers', 'One-offs are disclosed well enough to strip out'],
      ['Capital allocation', 'Mixed', 'Maamba (built, then rescued by the award) and Phase II vs avocados, sugar, healthcare (closed clinic) and mineral exploration', 'Core cash flow is being reinvested in unrelated, unproven businesses'],
      ['Related parties', 'Watch', GV.relatedParties, 'Fair terms with MEL matter to ZCCM-IH and to us'],
      ['Shareholder returns', 'Good', 'Dividends every year (₹8.50 FY26); buybacks in 2021 (₹150 cr) and 2025 (₹360 cr)', 'Promoters did not tender in 2025, raising their stake'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY24, AR FY26; BSE filings' },
  ],
};

module.exports = { quarter, quality, ownership, governance };
