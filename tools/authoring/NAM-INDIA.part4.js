// Nippon Life India AMC report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, courts, pay or the auditor is in company.json governanceClaims with its source wording.
const X = require('./NAM-INDIA.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'scn', 'press', 'ter', 'pay', 'related', 'esop', 'claims'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A breadth-and-ETF moat with India\'s largest investor base, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Investor base and brand', '4', `${P.uniqueInvestorsMn} mn unique investors (${P.investorShare}% of the industry's), ${P.foliosMn} mn folios; the Nippon Life (Japan) parent; the Reliance name dropped in 2019-20`],
      ['Distribution reach', '4', `${P.branches} branches, ${n1(P.distributorsK)}k distributors (none above ${P.maxDistributorPct}% of assets), ${P.b30Pct}% of AUM from B-30 cities (${P.b30Share}% share there), ${P.digitalPct}% of new purchases digital`],
      ['ETF scale and liquidity', '5', `${P.etfShare}% of industry ETF AUM and 45%+ of ETF folios and volumes; the deepest liquidity in index, gold and silver ETFs (call)`],
      ['Investment performance', '3', 'Drives the equity share gains since 2023; we have not scored fund-by-fund performance (gap)'],
      ['Pricing power', '1', 'Expense ratios are capped by SEBI and fall as schemes grow; the 2026 rules were passed to distributors, not charged to investors'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 with ~₹4,050 cr of investments on the books and a 90% payout`],
    ], source: 'Q1FY27 deck; Q1FY27 call; AR FY26; GAM Research' } },
    { callout: '**Verdict: a real moat in reach and passive scale, not in price.** Nippon is the default ETF provider in India and reaches more investors than any rival; that franchise keeps gaining share. But its mix earns less per rupee than HDFC AMC\'s or ICICI Prudential\'s, passive products compete on price, and gold and silver flows are cyclical. A wide moat on reach, a narrower one on fee level (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}%, core operating profit +${Math.round((Q1.coreOpProfit / Q1.coreOpProfitPrev - 1) * 100)}%, profit +${Math.round(Q1.patGrowth)}%`,
  blocks: [
    { p: `Results on 22-Jul-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; QAAUM +23%, yield ${Q1.yieldBps} bps vs ${Q1.yieldPrev}), core operating profit ₹${n1(Q1.coreOpProfit)} cr (+${Math.round((Q1.coreOpProfit / Q1.coreOpProfitPrev - 1) * 100)}%, after depreciation and lease interest), other income ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr a year earlier; −₹${Math.abs(Q1.otherIncomePrevQ)} cr in Q4FY26), net profit ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)}. EBITDA margin ${Q1.ebitdaMargin}% (${Q1.ebitdaMarginPrev}% a year earlier): opex rose ${Math.round((Q1.opex / Q1.opexPrev - 1) * 100)}%, slower than revenue. MOSL raised its FY27-28 estimates 4-7% after the quarter.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: `Quarterly revenue: +${Math.round(Q1.revenueGrowth)}% YoY in Q1`, unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.35; MOSL 22-Jul-2026' },
      { type: 'column', title: 'Core profit (before treasury income) +31%', unit: 'Core PAT (₹ crore, MOSL)', x: SQ.map(q => q.q), series: [{ name: 'Core PAT', values: SQ.map(q => q.corePat), fmt: 'num' }], labels: 'all', source: 'MOSL 22-Jul-2026 p.3' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; the treasury line is the noise, and one SEBI matter is unprovided',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Management fees accrue daily on scheme assets; PMS and advisory fees ₹28.7 cr of ₹2,709 cr in FY26', 'GREEN'],
      ['Treasury income', `₹${n0(FY26.otherIncome)} cr in FY26, ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of PBT; ₹${n0(FY26.mtmGains)} cr of it fair-value gains, mostly unrealised. Quarterly swings from −₹33.5 cr to ₹170.2 cr. We show core earnings and a core P/E row`, 'AMBER'],
      ['Share-based pay', `${CL('esop').claim}; non-cash, but it dilutes shareholders when options are exercised`, 'AMBER'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26: the gap is unrealised treasury gains`, 'GREEN'],
      ['Screener presentation', 'Screener\'s annual revenue includes treasury income (₹2,924 cr for FY26 vs ₹2,709 cr reported); we restore the reported split', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'AMBER'],
    ], source: 'AR FY26 (PDF pp.229, 280, 290, 310-311); Q1FY27 deck; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on Screener's ~63.8 cr shares: ₹${n2(A.eps[b])} for FY26 (basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted} in the accounts). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR['NAM-INDIA'].pe)}x, the same trailing basis rounded.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Nippon Life Insurance Company (Japan), the sole promoter, held ${SH.mar26.promoter}% at Mar-2026 and ${SH.jun26.promoter}% at Jun-2026 (the percentage drifts down as ESOP shares are allotted). At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders, from ${n0(SH.mar26.holders)} at Mar-2026). ${CL('related').claim}.` },
  { callout: '**Overhang: low, with one rule to watch.** SEBI\'s listing rules require 25% public shareholding; at 71.8% the promoter is within the limit. Its holding fell from 85.75% (Mar-2019) to 75.92% at Mar-2020, when the Reliance name was dropped (that Reliance sold out is our reading of the shareholding and the name change), and has drifted down with ESOP allotments since; we found no disclosure of promoter sales after that, and read nothing more into the drift.' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A strong board and parent, but a pending SEBI matter and very high CEO pay',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26, Q1FY27 deck)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 PDF pp.96, 140, 163; Q1FY27 deck p.46' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings and the press say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'AMBER', CL('auditor').claim],
      ['SEBI show cause notice (Aug-2024)', 'AMBER', CL('scn').claim],
      ['Press-reported settlement (Apr-2026)', 'AMBER', CL('press').claim],
      ['Other regulatory orders', 'GREEN', CL('ter').claim],
      ['CEO pay', 'AMBER', CL('pay').claim],
      ['Related parties', 'GREEN', CL('related').claim],
      ['Disputes', 'GREEN', CL('claims').claim],
    ], source: 'AR FY26 (accounts approved 27-Apr-2026) PDF pp.96, 105, 140, 145, 163, 229, 274-280, 329-332; Q1FY27 deck p.46; Whalesbook (24-Apr-2026, reporting Reuters)' } },
    { callout: '**Overall: AMBER.** A half-independent board led by a former SEBI chairman, a Japanese insurer as parent and small related-party dealings are strengths. Against them: a SEBI show cause notice over schemes\' investments has been pending since Aug-2024 with no provision, and the auditor draws attention to it; the press reported in Apr-2026 that the company agreed to pay ~₹96.5 cr to settle it, which the company called sub-judice and had not confirmed by 30-Sep-2026; and the CEO was paid ₹63.4 cr in FY26 (₹29.0 cr in FY25), mostly perquisites that we read as option exercises, about 4% of net profit. A settlement of the reported size would be ~₹1.5 a share, one-off (our arithmetic); the governance question is the underlying allegation; the company says it "has complied with the relevant guidelines" (AR FY26 note 49).' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
