// Lloyds Metals report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./LLOYDSME.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, ebitdaSep, shares, evNowFy28, peNowFy28, C, ndBy } = X;
const perTurn = ebitdaSep / shares * 0.9; // ~10% of each turn goes to minorities (TEIPL, copper)
const pel500 = AS.build.pelletMt[1] * 500 / 10, ore200 = AS.build.oreMt[1] * 200 / 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an excellent operator at a full price; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** a 26 MTPA captive iron-ore mine on a lease to 2057 with a slurry-pipeline cost edge, two pellet plants running full, DRI and a steel mill about to start; three-quarters of a fast-growing mining contractor; and a stake in a DRC copper-cobalt build-out with inherited debt. Management executes well: projects have come in on time, and margins have risen every year.' },
    { callout: `**What you are paying:** ${n1(evNowFy28)}x our FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS, above the ${n1(OWN.med)}x forward median the stock has averaged since its own turnaround, while mining and steel peers trade below theirs. Net debt goes from ₹${n0(ndBy[2025])} cr (Mar-25) to ~₹${n0(-F.treasury[1])} cr (Mar-28E) in our model, and minorities own a growing slice of EBITDA. The share price rose ~170x in five years; the market already pays for most of what management is building.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}% from ₹${n0(price)}`],
      ['Pellets hold ~₹5,500-5,800 a tonne and ore ~₹2,300 as volumes grow', 'Medium', 'Quarterly EBITDA per tonne; pellet export prices'],
      ['Chemaf financial closure with a 40-50% debt cut and copper output from Q1FY28', 'Medium', 'Announcement expected within months of Aug-2026'],
      ['Steel mill and BHQ on time; third pellet plant approved', 'Medium', 'Q4FY27 commissioning; BHQ by Mar-2028'],
      ['Related-party loans repaid; no new promoter-group transactions', 'Low-Medium', 'AR FY27 notes; Board approvals'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Ore and pellet prices fall', 'Medium', `₹500 a tonne on pellets ≈ ₹${n0(pel500)} cr of FY28E EBITDA; ₹200 a tonne on ore ≈ ₹${n0(ore200)} cr`],
      ['Copper: DRC politics, taxes, export rules; Chemaf financing fails', 'Medium', 'Copper carries ~₹7,600 cr of debt; losses in Q1FY27'],
      ['Capex overruns or a large new steel plant / Panguna commitment', 'Medium', 'Guided ₹11,000-20,000 cr a year excludes both'],
      ['Related-party transactions move value to promoters', 'Medium', '₹1,959 cr of related-party loans; TEIPL and Thriveni Pellets deals'],
      ['Gadchiroli: security, forest and community issues; EC or rail constraints', 'Low-Medium', 'Single mine; all volume growth depends on it'],
      ['TEIPL fuel costs and the NTPC dispute', 'Medium', '~₹300 cr receivable unprovided; margin guidance 28-30% vs 24.6% in Q1'],
    ], source: 'GAM Research; Q1FY27 call; AR FY26' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers, and hold above ~₹${n0(sellAbove)} only if FY28E EBITDA rose well above our ₹{{F.ebitda.1|num}} cr (pellets at Q1 margins, steel and copper on management's schedule).`,
      `**Why we are below the street (median ₹${n0(medTp)}):** our EBITDA is 5-20% lower in FY28-29E, we deduct minorities at value, and we do not add capital work in progress on top of debt-funded projects whose EBITDA is partly in our numbers; our ${MULT.base}x multiple is close to Nomura's 8.3x and I-Sec's 8-10x.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n0(perTurn)} a share after minorities), pellet and ore prices, copper execution and the Chemaf debt deal.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Standalone EBITDA margin Q1FY27', v: '39.2%', d: 'pellets ₹5,803/t, ore ₹2,230/t' },
      { k: 'Net debt', v: '~₹19,000 cr', d: 'Jun-2026, from ~nil at Mar-25' },
      { k: 'Related-party loans', v: '₹1,959 cr', d: 'FY26, on demand' },
      { k: 'EV/EBITDA FY28E', v: `${n1(evNowFy28)}x`, d: `own forward median since Apr-2023 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Pellets', 'Hard balls made from fine iron ore and binders, fired in a kiln; fed to blast furnaces and DRI kilns.'],
      ['DRI / sponge iron', 'Direct reduced iron: iron ore or pellets reduced with coal or gas below melting point; a feed for electric steelmaking.'],
      ['BHQ', 'Banded haematite quartzite: low-grade (~30-40% Fe) ore that must be ground and beneficiated (concentrated) before use.'],
      ['Beneficiation', 'Crushing, grinding and separating ore to raise its iron content.'],
      ['Slurry pipeline', 'A pipeline that carries finely ground ore mixed with water; cheaper than trucks or rail over 85-200 km.'],
      ['EC', 'Environmental clearance: the maximum a mine may produce each year.'],
      ['MDO', 'Mine developer-operator: a contractor that develops and runs a mine for its owner for a fee per tonne.'],
      ['SX-EW', 'Solvent extraction and electrowinning: a process that makes copper cathodes from oxide ore by leaching with sulphuric acid.'],
      ['CCPS / RPS', 'Compulsorily convertible / redeemable preference shares: hybrid capital that, here, is treated as debt.'],
      ['Minorities (NCI)', 'Non-controlling interest: the share of a subsidiary owned by outsiders (24.38% of TEIPL; ~51% of the copper companies).'],
      ['Related party', 'A person or company connected to the promoters or directors; transactions with them need Board and shareholder approval.'],
      ['IPS', 'Industrial promotion subsidy: a Maharashtra state incentive for investment in less-developed districts.'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA (profit before interest, tax, depreciation and other income).'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding them up, less net debt and minorities.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window on the valuation date.'],
      ['Turnaround rule', 'GAM house rule: when earnings break structurally upward, the stock\'s own multiple history starts at the break, paired with the peers\' move over the same window.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended required return on debt and equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': '₹32 cr from ₹2 cr: a tiny base (sponge iron and power, before Surjagarh mining), so the % is not meaningful.',
  'pat@FY21': '₹0.13 cr (audited, AR FY21): sales fell 32% to ₹251 cr in the Covid year; profit near zero.',
  'pat@FY22': '₹97 cr against FY21\'s ₹0.13 cr, so the % is not meaningful; Surjagarh ore starts (see sales).',
  'sales@FY22': '+175%: Surjagarh ore (2.8 MT) starts.',
  'ebitda@FY23': '₹814 cr: ore 3.6 MT; the earnings break (turnaround rule).',
  'otherIncome@FY23': 'Includes a ₹1,194 cr exceptional charge (arbitration award, settled in 0% OFCDs).',
  'pat@FY23': 'Loss after the ₹1,194 cr exceptional charge; ₹902 cr before it.',
  'sales@FY24': '+94%: ore 10 MT (EC raised).',
  'ebitda@FY25': '+13%: EC still 10 MT; DRI up.',
  'sales@FY26': '+155%: ore 22 MT, pellets from the first plant, TEIPL from Jul-2025.',
  'ebitda@FY26': '₹6,205 cr (Screener; ₹6,140 cr after a ₹64 cr CCPS loss): standalone ₹4,516 cr + TEIPL (9 months) + copper.',
  'interest@FY26': '₹510 cr: TEIPL and copper debt consolidated.',
  'pat@FY26': 'To owners, after ₹148 cr of minorities.',
  'capex@FY26': '₹9,962 cr: pellet plants, pipeline, steel mill, copper.',
  'ebitda@Q1FY27': '₹2,782 cr: standalone ₹2,120 cr (39%), TEIPL ₹658 cr, copper −₹25 cr.',
  'sales@FY27E': 'GAM: TEIPL and copper for a full year; ore 18.8 MT, pellets 6.1 MT sold.',
  'ebitda@FY28E': 'GAM: steel mill ramps; pellets ~₹5,200/t; copper ₹600 cr.',
  'interest@FY28E': 'GAM: capitalisation stops as projects commission.',
  'pat@FY29E': 'GAM: minorities take ~9.5% of profit as copper turns profitable.',
};

module.exports = { risks, glossary, statementNotes };
