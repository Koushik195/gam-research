// Godfrey Phillips report, part 3: domestic cigarettes (volumes, realisation, the Marlboro arrangement, our forecast).
const X = require('./GODFRYPHLP.ctx');
const { C, n0, n1, n2, pc, sa, q, SQ, MB, VOL, YRS, BL, volIdx, realIdx, build, volF, realF, VOL26, REAL26, F, AS, MULT, SHARES } = X;
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const QY = [['Q1FY26', 'Q1FY25'], ['Q2FY26', 'Q2FY25'], ['Q3FY26', 'Q3FY25'], ['Q4FY26', 'Q4FY25'], ['Q1FY27', 'Q1FY26']];
const volYoy = QY.map(([a, p]) => Math.round((q(a).volume / q(p).volume - 1) * 1000) / 10);
const A26 = MB.associate;
const perVolPt = build.domCig[1] / 100, epsPerVolPt = perVolPt * (F.ebitdaMargin[1] / 100) * (1 - AS.taxRate[1] / 100) / SHARES;

const cigarettes = {
  id: 'cigarettes', nav: 'Domestic cigarettes & Marlboro', kicker: 'Core business: domestic cigarettes', title: 'Domestic cigarettes: volumes doubled in four years on share gains and Marlboro; in Q1FY27 Godfrey kept the smokers and gave up the price',
  blocks: [
    { p: `Domestic cigarettes are about two-thirds of Godfrey's net revenue and most of its profit. Volume rose from ${VOL.annual.FY22} million sticks a month in FY22 to ${VOL.annual.FY26} million in FY26 (~20% a year; +20% in FY26) while ITC, most of the legal market, grew its volumes ~3-7% a quarter in FY25-26 (JM Financial estimates, cited in our ITC report), so Godfrey gained share (CRISIL now puts it at ~19%). The AR credits Four Square (and its Crush variants) and Stellar for FY26, with Cavanders and North Pole steady; Marlboro's share of the volume is not disclosed. Net revenue per stick rose from ₹${n2(sa('FY22').realisation)} to ₹${n2(sa('FY26').realisation)}. Growth slowed to +6% in Q4FY26 as the new tax arrived, and volume fell 1.9% in Q1FY27, against ~5% for ITC.` },
    { pair: [
      { type: 'column', title: 'Volume growth: +23-27% a quarter in FY26, +6% in Q4, −2% in Q1FY27', unit: 'Domestic cigarette volume, year on year (%)', x: QY.map(z => z[0]), series: [{ name: 'Volume growth', values: volYoy, fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations (million sticks a month)' },
      { type: 'column', title: 'Domestic cigarette revenue net of excise: ₹1,677 cr → ₹4,149 cr', unit: '₹ crore (AR revenue notes less excise and cigarette exports); FY27-29E = GAM', x: [...FYS, ...YRS], series: [{ name: 'Net revenue', values: [...FYS.map(f => sa(f).domCig), ...build.domCig.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY23-FY26; GAM estimates' },
    ] },
    { h: 'How Marlboro works for Godfrey (and for Philip Morris)' },
    { p: `Marlboro is not a Godfrey brand and Godfrey does not book Marlboro's retail economics. ${C.marlboro.arrangement} The trading company earned ₹${n0(A26.profit.FY26)} cr in FY26; Godfrey's 24.8% share (₹${n0(A26.share.FY26)} cr) sits below EBITDA and arrives as dividends (₹${n0(A26.dividendReceived.FY26)} cr in FY26). Many reports describe Godfrey as a Marlboro licensee (our ITC report among them); in the accounts it is a contract manufacturer and minority partner. What that means: Godfrey benefits from Marlboro's growth twice (manufacturing volume and the associate) but does not set its price, does not own the brand, and depends on agreements whose term and pricing are not disclosed.` },
    { exhibit: { type: 'table', title: 'The Philip Morris relationship in Godfrey\'s FY26 accounts (₹ crore)', head: ['Flow', 'FY25', 'FY26', 'What it is'], wide: [3], rows: [
      ['Sales to associates (Philip Morris India Trading)', '1,421', '2,747', 'Marlboro made by Godfrey (FY26 includes the new excise from February); the one customer above 10% of revenue'],
      ['Purchases from associates', '185', '392', 'Marlboro bought back for resale in Godfrey\'s channels'],
      ['Revenue from resale of Marlboro made by the group', '258', '290', 'Included in cigarette revenue'],
      ['Share of the associate\'s profit (24.8%)', '209', '283', 'Below EBITDA; ~19% of FY26 profit'],
      ['Dividend received from the associate', '193', '258', 'Cash'],
      ['Sales to PMI-group companies abroad (mostly leaf)', '1,447', '1,362', 'Incl. AO Philip Morris Izhora (Russia) ₹345 cr in FY26'],
      ['Purchases from PMI-group companies', '332', '435', 'Materials and other goods'],
      ['Technical services fee and royalty paid to PMI', '18', '21', 'Inside other expenses'],
    ], source: 'AR FY26 standalone note 46.2 (related parties), consolidated notes 9.1, 27 and 45, and AOC-1' } },
    { h: 'Our domestic cigarette forecast' },
    { exhibit: { type: 'table', title: 'Volume × realisation', head: ['', 'FY26', ...YRS], rows: [
      ['Volume growth', '+20%', ...BL.volumeGrowth.map(v => `${v > 0 ? '+' : ''}${v}%`)],
      ['Volume (million sticks a month)', n0(VOL26), ...volF.map(n0)],
      ['Net realisation per stick growth', '+3.9%', ...BL.realisationGrowth.map(v => `${v > 0 ? '+' : ''}${v}%`)],
      ['Net realisation per stick (₹)', n2(REAL26), ...realF.map(n2)],
      { hl: true, cells: ['**Domestic cigarette revenue (₹ cr)**', `**${n0(sa('FY26').domCig)}**`, ...build.domCig.map(v => `**${n0(v)}**`)] },
      ['Growth', '+24%', ...build.domCig.map((v, i) => pc((v / (i ? build.domCig[i - 1] : sa('FY26').domCig) - 1) * 100))],
    ], source: 'GAM estimates; FY26 from the AR revenue note and decks' } },
    { p: `**Why these numbers.** FY27E: Q1 volume was 1,866 million a month (−1.9%); we expect the May price round and any later ones to cost more volume, against a tough Q3 comparison (2,190 million in Q3FY26), so −4.5% for the year (~1,911 million). Realisation was ~₹1.58 a stick in Q1 (−8%); we assume ~₹1.64 / 1.72 / 1.78 in Q2-Q4 as increases land, −2.7% for the year. FY28E: +3% volume on a lower base and +7% realisation (a full year of FY27's increases; ICICI Direct estimated ITC needed 12-13% more after Q1). FY29E: +4% / +5%. We do not assume the FY22-26 share gains continue at that pace. Each 1% of FY28E volume is ~₹${n0(perVolPt)} cr of revenue and ~₹${n1(epsPerVolPt)} of EPS at our margin (~₹${n0(epsPerVolPt * MULT.base)} a share at ${MULT.base}x).` },
    { callout: '**Our view:** Godfrey\'s brands have shown they can take share; the FY22-26 volume record is real. But the Feb-2026 tax change turns the question from "how fast can it grow" into "how much price can it take", and here Godfrey moves after ITC and alongside illicit packs. Choosing volume over price in Q1 was sensible; it also means FY27 profit carries the cost.' },
  ],
};

module.exports = { cigarettes, _u: { volIdx, realIdx, SQ } };
