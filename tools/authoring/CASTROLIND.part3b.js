// Castrol India report, part 3b: volume vs value (the litre economics) and the moat.
const X = require('./CASTROLIND.ctx');
const { C, D, SA, SQ, n0, n1, VB, volF, rplF, ebpl, YRS, F } = X;

const litre = {
  id: 'litre', nav: 'Volume, price & the litre', kicker: 'Volume vs value', title: 'Volume vs value: CY22-25 was a volume story (+4% / +6% / +8%) at flat prices; 2026 is a price story (+16-17% per litre in Q2) with volume slowing to ~5%',
  blocks: [
    { p: `Castrol does not report litres; Motilal Oswal publishes a series from company data, and the company gives growth rates on every call. On those numbers, volume fell from 213 million litres (CY18) to 166 (CY20, COVID) and has grown every year since, to ~252 in CY25 (+8%, "eight straight quarters" ahead of the market). Revenue per litre moved in two steps: +13% in CY21 and +12% in CY22 as Castrol passed on the base-oil spike, then flat at ₹227-232 for three years. 2026 is the third step: one price rise at the end of March and a second, "low double-digit", in Q2 lifted realisation ~16-17% YoY (IDBI) to ~₹267 a litre in Q2CY26, while volume growth slowed from 7-8% in Q1 to ">5%" in Q2.` },
    { pair: [
      { type: 'column', title: 'Quarterly volume (million litres): 59-66 in CY25, 68-70 in H1CY26', unit: 'Million litres (MOSL; Q2CY26 = MOSL assumption)', x: SQ.map(q => q.q), series: [{ name: 'Volume', values: SQ.map(q => q.volumeMnL), fmt: 'n1' }], labels: 'all', source: 'Motilal Oswal (5-Aug-2026), company data' },
      { type: 'column', title: 'Revenue per litre: ₹226-231 through CY25, ₹267 in Q2CY26', unit: '₹ per litre (GAM, on MOSL volumes)', x: SQ.map(q => q.q), series: [{ name: 'Revenue per litre', values: SQ.map(q => q.realisation), fmt: 'num' }], labels: 'all', highlight: 'Q2CY26', source: 'Screener.in revenue; MOSL volumes; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'Volume, price and profit per litre, CY19-CY28E', head: ['', 'Volume (mn L)', 'Volume growth', 'Revenue / L (₹)', 'Gross margin / L (₹)', 'EBITDA / L (₹)'], rows: [
      ...SA.map(a => [a.fy, n1(a.volumeMnL), `${a.volumePct > 0 ? '+' : ''}${a.volumePct}%`, n1(a.realisation), n1(a.gmPerLitre), n1(a.ebitdaPerLitre)]),
      ...YRS.map((y, i) => ({ hl: i === 0, cells: [y, n1(volF[i]), `+${VB.volume[i]}%`, n1(rplF[i]), '–', n1(ebpl[i])] })),
    ], source: 'Volumes: MOSL (company data); per-litre: AR / Screener revenue, gross margin and EBITDA ÷ volume (GAM); CY26-28E = GAM build (assumptions.volumeBuild)' } },
    { p: `**Mix within the litre.** Management ranks margins cars > bikes > commercial vehicles, with industrial lower on average. Cars (15-20% of sales) grew 7% in CY25, ~1.5x the parc, with 0W/5W synthetic grades at 18% of car oils; rural (two-thirds motorcycle oils) and premium brands grow in double digits, CV and specialty in high single digits, and industrial (~15%) fastest of all. E-commerce sales doubled in CY25. The direction of mix (synthetics, cars, premium) raises value per litre by ~1-2% a year before any price increase, which is why we model realisation +1% / +2% in CY27-28E even if some of 2026's pricing is given back.` },
    { callout: `**Our build:** volume +${VB.volume.join('% / +')}% and realisation +${VB.realisation.join('% / +')}% give revenue of ₹${F.sales.map(n0).join(' / ')} cr for CY26-28E. EBITDA per litre of ₹${ebpl.map(n0).join(' / ')} compares with ₹53-55 in CY22-25 and ₹71 in Q2CY26: we assume Castrol keeps most, but not all, of the 2026 price increases when costs ease.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand and the mechanic network are strong; cost position is weak (no refinery), and the parent owns the technology',
  blocks: [
    { exhibit: { type: 'table', title: 'Where Castrol\'s advantage comes from', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: D.moat, source: 'Company decks and calls; AR CY25; GAM' } },
    { p: 'The test of a moat is whether Castrol can raise prices without losing share. It passed in CY21-22 (realisation +26% over two years; volume back above pre-COVID by CY22) and is being tested again in 2026. It also earns ~60% on capital employed with a ~24% margin, three times Gulf Oil\'s margin. The weak points: Castrol buys base oil at market prices from the same refiners it competes with, and its brands and formulations belong to the parent, for which it pays a 2.3% royalty.' },
  ],
};

module.exports = { litre, moat, _u: { C } };
