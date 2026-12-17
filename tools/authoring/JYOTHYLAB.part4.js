// Jyothy Labs report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./JYOTHYLAB.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, OI26, FY26, Q1, BS, TAX, sq, ST, BL, HK } = X;
const GV = C.governance, PR = C.profile, CS = C.consolidatedVsStandalone;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const bp = (a, p) => `${a < p ? '−' : '+'}${Math.abs(Math.round((a - p) * 100))} bp`;
const q4 = sq('Q4FY26'), q1ly = sq('Q1FY26');
const restMargin = (F.ebitda[0] - Q1.ebitda) / (F.sales[0] - Q1.revenue) * 100; // what Q2-Q4 must average for our FY27E

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${n1(Q1.growthPct)}%, gross margin down ${n1(Q1.grossMarginLyPct - Q1.grossMarginPct)} points, profit halved`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n1(Q1.revenueLy), n0(q4.revenue), n1(Q1.revenue), `${yoy(Q1.revenue, Q1.revenueLy)} (+${Q1.growthExPrilFaPct}% excl. Pril and Fa)`],
      ['Volume growth', q1ly.volumeGrowthPct + '%', q4.volumeGrowthPct != null ? q4.volumeGrowthPct + '%' : '–', `${Q1.volumeGrowthReportedPct}%`, `+${Q1.volumeGrowthExPrilFaPct}% excl. Pril and Fa`],
      ['Gross margin', Q1.grossMarginLyPct + '%', Q1.grossMarginQ4Pct + '%', Q1.grossMarginPct + '%', bp(Q1.grossMarginPct, Q1.grossMarginLyPct)],
      ['Advertising and promotion', n1(Q1.adLy), '–', n1(Q1.adSpend), `${Q1.adLyPct}% → ${Q1.adPct}% of sales`],
      ['EBITDA', n1(Q1.ebitdaLy), n0(q4.ebitda), n1(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaLy)],
      ['EBITDA margin', Q1.ebitdaMarginLyPct + '%', n1(q4.marginPct) + '%', Q1.ebitdaMarginPct + '%', bp(Q1.ebitdaMarginPct, Q1.ebitdaMarginLyPct)],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patLy)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patLy)}**`] },
      ['EPS (₹)', n2s(q1ly.eps), n2s(q4.eps), n2s(Q1.eps), `tax ${Q1.taxPct}%`],
    ], source: 'Q1FY27 presentation and call (12-Aug-2026); Screener.in standalone quarterly results; MOSL results note (12-Aug-2026) for reported volume and the tax rate' } },
    { bullets: [
      rs(`**What went wrong:** ${Q1.inputInflation}`),
      rs(`**Pricing:** ${Q1.priceIncreasePct}.`),
      `**What went right:** fabric care +${Q1.segments.fabric.growthPct}% with volume +${Q1.segments.fabric.volumePct}%; revenue excluding Pril and Fa +${Q1.growthExPrilFaPct}%; e-commerce and quick commerce +25-30%; personal-care profit up. Net cash was about ₹${n0(BS.netCashQ1FY27)} cr after the final dividend.`,
      ...Q1.guidance.map(g => rs(`**Guidance:** ${g}.`)),
    ] },
    { callout: `**Why it matters:** this was the first quarter with both shocks: the input-cost spike and two months without Pril and Fa (their last sale was on 31-May-2026). Management cut advertising to ${Q1.adPct}% of sales and still lost ${n1(Q1.ebitdaMarginLyPct - Q1.ebitdaMarginPct)} points of EBITDA margin. Our FY27E margin of {{F.ebitdaMargin.0|pct}} needs the remaining three quarters to average ${n1(restMargin)}%: Q2 near Q1's level, then a clear recovery in H2 as cheaper inputs reach the P&L. That recovery is guided, not yet seen.` },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const treasuryGains = OI26.fairValueGains + OI26.profitOnSaleOfInvestments + OI26.fdInterest, grants = OI26.budgetarySupport + OI26.investmentSubsidy;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: cash-backed and debt-free; watch the switch to standalone accounts, a rising tax rate and ₹${n0(OI26.total)} cr of other income`,
  blocks: [
    { bullets: [
      rs(`**Standalone is now the only basis.** The last subsidiary (75% of Jyothy Kallol Bangladesh) was sold in 2025 and the annual report says the company had no subsidiary at 31-Mar-2026, so it reports standalone accounts only. ${CS.note} All history in this report and in the model is standalone.`),
      `**Profit is backed by cash.** Operating cash flow was ₹${n0(FY26.cfo)} cr in FY26 against EBITDA of ₹${n0(FY26.ebitda)} cr (${Math.round(FY26.cfo / FY26.ebitda * 100)}%) and net profit of ₹${n0(FY26.pat)} cr; capex was ₹${n0(FY26.capex)} cr. Receivables ₹${n0(BS.receivables)} cr and inventories ₹${n0(BS.inventories)} cr against payables ₹${n0(BS.payables)} cr: working capital is ~${Math.round((BS.receivables + BS.inventories - BS.payables) / FY26.revenue * 365)} days of sales.`,
      `**Other income is ${Math.round(OI26.total / FY26.pbt * 100)}% of pre-tax profit.** FY26 other income of ₹${n1(OI26.total)} cr (₹${n1(OI26.fy25Total)} cr in FY25): ₹${n1(treasuryGains)} cr from the treasury (fair-value gains ₹${n1(OI26.fairValueGains)} cr, profit on sale of investments ₹${n1(OI26.profitOnSaleOfInvestments)} cr, deposit interest ₹${n1(OI26.fdInterest)} cr) and ₹${n1(grants)} cr of government budgetary support and investment subsidy. We model a ${AS.treasuryYield[0]}% yield on opening cash and investments plus ₹${AS.otherIncome[0]} cr a year of support and subsidy: ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr.`,
      rs(`**Tax: the old-regime shelters are running out and the company is moving to the new regime.** It has been on the old regime (statutory ${TAX.statutoryPct}%) with tax-exempt profit from plants in incentive zones (tax effect ₹${n1(TAX.profitExemptTaxEffect)} cr in FY26) and minimum alternate tax (MAT) credit, which fell from ₹${n1(TAX.matCredit['Mar-24'])} cr (Mar-2024) to ₹${n1(TAX.matCredit['Mar-25'])} cr and ₹${n1(TAX.matCredit['Mar-26'])} cr (Mar-2026). The effective rate was ${TAX.fy25EffectivePct}% in FY25 and ${TAX.fy26EffectivePct}% in FY26 (${TAX.fy26ExPriorPeriodPct}% before ₹${n1(FY26.taxPriorPeriods)} cr of prior-period tax). ${TAX.guidance} Q1FY27 was ${TAX.q1fy27Pct}%. We use ${AS.taxRate[0]}% for FY27E and ${AS.taxRate[1]}% after.`),
      `**Goodwill.** ₹${n1(BS.goodwill)} cr on the standalone balance sheet, of which ₹${n1(BS.goodwillHenkel)} cr comes from the 2011 Henkel India purchase. Pril and Fa were licensed, not bought; whether their loss affects the goodwill test is a question for the FY27 audit. It is ${n1(BS.goodwill / BS.equity * 100)}% of net worth, so even a full write-off would not change the investment case; it would not touch cash.`,
      `**Contingent liabilities** for disputed taxes are ₹${n1(BS.contingentTax)} cr. Lease liabilities are ₹${n1(BS.leaseLiabilities)} cr; there is no bank debt.`,
    ] },
    { callout: '**Accounting flag: GREEN.** An unmodified audit (B S R & Co. LLP), profit that converts to cash, lean working capital (about five weeks of sales) and no debt. The moving parts (standalone basis, tax rate, treasury gains inside other income) are disclosed and we model each one explicitly. The undisclosed item is commercial, not accounting: what Pril and Fa earned.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founder's family owns ${OH.categories.promoters}% (Jun-2026): ${OH.promoters}. Foreign investors own ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% (mutual funds ${OH.named.mutualFundsTotal}%) and the public ${OH.categories.public}%. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest public holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...Object.entries(OH.named).filter(([k]) => !/Total/.test(k)).map(([k, v]) => [k, v.toFixed(2) + '%']), ['Foreign investors (all)', OH.categories.fii + '%'], ['Domestic institutions (all)', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (exchange filing; named holders via Trendlyne)' } },
  { callout: '**Our read:** the family stake has not moved since FY20 and nothing is pledged. Institutions have been sellers for two years while retail holders have grown from 1.50 lakh to 2.47 lakh: the shareholder base has become less patient as the stock fell. Nalanda (5.96%) is the one large long-term outside holder.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean audit, no pledge, almost no related-party dealings; but pay jumped as profit fell, and the Pril exposure was never quantified',
  blocks: [
    { p: rs(`Founder: ${PR.founder}. ${PR.cmd}. CFO: ${PR.cfo}. ${GV.board} Auditor: ${GV.auditor}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', `${GV.auditor}; unmodified opinion on the FY26 accounts.`, 'Low accounting risk.'],
      ['Board', 'Strong', rs(GV.board), 'Independent majority; the chair is also the managing director.'],
      ['Pay', 'Weak', rs(GV.pay), 'Pay moved against performance in FY26.'],
      ['Related parties', 'Strong', rs(GV.relatedParty), 'Nothing of concern.'],
      ['Pledge and capital allocation', 'Strong', `Pledge: ${GV.pledge}. Dividend ₹3.50 a share for three years (₹${n1(FY26.dividendPaid)} cr paid in FY26); ~₹${n0(BS.treasury)} cr of cash and investments at Mar-2026 with no stated use beyond "looking at" acquisitions.`, 'Disciplined so far; a large acquisition is the open risk.'],
      ['Disclosure', 'Moderate', rs(`The licences for Pril and Fa had a fixed term (JM Financial, 9-May-2026), yet the company has not disclosed the two brands' revenue or profit, before or after the exit. On the dispute, the filing of 15-Jun-2026 says the company will pursue legal remedies; the CFO said on 12-Aug-2026 the "matter is before the court". No court, claim or amount has been published.`), 'Investors must infer ~8% of revenue; we do, and label it.'],
      ['Employee stock plan', 'Strong', rs(GV.rsu) + '.', 'Immaterial dilution.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Annexure H, note 31, directors\' report, corporate governance report); exchange filing 15-Jun-2026; Q1FY27 call (12-Aug-2026); JM Financial (9-May-2026); Jun-2026 shareholding pattern' },
    { callout: '**Governance flag: AMBER** (matches the cover). Four of the seven areas are Strong: the audit, the board, related parties and the absence of any pledge. AMBER, not GREEN, for two reasons: the CMD\'s pay rose 59% and key-management commission rose about eightfold in a year when profit fell 10%; and a brand licence worth roughly 8% of revenue expired without investors having been told its size or terms.' },
  ],
};

