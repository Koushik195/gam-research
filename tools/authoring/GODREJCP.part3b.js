// GCPL report, part 3b: categories and input costs, currency exposure, competitive-advantage scorecard.
const X = require('./GODREJCP.ctx');
const { C, F, SEGF, n0, n1, fy26, SQ, Q1 } = X;
const SB = Q1.speedboatsPctStandalone, abroad = (fy26.idRev + fy26.afRev + fy26.otRev) / fy26.totRev * 100;
const cq = SQ.filter(q => q.ccGrowth != null);
const sens = (k, m) => ({ rev: SEGF[k].revenue[1] * 0.1, ebitda: SEGF[k].adjEbitda[1] * 0.1, eps: SEGF[k].adjEbitda[1] * 0.1 * (1 - 0.255) / X.SHARES });
const sAf = sens('af'), sId = sens('id');

const categories = {
  id: 'categories', nav: 'Categories & input costs', kicker: 'Categories', title: `Categories: insecticides and soaps are the core and the problem; "speedboats" (liquid detergent, incense sticks, air care, toilet cleaner) are ${SB.Q1FY27}% of India sales and growing`,
  blocks: [
    { exhibit: { type: 'table', title: 'India\'s categories (no revenue split is disclosed; positions and trends from company decks and calls)', head: ['Category', 'Brands', 'Position and trend (to Q1FY27)', 'Main input-cost exposure'], wide: [2], rows: [
      ['Household insecticides (HI)', 'Good Knight (coils, liquid vaporisers, incense sticks, Fast Card), HIT', 'Leader, but lost 15-20 points of share over a decade to incense sticks (much of it illegal); GK incense is the largest branded stick; first overall share gain in Q1FY27; liquid vaporisers below ambition after the RNF molecule', 'Kerosene (solvent), LPG (aerosol propellant), active molecules'],
      ['Personal wash', 'Cinthol, Godrej No.1, Magic handwash, Cinthol body wash', 'Gaining share post GST cut; volumes positive in Q1FY27; body wash scaling on quick commerce', 'Palm-oil derivatives'],
      ['Hair colour', 'Godrej Expert crème (₹15 pack), shampoo hair colour', 'Market-share gains in crème and shampoo formats; two-thirds of users still on traditional powders', 'Chemicals, packaging'],
      ['Air care', 'Aer (Aer Spray 99, Aer Pocket)', 'Market leader, gaining share; Q1FY27 softer on aerosol fill rates', 'LPG propellant'],
      ['Fabric and home care', 'Fab liquid detergent, Spic toilet cleaner, Rizz liquid dishwash (Aug-2026)', `Fab ~₹450 cr net-sales run-rate (Q4FY26); Spic pan-India since Apr-2026; speedboats ${SB.FY24}% (FY24) → ${SB.FY26}% (FY26) → ${SB.Q1FY27}% (Q1FY27) of India sales, target ${SB.targetFY27}%`, 'LABSA, packaging'],
      ['Deodorants, perfumes, sexual wellness, men\'s grooming', 'Park Avenue, KS (KS99 perfume), KamaSutra, Muuchstac', 'Perfumes growing double digit; deodorants being restructured; Muuchstac +70-80% since the Nov-2025 acquisition', 'Fragrance oils, gas'],
    ], source: 'Q4FY26 and Q1FY27 decks and calls; HSIE (3-Sep-2026)' } },
    { pair: [
      { type: 'column', title: `Speedboats: ${SB.FY24}% of India sales (FY24) to ${SB.Q1FY27}% (Q1FY27)`, unit: '% of standalone net sales (Fab, incense sticks, air fresheners, Spic, other scaled innovations)', x: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Speedboats', values: [SB.FY24, SB.FY25, SB.FY26, SB.Q1FY26, SB.Q1FY27], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck, slide 13' },
      { type: 'column', title: 'The Q1FY27 shock: LPG trebled, then halved', unit: 'LPG cost (₹ per kg) as described by the CEO on the Q1FY27 call', x: ['Before the war', 'Peak (Q1FY27)', 'Early Aug-2026'], series: [{ name: 'LPG ₹/kg', values: [60, 190, 90], fmt: 'num' }], labels: 'all', source: 'Q1FY27 call (7-Aug-2026)' },
    ] },
    { callout: '**So what:** GCPL\'s cost basket is unusual. Palm oil matters for soaps (+10-11% in early 2026 was "not a deal breaker"; the +20-25% spike of FY22-23 cut the gross margin to ~49%), but the FY27 shock came from crude middle distillates that few FMCG companies use at scale. Those prices have halved from the peak, so H2 margins should recover. The bigger structural question is HI: a decade of share loss to incense sticks has only just turned, on one quarter of evidence.' },
  ],
};

