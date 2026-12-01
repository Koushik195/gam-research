// Gravita India report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./GRAVITA.ctx');
const { C, D, n0, n1, yr } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const y26 = yr('FY26'), sh = k => Math.round(y26[k] / y26.consRev * 100);
const ept = (k, fy) => n0(yr(fy)[k]);

const business = {
  id: 'business', nav: 'What Gravita does', kicker: 'The business', title: 'A scrap-to-metal recycler: lead from used batteries, plus aluminium, plastics and now copper',
  blocks: [
    { p: rup(`${C.business.what} The model is simple: buy scrap (used batteries, cable and lead scrap, aluminium and plastic scrap) from its own yards, collectors and importers; smelt and refine it; sell refined lead, alloys and oxides, mostly to battery makers. Metal prices are passed through and hedged back to back on LME/MCX, so Gravita earns a spread per tonne, which it reports as EBITDA per tonne. **Lead** was ${sh('leadRev')}% of FY26 revenue (segment result ₹${n0(y26.leadRes)} cr), **aluminium** ${sh('alRev')}%, **plastics** ${sh('plRev')}%, **copper** ${sh('cuRev')}% (20 days of RMIL) and turnkey/others the rest.`) },
    { exhibit: { type: 'table', title: 'The segments (FY26)', head: ['Segment', 'What it makes', 'Revenue (₹ cr)', 'Segment result (₹ cr)', 'Volume (t)', 'EBITDA per tonne (₹)', 'Customers / markets'], wide: [1, 6], rows: [
      ['**Lead**', 'Refined lead, specific alloys, lead oxides (red lead, litharge), sheets, powder, shots', n0(y26.leadRev), n0(y26.leadRes), n0(y26.leadT), ept('leadEpt', 'FY26'), 'Battery makers in India and abroad (Korea, Middle East, Asia); two customers 39% of group revenue'],
      ['**Aluminium**', 'Alloys (ADC12 etc.) from aluminium scrap; mostly overseas plants', n0(y26.alRev), n0(y26.alRes), n0(y26.alT), ept('alEpt', 'FY26'), 'Die-casters, auto-part makers'],
      ['**Plastics**', 'PP granules from battery cases and other scrap', n0(y26.plRev), n0(y26.plRes), n0(y26.plT), ept('plEpt', 'FY26'), 'Battery-case makers'],
      ['**Copper (RMIL)**', 'Copper and copper alloys: sheets, strips, brass cups, foils', n0(y26.cuRev), n0(y26.cuRes), n0(y26.cuT), n0(y26.cuEpt), 'Electrical, defence, auto; ~40% exports'],
      ['Turnkey and others', 'Recycling plants built for others; rubber (tyre to oil); lithium-ion pilot', n0(y26.othRev), n0(y26.othRes), '–', '–', '70+ turnkey projects abroad'],
    ], source: 'AR FY26 note 45 (segment revenue and result); quarterly presentations (volumes, EBITDA per tonne; copper is Q4FY26, ~20 days)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Plants and capacity', rup(C.business.plants)],
      ['Scrap sourcing', rup(C.business.procurement)],
      ['Customers', rup(C.business.customers)],
      ['Where revenue comes from', rup(C.business.geography)],
      ['Value-added products', rup(C.business.vap)],
    ], source: 'AR FY26; Q1FY27 presentation (27-Jul-2026); Q4FY26 presentation' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From one Jaipur smelter (1992) to 14 plants on three continents; a QIP in 2024 and copper in 2026',
  blocks: [
    { p: 'Rajat Agrawal started a lead recycling plant in Jaipur in 1992 and went abroad early: Sri Lanka (2000), Ghana (2006) and then a string of small African plants close to scrap. Gravita listed in 2010, added aluminium and plastics recycling in the 2010s, a turnkey plant-building arm, and in the 2020s a large port-side complex at Mundra. FY22 was the step change: profit nearly tripled as volumes and the lead spread rose. In Dec-2024 it raised ₹1,000 cr in a QIP; in Mar-2026 it bought RMIL (copper alloys) and in 2026 started a lithium-ion recycling pilot. The founder family has sold down from 73% to 55.9% since 2023.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What', 'Impact on the numbers'], wide: [1, 2], rows: [
      ...C.corporateActions.map(c => [X.shortDate(c.date), rup(c.what), {
        '2010-11-19': 'Listing; a small cap for a decade (market value below ₹1,000 cr until 2021).',
        '2023-12-31': 'No effect on the company; free float and institutional ownership rose.',
        '2024-12-19': '+6.9% shares; net worth +₹981 cr; FY25 interest fell; treasury income rose (FY26 ₹57 cr).',
        '2025-06-30': 'No effect on the company; promoter holding 55.9%.',
        '2026-01-31': 'Option on battery-metal recycling; no volume in management\'s FY29 plan.',
        '2026-02-28': 'Capacity for ~+40% lead volume; ran at ~50% in Q1FY27 (scrap shortage).',
        '2026-03-12': 'Revenue +42% in Q1FY27 (copper ₹376 cr); goodwill ₹163 cr; borrowings +₹450 cr in FY26; margin dilutive.',
        '2026-06-15': 'Phagi lead capacity 75,819 t; rating upgrade lowers funding cost.',
        '2026-07-28': 'Small cost savings; no material revenue effect.',
      }[c.date] || '–']),
    ], source: 'Annual reports FY25-26; presentations; calls; exchange filings as cited in company.json; Screener.in' } },
  ],
};

