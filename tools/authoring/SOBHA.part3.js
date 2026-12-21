// SOBHA report, part B-3: the housing market Sobha sells into, and the margin question.
const X = require('./SOBHA.ctx');
const { C, D, SG, A, F, AS, n0, n1, n2, fx, FM } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, O = C.fy26ops, PJ = C.projects, G = C.guidance, I = D.industry, a2 = I.anarockQ2_2026, a3 = I.anarockQ3_2026, kf = I.knightFrankH1_2026, SA = SG.annual;
const s25 = SA.find(x => x.fy === 'FY25'), s26 = SA.find(x => x.fy === 'FY26'), yrs = A.labels.slice(-8), ix = yrs.map(y => A.labels.indexOf(y)), sg = n => (n > 0 ? '+' : '−') + Math.abs(n) + '%';
const sellOh = O.overheads + O.salesMarketing, re = AS.segments.find(s => s.key === 're'), coMargin = i => (F.ebitda[i] + F.otherIncome[i]) / (F.sales[i] + F.otherIncome[i]) * 100;

const industry = {
  id: 'industry', nav: 'The housing market', kicker: 'Industry', title: 'The market: premium homes in Bengaluru and Gurugram, where prices are still rising but unsold stock is building',
  blocks: [
    { p: `Sobha sells expensive homes in two markets. In Q1FY27, ${q1.priceBandsPct.above5cr}% of its sales by value were homes above ₹5 crore and only ${q1.priceBandsPct.below2cr}% were below ₹2 crore. ${n1(q1.regions[0][2])}% of sales were in Bengaluru and ${n1(q1.regions[1][2])}% in Gurugram and Greater Noida. So what matters is not Indian housing as a whole but the top end of those two cities.` },
    { exhibit: { type: 'table', title: 'Home sales in India\'s seven largest cities (number of homes)', head: ['', 'June 2026 quarter', 'vs year earlier', 'September 2026 quarter', 'vs year earlier'], rows: [
      ['All seven cities', n0(a2.salesUnits), sg(a2.salesYoY), n0(a3.salesUnits), sg(a3.salesYoY)], ['Bengaluru', n0(a2.bengaluruUnits), sg(a2.bengaluruYoY), n0(a3.bengaluruUnits), sg(a3.bengaluruYoY)], ['Delhi region (NCR)', n0(a2.ncrUnits), sg(a2.ncrYoY), '–', '–'],
      ['Average price, seven cities', '', sg(a2.priceYoY), '', sg(a3.priceYoY)], ['Unsold homes, seven cities', '', sg(a2.unsoldYoY), '', sg(a3.unsoldYoY)], ['New launches, seven cities', '', '–', '', sg(a3.launchesYoY)],
    ], source: 'Anarock, as reported in the press on 1-Jul-2026 and 29-Sep-2026. "–": not recorded' } },
    { bullets: [
      `**Volumes are flat; prices are doing the work.** Across the seven cities the number of homes sold fell ${-a2.salesYoY}% in the June 2026 quarter and rose ${a3.salesYoY}% in the September quarter. Prices rose ${a2.priceYoY}% in both. In the June quarter prices in Bengaluru rose ${a2.bengaluruPriceYoY}% and in the Delhi region ${a2.ncrPriceYoY}%.`,
      `**Unsold stock is rising.** Anarock counts ${a3.unsoldYoY}% more unsold homes than a year earlier, and launches in the September quarter were ${a3.launchesYoY}% higher. Knight Frank's count for the first half of 2026 has unsold stock in Bengaluru up ${kf.bengaluruUnsoldYoY}% with sales up ${kf.bengaluruYoY}% and prices up ${kf.bengaluruPriceYoY}%.`,
      `**More supply is coming in Bengaluru.** ${fx(I.premiumFar)} Sobha itself plans to launch ${n1(PJ.forthcoming.msf)} million sq ft over the next six to eight quarters, ${n1(PJ.forthcomingByCity[0][2])} million of it in Bengaluru.`,
      `**Interest rates help.** The Reserve Bank's repo rate was ${n2(I.repo.rate)}% at June 2026 (company presentation). Home-loan rates follow it.`,
      `**Building costs are rising.** ${fx(I.wages)} ${fx(I.labour)}`,
    ] },
    { p: `**Where Sobha sits.** It is a mid-sized developer by sales: ₹${n0(O.preSales)} cr in FY26 against about ₹30,000 cr at Prestige (our Prestige report). We think its buyers, being wealthier than the average home buyer, are less sensitive to loan rates and more sensitive to share markets and to jobs in technology and finance, the two industries that fill Bengaluru's and Gurugram's offices.` },
    { callout: '**Our reading:** demand at the top end is holding and prices are still rising, but supply is catching up. Sobha\'s record first quarter came from launches, not from a stronger market. That is good for FY27 sales and says less about FY28.' },
  ],
};

