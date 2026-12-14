// BSOFT report, part 3: moat, guidance record, earnings quality, ownership and governance. Forecasts are in part3b.
const X = require('./BSOFT.ctx');
const { n0, n1, rup, C, D, A, b, Q1, FY26, FY25, FY23, EX, qq, price, SH } = X;
const OH = D.ownership;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: narrow. Domain depth and loyal top accounts, but no scale, a shrinking ERP franchise and rising concentration',
  blocks: [
    { p: rup(D.moat.verdict) },
    { exhibit: { type: 'table', title: 'Sources of advantage, scored', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Domain in manufacturing and ERP', 'JD Edwards heritage from KPIT; Oracle, SAP, Infor, Microsoft partner status; ERP 31.7% of revenue', 'Medium, falling: ERP "very challenged" (May-2026), share down from 35.5% in Q2FY25 to 31.7%'],
      ['Sticky top accounts', `Top-20 clients ${qq('Q1FY27').top20Pct}% of revenue; 36 accounts = ~80%; DSO ${Q1.dso} days; receivables credit-insured`, 'Medium: loyal, but exposed to any one of them'],
      ['Scale', `US$${FY26.usdRevM} m revenue vs US$1.5-2 bn for Coforge, Persistent and Mphasis`, 'Weak: smaller bench, smaller sales force, fewer large-deal references'],
      ['AI platforms', 'Cogito, LynX, Sigma; GenAI CoE with Microsoft; AI-led wins in BFSI and life sciences', 'Early: no evidence yet that they win share'],
      ['Group backing', 'CKA Birla group owns 40.4%; stable owner; no group revenue dependence (related-party sales ₹4.2 cr)', 'Neutral: patient owner, little business help'],
    ].map(r => r.map(rup)), source: 'AR FY26; investor updates; calls; GAM Research' } },
    { bullets: D.critiques.map(rup) },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: no revenue guidance for three years; outlooks were cautious and still too optimistic',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'What was said', 'What happened'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.when, rup(g.said), rup(g.outcome)]), source: 'Investor updates and earnings calls (Q4FY24-Q1FY27)' } },
    { callout: '**How we use guidance:** Birlasoft does not give revenue guidance, and its qualitative outlooks since FY24 ("shifts in customer priorities", "FY27 better than FY26") have been right on direction but have not prevented downgrades. Its margin statements (15%-plus) have been more reliable: FY26 and Q1FY27 both beat them. We take the margin aim at face value and haircut the growth talk.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and cash; three kinds of one-off in four years, a tax rate that stepped up, and a large CEO stock award',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Structure', 'Birlasoft Ltd plus wholly-owned subsidiaries in the US, UK, Germany, Canada, Mexico and elsewhere; no minorities (Screener minority share nil)', 'Simple'],
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / FY26.patCr * 100)}% of reported profit (tax paid ₹${n0(FY26.taxPaidCr)} cr incl. the US provision); ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfo[b - 1] / FY25.patCr * 100)}%); Q1FY27 OCF ${Q1.ocfToEbitdaPct}% of EBITDA`, 'Good'],
      ['Receivables', `Billed DSO 54 (FY25) → 62 (Mar-26, delayed billing at two clients) → ${Q1.dso} (Jun-26) after collection; a large part of receivables is credit-insured (AR FY26)`, 'Good'],
      ['One-off items', `FY23: Invacare provision ₹${n0(FY23.invacareProvisionCr)} cr inside EBITDA. FY26: Labour Codes ₹${EX[1].preTaxCr} cr (exceptional) and a one-time US federal tax provision; adjusted EPS ₹${FY26.epsAdj} vs ₹${FY26.epsBasic} reported. Q4FY26 EBITDA also had ~170bp of one-off cost reversals`, 'Recurring "one-offs": we adjust the history, forecasts carry none'],
      ['Other income', `₹${n1(X.OI26.total)} cr in FY26: treasury income ₹${n1(X.treInc26)} cr less FX losses ₹${n1(-X.OI26.fx)} cr on the hedge book as the rupee fell`, 'Watch: FX swings both ways'],
      ['Share-based pay', 'Share-based payments to the CEO & MD of ₹44.8 cr in FY26 (₹43.2 cr in FY25), within KMP pay of ₹68.7 cr (AR related-party note): ~9% of FY26 profit', 'Watch: high for a ₹7,600 cr company'],
      ['Tax', `ETR 25.0% (FY23), 25.8% (FY25), ${FY26.etrPct}% (FY26), ${Q1.etrPct}% (Q1FY27); management guides 29-30% for FY27`, 'Stepped up; we use 29.5%'],
      ['Related parties', 'Sales to group companies ₹4.2 cr; other expenses paid to group entities (mainly CK Birla Corporate Services) ₹15.4 cr (FY26)', 'Immaterial'],
    ].map(r => r.map(rup)), source: 'AR FY26 (notes 24, 45, related-party note, risk report); investor updates; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The CKA Birla group owns ${OH.jun2026.promoters}% (Jun-2026), almost all through National Engineering Industries (${OH.mar2026Detail.nei}%), the group's bearings maker; the holding has been ~40-41% since the 2019 merger. Mutual funds held ${OH.mar2026Detail.mutualFunds}% at Mar-2026 (Kotak Midcap 7.12% the largest). Foreign investors fell from 23.5% (Mar-2024) to ${OH.jun2026.fii}% and retail rose to ~${Math.round(OH.jun2026.public)}% (${n0(OH.jun2026.shareholders)} holders) as the price fell. The free float (~${n1(100 - OH.jun2026.promoters)}%) was worth ~₹${n0(X.mcap * (100 - OH.jun2026.promoters) / 100)} cr at the ${X.ASOF_TXT} close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Mar-2024 vs Jun-2026', head: ['Holder', 'Mar-2024', 'Mar-2026', 'Jun-2026'], rows: [
    ['CKA Birla group (promoter)', '40.92%', '40.39%', `${OH.jun2026.promoters}%`],
    ['Foreign portfolio investors', '23.48%', '13.64%', `${OH.jun2026.fii}%`],
    ['Domestic institutions (mostly mutual funds)', '18.61%', '23.35%', `${OH.jun2026.dii}%`],
    ['Public and others', '16.98%', '22.60%', `${OH.jun2026.public}%`],
  ], source: 'BSE shareholding pattern via Screener.in; AR FY26. Jun-2026 is the latest pattern filed by 30-Sep-2026; promoter holding 40.4-41.2% at every March since 2019 (Screener).' } },
  { callout: '**Our read:** the owner is stable and patient, which is why the cash has built up. Foreign money has left; domestic funds own a fifth. A buyback would be the clearest signal that the group wants the cash used.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a group-chaired board with a majority of independents, clean audits, and a management team rebuilt in 2025-26',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, rup(m.role)]), source: 'AR FY26; investor updates; calls' } },
    { verdicts: [
      ['Board', 'Good', 'Seven directors: Amita Birla (chairman) and CK Birla (non-executive), four independents (Ananth Sankaranarayanan, Satyavati Berera, Nidhi Killawala, Manish Choksi) and the CEO & MD.', 'Independent majority.'],
      ['Audit and accounts', 'Good', 'S R B C & Co LLP; unmodified (clean) opinion for FY26; one-offs disclosed separately.', 'No red flags found.'],
      ['Related parties', 'Good', 'Group revenue ₹4.2 cr; group services ₹15.4 cr; no group dependence.', 'Immaterial.'],
      ['Management changes', 'Medium', 'CFO changed Aug-2025; COO and Americas head replaced in FY26; new heads for data & AI, ERP, alliances and LSS. CEO Angan Guha (ex-Wipro) re-appointed from Dec-2025.', 'A rebuilt team that has yet to deliver growth.'],
      ['Pay', 'Watch', 'CEO share-based payments ₹44.8 cr in FY26 (~9% of profit) while revenue fell 6.5% in CC.', 'Pay is not tied visibly to growth.'],
      ['Capital allocation', 'Weak', 'Cash up from ₹1,223 cr (FY22) to ₹2,879 cr (Jun-2026); one buyback (2022); Board "seized" but no decision by 30-Sep-2026.', 'Idle cash dilutes ROE.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./BSOFT.part3b') };
