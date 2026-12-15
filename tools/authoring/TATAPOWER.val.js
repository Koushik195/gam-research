// Tata Power: write the derived valuation inputs into assumptions.json. TATAPOWER.build.js first turns the cluster build
// into segment growth/margins, the unallocated bridge and other income; TATAPOWER.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward median since Apr-2021 × the nine other Power peers' five-year EV/EBITDA move, 0.00%; bull/bear =
// 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple (own forward P/E before one-offs ×
// the peers' P/E move, −5.40%). The forecast affects the multiple only through FY27E/FY28E EBITDA for dates from
// Apr-2025, so run: build → model → this script → model, until it prints "unchanged".
// Usage: node tools/authoring/TATAPOWER.val.js (also run by TATAPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAPOWER', 'research', 'assumptions.json');

function syncVal() {
  const b = require('./TATAPOWER.build').build();
  if (b.changed) console.log('TATAPOWER.val: build changed growth/margins/other income: re-run node src/model.js TATAPOWER, then this script.');
  for (const m of ['./TATAPOWER.ctx', './TATAPOWER.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./TATAPOWER.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, PEREP, SENSMV, n1, pc2, SET, shortName, EVMV } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const peers = SET.map(s => `${shortName(s)} ${pc2(EVMV[s].mv).replace(/0$/, '')}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough year, no turnaround, no regime break; EV incl. borrowings and minorities at book, less cash and investments; forward Screener operating EBITDA, our FY27E/FY28E for dates from Apr-2025): median ${n1(OWN.med)}x (${OWN.n} weekly closes) × the nine other Power peers' five-year EV/EBITDA move (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). No cluster has its own listed history, so each follows the company's own median.`;
  for (const p of as.valuation.parts.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Tata Power (MOSL, PL, ICICI Securities, Nuvama, JM: sum of the parts; renewables on 12-13x FY28E EV/EBITDA, regulated businesses on 2-2.5x regulated equity, Mundra and investments near book). Sep-28E EBITDA of each cluster (100%) × ${MULT.base}x, less other and regulatory income inside cluster EBITDA at the same multiple, less net debt at Sep-27E (investments at book), plus pumped storage and Bhutan hydro under construction at book, less minorities at Mar-26 book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on owners' EPS before one-offs (exceptional items and TPDDL's FY26 true-up removed): median ${n1(PEOWN.med)}x (reported EPS: ${n1(PEREP.med)}x) × the nine other Power peers' five-year P/E move (${pc2(SENSMV.pe5)}) = ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x / bear ${PEMULT.bear}x = 75th/25th percentile × move).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`TATAPOWER.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js TATAPOWER, then node tools/authoring/TATAPOWER.js.`); }
  else console.log(`TATAPOWER.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed: changed || b.changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
