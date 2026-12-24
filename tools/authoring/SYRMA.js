// Authoring source for the Syrma SGS Technology initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the owners' basis via
// SYRMA.patch.js). Part B (SYRMA.research.js + part2-6, shared SYRMA.ctx.js) adds the research chapters.
// SYRMA.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/SYRMA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SYRMA', 'research');
// As-of guard (added with the Q2FY27 update): once assumptions move past the 30-Sep-2026 initiation, this script (and
// SYRMA.val.js, which it runs) must not rewrite the initiation text or re-derive the multiples. tools/publish.js runs it.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SYRMA: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar 20(2[1-9])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 5.4 times FY21 in five years; margin fell to 6% in FY24 and recovered to 11%',
  blocks: [
    { p: 'Syrma SGS grew revenue from ₹886 cr in FY21 to ₹4,819 cr in FY26, about 40% a year, helped by the 2022 IPO money, new plants and two acquisitions. The path was not smooth. In FY23-FY24 the company chased low-margin consumer volume (consumer was 40% of FY24 revenue) and its operating margin (EBITDA before other income) fell from 11.5% in FY21 to 6.4% in FY24, while working capital ate the cash. Management then capped consumer at ~30% of sales and pushed exports, own-design (ODM) products and MedTech: the margin recovered to 8.5% in FY25 and 11.3% in FY26, and profit to owners rose from ₹107 cr (FY24) to ₹318 cr (FY26).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹886 cr in FY21, ₹4,819 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 6.4% in FY24, 11.3% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 13, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'What drove the FY26 margin (₹ crore)', head: ['', 'FY25', 'FY26', 'Comment'], wide: [3], rows: [
      ['Revenue from operations', '3,787', '4,819', '+27%; consumer +8%, everything else +38%'],
      ['Gross margin (revenue less materials)', '22.6%', '25.6%', 'Exports, ODM and MedTech up; consumer share 36% to 30%'],
      ['Operating EBITDA', '324', '545', '+68%; Elcome (from 16-Dec-2025) ~₹50 cr of it'],
      ['  of which net PLI (after sharing with customers)', 'n.d.', '~38', 'Gross ~₹80 cr; telecom and IT-hardware PLI'],
      { hl: true, cells: ['**Operating margin ex Elcome and PLI (approx.)**', '', '**~10%**', 'Still a clear recovery from FY24-25'] },
      ['Profit attributable to owners', '170', '318', 'Minorities took ₹28 cr (8%) in FY26'],
    ], source: 'Q4FY26 presentation and call (11/12-May-2026): Elcome EBITDA = ₹545 cr less "INR490-plus crores" ex Elcome; PLI ~₹38 cr net. Screener.in for owners\' profit.' } },
    { callout: '**Our view:** Syrma is an assembler whose margin depends on mix. When it chased consumer volume, margins halved and cash vanished; since FY25 the mix has been the right one. FY26 earnings are real but carry ~₹38 cr of PLI and a first slice of Elcome. On FY26 EPS of ₹16.48 the stock traded at ~108x on 30-Sep-2026; even on our FY28E EPS it is ~61x.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Two equity raises and a new PCB business: returns are recovering, but the next ₹1,600 cr is the test',
  blocks: [
    { p: 'Syrma has raised equity twice: the August-2022 IPO and a ₹1,000 cr QIP in August-2025 at ₹699 a share (8% dilution), used to repay debt. Operating cash flow was negative in FY22-FY24 (−₹192 cr in total) as inventory and receivables ballooned with the consumer push, then turned positive: ₹176 cr in FY25 and ₹290 cr in FY26 (53% of operating EBITDA). Capex has been modest (₹100-340 cr a year). The next phase is heavier: a bare-PCB plant (phase 1 ~₹400 cr, production from April 2027) and later HDI, flex PCB and copper-clad laminates (~₹800 cr more over FY28-FY30), about half of it to be refunded by central and state subsidies. Elcome cost ₹235 cr for 60%, with the remaining 40% (₹152 cr at fair value) to be bought in three tranches.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow turned positive in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 10% in FY24, 17% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ROE was 6.8% in FY24 and 13.8% in FY26 (owners\' profit on Screener net worth); management\'s goodwill-adjusted ROCE was 20.1%. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, around a ~13% cost of equity. The PCB plant will dilute returns until it fills (management: 40-50% utilisation and sub-10% EBITDA margin in year one). Dividends are small: ₹2 a share for FY26.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹467 cr at Mar-2026, ₹122 cr three months later: working capital is the swing factor',
  blocks: [
    { p: 'After the QIP, Syrma moved from ₹264 cr of net debt (Mar-2025) to ₹467 cr of net cash (Mar-2026: cash and investments ₹820 cr, debt ₹353 cr). In Q1FY27 it chose to stock up on scarce components ("inventory as a strategic asset"); working-capital loans rose by ~₹340 cr and net cash fell to ₹122 cr (debt ₹686 cr, cash and investments ₹808 cr). Net working-capital days were 63 at Mar-2026 (58 without Elcome) and 71 at Jun-2026. Receivables (₹1,841 cr at Mar-2026, 139 days on Screener\'s basis) are the largest asset. Off the balance sheet: contingent liabilities of ~₹6 cr and capital commitments of ₹158 cr; on it, a ₹152 cr liability to buy the rest of Elcome.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener basis): cycle down from 99 to 48 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth: ₹600 cr in FY21, ₹2,863 cr in FY26 (IPO and QIP)', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}'],
      ['Cash and bank', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}'],
      ['Investments (mostly treasury)', '{{A.investments.4|num}}', '{{A.investments.5|num}}', '{{A.investments.6|num}}', '{{A.investments.7|num}}'],
      ['Net fixed assets (incl. goodwill)', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}'],
      ['Trade payables', '{{A.payables.4|num}}', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}'],
    ], source: SRC.co + '. Contingent liabilities and commitments: AR FY26 consolidated note 40; Elcome liability: note 54.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 42.3%, Indian funds 15.9%, foreign funds 7.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters diluted by the QIP; Indian funds bought it', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.1 lakh (Mar-24) to 2.0 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./SYRMA.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'SYRMA.research.js')) ? require('./SYRMA.research') : null;
  const report = {
    symbol: 'SYRMA', listing: 'NSE: SYRMA · BSE: 543573', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
