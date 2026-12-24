// Authoring source for the Cemindia Projects (CEMPRO, formerly ITD Cementation India) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after CEMPRO.patch.js; company documents).
// Part B (CEMPRO.research.js + part2-6, shared CEMPRO.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/CEMPRO.js  (runs CEMPRO.val.js first; if multiples or finance costs change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CEMPRO.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'CEMPRO', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CEMPRO: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./CEMPRO.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js CEMPRO, then this script again.'); process.exit(0); }
const X = require('./CEMPRO.ctx');
const { RD, C, A, F, V, S, SQ, n0, n1, b, GD, GDM, epsMgmtDebt, tpMgmtDebt, Q1, FY26 } = X;
const SCR = S.tables.ratios, RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const ix = l => A.labels.indexOf(l);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ppt: 'Cemindia investor presentations (Apr, Jul and Aug 2026) and results calls' };
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const B = FY26.balance, R = FY26.related, intShare = i => A.interest[i] / A.ebitda[i] * 100;
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const owed = B.tradeReceivables + B.contractAssets;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.5 times in six years; margin rebuilt from 8% to 10%; profit up from ₹16 cr to ₹598 cr',
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY20')])} cr in FY20 and ₹${n0(A.sales[b])} cr in FY26: ${n1(cagr(A.sales[ix('FY20')], A.sales[b], 6))}% a year, and ${n1(cagr(A.sales[ix('FY22')], A.sales[b], 4))}% a year since FY22, as the order book doubled from ₹9,993 cr (March 2019) to ₹19,918 cr (March 2024). EBITDA before other income was ₹${n0(A.ebitda[b])} cr. The margin was ${n1(A.ebitdaMargin[ix('FY21')])}-${n1(A.ebitdaMargin[ix('FY23')])}% in FY21-23, ${n1(A.ebitdaMargin[ix('FY25')])}-${n1(A.ebitdaMargin[ix('FY24')])}% in FY24-25 and ${n1(A.ebitdaMargin[b])}% in FY26. Finance costs took ${Math.round(intShare(ix('FY21')))}% of EBITDA in FY21 and ${Math.round(intShare(b))}% in FY26, so profit grew much faster than revenue: net profit was ₹${n0(A.pat[ix('FY21')])} cr in FY21, ₹${n0(A.pat[ix('FY23')])} cr in FY23 and ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}) in FY26. FY26 profit rose 60% on 9% more revenue. Part of that was not repeatable: about ₹150 cr of old claims, a ₹53 cr currency gain and provisions released on finished metro jobs (see earnings quality).` },
    { p: 'Our history starts in FY20. The company kept December year-ends until 2017 and then reported one 15-month period to March 2019; we leave those out so that every year in the model is twelve months to March.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,728 cr (FY21) to ₹10,061 cr (FY26)', unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹16 cr (FY21) to ₹598 cr (FY26)', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: about 8% in FY21-23, 10.1% in FY26', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co },
      { type: 'column', title: 'Finance costs: 65% of EBITDA in FY21, 21% in FY26', unit: 'Finance costs ÷ EBITDA (%)', x: A.labels, series: [{ name: 'Share of EBITDA', values: A.labels.map((_, i) => Math.round(intShare(i))), fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the growth is real and so is the better margin, but FY26 is a flattering base. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} for FY27-29E and EBITDA margins before other income of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}. Management guides to 25% growth in FY27; Q1 grew 6% and the largest new orders start only in the second half, so we are below it for FY27E and at 20-25% after. **Two EBITDA margins appear in this report.** The company counts other income in EBITDA (11.9% in FY26, 10.5% in Q1FY27, and guidance of 10-10.5%); Screener and our model do not (10.1% in FY26 and in Q1FY27). We say which one we mean each time.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns are high because clients and suppliers fund the work; growth of 25% will test that',
  blocks: [
    { p: `Over FY20-26 Cemindia made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of cash from operations (Screener, before interest paid), spent ₹${n0(A.cumulative.capex)} cr on plant and paid ₹${n0(A.cumulative.dividends)} cr of dividends. Heavy-civil work needs equipment (tunnel-boring machines, piling rigs, barges, cranes): capex was ₹${n0(A.capex[b])} cr in FY26 and management plans ₹350-400 cr in FY27, more if a job needs special plant. Return on capital employed was ${SCR.rows['ROCE %'][0]}% in FY20, ${SCR.rows['ROCE %'][3]}% in FY23 and ${SCR.rows['ROCE %'][6]}% in FY26; return on equity was ${n1(A.roe[b])}%. The dividend is small: ₹${FY26.dps} a share for FY26, ${Math.round(FY26.dps / FY26.eps * 100)}% of EPS.` },
    { pair: [
      { type: 'column', title: 'Operating cash against profit: FY25 was the weak year', unit: '₹ crore (consolidated)', x: A.labels, series: [{ name: 'Net profit', values: A.pat, fmt: 'num' }, { name: 'Cash from operations', values: A.cfo, fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow; interest paid is shown in financing)' },
      { type: 'line', title: 'ROCE: 10% in FY21, 33% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations (before interest paid)', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Finance costs charged', n0(sumR('interest', 'FY21', 'FY23')), n0(sumR('interest', 'FY24', 'FY26')), n0(sumR('interest', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after finance costs, capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('interest', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (consolidated)' } },
    { callout: `**The capital question, and what our engine does with it.** On Screener's balance sheet operating working capital was about ${Math.round(F.owcPct)}% of FY26 revenue, because trade payables (₹${n0(B.tradePayables)} cr) and client advances (₹${n0(B.contractLiabilities)} cr) fund most of the receivables and unbilled work. The company's own measure, which leaves out some of those liabilities, was ${Q1.nwcDays} days of revenue at June 2026, and it guides to ${Q1.guidance.nwcDays} days. Our engine holds the ${Math.round(F.owcPct)}% ratio for every forecast year. The effect: free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and gross debt falls from ₹${n0(GD[0])} cr to about ₹${n0(GD[3])} cr by March 2029. Management says the opposite: gross debt will rise 10-25% for 25% revenue growth. If debt instead grows at half the pace of revenue (to about ₹${n0(GDM[3])} cr), EPS would be ₹${n1(epsMgmtDebt[0])} / ${n1(epsMgmtDebt[1])} / ${n1(epsMgmtDebt[2])} against our ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, and the target on the same multiple ₹${n0(tpMgmtDebt)} against ₹${n0(V.tp)}. We have not changed inputs to hide this; our EPS for FY28-29E is a little too high for that reason.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(owed)} cr owed by clients or unbilled, against ₹${n0(B.netWorth)} cr of net worth; two-thirds of receivables are from the owner's group`,
  blocks: [
    { p: `At 31-Mar-2026 total assets were ₹${n0(B.totalAssets)} cr. **Contract assets** (work done and booked as revenue but not yet billed) were ₹${n0(B.contractAssets)} cr, up from ₹${n0(B.contractAssetsPrev)} cr a year earlier, and **trade receivables** ₹${n0(B.tradeReceivables)} cr (₹${n0(B.tradeReceivablesPrev)} cr). Together they are ${n1(owed / B.netWorth)} times net worth. Of the receivables, ₹${n0(R.receivablesAdani)} cr (${Math.round(R.receivablesAdani / B.tradeReceivables * 100)}%) was due from Adani group companies, ₹${n0(R.receivableArtl)} cr of it from the Ganga Expressway company. On the other side were trade payables of ₹${n0(B.tradePayables)} cr and contract liabilities (mostly client advances) of ₹${n0(B.contractLiabilities)} cr, of which ₹${n0(R.contractLiabilitiesAdani)} cr came from the group. Borrowings were ₹${n0(B.grossDebt)} cr, mostly short-term; cash was ₹${n0(B.cash)} cr and other bank balances (largely margin money) ₹${n0(B.otherBank)} cr.` },
    { pair: [
      { type: 'column', title: 'Gross debt: flat near ₹1,000 cr while revenue doubled', unit: 'Borrowings (₹ crore; Screener)', x: A.labels, series: [{ name: 'Borrowings', values: A.borrowings, fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Debt ÷ equity: 0.62x (FY23) to 0.42x (FY26)', unit: 'Borrowings ÷ net worth (x)', x: A.labels, series: [{ name: 'Debt ÷ equity', values: A.debtEquity.map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      { hl: true, cells: ['**Gross debt**', ...L5.map(l => `**${n0(A.borrowings[ix(l)])}**`), `**${n0(GD[1])}**`, `**${n0(GD[2])}**`] },
      ['Cash and bank balances, incl. margin money (Screener)', ...L5.map(l => n0(A.cash[ix(l)])), 'held flat', 'held flat'],
      ['Net debt, company definition (bank balances not deducted)', '', '', '', '', n0(B.netDebtCompany), '', ''],
      ['Debtor days (Screener)', ...L5.map(l => A.debtorDays[ix(l)]), '', ''],
    ], source: 'Screener.in (consolidated); Cemindia presentation of 20-Aug-2026 (net debt; ₹700 cr at Jun-2026); GAM estimates for Mar-27E/28E (working capital held at FY26\'s share of revenue and cash held flat, so surplus cash flow repays debt; management expects debt to rise)' } },
    { callout: `**Risks on the asset side:** (1) the auditor's one key audit matter is the estimate of contract revenue and cost, which is what contract assets rest on; they grew ₹${n0(FY26.contractAssetsIncrease)} cr in FY26, more than net profit; (2) ₹${n0(R.receivablesAdani)} cr of receivables is with related parties, described in the accounts as unsecured and interest-free unless specified; (3) claims against the company not acknowledged as debt were ₹${n0(B.contingentClaims)} cr (₹${n0(B.contingentClaimsPrev)} cr a year earlier), disputed tax ₹${n0(B.contingentTax)} cr and guarantees for joint operations ₹${n0(B.jvGuarantees)} cr; (4) current provisions rose from ₹${n0(B.provisionsCurrentPrev)} cr to ₹${n0(B.provisionsCurrent)} cr, including warranty provisions; (5) the company restated its own net-debt series between April and August 2026 (March 2026: ₹430 cr, then ₹${n0(B.netDebtCompany)} cr). We use the later figures.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: an Adani group company holds 67.46% after buying out the Thai parent and an open offer',
  blocks: [
    { pair: [
      { type: 'line', title: 'FII, DII and public holdings all stepped down in the June 2025 quarter', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 46.64% (Italian-Thai) to 67.46% (Renew Exim)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./CEMPRO.research');
  const report = {
    symbol: 'CEMPRO', listing: 'NSE: CEMPRO · BSE: 509496', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
