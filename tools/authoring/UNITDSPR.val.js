// UNITDSPR: keep assumptions.json in sync with (1) the business-line revenue build and (2) the derived multiples.
// (1) businessLines (P&A, Popular volume x realisation; Other revenue) -> the engine's total volume growth and revenue-per-
//     case growth, so model revenue = P&A + Popular + Other exactly (checked again in UNITDSPR.ctx.js).
// (2) UNITDSPR.mult.js derives the CORE multiples (own forward median since Apr-2021 x FMCG factor, nearest half-turn; bull/
//     bear = 75th/25th percentile x factor). ENGINE WORKAROUND (as HEROMOTOCO.stakes.js): src/forecast.js has no "P/E plus a
//     fixed value" method, so the P/E line carries a COMPOSITE multiple = core multiple + RCB net proceeds per share / Sep-28E
//     EPS of that scenario, and the EV/EBITDA line = core multiple + RCB net proceeds / Sep-28E EBITDA. The Excel Valuation
//     sheet then reproduces the target. EPS does not depend on the multiple; the history uses our FY27E/FY28E EPS, so after
//     a forecast change run: node src/model.js UNITDSPR; node tools/authoring/UNITDSPR.val.js (repeat until 'in sync').
// Usage: node tools/authoring/UNITDSPR.val.js [--check]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'UNITDSPR', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'UNITDSPR.json');
const r4 = x => Math.round(x * 1e4) / 1e4, r3 = x => Math.round(x * 1e3) / 1e3;

function lineBuild(as, baseSales) {
  const L = as.businessLines, pa = { v: L.pa.baseVolumeMn, r: L.pa.baseRevenue }, pop = { v: L.pop.baseVolumeMn, r: L.pop.baseRevenue };
  let oth = L.other.baseRevenue, pv = pa.v + pop.v, pr = baseSales; const rows = [];
  if (Math.abs(pa.r + pop.r + oth - baseSales) > 1) throw new Error(`UNITDSPR lines: base ${pa.r + pop.r + oth} vs FY26 revenue ${baseSales}`);
  if (Math.abs(pv * 1e6 - as.volume.base) > 1e3) throw new Error('UNITDSPR lines: base volume');
  as.years.forEach((y, i) => {
    pa.v *= 1 + L.pa.volumeGrowth[i] / 100; pa.r *= (1 + L.pa.volumeGrowth[i] / 100) * (1 + L.pa.realisationGrowth[i] / 100);
    pop.v *= 1 + L.pop.volumeGrowth[i] / 100; pop.r *= (1 + L.pop.volumeGrowth[i] / 100) * (1 + L.pop.realisationGrowth[i] / 100);
    oth *= 1 + L.other.growth[i] / 100;
    const v = pa.v + pop.v, r = pa.r + pop.r + oth;
    rows.push({ y, paVol: pa.v, paRev: pa.r, paReal: pa.r / pa.v * 10, popVol: pop.v, popRev: pop.r, popReal: pop.r / pop.v * 10, other: oth, vol: v, rev: r, volG: (v / pv - 1) * 100, rpuG: (r / v / (pr / pv) - 1) * 100 });
    pv = v; pr = r;
  });
  return rows;
}

function sync({ check = false } = {}) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8')), baseSales = M.annual.sales.at(-1);
  const rows = lineBuild(as, baseSales);
  as.volume.growth = rows.map(r => r4(r.volG)); as.revPerUnitGrowth = rows.map(r => r4(r.rpuG));
  const linesChanged = JSON.stringify(as) !== before;
  for (const k of Object.keys(require.cache)) if (/UNITDSPR\.mult/.test(k)) delete require.cache[k];
  const X0 = require('./UNITDSPR.mult');
  // After the initiation the core multiples stay as derived at 30-Sep-2026 (results updates keep the method and multiple;
  // re-running UNITDSPR.mult.js on revised forecasts would move the forward-P/E history, not the evidence).
  const FROZEN = { pe: { base: 34.5, bull: 41, bear: 31.5 }, ev: { base: 25, bull: 29, bear: 21.5 } };
  const X = as.asOf > '2026-09-30' ? { ...X0, MULT: FROZEN } : X0;
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const met = (kase, key) => (kase === 'base' ? M.forecast.dcf.blend : M.forecast.scenarios[kase].blend).methods.find(m => m.key === key).metric;
  const comp = {}, compEv = {};
  for (const kase of ['base', 'bull', 'bear']) {
    comp[kase] = r3(X.MULT.pe[kase] + X.RCB_PS / met(kase, 'pe'));
    compEv[kase] = r3(X.MULT.ev[kase] + X.RCB_NET / met(kase, 'ev'));
  }
  pe.multiple = comp; ev.multiple = compEv;
  pe.core = { ...X.MULT.pe }; ev.core = { ...X.MULT.ev };
  pe.name = `P/E (${X.MULT.pe.base}x core) + RCB`; ev.name = `EV/EBITDA (${X.MULT.ev.base}x core) + RCB`;
  pe.why = `How the street values United Spirits: P/E on core (standalone, alcobev) EPS plus RCB at its tax-adjusted sale value (Nirmal Bang 48x Jun-28E + Rs196, JM Financial 45x Jun-28E + Rs180, Motilal Oswal 45x + Rs250 for RCB and other non-core, Kotak 44x Jun-28E for alcobev). Core multiple ${X.MULT.pe.base}x = United Spirits' own ${X.HB.med.toFixed(1)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; EPS before exceptional items; RCB valued at the group multiple before the 24-Mar-2026 sale agreement and as cash after it; no trough years) x (1 - 28.3%), the FMCG set's median move against its five-year medians at 30-Sep-2026 (the alcobev set excluding United Spirits is only UBL and RADICO, below three, so the FMCG factor for names outside the set applies), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${X.HB.p75}x / ${X.HB.p25}x) x the same factor. Plus RCB: Rs${Math.round(X.RCB_NET).toLocaleString('en-IN')} cr net of capital-gains tax = Rs${X.RCB_PS.toFixed(0)} a share. ENGINE WORKAROUND: the multiple shown is a composite = core multiple + Rs${X.RCB_PS.toFixed(1)} / Sep-28E EPS of each scenario (UNITDSPR.val.js), so EPS x composite = core value + RCB.`;
  ev.why = `Cross-check. Core ${X.MULT.ev.base}x = own ${X.HEV.med.toFixed(1)}x median one-year-forward EV/EBITDA since Apr-2021 (same RCB treatment) x (1 - 27.9%), nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA plus net cash, plus RCB net proceeds. Composite multiple = core + Rs${Math.round(X.RCB_NET).toLocaleString('en-IN')} cr / Sep-28E EBITDA (UNITDSPR.val.js).`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  const msg = changed ? (check ? 'OUT OF SYNC' : `updated${linesChanged ? ' (lines changed: rebuild and run again)' : ''}: rebuild with node src/model.js UNITDSPR`) : 'in sync';
  console.log(`UNITDSPR.val: ${msg}. vol ${as.volume.growth} rpu ${as.revPerUnitGrowth} | core P/E ${JSON.stringify(X.MULT.pe)} composite ${JSON.stringify(comp)} | core EV ${JSON.stringify(X.MULT.ev)} composite ${JSON.stringify(compEv)} | RCB Rs${X.RCB_PS.toFixed(1)}/sh`);
  return { changed, rows };
}

module.exports = { sync, lineBuild };
if (require.main === module) sync({ check: process.argv.includes('--check') });
