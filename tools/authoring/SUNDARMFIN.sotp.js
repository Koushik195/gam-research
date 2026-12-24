// Sundaram Finance: carry the sum of the parts into the lender engine (SBIN.sotp.js precedent). The engine values lenders
// only on P/E, P/B, justified P/B or residual income (src/forecast-lender.js), so the SOTP value per share (base, bull, bear;
// computed in SUNDARMFIN.ctx.js: core lender on the house P/B multiple × Sep-28E standalone book + subsidiaries at the
// street's values less 20%) is written into assumptions.json as the primary method's multiple of standalone Sep-28E book,
// and the P/E cross-check multiple is synced to its derivation. The next `node src/model.js SUNDARMFIN` then reproduces the
// SOTP target in the report and in Excel (TargetPrice = multiple × Sep-28E book). Book does not depend on the multiple, so
// one pass converges.
// Usage: node tools/authoring/SUNDARMFIN.sotp.js   (also run by SUNDARMFIN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SUNDARMFIN', 'research', 'assumptions.json');

function syncSotp() {
  delete require.cache[require.resolve('./SUNDARMFIN.ctx')];
  const X = require('./SUNDARMFIN.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const prim = as.valuation.blend.methods.find(m => m.role === 'primary'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(X.SOTP[k].implied * 10000) / 10000]));
  const wantPe = { base: X.peDerived, bull: Math.round(X.fmPe.median * 2) / 2, bear: Math.round(X.peDerived * 0.85 * 2) / 2 };
  const whyPb = `Sum of the parts expressed as a multiple of standalone Sep-28E book (the engine has no SOTP for lenders; set by tools/authoring/SUNDARMFIN.sotp.js). Parts: standalone lender at ${X.coreMult}x Sep-28E book (own core forward P/B median since Apr-2021, ${X.n2(X.CORE21.med)}x, × the lender set's P/B move, ${X.pc1(X.sectorPbDr)}) + subsidiaries ₹${X.subsGross} a share (Prabhudas Lilladher's SOTP, 4-Aug-2026: Sundaram Home Finance ₹311, Sundaram AMC ₹697, Royal Sundaram ₹137, others ₹7) less a 20% holding discount = ₹${Math.round(X.subsNet)}. Bull/bear: core at the 75th/25th percentile (${X.coreBull}x / ${X.coreBear}x) on the scenario book; subsidiaries unchanged.`;
  const whyPe = `Cross-check only. ${wantPe.base}x = median forward P/E since Apr-2021 (${X.n1(X.fmPe.median)}x, no trough years) × the lender set's P/E move (${X.pc1(X.sectorPeDr)}, same ten names). The whole share price is set against standalone EPS (subsidiaries' earnings are only in it as dividends). Bull = the unadjusted median; bear 15% lower.`;
  const changed = ['base', 'bull', 'bear'].filter(k => prim.multiple[k] !== want[k] || pe.multiple[k] !== wantPe[k]);
  if (changed.length || prim.why !== whyPb || pe.why !== whyPe) {
    prim.multiple = want; pe.multiple = wantPe; prim.why = whyPb; pe.why = whyPe;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`SUNDARMFIN.sotp: multiples updated: P/B-equivalent ${JSON.stringify(want)}, P/E ${JSON.stringify(wantPe)}. Re-run node src/model.js SUNDARMFIN, then this script again.`);
    return { changed: true, want };
  }
  console.log(`SUNDARMFIN.sotp: unchanged ${JSON.stringify(want)}; SOTP ₹${X.SOTP.base.perShare.toFixed(1)} / bull ₹${X.SOTP.bull.perShare.toFixed(1)} / bear ₹${X.SOTP.bear.perShare.toFixed(1)}`);
  return { changed: false, want };
}

module.exports = { syncSotp };
if (require.main === module) syncSotp();
