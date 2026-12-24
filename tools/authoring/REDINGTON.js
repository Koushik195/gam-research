// Authoring source for the Redington initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; net profit attributable to shareholders via
// REDINGTON.patch.js). Part B (REDINGTON.research.js + part2-6, shared REDINGTON.ctx.js / REDINGTON.mult.js) adds the research
// chapters. REDINGTON.val.js first syncs the derived multiples into assumptions.json. Usage: node tools/authoring/REDINGTON.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'REDINGTON', 'research');
const ROOT = path.join(__dirname, '..', '..');
// The initiation text is frozen at 30-Sep-2026 (tools/publish.js runs this script on every publish). Once the model rolls to a
// results-update date, the update is written by REDINGTON.update-<Q>.js and initiation.json is left as published (TCS.js precedent).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('REDINGTON: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'REDINGTON.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to shareholders), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, F26 = C.fy26, F25 = C.fy25;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), pat5 = sum('pat', 'FY22', 'FY26');
const eps22 = A.eps[ix('FY22')], eps26 = A.eps[ix('FY26')];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue doubled in five years to ₹${n0(A.sales[ix('FY26')])} cr; the EBITDA margin slipped from 2.9% to 2.0%, so EPS grew only ~${n1((Math.pow(F26.epsPreExceptional / eps22, 1 / 4) - 1) * 100)}% a year since FY22`,
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year), +${n1((A.sales[ix('FY26')] / A.sales[ix('FY25')] - 1) * 100)}% in FY26 alone. The EBITDA margin (Screener basis) peaked at ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22, when Covid-era shortages let distributors earn more, and has drifted to ${n2(A.ebitdaMargin[ix('FY26')])}%: large low-margin deals, the losses at Arena (Turkey) and ₹${n0(F26.receivableProvisions)} cr of receivable provisions in FY26 (₹${n0(F25.receivableProvisions)} cr in FY25). Attributable EPS was ₹${n2(eps22)} in FY22 and ₹${n2(eps26)} in FY26; before exceptional items it was ₹${n2(F25.epsPreExceptional)} in FY25 (reported ₹${n2(F25.eps)} with the Paynet sale gain) and ₹${n2(F26.epsPreExceptional)} in FY26 (reported ₹${n2(F26.eps)} after the Arena impairment).` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 2.9% in FY22, 2.0% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'n2' }], labels: 'all', min: 1, max: 3.5, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before exceptional items', unit: 'EPS (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Reported (attributable)', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.eps[ix(y)]), fmt: 'n1' }, { name: 'Before exceptional items', values: ['FY21', 'FY22', 'FY23', 'FY24'].map(y => A.eps[ix(y)]).concat([F25.epsPreExceptional, F26.epsPreExceptional]), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26 note 35 (exceptional items after non-controlling interests: FY25 +₹265.1 cr, FY26 −₹75.2 cr)' },
      { type: 'line', title: 'ROCE 18-28%: thin margins, fast turnover', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Redington is a volume business. Every year it moves more product (revenue +20% in FY26, +35% in Q1FY27) but keeps less of each rupee. Earnings growth therefore depends on three things the company only partly controls: the mix (software and data-centre deals carry higher gross margins), credit losses, and Arena. FY27 starts strongly, but much of the growth is higher prices for PCs and phones, which can reverse.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & working capital', kicker: 'Capital allocation', title: 'Growth eats cash: free cash flow after interest was negative in FY25, FY26 and Q1FY27 as working capital rose with revenue',
  blocks: [
    { p: `Over FY22-26 Redington earned ₹${n0(pat5)} cr of attributable profit but generated only ₹${n0(cfo)} cr of operating cash (Screener), because each extra rupee of revenue needs ~9 paise of working capital (stock plus receivables less supplier credit). Capex is small (₹${n0(cap)} cr over FY22-26). On the company's own definition, free cash flow after capex and interest paid was ₹${n0(CF.FY25.fcf)} cr in FY25, ₹${n0(CF.FY26.fcf)} cr in FY26 and ₹${n0(CF.Q1FY27.fcf)} cr in Q1FY27 alone (working capital +₹${n0(-CF.Q1FY27.wcChange)} cr in the quarter). Dividends (₹6.00 a share for FY26, ~₹469 cr) are therefore paid out of borrowing in growth years.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow swings with working capital', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Working-capital days: 34-36 since FY23', unit: 'Days (Screener)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }, { name: 'Cash conversion cycle', values: RR('Cash Conversion Cycle'), fmt: 'num', color: '#7a4fb5' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Company free cash flow (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Profit before tax', n0(CF.FY25.pbt), n0(CF.FY26.pbt), n0(CF.Q1FY27.pbt)],
      ['Change in working capital', n0(CF.FY25.wcChange), n0(CF.FY26.wcChange), n0(CF.Q1FY27.wcChange)],
      ['Direct tax (paid) / refunded', n0(CF.FY25.taxPaid), n0(CF.FY26.taxPaid), n0(CF.Q1FY27.taxPaid)],
      ['Cash from operations', n0(CF.FY25.cfo), n0(CF.FY26.cfo), n0(CF.Q1FY27.cfo)],
      ['Capex', n0(CF.FY25.capex), n0(CF.FY26.capex), n0(CF.Q1FY27.capex)],
      ['Finance cost paid', n0(CF.FY25.financeOut), n0(CF.FY26.financeOut), n0(CF.Q1FY27.financeOut)],
      { hl: true, cells: ['**Free cash flow**', `**${n0(CF.FY25.fcf)}**`, `**${n0(CF.FY26.fcf)}**`, `**${n0(CF.Q1FY27.fcf)}**`] },
    ], source: CF.src } },
    { callout: '**The capital question:** a distributor growing 20%+ a year cannot also throw off cash; it borrows (or factors receivables) to fund stock and credit. That is fine while ROCE stays near 18-22%, as management targets. The risk is the reverse case: when prices fall, inventory loses value and resellers pay late. We model working capital at FY26\'s ~9% of revenue, so net debt rises with sales (see Balance sheet).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `Receivables of ₹${n0(BS.receivables)} cr and stock of ₹${n0(BS.inventories)} cr, funded by suppliers (₹${n0(BS.tradePayables)} cr) and modest net debt`,
  blocks: [
    { p: `At Mar-26 Redington carried ₹${n0(BS.receivables)} cr of trade receivables (₹${n0(BS.receivablesMar25)} cr a year earlier) and ₹${n0(BS.inventories)} cr of stock (₹${n0(BS.inventoriesMar25)} cr), against ₹${n0(BS.tradePayables)} cr owed to suppliers. Borrowings were ₹${n0(BS.borrowings)} cr (all current: bank loans and commercial paper) plus ₹${n0(BS.leaseLiabilities)} cr of leases, against ₹${n0(BS.cash + BS.otherBank)} cr of cash: net debt ~₹${n0(BS.borrowings + BS.leaseLiabilities - BS.cash - BS.otherBank)} cr, against equity of ₹${n0(BS.equityAttributable)} cr plus ₹${n0(BS.nci)} cr of non-controlling interests (₹${n0(BS.nciMar25)} cr at Mar-25, cut by Arena's losses). The year-end picture flatters: in Q1FY27 working capital rose by ₹${n0(-CF.Q1FY27.wcChange)} cr and debt-to-equity was ${C.q1fy27.debtEquity}x at Jun-2026 (company). Redington also sells receivables to banks (factoring; cost ₹${n0(F26.factoring)} cr in FY26, ₹${n0(F25.factoring)} cr in FY25), which keeps them and the matching debt off the balance sheet.` },
    { pair: [
      { type: 'column', title: 'Net debt: small at year-ends, higher within the year', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Year-end figures; factored receivables are off balance sheet.' },
      { type: 'column', title: 'Net worth more than doubled since FY20', unit: 'Net worth incl. non-controlling interests (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (incl. non-controlling interests)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash less borrowings (net debt shows as a negative number).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; Synnex of Taiwan owns 24%, foreign investors 62% in all',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up to 62%; domestic institutions ~16%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs (incl. Synnex)', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~2.4 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'n2', flag: { type: 'bps', th: 30 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in history)', flag: { type: 'pct', th: 80 } },
      { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'n1' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./REDINGTON.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'REDINGTON.research.js')) ? require('./REDINGTON.research') : null;
  const report = {
    symbol: 'REDINGTON', listing: 'NSE: REDINGTON · BSE: 532805', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Technology distribution',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
