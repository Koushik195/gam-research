// PVR INOX report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PVRINOX.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, n0, n1, n2, pc1, price, shares, evMULT, evALT, evAt, HEV, kEv, rating, buyBelow, sellAbove, medTp, medMult, preSep28, Q1, FY26, f26, f25, evPreSepNow, evNow, mv, sectorEv, sens, rawTp, rawUp, bankNetCashSep28, C, sellMult, buyMult } = X;
const exact = HEV.med * kEv, exactTp = evAt(exact), up = v => (v / price - 1) * 100, turns = ratingFor(up(exactTp)) !== rating;
const occPt = f26.revenue / f26.occupancyPct * 0.71; // Rs crore of EBITDA per point of occupancy at FY26 prices

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a marginal ${rating}. A well-run chain in a good film year, at ${n1(evPreSepNow)}x EBITDA after rent when the rule gives ${evMULT.base}x`,
  blocks: [
    { callout: `**What you are buying:** India's largest cinema chain (${n0(C.business.screensJun26)} screens, about 31% of the box office), coming off a record year (EBITDA after rent ₹${n0(f26.preEbitda)} cr against ₹${n0(f25.preEbitda)} cr) and a strong first quarter (₹${n0(Q1.ebitdaPre)} cr against ₹${n0(Q1.ebitdaPreQ1FY26)} cr). Bank debt is nearly gone, new screens are mostly paid for by developers, and the company has just returned ₹300 cr through a buyback at ₹1,450. What it cannot do is decide how many people come: admissions were 151 mn, 137 mn and 150 mn in the last three years.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(evNow.pre)}x FY28E and ${n1(evPreSepNow)}x Sep-28E EBITDA after rent, against a ${n1(HEV.med)}x forward median since April 2024. The consumer and media stocks we measure it against trade ${n0(Math.abs(sectorEv))}% below their own medians over the same period, which takes the multiple to ${evMULT.base}x and the value to ₹${n0(rawTp)}. The street pays ${n1(medMult)}x (median target ₹${n0(medTp)}). On earnings the stock is on ${n0(price / F.eps[1])}x FY28E EPS; our DCF gives ₹${n0(mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A second and third strong slate: occupancy of 27% or more through FY27', 'Medium', `Each point of occupancy is about ₹${n0(occPt)} cr of EBITDA at FY26 prices; Q1FY27 was ${Q1.occupancyPct}% against ${Q1.occupancyQ1FY26Pct}%`],
      ['Advertising turns', 'Medium', `₹${n0(f26.ads)} cr in FY26; ${String(Q1.splitGrowthPct.ads).replace('-', '−')}% in Q1FY27. Nearly all of any increase is profit`],
      ['Consumer and media multiples recover', 'Medium', `The sector move is ${pc1(sectorEv)}; at the media set's ${pc1(sens.media)} the multiple would be ${evALT.media}x and the value ₹${n0(evAt(evALT.media))}`],
      ['More cash returned', 'Medium', `Net cash before leases reaches ₹${n0(bankNetCashSep28)} cr by Sep-28E on our numbers (₹${n0(bankNetCashSep28 / shares)} a share); management calls capital return "under evaluation"`],
      ['A lower price', 'n/a', `Below ~₹${n0(buyBelow)} the same target is a BUY; at ₹${n0(sellAbove)} or below it is a HOLD`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A weak slate, as in FY25', 'Medium', `Admissions fell 9.5% and EBITDA after rent fell from ₹712 cr to ₹393 cr. Our bear case ({{scen.bear.tp|inr}}) has part of such a year in it`],
      ['Shorter streaming windows or more direct-to-streaming releases', 'Medium', 'The company says the window is back to eight weeks; it does not control it'],
      ['Fixed-cost inflation', 'Medium-High', `Rent +${Q1.rentGrowthPct}% and staff +${Q1.personnelGrowthPct}% in Q1FY27; fixed costs of ₹${n0(FY26.fixedCosts.exDistribution)} cr rise whatever the revenue`],
      ['Ticket-price caps by state governments', 'Low-Medium', 'Several states cap or have tried to cap ticket prices (moat table); a cap in a large state would cut the average ticket price directly'],
      ['The anonymous allegations', 'Low-Medium', 'Alleged and denied; a fuller inquiry, a regulator\'s question or a finding would hurt the stock as the first report did (−5.7% on 7-Sep-2026)'],
      ['Goodwill impairment', 'Low', `₹${n0(FY26.balance.goodwill)} cr against net worth of ₹${n0(FY26.balance.netWorth)} cr; non-cash, but it would follow a prolonged slump`],
      ['Our rule is wrong about the sector move', 'Medium', `If cinema does not deserve the ${n0(Math.abs(sectorEv))}% de-rating of retail, QSR, hotel and media stocks, the multiple is ${evALT.noMove}x and the value ₹${n0(evAt(evALT.noMove))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} Before rounding to ₹5 the value is ₹${n2(rawTp)} (${pc1(rawUp)}).`,
      turns ? `**The rating turns on rounding.** The rule rounds the multiple to the nearest half-turn: ${n2(exact)}x becomes ${evMULT.base}x. At ${n2(exact)}x the value is ₹${n0(exactTp)} (${pc1(up(exactTp))}), a ${ratingFor(up(exactTp))}. The SELL line is ${n2(sellMult)}x; a BUY needs ${n1(buyMult)}x. Read this as a stock at the border of HOLD and SELL, not as a strong negative view.` : `The rating does not turn on rounding: the SELL line is ${n2(sellMult)}x and a BUY needs ${n1(buyMult)}x.`,
      `**We would move to HOLD below ~₹${n0(sellAbove)} and to BUY below ~₹${n0(buyBelow)}** on today's numbers.`,
      `**Where we differ from the street** is the multiple, not the earnings: brokers use 8.5-10x and we derive ${evMULT.base}x. Motilal Oswal's 8.5x on our numbers gives ₹${n0(evAt(8.5))}; the median ${n1(medMult)}x gives ₹${n0(evAt(medMult))}.`,
      `**Biggest swing factors:** the multiple (each 1x of Sep-28E EBITDA after rent is ₹${n0(preSep28 / shares)} a share) and occupancy (each point is ~₹${n0(occPt)} cr of EBITDA, ~₹${n0(occPt * evMULT.base / shares)} a share at ${evMULT.base}x).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Admissions', v: `${n1(f26.admitsMn)} mn`, d: `FY26; ${n1(f25.admitsMn)} mn in FY25; occupancy ${f26.occupancyPct}%` },
      { k: 'EBITDA after rent', v: `₹${n0(f26.preEbitda)} cr`, d: `FY26, ${f26.preMarginPct}% of revenue; ₹${n0(f25.preEbitda)} cr in FY25` },
      { k: 'Net cash before leases', v: `₹${n0(Q1.netCash)} cr`, d: 'Jun-2026, before the ₹300 cr buyback; net debt ₹1,430 cr at Mar-2023' },
      { k: 'EV ÷ Sep-28E EBITDA after rent', v: `${n1(evPreSepNow)}x`, d: `our multiple ${evMULT.base}x; street median ${n1(medMult)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Admissions (admits)', 'Tickets sold: the number of visits.'],
      ['Occupancy', 'Seats sold as a share of seats available across all shows.'],
      ['ATP', 'Average ticket price, gross of taxes.'],
      ['SPH', 'Spend per head on food and beverages, gross of taxes.'],
      ['Film hire', 'The distributor\'s share of net ticket sales, about 45% for this company.'],
      ['Gross box office (GBOC)', 'Total ticket sales of all cinemas, including taxes.'],
      ['Ind AS 116', 'The accounting rule for leases: cinema rent is booked as depreciation of a right-of-use asset plus interest on a lease liability, not as an operating cost.'],
      ['EBITDA after rent (before Ind AS 116)', 'EBITDA with rent deducted as an expense and without other income: the measure the company and brokers use, and the one our target is set on.'],
      ['Reported EBITDA', 'EBITDA as reported under Ind AS 116: before most rent.'],
      ['Net debt before leases', 'Borrowings less cash and deposits, without lease liabilities.'],
      ['FOCO', 'Franchise-owned, company-operated: the developer pays for the cinema and PVR INOX runs it.'],
      ['Asset-light', 'A cinema where the developer pays 40-80% of the capex.'],
      ['Smart screens', 'The company\'s name for lower-cost screens planned for smaller towns.'],
      ['Buyback (tender offer)', 'The company buys its own shares from shareholders at a fixed price and cancels them.'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple on the valuation date.'],
      ['Half-turn', 'Our multiples are rounded to the nearest 0.5x.'],
      ['DCF', 'Discounted cash flow valuation; here with net new leases in capex and rent in the cash flow.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'Nine months of PVR alone plus one quarter of the merged company (INOX merged from 1-Jan-2023).',
  'sales@FY24': 'First full merged year; 151 mn admissions.',
  'sales@FY25': '−6.7%: admissions −9.5% on a weak slate. Restated to exclude 4700BC.',
  'ebitdaMargin@FY25': 'Before rent. After rent the margin was 6.9% (11.7% in FY24).',
  'sales@FY26': '+16.6%: admissions +9.6%, ticket price +8%, food spend +10%.',
  'ebitdaMargin@FY26': 'Before rent. After rent: 13.1% (₹872 cr).',
  'otherIncome@FY26': 'Screener nets in the ₹195 cr gain on the sale of 4700BC and the ₹48 cr Labour Code charge. Company other income: ₹183.5 cr.',
  'pat@FY26': '₹334 cr to owners incl. the 4700BC gain; ₹176 cr from continuing operations.',
  'eps@FY26': 'On the post-buyback share count (9.613 cr); reported ₹34.02.',
  'cfo@FY26': 'Before ₹1,187 cr of lease payments (financing cash flow).',
  'capex@FY27E': 'Cash capex ₹350 cr plus ₹480 cr of net new leases.',
  'otherIncome@FY27E': 'Below FY26\'s ₹183.5 cr: no gains, and less cash after the buyback.',
  'sales@Q1FY27': '+11.9%: admissions +7.6%, ticket price +7.5%.',
  'opm@Q1FY27': 'Before rent. After rent: 12.9% (7.1% a year earlier).',
  'pat@Q1FY27': '₹56.5 cr against a loss of ₹54.5 cr.',
};

module.exports = { risks, glossary, statementNotes };
