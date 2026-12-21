// Phoenix Mills report, part 2: business, history, industry, tailwinds.
const X = require('./PHOENIXLTD.ctx2');
const { C, D, F, n0, n1, A26, A25, Q1, Q1p, SA } = X;
const PF = C.portfolio, malls = C.malls.rows, rs = s => s.replace(/\bRs ?(?=\d)/g, '₹');
const share = (a, b) => Math.round(a / b * 100);

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: 'A landlord to retailers: twelve large malls earn three-quarters of the profit; offices, two hotels and a shrinking flats business make up the rest',
  blocks: [
    { p: `The Phoenix Mills builds and owns shopping malls and keeps them. It has ${PF.retail.malls} malls in ${PF.retail.cities} cities with ${PF.retail.glaMsf} million sq ft of lettable area: Mumbai (Lower Parel and Kurla), Bengaluru (two), Pune (two), Chennai, Lucknow (two), Indore, Ahmedabad and Bareilly. On the same land it has built ${PF.offices.glaMsf} million sq ft of offices and owns two hotels with ${PF.hotels.keys} rooms, chiefly The St. Regis in Mumbai. It also sells flats in Bengaluru, a business that is nearly sold out until the next launches.` },
    { p: `A retailer pays Phoenix a fixed minimum rent, or a share of its sales if that is higher, plus charges for upkeep of the common areas. In Q1FY27 rent was ${C.q1fy27.rentToConsumption}% of retailer sales. So Phoenix's income rises with what shoppers spend, and falls less than sales in a bad year because of the minimum. The company calls retailer sales "consumption": ₹${n0(A26.consumption)} cr in FY26.` },
    { exhibit: { type: 'table', title: 'The four businesses (₹ crore)', head: ['Business', 'FY26 revenue', 'FY26 EBITDA', 'Margin', 'Share of EBITDA', 'What it is'], wide: [5], rows: [
      ['Malls and other annuity income', n0(A26.retailRev), n0(A26.retailEbitda), `${share(A26.retailEbitda, A26.retailRev)}%`, `${share(A26.retailEbitda, A26.consEbitda)}%`, `Rent ₹${n0(A26.retailRental)} cr, common-area and other income, after all corporate costs. Mall-level EBITDA before corporate costs was ₹${n0(A26.retailAssetEbitda)} cr`],
      ['Offices', n0(A26.officeRev), n0(A26.officeEbitda), `${share(A26.officeEbitda, A26.officeRev)}%`, `${share(A26.officeEbitda, A26.consEbitda)}%`, `Four older buildings in FY26; seven buildings (${PF.offices.glaMsf} million sq ft) from Q1FY27, ${PF.offices.leasedPct}% leased, ${PF.offices.rentPayingPct}% paying rent`],
      ['Hotels', n0(A26.hotelRev), n0(A26.hotelEbitda), `${share(A26.hotelEbitda, A26.hotelRev)}%`, `${share(A26.hotelEbitda, A26.consEbitda)}%`, 'The St. Regis, Mumbai (73% owned; FY26 income ₹540 cr) and Courtyard by Marriott, Agra'],
      ['Flats and others', n0(A26.resiRev), n0(A26.resiEbitda), `${share(A26.resiEbitda, A26.resiRev)}%`, `${share(A26.resiEbitda, A26.consEbitda)}%`, 'One Bangalore West and Kessaku, Bengaluru: 2.67 of 2.83 million sq ft sold'],
      { hl: true, cells: ['**Consolidated**', `**${n0(A26.consRev)}**`, `**${n0(A26.consEbitda)}**`, `**${share(A26.consEbitda, A26.consRev)}%**`, '**100%**', ''] },
    ], source: 'Q4FY26 presentation (28-Apr-2026); malls line = annuity businesses less offices and hotels, our arithmetic' } },
    { exhibit: { type: 'table', title: 'The malls', head: ['Mall', 'Phoenix\'s stake', 'Partner', 'FY25 rent', 'FY26 rent', 'FY26 EBITDA', 'Leased'], rows: [...malls.map(r => [r.name, `${r.own}%`, rs(r.partner), n0(r.rentFY25), n0(r.rentFY26), n0(r.ebitdaFY26), `${r.leasedPct}%`]),
      { hl: true, cells: ['**All malls**', '', '', `**${n0(A25.retailRental)}**`, `**${n0(A26.retailRental)}**`, `**${n0(A26.retailAssetEbitda)}**`, ''] }], source: 'Q4FY26 and Q1FY27 presentations (₹ crore; stakes at 30-Jun-2026; leased area at Jun-2026). Mall EBITDA is before fees to Phoenix\'s own management company' } },
    { callout: '**What to notice:** Phoenix owns 100% of only five of the twelve malls. The four malls with CPP will become wholly owned as the buyout is paid; GIC keeps a third of Pune (Avenue of Stars) and Kurla, and a local partner half of Ahmedabad. Consolidated EBITDA counts all of every mall, which is why any valuation on EBITDA has to pay the partners first.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a 1905 textile mill to a national mall platform, built with institutional partners\' money',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: C.history.map(r => r.map(rs)), source: 'Company presentations and annual report FY26; Screener.in. We did not re-read the documents for events before FY22, and say so in the rows' } },
    { p: 'The pattern is consistent. Phoenix buys a large plot in a city with few good malls, builds a mall, then adds offices and sometimes a hotel on the same land. For most malls outside Lower Parel it brought in a pension or sovereign fund as co-owner, which cut the equity it needed. Now that the malls are mature and throw off cash, it is buying one partner out.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Mall economics: rent follows retailer sales, good malls stay full, and a new one takes years and thousands of crores to build',
  blocks: [
    { bullets: D.industry.points.map(rs) },
    { pair: [
      { type: 'column', title: 'Rent per rupee of retailer sales has slipped from about 15% to 13%', unit: 'Retail rental income ÷ consumption (%)', x: ['FY20', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Rent to sales', values: [...['FY20', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => { const a = SA.find(q => q.fy === y); return Math.round(a.retailRental / a.consumption * 1000) / 10; }), Math.round(Q1.retailRental / Q1.consumption * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'Company presentations; our arithmetic' },
      { type: 'column', title: 'Mall-level EBITDA is about the same as rent', unit: 'Retail asset EBITDA before corporate costs (₹ crore)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Mall EBITDA', values: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => SA.find(q => q.fy === y).retailAssetEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: 'We did not use an outside industry report, so this chapter rests on Phoenix\'s own numbers. Two points follow from them. First, the rent-to-sales ratio is the thing to watch: when sales grow in low-rent categories (jewellery and electronics were 28% of Q1FY27 sales but about 7.5% of rent), sales run ahead of rent. Second, a mall\'s running costs are mostly recovered from tenants, so rent drops almost wholly to EBITDA; the listed peers in our tables are home builders and hotel owners because no other mall owner is in our price file (Nexus Select Trust is a REIT).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Growth drivers', kicker: 'Growth', title: 'Three engines: renewals at higher rents, new malls from FY28, and offices that are built but not yet paying',
  blocks: [
    { exhibit: { type: 'table', title: 'Where growth comes from', head: ['Engine', 'Evidence', 'Our reading'], wide: [1, 2], rows: [
      ['Rent increases in existing malls', `Q1FY27: consumption ₹${n0(Q1.consumption)} cr (+${Math.round((Q1.consumption / Q1p.consumption - 1) * 100)}%), rent ₹${n0(Q1.retailRental)} cr (+${Math.round((Q1.retailRental / Q1p.retailRental - 1) * 100)}%). Management guides mid-teens rental growth in FY27 and FY28. 1.43 and 2.74 million sq ft of leases renew in FY27 and FY28; past renewals lifted rent 20-30%`, 'We take +14% in FY27E, +10% and +9% after: renewals are real, but a 32% sales quarter driven by gold and phones will not repeat'],
      ['New mall space', 'Bengaluru phase 2 (0.17 msf, early 2027), Palladium expansion (0.45 msf), Kolkata and Surat (1.0 msf each, second half of FY28); 14 msf by 2027 and 18 msf by 2030 targeted', `₹${n0(X.rental[1].total - X.rental[1].existing)} cr of rent in FY28E and ₹${n0(X.rental[2].total - X.rental[2].existing)} cr in FY29E in our numbers; a mall needs about a year to fill`],
      ['Offices', `${PF.offices.glaMsf} msf built, ${PF.offices.leasedPct}% leased, ${PF.offices.rentPayingPct}% paying rent at Jun-2026, at about ₹${PF.offices.grossRentPsfPm} a sq ft a month; rent-paying space guided to reach the leased level by March 2027`, `Office EBITDA from ₹${n0(A26.officeEbitda)} cr to ₹${n0(F.seg.office.adjEbitda[2])} cr by FY29E`],
      ['Hotels', `The St. Regis: ${C.q1fy27.stRegis.occ}% occupancy at ₹${n0(C.q1fy27.stRegis.arr)} a night in Q1FY27; a Grand Hyatt (about 400 rooms) at Whitefield in 2027; 2,188 rooms targeted by 2030`, 'Small today (a tenth of EBITDA); new hotels earn little in their first two years'],
      ['Buying out partners', 'CPP\'s 49% of four malls for ₹5,449 cr over FY26-FY29', 'Adds to profit per share as the partner\'s share falls, but adds nothing to EBITDA and uses ₹4,193 cr more cash'],
    ], source: 'Q1FY27 presentation and call (28/29-Jul-2026); Q4FY26 call; GAM estimates' } },
    { callout: `**Our view:** these engines are visible and mostly contracted, which is why we rate predictability GREEN. They add up to EBITDA of about ₹${n0(F.ebitda[2])} cr in FY29E, ${Math.round((F.ebitda[2] / A26.consEbitda - 1) * 100)}% above FY26. The question for an investor is not whether Phoenix grows but how much of that growth today's price already contains.` },
  ],
};

module.exports = { business, history, industry, tailwind };
