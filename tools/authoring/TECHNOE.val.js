// TECHNOE: write the derived multiples into assumptions.json. TECHNOE.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since Apr-2021 on EPS before one-offs x the capital-goods set's five-year move, nearest half-turn; bull = post-re-rating
// window from Apr-2024 x the same-window move; bear = pre-re-rating window Apr-2021 to Mar-2024 x the five-year move) and the
// EV/EBITDA cross-check multiple. Multiples feed the target, not the EPS, so one model -> val pass settles it.
// Usage: node tools/authoring/TECHNOE.val.js (also run by TECHNOE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TECHNOE', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./TECHNOE.ctx')];
  delete require.cache[require.resolve('./TECHNOE.ctx2')];
  const X = require('./TECHNOE.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TECHNOE.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js TECHNOE, then node tools/authoring/TECHNOE.js.`);
  } else console.log(`TECHNOE.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
