// Jubilant Pharmova: write the derived valuation inputs into assumptions.json (from JUBLPHARMA.ctx.js / .val.js):
//   (1) SOTP segment multiples = ICICI Direct's (8-Feb-2026) x the pharma sector's EV/EBITDA move (+7.5%, PLAYBOOK §7c A21),
//       nearest half-turn (EV/sales nearest 0.05x); bull / bear = base x Jubilant's own trailing EV/EBITDA 75th / 25th
//       percentile ÷ median since Apr-2021; (2) corporate costs and the other income inside segment EBITDA at the blended
//       multiple; (3) Proprietary Novel Drugs at the present value of its losses; (4) the P/E cross-check multiple.
// Run, then rebuild the model; repeat until it prints "unchanged".   Usage: node tools/authoring/JUBLPHARMA.mult.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JUBLPHARMA', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./JUBLPHARMA.ctx', './JUBLPHARMA.val']) delete require.cache[require.resolve(m)];
  const X = require('./JUBLPHARMA.val');
  const { n1, SM, BLM, PND, MULT, HEV, HB, ICICI, kev, k } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const parts = as.valuation.parts, roll = ['FY28E', 'FY29E', 0.5];
  if (!parts.some(p => p.unalloc)) parts.splice(parts.findIndex(p => p.seg === 'pnd'), 0, { name: 'Less: other income inside segment EBITDA', unalloc: true, year: 'Sep-28E', roll, metricLabel: 'Sep-28E other income in segment EBITDA × blended multiple', multiple: {}, note: '' });
  const before = JSON.stringify(parts.map(p => [p.multiple, p.adj])) + JSON.stringify(as.valuation.blend.methods.find(m => m.key === 'pe').multiple);
  const range = `bull / bear = base x Jubilant's own trailing EV/EBITDA 75th / 25th percentile ÷ median since Apr-2021 (${n1(HEV.p75)}x / ${n1(HEV.p25)}x ÷ ${n1(HEV.med)}x, Screener)`;
  const segNote = s => `ICICI Direct ${ICICI[s]}${X.FIELD[s] === 'revenue' ? 'x EV/sales' : 'x EV/EBITDA'} (Q3FY26 note, 8-Feb-2026; the only 2026 broker note that publishes its method) x 1.075, the pharma sector's EV/EBITDA move against its five-year median at 30-Sep-2026 (§7c A21) = ${X.FIELD[s] === 'revenue' ? (ICICI[s] * kev).toFixed(3) : n1(ICICI[s] * kev)}x → ${SM[s].base}x. No listed Indian peer runs this business, so own history cannot be split by segment. Bull ${SM[s].bull}x / bear ${SM[s].bear}x: ${range}.`;
  for (const p of parts) {
    if (p.seg && SM[p.seg]) { p.multiple = { ...SM[p.seg] }; p.note = segNote(p.seg); }
    else if (p.seg === 'corp' || p.unalloc) { p.multiple = { ...BLM }; p.note = p.unalloc ? `Company segment EBITDA includes other income (₹67 cr FY26: Line 3 grant income, forex, interest). Taken out so the parts are valued on operating EBITDA (Screener basis) and interest is not counted twice with net debt; at the blended multiple of the parts (${BLM.base}x).` : `Net unallocable corporate cost, charged at the EBITDA-weighted multiple of the operating parts (${BLM.base}x; bull ${BLM.bull}x / bear ${BLM.bear}x). ICICI Direct leaves it out.`; }
    else if (p.seg === 'pnd') { p.adj = { ...PND }; p.note = `Clinical-stage novel drugs (JBI-802, JBI-778): no revenue. Valued at the present value of FY27-29E losses at ${X.KE}% (₹${-PND.base} cr); bear: five years (₹${-PND.bear} cr); bull: out-licensed, nil. A loss-making start-up is valued on its losses, not a multiple.`; }
  }
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  pe.multiple = { ...MULT };
  pe.why = `Cross-check. Jubilant's median one-year-forward P/E since Apr-2021 on EPS before one-off items (normalised PAT; trough years ${X.troughBase.join(', ')} left out) is ${n1(HB.med)}x; x the pharma factor ${k} (§7c A21) = ${n1(HB.med * k)}x → ${MULT.base}x Sep-28E EPS (bull ${MULT.bull}x / bear ${MULT.bear}x = 75th / 25th percentile x the factor).`;
  as.valuation.blend.methods.find(m => m.key === 'sotp').why = `How the street values Jubilant: the one 2026 note that publishes its method (ICICI Direct) uses a sum of the parts on segment EV/EBITDA and EV/sales; the seven businesses differ too much in growth and margin for one multiple. Sep-28E metrics (½ FY28E + ½ FY29E), net debt at Sep-2027.`;
  const after = JSON.stringify(parts.map(p => [p.multiple, p.adj])) + JSON.stringify(pe.multiple), changed = before !== after;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`JUBLPHARMA.mult: ${changed ? 'updated' : 'unchanged'}. SM ${JSON.stringify(SM)} BLM ${JSON.stringify(BLM)} PND ${JSON.stringify(PND)} PE ${JSON.stringify(MULT)}${changed ? ' Re-run node src/model.js JUBLPHARMA.' : ''}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
