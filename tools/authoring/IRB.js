// Authoring source for the IRB Infrastructure Developers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Consolidated.
// Method note (street SOTP -> house P/B with SOTP cross-check; peer set): top of IRB.ctx.js. Part A (this file): reported financials.
// Part B: IRB.research.js (part2-6). Usage: node tools/authoring/IRB.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/IRB.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'IRB', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IRB: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./IRB.ctx');
const { fs, path, RD, C, SG, A, F, Q, n0, n1, n2, SH, price, mcap, b, cashPbt26 } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, B = C.balance26, SQ = SG.quarterly, SA = SG.annual;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5);
const qs = [SQ[0], SQ[3], SQ[4]], cash25 = f25.pbtBeforeExc - f25.fvGain, cashBank = B.cash + B.bankBalances, nhai = B.deferredPremium + B.interestOnDeferredPremium;
const opex26 = f26.materials + f26.roadWork + f26.employee + f26.otherExp, ebitda26 = f26.revenue - opex26;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: revenue of ₹${n0(f26.revenue)} cr in FY26, of which ₹${n0(f26.fvGain)} cr was a rise in estimated value, not cash`,
  blocks: [
    { p: `IRB's revenue has been flat for three years: ₹${n0(A.sales[b - 2])} cr in FY24, ₹${n0(f25.revenue)} cr in FY25, ₹${n0(f26.revenue)} cr in FY26. Under the flat line the mix has changed completely. Construction revenue fell ${n0((1 - f26.contractRevenue / f25.contractRevenue) * 100)}% in FY26 as the big road-building jobs for the trusts ended. Toll on the two wholly owned roads rose ${n0((f26.tollIncome / f25.tollIncome - 1) * 100)}%. And a new kind of income appeared: the yearly rise in the estimated value of IRB's trust units, which the accounts count as revenue.` },
    { exhibit: { type: 'table', title: 'Profit and loss as the company reports it (₹ crore)', head: ['', 'FY25', 'FY26', 'What it is'], wide: [3], rows: [
      ['Contract revenue (construction and O&M)', n0(f25.contractRevenue), n0(f26.contractRevenue), 'Building and maintaining roads, mostly for the two trusts'],
      ['Toll income', n0(f25.tollIncome), n0(f26.tollIncome), 'Mumbai-Pune and Ahmedabad-Vadodara'],
      ['**Gain on fair-value measurement**', `**${n0(f25.fvGain)}**`, `**${n0(f26.fvGain)}**`, `**Not cash.** Rise in the valuer's estimate of the Private InvIT units (₹${n0(f26.fvGainTrust)} cr in FY26) and related assets (₹${n0(f26.fvGainOthers)} cr). FY25 covers only the part of the year after the change`],
      ['Dividend and interest from the trusts', n0(f25.invitDividendInterest), n0(f26.invitDividendInterest), 'Cash distributions booked as income'],
      ['Other operating revenue', n0(f25.revenue - f25.contractRevenue - f25.tollIncome - f25.fvGain - f25.invitDividendInterest), n0(f26.electricity + f26.otherOperating), 'Electricity, airport and other'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(f25.revenue)}**`, `**${n0(f26.revenue)}**`, ''] },
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), 'Interest on deposits and loans'],
      ['Finance costs', n0(-f25.finance), n0(-f26.finance), 'Includes interest accrued on the premium owed to NHAI'],
      ['Depreciation and amortisation', n0(-f25.dep), n0(-f26.dep), 'Mostly toll rights written off over the concession; Mumbai-Pune by April 2030'],
      { hl: true, cells: ['**Profit before tax and exceptional items**', `**${n0(f25.pbtBeforeExc)}**`, `**${n0(f26.pbtBeforeExc)}**`, 'FY25 is after a ₹137 cr share of the trust\'s loss (equity method, first nine months)'] },
      ['Exceptional items', n0(f25.exceptional), n0(f26.exceptional), 'FY25: one-off gain on first moving the trust stake to fair value, after deferred tax. FY26: new labour codes'],
      { hl: true, cells: ['**Net profit**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `Tax in FY26 was ₹${n0(f26.tax)} cr, of which only ₹${n0(f26.currentTax)} cr was payable now`] },
      { hl: true, cells: ['**Profit before tax without the fair-value gain**', `**${n0(cash25)}**`, `**${n0(cashPbt26)}**`, 'Our calculation: profit before tax and exceptional items less the gain'] },
    ], source: 'FY26 annual report, consolidated statement of profit and loss and notes 24-27 (audited); GAM Research for the last row' } },
    { h: 'Three things this table shows' },
    { bullets: [
      `**Most of the profit is a valuation estimate.** Of ₹${n0(f26.pbtBeforeExc)} cr of profit before tax and exceptional items in FY26, ₹${n0(f26.fvGain)} cr was the fair-value gain. Without it, IRB earned ₹${n0(cashPbt26)} cr before tax. The gain is real in the sense that an independent valuer signs it and the roads are worth more as traffic grows and debt is repaid; but no cash arrives until the trust pays a distribution or sells a road.`,
      `**Operating profit of ₹${n0(ebitda26)} cr is also flattered.** That is a ${n0(ebitda26 / f26.revenue * 100)}% margin, which no toll-and-construction company earns. Take out the gain and operating profit was ₹${n0(ebitda26 - f26.fvGain)} cr on revenue of ₹${n0(f26.revenue - f26.fvGain)} cr (${n0((ebitda26 - f26.fvGain) / (f26.revenue - f26.fvGain) * 100)}%).`,
      `**Interest takes most of what the roads earn.** Finance costs were ₹${n0(f26.finance)} cr against operating profit without the gain of ₹${n0(ebitda26 - f26.fvGain)} cr. Management expects interest to be ₹150-200 cr lower in FY27 after repayments and refinancing.`,
    ] },
    { pair: [
      { type: 'column', title: 'The mix has changed: less building, more toll, and paper gains', unit: 'Segment revenue (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Toll, own roads', values: [SA[2].botRev, SA[3].botRev].map(Math.round), fmt: 'num' }, { name: 'InvITs & related assets', values: [SA[2].invitRev, SA[3].invitRev].map(Math.round), fmt: 'num' }, { name: 'Construction and O&M', values: [SA[2].consRev, SA[3].consRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report, note 39' },
      { type: 'column', title: 'June quarter: toll and the trusts carried the profit', unit: 'Segment EBITDA (₹ crore)', x: qs.map(q => q.q), series: [{ name: 'Toll, own roads', values: qs.map(q => Math.round(q.botEbitda)), fmt: 'num' }, { name: 'InvITs & related assets', values: qs.map(q => Math.round(q.invitEbitda)), fmt: 'num' }, { name: 'Construction and O&M', values: qs.map(q => Math.round(q.consEbitda)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation; Q4FY26 presentation. Segment detail not gathered for Q2 and Q3FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Last five quarters (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], ['Depreciation', ...last('dep').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. Revenue and operating profit include fair-value gains' } },
    { p: `**Q1FY27 (June 2026) was a good quarter on the reported numbers.** Revenue was ₹${n0(q1.revenue)} cr, little changed from a year earlier, and net profit rose ${n0((q1.pat / q1.patQ1fy26 - 1) * 100)}% to ₹${n0(q1.pat)} cr. Toll on IRB's own roads grew ${n0((q1.tollWos / q1.tollWosQ1fy26 - 1) * 100)}%: Mumbai-Pune ${n1(q1.mumbaiPuneGrowth)}% and Ahmedabad-Vadodara ${n1(q1.ahmedabadVadodaraGrowth)}%. The InvIT segment booked revenue of ₹${n0(q1.seg.invit[0])} cr; the cash IRB received from the two trusts in the quarter was ₹${n0(q1.distTotalIrb)} cr (₹${n0(q1.distPrivateIrb)} cr from the Private InvIT against ₹${n0(q1.distPrivateIrbQ1fy26)} cr a year earlier). Finance costs of ₹${n0(q1.finance)} cr included a one-off ₹${n0(q1.financeOneOff)} cr for refinancing. Construction revenue fell ${n0((1 - q1.seg.construction[0] / SQ[0].consRev) * 100)}% and its EBITDA margin was ${n1(q1.seg.construction[1] / q1.seg.construction[0] * 100)}%, against ${n1(SQ[0].consEbitda / SQ[0].consRev * 100)}% a year earlier.` },
    { callout: '**So what:** read IRB\'s profit in two layers. The cash layer (toll, O&M fees and distributions, less interest) is small but growing quickly as distributions from the trusts rise. The valuation layer is large and depends on a valuer\'s assumptions. We forecast both, show them separately, and value the stock on book value rather than on earnings.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Debt and balance sheet', kicker: 'Balance sheet', title: `Debt and balance sheet: net debt of ₹${n0(q1.netDebt)} cr on the company's count, and ₹${n0(nhai)} cr more owed to NHAI`,
  blocks: [
    { p: `IRB's balance sheet is ₹${n0(B.totalAssets)} cr and has three big blocks on the asset side: toll rights on the two wholly owned roads (₹${n0(B.intangibles)} cr), the stake in the Private InvIT at fair value (₹${n0(B.investJv)} cr), and money due from that trust (₹${n0(B.receivableFromTrust)} cr). Shareholders' equity is ₹${n0(B.equity)} cr, or ₹${n1(B.equity / SH)} a share. The share price of ₹${n2(price)} is ${n2(price / (B.equity / SH))} times that book value.` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore, 31 March 2026)', head: ['', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Toll rights (intangible assets)', n0(B.intangibles), 'What IRB paid or owes for the right to toll Mumbai-Pune and Ahmedabad-Vadodara, less amortisation. Includes the premium owed to NHAI'],
      ['Private InvIT units (51%)', n0(B.investJv), `${n1(B.trustUnits / 1e7)} crore units at the valuer's net asset value. Cost was ₹${n0(B.trustCost)} cr`],
      ['Other investments', n0(B.otherInvestNonCurrent + B.investCurrent), `Mostly Public InvIT units (quoted investments ₹${n0(B.quotedInvestments)} cr)`],
      ['Receivable from the Private InvIT', n0(B.receivableFromTrust), 'Due for construction work and claims; ₹4,224 cr a year earlier. Collection depends partly on claims against NHAI (see Earnings quality)'],
      ['Cash and bank balances', n0(cashBank), 'Cash ₹346 cr and other bank balances ₹1,565 cr'],
      ['Hedge on the dollar notes (derivative asset)', n0(B.derivativeAsset), 'Value of the currency hedges taken against the dollar notes'],
      { hl: true, cells: ['**Total assets**', `**${n0(B.totalAssets)}**`, ''] },
      ['Borrowings', n0(B.borrowingsNonCurrent + B.borrowingsCurrent), `Includes US dollar notes of ₹${n0(B.usdNotes)} cr and deferred premium owed to NHAI of ₹${n0(B.deferredPremium)} cr`],
      ['Other financial liabilities (non-current)', n0(B.otherFinancialLiabNonCurrent), 'Mostly premium payable to NHAI over the life of Ahmedabad-Vadodara'],
      ['Deferred tax liability', n0(B.deferredTaxLiab), 'Includes ₹1,625 cr booked against the December 2024 revaluation gain: tax that would fall due if the units were sold at fair value'],
      { hl: true, cells: ['**Shareholders\' equity**', `**${n0(B.equity)}**`, `₹${n1(B.equity / SH)} a share. About ₹${n0(f25.exceptional)} cr of it came from the December 2024 revaluation`] },
    ], source: 'FY26 annual report, consolidated balance sheet and notes 5, 8, 17, 36. Selected lines' } },
    { h: 'Which debt number to use' },
    { p: `Three figures are quoted for IRB's debt and they differ by ₹9,000 cr. **Screener shows borrowings of ₹${n0(A.borrowings[b])} cr.** That counts everything the accounts call borrowings, including ₹${n0(B.deferredPremium)} cr of premium that NHAI has allowed Ahmedabad-Vadodara to pay later (it carries interest at 2% above the RBI bank rate and is to be repaid from the road's cash surplus by FY35; ₹${n0(B.interestOnDeferredPremium)} cr of interest has accrued). **The company reports net debt of ₹${n0(f26.netDebtCompany)} cr at March 2026 and ₹${n0(q1.netDebt)} cr at June 2026**, ${n2(q1.netDebtToEquity)} times equity. It leaves out the money owed to NHAI and deducts cash, bank balances and the hedge asset. The company does not publish the reconciliation; the lines above account for most of the gap. **We use the company's figure for bank and bond debt, and treat the NHAI premium as a cost of the Ahmedabad-Vadodara road**, because it is paid only out of that road's toll.` },
    { pair: [
      { type: 'column', title: 'Net debt on the company\'s definition', unit: '₹ crore', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [SA[2].netDebt, SA[3].netDebt, q1.netDebt], fmt: 'num' }], labels: 'all', source: 'FY26 annual report; Q1FY27 investor presentation (rounded to ₹100 cr)' },
      { type: 'column', title: 'Borrowings as the accounts show them, including NHAI premium', unit: '₹ crore, 31 March', x: A.labels.slice(-7), series: [{ name: 'Borrowings', values: A.borrowings.slice(-7).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in consolidated balance sheet. FY20 fell when roads moved to the Private InvIT' },
    ] },
    { bullets: [
      `**US dollar notes: ₹${n0(B.usdNotes)} cr (US$${B.usdNotesUsdMn} million at ${B.usdNotesRate}%).** Repayment starts in ${B.usdNotesFirstRepayment}. The notes are hedged; Fitch rates them BB+ and Moody's Ba2. Units of the Private InvIT and shares of the Mumbai-Pune company are pledged to these lenders.`,
      `**Refinancing has cut the cost.** In Q1FY27 Mumbai-Pune's ₹${n0(q1.refinanceMp)} cr of debt was refinanced ${q1.refinanceMpSavingBps} basis points (0.${q1.refinanceMpSavingBps} of a percentage point) cheaper, and the Private InvIT refinanced about ₹${n0(q1.refinanceTrust)} cr at ${q1.refinanceTrustSavingBps} basis points less. The second saving reaches IRB as higher distributions, not lower interest.`,
      `**Ahmedabad-Vadodara is the weak spot.** The road owes NHAI ₹${n0(B.avConcessionFeeTotal)} cr of premium over the concession to 2043. Its debt is rated IND BBB, five notches below IRB's own AA-; Mumbai-Pune's is rated IND AA.`,
      `**Debt in the trusts is not on this balance sheet.** The Private InvIT has its own borrowings, served from its own tolls. IRB carries only the net value of its 51%. That is why the value of the stake moves more than the value of the roads when assumptions change.`,
    ] },
    { callout: `**Our view: the debt is manageable but the balance sheet is less solid than the 0.5 times ratio suggests.** A third of equity is a valuation gain, ₹${n0(B.receivableFromTrust)} cr is a receivable from a related trust, and the main cash-earning road has three and a half years left. Management's target of no net debt by FY30 depends on distributions and asset sales arriving as planned.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./IRB.statements'));

if (require.main === module) {
  const R = require('./IRB.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'IRB', listing: 'NSE: IRB · BSE: 532947', date: '30 September 2026', rating: R.rating, analysts: 'GAM Research — Infrastructure', cover: R.cover, sections: R.sections({ financials, balance, ownershipBase, statements }), statementNotes: R.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${R.rating}`);
}
