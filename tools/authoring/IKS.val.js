// IKS: write the derived multiples into assumptions.json (VBL/HEXT.val.js pattern). IKS.mult.js derives them from IKS's own
// one-year-forward P/E and EV/EBITDA since 19-Jun-2025 (six months after the 19-Dec-2024 listing) x the nine-name IT sector's
// move over the same window (P/E -22.3%, EV/EBITDA -22.6%), nearest half-turn; bull = 75th percentile x move, bear = 25th.
// The history uses our FY27E/FY28E EPS and EBITDA (and the standalone EPS in assumptions.standalone), which do not depend on
// the multiples, so one pass converges; the next `node src/model.js IKS` carries them through.
// Usage: node tools/authoring/IKS.val.js   (also run by IKS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'IKS', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/IKS\.mult/.test(k)) delete require.cache[k];
  const X = require('./IKS.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.startsWith(key)).m;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How every broker that discloses a method values IKS: P/E on FY28E (ICICI Direct 32x, 7-Sep-2026; Motilal Oswal 34x, 6-Aug-2026). ${X.MULT.pe.base}x = IKS's own ${f(X.HB.med)}x median one-year-forward P/E since 19-Jun-2025 (weekly closes from six months after the 19-Dec-2024 listing, skipping the IPO months; standalone EPS before the TruBridge announcement, consolidated after; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026 (IKS sits outside the set, so the full set's median), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. Sensitivities: five-year factor (${X.F5.pe.toFixed(1)}%) ${s('Five-year')}x; healthcare/BPM factor (${X.FHC.pe.toFixed(1)}%) ${s('Healthcare')}x; post-deal window ${s('Post-deal')}x; reported EPS ${s('Reported')}x. Set by IKS.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = IKS's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 19-Jun-2025 (EV incl. leases, the Abridge stake and the associate netted; TruBridge's US$557 m added from 23-Apr-2026) x (1 ${X.FW.ev.toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net debt. Most of the history is a debt-free IKS earning ~35% margins, so the multiple flatters a levered group with TruBridge's lower margins. Set by IKS.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`IKS.val: ${changed ? 'updated (re-run node src/model.js IKS, then node tools/authoring/IKS.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
