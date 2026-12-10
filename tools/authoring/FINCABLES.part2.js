// Finolex Cables report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./FINCABLES.ctx');
const { C, D, SA, n0, n1, stakeMkt, price, mcap } = X;
const fy26 = SA.at(-1), PR = C.profile, F26 = C.fy26, Q1 = C.q1fy27, INV = F26.investments;
const liquid = INV.currentMf + INV.fvtplNonCurrent + 168; // cash Rs168 cr (Screener, standalone)

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A house-wire company with a fibre business, a cash pile and a third of a pipes maker',
  blocks: [
    { p: `Finolex Cables turns copper into electrical wires and cables (FY26: ₹${n0(fy26.ecRev)} cr, 87% of revenue), makes telecom cable, optical fibre and fibre-optic cable (₹${n0(fy26.ccRev)} cr, 8%), sells traded fans, lights, switches, water heaters and conduit (FMEG, "Others", ₹${n0(fy26.othRev)} cr, 4%) and runs its own copper-rod plant, which mostly feeds its own wire lines (₹${n0(fy26.rodRevGross)} cr gross, ₹${n0(fy26.rodRevExt)} cr sold outside). ${PR.mix}. It sells through dealers and electricians and exports little (${PR.exports}). Two things make it unlike other cable makers: ~₹${n0(liquid)} cr of liquid treasury (mutual funds and cash) and a 32.39% stake in the listed pipes maker Finolex Industries, worth ₹${n0(stakeMkt)} cr at the 30-Sep-2026 close. Together they are ~${Math.round((liquid + stakeMkt) / mcap * 100)}% of the ₹${n0(mcap)} cr market value.` },
    { pair: [
      { type: 'hbar', title: 'Electrical cables are 87% of revenue', unit: 'FY26 revenue (₹ crore)', x: ['Electrical cables', 'Communication cables', 'Others (FMEG)', 'Copper rod (external)'], series: [{ name: 'Revenue', values: [fy26.ecRev, fy26.ccRev, fy26.othRev, fy26.rodRevExt].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 segment note' },
      { type: 'hbar', title: 'What you buy at ₹1,450: about a quarter is financial assets', unit: '₹ per share at the 30-Sep-2026 close', x: ['Share price', 'Finolex Industries stake (market)', 'Liquid treasury (MFs, cash)', 'Implied value of the cable business'], series: [{ name: '₹/share', values: [price, stakeMkt / X.shares, liquid / X.shares, price - (stakeMkt + liquid) / X.shares].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 6-8; NSE closes; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26)', head: ['Segment', 'Products', 'Revenue (₹ cr)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Electrical cables', 'House (building) wire, flexibles, auto and battery cables, agri/submersible, solar, e-beam and LT/HT power cables', n0(fy26.ecRev), n1(fy26.ecMargin) + '%', 'Housing and renovation (~60%), autos, agriculture, industry, solar; copper passed on'],
      ['Communication cables', 'Optical fibre (own draw towers, now own preform), fibre-optic cable, LAN, coaxial, jelly-filled telephone cable', n0(fy26.ccRev), n1(fy26.ccMargin) + '%', 'Telecom, BharatNet, data centres, exports; global fibre prices'],
      ['Copper rod', 'Continuous-cast copper rod, mostly consumed internally', `${n0(fy26.rodRevGross)} gross`, n1(fy26.rodRes / fy26.rodRevGross * 100) + '%', 'Copper price; a cost centre in practice'],
      ['Others (FMEG)', 'Traded fans, lighting, switches, MCBs, water heaters, conduit pipe', n0(fy26.othRev), n1(fy26.othRes / fy26.othRev * 100) + '%', 'Same dealers as wire; sub-scale'],
    ], source: 'AR FY26 segment note; Q1FY27 call' } },
    { callout: `**So what:** for profit this is one business: electrical cables earned ₹${n0(fy26.ecRes)} cr of ₹${n0(fy26.segRes)} cr of segment profit in FY26 (${Math.round(fy26.ecRes / fy26.segRes * 100)}%). Communication cables earned ₹14 cr in all of FY26 and ₹${n1(Q1.ccRes)} cr in Q1FY27 alone: the fibre windfall is the new swing factor. Treasury income (₹${n0(F26.otherIncome.total)} cr incl. the FIL dividend) was 29% of FY26 pre-tax profit.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Sixty years of house wire, a lost telecom franchise and a decade of family litigation',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'Annual reports FY20-FY26; company calls; Screener.in prices' } },
    { callout: `**Corporate actions:** none that changed the share count in our window: ${n0(F26.shares * 1e7)} shares of ₹2 (Note 37, AR FY26; equity capital ₹31 cr every year since FY15); no bonus, split, buyback or equity raise. Dividend ₹9 a share for FY26 (₹8 for FY25). The cross-holding with Finolex Industries (FCL owns 32.39% of FIL; FIL owns 14.51% of FCL) is the group's defining structure and the subject of a pending court case.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: good demand for cables and fibre; new money arriving in house wire',
  blocks: [
    { p: D.industry.demand },
    { exhibit: { type: 'table', title: 'Competitors and new entrants', head: ['Who', 'What', 'Date'], wide: [1], rows: D.competition.map(c => [c.who, c.what, c.published]), source: 'Business Standard, Upstox, Business Today, company filings (links in the research file)' } },
    { callout: '**Where Finolex sits:** a respected but mid-sized name in house wire, the category where entrants start and where it is most exposed; a small player in power cables (7-8% of its electrical sales), the category growing fastest for Polycab and KEI; and one of a handful of Indian makers of optical fibre, which has gone from glut to shortage in nine months.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Finolex? In fibre, solar and autos yes; in house wire and power cables less than peers',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Housing and renovation (house wire)', 'Weakly', 'Flat', 'Building wire volume "marginal" in FY26 and low single digits in Q1FY27 (destocking); ~60% of electrical cables'],
      ['Power T&D and infrastructure cables', 'Little', 'Little', 'LV/HV cables only ~7-8% of electrical sales; volume +21% in FY26 from a small base; Finolex does not make EHV (its JV FJPS does, ₹453 cr revenue)'],
      ['Solar, autos, flexibles', 'Yes', 'Yes', 'Auto +30%, flexibles +17% in FY26; "high double digits" in Q1FY27; solar line at capacity and being doubled'],
      ['AI, data centres and the fibre shortage', 'Yes', 'Yes, for now', `Communication-cables revenue +62% and EBIT ₹${n1(Q1.ccRes)} cr in Q1FY27 (₹1.3 cr a year earlier); capacity doubling; margin guided down to low double digits`],
      ['Copper inflation', 'Yes', 'Partly', 'Revenue +44% in Q1FY27 largely on copper; electrical-cables EBIT margin flat at 10.3%'],
      ['Exports', 'Starting', 'Yes in Q1', '₹50 cr in Q1FY27 vs ~₹52 cr in all of FY26; mostly fibre to the US and Europe; target 2-3% of revenue'],
    ], source: 'Q4FY26 and Q1FY27 calls; AR FY26; GAM Research' } },
    { callout: '**Verdict:** the wires-and-cables boom has mostly passed Finolex by in its core: it has little exposure to power and EHV cables and its house-wire volumes are flat. The tailwind that does reach it is fibre, a cyclical, price-driven windfall, plus fast-growing niches (solar, auto) that are still small. That is why FY26 standalone profit rose 14% while Polycab\'s and KEI\'s rose ~32% (Screener).' },
  ],
};

module.exports = { business, history, industry, tailwind };
