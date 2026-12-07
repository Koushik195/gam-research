// Aether Industries: write the derived multiples and the built interest into assumptions.json. AETHER.ctx.js derives the P/E
// (Aether's median one-year-forward P/E since 1-Oct-2022 on every weekly close plus the 30-Sep close, forward EPS before
// fire-related items, x the specialty-chemicals same-window factor, nearest half-turn; bull/bear = 75th/25th percentile x the
// factor) and the interest build; AETHER.val.js the EV/EBITDA cross-check. Both use our forecasts (forward EPS, net-debt path),
// so run this after every forecast change, then rebuild the model; repeat until "unchanged".
// Usage: node tools/authoring/AETHER.mult.js && node src/model.js AETHER
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AETHER', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./AETHER.ctx', './AETHER.val']) delete require.cache[require.resolve(m)];
  const X = require('./AETHER.val');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, HB, k, kev, EVH, MULT, EVM } = X;
  const peWhy = `How the street values Aether: P/E on FY28E (HSIE's Rs1,429 target of 1-Jul-2026 is ~45x its FY28E EPS; Kotak used a DCF in 2025). ${MULT.base}x = Aether's median one-year-forward P/E since 1-Oct-2022 (listed 3-Jun-2022; the first four months, when the stock re-rated from Rs774 to ~Rs1,000, are skipped as IPO-premium months; every weekly close plus the 30-Sep close, ${HB.n} points; forward EPS before fire-related items: FY24 Rs${n1(X.epsEx(2024))} vs Rs6.22 reported, FY25 Rs${n1(X.epsEx(2025))}, FY26 Rs${n1(X.epsEx(2026))} vs Rs16.54; then our FY27E/FY28E) of ${n1(HB.med)}x x ${k.toFixed(3)} (seven specialty-chemicals peers' trailing P/E at the 30-Sep close vs their medians over the same window, ${pc1(X.sector)}; Aarti and Gujarat Fluorochem excluded as trough-distorted) = ${n1(HB.med * k)}x, nearest half-turn. Trough rule: FY24 reported EPS Rs6.22 is above half the prior three-year peak (Rs${n1(X.troughLine.line)}), so no year is left out. Bull ${MULT.bull}x / bear ${MULT.bear}x = 75th / 25th percentile (${n1(HB.p75)}x / ${n1(HB.p25)}x) x ${k.toFixed(3)}. No own-move blend and no growth uplift (sensitivities only). Written by AETHER.mult.js.`;
  const evWhy = `Cross-check: Aether's median one-year-forward EV/EBITDA since 1-Oct-2022 (EV at each weekly close = price x shares then outstanding less the last published net cash, over the next full year's EBITDA before fire-related items) of ${n1(EVH.med)}x x ${kev.toFixed(3)} (the same seven peers' EV/EBITDA move over the window, ${pc1(X.sectorEv)}) = ${n1(EVH.med * kev)}x, nearest half-turn, on Sep-28E EBITDA less Sep-28E net debt. Bull ${EVM.bull}x / bear ${EVM.bear}x = 75th / 25th percentile x ${kev.toFixed(3)}.`;
  const intChanged = as.interest.some((v, i) => v !== X.intBuild[i]);
  const changed = intChanged || !same(pe.multiple, MULT) || !same(ev.multiple, EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...MULT }; ev.multiple = { ...EVM }; pe.why = peWhy; ev.why = evWhy; as.interest = X.intBuild.slice();
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AETHER.mult: updated. P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}, interest ${JSON.stringify(X.intBuild)}. Re-run node src/model.js AETHER.`);
  } else console.log(`AETHER.mult: unchanged. P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}, interest ${JSON.stringify(X.intBuild)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
