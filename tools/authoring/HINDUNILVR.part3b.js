// HUL report, part 3b: the parent (royalty, central services, related parties) and the competitive-advantage scorecard.
const X = require('./HINDUNILVR.ctx');
const { C, F, n0, n1, fy26, fy25 } = X;
const RY = C.royalty, F6 = C.fy26;
const pctT = (v, t) => Math.round(v / t * 1000) / 10;

const parent = {
  id: 'parent', nav: 'Unilever: royalty & related parties', kicker: 'The parent', title: `What minorities pay Unilever: ₹${n0(RY.fy26)} cr of royalty and central-services fees (3.2% of turnover) under an agreement that expires in Jan-2028`,
  blocks: [
    { p: `HUL uses Unilever's brands, trademarks, technology (20,000+ patents, 5,000 scientists) and central services (procurement, IT, marketing know-how) under a Technical Collaboration Agreement and a Trademark Licence Agreement in place since 2013. In Jan-2023 the board approved a new five-year arrangement from 1-Feb-2023 that lifted royalty plus central-services fees from ~2.65% to 3.45% of turnover in three steps (+45bp for Feb-Dec 2023, +25bp in 2024, +10bp from Jan-2025); the stock fell ~4% on the day. In FY26 HUL paid ₹${n0(F6.royaltyTechnology)} cr of technology royalty, ₹${n0(F6.royaltyTrademark)} cr of trademark royalty and ₹${n0(F6.centralServices)} cr for central services (continuing operations): ₹${n0(RY.fy26)} cr, ${pctT(RY.fy26, F6.turnover)}% of turnover (some revenue, such as exports, does not attract the full rate). In FY26 HUL also received ₹${RY.mapRefund} cr of royalty back after the UK and Indian tax authorities settled prior-year disputes (a mutual agreement procedure), booked as an exceptional gain.` },
    { pair: [
      { type: 'column', title: 'Royalty + central services: ₹2,020 cr (FY25) to ₹2,041 cr (FY26)', unit: '₹ crore (continuing operations)', x: ['FY25', 'FY26'], series: [{ name: 'Royalty', values: [1195, F6.royaltyTechnology + F6.royaltyTrademark], fmt: 'num' }, { name: 'Central services', values: [825, F6.centralServices], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 35' },
      { type: 'hbar', title: 'Fees to Unilever vs what HUL spends on its own brands (FY26)', unit: '% of turnover', x: ['Advertising & promotion', 'Royalty + central services', 'Employee cost'], series: [{ name: 'FY26', values: [pctT(F6.aAndP, F6.turnover), pctT(RY.fy26, F6.turnover), pctT(F6.employeeCost, F6.turnover)], fmt: 'pct' }], labels: 'all', source: 'AR FY26 notes 32, 35' },
    ] },
    { exhibit: { type: 'table', title: 'Related-party flows with the Unilever group (FY26, ₹ crore, incl. discontinued operations)', head: ['Item', 'FY26', 'FY25', 'Comment'], wide: [3], rows: [
      ['Royalty expense', n0(RY.relatedPartyRoyalty), '1,269', 'Technology + trademark; ~3% of turnover with central services'],
      ['Fees for central services', n0(RY.relatedPartyCentral), '860', 'Procurement, IT, marketing services'],
      ['Sales of finished goods / materials to group companies', '900', '932', 'Exports'],
      ['Income from services rendered to group companies', '434', '464', 'HUL provides services to Unilever entities'],
      ['Gains on commodity hedges with the group', '393', '50', 'Unilever group procurement hedges'],
      ['Royalty repatriated under the UK-India MAP settlement', '273', '–', 'One-off refund (exceptional)'],
      ['Dividends to the promoter group (61.9%)', '~6,250', '~7,700', 'Our estimate: 61.9% of dividends paid (₹10,103 cr / ₹12,453 cr)'],
    ], source: 'AR FY26 note 46 (related-party disclosures); AR FY26 note 38; GAM' } },
    { callout: `**Our view:** a 3.45% fee is below what some MNC peers pay (press reports cited ~4.5-5% at Nestle India and Colgate-Palmolive India in 2023) and buys real things: brands, R&D and procurement scale that helped HUL keep supplying through the 2026 oil shock. But the fee grows with turnover whether or not profits do, and the agreement runs to Jan-2028, inside our forecast window. We assume no change; each further 0.25pp of turnover is ~₹180 cr of EBITDA (~₹0.6 of EPS, ~1%).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a wide moat in distribution, brands and scale; narrower than it was in liquids, skin care and online',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: [
      ['Brands and category leadership', 'STRONG', '#1 in categories making up >90% of turnover; 21 brands above ₹1,000 cr; relative market share ~4x the nearest competitor in laundry, 2.5-3.5x in soaps and tea (HUL deck, Nielsen MAT Jul-26)'],
      ['Distribution reach', 'STRONG', '9 mn+ outlets; ~2 lakh direct outlets added in FY26; tiered portfolio from Wheel to Surf Excel liquid covers every price point'],
      ['Scale in marketing and procurement', 'STRONG', `₹${n0(C.fy26.aAndP)} cr of A&P in FY26 (largest in Indian FMCG); Unilever's global procurement kept supplies running through the 2026 oil shock; 8 WEF "Lighthouse" factory designations`],
      ['R&D and technology', 'GOOD', 'Access to Unilever R&D (20,000+ patents); India R&D structure; liquids lab cuts formulation time up to 6x'],
      ['Pricing power', 'MEDIUM', 'Passed on only ~half of Q1FY27 inflation (5% price vs ~10% costs); cut prices in FY24-25; value players in liquids and regional soaps cap pricing'],
      ['New channels and D2C', 'MEDIUM', 'Quick commerce +40-50% and a dedicated team, but low entry barriers online; HUL buys digital brands (Minimalist, OZiva) rather than building them'],
    ], source: 'HUL Barclays deck (9-Sep-2026); Q4FY26 and Q1FY27 calls; AR FY26' } },
    { callout: '**Verdict: wide moat, but it protects share more than growth.** No competitor can match HUL\'s reach and portfolio, which is why it gains share in inflationary periods (smaller rivals struggle to fund inputs). But the moat did not prevent five years of 4-5% EPS growth: in categories this penetrated, growth comes from getting consumers to use more and trade up, and in the new premium and online niches HUL is one strong player among many. We do not credit HUL with a growth premium the evidence has not yet earned.' },
  ],
};

module.exports = { parent, moat };
