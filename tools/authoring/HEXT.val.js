// HEXT: write the derived multiples into assumptions.json (VBL.val.js pattern). HEXT.mult.js derives them from Hexaware's own
// one-year-forward P/E and EV/EBITDA since 19-Aug-2025 (six months after the relisting) x the IT sector's move over the same
// window (nine-name set; P/E -16.6%, EV/EBITDA -15.5%), nearest half-turn; bull = 75th percentile x move, bear = 25th.
// The history uses our CY26E/CY27E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js HEXT` carries them through. Usage: node tools/authoring/HEXT.val.js   (also run by HEXT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HEXT', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/HEXT\.mult/.test(k)) delete require.cache[k];
  const X = require('./HEXT.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1);
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How most brokers that disclose a method value Hexaware: P/E on CY27E (Motilal Oswal 25x, ICICI Securities 20x; JM Financial frames it at 20x CY27 consensus; Jefferies questions whether ~22x can hold). ${X.MULT.pe.base}x = Hexaware's own ${f(X.HB.med)}x median one-year-forward P/E since 19-Aug-2025 (weekly closes from six months after the 19-Feb-2025 relisting, skipping the IPO months; next calendar year's EPS before the Q1CY26 earn-out reversal; ${X.HB.n} points, no trough years; the 2016-2020 old listing excluded) x (1 - 16.6%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026, nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. Sensitivities: five-year factor (-31.3%) ${X.SENS[2].m}x; post-break window ${X.SENS[4].m}x. Set by HEXT.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Hexaware's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 19-Aug-2025 (EV incl. leases and earn-outs) x (1 - 15.5%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net treasury. Set by HEXT.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`HEXT.val: ${changed ? 'updated (re-run node src/model.js HEXT, then node tools/authoring/HEXT.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
