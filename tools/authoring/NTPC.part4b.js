// NTPC report, part 4b: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./NTPC.ctx');
const { F, n0, n1, n2, pc1, price, eps, epsSep28, HPB, HCORE, rating, buyBelow, sellAbove, SENSV, NGROWS, B0, medTp, coreImplied, coreAt, AS, OPS, STD, EPS26ADJ, SH } = X;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';
const pt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / SH; // 1 pt of FY28E EBITDA margin, ₹ per share after tax and minorities

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run regulated utility with a listed renewables stake, priced about right; ${rating} on the house rule, with two flags`,
  blocks: [
    { callout: `**What you are buying:** ~${n1(X.CAP.groupJun26 / 1000)} GW of mostly coal plants earning a regulated ~15.5% on their equity whether or not they run, paid by states that now pay on time; a pipeline that should grow regulated equity ~7-8% a year; 89% of a listed renewables company worth ₹${n0(B0.ngelMkt)} cr at market; and long-dated options in nuclear and storage. EPS before one-offs grows ~7% a year in our model (₹${n1(EPS26ADJ)} in FY26 to ₹${n1(eps[2])} in FY29E); the dividend yield is ~${n1(F.dps[0] / price * 100)}%.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n2(X.pbNow.NTPC.cur)}x latest book. Take out NGEL at market less 20% and the core is priced at ~${n2(coreImplied)}x Sep-28E core book, below our ${n2(B0.mult)}x and its own median of ${n2(HCORE.med)}x since NGEL listed. The street's median target (₹${n0(medTp)}) needs ~${n2(coreAt(medTp))}x, above anything the core has traded at since NGEL listed (high ${n2(HCORE.max)}x). Our {{dcf.tp|inr}} needs only the house multiple and our earnings.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Thermal units commissioned on schedule (Patratu U3, Talcher-III, Lara-II)', 'Medium-high', 'CEA monthly commissioning data; quarterly capacity added'],
      ['NGEL delivers ~8 GW a year as transmission frees up', 'Low-medium', 'Quarterly NGEL commissioning; firm connectivity share (57% for FY27)'],
      ['Coal PLF stays above 75% (incentives return)', 'Medium', `Monthly PLF (FY26 ${OPS.coalPlfPct.FY26}%, Q1FY27 ${OPS.coalPlfPct.Q1FY27}%)`],
      ['CERC keeps a 15.5% base return for 2029-34', 'Medium', 'Draft tariff regulations (due before FY30)'],
      ['A clear plan for NTPC\'s equity in NGEL', 'Medium', 'Size and price of any infusion (limit raised to ₹20,000 cr)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['CERC trims the allowed return or tightens norms in the 2029-34 regulations', 'Low-medium', 'Every 1 pt off the 15.5% base return cuts standalone profit by ~₹900-950 cr (~₹1 of EPS)'],
      ['The technical minimum for coal plants cut from 55% to 40% without full compensation', 'Medium', 'Lower PLF and efficiency losses on part-load; incentives fall further'],
      ['NGEL\'s share price falls (it trades at ~4x book on ~3% ROE)', 'Medium', `Each 10% is ~₹${n1(B0.ngel / 10)} a share of our target; at NTPC\'s core multiple on NGEL\'s book the target would be ₹${n0(NGROWS[2].v)}`],
      ['Capex overruns or delays (nuclear, hydro, pumped storage)', 'Medium', 'CWIP earns nothing until commissioning; cost and time overruns can be disallowed in tariffs'],
      ['State payment discipline slips again', 'Low', `Receivable days ${OPS.receivableDays.FY26} today (FY26) vs ${OPS.receivableDays.FY25} in FY25`],
      ['Margin misses our path', 'Medium', `Each 1 pt of FY28E EBITDA margin is ~₹${n1(pt)} of EPS; bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research. The return sensitivity uses standalone regulated equity of ~₹94,600 cr (Mar-26).' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026, near its 52-week low.`,
      `**Two flags, either side:** with no sector adjustment (the brief's rough ~0% read) the core is ${SENSV[5].m} and the target ₹${n0(SENSV[5].v)} (BUY); on the ex-NGEL core's own history since NGEL listed it is ${SENSV[2].m} and ₹${n0(SENSV[2].v)} (SELL). The rule sits between them.`,
      `**What would change our mind:** a slower Q2-Q3FY27 (PLF back near 70%, units slipping) would cut earnings; an NGEL equity raise at a low price, or a tougher draft of the 2029-34 tariff rules, would cut the multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Standalone regulated equity', v: `₹${n0(X.RE.standalone.FY26)} cr`, d: `consolidated ₹${n0(X.RE.consolidated.FY26)} cr (FY26)` },
      { k: 'EPS before one-offs, FY26', v: `₹${n1(EPS26ADJ)}`, d: `reported ₹${n1(X.REP[2026])}` },
      { k: 'NGEL stake (less 20%)', v: `₹${n1(B0.ngel)}/share`, d: `${Math.round(B0.ngel / price * 100)}% of the price` },
      { k: 'Core multiple', v: `${n2(B0.mult)}x`, d: `market ~${n2(coreImplied)}x; street ~1.9-2.3x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CERC', 'Central Electricity Regulatory Commission: sets tariffs for central generators like NTPC, in five-year periods (now 2024-29).'],
      ['Regulated equity', 'The equity part (up to 30%) of a plant\'s approved cost, on which the tariff pays a fixed post-tax return (15.5% base).'],
      ['PLF / PAF', 'Plant load factor: power actually generated as % of the maximum. Plant availability factor: % of time the plant was ready to run. The fixed charge depends on PAF.'],
      ['Fixed and energy charges', 'The two parts of a regulated tariff: the fixed charge recovers capital and O&M costs plus the return; the energy charge passes through fuel.'],
      ['Regulatory deferral account', 'Income or expense the regulator will let NTPC recover from, or return to, customers later; shown separately below profit.'],
      ['Late-payment surcharge (LPS)', 'Interest that states pay on overdue bills, under rules tightened in 2022.'],
      ['NGEL', 'NTPC Green Energy Ltd, NTPC\'s 89%-owned listed renewables subsidiary.'],
      ['JV', 'Joint venture: plants NTPC owns jointly (mostly 50:50) with state utilities, SAIL, NPCIL and others; NTPC books its share of their profit.'],
      ['SOTP', 'Sum of the parts: valuing each business separately and adding them up.'],
      ['Sep-28E book', 'Half of Mar-28E plus half of Mar-29E book value per share: the book the market will look at in September 2027.'],
      ['Holding-company discount', 'The 20% we take off a listed stake\'s market value because NTPC\'s shareholders cannot sell it directly.'],
      ['Sector factor', 'How far the listed power peers trade above or below their own five-year median multiple; applied to NTPC\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY19': '+14%: new units and higher fuel cost passed through in tariffs.',
  'sales@FY22': '+19%: power demand recovered after Covid; generation and fuel costs rose.',
  'ebitdaMargin@FY16': 'Up as fuel costs fell: revenue −8% (pass-through) while EBITDA rose 7%.',
  'ebitdaMargin@FY19': 'Down: revenue +14% on fuel pass-through while EBITDA was flat.',
  'pat@FY19': '+30% despite lower profit before tax (₹11,255 cr vs ₹16,154 cr): a much lower tax charge (deferred-tax and regulatory items).',
  'pat@FY20': '−16% although profit before tax nearly doubled: a much higher tax charge; tax and regulatory-deferral items swing between years.',
  'pat@FY21': '+26%: tax back to normal; THDC and NEEPCO (bought Mar-2020) consolidated for a full year.',
  'pat@FY22': '+14%: demand recovery and regulated-equity growth.',
  'pat@FY24': '+23%: standalone regulated equity +13% (₹87,713 cr vs ₹77,628 cr) and higher PLF.',
  'pat@FY25': '+13% reported; +5% before the company\'s one-offs (₹1,633 cr standalone; ₹3,702 cr of regulatory-deferral income at group level).',
  'sales@FY23': '+33%: coal costs spiked (imports and e-auction coal) and are passed through in tariffs.',
  'sales@FY26': 'Flat: coal PLF fell to 72% from 77% as solar took daytime demand; lower fuel cost passed through.',
  'ebitdaMargin@FY20': 'Step-up: a larger fixed-charge base relative to fuel cost.',
  'ebitdaMargin@FY23': 'Lower: costlier coal raised revenue (pass-through) more than profit.',
  'pat@FY26': '+15% reported, ~+7% before one-offs: the switch to the new tax regime and the regulatory-deferral and prior-period items (₹3,632 cr at the standalone level).',
  'eps@FY26': '₹27.90 reported; ₹24.15 before the company\'s standalone one-offs (our valuation basis).',
  'pat@FY27E': 'Lower than FY26 reported only because FY26 included one-offs; +7% on FY26 before one-offs.',
  'otherIncome@FY26': 'Screener nets the regulatory-deferral movement (−₹2,464 cr after tax) here; AR other income ₹2,414 cr plus JV share ₹2,864 cr.',
  'otherIncome@FY25': 'Includes ₹3,702 cr of regulatory-deferral income (after tax) on Screener\'s basis.',
  'dps@FY26': 'Company declared ₹9.00 (interim ₹5.50 + final ₹3.50); Screener\'s payout-based figure differs.',
  'capex@FY27E': 'Consolidated cash capex; group plan incl. JVs is higher (₹1.08 lakh cr over FY26-27).',
};

module.exports = { risks, glossary, statementNotes };
