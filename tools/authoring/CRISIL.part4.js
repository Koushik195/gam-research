// CRISIL report, part 4: moat scorecard, Q2CY26 and guidance, earnings quality, ownership, governance.
// Every claim about the board, auditor, pay or related parties is in company.json governanceClaims with its source.
const X = require('./CRISIL.ctx');
const { C, A, b, n0, n1, n2, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'kmpPay', 'auditor', 'esop', 'related'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding, Q = C.h1cy26, OI = C.otherIncomeCy25, c25 = C.cy25;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A wide moat in Indian ratings; a narrower one in global research, where GenAI and banks\' own centres compete',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Licence and trust (ratings)', '5', 'SEBI-registered; investors and regulators lean on the top-tier names for large issues; nearly four decades of default and transition data'],
      ['Scale and share', '4', `${P.freshRatingsFy26.crisil} of ${P.freshRatingsFy26.industry} fresh ratings in FY26 (SEBI annual report, via Business Today); Ratings segment larger than ICRA and CARE combined`],
      ['Parent', '4', 'S&P\'s methods, brand and a captive stream of analytical work (₹382 cr in CY25); the parent also decides that work\'s price'],
      ['Data network (Coalition Greenwich)', '4', 'Banks contribute data to get the benchmark back; the pool is hard to copy. Clients are a few hundred large banks'],
      ['Pricing power in RAS', '2', 'Integral IQ competes on cost and skill with KPOs and the banks\' own India centres; no disclosed price data'],
      ['Exposure to GenAI', '2', 'Research, data extraction and model work are among the tasks GenAI automates first; Crisil is building AI tools, revenue impact undisclosed'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in CY25 with ~45% of net worth in cash and no debt`],
    ], source: 'AR 2025; 20-Apr-2026 call; SEBI Annual Report 2025-26 (via Business Today, 6-Aug-2026); GAM Research' } },
    { callout: '**Verdict: two moats of different width.** In Indian ratings the issuer pays, the investor chooses, and the investor wants the most trusted name: that keeps share and pricing stable. In global research and analytics, Crisil sells skilled people at lower cost, which is a real advantage until a cheaper option (a bank\'s own centre, or software) arrives. The market is pricing the second risk now (our view).' },
  ],
};

const guidance = {
  id: 'q2', nav: 'Q2CY26 and guidance', kicker: 'Latest quarter', title: `Q2CY26: revenue +${Math.round(Q.q2.revenueGrowth)}%, profit +${Math.round(Q.q2.patGrowth)}%; H1 profit +${Math.round(Q.h1.patGrowth)}%`,
  blocks: [
    { p: `Results published 21-Jul-2026 (consolidated): Q2CY26 (Apr-Jun) revenue ₹${n1(Q.q2.revenue)} cr (+${Q.q2.revenueGrowth}%), profit before tax ₹${n0(Q.q2.pbt)} cr (+${Q.q2.pbtGrowth}%), net profit ₹${n1(Q.q2.pat)} cr (+${Q.q2.patGrowth}%), EPS ₹29.60 (₹23.46). Ratings revenue +21.4% (margin 44.3% vs 41.0%); RAS +30.1% (margin 20.4% vs 20.0%). A foreign-exchange loss of ₹${Math.abs(Q.q2.fx)} cr (₹${Math.abs(Q.q2.fxPrev)} cr a year earlier) and a lower tax rate (22.7%). Interim dividend ₹${Q.q2.dps} (₹${Q.q2.dpsPrev}). H1 CY26: revenue ₹${n0(Q.h1.revenue)} cr (+${Q.h1.revenueGrowth}%), net profit ₹${n0(Q.h1.pat)} cr (+${Q.h1.patGrowth}%). Q1 had a ₹${Q.q1.fx} cr FX gain and ~US$${Q.q1.acceleratedRenewalsUsdMn} mn of early renewals.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +28-30% in H1 CY26', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Company decks; Screener.in' },
      { type: 'column', title: 'Quarterly EPS', unit: '₹ per share', x: SQ.map(q => q.q), series: [{ name: 'EPS', values: [21.86, 23.46, 26.41, 33.02, 31.9, 29.6], fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed and simple; the watch items are ₹780 cr of tax disputes and the S&P pricing',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs profit ₹${n0(A.pat[b])} cr in CY25 (${Math.round(A.cfo[b] / A.pat[b] * 100)}%); 112-119% in CY23-24`, 'GREEN'],
      ['Receivables', `₹${n0(c25.receivables)} cr gross at Dec-25 (${c25.receivablesPctRev}% of revenue, ~69 days); seasonal peak at Jun-26 (₹992 cr) as annual renewals are billed`, 'GREEN'],
      ['Other income', `₹${n1(OI.total)} cr in CY25 (${Math.round(OI.total / c25.pbt * 100)}% of PBT): mutual-fund gains ₹${n1(OI.gainOnMutualFunds)} cr, interest ₹${n1(OI.interestBankDeposits + OI.interestAmortisedCost)} cr, FX ₹${n1(OI.fxGain)} cr. Screener calls the fund gains "exceptional"; they recur every year, so we keep them in EPS`, 'GREEN'],
      ['Acquisitions', 'Goodwill ₹681 cr and acquired intangibles amortised (₹42 cr in CY25); PriceMetrix accounting still provisional; no impairment booked', 'GREEN'],
      ['Contingent taxes', 'Disputed income-tax demands ₹780 cr (₹650 cr a year earlier), 26% of net worth, not provided; management expects to win', 'AMBER'],
      ['Related-party revenue', CL('related').claim, 'AMBER'],
      ['Share-based pay', CL('esop').claim, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR 2025 (notes 5, 31, 38, 40, 45.3; cash-flow statement); Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** Basic EPS on 7.31 cr shares (no options outstanding): CY25 ₹${n2(A.eps[b])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (Q3CY25 to Q2CY26). Our tables quote ${n1(X.peNow)}x on CY27E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `S&P Global has controlled Crisil since 2005 and holds ${SH.jun26.promoter}% through three entities (S&P India LLC 42.68%, S&P Global Asian Holdings 15.76%, Standard & Poor's International 8.20%); nothing is pledged. At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders, up from ${n0(SH.dec25.holders)} at Dec-2025 and 46,428 at Dec-2023: small investors have been buying the fall). Rekha Jhunjhunwala held 5.19% at Dec-2025, the largest holder after S&P. Named holders at Jun-2026 were not collected (gap).` },
  { callout: '**Free float is small (~33%) and S&P is not a seller.** That limits liquidity and index weight. A delisting or a cut in S&P\'s stake would each need a deliberate decision by the parent; nothing in the filings to 30-Sep-2026 points either way.' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN, with an AMBER on control. A half-independent board, a clean audit and no royalty to the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Board chair and key managers', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role + (m.payRatio ? `; pay ${m.payRatio}x the median employee` : '')]), source: 'AR 2025 (Directors\' Report, Annexure IV, note 40); company website' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Pay', 'GREEN', CL('kmpPay').claim],
      ['Related parties', 'AMBER', CL('related').claim],
      ['Control', 'AMBER', 'S&P holds 66.64% and the chair; strategy, acquisitions and the S&P work price are the parent\'s decisions. In minorities\' favour: no royalty, a ~58% payout, S&P nominees waive fees'],
    ], source: 'AR 2025; GAM Research' } },
    { callout: '**Overall: GREEN.** Four of eight directors are independent (including a former SBI chairman from Sep-2025), the audit is clean, pay is moderate for the size, and there is no royalty. The amber is structural: two-thirds owned by a parent that is also the largest customer. We did not review SEBI orders on Crisil Ratings for this report (gap).' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
