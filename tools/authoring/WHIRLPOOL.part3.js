// Whirlpool of India report, part 3: products and Elica (one reported segment), the parent's exit (stake, licences,
// open-offer arithmetic) and the competitive-advantage scorecard.
const X = require('./WHIRLPOOL.ctx');
const { C, D, F, A, b, n0, n1, n2, price, shares, Q1, FY26, MULT } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const E = C.elica, ef = E.fin, PA = C.parent, LI = C.licences;
const SG = require('../../data/raw/WHIRLPOOL/research/segments.json'), SQ = SG.quarterly, QL = SQ.map(q => q.q);
const yoy = SQ.map((q, i) => (i >= 4 ? Math.round((q.rev / SQ[i - 4].rev - 1) * 1000) / 10 : null)).slice(4);

const products = {
  id: 'products', nav: 'Products & Elica', kicker: 'The business lines', title: 'One reported segment: refrigerators carry the profit, washers gain share, ACs add revenue, Elica adds margin',
  blocks: [
    { p: `Whirlpool of India reports a single segment (home appliances), so the product picture comes from the annual report's product shares and management's commentary. **Refrigerators** (${C.business.mixFy26.refrigerators}% of FY26 standalone sales, down from ${C.business.mixFy25.refrigerators}%) are the historic profit engine: No. 1 by volume in direct-cool models sold through multi-brand outlets, weaker in frost-free, and absent above 500 litres until the four-door Luxuriem (₹245 cr Pune line) launched in Aug-2026. FY26 was hard: an early monsoon shrank the market and the January 2026 energy norms forced a full model changeover. **Washing machines** (${C.business.mixFy25.washers}% to ${C.business.mixFy26.washers}%) are where Whirlpool is winning: semi-automatic share +100bp in Q1FY27, front-load volumes +80% to ~5% share, while top-load lost share to new low-price entrants. **Air conditioners** (${C.business.mixFy25.ac}% to ${C.business.mixFy26.ac}%) grew 40% in FY26 and 50% in Q1FY27 from a small base; they are outsourced and earn less than refrigerators and washers, and management promises "responsible" growth (margin per unit up ~10% a year).` },
    { pair: [
      { type: 'column', title: `Revenue growth by quarter: −4% in Q2FY26, +${n1(Q1.revenueYoY)}% in Q1FY27`, unit: 'Revenue growth, year on year (%)', x: QL.slice(4), series: [{ name: 'Consolidated revenue', values: yoy, fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'stacked', title: 'Product mix: ACs and washers up, refrigerators down', unit: '% of standalone turnover', x: ['FY25', 'FY26'], series: [{ name: 'Refrigerators', values: [C.business.mixFy25.refrigerators, C.business.mixFy26.refrigerators], fmt: 'pct0' }, { name: 'Washing machines', values: [C.business.mixFy25.washers, C.business.mixFy26.washers], fmt: 'pct0' }, { name: 'Air conditioners', values: [C.business.mixFy25.ac, C.business.mixFy26.ac], fmt: 'pct0' }, { name: 'Other', values: [C.business.mixFy25.other, C.business.mixFy26.other], fmt: 'pct0', color: '#8a8f98' }], source: 'AR FY25 and FY26 (BRSR)' },
    ] },
    { h: 'Elica India: the best business in the group' },
    { p: `Elica India makes kitchen hoods, hobs and built-in appliances and is run by Pralhad Bhutada, who built the brand in India. Turnover was ₹${n0(ef.FY24[0])} cr in FY24, ₹${n0(ef.FY25[0])} cr in FY25 and ₹${n0(ef.FY26[0])} cr in FY26, with profit before tax of ₹${n0(ef.FY26[1])} cr (${n1(ef.FY26[1] / ef.FY26[0] * 100)}%), more than double the group margin. Growth accelerated to +30-32% in Q4FY26 and +26% in Q1FY27, and unlike refrigerators its prices have kept up with costs. It pays Elica S.p.A. a brand royalty (₹${n0(20)} cr in FY26). Whirlpool paid ₹${n0(424.8 + 166.6 + 58.6)} cr in cash for the 51% it bought between 2021 and 2026. **It is not listed:** the stake is a wholly owned subsidiary inside the consolidated accounts, so it is valued inside our P/E, not separately.` },
    { exhibit: { type: 'table', title: 'Our revenue and margin build (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', ...[9, 10, 11].map(i => n0(A.sales[i])), ...F.sales.map(n0)],
      ['  growth', ...[9, 10, 11].map(i => n1((A.sales[i] / A.sales[i - 1] - 1) * 100) + '%'), ...F.salesGrowth.map(v => n1(v) + '%')],
      { hl: true, cells: ['**EBITDA**', ...[9, 10, 11].map(i => `**${n0(A.ebitda[i])}**`), ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['  margin', ...[9, 10, 11].map(i => n1(A.ebitda[i] / A.sales[i] * 100) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')],
      ['Memo: Elica India turnover / PBT', `${n0(ef.FY24[0])} / ${n0(ef.FY24[1])}`, `${n0(ef.FY25[0])} / ${n0(ef.FY25[1])}`, `${n0(ef.FY26[0])} / ${n0(ef.FY26[1])}`, 'n.m.', 'n.m.', 'n.m.'],
      ['Memo: e-waste expense', '45', '84', '147', 'in margin', 'in margin', 'in margin'],
    ], source: 'Screener.in; AR FY24-FY26 (AOC-1, e-waste note); GAM estimates. We forecast the group, not each product line, because no line is reported.' } },
    { callout: `**Our forecast in one line:** revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (industry growth plus share gains in washers and ACs, price increases and Elica); EBITDA margin {{F.ebitdaMargin.0|pct}} in FY27E (Q1 was ${n1(Q1.ebitdaMargin)}% in the strongest quarter, and management expects a "very challenging" Jul-Sep), {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E. Each point of FY28E margin is ~₹${n1(F.sales[1] * 0.01 * 0.745 / shares)} of EPS.` },
  ],
};

const ev = PA.events;
const offer26 = 0.26 * shares; // crore shares in a mandatory open offer
const parent = {
  id: 'parent', nav: 'The parent\'s exit', kicker: 'Ownership overhang', title: 'Whirlpool Corp is leaving: 75% to 39.76% in two years, a failed private-equity sale, and a "control transaction" in the works',
  blocks: [
    { p: `Whirlpool Corporation, the US parent, held 75% through Whirlpool Mauritius until February 2024. Needing cash to cut its own debt, it sold 24% in a block in Feb-2024, announced in Jan-2025 that it would go down to ~20%, ran a private-equity process in 2025 that ended when Advent and the parent could not agree a price (reported Dec-2025), and sold another 11.24% on the market in Nov-2025 at ~₹1,045. Since then it has accounted for its 39.76% as an associate and said it would "retain that position" for now (Jan-2026). On 22-Sep-2026 it told the company it "continues to explore selling shares to a third party" in a "control transaction" with "more than one potential counterparty"; CNBC reported a sale of the whole stake to "large investors and a multinational consumer durables company". The company said it is not a party and knows no price or terms. **On ${X.ASOF_TXT} there was no signed deal, no named buyer, no price and no open offer.**` },
    { exhibit: { type: 'table', title: 'The parent\'s sell-down, event by event', head: ['Date', 'What happened', 'Parent\'s stake'], wide: [1], rows: ev.map(e => [e[0], rup(e[1]), e[2]]), source: 'Whirlpool Corp 8-K filings (20-Feb-2024, 28-Nov-2025), Q4-2025 release (28-Jan-2026) and Jun-2026 10-Q; company filings (16-Oct-2025, 24-Sep-2026); Business Today, Upstox, Outlook Business, 5paisa (dates in the research file)' } },
    { h: 'What a control sale would mean for minority shareholders' },
    { p: `Under SEBI's takeover rules a buyer who crosses 25% must offer to buy at least another 26% from the public (${n2(offer26)} cr shares, ~₹${n0(offer26 * price)} cr at the ${X.ASOF_TXT} price), at no less than the price paid to the parent and the recent market average. So a control sale gives public shareholders a priced exit for part of their holding. The only price ever reported for such a deal was the failed Advent proposal (Nov-2025): up to ₹9,683 cr for 57%, about ₹1,339 a share, when the stock traded at ~₹1,250-1,400. Since then the Q1FY27 EBITDA margin has fallen to 5.1% (8.7% a year earlier) and the share price is about a third lower. A sale could also go the other way: another discounted market sale (as in Feb-2024 and Nov-2025, at discounts of up to ~14%) would add supply and likely hit the price.` },
    { exhibit: { type: 'table', title: 'Four ways the overhang could end', head: ['Path', 'What it means for the stock', 'Signals on 30-Sep-2026'], wide: [1, 2], rows: [
      ['Strategic buyer (a global or Indian appliance maker)', 'Open offer for 26%; a buyer could add scale, sourcing and products, but might also change the brand or licences over time', '"Multinational consumer durables company" named as a bidder in press reports (unverified)'],
      ['Financial buyer (private equity)', 'Open offer for 26%; focus on margins and cash use', 'Advent talks collapsed over price in Dec-2025'],
      ['Market sales down to ~20%', 'Discounted blocks; supply weighs on the price; no offer for minorities', 'The original plan (Jan-2025); Nov-2025 sale at a ~14% discount'],
      ['The parent stays at 39.76%', 'An associate with significant influence; overhang persists', 'Jan-2026: "we will retain that position" for now; Jun-2026 10-Q: not held for sale'],
    ], source: 'GAM Research; sources as above' } },
    { h: 'The licences: the business is protected, the cost rises over time' },
    { exhibit: { type: 'table', title: 'Agreements with Whirlpool Corp (signed 16-Oct-2025)', head: ['Agreement', 'Terms', 'What it means'], wide: [1, 2], rows: [
      ['Brand licence', rup(LI.brand), `FY26 royalty ₹${n1(LI.royaltyHistory.FY26[0])} cr (${n2(LI.royaltyHistory.FY26[1])}% of standalone sales). The step-up to 1.5% from year 8 adds ~0.5% of sales: ~₹50 cr a year at FY29E sales, ~7% of EBITDA. No change-of-control clause`],
      ['Technology licence', rup(LI.technology), `FY26 fee ₹${n1(LI.techFee.FY26)} cr; rises to 0.65% of sales from FY30`],
      ['R&D services and transition', rup(LI.services), 'At cost plus 18% the services earn ~15% of their revenue (~₹25-30 cr of EBITDA); guaranteed only to Mar-2029'],
    ], source: 'Company disclosure to NSE (16-Oct-2025); AR FY26 (royalty and know-how fees); Q1FY27 call' } },
    { callout: '**So what:** the licences remove the worst risk of a parent exit (losing the brand) for 30 years, and the company can end the brand licence on six months\' notice. The cost is a royalty that steps up from 1% to 1.5% of major-appliance sales and services income that is guaranteed only to Mar-2029. The stake is the bigger question for the price: the market now treats every report of a buyer as a possible open offer (+20% on 23-Sep-2026) and every market sale as supply (−11% on 27-Nov-2025).' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A narrow moat: brand, distribution and product engineering, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.source, rup(m.evidence), m.verdict]), source: 'AR FY26; Q4FY26 and Q1FY27 calls; LG Electronics India AR FY26 (market shares); GAM Research' } },
    { callout: `**Honest verdict:** Whirlpool is a well-known brand with good engineering and a strong position in mass refrigerators and washers, plus a cash pile that lets it fight. That is a narrow moat: it protects volume, not price. The margin history (11-12% in FY18-FY20, 5.6-6.9% since FY22) and management's own words ("having volumes does not guarantee you profits, but not having volumes almost certainly guarantees failure") say the industry sets its prices. We see no moat that justifies paying for a return to FY20 margins.` },
  ],
};

module.exports = { products, parent, moat };
