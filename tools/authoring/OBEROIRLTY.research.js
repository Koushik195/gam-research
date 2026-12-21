// Oberoi Realty report, part B: merges OBEROIRLTY.part2-6.js (built on OBEROIRLTY.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Consolidated.
const X = require('./OBEROIRLTY.ctx');
const P2 = require('./OBEROIRLTY.part2'), P3 = require('./OBEROIRLTY.part3'), P4 = require('./OBEROIRLTY.part4'), P5 = require('./OBEROIRLTY.part5'), P6 = require('./OBEROIRLTY.part6');
const { C, D, A, F, V, n0, n1, n2, pc1, price, b, rating, buyBelow, sellAbove, ruleText, HPB, MULT, PB5, OWNPB, pbNowFwd, pbTrail, bvSep28, NAV, NAV_NOPIPE, medTp, pbForBuy, pbForSell, up, unsoldVal, rentEbitdaNow, impliedPrem, BASE, ST } = X;
const q1 = C.q1fy27, f26 = C.fy26, NC = C.ncr;
const find = k => P6.ROWS.find(s => s.k.includes(k)), sOwn = find('Own median alone'), sPre = find('Before the re-rating'), sL12 = find('Last twelve months'), sQip = find('Godrej Properties and Brigade'), sLow = find('20% below'), sHigh = find('10% above'), sNavP = find('30% premium');
const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const netDebt = q1.balance.borrowings - q1.balance.cashBank - q1.balance.mutualFunds, sold = f26.rpo + NC.bookingsCr;

