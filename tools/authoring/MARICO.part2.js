// Marico report, part 2: what the company does, history and corporate actions, industry, and the tailwind test (copra deflation).
const X = require('./MARICO.ctx');
const { C, D, SA, n0, n1, pc1, rup, PEERS, shortName, derate, EXTRA, fy24, fy25, fy26 } = X;
const CAT = C.categories, PF = C.portfolio, ST = C.stakes;
const bySym = s => PEERS.find(p => p.symbol === s);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Marico does: coconut oil and hair oils pay the bills; foods, premium personal care and bought-in digital brands are the growth bets',
  blocks: [
    { p: `Marico sells branded hair oils, edible oils, foods and personal-care products. In India (76% of FY26 revenue, ₹${n0(fy26.inRevReported)} cr reported) three franchises make up ~70% of sales: Parachute coconut oil (~35% of India revenue, ~59% of the rigid-pack market by volume), value-added hair oils such as Parachute Advansed, Nihar Naturals and Hair & Care (~18%; No. 1 with ~29% value share) and Saffola edible oils (~16%). The newer businesses are Foods (Saffola oats, soya chunks, honey and muesli, True Elements, 4700BC snacks, Cosmix protein; ₹1,300 cr+ annualised in Q1FY27), premium personal care (serums, Set Wet and Livon styling, a new Parachute shampoo; ~₹450 cr) and digital-first brands (Beardo, Plix, Just Herbs; over ₹1,100 cr). International (24%, ₹${n0(fy26.intlRevReported)} cr) is led by Bangladesh (~45%), then Vietnam (male grooming, now skincare), the Middle East and Egypt, South Africa (ethnic hair care) and exports. Products reach ~58 lakh outlets through 10,200+ distributors (CRISIL).` },
    { pair: [
      { type: 'stacked', title: 'Revenue by geography: International grew 20% in FY26, India 28%', unit: 'Segment revenue (₹ crore, as reported)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'India', values: [fy24.inRev, fy25.inRev, fy26.inRevReported], fmt: 'num' }, { name: 'International', values: [fy24.intlRev, fy25.intlRev, fy26.intlRevReported], fmt: 'num' }], minLabel: 900, source: 'AR FY25-26 note 30' },
      { type: 'stacked', title: 'By category: edible oils (incl. Parachute) jumped 28% in FY26 on price', unit: 'Revenue by product category (₹ crore, as reported)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Edible oils', values: [CAT.fy24.edibleOils, CAT.fy25.edibleOils, CAT.fy26.edibleOils], fmt: 'num' }, { name: 'Hair oils', values: [CAT.fy24.hairOils, CAT.fy25.hairOils, CAT.fy26.hairOils], fmt: 'num' }, { name: 'Personal care', values: [CAT.fy24.personalCare, CAT.fy25.personalCare, CAT.fy26.personalCare], fmt: 'num' }, { name: 'Others (foods etc.)', values: [CAT.fy24.others, CAT.fy25.others, CAT.fy26.others], fmt: 'num' }], minLabel: 900, source: 'AR FY25-26 note 30 (edible oils = Parachute coconut oil + Saffola)' },
    ] },
    { exhibit: { type: 'table', title: 'The India portfolio: what each franchise did in FY26 and Q1FY27', head: ['Franchise', 'Share of India revenue', 'FY26', 'Q1FY27 and outlook'], wide: [2, 3], rows: PF.map(r => r.map(rup)), source: `${rup(C.portfolioSrc)}. Foods, premium personal care and digital-first shares are GAM estimates from annualised revenue (ARR) ÷ annualised Q1FY27 India revenue` } },
    { exhibit: { type: 'table', title: 'Subsidiaries and stakes that matter (Mar-26, plus Skinetiq in Apr-26)', head: ['Company (brand)', 'Marico stake', 'What it is'], wide: [2], rows: ST.map(r => r.map(rup)), source: rup(C.stakesSrc) } },
  ],
};

const impact = { '1988': '–', 'FY24': 'The margin peak our FY27-29E stays below', 'FY25': 'Margin −130bp; first big obligation remeasurement (through equity)', 'May-2025': 'Plix minority falls to 40%', 'Sep-2025': 'Supports VAHO (+20% in FY26) and foods', 'Oct-2025': 'True Elements losses (₹43 cr in FY26) now 100% Marico\'s', 'FY26': 'Revenue +26% but EBITDA +9%; dividends cut', 'Jan-Feb 2026': '~2pp of FY27 India growth is acquired', 'Q4FY26': 'Parachute volumes +10% in Q1FY27; price growth turns negative in H2FY27', 'Apr-2026': 'Adds a mid-20s-margin skincare brand to International; ₹262 cr of cash out', 'Aug-2026': 'FY26 revenue base lowered by ₹133 cr; no profit effect' };
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a coconut-oil company riding the copra cycle, now buying its way into faster-growing categories',
  blocks: [
    { p: 'Marico was incorporated in 1988 and remains controlled by the Mariwala family (58.9%), with its promoter Harsh Mariwala as non-executive chairman and Saugata Gupta as MD & CEO. Its history is a sequence of copra cycles: when copra is cheap (FY24) margins peak and Parachute prices fall; when it spikes (FY26) revenue jumps on price and margins compress. Since FY23 management has tried to break that link by building Foods, premium personal care and digital-first brands, partly by acquisition. Their share of India revenue was ~23% in FY26, targeted at ~27% in FY27 and ~33% by FY30.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map(([d, e]) => [d, rup(e), impact[d] || '–']), source: rup(C.historySrc) } },
  ],
};

