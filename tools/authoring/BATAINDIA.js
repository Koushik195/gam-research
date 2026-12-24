// Authoring source for the Bata India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (BATAINDIA.research.js +
// part2-6, shared BATAINDIA.ctx.js) adds the research chapters. BATAINDIA.val.js first syncs the derived multiples into
// assumptions.json. Usage: node tools/authoring/BATAINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BATAINDIA', 'research');
const ROOT = path.join(__dirname, '..', '..');
// As-of guard (TCS.js precedent): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text and the
// derived multiples stay frozen; the initiation is kept in versions/2026-09-30-initiation.json and public/frozen/.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BATAINDIA: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BATAINDIA.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, ADJ = Object.fromEntries(SG.annual.map(r => [r.fy, r.epsBeforeExceptional]));
const Y = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), div = sum('dividendsPaid', 'FY22', 'FY26');
const cashAll = BS.cash + BS.otherBank + BS.longDeposits + BS.currentInvestments;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Slow growth: ₹${n0(A.sales[ix('FY19')])} cr in FY19, ₹${n0(A.sales[ix('FY26')])} cr in FY26, flat since FY23; profit before one-offs has halved since FY23`,
  blocks: [
    { p: `Bata's consolidated revenue was ₹${n0(A.sales[ix('FY19')])} cr in FY19 and ₹${n0(A.sales[ix('FY26')])} cr in FY26: ${cagr('sales', 'FY19', 'FY26', 7).toFixed(1)}% a year over seven years, below inflation, so volumes have fallen. After the Covid collapse (FY21 revenue ₹${n0(A.sales[ix('FY21')])} cr and a loss) revenue recovered to ₹${n0(A.sales[ix('FY23')])} cr in FY23 and then stalled for three years. The EBITDA margin under Ind AS 116 (store rent sits below EBITDA as depreciation and interest) fell from ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23 to ${n1(A.ebitdaMargin[ix('FY26')])}% in FY26 as advertising rose and gross margin was given up to clear old stock. Reported profit swings with one-offs: a ₹134 cr land gain in FY25, ₹41-49 cr of VRS (voluntary retirement) charges in FY24 and FY26. Before exceptional items, EPS fell from ₹${n1(ADJ.FY23)} (FY23) to ₹${n1(ADJ.FY24)}, ₹${n1(ADJ.FY25)} and ₹${n1(ADJ.FY26)} (FY26).` },
    { pair: [
      { type: 'column', title: `Revenue: ~2.6% a year since FY19, flat since FY23`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: Ind AS 116 lifted it in FY20; it has slipped since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co + '. FY16-19 before Ind AS 116 (rent inside opex).' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before exceptional items: ₹25 in FY23, ₹13 in FY26', unit: 'EPS (₹)', x: Y.slice(4), series: [{ name: 'Reported', values: Y.slice(4).map(y => Math.round(A.eps[ix(y)] * 10) / 10), fmt: 'n1' }, { name: 'Before exceptional items', values: Y.slice(4).map(y => Math.round(ADJ[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY24 and AR FY26 note 39; GAM calculation (exceptional items net of tax at 25.17%)' },
      { type: 'column', title: 'Depreciation and lease interest take ~16% of revenue', unit: '% of revenue', x: Y.slice(1), series: [{ name: 'Depreciation', values: Y.slice(1).map(y => Math.round(A.dep[ix(y)] / A.sales[ix(y)] * 1000) / 10), fmt: 'pct' }, { name: 'Finance cost', values: Y.slice(1).map(y => Math.round(A.interest[ix(y)] / A.sales[ix(y)] * 1000) / 10), fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** Bata is a cash-generative brand whose revenue has grown slower than inflation for a decade. Cost actions (VRS at the Batanagar and Hosur factories, fewer vendors, leaner ranges) have protected profit, but the line that matters, revenue, grew 0.6% a year over FY23-26. Every forecast in this report hinges on whether the 2025-26 changes (franchise stores, new products, more advertising, a new CEO) turn that line.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Asset-light and cash-rich: little capex, most free cash paid out; ROE ~20% in FY23, ~11% in FY26 before one-offs',
  blocks: [
    { p: `Bata needs little capital: cash capex was ₹${n0(cap)} cr over FY22-26 against ₹${n0(cfo)} cr of operating cash (Screener). But operating cash flow under Ind AS 116 is before rent: in FY26 Bata paid ₹${n1(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n1(CF.FY26.leaseInterest)} cr of lease interest, plus ₹${n1(CF.FY26.licencePrincipal + CF.FY26.licenceInterest)} cr on the Hush Puppies licence. After those, free cash was ~₹${n0(CF.FY26.cfo - CF.FY26.capex - CF.FY26.leasePrincipal - CF.FY26.leaseInterest - CF.FY26.licencePrincipal - CF.FY26.licenceInterest)} cr in FY26. Dividends took ₹${n0(div)} cr over FY22-26, including ₹${n0(A.dividendsPaid[ix('FY23')])} cr (about ₹${Math.round(A.dividendsPaid[ix('FY23')] / 12.85)} a share) paid in FY23, mostly a special dividend. In FY27 it is paying ₹34 a share (₹9 final + ₹25 interim, ~₹437 cr), about twice our FY27E profit, from its cash pile. ROE was ${n1(A.roe[ix('FY23')])}% in FY23 and ${n1(A.roe[ix('FY26')])}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash covers capex many times; leases are the real "capex"', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Ind AS 116 from FY20: lease payments are financing cash flows.' },
      { type: 'line', title: 'ROE has fallen from ~20% to ~8% (reported)', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'FY26 cash after rent and royalty (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease and licence payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest (store rent)', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      ['Hush Puppies licence: principal + interest', n1(-CF.FY25.licencePrincipal - CF.FY25.licenceInterest), n1(-CF.FY26.licencePrincipal - CF.FY26.licenceInterest)],
      { hl: true, cells: ['**Free cash after rent and royalty**', `**${n1(CF.FY25.cfo - CF.FY25.capex - CF.FY25.leasePrincipal - CF.FY25.leaseInterest - CF.FY25.licencePrincipal - CF.FY25.licenceInterest)}**`, `**${n1(CF.FY26.cfo - CF.FY26.capex - CF.FY26.leasePrincipal - CF.FY26.leaseInterest - CF.FY26.licencePrincipal - CF.FY26.licenceInterest)}**`] },
      ['Land sale proceeds (Faridabad)', n1(CF.FY25.landProceeds), '–'],
      ['Dividends paid', n1(-CF.FY25.dividends), n1(-CF.FY26.dividends)],
      ['Memo: new right-of-use (lease) assets', n1(CF.FY25.rouAdditions), n1(CF.FY26.rouAdditions)],
    ], source: 'AR FY26 consolidated cash flow statement and note 4e' } },
    { callout: '**The capital question:** with no debt and ~₹670 cr of cash and deposits at Mar-26, Bata could fund a much faster franchise and store roll-out. It has instead returned cash (₹34 a share in FY27). That is shareholder-friendly in the short run, but it also says management sees few places to invest at good returns. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E on a smaller equity base after the payout.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No bank debt; ₹${n0(cashAll)} cr of cash and deposits against ₹${n0(BS.leaseLiabilities)} cr of lease liabilities at Mar-26`,
  blocks: [
    { p: `Bata has no borrowings apart from leases. At Mar-26 it held ₹${n0(cashAll)} cr of cash, bank deposits and liquid funds (₹${n1(BS.cash)} cr cash, ₹${n0(BS.otherBank)} cr other bank balances, ₹${n0(BS.longDeposits)} cr longer deposits, ₹${n0(BS.currentInvestments)} cr liquid funds), and owed ₹${n0(BS.leaseLiabilities)} cr on store leases and ₹${n0(BS.licenceLiability)} cr on the Hush Puppies licence (a US-dollar liability, so a weaker rupee raises it). Inventory, the main working-capital item, fell from ₹${n0(BS.inventoriesMar25)} cr to ₹${n0(BS.inventories)} cr (~${Math.round(A.inventoryDays[ix('FY26')])} days on Screener's basis) as ranges were cut and old stock cleared; management says inventory is 37% below Q1FY25 (Q1FY27 presentation). Receivables rose to ₹${n0(BS.receivables)} cr as franchise and distribution sales grew.` },
    { pair: [
      { type: 'line', title: 'Inventory days falling after the range clean-up', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (days on cost of materials)' },
      { type: 'column', title: 'Net debt incl. leases: ₹700-950 cr since FY23 as cash was paid out', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY17', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + ' (cash excludes deposits over 12 months)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (all lease liabilities)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. right-of-use and licence)', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + `. Longer bank deposits (₹${n0(BS.longDeposits)} cr at Mar-26) sit in other assets; the model adds them to net cash. In forecasts the model's "treasury" line is cash less lease liabilities; it does not deduct new leases (~₹300 cr a year), so it overstates net cash (engine limit, see valuation).` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the global Bata group 50.2%; LIC and Mirae ~20% between them; retail holders rising',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds trimming, retail holders rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding flat at 50.16% since 2022', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./BATAINDIA.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'BATAINDIA.research.js')) ? require('./BATAINDIA.research') : null;
  const report = {
    symbol: 'BATAINDIA', listing: 'NSE: BATAINDIA · BSE: 500043', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
