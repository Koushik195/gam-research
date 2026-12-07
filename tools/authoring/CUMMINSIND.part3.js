// Cummins India report, part 3: one chapter per business line (power generation, distribution, industrial and exports) and
// the moat scorecard. Forecasts from assumptions.json businessLines (checked to sum to model revenue in CUMMINSIND.ctx.js).
const X = require('./CUMMINSIND.ctx');
const { C, D, F, BL, n0, n1, SA, SQ, QL } = X;
const YR = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], H = SA.filter(a => a.fy >= 'FY22');
const line = (k, kb = k) => [...H.map(a => a[k]), ...['FY27E', 'FY28E', 'FY29E'].map(y => BL[y][kb])];
const gr = (kb, y, p) => Math.round((BL[y][kb] / BL[p][kb] - 1) * 100);
const g3 = kb => `+${gr(kb, 'FY27E', 'FY26')}% / +${gr(kb, 'FY28E', 'FY27E')}% / +${gr(kb, 'FY29E', 'FY28E')}%`;
const cagr = (k, a, z) => Math.round((Math.pow(SA.find(r => r.fy === z)[k] / SA.find(r => r.fy === a)[k], 1 / (+z.slice(2) - +a.slice(2))) - 1) * 100);
const Q = C.q1fy27;

const powergen = {
  id: 'powergen', nav: 'Power generation', kicker: 'Business line 1', title: 'Power generation: data centres doubled their share in a year; the rest of the market is growing slowly',
  blocks: [
    { p: `Domestic power-generation sales grew from ₹${n0(H[0].pg)} cr in FY22 to ₹${n0(SA.at(-1).pg)} cr in FY26 (${cagr('pg', 'FY22', 'FY26')}% a year) and ₹${n0(Q.pg)} cr in Q1FY27 (+${Q.pgYoY}%). Three things drove it: CPCB IV+ prices from FY24, a construction and real-estate cycle, and data centres, which were 30-35% of the business in FY26 and ${Q.dcShareOfPg}% in Q1FY27 (${Q.dcShareOfPgQ1FY26}% a year earlier). In Q1FY27 high horsepower was ~68% of domestic power generation (PL); on MOSL's reading, non-data-centre gensets grew only single digits, which management partly put down to supply constraints.` },
    { pair: [
      { type: 'column', title: `Power generation: +${cagr('pg', 'FY22', 'FY26')}% a year FY22-26; ${g3('pg')} on our numbers`, unit: 'Domestic Power Generation sales (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Power Gen', values: line('pg'), fmt: 'num' }], labels: 'all', source: 'Q4 calls FY22-FY26; GAM estimates' },
      { type: 'column', title: 'Quarterly power generation: a record ₹1,424 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Power Gen (domestic)', values: SQ.map(q => q.pg), fmt: 'num' }], labels: 'all', source: 'Quarterly call transcripts' },
    ] },
    { p: `**Our forecast.** ${g3('pg')} in FY27-29E (₹${n0(BL.FY27E.pg)} / ₹${n0(BL.FY28E.pg)} / ₹${n0(BL.FY29E.pg)} cr; MOSL: 19% a year FY26-29). Data-centre demand stays strong (management talks of FY28-29 enquiries and customers asking for earlier deliveries), but the FY26 base is high (Q2FY26 +49%), utilisation is 70-75% and the large 78- and 95-litre engines are not yet made locally. Competition in large gensets is real: Perkins, Baudouin and others won big data-centre orders in early 2026 (Q4FY26 call).` },
    { callout: '**So what:** power generation is ~40% of sales and most of the growth. Data centres make it lumpier: a few large customers, project timing, and an energy transition that may eventually reduce diesel backup per megawatt.' },
  ],
};

