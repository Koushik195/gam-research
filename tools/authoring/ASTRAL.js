// Authoring source for the Astral initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A: ASTRAL.partA.js (financial trajectory, capital) and ASTRAL.partA2.js (balance sheet, ownership base, statements).
// Part B: ASTRAL.research.js + part2-6 with the shared ASTRAL.ctx.js. ASTRAL.val.js first syncs the revenue growth
// (business-line build) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/ASTRAL.js
const fs = require('fs');
const path = require('path');
const { financials, capital, RD } = require('./ASTRAL.partA');
const { balance, ownershipBase, statements } = require('./ASTRAL.partA2');

if (require.main === module) {
  const v = require('./ASTRAL.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js ASTRAL, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'ASTRAL.research.js')) ? require('./ASTRAL.research') : null;
  const p = { financials, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'ASTRAL', listing: 'NSE: ASTRAL · BSE: 532830', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
