// Adani Energy Solutions report, Part A (continued): annotated statements and the build step that writes
// research/initiation.json. Called from ADANIENSOL.js when run directly.
const fs = require('fs');
const path = require('path');

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue (incl. SCA construction and traded power)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items on Screener)' },
      { fn: "g('fin.ebitda')[i] - g('fin.dep')[i] + g('fin.otherIncome')[i] - g('fin.pbt')[i]", name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹; FY26 pro forma on post-QIP shares)', fmt: 'n2' },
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
  'sales@FY20': 'Adani Electricity Mumbai (bought Aug-2018) in for a full year.',
  'otherIncome@FY25': '₹1,506 cr exceptional loss on the Dahanu carve-out sits here on Screener.',
  'pat@FY25': 'After the Dahanu loss; company adjusted PAT ₹1,810 cr (before minorities).',
  'pat@FY26': 'Owners\' profit; ₹110 cr to QIA\'s 25.1% of AEML.',
  'eps@FY26': 'Pro forma: ₹2,283 cr ÷ 122.30 cr post-QIP shares (reported ₹19.0 on 120.1 cr).',
  'capex@FY26': 'Incl. ₹7,135 cr of SCA construction (transmission and smart meters).',
  'sales@FY27E': 'GAM: ESP adds ~₹7,500 cr of traded power revenue.',
  'ebitda@FY27E': 'GAM: ESP ₹1,550 cr; transmission ₹7,033 cr.',
  'cfo@FY27E': 'GAM: after an ~₹8,700 cr build-up of SCA financial assets (construction to be recovered through tariffs), which the model carries in working capital.',
  'capex@FY27E': 'GAM: guided ₹22,000 cr less the SCA working-capital build.',
  'sales@Q1FY27': 'ESP scale-up: ₹1,906 cr of revenue.',
};

function main(A) {
  require('./ADANIENSOL.val').syncVal();
  const RD = A.RD;
  const B = fs.existsSync(path.join(__dirname, 'ADANIENSOL.research.js')) ? require('./ADANIENSOL.research') : null;
  const parts = { ...A, statements };
  const report = {
    symbol: 'ADANIENSOL', listing: 'NSE: ADANIENSOL · BSE: 539254', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : [A.financials, A.capital, A.balance, A.ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}

module.exports = { statements, statementNotes, main };
