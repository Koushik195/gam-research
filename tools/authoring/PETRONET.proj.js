// Petronet LNG: projects-adjusted DCF (a cross-check sensitivity, not a valuation weight).
// Why: the engine's DCF fades FY29E capex intensity (11.6% of sales) linearly to 3% over FY30-FY39, so it charges ~Rs25,000
// cr of capex after the petchem plant and Gopalpur are finished, and it cannot add petchem's FY30 step-up in revenue. Here we
// split the company in two, valued at Mar-27 (the engine's valuation date) and rolled forward six months at the cost of
// equity, exactly as the engine does:
//   core regas = FY28E-FY29E FCFF from the model (all capex, projects included) + FY30-FY39 core FCFF (EBITDA +3% a year,
//                core depreciation ~Rs1,000 cr, maintenance capex Rs700 cr growing with it) + terminal value growing at the same 3%;
//   projects   = petchem (Rs20,685 cr) + Gopalpur (Rs6,355 cr): remaining FY30 spend deducted, and the finished assets
//                counted at 0x / 0.5x / 1.0x their cost at Mar-30 (0.5x = MOSL's treatment of petchem; 1.0x = they earn
//                their cost of capital). Petronet has not disclosed project returns, so this is a range, not a point.
const PJ_IN = { coreGrowth: 3, coreDep: 1000, maint: 700, projCost: 20685 + 6355, spentByFy29: 23500, factors: [0, 0.5, 1] };

function projectsDcf(X) {
  const { F, AS } = X, d = AS.dcf, ke = d.rf + d.beta * d.erp, g = PJ_IN.coreGrowth, t = AS.taxRate[2] / 100;
  const disc = k => 1 / Math.pow(1 + ke / 100, k - 0.5); // mid-year, k = 1 for FY28E (valuation at Mar-27)
  const rows = [];
  for (let i = 1; i <= 2; i++) rows.push({ y: F.years[i], fcff: F.ebitda[i] - t * (F.ebitda[i] - F.dep[i]) - F.capex[i] });
  let e = F.ebitda[2], mx = PJ_IN.maint;
  for (let k = 3; k <= 12; k++) { e *= 1 + PJ_IN.coreGrowth / 100; mx *= k > 3 ? 1 + PJ_IN.coreGrowth / 100 : 1; rows.push({ y: `FY${27 + k}E`, fcff: e - t * (e - PJ_IN.coreDep) - mx }); }
  rows.forEach((r, k) => { r.pv = r.fcff * disc(k + 1); });
  const last = rows[rows.length - 1], tv = last.fcff * (1 + g / 100) / ((ke - g) / 100), pvTv = tv / Math.pow(1 + ke / 100, 12);
  const remaining = Math.max(PJ_IN.projCost - PJ_IN.spentByFy29, 0), pvRemaining = remaining * disc(3);
  const coreEv = rows.reduce((s, r) => s + r.pv, 0) + pvTv, netCash = F.treasury[0], roll = Math.pow(1 + ke / 100, (d.rollForwardMonths ?? 6) / 12);
  const perShare = f => Math.round((coreEv - pvRemaining + f * PJ_IN.projCost / Math.pow(1 + ke / 100, 3) + netCash) / F.shares * roll / 5) * 5;
  return { ke, g, rows, tv, pvTv, coreEv, remaining, netCash, tvShare: pvTv / coreEv * 100, byFactor: Object.fromEntries(PJ_IN.factors.map(f => [f, perShare(f)])) };
}

module.exports = { projectsDcf, PJ_IN };
if (require.main === module) {
  const X = require('./PETRONET.ctx'), r = projectsDcf(X);
  console.log('ke', r.ke, 'coreEv', Math.round(r.coreEv), 'tvShare', r.tvShare.toFixed(0), 'remaining', r.remaining, 'netCash', Math.round(r.netCash), 'per share by factor', r.byFactor);
  console.log(r.rows.map(x => `${x.y}:${Math.round(x.fcff)}`).join(' '));
}
