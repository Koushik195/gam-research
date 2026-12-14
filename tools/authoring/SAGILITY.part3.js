// SAGILITY report, part 3: latest quarter and guidance (with an adjusted-EBITDA bridge to FY28E) and earnings quality (reported vs
// adjusted EPS, FX and hedges, exceptionals, promoter-funded SARs, cash conversion). As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { C, Q1, Y26, A, F, b, n0, n1, n2, BUILD, UB, MX, YRS, adjEps } = X;
const Q4 = Q1.q4Fy26, Q0 = Q1.q1Fy26, cr = m => m / 10;
// Adjusted-EBITDA bridge FY26 -> FY28E: US$ growth at the FY26 rupee and margin, rupee, margin change, earn-outs/SBP/ESOS
const fx26 = Y26.revenueM / Y26.usdRevenueM, m26 = Y26.adjEbitdaM / Y26.revenueM, r = BUILD[1];
const usdPart = (r.usd * fx26 / 10) * m26 - cr(Y26.adjEbitdaM), fxPart = r.sales * m26 - r.usd * fx26 / 10 * m26, mPart = r.adj - r.sales * m26, below = -(r.earnouts + r.sar + r.esos);
const BR = [cr(Y26.adjEbitdaM), usdPart, fxPart, mPart, below, r.ebitda].map(Math.round);

