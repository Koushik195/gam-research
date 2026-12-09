// BDL report, part 3: the order book and execution, the product lines (air defence, anti-tank and underwater, exports), moat.
const X = require('./BDL.ctx');
const { C, A, n0, n1, rup, sd, SG, A26, A25, b } = X;
const RPO = SG.rpo;

const orders = {
  id: 'orders', nav: 'Order book & execution', kicker: 'Orders', title: `The order book: ₹${n0(RPO.total)} cr, and the company's own schedule for delivering it`,
  blocks: [
    { p: `BDL's order book rose from ₹19,434 cr at Mar-2024 to ₹22,814 cr at Mar-2025 and ₹${n0(RPO.total)} cr at Mar-2026, after inflows of ₹6,668 cr in FY25 and ₹${n0(A26.inflow)} cr in FY26 (anti-tank missiles including the ₹2,096 cr Invar order, unified launchers, VSHORAD, UAV-launched missiles and upgraded Akash). Unusually, the annual report says when it expects to deliver: ₹${n0(RPO.y1)} cr within a year, ₹${n0(RPO.y2)} cr in one to two years, ₹${n0(RPO.y3)} cr in two to three years and ₹${n0(RPO.later)} cr later, with ₹${n0(RPO.ldExposure)} cr of the book exposed to liquidated damages for lateness. Between April and September 2026 BDL signed ₹1,348 cr with HAL (Helina launchers and countermeasure dispensers, 24-Jun) and ₹811 cr for SAAW glide weapons for the Air Force (23-Sep). The big one, QRSAM (~₹10,000-12,000 cr for BDL per ICICI Securities and Antique), still awaited Cabinet approval on 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'Orders and pipeline (₹ crore)', head: ['Item', 'Value', 'Detail', 'Source'], wide: [2], rows: C.orders.map(o => [o.item, n0(o.value), rup(o.note), `${o.src.split(' (')[0].replace(/^https?:\/\/(www\.)?/, '').split('/')[0]} (${o.published})`]), source: 'AR FY26; Jun-2026 presentation; MOSL and ICICI Direct notes; press reports of BSE filings' } },
    { exhibit: { type: 'table', title: 'Why FY26 revenue fell 27%, and what has happened since', head: ['Programme', 'Problem', 'Status at 30-Sep-2026'], wide: [1, 2], rows: [
      ['Akash (surface-to-air)', 'Radars and communication systems from another vendor came late; batches tested but awaiting government clearance; new versions needed fresh clearances', 'Deliveries resumed in Q1FY27 (revenue ₹572 cr, +131%); finished goods ₹1,231 cr at Mar-2026 still to clear'],
      ['Astra Mk1 (air-to-air)', 'Seekers from an outside vendor were late; BDL will import them (small margin cost)', 'Revenue expected from Q3FY27 (MOSL, 14-Aug-2026)'],
      ['Supply chain', 'West Asia disruption and an adverse mix (Nuvama); import content up (imported material ₹290 cr vs ₹110 cr in FY25, AR)', 'Bought-out share rising (Goldman Sachs)'],
    ], source: 'MOSL (28-May and 14-Aug-2026), ICICI Securities (29-May-2026), Nuvama (May-2026) as reported, AR FY26 MD&A' } },
    { callout: '**So what:** the order book is not the risk; the conversion is. The company\'s own schedule implies revenue of roughly ₹4,650 cr in FY27 from existing orders. Q1FY27 delivered ₹572 cr, so the year now needs ~₹3,900 cr in nine months, more than BDL has ever booked in a full year since FY18. We model {{F.sales.0|num}} cr for FY27, assuming most of the held inventory clears in H2.' },
  ],
};

const products = {
  id: 'products', nav: 'Product lines', kicker: 'Products', title: 'Air defence is the engine; anti-tank and torpedoes are the base; exports came and went',
  blocks: [
    { exhibit: { type: 'table', title: 'Where BDL\'s revenue comes from', head: ['Line', 'Products', 'What drives it', 'Our view'], wide: [1, 2, 3], rows: [
      ['Surface-to-air missiles', 'Akash (Army and Air Force), MRSAM, QRSAM (to come), VSHORAD (laser beam riding)', 'Air-defence priority; DAC approved MRSAM and VSHORADS again on 3-Jul-2026', 'The largest part of the book and of the FY27-28 ramp (management: FY28 the peak Akash year)'],
      ['Air-to-air and air-launched', 'Astra Mk1, SAAW glide weapons, ULPGM, Helina/Dhruvastra, CMDS', 'Air Force and HAL helicopter programmes', 'Astra from Q3FY27 on imported seekers; Helina revenue from FY28 (Goldman Sachs)'],
      ['Anti-tank missiles', 'Milan 2T, Konkurs-M, Invar (licensed), Nag; Amogha-III in development', 'Army replacement of older stocks; MPATGM approved by the DAC', 'Steady base; licensed products face private and foreign competition for the next generation'],
      ['Underwater weapons', 'Light and heavyweight torpedoes, Varunastra, decoys', 'Navy; a ₹500 cr naval-systems plant planned in Andhra Pradesh', 'Small today; first production-grade wire-guided heavyweight torpedo delivered (ICICI Direct)'],
      ['Exports', 'Akash and other systems to friendly countries', `₹${n0(A25.exports)} cr in FY25, ₹${n0(A26.exports)} cr in FY26; export book ₹417 cr`, 'A FY25 spike, not yet a business; management wants 25% of revenue'],
    ], source: 'AR FY26 (product list, chairman\'s letter); Jun-2026 presentation; broker notes May-Aug 2026. Revenue by programme is not disclosed.' } },
    { pair: [
      { type: 'column', title: 'Revenue by customer: exports halved in FY26', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Government of India', values: [A25.govt, A26.govt], fmt: 'num' }, { name: 'Exports', values: [A25.exports, A26.exports], fmt: 'num' }, { name: 'Others (HAL, DPSUs)', values: [A25.others, A26.others], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38(20)B' },
      { type: 'column', title: 'Value of production ran ahead of revenue in FY26', unit: '₹ crore', x: SG.annual.map(a => a.fy), series: [{ name: 'Value of production', values: SG.annual.map(a => a.valueOfProduction), fmt: 'num' }, { name: 'Revenue', values: SG.annual.map(a => a.revenue), fmt: 'num' }], labels: 'none', source: 'Jun-2026 investor presentation' },
    ] },
    { callout: '**So what:** BDL is a production house for other people\'s designs. That gives it near-certain volume when the forces order a DRDO missile, but little control over timing (subsystem vendors, trials, clearances) and limited pricing power. The margin rises when exports and mature programmes dominate (FY22-24: 16-26%) and falls when imported or bought-out content rises (FY25-26: 9-14%).' },
  ],
};

const moatRows = [
  ['Nomination as DRDO\'s production agency', 'Strong', 'Akash, Astra, Nag, Helina, QRSAM developed with BDL as producer; no other Indian firm builds these missiles at scale', 'Near-certain share of today\'s programmes'],
  ['Installed base and qualification', 'Strong', 'Fifty years of missile production; three plants plus new SAM lines; certified test ranges and facilities', 'Hard for a new entrant to qualify quickly'],
  ['Technology ownership', 'Weak', 'Designs belong to DRDO or foreign licensors; key subsystems (radars, seekers) come from other vendors', 'Value accrues to the designer and suppliers as much as to BDL'],
  ['Pricing', 'Weak', 'Cost-plus with a nominated customer; EBITDA margin 9-26% over five years', 'No premium pricing; margin depends on mix'],
  ['Next-generation programmes', 'Contested', 'Policy targets 50% private share of production; Elara and Nuvama flag private missile entrants', 'Share of the 2030s market not guaranteed'],
  ['Exports', 'Unproven', '₹1,270 cr (FY25) then ₹702 cr (FY26); export book ₹417 cr', 'Upside option, not a moat'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a state-granted position in missile production, without ownership of the designs',
  blocks: [
    { verdicts: moatRows, head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'GAM Research from AR FY26, broker notes and press reports to 30-Sep-2026' },
    { callout: '**Verdict: a real but borrowed moat.** For the missiles India already orders, BDL is the default producer and a new entrant would need years to qualify. But the moat is granted by policy (nomination), not earned through owned technology, and it has not delivered pricing power or steady margins. The government\'s push for private production is the main threat to BDL\'s share of the next generation.' },
  ],
};

module.exports = { orders, products, moat };
