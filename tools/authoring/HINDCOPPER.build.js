// Hindustan Copper business-line build (shared by HINDCOPPER.val.js and HINDCOPPER.ctx.js).
// Revenue = MIC sold (t) x LME ($/t) x USD/INR x realisation factor (% of LME: payables, TC/RC, by-product credits, quotational-
//           period effects) + other operating revenue (job work, scrap, penalties).
// EBITDA  = MIC revenue x (1 - royalty, cess and DMF %) - MIC sold x cash cost per tonne + other operating revenue.
// The FY26 base calibrates the cash cost so that the build equals Screener's FY26 revenue and EBITDA exactly.
// Units: t, $/t, Rs/t, Rs crore (t x Rs/t / 1e7 = Rs crore).
const crore = (t, rsT) => t * rsT / 1e7;

function lineAt(B, i) {
  const fx = B.usdInr[i], rsT = B.lmeUsd[i] * fx * B.realPctLme[i] / 100;
  const micRev = crore(B.micT[i], rsT), oth = B.otherRev[i], royalty = micRev * B.royaltyPct[i] / 100, cash = crore(B.micT[i], B.cashCostRsT[i]);
  const rev = micRev + oth, ebitda = micRev - royalty - cash + oth;
  return { fx, rsT, micRev, oth, royalty, cash, rev, ebitda, margin: ebitda / rev * 100, ebitdaPerT: ebitda * 1e7 / B.micT[i] };
}

function base(B) {
  const b = B.base, oth = b.revenue - b.micRev, royalty = b.royalty, cash = b.micRev + oth - royalty - b.ebitda;
  return { micRev: b.micRev, oth, royalty, royaltyPct: royalty / b.micRev * 100, cash, cashCostRsT: cash * 1e7 / b.micT, rsT: b.micRev * 1e7 / b.micT, rev: b.revenue, ebitda: b.ebitda };
}

// Engine inputs: revenue growth and EBITDA margin paths implied by the build (base revenue = Screener FY26 sales)
function enginePaths(B, years, baseSales) {
  const L = years.map((_, i) => lineAt(B, i));
  const growth = L.map((l, i) => +(((l.rev / (i ? L[i - 1].rev : baseSales)) - 1) * 100).toFixed(3));
  const margin = L.map(l => +l.margin.toFixed(3));
  return { L, growth, margin };
}

module.exports = { lineAt, base, enginePaths, crore };
