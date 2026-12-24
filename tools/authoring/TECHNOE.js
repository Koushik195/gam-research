// Authoring source for the Techno Electric & Engineering initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, after TECHNOE.patch.js; annual reports).
// Part B (TECHNOE.research.js + part2-6, shared TECHNOE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TECHNOE.js  (runs TECHNOE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TECHNOE', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/TECHNOE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TECHNOE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./TECHNOE.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js TECHNOE, then this script again.'); process.exit(0); }
const X = require('./TECHNOE.ctx');
const { A, F, FY26, C, n0, n1, n2, b, ix, T0, TR } = X;
const SCR = X.M.annual;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY15-17, the pre-merger wind company, left out), GAM Research' };
const B = FY26.balance, L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const trBy = l => A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)];
const oiShare = A.labels.map((_, i) => Math.round(A.otherIncome[i] / A.pbt[i] * 100));

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.9x since FY23; the margin halved from its wind-farm days and a quarter of profit is still interest on cash',
  blocks: [
    { p: `Techno's revenue was ₹${n0(A.sales[ix('FY18')])} cr in FY18, fell to ₹${n0(A.sales[ix('FY23')])} cr in FY23 as the last big orders of the previous cycle ended and the wind farms were sold, and then rose to ₹${n0(A.sales[b])} cr in FY26 on transmission substations, flue-gas desulphurisation (FGD) and smart meters. EBITDA (before other income) went from ₹${n0(A.ebitda[ix('FY23')])} cr to ₹${n0(A.ebitda[b])} cr. The margin looks lower than in FY18-21 (${n1(A.ebitdaMargin[ix('FY18')])}-${n1(A.ebitdaMargin[ix('FY20')])}%), but those years carried the high-margin wind-power business; on EPC alone the company now earns 13-15%. Net profit rose from ₹${n0(A.pat[ix('FY23')])} cr to ₹${n0(A.pat[b])} cr (EPS ₹${n2(A.eps[b])}), helped all along by **other income** from its treasury: ₹${n0(A.otherIncome[b])} cr in FY26 on Screener's line (₹${n0(FY26.otherIncome)} cr from continuing operations), ${oiShare[b]}% of profit before tax on Screener's lines and ${Math.round(FY26.otherIncome / FY26.pbtContinuing * 100)}% of continuing profit before tax.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹830 cr in FY23, ₹3,252 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹187 cr to ₹474 cr in three years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 23-25% with wind (FY18-21), 10.5% in FY23, 14.2% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Other income: 15-71% of profit before tax; 29% in FY26', unit: 'Other income ÷ profit before tax (%)', x: A.labels, series: [{ name: 'Share of PBT', values: oiShare, fmt: 'pct0' }], labels: 'all', source: 'Screener.in (other income includes exceptional and discontinued items, e.g. the FY23 wind sale)' },
    ] },
    { callout: `**Our view:** the EPC business has genuinely grown: revenue ×3.9 in three years at a 14-15% margin, unusually high for an Indian contractor. But the reported profit has always leaned on the treasury (₹${n0(FY26.otherIncome)} cr of continuing other income in FY26 against ₹${n0(FY26.pbtContinuing)} cr of profit before tax) and on one-offs (₹54 cr of wind-sale gain after tax in FY23; ₹45 cr and ₹25 cr of late-payment surcharge in FY25-26). That treasury is now being spent on data centres, smart meters and transmission assets, so other income falls from here: ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr in FY27-29E on our numbers.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'From cash pile to concrete: ₹1,250 cr raised in 2024, ₹628 cr in data centres so far, ₹1,000 cr more planned',
  blocks: [
    { p: `For most of its history Techno needed little fixed capital: capex was ₹${n0(sumR('capex', 'FY18', 'FY22'))} cr in total over FY18-22. It returned cash through dividends and two buybacks (26.8 lakh shares in FY22; 23.8 lakh shares at about ₹292 in FY23). That changed in 2024. In July 2024 it raised ₹1,250 cr in a QIP at ₹1,440 a share, and since then has put money into three things that do not pay back quickly: **data centres** (₹628 cr cumulative to March 2026, ₹524 cr of it in Chennai), **smart meters**, which it finances and owns for ten years (contract assets up ₹${n0(B.contractAssets - B.contractAssetsPrev)} cr in FY26), and **transmission assets** it builds to sell to IndiGrid. Net treasury (cash, bank balances and investments less borrowings) went from ₹${n0(trBy('FY24'))} cr at March 2024 to ₹${n0(trBy('FY25'))} cr after the QIP and ₹${n0(T0)} cr at March 2026.` },
    { pair: [
      { type: 'column', title: 'Operating cash: negative in FY24 and FY26', unit: '₹ crore', x: A.labels, series: [{ name: 'Net profit', values: A.pat, fmt: 'num' }, { name: 'Cash from operations', values: A.cfo, fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'column', title: `Net treasury: ₹${n0(trBy('FY25'))} cr (Mar-25) to ₹${n0(TR[3])} cr (Mar-29E)`, unit: 'Cash + investments − borrowings (₹ crore)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Net treasury', values: [trBy('FY24'), trBy('FY25'), T0, ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex (Screener; data centres from FY24)', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: wind-asset sale proceeds (FY23)', '409', '–', '409'], ['Memo: QIP proceeds (Jul-2024)', '–', '1,250', '1,250'],
    ], source: 'Screener.in cash flow (consolidated); AR FY23 note 36; AR FY25 note 16' } },
    { callout: `**The capital question:** the EPC business still earns a high return on little capital (ROE ${n1(A.roe[b])}% on Screener, held down by the cash pile). The new money goes into assets that earn little for years: Chennai has about 0.6 MW contracted after a year, and management's own FY27 data-centre revenue is ₹40-50 cr against ₹628 cr already spent and ₹1,000 cr more planned. Treasury earning ~5% before tax is being swapped for data centres that management hopes will earn ~50% EBITDA margins at maturity. On our numbers free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and net treasury falls to ₹${n0(TR[3])} cr by March 2029, still positive and without borrowing. The planned sale of two transmission assets and later the smart-meter companies would bring cash back; we do not assume it.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(T0)} cr of net treasury, but contract assets and receivables doubled in a year to ₹${n0(B.contractAssets + B.tradeReceivables)} cr`,
  blocks: [
    { p: `At 31-Mar-2026 Techno had net worth of ₹${n0(A.netWorth[b])} cr, investments of ₹${n0(B.investments)} cr (mostly debt mutual funds and bonds), cash and bank balances of ₹${n0(B.cash + B.otherBankBalances)} cr (₹${n1(B.liensOnDeposits)} cr under lien for bank guarantees) and borrowings of only ₹${n0(B.borrowings)} cr. The working-capital side grew fast: trade receivables ₹${n0(B.tradeReceivables)} cr (₹${n0(B.tradeReceivablesPrev)} cr a year earlier) and **contract assets** ₹${n0(B.contractAssets)} cr (₹${n0(B.contractAssetsPrev)} cr). Most of the rise is the smart-meter contracts: the meters are installed now and paid for by the utilities over the following ${C.smartMeters.omMonths} months, so revenue is booked well ahead of cash.` },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Cash, bank balances and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Net treasury**', ...L5.map(l => `**${n0(trBy(l))}**`), `**${n0(F.treasury[0])}**`, `**${n0(F.treasury[1])}**`] },
      ['Receivables (Screener)', ...L5.map(l => n0(A.receivables[ix(l)] || 0)), '', ''],
      ['Fixed assets incl. work in progress (Screener)', ...L5.map(l => n0((A.fixedAssets[ix(l)] || 0) + (A.cwip[ix(l)] || 0))), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E (working capital held at FY26\'s share of revenue)' } },
    { callout: `**Risks on the asset side:** (1) the auditor draws attention (an emphasis of matter, not a qualification) to ₹89.6 cr of old receivables: ₹59.0 cr from the Afghanistan project terminated in August 2021, to be paid through the Asian Development Bank, and ₹11.8 cr from Bengal Energy under arbitration; (2) contract assets of ₹${n0(B.contractAssets)} cr rest on long-dated payments from state distribution companies (Madhya Pradesh, Jammu & Kashmir, Jharkhand, Tripura) for smart meters; (3) the engine holds working capital at FY26's share of revenue (~${Math.round(F.owcPct)}%), which is high for Techno because of the meter build-out; as installation ends in FY27 this should ease, which would add cash we have not counted.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Gupta family at 56.9%; foreign funds came in with the QIP',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs tripled their stake in 2024; retail kept buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 61.52% to 56.93% after the Jul-2024 QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. discontinued and exceptional items in actual years)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./TECHNOE.research');
  const report = {
    symbol: 'TECHNOE', listing: 'NSE: TECHNOE · BSE: 542141', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
