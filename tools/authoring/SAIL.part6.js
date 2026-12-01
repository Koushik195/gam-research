// SAIL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SAIL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27 } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ore-secure but high-cost, priced for good-year spreads before a debt-funded build-out; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** ~21 MTPA of integrated steel capacity with 100% captive iron ore, a plan to reach ~35 MTPA by FY31, a balance sheet repaired in FY21-26 (net debt ₹26,856 cr incl. leases at Mar-26), a ~30% payout and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers: falling after FY27 as wages, depreciation and interest rise.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. leases): already a little above the stock's own forward median (${n1(OWN.med)}x), on EBITDA per tonne (₹7,700) well above the FY23-26 average (~₹5,900). Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less ₹${n0(nd27)} cr of net debt at Sep-27E, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) uses similar multiples but leaves leases out of debt.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD on our rule) or ~₹${n0(buyBelow)} (BUY)`, 'Medium', `A ~${Math.round((1 - sellAbove / price) * 100)}% fall would make it a HOLD on today's numbers`],
      ['EBITDA per tonne holds ~₹9,000+ through FY28 (anti-dumping duties, safeguard extended, longs recover)', 'Low-Medium', `Each ₹1,000/t ≈ ₹${n0(1000 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(1000 * volSep / 10)} a share)`],
      ['A small pay revision (well below the historical ~15%)', 'Low-Medium', `Each ₹1,000 cr a year ≈ ₹${perK(1000)} a share`],
      ['Volumes reach guidance (22 MT) without new capacity', 'Low', 'Q2-Q3FY27 sales vs ~5.5 MT a quarter'],
      ['Iron-ore sales scale up (8 MT target; 32 MT of fines in stock)', 'Medium', 'Auction results; rake availability'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Imports return as the safeguard duty steps down (11.5% to Apr-2027, 11% to Apr-2028); India was a net importer in Q1FY27', 'Medium-High', 'Flat prices back to import parity; our bear case (~₹5,900/t) gives {{scen.bear.tp|inr}}'],
      ['Pay revision at the historical ~15% from Jan-2027, plus arrears', 'High', '~₹1,700 cr a year before headcount savings; arrears could be booked as "exceptional"'],
      ['Capex overruns and delays (record of underspending and late projects: India Ratings)', 'Medium-High', 'Debt rises without the volume; leverage 3.5-4x in FY28-30 (Ind-Ra)'],
      ['Equity issuance: 5% FPO reported in Aug-2026', 'Medium', '~5% dilution; overhang until priced'],
      ['Government decisions: rail prices, pricing to PSUs, OFS, disinvestment of units', 'Medium', 'Returns to minorities can come second'],
      ['Contingent liabilities (₹39,723 cr) crystallise', 'Low', 'A large adverse ruling would hit book value and cash'],
      ['Coking coal spikes again (Middle East, Australia)', 'Medium', 'Each US$10/t ≈ ₹665/t of steel; ~85% imported'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn neutral below ~₹${n0(sellAbove)}** and buyers below ~₹${n0(buyBelow)} on today's numbers.`,
      `**This is a margin-and-debt call.** We are close to the street on Sep-28E EBITDA (₹${n0(ebSep)} cr) and below guidance on volume; the gap to the street's targets is mostly lease debt (~₹${n0(10258 / shares)} a share) and our multiple sitting at the median rather than above it. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share.`,
      `**What would change our mind:** evidence that spreads of ~₹9,000/t survive the safeguard step-down and the pay revision (Q1FY27 was ₹${n0(Q1.ebitdaPerT)}), or a fall in the price.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Steel sales', v: '19.9 MT', d: `FY26; ${n1(bld[2].vol)} MT FY29E` },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27; FY23-26 average ~₹5,900' },
      { k: 'Capex FY27-31', v: '~₹1 lakh cr', d: '55-65% debt-funded (Ind-Ra)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Crude / saleable steel', 'Liquid steel cast into slabs, blooms or billets / steel in the form it is sold (finished and semi-finished).'],
      ['Flats / longs / semis', 'Sheet, coil and plate / bars, rods, rails and sections / slabs, blooms and billets sold before rolling.'],
      ['NSR', 'Net sales realisation: average price received per tonne after discounts, taxes and freight.'],
      ['HRC / TMT', 'Hot-rolled coil, the benchmark flat product / thermo-mechanically treated reinforcement bars.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income); SAIL\'s own figure includes other income.'],
      ['Safeguard duty', 'A temporary import duty to protect an industry from a surge in imports: on flat steel in India, 12% / 11.5% / 11% to Apr-2028.'],
      ['Pay revision', 'The periodic revision of PSU salaries set by the Government; SAIL\'s next one is due from 1-Jan-2027.'],
      ['Lease liabilities', 'Long-term contracts (e.g. oxygen plants, power) shown as debt under Ind AS 116; their cost is depreciation and interest, not an EBITDA expense.'],
      ['CPSE / DPE / DIPAM', 'Central public-sector enterprise / Department of Public Enterprises / Department of Investment and Public Asset Management.'],
      ['FPO / QIP / OFS', 'Follow-on public offer / qualified institutional placement (new shares) / offer for sale by an existing holder.'],
      ['EV/EBITDA', 'Market value plus debt (including leases), less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (10.5% here).'],
      ['Contingent liabilities', 'Claims and disputes not booked as liabilities because the company does not expect to pay them.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '+30%: prices recovered from the FY16-17 low.',
  'ebitda@FY16': 'Operating loss: steel downturn, cheap imports; employee cost 25% of sales.',
  'ebitdaMargin@FY16': 'Employee cost 25% of sales (Screener).',
  'ebitda@FY17': 'About break-even at the operating level.',
  'ebitdaMargin@FY17': 'Material cost 48% and employee cost 21% of sales.',
  'ebitda@FY18': 'Recovery: revenue +30%.',
  'ebitdaMargin@FY18': 'Employee cost fell to 16% of sales (21% in FY17).',
  'ebitda@FY19': 'Material cost fell to 44% of sales.',
  'ebitdaMargin@FY19': 'Material cost 44% of sales (55% in FY18).',
  'ebitdaMargin@FY23': 'Material cost 55% of sales (41% in FY22): coking coal spike, lower prices.',
  'pat@FY16': 'Net loss ₹4,176 cr.',
  'pat@FY18': 'Loss narrowed to ₹281 cr.',
  'pat@FY19': 'Back to profit.',
  'pat@FY21': 'Prices rose in H2FY21; inventory released.',
  'pat@FY22': 'Peak: EBITDA/t ₹13,187.',
  'pat@FY23': 'Material cost 55% of sales; inventory build.',
  'pat@FY24': 'Material cost eased to 52% of sales.',
  'ebitda@FY20': 'EBITDA/t ₹7,228 (Screener basis).',
  'pat@FY20': 'Borrowings peaked at ₹54,127 cr.',
  'ebitda@FY22': 'Peak: EBITDA/t ₹13,187.',
  'sales@FY22': '+50%: steel prices.',
  'ebitda@FY23': 'EBITDA/t ₹4,962: a trough year under our rule.',
  'cfo@FY23': 'Inventory build (₹28,066 cr at Mar-23).',
  'ebitda@FY25': 'Includes ~₹1,800 cr of rail-price arrears for earlier years.',
  'pat@FY26': '₹3,373 cr after −₹542 cr of exceptional items (gratuity, DVC tariff).',
  'cfo@FY26': '~0.9 MT of inventory sold; debt cut ₹8,150 cr.',
  'ebitda@Q1FY27': 'EBITDA/t ₹9,976 on 4.16 MT; capital repairs advanced.',
  'sales@FY27E': 'GAM: 20.6 MT at ₹60,500/t (guidance 22-22.5 MT).',
  'ebitda@FY28E': 'GAM: ₹7,700/t incl. a full year of the pay revision.',
  'capex@FY27E': 'GAM: guidance ₹15,000 cr.',
};

module.exports = { risks, glossary, statementNotes };
