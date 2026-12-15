// Travel Food Services report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about the promoters, related parties, courts or the auditor is in company.json governanceClaims with its source wording.
const X = require('./TRAVELFOOD.ctx');
const { C, D, F, n0, n1, pc, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'caro', 'sspMalaysia', 'kapurRpt', 'pledge', 'promoterSales', 'litigation', 'compounding', 'interse'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const SHP = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real moat in winning and running airport contracts, but every contract has an end date',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Captive locations', '4', 'Passengers airside have few alternatives and fixed time; high prices stick. But the location belongs to the airport, not to TFS'],
      ['Tender track record and scale', '4', `Renewal rate 93.94% since 2009 (RHP); ${FY26.retentionPct}% in FY26; 26% of airport QSR and 45% of lounges (CRISIL); 145 brands to offer an operator`],
      ['Relationships with operators', '3', 'Joint ventures with Adani (Semolina) and GMR (GHL) keep TFS inside the two biggest private airport groups, but on a minority stake'],
      ['Lounge network', '3', 'Contracts with banks and card networks across 39 lounges; a platform (EATS) that sells lounge access. Lounge volumes depend on card programmes'],
      ['Contract duration', '2', 'Average 8.4 years; top five airports had 3.47 years left at Mar-2025; Delhi T3 already moved to a 30% venture'],
      ['Returns on capital', '5', `ROE ~35% (FY26, Screener) with little capex: the airport puts up the building`],
    ], source: 'RHP; AR FY26; company decks; CRISIL via the company; Screener.in; GAM Research' } },
    { callout: '**Verdict: a moat around the operator, not around the profits.** TFS is the operator airports most often choose, and it keeps winning. But each win is a fixed-term contract re-priced at every tender, and the privatised airports now take the majority of the profit through joint ventures. That caps the margin and makes the long-term multiple lower than for a brand owner (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueGrowthPct}% on new contracts, EBITDA +${Q1.ebitdaGrowthPct}%, margin −${Math.abs(Q1.marginChangeBps)} bp on opening costs`,
  blocks: [
    { p: `Results on 13-Aug-2026 (consolidated): revenue ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowthPct}%); EBITDA ₹${n1(Q1.ebitda)} cr (+${Q1.ebitdaGrowthPct}%), margin ${n1(Q1.marginPct)}% (−${Math.abs(Q1.marginChangeBps)} bp) on pre-opening and staff costs at Noida (opened 15-Jun-2026), Cochin and Delhi T1/T2; net profit ₹${n1(Q1.pat)} cr (+${Q1.patGrowthPct}%), helped by a ₹${n1(Q1.gstWriteBack)} cr GST write-back in other income. System-wide sales +${Q1.systemGrowthPct}% to ₹${n0(Q1.systemSales)} cr: LFL only ${Q1.lflPct}% (traffic flat; ~${Q1.lflExDisruptedPct}% excluding Mumbai, Guwahati and South India, hit by West Asia and runway work), net contract gains ${Q1.netContractGainsPct}%. Kotak had expected revenue growth of 14%.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => g.what).join('. ')}. There is no numeric revenue or margin guidance.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue and EBITDA (company basis)', unit: '₹ crore; FY25 quarters exclude Semolina', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }, { name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'none', source: 'Company decks' },
      { type: 'line', title: 'EBITDA margin fell back in Q1FY27', unit: 'EBITDA ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 30, max: 45, source: 'Company decks' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: real cash, but read the lease accounting and the other income',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ₹${n0(FY26.cfo)} cr, ${Math.round(FY26.cfo / FY26.ebitda * 100)}% of EBITDA in FY26 (FY25 ~93%); receivables rose ₹${n0(FY26.receivablesRise)} cr to ₹${n0(FY26.receivables)} cr`, 'AMBER'],
      ['Leases (Ind AS 116)', `EBITDA excludes ₹${n1(FY26.leasePayments)} cr of minimum-guarantee lease payments (shown as depreciation and interest). After them, FY26 EBITDA would be ~₹${n0(FY26.ebitda - FY26.leasePayments)} cr (30%). Variable fees (₹${n0(FY26.variableRentAndShortLeases)} cr) stay in expenses`, 'AMBER'],
      ['Other income', `₹${n1(FY26.otherIncomeExJv)} cr in FY26 incl. ₹${n1(FY26.oi.fxGain)} cr FX gain and ₹${n1(FY26.oi.writeBacks)} cr of write-backs; Q1FY27 had a ₹${n1(Q1.gstWriteBack)} cr GST write-back`, 'AMBER'],
      ['Joint ventures', `₹${n1(FY26.jvShare)} cr (11% of PBT); Screener puts it in other income. Semolina has paid no visible dividend (our inference from its book value)`, 'AMBER'],
      ['One-offs in finance cost', `₹${n1(FY26.goaInterestOneOff)} cr interest on the disputed Goa fee and ₹${n1(FY26.taxInterest)} cr interest on taxes in FY26`, 'GREEN'],
      ['Auditor', `${CL('auditor').claim}`, 'AMBER'],
    ], source: 'AR FY26 (pp.214-222, 242, 252-264); Q1FY27 deck; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS after minorities on 13.17 crore shares: ₹${n2(X.A.eps[X.b])} for FY26 (₹33.42 diluted). Screener's "Net Profit" (₹452 cr) is before minorities; ours is ₹441 cr. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on FY26 EPS; our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};
