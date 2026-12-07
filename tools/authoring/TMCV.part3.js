// Tata Motors Ltd (TMCV) report, part 3: the business lines (trucks, small CVs, buses, exports, parts/EV), the
// Iveco acquisition, and the moat scorecard.
const X = require('./TMCV.ctx');
const { C, D, n0, n1, rup, SQ, bld, F, TC_MV, shares, price } = X;
const QB = C.q1fy27.byCat, q4 = SQ.find(x => x.q === 'Q4FY26'), IV = C.iveco;
const yoy = c => X.pc((QB[c][1] / QB[c][0] - 1) * 100);
const eurInr = 41691 / 3800; // ₹ per € implied by the AR FY26 guarantee note (₹41,691 cr = €3.8 bn at Mar-26)

const segments = {
  id: 'segments', nav: 'Trucks, small CVs, buses, exports', kicker: 'Business lines', title: 'Q1FY27: every line grew double digits; trucks and buses gained share, pickups regained some',
  blocks: [
    { exhibit: { type: 'table', title: 'Wholesales by category (\'000 units)', head: ['Category', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Heavy trucks (HCV)', n1(QB.HCV[0] / 1000), n1(q4.HCV / 1000), n1(QB.HCV[1] / 1000), yoy('HCV')],
      ['Intermediate, light and medium trucks', n1(QB.ILMCV[0] / 1000), n1(q4.ILMCV / 1000), n1(QB.ILMCV[1] / 1000), yoy('ILMCV')],
      ['Small CVs and pickups', n1(QB.SCVPU[0] / 1000), n1(q4.SCVPU / 1000), n1(QB.SCVPU[1] / 1000), yoy('SCVPU')],
      ['CV passenger (buses, vans)', n1(QB.CVP[0] / 1000), n1(q4.CVP / 1000), n1(QB.CVP[1] / 1000), yoy('CVP')],
      ['Exports', n1(QB.exports[0] / 1000), n1(q4.exports / 1000), n1(QB.exports[1] / 1000), yoy('exports')],
      { hl: true, cells: ['**Total**', '**86.1**', '**131.8**', '**108.7**', '**+26%**'] },
    ], source: 'Q1FY27 investor presentation (p6)' } },
    { bullets: [
      '**Heavy trucks:** the profit engine. 17 next-generation trucks launched in FY26 (higher payload, better fuel economy); HCV share 56.3% in Q1FY27. Tipper demand dips in the monsoon and returns from mid-August-September (management).',
      '**Small CVs and pickups:** the volume line and the weak spot: share fell from 29.0% to 26.8% in FY26 as Mahindra gained; new Ace Pro, Ace Gold+ XL and Intra variants and EVs (double-digit EV penetration in May-June) lifted Q1FY27 to 27.7%.',
      '**Buses and vans:** state transport and PM e-Bus Sewa tenders (5,000+ bus orders in FY26; 850+ e-buses on hand); share 41.3% in Q1FY27. Tender deliveries are lumpy.',
      '**Exports:** 28.2k from India in FY26 (+54%); the 70,000-unit Indonesian order (Yodha pickups, Ultra T.7 trucks) is the big swing in FY27-28; Middle East shipments were minimal after the West Asia conflict.',
      '**Parts, services, digital:** spare parts and services grew double digits; FleetEdge on 1.1 mn vehicles; Freight Tiger (63.6%) adds a digital freight marketplace.',
    ] },
    { exhibit: { type: 'table', title: 'Our volume build (domestic + exports)', head: ['', 'FY26', ...F.years], rows: [
      ['Domestic', n0(C.profile.fy26.domesticWholesales), ...bld.map(r => n0(r.dom))], ['Exports', n0(X.A26.exports), ...bld.map(r => n0(r.ex))],
      { hl: true, cells: ['**Total (= model volume)**', `**${n0(X.A26.units)}**`, ...bld.map(r => `**${n0(r.units)}**`)] },
    ], source: 'Company; GAM estimates (checked against the model in TMCV.ctx.js)' } },
  ],
};

