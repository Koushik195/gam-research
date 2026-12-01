// Nestlé India report, part 3b: dealings with the parent (royalty, related-party trade, group deals) and the moat scorecard.
const X = require('./NESTLEIND.ctx2');
const { C, D, F, n0, n1, SHARES, price } = X;
const RY = C.royalty.rows, R26 = RY[1], RP = C.relatedParty.fy26, OH = D.ownership;
const roy26 = R26.net + R26.wht, divToParent = 12 * SHARES * OH.promoters / 100, royFy28 = F.sales[1] * 0.0488;

const parent = {
  id: 'parent', nav: 'The parent & the royalty', kicker: 'Nestlé S.A.', title: `The parent: a 4.5% royalty (₹${n0(roy26)} cr with tax in FY26), group imports and group deals; minorities said no to more in 2024`,
  blocks: [
    { p: `Nestlé India pays Société des Produits Nestlé S.A. a "general licence fee" of 4.5% of net sales (net of taxes) for the use of brands, technology and know-how, and bears the withholding tax on top: ₹${n0(R26.net)} cr plus ₹${n0(R26.wht)} cr in FY26, ${R26.pctOfSales}% of sales, about a quarter of profit before tax. In 2024 the board proposed raising the fee by 0.15pp a year to 5.25%; under SEBI's related-party rules only minority holders could vote, and ~71% of them voted against (May-2024). The company then kept 4.5%, approved at the July-2024 AGM, and reported no material change to the agreements in FY26. The royalty is therefore tied to sales: it rises with growth but is not a new drag. Other dealings: finished goods bought from Nestlé Lanka (₹${n0(RP.finishedGoodsNestleLanka)} cr) and Nestlé Enterprises (₹${n0(RP.finishedGoodsNestleEnterprises)} cr) in FY26, both up sharply with imported premium lines; raw and packing materials from group companies (₹${n0(RP.rawPackNestleEnterprises + RP.rawPackNestrade)} cr); shared services from Nestlé Business Services India (₹${n0(RP.nbsServices)} cr), a Nestlé S.A. subsidiary to which the listed company sold that division in Jul-2024 for ₹76.6 cr. The 2024 nutraceutical joint venture with Dr. Reddy's (49%, call option to 60% after six years) brought Nestlé Health Science brands such as Celevida and Peptamen into a vehicle that has lost ₹70 cr in two years (Nestlé India's share).` },
    { pair: [
      { type: 'column', title: `Royalty to Nestlé: ₹989 cr (FY25) to ₹${n0(roy26)} cr (FY26); ~₹${n0(royFy28)} cr in FY28E`, unit: '₹ crore (general licence fee + withholding tax); FY27-29E at 4.88% of GAM revenue', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Royalty incl. tax', values: [Math.round(RY[0].net + RY[0].wht), Math.round(roy26), ...F.sales.map(s => Math.round(s * 0.0488))], fmt: 'num' }], labels: 'all', source: 'AR26 note 31; GAM' },
      { type: 'hbar', title: 'What Nestlé S.A. received from India in FY26', unit: '₹ crore', x: ['Royalty (net of tax)', 'Its 62.76% of the FY26 dividend (₹12 a share)', 'Finished goods sold to India by group companies'], series: [{ name: '₹ crore', values: [Math.round(R26.net), Math.round(divToParent), Math.round(RP.finishedGoodsNestleLanka + RP.finishedGoodsNestleEnterprises)], fmt: 'num' }], labels: 'all', source: 'AR26 notes 31, 41, 43; GAM (dividend share)' },
    ] },
    { callout: `**How to read it.** The royalty buys real things: the brands, a global R&D organisation (CHF 1.6 bn in 2025, with a centre at Manesar), formats such as KitKat Pops and Nespresso, and Purina. The governance question is direction of travel: the parent tried to raise it once, and imports from group companies are growing faster than sales. Minorities' veto on the royalty is the most important protection they have. Each 0.25pp on the fee would cut EPS by ~1.2%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brands and distribution are a real moat; pricing power is limited where Nestlé wants volume',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'AR26; Aug-2026 analyst meet (deck and transcript); Kantar and Nielsen data in the deck' } },
    { p: 'The moat is a few very strong brands (MAGGI, NESCAFÉ, KitKat, Cerelac, Lactogen, Everyday) and the distribution that keeps them fresh and on shelf, from 6.2 million outlets to quick-commerce dark stores with two days of stock. It shows in returns (a 23% EBITDA margin on low capital) and in the 2015 recovery: MAGGI went from banned to market leader again. What the moat does not give is pricing freedom: Nestlé grows by selling more packs at ₹5-20, Milk Products & Nutrition has shrunk in tonnes for years, and when costs fell (GST) the benefit went to consumers. Competition is intense in every category: Hindustan Unilever and Tata Consumer in coffee and foods, Mondelez in chocolate, ITC and regional brands in noodles, Amul and others in dairy, Mars and others in pet food.' },
    { callout: '**Verdict: a wide moat in brands and reach, a narrow one in pricing.** That is worth a premium multiple, but not an unlimited one: the FY24-25 stall (volumes flat to down) showed that the brands alone did not guarantee growth, and the FY26-27 acceleration needed a tax cut, a 27% rise in advertising and heavy capex.' },
  ],
};

module.exports = { parent, moat };
