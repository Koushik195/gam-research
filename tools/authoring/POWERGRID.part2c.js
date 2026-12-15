// POWERGRID report, part 2c: operations (availability, tripping, collections, network added) and the businesses outside
// transmission (consultancy and smart meters, telecom, storage, PGInvIT, joint ventures, international).
const X = require('./POWERGRID.ctx');
const { n0, n1, rup, OPS, NET, BIZ, TB, Q1, BS, C } = X;
const Y = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: `Operations: ${OPS.availabilityPct.FY26}% availability, receivable days down from ${Math.round(OPS.receivableDays.FY24)} to ${Math.round(OPS.receivableDays.FY26)}, ${n0(NET.added.FY26.ckm)} circuit km added in FY26`,
  blocks: [
    { p: `Availability, the measure the tariff pays on, has been ${Math.min(...Y.map(y => OPS.availabilityPct[y]))}-${Math.max(...Y.map(y => OPS.availabilityPct[y]))}% every year since FY22 (${OPS.availabilityPct.Q1FY27}% in Q1FY27), above the ~98% norm, which earns an incentive (₹664 cr in FY26, ₹485 cr in FY25). Trippings per line fell from ${OPS.trippingPerLine.FY22} (FY22) to ${OPS.trippingPerLine.FY26} (FY26). Collections are strong: the standalone company billed ₹${n0(OPS.billing.FY26)} cr in FY26 and collected ₹${n0(OPS.realisation.FY26)} cr (${OPS.collectionPct.FY26}%); receivable days fell to ${n1(OPS.receivableDays.FY26)} (${n1(OPS.receivableDays.Q1FY27)} in Q1FY27) and dues outstanding to ₹${n0(OPS.outstandingDues.FY26)} cr, helped by the 2022 late-payment-surcharge rules, which let the grid operator restrict power access for states that default.` },
    { pair: [
      { type: 'line', title: `Availability: ${Math.min(...Y.map(y => OPS.availabilityPct[y]))}-${Math.max(...Y.map(y => OPS.availabilityPct[y]))}% for five years`, unit: 'Transmission system availability (%)', x: Y, series: [{ name: 'Availability', values: Y.map(y => OPS.availabilityPct[y]), fmt: 'n2' }], labels: 'all', min: 99.5, max: 100, source: 'Q4FY26 presentation' },
      { type: 'column', title: `Receivable days: ${n1(OPS.receivableDays.FY24)} (FY24) to ${n1(OPS.receivableDays.FY26)} (FY26)`, unit: 'Days (standalone transmission billing)', x: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Receivable days', values: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'].map(y => OPS.receivableDays[y]), fmt: 'n1' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Network added', head: ['', 'FY25', 'FY26', 'Q1FY27', 'Network at Jun-2026'], rows: [
      ['Circuit km of lines', n0(NET.added.FY25.ckm), n0(NET.added.FY26.ckm), n0(NET.added.Q1FY27.ckm), n0(NET.Jun26.ckm)],
      ['Transformation capacity (MVA)', n0(NET.added.FY25.mva), n0(NET.added.FY26.mva), n0(NET.added.Q1FY27.mva), n0(NET.Jun26.mva)],
      ['Substations', NET.added.FY25.substations, NET.added.FY26.substations, '–', NET.Jun26.substations],
    ], source: 'Q4FY26 and Q1FY27 presentations' } },
    { callout: '**Our read:** operations are not the risk. Availability and collections are as good as they get; the operating questions are about building (right of way, transformers, HVDC equipment), not running.' },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'Other businesses', kicker: 'Beyond transmission', title: `Beyond transmission: smart meters, telecom and storage are ~${Math.round((BIZ.consultancy.FY26 + BIZ.telecom.FY26) / X.C26.revenue * 100)}% of revenue and a smaller share of profit`,
  blocks: [
    { p: `**Consultancy and smart meters** (₹${n0(BIZ.consultancy.FY26)} cr in FY26, ₹${n0(BIZ.consultancy.FY25)} cr in FY25): the jump is smart metering, done through POWERGRID Energy Services under a service-concession model; ₹${n0(BIZ.smartMeters.FY26)} cr of FY26 income (₹${n0(BIZ.smartMeters.Q1FY27)} cr in Q1FY27) is mostly construction income booked near cost, so it adds revenue but little profit until the meters earn their monthly charges. **Telecom** (POWERTEL, ₹${n0(BIZ.telecom.FY26)} cr) leases fibre strung on the transmission towers to telecom companies and data centres; Q1FY27 revenue fell to ₹${n0(BIZ.telecom.Q1FY27)} cr (₹${n0(BIZ.telecom.Q1FY26)} cr). **Storage and grid services**: Power Grid won its first battery project (Kalikiri, ${TB.bess.mw} MW / ${TB.bess.mwh} MWh, ₹${TB.bess.annualTariffCr} cr a year) and its first synchronous-condenser project; since Mar-2026 CERC allows batteries at transmission substations under the regulated tariff (14% post-tax RoE). **International**: a PPP partnership with Africa50 (Kenya) and a 40% stake in a Uganda line company.` },
    { exhibit: { type: 'table', title: 'Holdings outside the core', head: ['Holding', 'What it is', 'In our numbers'], wide: [1, 2], rows: [
      ['PGInvIT (15% of units)', 'The InvIT Power Grid sponsored in 2021 with five TBCB lines; units held at fair value', 'Interest and distributions ~₹128 cr a year in other income; ~₹1 a share of value, inside book'],
      ['Torrent Power Grid, Teesta Valley Power Transmission, Parbati Koldam (JVs)', `Classified as held for sale at Mar-2026 (assets ₹${n0(BS.heldForSale)} cr, liabilities ₹${n0(BS.heldForSaleLiab)} cr)`, 'No gain assumed; equity-accounted profit no longer recognised'],
      ['EESL (JV)', 'Energy Efficiency Services; loss-making', `Impairment ₹${n0(X.OO.FY26.eeslImpairmentStandalone)} cr in FY26 (standalone); JV share −₹132 cr in FY26`],
      ['PTC India and other quoted investments', 'Small minority stakes', 'Dividends in other income'],
    ], source: 'AR FY26 notes; Q1FY27 webinar' } },
    { callout: '**Our read:** these businesses are real but small. Smart meters inflate revenue more than profit for now; storage could become a second regulated asset class, but the first projects are tiny against a ₹3.3 lakh cr asset base. We do not value any of them separately.' },
  ],
};

module.exports = { operations, newbiz };
