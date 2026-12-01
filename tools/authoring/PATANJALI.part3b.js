// Patanjali Foods report, part 3b: related-party dealings and the brand licence (a chapter of its own: it is the central
// governance question), and the competitive-advantage scorecard.
const X = require('./PATANJALI.ctx2');
const { n0, n1, C, D, FY26, FY25, BL, F, AS } = X;
const RP = C.related.fy26, RP25 = C.related.fy25, G = C.governance;

const related = {
  id: 'related', nav: 'Related parties & brand licence', kicker: 'The promoter link', title: `Related parties: ₹2,600 cr of businesses and plants bought or contracted from the promoter, ₹${n0(RP.royaltyToPal)} cr a year of royalties, and a brand the company does not own`,
  blocks: [
    { p: `Patanjali Ayurved (PAL) is Patanjali Foods' largest shareholder (29.6% at Mar-26), its supplier, customer, landlord and licensor. In FY26 the company bought ₹${n0(RP.purchasesFromPal)} cr of goods and packing material from PAL (₹${n0(RP25.purchasesFromPal)} cr in FY25), sold it ₹${n0(RP.salesToPal)} cr, paid ₹${n0(RP.royaltyToPal)} cr of royalty and licence fees (₹${n0(RP25.royaltyToPal)} cr in FY25; ~1.1% of FMCG revenue) and paid a ₹${RP.capitalAdvancePal} cr capital advance for a biscuit plant, with ₹${RP.capitalCommitmentPal} cr more committed. Other promoter-group entities also trade with it: sales of ₹${n0(RP.salesBallabha)} cr to Ballabha Enterprises, purchases of ₹${n0(RP.purchasesDivyaYog)} cr from Divya Yog Mandir Trust and ₹${n0(RP.purchasesDivyaPackmaf)} cr of packaging from Divya Packmaf, ₹${n0(RP.adVedicSanskar)} cr of advertising on the group's Vedic and Sanskar TV channels. The board says all transactions are at arm's length and approved by shareholders where required. The FMCG brand (Patanjali) belongs to PAL: food and HPC products are sold under licence. Nutrela, Ruchi Gold and Mahakosh are owned.` },
    { exhibit: { type: 'table', title: 'Money flows with the promoter group, FY26 (₹ crore)', head: ['Flow', 'FY26', 'FY25', 'Comment'], wide: [3], rows: [
      ['Purchases of goods from Patanjali Ayurved', n0(RP.purchasesFromPal), n0(RP25.purchasesFromPal), 'Mostly finished goods and materials for the FMCG lines'],
      ['Royalty and licence fees to Patanjali Ayurved', n0(RP.royaltyToPal), n0(RP25.royaltyToPal), 'Licence of Patanjali IP at 3% of gross sales of licensed products (min. ₹83 cr a year) since the HPC deal; ~1% royalty on the 2022 food products'],
      ['Sales to Patanjali Ayurved', n0(RP.salesToPal), n0(RP25.salesToPal), 'Plus ₹6 cr of job-work income'],
      ['Business purchases from Patanjali Ayurved', '–', n0(RP25.businessPurchasePal), 'HPC (Nov-2024); foods ₹690 cr in FY23'],
      ['Capital advance to Patanjali Ayurved (balance)', n0(RP.capitalAdvancePal), '–', 'YEIDA biscuit plant; refundable with interest if approval not received in six months'],
      ['Sales to Ballabha Enterprises (promoter group)', n0(RP.salesBallabha), '179', 'Distribution'],
      ['Purchases from Divya Yog Mandir Trust / Divya Packmaf', `${n0(RP.purchasesDivyaYog)} / ${n0(RP.purchasesDivyaPackmaf)}`, '54 / 28', 'Goods; packaging'],
      ['Advertising on Vedic Broadcasting and Sanskar Info TV', n0(RP.adVedicSanskar), '10', 'Group TV channels'],
      ['Subsidiary advance to Patanjali Ayurved (14-Jan to 10-Feb-2026)', String(RP.subsidiaryAdvanceToPal), '–', 'Made without audit-committee approval; SEBI settlement application filed'],
    ], source: 'AR FY26 consolidated note 36 and secretarial audit report; Upstox (2-Jul-2024) and Business Standard (18-May-2022) for licence terms' } },
    { callout: `**Why it matters for the valuation.** Three things. (1) **Value transfer risk:** each slump-sale purchase was priced by a promoter-controlled board; on management's own numbers HPC was cheap, but minority holders have no independent valuation to check. (2) **Brand dependence:** the Patanjali name is licensed, so the brand's value accrues to PAL and any controversy around it hurts Patanjali Foods' sales without the company owning the asset. (3) **Cash leakage:** royalties (₹${n0(RP.royaltyToPal)} cr) and the ₹${RP.capitalAdvancePal} cr advance compare with FY26 EBITDA of ₹${n0(FY26.ebitdaScreener)} cr. We model the licence cost inside FMCG margins and no further purchases; a new related-party deal at a full price would be the main downside to our numbers.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow at best. Scale and distribution help; the brand belongs to the promoter; edible oils and staples have no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: D.moat.rows, source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { pair: [
      { type: 'hbar', title: 'HPC, Nutrela and biscuits earn 15-19%; edible oils ~5% in a good quarter; staples lose money', unit: 'EBITDA margin, Q1FY27 (%)', x: ['HPC', 'Nutrela textured soya', 'Biscuits', 'FMCG segment', 'Edible oils', 'Staples (loss)'], series: [{ name: 'Margin', values: [Math.round(X.Q1.hpcEbitda / X.Q1.hpcRev * 1000) / 10, X.Q1.tspEbitdaPct, X.Q1.biscuitsEbitdaPct, X.Q1.fmcgEbitdaPct, X.Q1.eoEbitdaPct, Math.round(X.Q1.staplesEbitda / X.Q1.staplesRev * 1000) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Edible oils', source: 'Q1FY27 results and call (staples revenue "more than ₹1,000 cr")' },
      { type: 'column', title: 'Return on equity: 8-16%, set by edible-oil margins', unit: 'ROE (%), Screener basis; FY26 flattered by the tax credit; FY27-29E = GAM', x: 'fin.labels', from: 'FY22', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { callout: `**Verdict:** ${D.moat.verdict} Returns confirm it: ROE of 8-16% on a book that is mostly working capital, against a 12.5% cost of equity. We forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E.` },
  ],
};

module.exports = { related, moat };
