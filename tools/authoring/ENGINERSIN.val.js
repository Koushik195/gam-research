// Engineers India: carry the sum of the parts into the engine. The engine cannot add the Numaligarh and Ramagundam stakes to a
// P/E (src/forecast.js blend), so the SOTP value per share (core P/E x core Sep-28E EPS + the two stakes at book, base / bull /
// bear; ENGINERSIN.ctx2.js) is written into assumptions.json as the primary method's multiple of consolidated Sep-28E EPS, with
// the consolidated P/E cross-check multiples alongside (KIRLOSENG.sotp.js / LT.mult.js precedent). The next
// `node src/model.js ENGINERSIN` reproduces the SOTP target in the report and in Excel (TargetPrice = implied multiple x EPS).
// Usage: node tools/authoring/ENGINERSIN.val.js   (also run by ENGINERSIN.js); repeat model -> val until "unchanged".
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ENGINERSIN', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./ENGINERSIN.ctx', './ENGINERSIN.ctx2']) delete require.cache[require.resolve(m)];
  const { SOTP, PEC } = require('./ENGINERSIN.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, prim = ms.find(m => m.role === 'primary'), pec = ms.find(m => m.key === 'pecons');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 100) / 100]));
  const changed = ['base', 'bull', 'bear'].some(k => prim.multiple[k] !== want[k] || pec.multiple[k] !== PEC[k]);
  if (changed) {
    prim.multiple = want; pec.multiple = { ...PEC };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ENGINERSIN.val: updated. SOTP-implied ${JSON.stringify(want)}, consolidated P/E ${JSON.stringify(PEC)}. Re-run node src/model.js ENGINERSIN, then this script again.`);
  } else console.log(`ENGINERSIN.val: unchanged ${JSON.stringify(want)}; SOTP ₹${SOTP.base.perShare.toFixed(1)} / bull ₹${SOTP.bull.perShare.toFixed(1)} / bear ₹${SOTP.bear.perShare.toFixed(1)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
