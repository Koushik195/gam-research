// Authoring source for the Nestlé India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). This file is the
// writer: Part A chapters on reported financials are in NESTLEIND.partA.js / partA2.js / partA3.js (Screener consolidated;
// FY = April-March since the 15-month FY24, calendar years before); Part B (NESTLEIND.research.js + part2-6, shared
// NESTLEIND.ctx.js / ctx2.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/NESTLEIND.js
const fs = require('fs');
const path = require('path');
const { financials, RD } = require('./NESTLEIND.partA');
const { margins, capital } = require('./NESTLEIND.partA2');
const { balance, ownershipBase, statements } = require('./NESTLEIND.partA3');
const statementNotes = {};
module.exports = { financials, margins, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'NESTLEIND.research.js')) ? require('./NESTLEIND.research') : null;
  const report = {
    symbol: 'NESTLEIND', listing: 'NSE: NESTLEIND · BSE: 500790', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, margins, capital, balance, ownershipBase, statements }) : [financials, margins, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
