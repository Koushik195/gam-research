// Tata Power report, Part A (continued): annotated statements and the build step that writes research/initiation.json.
// Called from TATAPOWER.js when run directly.
const fs = require('fs');
const path = require('path');

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis: before other income and regulatory income)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. regulatory income, JV share and, on Screener, exceptional items)' },
      { fn: "g('fin.ebitda')[i] - g('fin.dep')[i] + g('fin.otherIncome')[i] - g('fin.pbt')[i]", name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {
  'pat@FY18': 'Includes ₹2,712 cr of pre-tax exceptional gains (₹2,063 cr after tax; Screener).',
  'pat@FY19': 'Includes ₹3,206 cr of pre-tax exceptional gains (₹2,242 cr after tax; Screener).',
  'sales@FY22': 'All four Odisha discoms in (taken over Jun-2020 to Apr-2021).',
  'pat@FY23': 'Indonesian coal at record prices (JV share and dividends); +₹120 cr post-tax exceptional.',
  'pat@FY25': 'After a ₹422 cr post-tax exceptional loss (company); ₹4,393 cr before it.',
  'sales@FY26': 'Mundra shut 3-Jul-2025 to 31-Mar-2026 (overhaul and tariff reset).',
  'pat@FY26': 'Owners\' profit; ₹1,370 cr to minorities. Incl. TPDDL\'s ₹239 cr post-tax regulatory true-up (owners\' 51%: ₹122 cr) and after a ₹94 cr impairment.',
  'capex@FY25': 'From the company cash flow (MOSL); Screener files it under other investing items.',
  'capex@FY26': 'From the company cash flow (MOSL); Screener files it under other investing items.',
  'cfo@FY26': 'Working capital and regulatory balances up (Delhi regulatory assets ₹4,928 cr at Mar-26).',
  'sales@FY27E': 'GAM: Mundra back for a full year under the SPPA (~₹10,500 cr).',
  'ebitda@FY27E': 'GAM: company basis ₹17,960 cr less ₹2,400 cr of other and regulatory income.',
  'capex@FY27E': 'GAM ₹24,000 cr vs ₹25,000 cr guided.',
  'sales@Q1FY27': 'Mundra under the SPPA from 1-Apr-2026; TP Solar ₹2,462 cr (+53%).',
};

function main(A) {
  require('./TATAPOWER.val').syncVal();
  const RD = A.RD;
  const B = fs.existsSync(path.join(__dirname, 'TATAPOWER.research.js')) ? require('./TATAPOWER.research') : null;
  const parts = { ...A, statements };
  const report = {
    symbol: 'TATAPOWER', listing: 'NSE: TATAPOWER · BSE: 500400', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : [A.financials, A.capital, A.balance, A.ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  // Internal source tags in the research JSON (q1call, q1ppt, ...) are spelled out for readers.
  const TAGS = { q1call: 'Q1FY27 call', q4call: 'Q4FY26 call', q1ppt: 'Q1FY27 presentation', q4ppt: 'Q4FY26 presentation' };
  const out = JSON.stringify(report, null, 1).replace(/ \(company history slide\)/g, '').replace(/\((q1call|q4call|q1ppt|q4ppt)\)/g, (m, t) => '(' + TAGS[t] + ')');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), out);
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}

module.exports = { statements, statementNotes, main };
