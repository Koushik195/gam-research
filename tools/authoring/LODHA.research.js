// Lodha Developers report, part B: merges LODHA.part2-6.js (built on LODHA.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Consolidated.
const X = require('./LODHA.ctx');
const P2 = require('./LODHA.part2'), P3 = require('./LODHA.part3'), P4 = require('./LODHA.part4'), P5 = require('./LODHA.part5'), P6 = require('./LODHA.part6');
const { C, D, A, F, V, n0, n1, n2, pc1, price, b, rating, buyBelow, sellAbove, ruleText, HPB, MULT, PB5, pbNowFwd, pbTrail, bvSep28, NAV, NAV_STREETLAND, medTp, pbForBuy, pbForSell, up } = X;
const q1 = C.q1fy27, f26 = C.fy26, G = C.guidance, H = C.history6y, O = D.ownership, cr = v => v * 100;
const find = k => P6.ROWS.find(s => s.k.includes(k)), sPre = find('Before the re-rating'), sL12 = find('Last twelve months'), sPhx = find('Phoenix'), sRR = find('mid-2023 re-rating'), sLow = find('20% below'), sNav = find('our land value'), sNavE = find('Emkay\'s land value');
const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

const cover = {
  headline: 'A well-run home builder with rare land, trading below its usual multiple of book: a BUY, but a close call',
  lead: `Lodha Developers sold ₹${n0(cr(H.preSalesBn[5]))} cr of homes and land in FY26, more than three times the FY21 figure, and cut net debt from 3.5 times equity to 0.2 times on the way. Profit doubled in the June 2026 quarter, helped by the sale of data-centre land at Palava at about ₹${n0(q1.landSales.dcPricePerAcreMn / 10)} cr an acre. Brokers value the company on its assets; we cannot rebuild a history of that, so we use the market's own record: a median ${n2(HPB.med)} times forward book since 2021, adjusted for the sector to ${n2(MULT.pb.base)} times. On Sep-28E book of ₹${n0(bvSep28)} that gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** It is a narrow ${rating}: several reasonable variants of the same sum give HOLD. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The homes business is sound', p: `Pre-sales have grown 28% a year since FY21 and management guides to ₹${n0(cr(G.fy27PreSalesBn))} cr in FY27. Projects in hand have about ₹2 lakh crore of unsold sales value. Net debt is ₹${n0(cr(q1.netDebtBn))} cr against equity of ₹${n0(cr(q1.netWorthBn))} cr, at ${q1.avgCostOfDebtPct}%.` },
    { h: 'Land is the swing factor', p: `One land sale gave about 44% of Q1FY27 profit. Management expects ₹2,000-3,000 cr of land sales a year and ₹60 cr an acre for data-centre land, against ₹42 cr at the last deal and ₹21 cr a year before. We forecast inside that range but cannot verify the demand.` },
    { h: 'The price is below its own history', p: `The stock trades at ${n2(pbNowFwd)} times next year's book against a median of ${n2(HPB.med)} since August 2021. Listed developers as a group are about where they have been (${sgn(PB5.f)}). Returning to the adjusted median is worth ${pc1(V.upside)}.` },
    { h: 'But the answer moves with the window', p: `The multiple was near 3x before mid-2023 and near 5x after. On the earlier period alone the stock is a SELL (₹${n0(sPre.t)}); on the last twelve months a HOLD (₹${n0(sL12.t)}). Our own NAV, with land valued at the pace Lodha builds on it, is ₹${n0(NAV.navPs)} a share.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 results (due by mid-November 2026): management guided to pre-sales of ₹5,000 cr or more for the quarter, after ₹${n0(cr(q1.preSalesBn))} cr in Q1.`,
    `FY27 guidance of ₹${n0(cr(G.fy27PreSalesBn))} cr of pre-sales: needs about ₹19,400 cr in the remaining three quarters, with 21 launches planned including the first in NCR.`,
    'The next data-centre land sale and its price per acre: the last was about ₹42 cr; management expects about ₹60 cr.',
    'A first tenant for the planned 1 GW of data-centre shells.',
    'Opening of the Airoli-Palava freeway, which management said in July 2026 should open after the monsoon.',
    'Any further finding in the investigations concerning the former director Rajendra Lodha.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good company at a reasonable price, with a rating that could go either way',
  blocks: [
    { callout: `**What you are buying:** one of India's largest home builders, with ₹2 lakh crore of projects, 3,700 acres near Mumbai, little debt and profit of ₹${n0(A.pat[b])} cr that we expect to reach ₹${n0(F.pat[2])} cr by FY29E.` },
    { callout: `**What you are paying:** ₹${n0(price)}, which is ${n2(pbTrail)} times March 2026 book, ${n2(pbNowFwd)} times FY28E book, ${n1(price / F.eps[0])} times FY27E earnings and ${n2(NAV.pnav)} times our NAV.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market stays at the 2026 multiple of book', 'Medium', `On the last twelve months' median the value is ₹${n0(sL12.t)} (${sL12.rating}); on the pre-2023 median ₹${n0(sPre.t)} (${sPre.rating})`],
      ['Data-centre land stops selling, or sells at the old price', 'Medium', `Profit 20% below our forecast gives ₹${n0(sLow.t)} (${sLow.rating}) at the base multiple. A weaker land story would probably lower the multiple too`],
      ['Home sales stall', 'Low to medium', `Pre-sales grew ${q1.preSalesYoYPct}% in Q1FY27. Our bear case (homes revenue growth 5 points lower, margin 2 points lower, lower-quartile multiple) is {{scen.bear.tp|inr}}`],
      ['Rental spending earns poor returns', 'Medium', '₹12,000-13,000 cr is to go into rental assets by FY32, mostly data-centre shells with no tenant yet. Returns on equity stay near 16-17% in our forecasts'],
      ['More new projects, more debt', 'Low to medium', 'Net debt rose in FY25 and FY26 as project additions ran ahead of plan. Management says additions will now slow'],
      ['Governance findings widen', 'Low', 'The matter concerning a former director is alleged and under investigation; a finding that touched current management would change our governance score'],
      ['Concentration in Mumbai', 'Low', `${n0(q1.byMarketPreSalesBn.MMR / q1.preSalesBn * 100)}% of Q1FY27 pre-sales. A local shock (policy, floods, a stamp-duty change) hits most of the business`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Data-centre land sells at ₹60 cr an acre or more, repeatedly', 'Medium', `Supports the brokers' land values. On Emkay's land value our NAV would be ₹${n0(NAV_STREETLAND.navPs)}, not ₹${n0(NAV.navPs)}`],
      ['The stock returns to its post-2023 multiple', 'Low to medium', `Median since July 2023 adjusted for peers: ₹${n0(sRR.t)}`],
      ['Pre-sales reach ₹24,000 cr in FY27 despite the slow start', 'Medium', 'Would show Q1 was a launch delay, as management says'],
      ['Free cash flow arrives as land buying slows', 'Medium', 'Would let the dividend rise towards the stated 15-20% of profit and beyond'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** ${P6.flips} of ${P6.ROWS.length - 1} alternative calculations give a different rating. BUY needs the market to pay ${n2(pbForBuy)} times Sep-28E book or more; below ${n2(pbForSell)} times it is a SELL. Our figure is ${n2(MULT.pb.base)} times.`,
      `**What would change the rating:** on our target, the stock is a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}. At ₹${n0(price)} it is ₹${n0(buyBelow - price)} inside BUY.`,
      `**Against the street:** the median of three broker targets after the June quarter is ₹${n0(medTp)}. Ours is ${n0(Math.abs((V.tp / medTp - 1) * 100))}% lower and reached by a different route; theirs rest on a land value we cannot check.`,
      '**Watch pre-sales and land sales separately.** One tells you about the business; the other about the bonus.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Pre-sales, FY26', v: `₹${n0(cr(H.preSalesBn[5]))} cr`, d: `guidance ₹${n0(cr(G.fy27PreSalesBn))} cr for FY27` }, { k: 'Net debt ÷ equity', v: `${n2(q1.netDebtToEquity)}x`, d: '3.5x at listing in 2021' }, { k: 'Forward P/B', v: `${n2(pbNowFwd)}x`, d: `median ${n2(HPB.med)}x since 2021` },
      { k: 'Our NAV per share', v: `₹${n0(NAV.navPs)}`, d: `₹${n0(NAV_STREETLAND.navPs)} on a broker's land value` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (bookings)', 'The value of homes and land buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['GDV', 'Gross development value: the total sales value of a project at planned prices.'],
  ['MMR', 'Mumbai Metropolitan Region: Mumbai and the towns around it, including Thane and Navi Mumbai.'], ['NCR', 'National Capital Region: Delhi and the cities around it, including Gurugram.'], ['Joint development (JDA)', 'A landowner provides land and the builder builds and sells; the landowner is paid a share of sales.'],
  ['Adjusted EBITDA', 'Management\'s measure: operating profit plus interest that was added to project cost.'], ['Embedded EBITDA margin', 'Management\'s estimate of the margin that homes sold in a period will earn when their revenue is booked.'], ['Operating cash flow (company definition)', 'Collections less construction, overheads and tax, before interest and before land for new projects.'],
  ['NAV', 'Net asset value: the present value of what the projects and land should earn, less debt.'], ['P/B', 'Share price divided by book value per share.'], ['Forward P/B', 'Share price divided by the book value per share expected at the end of the next full fiscal year.'],
  ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'], ['Book value', 'Shareholders\' equity in the balance sheet. Land and unfinished homes are in it at cost.'], ['Powered shell', 'A data-centre building with its power connection, leased to an operator who installs the equipment.'],
  ['Cap rate', 'Annual rent divided by the value of a rented building.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['RERA', 'The 2016 law regulating home builders; among other things it ring-fences buyers\' money in each project.'],
  ['DevCo / RentCo / LandCo', 'Management\'s names for its homes business, its rental assets and its long-term land.'], ['Remaining performance obligation', 'Sales value of homes sold whose revenue has not yet been booked.'], ['AA (Stable)', 'A credit rating two steps below the highest, with no change expected.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.land, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY21': 'Net debt was ₹16,080 cr; interest took most of the profit. Includes an exceptional loss of ₹456 cr.', 'pat@FY23': 'Includes an exceptional loss of ₹1,058 cr.', 'sales@FY26': `Homes ₹${n0(f26.revSplit.propertyDevelopment[0])} cr, land ₹${n0(f26.revSplit.landAndDevRights[0])} cr. Pre-sales were ₹20,530 cr.`,
    'pat@FY26': 'Up 24%. Audited cash flow from operations was ₹960 cr after ₹6,790 cr spent on new projects.', 'sales@Q1FY27': 'Up 43%, helped by about ₹1,050 cr of land revenue.', 'pat@Q1FY27': 'More than double; about ₹600 cr of it from land sales (management).',
    'pat@FY27E': 'Management guides to about ₹4,100 cr.', 'bvps@FY28E': 'Sep-28E book, the base for our target, is the average of FY28E and FY29E.',
  } };
