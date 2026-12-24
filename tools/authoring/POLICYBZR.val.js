// PB Fintech: write the derived P/E multiples into assumptions.json. POLICYBZR.ctx.js derives them (own one-year-forward P/E median
// since 1-Apr-2024, the turnaround-rule window, x the platform and capital-market peers' P/E move against their medians over the same
// window; nearest half-turn; bull = no move, bear = 25th percentile x move). This script stores them, with the "why" text, so the engine
// and the Excel model carry the same target. EPS does not depend on the multiple, so one pass converges.
// Usage: node tools/authoring/POLICYBZR.val.js (also run by POLICYBZR.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'POLICYBZR', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./POLICYBZR.ctx')];
  const X = require('./POLICYBZR.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const why = `House rule (PLAYBOOK §4/§7c, turnaround window): our own one-year-forward P/E since 1-Apr-2024 (the April after FY24, the first full year of profit) has a median of ${X.n1(X.PES.med)}x (25th percentile ${X.n1(X.PES.p25)}x, ${X.PES.n} weekly closes); the peer set (Info Edge, IndiaMART, CDSL, CAMS, KFin Technologies) trades ${X.pc1(X.secPe)} against its own medians over the same window, so the base multiple is ${X.n1(X.PES.med)}x × ${X.n2(X.kPe)} = ${X.peMULT.base}x to the nearest half-turn (bull ${X.peMULT.bull}x with no sector move; bear ${X.peMULT.bear}x = 25th percentile × move). Applied to Sep-28E EPS of ₹${X.n2(X.epsSep)}.`;
  const changed = !['base', 'bull', 'bear'].every(k => pe.multiple?.[k] === X.peMULT[k]) || pe.why !== why;
  if (changed) {
    pe.multiple = { ...X.peMULT };
    pe.why = why;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`POLICYBZR.val: updated. P/E ${JSON.stringify(X.peMULT)}. Re-run node src/model.js POLICYBZR, then node tools/authoring/POLICYBZR.js.`);
  } else console.log(`POLICYBZR.val: unchanged. P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
