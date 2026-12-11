// Gallantt Ispat report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GALLANTT.ctx');
const { C, D, n0, n1, A26, A25, price, fwdEvNow } = X;
const B = C.business, CP = B.capacity, H = C.history, EV = D.events, I = D.industry, R21 = H.fy21Restated, PR = C.production;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Ore fines in, rebar out: two integrated plants selling branded TMT in Uttar Pradesh and Gujarat',
  blocks: [
    { p: `Gallantt Ispat is a family-run, integrated long-steel maker with two plants. It buys iron-ore fines and turns them into **pellets** (Gorakhpur only, ${n0(CP.pelletT / 1000)} kt a year). It reduces pellets and lump ore with coal in rotary kilns to make **sponge iron** (DRI). It melts sponge iron and scrap in electric induction furnaces into **billets**, and rolls billets into **TMT rebar** sold as "Gallantt Advance" (Fe 550D and Fe 600 grades). Waste-heat-recovery boilers and coal-fired units give it **${CP.powerMW} MW of captive power** (${PR.FY26.powerMU} million units in FY26). Steel capacity is ${n0(CP.steelT / 1000)} kt a year: ~6 lakh t at Gorakhpur (Sahjanwa, eastern UP) and ~4 lakh t at Kutch (Samakhiali, Gujarat). Almost everything ends as TMT: in FY26 it sold ${PR.salesFY26.tmtKt} kt of TMT against just ${PR.salesFY26.pelletKt} kt of pellets, ${PR.salesFY26.driKt} kt of sponge iron and ${PR.salesFY26.billetKt} kt of billets outside. It reports one segment (iron and steel). Older annual reports also show small wheat-product (agro) sales; agro is not a reported segment today. A real-estate venture with the Shalimar Group (Lucknow housing, planned hotels and a mall) sits beside the steel business (see governance).` },
    { exhibit: { type: 'table', title: 'The chain, FY26 (kt)', head: ['Stage', 'Gorakhpur', 'Kutch', 'Total', 'FY25', 'Sold outside (FY26)'], rows: [
      ['Pellets', '818.9', '–', '818.9', n1(PR.FY25.pelletKt), n1(PR.salesFY26.pelletKt)],
      ['Sponge iron (DRI)', '577.6', '337.1', n1(PR.FY26.driKt), n1(PR.FY25.driKt), n1(PR.salesFY26.driKt)],
      ['Billets', '514.3', '369.1', n1(PR.FY26.billetKt), n1(PR.FY25.billetKt), n1(PR.salesFY26.billetKt)],
      ['TMT bars', '497.5', '290.1', n1(PR.FY26.tmtKt), n1(PR.FY25.tmtKt), n1(PR.salesFY26.tmtKt)],
      ['Power (million units)', '518.3', '336.0', n1(PR.FY26.powerMU), n1(PR.FY25.powerMU), 'captive'],
    ], source: 'Q1FY27 investor presentation p.16 (27-Jul-2026); AR FY26 directors\' report' } },
    { exhibit: { type: 'table', title: 'Capacity today and after the ₹3,000 cr programme', head: ['Item', 'Today', 'After', 'Timing / cost'], wide: [3], rows: [
      ['Finished steel (t a year)', n0(CP.steelT), n0(CP.steelPostT), 'H2FY27; ~₹1,200 cr (mostly Gorakhpur; Kutch debottlenecking)'],
      ['Captive thermal + WHRB power (MW)', CP.powerMW, CP.powerPostMW, 'With the expansion'],
      ['Solar (MW)', CP.solarMW, CP.solarPostMW, '18 MW Gujarat Q2FY27, 60 MW Gorakhpur (Prayagraj) Q4FY27; ~₹300 cr; saves ₹30-40 cr a year'],
      ['Iron-ore mines (t a year)', 'nil', '7,000,000', 'Todupura (Rajasthan, ~85 mt) + two Sonbhadra (UP) blocks (~51 mt); ~₹1,500 cr; target FY28'],
      ['Pellets (t a year)', n0(CP.pelletT), 'beneficiation and pellet plants at the mines', 'With the mines'],
    ], source: 'Q1FY27 investor presentation pp.8-10, 18-19; Q4FY26 call (6-May-2026); Q1FY27 call (28-Jul-2026)' } },
    { callout: `**So what:** this is a one-product business (rebar) in two regional markets. Integration gives it a margin above a merchant mill's, but every rupee of revenue still depends on the rebar price in UP and Gujarat, which Gallantt does not set. Utilisation is already high at Gorakhpur (rolling mill 93%) but only ~66% at Kutch, so the Kutch mill is the easiest source of extra volume.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From two sister companies to one: the 2022 merger tripled the share count and reset the history',
  blocks: [
    { p: `The listed company was **Gallantt Metal Ltd** (Kutch plant). Its sister **Gallantt Ispat Ltd** (Gorakhpur plant) and four promoter holding companies held about 80% of Gallantt Metal's shares. Under an NCLT scheme (Kolkata order 22-Sep-2021, New Delhi order 20-May-2022; appointed date 1-Apr-2019), Gallantt Ispat's 18 MW power plant was first sold to Gallantt Metal, and then Gallantt Ispat and the holding companies were merged into it. The ${n1(6.5497)} cr cross-held shares were cancelled, ${n1(22.5456)} cr new shares were issued on 10-Jun-2022, and the share count went from 8.13 cr to 24.13 cr. The merged company took the name Gallantt Ispat. **Why it matters for the numbers:** Screener's FY15-FY21 figures are the old Gallantt Metal alone (FY21 revenue ₹1,007 cr). The merged FY21, restated in AR FY22, was revenue ₹${n0(R21.revenue)} cr, EBITDA ₹${n0(R21.ebitda)} cr and profit ₹${n0(R21.pat)} cr. FY22 EPS is ₹21.62 on the old share count but ₹7.29 on the merged count. We start our history in FY22 and use ₹7.29.` },
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2005-2010', H.founding, 'Two mid-size DRI-induction plants with captive power'],
      ['Sep-2021 / May-2022', 'NCLT orders on the merger (appointed date 1-Apr-2019); shares 8.13 cr → 24.13 cr (Jun-2022)', 'One company, one balance sheet; history comparable from FY22'],
      ['2023', 'Pellet plant (7.92 lakh t) at Gorakhpur; income-tax search in April (no addition through AY2024-25)', 'Operating margin from ~9-10% to ~16%; the stock went from ~₹54 (Jun-2023) to ~₹180 (Dec-2023)'],
      ['FY25-26', 'Preferred bidder for three iron-ore blocks; DRI kiln added at Gorakhpur; India Ratings upgrade to AA-', 'Sets up the ₹1,500 cr mining spend'],
      ['Nov-2025', H.associates, 'Real-estate associates gone; a ₹260 cr ICD to Shalimar Corp. appears by Mar-26'],
      ['FY26', H.trust, 'Promoter holding unchanged at ~70%; 35% now in one family trust'],
      ['Apr-2026', `UP SGST reimbursement of ₹${C.treasury.sgstRefund} cr received (period to Jun-2025)`, 'Cash; the stock rose ~55% over April'],
      ['May-Jul 2026', `First earnings call (6-May); five new independent directors; ${H.cfo}`, 'More disclosure; a quick CFO change'],
    ], source: 'AR FY22, FY23, FY25, FY26; Q4FY26 and Q1FY27 calls and presentations; press (1-Apr-2026); exchange filings (Jul-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Rebar demand grows with Indian construction; prices swing with the monsoon, imports and coal',
  blocks: [
    { p: `${I.demand} ${I.rebar}` },
    { p: `${I.imports} ${I.route} ${I.region}` },
    { p: D.competition },
    { callout: '**So what:** demand is not the constraint; price and cost are. Rebar prices fall every monsoon and are pushed around by imports and by the big integrated mills adding capacity. On the cost side, Gallantt buys all its iron ore and most of its coal (some imported, in dollars). Captive power and pellets protect its margin against merchant induction-furnace mills, not against the cycle.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Gallantt? Demand yes, volume only from H2FY27, price no',
  blocks: [
    { verdicts: [
      ['Construction and infrastructure demand (UP, Gujarat)', 'Reaches it, later', 'TMT sales +1.6% in FY26 and flat in Q1FY27: the plants are near full. Growth comes when capacity rises 23% in H2FY27.', 'Supports FY28E revenue (+14% in our model), not FY27E.'],
      ['Safeguard and anti-dumping duties', 'Partly', 'Imports are mostly flat steel; rebar is hit indirectly through prices (Q1 call).', 'A bull-case lever, not in our base.'],
      ['Captive iron ore (mine auctions)', 'Reaches it if mines work', 'Three blocks won; ~₹2,000/t EBITDA per management; FY28 "aggressive".', 'We credit a third in FY29E.'],
      ['Solar and green steel', 'Small', '85 MW solar, ₹30-40 cr a year of savings.', '~0.7 pt of margin from FY28E.'],
      ['Branding (Ajay Devgn, Janhvi Kapoor)', 'Small', '2-3% price premium claimed vs unbranded mills.', 'Already in the margin.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q4FY26 and Q1FY27 calls and presentations; GAM' },
    { callout: `**Verdict:** the tailwind is real but slow to reach Gallantt, and the price of everything it sells is set elsewhere. At ₹${n0(price)} (${n1(fwdEvNow)}x FY28E EBITDA) the market already pays for the expansion, the mines and a higher margin.` },
  ],
};

module.exports = { business, history, industry, tailwind };
