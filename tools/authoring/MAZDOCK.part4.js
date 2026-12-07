// Mazagon Dock report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./MAZDOCK.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance;
const yo = k => pc((q1[k] / q0[k] - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: profit +22% on a low base, standalone revenue +5.5%, and no new large order',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['of which standalone', n0(Q1.standalone.revenueQ1fy26), n0(Q1.standalone.revenue), pc((Q1.standalone.revenue / Q1.standalone.revenueQ1fy26 - 1) * 100)],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `+${Math.round((q1.opm - q0.opm) * 100)}bp`],
      ['Other income (Screener)', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['Order book (period end)', n0(C.orderBook.history.find(o => o[0] === '31-Mar-2026')[1]) + ' (Mar-26)', n0(Q1.orderBook30Jun26), pc((Q1.orderBook30Jun26 / 20535 - 1) * 100)],
    ], source: 'Screener.in (consolidated quarters); results filing and investor presentation (30-Jul-2026)' } },
    { bullets: [
      `**A low base flatters the growth.** Q1FY26 carried part of the ₹1,000 cr onerous-contract provisions (margin 11%), so EBITDA rose ${yo('ebitda')} and profit ${yo('pat')}. On the parent's own books revenue grew only 5.5%; Colombo Dockyard added ~₹${n0(Q1.cdplcRevenue)} cr.`,
      `**The margin (${n1(q1.opm)}%) is below FY26's 17.4%.** It included guarantee-period releases on delivered frigates (HDFC Securities: margin helped by P-17A deliveries) and a full quarter of loss-making Colombo Dockyard. Choice called it "normalised provisions" and warned it may be volatile.`,
      '**No large order.** No order above ₹1,000 cr was announced in Apr-Sep 2026; the largest disclosed was ₹118 cr (MSETCL, Sep-2026). The book fell to ₹18,218 cr.',
      '**No call, no new guidance.** MDL published no transcript for the Q4FY26 or Q1FY27 results; the latest dated guidance is from the Oct-2025 call. Brokers cite an "aspiration" of a ~₹1 lakh crore order book by FY27, which needs P-75(I).',
    ] },
    { exhibit: { type: 'table', title: 'Latest management guidance (Q2FY26 call, 28-Oct-2025) and where it stands', head: ['Item', 'Guidance', 'On 30-Sep-2026', 'Our model'], wide: [1, 2], rows: [
      ['FY26 revenue', rup(G.revenueFy26), 'Met', '–'],
      ['FY27 revenue', '"Maybe another 5% growth" over FY26', 'Assumed submarine orders in FY26; none came', `{{F.salesGrowth.0|chg}} (₹{{F.sales.0|num}} cr)`],
      ['P-75 add-on (3 Scorpenes)', 'At sanction stage, could sign "in the coming months"', 'Unsigned; reported dropped', 'Not in base; bull case only'],
      ['P-75(I)', 'Contract "by this financial year" (FY26)', 'Unsigned; CCS pending', `Signed by Mar-2027; ₹${n0(BL['FY28E'].p75i)} cr in FY28E`],
      ['Margins', '~15% for an efficient yard; 12-15% on new projects', `Q1FY27 ${n1(q1.opm)}%`, '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Capex', '~₹500 cr FY26; ~₹2,000 cr for Nhava, South Yard Annex and P-75(I) over 2-3 years', 'FY26 ₹472 cr', `₹${AS.capex.map(n0).join(' / ')} cr`],
    ], source: 'Q2FY26 call transcript (filed 3-Nov-2025); AR FY26; press to 30-Sep-2026' } },
    { callout: '**Why it matters:** the guidance that supported the stock in 2025 rested on two submarine contracts by Mar-2026. A year later neither is signed, and the company has stopped holding earnings calls. We give management credit for execution (all programmes delivered) but not for order timing, which it does not control.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audits, but profit is lumpy, provision-driven and one-third interest income',
  blocks: [
    { bullets: [
      `**Provisions drive the margin.** Revenue is recognised over time on cost incurred, with estimates of cost to complete; the auditors list revenue recognition and onerous-contract provisions as key audit matters (AR FY26). Quarterly margins ranged from ${Math.min(...SQ.map(q => q.opm))}% to ${Math.max(...SQ.map(q => q.opm))}% over the last nine quarters: ₹1,000 cr of loss provisions in Q4FY25-Q1FY26, a ₹102 cr liquidated-damages write-back in Q2FY26, warranty releases as ships finish. The CFO says margins of "25% or 30%" seen at project completion will not recur on new work (12-15%).`,
      `**A third of profit is interest.** Other income was ₹${n0(A.otherIncome[b])} cr in FY26, ${Math.round(A.otherIncomeShare[b])}% of pre-tax profit (${Math.round(A.otherIncomeShare[b - 5])}% in FY21); ₹1,008 cr was interest on bank deposits that mostly hold customer advances. It falls as advances are used up and as deposit rates ease.`,
      `**Cash flow tracks advances, not profit.** Over FY16-26 operating cash flow (excluding interest received) was ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of profit; FY26 was −₹${n0(-A.cfo[b])} cr as contract liabilities fell ₹5,191 cr and receivables rose to ₹${n0(A.receivables[b])} cr.`,
      '**Associate and minorities are small.** Goa Shipyard (47.21%) added ₹156 cr in FY26; Colombo Dockyard\'s minority took −₹4.9 cr. Screener\'s exceptional items are negligible since FY23.',
      '**Disclosure is thin:** no segment data (exempt), no Q4FY26 or Q1FY27 call, half-yearly balance sheets.',
    ] },
    { callout: '**Accounting flag: AMBER.** The accounts are audited cleanly and profits are real (cash-backed, debt-free), but the FY24-26 margins include completion releases and the interest earned on customer money, neither of which grows with new orders. Reported FY26 EPS overstates the run-rate of the business that is left.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Defence, owns ${OH.categoriesPct.promoter}% (Jun-2026), down from 84.83% after the Apr-2025 offer for sale. Foreign investors hold only ${OH.categoriesPct.fii}% and domestic institutions ${OH.categoriesPct.dii}% (LIC alone 3.27% at Mar-2026); individuals and others ~${n1(OH.categoriesPct.public)}%, spread across ~${n1(OH.shareholders / 1e5)} lakh shareholders. Mutual funds owned just 1.52% at Mar-2026, mostly through defence index funds. With 81% held by the government, the free float is ~19% of a ₹${n0(X.mcap)} cr company.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders other than the government (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['President of India (promoter)', '81.22%'], ...OH.namedMar26.map(([n, p]) => [n, `${n1(p)}%`])], source: rup(OH.src) } },
  { callout: '**Our read:** the government needs only 51% for control, so further sales are likely: a ~5% sale in FY27 was reported as planned (Aug-2026). Each OFS has been priced at a discount and adds supply to a thin institutional base. Retail investors (individuals 10.6%) are the largest non-government holders, which helps explain the stock\'s swings.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a well-run naval yard with PSU limits on independence and disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Capt. Jagmohan, IN (Retd.)', 'Chairman and Managing Director', 'CMD since 21-Apr-2025 (to Sep-2029); led the Colombo Dockyard deal'],
      ['Ruchir Agrawal', 'Director (Finance) and CFO', 'Margin and provision commentary'],
      ['Biju George', 'Director (Operations)', ''],
      ['Dinesh Mahur', 'Additional Secretary (Defence Production), MoD', 'Government nominee director'],
    ], source: 'Corporate presentation (23-Sep-2026); ThePrint (CMD appointment); AR FY26' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Statutory auditors Sarda & Pareek LLP; key audit matters on revenue recognition and onerous contracts, no qualification noted.', 'No red flags; estimates matter.'],
      ['Board independence', 'Weak', 'Directors are appointed by the President of India through the MoD; delays in filling board positions are disclosed in the AR as outside the company\'s control.', 'A standard PSU issue.'],
      ['Execution', 'Strong', 'All P-15B, P-75 and P-17A vessels delivered; destroyers ahead of contract schedule; LD write-backs.', 'Credible on building ships.'],
      ['Guidance', 'Weak', 'Both submarine contracts guided for FY26; neither signed by 30-Sep-2026; no results calls since Oct-2025.', 'Treat order timing guidance with caution.'],
      ['Capital allocation', 'Watch', '~30% payout; Colombo Dockyard (₹237 cr); greenfield-yard MoUs (~₹15,000 cr AP plan) with no structure yet.', 'Large new yards could absorb the cash.'],
      ['Government control', 'Watch', 'MoD is owner, customer and price-setter; OFS supply.', 'Minorities depend on policy.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; MDL calls and presentations; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue down for two years, EPS from ₹${n1(A.eps[b])} to ₹{{F.eps.2|n1}} by FY29E`,
  blocks: [
    { p: 'We forecast revenue by source (run-off of the existing book, new orders, P-75(I), Colombo Dockyard), then a company-level EBITDA margin (MDL publishes no segment margins), depreciation on the gross block, interest on net cash at 6.0-6.25%, tax at 25.5% and a 29% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings.' } },
    ...(SE.length ? [{ exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})${s.epsDerived ? '*' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
      ['Consensus (12 analysts, 3-Aug-2026)', n1(D.street.consensus.fy27Eps), '–', ''],
    ], source: `${rup(D.street.epsSrc)}. * FY28E derived from target ÷ multiple.` } }] : []),
    { callout: rup(D.street.forecastNote) },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
