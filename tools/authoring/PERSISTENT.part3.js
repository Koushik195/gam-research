// Persistent report, part 3: moat, Q1FY27 & guidance, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./PERSISTENT.ctx2');
const { C, D, A, n0, n1, pc, rup, Q1, FY26, SQ, b, shortDate, P, shortName } = X;
const q = k => SQ.find(x => x.q === k);
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real engineering depth and client trust; scale and pricing power it does not have',
  blocks: [
    { verdicts: [
      ['Engineering depth with software companies', 'Strong', '35 years building products for ISVs and tech firms; the top client (9.3% of revenue) just signed a US$650 m+ deal.', 'Wins the hardest work in its niche; replicable by Coforge, LTTS, EPAM and the large caps\' engineering arms.'],
      ['Client relationships', 'Good', '214 clients over US$1 m; top-10 share 43%; 25 quarters of sequential growth.', 'Farming works; concentration is rising.'],
      ['Scale', 'Weak', `US$1.7 bn revenue vs TCS ~US$30 bn and Infosys ~US$20 bn; market value ₹${n0(X.mcap)} cr.`, 'Large deals strain delivery (utilisation fell in Q1FY27); Nagarro is partly a scale purchase.'],
      ['IP and partnerships', 'Medium', 'IBM relationship and owned assets, SASVA and other platforms, 139 patent filings; alliances with hyperscalers and data platforms.', 'Helps win deals; IP revenue is small and not disclosed.'],
      ['Cost and talent', 'Average', `85% offshore; attrition ${q('Q1FY27').attritionPct}%; same talent pool as everyone else.`, 'No structural cost edge.'],
      ['Margin', 'Mid-pack', `FY26 EBITDA ${P.PERSISTENT.ebitdaMargin}% (Screener) vs TCS ${P.TCS.ebitdaMargin}%, Infosys ${P.INFY.ebitdaMargin}%, HCLTech ${P.HCLTECH.ebitdaMargin}%, Coforge ${P.COFORGE.ebitdaMargin}%, LTM ${P.LTM.ebitdaMargin}%.`, 'Growth, not margin, is the franchise.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (Persistent filings and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Persistent\'s edge is execution and focus: a founder-led culture of engineering, a CEO who has made it a large-deal winner, and a client base (software companies, then banks and healthcare) that values engineering over cost. That has produced the best growth in the sector. It is not a moat in the sense of something competitors cannot copy, and it is most exposed exactly where AI moves fastest. A premium is deserved; a permanent one is not guaranteed.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: growth and bookings strong, margin dipped, cash conversion weak; no formal guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (₹ crore)', '3,334', '4,056', n0(Q1.revRsM / 10), '+29.1%'],
      ['Revenue (US$ m)', '389.7', '436.0', String(Q1.usdRevM), `+${Q1.usdYoY}%`],
      ['Constant-currency growth, QoQ / YoY', '+3.3% / +18.6%', '+3.4% / +16.2%', `+${Q1.ccQoQ}% / +${Q1.ccYoY}%`, ''],
      ['EBIT margin (company)', '15.5%', '16.3%', `${Q1.ebitPct.toFixed(1)}%`, '+50bp'],
      ['FX gain / (loss) (₹ crore)', '+18.9', '+1.2', String(n1(Q1.fxRsM / 10)), ''],
      ['Net profit (₹ crore)', '425', '529', n0(Q1.patRsM / 10), '+13.7%'],
      ['TCV booked (US$ m)', '520.8', '600.8', '1,146.2', '+120%'],
      { hl: true, cells: ['**Headcount / attrition (TTM)**', '**25,340 / 13.9%**', '**27,502 / 13.0%**', `**${n0(q('Q1FY27').headcount)} / ${q('Q1FY27').attritionPct}%**`, ''] },
    ], source: 'Q1FY27 and Q4FY26 fact sheets; Q1FY27 call (3-Aug-2026)' } },
    { bullets: [
      'EBIT 16.0% (−30 bp QoQ): utilisation −60 bp (hiring ahead of the large deal), AI tools and purchase costs net −20 bp, currency +30 bp, lower doubtful-debt provisions +20 bp.',
      'FX loss ₹105 cr: receivables revalued as the rupee firmed at June-end and hedge mark-to-market; net profit −8.7% QoQ as a result.',
      'Wage hike from 1-Jul-2026: 180-200 bp gross hit in Q2, part offset in the quarter; the 16-17% EBIT band is an "aspiration", growth comes first.',
      'Operating cash flow 24% of profit (83% adjusting for US$23 m of delayed collections and US$10 m of tax refunds); ~100% expected on a trailing basis in FY27.',
      'Large deal: 75-80% of run-rate in Q2, full by Q3FY27, "accretive revenue and margin". HLS expected to recover; Hi-Tech momentum to continue.',
      'Nagarro: offer document published in Aug-2026; regulatory approvals progressing; closing expected Q4CY26/Q1CY27.',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: [
      [shortDate('2026-04-21'), 'Revenue', 'US$2 bn "run rate" in FY27, "plus minus a quarter at worst"', 'Q1FY27 run-rate US$1.81 bn; we model ~US$2.03 bn by Q4FY27'],
      [shortDate('2026-04-21'), 'Margin', 'EBIT aspiration 16-17%, "not a guidance"; growth and investment first', 'FY26 15.6% (16.2% before one-off); Q1FY27 16.0%'],
      [shortDate('2026-04-21'), 'Units', 'FY27 order: HLS and BFSI first, then Hi-Tech ("no guidance")', 'Q1FY27: Hi-Tech +7.7% QoQ, BFSI +2.3%, HLS −0.2%'],
      [shortDate('2026-06-28'), 'Financing', '"We don\'t intend doing any QIP" for Nagarro', 'Sep-2026: EGM called to approve an equity raise of up to US$450 m'],
      [shortDate('2026-06-28'), 'Nagarro', 'Cash EPS and reported EPS (ex transaction costs) accretive in year 1', 'Not yet testable; our sensitivity: +1% to +12% on FY28E'],
      [shortDate('2026-08-03'), 'Cash', 'OCF/PAT back to ~100% (TTM) in FY27', 'Q1FY27 24%; TTM 76%'],
    ].map(r => r.map(rup)), source: 'Q4FY26 call (Apr-2026), Nagarro deal call (28-Jun-2026), Q1FY27 call (3-Aug-2026), Sep-2026 investor presentation' } },
    { callout: '**Why it matters:** Persistent does not guide, and its two stated aims (US$2 bn run-rate in FY27, 16-17% EBIT) are close to what the street already models. The surprise risk sits elsewhere: Nagarro\'s financing (the June "no QIP" became a US$450 m equity authority within three months) and cash conversion.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: real profits, but earn-out reversals, weak Q1 cash and rising receivables need watching',
  blocks: [
    { bullets: [
      `**Cash mostly backs profit.** Operating cash flow was ${Math.round(A.cfoToPat[b])}% of profit in FY26 and ${Math.round(A.cfoToPat[b - 1])}% in FY25 (Screener), ${Math.round(A.cumulative.cfo / A.cumulative.pat * 100)}% over FY15-26; but only ${Q1.ocfToPat}% in Q1FY27 and 76% on a trailing basis.`,
      '**Earn-out reversals flatter profit.** Persistent wrote back ₹146 cr of acquisition earn-outs in FY25 (a credit in other expenses, ~8% of FY25 profit before tax) and ₹14 cr in FY26 (other income), and Q1FY27 other income again included earn-out reversal credits. They are real accounting gains but say the acquisitions under-delivered; we exclude them after Q1.',
      '**Currency runs through three lines.** Hedge settlements are recycled into revenue (the effective ₹/US$ rate), revaluation gains sit in other income and losses in expenses on Screener. The cash-flow hedge reserve was −₹168 cr after tax at Mar-26.',
      '**Share-based pay is expensed.** ₹158 cr in FY26 (1.1% of revenue), ₹310 cr in FY25; the ESOP trust buys shares in the market (₹205 cr in FY26), a cash cost that sits in equity, not the P&L.',
      '**Receivables are lengthening.** Debtor days 62 (FY24) to 83 (FY26); Q1FY27 DSO 61 billed + 25 unbilled.',
      '**Disclosure is good on operations, thin on IP.** Units, geographies, client buckets, TCV/ACV, headcount every quarter; licence and IP revenue and the top client\'s name are not disclosed.',
    ] },
    { callout: '**Accounting flag: AMBER.** B S R & Co. (KPMG) audits the accounts and there is nothing alarming. The amber is for income quality around acquisitions (earn-out reversals), Q1FY27 cash conversion and receivables, and for what comes next: Nagarro brings purchase-price accounting, intangible amortisation and goodwill that will make reported and "cash" EPS diverge.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (Dr Anand Deshpande, family and related entities) owned ${OH.jun26.promoters}% at Jun-2026, unpledged, slowly diluted from 31.0% (Mar-24). Domestic institutions held ${OH.jun26.dii}% and foreign investors ${OH.jun26.fii}% (from ~25% in Mar-24); retail shareholders rose to ${n0(OH.jun26.shareholders)} from ${n0(OH.jun26.shareholdersJun25)} a year earlier. The ESOP trust holds treasury shares (₹215 cr at cost at Mar-26). The equity raise of up to US$450 m that shareholders are being asked to approve at an EGM in October 2026 would dilute holders by up to ~5% at the 30-Sep price.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026', head: ['Holder', 'Stake'], rows: [['Promoter group', `${OH.jun26.promoters}%`], ['Domestic institutions', `${OH.jun26.dii}%`], ['Foreign portfolio investors', `${OH.jun26.fii}%`], ['Public and others', `${n1(OH.jun26.public + OH.jun26.others)}%`]], source: 'BSE shareholding pattern (Jun-2026), Screener.in' } },
  { callout: '**Our read:** a founder with ~30% and a CEO with a strong record give alignment; institutions own half the stock, so the shares move with sector flows. Foreign holders have been sellers through 2025-26, domestic funds buyers.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-chaired, professionally run; the Nagarro financing U-turn is the blemish',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26; Q1FY27 call; company announcements' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'B S R & Co. LLP; Ind AS hedge accounting and earn-out remeasurements clearly disclosed.', 'No red flags; watch acquisition accounting after Nagarro.'],
      ['Promoter', 'Aligned', `Founder group ~${OH.jun26.promoters}%, no pledges; Dr Deshpande is Chairman and MD.`, 'Long-term owner; succession at the top is a future question.'],
      ['Management', 'Strong record', 'Sandeep Kalra (CEO since 2020) led the move to large deals; CFO Vinit Teredesai.', 'Execution has been excellent; Nagarro is its biggest test.'],
      ['Capital allocation', 'Changing', 'Five years of tuck-ins and ~35-40% payout; then a EUR1.27 bn offer at a ~140% premium.', 'From careful to bold: shareholders carry integration and leverage risk.'],
      ['Communication', 'Good, one lapse', 'Rich quarterly disclosure; but "no QIP" in June, US$450 m equity authority sought by September.', 'Credibility on financing needs rebuilding.'],
      ['Employee stock plans', 'Moderate', '₹158 cr share-based pay in FY26; trust buys shares in the market.', 'Little dilution; real cash cost.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'GAM research compilation (AR FY26, shareholding patterns, filings, calls)' },
  ],
};
module.exports = { moat, guidance, quality, ownership, governance, ...require('./PERSISTENT.part3b') };
