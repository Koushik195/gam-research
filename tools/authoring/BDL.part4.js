// BDL report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance.
const X = require('./BDL.ctx');
const { C, D, A, n0, n1, pc, rup, sd, SQ, b } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), q4 = SQ.find(q => q.q === 'Q4FY26');
const yo = k => pc((q1[k] / q0[k] - 1) * 100);
const F26 = C.fy26;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +131% as Akash restarted, but far short of the plan management gave in May',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, standalone)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', n0(q0.revenue), n0(q4.revenue), n0(q1.revenue), yo('revenue')],
      ['EBITDA (excl. other income)', n0(q0.ebitda), n0(q4.ebitda), n0(q1.ebitda), 'loss to profit'],
      ['EBITDA margin', `${n1(q0.ebitda / q0.revenue * 100)}%`, `${n1(q4.ebitda / q4.revenue * 100)}%`, `${n1(q1.ebitda / q1.revenue * 100)}%`, ''],
      ['Other income (mostly interest on deposits)', n0(q0.otherIncome), n0(q4.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
    ], source: 'Screener.in (Q1FY27 results, 14-Aug-2026), matching ICICI Direct\'s result table (18-Aug-2026)' } },
    { bullets: [
      `**A recovery from a very low base.** Q1 is BDL's weakest quarter (Q1FY26 was 10% of the year; Q4FY25 53% of FY25). Revenue rose ${yo('revenue')} to ₹${n0(q1.revenue)} cr and the EBITDA margin was ${n1(q1.ebitda / q1.revenue * 100)}%, in line with management's 14-15% for FY27. MOSL called it a beat on its estimates, helped by sales deferred from Q4FY26; Elara called revenue 19% below its estimate.`,
      '**Against management\'s own plan it was short.** In May management said ~₹1,300 cr of Akash would be booked in Q1 and ~₹1,000 cr of Astra by Q2 (MOSL\'s account of the Q4 call). Q1 total revenue was ₹572 cr; by August Astra revenue had moved to Q3FY27 and "the rest of the book" to H2 (MOSL, 14-Aug-2026).',
      '**Other income still makes most of the profit.** ₹103 cr of other income against ₹83 cr of EBITDA; gross margin 51.5% (MOSL).',
      '**AGM, 28-Sep-2026.** As reported by press aggregators (we have not seen a transcript): FY27 revenue target ~₹5,500 cr, ₹10,000 cr by FY2029-30, ~₹15,000 cr of orders in advanced finalisation, the FY26 shortfall due to "technical problems in one mainstream product", now corrected. We do not use the ₹5,500 cr in our forecasts: it is above both the May guidance and the company\'s own within-a-year order schedule (₹4,650 cr).',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [sd(g.date), g.item, rup(g.said), rup(g.outcome) || '–']), source: 'MOSL (28-May, 14-Aug-2026), ICICI Securities (29-May-2026), ICICI Direct (18-Aug-2026), Goldman Sachs via press (25-Jun-2026); AGM press reports (28-Sep-2026)' } },
    { callout: '**Why it matters:** BDL guided growth for FY26 and delivered −27%; it guided ~₹1,300 cr of Akash for Q1FY27 and delivered ₹572 cr in total. We therefore model FY27 revenue of {{F.sales.0|num}} cr, at the low end of what management has said (₹4,500-5,500 cr) and below the company\'s ₹4,650 cr within-a-year schedule.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash-backed over time, but interest, provisions and delivery timing move the numbers',
  blocks: [
    { bullets: [
      `**Interest income is three-quarters of pre-tax profit.** Other income was ₹${n0(F26.otherIncome)} cr in FY26 (interest on bank deposits ₹${n0(F26.interestOnDeposits)} cr; liquidated damages recovered from suppliers ₹${n0(F26.ldFromSuppliers)} cr; a ₹${n0(F26.fxGain)} cr foreign-exchange gain) against ₹568 cr of pre-tax profit. It is genuine and recurring while advances stay high, but it is not operating profit.`,
      `**Revenue at acceptance makes the P&L lumpy.** FY26 value of production was ₹3,215 cr but revenue ₹2,442 cr; finished goods rose to ₹${n0(F26.finishedGoods)} cr and work in progress to ₹${n0(F26.wip)} cr (AR note 33). Q4FY25 alone was 53% of FY25 revenue.`,
      `**Liquidated damages are a running cost of delay.** Customers deducted ₹${n0(F26.ldLevied)} cr of liquidated damages from FY26 revenue (₹83 cr in FY25), and ₹${n0(F26.ldExposureOnBook)} cr of the order book is subject to them (AR note 38(20)D-E).`,
      `**Provisions move the margin.** An onerous-contract provision of ₹${n0(F26.onerousProvisionMadeFy25)} cr hit FY25 (a loss-making contract taken "to gain exposure to niche technology" with a leading foreign defence maker), ₹${n0(F26.onerousProvisionMade)} cr more in FY26; ₹91 cr of receivables were impaired in FY25; warranty provisions of ₹34 cr were made and ₹28 cr reversed in FY26 (AR note 28, note 38(20)F).`,
      `**Cash conversion is good over a cycle, erratic year to year.** Operating cash flow was ₹${n0(A.cumulative.cfo)} cr over FY15-26 against ₹${n0(A.cumulative.pat)} cr of profit; it was negative in FY15 and FY17-18. Customer advances, not receivables, drive it.`,
      '**One segment, little detail.** Defence production is exempt from segment reporting; programme-level revenue and margins are not disclosed.',
    ] },
    { callout: '**Accounting flag: AMBER.** Audits are unqualified (key audit matter: litigation provisions and contingent liabilities of ₹294 cr), subject to the Comptroller & Auditor General\'s review, and cash backs profit over time. The flag is for the share of profit from interest, lumpy acceptance-based revenue, judgement-based onerous and warranty provisions, and liquidated damages that track delays.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Government of India (the President of India) owns ${OH.promoter}% (Jun-2026), unchanged since the FY21 offer for sale. Indian institutions own ${OH.dii}%, foreign portfolio investors ${OH.fii}% (down from 3.77% in Jun-2025) and the public ${OH.public}%. At Mar-2026 the largest other holders were LIC (1.71%), Motilal Oswal Large & Midcap Fund (0.87%), the NPS Trust (0.87%) and HDFC Defence Fund (0.82%). Shareholders numbered ${n0(OH.shareholders)} (Jun-2026), up from about 2.1 lakh in Dec-2023: a retail-heavy register.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', 'Stake', 'Date'], wide: [0], rows: OH.named.map(([n, p, d]) => [n, p + '%', d]), source: 'AR FY26 (top ten shareholders at 31-Mar-2026); BSE shareholding pattern Jun-2026 via Screener.in' } },
  { callout: `**Our read: the government is a potential seller.** At 74.93% it holds ~24 percentage points more than it needs for control. An offer for sale is usually priced at a small discount and weighs on the stock for a few weeks; ${OH.ofsNote}` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: one independent director, an acting CMD for a year, and the owner is also the customer',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, m.note || '']), source: 'AR FY26 corporate governance report; AGM press report (28-Sep-2026)' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Unqualified opinion; C&AG supplementary audit; key audit matter on litigation provisions.', 'No red flags; provisions and LDs need watching.'],
      ['Board composition', 'Weak', 'At Mar-2026 one independent director against a requirement of half the board; NSE and BSE wrote about breaches of LODR Regulation 17(1); audit and nomination committees not properly constituted for parts of FY26 (AR).', 'Oversight depends on the ministry filling seats.'],
      ['Leadership continuity', 'Weak', 'CMD retired 1-Oct-2025; the Director (Technical) held additional charge through the FY26 delays; a new CMD approved (AGM report, Sep-2026).', 'A new leader inherits a delivery backlog.'],
      ['Owner and customer', 'Watch', 'The Ministry of Defence is both the 74.93% owner and the main customer: it sets prices, clearances, timing and the dividend.', 'Minorities ride on the state\'s priorities.'],
      ['Execution record', 'Weak', 'FY26 revenue −27% against guidance of growth; Q1FY27 far below the May plan.', 'Credibility on dates is low.'],
      ['Capital allocation', 'Moderate', 'Low capex, 31-49% payout, the rest held as deposits; R&D 8% of revenue.', 'Cash builds rather than being returned.'],
      ['Disclosure', 'Weak', 'No segment data; order book and mix given annually; the AR does give execution timing of the book.', 'Hard to track programmes quarter to quarter.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'GAM research compilation from AR FY26 and broker notes' },
  ],
};

module.exports = { guidance, quality, ownership, governance };
