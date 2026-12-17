// ABFRL report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./ABFRL.ctx');
const { C, D, F, A, AS, AJ, M, n0, n1, pc, b, Q1, BS, B25, CF, LS, mo, sq, fcfAfterLeases, SHARES } = X;
const GV = C.governance, OH = D.ownership, Q = M.quarterly, G = C.guidance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const neg = v => (v < 0 ? '−' : '') + n0(Math.abs(v));
const neg1 = v => (v < 0 ? '−' : '') + n1(Math.abs(v));
const yoy = (a, p) => `${a >= p ? '+' : '−'}${n1(Math.abs(a / p - 1) * 100)}%`;
const qi = l => Q.labels.indexOf(l), [i1a, i4, i1] = [qi('Q1FY26'), qi('Q4FY26'), qi('Q1FY27')];
const [s1a, s4, s1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];
const qr = (name, k, chg = true) => [name, neg(Q[k][i1a]), neg(Q[k][i4]), neg(Q[k][i1]), chg ? yoy(Q[k][i1], Q[k][i1a]) : ''];
const g = i => rs(G[i].text);
const OI = C.otherIncomeFY26;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue ${yoy(Q1.revenue, Q1.revenueLY)}, but the EBITDA margin fell to ${Q1.marginPct}% and the loss widened to ₹${n0(-Q1.pat)} cr; management still says FY27 losses will be lower`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      qr('Revenue', 'sales'), qr('EBITDA before other income', 'ebitda'),
      ['EBITDA margin', n1(Q.ebitda[i1a] / Q.sales[i1a] * 100) + '%', n1(Q.ebitda[i4] / Q.sales[i4] * 100) + '%', n1(Q.ebitda[i1] / Q.sales[i1] * 100) + '%', ''],
      ['EBITDA, company basis (incl. other income)', n0(s1a.segEbitda), n0(s4.segEbitda), n0(s1.segEbitda), yoy(s1.segEbitda, s1a.segEbitda)],
      qr('Depreciation', 'dep'), qr('Finance cost', 'interest'), qr('Loss before tax', 'pbt', false),
      { hl: true, cells: ['**Net loss, owners\' share**', `**${neg(Q.pat[i1a])}**`, `**${neg(Q.pat[i4])}**`, `**${neg(Q.pat[i1])}**`, ''] },
      ['Pantaloons like-to-like growth', s1a.pantLtl + '%', s4.pantLtl + '%', s1.pantLtl + '%', ''],
    ], source: 'Screener.in consolidated quarterly results; Q4FY26 presentation slide 9 (before the ₹83 cr derivative gain); Q1FY27 presentation slides 7-9' } },
    { bullets: [
      `**Growth:** revenue ${yoy(Q1.revenue, Q1.revenueLY)}. Pantaloons segment ${yoy(s1.pantRev, s1a.pantRev)} (like-to-like ${Q1.ltlPantaloons}%), ethnic ${yoy(s1.ethRev, s1a.ethRev)} (like-to-like ${Q1.ltlEthnic}%; TCNS retail ${Q1.tcnsRetailLtl}%, Tasva +${Q1.tasvaGrowth}%), TMRW ${yoy(s1.tmrwRev, s1a.tmrwRev)}, luxury ${yoy(s1.othRev, s1a.othRev)}. ${Q1.storesAdded} stores added.`,
      rs(`**What management said about the quarter:** ${Q1.call} (Q1FY27 call).`),
      `**Below EBITDA:** depreciation ₹${n0(Q1.dep)} cr (₹${n0(Q1.depLY)} cr) and finance cost ₹${n0(Q1.financeCost)} cr (₹${n0(Q1.financeCostLY)} cr) rose with new stores and debt; other income fell to ₹${n0(Q1.otherIncome)} cr (₹${n0(Q1.otherIncomeLY)} cr) as cash was used. Loss after tax ₹${n0(-Q1.pat)} cr (₹${n0(-Q1.patLY)} cr), of which ₹${n0(-Q1.patOwners)} cr for ABFRL's shareholders.`,
      `**Losses:** ${g(1).replace(/^Losses: /, '')} (Q1FY27 call).`,
      `**Cash:** ${g(0).replace(/^Cash: /, '')} (Q1FY27 call).`,
      `**Capex:** ${g(6)} (Q1FY27 and Q4FY26 calls).`,
    ] },
    { callout: `**Why it matters:** Q1 was a weak start to a year in which management has promised lower losses, 20%+ growth in ethnic wear and TMRW, and high-single-digit like-to-like growth at Pantaloons. All three were behind after one quarter, and the cost pressure is expected in Q2 and Q3. Motilal Oswal cut FY27-28E EBITDA by 4-6% after the result and Emkay cut its target from ₹80 to ₹70. Earnings momentum flag: RED.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: a clean audit, but EBITDA includes other income and one-off gains, and leases hide the rent',
  blocks: [
    { bullets: [
      `**Three EBITDA figures.** FY26: ₹${n0(C.fy26.ebitdaCo)} cr as the company reports it (with other income, the associate and a ~₹${n0(C.fy26.revaluationGain)} cr derivative gain), ₹${n0(C.fy26.ebitdaCoBeforeGain)} cr before that gain, and ₹${n0(C.fy26.operatingProfit)} cr before other income, which is what our model and Motilal Oswal use. Screener shows ₹702 cr; we use the annual-report lines.`,
      `**Ind AS 116.** Lease payments of ₹${n0(LS.payments)} cr in FY26 are replaced by depreciation on leased stores (₹${n0(C.depFY26.rou)} cr) and lease interest (₹${n0(C.financeCostFY26.leases)} cr), so EBITDA is before most of the rent. Rent still in costs: ₹${n0(C.fy26.rent)} cr.`,
      `**One-offs both years.** FY25: a ₹${n0(C.fy25.exceptional)} cr gain on revaluing the earlier stake in Goodview (Tarun Tahiliani), plus ~₹97 cr of demerger-related gain and ₹22 cr of derivative gain that the company excludes from its comparable EBITDA. FY26: a ₹${n0(-C.fy26.exceptional)} cr wage-code charge and the ~₹${n0(C.fy26.revaluationGain)} cr derivative gain.`,
      `**Other income is shrinking.** FY26 ₹${n0(OI.total)} cr: interest and fund gains ₹${n0(OI.interestIncome + OI.fundGains)} cr on cash that fell from ₹${n0(B25.cashAndLiquid)} cr to ₹${n0(BS.cashAndLiquid)} cr; ₹${n0(OI.amortisedCostInterest)} cr notional interest on security deposits; ₹${n0(OI.rouRetirementGain)} cr of gains on closing leases. We forecast ₹${AS.otherIncome.join(' / ')} cr.`,
      `**Losses shared with partners.** Of the FY26 loss of ₹${n0(-C.fy26.pat)} cr, ₹${n0(-C.fy26.nci)} cr fell on minority holders. Screener's net profit is before that split; our model uses the owners' share (₹${n0(-C.fy26.patOwners)} cr).`,
      `**Cash conversion.** Operating cash ₹${n0(CF.FY26.cfo)} cr against EBITDA of ₹${n0(A.ebitda[b])} cr (${Math.round(CF.FY26.cfo / A.ebitda[b] * 100)}%): inventory rose ₹${n0(BS.inventories - B25.inventories)} cr. After capex, leases and interest the outflow was ₹${n0(-fcfAfterLeases('FY26'))} cr.`,
      rs(`**Judgement areas.** ${GV.putOptions} ${GV.contingent}`),
    ] },
    { callout: `**Accounting flag: AMBER.** The audit opinion is unmodified (${GV.auditor.split(';')[0]}) and nothing suggests aggressive accounting. AMBER because the headline EBITDA includes other income and non-cash gains, goodwill and brands of ₹${n0(BS.goodwill + BS.otherIntangibles)} cr rest on impairment tests of loss-making businesses, and the put-option liability is an estimate.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Aditya Birla group owns ${OH.pattern.promoters}% (Jun-2026) through ${OH.promoterEntities.slice(0, 4).map(e => `${e.name} (${e.pct}%)`).join(', ')} and others (${OH.promoterSrc}). Foreign investors own ${OH.pattern.fii}%, domestic institutions ${OH.pattern.dii}% and the public ${OH.pattern.public}%; ${n0(OH.pattern.shareholders)} shareholders. ${OH.note}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake', 'As of'], wide: [0], rows: [
    ...OH.promoterEntities.map(e => [e.name + ' (promoter)', e.pct.toFixed(2) + '%', 'Mar-2026']),
    ['Promoter group total', OH.pattern.promoters + '%', 'Jun-2026'],
    ...OH.named.map(e => [e.name, e.pct ? e.pct.toFixed(2) + '%' : 'nil', `${e.asOf} (${e.prior}% a year earlier)`]),
    ['Foreign portfolio investors', OH.pattern.fii + '%', `Jun-2026 (${OH.trend.Jun25.fii}% in Jun-2025)`],
    ['Domestic institutions', OH.pattern.dii + '%', `Jun-2026 (${OH.trend.Jun25.dii}% in Jun-2025)`],
    ['Public and others', (OH.pattern.public + OH.pattern.others).toFixed(2) + '%', `Jun-2026 (public ${OH.trend.Jun25.public}% in Jun-2025)`],
  ], source: `${OH.promoterSrc.split(' (')[0]}; ${OH.namedSrc}; ${OH.pattern.src}` } },
  { callout: '**Our read:** the promoter stake fell from 55% in 2023 to 46.6% as new shares were issued (the TCNS merger and the 2025 placements; our inference from the share count), and has been flat since. Over the year to Jun-2026 the institutional percentages fell every quarter and the public category rose. We do not know who sold beyond the reported Flipkart block deals. A shrinking institutional register is consistent with the weak share price, not an independent signal.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A professional group company with a clean audit; a record of acquisitions funded by repeated equity raises',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. Auditor: ${GV.auditor} ${GV.kmpPay} ${GV.creditRating}`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', rs(GV.auditor), 'Low accounting risk; goodwill and put options are the judgement areas.'],
      ['Management', 'Moderate', 'Ashish Dikshit is Managing Director of both ABFRL and ABLBL; each business has its own chief executive (Pantaloons: Suraj Bahirwani).', 'Leadership shared with a sister listed company that also supplies Pantaloons.'],
      ['Related parties', 'Moderate', rs(GV.relatedParty), 'Disclosed and modest in size; worth tracking.'],
      ['Partners and minorities', 'Moderate', rs(GV.putOptions), 'A future cash call that sits outside net debt.'],
      ['Capital allocation', 'Weak', `₹${n0(C.capitalRaise.qip.amount + C.capitalRaise.preferential.amount)} cr of equity raised in 2025; net cash of ₹${n0(-B25.netDebtExLeasesCo)} cr at Mar-25 became net debt of ₹${n0(BS.netDebtExLeasesCo)} cr at Mar-26; goodwill ₹${n0(BS.goodwill)} cr; no acquired or new business yet earns its cost of capital on reported numbers.`, 'The main governance concern for a minority holder: dilution.'],
      ['Promoter commitment', 'Strong', `The promoter group put ₹${n0(C.capitalRaise.preferential.promoter.amount)} cr into the 2025 preferential issue; holding ${OH.pattern.promoters}%, steady since Mar-2025.`, 'Aligned, and able to fund.'],
      ['Disclosure', 'Strong', 'Quarterly segment revenue and EBITDA, like-to-like growth and store counts; the split of ethnic profit between designer and premium brands is not given.', 'Good for a company of this complexity.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (auditor\'s report, notes 21, 23, 24, 29, related parties); Q1FY27 and Q4FY26 calls; Q1FY27 presentation' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the audit or the disclosures worries us. AMBER for the capital-allocation record (acquisitions and new formats funded by equity, with losses still running), leadership shared with ABLBL, and the put options held by partners.' },
  ],
};

const moE = mo.estimates;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +${F.salesGrowth.map(v => Math.round(v)).join('% / +')}%, EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr, and a loss in every year to FY29E`,
  blocks: [
    { p: `Revenue comes from the segment build (see "What ABFRL does"). EBITDA before other income rises from ₹${n0(A.ebitda[b])} cr to ₹${n0(F.ebitda[2])} cr (margin ${n1(A.ebitda[b] / A.sales[b] * 100)}% to ${n1(F.ebitdaMargin[2])}%) as ethnic wear scales and TMRW's loss narrows. Capex including new store leases is ₹${F.capex.map(n0).join(' / ')} cr (cash capex ₹320 / 340 / 360 cr, net new leases ₹1,350 / 1,400 / 1,450 cr, and ₹100 cr a year of working capital). Depreciation is ${AS.depRateOnGrossBlock}% of gross block (₹${n0(F.dep[0])} cr in FY27E; Motilal Oswal ₹${n0(moE.fy27.dep)} cr); finance cost ₹${F.interest.map(n0).join(' / ')} cr (Motilal Oswal FY27E ₹${n0(moE.fy27.interest)} cr); other income ₹${F.otherIncome.map(n0).join(' / ')} cr.` },
    { p: `**Two limits of our model, both of which overstate the loss per share.** It books no tax credit on losses (the company booked ₹${n0(-C.fy26.tax)} cr in FY26 and ₹${n0(-Q1.tax)} cr in Q1FY27), and it has no line for the minority's share of losses (₹${n0(-C.fy26.nci)} cr in FY26). Our forecast "net profit" is therefore the loss before tax. With an ~11% tax credit and a minority share like FY26's, the FY27E loss to owners would be nearer ₹${n0(-(F.pbt[0] * 0.89 - C.fy26.nci))} cr (₹${n1(-(F.pbt[0] * 0.89 - C.fy26.nci) / SHARES)} a share) than ₹${n0(-F.pat[0])} cr. The valuation does not use earnings per share.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY25', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA before other income', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', values: [...A.interest, ...F.interest] },
      { name: 'Net profit (forecasts: before tax credit and minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex (forecasts incl. new leases and working capital)', ref: 'fin.capex' },
      { name: 'Net debt incl. leases', values: [...A.labels.map((l, i) => A.borrowings[i] - A.cash[i] - A.investments[i]), ...F.treasury.map(v => -v)] },
      { name: 'Net worth', values: [...A.netWorth, ...F.netWorth] },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs Motilal Oswal (10-Aug-2026), the only standing note with estimates we could read', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'GAM FY29E', 'MOSL FY29E'], rows: [
      ['Revenue (₹ cr)', ...[0, 1, 2].flatMap(i => [n0(F.sales[i]), n0(moE.salesBn[i] * 100)])],
      ['EBITDA before other income (₹ cr)', ...[0, 1, 2].flatMap(i => [n0(F.ebitda[i]), n0(moE.ebitdaBn[i] * 100)])],
      { hl: true, cells: ['**Net loss (₹ cr; GAM before tax credit and minorities, MOSL adjusted PAT)**', ...[0, 1, 2].flatMap(i => [`**${neg(F.pat[i])}**`, `**${neg(moE.adjPatBn[i] * 100)}**`])] },
      ['EPS (₹)', ...[0, 1, 2].flatMap(i => [neg1(F.eps[i]), neg1(moE.eps[i])])],
    ], source: 'Motilal Oswal 1QFY27 update (10-Aug-2026); GAM estimates. No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our revenue is ${pc((F.sales[1] / (moE.salesBn[1] * 100) - 1) * 100)} and our EBITDA ${pc((F.ebitda[1] / (moE.ebitdaBn[1] * 100) - 1) * 100)} against Motilal Oswal's for FY28E (${pc((F.ebitda[0] / (moE.ebitdaBn[0] * 100) - 1) * 100)} for FY27E): we are below it near term because Q1 was weak and costs are rising, and close to it by FY29E. Both sets of numbers show a loss in every year. Management has indicated FY29 as the year the portfolio becomes 'fully profitable'; neither we nor Motilal Oswal forecast a net profit by then.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
