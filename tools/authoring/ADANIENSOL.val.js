// Adani Energy Solutions: write the derived valuation inputs into assumptions.json. ADANIENSOL.build.js first turns the
// segment build into growth/margins and capex; ADANIENSOL.ctx.js derives the core EV/EBITDA multiple (own one-year-forward
// median since Apr-2021 × the ten Power peers' five-year EV/EBITDA move; bull/bear = 75th/25th percentile × move; nearest
// half-turn), the ESP multiple (PTC India's median since Apr-2021 × the same move) and the P/E cross-check multiple.
// Multiples do not change EBITDA or EPS, so one pass converges once the model has been rebuilt after the build step.
// Usage: node tools/authoring/ADANIENSOL.val.js (also run by ADANIENSOL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIENSOL', 'research', 'assumptions.json');

function syncVal() {
  const b = require('./ADANIENSOL.build').build();
  if (b.changed) console.log('ADANIENSOL.val: build changed growth/margins/capex: re-run node src/model.js ADANIENSOL, then this script.');
  for (const m of ['./ADANIENSOL.ctx', './ADANIENSOL.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./ADANIENSOL.ctx');
  const { MULT, OWN, sectorMv, EMULT, PTC, PEMULT, PEOWN, SENSMV, n1, pc2, SET, shortName, EVMV } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const peers = SET.map(s => `${shortName(s)} ${pc2(EVMV[s].mv).replace(/0$/, '')}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough year, no turnaround; EV incl. borrowings and minorities, less cash and investments; forward operating EBITDA before other income, our FY27E/FY28E for recent dates): median ${n1(OWN.med)}x (${OWN.n} weekly closes) × the ten Power peers' five-year EV/EBITDA move (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break flagged: 30-80x before the Jan-2023 short-seller report, 13-22x since.`;
  for (const p of as.valuation.parts.filter(p => ['trans', 'dist', 'sm', 'oth'].includes(p.seg))) { p.multiple = { ...MULT }; p.note = why; }
  const e = as.valuation.parts.find(p => p.seg === 'esp');
  e.multiple = { ...EMULT };
  e.note = `No own history (the platform started in Q1FY27). PTC India, the listed power trader: median EV/EBITDA since Apr-2021 ${n1(PTC.med)}x (Screener, trailing; ${n1(PTC.now)}x at 30-Sep-2026) × the Power move (${pc2(sectorMv)}) = ${n1(PTC.med * (1 + sectorMv / 100))}x → ${EMULT.base}x (bull ${EMULT.bull}x, bear ${EMULT.bear}x from PTC's 75th/25th percentiles). Jefferies uses 5x for trading.`;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values AESL (Jefferies 22x ex-trading + 5x trading, Sep-28E; JM 15x/13x FY28E; PL 22x/10x EV/EBITDA plus P/BV and P/E parts). Sep-28E EBITDA of transmission, distribution, smart metering and others × ${MULT.base}x, the ESP × ${EMULT.base}x, less net debt at Sep-27E and QIA's AEML minority at book, plus the Jul-2026 QIP cash. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on owners' EPS before one-offs (FY25 Dahanu loss, deferred-tax reversal and true-up removed): median ${n1(PEOWN.med)}x × the ten peers' five-year P/E move (${pc2(SENSMV.pe5)}) = ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x / bear ${PEMULT.bear}x = 75th/25th percentile × move). The window includes the 2021-22 P/E of 90-440x.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ADANIENSOL.val: updated. Core ${JSON.stringify(MULT)}, ESP ${JSON.stringify(EMULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js ADANIENSOL, then node tools/authoring/ADANIENSOL.js.`); }
  else console.log(`ADANIENSOL.val: unchanged. Core ${JSON.stringify(MULT)}, ESP ${JSON.stringify(EMULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed: changed || b.changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
