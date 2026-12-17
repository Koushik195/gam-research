// MedPlus report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./MEDPLUS.ctx');
const { C, D, F, A, AS, b, n0, n1, pc, price, Q1, FY26, BS, CF, PLAN, fcfAfterLeases, kn, ar, sa, opEbitdaF, mcap } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10;
const OI = C.otherIncomeFY26, PD = C.promoterDebt, CP = C.capexProposals;
const promoterValue = mcap * D.ownership.promoters / 100;

const guidance = {
  id: 'q1', nav: 'Q1FY27 and the plan', kicker: 'Latest quarter', title: `Q1FY27: revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}%, profit ${pc(g(Q1.pat, Q1.patQ1FY26))}; gross margin fell 2 points in a quarter and the plan was missed by 18%`,
  blocks: [
    { p: `Results came on 21-Jul-2026. Revenue was ₹${n0(Q1.revenue)} cr (+${g(Q1.revenue, Q1.revenueQ1FY26)}% y/y, +${g(Q1.revenue, Q1.revenueQ4FY26)}% q/q); stores older than 12 months grew ${Q1.matureRevGrowthPct}%, and sales to franchisees and other businesses rose to ₹${n1(Q1.franchiseAndB2B)} cr from ₹${n1(Q1.franchiseAndB2BQ1FY26)} cr. But gross margin fell to ${Q1.grossMarginPct}% from ${Q1.grossMarginQ4FY26}% in Q4 and ${Q1.grossMarginQ1FY26}% a year earlier, employee cost rose ${Math.round(g(Q1.employeeCost, Q1.employeeCostQ1FY26))}%, and operating EBITDA after rent fell to ₹${n1(Q1.opEbitda)} cr (${Q1.opEbitdaPct}% of revenue) from ₹${n1(Q1.opEbitdaQ1FY26)} cr and ₹${n1(Q1.opEbitdaQ4FY26)} cr. Net profit was ₹${n1(Q1.pat)} cr (₹${n1(Q1.patQ1FY26)} cr; Q4 ₹${n1(Q1.patQ4FY26)} cr).` },
    { exhibit: { type: 'table', title: 'Q1FY27 against the company\'s own plan and the prior periods (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'Plan Q1FY27', 'Achieved'], rows: [
      ['Revenue', n0(Q1.revenueQ1FY26), n0(Q1.revenueQ4FY26), n0(Q1.revenue), n0(PLAN.quarters.rev[0]), PLAN.q1Achieved.revenuePct + '%'],
      ['Gross margin', Q1.grossMarginQ1FY26 + '%', Q1.grossMarginQ4FY26 + '%', Q1.grossMarginPct + '%', '–', '–'],
      { hl: true, cells: ['**Operating EBITDA (after rent)**', n1(Q1.opEbitdaQ1FY26), n1(Q1.opEbitdaQ4FY26), `**${n1(Q1.opEbitda)}**`, n1(PLAN.quarters.opEbitda[0]), `**${PLAN.q1Achieved.opEbitdaPct}%**`] },
      ['EBITDA, Screener basis (before rent)', n0(sq('Q1FY26').ebitda), n0(sq('Q4FY26').ebitda), n0(sq('Q1FY27').ebitda), '–', '–'],
      ['Net profit', n1(Q1.patQ1FY26), n1(Q1.patQ4FY26), n1(Q1.pat), '–', '–'],
      ['Stores (period end)', n0(sq('Q1FY26').stores), n0(sq('Q4FY26').stores), n0(Q1.stores), '–', '–'],
    ], source: 'Q1FY27 investor presentation and the board presentation filed on 21-Jul-2026; Screener.in' } },
    { bullets: [
      rs(`**Why gross margin fell.** ${Q1.gmBridge} Own-label products were ${Q1.privateLabelPct}% of pharmacy revenue against ${sq('Q4FY26').privateLabelPct}% in Q4. The MD said store staff "would have gone a little overboard" pushing own-label medicines and had "put off some customers"; the company pulled back, and branded sales grew instead.`),
      rs(`**Why costs rose.** ${Q1.wages} Warehouse hiring from FY26 is now in the base for a full quarter.`),
      rs(`**What management did.** ${Q1.actions}`),
      rs(`**What it says about the year.** ${Q1.guidance} The internal plan for FY27 (revenue ₹${n0(PLAN.revenue)} cr, operating EBITDA ₹${n0(PLAN.opEbitda)} cr, ${PLAN.opEbitdaPct}%) "for the time being" stands; Q2 to Q4 in the plan need ₹${n0(PLAN.quarters.opEbitda[1])} / ${n0(PLAN.quarters.opEbitda[2])} / ${n0(PLAN.quarters.opEbitda[3])} cr against ₹${n0(Q1.opEbitda)} cr in Q1.`),
      rs(`**What the market saw first.** ${CP.note}`),
    ] },
    { callout: `**Why it matters:** the quarter showed three things. Growth is strong (older stores +15%). The margin gain of FY25-26 depended on pushing own-label medicines harder than some customers wanted. And a wage rise set by state governments can take a fifth off operating profit in a business with a 5% margin. We assume a partial recovery: our FY27E operating EBITDA after rent is about ₹${n0(opEbitdaF[0])} cr, ${Math.round((1 - opEbitdaF[0] / PLAN.opEbitda) * 100)}% below the plan.` },
  ],
};
function sq(q) { return X.sq(q); }

