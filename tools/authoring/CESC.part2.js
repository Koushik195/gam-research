// CESC report, part 2: the business, its history, and the industry and regulation it lives under.
const X = require('./CESC.ctx');
const { C, F, A26, yr, n0, n1, price, mcap, segEb } = X;
const B = C.business, fy = ['FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: 'Four businesses under one licence-holder: Kolkata, two coal plants, other people\'s distribution areas, and a new renewables arm',
  blocks: [
    { p: B.what },
    { exhibit: { type: 'table', title: 'What CESC owns, and how each part earns (FY26)', head: ['Business', 'What it is', 'How it earns', 'FY26 EBITDA (₹ cr)', 'Valued by the street on'], wide: [1, 2], rows: [
      ['Kolkata licence (CESC standalone)', 'Distribution to Kolkata and Howrah (11,990 MU, loss 6.11%) + Budge Budge 750 MW and Southern 135 MW', 'WBERC cost-plus: return on regulated equity, fuel and power cost passed through (with a lag), loss-norm gains kept', n0(A26.kolEb), 'Book / regulated equity (1.9-2.7x)'],
      ['Haldia Energy (100%)', '600 MW coal, West Bengal', 'Long-term PPA with CESC; regulated tariff', n0(A26.haldiaEb), 'Book (2.0-2.5x) or DCF'],
      ['Dhariwal Infrastructure (100%)', '600 MW coal, Maharashtra', 'Contracted: 225 MW medium-term + 271 MW long-term PPAs; tariffs above ₹5/unit (CARE)', n0(A26.dhariwalEb), 'Book (1.5x) or DCF'],
      ['Crescent Power', '40 MW, washery rejects', 'PPA', n0(A26.crescentEb), 'DCF'],
      ['Noida Power (72.73%)', 'Greater Noida licence, 3,888 MU, loss 6.95%', 'UPERC cost-plus; licence to Jun-2029', n0(A26.noidaEb), 'Regulated equity (2x)'],
      ['Chandigarh Power (100%)', 'Chandigarh licence from Feb-2025, 1,746 MU', 'JERC cost-plus', n0(A26.cpdlEb), 'Book (1.5-2x)'],
      ['Franchises', 'Kota, Bharatpur, Bikaner (Rajasthan), Malegaon (Maharashtra)', 'Buy at a contracted input rate, keep what is collected above it', `${n0(A26.rajEb)} / ${n0(A26.malegaonEb)}`, 'Book (1x) or DCF'],
      ['Purvah Green Power (96.14%)', '435 MWp in service (Q1FY27); 4.8 GWp contracted incl. ReNew\'s 1.4 GWp', '25-year PPAs (SECI, states, CESC, NPCL) at ₹2.2-4.9/unit', `~${n0(A26.reEb)} (est.)`, 'EV/EBITDA (8.5-13x)'],
    ], source: 'Q4FY26 presentation (subsidiary table: EBITDA incl. other and regulatory income); AR FY26; CARE (12-Aug-2026); broker notes. Rajasthan / Malegaon shown separately.' } },
    { p: `CESC reports a single accounting segment, so the split above is ours, built from the company's subsidiary tables. FY26 company EBITDA of ₹${n0(A26.coEb)} cr (including ₹${n0(A26.oi)} cr of other income and ₹${n0(A26.reg)} cr of regulatory income) came ${n0(A26.kolEb / A26.segSum * 100)}% from Kolkata, ${n0(A26.genEb / A26.segSum * 100)}% from the three thermal subsidiaries and ${n0(A26.distEb / A26.segSum * 100)}% from the other distribution areas. At ₹${n1(price)} the company is worth ₹${n0(mcap)} cr in the market; its net debt is ₹15,945 cr.` },
    { callout: '**Why it matters for the valuation:** five of the eight businesses earn a return set by a regulator on the money invested in them, so the market (and the street) values them on book. Renewables earn a contracted tariff on whatever they cost to build, so they are valued on cash earnings. We do the same, and keep the two apart.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'A Kolkata utility since 1899 that spent the last decade buying other people\'s distribution areas',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What'], wide: [1], rows: C.history, source: 'AR FY22 and FY26; company presentations; GAM Research' } },
    { p: 'Three phases. **Build (to 2015):** CESC added capacity outside its regulated base: Haldia, which sells to Kolkata, and Dhariwal, which has spent most of its life looking for buyers. **Distribute (2016-2025):** with no new plants needed, the group used its operating know-how on other people\'s networks: the Rajasthan franchises, Malegaon (still loss-making six years on: 36% losses), and Chandigarh, bought for ₹901 cr. **Renewables (2024 on):** Purvah went from nothing to 4.8 GWp contracted in about two years, financed with borrowing. The stock re-rated with the third phase: forward P/B went from ~0.9x in 2021-23 to ~1.6-1.9x in 2024-26.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & regulation', kicker: 'Industry', title: 'Regulation sets CESC\'s returns: allowed costs plus 15.5-16.5% on equity, collected late',
  blocks: [
    { p: 'Indian electricity distribution is a regulated, mostly state-owned business. A licensee files its costs with the state commission (WBERC for Kolkata, UPERC for Noida, JERC for Chandigarh), which sets a tariff to recover allowed costs plus a return on equity (CESC: ~15.5% on generation, ~16.5% on distribution per HDFC Securities). Three things decide what a private licensee actually earns: (1) **norms**: losses, fuel efficiency and availability below the regulator\'s norm are kept as profit; (2) **timing**: costs the regulator allows but has not yet billed become "regulatory assets", recovered years later with carrying cost; (3) **disallowances** in the true-up, the final audit of each year.' },
    { exhibit: { type: 'table', title: 'Kolkata: the regulatory facts that matter', head: ['Item', 'Fact'], wide: [1], rows: [
      ['Licence', 'Kolkata and Howrah, 567 sq km; valid to Sep-2038'],
      ['Tariff', '~₹7.3/unit average for years; FY24-26 order: no base increase; fuel and power purchase surcharge (FPPAS) ₹0.50 from Jun-2024, ₹0.62 from Nov-2024 (~₹700 cr in FY26)'],
      ['Loss norm vs actual', '9% / 8.5% / 8% (FY24-26) vs 6.89% / 6.50% / 6.11%: ~2 points of gain each year'],
      ['True-ups', 'Last order (Jun-2026) covered FY22; WBERC\'s FY21 order changed past practice and is under appeal'],
      ['Regulatory assets', '₹8,666 cr consolidated at Mar-26 (₹6,510 cr standalone); the Supreme Court has told regulators to liquidate them within three years'],
      ['Coal', 'Sarisatolli captive mine ~28% of need; the rest from Coal India under a 15.95 MTPA agreement'],
    ], source: 'AR FY26; ICICI Securities (7-May-2026); HDFC Securities (24-May-2026); CARE (12-Aug-2026)' } },
    { p: `Demand is not the issue: Kolkata's sales grew from ${n0(yr('FY23').kolMu)} MU (FY23) to ${n0(A26.kolMu)} MU (FY26), ~5% a year, and Noida's ~11% a year. The issue is that the regulator, not the market, decides how much of it turns into profit, and when. Rooftop solar and open access take the best industrial and commercial customers in every licence area; Kolkata is mostly residential and commercial, which limits that risk.` },
    { callout: '**The renewables market is different:** contracted, not regulated. Tariffs are set in auctions (SECI solar ~₹2.2-2.7/unit, hybrid and round-the-clock ₹3.7-4.9/unit), developers compete on cost of capital, and returns of 11-13% on equity are typical. CESC\'s edge there is a captive buyer (Kolkata and Noida need renewable power to meet their purchase obligations), not a lower cost.' },
  ],
};

module.exports = { business, history, industry, fy };
