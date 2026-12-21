// IndiGo: write the derived multiples into assumptions.json. INDIGO.ctx.js / ctx2.js derive (a) the EV/EBITDA multiple on
// EBITDA before forex (own one-year-forward median from 1-Apr-2023 x the transport / infrastructure-asset set's EV/EBITDA move
// over the same window; bull 75th / bear 25th percentile x the move; nearest half-turn) and (b) the same on reported EBITDA
// (forex in) for the cross-check. The forward history uses our FY27E-28E EBITDA, which does not depend on the multiples, so
// one pass converges; the next `node src/model.js INDIGO` carries them through.
// Usage: node tools/authoring/INDIGO.val.js   (also run by INDIGO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INDIGO', 'research', 'assumptions.json');

function syncMultiples() {
  process.env.INDIGO_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/INDIGO\.ctx/.test(k)) delete require.cache[k];
  const X = require('./INDIGO.ctx');
  delete process.env.INDIGO_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as);
  as.valuation.parts.filter(p => p.seg).forEach(p => (p.multiple = { ...X.evMULT }));
  as.valuation.blend.methods.find(m => m.key === 'ev').multiple = { ...X.repMULT };
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INDIGO.val: ${changed ? 'updated (re-run node src/model.js INDIGO, then node tools/authoring/INDIGO.js)' : 'unchanged'}. EV/EBITDA before forex ${JSON.stringify(X.evMULT)}, reported ${JSON.stringify(X.repMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