const invDays = BS.inventories / FY26.revenue * 365;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit and cash sales, but half of EBITDA is rent, and own-label stock carries write-off risk',
  blocks: [
    { bullets: [
      `**Ind AS 116 makes EBITDA look twice as large.** FY26 EBITDA on Screener's basis was ₹${n0(A.ebitda[b])} cr; after ₹${n0(FY26.rent)} cr of rent the company's operating EBITDA was ₹${n1(FY26.opEbitda)} cr. Lease payments were ₹${n0(CF.FY26.leasePrincipal + CF.FY26.leaseInterest)} cr in cash (principal ₹${n1(CF.FY26.leasePrincipal)} cr, interest ₹${n1(CF.FY26.leaseInterest)} cr). Lease accounting also cut FY26 profit before tax by ₹43.7 cr compared with simply expensing rent (company reconciliation), because interest is front-loaded on a young lease book. Compare profit before tax or cash after rent, not EBITDA.`,
      `**Inventory is the judgement area.** ₹${n0(BS.inventories)} cr, about ${Math.round(invDays)} days of revenue. Branded medicines can mostly be returned to suppliers; own-label goods cannot. Management treats a charge of up to ~5% of own-label sales as normal and books about ₹12 cr a quarter; Q4FY26 was only ~₹4.5-5 cr because earlier provisions were released, which lifted that quarter's gross margin by ~0.7 points.`,
      `**Year-end supplier discounts** added ~0.4 points to Q4FY26 gross margin and were absent in Q1 (CFO). Quarterly margins are therefore lumpy; judge on a full year.`,
      `**Other income is small and mostly interest.** FY26 ₹${n1(OI.total)} cr: bank deposits ₹${n1(OI.bankDeposits)} cr, notional interest on rental deposits ₹${n1(OI.unwinding)} cr, and ₹${n1(OI.other)} cr of other items (${OI.otherDetail.replace(/~Rs/g, '~₹').replace(/Rs/g, '₹')}). It was ${Math.round(OI.total / FY26.pbt * 100)}% of profit before tax. We forecast ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr.`,
      `**Tax rate is low.** ${n1(FY26.taxExpense / FY26.pbt * 100)}% in FY26 (statutory 25.17%), helped by ₹21.9 cr of deferred-tax credits; the deferred tax asset is ₹${n0(BS.deferredTaxAsset)} cr. We let the rate rise to ${AS.taxRate[2]}% by FY29E.`,
      `**Cash conversion.** Customers pay at the counter (receivables ₹${n0(BS.receivables)} cr). Operating cash flow was ₹${n0(CF.FY26.cfo)} cr in FY26; after capex and rent ₹${n0(fcfAfterLeases('FY26'))} cr (FY25 ₹${n0(fcfAfterLeases('FY25'))} cr) against net profit of ₹${n0(FY26.pat)} cr. The gap is new-store capex and inventory.`,
      `**Company-defined numbers.** "Store-level EBITDA", "operating ROCE" and "stores older than 12 months" are management measures, not audited; the company stopped giving store-level price growth in FY26 and says it does not track same-store growth, though its board deck does.`,
    ] },
    { callout: `**Accounting flag: AMBER.** Unmodified audit by ${C.management.auditor.split(';')[0]}; cash retail with almost no receivables; no bank debt. AMBER because reported EBITDA is far from cash profit under lease accounting, own-label inventory needs judgement on provisions (and moved a quarter's margin by 0.7 points), and ten subsidiaries are audited by other firms.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founder, Gangadi Madhukar Reddy, and his group companies own ${OH.promoters}% (Jun-2026): ${OH.named.map(r => `${r[0]} ${r[1]}%`).join('; ')} (Mar-26), with the rest held directly. Domestic institutions own ${OH.dii}%, foreign investors ${OH.fii}% and the public ${OH.public}%; there are ${n0(OH.shareholders)} shareholders. ${OH.note.split(' Named')[0]}` },
  { p: rs(`**Promoter debt.** On the Q1FY27 call an analyst asked about "the amount of the loan that has been taken against the pledge". The CFO replied that the promoters' debt is "close to around INR1,150 crores ... interest included" and that reducing it "is actively being looked at by the family office. But at present, there is no such plan". At the ${X.ASOF_TXT} price the promoter stake is worth about ₹${n0(promoterValue)} cr, so the debt is roughly ${Math.round(PD.amountCr / promoterValue * 100)}% of it (our arithmetic). We could not verify from the exchange filings what share of the stake was pledged at Jun-2026. This is a loan of the promoters, not of the company, but a falling share price raises the risk that lenders ask for more collateral or that shares are sold.`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake', 'As of'], wide: [0], rows: [...OH.named.map(r => [r[0], r[1].toFixed(2) + '%', r[2]]), ['Promoters and promoter group (all)', OH.promoters + '%', 'Jun-2026'], ['Foreign portfolio investors (all)', OH.fii + '%', 'Jun-2026'], ['Domestic institutions (all)', OH.dii + '%', 'Jun-2026'], ['Public and others', OH.public + '%', 'Jun-2026']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (BSE via Screener.in); AR FY26 (holders above 5%). Named institutional holders were not sourced.' } },
  { callout: '**Our read:** a 40% founder stake normally aligns the promoter with shareholders. Here a large loan sits against it, the share price is ${Math.round((1 - price / X.hi52) * 100)}% below its highest weekly close of the past year (₹${n0(X.hi52)}), and the same promoter chairs the board that approved non-core projects in July. The promoter debt is the main reason our Governance flag is RED.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: RED. A founder-run board, promoter debt of ~₹1,150 cr, and a diversification approved and withdrawn in a day',
  blocks: [
    { p: rs(`${C.management.md}. ${C.management.coo}. CFO: ${C.management.cfo}. ${C.management.board} Auditor: ${C.management.auditor}. Material subsidiary: ${C.management.materialSubsidiary}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'B S R and Co (KPMG network); unmodified opinion for FY26; no bank debt.', 'Low risk of misstatement; lease accounting and inventory provisions are the judgement areas.'],
      ['Promoter leverage', 'Weak', rs(`Promoters' debt "close to around INR1,150 crores" (CFO, Q1FY27 call, answering an analyst who called it a loan "taken against the pledge"); no plan to reduce it "at present". About ${Math.round(PD.amountCr / promoterValue * 100)}% of the stake's value at the 30-Sep price.`), 'A share-price fall can force collateral calls or share sales; it may also shape decisions on cash.'],
      ['Capital allocation', 'Weak', 'Board approved a food park with an oil-extraction unit (~₹40 cr) and a concierge wellness facility (~₹115 cr) on 21-Jul-2026; the share price fell 17.8% intraday the next day; the projects were put "on hold" that afternoon. No dividend ever; ₹622 cr of cash with no stated use.', 'The board passed projects that shareholders rejected within hours; the check came from the market, not the board.'],
      ['Board', 'Moderate', 'Chairman is also MD and CEO; the COO is the other executive director. Two independent directors finished their terms in Jun-2026 and two were appointed in May-2026.', 'Meets the rules; little sign of challenge to the founder.'],
      ['Disclosure', 'Moderate', 'Detailed quarterly decks (store ages, cohort margins, working capital). But an internal board deck with the annual plan was filed "by mistake" on 21-Jul-2026, and some store metrics have been dropped.', 'Good data; weak control over what is released.'],
      ['Related parties and pay', 'Not assessed', 'The related-party note and managerial pay in AR FY26 could not be read reliably from our text extraction.', 'Recorded as a gap; not a finding either way.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 call transcript (filed 24-Jul-2026); Business Today (22-Jul-2026); company filings of 21-Jul-2026' },
    { callout: '**Governance flag: RED** (matches the cover). The accounts are clean. RED for the size of the promoters\' debt against their stake (described on the call as backed by a pledge; the pledged share is not verified), and for a board that approved a food and wellness diversification and reversed it only after an 18% fall in the share price. The quick reversal is to management\'s credit; the approval is the concern.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; more revenue than the street, less margin',
  blocks: [
    { p: `Revenue comes from the segment build (pharmacy +${AS.build.pharmacyGrowth.join('% / +')}%, diagnostics +${AS.build.diagnosticsGrowth.join('% / +')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (Screener basis, before rent) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} against ${n1(A.ebitdaMargin[b])}% in FY26 and 7.1% in Q1FY27: a partial recovery in own-label mix, a full year of higher wages, and more franchise sales at lower margin. After rent that is roughly ₹${n0(opEbitdaF[0])} / ${n0(opEbitdaF[1])} / ${n0(opEbitdaF[2])} cr of operating EBITDA (plan for FY27: ₹${n0(PLAN.opEbitda)} cr; FY26: ₹${n0(FY26.opEbitda)} cr). Depreciation ${AS.depRateOnGrossBlock}% of gross block including leased stores (₹{{F.dep.0|num}} cr in FY27E), lease interest ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate.join('% / ')}%, no dividend. The capex line (₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr) includes new leases of ₹400-440 cr a year, because we count leases as debt. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before rent)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (forecasts include new leases)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance cost: all of it is interest on leases (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Finance cost', n0(A.interest[b - 2]), n0(A.interest[b - 1]), n0(A.interest[b]), n0(F.interest[0]), n0(F.interest[1]), n0(F.interest[2])],
      ['Net debt incl. leases at year-end', n0(X.ndBy[2024]), n0(X.ndBy[2025]), n0(X.ndBy[2026]), n0(-F.treasury[0]), n0(-F.treasury[1]), n0(-F.treasury[2])],
    ], source: 'Screener.in; company cash and bank deposits; GAM estimates. Net debt rises because new leases (~₹400-440 cr a year) exceed cash generated after rent; the model also assumes working capital grows in line with revenue (17% of incremental sales, a little above the company\'s ~53 days), which is conservative.' } },
    { exhibit: { type: 'table', title: 'GAM vs Keynote (the only broker estimates we could read after Q1)', head: ['', 'GAM FY27E', 'Keynote FY27E', 'GAM FY28E', 'Keynote FY28E', 'GAM FY29E', 'Keynote FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(kn.revenue.FY27E), '{{F.sales.1|num}}', n0(kn.revenue.FY28E), '{{F.sales.2|num}}', '–'],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(kn.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(kn.ebitda.FY28E), '{{F.ebitda.2|num}}', '–'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(kn.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(kn.eps.FY28E)}**`, '**{{F.eps.2|n1}}**', `**${n1(kn.eps.FY29E)}**`] },
    ], source: 'Keynote Capitals, Quarterly Update Q1FY27 (28-Jul-2026). Arete (24-Jul-2026) gives only growth rates: revenue / EBITDA / PAT CAGR 13% / 15% / 14% over FY26-28E. No dated consensus on or before 30-Sep-2026 could be verified.' } },
    { callout: `We are above Keynote on revenue (Q1 grew 22% and 800 stores are guided) and below on margin (Keynote has ${n1(kn.ebitda.FY27E / kn.revenue.FY27E * 100)}% for FY27E, we have {{F.ebitdaMargin.0|pct}}), so EPS lands close in FY27-28E and lower in FY29E, where our depreciation on leased stores grows faster. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E on our numbers, against 46% growth in FY26 alone.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
