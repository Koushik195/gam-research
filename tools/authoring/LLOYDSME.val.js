// Lloyds Metals: write the derived multiples and the minorities adjustment into assumptions.json (LLOYDSME.ctx.js derives
// them: own one-year-forward EV/EBITDA since the Apr-2023 turnaround break x the widened mining + steel peers' move over
// the same window, nearest half-turn; minorities = outside shareholders' share of the TEIPL and copper parts net of their
// own net debt). Segment EBITDA does not depend on the multiples, so one pass converges; the next
// `node src/model.js LLOYDSME` carries them into the report and the Excel model.
// Usage: node tools/authoring/LLOYDSME.val.js   (also run by LLOYDSME.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LLOYDSME', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./LLOYDSME.ctx')];
  const X = require('./LLOYDSME.ctx');
  const { MULT, peMULT, MIN, OWN, OWN5, kEv, evMove, PEOWN, kPe, peMove, NCI, n0, n1, n2, pc1, SET, shortName, MV } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const mvTxt = SET.map(s => `${shortName(s)} ${pc1(MV[s].ev)}`).join(', ');
  const deriv = `Own one-year-forward EV/EBITDA since the Apr-2023 turnaround break (PLAYBOOK §7c; EV pro forma for the TEIPL and copper acquisitions): median ${n2(OWN.med)}x, x the move of the widened mining + steel set against its own medians over the same window (${mvTxt}; median ${pc1(evMove)}; GMDC and Jindal Steel excluded as distorted) = ${n2(OWN.med * kEv)}x -> ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n2(OWN.p25)}x x move). Since-2021 median ${n2(OWN5.med)}x is a sensitivity row.`;
  as.valuation.parts.slice(0, 3).forEach(p => { p.multiple = { ...MULT }; p.note = deriv; });
  const mp = as.valuation.parts[4];
  mp.adj = { base: Math.round(MIN.base.total), bull: Math.round(MIN.bull.total), bear: Math.round(MIN.bear.total) };
  mp.metricLabel = `TEIPL: 24.38% x (${MULT.base}x MDO EBITDA - Rs${n0(NCI.teiplNd)} cr TEIPL net debt incl. RPS at Jun-26) = Rs${n0(MIN.base.teipl)} cr; copper: ~51% x (${MULT.base}x copper EBITDA - ~Rs${n0(NCI.cuNd)} cr copper net debt at Jun-26) = Rs${n0(MIN.base.cu)} cr`;
  mp.note = 'Outside shareholders own 24.38% of TEIPL and ~51% of the DRC copper companies (Chemaf 51%, Surya 50%), which are consolidated at 100% in EBITDA and net debt. PLAYBOOK §7c: deduct minorities in parts valued at 100%, at the same multiple, net of their share of the part\'s own debt (book NCI was only Rs395 cr at Mar-26). A negative copper equity value (bear) means the partners carry part of the copper debt, which adds back.';
  const sotp = as.valuation.blend.methods.find(m => m.key === 'sotp'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  sotp.why = `How the street values LMEL (sum of the parts on EV/EBITDA, FY28-29E: JM 9-12x, Nomura 8-12x, I-Sec 8-10x, Choice 8-14x). Ferrous, MDO and copper Sep-28E EBITDA x ${MULT.base}x, less net debt at Sep-27E and minorities. ${deriv}`;
  pe.multiple = { ...peMULT };
  pe.why = `Own one-year-forward P/E since Apr-2023 on EPS to owners before exceptional items: median ${n2(PEOWN.med)}x, x the same peers' P/E move over the window (${pc1(peMove)}) = ${n2(PEOWN.med * kPe)}x -> ${peMULT.base}x Sep-28E EPS (bull ${peMULT.bull}x, bear ${peMULT.bear}x).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`LLOYDSME.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(MULT)}, minorities ${JSON.stringify(mp.adj)}, P/E ${JSON.stringify(peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
