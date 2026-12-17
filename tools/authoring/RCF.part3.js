// RCF report, part B-3: industry and policy, tailwind test, the fertiliser segment and the energy norm.
const X = require('./RCF.ctx');
const { F, C, SA, SQ, QL, FYS, A26, A25, Q1, BS, n0, n1, SRC, sh, AS } = X;

const r = v => Math.round(v);
const taxK = 1 - AS.taxRate[1] / 100;
const normCr = 132.52, normGcal = 6.200 - 5.984, cushionNow = 5.984 - A26.thalEnergy, cushionOld = 6.200 - A26.thalEnergy;
const perGcal = normCr / normGcal; // ₹ cr of annual urea subsidy per 1 Gcal/t of Thal norm
const leftCr = perGcal * cushionNow;
const fertQAdj = SQ.map(q => r(q.q === 'Q1FY27' ? q.fertEbit + normCr : q.q === 'Q4FY26' ? q.fertEbit - 77.28 : q.fertEbit));

// ---------------------------------------------------------------- Industry
const industry = {
  id: 'industry', nav: 'Industry & policy', kicker: 'Industry', title: 'Fertilisers in India: the Government sets the price, the cost it will pay, and when it pays',
  blocks: [
    { p: 'Indian fertiliser makers do not sell into a market. For **urea**, the Government fixes the farm price and pays each plant the gap to a normative cost under the New Urea Policy 2015. Gas is averaged across all urea plants ("pooled") and passed through; energy use is paid at a plant-specific norm, so a plant keeps the saving if it uses less and bears the loss if it uses more; fixed costs are paid at rates set many years ago. For **phosphatic and potassic fertilisers** (DAP, MOP, NPK such as Suphala) the Government pays a per-kg subsidy on each nutrient, set by season, and companies set prices under watch. Most of a urea maker\'s revenue is subsidy, so the timing of payment decides how much it must borrow.' },
    { exhibit: { type: 'table', title: 'The rules that set RCF\'s fertiliser profit', head: ['Rule', 'What it says', 'What it means for RCF'], wide: [1, 2], rows: [
      ['Urea pricing (New Urea Policy 2015)', 'Farm price notified; subsidy = normative cost − farm price. Output above 100% of re-assessed capacity earns variable cost plus an incentive capped at import parity', 'Urea profit is whatever the norms leave. No volume or price lever'],
      ['Gas pooling (from 1-Jun-2015)', 'Domestic gas and imported LNG averaged for all urea units; cost passed through', 'High gas prices raise revenue and receivables, not profit. Gas for chemicals is not pooled'],
      ['Energy norms', 'Notification of 30-Jul-2026: Thal 6.200 → 5.984 Gcal/t from 1-Apr-2025 to 31-Mar-2028; Trombay unchanged at 6.50', `Thal used ${A26.thalEnergy.toFixed(3)} Gcal/t in FY26: the cushion fell from ${cushionOld.toFixed(2)} to ${cushionNow.toFixed(2)} Gcal/t. ₹171.54 cr charge in Q1FY27`],
      ['Fixed-cost revision', 'ICRA (17-Jul-2026): the Government is "in the process of revising the energy norms for urea units along with the fixed cost component"; pending at 30-Sep-2026', 'The one possible offset. We do not assume it'],
      ['Nutrient Based Subsidy; DAP/TSP guidelines', 'Per-kg rates by season; extra compensation on imported DAP and TSP for Kharif 2025, Rabi 2025-26 and Kharif 2026', 'RCF booked ₹928 cr of such compensation in FY26 on an estimated basis (₹630 cr unpaid at March 2026); ₹28 cr in Q1FY27. ICRA: imported DAP "continues to be a loss-making proposition"'],
      ['Subsidy budget', 'FY27 budget ₹1.71 lakh cr (urea ₹1.17 lakh cr, nutrient subsidy ₹0.54 lakh cr)', 'RCF\'s own annual report: recent price rises indicate "that the budgeted allocation may prove inadequate". Late payment means more debt'],
    ], source: 'Annual Report FY26 (MD&A), Q4FY26 and Q1FY27 results notes, ICRA rating rationale (17-Jul-2026)' } },
    { p: 'In FY26 Indian urea production fell 4.3% while fertiliser imports rose 44% (urea +83%, DAP +36%) and total fertiliser sales rose 2.1%. Demand is steady and grows slowly; the country is short of supply, which is why new urea plants such as Talcher are being built and why RCF\'s trading volumes are large. **Industrial chemicals** are a different business: ammonia, nitric acid and ammonium nitrate sell at import-parity prices. From March 2026 the West Asia conflict lifted gas and ammonia prices sharply. RCF\'s annual report notes that about one-third of seaborne fertiliser trade and nearly one-fifth of oil and LNG shipments pass the Strait of Hormuz. Middle East ammonia rose from ~US$330 a tonne in August 2025 to ~US$800 in May 2026, was ~US$600 by end-July, and the Tampa contract for September 2026 settled at US$555, a fourth monthly fall. Brent was still US$102.59 on 29-Sep-2026.' },
    { callout: '**So what:** most of RCF\'s capital is in a business whose return is set by notification, and the latest notification took away most of Thal\'s efficiency gain. The part that earns market prices is having its second boom in five years, and the last one (FY22-23) was followed by a 76% fall in the chemicals result in one year.' },
  ],
};

