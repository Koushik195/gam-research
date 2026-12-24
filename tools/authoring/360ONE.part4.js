// 360 ONE WAM report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, tax authorities, related parties or the auditor is in company.json governanceClaims with its source.
const X = require('./360ONE.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SA, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'taxSearch', 'contingent', 'esopVote', 'esopCost', 'pay', 'ceo', 'related'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A relationship-and-platform moat at the top of the market; the relationship managers are the risk',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Client franchise', '5', `~${n0(P.clients10crPlus)} families with ₹10 cr+ (${SA[0].clients10cr.toLocaleString('en-IN')} in FY21), ~${P.shareOfWealthAum10crPlus}% of wealth AUM; 600+ corporate treasuries`],
      ['Breadth of platform', '4', 'Advice, distribution, own alternatives (₹54,441 cr), credit against securities, broking and research (B&K), offshore access (UBS collaboration)'],
      ['Scale', '4', `Total AUM ₹${(P.totalAumCr / 100000).toFixed(1)} lakh crore; among the largest independent wealth managers (MOSL: wealth AUM near ₹5 lakh crore of the top ten's ₹25 lakh crore+)`],
      ['Switching costs', '3', 'Consolidated advice and credit lines make clients sticky; but clients follow their relationship managers, and rivals hire them with their books'],
      ['Pricing power', '2', `ARR retention ex-carry ${SA[0].retExCarryPct}% (FY21) to ${SA.at(-1).retExCarryPct}% (FY26); mutual-fund trail is capped by SEBI and advisory fees are ~25-35 bps`],
      ['Returns on capital', '4', `Return on tangible equity ${FY26.rote}% (FY26, company); ROE ${n1(A.roe[b])}% (Screener) after ₹3,113 cr of goodwill and intangibles`],
    ], source: 'Q1FY27 deck; AR FY26; MOSL 18-Sep-2026; GAM Research' } },
    { callout: '**Verdict: a real moat in who its clients are and what it can offer them, not in price.** The very rich use several advisers, and the business rests on senior relationship managers who can leave; the company ties them in with joining and guaranteed bonuses and ESOPs (Q1FY27 call) (the ESOP charge was ₹134 cr in FY26). We score it a wide moat on the stock of client assets and a narrower one on the fee rate (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round((Q1.revOps / Q1.revOpsPrev - 1) * 100)}%, profit +${Math.round(Q1.patGrowth)}%; cost-to-income up to ${Q1.costIncome}% as new businesses and B&K costs come in`,
  blocks: [
    { p: `Results on 16-Jul-2026 (consolidated, company basis): revenue from operations ₹${Q1.revOps} cr (+${Math.round((Q1.revOps / Q1.revOpsPrev - 1) * 100)}%): ARR ₹${Q1.arr} cr (+${Math.round((Q1.arr / Q1.arrPrev - 1) * 100)}%, of which carry ₹${Q1.carry} cr) and TBR ₹${Q1.tbr} cr (+${Math.round((Q1.tbr / Q1.tbrPrev - 1) * 100)}%, B&K Securities consolidated from 27-May-2025). Other income ₹${Q1.otherIncome} cr. Costs ₹${Q1.costs} cr (+${Math.round((Q1.costs / Q1.costsPrev - 1) * 100)}%): employees ₹${Q1.employee} cr, administration ₹${Q1.admin} cr. Profit before tax ₹${Q1.pbt} cr (+${Math.round((Q1.pbt / Q1.pbtPrev - 1) * 100)}%), net profit ₹${Q1.pat} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)} (₹${n2(Q1.epsPrev)}). ARR AUM ₹${n0(P.arrAumCr)} cr, net flows ₹${n0(Q1.arrNetFlows)} cr (wealth +₹${n0(Q1.wealthNetFlows)} cr, asset management −₹${n0(-Q1.amcNetFlows)} cr). Return on tangible equity ${Q1.rote}%.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue (company basis)', unit: 'Revenue from operations, net (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'ARR', values: SQ.map(q => q.arr), fmt: 'num' }, { name: 'TBR', values: SQ.map(q => q.tbr), fmt: 'num' }], labels: 'all', source: 'Company decks Q4FY25-Q1FY27' },
      { type: 'column', title: 'Quarterly net profit', unit: '₹ crore (company deck)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Company decks Q4FY25-Q1FY27' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: recurring fees are clean; carry, acquisition accounting and share-based pay need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Two revenue bases', `The deck nets finance cost, fees and impairment (FY26 revenue ₹${n0(FY26.revOps)} cr); the accounts show gross revenue from operations ₹${n0(FY26.grossRevOps)} cr and Screener ₹${n0(A.sales[b])} cr. Same profit; we reconcile both (chapter "Two sets of numbers")`, 'GREEN'],
      ['Carry income', `₹${FY26.carry} cr in FY26 (${Math.round(FY26.carry / FY26.pbt * 100)}% of PBT) against ₹102-121 cr in FY23-25; recognised when fund hurdles are met, so lumpy`, 'AMBER'],
      ['Share-based pay', CL('esopCost').claim, 'AMBER'],
      ['Acquisitions', `Goodwill ₹${n0(FY26.goodwill)} cr and other intangibles ₹${n0(FY26.intangibles)} cr at Mar-2026, mostly B&K (goodwill ₹1,523 cr) and ET Money; intangible amortisation lifted depreciation to ₹${n0(FY26.dep)} cr (₹71 cr in FY25)`, 'AMBER'],
      ['Exceptional items', 'FY25 includes an exceptional charge of ₹87.63 cr (basic EPS ₹29.49 before, ₹27.14 after; AR FY26 p.294); none in FY26. We use reported EPS and show a pre-exceptional row in the valuation', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'AMBER'],
      ['Screener data', 'Screener\'s annual tax-rate and payout rows arrive one column out of line and FY23\'s payout is shown as 373%; we realign them (company DPS ₹17.3 on EPS ₹18.5 = 94%)', 'GREEN'],
    ], source: 'AR FY26 (pp.292-296 and notes 42-43); company decks; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** We use Screener's consolidated EPS on the weighted share count: ₹${n2(A.eps[b])} for FY26 (AR: basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted}, which counts warrants and options). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. The deck's FY26 profit (₹${n0(FY26.pat)} cr) includes other comprehensive income; the P&L shows ₹${n0(FY26.patPl)} cr and we use the P&L figure (Screener).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The founders (Karan Bhagat, Yatin Shah and family) are the promoters with ${SH.mar26.promoter}% at Mar-2026 (${SH.jun26.promoter}% at Jun-2026). Bain Capital's BC Asia Investments X is the largest holder (18.13%, from ${SH.bainMar25}% at Mar-2025 after a ~3.7% block sale in Jul-2025), followed by Capital Group funds (10.92% together), Nirmal Jain (IIFL founder, 3.85%) and Norway's sovereign fund (2.40%). At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders).` },
  { callout: '**Overhang: medium.** Bain Capital has sold in steps (22.6% to 18.1% in FY26) and could sell more; UBS AG\'s warrants (2.05 cr shares, ~4.8% of the enlarged equity) and Saahil Murarka\'s (33.3 lakh) convert by early 2027, adding ~5.9% to the share count but also ₹1,878 cr of cash. A promoter group below 10% means control rests with the board and the large investors.' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. An independent chair and a clean regulatory record; a disputed ₹336 cr tax order, a failed ESOP vote and a CEO change',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers', head: ['Name', 'Role', 'Pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay || '–']), source: 'AR FY26; 23-Sep-2026 news item on the CEO appointment' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'AMBER', CL('auditor').claim],
      ['Tax dispute', 'AMBER', CL('taxSearch').claim],
      ['Contingent liabilities', 'AMBER', CL('contingent').claim],
      ['Shareholder votes', 'AMBER', CL('esopVote').claim],
      ['Pay', 'GREEN', CL('pay').claim],
      ['Succession', 'AMBER', CL('ceo').claim],
      ['Related parties and large holders', 'GREEN', CL('related').claim],
    ], source: 'AR FY26 (pp.112, 147-150, 292-296; notes 42-43); Q4FY26 call (21-Apr-2026); news item 23-Sep-2026; GAM Research' } },
    { callout: '**Overall: AMBER.** The board has an independent chairman and four independent directors out of nine, the audit opinion is unmodified and we found no SEBI or RBI penalty in the documents we read. Three things keep it amber: a ₹336 cr income-tax order from the 2025 search that the company disputes and has not provided for (the auditor drew attention to it); shareholders rejecting the first 2025 ESOP scheme before approving two revised ones; and a CEO hand-over in Feb-2027 to an outsider while the founder stays as Vice-Chairman and MD.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
