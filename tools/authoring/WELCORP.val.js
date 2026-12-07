// Welspun Corp: write the derived multiples into assumptions.json. WELCORP.ctx.js derives the P/E multiple (own one-year-
// forward P/E median since Apr-2021 on EPS before one-offs, x the five-year move of the steel-pipes peer set, nearest
// half-turn; bull = the higher of base and the own median, bear = 25th percentile x the move) and the EV/EBITDA cross-check
// multiple. The own forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the
// next `node src/model.js WELCORP` carries them into the report. Usage: node tools/authoring/WELCORP.val.js (also run by WELCORP.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'WELCORP', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./WELCORP.ctx', './WELCORP.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./WELCORP.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  pe.why = 'How the street values Welspun Corp: most notes quote P/E on FY28E (Kotak PCG ~19x, Nuvama ~22x); Equirus and Systematix use EV/EBITDA (13x Dec-27; SOTP on 1HFY29E), our cross-check. P/E also carries the EPIC associate profit that EV/EBITDA leaves out. Multiple derived in WELCORP.ctx.js: own one-year-forward P/E median since Apr-2021 on EPS before one-offs (FY23 trough left out) x the five-year move of the steel-pipes peer set, nearest half-turn.';
  ev.why = 'Cross-check: the stock\'s own one-year-forward EV/EBITDA median since Apr-2021 x the peers\' EV/EBITDA move (WELCORP.ctx.js); net cash at the target date incl. EPIC at book.';
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`WELCORP.val: ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}${changed ? '. Re-run node src/model.js WELCORP, then node tools/authoring/WELCORP.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
