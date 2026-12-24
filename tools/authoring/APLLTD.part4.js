// Alembic Pharmaceuticals report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts.
const X = require('./APLLTD.ctx');
const { C, D, F, A, AS, n0, n1, pc, Q1, FY26, YRS, BL, build, LINES, LBL, epsU, epsRep, epsAdj, EXC_AT, OI_CORE, fxAvg, mosl, bob, CONS, ix, SHARES } = X;
const gp = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +26%, EBITDA +18%, profit +12%; FY27 growth guidance raised to "closer to mid-teens"',
  blocks: [
    { p: `Alembic reported Q1FY27 on 4-Aug-2026. Revenue rose 26% to ₹${n0(Q1.revenue)} cr: US +49%, API +33%, ex-US +17%, India +7%. Gross margin fell to ${Q1.grossMarginPct}% (−5pp) on mix and costs, but operating leverage held the EBITDA margin at ${Q1.ebitdaMarginPct}% (−1pp), so EBITDA rose 18% to ₹${Q1.ebitda} cr. Depreciation rose 32% (Pivya amortisation), interest 17% (more debt) and tax to ${Q1.etrPct}% (new regime), so profit grew only 12% to ₹${Q1.pat} cr (EPS ₹${Q1.eps}). It beat MOSL by 12% on revenue and 13% on profit. Management raised FY27 guidance for the US (mid-to-high teens) and for the group (closer to mid-teens).` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹2,150 cr in Q1FY27, +26%', unit: 'Revenue (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EPS: ₹8.8 in Q1FY27', unit: 'EPS (₹), reported', x: 'Q.labels', series: [{ name: 'EPS', ref: 'Q.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Q1FY27 in one table (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'YoY', 'Comment'], wide: [4], rows: [
      ['India branded', Q1.indiaPrev, Q1.india, gp(Q1.indiaPrev, Q1.india), 'Animal health +24%, acute −2%'],
      ['US', Q1.usPrev, Q1.us, gp(Q1.usPrev, Q1.us), 'Bosutinib (one month), 7 launches, ~10pp rupee'],
      ['Ex-US', Q1.exUsPrev, Q1.exUs, gp(Q1.exUsPrev, Q1.exUs), 'Partner demand'],
      ['API', Q1.apiPrev, Q1.api, gp(Q1.apiPrev, Q1.api), 'Order book, volume-led'],
      { hl: true, cells: ['**Revenue**', n0(Q1.revenuePrev), n0(Q1.revenue), gp(Q1.revenuePrev, Q1.revenue), ''] },
      ['EBITDA (margin)', `${Q1.ebitdaPrev} (${Q1.ebitdaMarginPrevPct}%)`, `${Q1.ebitda} (${Q1.ebitdaMarginPct}%)`, gp(Q1.ebitdaPrev, Q1.ebitda), 'Gross margin −5pp; R&D 8.7% of sales'],
      ['Depreciation / interest', `${Q1.depPrev} / ${Q1.interestPrev}`, `${Q1.dep} / ${Q1.interest}`, `${gp(Q1.depPrev, Q1.dep)} / ${gp(Q1.interestPrev, Q1.interest)}`, 'Pivya amortisation; debt ~₹1,600 cr'],
      { hl: true, cells: ['**Net profit (to owners)**', n0(Q1.patPrev), n0(Q1.pat), gp(Q1.patPrev, Q1.pat), `EPS ₹${Q1.eps}; tax ${Q1.etrPct}% vs ${Q1.etrPrevPct}%`] },
    ], source: 'Q1FY27 presentation p.4, 12; BOBCAPS fig 1-2 (4-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided (by 30-Sep-2026)', head: ['Item', 'Guidance', 'Source'], wide: [1], rows: C.guidance, source: 'Q4FY26 call (15-May-2026) and Q1FY27 call (4-Aug-2026)' } },
    { callout: '**Our read:** a genuinely strong quarter, but the quality of the beat matters: a one-off exclusivity, the rupee and API order timing explain much of it, while India human health and the gross margin went backwards. The FY27 guidance raise is credible; FY28 is where the street and we differ.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but recurring "one-offs", a ₹101 cr tax credit, FX gains in other income and ~460 inventory days',
  blocks: [
    { p: `KKC & Associates gave an unmodified opinion on FY26. Four things matter for the quality of profit. (1) **Exceptional items recur:** FY20 (−₹42 cr), FY25 (+₹13 cr insurance), FY26 (−₹67 cr: labour codes ₹48.6 cr, Sikkim write-down ₹18.4 cr); FY23's Aleor write-off sat inside operating costs. (2) **Tax:** FY26's 3% rate came from a ₹${FY26.oneOffTaxCredit} cr one-time credit on moving to the new regime; FY24 was also ~3%. The normal rate from FY27 is 22-24%. (3) **Other income is mostly FX:** ₹${n1(FY26.otherIncome.fx)} cr of FY26's ₹${n1(FY26.otherIncome.total)} cr was exchange gains; we forecast only the ₹${n1(OI_CORE)} cr of other items. (4) **Capitalised intangibles:** ₹${n0(FY26.intangibles)} cr for Utility Therapeutics (Pivya) amortised over 7-8 years, plus ₹${n1(FY26.intangiblesUnderDev)} cr under development; R&D itself is expensed. Cash conversion is uneven: operating cash flow was ₹${n0(A.cfo[ix('FY25')])} cr in FY25 (receivables and inventory) and ₹${n0(A.cfo[ix('FY26')])} cr in FY26.` },
    { exhibit: { type: 'table', title: 'Reported EPS and EPS before one-offs (₹)', head: ['Year', 'Exceptional items after tax (₹ cr)', 'One-time tax items (₹ cr)', 'EPS reported', 'EPS before one-offs', 'What it is'], wide: [5], rows: [2022, 2023, 2024, 2025, 2026].map(y => [`FY${String(y).slice(2)}`, n0(EXC_AT[y]), y === 2026 ? `+${FY26.oneOffTaxCredit}` : 'n.d.', n1(epsRep[y]), n1(epsAdj[y]), { 2023: 'Aleor write-off inside operating costs (company: profit ₹497 cr without it)', 2025: 'Sikkim insurance claim', 2026: 'Labour codes, Sikkim write-down; MAT/regime tax credit' }[y] || 'Small items']), source: 'Screener.in schedules; AR FY26 note 27; Q4FY26 call; Q1FY27 presentation p.13' } },
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Result', 'Flag'], wide: [1], rows: [
      ['Audit opinion (KKC & Associates)', 'Unmodified, FY26', 'GREEN'],
      ['Cash conversion (CFO / profit)', `FY25 ${Math.round(A.cfo[ix('FY25')] / A.pat[ix('FY25')] * 100)}%, FY26 ${Math.round(A.cfo[ix('FY26')] / A.pat[ix('FY26')] * 100)}%; FY20-26 ${Math.round(['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, f) => s + A.cfo[ix(f)], 0) / ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, f) => s + A.pat[ix(f)], 0) * 100)}%`, 'AMBER'],
      ['Exceptional items', 'Four of the last seven years; some inside operating costs', 'AMBER'],
      ['Tax', 'One-time ₹101 cr credit in FY26; normal rate rises from FY27', 'AMBER'],
      ['Other income', `FX ${Math.round(FY26.otherIncome.fx / FY26.otherIncome.total * 100)}% of FY26 other income; FY25-26 average FX gain ₹${n1(fxAvg)} cr`, 'AMBER'],
      ['Capitalised intangibles', `₹${n0(FY26.intangibles)} cr (Pivya) amortised; R&D expensed`, 'GREEN'],
      ['Working capital', 'Inventory ~460 days (Screener measure); receivables up with US sales', 'AMBER'],
      ['Related parties', 'Small trade with group companies', 'GREEN'],
    ], source: 'AR FY26; Screener.in; GAM' } },
    { callout: '**Overall: AMBER.** Nothing suggests aggressive accounting, but reported EPS has been a noisy guide to underlying earnings for five years (write-offs, credits, FX). We value on reported EPS as the house rule requires and show the before-one-offs median as a sensitivity (it gives the same multiple).' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Amin family and group entities owned ${D.ownership.jun2026.promoter}% at Jun-2026 (69.6% in Mar-2024), so the free float is ~30%. Domestic institutions held ${D.ownership.jun2026.dii}%, foreign institutions ${D.ownership.jun2026.fii}% and the public ${D.ownership.jun2026.public}% (${n0(D.ownership.jun2026.shareholders)} shareholders). ${D.ownership.trend} We have not checked a dated pledge disclosure (gap).` },
  ...base.blocks,
  { callout: '**Our read:** a stable, controlling family with a slowly rising stake; no overhang from promoter selling. The flip side is a thin free float and little foreign ownership, which limits index demand and liquidity.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a long-tenured family team with a weak capital-allocation record and high pay; AMBER',
  blocks: [
    { exhibit: { type: 'table', title: 'Who runs Alembic', head: ['Name', 'Role', 'Note'], wide: [1, 2], rows: C.management, source: 'AR FY26; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: [
      ['Control and ownership', C.governance.promoter, 'GREEN'],
      ['Pay', C.governance.pay, 'AMBER'],
      ['Capital allocation', 'Plant build-out earning ~cost of capital; FY23 write-off; now in-licensing US brands', 'AMBER'],
      ['Guidance record', '"~20% margin" aim repeated while margins stayed 12-17%', 'AMBER'],
      ['Related parties', C.governance.relatedParty, 'GREEN'],
      ['Auditor and disclosure', `${C.governance.auditor}; revenue by business every quarter; no product-level US data`, 'GREEN'],
      ['Pledges', C.governance.pledge, 'AMBER'],
    ], source: C.governance.src } },
    { callout: '**Verdict: AMBER.** Nothing in our sources suggests minority shareholders have been treated unfairly; disclosure is regular. The concerns are economic: pay of ~₹61 cr a year for key managers against ~₹630 cr of underlying profit, and a decade of capital spending that has not yet earned its cost. That keeps it out of GREEN.' },
  ],
};

const STREET_F = [['Motilal Oswal', mosl], ['BOBCAPS', bob]];
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}, below both brokers from FY28 on US growth and margins`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, tax of ${AS.taxRate.join(' / ')}% and EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}. FY27E EPS is ${pc((epsU[0] / CONS.FY27E - 1) * 100)} vs consensus (₹${CONS.FY27E}) and FY28E ${pc((epsU[1] / CONS.FY28E - 1) * 100)} (₹${CONS.FY28E}). The gap: brokers have FY28 margins of 17-18% and US growth after Bosutinib; we have ${n1(F.ebitdaMargin[1])}% and US +${BL.growth.us[1]}%, and we leave FX gains (~₹${n0(fxAvg)} cr a year, ~₹${n1(fxAvg * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS) out of other income.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', ...STREET_F.map(s => s[0]), 'Consensus'], wide: [0], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', ...STREET_F.map(([, s]) => Object.values(s.sales).map(n0).join(' / ')), '–'],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', ...STREET_F.map(([, s]) => Object.values(s.ebitda).map(n0).join(' / ')), '–'],
      ['EPS (₹)', n1(epsU[0]), n1(epsU[1]), n1(epsU[2]), ...STREET_F.map(([, s]) => Object.values(s.eps).map(n1).join(' / ')), `${CONS.FY27E} / ${CONS.FY28E}`],
    ], source: 'GAM; MOSL and BOBCAPS (4-Aug-2026); Bloomberg consensus as printed by BOBCAPS. Street columns show FY27E / FY28E' } },
    { pair: [
      { type: 'hbar', title: 'FY28E EPS: GAM at the low end', unit: 'FY28E EPS (₹)', x: ['GAM', 'Consensus', 'Motilal Oswal', 'BOBCAPS'], series: [{ name: 'FY28E EPS', values: [Math.round(epsU[1] * 10) / 10, CONS.FY28E, mosl.eps.FY28E, bob.eps.FY28E], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
      { type: 'stacked', title: 'Our revenue build by business', unit: 'Revenue (₹ crore); FY26 actual, FY27-29E GAM', x: ['FY26', ...YRS], series: LINES.map(l => ({ name: LBL[l], values: [BL.base[l], ...build[l]].map(Math.round), fmt: 'num' })), labels: 'none', source: 'Company; GAM (APLLTD.ctx.js checks the sum against the model)' },
    ] },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['India growth', ...BL.growth.india.map(v => v + '%'), 'High single digit guided; human health slow'],
      ['US growth (₹)', ...BL.growth.us.map(v => v + '%'), 'Mid-to-high teens guided for FY27; Bosutinib ends Nov-2026'],
      ['Ex-US growth', ...BL.growth.exUs.map(v => v + '%'), '~15% guided'],
      ['API growth', ...BL.growth.api.map(v => v + '%'), 'Q1 +33%; ~10% guided'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Core high teens less US branded; Pivya positive from FY28'],
      ['Depreciation (₹ cr)', ...F.dep.map(n0), 'Q1 run-rate ~₹390 cr incl. amortisation'],
      ['Finance cost (₹ cr)', ...AS.interest.map(n0), 'Debt back toward ~1x EBITDA'],
      ['Other income (₹ cr)', ...F.otherIncome.map(n1), 'Non-FX items only (AR note 22)'],
      ['Tax rate', ...AS.taxRate.map(v => v + '%'), 'New regime; Q1 22.4%'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), '₹300-350 cr guided'],
      ['Dividend payout', ...AS.payout.map(v => v + '%'), 'FY26 ₹12 a share (35%)'],
    ], source: 'GAM Research (assumptions.json)' } },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
