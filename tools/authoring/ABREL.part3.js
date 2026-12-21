// ABREL report, part B-3: industry, tailwind test, the Worli land, growth and new projects, leased offices.
const X = require('./ABREL.ctx');
const { C, D, SG, N, F, n0, n1, n2, chg, price, mcap, SH, BK } = X;
const K = C.kpis, f26 = C.fy26, q1 = C.q1fy27, PJ = C.projects, PL = C.pipeline, R = C.rental, NB = N.now.by, G = C.guidance, I = D.industry, SQ = SG.quarterly, OF = C.office, RG = C.regions;
const lakh = v => `₹${n2(v / 100000)} lakh crore`, worli = N.GDV.worli, wRows = N.now.by.worli.rows, niy = [PJ.rows[1], PJ.rows[2]];
const launchedFy26 = 8, sustenance = PL.sustenancePotential, need = G.preSales3y - K.bookings[5];

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: buyers are still there for good homes in good places, but they have become choosy',
  blocks: [
    { p: `Indian developers sold homes worth about ${lakh(I.absorptionFy26)} in FY26 and launched about ${lakh(I.launchesFy26)} (Propequity data, quoted by the company). In the June 2026 quarter sales were ${lakh(I.absorptionQ1)} against launches of ${lakh(I.launchesQ1)}: buyers took more than builders offered. The four markets where Birla Estates works (Mumbai region, Bengaluru, Delhi region and Pune) were ${I.fourCityShareQ1}% of those sales.` },
    { pair: [
      { type: 'column', title: 'June 2026 quarter: sales by value still growing in three of the company\'s markets', unit: 'Change in sales value, Q1FY27 vs Q1FY26 (%)', x: Object.keys(I.q1.absorption), series: [{ name: 'Sales value', values: Object.values(I.q1.absorption), fmt: 'pct' }], labels: 'all', source: 'Propequity, as shown in the company\'s Q1FY27 presentation (13-Aug-2026). The Delhi region figure could not be read from the chart' },
      { type: 'column', title: 'Prices: strong in Bengaluru and Delhi region, flat in Mumbai', unit: 'Price per sq ft, change on a year earlier (%)', x: Object.keys(I.q1.priceGrowth), series: [{ name: 'Price growth', values: Object.values(I.q1.priceGrowth), fmt: 'pct' }], labels: 'all', source: 'Propequity, same source' },
    ] },
    { bullets: [
      `**Supply fell, sales rose.** Across the four markets new supply was ${-I.q1.supplyChg}% lower than a year earlier and sales value ${I.q1.absorptionChg}% higher. That is a healthy market, not a booming one.`,
      '**Demand is selective.** Management\'s words on 14 August 2026: "Residential demand is becoming increasingly selective, with greater emphasis on location, product quality and price discipline." It said sales moderated in Pune and the Delhi region.',
      '**Trusted names gain share.** Buyers pay in stages for a home that does not exist yet, so the builder\'s name and balance sheet matter. Large listed developers and business-house brands have been taking share from small local builders for several years. This is the tailwind for a brand like Birla.',
      '**Offices are stronger than homes.** Management described record quarterly office leasing, led by global companies\' technology centres. It matters here because the company plans a large office tower at Worli.',
      '**Approvals set the timetable.** A project can be sold only after the regulator (RERA) registers it, which needs building approvals first. Launch dates across the industry slip for this reason, and this company\'s have too.',
    ] },
    { callout: '**Our view:** the market is good enough for a strong brand with ready projects. It is no longer a market where anything launched sells out. We have not found independent industry data beyond what the company quotes, and say so.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach this company? It did until FY25. Since then sales have stood still',
  blocks: [
    { exhibit: { type: 'table', title: 'Test by test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is the company in the right markets?', `Mumbai region, Gurugram, Bengaluru and Pune: ${I.fourCityShareQ1}% of national sales by value. Almost all projects are premium or luxury.`, '**Yes**'],
      ['Does the brand sell?', `${RG.soldPctOfLaunched}% of everything launched is sold. Birla Arika phase 2 sold 97% at launch (₹1,600 cr); Birla Taranya in Thane took over ₹1,000 cr in three months; Birla Trimaya phase 4 is 91% sold in two quarters.`, '**Yes**'],
      ['Are sales growing?', `₹${n0(K.bookings[4])} cr in FY25, ₹${n0(K.bookings[5])} cr in FY26. Q1FY27 ₹${n0(q1.bookings)} cr, down ${-q1.yoy.bookings}%. Brokers expect about ₹8,000 cr again in FY27.`, '**No, not for two years**'],
      ['Is new land coming in?', 'One new project signed in FY26 (Nomura), then Khar (₹1,631 cr) and Vashi (₹2,600 cr) in 2026. Management wants ₹10,000-15,000 cr of new sales value in FY27; Nomura says its caution "has started to weigh in on growth".', '**Too slowly so far**'],
      ['Do launches arrive on time?', 'Niyaara tower C (₹4,868 cr) was hoped for in FY26, then the first half of FY27, now "early Q3". Mathura Road in Delhi is held up by approvals. Nothing was launched in Q1FY27.', '**No**'],
      ['Does it show in profit?', `Not yet. Continuing operations lost ₹${n0(-f26.patCont)} cr in FY26 because selling costs are expensed now and revenue waits for completion.`, '**From FY28**'],
    ], source: 'Company presentations and calls; broker notes; GAM Research' } },
    { p: `**The honest reading.** The product sells when it is launched. The trouble is getting product to the launch stage. Management said in FY25 it would reach ₹15,000 cr of yearly sales in two to three years. In August 2026 it repeated the figure as "₹15,000 crores in three years' time". That needs ₹${n0(need)} cr more than FY26, almost double. With ₹${n0(PL.fy27LaunchGdv)} cr of launches planned for FY27, most of them in the last two quarters, and ₹${n0(sustenance)} cr of unsold stock in launched projects, FY27 is more likely to repeat FY26 than to beat it.` },
    { callout: '**Verdict: the tailwind reaches the brand, and the Worli land, but growth now depends on signing land and getting approvals, which is the part this management has been slow at.** The cash from the paper sale removes the money constraint. It does not remove the other two.' },
  ],
};

