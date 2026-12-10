// Cochin Shipyard report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./COCHINSHIP.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, FY = C.fy26;
const yo = k => pc((q1[k] / q0[k] - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: profit −19% as repair halved; then a ~14% margin guide that knocked the stock 9%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['of which shipbuilding', n0(q0.sbRev), n0(q1.sbRev), yo('sbRev')],
      ['of which ship repair', n0(q0.srRev), n0(q1.srRev), yo('srRev')],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `${Math.round((q1.opm - q0.opm) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      ['Finance cost', '12', n0(Q1.interest), '+108%'],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
    ], source: 'Screener.in (consolidated quarters); results filing (14-Aug-2026) segment note' } },
    { bullets: [
      `**Mix, not volume.** Revenue rose ${yo('rev')}: shipbuilding ${yo('sbRev')} (ASW craft and export ships at the delivery end), ship repair ${yo('srRev')} after last year's carrier refit. Repair earned ₹${n0(q1.srEbit)} cr of segment profit against ₹${n0(q0.srEbit)} cr, which explains most of the fall in profit.`,
      `**Interest doubled.** Finance cost rose to ₹${n0(Q1.interest)} cr on the short-term loans taken in FY26; other income was ₹${n0(q1.otherIncome)} cr (₹${n0(q1.otherIncome * 4)} cr annualised, against ₹${n0(A.otherIncome[b])} cr in FY26).`,
      '**Brokers:** Choice called it below estimates on an adverse mix (Add, ₹1,565); Kotak said it was ~10% above its estimates on execution but kept Sell (₹860).',
      '**The 10-Sep-2026 call moved the stock more than the results:** management guided ~12% revenue growth and a "~14%, blended, very conservative" EBITDA margin; the stock fell 9.4% on 11-Sep-2026 (Business Today).',
    ] },
    { exhibit: { type: 'table', title: 'Management guidance (Q1FY27 call, 10-Sep-2026) and our model', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Revenue', rup(G.revenue), '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}} (₹{{F.sales.0|num}} cr in FY27E)'],
      ['EBITDA margin', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (before other income)'],
      ['Why margins are lower', rup(G.whyLower), 'Agreed: no carrier refits or nominated orders in our forecasts'],
      ['Cash flow', rup(G.cash), 'More cautious: working capital held at FY26\'s share of revenue'],
      ['Capex', rup(G.capex), `₹${AS.capex.map(n0).join(' / ')} cr; no subsidy`],
      ['New facilities', rup(G.isrfRevenue), 'ISRF ramp-up in repair; Vadinar and Tuticorin not in FY27-29E'],
    ], source: 'Q1FY27 call transcript (filed 18-Sep-2026)' } },
    { callout: '**Why it matters:** this is a rare case of a PSU yard guiding the street down. We take the guidance at face value for shipbuilding and assume a little better (15-15.5%) on the group, because repair still earned 34% in Q1FY27 and management calls its own number conservative.' },
  ],
};