// ---------------------------------------------------------------- Tailwind test
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: RCF captures price spikes, and little else',
  blocks: [
    { verdicts: [
      ['War-time ammonia and nitric acid prices', 'Yes, for now', `Chemicals result ₹${n0(Q1.segments.icEbit)} cr in Q1FY27 (42% margin) vs ₹42-115 cr a quarter in FY26; RCF sells surplus ammonia from Thal.`, 'Large and temporary: ammonia had already fallen ~25% from its May peak by end-July.'],
      ['India\'s urea shortage', 'No', `Urea output ${A26.ureaProdLmt} lakh t (FY26) vs ${A25.ureaProdLmt}: the plants are full. Extra demand is met by imports RCF handles for the Government at no margin.`, 'New volume needs Talcher, in which RCF now holds 20.25%.'],
      ['Shift from urea and DAP to NPK grades', 'From FY28', 'Thal NPK plant, 1,200 t a day (~4 lakh t a year), due March 2027; ₹1,494 cr.', 'The one volume driver. Margin depends on imported phosphoric acid until a ₹865 cr acid plant is approved and built.'],
      ['Energy efficiency (use less gas than the norm)', 'Shrinking', `Thal ${A26.thalEnergy.toFixed(3)} Gcal/t vs a 5.984 norm; a ₹1,308 cr revamp saving 0.40 Gcal per tonne of ammonia is due June 2029, a year after the current norm period ends.`, 'The Government has shown it resets the norm to capture the gain.'],
      ['Fertiliser trading on RCF\'s dealer network', 'Partly', `Trading revenue ₹${n0(SA[0].tradRev)} cr (FY21) to ₹${n0(A26.tradRev)} cr (FY26); result −₹172 cr (FY23) to +₹${n0(A26.tradEbit)} cr (FY26).`, 'Volume without a dependable margin; FY26 leaned on ₹928 cr of special compensation.'],
      ['Sovereign backing (cheap debt)', 'Yes', 'AA rating; bonds at 7.5-8.0%; 22% use of bank limits.', 'Lets RCF fund capex it could not otherwise afford. Good for lenders; for shareholders it raises debt, not returns.'],
    ], head: ['Tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

// ---------------------------------------------------------------- Fertilisers
const fertilisers = {
  id: 'fertilisers', nav: 'Fertilisers & the energy norm', kicker: 'Segment 1: fertilisers', title: 'Fertilisers: ₹10,900 cr of revenue, and a norm cut that took away most of the profit',
  blocks: [
    { p: `The fertiliser segment (own urea and Suphala) earned ₹${n0(A26.fertEbit)} cr in FY26 on ₹${n0(A26.fertRev)} cr of revenue. That figure needs two corrections. First, ₹77.28 cr of it was freight subsidy for FY22-25, booked in Q4FY26 when the rates were finally notified. Second, on 30-Jul-2026 the Department of Fertilizers cut Thal's energy norm from 6.200 to 5.984 Gcal a tonne with effect from 1-Apr-2025, so ₹${normCr} cr of the urea subsidy RCF had booked in FY26 was reversed in Q1FY27. On the new norm and without the old freight claims, FY26 fertiliser profit was ~₹${n0(A26.fertAdjEbit)} cr, a ${n1(A26.fertAdjEbit / A26.fertRev * 100)}% margin.` },
    { exhibit: { type: 'table', title: 'What the fertiliser segment really earned (₹ crore)', head: ['', 'FY26', 'Q1FY27'], rows: [
      ['Segment result as reported', n0(A26.fertEbit), n0(Q1.segments.fertEbit)],
      ['Less: freight subsidy for FY22-25 booked in Q4FY26', '(77)', '–'],
      ['Thal norm cut for FY26: booked in Q1FY27, belongs to FY26', `(${n0(normCr)})`, `+${n0(normCr)}`],
      { hl: true, cells: ['**Underlying segment result**', `**${n0(A26.fertAdjEbit)}**`, `**${n0(Q1.segments.fertEbit + normCr)}**`] },
      ['Memo: norm cut for the quarter itself (already inside the Q1FY27 figure)', '–', '(39)'],
      ['Memo: same quarter a year earlier, as reported / on the new norm', '–', `(40) / ~(${n0(40 + normCr / 4)})`],
    ], source: 'Q4FY26 and Q1FY27 results notes; GAM Research arithmetic. The Q1 share of the FY26 norm cut is taken as one quarter of ₹132.52 cr' } },
    { pair: [
      { type: 'column', title: 'Underlying fertiliser result by quarter: Q1 is always the weak one', unit: 'Segment result, FY26 norm cut and old freight claims moved out (₹ crore)', x: QL, series: [{ name: 'Fertilisers EBIT, adjusted', values: fertQAdj, fmt: 'num' }], labels: 'all', source: 'Results filings; GAM Research. Q4FY26 less ₹77 cr earlier-year freight subsidy; Q1FY27 plus ₹133 cr FY26 norm charge. FY26 quarters are not restated for the new norm (~₹33 cr a quarter)' },
      { type: 'hbar', title: 'Thal energy use vs the norm (Gcal per tonne of urea)', unit: 'Gcal a tonne', x: ['Old norm (to Mar-2025)', 'New norm (Apr-2025 to Mar-2028)', 'Thal actual, FY25', 'Thal actual, FY26'], series: [{ name: 'Gcal/t', values: [6.2, 5.984, A25.thalEnergy, A26.thalEnergy], fmt: 'n2' }], labels: 'all', min: 5.5, highlight: 'New norm (Apr-2025 to Mar-2028)', source: 'Q1FY27 results note 5; Annual Report FY26' },
    ] },
    { p: `**What the norm is worth.** ₹${normCr} cr for ${normGcal.toFixed(3)} Gcal a tonne means each 0.1 Gcal of Thal's norm is worth ~₹${n0(perGcal / 10)} cr a year at FY26 gas prices. Thal's remaining cushion of ${cushionNow.toFixed(3)} Gcal is therefore worth ~₹${n0(leftCr)} cr a year, against ~₹${n0(perGcal * cushionOld)} cr before the cut. Trombay uses ${A26.trombayEnergy} Gcal against a norm of 6.50, a small gain. The new Thal norm runs only to 31-Mar-2028. RCF is spending ₹1,308 cr to cut ammonia energy use by 0.40 Gcal a tonne by June 2029; if the pattern holds, a later norm reset would hand most of that saving to the Government too. We do not model a further cut, and we do not model a fixed-cost revision; they pull in opposite directions.` },
    { callout: `**Our forecast:** fertiliser segment result of ₹{{F.seg.fert.adjEbitda.0|num}} cr in FY27E (after the ₹${n0(normCr)} cr prior-year charge), ₹{{F.seg.fert.adjEbitda.1|num}} cr in FY28E and ₹{{F.seg.fert.adjEbitda.2|num}} cr in FY29E, margins of 0.4%, 1.3% and 1.6%. The NPK plant adds revenue from FY28E (~₹700 cr at half use) but little profit at first, after ~₹60 cr a year of depreciation. Each 1 point of fertiliser margin is ~₹${n0(F.seg.fert.revenue[1] / 100)} cr of profit and ~₹${n1(F.seg.fert.revenue[1] / 100 * taxK / sh)} of EPS, which is why a fixed-cost revision is the main upside risk to our view.` },
  ],
};

module.exports = { industry, tailwind, fertilisers };
