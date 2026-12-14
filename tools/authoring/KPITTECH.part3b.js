// KPITTECH report, part 3b: our forecasts (USD build by vertical, P&L summary, other-income build, GAM vs the street).
const X = require('./KPITTECH.ctx');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, FY25, treIncFy26, treIncFy25, gross25, gross26, yld26, EPS26ADJ, grossCash0, debt0, OT, netCash0, shortDate, stEps } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n1(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n1(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', s.eps.FY28E ? n1(s.eps.FY28E) : '–', s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.sales ? n0(s.sales.FY27E) : '–', s.ebitdaPct ? `EBITDA ${s.ebitdaPct.FY27E}% / ${s.ebitdaPct.FY28E}% (company basis)` : '–'];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: USD ${n1(usdGrowth[0])}% in FY27E, then +8-9%; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (after FX and Qorix); EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, below the street`,
  blocks: [
    { p: `We build revenue in US dollars for passenger cars, commercial vehicles and others, and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}). **FY27E** is a year of decline in dollars: passenger cars ${sg(UB.growthPct.pv[0])} (the European SDV programme ends and the Japanese one was cancelled; both are fully out of the base by Q2), commercial vehicles ${sg(UB.growthPct.cv[0])} (Caresoft for a full year, new truck and off-highway OEMs; Q1 fell 12% QoQ only because Q4 had a one-time licence deal), others ${sg(UB.growthPct.other[0])}. That puts FY27E at US$${n0(usd[0].tot)} m (${n1(usdGrowth[0])}%), with Q2 at ~US$174 m and Q4 at ~US$181 m, in line with management's "Q2 similar to Q1, growth back by Q4". **FY28E-29E** +${n1(usdGrowth[1])}% and +${n1(usdGrowth[2])}%: new OEM accounts (Korea, Europe, US, Japan) and products ramp, held back by 30-40% cost-cut demands in Europe. All rupee growth in FY27E (+{{F.salesGrowth.0|pct}}) is currency: the rupee is ${n1(fxGrowth[0])}% weaker.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n1(baseUsd)}**`, ...usd.map((u, i) => `**${n1(u.tot)} (${sg(n1(usdGrowth[i]))})**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 US$724.8 m (quarters US$178 / 181 / 181 / 185 m) split by the reported quarterly vertical mix (MOSL, Choice; company investor updates); GAM Research. Checked against model revenue in the authoring code (gap under 0.2%).' } },
    { p: `**Margins.** We model on Screener's basis, which deducts the FX loss and KPIT's share of the Qorix JV loss inside operating profit (FY26: company EBITDA ${FY26.ebitdaCoPct}% → ${n1(A.ebitdaMargin[b])}%). FY27E ${AS.ebitdaMargin[0]}% ≈ ~18% on the company's basis: Q1 was ${Q1.ebitdaCoPct}%; the delayed, staged wage hike helps Q2, revenue recovery lifts H2, but Qorix losses run "a quarter or two" more and European subcontracting costs stay. FY28E ${AS.ebitdaMargin[1]}% and FY29E ${AS.ebitdaMargin[2]}% (~19.4% and ~20.2% company basis) stay below FY24-26 (20-21%) and well below management's 22-24% for FY29. Depreciation stays ~₹330-350 cr (acquired intangibles), so EBIT margin is ${ebitM.map(n1).join('% / ')}%. Finance costs fall from ₹${F.interest[0]} cr to ₹${F.interest[2]} cr as the Caresoft deferred payment and the EUR loan (due Nov-2026) are settled.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (after FX and Qorix losses)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (FY26 after the Labour Codes charge)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Net cash (forecasts: after leases, acquisition debt and payables)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 profit and EPS are reported (EPS Rs${n1(EPS26ADJ)} before the Labour Codes charge and the acquisition gains). Dividend per share in actual years is Screener's payout × EPS (declared: ₹8.50 for FY25, ₹7.50 for FY26). Cash in actual years is Screener cash and investments; forecasts are net treasury after Rs${n0(-OT)} cr of acquisition payables and the Qorix stake, and after borrowings incl. leases (opening Rs${n0(netCash0)} cr).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net treasury (cash + investments − borrowings incl. leases − acquisition payables − Qorix stake)`, '–', ...OI_BUILD.map(o => `${n0(o.tre)} (on ₹${n0(o.open)} cr)`)],
      ['Interest and fund gains on the existing gross cash (mostly operating accounts abroad)', `${n1(treIncFy26)} (${n1(yld26)}% on ~₹${n0((gross25 + gross26) / 2)} cr)`, ...OI_PARTS.cashInterest.map(n0)],
      ['Miscellaneous (sublease, grants, other)', '18.0', ...OI_PARTS.misc.map(n0)],
      ['One-offs: N-Dream remeasurement, earn-out fair-value gain, asset sales', n1(FY26.ndreamGainCr + FY26.earnoutGainCr + 1.34), '0', '0', '0'],
      { hl: true, cells: ['**Total other income**', `**${n1(FY26.otherIncomeCr)}** (Screener: ₹${n0(A.otherIncome[b])} cr after the Labour Codes charge)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (leases, acquisition loans, deferred consideration)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n0(FY26.otherIncomeCr - A.interest[b])}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 note 36 (FY26 Rs${n1(FY26.otherIncomeCr)} cr: interest Rs14.5 cr, fund gains Rs5.3 cr, N-Dream remeasurement Rs30.1 cr, earn-out gain Rs16.5 cr, asset sales Rs1.3 cr, miscellaneous Rs18.0 cr; FY25 Rs167.3 cr incl. Rs${n1(FY25.qorixGainCr)} cr Qorix gain and Rs45 cr insurance claim; interest and fund gains Rs${n1(treIncFy25)} cr) and note 40 (finance costs). Q1FY27 other income Rs${n1(Q1.otherIncomeCr)} cr. FX is a loss inside EBITDA, so no FX gain is modelled.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Revenue FY27E (₹ cr)', 'Margins FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, '**{{F.sales.0|num}}**', `**EBITDA ${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}% (Screener basis; ~18.0% / 19.4% company basis)**`],
      ...X.withEps.map(brokerRow),
      ['Median', n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–', '–'],
    ], source: 'MOSL (29-Jul-2026) and Choice (12-Aug-2026) notes; ICICI Securities via DSIJ (EPS derived from PAT); JM Financial EPS derived from its Rs620 target at 20x; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% ${gap('FY27E') < 0 ? 'below' : 'above'} the street median and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% ${gap('FY28E') < 0 ? 'below' : 'above'}. Revenue is in line (₹{{F.sales.0|num}} cr vs ₹6,675-6,890 cr); the gap is margin and other income: we keep the FX and Qorix losses for longer, assume no treasury income until the acquisition payables are settled, and do not assume the 22-24% EBITDA aim. ICICI Securities (FY27E PAT ₹569 cr) is closest to us.` },
  ],
};
module.exports = { forecasts };
