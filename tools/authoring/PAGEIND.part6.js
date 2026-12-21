// Page Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PAGEIND.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, AS, n0, n1, pc1, price, MULT, ALT, OWN, OWN12, rating, buyBelow, sellAbove, medTp, epsSep, sector, tpAt, sa, Q1, FY26 } = X;
const r50 = v => Math.round(v / 50) * 50;
const epsPerMargin = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares; // 100bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin
const up = t => pc1((t / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: one of India's best consumer businesses, priced about right; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** the Indian licensee of Jockey (to 2040) and Speedo: the clear leader in premium innerwear and athleisure, sold through ${n0(C.business.network.mbo)} shops and ${n0(C.business.network.ebo)} exclusive stores. EBITDA margin ${n1(sa('FY26').marginPct)}%, ROE ~50%, almost no debt, and ~80% or more of profit paid out. The weakness is growth: volume rose 5.5%, 3.9% and (in Q1FY27) ${Q1.volumeGrowthPct}% against a double-digit goal.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(X.sepNow)}x Sep-28E EPS, against a ${n1(OWN.med)}x median since 2021. The house rule (own median moved ${pc1(sector)} with listed retailers) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** Page's forward P/E was 60-100x in FY22-25 and has been ~${Math.round(OWN12.med)}x for a year. The rule lands close to that newer level only because retailers de-rated too; on the last 12 months alone the method gives ${ALT.last12}x and ~₹${n0(tpAt(ALT.last12))} (${up(tpAt(ALT.last12))}), still a HOLD. The street median is ₹${n0(medTp)} (${up(medTp)}) at ~50x; the DCF is ₹${n0(X.mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume growth of 10%+ in Q2-Q4FY27, as management says', 'Medium', 'Pieces sold each quarter (Q2FY26 base: 56.6 mn)'],
      ['Margin holds at ~22% instead of the guided 19-21%', 'Medium', 'Gross margin after the May-2026 price rise; marketing at 4-5% of revenue'],
      ['Women\'s wear and athleisure become visible growth engines', 'Medium', 'Any disclosure by category; JKY Groove roll-out'],
      ['Odisha subsidies (₹40-50 cr) start to flow', 'Medium-High', 'Subsidy income from FY27'],
      ['A lower share price', '–', `Below ~₹${n0(buyBelow)} the same target gives a BUY`],
    ], source: 'GAM Research; company calls' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Volume growth stays at 4-6%: the premium innerwear market is maturing in cities, or online brands keep the young buyer', 'Medium-High', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r50(epsPerRev * MULT.base))} a share at ${MULT.base}x`],
      ['Cotton, synthetic and wage costs rise faster than prices', 'Medium', `Each 100 bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS (~₹${n0(r50(epsPerMargin * MULT.base))} a share)`],
      ['Inventory builds again in the trade or on Page\'s books (as in FY23)', 'Medium', 'FY24 revenue fell 3% while it was run down; inventory was 73 days at Mar-26'],
      ['Licence terms change: royalty (4.9% of sales) or renewal beyond 2040', 'Low', 'The whole business rests on two licences'],
      ['Multiple falls further toward the DCF if growth disappoints', 'Medium', `Bear case ${MULT.bear}x: {{scen.bear.tp|inr}} ({{scen.bear.upside|chg}})`],
      ['Concentrated institutional ownership; promoter holding fell in FY25', 'Low-Medium', 'A few sellers can move the price'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The gap with the street is half earnings, half multiple.** Our Sep-28E EPS (₹${n1(epsSep.base)}) is ~${Math.round((1 - epsSep.base / (X.EM.tp / 50)) * 100)}% below what Emkay's target implies, and our ${MULT.base}x is seven turns below the bulls' 50x. On today's numbers the stock would be a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** two quarters of 10%+ volume growth with the margin above 21% would move our EPS toward the street's and make the stock a BUY on the same multiple. Another quarter of ~5% volume growth would take our FY27E down and push the stock toward SELL.`,
      `**Biggest swing factor:** the multiple. Each 5x of P/E is ~₹${n0(r50(5 * epsSep.base))} a share (${n1(5 * epsSep.base / price * 100)}% of the price); each 1% of revenue is ~₹${n1(epsPerRev)} of FY28E EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Pieces sold, FY26', v: `${n1(sa('FY26').volumeMn)} mn`, d: `+3.9%; Q1FY27 +${Q1.volumeGrowthPct}%; goal 10%+` },
      { k: 'EBITDA margin FY24 → FY26', v: `${n1(sa('FY24').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: 'guided 19-21%; we assume {{F.ebitdaMargin.0|pct}}' },
      { k: 'Dividends FY25 + FY26', v: `₹${n0(FY26.dpsFY25 + FY26.dps)} a share`, d: 'more than the profit of the two years' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2021: ${n1(OWN.med)}x; our multiple ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Licensee / royalty', 'Page does not own the Jockey or Speedo brands. It has the exclusive right to make and sell them in its territories and pays the owner a share of sales (4.9% in FY26).'],
      ['Pieces / volume', 'The number of garments sold in a period. Revenue = pieces × revenue per piece.'],
      ['Revenue per piece (realisation)', 'Revenue ÷ pieces sold. It moves with price increases and with the mix of cheap (socks) and dear (athleisure) products.'],
      ['MBO / EBO / LFS', 'Multi-brand outlet (a shop selling many brands, served by distributors) / exclusive brand outlet (a Jockey-only store, mostly franchised) / large-format store (a department-store chain).'],
      ['ARS', 'Auto-replenishment system: distributors are re-stocked from actual sales data instead of placing bulk orders, which cuts the stock held in the trade.'],
      ['Primary / secondary / tertiary sales', 'Page\'s sales to distributors / distributors\' sales to shops / shops\' sales to consumers.'],
      ['Athleisure', 'Casual and sports-inspired outerwear: T-shirts, track pants, shorts, leggings.'],
      ['Trade incentives', 'Discounts and schemes paid to distributors and retailers; deducted from revenue.'],
      ['Labour codes', 'India\'s four new labour laws, which widened the definition of wages; Page booked a one-time ₹35 cr charge for past-service gratuity and leave in Q3FY26.'],
      ['Exceptional item', 'A one-time gain or cost shown separately in the profit and loss account.'],
      ['Quick commerce', 'Apps that deliver in minutes from local warehouses; they buy stock outright from brands.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median P/E on the valuation date.'],
      ['Regime break', 'A lasting change in how the market prices a stock (here, from 60-100x to ~45-50x forward P/E), which makes a long-run median a weaker guide.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−4%: Covid lockdowns in the first quarter.',
  'sales@FY22': '+37%: recovery after Covid.',
  'sales@FY23': '+21%, but the trade over-stocked; margin fell to 18.3%.',
  'sales@FY24': '−3%: distributors ran stock down as auto-replenishment was rolled out.',
  'ebitdaMargin@FY25': '21.5%, up from 18.8% in FY24.',
  'ebitdaMargin@FY26': '22.0%: above the 19-21% management guides to.',
  'otherIncome@FY26': 'Net of a ₹35.0 cr one-time labour-code charge (Q3FY26); ₹63.9 cr before it.',
  'pat@FY26': '+5%: ₹764 cr after the ₹35 cr charge; EPS ₹708.3 before it.',
  'sales@Q4FY26': '+14%: volume +10.8%, the first double-digit quarter in our record (from Q1FY25).',
  'sales@Q1FY27': '+8%: volume +5.7%; about three days of invoiced sales moved to Q2.',
  'pat@Q1FY27': '−4%: gross margin down ~190 bp on input costs.',
  'sales@FY27E': 'GAM: volume +8%, revenue per piece +3.5% (two price increases in 2026).',
  'sales@FY28E': 'GAM: volume +7.5%, revenue per piece +3%.',
  'ebitdaMargin@FY27E': 'GAM: 20.7%, inside the 19-21% guidance (Q1 was 20.3%).',
};

module.exports = { risks, glossary, statementNotes };
