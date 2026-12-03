// AWL report, part 3b: industry essentials; the ownership change (Adani's exit, Wilmar's control) and related-party sourcing;
// the competitive-advantage scorecard.
const X = require('./AWL.ctx2');
const { n0, n1, n2, C, D, SA, SEGF, YRS, Q1, AS, F, fy26, fy25, fy24, BUILD, VB, price } = X;
const A5 = SA.filter(a => a.fy >= 'FY22'), V7 = SA.filter(a => a.fy >= 'FY20'), RP = C.related, OW = D.ownership;
const perT = a => Math.round(a.opEbitda / a.totVol) * 10; // ₹ a tonne, rounded to ₹10

const essentials = {
  id: 'essentials', nav: 'Industry essentials', kicker: 'Segment: industry essentials', title: `Industry essentials: oleochemicals and castor, ₹${n0(fy26.ieRev)} cr of revenue and the best return on capital in the group after oils; a cyclical, export-linked business`,
  blocks: [
    { p: `Industry essentials turns oil-processing by-products and non-edible oils into industrial inputs: oleochemicals (fatty acids, glycerine, soap noodles for soap and detergent makers), specialty chemicals (surfactants, through 67%-owned Omkar), castor oil and its derivatives (AWL calls itself a leading castor exporter; the plant is at Mundra) and de-oiled cakes for animal feed. FY26 revenue was ₹${n0(fy26.ieRev)} cr on ${n2(fy26.ieVol)} million tonnes, with EBITDA of ₹${n0(fy26.ieEbitda)} cr (₹${n0(fy26.ieEbitdaPerT)} a tonne, ${n1(fy26.ieMarginPct)}% of revenue) and a 16% return on capital. It is cyclical: EBITDA was ₹389 cr in FY23, ₹140 cr in FY24 (castor and oleo prices fell) and ₹${n0(fy25.ieEbitda)} cr in FY25. Q1FY27 was the best quarter on record: revenue +28% to ₹${n0(Q1.ieRev)} cr, volume +13% and EBITDA of ₹${Q1.ieEbitda} cr (₹${n0(Q1.ieEbitdaPerT)} a tonne), with oleochemicals and specialty chemicals at ~40% of segment revenue and high-single-digit margins. New oleochemical capacity at Krishnapatnam is due by Q4FY27.` },
    { pair: [
      { type: 'column', title: `Industry essentials revenue: ₹${n0(V7[0].ieRev)} cr (FY20) to ₹${n0(fy26.ieRev)} cr (FY26); ₹${n0(SEGF.ie.revenue[2])} cr in FY29E`, unit: 'Segment revenue (₹ crore); FY27-29E = GAM', x: [...V7.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...V7.map(a => Math.round(a.ieRev)), ...SEGF.ie.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year table; GAM' },
      { type: 'column', title: 'Segment EBITDA: ₹140 cr to ₹428 cr in two years; we model ₹530-600 cr', unit: 'Segment EBITDA (₹ crore); FY22-24 standalone; FY27-29E = GAM', x: [...A5.map(a => a.fy), ...YRS], series: [{ name: 'EBITDA', values: [...A5.map(a => Math.round(a.ieEbitda)), ...SEGF.ie.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; AR FY26 note 43; GAM' },
    ] },
    { callout: `**Our forecast:** volume +${VB.ie.volGrowth.join('% / +')}% (guidance +8-9%), revenue per tonne +${VB.ie.priceGrowth[0]}% / ${VB.ie.priceGrowth[1]}% / +${VB.ie.priceGrowth[2]}% and EBITDA of ₹${VB.ie.ebitdaPerT.map(n0).join(' / ')} a tonne (guidance ₹3,000-3,500; Q1FY27 ₹${n0(Q1.ieEbitdaPerT)}), giving ₹${n0(SEGF.ie.adjEbitda[0])} / ${n0(SEGF.ie.adjEbitda[1])} / ${n0(SEGF.ie.adjEbitda[2])} cr. We do not carry Q1's margin forward: castor and oleo spreads have swung by a factor of three in three years.` },
  ],
};

const STEPS = [
  ['Jan-2025', 'Offer for sale to the public', '13.5%', 'Floor ₹275', '~4,855', '74.36% (Adani 30.42%, Wilmar 43.94%)'],
  ['18-Jul-2025', 'Block deals to institutions (13,54,82,400 shares)', '10.42%', '₹275.50 average', '3,733', '63.94% (Adani 20%, Wilmar 43.94%)'],
  ['19-Nov-2025', 'Off-market transfer to Wilmar\'s Lence Pte (16,89,58,219 shares)', '13%', '~₹275', '~4,650', '63.94% (Adani 7%, Wilmar 56.94%)'],
  ['21-Nov-2025', 'Sale in the market (9,09,77,502 shares)', '7%', 'not verified', 'n.a.', '56.94% (Wilmar only)'],
];
const wilmar = {
  id: 'wilmar', nav: 'Wilmar takes control', kicker: 'Ownership change', title: 'Adani out, Wilmar in control at 56.94%: the overhang is gone, the buyers paid ₹275, and the new parent is also a major supplier',
  blocks: [
    { p: `For most of its listed life AWL's shareholder story was Adani's: an 88% promoter holding split equally between the two partners, a 12% float and a share price that moved with the Adani group. That ended in 2025. Under a call and put agreement of 30-Dec-2024, later replaced by a share purchase agreement in which Wilmar's Lence Pte agreed to buy between 11% and 20% at ₹275, Adani Commodities sold its entire 43.94% in four steps. Wilmar chose to buy 13%, taking it to ${OW.promoters}% and making AWL its subsidiary from 19-Nov-2025; the rest went to the public and institutions, so the float rose from 12% to 43% and the 25% public-shareholding rule is met with room to spare. The exchanges approved the reclassification of the Adani entities as public on 6-Mar-2026. Every disclosed price was about ₹275 a share; the stock closed at ₹${price} on 30-Sep-2026, ${Math.round((1 - price / 275) * 100)}% lower.` },
    { exhibit: { type: 'table', title: 'How Adani\'s 43.94% was sold', head: ['Date', 'Step', 'Stake', 'Price', 'Value (₹ cr)', 'Promoter holding after'], wide: [1], rows: [
      ...STEPS,
      { hl: true, cells: ['**Total**', 'Adani Commodities LLP exits; Adani Enterprises put the value of its last 30.42% at ₹10,874 cr (₹275 a share)', '**43.94%**', '', '', `**Wilmar ${OW.promoters}%, public ${n2(100 - OW.promoters)}%**`] },
    ], source: 'AR FY26 directors\' report and note 16; Business Standard (17-Jul-2025, 18-Jul-2025, 19-Nov-2025); Screener.in shareholding' } },
    { p: `**What Wilmar brings, and what to watch.** Wilmar International is one of the world's largest palm-oil and oilseed processors and traders, and it has long been a major overseas supplier to AWL. In FY26 AWL bought ₹${n0(RP.purchasesFy26)} cr of materials from related parties, ${RP.purchasesPctOfMaterials}% of everything it bought, of which ₹${n0(RP.wilmarTradingFy26)} cr came from Wilmar Trading Pte (₹${n0(RP.wilmarTradingFy25)} cr in FY25), and it owed Wilmar Trading ₹${n0(RP.payableWilmarTradingMar26)} cr at the year-end. It also sold ~₹${n0(RP.salesToWilmarEntitiesFy26)} cr of products to Wilmar companies, and the Madhur sugar brand now comes under licence from Shree Renuka Sugars, a Wilmar group company, at a ${RP.madhurRoyaltyPct}% royalty. Management says price and credit terms are at arm's length and audited for transfer pricing, that Wilmar is a "preferred supplier" not an exclusive one, and that the gains from control will be in R&D and technical know-how rather than cheaper oil. For minority holders the point is simple: the controlling shareholder is on the other side of a fifth of the company's purchases. That was true before, with a second promoter watching; it is now policed by the audit committee, the independent directors (the chairman, Dorab Mistry, is independent) and shareholder votes on material related-party transactions.` },
    { pair: [
      { type: 'column', title: 'Promoter holding: 87.9% to 56.9% in twelve months', unit: 'Promoter and promoter group (%)', x: OW.trend.map(t => t[0]), series: [{ name: 'Promoters', values: OW.trend.map(t => t[1]), fmt: 'pct' }], labels: 'all', min: 40, max: 95, source: 'Screener.in shareholding (BSE filings)' },
      { type: 'hbar', title: `Bought from Wilmar Trading: ₹${n0(RP.wilmarTradingFy26)} cr in FY26`, unit: '₹ crore', x: ['Wilmar Trading, FY25', 'Wilmar Trading, FY26', 'All related parties, FY25', 'All related parties, FY26'], series: [{ name: 'Purchases', values: [RP.wilmarTradingFy25, RP.wilmarTradingFy26, RP.purchasesFy25, RP.purchasesFy26].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'Wilmar Trading, FY26', source: 'AR FY26 consolidated note 40' },
    ] },
    { callout: '**Why it matters for the valuation.** Three things. (1) **The overhang has gone:** there is no second promoter left to sell, and Wilmar stopped at 56.94% when it could have bought 20%. (2) **Informed buyers paid ₹275:** Wilmar and the institutions in the July 2025 block bought at ~29x trailing earnings (FY25 EPS ₹9.43); that is a reference point, not a floor. (3) **Related-party pricing is the governance question:** we model purchases at market and no value transfer either way; a change in sourcing terms, more licensed brands or services from the parent would be the thing to watch. As a foreign-owned and controlled company, its downstream investments now fall under the foreign-investment rules.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow. Scale, ports, sourcing and distribution keep AWL the low-cost leader; none of it gives pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: D.moat.rows, source: 'GAM Research; AR FY26; Investor Day (21-May-2026); Q1FY27 call' } },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne has not trended up: ₹3,050 (FY20) to ₹3,420 (FY26)', unit: 'Group operational EBITDA ÷ volume (₹ a tonne)', x: V7.map(a => a.fy), series: [{ name: 'EBITDA per tonne', values: V7.map(perT), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year table' },
      { type: 'column', title: 'Return on equity: 2-15% since listing, near the cost of equity at best', unit: 'ROE (%), Screener basis; FY27-29E = GAM', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { callout: `**Verdict:** ${D.moat.verdict} The numbers agree: six years of growth have not lifted EBITDA per tonne, and return on equity has been 2-15% since the IPO against a cost of equity of ~12.5%. We forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E.` },
  ],
};

module.exports = { essentials, wilmar, moat };
