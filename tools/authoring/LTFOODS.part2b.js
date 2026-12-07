// LT Foods report, part 2b: industry (basmati supply and demand, 2026 prices, US tariffs, the Gulf war and freight) and the
// tailwind test (does the sector's growth reach LT Foods?).
const X = require('./LTFOODS.ctx2');
const { n0, C, D, fy26, Q1, SEGF, F } = X;
const T = C.trade, IND = D.industry, G6 = C.geo.fy26, G5 = C.geo.fy25, GP = C.geo.presentationFy26, GQ = C.geo.q1fy27;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dmy = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y}`; };

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The industry: a GI-protected grain from one plain, sold mostly loose in India and mostly to the Gulf abroad; 2026 brought a war, dearer paddy and a tariff round-trip',
  blocks: [
    { p: `Basmati can only be grown in the Indo-Gangetic plain of India and Pakistan. India harvests it in October-December; millers must buy a year's needs in that window, so the business carries large stocks financed by banks, and its margin depends on the gap between the price paid at harvest and the price fetched a year or two later. On LT Foods' own estimates the basmati and specialty rice market is worth ₹50,000+ cr in India (growing 10-12% a year), ₹35,000+ cr in North America (10-12%), ₹40,000+ cr in the Middle East (9-10%) and ₹7,500+ cr in Europe (6-8%). In India most basmati is still sold loose; three brands lead the packaged market (Daawat, KRBL's India Gate, and AWL's Fortune and Kohinoor, now gaining as the third player). Abroad, the Gulf buys most of India's exports (Saudi Arabia, Iran, Iraq and the UAE take more than half) and buys on price, with Pakistani rice as the alternative; North America and the UK buy brands, mainly through the South Asian diaspora, and that is where LT Foods earns most of its money.` },
    { p: `**2026 was a hard year for the trade.** On ${dmy(T.westAsia[0].date)} Iran's Revolutionary Guard closed the Strait of Hormuz after strikes on Iran; about 4 lakh tonnes of Indian basmati were stuck in transit or at ports, container rates more than doubled and exporters stopped taking new Gulf orders. India's rice exports fell 7.5% to $11.53 bn in FY26. Gulf buyers then bought for food security, flows were rerouted through Jordan for Iraq, and prices rose: by mid-September basmati cost about ₹100 a kilo against ₹85 a year earlier, and new-crop 1509 paddy opened ~20% above last year (a smaller 2025 crop after floods in Punjab and Haryana). For LT Foods this cut both ways: its Gulf and European margins were hit by freight it could not pass on (the MD cited US$200 → US$4,000 a container), while its ~5 lakh tonnes of rice and paddy in stock at Jun-26, bought at ₹56 and ₹38 a kilo, gained value. In the US, tariffs on most Indian goods rose to 50% in Aug-2025, came down in Feb-2026 (a trade deal at 18%, then a 10% global surcharge after the Supreme Court struck down the reciprocal tariffs) and stayed at 10% under a new Section 301 duty from 24-Jul-2026. LT passed tariffs through to US shoppers, which inflated FY26 revenue and depressed its margin percentage.` },
    { exhibit: { type: 'table', title: 'The 2025-26 shocks, dated', head: ['Date', 'Event', 'What it meant for LT Foods'], wide: [1, 2], rows: [
      [dmy(T.usTariff[0].date), T.usTariff[0].event, 'Passed into US prices; FY26 revenue +26% reported vs +19% normalised; Q4FY26 one-off inventory and tariff cost'],
      [dmy(T.usTariff[1].date), T.usTariff[1].event, 'Relief for basmati exporters to the US'],
      [dmy(T.usTariff[2].date), T.usTariff[2].event, 'Tariff back to 10%; LT eligible for refunds, part received in Q1FY27, no income booked'],
      [dmy(T.westAsia[0].date), 'Strait of Hormuz closed; ~4 lakh t of Indian basmati stuck; freight doubled', 'Gulf and European margins hit; demand held; e-commerce #1 in the Gulf'],
      [dmy(T.westAsia[1].date), T.westAsia[1].event, 'LT\'s rest-of-world revenue fell 7% in FY26 (presentation basis)'],
      [dmy(T.usTariff[3].date), T.usTariff[3].event, 'Status quo at 10% for the rest of FY27'],
      [dmy(T.westAsia[2].date), T.westAsia[2].event, 'Revenue up with price in FY27; stock bought cheaper helps margin; FY28 cost base higher'],
    ], source: 'Business Today (3-Mar-2026, 23-Jul-2026, 16-Sep-2026); Angel One (24-Apr-2026); S&P Global (2-Feb-2026); The Week (24-Jul-2026); Q1FY27 call (31-Jul-2026)' } },
    { pair: [
      { type: 'hbar', title: 'LT Foods\' markets by size (company estimates): India and the Gulf are the largest, North America the most branded', unit: 'Basmati & specialty rice market (₹ crore, company estimate) and expected growth', x: ['India (10-12% a year)', 'Middle East (9-10%)', 'North America (10-12%)', 'Europe (6-8%)'], series: [{ name: 'Market size', values: [50000, 40000, 35000, 7500], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, slide 31 (company estimates)' },
      { type: 'hbar', title: `Where LT sells: North America ${GQ.mix.na}% of Q1FY27 revenue, India ${GQ.mix.india}%, Europe ${GQ.mix.europe}%, Gulf & rest ${GQ.mix.meRow}%`, unit: '% of revenue, company presentation basis', x: ['North America', 'India', 'Europe & UK', 'Middle East & rest'], series: [{ name: 'FY26', values: [GP.mix.na, GP.mix.india, GP.mix.europe, GP.mix.meRow], fmt: 'pct0' }, { name: 'Q1FY27', values: [GQ.mix.na, GQ.mix.india, GQ.mix.europe, GQ.mix.meRow], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Indian premiumisation and US ethnic food reach LT Foods; the Gulf\'s food-security buying and the organic boom largely do not',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach the company?', head: ['Tailwind', 'Evidence', 'Reaches LT Foods?'], wide: [1, 2], rows: [
      ['Indians moving from loose to branded basmati', `Daawat households 45.6 lakh (2023) → 64.4 lakh (MAT Mar-26); India revenue +${GQ.growth.india}% in Q1FY27, ~18% a year for three years; leads on e-commerce and quick commerce (40%+ share)`, '**Yes.** Share 23.1% (MAT Jun-26) vs 23.7% for FY26: growth comes with the category, not by taking share from India Gate; Fortune/Kohinoor is pushing'],
      ['US ethnic and Asian food growth', `Royal 60%+ of US basmati imports; Golden Star #1 jasmine brand; North America +${GQ.growth.na}% in Q1FY27 (+${GQ.growth.naNormalised}% normalised); basmati and jasmine categories each +5-10% a year`, '**Yes, with tariff noise.** FY26 North America +53% reported but +8% normalised (excluding tariffs and Golden Star)'],
      ['Gulf demand and food-security buying in 2026', `Saudi Arabia the largest buyer of Indian basmati; exports rerouted via Jordan; prices up 15-20%`, '**Mostly not.** LT is a small, recent entrant (~₹1,000 cr of revenue, 2-3% share by an analyst\'s estimate); rest-of-world revenue −7% in FY26 (+44% in Q1FY27 on a low base); freight not passed on'],
      ['Higher basmati prices', 'Basmati ~₹100/kg vs ₹85/kg; new paddy +20%', '**For FY27, yes** (cheap stock, prices passed on); **for FY28, a risk** if pass-through lags'],
      ['Global organic and clean-label food', 'Organic revenue ₹1,016 cr in FY26 (+9%, 12% five-year CAGR)', '**Not yet.** Q1FY27 −13% and a 4% margin during the move to selling to retailers'],
      ['Convenience food', 'Biryani kits +42% in Q1FY27; US RTH capacity doubled', '**Small.** ₹187 cr of revenue, −9.6% margin; breakeven needs ~₹400 cr'],
    ], source: 'Q1FY27 and Q4FY26 presentations and calls; Business Today (16-Sep-2026); GAM Research' } },
    { callout: `**Verdict:** the two tailwinds that matter, Indian premiumisation and US diaspora demand, do reach LT Foods and explain most of its growth. But they are steady 8-12% tailwinds, not the 25-30% revenue growth of FY26, which was inflated by Golden Star and tariffs. We model basmati revenue +{{as.segments.0.growth.0|n1}}% in FY27E (price-led), then +11% and +10%.` },
  ],
};

module.exports = { industry, tailwind };
