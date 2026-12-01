// VBL report, part 2: the story in charts, what the company does, history and corporate actions.
const X = require('./VBL.ctx');
const { C, D, F, V, A, b, n0, n1, n2, pc, price, SA, SQ, BLD, real, X: MX, peMult, ST, medTp, Y25, Q2, L, nA } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const YX = [...SA.map(a => a.fy), ...F.years];
const indiaReal = [...SA.map(a => real(a.indiaRev, a.indiaVolume)), ...BLD.map(r => r.india.real)].map(v => Math.round(v * 10) / 10);
const intlReal = [...SA.map(a => real(a.intlRev, a.intlVolume)), ...BLD.map(r => r.intl.real)].map(v => Math.round(v * 10) / 10);
const STS = ST.filter(s => s.tp).slice().sort((a, c) => a.tp - c.tp);
const epsX = L.slice(L.indexOf('CY19')), epsV = M => M.fin.eps.slice(L.indexOf('CY19'));

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Volume: 425 mn cases (CY20) to 1,213 mn (CY25); International is now 31%', unit: 'Sales volume (million unit cases); CY26-28E GAM', x: ['CY20', ...YX], series: [{ name: 'India', values: [337, ...SA.map(a => a.indiaVolume), ...BLD.map(r => Math.round(r.india.vol))], fmt: 'num' }, { name: 'International', values: [88, ...SA.map(a => a.intlVolume), ...BLD.map(r => Math.round(r.intl.vol))], fmt: 'num' }], minLabel: 150, source: 'Company volume charts (Q4CY25, Q2CY26 presentations); GAM estimates' },
      { type: 'column', title: 'Quarterly volume growth: −3% in the wet Q2CY25, +20% in Q2CY26', unit: 'Consolidated volume growth, YoY (%)', x: ['Q1CY25', 'Q2CY25', 'Q3CY25', 'Q4CY25', 'Q1CY26', 'Q2CY26'], series: [{ name: 'Consolidated', values: [30.1, -3.0, 2.4, 10.2, 16.3, 19.8], fmt: 'pct' }, { name: 'India', values: [null, null, 0, 10.5, 14.4, 14.4], fmt: 'pct' }], labels: 'all', source: 'Company presentations and calls (India Q1-Q2CY25 not disclosed by quarter)' },
    ] },
    { pair: [
      { type: 'line', title: 'Revenue per case: India slipping, International rising', unit: 'Net revenue per unit case (₹), India = standalone, International = rest', x: YX, series: [{ name: 'India', values: indiaReal, fmt: 'num' }, { name: 'International', values: intlReal, fmt: 'num' }], labels: 'all', source: 'Screener standalone and consolidated; company volumes; GAM estimates CY26-28E' },
      { type: 'column', title: 'EBITDA margin: India ~26%, International ~18%', unit: 'EBITDA margin (%)', x: [...SA.map(a => a.fy), 'H1CY26'], series: [{ name: 'India (standalone)', values: [...SA.map(a => Math.round(a.indiaEbitda / a.indiaRev * 1000) / 10), Math.round((1172 + 1878) / (4501 + 5996) * 1000) / 10], fmt: 'pct' }, { name: 'International', values: [...SA.map(a => Math.round(a.intlEbitda / a.intlRev * 1000) / 10), Math.round((357 + 465) / (2073 + 2455) * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'Screener standalone and consolidated (International = consolidated less standalone)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n2(A.eps[b])} in CY25; we forecast ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}`, unit: 'EPS on today\'s ₹2 face value (₹); CY26-28E GAM', x: epsX, series: [{ name: 'EPS', values: epsV(X.M), fmt: 'n2' }], labels: 'all', source: 'Reported basic EPS restated for bonuses and splits; GAM estimates' },
      { type: 'column', title: 'CY25 other income: two-thirds was a currency gain', unit: 'CY25 other income by source (₹ crore)', x: ['Forex gain', 'Gain on liquid investments', 'Deposit interest', 'Other interest', 'Misc. and write-backs'], series: [{ name: 'Other income', values: [227.8, 80.7, 27.1, 4.6, 12.0], fmt: 'n1' }], labels: 'all', source: 'AR CY25, consolidated note 29' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(MX.byYear(2024).med)}x in 2024, ${n1(MX.rows.at(-1).pe)}x now; our ${peMult}x`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(MX.HPE.med * 10) / 10, text: `Median since Apr-2021: ${n1(MX.HPE.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (bonus/split-adjusted); reported EPS, GAM estimates CY26-27E' },
      { type: 'hbar', title: `Our {{dcf.tp|inr}} vs the street (median ₹${n0(medTp)})`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STS.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STS.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press round-ups dated to 30-Sep-2026; GAM Research' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What VBL does', kicker: 'The business', title: 'What VBL does: PepsiCo\'s bottler, distributor and cooler-placer',
  blocks: [
    { p: `A bottler turns a brand owner's concentrate into finished drinks and gets them into shops. PepsiCo owns the brands (Pepsi, Mountain Dew, 7Up, Mirinda, Sting, Slice, Tropicana, Gatorade, Aquafina), sells VBL the concentrate and pays for national advertising; VBL buys sugar, PET resin, cans and glass, runs the plants, the trucks and the coolers, and does local promotion. VBL handles 90%+ of PepsiCo's beverage volume in India (26 states, 6 union territories) and is PepsiCo's franchisee in Nepal, Sri Lanka, Morocco, Zambia, Zimbabwe, the DRC, South Africa, Lesotho and Eswatini, with distribution rights in Namibia, Botswana, Mozambique and Madagascar. It also makes PepsiCo snacks (Cheetos) in Morocco and Zimbabwe (~₹340 cr revenue in CY25) and has its own dairy-based drinks under the licensed Creambell name.` },
    { exhibit: { type: 'table', title: 'VBL at a glance (CY25 unless stated)', head: ['', 'India', 'International', 'Group'], rows: [
      ['Volume (mn unit cases)', '839', '374', '1,213'],
      ['Net revenue (₹ cr)', n0(SA.at(-1).indiaRev), n0(SA.at(-1).intlRev), n0(SA.at(-1).rev)],
      ['Revenue per case (₹)', n0(real(SA.at(-1).indiaRev, 839)), n0(real(SA.at(-1).intlRev, 374)), n0(real(SA.at(-1).rev, 1213.1))],
      ['EBITDA margin', n1(SA.at(-1).indiaEbitda / SA.at(-1).indiaRev * 100) + '%', n1(SA.at(-1).intlEbitda / SA.at(-1).intlRev * 100) + '%', n1(A.ebitdaMargin[b]) + '%'],
      ['Plants (Jun-2026)', '38', '15', '53'],
      ['Volume growth, H1CY26', '+14.4%', '+30% (incl. Twizza)', '+18%'],
    ], source: 'Q4CY25 and Q2CY26 presentations; Screener standalone/consolidated (International = consolidated less standalone)' } },
    { p: `**Product mix.** Carbonated soft drinks were 73.9% of CY25 volume, juices and other non-carbonated drinks 5.9% and Aquafina water 20.2%. Low- and no-sugar products were 59% of volume in CY25 and ~73% in H1CY26 (Pepsi Zero, reformulated Sting and Mountain Dew), which saves sugar. Faster-growing lines: value-added dairy (+40% in Q2CY26; +60-70% in Q1), Nimbooz (+30%), Tropicana in PET, and the ₹60 Adrenaline Rush energy drink. A unit case is 24 bottles of 8 ounces (5.678 litres), so pack upsizing raises reported "volume" even at the same number of bottles.` },
    { callout: '**So what:** VBL\'s economics are those of a manufacturer-distributor, not a brand owner: it earns a margin on every case it moves, but PepsiCo controls the brands, the concentrate price and the national marketing. Its edge is scale, cost and reach; its risk is that a cheaper rival (Campa) forces it to give more drink for the same ₹20.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Delhi bottler to 14 countries: territory deals, bonuses, a QIP and Africa',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['Year', 'Event', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact || '–']), source: 'AR CY25 (notes 17, 39, 50), company presentations, Screener.in' } },
    { p: 'Per-share figures in this report are on today\'s ₹2 face value: the 2021 and 2022 1:2 bonuses and the 2023 (₹10→₹5) and Sep-2024 (₹5→₹2) splits multiply old share counts by 7.5x. The Nov-2024 QIP is a real issue (4.1% dilution), so EPS before it is on the weighted share count of each year (CY24 ₹7.95, not Screener\'s ₹7.67 on year-end shares). Shares outstanding were 338.23 cr at Jun-2026.' },
  ],
};

module.exports = { narrative, business, history };
