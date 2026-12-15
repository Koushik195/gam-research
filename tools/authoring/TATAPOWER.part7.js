// Tata Power report, part 7: risks, glossary and extra statement notes.
const X = require('./TATAPOWER.ctx');
const { F, AS, n0, n1, MULT, shares, segE, mundraSep } = X;
const perK = 1000 * MULT.base / shares, B = AS.segBuild;
const nd28 = -F.treasury[1];

const risks = {
  id: 'risks', nav: 'Risks', kicker: 'Risks', title: 'What could go wrong (and right)',
  blocks: [
    { exhibit: { type: 'table', title: 'Risk register', head: ['Risk', 'What would happen', 'Likelihood', 'Effect on value'], wide: [1], rows: [
      ['RE additions slip again', `FY27's 2.5-2.7 GW target had 226 MW done by June; we assume ${B.re.reAddGw[0]} GW. Land, connectivity and module supply have delayed projects before`, 'Medium-High', `Each 1 GW a year less is ~₹550 cr of EBITDA a year later, ~₹${n0(550 * MULT.base / shares)} a share at ${MULT.base}x`],
      ['TP Solar margins fall faster', 'India\'s cell and module capacity outruns demand; ALMM/DCR protection loosens; external cell sales end (management: "a few quarters")', 'Medium', `We already take margins from 25% to ~18%; at 12%, FY29E EBITDA would be ~₹${n0(B.re.mfgRev[2] * 0.06)} cr lower (~₹${n0(B.re.mfgRev[2] * 0.06 * MULT.base / shares)} a share)`],
      ['Mundra under-recovers', 'Approvals from Maharashtra, Punjab, Haryana and Rajasthan delayed or partial; imported coal prices spike; disallowed costs under the SPPA', 'Medium', `Our Mundra EBITDA ₹${n0(mundraSep)} cr a year; each ₹500 cr less is ~₹${n1(500 * MULT.base / shares)} a share`],
      ['Regulation and cash', 'Regulators delay tariff rises; regulatory assets (₹10,790 cr at Jun-2026) keep growing; Odisha loss targets tighten', 'Medium', 'Profit is booked but cash lags: more debt; a disallowance would hit book value'],
      ['Leverage', `Net debt (Screener basis) to ~₹${n0(Math.round(nd28 / 1000) * 1000)} cr by FY28E on our numbers; company-basis net debt/EBITDA rises from 3.4x`, 'Medium', `Equity at TPREL or asset sales (more minorities), or slower growth; +50 bp on FY28E net debt is ~₹${n0(nd28 * 0.005)} cr of interest a year`],
      ['Indonesian coal', 'Coal prices or Indonesian royalty and export rules change; the JV share and dividends swing (FY23 dividends ₹3,310 cr, FY26 ₹1,539 cr)', 'Medium', 'Mostly in other income, outside our EBITDA multiple; it moves EPS and the P/E cross-check'],
      ['Curtailment and grid', 'Solar curtailment rises from ~5% as connectivity lags capacity', 'Medium', 'Lower RE generation PLFs (Q1FY27 solar 24.3%)'],
      ['Upside: faster growth', 'RE additions of 3+ GW a year, rooftop at 60-70% growth, PSP on time; MOSL\'s FY28E EBITDA (₹21,040 cr)', 'Low-Medium', `MOSL's EBITDA at our multiple gives ₹${n0(X.EXTRA[3].tp)}; each ₹1,000 cr of Sep-28E EBITDA is ~₹${n1(perK)} a share`],
      ['Upside: re-rating of renewables', 'The market values TPREL like the street (12-13x) or a TPREL listing sets a price', 'Low-Medium', `Renewables at 12.5x gives ₹${n0(X.EXTRA[2].tp)}`],
    ], source: 'GAM Research; company filings as cited' } },
    { callout: `**What would change our view:** upgrade if RE additions run at 2.5 GW+ a year with returns at least as good as today's, and Mundra's approvals close without under-recovery (that path is our bull case, {{scen.bull.tp|inr}}). Downgrade if TP Solar's margins fall below ~15% or net debt rises faster than ₹13,000 cr a year without new equity (bear {{scen.bear.tp|inr}}).` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['AT&C loss', 'Aggregate technical and commercial loss: the share of power bought that is lost in the wires, stolen or not paid for'],
      ['Regulated equity', 'The equity part of a regulated asset base, on which the regulator allows a fixed return (15.5-16% post-tax in most cases)'],
      ['Regulatory income (deferral)', 'Income booked when allowed costs exceed what tariffs have recovered; it becomes cash only when the regulator raises tariffs'],
      ['SPPA / Section 11', 'Mundra\'s supplementary power purchase agreement (fuel at cost, normative fixed cost, no return on equity) and the government directions that let imported-coal plants pass through fuel costs'],
      ['TBCB', 'Tariff-based competitive bidding: transmission lines awarded to the lowest annual tariff, fixed for 35 years'],
      ['ALMM / DCR', 'Approved List of Models and Manufacturers (modules, and cells from Jun-2026) and Domestic Content Requirement: rules that make subsidised and government projects buy Indian-made solar equipment'],
      ['PSP', 'Pumped storage project: pumps water uphill when power is cheap and generates when it is dear'],
      ['PLF', 'Plant load factor: actual generation as a share of the maximum possible'],
      ['MWp / ckm', 'Megawatt-peak (solar panel rating) / circuit kilometre of transmission line'],
      ['FGD', 'Flue-gas desulphurisation: pollution-control equipment required at coal plants'],
      ['EV/EBITDA', 'Enterprise value (market value + debt + minorities − cash − investments) ÷ operating profit before depreciation'],
      ['SOTP', 'Sum of the parts: each business valued separately, then debt and minorities deducted'],
      ['Minorities', 'Outside shareholders in subsidiaries (GRIDCO, Delhi government, DVC, GreenForest): their share of profit is not the listed company\'s'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the earnings a buyer would look at in Sep-2027, when our 12-month target falls due'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'otherIncome@FY23': 'At a peak: JV share of the Indonesian coal mines at record coal prices.',
  'ebitda@FY16': 'Pre-Ind AS year: other expenses 88% of revenue on Screener; not examined (outside the forecast window).',
  'ebitdaMargin@FY16': 'See EBITDA FY16 (pre-Ind AS; not examined).',
  'ebitda@FY17': 'Back to the usual ~19-20% margin on the Ind AS basis (JVs equity-accounted).',
  'ebitdaMargin@FY17': 'Ind AS basis; see EBITDA FY17.',
  'pat@FY16': 'Includes a ₹785 cr post-tax exceptional gain (Screener).',
  'pat@FY20': 'Lower after FY19\'s ₹2,242 cr post-tax exceptional gains; FY20 had ₹575 cr.',
  'pat@FY22': 'Odisha\'s first full year; after a ₹486 cr post-tax exceptional loss.',
  'ebitdaMargin@FY22': 'Odisha\'s low-margin, pass-through revenue in for a full year.',
  'sales@FY23': 'Odisha, solar EPC and higher fuel and power costs passed through (not split in the sources we read).',
  'ebitda@FY24': 'Mundra under Section 11 from 2023 (fuel cost passed through) plus RE and Odisha growth.',
  'pat@FY29E': `GAM: profit grows slower than EBITDA (${n0(F.ebitda[2])} cr) as depreciation and interest rise with capex.`,
  'ebitda@FY29E': `GAM: renewables company-basis EBITDA ₹${n0(segE('re')[2])} cr.`,
};

module.exports = { risks, glossary, statementNotes };