const OI = FY.otherIncomeDetail;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean opinion, but judgement-heavy revenue, write-backs in other income and two stuck ships',
  blocks: [
    { bullets: [
      '**Revenue is recognised on physical completion.** The auditors\' key audit matter is the measurement of physical completion of shipbuilding and repair contracts, which "involves technical evaluation" and relies on management\'s internal progress assessment (AR FY26). Margins move with those estimates and with provisions for anticipated losses (₹45 cr in FY26, ₹128 cr in FY25).',
      `**Half of other income is provision write-backs.** FY26 other income was ₹${n0(A.otherIncome[b])} cr: interest on deposits ₹${n0(OI.interestOnDeposits)} cr, provisions no longer required ₹${n0(OI.provisionsWrittenBack)} cr, other ₹${n0(OI.other)} cr (AR note 36). Other income was ${Math.round(A.otherIncomeShare[b])}% of pre-tax profit. Write-backs recur (₹141 cr in FY25) but are not interest on cash; we keep ~₹180-210 cr of non-treasury other income, falling.`,
      '**Emphasis of matter: two passenger vessels for the Andaman & Nicobar administration** (contract ₹819 cr, ~55% complete, ₹665 cr received) have been suspended; the cost of reconfiguration, ageing and ₹1,124 cr of bank guarantees is undetermined (AR FY26).',
      '**Reclassification:** Ship Building Financial Assistance (₹277 cr at Mar-26) moved into "sale of products" revenue (from other operating revenue) and into other current assets (auditor\'s emphasis).',
      `**Cash does not follow profit.** Operating cash flow was −₹${n0(-A.cfo[b])} cr in FY26 and negative in FY24-25, as inventory rose to ₹${n0(A.inventories[b])} cr and contract assets to ₹1,359 cr.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the accounts are wrong, but reported profit depends on completion estimates, write-backs and one-off refits, and the cash conversion has been poor for three years.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Ports, Shipping and Waterways, owned ${OH.categoriesPct.promoter}% at Jun-2026, down from 72.86% before the Oct-2024 offer for sale. Foreign investors held ${OH.categoriesPct.fii}%, domestic institutions ${OH.categoriesPct.dii}% (insurers 3.96% and mutual funds 2.07% at Mar-2026) and individuals and others ${OH.categoriesPct.public}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.postJun)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholders by category (31-Mar-2026)', head: ['Category', 'Stake'], wide: [0], rows: [['President of India (promoter)', '67.92%'], ['Individuals (public)', '20.38%'], ['Insurance companies', '3.96%'], ['Foreign portfolio investors', '3.10%'], ['Mutual funds', '2.07%'], ['Bodies corporate', '1.11%'], ['NRIs', '0.87%'], ['HUFs', '0.45%']], source: rup(OH.src) } },
  { callout: '**Our read:** the government has sold twice in 21 months (4.95% in Oct-2024, up to 5.04% in Jul-2026), each time at a 7-8% discount, and needs only 51% for control. More sales are likely. The base of institutional holders is thin; retail owns more than all institutions together, which adds to the volatility (one-year beta 1.32).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable yard run by an acting CMD and a board short of independent directors',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Jose V J', 'Director (Finance); additional charge of CMD since 1-Feb-2026', 'Ran the Q1FY27 call; acting CMD after Madhu S Nair retired (31-Jan-2026)'],
      ['Dr Harikrishnan S', 'Director (Operations)', ''],
      ['Rajesh Gopalakrishnan', 'Director (Technical)', 'Since Aug-2025'],
      ['Syamkamal N', 'Company Secretary', 'Since Feb-2020'],
    ], source: 'AR FY26; Q1FY27 call (10-Sep-2026)' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Babu A. Kallivayalil & Co.; unmodified opinion with emphasis of matter (A&N vessels, SBFA regrouping); key audit matter on physical completion.', 'Clean, judgement-heavy.'],
      ['Board independence', 'Weak', 'One independent director against six required at Mar-2026 (AR FY26); appointments rest with the government; a second appointed Aug-2026.', 'Non-compliant with SEBI LODR on board composition; a standard PSU problem, but a real one.'],
      ['Leadership', 'Watch', 'No full-time CMD since Feb-2026; the finance director holds both roles.', 'Large decisions (JV, capex) taken under an acting CMD.'],
      ['Execution', 'Good', 'Vikrant delivered; ten deliveries planned in FY27; export deliveries on track per management.', 'Credible builder.'],
      ['Guidance', 'Good', 'Guided margins down openly (Sep-2026).', 'Rare candour for a PSU.'],
      ['Capital allocation', 'Watch', '₹2,770 cr dock build earning little so far; ₹6,500 cr more planned with debt; ISRF sold into a JV two years after opening.', 'Returns on the new capital are unproven.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; CSL calls and presentations; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +12-14% a year, EPS flat at ~₹{{F.eps.1|n1}} as other income falls and capex costs rise`,
  blocks: [
    { p: 'We forecast revenue by segment (shipbuilding, ship repair), then a company EBITDA margin on Screener\'s basis (before other income), depreciation on the gross block, other income as a yield on net cash plus non-treasury items (write-backs, rent), interest on working-capital loans, leases and new capex debt, tax at 26% and a 33% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings and leases.' } },
    ...(SE.length ? [{ exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})${s.epsDerived ? '*' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: `${rup(D.street.epsSrc)}. * Derived (target ÷ multiple, or stated growth rates).` } }] : []),
    { callout: rup(D.street.forecastNote) },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