const iveco = {
  id: 'iveco', nav: 'The Iveco bid', kicker: 'Iveco', title: 'Iveco: triples the revenue at half the margin; open on 30-Sep-2026, and not in our numbers',
  blocks: [
    { p: `On 30-Jul-2025 Tata Motors agreed an all-cash voluntary tender offer for Iveco Group N.V. (trucks, buses, vans and FPT powertrains; Italy) at €${IV.offerPricePerShareEur} a share, ~€3.8 bn (₹41,691 cr at Mar-26 rates), excluding Iveco's defence business, which was sold separately and whose proceeds go to Iveco's shareholders as a special dividend. Consob approved the offer document on 3-Sep-2026; the acceptance period runs from 7-Sep to 26-Oct-2026 (payment 30-Oct-2026, reopening 2-6 November, unless extended). **On 30-Sep-2026 the offer was open and nothing had been acquired.**` },
    { exhibit: { type: 'table', title: 'Iveco in the numbers we can source (to 30-Sep-2026)', head: ['Item', 'Value', 'Source'], wide: [1], rows: [
      ['Price', `€${IV.offerPricePerShareEur}/share (cum dividend), ~€3.8 bn equity`, 'AR FY26; Reg. 30 filing 4-Sep-2026'],
      ['Combined group', `~€${IV.combinedRevenueEurBn} bn revenue, 540k+ vehicles; ~50% Europe, 35% India, 15% Americas`, 'Autocar Pro, 31-Jul-2025 (company briefing)'],
      ['Profitability', `Iveco EBIT ~${IV.ivecoEbitPct}% vs Tata CV ~${IV.tataEbitPct}%; Iveco ROCE ~${IV.ivecoRocePct}% vs ~40%; "two times EBITDA" (CFO)`, 'Autocar Pro, 31-Jul-2025'],
      ['Funding', rup(IV.funding), 'Autocar Pro; AR FY26 (guarantee ₹41,691 cr)'],
      ['Already invested', 'GBP300 mn (₹3,510 cr) equity in TML CV Holdings Pte during FY26', 'AR FY26 note 6'],
      ['Management targets', 'ROCE 30-35% for the enlarged group (Investor Day); EPS-accretive from year two after the capital raise (CFO, Jul-2025)', 'JM Financial 24-Jun-2026; Autocar Pro'],
    ], source: 'As listed; Iveco\'s own accounts were not used (see gaps)' } },
    { exhibit: { type: 'table', title: 'How the street treats Iveco, and what it is worth per TMCV share', head: ['View', 'Value / share (₹)', 'Comment'], wide: [2], rows: [
      ['GAM base: at cost (no value created or destroyed)', '0', 'Price paid = value; the ₹3,510 cr already invested stays in net cash at book'],
      ['Motilal Oswal, JM Financial, ICICI Securities', '0', 'No value: limited visibility, European cycle, debt funding'],
      ['Elara', '11', 'Small positive'],
      ['Emkay (May-2026)', '70', '4.6x CY27E EV/EBITDA after SPV debt, 50% probability'],
      ['Equity raise (~€1 bn) at the 30-Sep price', `~${Math.round(1000 * eurInr / 100 / price)} cr new shares (~${Math.round(1000 * eurInr / 100 / price / shares * 100)}% dilution)`, 'Value-neutral if priced fairly; not in our share count'],
    ], source: 'Broker notes (Aug-2026; Emkay May-2026); GAM Research' } },
    { callout: `**Our view:** the logic is sound (Iveco fills TMCV's gaps in vans, buses and Euro-6 trucks; Tata gives Iveco Indian sourcing and emerging markets) but the risk is real: Europe's truck cycle, Italian job commitments (no plant closures or layoffs for two years), integration of a company with more revenue than TMCV, and a balance sheet that goes from net cash to net debt. The Tata Capital stake (₹${n0(TC_MV)} cr at market) is earmarked to help fund it. We would value synergies only once they show up.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: real in heavy trucks (scale, network, brand), thin in small CVs',
  blocks: [
    { verdicts: D.moat.map(([area, v, ev]) => [area, v, rup(ev), v.startsWith('Strong') ? 'Durable' : v.startsWith('Weak') ? 'Contested' : 'Partial']), head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; presentations; GAM Research' },
    { callout: '**Verdict:** a narrow-to-moderate moat. Market leadership, the dealer and service network and Tata Cummins engines are hard to copy, and pricing discipline lifted margins through FY26. But it does not stop the cycle: in downturns volumes fall for everyone, and in small CVs Mahindra has taken share. Returns are exceptional now (ROCE >60%) because the asset base is old and depreciated, not only because of the moat.' },
  ],
};

module.exports = { segments, iveco, moat };
