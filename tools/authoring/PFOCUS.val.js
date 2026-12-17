// PFOCUS: write the derived valuation inputs into assumptions.json. PFOCUS.ctx.js / ctx2.js derive
//   (1) the EV/EBITDA multiple: own one-year-forward median since 1-Apr-2021 (strike year out) x the widened peer set's
//       five-year move, nearest half-turn; bull and bear from the own 75th and 25th percentiles x the same move;
//   (2) the P/E cross-check multiple: the peer set's median trailing P/E at the as-of date (one multiple for all scenarios);
//   (3) the deduction for outside holders of DNEG: 11.7% of (enterprise value - net debt - settlement), per scenario, never
//       below zero.
// (3) depends on the model built with (1), so this script rebuilds the model between passes (at most three) until nothing
// changes. Usage: node tools/authoring/PFOCUS.val.js   (also run by PFOCUS.js)
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'PFOCUS', 'research', 'assumptions.json');
const same = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);

function pass() {
  for (const f of ['./PFOCUS.ctx', './PFOCUS.ctx2']) delete require.cache[require.resolve(f)];
  process.env.PFOCUS_NOCHECK = '1';
  const X = require('./PFOCUS.ctx');
  delete process.env.PFOCUS_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const grp = as.valuation.parts.find(p => /^Group/.test(p.name)), min = as.valuation.parts.find(p => /outside holders/.test(p.name)), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const changed = !same(grp.multiple, X.MULT) || !same(pe.multiple, X.PEMULT) || !same(min.adj, X.MINADJ);
  if (changed) {
    grp.multiple = { ...X.MULT }; pe.multiple = { ...X.PEMULT }; min.adj = { ...X.MINADJ };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  }
  return { changed, X };
}

function syncValuation() {
  let n = 0, r = pass();
  while (r.changed && n < 3) { execSync('node src/model.js PFOCUS', { cwd: ROOT, stdio: 'ignore' }); n += 1; r = pass(); }
  if (r.changed) throw new Error('PFOCUS.val: did not converge in three passes');
  console.log(`PFOCUS.val: ${n ? `updated in ${n} pass(es)` : 'unchanged'}. EV/EBITDA ${JSON.stringify(r.X.MULT)}, P/E ${JSON.stringify(r.X.PEMULT)}, outside holders ${JSON.stringify(r.X.MINADJ)}`);
  return r;
}

module.exports = { syncValuation };
if (require.main === module) syncValuation();
