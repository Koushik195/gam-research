// Bata India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./BATAINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, ALT, HA, POST, rating, buyBelow, sellAbove, medTp, epsSep, sector, tpAt, sa } = X;
const r10 = v => Math.round(v / 10) * 10;
const epsPerMargin = F.sales[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.shares; // 10bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a tired brand at a de-rated price; ${rating} on the rule, with a flag`,
  blocks: [
    { callout: `**What you are buying:** India's best-known footwear name and its widest network, with no debt, good cash conversion and a parent that has just installed a new CEO. Revenue has grown ~2.6% a year since FY19 and not at all since FY23 and profit before one-offs has halved since FY23. The repair (cleaner ranges, less stock, franchise roll-out, VRS, fewer vendors, more advertising, a new product line) is visible in margins and cash; it is not yet visible in sales.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(X.sepNow)}x Sep-28E EPS, the lowest in at least five years. The house rule (own median ${n1(HA.med)}x on EPS before exceptional items, moved ${X.pc1(sector)} with listed retailers) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** the rule treats Bata's fall from a 60-100x multiple to ~35x as temporary, because its peers de-rated by only ~30%. If the market has permanently re-priced Bata as a no-growth brand, the post-break window (${n1(POST.med)}x over 12 months, ${ALT.post12}x after the peers' 12-month move) gives ~₹${n0(tpAt(ALT.post12))}, the street median is ₹${n0(medTp)}, and the DCF ₹${n0(X.mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Company-store sales grow again (mid single digit) once the new range lands', 'Medium', 'Retail revenue growth in Q4FY27; full-price sell-through; management commentary on like-for-like'],
      ['Franchise roll-out accelerates towards 3,000 exclusive stores', 'Medium-High', 'Franchise store count each quarter (750 at Jun-2026)'],
      ['Gross-margin gains reach EBITDA (vendor consolidation, fewer markdowns)', 'Medium', 'EBITDA margin above 22% with advertising at 3-3.5%'],
      ['The new CEO sets a credible growth plan without big new charges', 'Medium', 'First investor communication after 1-Oct-2026'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Sub-₹1,000 segment keeps losing to value brands and the unorganised trade', 'High', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r10(epsPerRev * MULT.base))} a share at ${MULT.base}x`],
      ['Advertising stays at 3-3.5% of sales without a sales response', 'Medium', `Each 10bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS (~₹${n0(r10(epsPerMargin * MULT.base))} a share)`],
      ['New restructuring under the new CEO (store closures, VRS, write-offs)', 'Medium', 'Exceptional charges hit reported profit; our valuation is before them'],
      ['Raw-material inflation (crude-linked synthetics) and a weak rupee', 'Medium', '5-6% input inflation flagged in Q1FY27; a weaker rupee raises the US-dollar Hush Puppies liability'],
      ['Group fees rise faster than revenue', 'Medium', 'Technical fees +31% in FY26 (₹73.6 cr)'],
      ['The market never re-rates Bata (regime break holds)', 'Medium-High', `At ${ALT.post12}x (post-break window) the stock is worth ~₹${n0(tpAt(ALT.post12))}; at the street's 30x, ~₹${n0(tpAt(30))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call, and a flagged one.** Our Sep-28E EPS (₹${n1(epsSep.base)}) is in line with MOSL; our ${MULT.base}x is well above the street's 30-45x. On today's numbers the stock would be a HOLD above ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** if company-store sales are still flat after the new range (Q4FY27), the case for paying anything near Bata's old multiple falls away; we would then expect the post-break multiple (~${ALT.post12}x) to be the right anchor.`,
      `**Biggest swing factor:** the multiple. Each 5x of P/E is ~₹${n0(r10(5 * epsSep.base))} a share; each 1% of revenue ~₹${n1(epsPerRev)} of FY28E EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY19 → FY26', v: `₹${n0(sa('FY19').consRev)} → ${n0(sa('FY26').consRev)} cr`, d: '+20% in seven years; flat since FY23' },
      { k: 'EPS before one-offs FY23 → FY26', v: `₹${n1(sa('FY23').epsBeforeExceptional)} → ${n1(sa('FY26').epsBeforeExceptional)}`, d: `FY29E ₹${n1(F.eps[2])} on our numbers` },
      { k: 'Franchise stores', v: '750', d: '624 at Mar-25; +100 a year modelled' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2021: ${n1(HA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['COCO / franchise / SIS', 'Company-owned company-operated store / store owned and run by a partner selling only Bata products / shop-in-shop counter inside another retailer.'],
      ['EBO / MBO / KRO', 'Exclusive brand outlet (all Bata stores) / multi-brand outlet (independent shoe shop) / key retail outlet (a larger MBO Bata serves directly).'],
      ['ZBM', 'Zero-base merchandising: rebuilding each store\'s range from what sells there, with fewer lines.'],
      ['Like-for-like (LFL)', 'Sales growth of stores open in both periods; Bata does not disclose it.'],
      ['VRS', 'Voluntary retirement scheme: a one-time payment to factory workers who agree to leave.'],
      ['Exceptional items', 'Large one-off gains or charges shown separately in the P&L (VRS, land sale, labour codes).'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased stores on the balance sheet; rent becomes depreciation plus interest, so EBITDA excludes it.'],
      ['Licence liability (Hush Puppies)', 'Minimum royalties owed to Wolverine World Wide, booked as a US-dollar liability with a matching intangible asset.'],
      ['Technical fees / royalty', 'Payments to Bata group companies for design, sourcing, technology and the use of the Bata trademarks.'],
      ['GST', 'Goods and services tax; 5% on footwear up to ₹2,500 a pair from 22-Sep-2025 (12% before).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash, leases counted as debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median P/E on the valuation date.'],
      ['Regime break', 'A lasting change in how the market prices a stock (here, the fall from 60-100x to ~35x forward P/E), which makes a long-run median a weaker guide.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY20': '27.7%: Ind AS 116 moves store rent below EBITDA (FY19 16.7%).',
  'sales@FY21': '−44%: Covid lockdowns; net loss ₹89 cr.',
  'sales@FY23': '+45%: post-Covid recovery to ₹3,452 cr, the peak so far.',
  'pat@FY24': 'After a ₹40.9 cr VRS charge (exceptional).',
  'otherIncome@FY25': 'Includes the ₹134.0 cr Faridabad land gain (exceptional) less ₹10.8 cr VRS.',
  'pat@FY25': '₹331 cr incl. the land gain; ~₹238 cr before exceptional items.',
  'otherIncome@FY26': 'Net of ₹49.0 cr of exceptional charges (VRS ₹42.4 cr, labour codes ₹6.7 cr); ₹78.6 cr before them.',
  'pat@FY26': '₹134 cr after VRS, labour codes and a ₹22.4 cr FX loss on the licence liability; ~₹171 cr before exceptional items.',
  'otherIncome@Q1FY25': 'Includes the ₹134.0 cr land gain.',
  'sales@Q2FY26': '−4.3%: weak demand before the GST cut (22-Sep-2025).',
  'pat@Q4FY26': '₹2 cr: VRS ₹28.1 cr and a ₹22.0 cr FX loss.',
  'sales@Q1FY27': '+3.9%: volume +2.3%; e-commerce +13%; 750 franchise stores.',
  'pat@Q1FY27': '₹64 cr, +23%: lower staff cost after VRS, lower depreciation and interest.',
  'sales@FY27E': 'GAM: retail +4.5% (franchise +100 stores, ~3% price), non-retail +9%.',
  'ebitdaMargin@FY27E': 'GAM: gross-margin gains partly spent on advertising (3-3.5% of sales).',
  'pat@FY28E': 'GAM: new product range in stores from Q4FY27; no exceptional items assumed.',
};

module.exports = { risks, glossary, statementNotes };
