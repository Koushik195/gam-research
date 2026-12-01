// VBL: write the derived multiples into assumptions.json (JUBLFOOD.val.js pattern). VBL.mult.js derives them from VBL's own
// one-year-forward P/E and EV/EBITDA since Apr-2021 x the FMCG sector move (P/E -28.3%, EV/EBITDA -27.9%), nearest half-turn;
// bull = 75th percentile x move, bear = 25th percentile x move. The history uses our CY26E/CY27E EPS and EBITDA, which do not
// depend on the multiples, so one pass converges; the next `node src/model.js VBL` carries them through.
// Usage: node tools/authoring/VBL.val.js   (also run by VBL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'VBL', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/VBL\.mult/.test(k)) delete require.cache[k];
  const X = require('./VBL.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How most brokers that disclose a method value VBL (Motilal Oswal 45x CY27E, Emkay 40x Jun-28E, JM Financial and Elara on CY27E/Dec-27E P/E). ${X.MULT.pe.base}x = VBL's own ${X.HPE.med.toFixed(1)}x median one-year-forward P/E since Apr-2021 (next calendar year's EPS) x (1 - 28.3%), the FMCG set's median move against its five-year medians at 30-Sep-2026, nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${X.HPE.p75.toFixed(1)}x / ${X.HPE.p25.toFixed(1)}x) x the same move. Set by VBL.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = VBL's own ${X.HEV.med.toFixed(1)}x median one-year-forward EV/EBITDA since Apr-2021 x (1 - 27.9%), nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash. Set by VBL.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`VBL.val: ${changed ? 'updated (re-run node src/model.js VBL, then node tools/authoring/VBL.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
