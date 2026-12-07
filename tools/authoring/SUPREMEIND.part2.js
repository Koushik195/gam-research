// Supreme Industries report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SUPREMEIND.ctx');
const { C, D, SF, n0, n1 } = X;
const f26 = SF.FY26, f25 = SF.FY25;
const SEGS = [['Plastic piping', 'piping'], ['Packaging', 'packaging'], ['Industrial', 'industrial'], ['Consumer', 'consumer']];
const kg = (s, fy) => fy[s + 'Rev'] / fy[s + 'Vol'] * 1e4; // ₹/kg
const ebitPct = (s, fy) => fy[s + 'Ebit'] / fy[s + 'Rev'] * 100;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A plastics processor: pipes make two-thirds of revenue, everything sells by the kilo',
  blocks: [
    { p: `Supreme converts plastic resins (PVC, CPVC, polyethylene, polypropylene, polystyrene, ABS) into finished goods at 35 plants. Plastic piping systems (PVC, CPVC, HDPE, PPR, DWC drainage, fittings, water tanks, gas pipes and fittings) were ₹${n0(f26.pipingRev)} cr of the ₹11,218 cr FY26 revenue (69%), sold through 7,000+ distributors to plumbers, builders and farmers. Packaging products (cross-laminated films, protective packaging, performance films) were ₹${n0(f26.packagingRev)} cr; industrial products (moulded parts for appliance and auto makers, crates and pallets, composite LPG cylinders) ₹${n0(f26.industrialRev)} cr; consumer products (moulded furniture) ₹${n0(f26.consumerRev)} cr; traded goods ₹${n0(f26.othersRev)} cr. 'Value-added products' were ₹4,677 cr (42%) in FY26. Exports are small (US$26 mn). The Taparia family owns 48.96%. Supreme also owns 30.78% of Supreme Petrochem, a listed styrenics maker, which it does not control and accounts for as an associate.` },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26, consolidated)', head: ['Segment', 'Revenue (₹ cr)', 'Tonnes', '₹ per kg', 'Segment EBIT (₹ cr)', 'EBIT margin', 'FY25 EBIT margin'], rows: [
      ...SEGS.map(([nm, s]) => [nm, n0(f26[s + 'Rev']), n0(f26[s + 'Vol']), n0(kg(s, f26)), n0(f26[s + 'Ebit']), n1(ebitPct(s, f26)) + '%', n1(ebitPct(s, f25)) + '%']),
      ['Others (trading)', n0(f26.othersRev), '–', '–', n0(f26.othersEbit), '–', '–'],
      { hl: true, cells: ['**Total**', '**11,218**', '**753,907**', `**${n0(11217.67 / 753907 * 1e4)}**`, '**1,155**', '**10.3%**', '10.6%'] },
    ], source: 'AR FY26 note 31 (segment revenue and result before interest, other income and tax); volumes AR FY26 and Motilal Oswal' } },
    { callout: `**So what:** piping is the volume and most of the profit (₹${n0(f26.pipingEbit)} cr of ₹1,155 cr segment EBIT), but it is the lowest-value product: ₹${n0(kg('piping', f26))} a kg against ₹${n0(kg('packaging', f26))}-${n0(kg('consumer', f26))} for the rest. Every segment is a spread between a resin price and a selling price; none has a protected brand premium.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Eighty years of moulding plastics; the Wavin purchase was the first sizeable acquisition',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event,
      h.year === 'Mar-Aug 2025' ? `₹302 cr (₹224 cr plant, ₹28 cr know-how, ₹4 cr goodwill); ~71,000 t of capacity; ~10,000 t sold in Q4FY26, 48,000-50,000 t guided for FY27` :
      h.year === 'FY25' ? 'EBITDA margin 13.7%; EPS −10%' : h.year === 'FY23' ? 'EBITDA margin 13.0%; EPS −11%' : h.year === 'Associate' ? '₹101-120 cr a year of profit share in FY25-26; ₹4,677 cr market value at 30-Sep-2026' : '–']), source: 'AR FY26 (notes 6, 42); Orbia release (1-Aug-2025); calls; Screener.in' } },
    { callout: '**Corporate actions:** no bonus, split or buyback in the period we cover; the share count has been 12.70 crore (face value ₹2) throughout. Dividends: ₹34 a share for FY25, ₹36 for FY26 (₹11 interim + ₹25 final), a 45-48% payout.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: plastic pipes grow with water, housing and gas, and live on imported PVC',
  blocks: [
    { p: D.industry.size + ' ' + D.industry.demand },
    { p: D.industry.pvc },
    { exhibit: { type: 'table', title: 'PVC price swings and Supreme\'s inventory result', head: ['Period', 'What PVC did', 'Inventory result at Supreme', 'Source'], wide: [1, 2], rows: [
      ['FY25', 'Fell through the year', 'Loss "not less than ₹150 cr"', 'Q4FY25 call (24-Apr-2025)'],
      ['Q1-Q3FY26', 'Soft; fell ~7% in Oct-Dec', 'Loss ₹100-120 cr (nine months)', 'Q3FY26 call (21-Jan-2026)'],
      ['Q4FY26', '+32% in March (Gulf war)', 'Gain ~₹70-80 cr; none for the full year', 'Q4FY26 call (27-Apr-2026)'],
      ['Q1FY27', '−30% (₹34/kg) in April, then stable', 'Not disclosed ("nothing to report")', 'Q1FY27 call (28-Jul-2026)'],
      ['Jul-Sep 2026', '+₹9/kg in July; +16% in Q2 to date (ISEC)', '–', 'Q1FY27 call; ICICI Securities (4-Sep-2026)'],
    ], source: 'Company calls; ICICI Securities via Business Today (7-Sep-2026)' } },
    { p: `${D.industry.inventory} Competition: ${D.industry.competition}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Supreme? Volume yes; profit per kg no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Housing and plumbing', 'Yes', 'Partly', 'Piping volume +14% in FY26 while the industry fell 9%; but piping EBIT margin 10.3% in FY26 vs 10.5% in FY25'],
      ['Water (Jal Jeevan) and irrigation', 'Weakly', 'Weakly', 'Supreme calls itself "a small player in the water supply stream"; Centre spent ~₹22,000 cr of ₹67,000 cr a year'],
      ['City gas distribution', 'Starting', 'Unknown', 'Pipes plus electrofusion fittings; orders from 3-4 gas companies; ~₹600 cr guided for FY27'],
      ['Shift to CPVC and value-added products', 'Yes', 'Some', 'CPVC volume +38% in FY26; value-added revenue +15% to ₹4,677 cr, +22% in Q1FY27'],
      ['Import protection on PVC (MIP, duty)', 'Yes (price)', 'Short-term', 'Higher, steadier PVC helps restocking and inventory value; it lapses after six months unless extended'],
      ['FTA-led exports', 'Not yet', 'No', 'US$26 mn of exports in FY26; target US$150 mn in 6-7 years'],
    ], source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict:** the structural tailwinds (plastic replacing metal, housing, gas networks) reach Supreme\'s tonnes, and it is taking share. They have not reached its profit per kg, which is set by resin prices and its own decision to price for volume. Supreme is a share-gainer in a commodity-priced market.' },
  ],
};

module.exports = { business, history, industry, tailwind };
