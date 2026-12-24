// Capri Global Capital report, part 5: ownership, management and governance, forecasts vs the street, street view.
const X = require('./CGCL.ctx');
const { C, D, F, A, n0, n1, n2, pc, price, Q1, icici, tpMed, bvSep28, onSep28 } = X;
const OW = D.ownership, GV = C.governance, IE = icici.estimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter group held ${OW.promoterGroup}%, foreign investors ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). ${OW.trend} At 31-Mar-2026 the named holders above 5% were Capri Global Holdings (now Capri Global Ventures, promoter) 41.10%, Rajesh Sharma 18.82% and LIC 8.22%. Screener shows no promoter pledge.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Holders above 5%, 31-Mar-2026', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: `${OW.holdersNote}` } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an owner-operator with clean accounts, a thin bench and fast-moving targets',
  blocks: [
    { p: 'Rajesh Sharma, the founder, is Managing Director and, with his holding company, owns ~60%. The executive team named on the Q1FY27 call: Divya Sutar (President & Executive Director, Strategy), Kishore Lodha (CFO), Sanjeev Srivastava (Chief Risk Officer, joined ~2023). There is no chief executive below the MD. Joint auditors M S K A & Associates and Singhi & Co.' },
    { p: `On the Q1FY27 call an analyst said the company had seen a "fairly elevated level of leadership transitions" and "multiple CEOs churning". The MD replied that the business heads are long-serving, that the Head of Internal Audit, the CCO and the CFO "have been transferred" to the housing subsidiary because RBI rules require separate officers once it crossed ₹5,000 cr AUM, and: "There's no CEO position vacant. And there is no plan to bring any CEO." We record this as the company's account; we have not seen a list of departures.` },
    { verdicts: [
      ['Promoter alignment', 'Strong', 'Founder owns ~60% with no pledge; the stake fell only through the 2025 QIP dilution.', 'Incentives aligned with minorities on value; control is concentrated.'],
      ['Management depth', 'Moderate', 'No CEO by design; senior risk, finance and audit officers moved to the subsidiary in 2026; churn questioned on the call.', 'Key-person risk on the MD.'],
      ['Guidance discipline', 'Moderate', 'FY26 delivered (profit +98%); but the FY28 AUM target went ₹55,000 → ₹65,000 cr and the ROE target 16-18% → 19-21% within three months.', 'Ambition is rising faster than the book is seasoning; use our numbers, not the targets.'],
      ['Regulatory and audit record', 'Good', GV.regulatory, 'No red flag in our sources.'],
      ['Disclosure', 'Good', 'Segment AUM and yields, ECL stages, ROA tree, ALM and fee lines each quarter; no segment profit.', 'Better than many mid-sized NBFCs.'],
      ['Capital allocation', 'Moderate', 'Equity raised in 2023 (₹1,440 cr) and 2025 (₹2,000 cr), both well above book; dividend 2% of profit; gold build-out paid back fast.', 'Growth first; further raises likely over time.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; Q4FY26 and Q1FY27 calls; Screener.in' },
    { callout: '**Governance flag: AMBER.** Nothing in the accounts or the regulatory record worries us. The amber is for concentration: one founder sets strategy, there is no CEO, and targets have been raised quickly. That is a fine structure while things go well, and a risk when they do not.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: profit ${pc((F.pat[0] / A.pat[X.b] - 1) * 100)} in FY27E, then ${pc((F.pat[2] / F.pat[1] - 1) * 100)} to ${pc((F.pat[1] / F.pat[0] - 1) * 100)} a year; ROE above 20% by FY28E on rising leverage`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'On-book loans (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on loans (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. ${n2(F.shares)} cr shares throughout the forecast (no raise assumed); cost-to-income on the Screener basis (car-loan payouts gross).` } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr is close to the run-rate already achieved: Q1FY27 PAT of ₹${Q1.pat} cr annualises to ₹${n0(Q1.pat * 4)} cr, and the book is growing ~9-11% a quarter. It is above the ₹1,300 cr guided in May (not repeated in July). Growth after that comes from a larger book, a little more operating leverage and higher leverage on equity, partly offset by a slowly rising credit cost.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'ICICI Securities (30-Jul-2026)', 'Comment'], wide: [3], rows: [
      cmpRow('FY27E / FY28E PAT (₹ cr)', '{{F.pat.0|num}} / {{F.pat.1|num}}', `${n0(IE.patFY27)} / ${n0(IE.patFY28)}`, `GAM vs ICICI Securities: ${pc((F.pat[0] / IE.patFY27 - 1) * 100)} / ${pc((F.pat[1] / IE.patFY28 - 1) * 100)}`),
      cmpRow('FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${IE.epsFY27} / ${IE.epsFY28}`, 'Same share count (96.2 cr)'),
      cmpRow('FY27E / FY28E BVPS (₹)', '{{F.bvps.0|n1}} / {{F.bvps.1|n1}}', `${IE.bvpsFY27} / ${IE.bvpsFY28}`, ''),
      cmpRow('FY27E / FY28E ROE (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${IE.roeFY27} / ${IE.roeFY28}`, ''),
      cmpRow('FY27E / FY28E ROA (%)', '{{F.roa.0|pct}} / {{F.roa.1|pct}}', `${IE.roaFY27} / ${IE.roaFY28}`, 'Both on total assets'),
    ], source: 'ICICI Securities Q1FY27 result update (30-Jul-2026). It is the only broker estimate set we could read; no dated consensus was available to us (gap).' } },
    { callout: '**Where we differ:** very little in FY27E; in FY28E we are a few percent above ICICI Securities because we let the cost-to-income ratio keep falling as the 2026 branches mature and keep the yield near the Q1 level. Our biggest assumption is not in the P&L: we assume no new equity, so book per share grows with retained profit only.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: thin coverage, one dated note we could read, BUY ₹270 at 2.5x FY28E book',
  blocks: [
    { p: `Capri is a mid-cap with thin broker coverage. The note we could read in full and date before 30-Sep-2026 is ICICI Securities' retail research: BUY with a ₹${icici.tp} target (30-Jul-2026), "keeping multiple steady at ~2.5x FY28E BV", raised from ₹250 at 2.4x on 5-May-2026. Its FY28E book of ₹${IE.bvpsFY28} is close to ours ({{F.bvps.1|n1}}); 2.5x FY28E book is ≈${n1(onSep28(2.5))}x our Sep-28E book. The street median target is therefore ₹${n0(tpMed)}, from one broker (see gaps).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(([a, w], i) => [a, w, [
      'Agree: we model the higher AUM path but do not credit the 19-21% ROE target beyond what leverage delivers.',
      'Agree: the main risk in the bear case; Stage 2 rose ₹373 cr in gold in one quarter on a 4% price fall.',
      'Agree: we hold fees at the Q1 run-rate, below FY26.',
      'Partly agree: the transfers are explained by RBI rules; the absence of a CEO is a choice, not a vacancy, but it raises key-person risk.',
      'Agree: ~400 new branches in FY27 keep cost-to-income near 44-45% for 12-18 months (guidance).',
    ][i]]), source: 'ICICI Securities (May and Jul-2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
