// Authoring source for the Supreme Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A: SUPREMEIND.partA.js (financial trajectory, capital) and SUPREMEIND.partA2.js (balance sheet, ownership base, statements).
// Part B: SUPREMEIND.research.js + part2-6 with the shared SUPREMEIND.ctx.js. SUPREMEIND.val.js first syncs the revenue growth
// (business-line build), the associate line in other income and the derived multiples into assumptions.json.
// Usage: node tools/authoring/SUPREMEIND.js
const fs = require('fs');
const path = require('path');
// As-of guard: once a results update moves assumptions.asOf past the initiation date, the 30-Sep text (and the multiples
// derived then) stay frozen: do not re-sync assumptions or rewrite initiation.json (tools/publish.js runs this script).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'SUPREMEIND', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SUPREMEIND: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const { financials, capital, RD } = require('./SUPREMEIND.partA');
const { balance, ownershipBase, statements } = require('./SUPREMEIND.partA2');

if (require.main === module) {
  const v = require('./SUPREMEIND.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js SUPREMEIND, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'SUPREMEIND.research.js')) ? require('./SUPREMEIND.research') : null;
  const p = { financials, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'SUPREMEIND', listing: 'NSE: SUPREMEIND · BSE: 509930', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
