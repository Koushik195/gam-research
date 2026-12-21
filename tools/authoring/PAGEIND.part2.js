// Page Industries report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./PAGEIND.ctx');
const { C, D, F, BL, build, n0, n1, pc1, sa, sq, P, FY26, Q1, SQ, shortName, revCagr } = X;
const B = C.business, I = D.industry, NW = B.network;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const real0 = BL.base.revenue * 10 / BL.base.volumeMn;

const business = {
  id: 'business', nav: 'What Page does', kicker: 'The business', title: 'Jockey in India: a licensed brand, 16 factories, 1.15 lakh shops, and 228 million pieces a year',
  blocks: [
    { p: rs(`${B.what} ${B.licence}`) },
    { p: rs(B.model) },
    { exhibit: { type: 'table', title: 'From pieces to revenue: our build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Pieces sold (mn)', n1(BL.base.volumeMn), ...build.map(r => n1(r.vol)), `+${BL.volumeGrowth.join('% / +')}%: below management's double-digit goal for FY27 (Q1 +${Q1.volumeGrowthPct}%; FY26 +${FY26.volumeGrowthPct}%)`],
      ['Revenue per piece (₹)', n1(real0), ...build.map(r => n1(r.real)), `+${BL.realisationGrowth.join('% / +')}%: price increases of ~2.5% (Jan-2026) and 2.2% (May-2026), plus mix`],
      { hl: true, cells: ['**Revenue (₹ cr, = model)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Q4FY26 call (volume); AR FY26 (revenue); GAM estimates (assumptions.json "build", checked against the model in PAGEIND.ctx.js). Revenue per piece includes ₹19.5 cr of scrap sales.' } },
    { callout: `**So what:** Page is a manufacturer and distributor of someone else's brand. It earns a ${n1(sa('FY26').marginPct)}% EBITDA margin after paying ${n1(FY26.royalty / FY26.saleOfProducts * 100)}% of sales to Jockey International. Almost all revenue is Jockey; the company gives no split by category or channel, so investors judge it on two numbers each quarter: pieces sold and revenue per piece.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Thirty years as Jockey\'s Indian licensee; no acquisitions and no new shares in our twelve-year record, one growth stall',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, rs(h.event), h.src]), source: 'Company filings as cited; Screener.in' } },
    { callout: rs(`**Impact on the numbers:** (1) There are no acquisitions, mergers or subsidiaries to adjust for, and the share count has been 1.1154 cr throughout our history, so per-share figures are clean. (2) The FY22-23 jump (revenue +37% and +21%) was partly the trade stocking up; the FY24 fall (-3%) and the slow FY25-26 were the unwinding of that plus the move to auto-replenishment. Revenue grew ${n1(revCagr('FY23', 'FY26', 3))}% a year over FY23-26 and ${n1(revCagr('FY20', 'FY26', 6))}% over FY20-26. (3) Ind AS 116 (from FY20) puts warehouse, office and store leases below EBITDA: FY26 lease payments were Rs${n1(C.cashflow.FY26.leasePrincipal + C.cashflow.FY26.leaseInterest)} cr. (4) FY26 profit carries a one-time Rs${n1(FY26.exceptional)} cr charge for the new labour codes (gratuity and leave), booked in Q3FY26; Screener shows it inside other income.`) },
  ],
};

const IND = ['PAGEIND', 'DMART', 'TRENT', 'METROBRAND', 'BATAINDIA', 'TITAN', 'GOCOLORS'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Innerwear: a ₹66,700 cr market forecast to grow ~10% a year, still moving from unbranded to branded',
  blocks: [
    { p: rs(`${I.size} ${I.drivers}`) },
    { p: rs(`**Where Jockey stands.** ${B.penetration} ${I.competition}`) },
    { exhibit: { type: 'table', title: 'Page against listed consumer and retail names (trailing, at the 30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'ROE', 'P/E (x)'], rows: IND.filter(s => P[s]).map(s => [s === 'PAGEIND' ? '**Page Industries**' : shortName(s), n0(P[s].mcapCr), n0(P[s].revenue), P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].roe != null ? P[s].roe + '%' : '–', P[s].pe > 0 ? n1(P[s].pe) : '–']), source: 'Screener.in (trailing figures at the 30-Sep-2026 close). Listed innerwear makers (Lux, Dollar, Rupa) sell mass-market products and are not in our data; brokers compare Page with branded consumer and retail names.' } },
    { callout: '**So what:** the market is large and growing, and Jockey is the premium leader with a low share of women\'s innerwear and athleisure. But a growing market did not stop Page\'s revenue from growing under 4% a year for three years. The industry gives room; it does not guarantee growth.' },
  ],
};

const QV = SQ.filter(q => q.volumeMn);
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Page? Volume says "starting to": +10.8% in Q4FY26, +5.7% in Q1FY27',
  blocks: [
    { p: rs(I.tailwind) },
    { pair: [
      { type: 'column', title: 'Volume growth by quarter: one double-digit quarter in nine', unit: 'Pieces sold, growth y/y (%)', x: QV.map(q => q.q), series: [{ name: 'Volume growth', values: QV.map(q => q.volumeGrowthPct), fmt: 'pct' }], labels: 'all', source: 'Company press releases (Aug-2024 to Aug-2026)' },
      { type: 'line', title: 'Revenue per piece: up ~3% over two years, a step up after the Jan-2026 price increase', unit: 'Revenue ÷ pieces (₹)', x: QV.map(q => q.q), series: [{ name: 'Revenue per piece', values: QV.map(q => q.revPerPiece), fmt: 'n1' }], labels: 'all', min: 210, max: 245, source: 'Screener.in quarterly revenue ÷ pieces from press releases (Q3 is seasonally high: thermals and winter wear)' },
    ] },
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Does it reach Page?', 'Evidence'], wide: [2], rows: [
      ['Unbranded to branded, mass to premium', 'Yes, slowly', `Premium leader; but volume grew only ${FY26.volumeGrowthPct}% in FY26 and ~5.5% in FY25`],
      ['Wider wardrobe (athleisure, women, kids)', 'Partly', 'Penetration 6-7% in women\'s innerwear and athleisure vs 17-19% in men\'s (management estimate); JKY Groove and character ranges are new; no category revenue disclosed'],
      ['E-commerce and quick commerce', 'Yes', 'Ranked first in men\'s and women\'s innerwear on the large platforms (management); quick commerce moving sales to outright purchase'],
      ['Lower competitive intensity', 'Yes, for now', 'Smaller and online-first brands cut spending and offline presence in the last 12-18 months (management; JM Financial)'],
      ['Clean trade stocks after ARS', 'Yes', `Page's inventory ${C.balanceMar26.inventoryDaysJun26} days at Jun-26; billing now follows what shops sell, so reported growth should track demand`],
      ['Input costs', 'Against', `Cotton and synthetics rose in Q1FY27 (gross margin ${Q1.grossMarginChangeBp} bp); only partly passed on (2.2% in May)`],
    ], source: 'Company calls and filings as cited; GAM Research' } },
    { callout: `**Our read:** the pieces for faster growth are in place (clean channel, price increases, new ranges, weaker rivals), and Q4FY26 showed what that can look like. One quarter later volume growth was back at ${Q1.volumeGrowthPct}%, with a credible but unproven explanation (about three days of sales stuck in transit). We give management part of the benefit of the doubt: volume +${BL.volumeGrowth[0]}% in FY27E against its double-digit goal.` },
  ],
};

module.exports = { business, history, industry, tailwind };
