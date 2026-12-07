// Dalmia Bharat: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the cement build (volume × revenue per tonne; volume × EBITDA per tonne).
//     If they change, the model must be rebuilt before the multiples step (DALBHARAT.ctx.js checks the build).
// (2) Multiples: DALBHARAT.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out, × the cement EV/EBITDA move vs five-year medians, set fixed in ULTRACEMCO.ctx.js, Dalmia itself
//     excluded and UltraTech and JK Cement included; bull = the larger of base and the own median; bear = 25th percentile ×
//     move; nearest half-turn), the two listed stakes at the 30-Sep-2026 close (IEX and Dalmia Bharat Sugar: base less 20%,
//     bull at market, bear less 30%, minus Mar-26 fair value already inside net debt) and the P/E cross-check multiple.
//     These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/DALBHARAT.val.js (also run by DALBHARAT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'DALBHARAT', 'research', 'assumptions.json');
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
  console.log(`DALBHARAT.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js DALBHARAT, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./DALBHARAT.ctx')];
  const X = require('./DALBHARAT.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1, STAKES } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. leases and minorities, less cash and investments at book; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Dalmia itself, Ambuja, ACC, Orient and India Cements excluded, UltraTech and JK Cement included) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  for (const st of STAKES) {
    const part = P.find(p => p.name.includes(st.label));
    part.adj = { ...st.adj };
    part.metricLabel = `${st.shares.toFixed(2)} cr ${st.label} shares${st.pct ? ` (${st.pct})` : ""} × ₹${st.px.toFixed(2)} = ₹${n0(st.mv)} cr at the 30-Sep-2026 close; less 20% (bull 0%, bear 30%), minus Mar-26 fair value ₹${n0(st.book)} cr already inside net debt`;
    part.note = 'PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20% (BAJAJ-AUTO / M&M / ULTRACEMCO precedent). Not consolidated (FVOCI; no significant influence).';
  }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities at book, plus the IEX and Dalmia Bharat Sugar stakes at market less 20% (net of book). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move. Listed stakes are not added to the P/E value.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`DALBHARAT.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, stakes ${STAKES.map(s => JSON.stringify(s.adj)).join(' ')}. Re-run node src/model.js DALBHARAT, then node tools/authoring/DALBHARAT.js.`); }
  else console.log(`DALBHARAT.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
