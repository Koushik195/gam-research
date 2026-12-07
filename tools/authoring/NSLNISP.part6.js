// NMDC Steel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./NSLNISP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, PEERMULT, rating, buyBelow, sellAbove, ebSep, fwdEvNow, fwdPe, bld, shares, nd27, q26, EVT, mv, trailEv } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good new plant, a thin and uneven profit, ₹6,360 cr owed to NMDC, and a price that already pays near build cost; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one 3 MTPA hot-rolled coil plant, three years old, now running at 80-90% and earning cash; 60.79% owned by a Government that wants to sell control; adjusted net debt of ₹${n0(q26.adj)} cr once the dues to NMDC are counted; no dividend; EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers and ROE of 3-4%.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS, ${n1(trailEv)}x FY26 and ${n1(fwdEvNow)}x FY28E EBITDA on adjusted EV, and ₹${n0(EVT.now)} cr per MTPA against a build cost of ₹${n0(EVT.cost[0])}+. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less ₹${n0(nd27)} cr of adjusted net debt at Sep-27E, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. That multiple comes from NSL's own short history, in which the market priced the plant rather than its earnings. At the multiples we use for other steelmakers (${PEERMULT.base}x) the value is ₹${n1(mv('peer').value)}; on the DCF ₹${n1(mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall on today's numbers; the stock was ₹34.5 in Mar-2026`],
      ['Financial bids invited for the 50.79% stake', 'Low-Medium', 'A DIPAM notice; reserve price; who qualifies. A sale near build cost would also trigger an open offer'],
      ['EBITDA per tonne settles above ₹8,000', 'Medium', `Each ₹500/t ≈ ₹${n0(500 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(500 * volSep / 10)} a share); Q2-Q3FY27 EBITDA above ~₹550 cr a quarter`],
      ['Dues to NMDC start falling', 'Medium', 'Half-year and annual related-party notes; bill-discounting balance'],
      ['Volumes, realisations and guidance disclosed each quarter', 'Low', 'A presentation or call would cut the error band on any forecast'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['HR coil prices fall as the safeguard duty steps down (11.5% to Apr-2027, 11% to Apr-2028) and new flat capacity arrives', 'Medium-High', 'NSL makes only HR coil; our bear case (~₹5,500-5,900/t) gives {{scen.bear.tp|inr}}'],
      ['Interest charged on overdue NMDC dues (by NMDC, or by a new owner refinancing them)', 'Medium', `~₹${n0(q26.dues * 0.084)} cr a year at 8.4%: more than half of FY28E pre-tax profit`],
      ['Single blast furnace: an outage stops the whole plant', 'Medium', 'A month lost is ~₹170 cr of EBITDA on our FY28E run-rate'],
      ['Stake sale stays stalled, or is done at a low price', 'Medium', 'The premium to peers\' multiples rests on it; fair value on peers\' multiples is below the price'],
      ['Selling arrangement: SAIL sold none of NSL\'s coil in Q1FY27; NMDC says its coil trading was a one-off', 'Medium', 'Wider discounts or higher stocks; working-capital borrowings rose ₹454 cr in Q1'],
      ['Coking coal spikes again', 'Medium', 'Each US$10/t ≈ ₹206 cr a year'],
      ['Contractor arbitration claims (₹2,805 cr) and other contingent liabilities (₹3,823 cr in all)', 'Low-Medium', 'Would add to project cost and debt'],
      ['Governance: no independent directors; NMDC is supplier, customer, creditor and manager', 'High (ongoing)', 'Ore pricing and settlement terms are decided without an independent check'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would buy below ~₹${n0(buyBelow)}** and sell above ~₹${n0(sellAbove)} on today's numbers.`,
      `**The target is fragile, and we say so.** It is ${MULT.base}x on EBITDA that the company has not yet earned in any four quarters, from a multiple history of ${OWN.n} weeks. Each 0.5x is ~₹${n1(0.5 * ebSep / shares)} a share and each ₹100 cr of EBITDA ~₹${perK(100)}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}: a wider range than for any other steel stock we cover.`,
      `**What would change our mind:** upward, a dated stake-sale process or two quarters of EBITDA above ₹550 cr; downward, a quarter back near ₹200 cr, rising dues to NMDC, or the sale being dropped, in which case peers' multiples (₹${n1(mv('peer').value)}) become the anchor.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'HR coil sales', v: '2.45 MT', d: `FY26; ${bld[2].vol.toFixed(2)} MT FY29E (mill 2.9 MTPA)` },
      { k: 'EBITDA', v: '₹1,518 cr', d: `FY26; ₹${n0(ebSep)} cr Sep-28E` },
      { k: 'Owed to NMDC', v: `₹${n0(q26.dues)} cr`, d: 'interest-free; bank debt ₹4,613 cr' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `steel peers' house multiples ${PEERMULT.bear}-${PEERMULT.bull}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Hot metal / liquid steel / pig iron', 'Molten iron from the blast furnace / hot metal refined into steel / hot metal cast and sold as iron instead of being made into steel.'],
      ['HR coil (HRC)', 'Hot-rolled coil: steel rolled hot into a strip and coiled; the benchmark flat product and NSL\'s only steel product.'],
      ['Thin-slab caster / hot strip mill', 'Equipment that casts liquid steel into thin slabs and rolls them into coil in one line.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes of HR coil sold. We use Screener\'s basis (before other income).'],
      ['Safeguard duty', 'A temporary import duty to protect an industry from a surge in imports: on flat steel in India, 12% / 11.5% / 11% to Apr-2028.'],
      ['Demerger liability', 'Money NSL owes NMDC from the 2022 demerger (₹1,851 cr at Mar-26).'],
      ['Bill discounting', 'A bank pays the supplier\'s invoice early and the buyer repays the bank later with interest.'],
      ['Adjusted net debt / adjusted EV', 'Bank borrowings less cash, plus dues to NMDC (ore dues and demerger liability), less the deferred tax asset / market value plus adjusted net debt.'],
      ['Deferred tax asset', 'Past tax losses that will reduce future tax payments (₹1,581 cr at Mar-26).'],
      ['Strategic disinvestment / DIPAM / CCEA', 'Sale of a Government company with management control / the department that runs such sales / the Cabinet committee that approves them.'],
      ['Open offer', 'The offer a buyer of control must make to public shareholders under SEBI\'s takeover rules.'],
      ['EV/EBITDA', 'Enterprise value divided by EBITDA: how many years of operating profit the whole business is priced at.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple, over the same window as the stock\'s own history.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (11.1% here).'],
      ['Emphasis of matter', 'A paragraph in which auditors draw attention to a note without qualifying their opinion.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': 'Seven months of operation from 31-Aug-2023; 0.35 MT of coil sold.',
  'ebitda@FY24': 'Start-up loss: material cost 105% of sales.',
  'pat@FY24': 'Loss ₹1,560 cr after a deferred tax credit.',
  'sales@FY25': '+179%: first full year; 1.41 MT of coil, utilisation ~50%.',
  'ebitda@FY25': 'Loss: low utilisation and weak steel prices.',
  'pat@FY25': 'Loss ₹2,374 cr after a ₹948 cr deferred tax credit.',
  'cfo@FY25': 'Positive only because ore dues to NMDC rose ₹2,260 cr.',
  'sales@FY26': '+60%: 2.45 MT of coil; utilisation 80%.',
  'ebitda@FY26': 'First positive year: ₹6,184 per tonne of coil; Q4 alone ₹806 cr.',
  'pat@FY26': 'First profit; no interest charged on ₹6,360 cr owed to NMDC.',
  'cfo@FY26': 'Includes ₹853 cr more owed to NMDC for ore.',
  'ebitda@Q4FY26': '0.72 MT sold (0.64 MT made); margin 21%, not explained.',
  'ebitda@Q1FY27': 'Margin 11%: coking coal up; volumes not disclosed.',
  'sales@FY27E': 'GAM: 2.60 MT of coil at ~₹51,000/t plus pig iron.',
  'ebitda@FY27E': 'GAM: ₹7,000 per tonne of coil; Q1 was ₹400 cr.',
  'ebitda@FY28E': 'GAM: ₹7,300/t; more coil, less pig iron, lower prices.',
  'capex@FY27E': 'GAM: no major project (Crisil).',
};

module.exports = { risks, glossary, statementNotes };
