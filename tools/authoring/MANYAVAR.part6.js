// Vedant Fashions report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./MANYAVAR.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, AS, n0, n1, pc1, price, MULT, ALT, OWN, POST, OWN12, rating, buyBelow, sellAbove, medTp, mo, epsSep, sector, tpAt, sa, Q1 } = X;
const r10 = v => Math.round(v / 10) * 10;
const epsPerMargin = F.sales[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.shares; // 10bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb model that stopped growing, at a third of its old multiple; ${rating} on the rule, with a flag`,
  blocks: [
    { callout: `**What you are buying:** India's leading celebration-wear brand, with a ~44% EBITDA margin, no debt, ₹${n0(X.cashMar26)} cr of cash and investments and stores funded by franchisees. Revenue has grown ${n1(X.CAGR.MANYAVAR)}% a year since FY23 and EPS has fallen three years running (₹${n1(sa('FY23').eps)} to ₹${n1(sa('FY26').eps)}). Q1FY27 (SSSG ${Q1.sssgPct}%, profit +15%) and the 2027 wedding calendar point to a recovery; three years of lost productivity and a crowded category say it may be slow.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(X.sepNow)}x Sep-28E EPS, against ${n1(OWN.med)}x since 2022. The house rule (own median moved ${pc1(sector)} with listed retailers) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** the rule treats Vedant's fall from a 60-90x multiple to ~27x as temporary, because its peers de-rated by much less. If the market has re-priced Vedant for good as a low-growth brand, the post-break window (${n1(POST.med)}x since Apr-2025, ${ALT.post}x after the peers' move) gives ~₹${n0(tpAt(ALT.post))} (HOLD territory), the last 12 months (${n1(OWN12.med)}x) ~₹${n0(tpAt(ALT.last12))}, MOSL ₹${n0(mo.tp)} and the DCF ₹${n0(X.mv('dcf').value)}. The stock has also risen ~30% since the Q1 results without news.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['High-single-digit SSSG through the Nov-2026 to Mar-2027 wedding season', 'Medium', 'Q3-Q4FY27 customer sales and SSSG'],
      ['Net area growth resumes, with gross openings from Q3FY27', 'Medium-High', 'Retail area each quarter (1.77 mn sq ft at Jun-2026)'],
      ['Mohey and Twamev reach scale; value brand Diwas works online', 'Medium', 'Any disclosure of brand revenue'],
      ['Rival closures turn into share gains', 'Medium', 'SSSG ahead of wedding-date growth'],
      ['Higher payout or a buyback from the cash pile', 'Low-Medium', 'Dividend policy; board resolutions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Share keeps leaking to new ethnic-wear brands and the unorganised trade', 'Medium-High', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r10(epsPerRev * MULT.base))} a share at ${MULT.base}x`],
      ['Gross margin stays under pressure (GST, input costs of 50-150 bp, price cuts)', 'Medium', `Each 10bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS (~₹${n0(r10(epsPerMargin * MULT.base))} a share)`],
      ['Franchisee stress: more closures, higher returns or slower payment', 'Medium', 'Refund liability and receivables (₹651 cr, ~166 days) would rise first'],
      ['A weaker-than-counted wedding season or weak discretionary demand', 'Medium', 'Quarterly swings of ±20% in revenue are normal for Vedant'],
      ['Treasury income falls with interest rates or fund returns', 'Low-Medium', '~16% of PBT comes from cash and investments'],
      ['The market never re-rates Vedant (regime break holds)', 'Medium-High', `At ${ALT.post}x (post-break window) the stock is worth ~₹${n0(tpAt(ALT.post))}; at MOSL's 25x, ~₹${n0(tpAt(25))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call, and a flagged one.** Our Sep-28E EPS (₹${n1(epsSep.base)}) is ~${Math.round((epsSep.base / mo.eps.Sep28E - 1) * 100)}% above MOSL's; our ${MULT.base}x is almost twice its 25x. On today's numbers the stock would be a HOLD above ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** if SSSG falls back below ~3% in the strong Q4FY27-Q1FY28 wedding window, the growth stall is structural and the post-break multiple (~${ALT.post}x) is the right anchor; that would take the stock to about HOLD/SELL at today's price.`,
      `**Biggest swing factor:** the multiple. Each 5x of P/E is ~₹${n0(r10(5 * epsSep.base))} a share; each 1% of revenue ~₹${n1(epsPerRev)} of FY28E EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY23 → FY26', v: `₹${n0(sa('FY23').revenue)} → ${n0(sa('FY26').revenue)} cr`, d: `+${n1(X.CAGR.MANYAVAR)}% a year; FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'EBITDA margin FY23 → FY26', v: `${n1(sa('FY23').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: 'still the highest in Indian apparel' },
      { k: 'Q1FY27 same-store sales', v: `${Q1.sssgPct}%`, d: 'FY26 2.7%; Q1FY26 17.6%' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2022: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Customer sales', 'What end customers paid in Vedant\'s stores, shop-in-shops, multi-brand outlets and online, at retail prices including GST. Revenue is the part Vedant keeps after GST, franchisee commission and returns.'],
      ['EBO / SIS / MBO', 'Exclusive brand outlet (a store selling only Vedant brands, mostly franchisee-run) / shop-in-shop counter inside a department store / multi-brand outlet.'],
      ['FOFO / COFO', 'Franchisee-owned franchisee-operated store / company-owned (Vedant holds the lease) franchisee-operated store.'],
      ['SSSG', 'Same-store sales growth: sales growth of stores open in both periods.'],
      ['Wedding dates', 'Auspicious days for Hindu weddings in a period, set by the calendar; they swing demand by quarter.'],
      ['Adhik maas', 'An extra lunar month inserted in some years, in which weddings are not held.'],
      ['Refund liability / right-of-return asset', 'The value of goods expected to be returned by franchisees (taken off revenue) and the stock Vedant expects to get back.'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased stores on the balance sheet; rent becomes depreciation plus interest, so EBITDA excludes it.'],
      ['GST 2.0', 'The Sep-2025 GST change: apparel above ₹2,500 taxed at 18% (12% before).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash, leases counted as debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median P/E over the same window, on the valuation date.'],
      ['Regime break', 'A lasting change in how the market prices a stock (here, the fall from 60-90x to ~27x forward P/E), which makes a long-run median a weaker guide.'],
      ['Offer for sale (OFS)', 'Existing shareholders sell shares through the exchange; the company receives nothing.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−41%: Covid lockdowns closed stores during the wedding seasons.',
  'sales@FY22': '+86%: recovery; IPO (an offer for sale) in Feb-2022.',
  'sales@FY23': '+31%: the post-Covid wedding boom (79 wedding dates); the peak year for margins and EPS.',
  'ebitdaMargin@FY23': '49.6%: the peak; every year since has been lower.',
  'pat@FY24': 'Flat revenue (+3%), margins down 150 bp: the growth stall begins.',
  'ebitdaMargin@FY26': '43.8%: GST on most of the range rose to 18% from 22-Sep-2025; MRPs not raised in full.',
  'otherIncome@FY26': 'Treasury income ₹80 cr on ~₹1,200 cr of cash and investments (~16% of PBT).',
  'sales@Q1FY25': '−23%: only 3 wedding dates vs 23 in Q1FY24 (MOSL count).',
  'sales@Q1FY26': '+17%: 29 wedding dates vs 3; SSSG 17.6%.',
  'sales@Q2FY26': 'Off-season quarter; GST change from 22-Sep-2025.',
  'sales@Q1FY27': '+7%: customer sales +3.4% on 24 wedding dates vs 29; SSSG 3.8%.',
  'pat@Q1FY27': '+15%: lower staff and other costs; margins up despite GST.',
  'sales@FY27E': 'GAM: customer sales +5.5%, 71% kept as revenue; wedding dates return in Jan-2027.',
  'sales@FY28E': 'GAM: customer sales +8.5% on the strong Jan-Jun 2027 calendar and net area growth.',
};

module.exports = { risks, glossary, statementNotes };
