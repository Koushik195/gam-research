// Castrol India: write the derived multiples into assumptions.json. CASTROLIND.ctx.js derives the P/E (Castrol's house
// forwardMedian: one-year-forward P/E every 5th week since Apr-2021 on reported EPS, no trough years, x the sector factor of
// 0.9505 (−4.95%: thin-peer rule, PLAYBOOK §7c, lubricant pair widened to GAM's oil & gas set without the loss-distorted refiners),
// nearest half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check (own trailing EV/EBITDA since
// Apr-2021 x the EV/EBITDA analogue, −11.30%). The forward P/E history uses our CY26E-28E EPS, so re-run after any forecast change,
// then node src/model.js CASTROLIND.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CASTROLIND', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/CASTROLIND\.ctx/.test(k)) delete require.cache[k];
  const X = require('./CASTROLIND.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, HR, HEV, MULT, EVM, k, kev, SET_FACTOR, SET_FACTOR_EV } = X;
  const peWhy = `How the street values Castrol: P/E on CY27 EPS (Motilal Oswal Buy ₹230 at 21x Dec-27, IDBI Capital Hold ₹209 at 17x CY27E, both 5-Aug-2026). ${MULT.base}x = Castrol's own one-year-forward P/E median since Apr-2021 (${n1(HR.med)}x, house forwardMedian, ${HR.n} points, no trough years) x the sector factor ${k.toFixed(4)} (${SET_FACTOR}%: only two listed lubricant peers, so widened to GAM's oil & gas set, loss-distorted refiners excluded; PLAYBOOK §7c), to the nearest half-turn. Bull ${MULT.bull}x / bear ${MULT.bear}x = 75th / 25th percentiles (${n1(HR.p75)}x / ${n1(HR.p25)}x) x the factor. Applied to Sep-28E EPS (¼ CY27E + ¾ CY28E).`;
  const evWhy = `Counts net cash at face value. Castrol's own trailing EV/EBITDA since Apr-2021 (market value less net cash at the last December balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(HEV.med)}x (${HEV.n} weekly points); x the EV/EBITDA analogue of the factor (${SET_FACTOR_EV}%, ${kev.toFixed(4)}) = ${EVM.base}x; bull/bear ${EVM.bull}x / ${EVM.bear}x from the 75th/25th percentiles. Applied to trailing EBITDA at the Sep-2027 target date (¼ CY26E + ¾ CY27E) plus net treasury.`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, MULT) || !same(ev.multiple, EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...MULT }; ev.multiple = { ...EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CASTROLIND.mult: updated. P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}. Re-run node src/model.js CASTROLIND.`);
  } else console.log(`CASTROLIND.mult: unchanged. P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
