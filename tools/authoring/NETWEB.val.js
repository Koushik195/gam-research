// NETWEB: write the derived multiples into assumptions.json (TATATECH.val.js pattern). NETWEB.mult.js derives them from
// Netweb's own one-year-forward P/E and EV/EBITDA since 1-Feb-2024 (six months after the 27-Jul-2023 listing) x the IT
// sector's move over the same window (full nine-name set, since the company is outside it; P/E -30.9%, EV/EBITDA -33.2%),
// nearest half-turn; bull = 75th percentile x move, bear = 25th. The history uses our FY27E/FY28E EPS and EBITDA, which do
// not depend on the multiples, so one pass converges; the next `node src/model.js NETWEB` carries them through.
// Usage: node tools/authoring/NETWEB.val.js   (also run by NETWEB.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NETWEB', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/NETWEB\.mult/.test(k)) delete require.cache[k];
  const X = require('./NETWEB.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values Netweb: P/E on one-year-forward earnings (ICICI Securities 66x one-year-forward, 30-Jul-2026; MNCL 55x Q1FY29E EPS, 30-Jul-2026; IIFL does not disclose a method). Derived on the house rule for a recent listing outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since 1-Feb-2024 is ${f(X.HB.med)}x (every weekly close from six months after the 27-Jul-2023 listing, skipping the listing months; next full year's EPS on the shares outstanding at each date, ${X.HB.n} points, no trough years, no material exceptional items); (2) the nine IT peers trade a median ${Math.abs(X.FW.pe).toFixed(1)}% below their own medians over the same window at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${(1 + X.FW.pe / 100).toFixed(3)} = ${f(X.HB.med * (1 + X.FW.pe / 100))}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. Sensitivities, not the base: EMS-widened factor (${p(X.FEMS.pe)}) ${X.SENS[2].m}x; electronics-manufacturing factor (${p(X.FELEC.pe)}) ${X.SENS[3].m}x; window from 1-Oct-2025 ${X.SENS[5].m}x; listing months included ${X.SENS[6].m}x; no factor ${X.SENS[7].m}x. Set by NETWEB.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Netweb's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 1-Feb-2024 (EV at each weekly close on that date's shares and the latest March net cash, incl. the IPO and QIP cash; next full year's EBITDA) x (1 ${X.FW.ev < 0 ? '-' : '+'} ${Math.abs(X.FW.ev).toFixed(1)}%), the IT peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury, which in the engine excludes the Rs1,185 cr net QIP cash (added back in the report text). Set by NETWEB.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NETWEB.val: ${changed ? 'updated (re-run node src/model.js NETWEB, then node tools/authoring/NETWEB.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
