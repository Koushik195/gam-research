// Finolex Cables: carry the sum of the parts into the engine. The engine cannot add a listed stake to a P/E (src/forecast.js
// blend), so the SOTP value per share (base, bull, bear; FINCABLES.ctx2.js: core P/E x core Sep-28E EPS + the Finolex
// Industries stake at the 30-Sep-2026 close less 20%) is written into assumptions.json as the primary method's multiple of
// standalone Sep-28E EPS, with the EV/EBITDA cross-check multiples alongside. The next `node src/model.js FINCABLES`
// reproduces the SOTP target in the report and in the Excel model (TargetPrice = implied multiple x Sep-28E EPS). EPS does
// not depend on the multiples, so one pass converges. (KIRLOSENG.sotp.js / TVSMOTOR.sotp.js precedent.)
// Usage: node tools/authoring/FINCABLES.sotp.js   (also run by FINCABLES.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'FINCABLES', 'research', 'assumptions.json');

function syncSotp() {
  for (const m of ['./FINCABLES.ctx', './FINCABLES.ctx2']) delete require.cache[require.resolve(m)];
  const { SOTP, evMULT } = require('./FINCABLES.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, prim = ms.find(m => m.role === 'primary'), ev = ms.find(m => m.key === 'ev');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 100) / 100]));
  const changed = ['base', 'bull', 'bear'].filter(k => prim.multiple[k] !== want[k] || ev.multiple[k] !== evMULT[k]);
  if (changed.length) {
    prim.multiple = want; ev.multiple = { ...evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`FINCABLES.sotp: multiples updated (${changed.join(', ')}): implied ${JSON.stringify(want)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js FINCABLES, then this script again.`);
  } else console.log(`FINCABLES.sotp: unchanged ${JSON.stringify(want)}; SOTP ₹${SOTP.base.perShare.toFixed(1)} / bull ₹${SOTP.bull.perShare.toFixed(1)} / bear ₹${SOTP.bear.perShare.toFixed(1)}`);
  return { changed: changed.length > 0, want };
}

module.exports = { syncSotp };
if (require.main === module) syncSotp();
