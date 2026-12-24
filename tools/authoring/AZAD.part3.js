// Azad Engineering report, part 3: Energy & Oil & Gas, Aerospace & Defence (incl. the turbojet), the new plants, moat.
const X = require('./AZAD.ctx');
const { C, D, BL, YRS, LNAME, lineGr, lineShare, n0, n1, pc, rup, F } = X;
const OB = C.orderBook;

const energy = {
  id: 'energy', nav: 'Energy & Oil & Gas', kicker: 'The core business', title: `Energy & Oil & Gas: ₹${n0(BL.FY26.energy)} cr in FY26 (+${Math.round(lineGr('FY25', 'FY26', 'energy'))}%), four dedicated OEM plants, and we forecast ~₹${n0(BL.FY29E.energy)} cr by FY29E`,
  blocks: [
    { p: `Turbine airfoils are Azad's franchise. A gas or steam turbine has hundreds of blades and vanes, each forged and machined to a few microns (CARE: tolerances as low as four to five microns), and replaced on a schedule over the turbine's life. Azad supplies compressor and turbine blades to GE Vernova, Siemens Energy, Mitsubishi Heavy Industries, Baker Hughes, MAN and Arabelle (nuclear). Its customers control ~75% of the global gas-turbine market. Energy & Oil & Gas revenue rose ${Math.round(lineGr('FY25', 'FY26', 'energy'))}% in FY26 to ₹${n0(BL.FY26.energy)} cr and 26.7% in Q1FY27; the energy order book was ₹${n0(OB.energy)} cr at Mar-2026 (CARE).` },
    { exhibit: { type: 'table', title: 'The Tunikibollaram Centre of Excellence: customer-dedicated plants', head: ['Plant', 'Size', 'Opened', 'Status at 30-Sep-2026'], wide: [3], rows: [
      ['Mitsubishi Heavy Industries', '7,200 sq m', 'Mar-2025', 'Producing; hot-section nozzle-vane line 7-8 months from completion (Aug-2026)'],
      ['GE Vernova (Steam Power)', '7,600 sq m', 'Apr-2025', 'Producing'],
      ['Siemens Energy', '7,200 sq m', 'Sep-2025', 'Ramping'],
      ['Baker Hughes', '7,600 sq m', 'Apr-2026', 'Ramping; qualifications in Q1FY27'],
      ['GE Vernova (Gas Power), two plants', '7,600 sq m each', 'Late Sep-2026', 'Just opened (press reports, 29-Sep-2026)'],
      ['Remaining plant(s)', '–', 'FY27 (civil work)', 'Phase 1 ~94,899 sq m in all; Phase 2 67,267 sq m planned'],
    ], source: 'Q1FY27 presentation pp.8-9, 20; Q1FY27 call; Business Today and ICICI Securities (29-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Our energy forecast: ~29% a year', unit: 'Energy & Oil & Gas revenue (₹ crore)', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Energy & Oil & Gas', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].energy), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'Plant revenue potential at full use (management)', unit: '₹ crore', x: ['FY26 group revenue', 'Eight new plants at full use (low)', 'Eight new plants (high)'], series: [{ name: '₹ crore', values: [Math.round(X.A.sales[X.b]), 1200, 1440], fmt: 'num' }], labels: 'all', source: 'Q1FY27 call (₹150-180 cr per plant); ICICI Direct (10-Aug-2026) for the ₹1,440 cr upper end' },
    ] },
    { callout: `**What has to go right:** each dedicated plant runs only the parts its customer has qualified there. FY26 was spent moving machines in, requalifying parts on new floors ("delta qualifications") and hiring. Management said 80% of that was done by Q1FY27 and that sales would show it "from Q3 onwards". We assume Energy grows ${pc(lineGr('FY26', 'FY27E', 'energy'))} / ${pc(lineGr('FY27E', 'FY28E', 'energy'))} / ${pc(lineGr('FY28E', 'FY29E', 'energy'))}; reaching ~₹${n0(BL.FY29E.energy)} cr by FY29E still leaves the new plants well short of the ~₹1,200 cr management calls full use. The energy order book alone (₹${n0(OB.energy)} cr) covers about five years of our forecast energy revenue.` },
  ],
};

