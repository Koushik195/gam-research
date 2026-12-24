// Authoring source for the Engineers India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after ENGINERSIN.patch.js; AR FY26).
// Part B (ENGINERSIN.research.js + part2-6, shared ENGINERSIN.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ENGINERSIN.js  (runs ENGINERSIN.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ENGINERSIN', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ENGINERSIN.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ENGINERSIN.update-<Q>.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ENGINERSIN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ENGINERSIN.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js ENGINERSIN, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RI = SCR.periods.map((p, i) => /^Mar \d{4}$/.test(p) ? i : -1).filter(i => i >= 0), RL = RI.map(i => 'FY' + SCR.periods[i].slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'Engineers India Integrated Annual Report 2025-26 (consolidated notes)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], L7 = SG.annual.map(a => a.fy);
const FY = CO.fy26, B = FY.balance, CF = FY.cashflow, OI = FY.otherIncome, H = CO.history;
const sy = l => SG.annual.find(a => a.fy === l);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue was flat for five years and jumped in FY26; profit doubled from FY23 with Ramagundam, Numaligarh and one-offs`,
  blocks: [
    { p: `Consolidated revenue was ₹${n0(A.sales[ix('FY20')])} cr in FY20 and ₹${n0(A.sales[ix('FY25')])} cr in FY25: five years without growth, as big refinery projects finished and the next ones had not started. It rose ${n1(A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr in FY26, of which ₹${n0(FY.lumpy.turnkeyPriceAdjRevenue)} cr was a one-time turnkey price adjustment. EBITDA before other income moved between ₹${n0(A.ebitda[ix('FY24')])} cr (FY24, ${n1(A.ebitdaMargin[ix('FY24')])}%) and ₹${n0(A.ebitda[b])} cr (FY26, ${n1(A.ebitdaMargin[b])}%). Net profit went from ₹${n0(H.consolidatedPat.FY22)} cr in FY22, when the Ramagundam fertiliser joint venture lost money while starting up, to ₹${n0(H.consolidatedPat.FY26)} cr in FY26 (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY20')])} cr in FY20, ₹${n0(A.sales[b])} cr in FY26`, unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `Net profit: ₹${n0(A.pat[ix('FY22')])} cr in FY22, ₹${n0(A.pat[b])} cr in FY26`, unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `**Three things besides the operating business move profit.** (1) **Ramagundam:** EIL's 26% share of the urea plant's profit was −₹${n0(-H.jvShare.FY22)} cr in FY22, ₹${n0(H.jvShare.FY24)} cr in FY24, ₹${n0(H.jvShare.FY25)} cr in FY25 and ₹${n0(H.jvShare.FY26)} cr in FY26 (a first-half shutdown). (2) **Numaligarh dividend:** ₹${n0(FY.nrl.dividends.FY25)} cr in FY25 and ₹${n0(FY.nrl.dividends.FY26)} cr in FY26. (3) **Lumpy contract items:** ₹${n0(FY.lumpy.variableConsProfitPrev)} cr of change-order profit in FY25 and the ₹${n0(FY.lumpy.turnkeyPriceAdjProfit)} cr turnkey price adjustment in FY26 (AR FY26 note 48). Screener shows the Ramagundam share inside other income (₹${n0(A.otherIncome[b])} cr in FY26 = ₹${n0(OI.total)} cr of other income + ₹${n0(FY.jvShare)} cr).` },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24, ${n1(A.ebitdaMargin[b])}% in FY26 with the one-off`, unit: 'Consolidated EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, source: SRC.co },
      { type: 'stacked', title: 'Where profit after tax comes from', unit: '₹ crore', x: L5, series: [{ name: 'Core business (before lumpy items)', values: L5.map(l => Math.round(sy(l).coreEpsBefore * 56.204)), fmt: 'num' }, { name: 'Lumpy contract items after tax', values: L5.map(l => Math.round(sy(l).lumpyPreTax * (1 - 0.2517))), fmt: 'num' }, { name: 'Numaligarh dividend', values: L5.map(l => sy(l).nrlDividend), fmt: 'num' }, { name: 'Share of Ramagundam', values: L5.map(l => sy(l).jvShare), fmt: 'num', color: '#7a5195' }], labels: 'none', source: 'AR FY22, FY24, FY26 (consolidated); GAM arithmetic (lumpy items taxed at 25.17%)' },
    ] },
    { callout: `**Our view:** core EPS before lumpy items (profit less the Ramagundam share, the Numaligarh dividend and the one-offs) was ₹${sy('FY22').coreEpsBefore.toFixed(2)} in FY22, ₹${sy('FY24').coreEpsBefore.toFixed(2)} in FY24 and ₹${sy('FY26').coreEpsBefore.toFixed(2)} in FY26: real growth, but slower than reported EPS (₹${A.eps[ix('FY22')].toFixed(2)} to ₹${A.eps[b].toFixed(2)}). We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E, with no lumpy items.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capital: an asset-light consultant that paid out ${Math.round(sumR('dividendsPaid', 'FY22', 'FY26') / sumR('pat', 'FY22', 'FY26') * 100)}% of FY22-26 profit and put its spare cash into two stakes`,
  blocks: [
    { p: `EIL sells engineers' time. Fixed assets are offices and computers: capex was ₹${n0(CF.capexPrev)} cr in FY25 and ₹${n0(CF.capex)} cr in FY26. Operating cash flow follows contract milestones and is lumpy: ₹${n0(CF.cfoPrev)} cr in FY25 and ₹${n0(CF.cfo)} cr in FY26, when unbilled revenue rose from ₹${n0(B.unbilledRevenuePrev)} cr to ₹${n0(B.unbilledRevenue)} cr. Over FY22-26 EIL made ₹${n0(sumR('pat', 'FY22', 'FY26'))} cr of profit and ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash on Screener's count. Its two investments are a 26% stake in Ramagundam Fertilizers (₹${n0(FY.rfcl.eilCost)} cr invested) and 4.37% of Numaligarh Refinery (cost ₹${n0(FY.nrl.cost)} cr); it bought back shares twice (2017 and February 2021).` },
    { pair: [
      { type: 'column', title: 'Operating cash and profit', unit: '₹ crore (consolidated)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `ROCE: ${SCR.rows['ROCE %'][RI.at(-1)]}% in FY26`, unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RI.map(i => SCR.rows['ROCE %'][i]), fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax; capital includes cash and the stakes)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (consolidated). FY21 also had the ₹587 cr buyback and the Numaligarh purchase (investing and financing lines)' } },
    { callout: `**Returns are good on the business, diluted by idle cash.** Return on equity was ${n1(A.roe[b])}% in FY26 and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts, above our ${n1(MOD.forecast.dcf.ke)}% cost of equity; about ₹1,400 cr of cash and deposits earns about 6% before tax. The dividend was ₹${FY.dividend.total.toFixed(2)} a share for FY26 (₹${FY.dividend.prevTotal.toFixed(2)} for FY25); government guidelines ask for the higher of 30% of profit or 4% of net worth. Management says "there is no such plans to distribute the entire reserves" and that "certain other investment plans are also under consideration" (14-Aug-2026). Capex: ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr, including a ₹68 cr biogas plant.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: no debt, ₹${n0(B.cashAndBank)} cr of cash and ₹${n0(B.rfclCarrying + B.nrlFairValue)} cr of stakes; the risk sits in unbilled work and contract provisions`,
  blocks: [
    { p: `At 31-Mar-2026 EIL had net worth of ₹${n0(B.equity)} cr and no borrowings beyond ₹${n0(B.leaseLiabilities)} cr of leases. Cash and bank balances were ₹${n0(B.cashAndBank)} cr, of which ₹${n0(B.heldForClients)} cr was held for clients; advances from clients were only ₹${n0(B.advancesFromClients)} cr. **Unlike NBCC, nearly all of this cash is EIL's own.** Investments were ₹${n0(A.investments[b])} cr: Numaligarh at a fair value of ₹${n0(B.nrlFairValue)} cr, Ramagundam at its equity-accounted value of ₹${n0(B.rfclCarrying)} cr, and ₹${n0(B.mutualFunds)} cr in liquid funds.` },
    { pair: [
      { type: 'column', title: 'Cash and the two stakes at year end', unit: '₹ crore', x: L7.slice(1), series: [{ name: 'Cash and bank', values: SG.annual.slice(1).map(a => a.cash), fmt: 'num' }, { name: 'Numaligarh + Ramagundam (book)', values: SG.annual.slice(1).map(a => Math.round(a.rfclCarrying + a.nrlFairValue)), fmt: 'num' }], labels: 'none', source: 'Screener.in; AR FY22, FY24, FY26' },
      { type: 'column', title: `Unbilled revenue ₹${n0(B.unbilledRevenuePrev)} cr → ₹${n0(B.unbilledRevenue)} cr; trade receivables ₹${n0(B.tradeReceivables)} cr`, unit: '₹ crore at year end', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Unbilled revenue', values: [B.unbilledRevenuePrev, B.unbilledRevenue], fmt: 'num' }, { name: 'Trade receivables (net)', values: [B.tradeReceivablesPrev, B.tradeReceivables], fmt: 'num' }], labels: 'all', source: SRC.ar },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments (Numaligarh, Ramagundam, liquid funds)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      { hl: true, cells: ['**Net treasury in our model** (cash + investments − client deposits − leases)', '', '', '', '', `**${n0(A.cash[b] + A.investments[b] - 33 - A.borrowings[b])}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (consolidated); ${SRC.ar}; GAM estimates. The forecast treasury adds retained profit, including the Ramagundam share, which in the accounts raises the stake's carrying value instead of cash` } },
    { callout: `**What to watch:** (1) **Contract provisions** of ₹${n0(B.provisionContractual)} cr (₹${n0(B.provisionAdded)} cr added and ₹${n0(B.provisionReversed)} cr reversed in FY26): releases like the FY26 one lift profit when projects finish. (2) **Receivables:** gross ₹${n0(B.receivablesGross)} cr less an allowance of ₹${n0(B.receivablesAllowance)} cr (₹${n0(B.receivablesAllowancePrev)} cr a year earlier). (3) **Claims:** ₹${n0(B.claimsNotAcknowledged)} cr of claims not acknowledged as debt, including a contractor's 2016 claim of ₹${n0(B.contractorClaim2016)} cr against a ₹${n0(B.counterClaim2016)} cr counter-claim. (4) **Ramagundam's debt:** the joint venture had ₹${n0(FY.rfcl.nonCurrentFinLiab + FY.rfcl.currentFinLiab)} cr of financial liabilities at March 2026; EIL has not guaranteed them in what we read, but its ₹${n0(B.rfclCarrying)} cr carrying value depends on the plant running.` },
  ],
};

const SH = MOD.shareholding, shN = SH.rows['No. of Shareholders'];
const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: the government holds ${SH.rows.Promoters.at(-1)}%, institutions ${n1(SH.rows.FIIs.at(-1) + SH.rows.DIIs.at(-1))}%`,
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
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of joint venture)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. share of joint venture)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./ENGINERSIN.research');
  const report = {
    symbol: 'ENGINERSIN', listing: 'NSE: ENGINERSIN · BSE: 532178', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Engineering',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
