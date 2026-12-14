// SAGILITY: write the derived multiples into assumptions.json (IKS/HEXT.val.js pattern). SAGILITY.mult.js derives them from
// Sagility's own one-year-forward P/E and EV/EBITDA since 12-May-2025 (six months after the 12-Nov-2024 listing) x the
// nine-name IT sector's move over the same window, nearest half-turn; bull = 75th percentile x move, bear = 25th.
// The history uses our FY27E/FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js SAGILITY` carries them through.
// Usage: node tools/authoring/SAGILITY.val.js   (also run by SAGILITY.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SAGILITY', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/SAGILITY\.mult/.test(k)) delete require.cache[k];
  const X = require('./SAGILITY.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.startsWith(key));
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How every broker that discloses a method values Sagility: P/E on FY28E or Sep-28E reported EPS (Motilal Oswal 18x FY28E, 28-Sep-2026; Emkay 18x Sep-28E, 20-Sep-2026; Elara 19x and Nomura 20x FY28E at their initiations). ${X.MULT.pe.base}x = Sagility's own ${f(X.HB.med)}x median one-year-forward P/E since 12-May-2025 (weekly closes from six months after the 12-Nov-2024 listing, skipping the IPO months and the promoter lock-in; our reported EPS; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026 (Sagility sits outside the set, so the full set's median), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. Sensitivities: adjusted EPS basis ${s('Adjusted').m}x on adjusted EPS (Rs${s('Adjusted').tp}); five-year factor (${X.F5.pe.toFixed(1)}%) ${s('Five-year').m}x; healthcare/BPM factor (${X.FHC.pe.toFixed(1)}%) ${s('Healthcare').m}x; post-break window ${s('Post-break').m}x. Set by SAGILITY.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Sagility's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 12-May-2025 (EV incl. leases and the promoter bonds, net of cash and mutual funds) x (1 ${X.FW.ev.toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash. Set by SAGILITY.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SAGILITY.val: ${changed ? 'updated (re-run node src/model.js SAGILITY, then node tools/authoring/SAGILITY.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