const peerRow = s => { const p = bySym(s); return p ? [shortName(s) + (EXTRA.includes(s) ? ' (outside the factor set)' : s === 'MARICO' ? ' (the company)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[s] == null ? '–' : `${derate[s] >= 0 ? '+' : '−'}${Math.abs(Math.round(derate[s]))}%`, n1(p.evEbitda), p.roe + '%'] : null; };
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: one mature staple, one premium niche and one commodity, plus crowded new categories',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.channels)} ${rup(D.industry.inputs)}` },
    { exhibit: { type: 'table', title: 'Listed FMCG peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: ['MARICO', 'DABUR', 'EMAMILTD', 'GODREJCP', 'HINDUNILVR', 'COLPAL', 'BRITANNIA', 'TATACONSUM', 'ITC', 'PGHH', 'GILLETTE', 'NESTLEIND'].map(peerRow).filter(Boolean), source: 'Screener.in, trailing multiples scaled to the NSE close on 30-Sep-2026 (asof-peers.js); Marico\'s revenue is Screener\'s unrestated TTM. Nestlé India has no usable five-year P/E median on Screener' } },
    { callout: `**So what:** Marico's core competes with loose coconut oil and small regional packers (Parachute), with Dabur, Emami and Bajaj in hair oils, and with Fortune and many other brands in edible oils. Its newer categories pit it against HUL, P&G, L'Oréal and hundreds of D2C start-ups. The listed hair-and-personal-care peers (Dabur, Emami, Godrej Consumer) trade 28-36% below their five-year P/E medians; Marico trades at its median (${pc1(derate.MARICO)}). That gap, not the business, is the valuation question.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test: copra deflation', kicker: 'Tailwind test', title: 'Does falling copra reach Marico\'s profit? Partly: it lifts margins, but price cuts, dearer crude inputs and more advertising take much of it',
  blocks: [
    { p: 'Copra fell ~35% from its peak by May-2026 and was down ~29% year-on-year in Q1FY27, the biggest single tailwind in Marico\'s cost base. The question is how much reaches profit. Three things absorb it: (1) price, because Marico cut Parachute prices ~10% on large packs in Q4FY26 to win back volume (and did: +10% in Q1FY27); (2) crude-linked inputs, as liquid paraffin (for hair oils) and HDPE (bottles) rose 65-97% after the West Asia conflict, with crude ~$110 in May; (3) advertising, which management plans to raise by 200-250bp of revenue in FY27. Management\'s own arithmetic: gross margin +350-400bp, operating margin +150-200bp (May call); in August it guided +140-150bp. So roughly 40-50% of the gross-margin gain is expected to reach EBITDA.' },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Marico?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['Copra down ~35% from its peak', 'Yes, as gross margin; partly given back in price', 'Q1FY27 gross margin 46.6% (+30bp YoY, +220bp vs Q4FY26); Parachute price cut ~10% on loyalty packs'],
      ['Copra deflation hurts small rivals more', 'Yes, as market share', 'Parachute volume share +400bp to 59% (MAT Jun-26); "some larger players more rational" on price'],
      ['GST rate cuts (late Sep-2025)', 'Yes, in hair oils and foods', 'VAHO value +22% in Q1FY27; food items mostly at 5%'],
      ['Quick commerce and premiumisation', 'Yes, for the new businesses', 'QC +50%+ in Q1FY27, ~5% of India revenue; Foods +43%'],
      ['Lower crude after the West Asia shock', 'Not yet', 'Liquid paraffin and HDPE +65-97% YoY in Q1FY27; input costs "relatively higher in Q2"'],
    ], source: 'Q1FY27 deck and call (4-Aug-2026); Q4FY26 call (5-May-2026); PL (4-Aug-2026)' } },
    { callout: '**Verdict:** the copra down-cycle is real and Marico is using it well (volume and share gains, not just margin). But revenue growth will slow sharply from H2FY27 as Parachute prices fall, and crude-linked costs blunt the margin gain. We model FY27E EBITDA +20% (management: high teens, aspiring to 20%) on revenue +15%, with growth slowing to ~11% in FY28-29E.' },
  ],
};

module.exports = { business, history, industry, tailwind };
