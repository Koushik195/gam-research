// IGIL report, part 2: the business (what it certifies, how it is paid, mix, customers, network) and history (1975 to the AGL
// purchase). As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { C, SA, SQ, Q1, n0, n1 } = X;
const F26 = SA[2], sh = v => n1(v / F26.rev * 100), g = (k, a = 0) => n1((F26[k] / SA[a][k] - 1) * 100);
const yoyQ = k => n0((SQ.at(-1)[k] / SQ.at(-5)[k] - 1) * 100);

const business = {
  id: 'business', nav: 'The business', kicker: 'What it does', title: 'A fee per report on stones it never owns: IGI grades diamonds for growers, cutters, traders and jewellers',
  blocks: [
    { p: `International Gemological Institute (IGI) examines a diamond, a piece of jewellery or a coloured stone and issues a report on its weight, colour, clarity, cut and whether it was mined or grown in a laboratory. The trade buys and sells on that report, so the certificate decides the price. IGI is paid a fee per report, set by the stone's size and type and not by its value; it never owns the stone and carries no inventory. ${C.profile.network} It also runs gemmology schools, which with other services make up the small "other operating income".` },
    { p: `**Who pays.** Lab-grown diamond growers and cutters in Surat and Mumbai send stones straight from the factory, often to IGI staff working inside the grower's premises (in-factory grading). Natural-diamond cutters and traders, jewellery makers and retailers (who want a report with each piece) are the other customers. ${C.customers.text} India was ~${n0(Q1.standalone.revenueMn / Q1.revenueMn * 100)}% of Q1FY27 revenue (standalone ₹${n0(Q1.standalone.revenueMn / 10)} cr of ₹${n0(Q1.revenueMn / 10)} cr) and earns the higher margin (${Q1.standalone.ebitdaMarginPct}% EBITDA vs ${Q1.ebitdaMarginPct}% for the group).` },
    { exhibit: { type: 'table', title: 'Revenue by category (₹ crore)', head: ['Category', 'What is certified', 'CY2024', 'FY26 (Apr-Mar)', 'Share FY26', 'Growth FY26 vs CY2024', 'Q1FY27 growth'], wide: [1], rows: [
      ['Lab-grown diamonds (loose)', 'Stones from Indian and Chinese growers; mostly in-factory', n0(SA[0].lgd), n0(F26.lgd), `${sh(F26.lgd)}%`, `+${g('lgd')}%`, `+${yoyQ('lgd')}%`],
      ['Natural diamonds (loose)', 'Cut and polished mined stones', n0(SA[0].nd), n0(F26.nd), `${sh(F26.nd)}%`, `+${g('nd')}%`, `+${yoyQ('nd')}%`],
      ['Natural-diamond jewellery', 'Studded jewellery, one report per piece', n0(SA[0].ndj), n0(F26.ndj), `${sh(F26.ndj)}%`, `+${g('ndj')}%`, `+${yoyQ('ndj')}%`],
      ['Lab-grown jewellery', 'Studded lab-grown jewellery', n0(SA[0].lgdj), n0(F26.lgdj), `${sh(F26.lgdj)}%`, `+${g('lgdj')}%`, `+${yoyQ('lgdj')}%`],
      ['Gemstones and other', 'Coloured stones (AGL from Feb-2026), pearls', n0(SA[0].gem), n0(F26.gem), `${sh(F26.gem)}%`, `+${g('gem')}%`, `+${yoyQ('gem')}%`],
      ['Other operating income', 'Schools, other services', n0(SA[0].ooi), n0(F26.ooi), `${sh(F26.ooi)}%`, X.pc1(+g('ooi')), X.pc(+yoyQ('ooi'))],
      ['**Total revenue**', '', `**${n0(SA[0].rev)}**`, `**${n0(F26.rev)}**`, '**100%**', `**+${g('rev')}%**`, `**+${yoyQ('rev')}%**`],
    ], source: 'Company presentations (Q4 CY2024, Q4FY26, Q1FY27). FY26 = sum of the four quarters Apr-2025 to Mar-2026. "Growth FY26 vs CY2024" compares 12 months ending Mar-2026 with 12 months ending Dec-2024 (15 months apart).' } },
    { p: `**Volume times price.** Revenue is reports issued (${F26.reports} m in FY26, ${Q1.reportsM} m in Q1FY27, +${Q1.reportsYoY}%) times the average price per report (₹${n0(F26.arp)} in FY26, ₹${n0(Q1.arpRs)} in Q1FY27, +${Q1.arpYoY}%, of which ~3 points came from AGL). A loose lab-grown report is cheaper than a natural one and a jewellery report cheaper still, so a mix shift towards lab-grown or jewellery lowers the average even when no fee changes. The last list-price change was a ~25% cut in lab-grown fees in Apr-May 2024, which is why the price per report fell in CY2024. ${C.guidanceFy27.pricing.replace(/\.$/, '')} (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: `Lab-grown (loose + jewellery) revenue: ₹${n0(SQ[0].lgd + SQ[0].lgdj)} cr → ₹${n0(SQ.at(-1).lgd + SQ.at(-1).lgdj)} cr a quarter`, unit: '₹ crore', x: SQ.map(r => r.q), series: [{ name: 'Lab-grown', values: SQ.map(r => Math.round((r.lgd + r.lgdj) * 10) / 10), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: `Natural (loose + jewellery) revenue: ₹${n0(SQ[0].nd + SQ[0].ndj)} cr → ₹${n0(SQ.at(-1).nd + SQ.at(-1).ndj)} cr a quarter`, unit: '₹ crore', x: SQ.map(r => r.q), series: [{ name: 'Natural', values: SQ.map(r => Math.round((r.nd + r.ndj) * 10) / 10), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: `**Costs.** The business is people and rented laboratories: employee cost was ₹${n0(Q1.employeeMn / 10)} cr in Q1FY27 (${n1(Q1.employeeMn / Q1.revenueMn * 100)}% of revenue), depreciation ₹${n0(Q1.daMn / 10)} cr (mostly leases and grading machines) and interest ₹${n0(Q1.financeCostMn / 10)} cr (on lease liabilities; there is no debt). Capex is small (₹82 cr over the 15 months to Mar-2026, against ₹624 cr of operating cash flow). ${Q1.marketing}` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'Fifty years from an Antwerp laboratory to the largest certifier of lab-grown diamonds, owned by Blackstone since 2023',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: [
      ['1975', 'Founded by Marcel Lorie in Antwerp, Belgium; first IGI School of Gemmology'],
      ['1975-2000', 'Hearts & Arrows report, LaserScribe inscription, first laboratory to issue jewellery reports; laboratories in the US, Thailand and India (the Indian company was incorporated in Mumbai in 1999)'],
      ['2001-2020', 'Laboratories and schools in Dubai, Israel, Hong Kong and China; ISO 17025 for Mumbai and Surat; graded the world\'s first gem-quality lab-grown diamonds'],
      ['2021-2022', 'In-factory laboratories at growers\' sites: the step that made IGI the leader in lab-grown certification; Türkiye and Egypt'],
      ['May-2023', 'Blackstone (BCP Asia II TopCo) buys IGI'],
      ['Dec-2024', `IPO at ₹${C.ipo.priceRs} (band ₹${C.ipo.band}): fresh issue ₹${n0(C.ipo.freshIssueCr)} cr, offer for sale ₹${n0(C.ipo.ofsCr)} cr, subscribed ${C.ipo.subscriptionX}x; listed 20-Dec-2024 at a ~${C.ipo.listingPremiumPct}% premium. ₹1,300 cr of the fresh issue bought IGI Belgium and IGI Netherlands from Blackstone`],
      ['2025-26', 'Year-end moved from December to March: one 15-month year (Jan-2025 to Mar-2026). Dividends of ₹2.50 twice'],
      ['Feb-2026', `Buys AGL HoldCo (American Gemological Laboratories, New York; coloured stones; founded 1977) for US$${C.acquisitions[1].considerationUsdM} m`],
      ['Jul-Aug-2026', 'Q1FY27: revenue +23%, profit +31%; first Investor Day (3-Aug-2026)'],
    ], source: 'Annual Report 2025-26 (history, Board\'s report); offer document via press (Business Standard, 20-Dec-2024); company presentations' } },
    { callout: `**Why it matters:** the listed company is the result of two moves by its owner: Blackstone bought IGI in 2023, then used ₹1,300 cr of IPO money to sell the Belgium and Netherlands businesses into it. Those were bought under common control, so no goodwill was booked for them; the ₹${n0(C.balanceMar26.goodwillMn / 10)} cr of goodwill at Mar-2026 is mostly AGL. The result is a company whose return on equity is very high (it holds mostly cash and leases) and whose growth since 2021 has been driven by the in-factory model for lab-grown diamonds.` },
  ],
};

module.exports = { business, history };
