// Bata India report, part 3: the channels (retail vs non-retail, franchise, online), the cost of being part of the Bata group
// (technical fees, royalty, Hush Puppies licence, dividends) and the moat scorecard.
const X = require('./BATAINDIA.ctx');
const { C, D, F, SA, SQ, BL, build, n0, n1, sa, GP, FY26 } = X;
const B = C.business, G = C.guidance, CH = SA.filter(r => r.retailRev);
const g1 = (a, c) => `${a >= c ? '+' : '−'}${Math.abs((a / c - 1) * 100).toFixed(1)}%`;

const channels = {
  id: 'channels', nav: 'Channels & stores', kicker: 'Where growth comes from', title: 'Company stores flat, franchise and distribution growing: the mix is shifting to lower-margin, capital-light channels',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue by channel (standalone, ₹ crore)', head: ['', ...CH.map(r => r.fy), 'FY23-26 a year'], rows: [
      ['Retail (company, franchise, shop-in-shop)', ...CH.map(r => n0(r.retailRev)), `${((Math.pow(sa('FY26').retailRev / sa('FY23').retailRev, 1 / 3) - 1) * 100).toFixed(1)}%`],
      ['Non-retail (distribution, e-commerce, key accounts, exports)', ...CH.map(r => n0(r.nonRetailRev)), `${((Math.pow(sa('FY26').nonRetailRev / sa('FY23').nonRetailRev, 1 / 3) - 1) * 100).toFixed(1)}%`],
      ['Non-retail share', ...CH.map(r => r.nonRetailSharePct + '%'), ''],
    ], source: 'AR FY24 and AR FY26 standalone revenue notes (revenue from contracts with customers)' } },
    { p: `**Company stores.** About 1,250 company-operated stores (~630 of them in the top 20 cities) make most of retail revenue. The count is flat: management opens ~70-80 company stores a year (gross) and closes a similar number of weak ones, so the net is "flattish" (CEO, Q1FY26 call, 14-Aug-2025). Like-for-like growth is not disclosed; retail revenue fell ${g1(sa('FY26').retailRev, sa('FY25').retailRev).replace('−', '')} in FY26 even with ~100 more franchise stores, so company-store sales fell. ZBM (re-merchandising) reached ${B.storesJun26.zbmStores} stores by Jun-2026, with "~30% lines reduction" and full-price sales up.` },
    { p: `**Franchise.** ${B.franchiseByQuarter['Mar-25']} stores at Mar-25, ${B.franchiseByQuarter['Mar-26']} at Mar-26, ${B.franchiseByQuarter['Jun-26']} at Jun-26, in ~675 towns. ${G.network} Partners fund the store and stock; Bata earns a wholesale margin, so a franchise rupee is worth less margin than a company-store rupee but needs no capital or lease.` },
    { p: `**Non-retail.** Multi-brand outlets (MBOs) in 1,678 towns (17,000+ outlets, 3,400+ "key retail outlets"), e-commerce marketplaces, key accounts and B2B. Q1FY27: e-commerce +${C.q1fy27.ecomGrowthPct}%, bata.com +${C.q1fy27.bataComGrowthPct}%, distribution "high single digit" with double-digit secondary sales.` },
    { pair: [
      { type: 'column', title: `Stores on zero-base merchandising: 199 to ${B.storesJun26.zbmStores} in a year`, unit: 'Stores (period end)', x: SQ.filter(q => q.zbmStores).map(q => q.q), series: [{ name: 'ZBM stores', values: SQ.filter(q => q.zbmStores).map(q => q.zbmStores), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'column', title: 'Franchise stores: our model adds ~100 a year', unit: 'Franchise stores (year end)', x: ['FY25', 'FY26', ...build.map(r => r.y)], series: [{ name: 'Franchise stores', values: [B.franchiseByQuarter['Mar-25'], B.franchiseByQuarter['Mar-26'], ...build.map(r => r.franchise)], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
    ] },
    { callout: `**Our view:** we assume retail grows ${BL.retailGrowth.join('% / ')}% (franchise adds plus ~3% price) and non-retail ${BL.nonRetailGrowth.join('% / ')}% in FY27-29E. That is faster than anything Bata has shown since FY23, and depends on the new product range lifting company-store sales from Q4FY27.` },
  ],
};

const P26 = GP.FY26, P25 = GP.FY25;
const feeTot = y => y.techFeesGFS + y.royaltyBataBrands + y.serviceFees;
const parent = {
  id: 'parent', nav: 'Costs & the parent', kicker: 'Cost structure', title: `What the Bata group takes: ₹${n0(feeTot(P26))} cr of fees and royalty in FY26 (~${n1(feeTot(P26) / FY26.revenue * 100)}% of revenue), plus half of every dividend`,
  blocks: [
    { p: `Bata India pays the global Bata group in three ways. (1) **Technical collaboration fees** to Global Footwear Services, Singapore (design, sourcing and technology): ₹${n1(P26.techFeesGFS)} cr in FY26 (₹${n1(P25.techFeesGFS)} cr in FY25). (2) **Royalty and service fees** to Bata Brands S.A. for the Bata trademarks: ₹${n1(P26.royaltyBataBrands)} cr and ₹${n1(P26.serviceFees)} cr. (3) **Dividends** to Bata (BN) B.V. for its 50.16%: ₹${n1(P26.dividendToParent)} cr in FY26 (₹${n1(P25.dividendToParent)} cr in FY25). Separately, the **Hush Puppies** licence from Wolverine World Wide (an unrelated US company) was renewed in FY25: ${GP.hushPuppies}` },
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore; % of revenue)', head: ['Cost', 'FY26', '% of revenue', 'Note'], wide: [3], rows: [
      ['Materials (cost of goods)', n0(FY26.cogs), n1(FY26.cogs / FY26.revenue * 100) + '%', `Gross margin ${FY26.grossMarginPct}%; Q1FY27 ${C.q1fy27.grossMarginPct}% (+130 bp)`],
      ['Employee cost', n0(FY26.employee), n1(FY26.employee / FY26.revenue * 100) + '%', 'Falling after VRS (Q1FY27 −2% y/y)'],
      ['Advertising', n1(FY26.advertising), n1(FY26.advertising / FY26.revenue * 100) + '%', `FY25 ₹${n1(FY26.advertisingFY25)} cr; ${G.ads}`],
      ['Technical fees + royalty + service fees to the group', n1(feeTot(P26)), n1(feeTot(P26) / FY26.revenue * 100) + '%', `FY25 ₹${n1(feeTot(P25))} cr`],
      ['Short-term rent (outside Ind AS 116)', n1(FY26.rent), n1(FY26.rent / FY26.revenue * 100) + '%', 'Revenue-share and short leases'],
      ['Freight', n1(FY26.freight), n1(FY26.freight / FY26.revenue * 100) + '%', ''],
      ['FX loss on the Hush Puppies licence liability', n1(FY26.fxLossLicence), n1(FY26.fxLossLicence / FY26.revenue * 100) + '%', 'Non-cash; inside other expenses'],
      { hl: true, cells: ['**EBITDA (Ind AS 116)**', `**${n1(FY26.ebitdaReported)}**`, `**${n1(FY26.ebitdaReported / FY26.revenue * 100)}%**`, 'Leased-store rent is in depreciation (₹291 cr) and interest (₹117 cr)'] },
    ], source: 'AR FY26 consolidated P&L, standalone notes 19-25 and related-party note' } },
    { callout: `**So what:** the group charges ~${n1(feeTot(P26) / FY26.revenue * 100)}% of revenue whether Bata India grows or not, and the fee rose ~${Math.round((feeTot(P26) / feeTot(P25) - 1) * 100)}% in FY26 while revenue was flat. In return India gets the global design authority behind the new product range, sourcing scale and the Bata brand. It is a fair bargain only if the new range works; minority shareholders cannot opt out of it. The board reports all related-party transactions as ordinary-course and at arm's length, reviewed by the audit committee; none needed shareholder approval in FY26 (AR FY26 directors' report).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a famous name and a wide network, but no pricing power and an ageing product',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; company presentations and calls; Screener.in; GAM Research' } },
    { callout: '**Verdict: narrow at best.** Bata\'s distribution and name are real assets, but they have not stopped four years of flat revenue, and its EBITDA margin (~21%) is well below Metro Brands\' (~30%), which sells other people\'s brands. If there is a moat, it is in reach (any town, any price point), not in product or pricing. The new range and the brand spend are attempts to rebuild the product side.' },
  ],
};

module.exports = { channels, parent, moat };
