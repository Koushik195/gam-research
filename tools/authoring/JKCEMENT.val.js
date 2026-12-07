// JK Cement: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the business-line build (grey volume × grey realisation + white volume ×
//     white revenue per tonne, × (1 + other operating revenue %); total volume × EBITDA per tonne). If they change, the
//     model must be rebuilt before the multiples step (JKCEMENT.ctx.js checks the build).
// (2) Multiples: JKCEMENT.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out, × the cement EV/EBITDA move vs five-year medians, set fixed in ULTRACEMCO.ctx.js, JK Cement itself
//     excluded and UltraTech included; bull = the larger of base and the own median; bear = 25th percentile × move;
//     nearest half-turn) and the P/E cross-check multiple. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/JKCEMENT.val.js (also run by JKCEMENT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JKCEMENT', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(cb) {
  return cb.greyVol.map((g, i) => {
    const grey = g * cb.greyNsr[i] / 10, white = cb.whiteVol[i] * cb.whiteRpt[i] / 10, net = grey + white;
    const vol = g + cb.whiteVol[i];
    return { grey, white, net, rev: net * (1 + cb.otherPct[i] / 100), vol, ebitda: vol * cb.ebitdaPerTonne[i] / 10 };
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
  console.log(`JKCEMENT.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js JKCEMENT, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./JKCEMENT.ctx')];
  const X = require('./JKCEMENT.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = market value + AR net debt incl. leases and deposits + minorities; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; JK Cement itself, Ambuja, ACC, Orient and India Cements excluded, UltraTech included) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JKCEMENT.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JKCEMENT, then node tools/authoring/JKCEMENT.js.`); }
  else console.log(`JKCEMENT.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
