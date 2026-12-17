// Blue Dart Express report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./BLUEDART.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, OI26, FY26, Q1, BS, CF, mo, em, sa, sq, fcfAfterLeases, leaseCash } = X;
const G = C.guidance, GV = C.governance, RP = C.relatedParties;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, EBITDA +${Math.round((Q1.ebitda / Q1.ebitdaQ1FY26 - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}% on price, not volume`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n1(Q1.revenueQ1FY26), n0(q4.revenue), n1(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['EBITDA', n1(Q1.ebitdaQ1FY26), n0(q4.ebitda), n1(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaQ1FY26)],
      ['EBITDA margin', Q1.ebitdaMarginQ1FY26Pct + '%', n1(q4.marginPct) + '%', Q1.ebitdaMarginPct + '%', `+${Math.round((Q1.ebitdaMarginPct - Q1.ebitdaMarginQ1FY26Pct) * 100)} bp`],
      ['Depreciation', n1(Q1.depQ1FY26), '–', n1(Q1.dep), yoy(Q1.dep, Q1.depQ1FY26)],
      ['Profit before tax', n1(Q1.pbtQ1FY26), '–', n1(Q1.pbt), yoy(Q1.pbt, Q1.pbtQ1FY26)],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patQ1FY26)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ["Tonnage ('000 t)", n1(sq('Q1FY26').tonnesK), n1(q4.tonnesK), n1(sq('Q1FY27').tonnesK), '+7%'],
      ['Shipments (mn)', 'n.d.', n1(q4.shipmentsMn), n1(sq('Q1FY27').shipmentsMn), '+2%'],
    ], source: 'Jul-2026 investor presentation (consolidated quarter table); Q1FY27 call (5-Aug-2026); Emkay 6-Aug-2026 Exhibit 7 (EBITDA, depreciation); Screener.in (Q4FY26)' } },
    { bullets: [
      rs(`**Growth:** ${C.q1fy27.drivers}`),
      rs(`**Pricing:** ${G.pricing}`),
      rs(`**Margins:** ${G.margins}`),
      rs(`**Volumes:** ${G.growth}`),
      rs(`**Capex and hubs:** ${G.capex} ${G.hubs}`),
    ] },
    { callout: '**Why it matters:** Q1FY27 showed what the network earns when price moves ahead of cost: a 2.2-point margin gain on 7% more tonnage. But about half of the revenue growth came from higher revenue per kg (GPI, lane corrections and fuel surcharges, which fall when fuel does), management gives no margin guidance, and the second half carries the peak-season costs. We model a flat FY27E-28E margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}}, not a further step-up.' },
  ],
};

const recDays = y => (y === 'FY26' ? BS.receivables / FY26.revenue : BS.receivablesMar25 / FY26.fy25.revenue) * 365;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit and cash conversion; leases and customer cash need adjusting for',
  blocks: [
    { bullets: [
      rs(`**Leases sit below EBITDA.** FY26 lease cash ₹${n0(leaseCash('FY26'))} cr (principal ₹${n0(CF.FY26.leasePrincipal)} cr, interest ₹${n0(CF.FY26.leaseInterest)} cr); new right-of-use assets ₹${n0(CF.FY26.rouAdditions)} cr (mostly buildings) took lease liabilities from ₹${n0(BS.leaseTotalMar25)} cr to ₹${n0(BS.leaseTotal)} cr. We count leases as debt and new leases as capex, so neither the EV nor our cash forecast flatters the company.`),
      rs(`**Customer cash in the cash balance.** ${BS.codNote} We keep the reported cash in net debt (Screener basis) and note that it overstates spare cash by ~₹${n0(BS.codCashHeld)} cr (~₹${Math.round(BS.codCashHeld / X.SHARES)} a share).`),
      rs(`**One-offs.** FY26 has a ₹${n0(FY26.exceptional)} cr exceptional charge: an ${FY26.exceptionalWhat.replace(/^I/, "i").replace(/ \(booked in Q3FY26\)/, ', booked in Q3FY26')}. Screener puts it inside other income (FY26 other income −₹2 cr on Screener vs ₹${n0(OI26.total)} cr reported), so EBITDA is clean; our P/E cross-check uses EPS of ₹${X.n2(X.epsAdj[2026])} before it. FY26 tax also includes a ₹${n0(FY26.taxPriorYearCredit)} cr prior-year credit, which we leave in reported EPS (~₹${Math.round(FY26.taxPriorYearCredit / X.SHARES)} a share); our one-off adjustment covers exceptional items only.`),
      rs(`**Other income is small and mostly fund gains:** ₹${n0(OI26.total)} cr in FY26, of which mutual-fund gains ₹${n0(OI26.mfGains)} cr and lease-deposit unwinding ₹${n0(OI26.leaseDepositUnwinding)} cr.`),
      `**Receivables are rising:** ₹${n0(BS.receivables)} cr at Mar-26 (${Math.round(recDays('FY26'))} days of revenue) vs ₹${n0(BS.receivablesMar25)} cr (${Math.round(recDays('FY25'))} days) a year earlier.`,
      `**Cash conversion is good.** Operating cash flow ₹${n0(CF.FY26.cfo)} cr in FY26 vs EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(CF.FY26.cfo / A.ebitda[b] * 100)}%); after capex, lease payments and interest ₹${n0(fcfAfterLeases('FY26'))} cr (FY25 ₹${n0(fcfAfterLeases('FY25'))} cr), of which ₹${n0(CF.FY26.dividends)} cr was paid as dividends. Effective tax ${n1(FY26.tax / FY26.pbt * 100)}% (statutory 25.17%).`,
    ] },
    { callout: `**Accounting flag: GREEN** (matches the cover). Unmodified audit by ${GV.auditor.split(' (')[0]}, operating cash close to EBITDA, one small exceptional item in four years. The adjustments above (leases, customer cash) are presentation issues that we correct for in the valuation, not signs of aggressive accounting.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`${OH.promoters}. Domestic institutions own ${OH.categories.dii}%, foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}% (Jun-2026). ${OH.trend} The free float is 25%, so index weights and trading liquidity are limited.`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['DHL Express (Singapore) Pte Ltd (promoter)', '75.00%'], ...Object.entries(OH.named).map(([k, v]) => [k, v.toFixed(2) + '%']), ['Foreign portfolio investors (all)', OH.categories.fii + '%'], ['Domestic institutions (all)', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: 'Jul-2026 investor presentation, slide 24 (shareholding 30-Jun-2026); Screener.in' } },
  { callout: '**Our read:** DHL has held exactly 75% since 2012, the maximum allowed with a listed minority. It has neither sold nor bought. A delisting or a further sale would need an announcement; none has been made. Until then the stock trades on a thin float, mostly held by domestic funds.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A professional DHL subsidiary, but large flows with the parent and a thin independent board',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. ${GV.board} Auditor: ${GV.auditor}. Credit rating: ${GV.creditRating}`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditor + '.', 'Low accounting risk.'],
      ['Board', 'Moderate', 'Two independent directors (Kavita Nair, chairperson from Apr-2026; Dr Vandana Aggarwal) after independent chairman Prakash Apte resigned on health grounds (13-Apr-2026); four DHL nominees plus the MD.', 'Few independent voices against a 75% parent.'],
      ['Related parties', 'Moderate', rs(`International servicing paid to DHL Express India ₹${n0(RP.FY26.internationalServicingToDhlIndia)} cr; domestic services sold to DHL ₹${n0(RP.FY26.domesticServiceIncomeFromDhl)} cr; IT services from Deutsche Post ₹${n0(RP.FY26.itServicesDeutschePost)} cr; aircraft dry lease from DHL Aviation ₹${n0(RP.FY26.aircraftDryLeaseDhlAviationNL)} cr; ₹200 cr loan from DHL Logistics (interest ₹${n0(RP.FY26.loanInterestDhl)} cr). No brand royalty disclosed.`), `Each flow is stated at arm's length; together ~${Math.round((RP.FY26.internationalServicingToDhlIndia + RP.FY26.domesticServiceIncomeFromDhl + RP.FY26.itServicesDeutschePost + RP.FY26.aircraftDryLeaseDhlAviationNL + RP.FY26.loanInterestDhl) / FY26.revenue * 100)}% of revenue, so minority holders depend on the pricing.`],
      ['Management and pay', 'Strong', 'MD Balfour Manuel paid ₹0.97 cr in FY26 (109x the median employee); CFO Sagar Patil leads the calls.', 'Modest pay; professional managers rotated by DHL.'],
      ['Capital allocation', 'Moderate', `Capex plus new leases ~₹${n0(CF.FY26.capex + CF.FY26.rouAdditions)} cr in FY26; dividend ₹${FY26.dps} a share (payout ~${Math.round(FY26.dps / FY26.eps * 100)}%); a ₹200 cr parent loan kept on while the group holds ₹${n0(X.cashMar26)} cr of cash and investments.`, 'Reinvests in the network; low payout.'],
      ['Disclosure', 'Moderate', 'One reported segment; tonnage and shipments disclosed; no split of revenue or margin by air and ground, no numerical guidance.', 'Investors cannot see the ground business\'s margin.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, note 40, Form AOC-2); company calls' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the accounts or the audit worries us. AMBER for the size of the flows with the parent, a board with only two independent directors, and the lack of a split between air and ground.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, in line with Emkay for FY27E and below it after',
  blocks: [
    { p: `Revenue comes from the tonnage build (+${AS.build.tonnageGrowth.join('% / +')}% tonnage, +${AS.build.revPerKgGrowth.join('% / +')}% revenue per kg): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%, Q1FY27 ${Q1.ebitdaMarginPct}%). Capex including new right-of-use assets ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E ≈ 4x the Q1 charge of ₹${n0(Q1.dep)} cr). Finance cost (mostly lease interest) ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (Screener basis, net of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (incl. new leases from FY27E)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Historical capex is cash capex only; FY27-29E adds new right-of-use assets (₹404 cr in FY26).' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers standing on 30-Sep-2026', head: ['', 'GAM FY27E', 'Emkay FY27E', 'MOSL FY27E', 'GAM FY28E', 'Emkay FY28E', 'MOSL FY28E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(em.revenue.FY27E), n0(mo.revenue.FY27E), '{{F.sales.1|num}}', n0(em.revenue.FY28E), n0(mo.revenue.FY28E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', em.ebitdaMarginPct.FY27E + '%', mo.ebitdaMarginPct.FY27E + '% (standalone)', '{{F.ebitdaMargin.1|pct}}', em.ebitdaMarginPct.FY28E + '%', mo.ebitdaMarginPct.FY28E + '% (standalone)'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(em.eps.FY27E)}**`, `**${n1(mo.eps.FY27E)}** (standalone)`, '**{{F.eps.1|n1}}**', `**${n1(em.eps.FY28E)}**`, `**${n1(mo.eps.FY28E)}** (standalone)`] },
    ], source: 'Emkay Q1FY27 result update (6-Aug-2026); MOSL Q1FY27 update (5-Aug-2026). No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our revenue and margin are close to Emkay's. Our FY28E EPS is lower mainly because of depreciation: the model adds new leases to gross block and never retires expired ones, so depreciation rises from ${n1(F.dep[0] / F.sales[0] * 100)}% of revenue in FY27E to ${n1(F.dep[2] / F.sales[2] * 100)}% in FY29E (FY26 ${n1(FY26.dep / FY26.revenue * 100)}%). At a flat 8% of revenue, FY28E/FY29E EPS would be ~₹${n0((F.dep[1] - 0.08 * F.sales[1]) * (1 - AS.taxRate[0] / 100) / X.SHARES)} / ₹${n0((F.dep[2] - 0.08 * F.sales[2]) * (1 - AS.taxRate[0] / 100) / X.SHARES)} higher. This does not touch our primary EV/EBITDA value. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E from the pre-exceptional base, and FY28E (₹{{F.eps.1|n1}}) is above FY22's record ₹${n1(sa('FY22').eps)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
