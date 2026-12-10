// TATATECH report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./TATATECH.ctx');
const { n0, n1, pc1, rup, A, b, Q1, FY26, C, D, EX, ES, RP, PG, mcap, price, IPO } = X;
const OH = D.ownership;
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: a locked-in anchor relationship and real vehicle-engineering depth; no pricing power and little diversification',
  blocks: [
    { verdicts: [
      ['Anchor relationship', 'Strong', `Tata Motors and JLR bought ₹${n0(RP.fy26.totalCr)} cr in FY26; decades of embedded engineering teams; JLR "Visionary Supplier" award (Jun-2026).`, 'A base that rarely leaves; but its budget is set by two group companies.'],
      ['Vehicle-engineering depth', 'Strong', 'Full-vehicle programs (VinFast, a Japanese OEM), EV powertrains, body and interiors, manufacturing engineering; ES-Tec adds German OEM software teams.', 'Can bid for whole-vehicle work that most Indian ER&D firms cannot.'],
      ['Client diversification', 'Weak', `~${RP.fy26.sharePct}% of revenue from the Tata group; ~${Q1.autoShareOfServicesPct}% of Services is auto; 3 clients above US$50 m.`, 'Growth is cyclical with auto budgets and one group\'s spending.'],
      ['Software and SDV', 'Medium', 'BMW TechWorks JV (2,000+ engineers), embedded growth, ES-Tec; but the mix is still mechanical-heavy.', 'Less exposure than KPIT or Tata Elxsi to the fastest-growing part of auto R&D.'],
      ['Education and resale', 'Medium', 'State-government training programs and the iGETIT platform; reseller ties with Siemens, Dassault and PTC.', 'A niche that diversifies revenue; low, lumpy margins.'],
      ['Margin and pricing', 'Weak', `EBITDA ${FY26.ebitdaPct}% in FY26 (18.1% in FY25); Q1FY27 ${PG.TATATECH.opm}% vs Tata Elxsi ${PG.TATAELXSI.opm}%, LTTS ${PG.LTTS.opm}% (Screener).`, 'No pricing power with the anchor or in a downturn.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Tata Technologies has a franchise inside the Tata group, not a moat in the market. The anchor relationship is close to permanent, which protects the floor, but it caps pricing and ties growth to Tata Motors\' and JLR\'s cycles.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: FY26\'s growth aspiration was abandoned; the Q4FY26 and Q1FY27 promises were kept; the 18% margin exit is now uncertain',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.when, g.said, g.outcome].map(rup)), source: rup(C._guidanceNote) } },
    { bullets: C.callPoints.map(rup) },
    { callout: `**Our read:** management has a mixed record: FY26's double-digit hope became +1.5%, but the specific Q4FY26 promise (>10% QoQ growth at >16% margin) was met. We give credit to growth already contracted (ES-Tec, Tenneco) and only part credit to margins: from Q1's ${Q1.ebitdaPct}% to an 18% run-rate in three quarters would need +1.9 pt through a wage-hike quarter. We model 17.5% in Q4FY27.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: good cash conversion; one-offs, a growing share of non-operating income and related-party revenue need reading with care',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / FY26.patPreExcCr * 100)}% of profit before one-offs; FCF ₹${n0(FY26.fcfCr)} cr`, 'Good'],
      ['Receivables', `DSO incl. unbilled 81 days (Mar-25) → 109-111 (Q2-Q3FY26, JLR stoppage) → ${FY26.dsoDays} (Mar-26) → ${Q1.dsoDays} (Jun-26); unbilled ₹${n0(FY26.unbilledCr)} cr`, 'Watch'],
      ['Exceptional items', `FY26: ₹${n0(-EX.fy26PreTaxCr)} cr pre-tax (${EX.fy26Split}); ₹${n0(-EX.fy26AfterTaxCr)} cr after tax, 14% of profit`, 'One-off; base EPS excludes them'],
      ['Non-operating income', `Other income ₹${n0(FY26.otherIncomeCr)} cr + JV share ₹${n0(FY26.jvShareCr)} cr in FY26 = ${Math.round((FY26.otherIncomeCr + FY26.jvShareCr) / (FY26.patPreExcCr / 0.72) * 100)}% of profit before tax and one-offs; incl. FX ₹${n0(FY26.otherIncomeParts.fx)} cr and BMW deferral income ₹${n0(FY26.otherIncomeParts.deferralIncome)} cr (no cash)`, 'Watch: FX gains will not repeat'],
      ['Company EBIT definition', `Company EBIT includes the JV share and deferral income (Q1FY27 ₹${Q1.ebitCoCr} cr, ${n1(Q1.ebitCoCr / Q1.revenueCr * 100)}%); excluding them ${Q1.ebitExJvPct}% (PL)`, 'Read with care'],
      ['Related parties', `Revenue from the Tata group ₹${n0(RP.fy26.totalCr)} cr (~${RP.fy26.sharePct}%); ICDs with the parent (₹977 cr placed in FY26, ₹183 cr outstanding)`, 'Governance flag'],
      ['Tax', `ETR ~27.5% in FY26 before one-offs; ${Q1.taxPct}% in Q1FY27`, 'Stable'],
      ['Acquisition accounting', `ES-Tec: ₹${n0(ES.goodwillCr)} cr goodwill, ₹${n0(ES.customerRelCr + ES.nonCompeteCr)} cr intangibles amortised (D&A up from ₹31 cr a quarter to ₹47 cr); earn-out ₹${n0(FY26.earnoutCr)} cr`, 'Normal'],
    ].map(r => r.map(rup)), source: 'AR FY26; FY26 and Q1FY27 results and calls; PL Q1FY27 note; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Tata Motors group held ${OH.jun26.promoters}% at Jun-2026: Tata Motors Passenger Vehicles (the parent after the Oct-2025 demerger) 53.35%, the rest with group companies; unpledged. The free float is ~${n1(100 - OH.jun26.promoters)}%, worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price, and unusual: retail and other public holders own ${OH.jun26.public}% (1.24 mn shareholders, up from 1.04 mn after the IPO), a legacy of the ${IPO.subscriptionX}x-subscribed offer, while foreign investors hold ${OH.jun26.fii}% (2.0% at Dec-23) and domestic institutions ${OH.jun26.dii}% (2.5%). TPG Rise Climate, a 6% holder at Mar-25, sold out in two block deals in Apr-Jun 2025.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026 vs Dec-2023 (first pattern after listing)', head: ['Holder', 'Dec-2023', 'Jun-2026'], rows: [['Tata Motors group (promoter)', `${OH.dec23.promoters}%`, `${OH.jun26.promoters}%`], ['Foreign portfolio investors', `${OH.dec23.fii}%`, `${OH.jun26.fii}%`], ['Domestic institutions', `${OH.dec23.dii}%`, `${OH.jun26.dii}%`], ['Public and others (incl. TPG until 2025)', `${OH.dec23.public}%`, `${OH.jun26.public}%`], ['Number of shareholders', `${OH.dec23.shareholdersMn} mn`, `${OH.jun26.shareholdersMn} mn`]], source: 'Screener.in (BSE patterns); AR FY26; Business Standard and Business Today (TPG block deals)' } },
  { callout: '**Our read:** institutions own only ~11%, so the stock is priced largely by retail investors who bought the IPO story. That helps explain why its multiple de-rated far less than the IT sector\'s over the last two years, and is a risk if institutions keep treating it as a Tata-group satellite rather than an ER&D peer.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a small board with an independent chair; the parent is the main client and borrows the company\'s cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP and senior leadership; directors\' report remuneration table); Q1FY27 transcript' } },
    { verdicts: [
      ['Board', 'Good', 'Seven directors: four independent incl. the chairman (Ajoyendra Mukherjee), two Tata Motors nominees, the CEO.', 'Independent majority; the parent sets strategy.'],
      ['Related-party revenue', 'Weak', `~${RP.fy26.sharePct}% of revenue from Tata Motors and JLR; pricing set within the group.`, 'Minority shareholders depend on arm\'s-length pricing they cannot see.'],
      ['Related-party lending', 'Weak', 'ICDs placed with the parent: ₹977 cr in FY26 (₹794 cr returned; ₹183 cr outstanding at 6.0-7.2%); approval for up to ₹600 cr outstanding in FY27 sought at the 26-Jun-2026 AGM.', 'Company cash funds the parent\'s working capital.'],
      ['Audit and accounts', 'Good', 'Exceptional items, the BMW option deferral and ES-Tec purchase accounting are clearly disclosed.', 'No red flags; company EBIT includes the JV share.'],
      ['Management', 'Medium', 'Long-serving CEO; CFO changed in Dec-2025; the 18% margin exit target was not repeated.', 'Credible on contracted growth, less so on margins.'],
      ['Pay', 'Fair', 'CEO pay 191x the median employee, +22.9% in FY26 (incl. ESOPs) while profit fell.', 'Pay rose in a weak year.'],
      ['Shareholder returns', 'Good', '₹11.70 a share for each of FY25 and FY26 (FY26 incl. a ₹3.35 special), 70-75% payout.', 'Most free cash is returned.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (incl. AGM notice related-party approvals); GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./TATATECH.part3b') };
