// Bata India report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./BATAINDIA.ctx');
const { C, D, F, BL, build, n0, n1, sa, consAdj, P, dr5 } = X;
const B = C.business, I = D.industry, ST = B.storesJun26, CR = B.channelRevenue;
const g = (a, c) => `${a >= c ? '+' : '−'}${Math.abs((a / c - 1) * 100).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What Bata does', kicker: 'The business', title: 'A footwear brand house with India\'s widest network: ~2,000 exclusive stores and 17,000 multi-brand shops',
  blocks: [
    { p: `${B.what} ${B.channels}` },
    { p: `In FY26 retail (all exclusive stores, including franchise and shop-in-shop) brought in ₹${n0(CR.FY26.retail)} cr (${g(CR.FY26.retail, CR.FY25.retail)}) and non-retail ₹${n0(CR.FY26.nonRetail)} cr (${g(CR.FY26.nonRetail, CR.FY25.nonRetail)}); almost all revenue is earned in India (₹${n1(B.geography.FY26.outside)} cr outside). ${B.ecommerce} At Jun-2026 there were ~${n0(ST.coco)} company-operated stores (about ${ST.hushPuppiesStores} of them Hush Puppies), ${ST.franchise} franchise stores and ~${ST.sis} shop-in-shop doors; ${ST.zbmStores} stores have been re-merchandised under "zero-base merchandising" (ZBM), which strips each store's range back to what sells there (~80% of retail revenue).` },
    { exhibit: { type: 'table', title: 'Our channel build: FY26 and FY27E-29E (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Retail (company, franchise, shop-in-shop)', n0(BL.base.retail), ...build.map(r => n0(r.retail)), `${BL.retailGrowth.map(x => '+' + x).join('% / ')}%: price ~3% + franchise adds; new range from Q4FY27`],
      ['  Franchise stores at year end', String(BL.base.franchise), ...build.map(r => String(r.franchise)), `+${BL.franchiseAdds[0]} a year (+28 in Q1FY27; 600+ trade areas identified)`],
      ['Non-retail (distribution, e-commerce, key accounts)', n0(BL.base.nonRetail), ...build.map(r => n0(r.nonRetail)), `${BL.nonRetailGrowth.map(x => '+' + x).join('% / ')}%: e-commerce +13% and MBO "high single digit" in Q1FY27`],
      ['Other operating revenue and subsidiaries', n1(BL.base.other + consAdj), ...build.map(r => n1(r.other + consAdj)), 'Held flat'],
      { hl: true, cells: ['**Revenue (sum = model)**', `**${n0(sa('FY26').consRev)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'AR FY26 note 18 (standalone channel revenue); Q4FY26 and Q1FY27 presentations; GAM estimates (assumptions.json "build", checked against the model in BATAINDIA.ctx.js)' } },
    { callout: '**So what:** Bata\'s growth engine has shifted from opening company stores to franchise stores (partner-funded, lower margin for Bata, faster to open) and to distribution and online. That is capital-light, but it also means Bata keeps less of each rupee of sales, so revenue has to grow faster than margins can expand.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 90-year Indian history, Ind AS 116 in FY20, Covid, then a long restructuring',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, h.event, h.src]), source: 'Company filings and press as cited' } },
    { callout: `**Impact on the numbers:** three things distort Bata's history. (1) Ind AS 116 (FY20) moved roughly ₹335 cr of rent out of EBITDA (FY20 EBITDA ₹846 cr vs ~₹510 cr at FY19's 16.7% margin), lifting the margin from ~17% to ~28% (it has since fallen back to ~21%); compare PBT, not EBITDA, across FY19/FY20. (2) Covid: FY21 was a loss, FY22 a partial year. (3) Exceptional items: VRS charges (FY24 ₹40.9 cr, FY25 ₹10.8 cr, FY26 ₹42.4 cr) and the FY25 land gain (₹134.0 cr). We value on EPS before exceptional items.` },
  ],
};

const fw = s => `${X.shortName(s)} ${I.peerGrowth.FY23_FY26_revenueCagrPct[s] >= 0 ? '+' : ''}${I.peerGrowth.FY23_FY26_revenueCagrPct[s]}%`;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A large, still under-penetrated market shifting to brands, sneakers and online',
  blocks: [
    { p: `${I.size} ${I.drivers}` },
    { p: I.competition },
    { exhibit: { type: 'table', title: 'Listed footwear companies: growth and profitability (FY26)', head: ['Company', 'FY26 revenue (₹ cr)', 'Revenue CAGR FY23-26', 'EBITDA margin', 'Trailing P/E (30-Sep-2026)'], rows: ['BATAINDIA', 'METROBRAND', 'RELAXO', 'CAMPUS'].map(s => [s === 'BATAINDIA' ? '**Bata India**' : X.shortName(s), n0(P[s].revenue), `${I.peerGrowth.FY23_FY26_revenueCagrPct[s]}%`, P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].pe != null ? n1(P[s].pe) + 'x' : '–']), source: `${I.peerGrowth.src}; P/E at the NSE close on 30-Sep-2026` } },
    { callout: `**So what:** demand is there: ${fw('METROBRAND')} a year (premium multi-brand), ${fw('CAMPUS')} (sports), against ${fw('BATAINDIA')} for Bata and ${fw('RELAXO')} for Relaxo, the two mass names. The money is moving up the price ladder and online, while the sub-₹1,000 segment where ~40% of Bata's range sits is crowded by value brands and the unorganised sector.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the footwear tailwind reach Bata? Only partly: the GST cut helped, share has gone to others',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Bata?', 'Evidence'], wide: [2], rows: [
      ['Branded footwear growth', 'Weakly', `Bata revenue +0.6% a year FY23-26 vs Metro ~10% (Screener). ${I.tailwind}`],
      ['GST cut to 5% below ₹2,500 (22-Sep-2025)', 'Yes', 'Most of Bata\'s range is below ₹2,500; H2FY26 revenue grew ~5% after two quarters of decline (Q3FY26 +2.8%, Q4FY26 +5.1%).'],
      ['Sneakers and casualisation', 'Partly', 'Power, Floatz and Hush Puppies office sneakers grow; North Star (youth sneakers) was "subdued" in Q1FY27 while lines were cut (Axis, Elara).'],
      ['Online and quick delivery', 'Yes', 'E-commerce +13% in Q1FY27, bata.com +25%; ~14% of turnover incl. home delivery from stores (Q1FY27 presentation).'],
      ['Tier 2-4 towns', 'Yes, via franchise and MBOs', '750 franchise stores in ~675 towns; 17,000+ MBOs in 1,678 towns; KROs 3,400+ (Q1FY27 presentation).'],
      ['Premiumisation', 'Partly', 'Hush Puppies leads; average selling price up ~1.6% in Q1FY27 (revenue +3.9%, volume +2.3%).'],
    ], source: 'Company presentations and calls; Screener.in; broker notes as cited' } },
    { callout: '**Verdict:** the tailwind reaches Bata through the cheaper channels it does not own (franchise, multi-brand outlets, marketplaces) and through the GST cut, not through its ~1,250 company stores, which still make most of its revenue and profit. Until company-store like-for-like growth turns, Bata grows slower than its market.' },
  ],
};

module.exports = { business, history, industry, tailwind };
