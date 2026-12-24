// JM Financial: carry the sum of the parts into the lender engine (ABCAPITAL.sotp.js precedent). The engine values lenders only
// on P/E, P/B, justified P/B or residual income (src/forecast-lender.js), so the SOTP value per share (base, bull, bear; computed
// in JMFINANCIL.ctx1.js from the built model) is written into assumptions.json as the primary method's multiple of Sep-28E book
// (bull/bear on their own scenario book). The next `node src/model.js JMFINANCIL` reproduces the SOTP target in the report and
// in Excel (TargetPrice = multiple x Sep-28E book). Book does not depend on the multiple, so one pass converges.
// Also keeps the group P/E cross-check multiple in step with the rule. Usage: node tools/authoring/JMFINANCIL.sotp.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JMFINANCIL', 'research', 'assumptions.json');

function syncSotp() {
  for (const k of Object.keys(require.cache)) if (/JMFINANCIL\.ctx/.test(k)) delete require.cache[k];
  const X = require('./JMFINANCIL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const prim = as.valuation.blend.methods.find(m => m.role === 'primary'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(X.SOTP[k].implied * 10000) / 10000]));
  const wantPe = { base: X.peMult, bull: X.peBull, bear: X.peBear };
  const changed = ['base', 'bull', 'bear'].filter(k => prim.multiple[k] !== want[k] || pe.multiple[k] !== wantPe[k]);
  if (changed.length) {
    prim.multiple = want; pe.multiple = wantPe;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`JMFINANCIL.sotp: multiples updated (${changed.join(', ')}): SOTP ${JSON.stringify(want)}, P/E ${JSON.stringify(wantPe)}. Re-run node src/model.js JMFINANCIL, then this script again.`);
  } else console.log(`JMFINANCIL.sotp: unchanged ${JSON.stringify(want)}; SOTP ₹${X.SOTP.base.perShare.toFixed(1)} / bull ₹${X.SOTP.bull.perShare.toFixed(1)} / bear ₹${X.SOTP.bear.perShare.toFixed(1)}`);
  return { changed: changed.length > 0, want };
}

module.exports = { syncSotp };
if (require.main === module) syncSotp();
