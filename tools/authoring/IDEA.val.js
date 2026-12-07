// Vodafone Idea: write the derived EV/EBITDA multiple into assumptions.json. IDEA.ctx.js derives it (own one-year-forward
// EV/EBITDA median since Apr-2021, EV with all government dues, leases and bank debt at book, trough years out, × the
// telecom EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile ×
// move; nearest half-turn). The multiple does not change EBITDA, so one pass converges; the next
// `node src/model.js IDEA` carries it into the report and Excel.
// Usage: node tools/authoring/IDEA.val.js (also run by IDEA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'IDEA', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./IDEA.ctx')];
  const X = require('./IDEA.ctx');
  const { MULT, OWN, sectorMv, n1, SET, shortName, evMove, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = market value + all borrowings at book incl. deferred spectrum and AGR dues, leases and bank debt − cash; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the telecom move vs five-year medians (${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Vodafone Idea itself excluded, Bharti Hexacom sensitivity only) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  const P = as.valuation.parts;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Vodafone Idea (EV/EBITDA on FY28E / Sep-28E, government dues inside net debt). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, plus the ₹4,730 cr ABG warrant money, on 11,264.3 cr fully diluted shares. ${why}`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`IDEA.val: updated. EV/EBITDA ${JSON.stringify(MULT)}. Re-run node src/model.js IDEA, then node tools/authoring/IDEA.js.`); }
  else console.log(`IDEA.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