const cover = {
  headline: 'A fine Mumbai developer priced as if the sector had not fallen: a SELL by our rule, on valuation alone',
  lead: `Oberoi Realty earns margins above 50% on luxury homes in Mumbai, collects rent of about ₹${n0(rentEbitdaNow)} cr a year from offices and malls, and has almost no debt. In mid-2026 the launch of its first project outside Mumbai, in Gurugram, took ₹${n0(NC.bookingsCr)} cr of bookings, more than the ₹${n0(f26.bookings)} cr the whole company booked in FY26. We have no quarrel with the business. Our difficulty is the price. Brokers value the company on its assets plus a 30-40% premium; we cannot rebuild a history of that, so we use the market's own record: a median ${n2(HPB.med)} times forward book since 2021, marked down by the ${n0(Math.abs(PB5.f))}% that other listed developers have fallen against theirs, to ${n2(MULT.pb.base)} times. On Sep-28E book of ₹${n0(bvSep28)} that gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** It is not a firm ${rating}: ${P6.flips} of ${P6.ROWS.length - 1} variants of the same sum give HOLD, none gives BUY. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The business is as good as its reputation', p: `Operating margin has been above 50% for four years and return on equity is ${n0(f26.ronw)}% with net debt of only ₹${n0(netDebt)} cr against equity of ₹${n0(q1.balance.equity)} cr. Rental revenue rose by more than a third in FY26 as two new buildings filled. ₹${n0(sold)} cr of homes are sold and not yet in revenue.` },
    { h: 'Growth depends on new launches, not on existing ones', p: `Bookings in the projects already on sale fell ${n0(-q1.bookingsYoYPct)}% in the June quarter and ₹${n0(unsoldVal)} cr of launched homes are unsold. Gurugram changed the picture with one launch. The next steps (Worli, Peddar Road, the second Gurugram phase) have no firm dates and the company gives no guidance.` },
    { h: 'The price has not followed the sector down', p: `Oberoi trades at ${n2(pbNowFwd)} times next year's book, almost exactly its own median since 2021. Seven other listed developers are a median ${n0(Math.abs(PB5.f))}% below theirs. Our rule applies that fall to Oberoi and arrives at ${n2(MULT.pb.base)} times.` },
    { h: 'Assets do not close the gap', p: `Our NAV, with rented buildings at market value and ₹${n0(BASE.pipe)} cr of projects not yet launched, is ₹${n0(NAV.navPs)} a share. The price is ${n0(impliedPrem)}% above it. Brokers' targets (median ₹${n0(medTp)}) add a premium of 30-40% to their own NAVs.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'GREEN' }],
  catalysts: [
    `Q2FY27 results: the ₹${n0(NC.bookingsCr)} cr of Three Sixty North bookings will be reported in that quarter.`,
    'Launch of Adarsh Nagar, Worli, which management hoped for in Q3FY27, and of Aurelius, Peddar Road.',
    'Opening of the Ritz-Carlton hotel in Worli, which management said would be ready by the end of FY27.',
    'Sky City Mall in Borivali reaching full occupancy (82% in June 2026).',
    'Timing and price of the second phase of Three Sixty North, which management expects in FY28.',
    'Any new land or redevelopment deal: each adds to the pipeline the market is already paying for.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good company at a full price, and a rating we hold loosely',
  blocks: [
    { callout: `**What you are buying:** Mumbai's most profitable listed home builder, ₹${n0(sold)} cr of sold homes still to be booked as revenue, rent of about ₹${n0(rentEbitdaNow)} cr a year, almost no debt, and profit of ₹${n0(A.pat[b])} cr that we expect to reach ₹${n0(F.pat[2])} cr by FY29E.` },
    { callout: `**What you are paying:** ₹${n0(price)}, which is ${n2(pbTrail)} times March 2026 book, ${n2(pbNowFwd)} times FY28E book, ${n1(price / F.eps[0])} times FY27E earnings and ${n2(NAV.pnav)} times our NAV.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock does better)', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The sector factor is the wrong adjustment for Oberoi', 'Medium', `Without it the value is ₹${n0(sOwn.t)} (${sOwn.rating}). Two of the seven peers fell mainly because they issued shares; without them it is ₹${n0(sQip.t)} (${sQip.rating})`],
      ['Gurugram is repeated', 'Medium', 'A launch of that size once a year would roughly double bookings. Book value, which our target rests on, shows this only years later; the market will not wait'],
      ['Launches come on time', 'Medium', 'Worli and Peddar Road are large and in the company\'s home market. Profit 10% above our forecast gives ₹' + n0(sHigh.t) + ` (${sHigh.rating}) at the base multiple, so better profit alone does not change the rating; a higher multiple would have to come with it`],
      ['The market keeps paying the last year\'s multiple', 'Medium to high', `On the last twelve months' median the value is ₹${n0(sL12.t)} (${sL12.rating})`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Luxury demand in Mumbai cools', 'Medium', `Existing projects already sell more slowly. Our bear case (homes revenue growth 6 points lower, margin 3 points lower, lower-quartile multiple) is {{scen.bear.tp|inr}}`],
      ['Approvals slip', 'Medium', 'Revenue from new launches moves out by quarters at a time. Profit 20% below our forecast gives ₹' + n0(sLow.t) + ` (${sLow.rating})`],
      ['The multiple returns to its pre-2023 level', 'Low to medium', `₹${n0(sPre.t)} (${sPre.rating})`],
      ['Capital commitments earn poor returns', 'Low to medium', `Commitments rose from ₹${n0(f26.capitalCommitmentsFy25)} cr to ₹${n0(f26.capitalCommitments)} cr in FY26 without explanation; two hotels and more offices are being built`],
      ['Legal challenge in Gurugram revives', 'Low', 'Press and broker reports say the restriction on new allotments lapsed in August 2026. An appeal that stopped sales of the second phase would remove about ₹' + n0(X.part(NAV, 'ncr2') / X.sh) + ' a share of our NAV'],
      ['One owner, one city', 'Low', 'Decisions rest with Vikas Oberoi, and nearly all profit comes from Mumbai'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** ${P6.flips} of ${P6.ROWS.length - 1} alternative calculations give HOLD. SELL holds only while the right multiple is below ${n2(pbForSell)} times Sep-28E book; BUY would need ${n2(pbForBuy)} times. Our figure is ${n2(MULT.pb.base)} times and the stock is at ${n2(pbNowFwd)} times FY28E book.`,
      `**What would change the rating:** on our target, the stock is a HOLD below ₹${n0(sellAbove)} and a BUY below ₹${n0(buyBelow)}. At ₹${n0(price)} it is ₹${n0(price - sellAbove)} above the HOLD line.`,
      `**Against the street:** the median of ${ST.length} broker targets is ₹${n0(medTp)}, all BUY or Accumulate. Ours is ${n0(Math.abs((V.tp / medTp - 1) * 100))}% lower. The difference is the 30-40% premium to NAV, which we do not add, and the sector's de-rating, which they do not apply.`,
      '**For a holder:** nothing here says the business is deteriorating. The case is that the price leaves no room for a late launch or a slow quarter. We would not add at this price and would look again below ₹' + n0(sellAbove) + '.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gurugram bookings, one launch', v: `₹${n0(NC.bookingsCr)} cr`, d: `whole of FY26: ₹${n0(f26.bookings)} cr` }, { k: 'Rent a year', v: `₹${n0(rentEbitdaNow)} cr`, d: 'June 2026 quarter × 4' }, { k: 'Forward P/B', v: `${n2(pbNowFwd)}x`, d: `own median ${n2(HPB.med)}x; peers ${sgn(PB5.f)} vs theirs` },
      { k: 'Our NAV per share', v: `₹${n0(NAV.navPs)}`, d: `₹${n0(NAV_NOPIPE.navPs)} without unlaunched projects` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Bookings (pre-sales)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['GDV', 'Gross development value: the total sales value of a project at planned prices.'],
  ['Percentage of completion', 'Revenue on a sold home is booked as the building is built, once the project passes set thresholds.'], ['Remaining performance obligation', 'Sales value of homes sold whose revenue has not yet been booked.'], ['Redevelopment', 'An old housing society gives its land; the builder rehouses the residents free and sells the extra flats.'],
  ['Joint development (JDA)', 'A landowner provides land and the builder builds and sells; the landowner is paid a share of sales.'], ['MMR', 'Mumbai Metropolitan Region: Mumbai and the towns around it, including Thane.'], ['NCR', 'National Capital Region: Delhi and the cities around it, including Gurugram.'],
  ['Investment properties', 'Offices and malls the company owns and rents out. Held in the balance sheet at cost less depreciation.'], ['Cap rate', 'Annual rent divided by the value of a rented building.'], ['EV/EBITDA', 'Value of a business including debt, divided by its operating profit before depreciation.'],
  ['NAV', 'Net asset value: the present value of what the projects and buildings should earn, less debt.'], ['P/B', 'Share price divided by book value per share.'], ['Forward P/B', 'Share price divided by the book value per share expected at the end of the next full fiscal year.'],
  ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'], ['Book value', 'Shareholders\' equity in the balance sheet. Land, unfinished homes and rented buildings are in it at cost.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'],
  ['Sector factor', 'How far other listed developers trade above or below their own five-year median P/B; we take the median of seven.'], ['RERA', 'The 2016 law regulating home builders; among other things it ring-fences buyers\' money in each project.'], ['AA+ (Stable)', 'A credit rating one step below the highest, with no change expected.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.rental, P3.ncr, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY26': `Homes ₹${n0(4498.38)} cr; rent ₹1,191 cr; hotel ₹198 cr. Bookings were ₹${n0(f26.bookings)} cr.`, 'pat@FY26': `Up ${n0((f26.pat / f26.patFy25 - 1) * 100)}%. After an exceptional charge of ₹${n0(f26.exceptional)} cr for the new labour codes.`,
    'sales@Q1FY27': `Up ${n0(q1.revenueYoYPct)}% on a weak quarter a year earlier.`, 'pat@Q1FY27': `Up ${n0(q1.patYoYPct)}%. Does not include any Three Sixty North revenue.`,
    'sales@FY28E': 'First year with meaningful revenue from Three Sixty North and the new hotels.', 'bvps@FY28E': 'Sep-28E book, the base for our target, is the average of FY28E and FY29E.',
  } };
