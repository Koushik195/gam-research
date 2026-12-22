// CIE Automotive India report, part 2: what the company does, how it was put together, and the two regions.
const X = require('./CIEINDIA.ctx');
const { C, SA, SG, n0, n1 } = X;
const B = C.business;
const mix = o => Object.entries(o).map(([k, v]) => `${k} ${v}%`).join(', ');
const pm = (p, r) => (p != null && r ? `${n1(p / r * 100)}%` : '–');
const H1 = SG.h1;

const business = {
  id: 'business', nav: 'What CIE does', kicker: 'The business', title: 'Seven processes, two regions: an Indian multi-process supplier with a European forging arm',
  blocks: [
    { p: `CIE Automotive India is the Indian listed arm of CIE Automotive S.A., a Spanish auto-component group (Bilbao) that is listed in Madrid. It makes metal and composite parts that go into engines, gearboxes, steering, suspension and bodies. It does not design systems: it makes parts to the customer\'s drawing, so it wins by cost, quality and the range of processes it can offer one buyer. ${B.plants}.` },
    { exhibit: { type: 'table', title: 'What it makes and for whom (CY25)', head: ['', 'India (₹5,937 cr, 65%)', 'Europe incl. Mexico (₹3,185 cr, 35%)', 'Group (₹9,122 cr)'], rows: [
      ['Forgings (crankshafts, steering and transmission parts, axle parts)', `${B.processMixIndiaCY25.Forgings}%`, `${B.processMixEuropeCY25.Forgings}%`, `${B.processMixGlobalCY25.Forgings}%`],
      ['Stampings (body and chassis parts, mostly for Mahindra)', `${B.processMixIndiaCY25.Stampings}%`, '–', `${B.processMixGlobalCY25.Stampings}%`],
      ['Aluminium castings (2W and 4W engine and chassis parts)', `${B.processMixIndiaCY25['Aluminium castings']}%`, '–', `${B.processMixGlobalCY25['Aluminium castings']}%`],
      ['Iron castings (tractor and truck housings, brake parts)', `${B.processMixIndiaCY25['Iron castings']}%`, '–', `${B.processMixGlobalCY25['Iron castings']}%`],
      ['Gears and machining', `${B.processMixIndiaCY25['Gears & machining']}%`, `${B.processMixEuropeCY25['Gears & machining']}%`, `${B.processMixGlobalCY25['Gears & machining']}%`],
      ['Composites (SMC/BMC body and electrical parts)', `${B.processMixIndiaCY25.Composites}%`, '–', `${B.processMixGlobalCY25.Composites}%`],
      ['Magnetic products (soft ferrites)', `${B.processMixIndiaCY25['Magnetic products']}%`, '–', `${B.processMixGlobalCY25['Magnetic products']}%`],
    ], source: 'Q4CY25 investor presentation (sales excluding other operating income)' } },
    { p: `**Who buys.** In India the end markets are cars, utility vehicles and light commercials (${B.endMarketIndiaCY25['Cars, UVs and LCVs']}%), two-wheelers (${B.endMarketIndiaCY25['Two-wheelers']}%), tractors (${B.endMarketIndiaCY25.Tractors}%) and trucks (${B.endMarketIndiaCY25['Trucks (MHCV)']}%); exports are ~${B.exportsShareIndia}% of India sales. ${B.customers} In Europe the plants supply European car and truck makers and their Tier-1s (gearbox, axle and steering makers) from Spain (CIE Galfor, Legazpi), Italy (Metalcastello, gears for tractors and construction machines), Lithuania (CIE LT Forge) and Mexico (Bill Forge de Mexico, steering parts for GKN and Nexteer).` },
    { callout: '**Why the mix matters:** India is a bet on Mahindra (UVs, tractors, LCVs), on the two-wheeler cycle and on winning more parts per vehicle from the same customers. Europe is a forging business in a market that is shrinking and moving to electric cars, which need fewer engine and gearbox forgings. The group\'s answer is to hold European margins through cost cuts and to grow in India.' },
  ],
};

