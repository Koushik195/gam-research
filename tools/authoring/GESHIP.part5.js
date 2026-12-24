// GE Shipping report, part 5: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./GESHIP.ctx');
const { F, A, b, n0, n1, n2, pc1, price, rating, buyBelow, sellAbove, pbImplied, pbMult, bvSep28, ncSep28, HPB, EXCASH, medTp, SH, C, CAP, PATCH, SC } = X;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';
const rate10k = 10000 * 3500 * 4 * 86 / 1e7; // USD10,000/day on ~3,500 owned days a quarter, a year, at ~Rs86/USD -> Rs cr
const epsPer10k = rate10k * (1 - 0.04) / SH;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run company at the top of its cycle, priced above its own history; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's best-run private shipowner: ${C.fleetAug26.shippingTotal.no} ships and 23 offshore assets, net cash of ₹${n0(C.q1fy27.netCashCons)} cr (~${Math.round(C.q1fy27.netCashCons / (price * PATCH.SHARES_AR) * 100)}% of market value), a board that is independent in substance, and record earnings (Q1FY27 profit ₹${n0(C.q1fy27.lines.pat)} cr) from a war that stretched voyages. Against that: no pricing power, order books of 21-35% of the fleet in its main tanker and gas markets, and a management that itself expects the market to come off.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n2(pbImplied)}x our Sep-28E book against a median ${n2(HPB.med)}x since Apr-2021, and ${n1(price / F.eps[1])}x FY28E EPS, which is already ${Math.round((1 - F.eps[1] / F.eps[0]) * 100)}% below our FY27E peak. The house rule gives {{dcf.tp|inr}}. Nomura's ₹${n0(medTp)} needs ${n2(medTp / bvSep28)}x book. Valuing the cash at face gives ₹${n0(EXCASH.v)}: a HOLD, not a BUY. A shareholder is paid mainly through dividends and buybacks while waiting for the next downturn, when the company has historically bought ships and the stock has traded at 0.35-0.6x forward book.` },
    { exhibit: { type: 'table', title: 'What would make us more constructive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The buyback completed at the full ₹900 cr, and a second one', 'Medium', 'Exchange disclosures; board meetings after the buyback closes (by 11-Dec-2026 at the latest)'],
      ['Ton-miles stay stretched into FY28 (sanctions, Hormuz, Red Sea)', 'Low to medium', 'Suezmax, MR and VLGC rates; Q2 cover and TCYs in the Q2FY27 results (due by mid-November 2026)'],
      ['Old-ship scrapping absorbs the order book', 'Low', 'Scrapping and delivery data in the quarterly presentations'],
      ['A fall in ship prices with the company buying', 'Medium (in time)', 'Fleet additions at prices below today\'s NAV marks'],
      ['A cheaper price', '–', `Below ~₹${n0(buyBelow)} the stock is a BUY on our target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Rates fall faster than we assume as the conflict ends', 'Medium', `Each USD10,000/day of fleet earnings over a year is ~₹${n0(rate10k)} cr of revenue, ~₹${n0(epsPer10k)} of EPS (at ~₹86/USD, 4% tax)`],
      ['Order books deliver into a weak market (FY28-29)', 'Medium to high', 'Our bear case: revenue −10 pts and margin −6 pts a year vs base, 0.55x book: {{scen.bear.tp|inr}}'],
      ['Ship values fall', 'Medium', `NAV falls; at −20% fleet values Nomura's form gives ₹${n0(X.NAVX.down20)}`],
      ['Rupee strengthens', 'Low to medium', 'Revenue and cash are in dollars; a stronger rupee lowers both in rupee terms'],
      ['Cash spent on expensive ships', 'Low', 'Management says it will not expand at today\'s prices; a large purchase would test that'],
      ['Upside risk: the market keeps valuing the cash at face', 'Medium', `The ex-cash form gives ₹${n0(EXCASH.v)} (${pc1(EXCASH.up)}); our bull case ${'{{scen.bull.tp|inr}}'}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**The cash is the swing factor:** of our ₹${n0(bvSep28)} Sep-28E book, ₹${n0(ncSep28)} is net cash. If the company returns it, the ex-cash form (₹${n0(EXCASH.v)}) becomes the better guide and we would move to HOLD; each 0.05x on total book is ~₹${n0(0.05 * bvSep28)} a share.`,
      `**What would change our mind:** a fall in the price towards ~₹${n0(buyBelow)}-1,300, or evidence that rates hold up into FY28 (our bull case ${'{{scen.bull.tp|inr}}'} still needs the multiple to rise).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net cash, Jun-2026', v: `₹${n0(C.q1fy27.netCashCons)} cr`, d: `~₹${n0(X.NAVX.cashPerJun)} a share` },
      { k: 'Q1FY27 EPS', v: `₹${n1(C.q1fy27.epsCons)}`, d: `FY26 ₹${n1(A.eps[b])} for the full year` },
      { k: 'Crude-tanker order book', v: `${C.tcy.orderbookPctFleet.crude}%`, d: `of the fleet; VLGC ${C.tcy.orderbookPctFleet.vlgc}%` },
      { k: 'Our multiple', v: `${pbMult}x`, d: `own median ${n2(HPB.med)}x; price implies ${n2(pbImplied)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['TCY (time-charter equivalent yield)', 'A ship\'s voyage revenue less fuel, port and canal costs, per day: what it earns, comparable across spot and time-charter work.'],
      ['Spot vs time charter', 'Spot: hired for one voyage at the day\'s rate. Time charter: hired for months or years at a fixed daily rate.'],
      ['Ton-miles', 'Cargo carried × distance; longer voyages need more ships for the same cargo, which lifts rates.'],
      ['Order book', 'Ships ordered from yards but not yet delivered, usually shown as a share of the existing fleet.'],
      ['Suezmax, Aframax, LR2, LR1, MR', 'Tanker sizes: Suezmax ~1 mn barrels of crude, Aframax ~0.7 mn; LR2, LR1 and MR are large, medium and smaller product tankers.'],
      ['VLGC', 'Very large gas carrier: carries LPG (about 84,000 cubic metres).'],
      ['Capesize, Kamsarmax, Supramax', 'Dry-bulk sizes, from the largest (iron ore, coal) to the smaller geared ships.'],
      ['Jack-up rig; OSV, AHTSV, PSV, MPSV, ROV vessel', 'Offshore drilling rig that stands on the seabed; support vessels that supply, tow, anchor and service offshore platforms.'],
      ['NAV (net asset value)', 'Fleet at second-hand market value plus net cash, per share; the company publishes a range every quarter.'],
      ['Tonnage tax', 'Indian shipping companies pay tax on the tonnage of their ships, not on profit; hence the ~3-5% tax rate.'],
      ['Ship-sale gains', 'Profit on selling a ship above its book value; Screener shows them as exceptional items.'],
      ['Sep-28E book', 'Half of Mar-28E plus half of Mar-29E book value per share: the book the market will look at in September 2027.'],
      ['Sector factor', 'How far the peer set trades above or below its own five-year median multiple; applied to GE Shipping\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+62%: Russia-Ukraine war; sanctions re-routed crude and product trade and tanker earnings jumped.',
  'sales@FY27E': '+34%: Q1FY27 revenue ₹2,005 cr on record tanker rates (Hormuz disruption); we assume rates ease through H2.',
  'ebitda@FY23': '+103%: Russia-Ukraine war (see revenue).',
  'ebitda@FY27E': '+47%: Q1FY27 EBITDA ₹1,338 cr; margin 64% assumed for the year.',
  'ebitdaMargin@FY23': 'See EBITDA.',
  'otherIncome@FY25': 'Includes ₹490 cr of gains on selling ships.',
  'otherIncome@FY26': 'Includes ₹441 cr of gains on selling ships and currency gains (₹433 cr) as the rupee fell.',
  'otherIncome@FY27E': `Interest at ${X.AS.treasuryYield[0]}% on opening net cash plus ₹300 cr of assumed ship-sale gains (₹125 cr in Q1FY27).`,
  'interest@FY26': 'Down 42%: borrowings repaid (₹2,163 cr to ₹1,087 cr).',
  'pat@FY18': `Loss; tax of ₹${n0(A.pbt[3] - A.pat[3])} cr on profit before tax of ₹${n0(A.pbt[3])} cr (Screener).`,
  'pat@FY23': 'See revenue.',
  'pat@FY27E': '+43%: the peak year in our forecasts.',
  'eps@FY26': `₹${n2(A.eps[b])} on the ${n2(PATCH.SHARES)} cr shares left after the buyback to 30-Sep-2026 (our model's share count); reported ₹206.11.`,
  'capex@FY26': '₹2,372 cr: second-hand ships bought to replace older ones sold.',
  'sales@Q1FY27': '+67% YoY: record crude and product tanker earnings (crude TCY USD93,026/day vs USD33,865).',
  'pat@Q4FY26': 'Includes ₹281 cr of ship-sale gains and ₹237 cr of currency gains.',
  'pat@Q1FY27': 'Includes ₹125 cr of ship-sale gains; normalised ₹1,304 cr (company).',
};

module.exports = { risks, glossary, statementNotes };
