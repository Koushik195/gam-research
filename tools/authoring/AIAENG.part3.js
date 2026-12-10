// AIA Engineering report, part 3: volumes (mining vs cement), price and cost, the conversion bet (NGDS), and the moat.
const X = require('./AIAENG.ctx');
const { C, D, BL, n0, n1, SA, SQ, QL, A26, A25, A24, A23, Q1 } = X;
const FY = ['FY27E', 'FY28E', 'FY29E'];
const fyv = fy => SA.find(a => a.fy === fy);
const g = (a, z) => Math.round((z / a - 1) * 1000) / 10;

const volumes = {
  id: 'volumes', nav: 'Volumes', kicker: 'Segment view 1', title: 'Volumes: mining fell 22% from its FY24 peak; cement and power held up',
  blocks: [
    { p: `Mining tonnes rose from ${n0(fyv('FY22').miningVol)} t (FY22) to a peak of ${n0(A24.miningVol)} t (FY24), then fell to ${n0(A25.miningVol)} t (FY25) and ${n0(A26.miningVol)} t (FY26). Management blamed customer destocking, duties and the long trial cycle; it also said 60,000-70,000 t lost to duties had been replaced by new mines (Q3FY26 call). Cement, power and other tonnes were steadier at ${n0(fyv('FY21').otherVol)}-${n0(A26.otherVol)} t a year. Q1FY27: mining ${n0(Q1.miningVol)} t (+${n1(g(Q1.miningVolPrior, Q1.miningVol))}%), others ${n0(Q1.otherVol)} t (+${n1(g(Q1.otherVolPrior, Q1.otherVol))}%), total +${n1(g(Q1.volumePrior, Q1.volume))}%. Management: "we don't have a quarterly run rate kind of a tracking. It's annual" (Q1FY27 call).` },
    { pair: [
      { type: 'line', title: 'Mining vs other tonnes', unit: 'Sales volume (\'000 t)', x: SA.map(a => a.fy), series: [{ name: 'Mining', values: SA.map(a => Math.round(a.miningVol / 100) / 10), fmt: 'n1' }, { name: 'Cement, power, others', values: SA.map(a => Math.round(a.otherVol / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Investor presentations' },
      { type: 'column', title: 'Mining tonnes by quarter', unit: 'Tonnes', x: QL, series: [{ name: 'Mining', values: SQ.map(q => q.miningVol), fmt: 'num' }], labels: 'all', source: 'Investor presentations' },
    ] },
    { callout: `**Our forecast:** ${n0(BL.FY27E.volume)} / ${n0(BL.FY28E.volume)} / ${n0(BL.FY29E.volume)} t (+${n1(g(A26.vol, BL.FY27E.volume))}% / +${n1(g(BL.FY27E.volume, BL.FY28E.volume))}% / +${n1(g(BL.FY28E.volume, BL.FY29E.volume))}%): the Chilean order (~13,000 t a year) and the second NGDS mill carry FY27; we then assume ~20,000 t a year of new conversions. That is about half the "at least 30,000 tons" a year management targeted for FY27 in Nov-2025, and still below FY24's 297,345 t until FY28E and below ICICI Direct's ~305,000 t for FY28E. Capacity (436,000 t) is not a constraint.` },
  ],
};

const pricing = {
  id: 'pricing', nav: 'Price & cost', kicker: 'Segment view 2', title: 'Price and cost: realisation up 68% since FY21 on pass-through, mix and the rupee; the margin followed',
  blocks: [
    { p: `Product sales per kilo were ₹${n1(fyv('FY21').realisation)} (FY21), ₹${n1(fyv('FY22').realisation)} (FY22), ₹${n1(A23.realisation)} (FY23), ₹${n1(A24.realisation)} (FY24), ₹${n1(A25.realisation)} (FY25) and ₹${n1(A26.realisation)} (FY26); Q4FY26 and Q1FY27 were both ₹178. Prices move with three things: raw materials (steel scrap and ferrochrome, ~61,500 t of ferrochrome a year; AR FY26) and ocean freight, which are passed on with a lag; mix (grinding media sells at ₹100-110 a kilo, liners and castings at up to ₹300-350; Q2FY26 call); and the rupee, since ~64% of revenue is exported. Gross margin has been ~60-61% (Q1FY27 call). Management's indicative realisation is ₹160-165/kg, but it calls that "what we had shared a year and a half ago" and says "higher realization does not mean higher margin".` },
    { pair: [
      { type: 'line', title: 'Realisation per kg by quarter', unit: '₹ per kg', x: QL, series: [{ name: 'Realisation', values: SQ.map(q => q.realisation), fmt: 'n1' }], labels: 'all', min: 140, max: 190, source: 'Investor presentations (product sales / tonnes)' },
      { type: 'line', title: 'EBITDA margin: 20-23% before FY23, 25-29% after', unit: 'EBITDA margin (%, Screener basis)', x: SA.map(a => a.fy), series: [{ name: 'EBITDA margin', values: SA.map(a => a.opm), fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: `**Our forecast:** ₹${BL.FY27E.realisation} / ₹${BL.FY28E.realisation} / ₹${BL.FY29E.realisation} per kg, slightly below Q1FY27 as freight eases; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}. Management guides a 20-22% operating margin and says it is running above that; FY26's 28.5% had a rich mix of castings. The risk is that conversion selling (trials, air-freighted samples, on-site teams) keeps other expenses high, as it did in Q1FY27.` },
  ],
};

const conversion = {
  id: 'conversion', nav: 'The conversion bet', kicker: 'The growth question', title: 'The conversion bet: two proof points in a year, no volume guidance, and a "one more quarter" that keeps moving',
  blocks: [
    { p: `AIA's strategy has shifted from selling grinding media on price to selling a mill package (media, liners and its new-generation discharge system, NGDS) on throughput, power use and metal recovery, because price-led selling "was already and always creating headaches about antidumping" (Q4FY26 call). Progress so far: (1) a ₹300 cr high-chrome grinding-media order from a Chilean copper mine (Oct-2025), shipping 3,000-3,500 t a quarter, the first high-chrome presence in that market; (2) a successful NGDS and liner trial at "one of the very large mines" in South America after two years of iterations, followed at once by an order for a second mill (Q4FY26 call); (3) trials continuing in Peru (copper) and Ghana (gold), and at medium and large mills, which "could take 3 months, it could take 2 years" (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'What management has said about growth', head: ['When', 'Comment'], wide: [1], rows: [
      ['Nov-2025 (Q2FY26)', '"From next year onwards, at least 30,000 tons plus annual volume growth is what at the minimum level we are expecting or targeting"; "proper volume guidance by the end of this year"; Chilean order 12,000-15,000 t a year'],
      ['Feb-2026 (Q3FY26)', '"There is no guidance"; 75,000-80,000 t lost to duty measures over 5-7 years'],
      ['May-2026 (Q4FY26)', 'NGDS proof of concept; "a little premature to give you any volume guidance"; 800,000-1 million t forged market in gold and copper'],
      ['Aug-2026 (Q1FY27)', '"We are not giving any guidance"; "wait for one more quarter"; South America "can become a 300,000, 400,000-ton market for us"; Ghana and China plants "in a slow mode"'],
    ], source: 'Earnings call transcripts Q2FY26-Q1FY27' } },
    { callout: `**How we treat it:** the opportunity is real and AIA has the balance sheet, capacity and know-how to win it. But two orders do not make a trend, and the company has been describing the same runway for a decade while volume stayed near 260,000 t. We model steady conversions (+${n0(BL.FY29E.volume - A26.vol)} t by FY29E), not a step change; the bull case ({{scen.bull.tp|inr}}) is what a multi-mine breakthrough could be worth.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real moat in high-chrome know-how and customer qualification; exposed to duties and to cheap forged media',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Score'], wide: [1], rows: D.moat.map(r => r.map(x => String(x).replace(/Rs ?(?=\d)/g, '₹'))), source: 'GAM Research based on company calls and filings' } },
    { callout: '**Verdict:** a narrow-to-wide moat. Margins of 25-29% for four years, a ~60% gross margin and near-duopoly high-chrome know-how are the evidence. The moat protects the installed base; it has not delivered growth, because the competition AIA must beat is not Magotteaux but the cheaper forged ball, and governments that put duties on imports.' },
  ],
};

module.exports = { volumes, pricing, conversion, moat };
