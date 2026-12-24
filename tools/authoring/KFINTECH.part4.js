// KFin Technologies (KFINTECH) report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, courts, the promoter or the auditor is in company.json governanceClaims with its source wording.
const X = require('./KFINTECH.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['ed', 'clientShares', 'indemnity', 'board', 'contingent', 'auditor'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A registrar duopoly with sticky clients; weak pricing power with the largest AMCs',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Market structure', '5', `Two mutual-fund registrars (KFin and CAMS); KFin services ${P.mfShareQ1}% of industry AAUM for ${P.mfAmcsServiced} operating AMCs`],
      ['Switching costs', '4', `Moving an AMC's register (${P.liveFoliosMn} mn live folios at KFin) is costly and risky; KFin won 24 of the last 42 new AMCs (deck p.5)`],
      ['Pricing power', '2', `Fees are basis points on AUM with lower slabs as AUM grows; yield ${P.mfYieldBps.FY25} → ${P.mfYieldBps.Q1FY27} bps (FY25 to Q1FY27); a large contract is being renewed`],
      ['Customer concentration', '2', `Top two customers ${FY26.topTwoShare}% of FY26 revenue (AR FY26 note 36)`],
      ['Scale and technology', '4', `${P.mfTxnMnQ1} mn MF transactions a quarter; platforms sold abroad (${P.jurisdictions} jurisdictions) and to alternatives, NPS and wealth managers`],
      ['Returns on capital', '4', `ROE ${n1(A.roe[b])}% in FY26 (model) with goodwill of ₹${n0(FY26.goodwill)} cr in equity; far higher on tangible capital`],
    ], source: 'Q1FY27 deck; AR FY26; GAM Research' } },
    { callout: '**Verdict: a durable franchise whose price is set by its biggest clients.** Nobody is likely to take the register away, but AMCs keep a share of the gains from their own growth through lower yields. The moat protects the volume, not the price (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}% with Ascent, profit ${Q1.patGrowth}%; management guides PAT +12-15% for FY27`,
  blocks: [
    { p: `Results on 24-Jul-2026 (consolidated): revenue ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; ₹${n1(Q1.revenueExAscent)} cr without Ascent, +${Math.round((Q1.revenueExAscent / SQ[0].rev - 1) * 100)}%); EBITDA ₹${n1(Q1.ebitda)} cr, margin ${Q1.ebitdaMargin}% (${Q1.marginExAscent}% without Ascent, against ${SQ[0].margin}% a year earlier); net profit ₹${n1(Q1.pat)} cr (${Q1.patGrowth}%; ₹${n1(Q1.patExAscent)} cr without Ascent), EPS ₹${n2(Q1.eps)}. Employee costs were ₹${n1(Q1.employee)} cr and other expenses ₹${n1(Q1.otherExp)} cr; depreciation ₹${n1(Q1.dep)} cr includes ₹${Q1.ascentAmort} cr of Ascent amortisation. Cash and cash-management balances were ₹${n0(Q1.cashMgmt)} cr.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue by line', unit: '₹ crore, consolidated', x: SQ.map(q => q.q), series: [{ name: 'Domestic MF', values: SQ.map(q => Math.round(q.dmf)), fmt: 'num' }, { name: 'Issuer', values: SQ.map(q => Math.round(q.issuer)), fmt: 'num' }, { name: 'International & other', values: SQ.map(q => Math.round(q.intl)), fmt: 'num' }], minLabel: 25, source: 'Quarterly decks' },
      { type: 'column', title: 'Quarterly EBITDA', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
    ] },
    { callout: `**Where we differ.** Management's FY27 range (EBITDA +17-20%, PAT +12-15%) needs a margin near 40% for the rest of the year from ${Q1.ebitdaMargin}% in Q1. We assume ${X.F.ebitdaMargin[0]}% for FY27E (EBITDA +{{F.ebitdaGrowth.0|pct}}, profit +{{F.patGrowth.0|pct}}): the cost programme has yet to show and the yield is still falling. If guidance is met, the target is ₹${n0(X.VAR3[2].tp)}.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed, but Ascent\'s accounting keeps a ₹619 cr liability out of the income statement',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr against EBITDA of ₹${n0(A.ebitda[b])} cr in FY26 (₹${n0(A.cfo[b - 1])} cr in FY25); receivables up to ${n0(A.debtorDays[b])} days`, 'GREEN'],
      ['Ascent liability', `₹${n1(C.ascent.liabilityMar26Cr)} cr owed for the other 49%, EBITDA-linked; under the anticipated-acquisition method its changes go to equity, so a better Ascent raises the liability without touching profit. We deduct it from net cash`, 'AMBER'],
      ['Goodwill and amortisation', `Goodwill ₹${n0(FY26.goodwill)} cr and intangibles ₹${n0(FY26.intangibles)} cr; Ascent amortisation ₹${FY26.ascentAmort} cr in FY26, ₹${Q1.ascentAmort} cr in Q1FY27, inside depreciation`, 'AMBER'],
      ['Exceptional item', `₹${Math.abs(FY26.exceptional)} cr labour-code charge in FY26; Screener nets it in other income (₹30 cr shown vs ₹${n1(FY26.otherIncome)} cr reported)`, 'GREEN'],
      ['Share-based pay', `ESOP cost ₹${FY26.esop} cr in FY26 (₹${Q1.esop} cr in Q1FY27), expensed`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (notes 21A, 34, 36; auditor\'s report); Q1FY27 deck; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on ${n2(X.F.shares)} crore shares: ₹${n2(A.eps[b])} for FY26 (Screener; basic ₹${FY26.epsBasic} and diluted ₹${FY26.epsDiluted} in the accounts). The FY26 dividend is ₹${FY26.dps} a share, 60% of EPS. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (to Jun-2026); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${SH.jun26.promoter}%, foreign investors ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.shareholders)} holders). ${CL('board').wording} At Mar-2026 GA Singapore Fund held ${SH.mar26.gasf}% and Kotak Mahindra Bank ${SH.mar26.kotakBank}% (AR FY26 note 17). ${SH.gaSales.map(s => `${s.date}: ${s.what}`).join('; ')}.` },
  { callout: `**Overhang.** General Atlantic has sold in three block deals since May-2024 and now holds ~13%. A private-equity owner exits in the end, so more sales are likely (our view); the August block went to institutions (buyers reported to include Invesco, Mirae Asset and Kotak, Business Today). Domestic institutions rose from 24.8% to ${SH.jun26.dii}% between Sep-2025 and Jun-2026 (Screener).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A clean audit opinion and an experienced board, with a past client matter, an ED order on some holders\' shares and a selling promoter',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.ratioToMedian ? `${m.ratioToMedian}x the median employee${m.raise ? `; +${m.raise}%` : ''}` : (m.raise ? `+${m.raise}%` : '–')]), source: 'AR FY26 pp.48-49, 76 (ratios exclude share-based pay)' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Promoter and board', 'AMBER', `${CL('board').wording} The promoter is a financial investor selling down (see Ownership).`],
      ['Audit', 'GREEN', `${CL('auditor').claim}. ${CL('auditor').wording}`],
      ['Past client\'s shares', 'AMBER', `${CL('clientShares').wording} (${CL('clientShares').src})`],
      ['Enforcement Directorate order', 'AMBER', `${CL('ed').wording} ${CL('ed').ours}`],
      ['Customer indemnity claim', 'AMBER', CL('indemnity').wording],
      ['Contingent liabilities', 'GREEN', CL('contingent').wording],
      ['Pay', 'GREEN', `MD & CEO pay ${C.management[2].ratioToMedian}x the median employee, +${C.management[2].raise}% in FY26; CFO +${C.management[3].raise}% (excluding share-based pay)`],
    ], source: 'AR FY26 notes 17(j), 33B-C, 34, auditor\'s report, pp.48-49, 76; Q1FY27 limited review report; GAM Research' } },
    { callout: `**Overall: AMBER.** The audit opinion is unmodified and the board will be chaired by an independent director (ex-Chairman of SBI) from October 2026. The ambers are legacy and structure, not current conduct alleged against KFin: a past client's shares moved without authorisation by a DP (KFin restored them "on a good faith and no fault basis", provided ₹${Q1.provisionClientMatter} cr and says it will seek recovery), an ED order that restricts dealings in certain unnamed holders' shares, a sub-judice indemnity claim over a former employee's alleged misconduct, and a promoter that is exiting.` },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
