// Bikaji Foods report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./BIKAJI.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, OI26, FY26, Q1, BS, PLI, sq, ST } = X;
const G = C.guidance, GV = C.governance, PR = C.profile;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Q1.revenueGrowthPct}%, volume +${Q1.volumeGrowthPct}%, EBITDA margin down to ${Q1.ebitdaMarginPct}% in a disrupted quarter`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n1(Q1.revenueLy), n0(q4.revenue), n1(Q1.revenue), yoy(Q1.revenue, Q1.revenueLy)],
      ['Volume (tonnes)', '–', '–', n0(Q1.volumeTonnes), `+${Q1.volumeGrowthPct}%`],
      ['Gross margin', Q1.grossMarginLyPct + '%', '–', Q1.grossMarginPct + '%', `${Math.round((Q1.grossMarginPct - Q1.grossMarginLyPct) * 100)} bp`],
      ['EBITDA (incl. PLI)', n1(Q1.ebitdaLy), n0(q4.ebitda), n1(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaLy)],
      ['EBITDA margin', Q1.ebitdaMarginLyPct + '%', n1(q4.marginPct) + '%', Q1.ebitdaMarginPct + '%', `${Math.round((Q1.ebitdaMarginPct - Q1.ebitdaMarginLyPct) * 100)} bp`],
      ['EBITDA margin excluding PLI', '–', '–', Q1.ebitdaMarginExPliPct + '%', `PLI ₹${Q1.pli} cr`],
      { hl: true, cells: ['**Net profit (owners)**', `**${n1(Q1.patLy)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patLy)}**`] },
      ['EPS (₹)', '2.39', n1(q4.eps), String(Q1.eps), ''],
    ], source: 'Q1FY27 presentation (5-Aug-2026) and call (6-Aug-2026); Screener.in consolidated quarterly results; Emkay 7-Aug-2026 (ex-PLI margin)' } },
    { bullets: [
      rs(`**What went wrong:** ${Q1.disruption}`),
      rs(`**Costs and prices:** ${Q1.costs}`),
      `**What went right:** ethnic snacks +${Q1.categories.ethnic[2]}%, western +${Q1.categories.western[2]}%, focus states +${Q1.geography.focus[2]}%, The Hazelnut Factory +${Q1.retail.growthPct}%; ${n0(Q1.outletsAdded)} direct outlets added in the quarter. Sweets (+${Q1.categories.sweets[2]}%) and papad (${Q1.categories.papad[2]}%) were weak; exports fell ${Math.abs(Q1.geography.exports[2])}%.`,
      rs(`**FY27 guidance:** revenue growth ${G.revenueFY27}; EBITDA margin ${G.ebitdaFY27}; medium term ${G.ebitdaMedium}. ${G.pricing}. Capex ${G.capexFY27}.`),
      rs(`**New businesses:** ${G.bakery}; Nepal: ${G.nepal}; ${G.bhujiaSecondPlant}.`),
    ] },
    { callout: '**Why it matters:** the quarter showed the business is resilient (volume still +7.7% with six disrupted weeks) but also that margins are hostage to costs: two price rises did not stop a 130 bp fall in EBITDA margin. Management\'s >15% revenue guidance for FY27 needs ~16% growth in the next three quarters; we model 14.5% for the year.' },
  ],
};

const pliShare = y => Math.round(PLI.byYear['FY' + (y - 2000)] * 0.74 / A.pat[A.labels.indexOf('FY' + (y - 2000))] * 100);
const cfoEb = A.cfo[b] / A.ebitda[b] * 100, cfoEb25 = A.cfo[b - 1] / A.ebitda[b - 1] * 100;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: clean audit and real cash, but a government incentive that was ${pliShare(2026)}-${pliShare(2024)}% of profit in FY24-26 is about to end`,
  blocks: [
    { bullets: [
      `**PLI sits inside revenue and EBITDA.** The incentive (₹${n0(PLI.byYear.FY24)} cr FY24, ₹${n0(PLI.byYear.FY25)} cr FY25, ₹${n0(PLI.byYear.FY26)} cr FY26) is booked as other operating revenue, so it flows straight to EBITDA: after tax (at 26%) it was ~${pliShare(2024)}% of FY24 profit, ~${pliShare(2025)}% of FY25's and ~${pliShare(2026)}% of FY26's. It ends after FY27. We treat it as part of earnings while it lasts (it has been paid every year of our valuation window) and show EPS without it.`,
      `**Owners' profit vs group profit.** The Hazelnut Factory (49% owned) and Ariba Foods (55%) are consolidated; minority holders bore a ₹${n1(-FY26.nci)} cr loss in FY26, so owners' profit (₹${n1(FY26.patOwners)} cr) was above group profit (₹${n1(FY26.patGroup)} cr). Screener's headline profit row is group profit; the model uses owners' profit (EPS ₹${FY26.eps}).`,
      `**Cash conversion is reasonable.** Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 against EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(cfoEb)}%; FY25 ${Math.round(cfoEb25)}%); inventory and receivables are each ~2 weeks of sales.`,
      `**Other income is mostly interest.** FY26 other income ₹${n1(OI26.total)} cr: bank-deposit interest ₹${n1(OI26.depositInterest)} cr, interest on loans to contract manufacturers ₹${n1(OI26.loanInterest)} cr, grants ₹${n1(OI26.grants)} cr, FX gains ₹${n1(OI26.fx)} cr and write-backs ₹${n1(OI26.writeBacks)} cr. We forecast ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr as cash builds.`,
      `**One-offs:** an exceptional loss of ₹${n1(-FY26.exceptional)} cr in FY26 (fire at a partner plant); FY25 was restated for the Vindhyawasini merger; category and volume figures have been restated twice (see Data notes).`,
      `**Tax** ${n1(FY26.tax / FY26.pbt * 100)}% of PBT in FY26 (statutory 25.17%); we use ${AS.taxRate[0]}%.`,
    ] },
    { callout: '**Accounting flag: GREEN.** Unmodified audit by two joint auditors, profit backed by cash, lean working capital. The PLI is disclosed clearly; its end is a forecasting issue, not an accounting one, and we handle it in Predictability and in the forecasts.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Agarwal family (${OH.promoters}) owns ${OH.categories.promoters}% (Jun-2026). Domestic institutions own ${OH.categories.dii}% (mutual funds ${OH.named.mutualFundsTotal}%), foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}%. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...Object.entries(C.shareholdingJun26.named).filter(([k]) => !/Total/.test(k)).map(([k, v]) => [k, v.toFixed(2) + '%']), ['Foreign portfolio investors (all)', OH.categories.fii + '%'], ['Domestic institutions (all)', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (exchange filing; named holders via Trendlyne)' } },
  { callout: '**Our read:** a 74% family stake aligns the owners with minority holders, but 58% of the company now sits in the late founder\'s name and his HUF. How that is settled among the heirs, and whether any of it is sold, is the main ownership question for the next year. Nothing has been announced.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean audit and no pledge; high pay, related-party sales, loans to contract makers and a new CMD',
  blocks: [
    { p: rs(`Management: ${PR.management.cmd}; ${PR.management.wtd}; CFO ${PR.management.cfo}; COO ${PR.management.coo}. Board: ${PR.management.nonExec}; independent directors ${PR.management.independents.join(', ')} (AR FY26). Auditors: ${GV.auditors}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditors + '.', 'Low accounting risk.'],
      ['Succession and family', 'Moderate', 'The founder died on 23-Apr-2026; his son Deepak Agarwal became CMD and Shweta Agarwal is whole-time director; the CFO and COO named in AR FY26 (Jul-2026) are unchanged.', 'Continuity is likely; the estate settlement is still open.'],
      ['Pay', 'Weak', `Key managers were paid ₹${n1(GV.kmpPayFY26)} cr in FY26 (₹${n1(GV.kmpPayFY25)} cr in FY25); the CMD's pay was ${Math.round(GV.cmdPayRatioToMedian)}x the median employee and rose ${GV.cmdPayRisePct}%.`, `High for a company with ₹${n0(FY26.patOwners)} cr of profit (~${n1(GV.kmpPayFY26 / FY26.patOwners * 100)}% of it).`],
      ['Related parties', 'Moderate', rs(GV.relatedParties), 'Small, but the Haldiram family links need watching.'],
      ['Loans and guarantees', 'Moderate', rs(`${GV.loans} A ₹59 cr guarantee was approved for JBDSPL and ₹5 cr for Bhujialalji.`), 'Supports the supply chain; adds credit risk outside the group.'],
      ['Tax dispute (alleged)', 'Moderate', rs(GV.gstNotice.wording), `Contingent liabilities total ₹${n1(GV.contingentTotal)} cr; immaterial to value.`],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report Annexure VI, notes 8, 36, 37; independent auditors\' report); Q4FY26 and Q1FY27 calls; company announcements' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the audit worries us and the promoters have pledged nothing. AMBER for high and rising executive pay, related-party dealings with family-linked companies, loans and guarantees to contract manufacturers and small acquired companies, and a leadership change that is only five months old.' },
  ],
};

const em = ST.find(s => s.broker === 'Emkay Global' && !s.stale), hs = ST.find(s => /HSIE/.test(s.broker)), jm = ST.find(s => s.broker === 'JM Financial');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, below the brokers because we take out the PLI in FY28',
  blocks: [
    { p: `Revenue comes from the category build (ethnic +${AS.businessLines.growth.ethnic.join('/')}%, western +${AS.businessLines.growth.western.join('/')}%, retail +${AS.businessLines.growth.retail.join('/')}%, PLI ₹50 cr in FY27 then nil): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: FY27 at the bottom of the 13-13.5% guidance after Q1; FY28 loses ~${n1(PLI.byYear.FY27E / F.sales[0] * 100)} points of PLI (ex-PLI FY27E ${n1(X.exPli.FY27)}%) and wins back ~${n1(F.ebitdaMargin[1] - X.exPli.FY27)} through price, mix and fuller plants; FY29 +${n1(F.ebitdaMargin[2] - F.ebitdaMargin[1])} point. Depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr FY27E), capex ₹${AS.capex.join(' / ')} cr, finance cost ₹{{F.interest.0|num}} cr a year, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. We do not deduct minority interests in the forecasts (they were a small loss in FY26). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs broker EPS (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', '30-Sep-2026'] },
      ['Emkay Global', n1(em.eps.FY27E), n1(em.eps.FY28E), n1(em.eps.FY29E), '7-Aug-2026'],
      ['HDFC Securities', n1(hs.eps.FY27E), n1(hs.eps.FY28E), n1(hs.eps.FY29E), '7-Aug-2026'],
      ['JM Financial (before Q1FY27)', n1(jm.eps.FY27E), n1(jm.eps.FY28E), '–', '28-Mar-2026'],
    ], source: 'Broker notes as dated. MOSL\'s EPS (6-Aug-2026) was not in the text we could read; no dated consensus EPS was verified.' } },
    { callout: `Our FY27E is ~${Math.round((1 - F.eps[0] / em.eps.FY27E) * 100)}% below Emkay's and ~${Math.round((1 - F.eps[0] / hs.eps.FY27E) * 100)}% below HSIE's; our FY28E is ~${Math.round((1 - F.eps[1] / em.eps.FY28E) * 100)}% below both, because we assume the PLI is not fully replaced in the first year without it. By FY29E the gap is ~${Math.round((1 - F.eps[2] / hs.eps.FY29E) * 100)}-${Math.round((1 - F.eps[2] / em.eps.FY29E) * 100)}%. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
