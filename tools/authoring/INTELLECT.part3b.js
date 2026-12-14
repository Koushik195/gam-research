// INTELLECT report, part 3b: our forecasts (revenue by stream, P&L summary, other-income build, GAM vs the street).
const X = require('./INTELLECT.ctx');
const { F, A, AS, n0, n1, b, eps, build, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, FY25, treIncFy26, yld26, oiCoFy26, EPS26ADJ, OT, netCash0, shortDate, stEps, CAP } = X;
const yld = AS.treasuryYield[0], oi = FY26.oi;
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', s.eps.FY28E ? n1(s.eps.FY28E) : '–', s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.sales ? n0(s.sales.FY27E) : '–', s.ebitdaPct ? `EBITDA ${s.ebitdaPct.FY27E}% / ${s.ebitdaPct.FY28E}%` : '–'];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +${n1(F.salesGrowth[0])}% / +${n1(F.salesGrowth[1])}% / +${n1(F.salesGrowth[2])}%, EBITDA margin ${AS.ebitdaMargin.join('% / ')}%; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, below the street`,
  blocks: [
    { p: `**Revenue** is built by stream (see Revenue mix): licence +12% a year, platform +5% in FY27E (it runs at ~₹140 cr a quarter after Q4FY26's one-off true-ups) and +15% after, AMC +11-12%, implementation +${X.RB.growthPct.implementation[0]}% in FY27E (Q1 +24%) and +12-13% after. That gives +${n1(F.salesGrowth[0])}% in FY27E, the bottom of management's 15-20%, and +${n1(F.salesGrowth[1])}% / +${n1(F.salesGrowth[2])}% after: we assume no repeat of FY26's Central 1 boost and no further help from the rupee. **Margins** (Screener basis, before other income): ${AS.ebitdaMargin[0]}% in FY27E (Q1 was 19.8% before the wage rise and with ₹7 cr more ESOP cost; Q3FY26's investment dip does not repeat in full), ${AS.ebitdaMargin[1]}% and ${AS.ebitdaMargin[2]}% as platform and AMC outgrow people costs. That is inside FY23-FY26's 19-22% range and below management's 20-25% band midpoint. **Depreciation** rises to ₹${n0(F.dep[0])} / ${n0(F.dep[1])} / ${n0(F.dep[2])} cr as capitalised development goes live (capex ₹${AS.capex.join(' / ')} cr, mostly development), so EBIT margin is ${ebitM.map(n1).join('% / ')}%. **Tax** 25%. EPS grows ${n1(X.epsCagrFwd)}% a year from FY26's ₹${n1(EPS26ADJ)} (before the exceptional) to ₹${n1(eps[2])} in FY29E: faster than the last four years (zero), because we assume the investment phase stops widening and the margin recovers by 2 points.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (Screener basis, before other income)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Depreciation and amortisation', ref: 'fin.dep' },
      { name: 'Other income (FY26 after the Labour Codes charge)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow (after capitalised development)', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net treasury after leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY25-FY26 profit attributable to shareholders (INTELLECT.patch.js); FY26 EPS reported (Rs${n1(EPS26ADJ)} before the Labour Codes charge). Dividend per share in actual years is Screener's payout × EPS (declared: Rs7 for FY25 and FY26). Cash in actual years is Screener cash and investments; forecasts are net treasury incl. Rs188 cr of long-term deposits, excl. the Rs57 cr associate stake, after Rs159 cr of leases (opening Rs${n0(netCash0)} cr).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net treasury (cash, deposits, investments less leases)`, `${n1(treIncFy26)} (${n1(yld26)}% on ~₹${n0((FY25.cashCo + FY26.cashCo) / 2)} cr gross)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ₹${n0(o.open)} cr)`)],
      [`Yield add-back on ₹${n0(FY26.leaseLiab)} cr of leases (treasury earns on gross cash)`, '–', ...OI_PARTS.leaseAddBack.map(n0)],
      ['Interest on long-dated receivables and other assets at amortised cost', n1(oi.amortisedCostInterest), ...OI_PARTS.receivableInterest.map(n0)],
      ['Foreign-exchange gain', n1(oi.fx), ...OI_PARTS.fx.map(n0)],
      ['Miscellaneous incl. property rent', n1(oi.misc + oi.ppeGain), ...OI_PARTS.misc.map(n0)],
      { hl: true, cells: ['**Total other income**', `**${n1(oiCoFy26)}** (Screener: ₹${n0(A.otherIncome[b])} cr after the ₹30.8 cr Labour Codes charge and associates)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (lease interest)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n0(oiCoFy26 - A.interest[b])}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 other-income note (FY26 Rs${n1(oiCoFy26)} cr: bonds Rs${n1(oi.bondInterest)} cr, deposits Rs${n1(oi.depositInterest)} cr, amortised-cost interest Rs${n1(oi.amortisedCostInterest)} cr, investment gains Rs${n1(oi.saleGain + oi.fvGain)} cr, FX Rs${n1(oi.fx)} cr, misc Rs${n1(oi.misc)} cr; the function-wise P&L in the results presentation shows Rs${n1(FY26.otherIncomeCo)} cr; FY25 FX Rs${n1(FY25.oi.fx)} cr). Q1FY27 other income Rs${n1(Q1.otherIncome)} cr implies ~Rs5 cr of FX; no currency move is assumed after that. Share of associates' profit not forecast.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Revenue FY27E (₹ cr)', 'EBITDA margin FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, '**{{F.sales.0|num}}**', `**EBITDA ${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%**`],
      ...X.withEps.map(brokerRow),
      ['Median', n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–', '–'],
    ], source: 'Choice Institutional Equities (1-Aug-2026) and Mirae Asset Sharekhan (4-Aug-2026) Q1FY27 notes; GAM Research. Both brokers\' EBITDA is on revenue (before other income), like ours.' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% ${gap('FY27E') < 0 ? 'below' : 'above'} the street median and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% ${gap('FY28E') < 0 ? 'below' : 'above'}. Revenue is close (₹{{F.sales.0|num}} cr vs ₹3,550-3,575 cr); the gap is margin and other income. Choice has the margin at 23.7% in FY28E and other income of ₹161 cr (it carries FX gains); we have ${AS.ebitdaMargin[1]}% and ₹{{F.otherIncome.1|num}} cr. Sharekhan (FY28E EPS ₹35.8) is close to us. Our numbers need the margin to stop falling; Choice's need it to rise 4.5 points in two years, something Intellect last did in the FY21 recovery.` },
  ],
};
module.exports = { forecasts };
