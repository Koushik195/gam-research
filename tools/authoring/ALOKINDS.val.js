// Alok Industries: write the valuation into assumptions.json (GAM Research decision of 22-Dec-2026).
// Primary method: the textile peers' median trailing EV/EBITDA at the 30-Sep-2026 close (set at the top of
// ALOKINDS.ctx.js; nearest half-turn) on Sep-28E EBITDA, less net debt at Sep-27E and the unpaid preference dividend
// and interest. That leaves a negative equity value in every case, so the target is a FLOOR: a token ₹1 a share (face
// value) for the option value of the shares. The floor is not a fundamental value.
// Bull = the same multiple with the Sep-28E EBITDA margin at the best since the rescue (7.7%, FY22) and every claim
// owed to Reliance and JM Financial ARC waived, still floored. Bear = the floor.
// Engine: the SOTP cannot floor a value, so the floor is an explicit adjustment line per case (top-up from the
// pre-floor value to ₹1 a share), computed here by running the engine's own forecast with the top-up at zero. The
// pre-floor values are stored in valuation._preFloor for the text. The house rule's EV/Sales result (BUY ₹30) is a
// flagged sensitivity row in the valuation chapter (ALOKINDS.part5.js), no longer the target.
// Usage: node tools/authoring/ALOKINDS.val.js (also run by ALOKINDS.js)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'ALOKINDS', 'research', 'assumptions.json');
const FLOOR = 1; // ₹ a share: face value, a token option value
const BEST_MARGIN = 7.7; // FY22 Screener-basis EBITDA margin, the best year since the 2020 rescue (7.72%)

