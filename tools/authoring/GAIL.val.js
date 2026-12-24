// GAIL: write the derived SOTP inputs into assumptions.json. GAIL.ctx.js derives the EV/EBITDA multiple (own one-year-
// forward core EV/EBITDA median since Apr-2021, FY23 trough left out, × the gas-set EV/EBITDA move vs five-year medians;
// bull = no move; bear = 25th percentile × move; nearest half-turn), the listed stakes at the 30-Sep-2026 closes (base
// and bull less 20%, bear less 30%) and the P/E cross-check multiple. The multiples and stake values do not change EPS
// or EBITDA, so one pass converges; the next `node src/model.js GAIL` carries them into the report and Excel.
// Usage: node tools/authoring/GAIL.val.js (also run by GAIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GAIL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GAIL.ctx')];
  const X = require('./GAIL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, STK, listedMv, listedBook, reval, DISC, n0, n1, pc1, USED, shortName, evMove, evTroughFy } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, r0 = v => Math.round(v);
  const why = `Own one-year-forward core EV/EBITDA since Apr-2021 (core EV = market value + debt − cash − listed stakes at market less 20% − unlisted investments at book; forward standalone EBITDA; ${evTroughFy.join(', ')} left out as a trough): median ${n1(OWN.med)}x, × the gas-set move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = no move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; p.note = why; }
  const st = P.find(p => /Listed stakes/.test(p.name));
  st.adj = Object.fromEntries(Object.entries(reval).map(([c, v]) => [c, r0(v)]));
  st.metricLabel = `${STK.map(s => `${s.name.replace(/ \(.*\)/, '')} ${s.px ? `${n1(s.sharesCr)} cr × ₹${s.px.toFixed(2)}` : `₹${n0(s.mv)} cr (AR FY26 implied)`}`).join('; ')} = ₹${n0(listedMv)} cr at market; less ${DISC.base}% (bear ${DISC.bear}%), minus Mar-26 book ₹${n0(listedBook)} cr already inside net debt`;
  st.note = 'PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20% (Geojit 20%, PL 25%, Emkay 30%: our bear case).';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values GAIL (MOSL and Emkay on segment EV/EBITDA, Geojit on segment PBIT, each plus investments). Segment EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, plus listed stakes at market less 20%. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on standalone EPS before the FY25 LNG-supplier settlement (no trough years): median ${n1(PEOWN.med)}x, × the gas-set P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bull = no move; bear = 25th percentile × move. It prices the stakes through their dividends.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`GAIL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, stakes ${JSON.stringify(st.adj)}. Re-run node src/model.js GAIL.`); }
  else console.log(`GAIL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
