// Authoring source for the Finolex Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A: FINPIPE.partA.js (financial trajectory, capital) and FINPIPE.partA2.js (balance sheet, ownership base, statements).
// Part B: FINPIPE.research.js + part2-6 with the shared FINPIPE.ctx.js (+ ctx2). FINPIPE.val.js first syncs the non-treasury other
// income (FCL dividend and associates, grossed up), the treasury yield (cash part only) and the SOTP-implied multiples.
// Usage: node tools/authoring/FINPIPE.js
const fs = require('fs');
const path = require('path');
const { financials, capital, RD } = require('./FINPIPE.partA');
const { balance, ownershipBase, statements } = require('./FINPIPE.partA2');

if (require.main === module) {
  const v = require('./FINPIPE.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js FINPIPE, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'FINPIPE.research.js')) ? require('./FINPIPE.research') : null;
  const p = { financials, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'FINPIPE', listing: 'NSE: FINPIPE · BSE: 500940', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
