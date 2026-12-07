// Kajaria Ceramics report, part 3: tiles; bathware and adhesives (and the exits); gas and Morbi; moat.
const X = require('./KAJARIACER.ctx');
const { C, D, SA, SQ, F, AS, BL, LINES, sa, n0, n1, n2, MULT, epsSep } = X;
const QV = SQ.filter(q => q.vol), f26 = sa('FY26'), f25 = sa('FY25'), f24 = sa('FY24'), CS = C.segmentsFy;
const SRC = 'Company investor updates (Q4FY25, Q3FY26, Q4FY26, Q1FY27); Q2FY26 derived from nine-month and full-year figures';
const tax = 1 - AS.taxRate[1] / 100;
const epsPerPp = F.sales[1] / 100 * tax / F.shares;
const AVG = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25'].reduce((s, y) => s + X.A.ebitda[X.A.labels.indexOf(y)] / X.A.sales[X.A.labels.indexOf(y)] * 100, 0) / 5;

const tiles = {
  id: 'seg-tiles', nav: 'Tiles', kicker: 'Segment', title: 'Tiles: volume has been slow; price did the work in 2026',
  blocks: [
    { p: `Tile volume grew from ${n1(f24.vol)} MSM in FY24 to ${n1(f26.vol)} MSM in FY26 (+3% a year) and the blended realisation fell from ₹${n0(f24.realisation)} to ₹${n0(f26.realisation)} per sq m as the company cut prices and SKUs to clear stock while merging its three sales teams ("Kajaria 2.0"). The first nine months of FY26 were flat; Q4FY26 grew 11%. After the Gulf war began in late February, Kajaria raised prices 12-17% from early March (Q4FY26 call) and Q1FY27 realisation reached ₹${n0(X.Q1.realisation)} (+11%) on volume +6%. Own plants ran close to full (FY26 production 84.6 MSM incl. subsidiaries vs 82.7 MSM of capacity), so growth has come from bought-in tiles. That is why the company has gone back to building: 10 MSM of GVT at Srikalahasti (₹210 cr, by Mar-2027) and 11 MSM at Gailpur (₹165 cr, by Apr-2027), on new 340-metre kilns that management says cost less to build and run (PL Capital call notes). We forecast tile volume of ${LINES.vol.map(n1).join(' / ')} MSM and realisation of ₹${LINES.real.map(n0).join(' / ')} per sq m for FY27-29E: tile revenue ₹${LINES.tiles.map(n0).join(' / ')} cr.` },
    { pair: [
      { type: 'stacked', title: 'Quarterly tile volume: 28-29 MSM a quarter, 33.5 in Q4FY26', unit: 'Tile sales (million sq m)', x: QV.map(q => q.q), series: [{ name: 'Own plants', values: QV.map(q => q.volOwn), fmt: 'n1' }, { name: 'Subsidiaries', values: QV.map(q => q.volSubs), fmt: 'n1' }, { name: 'Bought in', values: QV.map(q => q.volOut), fmt: 'n1' }], minLabel: 5, source: SRC },
      { type: 'column', title: 'Tile segment margin: 10.7% in FY25, 15.2% in FY26', unit: 'Tiles segment result ÷ tile revenue (%, after depreciation)', x: ['FY25', 'FY26'], series: [{ name: 'Tiles segment margin', values: [CS.FY25.tilesRes / CS.FY25.tilesRev * 100, CS.FY26.tilesRes / CS.FY26.tilesRev * 100].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 41' },
    ] },
    { exhibit: { type: 'table', title: 'Our tile build (FY26 actual, FY27-29E)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Tile volume (MSM)', n1(f26.vol), ...LINES.vol.map(n1)],
      ['growth', '+3.3%', ...BL.tileVolumeGrowth.map(g => `+${g}%`)],
      ['Realisation (₹/sq m)', n0(f26.realisation), ...LINES.real.map(n0)],
      ['growth', '−0.7%', ...BL.tileRealisationGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(g)}%`)],
      { hl: true, cells: ['**Tile revenue (₹ cr)**', `**${n0(f26.tilesRev)}**`, ...LINES.tiles.map(v => `**${n0(v)}**`)] },
    ], source: 'Company investor updates; GAM estimates' } },
    { callout: `**Why it matters:** each 1% of tile realisation in FY28E is ~₹${n0(LINES.tiles[1] / 100)} cr of revenue that falls almost straight to profit (~₹${n2(LINES.tiles[1] / 100 * tax / F.shares)} of EPS). Our FY28E assumes realisation slips 1% as gas eases; if Q1FY27's ₹${n0(X.Q1.realisation)} held, FY28E tile revenue would be ~₹${n0(LINES.vol[1] * X.Q1.realisation / 10)} cr, ${n0(LINES.vol[1] * X.Q1.realisation / 10 - LINES.tiles[1])} cr more than we model.` },
  ],
};

const adjacencies = {
  id: 'seg-others', nav: 'Bathware, adhesives & exits', kicker: 'Segment', title: 'Bathware and adhesives: small, growing, barely profitable; plywood and the UK were closed',
  blocks: [
    { p: `The Others segment (sanitaryware and faucets under the Kerovit brand, plus tile adhesives) earned ₹${n0(CS.FY26.othersRes)} cr on ₹${n0(CS.FY26.othersRev)} cr of revenue in FY26 (8.1%), up from ₹${n0(CS.FY25.othersRes)} cr (2.8%) in FY25. Bathware grew from ₹${n0(f24.bathRev)} cr in FY24 to ₹${n0(f26.bathRev)} cr in FY26 (+7% a year) and +33% in Q1FY27; management guides +35-40% for FY27. The newer Kerovit Global sanitaryware plant (Morbi, 4.5 lakh pieces, opened Mar-2024) ran at 39% in Q1FY27. In FY26 Kajaria found that the former CFO of the bathware subsidiary had embezzled ~₹20 cr over two years (₹19.8 cr loss booked); in April-2026 its board approved buying WestBridge's 15% of the bathware company for ₹50 cr, about the $10 mn WestBridge invested ~8 years earlier. Adhesives are the bright spot: ₹${n0(f24.adhRev)} cr (FY24) to ₹${n0(f26.adhRev)} cr (FY26) and ₹${n0(X.Q1.adhRev)} cr in Q1FY27 alone, with a second plant at Erode from May-2026. The exits: Kajaria Plywood (revenue ₹${n0(f24.plyRev)} cr in FY24) was closed with a ₹48.3 cr loss in FY25, and the UK showroom joint venture was shut because "it is difficult to make profit in short to medium term" (Q1FY27 update). We forecast bathware ₹${LINES.bath.map(n0).join(' / ')} cr and adhesives ₹${LINES.adh.map(n0).join(' / ')} cr for FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Bathware ₹363 cr to ₹414 cr in two years; adhesives nearly tripled', unit: 'Revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Sanitaryware & faucets', values: [f24.bathRev, f25.bathRev, f26.bathRev].map(Math.round), fmt: 'num' }, { name: 'Adhesives', values: [f24.adhRev, f25.adhRev, f26.adhRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q4FY25 and Q4FY26 investor updates' },
      { type: 'column', title: 'Plywood: ₹104 cr of revenue in FY24, closed by FY26', unit: 'Plywood revenue (₹ crore; discontinued)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Plywood', values: [f24.plyRev, f25.plyRev, f26.plyRev].map(v => Math.round(v)), fmt: 'num' }], labels: 'all', source: 'Q4FY25 and Q4FY26 investor updates; AR FY26 note 60' },
    ] },
    { callout: '**Verdict:** the adjacencies have so far cost more than they earned: ₹48 cr lost on plywood in FY25, ₹20 cr to fraud, a closed UK venture, and an 8% margin on the businesses that remain. Adhesives look like a real business (it uses the tile dealer network and needs little capital); bathware still has to prove it can earn a tile-like return.' },
  ],
};

const gas = {
  id: 'gas', nav: 'Gas & Morbi', kicker: 'The swing factor', title: 'Gas and Morbi: what moves Kajaria\'s margin',
  blocks: [
    { p: 'Tiles are fired in gas kilns, so fuel is one of the largest costs. Morbi\'s kilns (the bulk of India\'s output) buy gas from one supplier, GSPC, partly on the spot market; Kajaria buys from GAIL in the North and from city-gas distributors in the South, and uses biofuel for ~30% of fuel at its North plant (Q1FY27 and Q4FY26 calls). When gas gets dearer for everyone, Morbi, which sells on price, has to raise prices more than Kajaria, and branded tiles gain share; when gas gets cheaper, Morbi cuts prices and the gap widens again. The record: the FY23 gas spike cut Kajaria\'s margin to 13.5% because its own plants were hit too; FY26 (cheaper fuel, cost cuts) took it to 18.0%; the 2026 Gulf war hit Morbi hardest (landed gas ~₹48 to ~₹86-88/scm) and lifted Kajaria\'s Q1FY27 margin to 19.6%.' },
    { pair: [
      { type: 'line', title: 'EBITDA margin by year: down in gas spikes that hit everyone, up when Morbi is hit harder', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Quarterly EBITDA margin: 11.3% (Q4FY25) to 19.6% (Q1FY27)', unit: 'EBITDA margin (%, consolidated)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', min: 8, source: 'Screener.in' },
    ] },
    { callout: `**Sensitivity:** each percentage point of EBITDA margin in FY28E is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n2(epsPerPp)} of EPS and ~₹${n0(epsPerPp * MULT.base)} a share at our ${MULT.base}x. Our ${AS.ebitdaMargin.join(' / ')}% for FY27-29E sits inside the 18-19% guidance for FY27 and above the FY21-FY25 average (${n1(AVG)}%). If margins went back to that average, FY28E EPS would be ~₹${n0(F.eps[1] - (AS.ebitdaMargin[1] - AVG) * epsPerPp)} instead of ₹${n2(F.eps[1])}.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand and reach, but no moat in the product',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; company calls; GAM Research' } },
    { callout: '**Honest verdict:** Kajaria has a real but narrow advantage: the best-known tile brand, a national dealer network and a fuel base that is cheaper than Morbi\'s when gas is scarce. It has no moat in the product itself: a tile can be copied, and Morbi can undercut it by 20-40% in normal times. Its returns (17-24% ROCE without debt) are good, not exceptional, and they swing with gas.' },
  ],
};

module.exports = { tiles, adjacencies, gas, moat };
