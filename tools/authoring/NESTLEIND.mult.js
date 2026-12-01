// Nestlé India: write the derived multiples into assumptions.json. NESTLEIND.ctx2.js derives the P/E (Nestlé's median
// one-year-forward P/E since Apr-2021, rebuilt because Screener's P/E series is empty before Apr-2025: weekly prices ÷ the
// next April-March year's EPS before exceptional items on today's 192.83 cr shares, house sampling and median, no trough
// years; x the FMCG sector factor of 0.717 for names outside the eleven-name set, PLAYBOOK §7c; nearest half-turn;
// bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check multiple (own trailing EV/EBITDA history
// x the EV/EBITDA factor of 0.721). The forward P/E history uses our FY27E-28E EPS, so re-run after any forecast change.
// Usage: node tools/authoring/NESTLEIND.mult.js, then node src/model.js NESTLEIND.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NESTLEIND', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const f of ['./NESTLEIND.ctx', './NESTLEIND.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./NESTLEIND.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values Nestlé India: P/E (five of the six houses that disclose a method: Motilal Oswal 60x FY28E, HDFC Securities 66x Jun-28E, ICICI Direct 69x FY28E, BOB Capital 68x Jun-28E, MNCL 65x FY28E; PL Capital uses DCF). ${X.MULT.base}x = Nestlé's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021, rebuilt because Screener's P/E series is empty before Apr-2025 (weekly prices adjusted for the 2024 split and 2025 bonus ÷ the next April-March year's EPS before exceptional items, all on 192.83 cr shares; FY23-24 rebuilt from quarters across the 15-month FY24; exceptional items are material in FY25-26; house sampling and median; no trough years) times the FMCG sector factor of ${X.k.toFixed(3)} (Nestlé is outside the eleven-name set, so the median of all eleven names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. Reported-EPS median ${n1(X.HR.med)}x (sensitivity). No blend with Nestlé's own move (${pc1(X.ownDr)} trailing vs its rebuilt five-year median) and no growth adjustment (sensitivity rows only). Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value and ignores other income. Nestlé's own trailing EV/EBITDA since Apr-2021 (market value less company net cash, over the last four released quarters' EBITDA on Screener's basis; Mar-24 quarter from the 15-month period) has a median of ${n1(X.HEV.med)}x (Screener's own series, from Apr-2025 only, ${n1(X.HEVS.med)}x); times the EV/EBITDA factor for names outside the set (${X.SET_FACTOR_EV}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`NESTLEIND.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js NESTLEIND.`);
  } else console.log(`NESTLEIND.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
