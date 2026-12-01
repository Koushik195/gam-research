// Hindustan Zinc: business-line build (volume x price), shared by HINDZINC.val.js (writes revenue growth and EBITDA margin
// into assumptions.json) and HINDZINC.ctx.js (checks the engine against it). As of 30-Sep-2026.
//   Metal revenue = tonnes sold x LME (LBMA for silver) x (1 + realisation premium) x INR/USD.
//   Royalty       = effective rate x tonnes x LME x INR/USD (statutory royalty on mined metal plus DMF 30% and NMET 2%,
//                   scaled for mined > refined metal; calibrated on FY26 and Q1FY27).
//   Net cash cost = US$ per tonne of refined zinc + lead x tonnes x INR/USD: every operating cost except royalty, less
//                   the revenue from by-products (sulphuric acid, concentrate, wind, other), as the company reports COP.
//   EBITDA        = metal revenue - royalty - net cash cost. 'Other' revenue only changes revenue and margin, not EBITDA.
const OZ_PER_T = 32150.75; // troy ounces per tonne
function line(b, i) {
  const fx = b.fx[i];
  const zLme = b.zincKt[i] * b.zincUsd[i] * fx / 1e4, lLme = b.leadKt[i] * b.leadUsd[i] * fx / 1e4, sLme = b.silverT[i] * OZ_PER_T * b.silverUsd[i] * fx / 1e7;
  const zinc = zLme * (1 + b.prem.zinc / 100), lead = lLme * (1 + b.prem.lead / 100), silver = sLme * (1 + b.prem.silver / 100);
  const metal = zinc + lead + silver, other = b.otherRev[i];
  const royalty = zLme * b.roy.zinc / 100 + lLme * b.roy.lead / 100 + sLme * b.roy.silver / 100;
  const netCost = (b.zincKt[i] + b.leadKt[i]) * b.netCostUsd[i] * fx / 1e4;
  const ebitda = metal - royalty - netCost, rev = metal + other;
  // EBITDA split by metal: royalty by metal; net cost shared by zinc and lead tonnes; silver carries no net cost
  // (it is recovered from the lead-zinc ore; the company allocates costs the same way in its silver segment).
  const zc = b.zincKt[i] * b.netCostUsd[i] * fx / 1e4, lc = b.leadKt[i] * b.netCostUsd[i] * fx / 1e4;
  return { zinc, lead, silver, metal, other, rev, royalty, netCost, ebitda, margin: ebitda / rev * 100,
    eZinc: zinc - zLme * b.roy.zinc / 100 - zc, eLead: lead - lLme * b.roy.lead / 100 - lc, eSilver: silver - sLme * b.roy.silver / 100 };
}
function build(b) { return b.zincKt.map((_, i) => line(b, i)); }
// Revenue growth and EBITDA margin paths for the engine, from the FY26 base (Screener revenue)
function paths(b, baseRev) {
  const L = build(b); let prev = baseRev;
  return L.map(r => { const g = (r.rev / prev - 1) * 100; prev = r.rev; return { g: Math.round(g * 1000) / 1000, m: Math.round(r.margin * 1000) / 1000, r }; });
}
module.exports = { OZ_PER_T, line, build, paths };
