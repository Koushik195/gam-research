// Mangalore Refinery & Petrochemicals report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./MRPL.ctx');
const { C, D, F, M, n0, n1, ebSep, epsSep, medTp, TAX1, SH } = X;
const Q = C.q1fy27, T = C.fy26, qs = M.quarterly, qi = l => qs.labels.indexOf(l);
const qv = (k, l) => qs[k][qi(l)];

const quarter = {
  id: 'quarter', nav: 'Q1FY27', kicker: 'Latest quarter', title: 'Q1FY27: record throughput, decade-high cracks, but EBITDA only ₹1,318 cr',
  blocks: [
    { p: `MRPL reported Q1FY27 on 15-Jul-2026. Throughput rose to ${Q.throughput} MMT (${Q.throughputQ1FY26} MMT a year earlier, when Phase II was shut). Net sales doubled to ₹${n0(Q.salesNet)} cr as crude passed US$100/bbl (PL estimates MRPL's crude cost at US$${Q.crudeCostImpliedPL}/bbl vs US$70 in Q4FY26). EBITDA was ₹${n0(Q.ebitda)} cr (~₹${n0(Q.ebitda * 10 / Q.throughput)} per tonne), below Q4FY26's ₹1,781 cr and far below what decade-high cracks would suggest: PL's implied GRM is US$${Q.grmImpliedPL}/bbl, because the special additional excise duty on exports and the cost of the crude in inventory took most of the spread. Net profit was ₹${n1(Q.pat)} cr, flattered by ~₹${Q.exceptional} cr of exceptional income from prior-period product price revisions and by the new 24.7% tax rate; PL's adjusted profit is ~₹${Q.adjPatPL} cr (Choice ₹${n0(Q.adjPatChoice)} cr).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Crude throughput (MMT)', '3.5', '4.4', n1(Q.throughput)],
      ['Net sales', n0(qv('sales', 'Q1FY26')), n0(qv('sales', 'Q4FY26')), n0(qv('sales', 'Q1FY27'))],
      ['EBITDA', n0(qv('ebitda', 'Q1FY26')), n0(qv('ebitda', 'Q4FY26')), n0(qv('ebitda', 'Q1FY27'))],
      ['EBITDA per tonne (₹)', n0(qv('ebitda', 'Q1FY26') * 10 / 3.52), n0(qv('ebitda', 'Q4FY26') * 10 / 4.4), n0(Q.ebitda * 10 / Q.throughput)],
      ['Other income (Q1FY27 incl. ~₹470 cr exceptional)', n0(qv('otherIncome', 'Q1FY26')), n0(qv('otherIncome', 'Q4FY26')), n0(qv('otherIncome', 'Q1FY27'))],
      ['Net profit', n0(qv('pat', 'Q1FY26')), n0(qv('pat', 'Q4FY26')), n0(qv('pat', 'Q1FY27'))],
      ['GRM (US$/bbl)', '3.9', '11.2', '~8.3 (implied, PL)'],
    ], source: 'Screener.in (consolidated); results coverage (15-Jul-2026); PL (16-Jul-2026). Q4FY26 EBITDA is after a ₹610 cr forex loss.' } },
    { exhibit: { type: 'table', title: 'What we know about the quarter and after (by 30-Sep-2026)', head: ['Topic', 'What was said or filed'], wide: [1], rows: [
      ['Operations', 'Utilisation 105-108% over the last six months; FY26 111.8% despite the Phase-II shutdown (Sahi, 9-Sep-2026).'],
      ['Logistics', 'PNGRB authorisation for an ATF pipeline from Devangonthi to Bengaluru airport; loading at Aegis (Mangaluru), Hindupur and Ennore; tankage leases at JNPA, Kakinada and Krishnapatnam.'],
      ['Crude credit', 'ONGC gives a US$500 mn parent guarantee to Saudi Aramco for Sep-2026 to Aug-2028.'],
      ['Green fuels', 'ISCC CORSIA certificate for co-processing used cooking oil into SAF.'],
      ['Governance', 'BSE and NSE notices on board composition; MRPL has asked for a waiver.'],
      ['Call', 'No Q1FY27 transcript found; the Q3FY26 call (Jan-2026) guided ~₹1,500 cr annual capex and 500 outlets in three years.'],
    ], source: 'Results coverage (15-Jul-2026); Sahi (9-Sep-2026); Q3FY26 call transcript' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: inventory, forex, a tax reset and an exceptional gain all move the reported line',
  blocks: [
    { exhibit: { type: 'table', title: 'Items that distort reported profit', head: ['Item', 'Size', 'Our treatment'], wide: [2], rows: [
      ['Deferred-tax reset on moving to the 25.17% regime (FY26)', `MAT credit written off ₹${n0(T.taxOneOff.matCreditWrittenOff)} cr less deferred tax liability cut ₹${n0(T.taxOneOff.dtlReduction)} cr = ~₹${n0(TAX1)} cr charge`, `FY26 profit ₹1,925 cr reported, ~₹${n0(1924.58 + TAX1)} cr before it (EPS ₹${n1(10.98 + TAX1 / SH)}); the P/E cross-check uses the latter`],
      ['Exchange differences inside EBITDA', 'Loss ₹1,070 cr in FY26 (₹204 cr FY25); ₹610 cr in Q4FY26 alone', 'Left in EBITDA (as Screener and the street do); a stronger rupee would reverse part'],
      ['Inventory gains and losses', 'Not disclosed; crude moved from ~US$70 to ~US$116/bbl between Q4FY26 and Q1FY27', 'Not adjusted; one reason Q1 EBITDA lagged the cracks'],
      ['Exceptional income, Q1FY27', `~₹${Q.exceptional} cr (prior-period product price revisions)`, 'Left out of our FY27E other income; reported FY27 profit will include it (~₹350 cr after tax, ₹2 a share)'],
      ['Government grant amortisation', '₹81 cr a year in other income (non-cash)', 'Kept in other income'],
      ['Capitalised claims and contingencies', '₹1,580 cr contingent, incl. ₹617 cr customs claim on reformate', 'Not provided; a risk, not in forecasts'],
    ], source: 'AR FY26 notes 25.1, 29, 45; PL (25-Apr and 16-Jul-2026)' } },
    { callout: `**Accounting flag: AMBER.** Nothing aggressive, but reported profit is noisy: in FY26 tax, in Q4FY26 forex, in Q1FY27 an exceptional gain. Cash conversion is decent over a cycle (CFO/EBITDA 85-109% in FY22-FY25), poor in FY26 (51%) because working capital rose with crude.` },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `ONGC owns 71.63% and HPCL (an ONGC subsidiary) 16.96%, so the ONGC group controls 88.58%. In Jun-2026 foreign funds held ${CT.fii}%, Indian institutions only ${CT.dii}% (mutual funds ~0.8%), and ${n0(OH.shareholders)} shareholders, mostly retail, hold the rest. With 11.4% free float the stock is thinly held by institutions and moves on retail and momentum flows. ${OH.history.split('. ').slice(-2).join('. ')}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Foreign portfolio investors', CT.fii + '%'], ['Domestic institutions', CT.dii + '%'], ['Retail and others', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: run by ONGC, no independent directors, and less disclosure than before',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Board independence', 'Weak', D.governance.independentDirectors, 'Minority shareholders have no independent voice on a board that sets related-party terms with the parent group.'],
      ['Audit and accounts', 'Moderate', 'C&AG-appointed auditors; unqualified opinion; the secretarial auditor flagged board composition.', 'Clean accounts, noisy profit (see earnings quality).'],
      ['Related parties', 'Watch', D.governance.related, 'Material; terms not tested by independent directors in 2026.'],
      ['Capital allocation', 'Moderate', 'Disciplined capex (~₹1,500-2,000 cr a year); FY21 OMPL buy-out for ₹6,858 cr loaded the balance sheet; dividends resumed (₹4/share FY26).', 'Low reinvestment risk unless Phase IV is sanctioned.'],
      ['Disclosure', 'Weak', D.governance.disclosure, 'Harder to track the one number that matters.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Sahi (9-Sep-2026); PL; Screener.in' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: 'One segment. Revenue = crude throughput (17.8 / 18.0 / 17.0 MMT; FY29E carries the Sep-2028 shutdown) × realisation per tonne (+28% in FY27E on the Q1 crude price, −12% and +1% after); EBITDA = throughput × EBITDA per tonne (₹3,300 / 3,400 / 3,400). Capex ₹2,000 cr a year; depreciation 4.9% of gross block; other income ₹150-160 cr (the Q1 exceptional left out); finance cost ₹950 / 850 / 750 cr; tax 25.2%; payout 35%. Working capital stays at FY26\'s 8.5% of sales, so the FY27E price spike absorbs ~₹2,500 cr of cash before it unwinds. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'PL (16-Jul)', 'Choice (16-Jul)'], rows: [
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '5,400', '12,249'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', '5,985', '22,195'],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', '13.2', '43.8'],
      ['FY28E EPS (₹)', '{{F.eps.1|n1}}', '15.7', '86.7'],
      ['FY28E GRM / throughput', '₹3,400/t; 18.0 MMT', 'US$7.4/bbl; 18.0 MMT', 'n.d.'],
    ], source: 'PL and Choice notes (read in full); GAM Research. PL is standalone; Choice consolidated.' } },
    { callout: `**Where we differ:** we are close to PL (FY28E EBITDA within ~2%) and nowhere near Choice, whose FY28E EBITDA of ₹22,195 cr would need a GRM in the high teens for two years and does not square with its own ₹215 target. Our Sep-28E EBITDA is ₹${n0(ebSep)} cr and EPS ₹${n1(epsSep.base)}. The street median target (₹${n0(medTp)}) sits above ours mainly because of the multiple and the chemicals/retail options, not the earnings.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
