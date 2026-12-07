// Siemens report, part 4: Q1FY27 and outlook, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./SIEMENS.ctx');
const { C, D, F, A, AS, n0, n1, pc, SQ, b, sd, Q1, A26, segRev, eps27rec } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const P18 = C.p18m, LV = C.lvm, R = C.royalty, G = C.governance;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +15%, orders +16.5%, EBITDA margin down to 9.1%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, continuing operations)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), pc((q1.rev / q0.rev - 1) * 100)],
      ['EBITDA (Screener)', n0(q0.ebitda), n0(q1.ebitda), pc((q1.ebitda / q0.ebitda - 1) * 100)],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `${n0((q1.opm - q0.opm) * 100)}bp`],
      ['Sum of segment results (EBIT)', n0(q0.segResult), n0(q1.segResult), pc((q1.segResult / q0.segResult - 1) * 100)],
      ['Profit from continuing operations', '423', n0(Q1.patCont), pc((Q1.patCont / 423 - 1) * 100)],
      { hl: true, cells: ['**Reported net profit (incl. the motors gain)**', '**423**', `**${n0(Q1.pat)}**`, '**one-off**'] },
      ['New orders', '5,431', n0(Q1.orders), pc(Q1.ordersYoY)],
      ['Order backlog (30-Jun)', '~42,580', n0(Q1.orderBook), '+9.6%'],
    ], source: 'Screener.in (quarters); Q1FY27 segment results; PL Capital (12-Aug-2026) and MOSL (11-Aug-2026) for orders, backlog and adjusted profit' } },
    { bullets: [
      `**Growth was broad.** SI +${n1((q1.siRev / q0.siRev - 1) * 100)}%, Mobility +${n1((q1.moRev / q0.moRev - 1) * 100)}% (rolling stock), DI +${n1((q1.diRev / q0.diRev - 1) * 100)}%.`,
      `**Margins were not.** Gross margin ${Q1.grossMargin}% (30.6% a year earlier, PL); other expenses +53% (PL). SI EBIT ${n1(q1.siMargin)}% (13.4%), DI ${n1(q1.diMargin)}% (10.8%); Mobility ${n1(q1.moMargin)}% helped by a ₹${Q1.oneOffMobilityCr} cr one-off. PL puts adjusted EBITDA at 8.4%.`,
      `**The motors gain.** Profit before tax from the discontinued Low Voltage Motors business was ₹${n0(LV.q1PbtDiscontinuedCr)} cr in Q1FY27, ~₹${n0(LV.gainAfterTaxCr)} cr after tax (provisional). We exclude it from the EPS we value (FY27E ₹${n1(eps27rec)} without it, ₹{{F.eps.0|n1}} reported).`,
      `**Outlook (Q6 call, 28-May-2026; no numeric guidance).** ${C.guidance.replace(/^No numeric guidance\. Q6 call \(28-May-2026\): /, '')}`,
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audits, messy periods, weak cash conversion',
  blocks: [
    { exhibit: { type: 'table', title: 'What sits between operating profit and reported profit (18 months to Mar-2026, ₹ crore)', head: ['Item', '₹ crore', 'Comment'], wide: [2], rows: [
      ['Profit before tax, continuing operations', n0(P18.pbtCont), 'After the items below'],
      ['Interest income', n0(P18.interestIncome), '~24% of continuing PBT; earned on cash, deposits and ICDs with Siemens Financial Services'],
      ['Demerger and separation costs', n0(-P18.demergerCostsCr), 'One-off; ~₹3 cr in Q1FY27'],
      ['New labour codes (exceptional)', n0(-P18.labourCodeCr), 'One-off, Dec-2025 quarter'],
      ['Profit from discontinued operations (Energy to Feb-2025, motors)', n0(P18.patDisc), 'Not in our forecasts; the motors gain comes in Q1FY27'],
      { hl: true, cells: ['**Cash from operations (18 months)**', `**${n0(P18.cfo)}**`, '**Against ₹2,754 cr of reported profit**'] },
    ], source: 'AR 2024-26 (consolidated statements; notes 36, 40.1, 47)' } },
    { bullets: [
      '**Periods are hard to compare.** One 18-month year, two discontinued businesses and restated quarters (each later filing re-presents the earlier ones). We rebuilt FY26 from the latest restated quarters; Screener\'s Sep-2025 revenue and operating cash do not tie to the company\'s own 12-month figures (see conflicts).',
      `**Cash conversion is the weak spot.** Operating cash was ₹${n0(C.cash12mSep25.cfo)} cr in the 12 months to Sep-2025 and −₹${n0(-P18.cfo)} cr over the 18 months to Mar-2026; receivables and contract assets absorbed most of it. Locomotive milestones explain part; we want to see it reverse in H1FY27.`,
      `**Related parties are large.** Imports, exports, contract manufacturing, licence fees (₹${R.fees18mCr} cr), guarantees, commodity hedging and ₹837 cr of deposits with group companies. Pricing follows the Siemens transfer-pricing policy and is reviewed externally (AR); minority holders cannot see the margins. MOSL lists related-party pricing as a key risk.`,
      `**Audit.** ${G.auditor}; unmodified opinion on the 18-month accounts.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests aggressive accounting, and the auditor is Price Waterhouse. But reported profit for the last two years has been a mix of continuing and discontinued businesses and one-offs, about a quarter of pre-tax profit is interest on cash, operating cash has lagged profit badly, and a large share of costs and prices is set inside the Siemens group.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Siemens group owns 75.0% (Jun-2026): Siemens International Holding B.V. 52.78%, Siemens AG 18.00%, Siemens Metals Technologies 3.30% and Siemens Energy Holdco 0.93% (Mar-2026). That is the most promoters may hold under SEBI's minimum public float rule, so the parent cannot buy more without a delisting offer. Domestic institutions held ${OH.categoriesPct.dii}% and foreign investors ${OH.categoriesPct.fii}% at Jun-2026, individuals and others ${OH.categoriesPct.public}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders. LIC (2.11%) and NPS Trust (1.58%) are the largest outside holders.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([nm, p]) => [nm, `${p.toFixed(2)}%`]), source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: competent management and a clean audit, run inside the Siemens group',
  blocks: [
    { verdicts: [
      ['Board', 'Adequate', `${G.board}.`, 'Three independents of nine meets the one-third minimum for a non-executive chairman who is not from the promoter group; an independent director (Shyamak Tata) chairs the Audit and Nomination committees.'],
      ['Audit and accounts', 'Good', `${G.auditor}.`, 'Clean opinions; but periods and restatements make the numbers hard to follow.'],
      ['Related-party dealings', 'Watch', G.rpt, 'The parent sets transfer prices, licence fees and the terms of disposals (motors sold to a third party after the parent sold its global motors arm).'],
      ['Capital allocation', 'Adequate', 'No debt, little capex, 16-25% payout; cash parked in bank deposits and group ICDs; LVM sold at 50x EBITDA.', 'Conservative; returns diluted by idle cash.'],
      ['Pay', 'Fair', `MD & CEO pay ${G.mdPayRatio}.`, 'Not excessive for a company of this size.'],
      ['Disclosure', 'Good', 'Quarterly calls and presentations, segment data, order intake and backlog.', 'Better than most capital-goods peers; no guidance.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR 2024-26 (corporate governance report, AGM notice); company presentations; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ~14% a year, EBITDA margin back to ${n1(F.ebitdaMargin[2])}% by FY29E, below the street`,
  blocks: [
    { p: `We forecast revenue and EBIT by segment (Smart Infrastructure, Mobility, Digital Industries, Others, less eliminations), add back depreciation to reach EBITDA, then depreciation at ${AS.depRateOnGrossBlock}% of gross block on ₹${AS.capex[0]} cr a year of capex, interest income at ${AS.treasuryYield[0]}% on net treasury (incl. the ICDs), lease interest of ~₹${AS.interest[0]} cr, tax at ${AS.taxRate[1]}% (a blended ${AS.taxRate[0]}% in FY27E because of the motors gain) and a ${AS.payout[0]}% payout. FY27E reported profit includes the ~₹1,800 cr motors gain after tax; we value EPS without it. Every assumption is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'Sep24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (FY27E incl. motors gain)', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net treasury)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Sep24/Sep25 are September years; FY26 Apr-Mar (cash flow: 18 months).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research** (FY27E before the motors gain)', n1(eps27rec), '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'MOSL (11-Aug-2026), PL Capital (12-Aug-2026), ICICI Direct (13-Aug-2026); adjusted EPS' } },
    { callout: `**Why we are below the street:** our revenue is close to MOSL's (FY27E ₹{{F.sales.0|num}} cr vs ₹20,661 cr) but our EBITDA margin is lower ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} vs MOSL's 11.4% / 12.6% and PL's 11.4% / 12.8%) because Q1FY27 started at 9.1% and price increases have not stuck, and our interest income (₹{{F.otherIncome.1|num}} cr in FY28E) is built on today's treasury at ${AS.treasuryYield[0]}%, below MOSL's ₹736 cr. If SI margins return to 13%+ in FY28, our EPS would be close to the street's.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
