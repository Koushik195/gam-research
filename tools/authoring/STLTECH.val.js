// STLTECH: write the derived multiples into assumptions.json. STLTECH.ctx.js derives the EV/EBITDA multiple (own one-year-
// forward EV/EBITDA median since 1-Apr-2026, the turnaround window, every weekly close, x the same-window move of the
// telecom-equipment + cables peer set, nearest half-turn; bull = the higher of base and the own median, bear = 25th percentile
// x the move) and the P/E cross-check multiple the same way. Every EV part of the SOTP (segments, eliminations, unallocated)
// carries the same multiple, so the SOTP is a single EV/EBITDA on Sep-28E group EBITDA. The own multiples use our FY28E
// EBITDA/EPS, which do not depend on the multiples, so one pass converges; the next `node src/model.js STLTECH` carries them.
// Usage: node tools/authoring/STLTECH.val.js (also run by STLTECH.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'STLTECH', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./STLTECH.ctx')];
  delete require.cache[require.resolve('./STLTECH.ctx2')];
  const X = require('./STLTECH.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const evParts = as.valuation.parts.filter(p => p.seg || p.unalloc), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = evParts.some(p => !same(p.multiple, X.MULT)) || !same(pe.multiple, X.peMULT);
  if (changed) {
    evParts.forEach(p => { p.multiple = { ...X.MULT }; });
    pe.multiple = { ...X.peMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`STLTECH.val: updated. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}. Re-run node src/model.js STLTECH, then node tools/authoring/STLTECH.js.`);
  } else console.log(`STLTECH.val: unchanged. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
