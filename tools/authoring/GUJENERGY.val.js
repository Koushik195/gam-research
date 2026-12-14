// GUJENERGY: write the derived city gas multiple and the P/E cross-check into assumptions.json (derivation in
// GUJENERGY.ctx.js). Multiples do not change EPS or EBITDA, so one pass converges; the next `node src/model.js GUJENERGY`
// carries them into the report and Excel. Usage: node tools/authoring/GUJENERGY.val.js (also run by GUJENERGY.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GUJENERGY', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GUJENERGY.ctx')];
  const { MULT, OWN, MV, PEMULT, PEOWN, evW, USED, shortName, n1, pc1, TRX } = require('./GUJENERGY.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as.valuation), P = as.valuation.parts, find = nm => P.find(p => p.name === nm);
  const why = `What our own share price has implied for city gas on every daily close since the pipeline shares were separated (2-Jul to 30-Sep-2026, ${OWN.n} days, FY28E EBITDA): median ${n1(OWN.med)}x. × the gas set's move over the same three months (${USED.map(s => `${shortName(s)} ${pc1(evW[s])}`).join(', ')}; median ${pc1(MV.w)}) = ${n1(OWN.med * (1 + MV.w / 100))}x → ${n1(MULT.base)}x. Bull ${n1(MULT.bull)}x = no move; bear ${n1(MULT.bear)}x = 25th percentile × move.`;
  for (const p of [find('City gas'), find('Central costs')]) { p.multiple = { ...MULT }; p.note = p.unalloc ? 'Same multiple as city gas, which carries most of these costs.' : why; }
  find('Gas trading').note = `Middle of the three brokers: MOSL ${n1(TRX.base)}x, PL 4.0x (our bear), BOB Capital Markets 7.0x (our bull). There is no listed pure gas trader in India to compare with.`;
  find('Oil & gas production').note = 'Between PL (4.0x) and BOB Capital Markets (6.5x). About ₹1 a share.';
  find('Wind power').note = 'Between PL (4.0x) and BOB Capital Markets (12.0x). About ₹4 a share.';
  const m = as.valuation.blend.methods, pe = m.find(x => x.key === 'pe');
  m.find(x => x.key === 'sotp').why = `All three brokers with a standing target value the company this way. City gas at ${n1(MULT.base)}x, trading at ${n1(TRX.base)}x, plus cash and investments. ${why}`;
  pe.multiple = { ...PEMULT };
  pe.why = `Own P/E on FY28E EPS on every daily close since 2-Jul-2026: median ${n1(PEOWN.med)}x, × the gas set's P/E move over the same window (${pc1(MV.peW)}) = ${n1(PEMULT.base)}x. It undervalues the cash, which earns about 5% after tax.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`GUJENERGY.val: ${changed ? 'updated; re-run node src/model.js GUJENERGY' : 'unchanged'}. City gas ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
