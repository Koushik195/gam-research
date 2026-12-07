// India Cements: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the build (sales volume × revenue per tonne; volume × EBITDA per tonne).
//     If they change, the model must be rebuilt before the multiples step (INDIACEM.ctx.js checks the build).
// (2) Multiples: INDIACEM.ctx.js derives the EV/EBITDA multiple under the 24-Nov turnaround rule (own one-year-forward
//     EV/EBITDA median since the break, 1-Apr-2025, × the cement peers' EV/EBITDA move against their own medians over the
//     same window; set fixed in ULTRACEMCO.ctx.js, India Cements itself excluded and UltraTech included; bull = the larger
//     of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check multiple.
//     These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/INDIACEM.val.js (also run by INDIACEM.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INDIACEM', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(cb) {
  return cb.volume.map((v, i) => ({ vol: v, rev: v * cb.nsr[i] / 10, ebitda: v * cb.ebitdaPerTonne[i] / 10 }));
}

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify(seg);
  const b = buildOf(cb);
  seg.growth = b.map((r, i) => r4((r.rev / (i ? b[i - 1].rev : seg.base) - 1) * 100));
  seg.marginPct = b.map(r => r4(r.ebitda / r.rev * 100));
  cb.revenue = b.map(r => Math.round(r.rev)); cb.ebitda = b.map(r => Math.round(r.ebitda));
  const changed = JSON.stringify(seg) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INDIACEM.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js INDIACEM, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./INDIACEM.ctx')];
  const X = require('./INDIACEM.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, OWN21, BREAK_TXT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Turnaround rule (PLAYBOOK §7c, 24-Nov): EBITDA broke up from losses (FY25 −₹350 cr) after UltraTech took control, so the own window starts at the break, ${BREAK_TXT}. Own one-year-forward EV/EBITDA since then (EV = market value + borrowings incl. leases − cash − investments at book; forward consolidated EBITDA, our FY27E-FY28E): median ${n1(OWN.med)}x, × the cement peers' move against their own medians over the same window (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; India Cements itself, Ambuja, ACC and Orient excluded, UltraTech included) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Since-Apr-2021 median with trough years out (FY23-FY25): ${n1(OWN21.med)}x × five-year move ${pc1(SENSMV.five)}: sensitivity only.`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E; both brokers covering India Cements do). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, plus non-core assets held for sale at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since ${BREAK_TXT} (EPS before exceptional items; forward EPS our FY27E-FY28E): median ${n1(PEOWN.med)}x, × the cement P/E move against the peers' medians over the same window (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out, trough EPS): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move. A weak cross-check: India Cements' EPS is still small next to its EBITDA (depreciation on old plants, interest), so forward P/E in the window ran at ${n1(PEOWN.min)}-${n1(PEOWN.max)}x.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`INDIACEM.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js INDIACEM, then node tools/authoring/INDIACEM.js.`); }
  else console.log(`INDIACEM.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