const I = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Lead recycling: a big, mostly informal industry that regulation is slowly formalising',
  blocks: [
    { p: rup(I.demand) },
    { bullets: [
      `**Regulation (EPR).** ${rup(I.regulation)}`,
      `**Economics.** ${rup(I.pricing)}`,
      `**Copper.** ${rup(I.copper)}`,
      '**Competition.** In formal lead recycling Gravita competes with battery makers\' own smelters (Exide, Amara Raja have captive recycling), Pondy Oxides, Nile and many unlisted plants; the informal sector competes on price by skipping pollution controls and GST. Abroad it buys scrap against traders and Chinese and Korean smelters.',
    ] },
    { callout: '**Why it matters:** Gravita\'s volumes depend on scrap it can buy, not on demand for lead (which grows with batteries at mid-single digits). Scrap supply depends on regulation at home (how fast the informal 60% shrinks) and on shipping and trade policy abroad (Q1FY27 showed how a Gulf disruption cuts imports). The spread widens when scrap is short and narrows when it is plentiful.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the EPR tailwind reach Gravita? Yes, slowly; volumes are still set by scrap supply',
  blocks: [
    { exhibit: { type: 'table', title: 'Four tailwinds, tested', head: ['Tailwind', 'Evidence it is real', 'Does it reach Gravita?', 'Catch'], wide: [1, 3], rows: [
      ['EPR under the Battery Waste Management Rules 2022', 'Recycling obligations rising to 90% by FY27; CPCB portal, audited certificates, EPR exchange', 'Yes: EPR credits and formal scrap flows; domestic sourcing ~35% of Indian plants\' scrap (Q1FY27)', 'Enforcement is gradual; informal share still ~60%; lead volumes +7% in FY26'],
      ['End-of-life vehicle rules 2025 and scrappage', 'Formal chain of custody for vehicle batteries', 'Partly: more battery scrap to registered dismantlers', 'Slow ramp; volumes small so far'],
      ['Copper and electrification', 'Copper demand for grids, EVs, electricals', 'Yes since Mar-2026 (RMIL)', 'Low margin per rupee of revenue (~6%); imported scrap and working capital'],
      ['Value-added products', 'VAP 42% (FY26) → 63% (Q1FY27; ~50% ex copper)', 'Yes', 'Part of the rise is copper being all value-added'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Verdict:** the regulatory tailwind is real and reaches Gravita, which is why it has grown faster than lead demand. But it works slowly, and in FY26-Q1FY27 lead volumes were held back by scrap supply (and by the timing of approvals for new capacity), not by demand. The tailwind shows up more in the spread (₹20,000 → ₹22,000-24,000 per tonne) than in tonnes, and part of the spread gain is a shortage that management expects to fade.' },
  ],
};

module.exports = { business, history, industry, tailwind };
