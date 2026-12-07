// Whirlpool of India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./WHIRLPOOL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, n2, price, MULT, ALT, PE, PEB, PEL, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector5, pc1, mv } = X;
const tax = 0.745;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a decent franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house rule, with a large regime-break caveat`,
  blocks: [
    { callout: `**What you are buying:** the No. 2 refrigerator-and-washer brand in multi-brand outlets, gaining share in washers and ACs, a fast-growing kitchen business (Elica India), ₹${n0(A.cash[b])} cr of cash (₹${n0(A.cash[b] / X.shares)} a share), no debt and negative working capital. You are also buying an industry where nobody leads prices up, an EBITDA margin that has halved since FY20, royalties that rise over time, and a former parent that wants to sell its 39.76%.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our depressed FY27E EPS, ${n1(price / F.eps[1])}x FY28E and ${n1(X.sepNow)}x Sep-28E; ~${n1((price - A.cash[b] / X.shares) / F.eps[1])}x FY28E EPS after taking out the cash per share (without removing its interest). Since April 2021 the stock's median forward P/E (before one-offs, FY23 left out) was ${n1(PE.med)}x; since the parent announced its exit (Feb-2025), ${n1(PEB)}x; in the last 12 months, ${n1(PEL)}x. The house rule uses the first and gives {{dcf.tp|inr}}. **The caveat:** that median was formed when the parent held 75% and the float was a quarter of today's; on the post-break window the same method gives ~₹${tpAt(ALT.postBreak)}, on the last 12 months ~₹${tpAt(ALT.last12)}, and current broker targets are ₹730-850. Our rating rests on the house window, and we say so.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A signed control sale with an open offer', 'Medium', 'The parent\'s "control transaction" (22-Sep-2026); the offer price vs the market'],
      ['War costs and the rupee reverse', 'Medium', 'Crude back towards USD70, the rupee below 90; margins back to 6.5-7%'],
      ['E-waste settlement', 'Low-medium', 'Delhi High Court case; release of part of the ₹143 cr provision'],
      ['Cash returned', 'Low-medium', 'The 12-month plan promised in Aug-2026: a special dividend or buy-back would lift ROE'],
      ['A lower price', '–', `Above ~₹${n0(sellAbove)} the rule gives SELL; below ~₹${n0(buyBelow)}, BUY`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another discounted market sale by the parent', 'Medium', 'Nov-2025: −11% on the day of an 11.24% sale at a ~14% discount; 39.76% remains'],
      ['Cost inflation persists into FY28', 'Medium', 'Our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}; each point of margin is ~₹' + n1(F.sales[1] * 0.01 * tax / F.shares) + ' of EPS'],
      ['Price war in refrigerators and washers', 'Medium-high', 'LG, Samsung, Haier push premium models; new top-load entrants at the low end; contract makers lower entry barriers'],
      ['A poor acquisition', 'Low-medium', 'Management is "looking at inorganic opportunities" with ~₹2,500 cr of cash'],
      ['Licence and services terms', 'Certain, slow', 'Royalty 1% → 1.5% of major-appliance sales from year 8; R&D services guaranteed only to Mar-2029 (~₹25-30 cr of EBITDA)'],
      ['Valuation regime', 'High', `If the market keeps paying ~${n1(X.fwdNow)}x forward, the house target will not be reached; the post-break window gives ${ALT.postBreak}x and the last 12 months ${ALT.last12}x`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**This is a rule-driven rating, and we flag it.** The house method reads the stock's own five-year history, most of it set while the parent held 75% and earnings were depressed. Every other yardstick we show (post-break ₹${tpAt(ALT.postBreak)}, last 12 months ₹${tpAt(ALT.last12)}, EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}) is above today's price but well below the target; the street (₹730-850) is below the price.`,
      `**What we would do:** own it for the cash floor (₹${n0(A.cash[b] / X.shares)} a share), the share gains and the chance of a control sale with an open offer; do not pay up for the house target until margins show they can return above 6%.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      '**Owners of the stock** should treat the September rally as option value on a sale that had no price on 30-Sep-2026; a market sale instead would undo it.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Parent\'s stake', v: '39.76%', d: '75% until Feb-2024' },
      { k: 'EBITDA margin', v: `${n1(Q1.ebitdaMargin)}%`, d: 'Q1FY27; 11.2% in FY20' },
      { k: 'Cash and deposits', v: `₹${n0(A.cash[b])} cr`, d: `₹${n0(A.cash[b] / X.shares)} a share; no debt` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `house median ${n1(PE.med)}x; last 12 months ${n1(PEL)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MBO', 'Multi-brand outlet: an independent appliance dealer selling several brands; the channel where Whirlpool measures its market share'],
      ['T2', 'Whirlpool\'s internal name for refrigerators and washers together'],
      ['Direct-cool / frost-free', 'Simpler single-door refrigerators that need manual defrosting / refrigerators that defrost automatically (usually larger and pricier)'],
      ['Front-load / top-load / semi-automatic', 'Washing-machine types, from the most premium to the most basic'],
      ['Elica India', 'Elica PB Whirlpool Kitchen Appliances Pvt Ltd: kitchen hoods, hobs and built-in appliances; 100% owned since Mar-2026'],
      ['Whirlpool Corp / Whirlpool Mauritius', 'The US former parent and the subsidiary through which it holds 39.76%'],
      ['Control transaction / open offer', 'A sale that gives the buyer control; under SEBI\'s takeover rules a buyer crossing 25% must offer to buy at least 26% more from the public'],
      ['Brand licence / technology licence', 'Agreements (Oct-2025) under which the company uses the Whirlpool name (30 years) and the parent\'s technology (10 years) for a royalty and a fee'],
      ['E-waste (EPR)', 'Extended producer responsibility: makers must pay for recycling a share of what they sell; minimum prices set by the CPCB in Sep-2024'],
      ['BEE label', 'The Bureau of Energy Efficiency\'s star rating; tightened for refrigerators and ACs from Jan-2026'],
      ['P4G', 'Whirlpool\'s cost-productivity programme (design, sourcing and indirect costs)'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Exceptional item', 'A one-off gain or charge shown separately (FY22 Elica gain, FY24 fire, FY26 Labour Codes)'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Trough year', 'A year whose EPS is a loss or below half the best of the previous three years; left out of the house median'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock (here, the parent\'s exit), which makes a long-run median less representative'],
      ['DCF / ROE / ROCE', 'Discounted cash flow / return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−2%: Covid lockdown in the peak summer quarter.',
  'pat@FY22': '₹566 cr includes the ₹324.6 cr (₹280 cr after tax) gain on remeasuring the 49% Elica stake; ~₹286 cr before it.',
  'otherIncome@FY22': 'Includes the ₹324.6 cr Elica remeasurement gain and the JV share before consolidation.',
  'ebitdaMargin@FY22': '6.7%: commodity inflation; a price rise in 2022 cost market share.',
  'ebitdaMargin@FY23': '5.6%: the low point of the margin cycle.',
  'otherIncome@FY24': 'Net of the ₹18.9 cr warehouse-fire charge (exceptional).',
  'sales@FY25': '+16%: strong summer; ACs and washers.',
  'pat@FY25': '+65% on a weak base; margin 6.9%.',
  'sales@FY26': '+1.4%: early monsoon shrank the refrigerator market; energy-label changeover in Q4.',
  'ebitdaMargin@FY26': '6.0%: incremental e-waste provisions (expense ₹147 cr vs ₹84 cr).',
  'otherIncome@FY26': 'Net of the ₹38.8 cr Labour-Code charge and ₹9.9 cr insurance receipts (exceptional).',
  'capex@FY26': '₹263 cr incl. the ₹245 cr four-door refrigerator line at Pune.',
  'ebitdaMargin@FY27E': 'Q1FY27 5.1%; war-linked costs, the rupee and energy norms; Q2 expected to be "very challenging".',
  'sales@Q2FY26': '−4%: delayed onset of summer hit the industry in H1FY26.',
  'otherIncome@Q3FY26': 'Includes the ₹38.8 cr Labour-Code charge (exceptional).',
  'opm@Q4FY26': '5.5%: energy-norm upgrade costs and incremental e-waste provisions.',
  'sales@Q1FY27': '+12%: record quarter; ACs +50%, front-load volumes +80%, two price increases.',
  'opm@Q1FY27': '5.1%: crude-linked materials, rupee at 95-96, energy norms; price increases only partly recovered costs.',
};

module.exports = { risks, glossary, statementNotes };
