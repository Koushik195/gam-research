// NETWEB report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./NETWEB.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, D, CUS, BAL, QIPD, mcap, price } = X;
const OH = D.ownership;
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: two decades of supercomputer credentials and a "Make in India" edge with government; thin protection in plain GPU servers',
  blocks: [
    { verdicts: [
      ['Government and research franchise', 'Strong', 'KABRU, PARAM Yuva-II, AIRAWAT, PARAM Ambar (ISRO), CERT-In; ~50% of revenue from government, research and defence.', 'Credentials and local-content rules that global OEMs cannot easily match.'],
      ['Design and software', 'Medium', 'In-house board and system design, Skylus cloud software, KUBYTS containers; R&D team ~125, 17 patents and designs; R&D fully expensed.', 'Real for HPC and private cloud; less so for standard NVIDIA reference designs.'],
      ['Scale vs global OEMs', 'Weak', 'FY26 revenue ₹2,184 cr; Dell, HPE, Lenovo and Supermicro buy GPUs in far larger volumes.', 'Netweb wins on locality and service, not on purchasing power.'],
      ['Customer diversification', 'Weak', `Top-5 customers ${CUS.top5Pct.Q1FY27}% of Q1FY27 revenue; one IndiaAI order drives FY27.`, 'Revenue can fall sharply when a programme ends.'],
      ['Supplier power', 'Weak', 'NVIDIA controls GPU supply and much of the value; memory prices rose sharply in 2026.', 'Margins are set by what Netweb can add around the GPU.'],
      ['Margin record', 'Medium', 'EBITDA 13-16% every year since FY22 despite the AI mix.', 'Disciplined pricing so far; guided 13-14%.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR FY26, presentations and calls; Screener)' },
    { callout: '**Honest verdict:** Netweb has a defensible niche, the Indian-built supercomputer and private cloud for buyers who must or prefer to buy local, and it has used it to get into AI early. In GPU servers its product is largely NVIDIA\'s; what protects it there is policy and relationships, not technology.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: growth guidance beaten three years running; the strategic orders slipped; mixed messages on what the guidance covers and on the QIP',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.when, g.said, g.outcome].map(rup)), source: rup(C._guidanceNote) } },
    { bullets: C.callPoints.map(rup) },
    { callout: '**Our read:** on growth, management under-promises: 30-35% and 35-40% guidance has been beaten every year. On timing it over-promises: the IndiaAI order was meant to be largely done by H1FY27 and was not. Communication is loose: on one call the CFO and IR described the same growth guidance differently, and IR called the QIP "just an enabling resolution" three weeks before it opened. We use the guidance as a floor for the organic business and do not take the pipeline-conversion figure at face value.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and no one-offs; cash conversion is weak and depends on customer advances',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) after −₹13 cr in FY25; FY26 was helped by ₹413 cr of customer advances`, 'Weak'],
      ['Working capital', `Inventory 170 days at Mar-26 (91 in FY25); cash cycle ${BAL.jun26.ccc} days at Jun-26; net debt ₹${n0(BAL.jun26.netDebtCr)} cr at Jun-26 vs net cash ₹${n0(-BAL.mar26.netDebtCr)} cr at Mar-26`, 'Watch'],
      ['Exceptional items', 'Under ₹1 cr in every year (Screener); none to adjust', 'Clean'],
      ['Other income', `₹${n1(FY26.otherIncomeCr)} cr in FY26: deposit interest ₹${n1(FY26.otherIncomeParts.depositInterest)} cr and ₹${n1(FY26.otherIncomeParts.derivativeGain)} cr of forward-contract gains that offset FX losses on payables inside expenses (the company adds ₹5.2 cr of hedging gains back to "adjusted EBITDA")`, 'Read with care'],
      ['Accounting change', 'Inventory valuation moved from FIFO to moving weighted average from 1-Apr-2025; prior periods restated, described as not material', 'Normal'],
      ['Revenue recognition', 'Products at a point in time (delivery/acceptance); services (₹51 cr) over time', 'Normal'],
      ['Related parties', 'Remuneration of the four promoter directors (₹5.0 cr in FY26) and a relative employed from Feb-2026; no material related-party trade', 'Clean'],
      ['Tax', `Effective rate 25.6% in FY26 (25.17% statutory), ${n1(Q1.pbtCr ? (1 - Q1.patCr / Q1.pbtCr) * 100 : 25)}% in Q1FY27`, 'Normal'],
      ['Audit', 'Unmodified opinion (S S Kothari Mehta & Co.); CRISIL upgraded the long-term rating to A+/Stable in FY26', 'Clean'],
    ].map(r => r.map(rup)), source: 'AR FY26 (notes 27, 28, 32, 38, 53); Q1FY27 presentation; Screener; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The four Lodha brothers and their families held ${OH.jun26.promoters}% at Jun-2026, unpledged as far as the last declaration we found shows (nil at Mar-2025; Jun-2026 not confirmed). They have sold twice since listing: ~3.6% in Aug-2024 at ~₹2,232 and 3.65% in Feb-2026 at a floor of ~₹3,027. The free float is ~${n1(100 - OH.jun26.promoters)}%, worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price, and mostly retail: individuals and others held ${OH.jun26.public}% against ${n1(OH.jun26.fii + OH.jun26.dii)}% for institutions, and the number of shareholders went from ~74,000 (Dec-2023) to ~${n0(OH.jun26.shareholders / 1000)},000. The August QIP placed ~4.2% of the enlarged equity with ICICI Prudential, Nomura, Goldman Sachs, Edelweiss, Invesco and others; the promoter stake falls to ~64% after it.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026 vs Dec-2023', head: ['Holder', 'Dec-2023', 'Jun-2026'], rows: [['Promoters (Lodha family)', `${OH.dec23.promoters}%`, `${OH.jun26.promoters}%`], ['Foreign portfolio investors', `${OH.dec23.fii}%`, `${OH.jun26.fii}%`], ['Domestic institutions', `${OH.dec23.dii}%`, `${OH.jun26.dii}%`], ['Public and others', `${OH.dec23.public}%`, `${OH.jun26.public}%`], ['Number of shareholders', n0(OH.dec23.shareholders), n0(OH.jun26.shareholders)]], source: 'BSE shareholding patterns via Screener.in; promoter sale disclosures (Aug-2024, Feb-2026); QIP allotment (Aug-2026)' } },
  { callout: '**Our read:** founders who still own two-thirds are aligned with minorities on the big picture, but they have been steady sellers into strength, and the register has shifted towards retail investors who bought the AI story. A stock owned this way can overshoot both ways.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-family company with a half-independent board; clean accounts; communication is the weak spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP, remuneration table)' } },
    { verdicts: [
      ['Board', 'Fair', 'Eight directors: the four promoter brothers (chairman-MD and three whole-time directors) and four independents, incl. a former public-sector bank chief (Mrutyunjay Mahapatra).', 'Meets the rules; the family runs the company.'],
      ['Related parties', 'Good', 'No material related-party trade; promoter pay ₹1.2-1.4 cr each.', 'Little leakage.'],
      ['Promoter support', 'Mixed', 'Promoters\' fixed deposits and personal guarantees secure part of the bank lines; promoters also sold ~7% in two blocks.', 'Committed, but cashing out steadily.'],
      ['Disclosure', 'Weak', 'Strategic-order customers not named; guidance described differently by CFO and IR; QIP called an "enabling resolution" weeks before launch.', 'Investors learn late.'],
      ['Use of IPO money', 'Good', 'IPO proceeds fully used by Jun-2025 as stated, with a small re-allocation from capex to general purposes.', 'Did what it said.'],
      ['Pay', 'Fair', `CMD 36.9x the median employee (+15%); CFO +53% in FY26 as profit rose ${Math.round((FY26.patCr / FY25.patCr - 1) * 100)}%.`, 'Reasonable for the growth delivered.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./NETWEB.part3b') };
