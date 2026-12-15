// NSDL (544467) report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, courts or the auditor is in company.json governanceClaims with its source wording.
const X = require('./544467.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'tax', 'karvy', 'anchorHolders', 'pay', 'ipoSellers'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding, TP = FY26.thirdParty;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A licensed duopoly with sticky custody income; it is losing share of new accounts, not of value',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Licence and regulation', '5', 'One of only two depositories in India (with CDSL), licensed and supervised by SEBI. A third entrant would need a licence and the brokers and issuers to connect to it'],
      ['Share of value held', '5', `${P.custodyShare}% of the value held in demat form (₹${P.custodyValueLakhCr} lakh crore); ${P.listedDebtShare}% of listed debt; ${P.unlistedShareEquity}% of unlisted equity issuers (Q1FY27 deck)`],
      ['Switching costs', '4', `Institutions, custodians and ${n0(P.issuers)} issuers are connected through ${P.dps} DPs; moving holdings between depositories costs time and paperwork, so custody income rarely leaves`],
      ['Share of new accounts', '2', `${P.netAddShareQ1}% of net new demat accounts in Q1FY27 (${P.netAddShareQ1FY26}% a year earlier): retail and discount brokers mostly open with CDSL. NSDL has ${P.dematAccountsMn} mn accounts`],
      ['Pricing power', '2', 'Fees are regulated and NSDL cannot raise them on its own; the industry-wide cut in KYC registration-agency fees hit NDML in FY26'],
      ['Returns on capital', '3', `ROE ${n1(A.roe[b])}% in FY26 (model): high on the operating business, diluted by ~₹2,100 cr of cash and a low-margin bank`],
    ], source: 'Q1FY27 deck; AR FY26; GAM Research' } },
    { callout: '**Verdict: a wide moat on the stock of assets, a narrower one on growth.** The business that matters (custody of institutional and high-value holdings) is very hard to dislodge. But growth in accounts and transactions comes from retail, where CDSL leads, and prices are regulated, so the moat protects revenue more than it lets NSDL raise returns (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}% on the bank's one-off, profit +${Math.round(Q1.patGrowth)}%, depository margin down`,
  blocks: [
    { p: `Results on 30-Jul-2026 (consolidated): revenue ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%), most of the rise from the payments bank's card-onboarding project; net profit ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)}. The depository (standalone) grew revenue ${Q1.standalone.revenueGrowth}% to ₹${n1(Q1.standalone.revenue)} cr and profit ${Q1.standalone.patGrowth}% to ₹${n1(Q1.standalone.pat)} cr; its operating margin fell from ${Q1.standalone.opMarginQ1FY26}% to ${Q1.standalone.opMargin}% on employee (+${Q1.standalone.employeeGrowth}%) and technology (+${Q1.standalone.techGrowth}%) costs. Other income was ₹${n1(Q1.otherIncome)} cr.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue: depository and subsidiaries', unit: '₹ crore, consolidated', x: SQ.map(q => q.q), series: [{ name: 'Depository', values: SQ.map(q => q.dpRev), fmt: 'num' }, { name: 'NDML + bank', values: SQ.map(q => q.subRev), fmt: 'num' }], minLabel: 60, source: 'Quarterly decks (subsidiaries = consolidated less standalone)' },
      { type: 'line', title: 'Depository net margin has eased since FY26', unit: 'Standalone PAT ÷ standalone revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Net margin', values: SQ.map(q => Math.round(q.dpPat / q.dpRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 40, max: 65, source: 'Quarterly decks; GAM arithmetic (includes the depository\'s other income)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: real cash, but other income and capitalised technology flatter the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ₹${n0(FY26.cfo)} cr against EBITDA of ₹${n0(A.ebitda[b])} cr in FY26. The cash figure includes movements in money the group holds for others (bank deposits, fees collected for issuers), so it overstates the business's own cash generation`, 'AMBER'],
      ['Third-party money', `₹${n1(TP.total)} cr on the balance sheet is not the shareholders': bank customers' deposits ₹${n1(TP.customerDeposits)} cr, deposits from the parent's users ₹${n1(TP.parentDeposits)} cr, earnest money ₹${n1(TP.emd)} cr, stamp duty collected ₹${n1(TP.stampDuty)} cr and the Karvy auction advance ₹${n1(TP.karvy)} cr (our grouping from AR FY26 notes). We take it out of net cash`, 'AMBER'],
      ['Other income', `₹${n0(A.otherIncome[b])} cr in FY26, ${Math.round(A.otherIncome[b] / A.pbt[b] * 100)}% of PBT; ₹${n1(FY26.interestIncome)} cr of it is interest. It grows with the cash pile, not the business`, 'AMBER'],
      ['Capitalised technology', `The depository capitalised ₹${n1(FY26.standalone.techCapitalised)} cr of technology in FY26 against ₹${n1(FY26.standalone.dep)} cr of depreciation: expensed, it would have cut standalone profit sharply. Depreciation will rise as the systems go live`, 'AMBER'],
      ['Gross revenue at the bank', 'The bank books commissions gross and pays most of them on to agents, so group revenue and margins are not comparable with CDSL\'s. Q1FY27 revenue was inflated by a pass-through joining fee', 'AMBER'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (pp.114, 182, 256-263); Q1FY27 deck and call; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on 20 crore shares: ₹${n2(A.eps[b])} for FY26 (consolidated, as reported; standalone ₹${n2(FY26.standalone.eps)}). The FY26 dividend is ₹${FY26.dps} a share (AR FY26), ${Math.round(FY26.dps / FY26.eps * 100)}% of EPS; Screener's dividend row shows a lower figure, which we do not use. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (to Jun-2026); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `NSDL has no promoter. At Jun-2026 NSE held ${SH.jun26.nse}% and IDBI Bank ${SH.jun26.idbi}%; then HDFC Bank ${SH.jun26.hdfcBank}%, SUUTI ${SH.jun26.suuti}%, Deutsche Bank ${SH.jun26.deutsche}%, HSBC and Citibank ${SH.jun26.hsbc}% each, SBI ${SH.jun26.sbi}%, Union Bank ${SH.jun26.union}% and Canara Bank ${SH.jun26.canara}%. Foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.shareholders)} holders). ${CL('ipoSellers').claim}` },
  { callout: `**Overhang.** Every large holder is a financial institution that already sold in the IPO: IDBI Bank went from ${C.ipo.idbiFrom}% to ${C.ipo.idbiTo}%, NSE from ${C.ipo.nseFrom}% to ${C.ipo.nseTo}%, SUUTI from ${C.ipo.suutiFrom}% to ${C.ipo.suutiTo}% (AR FY26 p.174), and several banks still hold 2-7% each. None is a promoter with a reason to stay, so further sales are possible at any time (our view).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A SEBI-supervised board, a clean audit and no promoter; watch the tax and Karvy cases',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 pp.114, 137' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulator', 'GREEN', CL('sebi').claim],
      ['Largest holders', 'AMBER', CL('anchorHolders').claim],
      ['Tax disputes', 'AMBER', CL('tax').claim],
      ['Karvy auction money', 'AMBER', CL('karvy').claim],
      ['Pay', 'GREEN', CL('pay').claim],
      ['How the IPO was done', 'GREEN', CL('ipoSellers').claim],
    ], source: 'AR FY26 (31-Aug-2026) pp.114, 132, 137, 256, 259, 263; Business Standard (8-Aug-2025); GAM Research' } },
    { callout: '**Overall: GREEN.** A market-infrastructure institution with a SEBI-appointed chairman, public-interest directors, an unmodified audit opinion and no action by SEBI or the exchanges recorded in FY26. The ambers are disputes and structure, not conduct: contingent tax demands of ~₹129 cr, ₹78 cr of Karvy auction money awaiting the Supreme Court, and two large holders (NSE, IDBI Bank) that are also part of the market NSDL serves. None has been decided against the company.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
