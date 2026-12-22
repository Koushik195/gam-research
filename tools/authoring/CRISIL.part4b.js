// CRISIL report, part 4b: our forecasts (segment build, P&L, other income) and the street (Kotak, the one broker with
// dated numbers; its EPS estimates were not readable, so only its implied forward EPS is compared).
const X = require('./CRISIL.ctx');
const { F, AS, A, b, n0, n2, YRS, rat, ras, epsSep28, epsCagr, SA, H } = X;
const n1 = v => (Math.round(v * 10) / 10).toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const c25 = SA.find(a => a.fy === 'CY25'), g = (a, z) => `${z >= a ? '+' : '−'}${Math.abs((z / a - 1) * 100).toFixed(1)}%`;
const jun28 = (F.eps[1] + F.eps[2]) / 2, kotakJun28 = 4800 / 30;
const tr0 = A.cash[b] + A.investments[b] - A.borrowings[b];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in CY28E, after a +${Math.round(F.epsGrowth[0])}% CY26E built on H1 actuals`,
  blocks: [
    { p: `**CY26E starts from the reported half-year.** H1 CY26 revenue was ₹${n0(H.H1CY26.rev)} cr (Ratings ₹${n1(H.H1CY26.ratRev)} cr, RAS ₹${n1(H.H1CY26.rasRev)} cr). For H2 we take Ratings +${AS.segmentBuild.h2GrowthCy26.rat}% and RAS +${AS.segmentBuild.h2GrowthCy26.ras}% on H2 CY25 (a tougher base than H1: RAS grew ~17% in H2 CY25 against ~3% in H1), giving CY26E revenue of ₹${n0(F.sales[0])} cr (+${n1(F.salesGrowth[0])}%). **CY27-28E:** Ratings +${AS.segmentBuild.ratGrowth[1]}% and +${AS.segmentBuild.ratGrowth[2]}% (surveillance growth slows after weak 2026 issuance), RAS +${AS.segmentBuild.rasGrowth[1]}% a year (no acquisitions, no currency gain). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% (Screener basis; H1 CY26 29.4%), rising a little as Ratings grows faster. Depreciation ₹${F.dep.map(n0).join(' / ')} cr; lease interest ₹${F.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (CY25 ₹${n2(A.eps[b])}); Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at a ${AS.payout[0]}% payout.` },
    { exhibit: { type: 'table', title: 'Segment build and P&L (₹ crore)', head: ['', 'CY25', ...YRS], rows: [
      ['Ratings revenue (incl. S&P work)', n0(c25.ratRev), ...rat.map(n0)],
      ['  growth', g(SA.find(a => a.fy === 'CY24').ratRev, c25.ratRev), ...rat.map((v, i) => g(i ? rat[i - 1] : c25.ratRev, v))],
      ['RAS revenue', n0(c25.rasRev), ...ras.map(n0)],
      ['  growth', g(SA.find(a => a.fy === 'CY24').rasRev, c25.rasRev), ...ras.map((v, i) => g(i ? ras[i - 1] : c25.rasRev, v))],
      ['Revenue (after inter-segment)', n0(A.sales[b]), ...F.sales.map(n0)],
      ['EBITDA', n0(A.ebitda[b]), ...F.ebitda.map(n0)],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, ...F.ebitdaMargin.map(v => `${n1(v)}%`)],
      ['Other income', n0(A.otherIncome[b]), ...F.otherIncome.map(n0)],
      ['Profit before tax', n0(A.pbt[b]), ...F.pbt.map(n0)],
      ['Net profit', n0(A.pat[b]), ...F.pat.map(n0)],
      ['EPS (₹)', n2(A.eps[b]), ...F.eps.map(n2)],
    ], source: 'AR 2025; company decks; GAM estimates. Segment revenue is before ~₹2-3 cr of inter-segment sales' } },
    { exhibit: { type: 'table', title: 'How we build other income (₹ crore)', head: ['', 'CY25 actual', ...YRS], rows: [
      ['Treasury net of leases, start of year', n0(A.cash[b - 1] + A.investments[b - 1] - A.borrowings[b - 1]), n0(tr0), ...F.treasury.slice(0, 2).map(n0)],
      ['Yield assumed', '~7% (fund gains + interest)', ...AS.treasuryYield.map(v => `${v}%`)],
      ['Treasury income (fund gains and interest)', '~80', ...F.otherIncome.map((v, i) => n0(v - AS.otherIncome[i]))],
      ['Other items (FX, equity dividends, asset sales, misc.)', '~27', ...AS.otherIncome.map(n0)],
      ['Other income', n1(c25 && X.C.otherIncomeCy25.total), ...F.otherIncome.map(n0)],
    ], source: 'AR 2025 note 31; GAM estimates. The engine adds free cash after dividends to treasury; we forecast no acquisitions' } },
    { callout: `**Versus the street.** Only Kotak publishes dated numbers on Crisil, and its EPS tables were not readable to us. Its Jul-2026 fair value (₹4,800 at 30x June-2028E) implies June-2028E EPS of ~₹${n0(kotakJun28)}; the same period on our numbers (half CY27E, half CY28E) is ₹${n0(jun28)}, ${Math.abs(Math.round((jun28 / kotakJun28 - 1) * 100))}% ${jun28 < kotakJun28 ? 'lower' : 'higher'}. Kotak assumes domestic ratings ~18% a year and non-ratings 9-10%; we take Ratings (incl. S&P work) at 14-15% and RAS at 10%. So **the estimates are close; the debate is the multiple.**` },
  ],
};
module.exports = { forecasts };
