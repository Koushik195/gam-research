// GRAPHITE: write the derived EV/EBITDA and P/E multiples into assumptions.json. GRAPHITE.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median from 1-Apr-2021 on EBITDA before inventory write-downs, trough years
// out, × the steel set's EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th
// percentile × move; nearest half-turn) and the P/E cross-check multiple. Run twice if the multiples change.
// Usage: node tools/authoring/GRAPHITE.val.js (also run by GRAPHITE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GRAPHITE', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GRAPHITE.ctx')];
  const X = require('./GRAPHITE.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, peTroughFy, evTroughFy, REP } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA from 1-Apr-2021, ${OWN.n} weekly closes kept: EV = 19.54 cr shares × price + borrowings − cash − investments at the latest published March book; forward consolidated operating EBITDA before inventory write-downs and their release (PLAYBOOK §4 one-offs); trough years ${evTroughFy.join(', ')} left out (forward EBITDA below half the best of the previous three). Median ${n1(OWN.med)}x × the steel set's move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted; HEG, the only electrode peer, is a sensitivity row) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). On reported EBITDA the median is ${n1(REP.med)}x (sensitivity).`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Graphite India (Emkay: 13.5x Sep-27E EBITDA plus net cash and the GrafTech stake; Jefferies' method not disclosed). Consolidated EBITDA on Sep-28E × ${MULT.base}x, plus net cash at Sep-27E, plus the GrafTech stake re-marked to market less 20%. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Apr-2021 on EPS before exceptional items, trough years left out (${peTroughFy.join(', ')}): median ${n1(PEOWN.med)}x, × the steel set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`GRAPHITE.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js GRAPHITE, then node tools/authoring/GRAPHITE.js.`); }
  else console.log(`GRAPHITE.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
