// PVR INOX: write the derived multiples into assumptions.json. PVRINOX.ctx.js / ctx2.js derive (a) the EV/EBITDA multiple on
// EBITDA before Ind AS 116 (own one-year-forward median from 1-Apr-2024 x the widened peer set's EV/EBITDA move over the same
// window; bull 75th / bear 25th percentile x the move; nearest half-turn), (b) the same on the reported basis for the
// cross-check, and (c) the Sep-28E lease liabilities added back in the sum of the parts. The forward history uses our FY27E-28E
// EBITDA, which does not depend on the multiples, so one pass converges; the next node src/model.js PVRINOX carries them through.
// Usage: node tools/authoring/PVRINOX.val.js   (also run by PVRINOX.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PVRINOX', 'research', 'assumptions.json');

function syncMultiples() {
  process.env.PVRINOX_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/PVRINOX\.ctx/.test(k)) delete require.cache[k];
  const X = require('./PVRINOX.ctx');
  delete process.env.PVRINOX_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const parts = as.valuation.parts, ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const before = JSON.stringify(as);
  parts.filter(p => p.seg).forEach(p => (p.multiple = { ...X.evMULT }));
  ev.multiple = { ...X.repMULT };
  const la = Math.round(X.leasesSep28 * 10) / 10;
  parts.filter(p => p.adj).forEach(p => (p.adj = { base: la, bull: la, bear: la }));
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`PVRINOX.val: ${changed ? 'updated (re-run node src/model.js PVRINOX, then node tools/authoring/PVRINOX.js)' : 'unchanged'}. Pre-Ind AS EV/EBITDA ${JSON.stringify(X.evMULT)}, reported ${JSON.stringify(X.repMULT)}, lease add-back ${la}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
