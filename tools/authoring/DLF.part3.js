// DLF report, part B-3: industry, tailwind test, the rental business (DCCDL).
const X = require('./DLF.ctx');
const { C, D, SG, N, n0, n1, n2, fx, chg, SH, PB5, OWNPB, OB } = X;
const K = C.kpis, q1 = C.q1fy27, DC = C.dccdl, R = C.rental, RQ = R.q1fy27, G = C.guidance, SQ = SG.quarterly, NB = N.now.by;
const AN = { salesUnits: 90715, salesYoY: -6, unsoldYoY: 10, priceYoY: 7, ncrUnits: 13365, ncrYoY: -6, ncrPriceYoY: 13 }; // Anarock Q2 2026 via Business Today, 1-Jul-2026 (as recorded in data/raw/EMBDL/research/deep.json)
const short = n => n.replace(/ Ltd\.?$| Limited$/, '');

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing in 2026: prices still rising, volumes slipping, and Gurugram no longer running away',
  blocks: [
    { p: `By mid-2026 the housing market had slowed. In the June 2026 quarter the top seven cities sold about ${n0(AN.salesUnits)} homes, ${-AN.salesYoY}% fewer than a year earlier, and unsold stock was up ${AN.unsoldYoY}% (Anarock). In the Delhi region (NCR) ${n0(AN.ncrUnits)} homes were sold, also ${-AN.ncrYoY}% fewer, while average prices there were still ${AN.ncrPriceYoY}% higher than a year before. Fewer homes at higher prices is the pattern of a market late in its upswing.` },
    { pair: [
      { type: 'column', title: 'DLF\'s own bookings by quarter: one launch makes or breaks a quarter', unit: 'New sales bookings (₹ crore)', x: SQ.map(x => x.q), series: [{ name: 'Bookings', values: SQ.map(x => x.salesBookings), fmt: 'num' }], labels: 'all', source: 'Company presentations. Q1FY26 was the Privana North launch' },
      { type: 'hbar', title: 'The stock market has marked most developers down from their five-year norms', unit: 'Price-to-book on 30-Sep-2026 against own five-year median (%)', x: [...PB5.rows.map(p => short(p.name)), 'DLF (not in the factor)'], series: [{ name: 'P/B vs five-year median', values: [...PB5.rows.map(p => Math.round(p.move * 10) / 10), Math.round(OWNPB.move * 10) / 10], fmt: 'chg' }], labels: 'all', highlight: 'DLF (not in the factor)', source: 'NSE closes; Screener.in book value per share as published at each date; GAM Research' },
    ] },
    { h: 'What matters for DLF in this phase' },
    { bullets: D.industry.points.map(p => `**${p[0]}.** ${fx(p[1])}`) },
    { p: `**Offices.** The rental business rides a different cycle. Much of the demand comes from "global capability centres", the India offices of foreign companies. Management said their decisions slowed from February 2026 and enquiries returned in July. Occupancy across the rental portfolio was ${R.occupancyAreaPct}% by area at June 2026.` },
    { callout: `**Our read:** the easy part of the Gurugram cycle is over. Prices are high, volumes are slipping and DLF's bookings have been flat at about ₹20,000 cr for three years while it protects its margin. The stock market has noticed: the median of seven realty peers trades ${n1(-PB5.f)}% below its five-year price-to-book median. DLF itself trades ${n1(OWNPB.move)}% ${OWNPB.move >= 0 ? 'above' : 'below'} its own.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Does the tailwind reach DLF?', kicker: 'Tailwind test', title: 'Does the housing upswing reach DLF? It already has; the question is what is left',
  blocks: [
    { p: 'A good industry does not help a shareholder unless it shows up in this company\'s sales, margins and cash. For DLF it clearly has. The harder question is how much of it is still ahead and how much is already in the price.' },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Did sales rise with the cycle?', `Bookings went from ₹${n0(K.salesBookings[0])} cr in FY22 to ₹${n0(K.salesBookings[3])} cr in FY25`, '**Yes**'],
      ['Are they still rising?', `FY26 ₹${n0(K.salesBookings[4])} cr; FY27 guidance about ₹${n0(G.fy27SalesBookings)} cr; Q1FY27 ₹${n0(q1.salesBookings)} cr. Flat for a third year, by management's choice of margin over volume`, '**No**'],
      ['Did margins rise?', `Margin embedded in new sales: ${K.embeddedMarginPct[1]}% in FY23, ${K.embeddedMarginPct[2]}% in FY24, ${K.embeddedMarginPct[3]}% in FY25 (The Dahlias), ${K.embeddedMarginPct[4]}% in FY26`, '**Yes**, with a peak in FY25'],
      ['Did the cash arrive?', `Net cash ₹${n0(q1.netCash)} cr against net debt of ₹${n0(-K.netCash[0])} cr in March 2022; collections ₹${n0(K.collections[4])} cr in FY26`, '**Yes**'],
      ['Has it reached reported profit?', `Not yet for the big projects: ₹${n0(C.projects.total[2])} cr of sales and ₹${n0(C.projects.total[3])} cr of margin wait for completion`, '**From FY28**'],
      ['Is the company gaining share?', 'Elara (10-Jun-2026): DLF\'s three-year share of the Gurugram market fell to about 16% from nearly 20% in FY23. An analyst on the Q4FY26 call noted peers at ₹30,000 cr or more of bookings', '**No**'],
      ['Do shareholders get it?', `Dividend ₹${C.fy26.dps} a share for FY26 (₹${C.fy25.dps} for FY25); ₹${n0(C.fy26.dividendCr)} cr in all`, '**Yes**'],
    ], source: 'Company presentations and calls; Business Today, 10-Jun-2026' } },
    { callout: '**Verdict:** the upswing reached DLF in full and turned a heavily indebted company into a cash-rich one. What is left is mostly delivery: building what has been sold, booking the profit, and launching about ₹60,000 cr more over several years. That is valuable, but it is a slower story than the one that re-rated the stock in 2023-2024.' },
  ],
};

