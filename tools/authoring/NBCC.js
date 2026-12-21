// Authoring source for the NBCC (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after NBCC.patch.js; Annual Report FY26).
// Part B (NBCC.research.js + part2-6, shared NBCC.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/NBCC.js  (runs NBCC.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NBCC', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'NBCC.json');
if (require.main === module && require('./NBCC.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js NBCC, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RI = SCR.periods.map((p, i) => /^Mar \d{4}$/.test(p) ? i : -1).filter(i => i >= 0), RL = RI.map(i => 'FY' + SCR.periods[i].slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, AS = MOD.forecast.assumptions, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'NBCC Annual Report 2025-26 (consolidated notes)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], L7 = A.labels.slice(-7), SA7 = L7.map(l => SG.annual.find(a => a.fy === l));
const B = CO.fy26.balance, FY = CO.fy26, Q1 = CO.q1fy27, OI = FY.otherIncomeBreakup;
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];
const sy = l => SG.annual.find(a => a.fy === l);
const excSum = L5.reduce((s, l) => s + sy(l).exceptional, 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue grew ${n1(cagr(A.sales[ix('FY21')], A.sales[b], 5))}% a year from FY21 to FY26; EBITDA margin rose from 1.9% to about 5%`,
  blocks: [
    { p: `NBCC's revenue is mostly the cost of buildings it gets built for clients, plus its fee. It reached ₹${n0(A.sales[ix('FY19')])} cr in FY19, fell to ₹${n0(A.sales[ix('FY21')])} cr in FY21 (the pandemic year), and has grown every year since: ₹${n0(A.sales[b])} cr in FY26, ${n1(cagr(A.sales[ix('FY21')], A.sales[b], 5))}% a year over five years, though only +${n1(A.salesGrowth[b])}% in FY26. EBITDA before other income was ${n1(A.ebitdaMargin[ix('FY20')])}% of revenue in FY20 and ${n1(A.ebitdaMargin[ix('FY21')])}% in FY21; it was ${n1(A.ebitdaMargin[ix('FY24')])}%, ${n1(A.ebitdaMargin[b - 1])}% and ${n1(A.ebitdaMargin[b])}% in FY24-26. Net profit after minorities rose from ₹${n0(A.pat[ix('FY21')])} cr (EPS ₹${A.eps[ix('FY21')].toFixed(2)}) to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY21')])} cr in FY21, ₹${n0(A.sales[b])} cr in FY26`, unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `Net profit after minorities: ₹${n0(A.pat[ix('FY20')])} cr in FY20, ₹${n0(A.pat[b])} cr in FY26`, unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `Two lines besides the operating margin matter. **Other income** before exceptional items was ₹${n0(FY.otherIncome)} cr in FY26 (₹${n0(FY.otherIncomePrev)} cr in FY25), a third of profit before tax. Most of it is interest: NBCC earned ₹${n0(OI.bankInterestGross)} cr on bank deposits, passed ₹${n0(OI.bankInterestPassedToClients)} cr to the clients whose money it was, and kept ₹${n0(OI.bankInterestKept)} cr; it also earned ₹${n0(OI.clientAndSeedInterest)} cr from clients and on seed money lent to stalled housing projects, and ₹${n0(OI.contractorAdvanceInterest)} cr on advances to contractors. FY26 also had a ₹${n0(OI.assetSale)} cr gain on selling a plot in Noida. **Exceptional items** have appeared in each of the last five years: −₹${n0(-sy('FY22').exceptional)} cr, −₹${n0(-sy('FY23').exceptional)} cr, −₹${n0(-sy('FY24').exceptional)} cr and −₹${n0(-sy('FY25').exceptional)} cr in FY22-25, mostly provisions on NBCC's own real-estate projects, and +₹${n0(sy('FY26').exceptional)} cr in FY26, when a write-down of its Kochi housing stock was reversed after the Supreme Court recalled an order. Screener shows them inside other income, which is why its other income was only ₹${n0(A.otherIncome[ix('FY23')])} cr in FY23 and ₹${n0(A.otherIncome[b])} cr in FY26.` },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${n1(A.ebitdaMargin[ix('FY20')])}% in FY20, about 5% in FY24-26`, unit: 'Consolidated EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: SRC.co },
      { type: 'stacked', title: 'Where profit before tax comes from', unit: '₹ crore', x: L7, series: [{ name: 'EBITDA less depreciation and interest', values: L7.map(l => Math.round(A.ebitda[ix(l)] - A.dep[ix(l)] - A.interest[ix(l)])), fmt: 'num' }, { name: 'Other income before exceptional items', values: SA7.map(a => a.otherIncomeNormal), fmt: 'num' }, { name: 'Exceptional items', values: SA7.map(a => a.exceptional), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated); exceptional items for FY25-26 from the Annual Report FY26' },
    ] },
    { callout: `**Our view:** EPS before exceptional items grew from ₹${sy('FY22').epsBefore.toFixed(2)} in FY22 to ₹${sy('FY26').epsBefore.toFixed(2)} in FY26 (reported: ₹${A.eps[ix('FY22')].toFixed(2)} to ₹${A.eps[b].toFixed(2)}, helped in FY26 by the reversal). We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, both below what management guides, and EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} with no exceptional items.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capital: little of its own is needed, but only ${Math.round(sumR('cfo', 'FY22', 'FY26') / sumR('pat', 'FY22', 'FY26') * 100)}% of FY22-26 profit arrived as operating cash`,
  blocks: [
    { p: `NBCC manages projects; contractors build them. Fixed assets were ₹${n0(A.fixedAssets[ix('FY24')])} cr until FY24 and ₹${n0(A.fixedAssets[b])} cr at March 2026 after it bought office space (capex ₹${n0(FY.cashflow.capexPrev)} cr in FY25). Over FY15-26 it made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash on Screener's count. The recent years are weaker: operating cash was −₹${n0(-A.cfo[ix('FY23')])} cr in FY23, −₹${n0(-A.cfo[ix('FY24')])} cr in FY24, ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b])} cr in FY26, because clients' advances were spent on their projects and receivables grew. In FY26 trade receivables rose by ₹${n0(-FY.cashflow.receivablesChange)} cr and trade payables by ₹${n0(FY.cashflow.payablesChange)} cr: NBCC pays its contractors when the client pays it, so the two usually move together.` },
    { pair: [
      { type: 'column', title: 'Operating cash follows client money, not profit', unit: '₹ crore (consolidated)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `ROCE: ${SCR.rows['ROCE %'][RI.at(-1)]}% in FY26 on a small capital base`, unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RI.map(i => SCR.rows['ROCE %'][i]), fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax; profit includes interest kept on client money)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit after minorities', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (consolidated). Operating cash on Screener\'s count is before interest received (₹214 cr in FY26), which the company shows under investing' } },
    { callout: `**The capital question is changing.** Return on equity was ${n1(A.roe[b])}% in FY26 and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts, far above our ${n1(MOD.forecast.dcf.ke)}% cost of equity, because the business runs on clients' money. But NBCC is now putting its own money into property: about ₹1,374 cr for one tower at Bharat Business Park (bought in April 2026, to be paid over two years), ₹221 cr already paid for land at Ghitorni, and a land bank of ₹${n0(B.landBank)} cr. Against that, the cash management calls its own was ₹939 cr in December 2025. We put capex at ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr, so free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr. The dividend was ₹${FY.dividend.total.toFixed(2)} a share for FY26 (${FY.dividend.payoutPct}% of profit).` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(B.bankTotal)} cr in the bank, of which the company calls about ₹939 cr its own`,
  blocks: [
    { p: `At 31-Mar-2026 NBCC had total assets of ₹${n0(B.totalAssets)} cr, net worth of ₹${n0(B.equityOwners)} cr and no borrowings. **Most of the cash belongs to clients.** Bank balances and deposits were ₹${n0(B.bankTotal)} cr (₹${n0(B.bankTotalPrev)} cr a year earlier). Of that, ₹${n0(B.heldForClients)} cr sat in separate accounts held for clients, and the rest is largely matched by what NBCC owes: advances from clients of ₹${n0(B.clientAdvances)} cr, deposits and retention money from contractors of ₹${n0(B.depositsFromContractors)} cr, and trade payables of ₹${n0(B.tradePayables)} cr against trade receivables of ₹${n0(B.tradeReceivables)} cr. Management said on its February 2026 call that "our own cash is in the vicinity of ₹939 crores on consolidated basis, and on the standalone basis, it is ₹244 crores"; in August it gave ₹666 cr for 30 June 2026 without saying which basis. We count ₹939 cr as the company's cash and treat the rest as working capital.` },
    { pair: [
      { type: 'column', title: 'Cash on the balance sheet and advances from clients', unit: '₹ crore at year end', x: L7, series: [{ name: 'Cash and bank balances', values: SA7.map(a => a.cash), fmt: 'num' }, { name: 'Advances from clients', values: SA7.map(a => a.clientAdvances), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
      { type: 'column', title: `Trade receivables: ₹${n0(sy('FY25').receivables)} cr to ₹${n0(sy('FY26').receivables)} cr in FY26`, unit: '₹ crore at year end', x: L7, series: [{ name: 'Trade receivables', values: SA7.map(a => a.receivables), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '0', '0'],
      ['Cash and bank balances (incl. client money)', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Advances from clients', ...L5.map(l => n0(sy(l).clientAdvances)), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(sy(l).payables)), '', ''],
      { hl: true, cells: ['**Net treasury in our model** (own cash + seed money)', '', '', '', '', `**${n0(TRE0)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (consolidated); ${SRC.ar}; management (own cash, February 2026 call); GAM estimates. Net treasury at Mar-26 = own cash ₹939 cr + seed money lent to stalled projects ₹${n0(B.seedMoney.total)} cr` } },
    { callout: `**What to watch on the asset side:** (1) **Seed money.** NBCC has lent ₹${n0(B.seedMoney.amrapali)} cr to the court-run Amrapali projects; it was due on 31-Mar-2026 and the date was moved to ${B.seedMoney.amrapaliDue.split(' (')[0]}. (2) **Receivables** rose ${Math.round((B.tradeReceivables / B.tradeReceivablesPrev - 1) * 100)}% in FY26 on revenue growth of ${n1(A.salesGrowth[b])}%; payables rose with them. (3) **Own real estate.** Inventories are ₹${n0(B.inventories)} cr (land ₹${n0(B.landBank)} cr); cumulative provisions on the Green View housing project in Gurugram, which was found structurally unsafe and is being rebuilt, are ₹${n0(B.greenViewCumulative)} cr. (4) **Claims.** Claims against the company not acknowledged as debt were ₹${n0(B.contingentClaims)} cr (₹${n0(B.contingentClaimsPrev)} cr) on the standalone books. (5) Each year NBCC writes back old credit balances into revenue (₹${n0(FY.creditBalancesWrittenBack)} cr in FY26, ₹${n0(FY.creditBalancesWrittenBackPrev)} cr in FY25) and writes off old debit balances (₹${n0(FY.writeOffs)} cr and ₹${n0(FY.writeOffsPrev)} cr): large against an EBITDA of ₹${n0(A.ebitda[b])} cr, and the auditor's report carries twelve emphasis-of-matter paragraphs.` },
  ],
};

const SH = MOD.shareholding, shN = SH.rows['No. of Shareholders'];
const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: the government holds ${SH.rows.Promoters.at(-1)}%, institutions ${n1(SH.rows.FIIs.at(-1) + SH.rows.DIIs.at(-1))}%, and ${n1(shN.at(-1) / 100000)} lakh shareholders the rest`,
  blocks: [
    { pair: [
      { type: 'line', title: `Institutions: domestic ${SH.rows.DIIs.at(-1)}%, foreign ${SH.rows.FIIs.at(-1)}% at June 2026`, unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: `Shareholders: ${n1(Math.max(...shN) / 100000)} lakh at the peak, ${n1(shN.at(-1) / 100000)} lakh now`, unit: 'Number of shareholders (lakh)', x: SH.periods, series: [{ name: 'Shareholders', values: shN.map(v => Math.round(v / 10000) / 10), fmt: 'n1' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit after minorities', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit after minorities', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./NBCC.research');
  const report = {
    symbol: 'NBCC', listing: 'NSE: NBCC · BSE: 534309', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
