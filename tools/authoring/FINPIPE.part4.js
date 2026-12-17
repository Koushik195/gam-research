// Finolex Industries report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./FINPIPE.ctx');
const { C, D, F, AS, AJ, SQ, QL, n0, n1, n2, pc, Q1, FY26, TREAS_INC, cash0, ST, CS } = X;
const OH = D.ownership, G = C.guidanceFy27, MG = C.management, OI = FY26.otherIncomeStandalone, K = FY26.kmp, RP = FY26.relatedParties, NT = AJ.nonTreasury;
const gross = v => v / (1 - AS.taxRate[0] / 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: volume −26.5%, margin 12.1%; guidance kept, but no one expects it',
  blocks: [
    { p: `Revenue fell ${n1(-Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr on volume of ${n0(Q1.volume)} t (${n1(Q1.volumeYoY)}%), partly offset by revenue per kg of ₹${n1(Q1.realisation)}. EBITDA was ₹${n0(Q1.ebitda)} cr (${n1(Q1.ebitdaMargin)}% margin; ₹94 cr and 9.0% a year earlier), helped by a stable PVC-EDC delta (US$${Q1.pvcEdcUsd}/t vs US$${Q1.pvcEdcUsdQ1fy26}). Other income of ₹${n0(Q1.otherIncome)} cr lifted consolidated profit 17% to ₹${n1(Q1.patConsolidated)} cr. Net free cash rose to ₹${n0(Q1.netFreeCash)} cr. ${Q1.commentary}` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call 27-May-2026; Q1FY27 call 7-Aug-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Volume (FY27)', G.volume], ['Margin (FY27)', G.margin], ['Capex', G.capex], ['Surplus cash', `${G.cash}; "the Board has to take a call" (T1)`], ['Q4FY26 inventory gain', C.q4fy26.inventoryGain],
    ], source: 'Q4FY26 and Q1FY27 call transcripts and presentations (BSE)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹828-1,314 cr', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EBITDA: ₹11 cr (Q2FY25) to ₹332 cr (Q4FY26)', unit: 'EBITDA (₹ crore)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; the noise is land gains, treasury income and inventory',
  blocks: [
    { exhibit: { type: 'table', title: 'What sits between EBITDA and profit (FY26, ₹ crore)', head: ['Item', 'FY26', 'Comment'], rows: [
      ['EBITDA', '679', `Includes a ₹35-40 cr Q4 inventory gain (CFO)`],
      ['Treasury income (standalone)', n1(OI.interest + OI.fvtplGains + OI.mfSaleGains), `Interest ₹${OI.interest} cr, fair-value gains ₹${OI.fvtplGains} cr, fund-sale gains ₹${OI.mfSaleGains} cr: ~6.5% on ~₹2,500 cr`],
      ['Finolex Cables dividend', n2(OI.dividendFcl), 'Cash; ₹19.97 cr due on FCL\'s FY26 ₹9 dividend'],
      ['Other "other income"', n1(OI.other), '₹26.68 cr "miscellaneous" not explained in the annual report'],
      ['Share of associates (Finolex Plasson, Pawas Port)', n1(FY26.associateShare), 'Equity-accounted; only ~₹0.2 cr in Q1FY27 (PL)'],
      { hl: true, cells: ['**Net profit / EPS**', '**599 / ₹9.65**', 'No minorities; no exceptional item in FY26'] },
    ], source: 'AR FY26 standalone note 26 and consolidated P&L; Q4FY26 call; PL Capital (8-Aug-2026)' } },
    { p: `Two land deals sit inside reported profit: ₹${FY26.exceptional.fy22} cr in FY22 (${FY26.exceptional.fy22Text}) and ₹${FY26.exceptional.fy25} cr in FY25 (${FY26.exceptional.fy25Text}), ₹315 cr and ₹333 cr after tax on our calculation. We remove both for the valuation history (PLAYBOOK §4). Screener also labels ₹57 cr of FY26 fund-sale and asset gains as "exceptional"; that is treasury income and we leave it in. Cash conversion is weak in some years because inventory swings with PVC (operating cash flow ₹192 cr in FY26 against ₹679 cr of EBITDA, as inventory rose ₹244 cr).` },
    { callout: '**Accounting flag: GREEN.** Walker Chandiok & Co, unmodified opinion; one-offs are disclosed as exceptional items; no minorities, no off-balance-sheet debt (contingent liabilities ₹59 cr, tax and customs). The single-segment reporting from FY26 reduces what we can see, and ₹27 cr of "miscellaneous" income is unexplained, but neither is an accounting red flag.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group holds ${n2(OH.promoters)}% (Jun-2026), unpledged and unchanged for years: ${OH.named} Foreign investors hold ${n2(OH.fiis)}%, Indian institutions ${n2(OH.diis)}% (mutual funds ${n2(OH.mfs)}%), ${n0(OH.shareholders)} holders in all. The free float that is not promoter or IEPF is ~45%.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a cross-holding caught in a family dispute, idle cash and a large pay rise',
  blocks: [
    { p: `${C.crossHolding} The two companies are run by the two branches of the Chhabria family: Prakash Chhabria is Executive Chairman of Finolex Industries; his cousin Deepak Chhabria was Executive Chairman of Finolex Cables until 2023. In 2023 Finolex Industries' shares in Finolex Cables were voted against Deepak Chhabria's reappointment, which Finolex Cables' filing says breached a 2011 voting MoU between the two companies. The table below sets out what the filings say; it repeats the timeline in our Finolex Cables report.` },
    { exhibit: { type: 'table', title: 'The Chhabria dispute and the cross-holding: what the filings say', head: ['When', 'What'], wide: [1], rows: C.dispute.map(r => [r[0], r[1]]), source: 'Finolex Cables AGM voting results (filed 13-Oct-2023); AR FY26 (Finolex Industries); GAM Finolex Cables report (its sources: FCL annual reports and secretarial audits, press for court rulings)' } },
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.chair.split(' (')[0]}; ${MG.md}; CFO ${MG.cfo}`, 'Amber (MD turnover)'],
      ['Board', MG.board, 'Fair'],
      ['Control and cross-holding', 'Promoter group 52.47% through Finolex Cables (32.39%) and Orbit (18.80%); Finolex Industries holds 14.51% of Finolex Cables. FCL\'s filing says FIL\'s 2023 vote "is in contravention to the term and intent" of the 2011 MoU; the litigation over the MoU is pending', 'Red'],
      ['Pay', `Executive Chairman ₹${K.chairmanPay} cr in FY26 (₹${K.chairmanSalary} cr salary + ₹${K.chairmanCommission} cr commission), ${K.chairmanRatioToMedian}x the median employee, +${K.chairmanPayIncrease}%; KMP commission ₹${K.kmpCommission} cr (₹${K.kmpCommissionFy25} cr in FY25), in a year EPS before one-offs rose 28%`, 'Red'],
      ['Capital allocation', `₹${n0(Q1.netFreeCash)} cr of net free cash and no plan for it; capex ₹65-169 cr a year; payout ~28%`, 'Amber'],
      ['Related parties', `Dividends paid to Finolex Cables ₹${RP.dividendPaidFcl} cr and Orbit ₹${RP.dividendPaidOrbit} cr (pro rata); CSR of ₹${RP.csrToMukulMadhav} cr (₹${RP.csrToMukulMadhavFy25} cr in FY25) to the Mukul Madhav Foundation Trust, which the annual report lists as a related party; its managing trustee is director Ritu Prakash Chhabria (AR FY26)`, 'Watch'],
      ['Compliance', FY26.fines, 'Minor'],
      ['Auditor and credit', `${FY26.auditor.split(' (')[0]}, unmodified; ${FY26.rating.split(' long')[0]}`, 'Good'],
    ], source: 'AR FY26 (Board\'s report Annexure-3, corporate governance report, secretarial audit, note 41); shareholding pattern (Jun-2026)' } },
    { callout: '**Governance flag: RED.** The operating management is professional, the audit is clean and the balance sheet is conservative. But a third of the company\'s value (the Finolex Cables stake) is a voting position in a family dispute, not an asset minority shareholders can expect to see sold or distributed; the cash pile has sat unused; and the Executive Chairman\'s pay rose 57% to ₹17.4 cr. FIL\'s own annual report does not discuss the MoU litigation. This matches the RED governance flag in our Finolex Cables report. We value the stake at market less 20% and pay no premium for a settlement.' },
  ],
};

const withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
const col = s => `${s.broker.replace(/ \(.*\)/, '')} (${+s.date.slice(8)}-${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7)]})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below the street',
  blocks: [
    { p: `Volume ${F.volume.map(v => n0(v / 1000)).join(' / ')}k tonnes (flat, +9%, +8%); revenue per kg ₹${F.revPerUnit.map(v => n1(v / 1000)).join(' / ')}; revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 16.5% with the Q4 inventory gain). Other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr = treasury income ₹${TREAS_INC.map(n0).join(' / ')} cr (6.5% on ~₹${n0(cash0)} cr of net cash at the start of FY27, rising with retained cash) + the Finolex Cables dividend (₹${n2(NT.fclDividend[0])} cr) and associates (₹${NT.associate.join(' / ')} cr), both grossed up for tax (₹${n0(gross(NT.fclDividend[0] + NT.associate[0]))} cr in FY27E), + ₹${NT.misc} cr other. Tax {{as.taxRate.0|pct}}, payout {{as.payout.0|pct}}. FY27E EPS falls ${pc(-F.epsGrowth[0])} on FY26's ₹9.65 because the margin drops from 16.5% to 13%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. associates)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash + investments (gross to FY26; net of borrowings incl. FCL at Mar-26 fair value in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. FY24-FY25 profit includes the FY25 land gain (₹333 cr after tax).` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col), 'Consensus'], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E)), n2(D.consensus.epsFY27)],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E)), n2(D.consensus.epsFY28)],
      { hl: true, cells: ['**GAM vs others, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`), `**${pc((F.eps[1] / D.consensus.epsFY28 - 1) * 100)}**`] },
    ], source: 'PL Capital (8-Aug-2026), BOBCAPS (10-Aug-2026), Anand Rathi (27-May-2026, before Q1FY27) notes, all read; consensus as quoted by BOBCAPS (10-Aug-2026)' } },
    { callout: '**Where we differ.** We are below PL and Anand Rathi because we assume flat FY27 volume (not guidance) and a 13-13.5% margin (PL 13.4-14.0%); we are above BOBCAPS, which takes a 12% margin. Anand Rathi\'s ₹12.0 for FY28E predates the Q1 volume fall.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