function syncVal() {
  delete require.cache[require.resolve('./ALOKINDS.ctx')];
  const X = require('./ALOKINDS.ctx');
  const { PEERMULT, SET, shortName, n1, P, PROMO, accrued, MULT } = X;
  const { buildForecast } = require('../../src/forecast');
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ALOKINDS.json'), 'utf8'));
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify({ v: as.valuation, s: as.scenarios });
  const peerTxt = SET.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ');
  const waived = Math.round((PROMO + accrued('2027-09-30') - accrued('2026-03-31')) * 100) / 100; // Mar-2026 book + accrual to Sep-27E

  // Bull: Sep-28E margin at the best since the rescue (uniform delta on the base margins, to 0.1 pt)
  const F0 = buildForecast(M, { ...as, scenarios: {} }).F;
  const sepM = (F0.ebitda[1] + F0.ebitda[2]) / (F0.sales[1] + F0.sales[2]) * 100;
  const dM = Math.round((BEST_MARGIN - sepM) * 10) / 10;
  as.scenarios.bull.segments.textiles.marginDelta = dM;
  as.scenarios.bull.narrative = `Reliance and JM Financial ARC waive everything owed to them (₹${Math.round(waived).toLocaleString('en-IN')} cr by Sep-27E) and US orders return: revenue growth 4 points higher a year and margins ${dM} points higher, so the Sep-28E EBITDA margin reaches ${BEST_MARGIN}%, the best since the rescue (FY22), at the peers' ${PEERMULT}x. Still below zero, so the floor applies:`;
  as.scenarios.bull.fadeMarginTo = 11;
  as.scenarios.bear.narrative = `Q1FY27 proves a one-off: revenue growth 4 points lower a year and margins 2.5 points lower, at the peers' ${PEERMULT}x. Further below zero; the floor applies:`;

  const v = as.valuation;
  const nd = v.parts.find(p => p.netCash), div = v.parts.find(p => p.name.startsWith('Less: preference'));
  v.method = 'sotp'; v.round = 0.5;
  v.parts = [
    { name: `Textiles: Sep-28E EBITDA × textile peers' EV/EBITDA`, seg: 'textiles', field: 'adjEbitda', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5],
      metricLabel: 'Sep-28E EBITDA (½ FY28E + ½ FY29E) × EV/EBITDA', multiple: { base: PEERMULT, bull: PEERMULT, bear: PEERMULT },
      note: `Median trailing EV/EBITDA of the textile set at the 30-Sep-2026 close (${peerTxt}) to the nearest half-turn. Alok's own EV/EBITDA history (60x to over 1,000x) is not usable.` },
    nd, div,
    { name: 'Bull case only: claims owed to Reliance and JM Financial ARC waived', adj: { base: 0, bull: waived, bear: 0 },
      metricLabel: 'Assigned debt, preference shares, JM demand loan, unpaid dividend and interest at Mar-2026 + accrual to Sep-27E',
      note: 'A test, not a forecast: no waiver, conversion or redemption has been announced' },
    { name: `Floor: token option value of ₹${FLOOR} a share (not a fundamental value)`, adj: { base: 0, bull: 0, bear: 0 },
      metricLabel: `Tops the equity value up to ₹${FLOOR} × shares (face value)`, note: 'GAM Research decision: the equity is below zero on fundamentals in every case' },
  ];
  // Pre-floor values from the engine itself (floor at zero), then the top-up per case
  const out = buildForecast(M, as), sh = out.F.shares;
  const pre = { base: out.dcf.sotp.equity / sh };
  for (const k of ['bull', 'bear']) pre[k] = out.scenarios[k].blend.methods.find(m => m.key === 'sotp').value;
  const floorPart = v.parts[v.parts.length - 1];
  for (const k of ['base', 'bull', 'bear']) floorPart.adj[k] = Math.round(Math.max(0, (FLOOR - pre[k]) * sh) * 100) / 100;
  // Bull and bear forecasts, rebuilt the way the engine builds a scenario, for the text (Sep-28E sales/EBITDA, Sep-27E net debt)
  const caseF = k => { const a2 = JSON.parse(JSON.stringify(as)); const d = as.scenarios[k].segments.textiles; a2.scenarios = {};
    for (const sg of a2.segments) { sg.growth = sg.growth.map(g => g + d.growthDelta); sg.marginPct = sg.marginPct.map(m => m + d.marginDelta); }
    const F2 = buildForecast(M, a2).F; return { salesSep: (F2.sales[1] + F2.sales[2]) / 2, ebSep: (F2.ebitda[1] + F2.ebitda[2]) / 2, nd27: (F2.treasury[0] + F2.treasury[1]) / 2 }; };
  v._preFloor = { base: pre.base, bull: pre.bull, bear: pre.bear, floor: FLOOR, waived, bullMarginDelta: dM, sepMarginBase: sepM, evSalesRule: MULT.base, bullF: caseF('bull'), bearF: caseF('bear') };
  v.blend = { round: 0.5, methods: [
    { key: 'sotp', name: `EV/EBITDA at the textile peers' ${PEERMULT}x, floored at ₹${FLOOR}`, method: 'sotp', role: 'primary',
      why: `GAM Research decision. No broker covers Alok, so there is no street method; losses rule out P/E and negative net worth rules out P/B. The business is valued at the multiple the market pays for profitable textile companies: the textile set's median trailing EV/EBITDA at the 30-Sep-2026 close (${peerTxt}) → ${PEERMULT}x Sep-28E EBITDA, less net debt at Sep-27E and ₹904 cr of unpaid preference dividend and interest. That is below zero (₹${pre.base.toFixed(1)} a share), so the target is a token floor of ₹${FLOOR} a share (face value) for the option value of the shares; the floor is not a fundamental value. The house rule (own EV/Sales ${MULT.base}x) is a flagged sensitivity.` },
    { key: 'dcf', name: 'DCF', method: 'dcf', role: 'cross-check', why: 'FCFF FY28-37E at 11%, margin rising to 9%, less net debt.' },
  ] };
  const changed = JSON.stringify({ v: as.valuation, s: as.scenarios }) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ALOKINDS.val: ${changed ? 'updated' : 'unchanged'}. ${PEERMULT}x EV/EBITDA; pre-floor ₹/share base ${pre.base.toFixed(2)}, bull ${pre.bull.toFixed(2)}, bear ${pre.bear.toFixed(2)}; floor ₹${FLOOR}; bull margin delta ${dM}; waived ₹${waived} cr`);
  return { changed };
}

module.exports = { syncVal, FLOOR, BEST_MARGIN };
if (require.main === module) syncVal();
