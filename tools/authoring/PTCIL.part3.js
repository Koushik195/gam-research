// PTC Industries report, part 3: Aerolloy (titanium and superalloys), the legacy castings and Trac, competitive advantage.
const X = require('./PTCIL.ctx');
const { C, BL, EN, SG, n0, n1, pc, aeroShare, F } = X;
const cap = C.capacity;
const q = SG.quarterly;

const aerolloy = {
  id: 'aerolloy', nav: 'Aerolloy: titanium & superalloys', kicker: 'The growth engine', title: `Aerolloy: ₹${n0(EN.aerolloy.revFy26)} cr of revenue at ~42% margins; we need it to reach ~₹1,150 cr by FY29E`,
  blocks: [
    { p: `Aerolloy is why PTC trades at ~₹33,000 cr. In five years it has built a vertically integrated titanium and superalloy chain in Lucknow: melting (vacuum arc remelting for titanium, 1,500 tpa; vacuum induction melting for nickel and cobalt superalloys; plasma arc melting), large vacuum investment casting, a 4,500/5,100-tonne open-die forging press, and, under commissioning at 30-Sep-2026, a 5,000 tpa electron-beam cold-hearth furnace (EBCHR) that can recycle titanium scrap into aerospace-grade ingot. Rolling mills for plate, sheet and bar sit in capital work in progress. ICRA put the project at ~₹700 cr, ~₹400 cr spent by April 2026.` },
    { exhibit: { type: 'table', title: 'Capacity at the Strategic Materials Technology Complex, Lucknow', head: ['Asset', 'Size', 'Status (as of 30-Sep-2026)', 'Source'], wide: [2], rows: cap.rows, source: 'ICRA (27-Apr-2026); AR FY26 (8-Sep-2026); Q3FY26 and Q4FY26 presentations; ICICI Securities (2-Jun-2026)' } },
    { pair: [
      { type: 'column', title: 'Aerolloy total income by quarter (₹ crore)', unit: '₹ crore', x: ['Q1FY26', '9MFY26 avg', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Total income', values: [q[0].aerolloyTi, Math.round(SG.nineMonthFy26.aerolloyTi / 3 * 10) / 10, q[3].aerolloyTi, q[4].aerolloyTi], fmt: 'n1' }], labels: 'all', source: 'Q3FY26-Q1FY27 presentations; Q1FY26 from Q1FY27 growth (+466%); Q4FY26 = FY26 less 9M (GAM)' },
      { type: 'column', title: 'Aerolloy\'s share of our group EBITDA rises to ~84%', unit: '% of line EBITDA', x: ['FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Aerolloy share', values: [0, 1, 2].map(i => Math.round(aeroShare(i))), fmt: 'pct0' }], labels: 'all', source: 'GAM Research business-line build' },
    ] },
    { exhibit: { type: 'table', title: 'Customer programmes (dated; values not disclosed unless stated)', head: ['Customer', 'What', 'When', 'Stage'], wide: [1], rows: [
      ['Safran Aircraft Engines', 'Aero-engine castings; strategic collaboration', 'Order reported Mar-2025', 'Qualification / low rate'],
      ['Honeywell Aerospace', 'Long-term agreement: titanium and superalloy castings', 'FY26', 'Low rate'],
      ['Blue Origin', 'Large superalloy castings for the BE-4 rocket engine', 'Q3FY26 (Jan-2026)', 'Development and supply'],
      ['ISRO (VSSC)', 'Double-VAR titanium ingots', 'Q3FY26', 'Supply'],
      ['BrahMos Aerospace', 'Strategic metallic airframe system and integration (first systems-level order)', 'Jul-2026', 'Development'],
      ['ARDE (DRDO)', 'Titanium cradle for the 105 mm light tank', 'Jul-2026', 'Design and development'],
      ['Gun Factory Kanpur', 'Two major artillery gun components', 'Jul-2026', 'Development'],
      ['Airbus', 'Machined titanium castings for A320neo, A330neo, A350', 'Aug-2026', 'Development; serial supply subject to qualification'],
    ], source: 'AR FY26 Board\'s report and MD&A; presentations (Feb, Jun, Aug-2026); ICICI Securities (31-Mar-2025 note title on Trendlyne)' } },
    { callout: `**Our assumptions:** Aerolloy revenue of ₹${n0(BL.FY27E.aerolloy)} cr / ₹${n0(BL.FY28E.aerolloy)} cr / ₹${n0(BL.FY29E.aerolloy)} cr (FY27-29E) at a 41-42% EBITDA margin. That is a 6.6x rise in three years, yet below the street: ICICI Securities' group revenue of ₹2,187 cr in FY28E implies Aerolloy well above ₹1,200 cr a year earlier than we do. The gap is timing. A qualified aerospace part typically takes 2-4 years from first article to serial supply, PTC holds no earnings calls and discloses no order book, and management's own FY27 priorities are commissioning and moving qualifications "towards serial volumes". We would rather be late than early.` },
  ],
};

const legacy = {
  id: 'legacy', nav: 'Castings & Trac', kicker: 'The base businesses', title: 'The base: castings growing ~10-20% at ~10% margins, and a UK machine shop near breakeven',
  blocks: [
    { p: `The standalone castings business grew revenue 19% to ₹${n0(EN.standalone.revFy26)} cr in FY26, but its EBITDA (company basis, including ₹${n1(EN.standalone.oiFy26)} cr of other income) fell 7% to ₹${n1(EN.standalone.ebitdaInclOiFy26)} cr and profit 6% to ₹${n1(EN.standalone.patFy26)} cr; in Q1FY27 standalone profit fell another 37% year on year. Before other income its margin is ~10%. These are export castings for valves, pumps and marine propulsion: a good, specialised foundry business, not a high-margin one.` },
    { p: `Trac Precision earned ₹${n0(EN.trac.revFy26)} cr of revenue and ₹${n1(EN.trac.ebitdaFy26)} cr of EBITDA (6.3%) in its first full year with PTC, and ₹${n1(EN.trac.patFy26)} cr of profit. Its Q1FY27 EBITDA margin improved to ~8.5% (₹6.1 cr on ₹71.4 cr). UK wages made group employee cost jump from 18% to 25% of revenue. We assume Trac grows 12-17% a year with the margin recovering to 10% by FY29E; it matters for capability (finished parts) more than for profit.` },
    { exhibit: { type: 'table', title: 'Business-line build (₹ crore; margins = EBITDA before other income)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['PTC standalone castings', n0(BL.FY25.standalone), n0(BL.FY26.standalone), ...['FY27E', 'FY28E', 'FY29E'].map(y => n0(BL[y].standalone))],
      ['  margin', '', '~10%', ...BL.margin.standalone.map(m => `${m}%`)],
      ['Aerolloy Technologies', n0(BL.FY25.aerolloy), n0(BL.FY26.aerolloy), ...['FY27E', 'FY28E', 'FY29E'].map(y => n0(BL[y].aerolloy))],
      ['  margin', '', '~42%', ...BL.margin.aerolloy.map(m => `${m}%`)],
      ['Trac Precision (UK)', n0(BL.FY25.trac), n0(BL.FY26.trac), ...['FY27E', 'FY28E', 'FY29E'].map(y => n0(BL[y].trac))],
      ['  margin', '', '6.3%', ...BL.margin.trac.map(m => `${m}%`)],
      ['Intra-group sales', n0(BL.FY25.intra), n0(BL.FY26.intra), ...['FY27E', 'FY28E', 'FY29E'].map(y => n0(BL[y].intra))],
      { hl: true, cells: ['**Consolidated revenue**', '**308**', '**603**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['EBITDA margin (model)', '24.4%', '22.2%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'AR FY26 and FY25 (MD&A, AOC-1); GAM Research estimates. The build is checked against model revenue and EBITDA in PTCIL.ctx.js.' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real capability moat in the making, not yet a proven earnings moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: [
      ['Process know-how and qualifications', 'Strong', 'NADCAP approvals from 2023; AS9100; qualifications with Safran, Honeywell, Siemens Energy, Elbit, Kongsberg, Baker Hughes (AR FY26)'],
      ['Scarce capacity (aerospace titanium, large vacuum castings)', 'Strong', 'Few suppliers globally; VSMPO largely shut out; EBCHR 5,000 tpa among the larger single-site recycling units'],
      ['Customer switching costs', 'Medium-strong', 'Once qualified, a part is rarely re-sourced; but PTC is the challenger, not the incumbent'],
      ['Cost advantage', 'Unproven', 'Indian labour and recycled feedstock should help; Trac\'s UK costs and ramp-up costs hide it today'],
      ['Scale', 'Weak', `Group revenue ₹603 cr vs incumbents with billions of dollars of sales`],
      ['Domestic policy support', 'Medium', 'Defence corridor, indigenisation lists, DRDO/BrahMos orders; MIDHANI is a state-owned rival'],
    ], source: 'GAM Research' } },
    { callout: '**Verdict:** PTC has built something hard to copy: melting, casting, forging and machining of aerospace titanium and superalloys, with qualifications at demanding customers. That is a capability moat. It is not yet an earnings moat: group ROE is 7%, cash flow is negative and the big customers are still in development or low-rate supply. If serial contracts arrive, the moat is real; if they keep slipping, it is an expensive plant.' },
  ],
};

module.exports = { aerolloy, legacy, moat };
