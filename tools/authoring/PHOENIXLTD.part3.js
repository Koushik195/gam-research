// Phoenix Mills report, part 3: malls, offices and hotels, flats, pipeline, moat.
const X = require('./PHOENIXLTD.ctx2');
const { C, D, F, AS, n0, n1, A26, A25, Q1, Q1p, QS, rental, SA } = X;
const PF = C.portfolio, malls = C.malls.rows, rs = s => s.replace(/\bRs ?(?=\d)/g, '₹'), g = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const short = s => s.replace(/^Phoenix /, '').replace(/ \(.*$/, ''), QL = QS.map(q => q.q), Q26 = QS.filter(q => q.consumption);

const mallsCh = {
  id: 'malls', nav: 'Malls', kicker: 'Business line 1', title: 'Malls: rent grew 17% in Q1FY27 on sales that grew 32%; the gap is gold and phones, and it is why we do not extrapolate the quarter',
  blocks: [
    { p: `Rent was ₹${n0(A26.retailRental)} cr in FY26 (${g(A26.retailRental, A25.retailRental)}) on retailer sales of ₹${n0(A26.consumption)} cr (${g(A26.consumption, A25.consumption)}). The June 2026 quarter was the strongest in years: sales ₹${n0(Q1.consumption)} cr (${g(Q1.consumption, Q1p.consumption)}) and rent ₹${n0(Q1.retailRental)} cr (${g(Q1.retailRental, Q1p.retailRental)}). Management said on the call that jewellery and electronics, on about 5% of the trading area, were 28% of sales and about 7.5% of rent, and that sales without them grew ${C.q1fy27.consumptionExJewelElec}%. July was growing above 20%. It repeated its guidance of **mid-teens rental growth in FY27 and FY28**.` },
    { pair: [
      { type: 'column', title: 'Rent by quarter: a step up from Q3FY26', unit: 'Retail rental income (₹ crore)', x: QL, series: [{ name: 'Rent', values: QS.map(q => q.retailRental), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Retailer sales by quarter', unit: 'Consumption (₹ crore)', x: Q26.map(q => q.q), series: [{ name: 'Consumption', values: Q26.map(q => q.consumption), fmt: 'num' }], labels: 'all', source: 'Company presentations. The December quarter has the festival season' },
    ] },
    { exhibit: { type: 'table', title: 'Mall by mall, Q1FY27', head: ['Mall', 'Rent (₹ cr)', 'Retailer sales (₹ cr)', 'Sales per sq ft a month (₹)', 'Rent per sq ft a month (₹)', 'Shops trading'], rows: malls.map(r => [short(r.name), n0(r.rentQ1), n0(r.consQ1), n0(r.tdQ1), n0(r.rateQ1), `${r.tradingPct}%`]), source: 'Q1FY27 presentation (28-Jul-2026)' } },
    { p: `The table shows why Phoenix Palladium in Lower Parel matters: it earns ₹${malls[0].rateQ1} a sq ft a month, more than twice any other mall, and its expansion (about 0.45 million sq ft, half leased) is the most valuable project in the pipeline. It also shows room to grow: at MarketCity Bengaluru only ${malls[1].tradingPct}% of shops are trading while a food floor is added, and Indore is ${malls[8].leasedPct}% leased.` },
    { exhibit: { type: 'table', title: 'Our rent forecast (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Malls open today', n0(A26.retailRental), ...rental.map(r => n0(r.existing))], ['growth', g(A26.retailRental, A25.retailRental), ...AS.businessLines.rental.existing.growth.map(v => `+${v}%`)],
      ['MarketCity Bengaluru phase 2', '–', ...rental.map(r => n0(r.bp2))], ['Palladium expansion, Mumbai', '–', ...rental.map(r => n0(r.pal))], ['Kolkata', '–', ...rental.map(r => n0(r.kol))], ['Surat', '–', ...rental.map(r => n0(r.sur))],
      { hl: true, cells: ['**Retail rental income**', `**${n0(A26.retailRental)}**`, ...rental.map(r => `**${n0(r.total)}**`)] }, ['growth', '', ...rental.map((r, i) => g(r.total, i ? rental[i - 1].total : A26.retailRental))],
      ['Malls segment revenue (rent, common-area and other income)', n0(A26.retailRev), ...F.seg.retail.revenue.map(n0)], ['Malls segment EBITDA after corporate costs', n0(A26.retailEbitda), ...F.seg.retail.adjEbitda.map(n0)],
    ], source: 'Company (FY26); GAM estimates. New-mall rents are our estimates from area, leasing status and opening dates; the company gives none' } },
  ],
};

const offices = {
  id: 'offices', nav: 'Offices & hotels', kicker: 'Business lines 2 and 3', title: 'Offices and hotels: 4.8 million sq ft of offices is built but only 42% pays rent yet; The St. Regis runs at 85% occupancy',
  blocks: [
    { p: `**Offices.** Until 2025 Phoenix had about 2 million sq ft of offices in four older buildings, earning ₹${n0(A26.officeRev)} cr a year at a ${Math.round(A26.officeEbitda / A26.officeRev * 100)}% margin. During 2025 it completed three buildings in Bengaluru, Chennai and Pune with 2.9 million sq ft. At June 2026 the seven buildings were ${PF.offices.leasedPct}% leased (the older ones ${PF.offices.establishedLeasedPct}%, the new ones ${PF.offices.newLeasedPct}%), but tenants were paying rent on only ${PF.offices.rentPayingPct}% because fit-outs take time. Q1FY27 office income was ₹${Q1.officeRev} cr and EBITDA ₹${Q1.officeEbitda} cr. Management expects rent-paying space to reach the leased level by March 2027. We forecast income of ₹${n0(F.seg.office.revenue[0])} cr, ₹${n0(F.seg.office.revenue[1])} cr and ₹${n0(F.seg.office.revenue[2])} cr.` },
    { p: `**Hotels.** The St. Regis, Mumbai (on the Lower Parel land, 73% owned) earned income of ₹540 cr and EBITDA of ₹262 cr in FY26. In Q1FY27 it ran at ${C.q1fy27.stRegis.occ}% occupancy and a room rate of ₹${n0(C.q1fy27.stRegis.arr)}; hotel income was ₹${Q1.hotelRev} cr (${g(Q1.hotelRev, Q1p.hotelRev)}). The Courtyard in Agra is small (₹56 cr of income). A Grand Hyatt of about 400 rooms is being built at Whitefield, Bengaluru for 2027.` },
    { pair: [
      { type: 'column', title: 'Offices: income jumps as new buildings start paying', unit: 'Office income (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Office income', values: [190, A25.officeRev, A26.officeRev, ...F.seg.office.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates. FY24-26: the four older buildings' },
      { type: 'column', title: 'Hotels: steady, with a new hotel from FY28', unit: 'Hotel income (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Hotel income', values: [A25.hotelRev, A26.hotelRev, ...F.seg.hotel.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
    ] },
    { callout: '**Our view:** the offices are the least proven part. Phoenix has no special edge in offices beyond the land it already owned, three buildings came to market together, and a third of the space is not yet leased. We assume they fill; if they stay at the June 2026 run-rate, about ₹230 cr of our FY29E EBITDA is missing, 6% of the total.' },
  ],
};

const flats = {
  id: 'flats', nav: 'Flats', kicker: 'Business line 4', title: 'Flats: ₹326 cr of EBITDA in FY26 will not repeat; the Bengaluru projects are nearly sold and the next launches book revenue after FY29',
  blocks: [
    { p: `Phoenix has sold ${PF.residential.soldMsf} of the ${PF.residential.launchedMsf} million sq ft it launched at One Bangalore West and Kessaku. Only ${PF.residential.readyUnsoldMsf} million sq ft of finished flats is left, worth about ₹540 cr at the Q1FY27 average of ₹${n0(PF.residential.avgPricePsfQ1)} a sq ft. "Residential and others" earned EBITDA of ₹${A25.resiEbitda} cr in FY25, ₹${A26.resiEbitda} cr in FY26 and lost ₹${-Q1.resiEbitda} cr in Q1FY27, when flats worth only ₹${C.q1fy27.resiSales} cr were sold. The next projects are ${rs(PF.residential.toLaunch)}. Revenue from them is booked only when flats are handed over, three to four years after launch.` },
    { pair: [
      { type: 'column', title: 'Lumpy: two big quarters made FY26', unit: '"Residential and others" EBITDA by quarter (₹ crore)', x: QL, series: [{ name: 'EBITDA', values: QS.map(q => q.resiEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations; quarters by subtraction' },
      { type: 'column', title: 'We let the line run down', unit: '"Residential and others" EBITDA (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA', values: [A25.resiEbitda, A26.resiEbitda, ...F.seg.resi.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { p: 'This matters for the next two years of reported growth. Residential EBITDA falls by about ₹190 cr in FY27E on our numbers, which takes seven points off consolidated EBITDA growth. It matters little for value: flats are about ₹58 a share in ICICI Direct\'s sum and about ₹25 in ours on Sep-28E.' },
  ],
};

const pipeline = {
  id: 'pipeline', nav: 'Pipeline', kicker: 'Projects', title: 'The pipeline: 2.6 million sq ft of malls to open by FY28, and three more cities by 2030; dates have slipped before',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects under way', head: ['Project', 'Size', 'When', 'Status'], wide: [0], rows: C.pipeline.rows.map(r => r.map(rs)), source: 'Q1FY27 presentation and call (28/29-Jul-2026); Q4FY26 call (29-Apr-2026)' } },
    { p: `The company's targets are ${PF.retail.target2027Msf} million sq ft of malls by 2027 and ${PF.retail.target2030Msf} million by 2030, against ${PF.retail.glaMsf} million today; offices of about ${PF.offices.target2030Msf} million sq ft and ${n0(PF.hotels.target2030Keys)} hotel rooms by 2030. Kolkata and Surat were first expected in 2027 and are now guided for the second half of FY28. We count them from then and assume a year to fill. Thane, Chandigarh and Coimbatore earn nothing inside our forecast; their cost is in our capex and so in net debt.` },
    { callout: '**How the pipeline enters the value.** An EV/EBITDA multiple on Sep-28E EBITDA pays for projects only through the multiple: a company with a large pipeline deserves a higher one. Phoenix\'s own history already has that in it, because it has always had a pipeline of this kind. Our NAV cross-check counts unopened projects at cost. A broker who adds a 70% premium to NAV is paying for them again.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat is local and strong: the dominant mall in each catchment, on land bought years ago',
  blocks: [
    { p: rs(D.moat) },
    { exhibit: { type: 'table', title: 'Testing the moat', head: ['Test', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Do tenants stay and pay more?', `Malls ${Math.min(...malls.map(r => r.leasedPct))}-${Math.max(...malls.map(r => r.leasedPct))}% leased; renewals have lifted rent 20-30% (management)`, 'Yes'],
      ['Did it survive a shock?', `Rent fell from ₹1,020 cr (FY20) to ₹563 cr (FY21) in Covid and was ₹1,311 cr by FY23`, 'Yes'],
      ['Is pricing power intact?', 'Rent as a share of retailer sales has drifted from about 15% in FY20-FY24 to 13% in FY26 as low-rent categories grew faster', 'Mostly; watch the ratio'],
      ['Does the edge carry to offices and hotels?', `Offices ${PF.offices.leasedPct}% leased after three buildings opened together; one hotel earns nearly all the hotel profit`, 'No: ordinary businesses on good land'],
      ['Can money copy it?', 'A rival needs a large city plot, five or more years and several thousand crore per mall; Phoenix itself needs partners or debt to do it', 'Slowly, city by city'],
    ], source: 'Company presentations and calls; GAM Research' } },
    { callout: '**Competitive position: GREEN.** The malls are the best-located large retail assets in most of their cities, and we know of no listed rival with the same spread. The moat protects the rent. It does not protect the shareholder from paying too much for it.' },
  ],
};

module.exports = { malls: mallsCh, offices, flats, pipeline, moat };
