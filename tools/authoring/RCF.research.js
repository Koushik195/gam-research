// RCF report, part B: merges RCF.part2-6.js (built on RCF.ctx.js) and adds the cover, verdict, glossary and
// statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Prose numbers come from research/company.json,
// deep.json, segments.json and the built model; forecast and valuation figures are live tokens ({{...}}).
const X = require('./RCF.ctx');
const P2 = require('./RCF.part2'), P3 = require('./RCF.part3'), P4 = require('./RCF.part4'), P5 = require('./RCF.part5'), P6 = require('./RCF.part6');
const { F, V, A, AS, n0, n1, n2, price, sh, rating, buyBelow, sellAbove, ruleText, FM, peMult, epsSep28, Q1, A26, b, BS, ttmEps, icPt, fertPt, netDebtExTfl26, tpRaw, upRaw, pc1, mcap } = X;

const cover = {
  headline: 'One war-time quarter, a permanent norm cut and a rising debt bill: initiate with SELL',
  lead: `RCF is the Government's 75%-owned urea maker in Maharashtra. It looks cheap at ${n1(price / ttmEps)}x trailing earnings, but those earnings hold a ₹300 cr chemicals quarter earned on war-time ammonia prices, ₹77 cr of old freight claims and a ₹45 cr land gain, while a backdated cut in Thal's energy norm has taken ~₹133 cr a year out of urea profit. Underneath, FY26 earned about ₹5 a share, and ₹4,700 cr of debt-funded projects add interest and depreciation before they add profit. We forecast EPS of ₹{{F.eps.1|n1}} in FY28E and value it at ${peMult}x Sep-28E EPS: {{dcf.tp|inr}}, {{dcf.upside|chg}}.`,
  arguments: [
    { h: 'The profit is the chemicals, and the chemicals are at a peak', p: `Industrial chemicals are 9% of revenue and earned ₹${n0(Q1.segments.icEbit)} cr in Q1FY27 (42% margin) against ₹${n0(A26.icEbit)} cr in all of FY26. Ammonia went from ~US$330 to ~US$800 a tonne and was back near US$600 by end-July. We assume 20% from FY28E, close to the six-year median; each point is ~₹${n1(icPt)} of EPS.` },
    { h: 'The Government took back the urea gain', p: `Thal's energy norm was cut from 6.200 to 5.984 Gcal a tonne from 1-Apr-2025: a ₹171.54 cr charge in Q1FY27 and ~₹133 cr a year gone. Fertilisers earned ~₹${n0(A26.fertAdjEbit)} cr in FY26 on the new norm, 0.9% of revenue. A fixed-cost revision is pending but not promised; we do not assume it.` },
    { h: 'Debt-funded projects come first', p: `NPK plant ₹1,494 cr, ammonia revamp ₹1,308 cr, phosphoric acid ₹865 cr (if approved) and ₹1,068 cr still owed to the Talcher coal-to-urea venture, against a ₹${n0(mcap)} cr market value and net debt of ₹${n0(netDebtExTfl26)} cr. Interest rises from ₹293 cr to ₹${AS.interest[2]} cr by FY29E on our numbers. Ten-year median ROCE is 8%.` },
    { h: 'No one to speak for minorities', p: 'Institutions own under 3%; no broker covers the stock; there have been no earnings calls since January 2023. The board lacked independent directors for part of FY26 and the exchanges have fined RCF ₹2.43 cr since 2021 for it. The Government can sell shares at any time and decides the norms, the projects and the payout.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the chemicals margin after ammonia fell from its May peak, and Kharif trading sales from the ₹515 cr of stock built in Q1.',
    'Urea fixed-cost revision: ICRA says the Government is working on it; a notification would be the main upside risk to our view.',
    'West Asia conflict and gas: Brent was US$102.59 on 29-Sep-2026; a ceasefire would lower ammonia prices and gas costs together.',
    'Thal NPK plant, due March 2027; a board decision on the ₹865 cr phosphoric acid plant; up to ₹1,100 cr of new bonds approved in August 2026.',
    'Talcher Fertilizers, expected by December 2027, and RCF\'s remaining ₹1,068 cr of equity; any government offer for sale.',
  ],
};

// ---------------------------------------------------------------- Verdict
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: thin regulated returns, a borrowed boom, and bills to pay',
  blocks: [
    { callout: '**What you are buying:** two old gas-based fertiliser complexes that make 21 lakh tonnes of urea at a return the Government sets, a small chemicals business that earns well when ammonia is scarce, a large trading book, ₹4,100 cr of debt, and a fifth of an unfinished ₹19,000 cr coal-to-urea plant. The Government owns 75% and makes the decisions.' },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(price / ttmEps)}x trailing EPS and ${n2(X.pbNow)}x book, but ${n1(price / epsSep28)}x our Sep-28E EPS of ₹${n2(epsSep28)}. On the method the published fertiliser reports use and our numbers the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}); unrounded, ₹${n2(tpRaw)} (${pc1(upRaw)}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Urea fixed-cost revision large enough to offset the norm cut', 'Medium', `Department of Fertilizers notification. Each ₹100 cr a year is ~₹${n1(100 * 0.73 / sh)} of EPS and ~₹${n0(100 * 0.73 / sh * peMult)} a share at ${peMult}x`],
      ['Chemicals margin holds above 25% into FY28', 'Low-medium', `Ammonia above ~US$600 a tonne; Q2-Q3FY27 segment results. Each point is ~₹${n1(icPt)} of EPS`],
      ['Capex scaled back or Talcher equity capped', 'Low', 'Board decisions on phosphoric acid; Talcher funding calls'],
      [`A much lower price: below ~₹${n0(sellAbove)} (HOLD) or ~₹${n0(buyBelow)} (BUY) on our target`, 'Low', 'The 12-month low is ₹109; book value is ₹93 a share'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Risks to our SELL (upside) and what would make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Upside: the conflict keeps ammonia and nitric acid tight for another year', 'Medium', 'FY28E EPS ₹{{scen.bull.eps.1|n1}}; bull case {{scen.bull.tp|inr}}'],
      ['Upside: the market keeps valuing RCF on trailing EPS or on book', 'Medium', `At book value the stock is ₹93; at 13.5x trailing EPS it is ₹${n0(13.5 * ttmEps)}. Government-company shares have traded above earnings-based value for long spells since 2023`],
      ['Upside: fixed-cost revision or new subsidy support for old urea plants', 'Medium', 'Could add ₹1-3 of EPS; not in our numbers'],
      ['Downside: ammonia back to pre-war prices by early 2027', 'Medium', 'Chemicals at 17%; bear case {{scen.bear.tp|inr}}'],
      ['Downside: subsidy paid late as the budget runs short', 'Medium', 'Each ₹1,000 cr of delayed subsidy is ~₹75 cr of interest a year, ~₹1 of EPS'],
      ['Downside: Talcher delay or cost overrun; a further norm cut from April 2028', 'Medium', 'More equity, more debt; the ammonia revamp\'s saving passed to the Government'],
      ['Downside: government offer for sale', 'Low-medium', 'Supply of shares into a retail-held stock'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating does not depend on the multiple.** Readings of the house rule give 13.5x to 19.5x (₹50-75); a HOLD at today's price would need ~${n1(price * 0.95 / epsSep28)}x Sep-28E EPS. It depends on the earnings: if FY28E EPS were ₹7-8 (the trailing level) the stock would be fairly valued.`,
      `**Biggest swing factors:** the chemicals margin (~₹${n1(icPt)} of EPS a point) and the fertiliser margin (~₹${n1(fertPt)} of EPS a point; a fixed-cost revision would show here).`,
      '**What we could be wrong about:** we have no management guidance and no broker work to test our numbers against, RCF\'s results swing by ₹100-200 cr on prior-period items, and the P/E applied to very low earnings gives a low price that book value and state ownership may never let the market reach. We would expect the stock to fall towards book (₹93) before it approached our target.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Chemicals margin, Q1FY27', v: '42.4%', d: '19.3% in FY26; 20% assumed from FY28E' },
      { k: 'Thal energy norm', v: '5.984 Gcal/t', d: '6.200 before; ~₹133 cr a year' },
      { k: 'Projects and Talcher equity', v: '₹4,735 cr', d: `Market value ₹${n0(mcap)} cr` },
      { k: 'Sep-28E EPS', v: `₹${n2(epsSep28)}`, d: `TTM ₹${n2(ttmEps)}; FY26 ₹${n2(A.eps[b])}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

// ---------------------------------------------------------------- Glossary
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Energy norm', 'The gas energy (Gcal) per tonne of urea the Government pays for. A plant that uses less keeps the saving; the norm is reset from time to time'],
      ['Gcal', 'Gigacalorie, a unit of heat energy; urea plants use ~5.5-6.5 Gcal a tonne'],
      ['Gas pooling', 'Averaging the price of domestic gas and imported LNG across all urea plants so each pays the same'],
      ['NBS', 'Nutrient Based Subsidy: a per-kg subsidy on nitrogen, phosphate, potash and sulphur in non-urea fertilisers'],
      ['DAP / MOP / TSP / NPK', 'Di-ammonium phosphate / muriate of potash / triple super phosphate / complex fertilisers with nitrogen, phosphate and potash (Suphala is NPK 15:15:15)'],
      ['Segment result (EBIT)', 'Profit of a business segment after depreciation, before interest, tax and unallocated items'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income'],
      ['Sep-28E EPS', 'Half of FY28E EPS plus half of FY29E EPS: the next-twelve-month earnings an investor will look at in September 2027'],
      ['Trough year', 'A year whose forward EPS is at or below zero, or under half the best EPS of the previous three years; left out of the P/E median because the ratio balloons'],
      ['Offer for sale (OFS)', 'A sale of existing shares by the promoter (here the Government) through the stock exchange'],
      ['LSTK', 'Lump-sum turnkey: one contractor builds the whole plant for a fixed price'],
      ['ROCE', 'Return on capital employed: operating profit as a % of equity plus debt'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.fertilisers, P4.chemicals, P4.trading, P4.projects, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY22': '+55%: gas and fertiliser prices rose; chemicals revenue doubled.',
    'sales@FY23': '+67%: Russia-Ukraine price spike; trading revenue ₹3,571 cr.',
    'pat@FY23': 'Record: chemicals result ₹885 cr at a 27% margin.',
    'pat@FY24': '−77%: chemicals result ₹213 cr; fertiliser margin 0.6%.',
    'ebitdaMargin@FY24': '3.1%, the low of the decade.',
    'cfo@FY21': 'Subsidy arrears cleared by the Government.',
    'cfo@FY26': 'Negative: working capital absorbed ₹1,475 cr.',
    'pat@FY26': 'Includes ₹77 cr old freight subsidy, ₹45 cr land gain; ₹133 cr later reversed.',
    'capex@FY26': 'Thal NPK plant under construction.',
    'pat@Q4FY26': 'Record quarter: ₹98 cr freight subsidy and ₹362 cr DAP/TSP compensation booked.',
    'pat@Q1FY27': 'Chemicals ₹300 cr; ₹171.54 cr energy-norm charge.',
    'pat@FY27E': 'GAM: Q1 war-time chemicals; norm charge for FY26 booked here.',
    'pat@FY28E': 'GAM: chemicals at 20%; interest and depreciation up.',
    'pat@FY29E': 'GAM: NPK plant fills; interest ₹385 cr.',
    'capex@FY27E': 'GAM: NPK plant completes (due March 2027).',
  },
};