const guidance = {
  id: 'quarter', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and guidance', title: `Q1FY27: +${n1(Q1.ccYoYPct)}% in constant currency, a 24% adjusted margin, and the first hit from hedges and minimum wages`,
  blocks: [
    { p: `**The quarter (Apr-Jun 2026).** Revenue US$${Q1.usdRevenueM} m, +${n1(Q1.ccYoYPct)}% YoY in constant currency (+${n1(Q1.organicCcYoYPct)}% organic, CareSeed from 11-Jun) and +${n1(Q1.ssQoQPct)}% QoQ in steady state; ₹${n0(cr(Q1.revenueM))} cr, +${n1(Q1.inrYoYPct)}% YoY (the rupee added ~12 pts). Adjusted EBITDA ₹${n0(cr(Q1.adjEbitdaM))} cr (${n1(Q1.adjEbitdaPct)}%), flat on margin YoY despite ~40 days of the Karnataka minimum-wage increase (₹${cr(Q1.minWageCostM)} cr). Below that line the quarter was noisier: a ₹${n1(-cr(Q1.fxM))} cr FX loss on hedges booked at lower rupee rates, ₹${n1(cr(Q1.exceptionalM))} cr of one-time gratuity and leave costs from the wage change, and D&A of ₹${n0(cr(Q1.daM))} cr. Reported PAT ₹${n0(cr(Q1.patM))} cr (EPS ₹${Q1.eps}); company-adjusted PAT ₹${n0(cr(Q1.adjPatM))} cr (₹${Q1.adjEps}). New annual contract value won: US$${Q1.acvWinsUsdM} m. DSO fell to ${Q1.dsoDays} days and net debt to ₹${n0(cr(Q1.netDebtM))} cr.` },
    { exhibit: { type: 'table', title: 'Quarterly snapshot (company figures, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (US$ m)', n1(Q0.usdRevenueM), `${n1(Q4.usdSteadyM)} + 24.8 seasonal`, n1(Q1.usdRevenueM), `+${n1((Q1.usdRevenueM / Q0.usdRevenueM - 1) * 100)}%`],
      ['Revenue', n0(cr(Q0.revenueM)), n0(cr(Q4.revenueM)), n0(cr(Q1.revenueM)), `+${n1(Q1.inrYoYPct)}%`],
      ['Adjusted EBITDA', n0(cr(Q0.adjEbitdaM)), n0(cr(Q4.adjEbitdaM)), n0(cr(Q1.adjEbitdaM)), `+${n1((Q1.adjEbitdaM / Q0.adjEbitdaM - 1) * 100)}%`],
      ['Adjusted EBITDA margin', `${n1(Q0.adjEbitdaM / Q0.revenueM * 100)}%`, `${n1(Q4.adjEbitdaPct)}%`, `${n1(Q1.adjEbitdaPct)}%`, '–'],
      ['FX gain / (loss)', '4.9', '16.6', n1(cr(Q1.fxM)), '–'],
      ['Reported PAT', n0(cr(Q0.patM)), n0(cr(Q4.patM)), n0(cr(Q1.patM)), `+${n1((Q1.patM / Q0.patM - 1) * 100)}%`],
      ['Employees', n0(C.profile.employees.jun25), n0(C.profile.employees.mar26), n0(C.profile.employees.jun26), `+${n1((C.profile.employees.jun26 / C.profile.employees.jun25 - 1) * 100)}%`],
      ['Voluntary attrition (annualised)', `${C.profile.employees.voluntaryAttritionJun25Pct}%`, `${C.profile.employees.voluntaryAttritionMar26Pct}%`, `${C.profile.employees.voluntaryAttritionJun26Pct}%`, '–'],
    ], source: 'Sagility Q1FY27 presentation (21-Jul-2026). Adjusted EBITDA is before earn-outs, share-based pay, other income and FX.' } },
    { exhibit: { type: 'table', title: 'What management has said (to 30-Sep-2026)', head: ['Date', 'Statement', 'Our read'], wide: [1, 2], rows: [
      ['21-Jul-2026 (Q1 call)', 'FY27: low double-digit organic constant-currency growth', `We have +${n1(BUILD[0].usdGrowth)}% in US$ incl. CareSeed (~+12% organic)`],
      ['21-Jul-2026', 'Adjusted EBITDA margin 24-25% despite ~120 bp from minimum wages; "better than the lower end"; narrower guidance after Q2', `We have ${n1(BUILD[0].adjPct)}% for FY27E`],
      ['21-Jul-2026', 'Hedges taken at lower rupee rates "won\'t play out on the adjusted EBITDA, it\'ll play out in the actual EBITDA and EPS"', `FX loss of ₹${n0(-X.ASJ.otherIncomeBuild.fxCr[0])} cr in FY27E other income (Q1 run-rate)`],
      ['21-Jul-2026', 'Seasonal revenue to stay at ~6% of the year (as FY26); exact volumes known by Sep-Oct', 'US$52 m in Q3-Q4 FY27E'],
      ['21-Jul-2026', 'AI, automation and offshoring deflation 100-150 bp a year, could reach 200 bp or more', 'Inside our 11% / 10% US$ growth for FY28-29E'],
      ['21-Jul-2026 (deck)', 'Promoter bonds fully repaid in FY27; earn-outs ₹6 / 10 / 2 cr and SAR cost ₹17 / 7 / 4 cr in FY27-29', 'Used as given'],
      ['21-Jul-2026', 'New ESOP pool ~3% of equity "over a period of time"; no grants yet', `Our estimate: ₹${UB.esosM.map(v => v / 10).join(' / ')} cr a year of cost`],
    ], source: 'Q1FY27 call transcript (filed 28-Jul-2026) and presentation' } },
    { pair: [
      { type: 'waterfall', title: `Adjusted EBITDA FY26 ₹${n0(BR[0])} cr → our engine EBITDA FY28E ₹${n0(BR[5])} cr`, unit: '₹ crore', x: ['FY26 adjusted', 'US$ growth', 'Weaker rupee', 'Margin 25.3% → 24.2%', 'Earn-outs, SARs, ESOS', 'FY28E EBITDA'], series: [{ name: '₹ cr', values: BR, fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Company (FY26 adjusted EBITDA ₹1,820 cr, 25.3%); GAM estimates' },
      { type: 'column', title: `Quarterly net profit: ₹${n0(X.Q.pat[0])} cr to ₹${n0(X.Q.pat.at(-1))} cr`, unit: 'Net profit (₹ crore)', x: X.Q.labels, series: [{ name: 'Net profit', values: X.Q.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated; Q1FY27 after the ₹28 cr FX loss and ₹15 cr exceptional item)' },
    ] },
  ],
};

const adjRows = YRS.map((y, i) => MX.ADJP[2027 + i]);
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Reported EPS understates cash profit by ~20%, but we value it the way the street does',
  blocks: [
    { p: `**Two profit numbers.** Sagility publishes "adjusted PAT" that adds back four items: amortisation of intangibles from the carve-out and acquisitions (net of tax), earn-outs on acquisitions, share-based pay, and exceptional items. In FY26 that took PAT from ₹${n0(cr(Y26.patM))} cr to ₹${n0(cr(Y26.adjPatM))} cr (EPS ₹1.98 → ₹${Y26.adjEps}). The add-backs are real non-cash or one-off items, and amortisation will stay at ~₹200 cr a year until FY32 (the carve-out's customer relationships run to FY38). But every broker that states a basis values Sagility on reported EPS (Emkay strips only exceptional items), as we did for IKS Health; we do the same and show the adjusted basis as a sensitivity (it gives a lower multiple on higher EPS: ₹${MX.SENS[1].tp} vs ₹${MX.SENS[0].tp}, the same rating).` },
    { exhibit: { type: 'table', title: 'Reported vs adjusted earnings (₹ crore)', head: ['', 'FY26 (company)', ...YRS], rows: [
      ['Reported net profit', n0(cr(Y26.patM)), ...adjRows.map(a => n0(a.pat))],
      ['Memo: amortisation of acquired intangibles (pre-tax)', '185', ...adjRows.map(a => n0(a.amort))],
      ['+ Add-backs: amortisation after tax, earn-outs, SARs/ESOS, exceptionals after tax', n0(cr(Y26.adjPatM - Y26.patM)), ...adjRows.map(a => n0(a.add))],
      { hl: true, cells: ['**Adjusted net profit**', `**${n0(cr(Y26.adjPatM))}**`, ...adjRows.map(a => `**${n0(a.adjPat)}**`)] },
      ['Reported EPS (₹)', '1.98', ...F.eps.map(n2)],
      ['Adjusted EPS (₹)', n2(Y26.adjEps), ...adjEps.map(n2)],
    ], source: 'Company (FY26); GAM estimates. Amortisation from the company\'s go-forward table (carve-out ₹156.5 cr a year; acquisitions ₹47 / 47 / 39 cr).' } },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'What we found', 'Our treatment'], wide: [1, 2], rows: [
      ['Currency and hedges', `FY26 other income included a ₹${n1(cr(Y26.fxGainM))} cr FX gain (~${n0(Y26.fxGainM / Y26.pbtM * 100)}% of PBT). Hedges taken at ₹90-93/US$ were ₹${n0(cr(C.balanceMar26.derivativeLiabM))} cr out of the money at Mar-26 (₹${n0(cr(C.balanceMar26.derivativeLiab12mM))} cr within a year); Q1FY27 FX loss ₹${n1(-cr(Q1.fxM))} cr`, `FX loss ₹113 cr in FY27E, ₹26 cr in FY28E, nil after; we translate revenue at spot`],
      ['Exceptional items', `FY26 ₹${n1(cr(Y26.exceptionalM))} cr (labour-code gratuity); Q1FY27 ₹${n1(cr(Q1.exceptionalM))} cr (minimum-wage past-service cost). Both stem from recurring wage policy, but the past-service catch-up is one-off`, 'Left in reported EPS (small: ~1-4% of annual PAT); EPS before them is a sensitivity row'],
      ['Promoter-funded SARs', 'Stock appreciation rights for senior staff are an arrangement with Sagility B.V., but the company books the cost (₹113 cr in FY25, the IPO year, when the awards were modified; ₹12 cr in FY26); Emkay notes they have no cash cost to the company', 'Kept as a cost (company table); the new ESOS adds our ₹10-55 cr a year'],
      ['Earn-outs', '₹48 cr expensed in FY26 (DCI, BirchAI, BroadPath); ₹114 cr payable at Mar-26', 'Kept as a cost; the payable is a cash item we do not model separately'],
      ['Goodwill and intangibles', `₹${n0(cr(C.balanceMar26.goodwillM))} cr + ₹${n0(cr(C.balanceMar26.intangiblesM))} cr at Mar-26 (~90% of equity), tested yearly by cash-generating unit; no impairment so far`, 'A large client loss could force a write-down (non-cash)'],
      ['Cash conversion', `Operating cash ${n0(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA and free cash ${n0(A.fcf[b] / A.pat[b] * 100)}% of net profit in FY26 (Screener); DSO 87 days (FY26) then ${Q1.dsoDays}`, 'Good: amortisation makes cash profit higher than reported profit'],
      ['Tax', 'FY26 effective rate 25.4%; FY25 29.1% (₹44 cr tax on non-deductible expenses, which we read as mostly share-based pay)', '25% / 25.5% / 25.5%'],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM' } },
    { callout: '**Our view:** GREEN-AMBER. The accounts are clean, audited by B S R & Co. (KPMG network) and the company explains its adjustments line by line. The amber points are the size of the add-backs (adjusted PAT ~20% above reported), hedge losses that will depress reported FY27 profit even as adjusted margins hold, and SARs paid by the selling promoter, which align management with the owner\'s exit price as much as with long-term value.' },
  ],
};

module.exports = { guidance, quality };
