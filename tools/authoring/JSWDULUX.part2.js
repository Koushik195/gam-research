// JSW Dulux report, part 2: business, history & the deal, industry, tailwind test, decorative, industrial.
const fs = require('fs');
const path = require('path');
const X = require('./JSWDULUX.ctx');
const { C, D, F, ROOT, n0, n1, rup, SRC, SA, SQ, Q1, FY, BL, P, shortName } = X;
const PR = C.profile, CC = C.change_of_control, CO = C.carveout, IP = C.ipr;
const A25 = SA.find(a => a.fy === 'FY25'), A26 = SA.find(a => a.fy === 'FY26');

// Peer Q1FY27 revenue growth from each company's Screener file (consolidated); JSW Dulux like-for-like
const q1g = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = T.periods.indexOf('Jun 2026'), j = T.periods.indexOf('Jun 2025'); return Math.round((T.rows.Sales[i] / T.rows.Sales[j] - 1) * 1000) / 10; };
const PEER4 = ['ASIANPAINT', 'BERGEPAINT', 'KANSAINER', 'INDIGOPNTS', 'PIDILITIND'];

const business = {
  id: 'business', nav: 'What JSW Dulux does', kicker: 'The business', title: 'India\'s No.4 paint maker: Dulux in homes, AkzoNobel technology in industry',
  blocks: [
    { p: `JSW Dulux makes paints and coatings. **Decorative** paints (about ${PR.decoSharePct}% of revenue) go on homes and buildings under the Dulux brand: premium interior and exterior emulsions (Velvet Touch, Weathershield), waterproofing (Aquatech), wood finishes (Sadolin) and economy ranges (Promise). Premium products are ~${PR.premiumShareOfDecoPct}% of its decorative sales against ~22% for the market (JMD), so the brand is strong at the top and weak in the mass market. **Industrial** coatings (~40%) are sold to companies: vehicle refinish (Sikkens, Lesonal), marine and protective coatings (International), coil coatings and other industrial finishes, using AkzoNobel technology under licence. The company estimates its share at ~${PR.marketSharePct.decorative}% of decorative and ~${PR.marketSharePct.industrial}% of industrial paints in India (excluding powder coatings), which makes it the No.4 paint company.` },
    { exhibit: { type: 'table', title: 'What JSW Dulux sells (FY26)', head: ['Business line', 'Share of revenue', 'Products and brands', 'Who buys'], wide: [2], rows: [
      ['**Decorative**', `**~${PR.decoSharePct}%**`, 'Dulux Velvet Touch, Weathershield, Promise; Aquatech waterproofing; Sadolin wood finishes (water-based PU launched in Q1FY27)', 'Homeowners via ~22,000 retailers and painters; builders and architects (projects)'],
      ['**Industrial**', `**~${100 - PR.decoSharePct}%**`, 'Vehicle refinish (Sikkens, Lesonal); marine & protective (International); coil; industrial and speciality coatings', '~4,000 B2B customers: car dealers and body shops, oil & gas, power, infrastructure, OEMs'],
      ['Sold to AkzoNobel on 2-Jul-2025', '0% (11% of FY25 revenue)', 'Powder coatings and the International Research Centre', 'Not part of JSW Dulux'],
    ], source: 'Q1FY27 call (decorative ~60%), Q1FY27 deck p8, p12-13; AR FY26; Q4FY26 deck p9-10 (FY25 carved-out revenue ₹451 cr of ₹4,069 cr)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Distribution', `~${n0(PR.retailers)} retailers and ~${n0(PR.b2bCustomers)} B2B customers; present in more than 5,000 towns, active in ~3,400-3,500, target 4,500 in FY27`],
      ['Manufacturing', `${PR.plants} plants with ${PR.capacityMlpa} million litres a year (Hyderabad, Bengaluru, Gwalior/Bhind, Mohali, Navi Mumbai); utilisation 55-60% in decorative and 70-80% in industrial (May-2026)`],
      ['People', `${n0(PR.employees)} permanent employees at Mar-2026; ~160 hired since (R&D and field sales)`],
      ['Owner', `JSW Paints ${CC.jswStakePct}% since ${X.shortDate(CC.closed)}; JSW Paints is itself a paint maker (unlisted), so the group now sells two paint brands`],
    ], source: 'Q1FY27 deck p8 and call; Q4FY26 call; ICRA (4-Sep-2026); AR FY26' } },
  ],
};

