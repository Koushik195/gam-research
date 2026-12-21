// CESC report, Part A (continued): balance sheet, ownership base, annotated financials, and the writer.
const fs = require('fs');
const path = require('path');
const P = require('./CESC');
const { RD, MODEL, FF, NDF, NDE, RL, RR, SRC, n0, v } = P;
const ndCo = FF.years.map((_, i) => NDF[i] / (FF.ebitda[i] + FF.otherIncome[i])); // incl. other and regulatory income

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹15,945 cr at Mar-26; on our plan ~₹${n0(Math.round(NDF[2] / 1000) * 1000)} cr by FY29E, and CARE expects new equity`,
  blocks: [
    { p: `At Mar-2026 borrowings (incl. leases) were ₹${n0(v('borrowings', 'FY26'))} cr against ₹${n0(v('cash', 'FY26'))} cr of cash and bank balances and ₹${n0(v('investments', 'FY26'))} cr of investments: net debt ₹${n0(v('netDebt', 'FY26'))} cr on Screener's basis, up from ₹${n0(v('netDebt', 'FY24'))} cr two years earlier. CARE (AA/Stable, 12-Aug-2026) puts net debt at 4.7x EBITDA excluding regulatory income and gearing at 1.65x, and says the ₹5,500 cr of year-end cash covers the ~₹3,500-4,000 cr of equity the renewables need over the next 12-18 months. Because the ReNew purchase uses much of that cash, CARE expects a fresh equity raise at Purvah by FY28-end (management: an external investor at Purvah "in the medium term"). On our capex (₹${FF.capex.map(n0).join(' / ')} cr, incl. ReNew's ₹4,859 cr EV and its ~₹3,259 cr of project debt) net debt reaches ₹${NDF.map(n0).join(' / ')} cr at Mar-27E/28E/29E: ${NDE.join('x / ')}x Screener EBITDA, or ${ndCo.map(x => x.toFixed(1)).join('x / ')}x EBITDA including other and regulatory income. We assume no new equity and dividends of ₹6 a share. Consumers' security deposits (~₹2,600 cr) are a further cheap liability we do not count as debt.` },
    { pair: [
      { type: 'column', title: 'Net debt: flat for a decade, then a step up', unit: 'Net debt (₹ crore, Screener basis; forecasts = model)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(v('netDebt', f))), ...NDF], fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27E includes the ReNew SPVs (EV ₹4,859 cr).' },
      { type: 'line', title: 'Debtor days: down from 73 to 47', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ...[['Net worth (owners)', 'netWorth'], ['Borrowings (incl. leases)', 'borrowings'], ['Cash and bank balances', 'cash'], ['Investments', 'investments'], ['Net fixed assets', 'fixedAssets'], ['Capital work in progress', 'cwip']].map(([l, k]) => [l, ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(v(k, f)))]),
      ['Regulatory deferral balances (debit)', '–', '–', '7,745', '8,666'],
    ], source: SRC.co + '. Regulatory deferral balances from AR FY26 (₹3,032 cr of it is deferred tax recoverable from consumers); they sit in other assets.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Goenka group 52.11%, nothing pledged; Indian institutions 26.1%, foreign funds 11.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions up, foreign funds down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 3.5 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other and regulatory income)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income incl. regulatory income' }, { name: 'Finance cost', fn: "i < 12 ? g('A.interest')[i] : g('F.interest')[i - 12]" },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income incl. regulatory income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

function write() {
  require('./CESC.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'CESC.research.js')) ? require('./CESC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'CESC', listing: 'NSE: CESC · BSE: 500084', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}

module.exports = { balance, ownershipBase, statements, write };
