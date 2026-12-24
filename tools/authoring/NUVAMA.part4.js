// Nuvama Wealth report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, courts, the promoter, related parties or the auditor is in company.json governanceClaims with its source.
const X = require('./NUVAMA.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SA, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'anugrah', 'vrise', 'contingent', 'pay', 'esar', 'pagSale', 'related'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding, s5 = SA.at(-1);
const g = (a, z) => Math.round((a / z - 1) * 100);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A platform moat in asset services and private wealth; relationship managers and large clients are the risks',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Client franchise', '4', `~${n0(P.families)} ultra-rich families (Nuvama Private, ₹${(P.npClientAssetsCr / 100000).toFixed(1)} lakh crore) and ~${P.affluentClientsMn} mn affluent clients; ~${n0(P.ewms)} external wealth managers on the platform`],
      ['Breadth of platform', '4', 'Wealth, lending against securities, institutional broking and investment banking, clearing and custody, and own funds under one group: products and research flow across'],
      ['Asset services position', '4', `₹${(P.asAssetsCr / 100000).toFixed(2)} lakh crore of client assets; revenue 4.6x in five years; hard to replicate (licences, technology, exchange relationships), but a few large clients matter`],
      ['Switching costs', '3', 'Custody and clearing are sticky once set up; wealth clients follow their relationship managers'],
      ['Pricing power', '2', `Nuvama Private ARR yield ${Q1.npArrYieldPrev}% to ${Q1.npArrYield}% and MPIS yield ${Q1.nwYieldPrev}% to ${Q1.nwYield}% in a year; broking and clearing fees are competitive`],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 (Screener; company ${FY26.roe}%) with little goodwill on the balance sheet`],
    ], source: 'Q1FY27 deck and call; AR FY26; GAM Research' } },
    { callout: '**Verdict: a real but narrow moat.** Asset services is the hardest business to copy and the highest-return; wealth is a good franchise in a crowded market where bankers can leave with their clients. High returns on equity come from a fee model with little capital, plus a modestly geared loan book (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${g(Q1.rev, Q1.revPrev)}%, profit +${Math.round(Q1.patGrowth)}%; asset services back above its pre-exit level`,
  blocks: [
    { p: `Results on 30-Jul-2026 (consolidated, company basis): revenue ₹${Q1.rev} cr (+${g(Q1.rev, Q1.revPrev)}%): wealth ₹${Q1.wm} cr (+${g(Q1.wm, Q1.wmPrev)}%; Nuvama Wealth ₹${Q1.nw} cr, Nuvama Private ₹${Q1.np} cr), asset services ₹${Q1.as} cr (+${g(Q1.as, Q1.asPrev)}%), capital markets ₹${Q1.cm} cr (+${g(Q1.cm, Q1.cmPrev)}%), asset management ₹${Q1.am} cr. Costs ₹${Q1.costs} cr (+${g(Q1.costs, Q1.costsPrev)}%; employees ₹${Q1.employee} cr, other ₹${Q1.opex} cr), cost-to-income ${Q1.costIncome}%. Operating profit before tax ₹${Q1.opbt} cr (+${g(Q1.opbt, Q1.opbtPrev)}%), profit after tax ₹${Q1.pat} cr (+${Math.round(Q1.patGrowth)}%), EPS ₹${n2(Q1.eps)} (₹${n2(Q1.epsPrev)}), ROE ${Q1.roe}%. On Screener's gross basis revenue was ₹${n0(Q1.screenerSales)} cr and finance cost ₹${Q1.screenerInterest} cr.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(x => `${x.what} (${x.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly operating profit (company basis)', unit: 'Operating profit before tax (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Operating PBT', values: SQ.map(q => q.opbt), fmt: 'num' }], labels: 'all', source: 'Company decks Q4FY25-Q1FY27 (Q2FY26 derived)' },
      { type: 'column', title: 'Quarterly operating profit after tax', unit: '₹ crore (company deck)', x: SQ.map(q => q.q), series: [{ name: 'Operating PAT', values: SQ.map(q => q.opat), fmt: 'num' }], labels: 'all', source: 'Company decks Q4FY25-Q1FY27 (Q2FY26 derived)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: fee income is clean; client money on the balance sheet, unprovided clearing disputes and new share-based pay need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Two revenue bases', `The deck nets finance cost and variable costs (FY26 revenue ₹${n0(FY26.rev)} cr); the accounts show revenue from operations ₹${n0(FY26.grossRevOps)} cr (interest ₹${n0(FY26.interestIncome)} cr, fees ₹${n0(FY26.feeIncome)} cr, fair-value gains ₹${n0(FY26.fvGains)} cr) and Screener ₹${n0(A.sales[b])} cr. Same profit; we reconcile both`, 'GREEN'],
      ['Clients\' money in cash', `Cash and bank ₹${n0(A.cash[b])} cr includes ₹${n0(FY26.clientCashMargin)} cr of clients' cash margin, owed back to clients; not free cash`, 'AMBER'],
      ['Clearing disputes', `${CL('anugrah').claim.split(';')[0]}; no provision (AR notes 54-56)`, 'AMBER'],
      ['Trading gains', `Fair-value gains of ₹${n0(FY26.fvGains)} cr in FY26 (AR) swing with markets. The street does not strip them out, so neither do we`, 'AMBER'],
      ['Share-based pay', CL('esar').claim, 'AMBER'],
      ['Exceptional items', 'FY26 carries a ~₹8 cr exceptional charge for the new labour codes (deck operating PAT ₹1,049 cr vs P&L ₹1,041 cr); immaterial. We use reported EPS', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'AMBER'],
      ['Screener data', 'Screener\'s tax-rate and payout rows arrive one column out of line and years before FY24 belong to the pre-demerger company; we realign the rows and start the history at FY24', 'GREEN'],
    ], source: 'AR FY26 (consolidated statements and notes 14, 43, 54-56); company decks; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** We use Screener's consolidated EPS: ₹${n2(A.eps[b])} for FY26 (AR: basic ₹${FY26.epsBasic} on weighted shares, diluted ₹${FY26.epsDiluted}, which counts options). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `PAG (through PAGAC Ecstasy Pte Ltd, ${SH.mar26.pagac}%, and Asia Pragati Strategic Investment Fund, ${SH.mar26.asiaPragati}%) is the promoter with ${SH.mar26.promoterGroup}% at Mar-2026 (${SH.mar25.promoterGroup}% at Mar-2025; ${SH.jun26.promoter}% at Jun-2026 as the share count rose with option allotments). At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders).` },
  { callout: `**Overhang: high.** ${CL('pagSale').claim} A private-equity owner will exit at some point; a sale of control brings an open offer (possibly supportive), block sales would add supply.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A half-independent board and a clean audit opinion; unprovided clearing disputes, a reported promoter sale and a new ESAR scheme',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers', head: ['Name', 'Role', 'Pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay || '–']), source: 'Q1FY27 deck p.51; AR FY26' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'AMBER', CL('auditor').claim],
      ['Clearing dispute (Anugrah)', 'AMBER', CL('anugrah').claim],
      ['Clearing dispute (V-Rise)', 'AMBER', CL('vrise').claim],
      ['Contingent liabilities', 'GREEN', CL('contingent').claim],
      ['Pay', 'GREEN', CL('pay').claim],
      ['Share-based pay', 'AMBER', CL('esar').claim],
      ['Promoter and stake sale', 'AMBER', CL('pagSale').claim],
      ['Related parties', 'GREEN', CL('related').claim],
    ], source: 'AR FY26 (Directors\' Report; notes 30, 43, 50, 53-56); Q1FY27 deck and call; press reports as named' } },
    { callout: '**Overall: AMBER.** Half the board is independent, including the chair, the audit opinion is unmodified and related-party dealings with PAG are dividends. Three things keep it amber: the clearing subsidiary lost two cases at SAT over ₹482 cr of collateral it sold in 2020, has appealed to the Supreme Court and has made no provision (the auditor draws attention to it); PAG is reported to be selling control, which could change the owner and the strategy; and the 2026 ESAR scheme adds share-based pay of a size not yet disclosed.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
