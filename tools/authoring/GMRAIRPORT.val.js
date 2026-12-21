// GMR Airports: write the derived EV/EBITDA multiple and the method notes into assumptions.json.
// GMRAIRPORT.ctx.js derives the multiple: own one-year-forward EV/EBITDA median from 11-Feb-2022 (after the GPUIL demerger;
// merger-neutral share count; no trough year), × the 13-name infrastructure-asset set's EV/EBITDA move over the same window
// (GMR Airports is outside the set: ADANIPORTS.ctx.js note); bull = the larger of base and the own median; bear = 25th
// percentile × move; nearest half-turn. Minorities at Mar-26 book through the adjustment line.
// Usage: node tools/authoring/GMRAIRPORT.val.js (also run by GMRAIRPORT.js). Rebuild the model after a change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GMRAIRPORT', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GMRAIRPORT.ctx')];
  delete require.cache[require.resolve('./GMRAIRPORT.ctx2')];
  const X = require('./GMRAIRPORT.ctx');
  const { MULT, OWN, sectorMv, n1, n0, SET, shortName, evMove, evTroughFy, pc2, NCI, FROM_TXT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA from ${FROM_TXT} (after the power/urban-infra demerger; EV = market value on the post-merger share count + borrowings incl. leases and the ADP FCCB + minorities − cash − investments at book; ${tr}): median ${n1(OWN.med)}x, × the infrastructure-asset set's EV/EBITDA move over the same window (${SET.map(s => `${shortName(s)} ${n1(evMove[s])}%`).join(', ')}; median ${pc2(sectorMv)}; GMR Airports is outside the set) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = 'One consolidated multiple on every segment (the street\'s sum of the parts values the airports separately; JM Financial uses one 21.2x for all operational airports). ' + why; }
  const mi = P.find(p => /minorities/.test(p.name));
  mi.adj = { base: -Math.round(NCI), bull: -Math.round(NCI), bear: -Math.round(NCI) };
  mi.note = 'Consolidated EBITDA includes 100% of Delhi and Hyderabad, where AAI (26% of DIAL; 13% of GHIAL) and Telangana (13% of GHIAL) are minority holders; deducted at book (ULTRACEMCO/ADANIPORTS precedent), the same basis as the EV history behind the multiple.';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `The street values GMR Airports by airport (JM Financial: operational airports at 21.2x EV/EBITDA plus Bhogapuram and land; ICICI Securities: DCF by airport plus land and non-aero businesses); our rule-based form is one derived EV/EBITDA multiple on consolidated Sep-28E EBITDA × ${MULT.base}x, less net debt at Sep-27E (incl. the ADP FCCB and leases; investments and JVs at book) and minorities at book (₹${n0(NCI)} cr). ${why}`;
  M0.find(m => m.key === 'dcf').why = 'FCFF FY28-37E discounted at a WACC of ~11% (beta set so the engine rate equals it), terminal growth 6%. Cross-check only: the engine applies the FY29E tax line, which here also carries the minorities\' share of profit (45%), and fades capex to 15% of sales.';
  as.dcf.beta = 0.75;
  const changed = JSON.stringify(as.valuation) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`GMRAIRPORT.val: ${changed ? 'updated (rebuild the model, then rerun)' : 'unchanged'}. EV/EBITDA ${JSON.stringify(MULT)}; own median ${n1(OWN.med)}x; move ${pc2(sectorMv)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