const dccdlEv = NB.dccdl.ev, dccdlOpGav = R.gav.officeNonSezDccdl + R.gav.officeSez + R.gav.retailDccdl;
const rental = {
  id: 'rental', nav: 'Rental business (DCCDL)', kicker: 'Segment', title: `The rental business: ₹${n0(DC.ebitda[3])} cr of EBITDA that DLF's own revenue line does not show`,
  blocks: [
    { p: `DLF's offices and malls sit mostly in DCCDL, which DLF owns with GIC of Singapore (${C.structure.dccdlStakePct}% : 33.33%). Because it is a joint venture, DLF's accounts show only its share of DCCDL's profit after tax. The business itself is large: ${RQ.operationalMsf[1]} million sq ft in use, ₹${n0(DC.revenue[3])} cr of revenue and ₹${n0(DC.ebitda[3])} cr of EBITDA in FY26. On our numbers it is ${n0(NB.dccdl.v / N.now.nav * 100)}% of the value of DLF.` },
    { exhibit: { type: 'table', title: 'The rental portfolio at 30 June 2026', head: ['', 'DLF (own)', 'DCCDL', 'Atrium Place', 'Total'], rows: [
      ['DLF\'s ownership', '100%', '66.67%', '67%', ''], ['In use (million sq ft)', ...RQ.operationalMsf.map(n1)], ['Being built (million sq ft)', ...RQ.underDevMsf.map(n0)], ['Planned (million sq ft)', ...RQ.pipelineMsf.map(n0)],
      ['Rental income, Q1FY27 (₹ cr)', ...RQ.rentalIncome.map(n0)], ['EBITDA, Q1FY27 (₹ cr)', ...RQ.ebitda.map(n0)], { hl: true, cells: ['**Net debt (₹ cr)**', ...RQ.netDebt.map(v => `**${v ? n0(v) : 'nil'}**`)] },
    ], source: 'Q1FY27 results presentation, pp.19-22. Atrium Place is a 67:33 joint venture with Hines. DCCDL and Atrium debt is not on DLF\'s balance sheet' } },
    { pair: [
      { type: 'column', title: 'DCCDL: revenue and EBITDA', unit: '₹ crore (100% of DCCDL)', x: DC.cols.slice(0, 4), series: [{ name: 'Revenue', values: DC.revenue.slice(0, 4), fmt: 'num' }, { name: 'EBITDA', values: DC.ebitda.slice(0, 4), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'DCCDL has grown into its debt', unit: 'Net debt ÷ EBITDA (x)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Net debt / EBITDA', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => DC.netDebtToEbitda[y]), DC.q1fy27.netDebtToEbitda], fmt: 'x' }], labels: 'all', source: 'Company presentations. Net debt ₹18,136 cr at June 2026 at an average 7.14%' },
    ] },
    { bullets: [
      `**Full and well let.** Occupancy is ${R.occupancyAreaPct}% by area. Offices outside special economic zones are 98-99% leased; those inside the zones 89% (Q1FY27 call). Average rent is about ₹${R.officeRentPsf} a sq ft a month for offices and ₹${R.retailRentPsf} for malls.`,
      `**Growing by building.** ${RQ.underDevMsf[1]} million sq ft is under construction in DCCDL, chiefly Downtown Chennai (two towers, 3.5 million sq ft, due in early 2028) and Downtown Gurugram phase 2 (end of 2029). DLF itself is opening three malls in FY27 and building data centres.`,
      `**Cheap, ring-fenced debt.** DCCDL is rated AAA by CRISIL and ICRA and pays ${n2(DC.q1fy27.ratePct)}% on its borrowings. CRISIL notes that DCCDL's debt and cash flows are ring-fenced, with no cross-guarantees from DLF.`,
      `**It funds DLF's dividend.** DLF received ₹${n0(C.cashFlow.dccdlDividendIn[1])} cr of dividends from DCCDL in FY26 and paid its own shareholders ₹${n0(C.cashFlow.dividendOut[1])} cr in the same year.`,
    ] },
    { p: `**Management's targets, and the wrinkle in them.** Management guides to mid-teens growth in net operating income and 20-25% growth in profit a year over four to five years. On the May 2026 call it spoke of exit rentals of "about ₹8,200-odd crores"; on the August call the figure for the end of FY27 was "between 7,300 and 7,500", against ₹${n0(R.exitRentalFy26)} cr at the end of FY26. We read ₹8,200 cr as an FY28 figure, as ICICI Direct does. Our DCCDL EBITDA forecasts are ₹${OB.dccdlEbitda.map(n0).join(' cr, ₹')} cr for FY27-29E (growth of ${OB.dccdlEbitda.map((v, i) => n0((v / (i ? OB.dccdlEbitda[i - 1] : DC.ebitda[3]) - 1) * 100) + '%').join(', ')}): below the guidance until the Chennai towers open, because Q1FY27 EBITDA was flat on the quarter before.` },
    { exhibit: { type: 'table', title: 'What DCCDL is worth: three ways of looking (₹ crore)', head: ['Basis', 'Value of 100% of the assets', 'Less net debt', 'DLF\'s 66.67%', '₹ a DLF share'], rows: [
      { hl: true, cells: [`**Ours: 7.75% cap rate on Sep-28E EBITDA of ₹${n0(NB.dccdl.ebitda)} cr**`, n0(dccdlEv), n0(-NB.dccdl.netDebt), `**${n0(NB.dccdl.v)}**`, `**${n0(NB.dccdl.v / SH)}**`] },
      ['Valuer (Cushman & Wakefield), buildings in use only', n0(dccdlOpGav), n0(-NB.dccdl.netDebt), n0((dccdlOpGav - NB.dccdl.netDebt) * 2 / 3), n0((dccdlOpGav - NB.dccdl.netDebt) * 2 / 3 / SH)],
      ['Valuer, including buildings under construction and land', n0(R.gav.dccdlTotalInclDevelopment), n0(-NB.dccdl.netDebt), n0((R.gav.dccdlTotalInclDevelopment - NB.dccdl.netDebt) * 2 / 3), n0((R.gav.dccdlTotalInclDevelopment - NB.dccdl.netDebt) * 2 / 3 / SH)],
      ['ICICI Direct (5-Aug-2026)', '', '', '', '186'],
    ], source: 'Q1FY27 results presentation (gross asset value at 30-Jun-2026); ICICI Direct; GAM Research. Our value uses EBITDA two years ahead, so it already counts the Chennai towers' } },
    { callout: `**Our view:** this is the best part of DLF: full buildings, AAA-rated debt and visible growth. It is also the part the market can value most easily, so it is unlikely to be mispriced. At ₹${n0(NB.dccdl.v / SH)} a share it accounts for ${n0(NB.dccdl.v / SH / X.price * 100)}% of the share price.` },
  ],
};
module.exports = { industry, tailwind, rental };
