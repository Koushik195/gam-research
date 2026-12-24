// ICICI Prudential AMC report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, pay or the auditor is in company.json governanceClaims with its source wording.
const X = require('./ICICIAMC.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'director', 'pay', 'related', 'esop', 'ofs', 'claims'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10;
const icici = S10.rows.find(r => r[0] === 'ICICI Prudential');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'The strongest franchise among listed AMCs: scale in active equity, a bank parent and the best margins, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and parentage', '5', 'ICICI Bank (53.0%) and Prudential plc (32.6%) as promoters; ICICI brand licensed for ₹26.5 cr a year; a 33-year-old fund house'],
      ['Distribution reach', '4', `${n0(P.distributors)}+ distributors and ${P.offices} offices; direct ${P.chDirect}%, distributors ${P.chMfd}%, national distributors ${P.chNd}%, banks ${P.chBank}% of AUM; ICICI Bank brings only ${P.chIciciBank}%, so the franchise does not lean on the parent`],
      ['Active equity and hybrids', '5', `Largest active manager (${P.activeShare}% share); ${P.eqHybridShare}% of industry equity-hybrid AUM; share ${icici[1]}% → ${icici[3]}% in three years`],
      ['Investment performance', '4', 'Share gains in active funds since 2023 point to competitive performance; we have not scored fund-by-fund performance (gap)'],
      ['Pricing power', '2', 'Expense ratios are capped by SEBI and fall as schemes grow; the 2026 cut was passed to distributors, which shows bargaining power over distributors, not over investors'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 with ~₹4,000 cr of investments and an ~81% payout`],
    ], source: 'Q1FY27 deck; Q1FY27 call; AR FY26; Nippon analyst-day deck; GAM Research' } },
    { callout: '**Verdict: a wide franchise.** ICICI Prudential has scale where the industry\'s money is going (active equity and hybrids), a distribution mix that does not depend on its parent bank, and the highest yield and ROE of the large listed AMCs. What it lacks, like every AMC, is pricing power: SEBI sets the ceiling on fees. Its edge rests on fund performance, which can turn (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${n1(Q1.revenueGrowth)}%, EBITDA +${Math.round((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)}%, profit +${Math.round(Q1.patGrowth)}% with treasury income back`,
  blocks: [
    { p: `Results on 13-Jul-2026: revenue from operations ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; MF QAAUM +${P.qaaumGrowth}%), fees and commission ₹${n1(Q1.fees)} cr, employee cost ₹${n1(Q1.employee)} cr (+${Math.round((Q1.employee / Q1.employeePrev - 1) * 100)}%; +${Math.round((Q1.employee / Q1.employeePrevQ - 1) * 100)}% on Q4 as the ESOS 2025 cost began), other expenses ₹${n1(Q1.otherExp)} cr; EBITDA ₹${n1(Q1.ebitda)} cr, margin ${Q1.ebitdaMargin}% (${Q1.ebitdaMarginPrev}% a year earlier, ${Q1.ebitdaMarginPrevQ}% in Q4FY26). Other income ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr a year earlier; −₹${n1(Math.abs(Q1.otherIncomePrevQ))} cr in Q4FY26) lifted net profit to ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)}. Core PAT (before treasury income) was ₹${n1(Q1.corePat)} cr, +${Math.round((Q1.corePat / Q1.corePatPrev - 1) * 100)}% (MOSL). Comparatives are restated for the ICICI Venture transfer (deck p.27).` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: `Quarterly revenue: +${n1(Q1.revenueGrowth)}% YoY in Q1`, unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.25-26; MOSL 13-Jul-2026' },
      { type: 'column', title: 'Core profit (before treasury income): flat for three quarters', unit: 'Core PAT (₹ crore, MOSL)', x: SQ.map(q => q.q), series: [{ name: 'Core PAT', values: SQ.map(q => q.corePat), fmt: 'num' }], labels: 'all', source: 'MOSL 13-Jul-2026 p.3' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; treasury income and the restated comparatives are the noise',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', `Management fees accrue daily on scheme assets (₹${n0(FY26.mfFees)} cr in FY26); PMS/AIF ₹${n0(FY26.altFees)} cr and advisory ₹${n0(FY26.advisoryFees)} cr. Unmodified audit opinion`, 'GREEN'],
      ['Treasury income', `₹${n0(FY26.otherIncome)} cr in FY26, ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of PBT; ₹${n0(FY26.gainsUnrealised)} cr of it unrealised gains. Quarterly swings from −₹89.9 cr to ₹180.8 cr. We show core earnings and a core P/E row`, 'AMBER'],
      ['Share-based pay', CL('esop').claim, 'AMBER'],
      ['Restated comparatives', `The ICICI Venture rights were bought from a fellow subsidiary (common control), so FY26 was restated in the Q1 deck: revenue ₹${n0(FY26.revenueRestated)} cr vs ₹${n0(FY26.revenue)} cr audited, profit ₹${n0(FY26.patRestated)} cr vs ₹${n0(FY26.pat)} cr; Screener's quarters are the restated ones, its years the audited ones`, 'AMBER'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26`, 'GREEN'],
      ['Screener presentation', 'Screener\'s annual revenue includes treasury income (₹5,999 cr for FY26 vs ₹5,765 cr reported), its pre-bonus EPS is unadjusted and its consolidated page is stale (FY21-25, columns shifted); we use the standalone accounts (the company has no subsidiaries) and restore the reported split', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (PDF pp.85-86, 155, 179-180, 198, 203); Q1FY27 deck and call; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on the post-bonus ${FY26.shares} cr shares: ₹${n2(A.eps[b])} for FY26 (the accounts' ₹${FY26.eps}). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.ICICIAMC.pe)}x, on restated quarterly profit.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Mar-2026 ICICI Bank held ${SH.mar26.iciciBank}% and Prudential ${SH.mar26.prudential}% (promoters ${SH.mar26.promoter}%); mutual funds ${SH.mar26.mf}%, foreign portfolio investors ${SH.mar26.fpi}% and individuals ${SH.mar26.individuals}% (${n0(SH.mar26.holders)} holders; AR p.103). At Jun-2026 Indian institutions held ${SH.jun26.dii}%, foreign investors ${SH.jun26.fii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders; Screener). ${CL('ofs').claim}. After that sale the promoters hold ${SH.aug26.promoter}% (Prudential plc and the company, Aug-2026).` },
  { callout: '**Overhang: real but measured.** Public holders own ~14.4% after the August sale. Prudential\'s own release ties the sale to the minimum public float (15% within five years of listing, per the release), so about 0.6% more is needed for that step; any later step toward the 25% float of older listed companies is not covered in the documents we read (gap). The August block went at ₹3,065, 4.9% below the ₹3,222.8 close of 26-Aug-2026, and the stock closed at ₹3,093.6 the next day (Screener prices); ICICI Bank has not sold. The supply is a known, slow drip, not a cliff (our view).' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A half-independent board, a clean audit; one SEBI settlement pending on an old real-estate fund',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers and chairman (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 PDF pp.17, 61, 80' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulatory record', 'AMBER', CL('sebi').claim],
      ['Director notice', 'GREEN', CL('director').claim],
      ['CEO pay', 'GREEN', CL('pay').claim],
      ['Related parties', 'AMBER', CL('related').claim],
      ['Promoter sales', 'GREEN', CL('ofs').claim],
      ['Disputes', 'GREEN', CL('claims').claim],
    ], source: 'AR FY26 (report dated 21-May-2026) PDF pp.17, 54-55, 61-63, 80, 85-86, 198, 203; Prudential plc (Aug-2026)' } },
    { callout: '**Overall: GREEN, with two AMBER lines.** Half the board is independent, the auditor\'s opinion is unmodified, the company reports no SEBI or exchange penalties in three years and CEO pay (~₹9.75 cr) is modest for the industry leader. The AMBER lines: (1) the IPRES settlement application, which the company filed itself on the winding up of an old real-estate fund; the secretarial auditor says the order is awaited, and we found no outcome by 30-Sep-2026; (2) dealings with the parents (commission, cost sharing and the trademark fee to ICICI Bank, CSR through ICICI Foundation, advisory fees from Prudential\'s Eastspring), each stated to be at arm\'s length and small against ₹3,298 cr of profit. The notice to an independent director concerns another company he left in 2016 (our reading of the auditor\'s wording).' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
