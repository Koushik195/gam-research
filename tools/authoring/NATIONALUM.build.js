// NALCO business-line build (shared by NATIONALUM.val.js and NATIONALUM.ctx.js).
// Revenue  = alumina sold outside x $/t x USD/INR + metal sold x LME x (1 + premium) x USD/INR + other operating revenue.
// EBITDA   = alumina sold outside x (realisation - cash cost per tonne) + metal sold x (realisation - cash cost per tonne)
//            + other operating revenue - corporate/unallocated cost.
// Cash costs are management's cost of production (Q1FY27 call) less depreciation per tonne; metal cost includes the alumina,
// power and carbon it uses (integrated). The FY26 base calibrates the corporate cost so that the build equals Screener's
// FY26 EBITDA exactly. Units: kt, $/t, Rs/t, Rs crore (kt x Rs/t / 10,000 = Rs crore).
const crore = (kt, rsT) => kt * rsT / 1e4;

function lineAt(B, i) {
  const fx = B.usdInr[i], alRs = B.aluminaUsd[i] * fx, mRs = B.lmeUsd[i] * (1 + B.metalPremiumPct[i] / 100) * fx;
  const alRev = crore(B.aluminaKt[i], alRs), mRev = crore(B.metalKt[i], mRs), oth = B.otherRev[i];
  const alE = crore(B.aluminaKt[i], alRs - B.aluminaCashCost[i]), mE = crore(B.metalKt[i], mRs - B.metalCashCost[i]);
  const rev = alRev + mRev + oth, ebitda = alE + mE + oth - B.corporate[i];
  return { fx, alRs, mRs, alRev, mRev, oth, alE, mE, corp: B.corporate[i], rev, ebitda, margin: ebitda / rev * 100 };
}

function base(B) {
  const b = B.base, alRev = crore(b.aluminaKt, b.aluminaRsT), mRev = crore(b.metalKt, b.metalRsT);
  const alE = crore(b.aluminaKt, b.aluminaRsT - b.aluminaCashCost), mE = crore(b.metalKt, b.metalRsT - b.metalCashCost);
  const oth = b.revenue - alRev - mRev, corporate = alE + mE + oth - b.ebitda;
  return { alRev, mRev, oth, alE, mE, corporate, rev: b.revenue, ebitda: b.ebitda };
}

// Engine inputs: revenue growth and EBITDA margin paths implied by the build (base revenue = Screener FY26 sales)
function enginePaths(B, years, baseSales) {
  const L = years.map((_, i) => lineAt(B, i));
  const growth = L.map((l, i) => +(((l.rev / (i ? L[i - 1].rev : baseSales)) - 1) * 100).toFixed(3));
  const margin = L.map(l => +l.margin.toFixed(3));
  return { L, growth, margin };
}

module.exports = { lineAt, base, enginePaths, crore };
