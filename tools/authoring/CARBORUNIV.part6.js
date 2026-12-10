// Carborundum Universal report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./CARBORUNIV.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, altTp, ALT, rating, buyBelow, sellAbove, epsCagr, medTp, mv } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a better company from here, but not a cheaper stock',
  blocks: [
    { callout: '**What you are buying:** one of India\'s two organised abrasives makers, a technical-ceramics business with long customer qualifications and new semiconductor, substrate and defence lines, and an integrated grains business that is winning exports, owned by a conservative group, with near-zero net debt; plus a sanctioned Russian subsidiary and a loss-making German one.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26 (before exceptional items) to FY29E, most of it from closing loss-makers. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Abrasives back to a 10%+ consolidated margin', 'Medium', 'Q2-Q3FY27 segment results; Rhodius breakeven'],
      ['Ceramics growth above 25% with margins above 21%', 'Medium', 'Metallised cylinders, SOFC, first substrate orders'],
      ['EMD exports to 40%+ of standalone EMD; treated and zirconia grains scale', 'Medium', 'Standalone EMD margin'],
      ['VAW sanctions eased or a clean exit', 'Low', 'OFAC actions; management statements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further write-downs (VAW, Rhodius) or closure costs above provisions', 'Medium', 'Book value and reported EPS; signals weaker overseas cash'],
      ['Oil, power and resin costs stay high', 'Medium', 'Each point of Abrasives margin ≈ ₹27 cr of FY28E PBIT, ~4% of EPS'],
      ['Chinese competition returns in abrasives and grains', 'Medium', 'Volume and price; the bear case ({{scen.bear.tp|inr}})'],
      ['New ceramics lines qualify slowly', 'Medium', 'Unabsorbed costs keep Ceramics margin near 20%'],
      ['Indian industrial slowdown', 'Low-medium', 'Abrasives and EMD volumes'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** HOLD. The stock has risen from ~₹756 (Mar-2026) to ₹${n0(price)} as investors looked through the overseas losses; our base already credits most of the recovery. It is close to the SELL line, and reported-EPS or Grindwell-only views (₹${n0(altTp.reported)}, ₹${n0(altTp.grindwell)}) point lower; PL's ₹${n0(medTp)} also sits below the price, and our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) far below. We would turn buyers below ₹${n0(buyBelow)}, or if Abrasives and EMD reach guidance margins with Ceramics growth sustained; we would turn sellers above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Abrasives (bonded, coated, super-abrasives)', 'Grinding wheels and cut-off discs (grit bonded into a solid), sandpaper and belts (grit glued to a backing), and diamond or CBN tools for the hardest jobs.'],
      ['Electrominerals (EMD)', 'Abrasive and refractory grains (fused alumina, silicon carbide, zirconia) made by melting raw minerals in electric-arc furnaces.'],
      ['Technical ceramics', 'Engineered ceramic parts chosen for hardness, wear or heat resistance: wear linings, engineered parts, metallised cylinders, refractories, armour tiles.'],
      ['Metallised cylinder', 'A ceramic tube with metal-coated ends used as the body of a vacuum interrupter in electrical switchgear.'],
      ['AMB/DBC substrate', 'Active-metal-brazed / direct-bonded-copper ceramic boards that carry power semiconductors (EVs, inverters).'],
      ['HPSiC (5N, 6N)', 'High-purity silicon carbide: 99.999% (5N) or 99.9999% (6N) pure, the grade needed for semiconductor uses.'],
      ['SOFC / SOEC', 'Solid-oxide fuel cells / electrolysis cells, which use ceramic electrolytes and powders.'],
      ['OFAC SDN list', 'The US Treasury\'s list of sanctioned entities; VAW Russia was added in Jan-2025.'],
      ['Segment result (PBIT)', 'Segment profit before interest, exceptional items and tax, after segment depreciation.'],
      ['Exceptional items', 'Large one-time gains or charges (impairments, closure costs) reported separately.'],
      ['Minority (non-controlling) interest', 'The share of a subsidiary\'s profit that belongs to its outside shareholders.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+40%: Rhodius (Germany) consolidated from FY23, higher grain prices.',
  'ebitdaMargin@FY23': 'Down to 14%: Rhodius and Awuko earn low margins.',
  'pat@FY25': '−36%: ₹104 cr VAW impairment (exceptional) and lower VAW sales after US sanctions (Jan-2025).',
  'otherIncome@FY25': 'Includes −₹104 cr exceptional (VAW balances impaired).',
  'pat@FY26': '−34%: ₹135 cr exceptional (Awuko wind-down, Foskor write-down); Rhodius loss ~₹45 cr.',
  'otherIncome@FY26': 'Includes −₹135 cr exceptional items.',
  'ebitdaMargin@FY26': '11.2%: overseas losses (VAW sales −35% in roubles, Rhodius, Awuko, Foskor).',
  'pat@Q4FY26': 'Loss to owners: ₹135 cr exceptional charge.',
  'otherIncome@Q1FY27': 'Includes a ₹25 cr gain on transfer of leasehold rights at Sterling Abrasives.',
  'sales@Q1FY27': '+17%: all segments up; standalone +21%.',
};

module.exports = { risks, glossary, statementNotes };
