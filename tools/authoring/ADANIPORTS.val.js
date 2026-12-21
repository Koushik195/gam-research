// Adani Ports: write derived inputs into assumptions.json.
// (1) FY27E payout = the FY26 dividend (₹7.50 a share, ₹1,728 cr, record date 12-Jun-2026, paid in FY27) as a share of our FY27E
//     profit, so that cash leaves in FY27 (the engine pays each year's dividend in that year). Changes profit only via treasury
//     timing, so a second pass converges.
// (2) Multiples: ADANIPORTS.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     NQXT-neutral, no trough year, × the infrastructure-asset set's EV/EBITDA move vs five-year medians; bull = the larger
//     of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check multiple.
// Usage: node tools/authoring/ADANIPORTS.val.js (also run by ADANIPORTS.js). Rebuild the model after a change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIPORTS', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'ADANIPORTS.json');
const r2 = v => Math.round(v * 100) / 100;

function syncPayout() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const F = JSON.parse(fs.readFileSync(MODEL, 'utf8')).forecast.F;
  const want = r2(1728 / F.pat[0] * 100);
  if (Math.abs(as.payout[0] - want) < 0.02) return false;
  as.payout[0] = want;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ADANIPORTS.val payout FY27E set to ${want}% (₹1,728 cr on FY27E profit ₹${Math.round(F.pat[0])} cr): rebuild the model`);
  return true;
}

function syncVal() {
  if (syncPayout()) return { changed: true };
  delete require.cache[require.resolve('./ADANIPORTS.ctx')];
  delete require.cache[require.resolve('./ADANIPORTS.ctx2')];
  const X = require('./ADANIPORTS.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, n0, USED, shortName, evMove, peTroughFy, evTroughFy, pc2, NCI } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. leases and minorities, less cash and investments at book; NQXT shares and debt added for dates whose forward EBITDA includes NQXT; ${tr}): median ${n1(OWN.med)}x, × the infrastructure-asset set's EV/EBITDA move vs five-year medians (${USED.map(s => `${shortName(s)} ${n1(evMove[s])}%`).join(', ')}; median ${pc2(sectorMv)}; Adani Ports itself, JSW Infrastructure and GMR Airports excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = 'One consolidated multiple on every segment (the street mostly applies one multiple; Emkay and PL split by business). ' + why; }
  const mi = P.find(p => /minorities/.test(p.name));
  mi.adj = { base: -NCI, bull: -NCI, bear: -NCI };
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values APSEZ (EV/EBITDA on FY28E or one-year-forward EBITDA; seven of seven notes that disclose a method). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E (investments and JVs at book) and minorities at book (₹${n0(NCI)} cr). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the set's P/E move vs five-year medians (${pc2(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  M0.find(m => m.key === 'dcf').why = 'FCFF FY28-37E discounted at a WACC (beta set so the engine rate equals it), terminal growth 6%. Cross-check only: port capex is lumpy and the engine fades capex to a share of sales.';
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ADANIPORTS.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js ADANIPORTS, then node tools/authoring/ADANIPORTS.js.`); }
  else console.log(`ADANIPORTS.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncPayout };
if (require.main === module) syncVal();