const currency = {
  id: 'currency', nav: 'Currency risk', kicker: 'Currency', title: `Currency: ${Math.round(abroad)}% of revenue is earned abroad; Africa's rupee growth is half currency in Q1FY27, and it can reverse`,
  blocks: [
    { p: `Indonesia, Africa/USA/Middle East and Latin America were ${n1(abroad)}% of FY26 revenue. Their results are translated into rupees, so a weak rupee flatters growth and a devaluation abroad hurts it. In FY26-27 the rupee fell to ~₹95/$ after the West Asia war while several African currencies strengthened: GAUM grew ${Q1.segments.af.g}% in rupees but ${Q1.segments.af.cc}% in constant currency in Q1FY27, and consolidated growth was 19% vs 14%. The CFO expects the tailwind to last "another 4 to 5 months" and fade late in H2FY27; the CEO noted that African currency appreciation "hits margins" (imported inputs, and media priced locally). The balance sheet shows the swings: the translation reserve rose ₹891 cr in FY26 after +₹144 cr in FY25 and −₹144 cr in FY24 (OCI). Argentina is hyperinflationary. In FY24 currency devaluation was one reason for the ₹1,391 cr African impairment.` },
    { pair: [
      { type: 'column', title: 'Consolidated growth: reported vs constant currency', unit: 'Net-sales growth, YoY (%)', x: cq.map(q => q.q), series: [{ name: 'Reported (₹)', values: cq.map(q => q.nsGrowth), fmt: 'pct' }, { name: 'Constant currency', values: cq.map(q => q.ccGrowth), fmt: 'pct' }], labels: 'all', source: 'GCPL results decks Q1FY26-Q1FY27' },
      { type: 'column', title: 'GAUM: rupee growth far above constant-currency growth', unit: 'YoY (%); reported growth on restated net sales', x: cq.map(q => q.q), series: [{ name: 'Reported (₹)', values: [31, 23, 21, 20, Q1.segments.af.g], fmt: 'pct' }, { name: 'Constant currency', values: cq.map(q => q.afCc), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 deck (restated growth), Q1FY26-Q1FY27 decks' },
    ] },
    { callout: `**Sensitivity (FY28E):** a 10% move in African currencies against the rupee is ~₹${n0(sAf.rev)} cr of revenue and ~₹${n0(sAf.ebitda)} cr of EBITDA (~₹${n1(sAf.eps)} of EPS); 10% in the rupiah is ~₹${n0(sId.rev)} cr and ~₹${n0(sId.ebitda)} cr (~₹${n1(sId.eps)}). We assume no currency gain after FY27; the bear case cuts every geography's growth by 3pp a year. Overseas units borrow locally (₹1,516 cr of bank loans and overdrafts at 4.5-29%), which hedges part of the balance-sheet exposure but not the earnings.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong brands and distribution in India\'s insecticides and hair colour, a real emerging-markets platform, but pricing power is limited and HI share was lost for a decade',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: [
      ['Category leadership in India', 'GOOD', 'Leader in household insecticides, hair colour and air fresheners; leading soap maker; but HI share fell 15-20 points over a decade before Q1FY27\'s first gain'],
      ['Brands and innovation', 'GOOD', 'Good Knight, Cinthol, Godrej Expert, Aer, Park Avenue, KamaSutra; speedboats from 8% to 17% of India sales in two years; G-Lab R&D, first patented single-step shampoo hair colour (HSIE)'],
      ['Rural and low-price-point distribution', 'STRONG', 'The ₹15 hair-colour crème is the most widely distributed hair-colour pack; van distribution; HI ~80% penetration'],
      ['Emerging-markets platform', 'GOOD', 'Indonesia HI leadership; Africa hair fashion plus a new FMCG engine (air care double-digit share in South Africa in six months); few Indian peers have this'],
      ['Pricing power', 'WEAK', 'Took ~5% price against ~9-10% cost inflation in Q1FY27; could not "fully price for crisis"; illegal incense sticks and regional soaps cap prices'],
      ['Cost and scale', 'MEDIUM', 'Largest FMCG user of LPG and kerosene, so more exposed than peers to middle distillates; India plants carry tax holidays that are running off'],
    ], source: 'Q4FY26 and Q1FY27 decks and calls; Aug-11-2026 call; HSIE (3-Sep-2026)' } },
    { callout: '**Verdict: a narrow-to-moderate moat.** GCPL owns strong brands in categories with long runways, and its rural reach is hard to copy. But the moat did not stop five years of ~4% EPS growth or a decade of HI share loss, and the company has little pricing power when costs spike. The Africa turnaround shows what better execution can do; we credit it in revenue, not in a premium multiple.' },
  ],
};

module.exports = { categories, currency, moat };
