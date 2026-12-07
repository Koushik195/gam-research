// LT Foods report, part 2: what the company does; history and corporate actions.
const X = require('./LTFOODS.ctx2');
const { n0, n1, C, SA, fy26, fy25, SEGF, F, AS, segShare, YRS } = X;
const G6 = C.geo.fy26, G5 = C.geo.fy25, P = C.profile, geoTot = g => g.india + g.america + g.europe + g.others;
const sh = (a, t) => Math.round(a / t * 1000) / 10;
const segEb29 = k => SEGF[k].adjEbitda[2], segM29 = k => SEGF[k].adjEbitda[2] / SEGF[k].revenue[2] * 100;
const sum26 = fy26.bsrEbitda + fy26.ofiEbitda + fy26.rthEbitda;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `What LT Foods does: buys, ages, mills and brands basmati and other specialty rice for India, the US, Europe and the Gulf (89% of revenue, ~97% of segment EBITDA); organic ingredients and ready meals are the small rest`,
  blocks: [
    { p: `LT Foods (NSE: LTFOODS) is a rice company run by the Arora family, which has traded rice for more than 70 years. Each October-December it buys paddy from farmers in Punjab, Haryana and Madhya Pradesh, mills it at five Indian plants (about 2,645 tonnes a day: Bahalgarh, Mandideep, Kamaspur, Varpal, Bhikhiwind), ages the rice for 12-24 months in silos and warehouses (aged basmati cooks longer and fluffier and sells at a premium) and sells it under its own brands in 85+ countries. It sources 81% of its rice in India and 13% in Thailand (jasmine for Golden Star). The company presents three businesses. **Basmati and other specialty rice** (₹${n0(fy26.bsrRev)} cr in FY26, ${sh(fy26.bsrRev, fy26.totRev)}% of revenue, 12.3% EBITDA margin): Daawat in India (23.1% of branded basmati, 64 lakh households), Royal in the US and Canada (60%+ of US basmati imports), Golden Star (the #1 US jasmine brand), 817 Elephant, Heritage (Canada), and Daawat and Royal in the UK, Europe and the Gulf. **Organic foods and ingredients** (₹${n0(fy26.ofiRev)} cr, 5.8% margin): Nature Bio Foods and Ecopure supply organic rice, pulses, oilseeds and flours, mostly to European and American food makers, from 1.1 lakh hectares of certified farmland worked by ~80,000 farming families. **Ready-to-heat and ready-to-cook** (₹${n0(fy26.rthRev)} cr, loss-making): microwave rice and curries made in Houston, Daawat biryani kits and Kari Kari snacks. By customer location, FY26 revenue came ${sh(G6.india, geoTot(G6))}% from India, ${sh(G6.america, geoTot(G6))}% from the Americas, ${sh(G6.europe, geoTot(G6))}% from Europe including the UK and ${sh(G6.others, geoTot(G6))}% from the rest of the world, mainly the Gulf.` },
    { pair: [
      { type: 'hbar', title: 'FY26: basmati is 89% of revenue and ~97% of segment EBITDA; organic 9% and 5%; RTH loses money', unit: '% of FY26 revenue and of the sum of segment EBITDA (company basis)', x: ['Basmati: revenue', 'Basmati: EBITDA', 'Organic: revenue', 'Organic: EBITDA', 'RTH & RTC: revenue', 'RTH & RTC: EBITDA'], series: [{ name: 'Share', values: [sh(fy26.bsrRev, fy26.totRev), sh(fy26.bsrEbitda, sum26), sh(fy26.ofiRev, fy26.totRev), sh(fy26.ofiEbitda, sum26), sh(fy26.rthRev, fy26.totRev), sh(fy26.rthEbitda, sum26)], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation (segment revenue and EBITDA margins)' },
      { type: 'stacked', title: `Revenue by customer location: the Americas rose to ₹${n0(G6.america)} cr (+${Math.round((G6.america / G5.america - 1) * 100)}%), now ~48% of the total`, unit: 'Revenue by customer location (₹ crore); Europe includes the UK', x: ['FY25', 'FY26'], series: [['india', 'India'], ['america', 'Americas'], ['europe', 'Europe'], ['others', 'Rest of world']].map(([k, nm]) => ({ name: nm, values: [Math.round(G5[k]), Math.round(G6[k])], fmt: 'num' })), labels: 'all', source: 'AR FY26 note 52 (information about geographical areas)' },
    ] },
    { exhibit: { type: 'table', title: 'The three businesses (FY26 and our FY29E)', head: ['Business', 'FY26 revenue (₹ cr)', 'FY26 EBITDA', 'FY29E revenue (₹ cr)', 'FY29E EBITDA', 'What drives it'], wide: [5], rows: [
      ['Basmati & specialty rice', n0(fy26.bsrRev), `₹${n0(fy26.bsrEbitda)} cr (12.3%)`, n0(SEGF.bsr.revenue[2]), `₹${n0(segEb29('bsr'))} cr (${n1(segM29('bsr'))}%)`, 'Volume +8-12% a year (branded conversion in India, US diaspora); paddy and selling prices; freight and tariffs'],
      ['Organic foods & ingredients', n0(fy26.ofiRev), `₹${n0(fy26.ofiEbitda)} cr (5.8%)`, n0(SEGF.ofi.revenue[2]), `₹${n0(segEb29('ofi'))} cr (${n1(segM29('ofi'))}%)`, 'European food-maker demand; the shift from wholesale to selling to retailers; US countervailing duty case'],
      ['Ready-to-heat & ready-to-cook', n0(fy26.rthRev), `₹${n0(fy26.rthEbitda)} cr (−9.6%)`, n0(SEGF.rth.revenue[2]), `₹${n0(segEb29('rth'))} cr (${n1(segM29('rth'))}%)`, 'US capacity doubled in Q2FY27; breakeven at ~₹400 cr of revenue'],
      { hl: true, cells: ['**Group (EBITDA before other income)**', `**${n0(fy26.totRev)}**`, `**₹${n0(fy26.ebitda)} cr (10.6%)**`, '**{{F.sales.2|num}}**', '**₹{{F.ebitda.2|num}} cr ({{F.ebitdaMargin.2|pct}})**', 'Segment EBITDA includes other income; the group line does not'] },
    ], source: 'Q4FY26 presentation; AR FY26; GAM estimates' } },
    { callout: `**So what:** this is one business with two small options attached. Whatever happens to organic or ready meals, LT Foods' profit will be set by basmati volume, the spread between paddy bought each winter and rice sold a year or two later, and the cost of getting it to the US, the UK and the Gulf. In our FY29E numbers basmati is still ${Math.round(segShare('bsr', 2))}% of revenue.` },
  ],
};

const HI = C.history;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a family rice trader to a global rice brand: the deals were small, the share count barely moved, and every minority has now been bought out',
  blocks: [
    { p: 'LT Foods grew out of the Arora family\'s rice trading in Punjab. It built Daawat into India\'s second basmati brand behind KRBL\'s India Gate, built Royal into the leading basmati brand in North America, and used Japanese and Saudi partners to fund growth: Japan\'s Kameda Seika (Kameda LT Foods, a joint venture for rice snacks in India in which LT holds 51%) and SALIC, the Saudi state agricultural investor, which bought ~30% of the Daawat Foods subsidiary in 2020 and swapped it for 9.22% of LT Foods in 2022. Since then the company has tidied its structure. The table lists the corporate actions that changed the numbers.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['May-2020', 'SALIC buys ~29.9% of subsidiary Daawat Foods', 'Minority interest of ₹15-20 cr a year in FY21-23'],
      ['Jun-2022', HI.find(h => h.when === 'Jun-2022').event, 'Equity-accounted: Golden Star showed only as a share of profit (₹28.6 cr in FY25) and fees (₹62.9 cr in other income in FY25)'],
      ['Nov-2022', 'SALIC swaps into the parent: 2.74 cr new shares at ₹142.23 (₹390 cr raised); LT buys back the Daawat Foods stake for ₹175.8 cr', 'Shares 31.97 cr → 34.73 cr (+8.6%); minority interest falls from FY24'],
      ['Dec-2024', HI.find(h => h.when === 'Dec-2024').event, 'Nature Bio Foods minority (₹6.5 cr of FY25 profit) ends; no minorities from FY26'],
      ['May-2025', HI.find(h => h.when === 'May-2025').event, 'FY26 revenue +₹495 cr; equity-accounted share and fees fall away; ₹88 cr of intangibles and ₹60 cr of leases added'],
      ['FY26', HI.find(h => h.when === 'FY26').event, 'Small equity-accounted investments (₹3.6 cr and ₹8.1 cr)'],
      ['Jul-2025', HI.find(h => h.when === 'Jul-2025').event, 'Part of the organic cost step-up in FY26'],
      ['Feb-2026', HI.find(h => h.when === 'Feb-2026').event, 'Cheaper working-capital borrowing'],
      ['Q1FY27', HI.find(h => h.when === 'Q1FY27').event, 'No large capex announced'],
    ], source: 'AR FY26 notes 56 and 58; BSE filings; Avendus; CRISIL; Q1FY27 call; Geojit (19-Aug-2026)' } },
    { callout: '**Why it matters for valuation:** reported EPS since FY21 is on an attributable basis and the share count changed only once (+8.6% in Nov-2022, at a market price), so the forward P/E history we use is clean: no bonus or split adjustments, no large one-offs.' },
  ],
};

module.exports = { business, history };