const aero = {
  id: 'aero', nav: 'Aerospace & Defence', kicker: 'The option', title: `Aerospace & Defence: ₹${n0(BL.FY26.aero)} cr in FY26 and the first Indian turbojet; we forecast ~₹${n0(BL.FY29E.aero)} cr by FY29E`,
  blocks: [
    { p: `A&D revenue first crossed ₹100 cr in FY26 (₹${n0(BL.FY26.aero)} cr, +${Math.round(lineGr('FY25', 'FY26', 'aero'))}%) and grew 24.7% in Q1FY27. It is mostly engine, APU and hydraulic parts for Honeywell, GE Aviation and Eaton, and airframe and missile parts for Indian programmes. The aerospace order book was ₹${n0(OB.aerospace)} cr at Mar-2026. Three aero-engine makers are qualifying Azad's rotating parts: Rolls-Royce and Pratt & Whitney Canada under long-term contracts, and Safran under an MoU (AR FY26 Chairman's letter). The first Rolls-Royce qualification batch was due in Q2FY27.` },
    { p: 'On 22-Jul-2026 Azad delivered India\'s first indigenous expendable turbojet engine (350 kg thrust class, designed by GTRE) to DRDO and the Ministry of Defence: the first time it has built and assembled a complete propulsion system rather than parts. Management said weapon-platform testing would follow in 4-6 weeks, then airworthiness certification, and that it has been "advised to prepare for a significant scale-up". It also said it does not know the volumes ("2 digits or 4 digits, we don\'t know") and will not give margins until it has built "at least 5, 6 engines in a row".' },
    { exhibit: { type: 'table', title: 'Aerospace programmes (dated; values only where disclosed)', head: ['Customer', 'What', 'Stage at 30-Sep-2026'], wide: [1, 2], rows: [
      ['GTRE / DRDO', 'Advanced Turbo Gas Generator and the expendable turbojet: manufacture, assembly, integration', 'First engine delivered 22-Jul-2026; testing; next 4-5 engines in 8-12 weeks (Aug-2026 call)'],
      ['Rolls-Royce', 'Civil aero-engine parts for the life of the programme', 'First qualification batch due Q2FY27'],
      ['Pratt & Whitney Canada', 'Master terms and purchase agreement: aero-engine components', 'Qualifying'],
      ['Safran Aircraft Engines', 'MoU: critical rotating components', 'Qualifying'],
      ['Honeywell Aerospace', 'Business award (~USD 16 Mn)', 'Supplying'],
    ], source: 'AR FY26 Chairman\'s letter; Q1FY27 call and presentation p.10' } },
    { callout: `**How we treat it:** we forecast A&D at ${pc(lineGr('FY26', 'FY27E', 'aero'))} / ${pc(lineGr('FY27E', 'FY28E', 'aero'))} / ${pc(lineGr('FY28E', 'FY29E', 'aero'))}, taking its share of revenue from ${n1(lineShare('FY26', 'aero'))}% to ${n1(lineShare('FY29E', 'aero'))}%. We put no turbojet production order in the numbers: none had been placed by 30-Sep-2026, and neither volume nor price was known. That is the main upside the street talks about; it is an option, not a forecast.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real qualification moat around a small, concentrated business',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(([a, s, e]) => [a, s, rup(e)]), source: 'GAM Research from CARE (22-Jun-2026), AR FY26, Q1FY27 presentation and call' } },
    { callout: '**Verdict:** there is a moat, and it is the kind that is hard to copy: years of part-by-part qualification, now locked in with dedicated plants. It protects the parts Azad already makes. It does not guarantee the next ones: OEMs choose where to place new parts, can keep them in-house, and Azad is small next to global specialists. Margins of 36-38% are the evidence of pricing power; customer concentration (two customers above 10%) is the price of it.' },
  ],
};

module.exports = { energy, aero, moat, F };
