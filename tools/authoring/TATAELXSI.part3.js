// TATAELXSI report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./TATAELXSI.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, D, EX, JLR, PG, mcap, shortDate, op } = X;
const OH = D.ownership, SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;
const usdLtts = PG.LTTS.salesFy26 / 88.6 * 10;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: design plus embedded software and the best margins in Indian ER&D; small, concentrated and exposed to AI',
  blocks: [
    { verdicts: [
      ['Design plus software', 'Strong', 'A design studio (product, user-experience and brand design) next to embedded engineering; design-led revenue +25% in FY25 (Q4FY25 call).', 'Wins work that pure coding shops cannot; supports premium pricing in good years.'],
      ['Margins', 'Strong', `Q1FY27 EBITDA ${PG.TATAELXSI.opm}% vs KPIT ${PG.KPITTECH.opm}%, LTTS ${PG.LTTS.opm}%, Cyient ${PG.CYIENT.opm}%, Tata Technologies ${PG.TATATECH.opm}% (Screener); 31% in FY22.`, 'Still the most profitable ER&D firm even after an 8-pt fall.'],
      ['Client franchise', 'Medium', 'Wins consolidation deals at existing clients (>US$100 m in Apr-2025); Mercedes-Benz, Suzuki, Sky, Bayer, Terumo programs.', 'Sticky relationships; but the big wins come from clients cutting vendors, not growing budgets.'],
      ['Diversification', 'Weak', `JLR ${JLR.fy26SharePct}% of revenue; top five ${Q1.top5Pct}%; all three verticals shrank in FY26.`, 'One client or one industry can set the year.'],
      ['Scale', 'Weak', `US${FY26.usdRevM} m of FY26 revenue vs ~US${n1(usdLtts / 1000)} bn for LTTS (₹${n0(PG.LTTS.salesFy26)} cr); ~11,300 employees.`, 'Less able to absorb a large client loss or to fund AI platforms at scale.'],
      ['AI and automation', 'Medium', 'Own platforms (NEURON, DevStudio.ai, AnaTel); no AI price cuts on renewals yet; clients moving R&D budgets to AI.', 'Could be a tool or a threat; ICICI Securities sees high automation risk.'],
      ['Balance sheet', 'Strong', `₹${n0(X.tre26)} cr of cash and deposits at Mar-2026; no borrowings.`, 'No financial risk; room for buybacks it does not use.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls; Screener peer data, 30-Sep-2026; ICICI Securities 15-Jul-2026)' },
    { callout: '**Honest verdict:** Tata Elxsi has a real niche (design-led embedded engineering) that earned the best margins in the sector, but not a moat that protects growth. FY25-26 showed that its revenue moves with a few clients\' budgets; the margin premium over the other ER&D names is now 2-8 pts (Q1FY27).' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: five calls in a row promised a turn that came later or smaller than said',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [shortDate(g.date), g.said, g.outcome].map(rup)), source: 'Earnings-call transcripts (BSE), Apr-2025 to Jul-2026; company presentations' } },
    { bullets: C.callPoints.map(rup) },
    { callout: `**Our read:** management has been honest about the problems (it named the top-client pauses, the cyber attack and the one-offs) but too early on the recovery: Q1FY26 fell when it said it would grow, the double-digit FY27 hope of January became "high single digit" in April, and the margin recovery reversed in Q1FY27. We model FY27E USD growth of +${n1(X.usdGrowth[0])}%, below management's aim, and an EBITDA margin of {{F.ebitdaMargin.0|pct}} (PBT ~${n1(X.F.pbt[0] / X.F.sales[0] * 100)}%), not a 27% PBT exit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and good cash conversion; one-off charge, a fifth of PBT from other income and rising receivables',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Structure', 'No subsidiaries, joint ventures or associates (AR FY26): standalone accounts are the whole company', 'Simple'],
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / FY26.patPreExcCr * 100)}% of profit before the one-off; ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfo[b - 1] / FY25.patCr * 100)}%)`, 'Good'],
      ['Receivables', `Debtor days ${A.debtorDays[b - 1]} (FY25) → ${A.debtorDays[b]} (FY26); due from Tata group companies ₹237 cr → ₹${n0(FY26.tataGroupReceivablesCr)} cr`, 'Watch'],
      ['Exceptional item', `Labour Codes: ₹${EX.labourCodesCr} cr pre-tax in Q3FY26 (₹${EX.afterTaxCr} cr after tax, ${Math.round(EX.afterTaxCr / FY26.patPreExcCr * 100)}% of profit); a one-time catch-up on gratuity and leave`, 'One-off; base EPS excludes it'],
      ['Other income', `₹${n0(op.total)} cr in FY26 = ${Math.round(op.total / FY26.pbtPreExcCr * 100)}% of PBT before the one-off: deposit interest ₹${n0(op.bankInterest)} cr, FX gains ₹${n1(op.fxGain)} cr, export incentives and R&D credits ₹${n1(op.incentives)} cr, tax-refund interest ₹${n1(op.itRefundInterest)} cr`, 'Watch: FX gains and refunds do not repeat'],
      ['Revenue recognition', `Fixed-price share 51.0% (FY25) → ${Q1.fixedPricePct}% (Q1FY27); variable-consideration reductions to revenue ₹52.98 cr in FY26 (₹39.50 cr in FY25)`, 'Watch: more estimate-driven revenue'],
      ['Provisions', 'Q1FY27: provision for a client in US Chapter 11 bankruptcy (in other expenses, part of the ~1.5-pt one-offs)', 'One-off'],
      ['Tax', `Effective rate ${n1((1 - FY26.patPreExcCr / FY26.pbtPreExcCr) * 100)}% in FY26 before the one-off, ${n1((1 - Q1.patCr / Q1.pbtCr) * 100)}% in Q1FY27; we use 25.5%`, 'Stable'],
    ].map(r => r.map(rup)), source: 'AR FY26 (notes 22, 31, 45; revenue note); FY26 and Q1FY27 results and calls; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Tata Sons owns ${X.C.profile.tataSonsPct}% and Tata Investment Corporation ${X.C.profile.tataInvestmentPct}%: ${OH.jun26.promoters}% for the promoter group at Jun-2026, unchanged for years and unpledged. The free float (~${n1(100 - OH.jun26.promoters)}%) was worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price. Foreign investors cut their holding from ${shAt('FIIs', 'Dec 2023')}% (Dec-2023) to ${OH.jun26.fiis}% (Jun-2026); domestic funds rose from ${shAt('DIIs', 'Dec 2023')}% to ${OH.jun26.diis}%. Retail and other public holders own ${OH.jun26.public}% across ~${n1(OH.jun26.shareholders / 1e5)} lakh shareholders, many of whom bought during the 2021-24 re-rating.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026 vs Dec-2023', head: ['Holder', 'Dec-2023', 'Mar-2026', 'Jun-2026'], rows: [['Tata Sons and Tata Investment (promoter)', `${shAt('Promoters', 'Dec 2023')}%`, `${shAt('Promoters', 'Mar 2026')}%`, `${OH.jun26.promoters}%`], ['Foreign portfolio investors', `${shAt('FIIs', 'Dec 2023')}%`, `${shAt('FIIs', 'Mar 2026')}%`, `${OH.jun26.fiis}%`], ['Domestic institutions', `${shAt('DIIs', 'Dec 2023')}%`, `${shAt('DIIs', 'Mar 2026')}%`, `${OH.jun26.diis}%`], ['Public and others', `${shAt('Public', 'Dec 2023')}%`, `${shAt('Public', 'Mar 2026')}%`, `${OH.jun26.public}%`], ['Number of shareholders', n0(shAt('No. of Shareholders', 'Dec 2023')), n0(shAt('No. of Shareholders', 'Mar 2026')), n0(OH.jun26.shareholders)]], source: 'Screener.in (BSE shareholding patterns); AR FY26' } },
  { callout: '**Our read:** foreign investors left as growth stalled, and domestic funds and retail absorbed the selling. With a third of the stock held by individuals who paid far higher prices, rallies may meet selling; but the low foreign holding also means little forced selling is left.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Tata-run board, clean accounts and a generous dividend; the largest client is a group company',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP, remuneration table); Q1FY27 transcript' } },
    { verdicts: [
      ['Board', 'Medium', 'Six directors: three independent; the chairman (N. Ganapathy Subramaniam) and one director (Ankur Verma) are Tata Sons nominees; the MD & CEO.', 'Independent half; Tata Sons sets direction.'],
      ['Related parties', 'Medium', `Tata group companies ${(FY26.tataGroupRevenueCr / FY26.revenueCr * 100).toFixed(1)}% of FY26 revenue; JLR transactions up to ₹${n0(JLR.fy27ApprovalCr)} cr approved for FY27; ₹${FY26.brandFeeEtcCr} cr brand and other fees to Tata Sons.`, 'Arm\'s-length pricing matters; approvals are disclosed and voted.'],
      ['Audit and accounts', 'Good', 'BSR & Co.; no subsidiaries; exceptional item and other income clearly disclosed.', 'No red flags found.'],
      ['Management changes', 'Medium', 'CFO Gaurav Bajaj resigned effective 29-May-2026 (Nalin Rana from 30-May-2026); company secretary changed in Jul-2025.', 'A new CFO in the middle of a recovery promise.'],
      ['Guidance', 'Weak', 'Recovery and margin targets set and missed several times since Apr-2025 (see Guidance record).', 'Discount management targets.'],
      ['Pay', 'Fair', 'MD & CEO pay 98.5x the median employee, +4.84% in FY26 while profit fell.', 'Modest rise in a weak year.'],
      ['Shareholder returns', 'Good', '₹70, ₹75 and ₹75 a share for FY24-26; no buybacks.', 'Most cash returned; idle deposits remain.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (incl. AGM notice); calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./TATAELXSI.part3b') };