const distribution = {
  id: 'distribution', nav: 'Distribution', kicker: 'Business line 2', title: 'Distribution: ~20% a year for five years; the warranty roll-off of the CPCB IV+ fleet should keep it going',
  blocks: [
    { p: `Distribution (parts, service contracts, rebuilds, retrofits) grew from ₹${n0(SA[0].dist)} cr in FY21 to ₹${n0(SA.at(-1).dist)} cr in FY26 (${cagr('dist', 'FY21', 'FY26')}% a year) and ₹${n0(Q.dist)} cr in Q1FY27 (+${Q.distYoY}%, after +26% in Q3FY26). Management blames the slower quarter on a high base and parts availability and says the business "absolutely has the potential to grow at 20%" this year and the next few. The levers: more service contracts and penetration of the installed base, engine rebuilds, emission retrofits and, from FY27-28, the gensets sold to data centres and the first CPCB IV+ fleet leaving their two-year warranty (Q1FY27 call; Citi).` },
    { pair: [
      { type: 'column', title: `Distribution sales: ${g3('dist')} on our numbers`, unit: 'Distribution sales (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Distribution', values: line('dist'), fmt: 'num' }], labels: 'all', source: 'Q4 calls FY22-FY26; GAM estimates' },
      { type: 'column', title: 'Quarterly distribution sales', unit: '₹ crore', x: QL, series: [{ name: 'Distribution', values: SQ.map(q => q.dist), fmt: 'num' }], labels: 'all', source: 'Quarterly call transcripts' },
    ] },
    { callout: `**Our forecast:** ${g3('dist')} (MOSL: 22% a year). This is the steadiest and probably most profitable part of the business (no margin split is disclosed), and the main reason we think FY24's margin step-up lasts.` },
  ],
};

const industrialExports = {
  id: 'industrial', nav: 'Industrial & exports', kicker: 'Business lines 3 and 4', title: 'Industrial and exports: cyclical, flat in FY26, and dependent on the parent\'s network',
  blocks: [
    { p: `**Industrial** sales (engines for construction, compressors, rail, mining, marine, defence) rose ${cagr('ind', 'FY22', 'FY25')}% a year in FY22-25 to ₹${n0(SA.find(a => a.fy === 'FY25').ind)} cr, then fell 1% in FY26 as construction slowed. Q1FY27 was +${Q.indYoY}% (₹${n0(Q.ind)} cr: construction ₹148 cr, rail ₹145 cr, compressors ₹52 cr, marine ₹50 cr). We model ${g3('ind')} (MOSL: 12% a year).` },
    { p: `**Exports** (₹${n0(SA.at(-1).exports)} cr in FY26, ${Math.round(SA.at(-1).exports / SA.at(-1).sales * 100)}% of sales) are below FY23's ₹${n0(SA.find(a => a.fy === 'FY23').exports)} cr. High-horsepower exports (₹${n0(SA.at(-1).hhpExp)} cr, +20%) are growing; low-horsepower exports (₹${n0(SA.at(-1).lhpExp)} cr) are hurt by the West Asia conflict (−20% in Q1FY27). Most exports go to Cummins group companies at transfer prices; the AGM approved FY27 related-party limits well above FY26 actual sales, which management calls flexibility, not an order book. We model ${g3('exp')} (MOSL: 16% a year).` },
    { pair: [
      { type: 'column', title: `Industrial: ${g3('ind')} on our numbers`, unit: 'Industrial domestic sales (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Industrial', values: line('ind'), fmt: 'num' }], labels: 'all', source: 'Q4 calls; GAM estimates' },
      { type: 'column', title: 'Exports: HHP up, LHP down', unit: 'Exports (₹ crore, standalone)', x: H.map(a => a.fy), series: [{ name: 'High horsepower', values: H.map(a => a.hhpExp), fmt: 'num' }, { name: 'Low horsepower', values: H.map(a => a.lhpExp), fmt: 'num' }], labels: 'all', source: 'Q4 calls FY22-FY26' },
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real but rented moat: the service network is Cummins India\'s own; the technology is the parent\'s',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat, source: 'GAM Research based on company calls and filings' } },
    { callout: '**Verdict:** a narrow moat. The installed base and service network are hard to copy and earn on each engine for as long as it runs. But product technology, export access and pricing of group purchases sit with Cummins Inc., which takes a growing share through royalty and support charges. Returns of ~30% ROE are sustainable; margins above 21% need pricing power that Q1FY27 showed is limited.' },
  ],
};

module.exports = { powergen, distribution, industrialExports, moat };