const mo = ST.find(s => s.broker === 'Motilal Oswal'), jm = ST.find(s => s.broker === 'JM Financial');
const gap = (o, t) => Math.round((1 - o / t) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; FY26\'s ₹9.07 is not regained until FY28',
  blocks: [
    { p: `Revenue comes from the segment build (Fabric Care +${BL.growth.fabric.join('/')}%, Home Care excluding Pril +${BL.growth.home.join('/')}%, Personal Care excluding Fa +${BL.growth.personal.join('/')}%; Pril and Fa ₹${BL.prilFa[0]} cr in FY27 then nil): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(FY26.ebitdaMarginPct)}%, Q1FY27 ${Q1.ebitdaMarginPct}%): a weak FY27, most of the way back in FY28 as input costs ease and prices hold, and the FY26 level in FY29. Depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E), capex ₹${AS.capex.join(' / ')} cr, finance cost ₹{{F.interest.0|num}} cr a year (interest on leases), other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate.join(' / ')}%, payout ${AS.payout.join(' / ')}% (we hold the dividend at about ₹3.50 in FY27E). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company (standalone), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs broker estimates', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM EPS (₹)**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', '30-Sep-2026'] },
      ['Motilal Oswal EPS (₹)', n1(mo.eps.FY27E), n1(mo.eps.FY28E), '–', '12-Aug-2026'],
      ['JM Financial EPS (₹; before the Pril exit, not updated)', n1(jm.eps.FY27E), n1(jm.eps.FY28E), '–', '9-May-2026'],
      ['GAM revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', ''],
      ['Motilal Oswal revenue (₹ cr)', n0(mo.sales.FY27E), n0(mo.sales.FY28E), '–', ''],
      ['GAM EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Motilal Oswal EBITDA margin', mo.margin.FY27E + '%', mo.margin.FY28E + '%', '–', ''],
    ], source: `Broker notes as dated. ${D.consensus.note}` } },
    { callout: `Our revenue is the same as Motilal Oswal's to within 1%. Our EPS is ~${gap(F.eps[0], mo.eps.FY27E)}% lower for FY27E and ~${gap(F.eps[1], mo.eps.FY28E)}% lower for FY28E because we assume a slower margin recovery (FY27E ${n1(F.ebitdaMargin[0])}% vs ${mo.margin.FY27E}%; FY28E ${n1(F.ebitdaMargin[1])}% vs ${mo.margin.FY28E}%): Q1 was ${Q1.ebitdaMarginPct}%, the CFO expects Q2 close to it, and the company plans to raise advertising. On our numbers EPS falls ${Math.abs(Math.round((F.eps[0] / FY26.eps - 1) * 100))}% in FY27E and is ₹${n1(F.eps[2])} in FY29E, ${Math.round((F.eps[2] / FY26.epsFy25 - 1) * 100)}% above FY25's ₹${FY26.epsFy25}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
