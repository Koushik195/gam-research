// TATATECH: write the derived multiples into assumptions.json (HEXT.val.js pattern). TATATECH.mult.js derives them from Tata
// Technologies' own one-year-forward P/E and EV/EBITDA since 1-Jun-2024 (six months after the 30-Nov-2023 listing) x the
// IT sector's move over the same window (full nine-name set, since the company is outside it; P/E -30.5%, EV/EBITDA -32.3%),
// nearest half-turn; bull = 75th percentile x move, bear = 25th. The history uses our FY27E/FY28E EPS and EBITDA, which do not
// depend on the multiples, so one pass converges; the next `node src/model.js TATATECH` carries them through.
// Usage: node tools/authoring/TATATECH.val.js   (also run by TATATECH.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATATECH', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/TATATECH\.mult/.test(k)) delete require.cache[k];
  const X = require('./TATATECH.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values Tata Technologies: P/E on FY28E (Prabhudas Lilladher 26x FY28E, Jul-2026; Motilal Oswal and JPMorgan frame the stock at ~33x FY28E; Kotak cites 32x FY28E; Goldman Sachs argues against its premium to peers on one-year-forward P/E). Derived on the house rule for a recent listing outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since 1-Jun-2024 is ${f(X.HB.med)}x (every weekly close from six months after the 30-Nov-2023 listing, skipping the IPO months at 60-75x; next full year's EPS before the FY26 Labour Codes and ES-Tec charges, ${X.HB.n} points, no trough years; ${f(X.HR.med)}x on reported EPS); (2) the nine IT peers trade a median ${Math.abs(X.FW.pe).toFixed(1)}% below their own medians over the same window at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${(1 + X.FW.pe / 100).toFixed(3)} = ${f(X.HB.med * (1 + X.FW.pe / 100))}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. Sensitivities, not the base: five-year factor (${p(X.F5.pe)}) ${X.SENS[2].m}x; ER&D factor (${p(X.FERD.pe)}) ${X.SENS[3].m}x; post-break window from 1-Mar-2025 ${X.SENS[4].m}x; last 12 months ${X.SENS[5].m}x; IPO months included ${X.SENS[6].m}x. Set by TATATECH.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Tata Technologies' own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 1-Jun-2024 (EV at each weekly close on that year's shares and the latest March net cash; next full year's EBITDA) x (1 ${X.FW.ev < 0 ? '-' : '+'} ${Math.abs(X.FW.ev).toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Set by TATATECH.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`TATATECH.val: ${changed ? 'updated (re-run node src/model.js TATATECH, then node tools/authoring/TATATECH.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
