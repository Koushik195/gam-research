// AWL: write the derived inputs into assumptions.json.
// Step 1 (segments): convert volumeBuild (edible oils and industry essentials: volume growth x revenue-per-tonne growth and
//   EBITDA per tonne) into the revenue growth and EBITDA margin the engine's segment model uses. If this changes anything,
//   rebuild the model (node src/model.js AWL) and run this script again before step 2 is final.
// Step 2 (multiples): AWL.ctx2.js derives the EV/EBITDA multiple (primary: median one-year-forward EV/EBITDA since 1-Apr-2023
//   on every weekly close plus the 30-Sep close, operational EBITDA, net debt including trade credits; no trough years on
//   EBITDA; x the FMCG set's EV/EBITDA move over the same window, nearest half-turn; bull/bear = 75th/25th percentile x the
//   factor) and the P/E cross-check multiple the same way. The forward history uses our FY27E-28E numbers, so re-run after
//   any forecast change. Usage: node tools/authoring/AWL.mult.js, then node src/model.js AWL (repeat until "unchanged").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AWL', 'research', 'assumptions.json');
const r3 = v => Math.round(v * 1000) / 1000;

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./AWL.ctx', './AWL.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./AWL.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let segChanged = false;
  for (const key of ['eo', 'ie']) {
    const seg = as.segments.find(s => s.key === key), bld = X.BUILD[key];
    const g = bld.map(y => r3(y.growth)), mg = bld.map(y => r3(y.margin));
    if (JSON.stringify(seg.growth) !== JSON.stringify(g) || JSON.stringify(seg.marginPct) !== JSON.stringify(mg)) { seg.growth = g; seg.marginPct = mg; segChanged = true; }
  }
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2, HB, HP, MULT, PEM, FWDFY } = X;
  const evWhy = `How the street values AWL: the two brokers that disclose a method use a sum of the parts (Nuvama, Buy ₹340, 30-Apr-2026; ICICI Securities, Buy ₹300, 4-Feb-2026), and the only disclosed parts are on enterprise-value multiples (Nuvama: edible oil 12x and industry essentials 10x EV/EBITDA, foods 3x EV/Sales); Jefferies (Buy ₹260, 21-May-2026) states no method in the summaries we could read. AWL's own history can only be measured for the whole company, so we apply one EV/EBITDA multiple to group EBITDA (as for other names whose street SOTP is built on EV multiples). ${MULT.base}x = AWL's ${n1(HB.med)}x median one-year-forward EV/EBITDA since 1-Apr-2023 (listed 8-Feb-2022; the window starts once the listing rally had worked through: IPO ₹230, weekly closes of ₹500-810 from Apr-2022 to Jan-2023, back to ₹400-410, the level of its first six weeks, by end-March 2023; every weekly close plus the 30-Sep close, ${HB.n} points; EV = price x 129.97 cr shares + net debt including trade credits and leases, less cash, deposits, liquid funds and joint ventures at book, from the last published balance sheet; EBITDA = the next full year's operational EBITDA, i.e. with the hedge result regrouped; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; no trough years: forward EBITDA never fell below half its prior three-year peak, FY24 was 65%) times the FMCG set's EV/EBITDA move over the same window (median of the eleven names' trailing EV/EBITDA at the 30-Sep close vs their medians since 1-Apr-2023: ${pc2(X.SET_EV)}, sector-factor.js; our reproduction ${pc2(X.sectorEv)}; AWL is outside the set and Patanjali Foods alone is too thin a peer set) = ${n1(X.derived)}x, rounded to the nearest half-turn. The reported-EBITDA median (${n1(X.HR.med)}x), other window starts (Jul-2022 ${n1(X.HW.jul22.med)}x, Apr-2024 ${n1(X.HW.apr24.med)}x, last 12 months ${n1(X.HW.ltm.med)}x, each with the peers' same-window move), the five-year factor and Patanjali's move are sensitivity rows. No blend with AWL's own de-rating (${pc1(X.ownDr)} on FY28E) and no growth uplift. Bull ${MULT.bull}x (75th percentile ${n1(HB.p75)}x x factor); bear ${MULT.bear}x (25th percentile ${n1(HB.p25)}x x factor). Net debt at Sep-28E is deducted.`;
  const peWhy = `Relative cross-check on earnings after finance costs. AWL's median one-year-forward P/E since 1-Apr-2023 (same ${HP.n} weekly points; EPS before exceptional items; within this window no trough year: FY24's EPS of ₹1.14 is the forward year only for dates before the window) is ${n1(HP.med)}x; times the FMCG set's P/E move over the same window (${pc2(X.SET_PE)}; our reproduction ${pc2(X.sectorPe)}) = ${n1(X.derivedPe)}x, rounded to ${PEM.base}x and applied to Sep-28E EPS. Bull ${PEM.bull}x / bear ${PEM.bear}x (75th / 25th percentile x factor).`;
  const multChanged = !same(ev.multiple, MULT) || !same(pe.multiple, PEM) || ev.why !== evWhy || pe.why !== peWhy;
  if (multChanged) { ev.multiple = { ...MULT }; pe.multiple = { ...PEM }; ev.why = evWhy; pe.why = peWhy; }
  if (segChanged || multChanged) {
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AWL.mult: updated${segChanged ? ' segments (from volumeBuild)' : ''}${multChanged ? ` multiples: EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}` : ''}. Re-run node src/model.js AWL${segChanged ? ', then this script again' : ''}.`);
  } else console.log(`AWL.mult: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}`);
  return { changed: segChanged || multChanged, segChanged };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