const worliCh = {
  id: 'worli', nav: 'The Worli land', kicker: 'The core asset', title: `The Worli land: ₹${n0(niy[0][3] + niy[1][3])} cr launched, ₹${n0(worli)} cr of homes and a large office tower still to come`,
  blocks: [
    { p: 'Worli is in the centre of Mumbai, on the sea, between the old business district and the new one at Bandra-Kurla. The company\'s mills stood here for a century. The land is now being built on in stages, under a master plan of about 6.8 million sq ft: three Niyaara towers, a "new plot" (about 2.6 million sq ft), a commercial block (about 1.3 million sq ft), and a smaller site called Worli West. The two existing office buildings, Birla Aurora and Birla Centurion, stand alongside.' },
    { exhibit: { type: 'table', title: 'Worli, piece by piece', head: ['Piece', 'Area (m sq ft)', 'Sales value (₹ cr)', 'Status at 30-Jun-2026', 'Our treatment'], wide: [3, 4], rows: [
      ['**Niyaara tower A**', n2(niy[0][4]), n0(niy[0][3]), `${n0(niy[0][5] / niy[0][4] * 100)}% sold at ₹36,073 a sq ft; ${niy[0][7]}% of the money collected; due Mar-2028`, 'In launched projects; revenue in FY28E-FY29E'],
      ['**Niyaara tower B**', n2(niy[1][4]), n0(niy[1][3]), `${n0(niy[1][5] / niy[1][4] * 100)}% sold at ₹57,731 a sq ft; ${niy[1][7]}% collected; due Mar-2029`, 'In launched projects; revenue after FY29E'],
      ...wRows.map(r => [`**${r.name}**`, n1(r.msf), n0(r.gdv), r.when, `₹${n0(r.pv)} cr today (₹${n0(r.pv / SH)} a share)`]),
      ['**Office tower**', n1(OF.msf), 'Rent, not sale', 'Design stage; start hoped for before Mar-2027; about four years to first rent', `₹${n0(NB.office.v)} cr today (₹${n0(NB.office.v / SH)} a share)`],
    ], source: 'Q1FY27 results presentation, p.12-13 and 17-18; Q1FY27 call; GAM Research (values: see Valuation)' } },
    { bullets: [
      `**The price has moved a long way.** Tower A sold at about ₹36,000 a sq ft and tower B at about ₹58,000. For tower C management spoke of ₹${n0(G.niyaaraCRate[0])}-${n0(G.niyaaraCRate[1])} a sq ft of carpet area (the usable area inside the flat, which is smaller than the "saleable" area used for the first two). Some of the rise is the measure, some is real.`,
      `**Margins are high because the land is old.** Management put Niyaara's margin at "+40%". We use 42% for the launched towers and 35% after overheads for what is not yet launched.`,
      '**Cancellations happen at this price.** Four flats in Niyaara were cancelled in Q1FY27 when buyers fell behind on payments; three had been rebooked by mid-August (brokers report at higher prices). Flats here are expensive, so a few bookings move a quarter.',
      `**The office tower is the biggest single unknown.** Management expects "at least about ₹${OF.rentStabilised} crores" of rent a year once full, against ₹${n0(R.aurora.rentFy26 + R.centurion.rentFy26)} cr from the two existing buildings. Nothing is approved or built, the cost is not disclosed and a partner may take a share. We value it at ₹${n0(NB.office.v / SH)} a share and show the answer without it.`,
    ] },
    { callout: `**Worli is ${n0((NB.worli.v + NB.office.v + NB.rental.v) / N.now.nav * 100)}% of our asset value before counting the two launched towers.** An investor in this share is, above all, buying land and buildings within one square mile of Mumbai.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth and new projects', kicker: 'Outside Worli', title: 'Outside Worli: good launches in four cities, on land that has to be bought or shared',
  blocks: [
    { pair: [
      { type: 'column', title: 'Bookings come in bursts, when projects are launched', unit: 'Booking value by quarter (₹ crore)', x: SQ.map(x => x.q), series: [{ name: 'Bookings', values: SQ.map(x => x.bookings), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q2FY26 is derived (year less the other three quarters)' },
      { type: 'column', title: 'Collections are steadier and still rising', unit: 'Collections by quarter (₹ crore)', x: SQ.map(x => x.q), series: [{ name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company presentations; includes Birla Evara, a joint venture' },
    ] },
    { p: `FY26 had ${launchedFy26} launches spread over the four regions, and more than half the year's bookings came in the March quarter (₹${n0(SQ[3].bookings)} cr of ₹${n0(K.bookings[5])} cr). The Delhi region was the largest contributor at 46%, on Birla Arika and Birla Pravaah in Gurugram. In Q1FY27 nothing was launched and bookings fell to ₹${n0(q1.bookings)} cr; before cancellations they were about ₹${n0(q1.grossSalesBeforeCancellations)} cr (Axis Capital, Emkay).` },
    { exhibit: { type: 'table', title: 'What management has said about the next three years', head: ['Subject', 'What was said', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 bookings', 'No guidance. "Rs9,000-plus crores of new launches and Rs7,000 crores of sustenance sales coming up" (May 2026).', `Brokers expect about ₹8,000 cr. That needs tower C to launch by December.`],
      ['Three-year target', `₹${n0(G.preSales3y)} cr of yearly bookings "in three years' time" (Aug 2026).`, 'First said in FY25 for "two to three years". The date has moved back a year.'],
      ['New projects', `₹${n0(G.bdFy27[0])}-${n0(G.bdFy27[1])} cr of new sales value in FY27; Vashi (₹2,600 cr) signed in August.`, 'Possible with the paper money. FY26 delivered far less than hoped.'],
      ['Redevelopment', 'Khar and Vashi: old housing societies rebuilt, with the company keeping the extra flats. Portfolio about ₹4,300 cr; margins 25-30%.', 'Low capital, slow consents. A sensible use of the brand in Mumbai.'],
      ['Construction', `₹${n0(G.constructionFy27[0])}-${n0(G.constructionFy27[1])} cr of construction spending in FY27 (₹226 cr in Q1).`, 'Collections follow construction, so cash should keep rising.'],
    ], source: 'Q4FY26 and Q1FY27 earnings calls' } },
    { callout: `**So what:** outside Worli the company earns a normal developer's margin on land it must keep finding. That business is worth ₹${n0(NB.other.v / SH)} a share on our numbers for what is signed, plus its share of the ₹${n0(NB.launched.v / SH)} in launched projects. Whether it becomes worth much more depends on new deals, which cannot be valued before they exist. This is why Motilal Oswal gives no premium over asset value until new projects come through, and why we give none either.` },
  ],
};
module.exports = { industry, tailwind, worliCh, growth };
