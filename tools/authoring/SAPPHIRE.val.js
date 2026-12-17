// Sapphire Foods: write the derived multiples into assumptions.json. SAPPHIRE.ctx.js derives the EV/EBITDA multiple (own
// one-year-forward EV/EBITDA median from 1-Apr-2022 x the QSR peers' EV/EBITDA move against their medians over the same window;
// bull 75th / bear 25th percentile x the move; nearest half-turn). The P/E cross-check uses Jubilant FoodWorks' derived forward
// P/E (Sapphire's own P/E history is unusable). The forward history uses our FY27E/FY28E EBITDA, which does not depend on the
// multiples, so one pass converges; the next node src/model.js SAPPHIRE carries them through.
// Usage: node tools/authoring/SAPPHIRE.val.js   (also run by SAPPHIRE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SAPPHIRE', 'research', 'assumptions.json');

function syncMultiples() {
  process.env.SAPPHIRE_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/SAPPHIRE\.ctx/.test(k)) delete require.cache[k];
  const X = require('./SAPPHIRE.ctx');
  delete process.env.SAPPHIRE_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const parts = as.valuation.parts, pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const before = JSON.stringify(as);
  parts.filter(p => p.seg).forEach(p => (p.multiple = { ...X.evMULT }));
  pe.multiple = { ...X.peMULT };
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SAPPHIRE.val: ${changed ? 'updated (re-run node src/model.js SAPPHIRE, then node tools/authoring/SAPPHIRE.js)' : 'unchanged'}. EV/EBITDA ${JSON.stringify(X.evMULT)}, P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
