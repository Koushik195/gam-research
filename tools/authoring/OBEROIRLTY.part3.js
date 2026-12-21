// Oberoi Realty report, part B-3: industry, tailwind test, rental assets and hotels, Three Sixty North.
const X = require('./OBEROIRLTY.ctx');
const { C, D, SG, F, A, b, n0, n1, n2, sh, price, NAV, part, N, BASE, MOSL, PL, PB5, rentEbitdaNow, hotelEbitdaNow } = X;
const I = D.industry, S = C.snapshot, q1 = C.q1fy27, f26 = C.fy26, G = C.guidance, NC = C.ncr, CL = C.claims, ps = v => v / sh;
const RA = S.rentalByAsset.rows, below = PB5.rows.filter(r => r.move < 0).length, WORD = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const ncrProfit = NC.totalGdvCr - 6000, ncrNav = N.ncrPhase1 * BASE.m / 100 * (1 - BASE.tax / 100) * X.pvf(X.T.ncr1, BASE.r) + part(NAV, 'ncr2');

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing: value still rising, units falling, and buyers paying more for trusted names',
  blocks: [
    { p: `Homes worth about ₹${n0(I.topSixCitiesSalesBn * 100)} cr were sold in India's six largest cities in 2025 (Anarock, as cited by Lodha Developers). Oberoi's FY26 bookings of ₹${n0(f26.bookings)} cr are under 1% of that: it is a small, high-priced corner of a very large market. The upcycle that began in 2021 has changed shape. In 2025 the number of homes sold fell while the value rose, because builders launched costlier homes: homes priced above ₹1.5 crore were 9% of launches in 2020 and 42% in 2025. Oberoi sells only at that end.` },
    { exhibit: { type: 'table', title: 'The market Oberoi sells into', head: ['Measure', 'Figure', 'Source'], wide: [1], rows: [
      ['Primary home sales, top six cities, 2025', `₹${n0(I.topSixCitiesSalesBn * 100)} cr`, 'Anarock, in Lodha Developers\' Q1FY27 presentation (p.24)'],
      ['Homes sold in MMR by area, FY26', 'South-central Mumbai ₹35,500 cr; western suburbs ₹15,000 cr; eastern suburbs ₹27,000 cr; Navi Mumbai ₹53,000 cr', 'Registration data, same presentation (p.45)'],
      ['Homes sold in NCR', '₹1,35,500 cr', 'PropEquity, same presentation (p.48)'],
      ['Share of launches priced above ₹1.5 crore', '9% of units in 2020; 42% in 2025', 'Anarock / PropEquity, same presentation (p.50)'],
      ['Oberoi: average booking in FY26', `₹${n1(f26.bookings / f26.unitsBooked)} cr a home; ₹${n0(f26.bookings * 1e7 / f26.areaBookedSqft)} per sq ft of carpet area`, 'Q4FY26 results presentation'],
    ], source: 'Lodha Developers Q1FY27 investor presentation (24-Jul-2026), citing the agencies named; Oberoi Realty presentations. We did not read the agencies\' own reports' } },
    { h: 'How the industry works' },
    { bullets: [
      '**Buyers fund construction.** Homes are sold before they are built and paid for in stages, so a builder with a trusted name needs little debt. Since the 2016 RERA law most of the money collected must stay in the project\'s own bank account until it is spent on that project.',
      '**Land is the scarce input.** In Mumbai most new projects are redevelopments of old buildings or joint developments with landowners. A builder trusted to finish and to sell at a premium gets offered the land. Oberoi\'s new south Mumbai projects (Worli, Peddar Road, Tardeo) are of this kind.',
      '**Luxury is thin.** A flat at ₹8 cr, or ₹18 cr in Gurugram, has few buyers, and they buy when share markets and business incomes are strong. Sales at the top end can stop quickly; Three Sixty West sold one flat in Q1FY27.',
      `**The cycle is long and sharp.** ${WORD[below]} of the seven listed peers we track traded below their own five-year median price-to-book at 30 September 2026 (see the peer table in Valuation).`,
    ] },
    { p: `**Where the cycle stands.** The signals conflict. Oberoi's own bookings in existing projects fell ${n0(-q1.bookingsYoYPct)}% in Q1FY27, and listed developers' shares have de-rated. Yet a launch of ₹18 cr flats in Gurugram drew bids for 3.7 times the flats on offer (ICICI Direct). Demand for the right product from a trusted name is strong; demand for older stock at higher prices is not. Management says it raises prices steadily and that resale prices in Goregaon and Borivali keep rising.` },
    { callout: '**So what:** the industry tide no longer lifts everyone. Growth now has to come from new launches and new cities, which is what Oberoi is attempting, and each launch is a separate bet on timing and approvals.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Industry', title: 'Tailwind test: how much of the growth is the market and how much is Oberoi',
  blocks: [
    { exhibit: { type: 'table', title: 'What is pushing sales and rent, and whether it lasts', head: ['Driver', 'Evidence', 'Ours or the market\'s?', 'Lasts?'], wide: [1], rows: [
      ['Costlier homes', 'Value up while units fell in 2025; launches above ₹1.5 crore 42% of the total', 'Market, and Oberoi sells only here', 'Uncertain: this is how upcycles mature'],
      ['A new city', `₹${n0(NC.bookingsCr)} cr booked in Gurugram in one launch; second phase due in FY28`, 'Oberoi', 'One project so far; management is looking for more land in Gurugram and Noida'],
      ['New projects in Mumbai', 'Six projects added in a year (Motilal Oswal); Worli, Peddar Road, Tardeo, Mulund, Alibaug to launch', 'Oberoi', 'Likely, but approvals set the timing: management keeps "a cushion of a quarter"'],
      ['Rental assets filling up', `Sky City Mall 58% let on average in FY26, 82% in Q1FY27; offices 96-100%`, 'Oberoi', 'One more year of ramp, then only rent escalation until new buildings open'],
      ['New hotels', 'The Ritz-Carlton by the end of FY27; a Marriott in FY28', 'Oberoi', 'Likely; small against group profit'],
      ['Infrastructure in the suburbs', 'Projects sit on the Western Express Highway and near new metro lines; resale prices rising in Goregaon and Borivali (management)', 'Government and market', 'Likely'],
    ], source: 'Company presentations and Q1FY27 call; brokers named; GAM Research' } },
    { p: `**Our reading.** Most of what will drive the next three years is Oberoi's own doing: land it has bought, launches it must get approved, buildings it must fill. That is better than depending on the market, and riskier than it looks, because the company is doing several new things at once. It has never sold in NCR before, never run more than one hotel, and never launched as many projects in a year as it plans for FY27.` },
    { callout: '**Verdict:** the tailwind is real but it is the company\'s own pipeline, not the sector. If launches arrive on time, bookings can double. If approvals slip, as they often do in Mumbai, FY27 will be the Gurugram launch and little else.' },
  ],
};

const rental = {
  id: 'rental', nav: 'Rental assets and hotels', kicker: 'Segment', title: `Rental assets and hotels: about ₹${n0(rentEbitdaNow)} cr a year of rent, and the part of the company easiest to value`,
  blocks: [
    { p: `Oberoi owns ${n2(S.rentalGlaLakhSqft)} lakh sq ft of offices and malls, all in Mumbai's western suburbs and all built by itself inside its own projects. They earned ₹${n0(f26.rental.revenue)} cr of rent and ₹${n0(f26.rental.ebitda)} cr of EBITDA in FY26, and ₹${n0(q1.rental.ebitda)} cr of EBITDA in Q1FY27 alone. This is ${n0(f26.rental.ebitda / f26.adjOperatingMargin * 100)}% of the company's operating margin before overheads.` },
    { exhibit: { type: 'table', title: 'The five rental buildings', head: ['Building', 'Leasable area (lakh sq ft)', 'FY26 revenue (₹ cr)', 'FY26 EBITDA (₹ cr)', 'Occupancy, FY26', 'Occupancy, Q1FY27', 'Q1FY27 revenue (₹ cr)'], rows: [
      ...RA.map(r => [r[0], n2(r[1]), n0(r[2]), n0(r[3]), `${r[6]}%`, `${r[5]}%`, n0(r[4])]),
      { hl: true, cells: ['**Total**', `**${n2(S.rentalGlaLakhSqft)}**`, `**${n0(f26.rental.revenue)}**`, `**${n0(f26.rental.ebitda)}**`, `${f26.rental.occupancyPct}%`, `${q1.rental.occupancyPct}%`, `**${n0(q1.rental.revenue)}**`] },
    ], source: 'Q1FY27 results presentation (pp.12-19). Revenue is rent received plus the effect of spreading rent evenly over each lease' } },
    { p: `**Two buildings did the work.** Commerz III, an office tower of 38 lakh sq ft, went from 69% let in FY25 to 98%, and Sky City Mall opened in FY26. Between them they explain the rise in rent from ₹587 cr in FY24 to ₹${n0(SG.annual.find(x => x.fy === 'FY26').rentRev)} cr in FY26. That ramp is nearly over: the mall should be full within FY27, after which rent grows with escalation clauses until a new building opens. We forecast ₹${n0(F.seg.rent.revenue[0])} cr, ₹${n0(F.seg.rent.revenue[1])} cr and ₹${n0(F.seg.rent.revenue[2])} cr for FY27-29E. Management told the call the mall's Q4FY26 revenue included a one-time catch-up and that even the Q1FY27 figure is not yet a steady base.` },
    { p: `**The hotel.** The Westin Mumbai Garden City (${S.hotelRooms} rooms) earned revenue of ₹${n0(f26.hotel.revenue)} cr and EBITDA of ₹${n0(hotelEbitdaNow)} cr in FY26 at ${f26.hotel.occupancyPct}% occupancy and a room rate of ₹${n0(f26.hotel.arr)}. Two more are coming: The Ritz-Carlton at Worli, which management expects to be ready by the end of FY27, and a Marriott at Borivali in the first half of FY28. New hotels earn little in their first years; we assume hotel margins fall from 42% to 28% in FY28E before recovering.` },
    { exhibit: { type: 'table', title: 'What the rental assets and hotel are worth on the street\'s method', head: ['', 'Basis', 'Value (₹ cr)', '₹ a share'], wide: [1], rows: [
      ['Offices and malls: GAM', `Q1FY27 EBITDA × 4 = ₹${n0(rentEbitdaNow)} cr, at a ${BASE.cap}% cap rate`, n0(NAV.rentVal), n0(ps(NAV.rentVal))],
      ['Hotel: GAM', `${BASE.hx} × FY26 EBITDA of ₹${n0(hotelEbitdaNow)} cr`, n0(NAV.hotelVal), n0(ps(NAV.hotelVal))],
      ['Offices and malls: Motilal Oswal (20-Jul-2026)', '7.5% cap rate for operating assets, 8.0% for those under construction or planned', n0(MOSL.sotp.rental), n0(ps(MOSL.sotp.rental))],
      ['Offices and malls: Prabhudas Lilladher (21-Jul-2026)', 'Commercial ₹17,059 cr and retail ₹7,678 cr', n0(PL.nav.commercial + PL.nav.retail), n0(ps(PL.nav.commercial + PL.nav.retail))],
      ['Hotels: Motilal Oswal / Prabhudas Lilladher', '18 × FY28E EBITDA / DCF', `${n0(MOSL.sotp.hotel)} / ${n0(PL.nav.hospitality)}`, `${n0(ps(MOSL.sotp.hotel))} / ${n0(ps(PL.nav.hospitality))}`],
    ], source: 'GAM Research; broker notes as dated. Brokers include buildings not yet built; we value only what earns rent today and leave the rest at cost' } },
    { callout: `**So what:** about ₹${n0(ps(NAV.rentVal + NAV.hotelVal))} of the ₹${n0(price)} share price is covered by buildings that already earn rent, on a cap rate brokers themselves use. The other ₹${n0(price - ps(NAV.rentVal + NAV.hotelVal))} is what the market pays for the homes business, its land and its future projects, less a little debt. That is the part we have to judge.` },
  ],
};

const cl = t => CL.find(c => c.topic.includes(t));
const ncr = {
  id: 'ncr', nav: 'Three Sixty North', kicker: 'Segment', title: `Three Sixty North: ₹${n0(NC.bookingsCr)} cr in one launch, a court order, and what it is worth`,
  blocks: [
    { p: `On 29 June 2026 Oberoi launched its first project outside Mumbai: Three Sixty North, on ${NC.landAcres} acres in Sector 58, Gurugram, land it bought from the Ireo group in 2023 for ₹${n0(NC.landCostCr)} cr (Business Today). The first phase is ${NC.units} apartments in ${NC.towers} towers. The company announced bookings of about ₹${n0(NC.bookingsCr)} cr for ${n2(NC.areaLakhSqft)} lakh sq ft of carpet area, about ₹60,000 a sq ft; ICICI Direct reports bids for 3.7 times the flats on offer. FY26 bookings for the whole company were ₹${n0(f26.bookings)} cr.` },
    { exhibit: { type: 'table', title: 'Three Sixty North in numbers', head: ['Item', 'Figure', 'Source'], wide: [2], rows: [
      ['First-phase bookings', `₹${n0(NC.bookingsCr)} cr; ${n2(NC.areaLakhSqft)} lakh sq ft`, 'Company announcement, reported 7-Jul-2026; counted in Q2FY27 bookings'],
      ['Whole project', `${NC.totalCarpetMsf} million sq ft; ₹${n0(NC.totalGdvCr)} cr of sales value`, 'Management, Q1FY27 call. Excludes flats owed to earlier Ireo customers. Press: ₹16,000 cr'],
      ['Second phase', `About ₹${n0(NC.totalGdvCr - NC.bookingsCr)}-${n0(NC.phase2GdvCr)} cr, in FY28`, 'Management (timing); ICICI Direct (₹7,500 cr)'],
      ['Cost of the project', 'About ₹6,000 cr for both phases', 'Business Today, 7-Jul-2026'],
      ['Cash spent on it in Q1FY27', 'About ₹200 cr', 'Q1FY27 call'],
    ], source: 'As listed' } },
    { h: 'The court order' },
    { p: `On 7 July 2026 the Punjab and Haryana High Court, hearing a petition by Advance India Projects Ltd (AIPL) against Haryana's town-planning director, directed that Oberoi and the other respondents not make "any fresh allotments or create third-party rights in the project" until the director decided AIPL's complaint (Business Today, 9-Jul-2026). The company told the exchanges that "the said order does not impact any existing sales already concluded" and that "there is no stay on the construction of the said project". Press reports say the director dismissed AIPL's challenge by an order dated 13 August 2026 and confirmed the project's licence; ICICI Direct wrote on 24 August that the court's restrictions had "ceased to be operative". We have not read the order itself, and we do not know whether AIPL has appealed.` },
    { p: `**How we treat it.** The flats were allotted before the order, management told the call that buyers were refusing refunds of their deposits, and the planning authority has since ruled for Oberoi. We include the first phase in full. The episode is still a caution: the land came from a seller that, the press says, faced enforcement proceedings and had an earlier agreement with another developer. Buying land out of distress is cheap for a reason.` },
    { h: 'What it is worth' },
    { p: `If the whole project sells for ₹${n0(NC.totalGdvCr)} cr and costs ₹6,000 cr, the surplus before overheads and tax is about ₹${n0(ncrProfit)} cr, earned over five to seven years. In our NAV, at a ${BASE.m}% margin after overheads, ${BASE.tax}% tax and a ${BASE.r}% discount rate, the two phases are worth ₹${n0(ncrNav)} cr, or ₹${n0(ps(ncrNav))} a share. The share price was ₹1,623 on 12 June, ₹1,934 on 3 July after the launch, and ₹${n0(price)} on 30 September (weekly closes). One very good project is worth roughly ₹${Math.round(ps(ncrNav) / 10) * 10} a share; it does not by itself change what the company is worth by a third.` },
    { callout: '**So what:** Three Sixty North proves the name travels, and that matters more than the project. The bull case rests on Oberoi repeating it; management says it is looking at Gurugram and Noida. Until there is a second site, NCR is one project with five years of revenue, not a second business.' },
  ],
};
module.exports = { industry, tailwind, rental, ncr };
