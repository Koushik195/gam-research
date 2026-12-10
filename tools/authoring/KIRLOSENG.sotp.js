// Kirloskar Oil Engines: carry the sum of the parts into the engine. The engine cannot add parts to a P/E (src/forecast.js
// blend), so the SOTP value per share (base, bull, bear; computed in KIRLOSENG.ctx2.js from the built model: standalone P/E +
// KOEL Fluid Dynamics P/E + Arka P/B) is written into assumptions.json as the primary method's multiple of standalone Sep-28E
// EPS, with the EV/EBITDA cross-check multiples alongside. The next `node src/model.js KIRLOSENG` reproduces the SOTP target in
// the report and in the Excel model (TargetPrice = implied multiple x Sep-28E EPS). EPS does not depend on the multiples, so
// one pass converges; the script reports whether anything changed. (TVSMOTOR.sotp.js precedent.)
// Usage: node tools/authoring/KIRLOSENG.sotp.js   (also run by KIRLOSENG.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KIRLOSENG', 'research', 'assumptions.json');

function syncSotp() {
  for (const m of ['./KIRLOSENG.ctx', './KIRLOSENG.ctx2']) delete require.cache[require.resolve(m)];
  const { SOTP, evMULT } = require('./KIRLOSENG.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, prim = ms.find(m => m.role === 'primary'), ev = ms.find(m => m.key === 'ev');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 100) / 100]));
  const changed = ['base', 'bull', 'bear'].filter(k => prim.multiple[k] !== want[k] || ev.multiple[k] !== evMULT[k]);
  if (changed.length) {
    prim.multiple = want; ev.multiple = { ...evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`KIRLOSENG.sotp: multiples updated (${changed.join(', ')}): P/E-implied ${JSON.stringify(want)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js KIRLOSENG, then this script again.`);
  } else console.log(`KIRLOSENG.sotp: unchanged ${JSON.stringify(want)}; SOTP ₹${SOTP.base.perShare.toFixed(1)} / bull ₹${SOTP.bull.perShare.toFixed(1)} / bear ₹${SOTP.bear.perShare.toFixed(1)}`);
  return { changed: changed.length > 0, want };
}

module.exports = { syncSotp };
if (require.main === module) syncSotp();
