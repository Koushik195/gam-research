// HDFC AMC report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, courts or the auditor is in company.json governanceClaims with its source wording.
const X = require('./HDFCAMC.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'cyber', 'claims', 'pay', 'parent', 'esop'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A brand-and-distribution moat with sticky retail money, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and trust', '5', `HDFC name, ${P.uniqueInvestorsMn} mn unique investors (${P.penetration}% of the industry's), ${P.individualShare}% of AUM from individuals`],
      ['Distribution reach', '4', `${P.offices} offices (${P.b30Offices} in B-30 cities), ${P.partnersK}k+ distributors, ${P.directShare}% of AUM direct; early on fintech platforms. HDFC Bank brings only ${P.hdfcBankShare}% of AUM`],
      ['Sticky, valuable mix', '4', `${P.eqMix}% equity-oriented QAAUM vs ${P.eqMixIndustry}% industry; SIP AUM ₹${n0(P.sipAumBn)} bn`],
      ['Investment performance', '3', 'Drives flows over cycles; we have not scored fund-by-fund performance (gap)'],
      ['Pricing power', '1', 'Expense ratios are capped by SEBI and keep falling; the 2026 rules were absorbed by cutting distributor pay, not by charging more'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 with ~₹9,400 cr of low-yield investments on the books and no debt`],
    ], source: 'Q1FY27 deck; AR FY26; GAM Research' } },
    { callout: '**Verdict: a real moat in trust and distribution, not in price.** Retail investors rarely switch fund houses, so AUM built over decades keeps earning; but every rupee earns a little less each year, a rival (ICICI Prudential) is at least as strong in equity, and passive funds compete on price where HDFC AMC is small. A wide moat on the stock of AUM, a narrower one on growth (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}%, core operating profit +10%, profit +${Math.round(Q1.patGrowth)}% on treasury gains`,
  blocks: [
    { p: `Results on 15-Jul-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; QAAUM +13%, yield ${Q1.yieldBps} bps), operating profit from the core business ₹${n1(Q1.coreOpProfit)} cr (+10%, standalone), other income ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr a year earlier; ₹11.6 cr in Q4FY26), net profit ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)}. EBITDA margin ${Q1.ebitdaMargin}% (${Q1.ebitdaMarginPrev}% a year earlier) as employee costs rose 31% and other expenses 21%. MOSL called it a 9% profit beat on higher mark-to-market gains.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +14% YoY in Q1', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Core profit (before treasury income) grew 11%', unit: 'Core PAT (₹ crore, MOSL)', x: SQ.map(q => q.q), series: [{ name: 'Core PAT', values: SQ.map(q => q.corePat), fmt: 'num' }], labels: 'all', source: 'MOSL 15-Jul-2026 p.3' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; the treasury line is the noise',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Management fees accrue daily on scheme assets; the auditor\'s key audit matter is this revenue line', 'GREEN'],
      ['Treasury income', `₹${n0(FY26.otherIncome)} cr in FY26, ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of PBT; ₹${n0(FY26.mtmGains)} cr of it fair-value gains, mostly unrealised. Quarterly swings of ₹11.6-262.6 cr. We show core earnings and a core P/E row`, 'AMBER'],
      ['Share-based pay', `${CL('esop').claim}; non-cash, but it dilutes shareholders when options are exercised`, 'AMBER'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26: the gap is unrealised treasury gains`, 'GREEN'],
      ['Screener presentation', 'Screener\'s annual revenue includes treasury income (₹4,616 cr for FY26 vs ₹4,122 cr reported); we restore the reported split', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (PDF pp.74, 178, 216-217, 263); Q1FY27 deck; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on 42.84 cr shares (post-bonus): ₹${n2(A.eps[b])} for FY26. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.HDFCAMC.pe)}x, the same trailing basis rounded.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `HDFC Bank, the promoter, held ${SH.mar26.promoter}% at Mar-2026 (${SH.jun26.promoter}% at Jun-2026 as ESOP allotments add shares). At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders). At Mar-2026 mutual funds held ${SH.mar26.mf}%, insurers and pension funds ${SH.mar26.insurance}% each and individuals ${SH.mar26.individuals}% (AR FY26). We could not find named non-promoter holders above 1% in the documents we read.` },
  { callout: `**Overhang: low.** HDFC Bank\'s share count changed between Apr-2024 and Mar-2026 only through the bonus (AR FY26 PDF p.215); its percentage drifts down only as ESOP shares are allotted. The 2025 drop in Indian institutional holding (${C.shareholding.jun26.dii}% at Jun-2026 against 16.7% in Jun-2025, Screener) was matched by foreign buying; we read nothing more into it.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. An independent-majority board, a clean record with SEBI; watch the cyber incident',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 PDF pp.52-60, 160, 177' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulator', 'GREEN', CL('sebi').claim],
      ['Cyber-security incident (May-2026)', 'AMBER', CL('cyber').claim],
      ['Parent as distributor', 'GREEN', CL('parent').claim],
      ['Disputes', 'GREEN', CL('claims').claim],
      ['Pay', 'GREEN', CL('pay').claim],
    ], source: 'AR FY26 (21-May-2026) PDF pp.52-60, 104, 160, 167, 178, 215, 237; Q1FY27 deck pp.19, 24, 29; GAM Research' } },
    { callout: '**Overall: GREEN.** A majority-independent board, an unqualified audit, no SEBI or exchange penalties in three years and small disputes. The one amber is the May-2026 cyber incident: the company says it had no material financial impact on the assessment to date, but any regulatory follow-up or data-misuse claim would be a risk for a firm whose franchise is trust. HDFC Bank\'s role as distributor is small (5.1% of AUM).' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
