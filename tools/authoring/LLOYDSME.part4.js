// Lloyds Metals report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs street.
const X = require('./LLOYDSME.ctx');
const { C, D, F, A, AS, SG, b, n0, n1, pc, ST } = X;
const Q = C.q1fy27, QC = Q.consolidated, G = C.guidance, GV = C.governance, SQ = SG.quarterly;
const q1p = SQ.find(q => q.q === 'Q1FY26'), q4 = SQ.find(q => q.q === 'Q4FY26');
const yoy = (a, p) => pc((a / p - 1) * 100);
const JM = ST.find(s => s.broker === 'JM Financial'), NO = ST.find(s => s.broker === 'Nomura'), IS = ST.find(s => s.broker === 'ICICI Securities'), CH = ST.find(s => s.broker.startsWith('Choice'));

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: a record quarter on every line; softer prices since',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY', 'QoQ'], rows: [
      ['Consolidated revenue', n0(q1p.consRevenue), n0(q4.consRevenue), n0(QC.revenue), yoy(QC.revenue, q1p.consRevenue), yoy(QC.revenue, q4.consRevenue)],
      ['Consolidated EBITDA', n0(q1p.consEbitda), n0(q4.consEbitda), n0(QC.ebitda), yoy(QC.ebitda, q1p.consEbitda), yoy(QC.ebitda, q4.consEbitda)],
      ['of which standalone LMEL', n0(q1p.saEbitda), n0(q4.saEbitda), n0(Q.standalone.ebitda), yoy(Q.standalone.ebitda, q1p.saEbitda), yoy(Q.standalone.ebitda, q4.saEbitda)],
      ['of which TEIPL (100%)', n0(q1p.teiplEbitda), '974*', n0(Q.teipl.ebitda), yoy(Q.teipl.ebitda, q1p.teiplEbitda), '–'],
      ['Copper EBITDA (US$ m)', '–', '–', String(Q.copper.ebitdaUsdM), '–', '–'],
      ['Finance cost', '15', '168', n0(QC.interest), '', yoy(QC.interest, 168)],
      { hl: true, cells: ['**Net profit (₹ cr, incl. minorities)**', '**652**', '**1,530**', `**${n0(QC.pat)}**`, `**${yoy(QC.pat, 652)}**`, `**${yoy(QC.pat, 1530)}**`] },
    ], source: 'Q1FY27 deck (10-Aug-2026) and results (11-Aug-2026); Screener.in for Q1FY26/Q4FY26 consolidated. *Q4FY26 TEIPL incl. other income.' } },
    { bullets: [
      `**Volumes:** ore produced ${Q.ironOre.prodMt} MT (+53%), sold ${Q.ironOre.salesMt} MT (+58%; run-rate above 2 MT a month); pellets ${Q.pellets.prodMt} MT made (second plant at full load within four months); DRI ${n0(Q.dri.salesKt)} kt sold (+133%).`,
      `**Margins:** standalone EBITDA margin 39.2% (+639 bps YoY and QoQ) on the pipeline savings, higher realisations and mix (value-added products 41% of revenue). TEIPL 24.6% (fuel). Copper −US$2.6 m.`,
      `**Balance sheet:** standalone net debt ₹${n0(Q.standalone.netDebtJun26)} cr; consolidated "around ₹19,000 cr" (CFO), much of it Chemaf's. Q1 standalone capex ₹${n0(Q.capexQ1)} cr.`,
      '**Since then (to 30-Sep):** the stock fell from ~₹2,100 (early Aug) to ₹1,884 after Nomura\'s downgrade and weaker ore and pellet prices (analysts on the call); no monthly volume data are published.',
    ] },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 11-Aug-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 volumes', `${G.fy27.ironOreMt} MT ore (+1.5 MT opening stock to sell), ${G.fy27.pelletMt} MT pellets, ${G.fy27.driKt} kt DRI, ${G.fy27.copperKt} kt copper; steel: ${G.fy27.steel}`],
      ['Margins and prices', '"These are structural margins and not cyclical ones"; but "I don\'t count any pricing ever as depressed or bullish ... pricing is impossible to predict" (MD)'],
      ['TEIPL', `${G.fy27.teiplMargin}; ${G.fy27.teiplGrowth}`],
      ['Capex', G.capex],
      ['Projects', G.projects],
      ['Copper', G.chemaf],
    ], source: 'Q1FY27 call transcript (filed 17-Aug-2026); Q1FY27 deck' } },
    { callout: `**Why it matters:** LMEL guides volumes and capex, not earnings. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr assumes Q2-Q4 at ~₹${n0((F.ebitda[0] - QC.ebitda) / 3)} cr a quarter vs ₹${n0(QC.ebitda)} cr in Q1: the monsoon quarter, softer prices and TEIPL\'s fuel costs, partly offset by volume growth.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: real cash from ore, but a related-party web and moving consolidation',
  blocks: [
    { bullets: [
      '**Consolidation changes the comparisons.** FY26 has TEIPL for nine months and copper for one quarter; FY27 has both for a full year. Year-on-year growth in consolidated numbers therefore flatters; we show standalone and TEIPL separately throughout.',
      `**Related-party loans and guarantees.** ${GV.relatedPartyLoans}. ${GV.corporateGuarantees}.`,
      `**Prior-period error at TEIPL.** ${GV.priorPeriodError}; FY26 EBITDA also carried a ₹64 cr fair-value loss on the same CCPS.`,
      `**Receivable under dispute.** ${GV.ntpc}.`,
      '**Cash conversion.** CFO was 66% of EBITDA in FY26 (Screener) as inventory and receivables built with the new businesses; FY23\'s ₹1,194 cr exceptional charge (arbitration award) was settled in 0% OFCDs, not cash.',
      '**Other income is small and partly a subsidy.** ₹128 cr in Q1FY27 (IPS incentive from Maharashtra plus interest); associates (Thriveni Pellets) added ₹33 cr. We forecast ₹' + AS.otherIncome.map(n0).join(' / ₹') + ' cr including associates.',
    ] },
    { callout: '**Accounting flag: AMBER.** The ore business produces real cash and the audit opinions are unqualified, but the group is hard to read: consolidation of related-party-built businesses mid-year, preference shares reclassified, loans and guarantees to related parties, a small audit firm and thin disclosure on the DRC companies.' },
  ],
};

const OW = D.ownership.jun26;
const ownership = base => ({ ...base, blocks: [
  { p: `Promoters own ${OW.promoters}% (Jun-2026): the Gupta family vehicles (Sky United, Crosslink Food and Farms, Lloyds Metals & Minerals Trading, Lloyds Enterprises and family members) and Thriveni Earthmovers (17.8%, controlled by B. Prabhakaran, LMEL's MD). Sunflag Iron and Steel holds 10.7% and Clover Media 3.4% (public category). Foreign funds own only ${OW.fii}% and domestic institutions ${OW.dii}%; ${n0(OW.shareholders)} shareholders hold the rest (${OW.public}%). Real free float is ~20-23%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (31-Mar-2026)', head: ['Holder', 'Category', 'Stake'], wide: [0], rows: C.topHoldersMar26.map(([h, c, p]) => [h, c, p.toFixed(2) + '%']), source: 'AR FY26 (top ten shareholders); Jun-2026 categories from Screener.in' } },
  { callout: '**Our read:** two promoter groups (the Gupta family and the Thriveni founder) control the company and sit on both sides of several transactions (TEIPL, Thriveni Pellets, mining contracts). Low institutional ownership and a thin float help explain both the stock\'s 170x rise since 2021 and its volatility.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: capable operators, but too many related-party transactions',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. Statutory auditor: ${GV.auditor}.` },
    { verdicts: D.governance.rows.map(([a, ev, v]) => [a, { GREEN: 'Good', AMBER: 'Watch', RED: 'Weak' }[v], ev, v === 'RED' ? 'The biggest governance risk: value can move between the listed company and the promoters.' : v === 'AMBER' ? 'Needs watching.' : 'Fine.']), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, auditor report, notes); company decks and calls' },
  ],
};

const gap = (g, s) => Math.round((g / s - 1) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; EBITDA near the street\'s low end',
  blocks: [
    { p: `Revenue and EBITDA are the sum of the parts: ferrous (the volume x price build above), TEIPL (${AS.segments[1].growth.map(n1).join(' / ')}% growth at ${AS.segments[1].marginPct.join(' / ')}% margins), copper (${AS.segments[2].marginPct.join(' / ')}% margins on ~8.5 / 25 / 45 kt) and the inter-company elimination. Capex ₹${AS.capex.map(n0).join(' / ₹')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; finance cost ₹${AS.interest.map(n0).join(' / ₹')} cr (rising as projects commission and capitalisation stops); tax 28% plus a rising minorities' share (${AS.taxRate.join(' / ')}% of PBT in total).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'JM', 'Nomura', 'I-Sec', 'GAM FY28E', 'JM', 'Nomura', 'I-Sec'], rows: [
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**{{F.ebitda.0|num}}**', n0(JM.ebitda.FY27E), n0(NO.ebitda.FY27E), n0(IS.ebitda.FY27E), '**{{F.ebitda.1|num}}**', n0(JM.ebitda.FY28E), n0(NO.ebitda.FY28E), n0(IS.ebitda.FY28E)] },
      ['GAM EBITDA vs broker', '', pc(gap(F.ebitda[0], JM.ebitda.FY27E)), pc(gap(F.ebitda[0], NO.ebitda.FY27E)), pc(gap(F.ebitda[0], IS.ebitda.FY27E)), '', pc(gap(F.ebitda[1], JM.ebitda.FY28E)), pc(gap(F.ebitda[1], NO.ebitda.FY28E)), pc(gap(F.ebitda[1], IS.ebitda.FY28E))],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(JM.eps.FY27E), n1(NO.eps.FY27E), n1(IS.eps.FY27E), '{{F.eps.1|n1}}', n1(JM.eps.FY28E), n1(NO.eps.FY28E), n1(IS.eps.FY28E)],
      ['Standalone / ferrous EBITDA (₹ cr)', n0(X.segE('ferrous')[0]), '–', '9,557*', '–', n0(X.segE('ferrous')[1]), '–', '10,073*', '9,276'],
    ], source: `JM Financial and Nomura (11-Aug-2026), I-Sec (12-Aug-2026); Choice standalone EBITDA ₹${n0(CH.ebitda.FY27E)} / ₹${n0(CH.ebitda.FY28E)} cr. *Nomura "core business" (mining + steel segments). I-Sec's EPS looks inconsistent with its own EBITDA and is shown as published.` } },
    { callout: `Our EBITDA is within the street's range for FY27 and at its low end for FY28 (FY28E ₹{{F.ebitda.1|num}} cr vs ₹${n0(JM.ebitda.FY28E)}-${n0(NO.ebitda.FY28E)} cr), mainly on pellet volumes and prices and on copper. EPS is ~15-20% below JM and Nomura because we charge more depreciation and interest as the steel mill, pipelines and Chemaf commission, and deduct a rising minorities' share. Net profit grows ~${Math.round((Math.pow(F.pat[2] / A.pat[b], 1 / 3) - 1) * 100)}% a year over FY26-29E, slower than EBITDA.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
