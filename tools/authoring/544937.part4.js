// NSE (544937) report, part 4: moat scorecard, Q1FY27, earnings quality, ownership, governance.
// Every claim about regulators, courts, the auditor or managers is in company.json governanceClaims with its source wording.
const X = require('./544937.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26 } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'colo', 'tap', 'glitches', 'litigation', 'auditor', 'kmpExits', 'sellers'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding.sep26pre;
const settledCr = C.settlements.reduce((s, x) => s + x.amountCr, 0);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A liquidity moat in cash, futures and indices; in weekly options it now competes',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Liquidity network effect', '5', `${FY26.share.cash}% of cash turnover and ${FY26.share.fut}% of equity futures (FY26): traders go where the other traders are, and no rival has broken that in cash or futures`],
      ['Licence and regulation', '4', 'Stock exchanges and clearing corporations need SEBI recognition; only two run national equity derivatives (NSE, BSE). Regulation also caps fees and sets product rules'],
      ['Index brand (Nifty)', '5', `${P.niftyIndices} Nifty indices; ₹${P.passiveAumLakhCr} lakh cr of Indian passive funds track them; index licensing +${Math.round((Q1.licensing / 37.80 - 1) * 100)}% in Q1FY27`],
      ['Weekly index options', '2', `Share of premium ${C.annualKpis.map(k => `${k.optShare}%`).join(' → ')} → ${Q1.share.optPremium}% (FY24 to Q1FY27): once each exchange got its own expiry day, liquidity proved splittable`],
      ['Technology and colocation', '4', `${P.racks} colocation racks; clearing for other exchanges; but technical glitches carry SEBI penalties (see governance)`],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 (model) with ~₹26,900 cr of own cash and no debt`],
    ], source: 'RHP and abridged prospectus; GAM Research' } },
    { callout: '**Verdict: wide moat, but narrower where the money is.** In cash, futures, indices and data NSE is close to unassailable. In weekly index options, ~60% of revenue, SEBI\'s rules handed BSE its own expiry day and BSE has used it: the moat there is a market leader\'s head start, not a monopoly (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}%, profit +${n1(Q1.patGrowth)}%, normalised EBITDA margin ${(Math.round(Q1.normEbitdaMargin*10)/10)}%`,
  blocks: [
    { p: `Restated Q1FY27 (Apr-Jun 2026, in the RHP dated 10-Sep-2026): revenue from operations ₹${n0(Q1.revenue)} cr (+${Q1.revenueGrowth}%), transaction charges ₹${n0(Q1.txn)} cr (+${Math.round((Q1.txn / C.q1fy26.txn - 1) * 100)}%) on cash ADTV +${Math.round((Q1.adtv.cash / Q1.adtvPrev.cash - 1) * 100)}% and options premium ADTV +${Math.round((Q1.adtv.premium / Q1.adtvPrev.premium - 1) * 100)}%, futures ADTV −${Math.round((1 - Q1.adtv.fut / Q1.adtvPrev.fut) * 100)}%. Other income ₹${n0(Q1.otherIncome)} cr (Q1FY26 ₹${n0(C.q1fy26.otherIncome)} cr included ₹131.9 cr of interest on a tax refund). Employee costs +23% (headcount ${P.employees}); IT vendor and software costs +25-31%. Profit ₹${n0(Q1.pat)} cr (+${n1(Q1.patGrowth)}%), EPS ₹${n2(Q1.eps)}; Q1FY26 had ₹112 cr of profit from discontinued operations. One-offs in Q1FY27: a ₹${n1(Q1.igxGain)} cr gain on selling IGX shares and a ₹${n1(Q1.labourCodeReversal)} cr gratuity write-back.` },
    { p: '**Guidance known on 30-Sep-2026:** none. The RHP gives no forecasts and NSE held no earnings call before listing; its first results as a listed company (Q2FY27) were due after our as-of date.' },
    { pair: [
      { type: 'column', title: 'Quarterly revenue (Q3FY26 derived)', unit: 'Revenue from operations (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; Q3FY26 = FY26 less the other three quarters (GAM)' },
      { type: 'column', title: 'Quarterly profit: one-offs make Q2FY26 the low point', unit: 'Net profit (₹ crore)', x: 'Q.labels', series: [{ name: 'Net profit', ref: 'Q.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: real cash and a clean balance sheet, but one-offs in every year and members\' money on the books',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['One-offs', `FY26 profit includes a ₹${n0(FY26.settlementFees)} cr SEBI settlement charge, a ₹${n0(FY26.labourCode)} cr labour-code charge, a ₹${n0(FY26.nsdlGain)} cr gain on the NSDL sale, ₹${n0(FY26.taxRefundInterest)} cr of tax-refund interest and ₹${n0(FY26.discontinued)} cr from discontinued operations. NSE's normalised PBT was ₹${n0(FY26.normPbt)} cr against reported ₹${n0(FY26.pbtCont)} cr`, 'AMBER'],
      ['Members\' money', `Cash includes ₹${n0(FY26.marginMoney)} cr of members' margins and settlement obligations and ₹${n0(FY26.coreSgf)} cr of Core SGF; cash from operations moves with them (₹${n0(FY26.cfo)} cr in FY26). We take them out of net cash`, 'AMBER'],
      ['Other income', `₹${n0(FY26.otherIncome)} cr in FY26 (investment income ₹${n0(FY26.investmentIncome)} cr, including fair-value gains on funds); plus ₹${n0(FY26.incomeOnInvestments)} cr of income on operating investments inside revenue`, 'AMBER'],
      ['Settlement provisions', `Recognised when NSE applied to settle (₹1,391 cr in FY26 for colocation and dark fibre, ₹100 cr in FY23) and paid on SEBI's acceptance (₹715 cr on 31-Jul-2026)`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'AMBER'],
      ['Quarterly history', 'NSE was unlisted: Screener has no Dec-2025 quarter; we derive it from the annual figures (patch file)', 'AMBER'],
    ], source: 'RHP MD&A and non-GAAP reconciliations (pp.407-420), restated balance sheet (pp.315-316), risk factors; GAM Research' } },
    { callout: `**EPS: one number, two bases.** Reported FY26 EPS was ₹${n2(A.eps[b])}; on NSE's normalised PBT taxed at the reported rate it is ~₹${n2(X.normEps26)}. Trailing (FY26 + Q1FY27 − Q1FY26) EPS is ₹${n2(X.ttmEps)} reported and ~₹${n2(X.ttmNormEps)} normalised, so the 30-Sep price is ${n1(X.trailingPe)}x and ${n1(X.trailingNormPe)}x trailing. Our valuation uses forecast EPS, which carries no one-offs: ${n1(X.peNow)}x FY28E and ${n1(X.peSep)}x Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `NSE has no promoter. Before the IPO (8-Sep-2026) the largest holders were LIC ${SH.lic}%, Temasek's Aranda Investments ${SH.aranda}%, StockHolding (an IFCI subsidiary) ${SH.shcil}%, SBI Capital Markets ${SH.sbicaps}%, Mahagony ${SH.mahagony}%, SBI ${SH.sbi}%, PI Opportunities ${SH.pi}%, Crown Capital ${SH.crown}% and the four state general insurers ~${n1(SH.gic + SH.nic + SH.nia + SH.oic)}% together; individual investor R.K. Damani held ${SH.rkDamani}%. The 20 holders of 1% or more had ${SH.top20}%; there were ${n0(SH.publicHolders)} public shareholders. ${CL('sellers').claim} ${C.shareholding.note}` },
  { callout: '**Overhang.** Most large holders are state-owned financial institutions and private-equity or sovereign funds that held NSE for years at a very low cost (SBI\'s weighted average cost is ₹0.80 a share, the state general insurers ₹0.32-0.50; abridged prospectus). The IPO was their first exit route; further sales once lock-ins end are likely (our view).' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A SEBI-supervised board and no promoter, but a long record of regulatory cases settled for ~₹2,270 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (RHP)', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role]), source: 'Abridged prospectus pp.16-17' } },
    { exhibit: { type: 'table', title: 'SEBI settlements paid or agreed', head: ['Date', 'Matter', '₹ crore'], wide: [1], rows: C.settlements.map(s => [s.date, s.what, n1(s.amountCr)]), source: 'RHP pp.~35-36, 411, notes 28.2 and 34; settlement is not an admission of the allegations' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board and ownership', 'GREEN', CL('board').claim],
      ['Colocation and dark fibre', 'AMBER', CL('colo').claim],
      ['TAP matter', 'AMBER', CL('tap').claim],
      ['Technology incidents', 'AMBER', CL('glitches').claim],
      ['Litigation', 'AMBER', CL('litigation').claim],
      ['Audit', 'AMBER', CL('auditor').claim],
      ['Management changes', 'AMBER', CL('kmpExits').claim],
    ], source: 'RHP and abridged prospectus (10-Sep-2026); GAM Research' } },
    { callout: `**Overall: AMBER.** The structure is sound: no promoter, public-interest directors, SEBI approval for directors and key managers. But NSE has paid or agreed ~₹${n0(settledCr)} cr in SEBI settlements in the cases listed above, mostly for the colocation and dark-fibre matters, where SEBI alleged that some members got preferential access. Those cases are now settled (the Supreme Court disposed of SEBI's dark-fibre appeals on 3-Sep-2026; the colocation appeals' disposal was pending at the RHP date). SEBI's newer penalty framework for market-infrastructure institutions makes future glitches and lapses costlier.` },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
