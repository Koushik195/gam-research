// Redington report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./REDINGTON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, pc, price, MULT, HB, rating, buyBelow, sellAbove, medTp, MN, IC, epsSep, tpAt, sa, Q1, SENSV, sepNow, FY26 } = X;
const r5 = v => Math.round(v / 5) * 5;
const epsPerMargin = F.sales[1] * 0.0001 * (1 - AS.taxRate[1] / 100) / F.shares; // 1bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin
const noMove = SENSV.find(s => /No sector/.test(s.k)), ownMv = SENSV.find(s => /own five-year/.test(s.k));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run distributor at the top of a price-led boom; ${rating} on the rule, and on its own history too`,
  blocks: [
    { callout: `**What you are buying:** the leading technology distributor in India and the Middle East, with ~18-22% ROCE on a ~2% EBITDA margin, no promoter and a clean audit. Q1FY27 was its best quarter (attributable profit ₹${Q1.pat} cr, +77%) on premium phones, pricier PCs, data-centre deals and cloud. Against that: Apple is ~31% of revenue, free cash flow after interest is negative while it grows, credit provisions jumped in FY26 and Arena still loses money.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(sepNow)}x Sep-28E EPS, against ${n1(HB.med)}x over the last five years. The house rule (own median moved ${X.REF.f5.pe}% with the IT set) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** the IT set's de-rating is about IT services, not distribution; **the value we would underwrite is ~₹${n0(noMove.v)}** (${noMove.m}x, Redington's own median with no sector move), which is still ${pc(noMove.up)} vs the price, i.e. still a SELL. Only if the market's re-rating of Redington (${n1(X.OWN.cur)}x trailing vs ${n1(X.OWN.med)}x five-year median) is permanent does the stock look fair (~₹${n0(ownMv.v)}); the brokers argue exactly that (MNCL ₹${n0(MN.tp)}, ICICI Direct ₹${n0(IC.tp)}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['SSG and TSG lift the group EBITDA margin structurally above ~2.2%', 'Medium', 'Gross margin and EBITDA margin by quarter; SSG share of revenue (17% in Q1FY27)'],
      ['Revenue growth holds above 15% after component prices stop rising', 'Low-Medium', 'ESG units vs revenue; channel inventory'],
      ['Arena sold or closed without a large further loss', 'Medium', 'Board announcements'],
      ['Working capital stays near 32 days without more factoring', 'Medium', 'Quarterly working-capital days and factoring cost'],
      ['A price fall that brings the stock below ~₹' + n0(buyBelow), 'n/a', 'At our target, BUY below ~₹' + n0(buyBelow)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Memory and component prices fall; channel destocks', 'Medium', `Each 1% of FY28E revenue ≈ ₹${n2(epsPerRev)} of EPS (~₹${n0(r5(epsPerRev * MULT.base))} a share at ${MULT.base}x)`],
      ['Margin slips (large deals, price competition, rebate shortfalls)', 'Medium', `Each 1bp of EBITDA margin ≈ ₹${n2(epsPerMargin)} of FY28E EPS; 10bp ≈ ₹${n1(epsPerMargin * 10)}`],
      ['Credit losses (Middle East, government receivables)', 'Medium', `FY26 provisions ₹${n0(FY26.receivableProvisions)} cr ≈ ₹${n1(FY26.receivableProvisions * 0.75 / X.SH_CR)} of EPS after tax`],
      ['Apple or another top brand changes its channel', 'Low-Medium', 'Apple ~31% of revenue; a lost or narrowed mandate would cut growth sharply'],
      ['West Asia crisis lasts; Saudi/UAE demand weak', 'Medium', 'ROW ~40% of revenue'],
      ['Arena losses widen or need more write-downs', 'Medium', 'Redington share of Q1 loss ₹31 cr; FY26 impairment ₹75 cr after minorities'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call.** Our Sep-28E EPS (₹${n1(epsSep)}) is not far from the street's; the difference is the multiple: ${MULT.base}x (rule) or ${noMove.m}x (own median, our underwriting value) against the brokers' 12-16x. At our target the stock would be a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** evidence that the margin is moving up with SSG/TSG (EBITDA margin sustainably above ~2.2%) while growth stays in the teens once prices normalise; that would justify a multiple above the old 8-11x range.`,
      `**Biggest swing factor:** the multiple. Each 1x of P/E is ~₹${n0(r5(epsSep))} a share.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(X.A.sales[X.b])} cr`, d: `+${n1(X.CAGR5)}% a year since FY21` },
      { k: 'EBITDA margin FY26', v: `${n2(X.A.ebitdaMargin[X.b])}%`, d: 'FY22 2.9%' },
      { k: 'Free cash flow Q1FY27', v: `₹${n0(X.CF.Q1FY27.fcf)} cr`, d: 'after capex and interest' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `own median since 2021: ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Distributor', 'A wholesaler that buys from brands and sells on credit to resellers, earning a small spread plus rebates.'],
      ['SISA / ROW', 'Singapore, India and South Asia / Rest of the World (Middle East, Turkey, Africa): Redington\'s two reported segments.'],
      ['Arena', 'Arena Bilgisayar, Redington\'s Turkish subsidiary (49.4% owned, consolidated).'],
      ['ESG / TSG / SSG / MSG', 'End-point (PCs, print) / Technology solutions (servers, storage, networking) / Software solutions (cloud, licences, security) / Mobility (phones).'],
      ['Supplier rebates (back-end income)', 'Payments from brands for hitting volume or other targets; estimated at each period-end and deducted from the cost of goods.'],
      ['Working-capital days', 'Stock plus receivables less payables, expressed in days of revenue.'],
      ['Factoring', 'Selling receivables to a bank for cash before the customer pays; the cost is an expense and the receivable leaves the balance sheet.'],
      ['Non-controlling interests (minorities)', 'The share of a subsidiary\'s profit or loss that belongs to its outside shareholders (50.6% of Arena).'],
      ['Exceptional items', 'One-off gains or losses shown separately: the FY25 Paynet sale gain and the FY26 Arena trade-name impairment.'],
      ['Ind AS 29', 'Accounting for subsidiaries in hyperinflationary economies (Turkey).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median P/E on the valuation date.'],
      ['Regime break', 'A lasting change in how the market prices a stock, which makes a long-run median a weaker guide.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+11%: Covid-era demand for PCs and devices; working capital released (operating cash ₹3,497 cr).',
  'ebitdaMargin@FY22': '2.9%: supply shortages lifted distributor margins; the peak.',
  'sales@FY23': '+27%: post-Covid demand and price rises; operating cash flow −₹3,234 cr as stock was rebuilt.',
  'pat@FY24': 'Margin back to ~2.2%; Arena and Middle East weaker.',
  'otherIncome@FY25': 'Includes the ₹626 cr Paynet sale gain (exceptional; ₹265 cr after minorities and tax).',
  'otherIncome@FY26': 'Includes the ₹152 cr Arena trade-name impairment (exceptional).',
  'ebitdaMargin@FY26': '1.97%: large low-margin deals, ₹220 cr of receivable provisions, Arena EBITDA loss.',
  'sales@Q1FY27': '+35%: India +63% (phones, PCs at higher prices, data centres, cloud).',
  'pat@Q1FY27': 'Attributable ₹486 cr (+77%); outside holders took ₹33 cr of Arena\'s loss.',
  'sales@FY27E': 'GAM: SISA +36%, Middle East/Africa +12%, Arena −40%.',
  'sales@FY28E': 'GAM: growth halves as component-price rises stop.',
};

module.exports = { risks, glossary, statementNotes };