const history = {
  id: 'history', nav: 'History & the deal', kicker: 'History', title: 'From AkzoNobel to JSW in nine months: sell powder, buy the brand, change the owner',
  blocks: [
    { p: `Until 2025 the company was Akzo Nobel India, 74.76% owned by AkzoNobel through ICI and Akzo Nobel Coatings International. It paid AkzoNobel a royalty for the Dulux brand and technology (₹${A25.royalty} cr in FY25) and paid out most of its profit as dividends. In 2025 AkzoNobel sold control to JSW Paints in three linked steps. First, the listed company bought the decorative trademarks for ₹${n0(IP.costCr)} cr (completed ${X.shortDate(IP.completed)}) and sold powder coatings and the research centre to AkzoNobel for ₹${n0(CO.considerationCr.powder + CO.considerationCr.irc)} cr (completed ${X.shortDate('2025-07-02')}). Second, JSW Paints agreed (${X.shortDate(CC.spaDate)}) to buy up to 74.76% from AkzoNobel at ₹${CC.spaPricePerShare} a share (₹${n0(CC.spaValueCr)} cr) and made the mandatory open offer at ₹${CC.openOfferPrice}. Third, after the offer closed, JSW Paints held ${CC.jswStakePct}% and AkzoNobel sold its remaining ${CC.akzoSoldInMarketPct}% on the stock exchanges (by 17-Dec-2025).` },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2-Apr-2025', 'Shareholders approve the trademark purchase and the slump sale', 'Sets up the separation of what JSW buys from what AkzoNobel keeps'],
      ['27-Jun-2025', `JSW Paints signs to buy up to 74.76% at ₹${CC.spaPricePerShare}; open offer at ₹${CC.openOfferPrice}`, 'Change of control announced; the stock re-rates'],
      ['1-Jul-2025', `Decorative trademarks (Dulux etc.) bought for ₹${n0(IP.costCr)} cr`, 'Decorative royalty ends (saving ₹60-65 cr a year); ₹1,152 cr intangible, not amortised'],
      ['2-Jul-2025', `Powder coatings and research centre sold to AkzoNobel for ₹${n0(CO.considerationCr.powder + CO.considerationCr.irc)} cr`, `Gain of ₹${n1(CO.gainCr)} cr in Q2FY26; FY25 revenue base falls from ₹4,069 cr to ₹3,618 cr like-for-like`],
      ['Aug-2025', 'Interim dividend of ₹156 a share out of the sale proceeds', '₹710 cr paid in Sep-2025, before the open offer'],
      ['10-Dec-2025', `Open offer closes; JSW Paints holds ${CC.jswStakePct}%`, `AkzoNobel sells the other ${CC.akzoSoldInMarketPct}% in the market by 17-Dec-2025`],
      ['9-Jan-2026', 'Parth Jindal (MD of JSW Paints) becomes Chairman; Rajiv Rajgopal (MD since 2018) becomes Joint MD & CEO', 'New board; head office moves to Mumbai from 1-Apr-2026'],
      ['11-Mar-2026', 'Renamed JSW Dulux Ltd (NSE: JSWDULUX)', '–'],
      ['10-Jul-2026', 'AGM approves a final dividend of ₹50 a share (₹228 cr)', 'FY26 dividends ₹206 a share including the special ₹156'],
      ['11-Aug-2026', 'Board approves a 1:10 split (one ₹10 share into ten ₹1 shares), subject to shareholders\' approval', 'Record date not yet fixed on 30-Sep-2026: all per-share figures here are pre-split'],
      ['4-Sep-2026', 'ICRA assigns [ICRA]AA- (Stable) to ₹250 cr of bank lines', 'No external debt at Mar-2026 (ICRA)'],
    ], source: 'AR FY26 (Board\'s report, notes 4 and 26); SEBI open-offer public announcement (27-Jun-2025); NSE filing (11-Aug-2026); ICRA (4-Sep-2026); Q4FY26 deck' } },
    { callout: '**Corporate actions and per-share data:** the share count is 4.554 cr (₹10 shares). Screener had already restated its prices and EPS for the 1:10 split; we reverse that restatement so that every per-share figure, the ₹3,079 price on 30-Sep-2026 and our target are on the shares that traded that day. After the split, divide by ten.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A growing market that two new, deep-pocketed entrants have made a price war',
  blocks: [
    { p: 'Indian paint demand grows with housing, repainting, rising incomes and the shift from unbranded to branded paint. For two decades the organised market was a stable oligopoly led by Asian Paints, with Berger, Kansai Nerolac and Akzo Nobel India behind it. Since 2024 two industrial groups have entered: Grasim with Birla Opus (No.3 in decorative by its own account within two years) and JSW, which built JSW Paints and then bought Akzo Nobel India. Both are spending heavily on dealers, painters and discounts, and the incumbents have responded, so value growth has lagged volume growth across the industry. Raw materials are mostly crude derivatives and titanium dioxide; when the West Asia conflict lifted costs in spring 2026, every company raised prices.' },
    { exhibit: { type: 'table', title: 'Forces acting on JSW Dulux\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for JSW Dulux'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Q1FY27: JSW Dulux grew fastest, off the weakest base', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: [...PEER4.map(shortName), 'JSW Dulux (like-for-like)'], series: [{ name: 'Growth', values: [...PEER4.map(q1g), Q1.revenueL2LGrowthPct], fmt: 'pct' }], labels: 'all', highlight: 'JSW Dulux (like-for-like)', source: 'Screener.in (consolidated); JSW Dulux Q1FY27 deck (reported growth about −3% because Q1FY26 included the business sold)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: JSW Dulux in the lower half', unit: 'EBITDA margin, FY26 (%)', x: [...PEER4.map(shortName), 'JSW Dulux'], series: [{ name: 'Margin', values: [...PEER4.map(s => P[s].ebitdaMargin), Math.round(A26.consEbitdaMarginPct * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'JSW Dulux', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: JSW Dulux gets the volume, not yet the profit',
  blocks: [
    { verdicts: [
      ['Demand recovery in FY27', 'Yes', `Volume +${Q1.volumeGrowthPct}% and like-for-like revenue +${Q1.revenueL2LGrowthPct}% in Q1FY27, the fastest of the listed paint companies; Q1FY26 was weak (deal transition).`, 'Part base effect; Q2 guided "in a similar band".'],
      ['Premiumisation', 'Yes', `Premium is ~${PR.premiumShareOfDecoPct}% of decorative sales vs ~22% for the market; Velvet Touch Finishes and other premium launches.`, 'Dulux\'s strength, but the brand "not able to stretch" into mass (JMD, Feb-2026).'],
      ['Price rises to pass on input costs', 'Partly', 'Took ~9.7% by mid-May-2026 against 24-25% raw-material inflation; gross margin 37.4% in Q1FY27 vs 43.5% (like-for-like), about 4.5pp of it from high-cost stock and a reclassification of painter promotions.', 'Margin lag of one to two quarters.'],
      ['Industrial capex (infrastructure, energy, data centres, autos)', 'Yes', 'Industrial verticals grew "upwards of 25%" in Q1FY27, with orders in infrastructure, power, coil and automotive OEMs.', 'Lower-margin mix (company).'],
      ['End of the decorative royalty', 'Yes, reinvested', '₹60-65 cr a year saved from 1-Jul-2025; FY26 royalty ₹78.6 cr vs ₹139.8 cr; the money goes into painters, brand and distribution.', 'Not visible in the margin.'],
      ['Two new entrants (headwind)', 'Exposed', 'Birla Opus sells 1.7x JSW Dulux\'s quarterly revenue; JMD expects competition to stay "very competitive for the next 1-2 years".', 'A No.4 has least room to absorb discounting.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

const deco = {
  id: 'decorative', nav: 'Decorative paints', kicker: 'Segment', title: 'Decorative: a premium brand with a thin network, now being pushed into more towns',
  blocks: [
    { p: `Decorative is ~${PR.decoSharePct}% of revenue (~₹${n0(BL.base.decorative)} cr in FY26 on our split). Dulux is a premium brand: ~${PR.premiumShareOfDecoPct}% of decorative sales are premium against ~22% for the market. The weakness is reach: ~${n0(PR.retailers)} retailers and an active presence in ~3,400-3,500 towns, against 64,000+ dealers for Berger. JSW's plan (Q1FY27 deck) is to make Dulux a top-two decorative player by 2031: strengthen the brand, push premium and adjacent products (waterproofing, wood finishes), expand distribution to 4,500 active towns in FY27, and do more project business with builders, architects and contractors. Decorative capacity is only 55-60% used, so growth needs little new capital for now, and management says its decorative inventory is ~60 days against 110-120 days for the industry.` },
    { bullets: [
      '**What changed under JSW:** ~160 hires in R&D and field sales since March-2026; painter and dealer programmes funded by the royalty saving; cross-manufacturing with JSW Paints ("today we make JSW Paints in our Gwalior factory and we make JSW Dulux in the plant of JSW Paints", JMD, Aug-2026); Project Akshaya cost savings ₹2.4 cr in Q1FY27.',
      '**Margin cost:** B2C (decorative) margins fell in Q1FY27 on raw-material inflation and higher promotion spends (Q1FY27 deck).',
      '**Two brands, one owner:** JSW Paints (mass and mid-market) and Dulux (premium) now share an owner and some plants. How the two will be kept apart, or combined, has not been set out; see Governance.',
    ] },
    { callout: '**Our view:** Dulux is a real premium franchise, but at ~5% share it is the smallest of the four incumbents and the one most exposed to the discounting of Birla Opus and the leaders. JSW can fund the push. Whether it earns a return on it is the question: so far it has bought volume with margin.' },
  ],
};

const industrial = {
  id: 'industrial', nav: 'Industrial coatings', kicker: 'Segment', title: 'Industrial: AkzoNobel technology, a 7% share and a royalty that continues',
  blocks: [
    { p: `Industrial coatings are ~${100 - PR.decoSharePct}% of revenue (~₹${n0(BL.base.industrial)} cr in FY26 on our split, after the sale of powder coatings): vehicle refinish (Sikkens, Lesonal), marine and protective coatings (International), coil and other industrial finishes, sold to ~${n0(PR.b2bCustomers)} customers. The brands and technology remain AkzoNobel's, used under licence; the industrial royalty "continues as per the previous agreements" (CFO). Plants run at 70-80% of capacity. In Q1FY27 the industrial verticals grew "upwards of 25%", with orders in infrastructure, power, coil and automotive OEMs, but at lower margins (company). JSW's stated aim is leadership in marine and protective coatings by 2031; the JSW Group's own steel, energy and infrastructure projects are a natural customer, which also makes them related-party sales to watch.` },
    { exhibit: { type: 'table', title: 'FY26 in like-for-like terms (₹ crore)', head: ['', 'FY25 like-for-like', 'FY26 like-for-like', 'Change'], rows: [
      ['Revenue', n0(A25.l2lRev), n0(A26.l2lRev), X.pc1((A26.l2lRev / A25.l2lRev - 1) * 100)],
      ['EBITDA', n0(A25.l2lEbitda), n0(A26.l2lEbitda), X.pc1((A26.l2lEbitda / A25.l2lEbitda - 1) * 100)],
      ['EBITDA margin', `${n1(A25.l2lEbitdaMarginPct)}%`, `${n1(A26.l2lEbitdaMarginPct)}%`, `${Math.round((A26.l2lEbitdaMarginPct - A25.l2lEbitdaMarginPct) * 100)}bp`],
      ['Memo: revenue of the business sold (FY26 = Q1 only)', n0(A25.carvedOutRev), n0(A26.carvedOutRev), ''],
      ['Memo: royalty to AkzoNobel', n1(A25.royalty), n1(A26.royalty), X.pc1((A26.royalty / A25.royalty - 1) * 100)],
    ], source: 'Q4FY26 deck p9-10 (FY25 like-for-like, management estimate); Q1FY27 deck p15 (Q1FY26 carve-out); AR FY26 (royalty); GAM' } },
    { callout: '**Our view:** industrial is the steadier half, with good end-markets and borrowed but proven technology. It does not split out its margin, and the remaining royalty and the licence terms mean AkzoNobel still has a say in its economics.' },
  ],
};

module.exports = { business, history, industry, tailwind, deco, industrial };
