// Brigade Enterprises report, part B: merges BRIGADE.part2-6.js (built on BRIGADE.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Consolidated.
const X = require('./BRIGADE.ctx');
const P2 = require('./BRIGADE.part2'), P3 = require('./BRIGADE.part3'), P4 = require('./BRIGADE.part4'), P5 = require('./BRIGADE.part5'), P6 = require('./BRIGADE.part6');
const { C, SG, A, F, V, n0, n1, n2, pc1, price, b, rating, buyBelow, sellAbove, ruleText, HPB, HPB_ADJ, MULT, PB5, pbNowFwd, pbTrail, NAV, NAVS, medTp, pbForBuy, pbForSell, qipMech } = X;
const q1 = C.q1fy27, f26 = C.fy26, G = C.guidance, SA = SG.annual, LS = q1.leasing;
const find = k => P6.ROWS.find(s => s.k.includes(k)), sDil = find('Dilution flag'), sL12 = find('Last twelve months'), sNow = find('no change in multiple'), sLow = find('20% below'), sLate = find('post-share-sale');
const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

const cover = {
  headline: 'A sound Bengaluru developer priced near its asset value: a BUY on our rule, and a fragile one',
  lead: `Brigade Enterprises sells about ₹7,400 cr of homes a year, mostly in Bengaluru, and owns ${LS.operatingMsf} mn sq ft of offices and malls and a listed hotel company. Rent and hotels gave two-thirds of segment profit in FY26. Home sales have slipped for two years because launches came late, while prices rose. Brokers value the company on its assets; we cannot rebuild a history of that measure, so our rule uses the multiple of book value the market has paid since 2021, adjusted for the sector. It gives ${n2(MULT.pb.base)} times Sep-28E book, a target of ₹${n0(V.tp)} and a ${rating}. The caution: Brigade sold shares in 2024 at seven times book, so the old multiples sit on a thinner book than today's. Restated for that, the same rule gives about ₹${n0(sDil.t)}, a ${sDil.rating}.`,
  arguments: [
    { h: 'Half the business is rent', p: `Leasing and hotels earned ₹${n0(SA[3].leaseEbitda + SA[3].hospEbitda)} cr of segment EBITDA in FY26 against ₹${n0(SA[3].reEbitda)} cr from homes. Offices are ${LS.officeOccupancyPct}% let and rents are collected. Net debt is ₹${n0(q1.netDebt)} cr, ${n2(q1.netDebtToEquity)} times equity, at ${q1.costOfDebtPct}%.` },
    { h: 'Homes: good prices, late launches', p: `Pre-sales fell 5% in FY26 and 5% in Q1FY27. Launches were 8.3 mn sq ft against a plan of 12, and the FY27 plan has already been cut. Homes sold at ₹${n0(q1.realisation)} a sq ft in Q1, up 21%. Management still aims for ₹${n0(G.fy27PreSales)} cr in FY27; we doubt it.` },
    { h: 'The price is close to what can be counted', p: `Our NAV is ₹${n0(NAV.navPs)} a share with the hotel stake at market value less 20%; the stock is at ${n2(NAV.pnav)} times that. It trades at ${n2(pbNowFwd)} times FY28E book against a median of ${n2(HPB.med)} since April 2021. Five brokers have a median target of ₹${n0(medTp)}.` },
    { h: 'But the old multiple may not come back', p: `The 2024 share sale lifted book per share by a third. Restated for it, the median multiple is ${n2(HPB_ADJ.med)}x, not ${n2(HPB.med)}x. On that, or on the last twelve months (₹${n0(sL12.t)}), the stock is a HOLD. ${P6.flips} of ${P6.ROWS.length - 1} alternative calculations change the rating.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['Profit for owners (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 results (due by mid-November 2026): the first test of the launch plan, with ${G.q2LaunchMsf} mn sq ft due in the quarter, mainly at Neopolis, Hyderabad.`,
    `FY27 pre-sales against the aim of ₹${n0(G.fy27PreSales)} cr: needs about ₹${n0(G.fy27PreSales - q1.preSales)} cr in three quarters, with about 7 mn sq ft of launches in the second half.`,
    `Leasing of the ${LS.toLeaseMsf} mn sq ft of vacant offices at WTC Bengaluru and Brigade Twin Towers.`,
    'The High Court matter on the Chennai project whose environmental clearance management says was revoked.',
    'Margins in the homes business: management said they improved by 5-6 points from Q1FY27.',
    'The share price of Brigade Hotel Ventures, which sets the value of a 74% stake.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a fair business at a fair price, with a BUY that rests on old multiples',
  blocks: [
    { callout: `**What you are buying:** a Bengaluru developer with ₹${n0(f26.remainingPerformanceObligation)} cr of homes sold and not yet booked, ${LS.operatingMsf} mn sq ft of rented buildings with ${LS.ucMsf} mn more being built, 74% of a listed hotel company, and profit for owners of ₹${n0(A.pat[b])} cr that we expect to reach ₹${n0(F.pat[2])} cr by FY29E.` },
    { callout: `**What you are paying:** ₹${n0(price)}, which is ${n2(pbTrail)} times March 2026 book, ${n2(pbNowFwd)} times FY28E book, ${n1(price / F.eps[0])} times FY27E earnings and ${n2(NAV.pnav)} times our NAV.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market does not return to the pre-2024 multiple of book', 'High', `Restated for the share sale the value is ₹${n0(sDil.t)} (${sDil.rating}); on the last twelve months ₹${n0(sL12.t)} (${sL12.rating}); at today's multiple ₹${n0(sNow.t)} (${sNow.rating})`],
      ['Launches slip again', 'Medium to high', `They have for two years. Pre-sales stay near ₹7,500 cr; our bear case (homes revenue growth 8 points lower, margin 3 points lower, lower-quartile multiple) is {{scen.bear.tp|inr}}`],
      ['Technology hiring weakens in Bengaluru', 'Medium', `Bengaluru was ${q1.resiByCity.Bengaluru}% of Q1FY27 home sales, and GCCs and technology firms are 84% of office tenants. Large leases were already deferred in Q1`],
      ['Rental spending earns late', 'Medium', `₹${n0(LS.ucBalance)} cr still to be spent; almost 6 mn sq ft completes only in FY30. Returns on equity stay at ${F.roe.map(n1).join('-').replace(/-[\d.]+-/, '-')}% in our forecasts`],
      ['The Chennai project is lost', 'Low to medium', 'About ₹650 cr of unsold stock is involved; we already leave it out of our NAV'],
      ['Profit falls short', 'Medium', `Profit 20% below our forecast gives ₹${n0(sLow.t)} (${sLow.rating}) at the base multiple: book value moves little. A weaker story would lower the multiple more than the book`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Pre-sales reach ₹9,000 cr in FY27', 'Low to medium', 'Would show the slow start was timing, as management says'],
      ['Homes margins rise into the 20s and stay', 'Medium', 'Homes sold at today\'s prices reach revenue from FY28; Geojit forecasts FY28 profit 23% above ours'],
      ['Vacant offices lease and new ones pre-lease', 'Medium', `At a 7.5% cap rate our NAV is ₹${n0(NAVS.cap75.navPs)}`],
      ['The hotel company re-rates', 'Low to medium', `At 15 times FY28E EBITDA our NAV is ₹${n0(NAVS.h15.navPs)}, not ₹${n0(NAV.navPs)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** ${P6.flips} of ${P6.ROWS.length - 1} alternative calculations give a different rating. BUY needs the market to pay ${n2(pbForBuy)} times Sep-28E book or more; below ${n2(pbForSell)} times it is a SELL. Our figure is ${n2(MULT.pb.base)} times; the stock is at ${n2(pbNowFwd)} times FY28E book today.`,
      `**What would change the rating:** on our target, the stock is a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}.`,
      `**Against the street:** the median of five broker targets after the June quarter is ₹${n0(medTp)}. Ours is ${n0(Math.abs((V.tp / medTp - 1) * 100))}% higher and equal to the highest of them. Our own NAV is ₹${n0(NAV.navPs)}. A reader who prefers the asset method should think of this as a stock worth ₹615-780, not ₹${n0(V.tp)}.`,
      '**Watch launches, not profit.** Reported profit reflects homes sold years ago. The launch calendar tells you about the next three years.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Pre-sales, FY26', v: `₹${n0(SA[3].preSales)} cr`, d: `aim ₹${n0(G.fy27PreSales)} cr for FY27` }, { k: 'Net debt ÷ equity', v: `${n2(q1.netDebtToEquity)}x`, d: `cost of debt ${q1.costOfDebtPct}%` }, { k: 'Forward P/B', v: `${n2(pbNowFwd)}x`, d: `median ${n2(HPB.med)}x; restated ${n2(HPB_ADJ.med)}x` },
      { k: 'Our NAV per share', v: `₹${n0(NAV.navPs)}`, d: `price is ${n2(NAV.pnav)} times it` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (bookings)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['GDV', 'Gross development value: the total sales value of a project at planned prices.'],
  ['Realisation', 'Average selling price per square foot.'], ['Joint development (JDA)', 'A landowner provides land and the builder builds and sells; the landowner is paid a share of sales or of the built area.'], ['GCC', 'Global capability centre: an office a multinational runs in India for its own work.'],
  ['Segment EBITDA', 'Segment profit before interest, tax, depreciation and unallocated corporate costs.'], ['Profit for owners', 'Net profit after deducting the share that belongs to outside shareholders of subsidiaries.'], ['Outside shareholders (minorities)', 'Holders of shares in subsidiaries: GIC in two office companies and public holders of 26% of the hotel company.'],
  ['NAV', 'Net asset value: the present value of what the projects, land and buildings should earn, less debt.'], ['P/B', 'Share price divided by book value per share.'], ['Forward P/B', 'Share price divided by the book value per share expected at the end of the next full fiscal year.'],
  ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'], ['Book value', 'Shareholders\' equity in the balance sheet. Land and unfinished homes are in it at cost.'], ['QIP', 'Qualified institutional placement: a sale of new shares to institutions.'],
  ['Cap rate', 'Annual rent divided by the value of a rented building.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['Lease-rental discounting', 'A loan secured on the rent of a leased building.'],
  ['Bonus issue', 'Free extra shares given to holders. A 1:3 bonus gives one new share for three held; the price and per-share figures fall by a quarter.'], ['Remaining performance obligation', 'Sales value of homes sold whose revenue has not yet been booked.'], ['AA (Stable)', 'A credit rating two steps below the highest, with no change expected.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.homes, P3.rental, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY21': 'Covid year: a loss for owners.', 'pat@FY25': 'Includes a credit from outside shareholders\' share of losses.', 'sales@FY26': `Homes ₹${n0(SA[3].reRev)} cr, leasing ₹${n0(SA[3].leaseRev)} cr, hotels ₹${n0(SA[3].hospRev)} cr before eliminations. Pre-sales were ₹${n0(SA[3].preSales)} cr.`,
    'pat@FY26': `Down 6%: outside shareholders took ₹${n0(f26.minorities)} cr. Tax was only 20% of pre-tax profit.`, 'pat@Q1FY27': `Up from ₹${n0(q1.patOwnersQ1Fy26)} cr; includes a one-time gain of ₹${n1(q1.exceptionalAfterTax)} cr after tax.`,
    'bvps@FY25': 'Lifted by the ₹1,500 cr share sale of September 2024.', 'bvps@FY26': 'Includes a ₹584 cr gain on the hotel company\'s listing, taken straight to equity.', 'bvps@FY28E': 'Sep-28E book, the base for our target, is the average of FY28E and FY29E.',
  } };
