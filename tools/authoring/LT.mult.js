// Larsen & Toubro: carry the bottom-up profit build and the sum of the parts into the engine.
// (1) The engine has no minority-interest line, so the 'tax' rate in assumptions.json is the combined tax-and-minority rate
//     that makes engine PAT equal the build in LT.ctx.js (core business + L&T's share of LTM, LTTS and LTF profit from our
//     own models). (2) The engine cannot add listed stakes to a P/E, so the SOTP value per share (core P/E x core Sep-28E EPS
//     + the three stakes at the 30-Sep-2026 close less 20%) is written as the primary method's multiple of consolidated
//     Sep-28E EPS, with the consolidated P/E cross-check multiples alongside. Re-run `node src/model.js LT` and this script
//     until it reports 'unchanged' (the rate must settle before the multiples do; two passes).
// Usage: node tools/authoring/LT.mult.js   (also run by LT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LT', 'research', 'assumptions.json');

function syncMult() {
  for (const m of ['./LT.ctx', './LT.ctx2']) delete require.cache[require.resolve(m)];
  const { BUILD, SOTP, PEC } = require('./LT.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, prim = ms.find(m => m.role === 'primary'), pec = ms.find(m => m.key === 'pecons');
  const rate = BUILD.map(x => Math.round(x.wantRate * 10000) / 10000);
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 100) / 100]));
  const changed = [];
  if (rate.some((r, i) => Math.abs(r - as.taxRate[i]) > 1e-4)) { as.taxRate = rate; changed.push('taxRate'); }
  if (['base', 'bull', 'bear'].some(k => prim.multiple[k] !== want[k])) { prim.multiple = want; changed.push('sotp multiple'); }
  if (['base', 'bull', 'bear'].some(k => pec.multiple[k] !== PEC[k])) { pec.multiple = { ...PEC }; changed.push('consolidated P/E'); }
  if (changed.length) {
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`LT.mult: updated ${changed.join(', ')}: rate ${JSON.stringify(rate)}, implied ${JSON.stringify(want)}, P/E ${JSON.stringify(PEC)}. Re-run node src/model.js LT, then this script again.`);
  } else console.log(`LT.mult: unchanged; rate ${JSON.stringify(rate)}; SOTP ₹${SOTP.base.perShare.toFixed(1)} / bull ₹${SOTP.bull.perShare.toFixed(1)} / bear ₹${SOTP.bear.perShare.toFixed(1)}`);
  return { changed: changed.length > 0, want };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
