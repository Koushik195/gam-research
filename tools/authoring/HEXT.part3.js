// HEXT report, part 3: the latest quarter and guidance, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./HEXT.ctx');
const { C, A, F, b, n0, n1, n2, sd, price, Q2, Q1, H1, Y25, H2E, usd } = X;

const guidance = {
  id: 'guidance', nav: 'Q2CY26 & guidance', kicker: 'Latest quarter', title: 'Q2CY26: a good quarter inside a weaker year; guidance cut to 6-7%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q2CY26 at a glance (₹ crore unless stated)', head: ['', 'Q2CY25', 'Q1CY26', 'Q2CY26', 'YoY'], rows: [
      ['Revenue (US$ m)', '382.1', n1(Q1.usdRevenueM), n1(Q2.usdRevenueM), `+${Q2.usdYoYPct}% (CC +${Q2.ccYoYPct}%)`],
      ['Revenue', '3,261', n0(Q1.revenueCr), n0(Q2.revenueCr), `+${Q2.inrYoYPct}%`],
      ['EBIT (reported)', '329 (after one-offs; 14.7% adjusted)', n0(Q1.ebitCr), n0(Q2.ebitCr), '–'],
      ['EBIT margin', '10.1% (14.7% adjusted)', `${Q1.ebitPct}%`, `${Q2.ebitPct}%`, '−110 bp vs adjusted'],
      ['Other income (incl. FX)', '1 (+₹159 cr earn-out gain)', `${n1(Q1.otherIncomeCr)} (+₹26 cr earn-out gain)`, n1(Q2.otherIncomeCr), 'Hedge/translation loss ~US$8 m'],
      ['Net profit', '380', n0(Q1.patCr), n0(Q2.patCr), `${n1((Q2.patCr / 380 - 1) * 100)}%`],
      ['EPS (₹)', '6.25', n2(Q1.eps), n2(Q2.eps), '–'],
    ], source: 'Q2CY26 presentation and press release (29-Jul-2026); Screener.in for Q2CY25 (EBIT after one-offs).' } },
    { bullets: [
      `**Revenue beat, guidance cut.** +4.4% QoQ in US dollars was the best quarter in over a year, helped by ramps won in Q1. But management cut CY26 growth to 6-7% CC (from "at least 7.6%"), including 0.5 pt from a rebadging deal, because four ramps slipped. The midpoint needs ~2.7% QoQ in Q3 and Q4.`,
      `**Margin up 68 bp QoQ to ${Q2.ebitPct}%** on utilisation and the rupee; 13-14% reiterated for CY26, "H2 better than H1".`,
      `**Other income −₹${n0(Math.abs(Q2.otherIncomeCr))} cr**: hedge and translation losses of ~US$8 m; another ~US$5 m (Q3) and ~US$3 m (Q4) guided. Other income before FX is ~0.7% of revenue.`,
      `**Cash fell to US$${C.balanceJun26.cashUsdM} m** (from US$220 m in March) after a US$55 m dividend, US$27 m of acquisition payments and US$24 m of CY25 incentives; DSO 78 days (70-75 guided).`,
      '**13 of the top-20 clients consolidated vendors in five quarters** (4-5x the usual pace); Hexaware says it held or gained in most.',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'What was said', 'Outcome by 30-Sep-2026'], wide: [1, 2], rows: [
      ...C.guidance.map(g => [sd(g.date), g.what, g.date < '2026-07-01' ? 'Superseded: CY26 guidance cut on 30-Jul-2026' : 'Standing at 30-Sep-2026; we model below it (US$ +' + n1((usd[0].tot / 1537.4 - 1) * 100) + '% reported)']),
      ['2-Sep-2026', 'CEO R Srikrishna to step down on 28-Oct-2026; Vivek Jetley (EXL) to take over', 'Guidance not changed; Kotak: "the exit poses risks to estimates"'],
    ], source: 'Earnings calls (Feb, May, Jul-2026); company announcement (2-Sep-2026); Kotak PCG (3-Sep-2026)' } },
    { callout: `**What our CY26E implies for H2:** revenue ₹${n0(H2E.rev)} cr (US$${n1(usd[0].h2)} m, +${n1((usd[0].h2 / (2 * Q2.usdRevenueM) - 1) * 100)}% above twice Q2), EBIT ₹${n0(H2E.ebit)} cr (${n1(H2E.ebit / H2E.rev * 100)}%) and net profit ₹${n0(H2E.pat)} cr, vs ₹${n0(H1.patCr)} cr in H1. That is Q3 +2.0% and Q4 +0.7% QoQ in dollars: below the guided midpoint, because Q4 is seasonally soft (Q4CY25 −1.5%) and the ramps have slipped once already.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: good cash conversion, but earn-out write-backs and one-offs blur reported profit',
  blocks: [
    { p: `Cash conversion is good: operating cash flow was ₹${n0(Y25.ocfCr)} cr in CY25, ${Math.round(Y25.ocfCr / A.pat[b] * 100)}% of reported profit, and ₹${n0(A.cfo[b - 1])} cr in CY24. The issue is what sits in reported profit. In CY25 Hexaware wrote back ₹${n0(Y25.oneOffs.earnoutWritebackCr)} cr of the Softcrylic earn-out (the business missed its targets) as a gain, booked other one-offs on the cost side (₹129 cr impairment of acquired intangibles, ECL provisions, severance, customer provisions, ERP costs) and took a ₹${n1(Y25.oneOffs.labourCodesCr)} cr Labour Codes charge as an exceptional item. Gains and losses roughly offset (reported PAT ₹${n0(Y25.patCr)} cr; company-adjusted PAT ₹${n0(Y25.adjPatCr)} cr, which also adds back amortisation of acquired intangibles), but a write-back that exists because an acquisition underperformed is not a sign of strength. Q1CY26 had another ₹26 cr reversal (SMC Squared).` },
    { exhibit: { type: 'table', title: 'One-off items in reported profit (₹ crore, pre-tax)', head: ['Period', 'Item', 'Amount', 'Where it sits'], wide: [1], rows: [
      ['Q2CY25', 'Softcrylic earn-out write-back', '+159', 'Other income (Screener)'],
      ['Q2CY25', 'Severance (US$3.8 m), customer provisions (US$9.1 m), impairment (US$4.6 m)', '−150', 'Employee and other expenses'],
      ['Q4CY25', 'Softcrylic earn-out write-back', '+223', 'Other income (Screener)'],
      ['Q4CY25', 'Impairment of acquired intangibles; ECL; accelerated RoU amortisation', '−129 / −38 / −31', 'Other expenses; depreciation'],
      ['Q4CY25', 'Labour Codes (gratuity and leave)', '−111', 'Exceptional item (Screener: other income)'],
      ['Q1CY26', 'SMC Squared earn-out reversal', '+26', 'Other income (Screener)'],
      ['CY25', 'Amortisation of acquired intangibles (recurring)', '−108', 'Depreciation and amortisation'],
    ], source: 'Q2CY25, Q4CY25 and Q2CY26 presentations; AR CY25 (MD&A, notes 8 and 36). Approximate where only % of revenue was disclosed.' } },
    { verdicts: [
      ['Cash conversion', 'Good', `CFO/PAT ${Math.round(Y25.ocfCr / A.pat[b] * 100)}% in CY25; capex ~1% of revenue.`, 'Profit is real cash.'],
      ['Acquisition accounting', 'Watch', 'Earn-outs ₹635 cr at Dec-25; ₹382 cr written back in CY25 as Softcrylic missed targets; goodwill 56% of equity.', 'Deals have not all worked; more impairment possible.'],
      ['Hedging', 'Watch', 'Losses through other income as the rupee fell (~US$8 m in Q2CY26; ~US$8 m more guided).', 'A drag on CY26E EPS that the EBIT margin hides.'],
      ['Receivables', 'Watch', 'DSO 78 days at Jun-26 (39 billed + 39 unbilled), above the 70-75 guided.', 'Unbilled revenue is half of receivables.'],
      ['Auditor', 'Good', 'BSR & Co. LLP (KPMG network) re-appointed; no qualifications in the CY25 accounts we read.', 'No red flag.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings-quality checks', source: 'AR CY25; Q2CY26 presentation' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `CA Magnum Holdings (Carlyle) owns ${C.promoter.stakePct['Dec-25 to Jun-26 (shareholding pattern)']}% (shareholding pattern, Jun-2026; 453,988,884 shares = 74.50% at Dec-25 per the annual report), down from 95.07% before the IPO and from 74.71% at Mar-25 only through ESOP allotments: we found no block sale by 30-Sep-2026. The whole stake, with the holding company CA Silkie, was pledged from 17-Nov-2025 to secure a ~US$1.26 bn (₹11,123 cr) facility led by HSBC that refinanced the 2021 buyout bond; at ₹${n0(price)} the stake is worth ~₹${n0(453988884 * price / 1e7)} cr, ~2x the loan. Since the IPO, foreign funds have sold (10.6% → 3.2%) and domestic funds bought (9.1% → 16.1%). Free float is only ~26%, and 18.7 m ESOP options (3.1% of shares) were outstanding at Dec-25.` },
  ...base.blocks,
  { callout: '**Our read:** two things weigh on the stock regardless of results: a private-equity owner that must eventually sell ~74% of the company, and a pledge that would force sales in a severe fall (the stake covers the loan ~2x at today\'s price). Each block sale will be priced at a discount. On the plus side, the owner wants a high payout, and the free float will grow, which could bring index inclusions.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Carlyle-controlled board and an unplanned-looking CEO change',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['R Srikrishna ("Keech")', 'CEO & Executive Director (since 2014)', 'Steps down 28-Oct-2026, stays as Senior Advisor; held 2.83 m shares (0.46%) at Dec-25'],
      ['Vivek Jetley', 'CEO-designate from 28-Oct-2026', 'Ex-President, EXL Insurance, Healthcare & Life Sciences; 25+ years in analytics and AI-led operations'],
      ['Vikash Jain', 'CFO', 'Presents results with the CEO'],
      ['Larry (Joseph McLaren) Quinlan', 'Chairman, independent', 'Former Deloitte global CIO'],
      ['Neeraj Bharadwaj, Sandra Horbach, Julius Genachowski, Kapil Modi, Lucia Soares, Shawn Devilla', 'Non-executive, non-independent', 'Carlyle-linked directors: 6 of 11 board seats'],
      ['Milind Sarwate, Sukanya Kripalu, Vivek Sharma', 'Independent directors', 'With the chairman, 4 of 11 (36%)'],
    ], source: 'AR CY25 (report on corporate governance); company announcement (2-Sep-2026)' } },
    { verdicts: [
      ['Board control', 'Owner-dominated', '6 of 11 directors are Carlyle nominees; 4 independents incl. the chairman.', 'Decisions reflect the owner\'s exit timetable.'],
      ['CEO succession', 'Abrupt', 'Announced 2-Sep-2026, five weeks after a guidance cut, effective in eight weeks; no reason given.', 'Transition risk to clients and estimates.'],
      ['Related parties', 'Watch', 'Carlyle Investment Management is a client: ₹342 cr of revenue in CY25 (2.5%), up from ₹162 cr in CY24. A Carlyle affiliate (CA Sebright) pays key employees under a Multiple-of-Invested-Capital plan (₹43 cr in CY25, routed through Hexaware and recovered). IPO costs were recovered from the seller.', 'Disclosed and approved, but management is paid partly on Carlyle\'s exit return, and a related party is a growing client.'],
      ['Pay', 'Reasonable', 'CEO pay 16x the median employee (excluding stock options and pay from subsidiaries).', 'Not out of line; most pay is from US entities.'],
      ['Capital allocation', 'Owner-friendly', '50-70% payouts; acquisitions with earn-outs, one of which (Softcrylic) under-delivered.', 'Good for dividends, less so for M&A discipline.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR CY25; BSE filings to 30-Sep-2026' },
  ],
};

module.exports = { guidance, quality, ownership, governance, ...require('./HEXT.part3b') };
