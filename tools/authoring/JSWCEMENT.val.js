// JSW Cement: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the business-line build (cement volume × realisation + GGBS volume ×
//     realisation + clinker + RMC + other; total volume × operating EBITDA per tonne). If they change, the model must be
//     rebuilt before the multiples step (JSWCEMENT.ctx.js checks the build).
// (2) Multiples: JSWCEMENT.ctx.js derives the EV/EBITDA multiple under the recently-listed rule (PLAYBOOK §7c; HYUNDAI,
//     HDBFS, ANTHEM): own one-year-forward EV/EBITDA median over the 12 months from 1-Oct-2025 (IPO months Aug-Sep 2025
//     skipped; every weekly close + the 30-Sep-2026 close) × the cement set's trailing EV/EBITDA move against the peers' own
//     medians over the SAME 12 months (set fixed in ULTRACEMCO.ctx.js; JSW Cement excluded, UltraTech included);
//     bull = the larger of base and the own median; bear = own 25th percentile × move; nearest half-turn. Same for the P/E
//     cross-check. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/JSWCEMENT.val.js (also run by JSWCEMENT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWCEMENT', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(cb) {
  return cb.cementVol.map((c, i) => {
    const cement = c * cb.cementNsr[i] / 10, ggbs = cb.ggbsVol[i] * cb.ggbsNsr[i] / 10, clinker = cb.clinkerVol[i] * cb.clinkerRpt[i] / 10;
    const rev = cement + ggbs + clinker + cb.rmc[i] + cb.other[i];
    const vol = c + cb.ggbsVol[i] + cb.clinkerVol[i];
    return { cement, ggbs, clinker, rmc: cb.rmc[i], other: cb.other[i], rev, vol, ebitda: vol * cb.ebitdaPerTonne[i] / 10 };
  });
}

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify(seg);
  const b = buildOf(cb);
  seg.growth = b.map((r, i) => r4((r.rev / (i ? b[i - 1].rev : seg.base) - 1) * 100));
  seg.marginPct = b.map(r => r4(r.ebitda / r.rev * 100));
  cb.revenue = b.map(r => Math.round(r.rev)); cb.ebitda = b.map(r => Math.round(r.ebitda)); cb.volume = b.map(r => Math.round(r.vol * 100) / 100);
  const changed = JSON.stringify(seg) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`JSWCEMENT.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}, volume ${cb.volume.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js JSWCEMENT, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./JSWCEMENT.ctx')];
  const X = require('./JSWCEMENT.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove12, pc1, WIN_TXT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Recently listed (14-Aug-2025): own one-year-forward EV/EBITDA over ${WIN_TXT} (IPO months skipped; EV = market value of 136.34 cr shares + company net debt at the latest quarter-end published + leases − investments + Shiva minorities at market; forward EBITDA = our FY27E/FY28E; no trough year under the rule): median ${n1(OWN.med)}x, × the cement set's EV/EBITDA move against its own medians over the same 12 months (${USED.map(s => `${shortName(s)} ${pc1(evMove12[s])}`).join(', ')}; median ${pc1(sectorMv)}; JSW Cement itself, Ambuja, ACC, Orient and India Cements excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values JSW Cement and Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and Shiva Cement's minorities at market. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E over ${WIN_TXT} on EPS to owners (our FY27E/FY28E): median ${n1(PEOWN.med)}x, × the cement set's P/E move against its own medians over the same 12 months (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JSWCEMENT.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JSWCEMENT, then node tools/authoring/JSWCEMENT.js.`); }
  else console.log(`JSWCEMENT.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
