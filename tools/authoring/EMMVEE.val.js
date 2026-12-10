// EMMVEE: write the derived multiples into assumptions.json. EMMVEE.ctx.js / ctx2.js derive the PRIMARY EV/EBITDA multiple (own
// one-year-forward EV/EBITDA median on every close since listing on 18-Nov-2025, x the eight peers' EV/EBITDA move over the same
// window, nearest half-turn; bull = own median with no move; bear = 25th percentile x the move) and the P/E cross-check multiple.
// Forward multiples use our FY27E-FY28E forecasts, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js EMMVEE` carries them into the report.
// Usage: node tools/authoring/EMMVEE.val.js (also run by EMMVEE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'EMMVEE', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./EMMVEE.ctx')];
  delete require.cache[require.resolve('./EMMVEE.ctx2')];
  const X = require('./EMMVEE.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const part = as.valuation.parts[0], pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(part.multiple, X.evMULT) || !same(pe.multiple, X.MULT);
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1), pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
  const why = `Own one-year-forward EV/EBITDA on every close since listing (18-Nov-2025 to 30-Sep-2026, ${X.EVS.n} closes; recently-listed rule, the since-listing window is also the 12-month window; no IPO premium to skip; EV = market value + borrowings incl. leases − cash and investments, Mar-25 pro forma for the IPO's ₹2,060 cr net fresh issue; forward operating EBITDA): median ${n1(X.EVS.med)}x, × the peers' EV/EBITDA move over the same window (${X.SET.map(s => `${X.shortName(s)} ${pc1(X.evW[s])}`).join(', ')}; median ${pc1(X.sectorEv)}; Waaree and Premier plus the BHEL.ctx.js six, widened per the thin-peer rule as in WAAREEENER/PREMIERENE) = ${n1(X.EVS.med * X.kEv)}x → ${X.evMULT.base}x (bull ${X.evMULT.bull}x = own median, no move; bear ${X.evMULT.bear}x = 25th percentile ${n1(X.EVS.p25)}x × move).`;
  part.note = why;
  as.valuation.blend.methods.find(m => m.key === 'sotp').why = `How the street values Emmvee (EV/EBITDA on FY28E: JM 7.5x, HDFC Securities 8x, Anand Rathi 8.4x; Jefferies ~9x forward). Sep-28E EBITDA × ${X.evMULT.base}x, plus net cash (here net debt) at Sep-27E. ${why}`;
  if (changed) { part.multiple = { ...X.evMULT }; pe.multiple = { ...X.MULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`EMMVEE.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(X.evMULT)}, P/E ${JSON.stringify(X.MULT)}${changed ? '. Re-run node src/model.js EMMVEE, then node tools/authoring/EMMVEE.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
