// Authoring source for the P&G Hygiene and Health Care initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). This file is the
// writer. Part A chapters on reported financials are in PGHH.partA.js / partA2.js (Screener standalone = the whole
// company; no subsidiary). Part B (PGHH.research.js + part2-6, shared PGHH.ctx.js / ctx2.js) adds the research
// chapters, cover, rating and statement notes.
// FINANCIAL YEAR: July-June until June 2024, April-March from FY26; FY2024-25 was nine months. PGHH.patch.js gives the
// model a comparable 12-month FY25 (April 2024 to March 2025); the report says so wherever growth is shown, and uses
// 12-month April-March years rebuilt from quarters for history (PGHH.ctx.js).
// Usage: node tools/authoring/PGHH.js (runs PGHH.mult.js first; if the multiples change it rebuilds the model).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PGHH', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/PGHH.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PGHH: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }

if (require.main === module) {
  if (require('./PGHH.mult').syncMult().changed) require('child_process').execSync('node src/model.js PGHH', { cwd: ROOT, stdio: 'inherit' });
  for (const k of Object.keys(require.cache)) if (/PGHH\.(ctx|part|research)/.test(k)) delete require.cache[k];
  const PA = require('./PGHH.partA'), PA2 = require('./PGHH.partA2');
  const base = { financials: PA.financials, margins: PA.margins, capital: PA2.capital, balance: PA2.balance, ownershipBase: PA2.ownershipBase, statements: PA2.statements };
  const B = fs.existsSync(path.join(__dirname, 'PGHH.research.js')) ? require('./PGHH.research') : null;
  const report = {
    symbol: 'PGHH', listing: 'NSE: PGHH · BSE: 500459', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
