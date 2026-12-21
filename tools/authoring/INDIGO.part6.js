// IndiGo report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./INDIGO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, pc1, price, shares, evMULT, evALT, evAt, HEV, sectorEv, sens, rating, buyBelow, sellAbove, medTp, fxSep28, Q1, f26, f25, evNow, evSepNow, rawTp, rawUp, C, D, lines, BL, buyMult, sellMult } = X;
const Y = C.fy26, ask27 = lines[0].ask;
const pts10 = 0.1 * ask27 * 1e9 / 1e7; // Rs crore of EBITDA per 10 paise of revenue or cost per ASK at FY27E capacity

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}. The best airline franchise in India at ${n1(evSepNow)}x Sep-28E EBITDA before forex when the rule gives ${evMULT.base}x`,
  blocks: [
    { callout: `**What you are buying:** India's dominant airline (about two-thirds of domestic traffic), with the lowest cost per seat-km before fuel and forex, ${C.business.orderBook.yetToBeDelivered} aircraft on order and ₹${n0(Q1.cash.free)} cr of free cash at Jun-2026. EBITDA before forex has grown every year since Covid (₹${n0(f25.exFxEbitda)} cr in FY25, ₹${n0(f26.exFxEbitda)} cr in FY26), but reported profit has swung from ₹7,258 cr to a ₹${n0(-Y.pat)} cr loss on the rupee and one-off items, and Q1FY27 brought a fuel shock.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(evNow.fx)}x FY28E and ${n1(evSepNow)}x Sep-28E EBITDA before forex, with leases as debt, against a ${n1(HEV.med)}x forward median since April 2023. Transport and infrastructure stocks trade ${n1(Math.abs(sectorEv))}% below their own medians over the same period, which takes the multiple to ${evMULT.base}x and the value to {{dcf.tp|inr}}. The price already assumes fuel costs ease by FY28.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Fuel falls faster than we assume', 'Medium', `We assume fuel per ASK of ₹${X.CBD.fuelPerAsk.join(' / ₹')} for FY27-29E (₹${Q1.fuelCask} in Q1FY27, ₹${X.CBD.fuelPerAskFy26.toFixed(2)} in FY26). Each 10 paise is about ₹${n0(pts10)} cr of EBITDA at FY27E capacity`],
      ['Fares hold as fuel eases', 'Medium', `We take revenue per ASK down ${Math.abs(BL.revPerAskGrowth[1])}% in FY28E; flat fares would add about ₹${n0(lines[1].rev * 0.01)} cr of revenue, nearly all profit`],
      ['Groundings end and capacity returns to the guided path', 'Medium', 'Groundings "in the 40s" in May-2026; each aircraft back in service adds capacity without new rent'],
      ['A clean end to the CCI case', 'Medium', 'IndiGo has offered commitments; acceptance would close the matter without a finding'],
      ['A lower price', 'n/a', `Below ~₹${n0(buyBelow)} the same target is a BUY`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Fuel stays high or rises again (West Asia)', 'Medium', `Q1FY27 fuel per ASK was ₹${Q1.fuelCask}; at ₹2.12 for FY27E we already assume some easing. Our bear case ({{scen.bear.tp|inr}}) has margins 3 points lower`],
      ['The rupee keeps falling', 'Medium-High', `FY26 forex loss ₹${n0(Y.forexInExpenses)} cr; it does not change our target directly, but it raises net debt and cuts book value and reported EPS`],
      ['Competitors add capacity faster than demand', 'Medium', 'FY26 showed it: capacity +9.5%, yields −1.7%, cost per ASK above revenue per ASK'],
      ['Regulatory action', 'Low-Medium', 'DGCA penalised the company for the December 2025 disruption; the CCI investigation into alleged abuse of dominance is open. A finding, fare controls or slot remedies would hurt'],
      ['Tax disputes', 'Low', '₹2,419 cr of income-tax exposure on manufacturer incentives and ₹2,203 cr of IGST are not provided for; rulings so far favour the company'],
      ['A new CEO\'s plan differs from the old one', 'Low-Medium', 'William Walsh was due to join by 3-Aug-2026; no strategy change had been announced by 30-Sep-2026'],
      ['Our peer set is wrong', 'Medium', `If IndiGo trades like leisure and consumer stocks (${pc1(sens.leisure)} over the window) rather than transport and infrastructure, the multiple is ${evALT.leisure}x and the value ₹${n0(evAt(evALT.leisure))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} Before rounding to ₹5 the value is ₹${n2(rawTp)} (${pc1(rawUp)}).`,
      `**We would move to BUY below ~₹${n0(buyBelow)} and to SELL above ~₹${n0(sellAbove)}** on today's numbers (multiples of ${n1(buyMult)}x and ${n1(sellMult)}x on our EBITDA at today's price).`,
      `**Where we differ from the street** is mostly the multiple: brokers using EV methods apply 9-10x FY28E; our rule gives ${evMULT.base}x Sep-28E. Anand Rathi's 9.5x on our numbers gives ₹${n0(evAt(9.5))}; the street's median target is ₹${n0(medTp)}.`,
      `**Biggest swing factors:** the multiple (each 1x of Sep-28E EBITDA before forex is ₹${n0(fxSep28 / shares)} a share) and fuel (each 10 paise per ASK is ~₹${n0(pts10)} cr of EBITDA, ~₹${n0(pts10 * evMULT.base / shares)} a share at ${evMULT.base}x).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Domestic share', v: `${C.business.domesticSharePct.jun26}%`, d: 'Jun-2026 (DGCA data via Anand Rathi)' },
      { k: 'EBITDA before forex', v: `₹${n0(f26.exFxEbitda)} cr`, d: `FY26; reported net loss ₹${n0(-Y.pat)} cr` },
      { k: 'Free cash', v: `₹${n0(Q1.cash.free)} cr`, d: `Jun-2026; total debt ₹${n0(Q1.debt.total)} cr incl. leases` },
      { k: 'EV ÷ Sep-28E EBITDA before forex', v: `${n1(evSepNow)}x`, d: `our multiple ${evMULT.base}x; own median ${n1(HEV.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ASK', 'Available seat-kilometres: seats flown × distance. The measure of capacity.'],
      ['RPK', 'Revenue passenger-kilometres: paying passengers × distance.'],
      ['Load factor', 'RPK ÷ ASK: the share of seats filled.'],
      ['Yield', 'Ticket revenue per RPK.'],
      ['RASK / CASK', 'Revenue / cost per ASK. CASK ex fuel ex forex leaves out fuel and the forex line.'],
      ['EBITDAR', 'EBITDA before aircraft and engine rentals (the company\'s headline measure; it includes the forex line).'],
      ['EBITDA before forex', 'Screener\'s operating profit plus the foreign-exchange loss in expenses: after rentals, before the revaluation of dollar liabilities. Our target is set on it.'],
      ['Damp lease', 'An aircraft leased from another airline with some of its crew, usually for a short period.'],
      ['AOG', 'Aircraft on ground: aircraft grounded, here mostly for Pratt & Whitney engine inspections.'],
      ['Ind AS 116', 'The accounting rule for leases: rent on most aircraft is booked as depreciation of a right-of-use asset and interest on a lease liability.'],
      ['Net debt incl. leases', 'Borrowings and lease liabilities less all cash and investments (incl. restricted cash).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple on the valuation date.'],
      ['Half-turn', 'Our multiples are rounded to the nearest 0.5x.'],
      ['DCF', 'Discounted cash flow valuation; here with new right-of-use aircraft as capex.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Covid year.',
  'pat@FY22': 'Covid; net worth turned negative.',
  'sales@FY23': 'First full year of flying since Covid.',
  'pat@FY23': 'After ₹2,960 cr of forex loss; before forex the company was profitable.',
  'pat@FY24': 'First profit since Covid.',
  'eps@FY25': 'Dividend ₹10 a share (5.3% payout).',
  'ebitdaMargin@FY26': 'After ₹8,976 cr of forex loss; before forex 24.7%.',
  'otherIncome@FY26': 'Screener nets ₹1,796 cr of exceptional items (Labour Codes ₹1,219 cr, December disruption ₹577 cr). Company other income ₹4,552 cr.',
  'pat@FY26': 'Loss after forex and exceptional items; ₹7,503 cr before both. Tax ₹433 cr (deferred tax asset written off).',
  'capex@FY26': 'Cash capex; the gross block incl. right-of-use aircraft rose ₹15,360 cr.',
  'capex@FY27E': 'Incl. new right-of-use aircraft (net of leases ended).',
  'ebitda@FY27E': 'After an assumed ₹1,600 cr forex loss (FY22-26 median).',
  'pat@Q2FY26': 'Forex loss ₹2,892 cr in the quarter.',
  'otherIncome@Q3FY26': 'Net of the exceptional Labour Code and disruption charges.',
  'pat@Q4FY26': 'Forex loss ₹4,823 cr in the quarter.',
  'pat@Q1FY27': 'Fuel per ASK +80%; loss before forex ₹6 cr.',
};

module.exports = { risks, glossary, statementNotes };
