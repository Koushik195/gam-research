// UltraTech Cement: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the cement build (volume × revenue per tonne; volume × EBITDA per tonne).
//     If they change, the model must be rebuilt before the multiples step (ULTRACEMCO.ctx.js checks the build).
// (2) Multiples: ULTRACEMCO.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out, × the cement EV/EBITDA move vs five-year medians; bull = the larger of base and the own median;
//     bear = 25th percentile × move; nearest half-turn), the Star Cement stake at the 30-Sep-2026 close (base less 20%,
//     bull at market, bear less 30%, minus book) and the P/E cross-check multiple. These do not change EPS or EBITDA, so one
//     pass converges; the next `node src/model.js ULTRACEMCO` carries them into the report and Excel.
// Usage: node tools/authoring/ULTRACEMCO.val.js (also run by ULTRACEMCO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ULTRACEMCO', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify(seg);
  const rev = cb.volume.map((v, i) => v * cb.nsr[i] / 10), eb = cb.volume.map((v, i) => v * cb.ebitdaPerTonne[i] / 10);
  seg.growth = rev.map((r, i) => r4((r / (i ? rev[i - 1] : seg.base) - 1) * 100));
  seg.marginPct = eb.map((e, i) => r4(e / rev[i] * 100));
  cb.revenue = rev.map(Math.round); cb.ebitda = eb.map(Math.round);
  const changed = JSON.stringify(seg) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ULTRACEMCO.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js ULTRACEMCO, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./ULTRACEMCO.ctx')];
  const X = require('./ULTRACEMCO.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1, STAR } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. leases and minorities, less cash and investments at book; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; UltraTech itself, Ambuja, ACC, Orient and India Cements excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const st = P.find(p => /Star Cement/.test(p.name));
  st.adj = { ...STAR.adj };
  st.metricLabel = `${STAR.shares.toFixed(2)} cr Star Cement shares (~8.4%) × ₹${(STAR.mv / STAR.shares).toFixed(2)} =₹${n0(STAR.mv)} cr at the 30-Sep-2026 close; less 20% (bull 0%, bear 30%), minus Mar-26 fair value ₹${n0(STAR.book)} cr already inside net debt`;
  st.note = 'PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20% (BAJAJ-AUTO / M&M / JSWSTEEL precedent). Not consolidated (no significant influence; FVOCI).';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities at book, plus the Star Cement stake at market less 20%. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ULTRACEMCO.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, Star ${JSON.stringify(st.adj)}. Re-run node src/model.js ULTRACEMCO, then node tools/authoring/ULTRACEMCO.js.`); }
  else console.log(`ULTRACEMCO.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers };
if (require.main === module) syncVal();
