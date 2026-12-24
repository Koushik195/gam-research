// Authoring source for the Astral initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A: ASTRAL.partA.js (financial trajectory, capital) and ASTRAL.partA2.js (balance sheet, ownership base, statements).
// Part B: ASTRAL.research.js + part2-6 with the shared ASTRAL.ctx.js. ASTRAL.val.js first syncs the revenue growth
// (business-line build) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/ASTRAL.js
const fs = require('fs');
const path = require('path');
// As-of guard (TCS.js precedent; Team A, 24-Dec-2026): tools/publish.js runs this script before it records a results update.
// Past the 30-Sep-2026 initiation as-of it must not rewrite initiation.json or let ASTRAL.val.js re-derive the multiples
// (that re-derivation put a target different from the Q2FY27 note into the history event on 22-Dec-2026).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'ASTRAL', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ASTRAL: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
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
