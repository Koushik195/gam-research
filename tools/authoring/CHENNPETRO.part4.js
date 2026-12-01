// Chennai Petroleum report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./CHENNPETRO.ctx');
const { C, D, F, GB, n0, n1, medTp, epsSep, ebSep, bld } = X;
const QS = C.q1fy27.standalone, QC = C.q1fy27.consolidated, qm = X.M.quarterly, qi = qm.labels.length - 1;
const qv = (k, lab) => qm[k][qm.labels.indexOf(lab)];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: profit ₹1,031 cr at US$100 crude, but GRM only US$8.78 after export duties',
  blocks: [
    { p: `In the Jun-2026 quarter the Indian crude basket averaged ~US$100.7/bbl and global product cracks were the highest in years (Singapore GRM ~US$25/bbl, ICRA). CPCL processed ${C.q1fy27.throughput} MMT (108% of capacity, down from 2.93 MMT in Q4FY26) at a reported GRM of US$${C.q1fy27.grm}/bbl (US$3.22 a year earlier, US$13.75 in Q4FY26). The export duties re-imposed on 27-Mar-2026 on diesel (₹21.5/litre) and jet fuel (₹29.5/litre), and the matching cut in the domestic RTP, took most of the windfall. Consolidated EBITDA was ₹${n0(qm.ebitda[qi])} cr and profit ₹${n0(QC.pat)} cr (EPS ₹${QC.eps}), down 27% from Q4FY26; ₹385 cr of revenue (28% of PBT) came from a retrospective price revision on March-2026 supplies and is not in the GRM. Finance cost rose to ₹${n0(QS.finance)} cr (₹16 cr in Q4) as working capital swelled with crude.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Net sales, consolidated (₹ cr)', n0(qv('sales', 'Q1FY26')), n0(qv('sales', 'Q4FY26')), n0(qm.sales[qi])],
      ['EBITDA (₹ cr)', n0(qv('ebitda', 'Q1FY26')), n0(qv('ebitda', 'Q4FY26')), n0(qm.ebitda[qi])],
      ['of which retrospective price revision (₹ cr)', '–', '–', '385'],
      ['Net profit (₹ cr)', n0(qv('pat', 'Q1FY26')), n0(qv('pat', 'Q4FY26')), n0(qm.pat[qi])],
      ['GRM (US$/bbl)', '3.22', '13.75 (core 10.3)', '8.78'],
      ['Singapore GRM (US$/bbl)', '–', '8.70', '~25'],
      ['Crude throughput (MMT)', '2.981', '2.930', '2.848'],
      ['Finance cost (₹ cr)', n0(qv('interest', 'Q1FY26')), n0(qv('interest', 'Q4FY26')), n0(qm.interest[qi])],
    ], source: 'Screener.in (consolidated); Q1FY27 results (23-Jul-2026, via PSU Watch); Q4FY26 call (24-Apr-2026); ICRA (14-Sep-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on the Q4FY26 call (24-Apr-2026) that still stood on 30-Sep', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Margins', 'Net GRM in March-April "close to the long-term average" after export duties; long-term average net diesel crack "around US$13/bbl"'],
      ['Throughput', 'No maintenance in H1FY27; a scheduled maintenance of one unit "close to September, October"; low-cost debottlenecking study (secondary units) to finish in FY27'],
      ['Crude', '55-60% term (Middle East, OSP); 30-40% of term cargoes disrupted briefly by the Hormuz closure, made good from spot; Russia 25-30%'],
      ['Offtake', '~90-92% of output to IOC at RTP; niche products 7-8% of volume, ~15% of margin; hexane capacity doubled (30 → 60)'],
      ['Capex', 'LOBS II/III ₹1,600 cr and retail ₹400 cr over 2-3 years, plus ~₹500 cr a year of normal capex'],
      ['Debt and payout', 'Gross D/E 0.18, net borrowings ₹973 cr (standalone); FY26 DPS ₹62, a record; bonus issue "will be considered at the right time"'],
    ], source: 'Q4FY26 earnings call transcript (filed 28-Apr-2026). No Q1FY27 call transcript was found.' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean books, but inventory, price revisions and FX move a quarter by hundreds of crores',
  blocks: [
    { p: 'The accounts are audited by C&AG-appointed auditors and are unqualified (CPCL won an ICAI Gold Shield for financial reporting). Five things make reported profit a noisy guide: (1) **inventory effects**: CPCL carries ₹6,000-8,200 cr of inventory, and reported GRM includes inventory gains or losses (Q4FY26 reported US$13.75 vs core US$10.3; FY23 US$11.91 vs core US$12.94); (2) **price revisions**: Q1FY27 included ₹385 cr for March supplies; (3) **exchange losses** (~₹350-400 cr in FY26) sit inside other expenses without a separate line, as a shareholder pointed out on the Q4 call; (4) **tax**: an 81% effective rate in FY21 and 27% in FY23 (Screener); (5) **Iran**: dividends owed to Naftiran cannot be remitted and sit as a liability (unclaimed dividends ₹173.87 cr at Mar-26). None of these changes the cycle, but each can move a quarter by ₹100-1,000 cr.' },
    { exhibit: { type: 'table', title: 'Reported vs core GRM (US$/bbl)', head: ['', 'FY23', 'FY24', '9MFY25', 'Q4FY26'], rows: [
      ['Reported GRM', '11.91', '8.64', '3.40', '13.75'],
      ['Core GRM (excl. inventory effects)', '12.94', '8.21', '3.75', '10.3'],
      ['Inventory effect', '−1.03', '+0.43', '−0.35', '+3.45'],
    ], source: 'CPCL presentation (Sep-2025); Q4FY26 call' } },
    { callout: '**Our approach:** forecasts carry no inventory gains or losses beyond what is in our GRM, the ₹385 cr Q1 revision in FY27E only, exchange losses inside our ~₹2,000/t cost line, and a 25.5% tax rate. We value a mid-cycle refiner, not a quarter.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `Indian Oil owns 51.89% and Naftiran Intertrade (Iran) 15.40%; together the promoters hold ${CT.promoters}%, unchanged for a decade. Foreign portfolio investors held ${CT.fii}% at Jun-2026 (12.59% at Mar-26 as "foreign portfolio - corporate"), Indian institutions only ${CT.dii}% (mutual funds 1.58% at Mar-26) and ${n0(OH.shareholders)} shareholders the rest (${CT.public}%). The free float is ~33%, of which half is foreign funds that came and went with the cycle (0.7% in Mar-21, 15.9% in Mar-24, 8.8% in Jun-25). Two oddities matter: IOC is both controller and customer, and Naftiran's stake makes CPCL one of very few Indian listed companies with an Iranian state shareholder, which complicates its banking (dividends to Naftiran have not been remitted since FY22).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Foreign portfolio investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 (31-Mar-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: strong operators; one independent director of ten required; the parent sets the terms',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Board independence', 'Weak', D.governance.independentDirectors, 'Minority shareholders have almost no independent voice on the board.'],
      ['Audit and accounts', 'Good', 'C&AG-appointed auditors; unqualified; ICAI Gold Shield; simple structure (no subsidiaries).', 'Clean books; FX losses could be disclosed better.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Formula pricing limits abuse, but also limits upside.'],
      ['Iranian co-promoter', 'Risk', D.governance.iran, 'Sanctions can touch banking, crude and dividends.'],
      ['Capital allocation', 'Mixed', 'Own capex disciplined (₹600-900 cr a year in FY24-FY26), debt repaid, 30% payout; but ₹1,438 cr sunk in an unapproved JV with a further ₹2,272 cr committed.', 'The JV is the big open question.'],
      ['Environment and safety', 'Watch', D.governance.environment, 'Single coastal site in a cyclone zone.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 call; ICRA' },
    { p: 'Management is credible on operations: record throughput, yields and energy efficiency, and plain answers on the Q4 call. It is less forthcoming on what investors most want: the export-duty impact on margins, the RTP discounts and the JV economics ("I will not put a lot of effort into day-to-day movement because I\'m not a trader").' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `One segment, built bottom-up: throughput (${GB.throughput.join(' / ')} MMT) × realisation for revenue, and throughput × (GRM × 7.35 bbl/t × ₹/US$ − ~₹2,000-2,100/t of costs) for EBITDA. GRM US$${GB.grm.join(' / ')}/bbl; rupee ${GB.fx.join(' / ')} per US$. Capex ₹${X.AS.capex.join(' / ')} cr; depreciation 5.1% of gross block; other income ₹${X.AS.otherIncome.join(' / ')} cr (JV share, other income, interest on the cash we expect to build); finance cost ₹${X.AS.interest.join(' / ')} cr; tax 25.5%; payout 30%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (latest estimates we could read)', head: ['', 'GAM', 'YES Securities (21-Jul-2025)', 'Elara (Oct-2025)'], rows: [
      ['FY27E GRM (US$/bbl)', n1(GB.grm[0]), '6.9', '6.5'],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '3,230', 'n.d.'],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', '112.8', 'n.d.'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', '–', '–'],
    ], source: 'YES Securities note (21-Jul-2025, read in full); Elara via Business Standard and Whalesbook (Oct-2025). Neither firm\'s 2026 estimates were available to us; both wrote before the 2026 war, so they are shown for reference, not as consensus.' } },
    { callout: `**Where we differ:** our FY27E is far above the 2025 street numbers because Q1FY27 alone made ₹${n0(qm.ebitda[qi])} cr of EBITDA; the targets that stood on 30-Sep (YES ₹1,592 after its July upgrade, Elara ₹977) imply the street has moved up too. Our Sep-28E EBITDA of ₹${n0(ebSep)} cr (EPS ₹${n1(epsSep.base)}) assumes margins fade towards mid-cycle. The bigger gap to the street (median ₹${n0(medTp)}) is the multiple, next chapters.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
