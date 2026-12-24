// Siemens Energy India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ENRIN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, b, epsCagr, medTp, medTpRecent, Q3, FY25 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong order book at a full price; the target needs the multiple to hold',
  blocks: [
    { callout: `**What you are buying:** Siemens' Indian power-transmission and power-generation equipment business, demerged from Siemens Ltd and listed in Jun-2025: debt-free, ~₹3,300 cr of cash and deposits, a ₹${n0(Q3.backlog)} cr backlog (Jun-2026, ~1.6x our FY27E revenue), a 21.9% Q3FY26 profit-from-operations margin and access to Siemens Energy AG's HVDC, transformer and turbine technology. Siemens Energy group companies own 75%.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[1])}x our FY27E and ${n1(price / F.eps[2])}x FY28E (Sep-28) EPS, for ~${Math.round(epsCagr)}% EPS growth a year from FY25's ₹${n1(A.eps[b])}. That needs revenue to compound ~20% a year, the margin to stay near 22% and the market to keep paying close to the stock's short listed history of forward multiples. Our target of {{dcf.tp|inr}} (${peMult}x FY28E EPS) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['HVDC awards (company or consortium share) on the next inter-regional links', 'Medium', 'POWERGRID / TBCB awards in FY27; backlog above ₹20,000 cr'],
      ['Margin holds above 21% as the Goa/Kalwa/Aurangabad capacity ramps', 'Medium', 'Quarterly profit-from-operations margin vs 21.9% in Q3FY26'],
      ['Exports to Siemens Energy group grow without margin dilution', 'Medium', 'Export share (28% in 9MFY26) and related-party approvals'],
      ['Clarity on the Siemens AG stake (69%) and how it will be held', 'Low-medium', 'Any announced transfer; CFO declined to comment (H1FY26 call)'],
      ['A de-rating that brings the price well below our target', 'n.a.', `BUY holds below ₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Transformer and switchgear pricing softens as Indian capacity additions arrive', 'Medium', `Each point of margin ≈ ${n1(F.sales[2] / 100 * 0.745 / X.shares / F.eps[2] * 100)}% of FY28E EPS; the multiple would also fall`],
      ['Order intake stays below revenue (H1FY26 orders ₹6,660 cr vs ₹7,470 cr a year earlier)', 'Medium', 'Backlog cover falls; the bear case ({{scen.bear.tp|inr}})'],
      ['The sector de-rates further: Hitachi Energy India −51% and Kalpataru −40% on forward P/E since Jul-2025', 'Medium', `A T&D-only peer move gives ${ALT.td}x and ₹${n0(altTp.td)}: HOLD`],
      ['Group charges rise or exports are reallocated between the two parents', 'Low-medium', 'Licence fees were ₹95 cr in FY25; margin leakage to minorities'],
      ['A large stake sale by Siemens AG (69%)', 'Low-medium', 'Overhang; float rises from 25%'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} at ₹${n0(price)}, with conviction limited by the short history. The business case is clear: a backlog that covers ~1.6 years of revenue, margins up from ~10-13% (FY20-23, Siemens Ltd segment) to 18% in FY25 and ~21% in 9MFY26, and grid spending that should last. The valuation case rests on only 15 months of listed trading: our ${peMult}x is the stock's own forward median (${n1(OWN.med)}x) less a small peer move. Without that move the target is ₹${n0(altTp.noMove)}; with a T&D-only peer move it is ₹${n0(altTp.td)}. The DCF ({{dcf.intrinsicTp|inr}}) is far below the price, as for every listed peer. The street median is ₹${n0(medTp)} (₹${n0(medTpRecent)} for views since May-2026). We would stay positive below ₹${n0(buyBelow)} and turn negative above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Fiscal year', 'October to September. FY25 = Oct-2024 to Sep-2025; Q3FY26 = Apr-Jun 2026.'],
      ['FY28E (= Sep-28E)', 'The year to Sep-2028. Our 12-month target values FY28E EPS; brokers\' "Sep-28E" is the same year.'],
      ['Demerger', 'The transfer of Siemens Ltd\'s energy business to Siemens Energy India, effective 1-Apr-2025; shares listed in Jun-2025.'],
      ['(SL) history', 'Years before FY25 are the Energy segment of Siemens Ltd, not this company\'s own accounts.'],
      ['Power transmission / power generation', 'The two segments: transformers, switchgear, HVDC and grid systems; and steam/gas turbines, generators and services.'],
      ['HVDC', 'High-voltage direct current: long-distance links with AC-DC converter stations at each end.'],
      ['LCC / VSC', 'Two HVDC technologies: line-commutated (thyristor valves, very large ratings) and voltage-sourced (transistor-based, more flexible).'],
      ['STATCOM', 'Static synchronous compensator: power electronics that stabilise grid voltage as wind and solar grow.'],
      ['GIS / AIS', 'Gas-insulated (compact, sealed) and air-insulated switchgear that switch and protect grid circuits.'],
      ['MVA', 'Megavolt-ampere: the rating of a transformer.'],
      ['TBCB', 'Tariff-based competitive bidding: developers bid to build and own transmission lines, then order equipment.'],
      ['Common-control pooling', 'Shared grid substations where several renewable plants connect.'],
      ['Profit from operations', 'The company\'s operating profit measure (before other income, finance costs and exceptional items).'],
      ['Backlog', 'Orders received but not yet billed (the company\'s order backlog).'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS (September years for this company).'],
      ['Sector move', 'How far the peer set\'s forward P/E at the as-of date sits above or below its own median over the same window.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': `₹${n0(FY25.revenue)} cr: first year as a separate company (energy business of Siemens Ltd to 31-Mar-2025).`,
  'cfo@FY25': `₹${n0(FY25.cfo)} cr includes ₹${n0(FY25.cashFromSiemens)} cr received from Siemens Ltd under the demerger; underlying ~₹${n0(FY25.cfoUnderlying)} cr.`,
  'otherIncome@Q1FY26': 'Includes the ₹52 cr labour-code charge (exceptional).',
  'opm@Q1FY26': '24.1%: favourable mix in power transmission.',
  'sales@Q3FY26': '+39% year on year; backlog ₹19,331 cr.',
  'pat@Q3FY26': '+68% year on year: margin up 430 bp to 21.9% (profit from operations).',
};

module.exports = { risks, glossary, statementNotes };