const margins = {
  id: 'margins', nav: 'The margin question', kicker: 'Margins', title: `The margin question: prices are up 43%, the reported margin is ${n1(f26.opProfit / f26.revenue * 100)}%, and management says better is coming`,
  blocks: [
    { p: `This is the centre of the investment case. Sobha's sales and prices have grown strongly. Its reported profit has not. Operating profit before other income was ₹${n0(A.ebitda[A.labels.indexOf('FY21')])} cr in FY21 on revenue of ₹${n0(A.sales[A.labels.indexOf('FY21')])} cr, and ₹${n0(f26.opProfit)} cr in FY26 on revenue of ₹${n0(f26.revenue)} cr.` },
    { exhibit: { type: 'table', title: 'Eight years of margin and earnings', head: ['', ...yrs], rows: [
      ['Revenue (₹ cr)', ...ix.map(i => n0(A.sales[i]))], ['Operating profit before other income (₹ cr)', ...ix.map(i => n0(A.ebitda[i]))], { hl: true, cells: ['**Operating margin**', ...ix.map(i => `**${n1(A.ebitdaMargin[i])}%**`)] }, ['Net profit (₹ cr)', ...ix.map(i => n0(A.pat[i]))], ['EPS (₹)', ...ix.map(i => n1(A.eps[i]))], ['Return on equity', ...ix.map(i => n1(A.roe[i]) + '%')],
    ], source: 'Screener.in (consolidated). EPS on year-end shares' } },
    { h: 'Why the reported margin is low' },
    { bullets: [
      `**Old prices, new costs.** The homes handed over in FY26 were mostly sold in FY22 and FY23. Sobha's average selling price was ₹${n0(s26.realisation)} a sq ft in FY26 against ₹10,922 in FY24, the earliest year we have, and those homes were sold before that. The cost of building them was paid at later prices.`,
      `**Today's selling costs against yesterday's revenue.** Selling costs and overheads are charged in the year they are spent. On the company's cash table they were ₹${n0(sellOh)} cr in FY26. That is ${n1(sellOh / O.sobhaShare * 100)}% of the ₹${n0(O.sobhaShare)} cr of homes Sobha sold for its own account in the year, but ${n1(sellOh / f26.revRealEstate * 100)}% of the ₹${n0(f26.revRealEstate)} cr of real-estate revenue booked. A developer whose sales are growing pays this penalty every year until revenue catches up: about ${n0(sellOh / f26.revRealEstate * 100 - sellOh / O.sobhaShare * 100)} points of margin in FY26.`,
      `**The contracts business recovered; real estate did not.** By our allocation of the segment note, real estate earned ₹${n0(s26.reEbitda)} cr before corporate costs in FY26 (${n1(s26.reEbitda / s26.reRev * 100)}% of its revenue) against ₹${n0(s25.reEbitda)} cr in FY25 (${n1(s25.reEbitda / s25.reRev * 100)}%). Contracts and manufacturing earned ₹${n0(s26.cmEbitda)} cr against ₹${n0(s25.cmEbitda)} cr. Corporate costs not allocated rose from ₹${n0(s25.unallocated)} cr to ₹${n0(s26.unallocated)} cr.`,
    ] },
    { h: 'What management says' },
    { bullets: [
      `**On the backlog:** project margins of ${G.marginBacklogPct}% on homes sold and not yet recognised, and ${G.marginNext12mPct}% on those due in the next twelve months. ${fx(G.wording.margin.split('; ')[1])}.`,
      `**On the reported margin:** ${fx(G.wording.margin.split('; ')[0])}. That figure is on the company's definition, which counts other income as revenue and as profit. On our definition Q1FY27 was ${n1((q1.ebitdaCompany - q1.otherIncome) / (q1.revRealEstate + q1.revCm) * 100)}%.`,
      `**The gap between the two.** A "project margin" of 30% is before selling costs and overheads, which were about ${n0(sellOh / f26.revRealEstate * 100)}% of real-estate revenue in FY26. So even on management's numbers, a 24-26% project margin becomes an operating margin of 10-12% while sales keep growing faster than handovers.`,
    ] },
    { h: 'What we assume' },
    { exhibit: { type: 'table', title: 'Margin in our forecasts', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Real estate, before corporate costs', n1(s25.reEbitda / s25.reRev * 100) + '%', n1(s26.reEbitda / s26.reRev * 100) + '%', ...re.marginPct.map(m => n1(m) + '%')], { hl: true, cells: ['**Whole company, before other income**', `**${n1(f25.opProfit / f25.revenue * 100)}%**`, `**${n1(f26.opProfit / f26.revenue * 100)}%**`, ...[0, 1, 2].map(i => `**${n1(F.ebitdaMargin[i])}%**`)] },
      ['Whole company, on the company\'s definition (with other income)', '–', n1(f26.ebitdaCompany / f26.totalIncome * 100) + '%', ...[0, 1, 2].map(i => n1(coMargin(i)) + '%')],
    ], source: 'FY26 annual report (segment note, our allocation); GAM estimates. Management\'s aim is 17-20% on its own definition by the fourth quarter of FY27' } },
    { p: `**We give credit for about half of what management describes.** ${(t => t[0].toUpperCase() + t.slice(1))(fx(re._marginWhy.split('We give credit for about half of that improvement: ')[1]))} If management is right, our FY28E and FY29E profits are too low by a wide margin: HDFC Securities forecasts FY28E EPS of ₹${n1(X.BK('HDFC').estimates.eps[1])} against our ₹${n1(F.eps[1])}. Our target is set on book value, not on these earnings, so a margin surprise would reach the target mainly through what the market is willing to pay for the book.` },
    { callout: `**Trough years.** Our house rule treats a year as an earnings trough when the EPS expected for it was less than half the best of the previous three years. For Sobha that is true of ${FM.troughYears.join(', ')}. In those years a price-to-earnings ratio says nothing useful (the median was ${n0(FM.medianAll)} times with them and ${n0(FM.median)} times without), which is one more reason we value Sobha on book value and assets and not on earnings.` },
  ],
};
module.exports = { industry, margins };