function n2(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters held ${SHP.jun26.promoters}%: SSP Asia Pacific Holdings 50.01% and the Kapur Family Trust 36.18% (split at Mar-2026). Indian institutions held ${SHP.jun26.dii}% (mutual funds 7.24% at Mar-2026), foreign investors ${SHP.jun26.fii}%. ${CL('promoterSales').claim} ${CL('pledge').claim}` },
  { callout: `**The float has to grow.** ${SHP.mps} Promoters can sell through offers for sale, block deals or a new issue; the lock-in on their minimum 20% runs for 18 months from allotment, to about Jan-2027 (RHP); the rest of their shares have been free since about Jan-2026. About 11.2% of the company is ~₹${n0(0.1119 * X.mcap)} cr at the 30-Sep price. That supply is a known overhang (our view).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean audit opinion and no pledges, but a small board, related-party loans to a promoter-controlled associate and a forced float increase',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 pp.87-89' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'AMBER', CL('board').claim],
      ['Related parties: SSP Malaysia', 'AMBER', CL('sspMalaysia').claim],
      ['Related parties: Kapur-family entities', 'GREEN', CL('kapurRpt').claim],
      ['Promoter pledge and selling', 'GREEN', `${CL('pledge').claim} ${CL('promoterSales').claim}`],
      ['Audit', 'AMBER', `${CL('auditor').claim} ${CL('caro').claim}`],
      ['Litigation and enquiries', 'AMBER', CL('litigation').claim],
      ['Compliance', 'AMBER', CL('compounding').claim],
      ['Two promoters', 'AMBER', `${CL('interse').claim} SSP is TFS's holding company and also owns 50.1% of SSP Malaysia and 51% of the Hong Kong lounges, so it sits on both sides of some dealings.`],
    ], source: 'AR FY26 (25-Aug-2026); RHP (1-Jul-2025); BSE shareholding patterns; GAM Research' } },
    { callout: '**Overall: AMBER.** We found no pledge, no promoter selling after the IPO and a clean audit opinion. The flags are structural: a six-member board with the legal minimum of independents, ₹144 cr owed by an SSP-controlled associate with negative net worth, CARO remarks on late repayments by Semolina, a CBI enquiry the RHP says went quiet in 2022, and a float that must rise to 25%. Words such as "alleged" or "the notice says" apply to every claim from a court or agency; none has been decided against the company.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
