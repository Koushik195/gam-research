// Anand Rathi Wealth report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, promoters' dealings or the auditor is in company.json governanceClaims with its source.
const X = require('./ANANDRATHI.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SA, SQ, ES } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'penalties', 'related', 'argfl', 'esop', 'pay', 'promoterSale', 'brand'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;
const g = (a, z) => Math.round((a / z - 1) * 100);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A process-and-people moat in the ₹5-50 crore segment; low attrition is the proof, group-issued products the dependence',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Client franchise', '4', `${n0(P.families)} client families (${n0(P.familiesPrev)} a year earlier); ${P.share5to50cr}% of private-wealth AUM from ₹5-50 cr clients and ${P.share50crPlus}% from ₹50 cr+ (${P.share50crPlus2021}% in 2021)`],
      ['Retention', '5', `AUM lost to client attrition ${P.attritionPctAum}% (Q1FY27 deck); relationship-manager count ${P.rms} (${P.rmsPrev}) with AUM per RM ₹${P.aumPerRmCr} cr (₹${P.aumPerRmPrevCr} cr)`],
      ['Standardised advice', '4', 'One house asset allocation (equity mutual funds plus Nifty-linked structured products; no direct stocks, PMS or long-only AIFs, Q1FY27 call): cheap to scale, but one view for all clients'],
      ['Scale and flows', '4', `AUM ₹${n0(P.aumCr)} cr (Jun-2026); 2.3% of the industry\'s FY26 equity mutual-fund net sales (0.18% in FY19-20)`],
      ['Pricing power', '3', `Yield on AUM ~1.35% blended (FY26: ₹${n0(FY26.revOps)} cr on average AUM ~₹${n0((FY26.aum + FY26.aumPrev) / 2)} cr, GAM arithmetic); structured-product yield down from 2.4% (FY23) to 1.8% (FY26)`],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% (FY26, Screener; company adjusted ${FY26.roeAdjCompany}%); capital-light: borrowings ₹${n0(FY26.borrowings)} cr and leases ₹${n0(FY26.leases)} cr at Mar-2026`],
    ], source: 'Q1FY27 deck and call; AR FY26; Screener.in; GAM Research' } },
    { callout: '**Verdict: a narrow-to-moderate moat built on process and on keeping both clients and RMs.** Rivals can copy the product mix, and wealth clients follow their relationship managers; what is hard to copy is the discipline (one portfolio, no stock tips, 0.1% asset attrition) and the structured-product engine, which in turn depends on a group NBFC. We score it moderate (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue from operations +${g(Q1.revOps, Q1.revOpsPrev)}%, adjusted profit +${g(Q1.patAdj, Q1.patPrev)}%; reported profit +${g(Q1.pat, Q1.patPrev)}% on a ₹${Math.round(Q1.fvGain)} cr fair-value gain`,
  blocks: [
    { p: `Results on 9-Jul-2026 (consolidated): revenue from operations ₹${Q1.revOps} cr (+${g(Q1.revOps, Q1.revOpsPrev)}%): mutual funds ₹${Q1.mfRev} cr, other financial products ₹${Q1.ofpRev} cr. Other income ₹${Q1.others} cr (₹${Q1.othersPrev} cr), of which ~₹${Q1.fvGain} cr fair-value gain. Employee cost ₹${Q1.employee} cr (₹${Q1.employeePrev} cr), including ~₹${Q1.esop} cr ESOP charge. PBT ₹${Q1.pbt} cr (adjusted ₹${Q1.pbtAdj} cr), PAT ₹${Q1.pat} cr (adjusted ₹${Q1.patAdj} cr vs ₹${Q1.patPrev} cr), EPS ₹${n2(Q1.eps)} (₹${n2(Q1.epsPrev)}, Screener, bonus-adjusted). AUM ₹${n0(P.aumCr)} cr (+${g(P.aumCr, P.aumPrevCr)}%); net flows ₹${n0(Q1.netFlows)} cr (₹${n0(Q1.netFlowsPrev)} cr). Q1 was ${Math.round(Q1.patAdj / 460 * 100)}% of the full-year ₹460 cr PAT guidance and ${Math.round(Q1.totalRevAdj / 1415 * 100)}% of the ₹1,415 cr revenue guidance (adjusted total revenue ₹${Q1.totalRevAdj} cr) (GAM arithmetic).` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(x => `${x.what} (${x.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue from operations', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue from operations', values: SQ.map(q => q.revOps), fmt: 'num' }], labels: 'all', source: 'Company decks Q1FY26-Q1FY27' },
      { type: 'column', title: 'Quarterly profit: reported vs adjusted', unit: '₹ crore (adjusted excludes fair-value gains and ESOP)', x: SQ.map(q => q.q), series: [{ name: 'Reported', values: SQ.map(q => q.patReported), fmt: 'num' }, { name: 'Adjusted (company)', values: SQ.map(q => Math.round(q.patAdj)), fmt: 'num' }], labels: 'all', source: 'Company decks; Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed fees, but front-loaded structured-product income and revaluation gains on a group stake',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr against profit ₹${n0(A.pat[b])} cr in FY26 (FY22-26 total ₹${n0(A.cfo.slice(1).reduce((s, v) => s + v, 0))} cr vs ₹${n0(A.pat.slice(1).reduce((s, v) => s + v, 0))} cr); FY21 was negative on structured-product inventory`, 'GREEN'],
      ['Fair-value gains', CL('argfl').claim, 'AMBER'],
      ['Share-based pay', CL('esop').claim, 'AMBER'],
      ['Structured-product revenue', 'Recognised when the product is sold (margin between purchase from the issuer and sale to the client), so it moves with issuance volumes and markets, not with AUM', 'AMBER'],
      ['Two profit bases', `Company "adjusted" (₹${FY26.patAdj} cr FY26) vs reported ₹${FY26.pat} cr; we forecast reported, ESOP included, no fair-value gains (chapter "Two sets of profit")`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
      ['Screener data', 'Screener\'s annual "sales" include other income and its tax-rate and payout rows arrive one column out of line; we restate sales to revenue from operations and realign the rows', 'GREEN'],
    ], source: 'AR FY26 (standalone notes 28 and 30; consolidated cash flow); company decks; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** Screener's consolidated EPS on the post-bonus share count: ₹${n2(A.eps[b])} for FY26 (AR: basic ₹${FY26.epsBasicPreBonus}, diluted ₹${FY26.epsDilutedPreBonus} before the Jun-2026 1:1 bonus, i.e. ₹${n2(FY26.epsBasicPreBonus / 2)} and ₹${n2(FY26.epsDilutedPreBonus / 2)} after). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26, which includes the Q1 fair-value gain); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. The ESOP options (${ES.dilutedShares} cr shares after the bonus, ~${n1(ES.dilutedShares / X.sh * 100)}% of equity) are shown as a diluted row in the valuation.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Rathi and Gupta families and their holding company, Anand Rathi Financial Services, are the promoters with ${SH.jun26.promoter}% at Jun-2026 (${SH.mar26.promoter}% at Mar-2026, ${SH.mar25.promoter}% at Mar-2025). The Joint CEO held 3.7% with his family trust at Mar-2026. At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders).` },
  { callout: `**Overhang: medium.** ${CL('promoterSale').claim} A further fall would add supply; the ESOP shares (~1.5% of equity) vest from Jan-2027.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A clean regulatory record and a promoter chair; large related-party product flows, a group-stake revaluation and a ₹388 cr grant to two executives',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers', head: ['Name', 'Role', 'Pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay || '–']), source: 'AR FY26; Q1FY27 deck' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'AMBER', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulatory record', 'GREEN', CL('penalties').claim],
      ['Related-party product flows', 'AMBER', CL('related').claim],
      ['Stake in a group NBFC', 'AMBER', CL('argfl').claim],
      ['Executive grant', 'AMBER', CL('esop').claim],
      ['Pay', 'AMBER', CL('pay').claim],
      ['Promoter holding', 'AMBER', CL('promoterSale').claim],
      ['Other related-party payments', 'GREEN', CL('brand').claim],
    ], source: 'AR FY26 (Board\'s report, corporate-governance report, BRSR, standalone notes 28 and 30); Q4FY26 and Q1FY27 calls; press report of the 29-May-2026 SAST disclosure; GAM Research' } },
    { callout: '**Overall: AMBER.** No penalties, a clean audit and a board that meets the rules (half independent, with the promoter as chairman). Four things keep it amber: most structured products come from the group NBFC, ARGFL (₹6,813 cr of purchases in FY26); the company holds an ARGFL stake whose revaluation gains run through profit; a ₹388 cr option grant to the CEO and Joint CEO at ₹5 a share (vesting on continued employment, no performance condition stated in the AR); and a promoter holding that has fallen six points in fifteen months.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
