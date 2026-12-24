// KFin Technologies (KFINTECH): writes the derived P/E and EV/EBITDA multiples (KFINTECH.ctx2.js MULT) into assumptions.json, so the target follows
// the rule and nothing is typed by hand. Usage: node tools/authoring/KFINTECH.val.js, then node src/model.js KFINTECH (repeat once if
// the multiples moved, because forecast EPS feeds the own history).
process.env.KFIN_NOCHECK = '1';
const fs = require('fs');
const path = require('path');
const X = require('./KFINTECH.ctx');
const F = path.join(X.RD, 'assumptions.json');
const A = JSON.parse(fs.readFileSync(F, 'utf8'));
let changed = false;
for (const m of A.valuation.blend.methods) {
  const d = X.MULT[m.key]; if (!d) continue;
  if (JSON.stringify(m.multiple) !== JSON.stringify(d)) { console.log(`${m.key}: ${JSON.stringify(m.multiple)} -> ${JSON.stringify(d)}`); m.multiple = d; changed = true; }
}
if (changed) fs.writeFileSync(F, JSON.stringify(A, null, 1)); else console.log('multiples already derived:', JSON.stringify(X.MULT));
