// LTM report, part 3: moat, Q1FY27 & guidance, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./LTM.ctx2');
const { C, D, A, n0, n1, pc, rup, Q1, FY26, OIN, HR, b, shortDate, hedgePreTax, hedge12m } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a capable mid-tier operator, not a fortress',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (LTM filings and calls; Screener peer data, Sep-2026)' },
    { callout: '**Honest verdict:** LTM\'s edge is breadth and hunger: enterprise-platform depth from LTI, consumer and hi-tech relationships from Mindtree, an L&T parent that opens industrial and public-sector doors, and a willingness to take on consolidation work others find too thin. That wins share. What it does not have is TCS\'s or Infosys\'s cost position (EBIT ~15.5% vs 21-25%) or a long tail of US$100 m+ clients (2 vs TCS\'s 66), so when AI pushes prices down LTM gives up more of its margin to keep the work.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: margin up, growth stalled for a quarter; management promises a better Q2 and H2',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (₹ crore)', '9,841', '11,292', n0(Q1.revenueCr), pc(Q1.revenueYoYPct)],
      ['Revenue (US$ m)', '1,153.3', '1,222.4', String(Q1.usdRevenueM), pc(Q1.usdYoYPct)],
      ['Constant-currency growth, QoQ / YoY', '+0.8% / +4.4%', '+1.2% / +7.0%', `+${Q1.ccQoQPct}% / +${Q1.ccYoYPct}%`, ''],
      ['EBIT margin', '14.3%', '15.1%', `${Q1.ebitMarginPct}%`, `+${Q1.ebitMarginYoYBp}bp`],
      ['Other income net of FX (₹ crore; Q1FY27 incl. ₹198 cr Voicing.AI gain)', '392', '237', n0(Q1.otherIncomeNetCr), ''],
      ['Net profit before exceptional items (₹ crore)', '1,255', '1,341', n0(Q1.patCr), '+17.1%'],
      ['Order inflow (US$ bn)', '1.63', '1.69', String(Q1.orderInflowBn), ''],
      { hl: true, cells: ['**Headcount / attrition (TTM)**', '**83,889 / 14.4%**', '**87,950 / 13.3%**', `**${n0(Q1.headcount)} / ${Q1.attritionPct}%**`, ''] },
    ], source: 'Q1FY27 and Q4FY26 fact sheets; Q1FY27 call (11-Jul-2026); Screener quarterly other income' } },
    { bullets: C.callPoints.map(rup) },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [shortDate(g.date), g.item, rup(g.said), g.outcome || '–']), source: 'Investor Day 2026 (2-Jun-2026); earnings calls' } },
    { callout: '**Why it matters:** LTM gives no numerical guidance, only direction ("FY27 better than FY26"). To beat FY26\'s 5.3% CC from a +0.3% Q1, LTM needs ~2% QoQ CC in each of Q2-Q4: possible with the consolidation ramps, but Nuvama calls it "a tall ask" and so do we (we model ~5.5% in USD). The other number to watch in Q2 (results due in October 2026) is other income: if hedge losses run at Q1\'s ₹266 cr a quarter, consensus FY27 EPS has to fall.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and good cash conversion; other income is where the surprises are',
  blocks: [
    { bullets: [
      `**Cash backs profit.** Operating cash flow was ${Math.round(A.cfoToPat[b])}% of attributable profit in FY26 (Screener) and ${Math.round(A.cumulative.cfo / A.cumulative.pat * 100)}% over FY15-26; ${Q1.ocfToPatPct}% in Q1FY27 (${Q1.ocfToPatNormPct}% excluding the non-cash Voicing.AI gain).`,
      `**Other income is volatile and partly hedging.** FY26 other income was ₹${n0(OIN.total)} cr (~15% of profit before tax and one-offs): ₹${n0(OIN.interestAmortised + OIN.interestFvoci + OIN.interestFvtpl)} cr of interest, ₹${n0(OIN.fvtplGains)} cr of fund gains (₹${n0(OIN.fvtplRealised)} cr realised), ₹${n0(OIN.misc)} cr of other items and a net FX gain of ₹${n0(OIN.fx)} cr after ₹393 cr of cash-flow hedge losses and ₹230 cr of fair-value hedge losses.`,
      `**The hedge reserve is a deferred loss.** The cash-flow hedge reserve in equity went from +₹${n0(HR.mar25AfterTaxCr)} cr to −₹${n0(Math.abs(HR.mar26AfterTaxCr))} cr after tax in FY26 (~₹${n0(hedgePreTax)} cr pre-tax). It moves into other income as hedged revenue is billed, over up to ${HR.maxTenorMonths} months; ${Math.round(HR.within12mCr / HR.derivativesNotionalCr * 100)}% of the ₹${n0(HR.derivativesNotionalCr)} cr notional matures within a year (≈₹${n0(hedge12m)} cr of the loss at Mar-26 rates). Q1FY27's ₹${n0(Q1.fxLossCr)} cr FX loss is that process starting.`,
      `**One-offs go through other income on Screener.** FY26's ₹528 cr Labour Codes charge and Q1FY27's ₹${n0(Q1.voicingGainCr)} cr Voicing.AI gain both sit there; we strip both from forecasts and the forward P/E history.`,
      '**Receivables.** DSO 85 days in Q1FY27 (84 in Q4FY26); Screener debtor days 64 in FY26 from 56 in FY25, as large deals and the CBDT programme carry longer billing cycles.',
      '**Disclosure.** Segment, geography, client-bucket, order-inflow, headcount, utilisation and attrition data every quarter; segments were restated from Q1FY27, so the old vertical history stops at FY26. The ≥10% client is not named.',
    ] },
    { callout: '**Accounting flag: GREEN.** Deloitte audits the accounts; cash conversion is good, there is no debt and share-based pay is tiny (₹29 cr). The one thing to understand is presentation: LTM\'s revenue is at spot rates and its hedge results land in other income, so EBIT margin flatters the rupee\'s benefit when the hedge book is under water, as it is now.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Larsen & Toubro owns ${OH.named[0].pct}% (Mar-26) and the promoter group ${OH.categoriesPct.promoter}% (Jun-2026), unpledged; L&T received ~₹1,520 cr of LTM's FY26 dividend (₹75 a share). LIC holds ${OH.named[1].pct}%, so the free float outside L&T and LIC is only ~22%. Foreign investors own ${OH.categoriesPct.fii}%, Indian institutions ${OH.categoriesPct.dii}% (including LIC) and the public ${OH.categoriesPct.public}%. Shareholders fell from ${n1(OH.counts.shareholdersJun25 / 1e5)} lakh to ${n1(OH.counts.shareholders / 1e5)} lakh in a year.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders', head: ['Holder', 'Stake'], rows: OH.named.map(h => [`${h.name} (${shortDate(h.asOf)})`, h.pct + '%']).concat([['Domestic institutions incl. LIC (Jun-26)', `${OH.categoriesPct.dii}%`], ['Foreign portfolio investors (Jun-26)', `${OH.categoriesPct.fii}%`], ['Public (Jun-26)', `${OH.categoriesPct.public}%`]]), source: OH.src } },
  { callout: '**Our read:** a stable industrial parent with 68.5% and a large state insurer leave little stock for anyone else: index weights and liquidity are low for a company of this size, and foreign ownership (~6%) is a fraction of TCS\'s or Infosys\'s. That cuts both ways: little forced selling, but also few marginal buyers when sentiment turns.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an orderly CEO succession and a strong parent; L&T ties and payout policy to watch',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board and governance pages); company announcements (Jan-2025, May-2025, Apr-2026)' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Deloitte Haskins & Sells LLP; clean cash conversion; hedge accounting clearly disclosed in the notes.', 'No accounting red flags.'],
      ['Promoter', 'Strong, with group ties', 'L&T 68.5%, no pledges; the chairman is L&T\'s chairman and L&T\'s CFO sits on the board; related-party limit with L&T up to ₹1,500 cr.', 'Aligned and stable; group business needs arm\'s-length pricing.'],
      ['Management', 'New but planned', 'Venu Lambu named CEO-designate in Jan-2025 and CEO & MD from 31-May-2025 after Debashis Chatterjee retired; CFO Vipul Chandra made a whole-time director from Apr-2026.', 'Margin programmes (Fit for Future, New Horizons) are delivering; growth record under the new CEO is short.'],
      ['Board', 'Adequate', 'Ten directors at Mar-26, six of them independent (including one woman).', 'Normal for an Indian group company.'],
      ['Employee stock plans', 'Small', 'ESOPs through a trust; ₹29 cr share-based pay in FY26; ~0.19 mn shares allotted.', 'Negligible dilution.'],
      ['Capital allocation', 'Conservative', 'Payout ~40-45%, no buybacks, cash ~₹15,000 cr; first sizeable acquisition (Randstad 360) agreed in Jul-2026.', 'Room to pay out more; acquisitions need watching.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'GAM research compilation (AR FY26, shareholding patterns, filings, press)' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./LTM.part3b') };
