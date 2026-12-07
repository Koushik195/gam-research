// LT Foods report, part 6: glossary and statement notes.
const X = require('./LTFOODS.ctx2');
const { n0, n1, F, AS, SEGF, epsRep, epsCagrFwd, pc1, SET_PE, C, INT } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Basmati', 'Long-grain aromatic rice grown only in the Indo-Gangetic plain of India and Pakistan, protected as a geographical indication (GI); 1121, 1509 and 1718 are common varieties'],
      ['Specialty rice', 'Non-basmati premium rice: jasmine (Thailand), sona masoori, ponni, matta, idli rice'],
      ['Paddy, milling, ageing', 'Paddy is rice with its husk. Mills remove the husk and polish the grain; basmati is then stored ("aged") for 12-24 months, which makes it cook longer and fluffier and sell at a premium'],
      ['Branded vs loose', 'In India most basmati is sold loose from sacks; branded players grow by converting loose buyers to packs'],
      ['Business verticals', 'LT Foods\' three reported lines: basmati & other specialty rice; organic foods & ingredients; ready-to-heat (RTH) & ready-to-cook (RTC). The annual report itself has one reportable segment (rice) plus geography'],
      ['Company EBITDA vs EBITDA', 'LT Foods\' "EBITDA" includes other income (FY26 ₹1,236 cr); ours, like Screener\'s, is before other income (₹1,159 cr)'],
      ['CIF and C&I', 'Shipping terms. Under CIF the seller pays cost, insurance and freight; under C&I the buyer pays freight. LT changed shipments to its US subsidiary to C&I in FY27, moving freight from other expenses into cost of goods'],
      ['Supplier funding / bill discounting', 'A bank pays LT\'s supplier early (or buys LT\'s receivables) for a fee: working capital falls, interest rises (₹18.6 cr in FY26)'],
      ['Countervailing duty (CVD)', 'A US import duty meant to offset foreign subsidies; imposed on Ecopure\'s organic soyabean meal (340%, cut to 75% on review)'],
      ['IEEPA, Section 122, Section 301', 'US tariff powers: the 2025 reciprocal tariffs used IEEPA (struck down by the Supreme Court in Feb-2026); Section 122 allowed a 150-day 10% surcharge (24-Feb to 24-Jul-2026); Section 301 duties of 10% on India followed'],
      ['CPG', 'Consumer packaged goods: here, selling organic products to retailers under own or retailer brands rather than as bulk ingredients to wholesalers'],
      ['MAT, household penetration', 'Moving annual total (the last 12 months); number of households buying the brand in that period (Daawat 64.4 lakh)'],
      ['SALIC', 'Saudi Agricultural and Livestock Investment Company, a Saudi state investor; 9.22% shareholder with a board nominee'],
      ['Net debt (company vs ours)', `Company: borrowings − cash (₹${n0(C.netDebt.rows[1].companyNetDebt)} cr at Mar-26). Ours (model): borrowings incl. leases − cash, bank balances and investments (₹${n0(-X.netCash26)} cr)`],
      ['Emphasis of matter', 'A paragraph in which the auditor draws attention to an item without qualifying the opinion; here, the ₹134 cr insurance claim asset'],
      ['Forward P/E', 'Share price ÷ the next full year\'s EPS; the house median uses every 5th weekly close since April 2021'],
      ['Sector factor', `How far the FMCG set's P/E multiples at the as-of date sit from their own five-year medians (${pc1(SET_PE)}); applied to the stock's own median`],
      ['Trough rule', 'Forward years whose EPS was a loss or below half the best of the previous three years are left out of the median; LT Foods has none'],
      ['Post-break window', 'A median measured only after a structural change in how the market values the stock (here, after the 2024 re-rating); shown as a sensitivity under the house rule'],
      ['Sep-28E EPS', 'Half of FY28E and half of FY29E EPS: the forward earnings at the end of our 12-month horizon'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+28%: basmati prices and volume up; Golden Star (51%) still equity-accounted.',
  'eps@FY23': 'Shares 31.97 cr → 34.73 cr: SALIC preferential issue (Nov-2022) at ₹142.23.',
  'pat@FY23': 'Attributable profit ₹403 cr (₹423 cr before ₹20 cr of minorities).',
  'ebitdaMargin@FY24': '12.1%, the highest of the last decade.',
  'pat@FY24': '+47%; minorities fall to ₹4 cr after the Daawat Foods buy-back.',
  'otherIncome@FY25': 'Includes ₹62.9 cr of inventory-management fees from Golden Star (then a JV) and ₹28.6 cr equity-accounted share.',
  'pat@FY25': '+2%: margin 11.3%; ₹6.5 cr of minorities until the Nature Bio Foods buyout (Dec-2024).',
  'sales@FY26': '+26%: basmati +29% (volume +12%), Golden Star consolidated from 22-May-2025 (₹495 cr), US tariffs passed into price; normalised +19%.',
  'ebitdaMargin@FY26': '10.6%: tariff pass-through at no margin, organic remodelling (5.8% margin), brand spend.',
  'otherIncome@FY26': '₹77.5 cr + ₹5.9 cr equity-accounted share: incl. ₹21.1 cr deposit interest (court deposit), ₹14.6 cr Golden Star fees, ₹9.3 cr remeasurement gain.',
  'dep@FY26': '+32%: right-of-use depreciation ₹103.5 cr (₹68.0 cr) as Golden Star\'s and new warehouse leases came in.',
  'capex@FY26': 'Plus ₹120 cr (net) for the remaining 49% of Golden Star.',
  'cfo@FY25': 'Inventory build of ₹862 cr.',
  'sales@Q2FY26': '+31%: Golden Star consolidated; tariffs passed through from late August.',
  'ebitda@Q4FY26': 'One-off US inventory and tariff costs, brand spend and organic remodelling.',
  'otherIncome@Q4FY26': 'Includes a one-off investment revaluation gain (CFO, Q1FY27 call).',
  'pat@Q4FY26': '−15% YoY.',
  'sales@Q1FY27': '+28% (+19% normalised): basmati +34% on 11% volume; organic −13%.',
  'interest@Q1FY27': 'Supplier-funding arrangements: ₹40 cr vs ₹28 cr.',
  'pat@Q1FY27': '+9%: EBITDA +34% absorbed by depreciation and interest.',
  'sales@FY27E': `GAM: basmati +${AS.segments[0].growth[0]}%, organic ${AS.segments[1].growth[0]}%, RTH +${AS.segments[2].growth[0]}%.`,
  'ebitdaMargin@FY27E': `Segment margins (company basis) ${AS.segments.map(s => `${s.marginPct[0]}%`).join(' / ')}, less ₹${AS.unallocated[0]} cr of other income inside them.`,
  'otherIncome@FY27E': `₹${AS.otherIncome[0]} cr built from parts: deposit interest ₹${AS.otherIncomeBuild.depositInterest[0]} cr, other interest ₹${AS.otherIncomeBuild.otherInterest[0]} cr, rent and misc ₹${AS.otherIncomeBuild.rentalFleetMisc[0]} cr, FX ₹${AS.otherIncomeBuild.fxGains[0]} cr, fund gains ₹${AS.otherIncomeBuild.fundGains[0]} cr, equity-accounted ₹${AS.otherIncomeBuild.jvAssociates[0]} cr.`,
  'eps@FY27E': `₹${n1(F.eps[0])} (+${n1((F.eps[0] / epsRep[2026] - 1) * 100)}%); finance cost ₹${n0(AS.interest[0])} cr on the debt path.`,
  'eps@FY28E': `₹${n1(F.eps[1])}: the 2026 crop in the cost base; organic margin ${AS.segments[1].marginPct[1]}%.`,
  'eps@FY29E': `₹${n1(F.eps[2])}; ~${n1(epsCagrFwd)}% a year FY26-29E; finance cost falls to ₹${n0(AS.interest[2])} cr as debt is repaid.`,
};

module.exports = { glossary, statementNotes };
