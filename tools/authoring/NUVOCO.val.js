// Nuvoco Vistas: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the business-line build (cement volume × cement revenue per tonne + RMX and
//     others revenue; cement volume × EBITDA per tonne on Screener basis). If they change, the model must be rebuilt before
//     the multiples step (NUVOCO.ctx.js checks the build).
// (2) Multiples: NUVOCO.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since 1-Dec-2021 —
//     listed 23-Aug-2021, listing months skipped — no trough year under the rule, × the cement EV/EBITDA move against the
//     peers' medians over the same window; set fixed in ULTRACEMCO.ctx.js, Nuvoco itself excluded and UltraTech included;
//     bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E
//     cross-check multiple (own forward P/E since the Apr-2024 EPS break × the peers' P/E move over the same window).
//     These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/NUVOCO.val.js (also run by NUVOCO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NUVOCO', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(cb) {
  return cb.volume.map((v, i) => {
    const cement = v * cb.cementRpt[i] / 10, rmx = cb.rmxRevenue[i];
    return { cement, rmx, rev: cement + rmx, vol: v, ebitda: v * cb.ebitdaPerTonne[i] / 10 };
  });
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
  console.log(`NUVOCO.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js NUVOCO, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./NUVOCO.ctx')];
  const X = require('./NUVOCO.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, WIN_TXT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Own one-year-forward EV/EBITDA ${WIN_TXT} (EV = market value + borrowings incl. leases − cash − investments + minorities (the Vadraj CCDs); forward consolidated EBITDA; no trough year under the rule): median ${n1(OWN.med)}x, × the cement move against the peers' medians over the same window (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Nuvoco itself, Ambuja, ACC, Orient and India Cements excluded, UltraTech included) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E; 8-9x for Nuvoco). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and the Vadraj CCDs at accreted value. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since 1-Apr-2024, when realised forward EPS broke up from near zero (FY25 ₹0.61 to FY26 ₹10.06; the earlier window is mostly trough years under the §4 rule): median ${n1(PEOWN.med)}x, × the cement P/E move against the peers' medians over the same window (${pc1(SENSMV.pe)}; Ramco left out, its EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move. A cross-check only: Nuvoco's EPS is small next to its EBITDA (heavy depreciation and interest).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`NUVOCO.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js NUVOCO, then node tools/authoring/NUVOCO.js.`); }
  else console.log(`NUVOCO.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