const history = {
  id: 'history', nav: 'How it was built', kicker: 'History', title: 'From Mahindra Forgings to CIE\'s Indian arm: a 2014 merger, two acquisitions and the sale of Germany',
  blocks: [
    { p: 'The company began as Mahindra Forgings. In 2013-14 Mahindra & Mahindra and CIE Automotive combined their component businesses: Mahindra\'s forgings, stampings, castings, gears and composites, and CIE\'s European forgings, were merged into one listed company (Mahindra CIE Automotive) with CIE in control. Mahindra (through Mahindra Vehicle Manufacturers) still held over 20% in 2016, enough to treat CIE India as an associate; today it holds no shares in CIE India and is instead described as having significant influence over CIE Automotive S.A. It remains the largest customer and its group chairs the board (Shriprakash Shukla, non-executive).' },
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'Annual reports CY2016, CY2022, CY2024, CY2025; company announcements' } },
    { callout: '**The German forgings sale is the key accounting event.** The German plants (heavy truck crankshafts and front axles) were large (~₹1,970 cr of revenue in CY22) and barely profitable. Classifying them as held for sale in Dec-2022 meant a ₹923 cr write-down and a reported CY22 loss; selling them to Mutares in 2023 released ₹209 cr of translation reserve as a gain. Neither is part of the earnings we value. Screener\'s CY21-CY22 figures are restated to the continuing business; CY16-CY20 still include Germany.' },
  ],
};

const regions = {
  id: 'regions', nav: 'India vs Europe', kicker: 'Two regions', title: 'India two-thirds of revenue and growing; Europe a third and shrinking in euros',
  blocks: [
    { p: 'The company reports two segments: India (including, until CY23, Mexico) and Europe (Spain, Italy, Lithuania and, from CY24, Mexico). Segment profit is before interest and tax and includes other income. The company also reports EBITDA by region on its own definition (net operating income plus depreciation, which includes other income).' },
    { exhibit: { type: 'table', title: 'Revenue and margins by region (₹ crore)', head: ['', 'CY21', 'CY22', 'CY23', 'CY24', 'CY25', 'H1 CY26'], rows: [
      ['India revenue', ...SA.slice(1).map(a => n0(a.indiaRev)), n0(H1[1].indiaRev)],
      ['  segment profit margin (PBIT)', ...SA.slice(1).map(a => pm(a.indiaPbit, a.indiaRev)), pm(H1[1].indiaPbit, H1[1].indiaRev)],
      ['  company EBITDA margin', ...SA.slice(1).map(a => `${a.indiaEbitdaPct}%`), `${n1(H1[1].indiaEbitda / H1[1].indiaSales * 100)}%`],
      ['Europe revenue (continuing; Mexico from CY24)', ...SA.slice(1).map(a => n0(a.europeRev)), n0(H1[1].europeRev)],
      ['  segment profit margin (PBIT)', ...SA.slice(1).map(a => pm(a.europePbit, a.europeRev)), pm(H1[1].europePbit, H1[1].europeRev)],
      ['  company EBITDA margin', ...SA.slice(1).map(a => `${a.europeEbitdaPct}%`), `${n1(H1[1].europeEbitda / H1[1].europeSales * 100)}%`],
    ], source: 'Segment notes (AR CY22-CY25, Q2CY26 results); Q4CY25 and Q2CY26 investor presentations. CY24 restated with Mexico in Europe (old basis: India ₹6,059 cr, Europe ₹2,910 cr). CY21-23 Europe excludes the German forgings.' } },
    { p: 'Two things stand out. India\'s margin rose steadily from ~14% to ~18% (company basis) as the group cut costs and left low-margin products; it slipped to 17.5% in CY25 (no repeat of CY24\'s ₹22 cr subsidy catch-up, higher energy costs) and 16.7% in Q2CY26 (West Asia-related energy and consumables costs, ~80bp). Europe\'s margin peaked at 17.8% in CY23, then fell to 13.3% in CY25 as volumes dropped and Metalcastello and Legazpi were restructured (~1.5pp of CY25 margin), and recovered to 15.8% in H1 CY26.' },
    { callout: `**Currency does a lot of the work in Europe.** The rupee averaged ₹${SG.fx.CY25avg} per euro in CY25 and ₹${SG.fx.H1CY26avg} in H1 CY26 (₹${SG.fx.Q2CY26avg} in Q2). Europe\'s H1 CY26 revenue rose 12% in rupees but fell 3% in euros. We hold the rupee at ~₹108 per euro; every 5% move in the euro changes group revenue by ~1.7% and EPS by ~1.5%.` },
  ],
};

module.exports = { business, history, regions };
