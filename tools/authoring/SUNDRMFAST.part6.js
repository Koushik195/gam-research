// Sundram Fasteners report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SUNDRMFAST.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, price, MULT, FM, rating, buyBelow, sellAbove, medTp, epsSep, k, sepNow, SENS, post25 } = X;
const E = epsSep.base, r10 = v => Math.round(v / 10) * 10;
const epsPerMarginPt = (F.sales[1] + F.sales[2]) / 2 * 0.01 * (1 - 0.253) / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a steady franchise in a cyclical upswing at ${n1(sepNow)}x Sep-28E EPS; ${rating}, by a whisker`,
  blocks: [
    { callout: '**What you are buying:** India\'s leading fastener maker with decades-long relationships with GM and Cummins, a growing non-auto book (wind, aerospace, rail), low debt, conservative family management and clean accounts, at the start of what looks like the best growth year since FY23 (Q1FY27 revenue +20%, exports +23%).' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for a business whose EPS grew 3.7% a year in FY19-26, whose margins are capped by pass-through contracts, and whose working capital absorbs much of its cash (DCF ₹${n0(X.mv('dcf').value)}). The house rule gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}, just over the +15% line. On the post-2025 de-rated window it would be ~₹${n0(r10(SENS.post25 * E))}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back above 16.5% (consolidated) as indirect costs are recovered', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['Exports sustain +15-20% through FY28 (Class 8 cycle, GM/Stellantis, Europe)', 'Medium', 'Quarterly export sales; US truck orders after the EPA-2027 pre-buy'],
      ['Working capital back to ~150 days', 'Medium', 'Inventory and receivable days at Mar-27'],
      ['Aerospace and wind reach management\'s targets (₹500 cr each)', 'Low-Medium', 'Capacity additions, new aerospace customers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The US truck recovery fades after the pre-buy; tariffs or Section 232 duties rise', 'Medium', 'Exports fell 8% in FY26 when this happened; each 10 points of export growth ≈ 2% of EPS'],
      ['Domestic CV and tractor cycle turns in FY28', 'Medium', 'Domestic is 62% of revenue'],
      ['Indirect-cost inflation not recovered', 'Medium', `Each 1 pt of EBITDA margin ≈ ₹${n1(epsPerMarginPt)} of EPS (~${Math.round(epsPerMarginPt / E * 100)}%)`],
      ['The market keeps the post-2025 multiple (~25-29x forward)', 'Medium', `~₹${n0(r10(SENS.post25 * E))} at ${SENS.post25}x`],
      ['Sector de-rates further', 'Medium', `At the bear multiple (${MULT.bear}x) on base EPS: ~₹${n0(r10(MULT.bear * E))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The call is marginal.** On our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a HOLD up to ~₹${n0(sellAbove)}; the ${X.ASOF_TXT} close of ₹${n0(price)} is barely inside BUY. A 1% rise in the price, or a half-turn lower multiple, would make it a HOLD.`,
      `**The multiple is the debate.** The rule starts from ${n1(FM.median)}x (Apr-2021 to Sep-2026, which includes the FY24-25 peak) and applies the sector move (× ${k.toFixed(3)}). The market has priced SFL at ${n1(post25)}x forward since Apr-2025. Monarch Networth (₹${n0(medTp)}) uses 30x. We would underwrite the stock more confidently below ~₹1,050-1,100.`,
      `**Biggest swing factors:** each 1x of multiple is ~₹${n1(E)} a share; each 1 pt of FY28-29E EBITDA margin is ~₹${n0(r10(epsPerMarginPt * MULT.base))} at our multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: '+20%', d: 'exports +23%, domestic +16%' },
      { k: 'EPS growth, FY19-26', v: `${n1(X.epsCagrHist)}% a year`, d: `GAM FY26-29E: ${n1(X.epsCagrFwd)}% a year` },
      { k: 'Cash conversion cycle, FY26', v: '173 days', d: 'FY19: 103 days' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `median since Apr-21: ${n1(FM.median)}x; since Apr-25: ${n1(post25)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['High-tensile fastener', 'A bolt or nut made from heat-treated alloy steel to carry high loads (engine, chassis, wheel and wind-turbine bolts).'],
      ['Sintered / powder-metal part', 'A part pressed from metal powder and heated below melting point; used for gears and shock-absorber parts.'],
      ['Cold extrusion / hot forging', 'Shaping metal by pressing it through a die at room temperature, or by hammering or pressing it while hot.'],
      ['Pass-through', 'A contract clause that moves raw-material price changes on to the customer, up or down.'],
      ['Class 8 truck', 'The heaviest US truck class (over 33,000 lb gross weight), the main end-market for SFL\'s exports.'],
      ['EPA-2027', 'US emission rules for heavy trucks from model year 2027; buyers bring purchases forward ("pre-buy") before such rules.'],
      ['NADCAP / AS9100', 'Aerospace quality approvals for special processes and quality management.'],
      ['Cash conversion cycle', 'Inventory days plus receivable days less payable days: how long cash is tied up in operations.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median P/E on the valuation date.'],
      ['DCF', 'Discounted cash flow valuation: future free cash flow discounted at the required return (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−18%: Indian vehicle downturn; Covid lockdown from late March.',
  'sales@FY22': '+35%: post-Covid rebound.',
  'ebitdaMargin@FY23': '15.1%: lowest margin of the decade outside FY16.',
  'sales@FY24': 'Flat revenue; exports +12% in FY25 followed.',
  'cfo@FY25': '₹423 cr: inventories and receivables up (cash conversion cycle 177 days).',
  'sales@FY26': '+6%: domestic +13%, exports −8% (US tariffs, EV programme cuts).',
  'otherIncome@FY26': '₹63 cr incl. the ₹16 cr pre-tax labour-code exceptional; forex gains in Q4.',
  'pat@FY26': '+10% (attributable ₹591 cr); a record year.',
  'cfo@FY26': '₹837 cr: working capital eased.',
  'otherIncome@Q3FY26': 'Includes the ₹13 cr pre-tax labour-code provision (exceptional).',
  'sales@Q1FY27': '+20%: exports +23%, domestic +16%, subsidiaries +26%.',
  'opm@Q1FY27': '15.5%: indirect-material and nickel/aluminium inflation (West Asia conflict).',
  'sales@FY27E': 'GAM: channel build (domestic +14%, exports +19%, subsidiaries +15%).',
  'ebitdaMargin@FY27E': 'GAM: 15.8%, recovering from Q1\'s 15.5% as indirect costs are recovered.',
};

module.exports = { risks, glossary, statementNotes };
