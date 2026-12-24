// UTI AMC report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, courts, ownership changes or the auditor is in company.json governanceClaims
// with its source wording.
const X = require('./UTIAMC.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, FY25, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'pfrda', 'claims', 'related', 'tata', 'hdfcmf', 'vrs', 'mdChange'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;
const gr = (a, z) => `${a >= z ? '+' : '−'}${Math.abs(Math.round((a / z - 1) * 100))}%`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'An old brand and wide reach, a strong pension franchise, but losing ground in active equity',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and history', '3', 'India\'s first mutual fund (1964); trusted in smaller towns; but the brand did not stop the share loss'],
      ['Distribution reach', '4', `${P.ufc} UTI financial centres, ${P.b30Branches} in B-30 cities, ~${n0(P.mfdApprox)} distributors, ${P.districts} districts; ${P.b30Pct}% of AUM from beyond the top 30 cities`],
      ['Pension franchise (NPS)', '4', `${P.npsShare}% of NPS assets (₹${n0(P.npsAumCr)} cr), +13% a year; low fees, but very sticky money`],
      ['Investment performance', '2', 'Management ties the equity share loss to performance and flows; brokers say re-rating needs fund performance to improve (PL, ICICI Securities titles); we have not scored fund-by-fund performance (gap)'],
      ['Pricing power', '1', 'Expense ratios are capped by SEBI and fall as schemes grow; ~46% of QAAUM is passive at ~8 bps'],
      ['Cost position', '2', `EBITDA margin ${n1(A.ebitdaMargin[b])}% in FY26 against ~66% at Nippon Life India AMC; employee cost ~36% of revenue before the VRS`],
    ], source: 'Q1FY27 deck and call; AR FY26; broker note titles; GAM Research' } },
    { callout: '**Verdict (Competitive position: AMBER).** UTI has reach and a pension business that most rivals lack, and it is not losing money or relevance. But it has lost share in the product that pays (active equity) for several years, and the cost base is the highest among the listed AMCs relative to revenue. A narrow moat, under pressure (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue flat, core profit ${gr(Q1.corePat, Q1.corePatPrev)}, reported profit ${gr(Q1.pat, Q1.patPrev)} on treasury gains`,
  blocks: [
    { p: `Results on 22-Jul-2026 (consolidated): sale of services ₹${n1(Q1.services)} cr (₹${n1(Q1.servicesPrev)} cr a year earlier; QAAUM +9%, MF yield ${Q1.mfYieldBps} bps vs ${Q1.mfYieldPrevBps}), MF fees ₹${Q1.mfFees} cr (₹${Q1.mfFeesPrev} cr), UTI Pension Fund ₹${Q1.pfl} cr (₹${Q1.pflPrev} cr), UTI International ₹${Q1.intl} cr (₹${Q1.intlPrev} cr). Employee cost ₹${n1(Q1.employee)} cr (₹${n1(Q1.employeePrev)} cr), other expenses ₹${n1(Q1.otherExp)} cr: EBITDA ₹${n1(Q1.ebitda)} cr (${gr(Q1.ebitda, Q1.ebitdaPrev)}), margin ${n1(Q1.ebitda / Q1.services * 100)}%. Treasury income ₹${n1(Q1.treasury)} cr (fair-value gains ₹${Q1.fvGain} cr; ₹${n1(Q1.treasuryPrev)} cr a year earlier, −₹${Math.abs(Q1.treasuryPrevQ)} cr in Q4FY26). Net profit ₹${n1(Q1.pat)} cr (${gr(Q1.pat, Q1.patPrev)}), EPS ₹${n2(Q1.eps)}; core profit ₹${Q1.corePat} cr (${gr(Q1.corePat, Q1.corePatPrev)}). Tax ${Q1.taxPct}%: fair-value gains are taxed at capital-gains rates.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Sale of services: flat for five quarters', unit: 'Sale of services, consolidated (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.services), fmt: 'n1' }], labels: 'all', source: 'Quarterly decks p.13; Emkay 24-Jul-2026' },
      { type: 'column', title: 'UTI Pension Fund revenue keeps rising', unit: 'UTI Pension Fund revenue (₹ crore; Q2-Q3FY26 not split)', x: SQ.map(q => q.q), series: [{ name: 'Pension fund', values: SQ.map(q => q.pfl), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks p.13' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality (AMBER): clean fee income, but treasury sits in revenue, two AIFs were consolidated and FY26 has one-offs',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', `Management fees accrue daily on scheme assets; the auditor's key audit matter is fee recognition (${CL('auditor').page})`, 'GREEN'],
      ['Treasury income inside revenue', `UTI reports fair-value gains, interest and dividends on its own investments in "revenue from operations" (FY26 ₹${n0(FY26.fvGain + FY26.intDiv)} cr; FY25 ₹${n0(FY25.fvGain + FY25.intDiv)} cr). We move them to other income so revenue means fees`, 'AMBER'],
      ['Consolidated AIFs and minority interest', `Two of UTI's own AIF schemes were consolidated in FY24-26, putting outside investors' share of their gains into the P&L as minority interest (₹${n1(FY26.nci)} cr FY26, ₹${n1(FY25.nci)} cr FY25). Ended in Q3FY26. We use profit attributable to owners`, 'AMBER'],
      ['One-offs', `${CL('vrs').claim}. We show EBITDA before the exceptional items and EPS after them`, 'GREEN'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26; ₹${n0(A.cfo[b - 1])} cr vs ₹${n0(A.pat[b - 1])} cr in FY25 (the gap is unrealised treasury gains)`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (PDF pp.103, 160, 195, 199); Q4FY26 deck p.13; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on Screener's ~12.85 cr shares and profit attributable to owners: ₹${n2(A.eps[b])} for FY26 (basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted} in the accounts). Before the exceptional items it would be ~₹${n1(X.epsX[2026])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26), inflated by the weak FY26; our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.UTIAMC.pe)}x on its own TTM basis.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `UTI AMC has no promoter: it calls itself a "professionally managed listed Company with no identifiable promoters" (${CL('board').page}). At Mar-2026 T. Rowe Price International held ${SH.mar26.tRowe}%, Punjab National Bank ${SH.mar26.pnb}% and Bank of Baroda, LIC and State Bank of India ${SH.mar26.sbi}% each (AR FY26 PDF p.125). At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public (incl. T. Rowe Price) ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders, from ${n0(SH.mar26cat.holders)} at Mar-2026). ${CL('hdfcmf').claim}. ${CL('related').claim}.` },
  { callout: `**Overhang and option.** The four state-owned sponsors hold ~45% between them and T. Rowe Price ~23%; any of them could sell, and blocks would weigh on the price. The other side: ${CL('tata').claim}. A buyer for the sponsors' stake would mean a change of control; we put no value on it.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A mostly independent board and clean filings; an ownership structure with no one in charge',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26, Q1FY27 deck)', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role]), source: 'AR FY26 (PDF pp.76, 107); Q1FY27 deck p.2. FY26 pay not read (gap)' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings and the press say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulatory orders', 'GREEN', CL('pfrda').claim],
      ['Related parties', 'GREEN', CL('related').claim],
      ['Disputes', 'AMBER', CL('claims').claim],
      ['Management change', 'GREEN', `${CL('mdChange').claim}. ${CL('vrs').claim}`],
      ['Ownership and control', 'AMBER', `${CL('tata').claim}. ${CL('hdfcmf').claim}`],
    ], source: 'AR FY26 (PDF pp.76, 88, 107, 160, 182-183, 195); Q1FY27 deck p.2; Q4FY26 deck p.13; Business Standard (17-Aug-2022); Dealroom (4-Sep-2026)' } },
    { callout: '**Overall: GREEN.** Six of nine directors are independent, the auditor raises no emphasis of matter, the only regulatory penalty the directors\' report discloses is ₹5 lakh on the pension subsidiary (PFRDA, 2022), and related-party dealings are dividends and the company\'s own funds. Two AMBER items: a retired-employees\' pension suit that the company cannot quantify, and an ownership structure with no controlling shareholder, where strategy depends on four state-owned institutions and a foreign holder agreeing. We read the latter as a business risk (slow decisions, no buyback), not a governance failing.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
