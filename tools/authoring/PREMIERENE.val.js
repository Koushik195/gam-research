// PREMIERENE: write the derived multiples into assumptions.json. PREMIERENE.ctx.js / ctx2.js derive the PRIMARY EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median on every weekly close since 1-Mar-2025, EV incl. minorities at book, x the seven peers'
// EV/EBITDA move over the same window, nearest half-turn; bull = own median with no move (WAAREEENER precedent); bear = 25th
// percentile x the move) and the P/E cross-check multiple. Forward multiples use our FY27E-FY29E forecasts, which do not depend
// on the multiples, so one pass converges; the next `node src/model.js PREMIERENE` carries them into the report.
// Usage: node tools/authoring/PREMIERENE.val.js (also run by PREMIERENE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PREMIERENE', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./PREMIERENE.ctx')];
  delete require.cache[require.resolve('./PREMIERENE.ctx2')];
  const X = require('./PREMIERENE.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const part = as.valuation.parts[0], pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(part.multiple, X.evMULT) || !same(pe.multiple, X.MULT);
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1), pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
  const why = `Own one-year-forward EV/EBITDA on every weekly close since 1-Mar-2025 (listed 3-Sep-2024; six IPO-premium months skipped; EV incl. leases and minorities at book, less cash and investments, Mar-24 pro forma for the IPO; forward operating EBITDA): median ${n1(X.EVS.med)}x, × the peers' EV/EBITDA move over the same window (${X.SET.map(s => `${X.shortName(s)} ${pc1(X.evW[s])}`).join(', ')}; median ${pc1(X.sectorEv)}; Waaree Energies plus the BHEL.ctx.js six, widened per the thin-peer rule) = ${n1(X.EVS.med * X.kEv)}x → ${X.evMULT.base}x (bull ${X.evMULT.bull}x = own median, no move; bear ${X.evMULT.bear}x = 25th percentile ${n1(X.EVS.p25)}x × move).`;
  part.note = why;
  as.valuation.blend.methods.find(m => m.key === 'sotp').why = `How the street values Premier (EV/EBITDA on FY28E/Mar-28E: PL 12x, Anand Rathi 11x, MOSL SOTP 14x modules / 10x new businesses). Sep-28E EBITDA × ${X.evMULT.base}x, plus net cash at Sep-27E (net debt), less minorities. ${why}`;
  if (changed) { part.multiple = { ...X.evMULT }; pe.multiple = { ...X.MULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`PREMIERENE.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(X.evMULT)}, P/E ${JSON.stringify(X.MULT)}${changed ? '. Re-run node src/model.js PREMIERENE, then node tools/authoring/PREMIERENE.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
