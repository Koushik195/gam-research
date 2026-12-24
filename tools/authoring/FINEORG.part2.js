// Fine Organic report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./FINEORG.ctx');
const { C, A, b, n0 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'A "technical pinch of salt": green additives used at 0.1-0.5% of food, plastics, feed and cosmetics',
  blocks: [
    { p: 'Fine Organic turns vegetable oils and fats into specialty additives. A food maker uses its emulsifiers to keep bread soft and stop chocolate blooming; a film maker uses its slip and anti-fog additives so plastic bags open easily and greenhouse films stay clear; a feed maker uses its additives in place of antibiotics. The additive is a tiny share of the customer\'s product (typically 0.1-0.5%, the chairman says) but decides how the product performs, and the customer has to approve each grade, often after regulatory approvals as well. That makes buyers slow to switch and not very sensitive to price.' },
    { exhibit: { type: 'table', title: 'Fine Organic in numbers', head: ['', 'Fact', 'Source'], wide: [1], rows: C.business.facts.map(f => [f.k, rup(f.v), f.published ? `ICICI Direct (${f.published})` : `${C.srcs[f.src]?.what || f.src}${f.page ? `, p.${f.page}` : ''}`]), source: 'Company presentations and filings as cited' } },
    { exhibit: { type: 'table', title: 'Product families (no revenue split is disclosed)', head: ['Family', 'What it does', 'End uses'], wide: [1, 2], rows: [
      ['Food additives', 'Emulsifiers, anti-fungal agents, beverage clouding agents, anti-crystallisers, bread improvers', 'Bakery, confectionery, biscuits, dairy, oils and fats, beverages'],
      ['Polymer additives', 'Slip and anti-block agents, anti-fog, anti-static, lubricants, processing aids, dispersants', 'Packaging film, bottle caps, wires and cables, agricultural film, recycled plastics'],
      ['Feed nutrition', 'Natural replacements for antibiotics, nutritional and anti-fungal additives (started 2018-19; now 14-15 products)', 'Poultry and animal feed'],
      ['Personal care (CosPha)', 'Emollients, emulsifiers, green surfactants', 'Creams, lotions, ointments'],
      ['Coatings and specialty', 'Wetting and dispersing agents, anti-settling and anti-corrosion additives', 'Paints, inks, rubber, industrial uses'],
    ], source: 'Q1FY27 investor presentation (pp. 14-15, 20); Q4FY26 call (feed nutrition)' } },
    { callout: `**So what:** this is a broad, sticky, low-concentration franchise (largest customer ~3-4% of revenue) built on 50 years of oleochemistry. Its weakness is not demand but capacity and raw materials: in FY26 it sold ₹${n0(A.sales[b])} cr from plants that were already full, and its main input is a traded farm commodity.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 1970 partnership to a 2018 listing; the next chapter is the first plants outside Maharashtra',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ...C.history.map(h => [h.y, rup(h.v), {
        '1970': 'Food emulsifiers remain the core of the business',
        '2002': 'Corporate structure for later growth',
        '2018': 'No new money raised; promoters kept 75%',
        'FY22': 'Revenue +66% in FY22 and +61% in FY23 as Patalganga filled',
        'FY23': 'EBITDA ₹829 cr; it fell 36% in FY24 as prices normalised',
        '2024': 'Short disruption; ₹7 cr business-interruption insurance booked as an exceptional item in Q1FY26',
        'FY25-FY26': 'Capex and cash outflows ahead of revenue; none of these plants earns before FY28',
      }[h.y] || '']),
    ], source: 'AR FY26 (corporate history); Q1FY27 deck p.7; Q4FY26 call; Screener.in' } },
    { p: 'Corporate structure at 30-Sep-2026: wholly owned subsidiaries Fine Organics (USA) Inc., Fine Organics Europe BV, Fine Organic Industries (SEZ) Pvt Ltd, Fine Organics Americas LLC (the US plant) and Fine Organics FZE (Dubai); joint ventures Fine Zeelandia Pvt Ltd (bakery premixes, with the Dutch group Zeelandia) and Fine Organic Industries (Thailand) Co. Ltd, both equity-accounted (share of loss ₹3.1 cr in FY26). The 80% Oleofine Organics (Malaysia) purchase approved in May-2026 had not been completed by 30-Sep-2026.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Oleochemical additives: steady end-demand, volatile farm-commodity inputs, global rivals much larger',
  blocks: [
    { bullets: X.D.industry.points.map(rup) },
    { exhibit: { type: 'table', title: 'What drives the market', head: ['Driver', 'Direction', 'Why it matters for Fine'], wide: [2], rows: [
      ['Packaged food and bakery growth (India, emerging markets)', 'Up', 'Emulsifier volumes; India demand "very positive", chairman (May-2026)'],
      ['Plastic packaging, recycling and bio-based additives', 'Up', 'Slip, anti-fog and anti-static additives; recycled resins need more additives'],
      ['Antibiotic-free animal feed', 'Up', 'Feed nutrition has grown from one product to 14-15'],
      ['Vegetable-oil prices (palm, soya) and biodiesel mandates', 'Up in 2026-27', 'Raises revenue per kg; margins depend on pass-through speed (short contracts since early 2026)'],
      ['US tariffs', 'Mixed', '10-15% duty now "acceptable"; part of the reason for the US plant'],
    ], source: 'Q4FY26 call (21-May-2026); Q1FY27 deck pp. 20-21; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Fine? Demand yes; volumes no, until the SEZ starts',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Answer', 'Evidence'], wide: [2], rows: [
      ['Is end-demand growing?', 'Yes', 'Management: "demand is quite stable", customers in India "expanding"; Q1FY27 exports +26%'],
      ['Can Fine sell more tonnes now?', 'No', 'All plants at "almost full capacity"; "my 2 years are going to be flat"; another flat year in FY27'],
      ['Does it gain from higher prices?', 'Partly', 'Q1FY27 gross margin 45.4% vs 40.4% as realisations rose; management still calls 18-20% EBITDA sustainable'],
      ['When does new capacity arrive?', 'H2FY28 at best', 'SEZ "sometime during FY28", "second half of 2028 will be possible"; US plant 18-24 months after construction starts (not started)'],
      ['Who else benefits?', 'Global ingredient majors', 'Palsgaard, Kerry and others add capacity faster; Fine has been rationing export customers'],
    ], source: 'Q4FY26 call; Q1FY27 deck; MOSL (10-Aug-2026)' } },
    { callout: '**Verdict:** the tailwind is real but Fine cannot catch it until FY28-FY29. Q1FY27 growth was price, not volume, and price gains in oleochemicals have reversed before (FY24). The investment case is therefore an execution case: build the SEZ on time, fill it, and do the same in the US.' },
  ],
};

module.exports = { business, history, industry, tailwind };
