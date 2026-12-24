// Authoring source for the RITES initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after RITES.patch.js; Annual Report FY26).
// Part B (RITES.research.js + part2-6, shared RITES.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/RITES.js  (runs RITES.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RITES', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'RITES.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/RITES.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RITES: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./RITES.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js RITES, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, AS = MOD.forecast.assumptions, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'RITES Integrated Annual Report 2025-26 (consolidated notes)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], SA5 = L5.map(l => SG.annual.find(a => a.fy === l));
const B = CO.fy26.balance, FY = CO.fy26, OI = FY.otherIncomeBreakup, CF = FY.cashflow;
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];
const clientInCash = -AS.otherTreasury.base;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue peaked in FY22 on exports; profit peaked in FY23 and is 24% below it',
  blocks: [
    { p: `RITES's revenue rose from ₹${n0(A.sales[ix('FY15')])} cr in FY15 to ₹${n0(A.sales[ix('FY22')])} cr in FY22 (${n1(cagr(A.sales[ix('FY15')], A.sales[ix('FY22')], 7))}% a year), the year it exported ₹966 cr of coaches and locomotives. Exports then fell to ₹11 cr in FY25 and revenue to ₹${n0(A.sales[ix('FY25')])} cr; FY26 recovered to ₹${n0(A.sales[b])} cr. EBITDA (before other income and the joint ventures' share) was ${n1(A.ebitdaMargin[ix('FY19')])}-${n1(A.ebitdaMargin[ix('FY23')])}% of revenue in FY19-23 and ${n1(A.ebitdaMargin[b])}% in FY26, as inspection work that Indian Railways used to give RITES by nomination was put out to tender and low-margin turnkey projects grew. Net profit attributable to shareholders peaked at ₹${n0(A.pat[ix('FY23')])} cr in FY23 (EPS ₹${A.eps[ix('FY23')].toFixed(2)}) and was ₹${n0(A.pat[b])} cr in FY26 (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,662 cr peak in FY22, ₹2,415 cr in FY26', unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit after minorities: ₹542 cr in FY23, ₹410 cr in FY26', unit: 'Consolidated net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `**Other income** was ₹${n0(A.otherIncome[b])} cr in FY26 on Screener's basis, ${Math.round(A.otherIncome[b] / A.pbt[b] * 100)}% of profit before tax. It is mostly interest: ₹${n0(OI.bankInterest)} cr on bank deposits (₹${n0(OI.bankInterestPrev)} cr in FY25), plus ₹${n0(FY.jvShare)} cr of RITES's share of joint ventures' profit (mostly the wagon factory it owns with SAIL), ₹${n0(OI.rent)} cr of rent from investment property (the first year of it), ₹${n0(OI.exchange)} cr of exchange gains and ₹${n0(OI.misc)} cr of other items. FY25's other items included ₹18.5 cr from an insurance claim on a damaged locomotive. Part of the deposit interest is earned on clients' money that RITES holds for projects (see Balance sheet). **Minorities:** RITES owns 51% of REMC, which buys power for Indian Railways; REMC's outside shareholders (the Ministry of Railways) took ₹${n0(FY.minorities)} cr of FY26 profit, so profit attributable to RITES's shareholders was ₹${n0(FY.patOwners)} cr of the ₹${n0(FY.pat)} cr reported.` },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 28-29% in FY19-23, 22.9% in FY26', unit: 'Consolidated EBITDA margin (%, before other income and the JV share)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 36, source: SRC.co },
      { type: 'stacked', title: 'Where profit before tax comes from', unit: '₹ crore', x: A.labels.slice(-7), series: [{ name: 'EBITDA less depreciation', values: A.labels.slice(-7).map(l => Math.round(A.ebitda[ix(l)] - A.dep[ix(l)])), fmt: 'num' }, { name: 'Other income less finance costs', values: A.labels.slice(-7).map(l => Math.round(A.otherIncome[ix(l)] - A.interest[ix(l)])), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated, after our patch); other income includes the share of joint ventures\' profit' },
    ] },
    { callout: `**Our view:** RITES's revenue now depends on two lumpy businesses (exports and turnkey) on top of a consultancy that grows slowly and earns less on each new order. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} for FY27-29E, with FY28E carrying the Bangladesh coach order, and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, lower because exports and turnkey earn far less than consultancy. EPS of ₹{{F.eps.2|n2}} in FY29E would still be below FY23's ₹${A.eps[ix('FY23')].toFixed(2)}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, nearly all profit paid out: returns are high on little capital, and falling',
  blocks: [
    { p: `RITES is a people business. Fixed assets are ₹${n0(A.fixedAssets[b])} cr: a fleet of about 100 locomotives it leases to power plants, steel plants and ports, its own offices, and land and buildings it lets to tenants (investment property ₹${n0(B.investmentProperty)} cr, rent ₹${n1(OI.rent)} cr in FY26, the first year). Capex was ₹${n0(CF.capexPrev)} cr in FY25 and ₹${n0(CF.capex)} cr in FY26. Over FY15-26 RITES made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash on Screener's count, and paid ₹${n0(sumR('dividendsPaid', 'FY15', 'FY26'))} cr of dividends (including those REMC pays to the Ministry). Operating cash moves with clients' deposits and receivables: ₹${n0(CF.cfoPrev)} cr in FY25, ₹${n0(CF.cfo)} cr in FY26, when trade receivables rose by ₹${n0(-CF.receivablesChange)} cr.` },
    { pair: [
      { type: 'column', title: 'Operating cash and profit', unit: '₹ crore (consolidated)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: 'ROCE: 29-33% in FY19-23 (except FY21), 22-25% since', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit (after minorities)', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid (incl. to REMC\'s minority)', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (consolidated). FY21 also had a ₹10 cr reduction of share capital through a buyback' } },
    { callout: `**The capital question:** return on equity was ${n1(A.roe[ix('FY23')])}% in FY23 and ${n1(A.roe[b])}% in FY26, and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts: above our ${n1(MOD.forecast.dcf.ke)}% cost of equity, because RITES pays out almost everything it earns. The FY26 dividend was ₹${FY.dividend.total.toFixed(2)} a share, ${FY.dividend.payoutPctStandalone}% of standalone profit; management says the payout stays above 90%. **An engine limit to note:** our model holds working capital (receivables, unbilled revenue and advances, less payables and customer advances) at FY26's share of revenue, about ${Math.round(F.owcPct)}%, and grows it with revenue. With a 93% payout that leaves little cash: forecast free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr, below the dividends we forecast, and owned treasury drifts down. The valuation chapter shows what a lower ratio does to the DCF.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Cash: ₹${n0(A.cash[b])} cr on the balance sheet, but only ₹${n0(B.ownCash)} cr of it belongs to RITES`,
  blocks: [
    { p: `At 31-Mar-2026 RITES had total assets of ₹${n0(B.totalAssets)} cr, net worth attributable to shareholders of ₹${n0(B.netWorthOwners)} cr and ₹${n0(B.nci)} cr belonging to REMC's minority. It has no borrowings: the ₹${n0(A.borrowings[b])} cr on Screener's balance sheet is lease liabilities. **Most of the cash is clients' money.** RITES receives funds from clients (state governments, ports, metros) for projects it manages and holds them until it pays contractors. The notes split cash and bank balances into an "owned fund" of ₹${n0(B.ownCash)} cr (₹${n0(B.ownCashPrev)} cr a year earlier) and a "clients fund" of ₹${n0(B.clientCash)} cr (₹${n0(B.clientCashPrev)} cr), with the footnote that the equivalent amount appears in client liabilities. ₹${n0(clientInCash)} cr of the clients' fund is inside the ₹${n0(A.cash[b])} cr of cash on Screener's balance sheet; the rest is in non-current deposits.` },
    { p: `**Receivables.** Trade receivables were ₹${n0(B.tradeReceivables)} cr (₹${n0(B.tradeReceivablesPrev)} cr) and unbilled revenue ₹${n0(B.unbilled)} cr (₹${n0(B.unbilledPrev)} cr). In the standalone accounts ₹${n1(B.receivablesOver2yrsStandalone)} cr of receivables were more than two years old and ₹${n1(B.receivablesImpairedStandalone)} cr were credit-impaired, against gross receivables of ₹${n1(B.receivablesGrossStandalone)} cr. Receivables from government-related entities rose from ₹${n0(B.receivableFromGovtEntitiesPrev)} cr to ₹${n0(B.receivableFromGovtEntities)} cr.` },
    { pair: [
      { type: 'stacked', title: 'Cash and bank: owned fund vs clients\' fund', unit: '₹ crore at year end', x: L5, series: [{ name: 'Owned fund', values: SA5.map(a => Math.round(a.ownCash)), fmt: 'num' }, { name: 'Clients\' fund', values: SA5.map(a => Math.round(a.clientCash)), fmt: 'num' }], labels: 'none', source: 'RITES annual reports FY23-FY26 (consolidated notes on cash and bank balances, current and non-current)' },
      { type: 'column', title: 'Trade receivables: ₹931 cr at Mar-26', unit: '₹ crore at year end', x: L5, series: [{ name: 'Trade receivables', values: SA5.map(a => a.receivables), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (incl. REMC minority)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Cash and bank balances (Screener)', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['of which owned fund (all cash and bank, incl. non-current)', ...SA5.map(a => n0(a.ownCash)), '', ''],
      ['Investments (joint ventures at equity value)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      { hl: true, cells: ['**Net treasury in our model** (owned cash + joint ventures − lease liabilities)', '', '', '', '', `**${n0(TRE0)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (consolidated); ${SRC.ar}, notes 15 and 16; GAM estimates. Net treasury at Mar-26 = cash ₹${n0(A.cash[b])} cr − clients' fund in that cash ₹${n0(clientInCash)} cr + investments ₹${n0(A.investments[b])} cr − leases ₹${n0(A.borrowings[b])} cr` } },
    { callout: `**Risks on the asset side:** (1) Indian Railway Stations Development Corporation, a joint venture, is being wound up and its accounts are on a liquidation basis; the auditor draws attention to it and RITES sees no impairment. (2) ₹${n1(B.receivablesImpairedStandalone)} cr of standalone receivables are credit-impaired and provided for; ₹${n1(B.receivablesOver2yrsStandalone)} cr are older than two years. (3) Bank guarantees: RITES has ₹3,555 cr of rated bank facilities, almost all for guarantees on its turnkey and export contracts. (4) The clients' fund matches liabilities to clients; it is not RITES's to spend, and we leave it out of the valuation.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 72.20%, LIC 5.5%, and 3.8 lakh shareholders the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions: 12.3% (Dec-23) to 8.7% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: rose with the 2024 re-rating, now slipping', unit: 'Number of shareholders (lakh)', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'].map(v => Math.round(v / 10000) / 10), fmt: 'n1' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./RITES.research');
  const report = {
    symbol: 'RITES', listing: 'NSE: RITES · BSE: 541556', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
