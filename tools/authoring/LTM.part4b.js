// LTM report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./LTM.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, FA, FW, SENS, OI_PARTS, OI_BUILD, rating, buyBelow, sellAbove, peFY27, usdGrowth, ebitM, EPS26ADJ, Q1, FY26 } = X;
const own = SENS[4], dps = 75;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a share-gainer priced like a laggard; ${rating} at ${n1(price / eps[1])}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** a US$4.8 bn IT-services firm that grew faster than TCS, Infosys and Wipro in FY24-26, with EBIT margin recovering (14.5% → 15.5%), ~₹12,500 cr of net cash after leases, a stable 68.5% parent in L&T and a ~45% payout (₹${dps} a share for FY26, a ${n1(dps / price * 100)}% yield at today's price).` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E and ${n1(price / eps[1])}x FY28E EPS, for EPS that grows only ~${n1((eps[0] / EPS26ADJ - 1) * 100)}% in FY27E (hedge losses), then +${n1((eps[1] / eps[0] - 1) * 100)}% and +${n1((eps[2] / eps[1] - 1) * 100)}% in FY28-29E. LTM is ${Math.abs(FW.own.move).toFixed(0)}% below its own median P/E since the merger; its peers are ${Math.abs(FW.pe).toFixed(0)}% below theirs. On the street's method, our inputs and the sector's de-rating the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.` },
    { callout: `**What the market's own de-rating implies:** the extra discount says investors see LTM as more exposed than its peers: thinner margins, a Financial Services book that shrank and top clients that took AI savings. Applied to our numbers, LTM's own move gives ${own.m}x Sep-28E EPS, ~₹${n0(own.v)} a share (${pc1(own.up)}), still above the price. If Q2-Q3FY27 show growth stuck below 1% QoQ and hedge losses above our estimate, that is the right anchor and the stock is a HOLD; the bear case ({{scen.bear.tp|inr}}) goes further.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth "better than Q1" in Q2FY27 and ~2% QoQ CC in H2', 'Medium', 'Q2FY27 results (due in October 2026); Consumer and Technology ramps'],
      ['Financial Services returns to YoY growth', 'Medium', 'Segment CC growth; top-5 client share stabilising'],
      ['Hedge losses smaller than we assume', 'Medium', 'The FX line in other income; the hedge reserve in the Sep-26 half-year balance sheet'],
      ['Higher payout or a buyback from ₹15,000 cr of cash', 'Low-medium', 'Board announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['AI deflation accelerates at the top clients (renewals 15%+ lower)', 'Medium', 'USD growth 2-4%; bear case'],
      ['Randstad 360 and other consolidation deals dilute margins more than guided', 'Medium', `Group EBIT margin ~15.1-15.3% vs our ${n1(ebitM[1])}% organic FY28E (see the Randstad table)`],
      ['Rupee falls further', 'Medium', 'EBIT up, but more hedge losses below it; the net is smaller than it looks'],
      ['Rupee strengthens', 'Low-medium', 'Revenue and margin down; hedge losses shrink or turn to gains'],
      ['Client concentration: the ≥10% client cuts again', 'Low-medium', 'One client is ~10% of revenue; a 20% cut there costs ~2% of revenue'],
      ['IT de-rating continues', 'Medium', `At ${V.blend.methods[0].multiple.bear}x Sep-28E on our EPS the stock is worth ~₹${n0(Math.round(V.blend.methods[0].multiple.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would stay buyers below ~₹${n0(buyBelow)}** and turn sellers above ~₹${n0(sellAbove)} on today's numbers; we would move to LTM's own de-rating (~₹${n0(own.v)}) if Q2-Q3FY27 growth disappoints.`,
      `**Biggest swing factor:** hedge losses. Each ₹100 cr of FX loss is ~₹${n1(100 * 0.745 / F.shares)} of EPS; our FY27E assumes ₹${n0(Math.abs(OI_PARTS.fx[0]))} cr. Each 1 pt of EBIT margin is ~${Math.round(F.sales[1] * 0.01 * 0.745 / F.pat[1] * 100)}% of FY28E EPS and ~₹${n0(Math.round(F.sales[1] * 0.01 * 0.745 / F.shares * peMult / 10) * 10)} a share at our multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD growth, FY26', v: `+${FY26.usdGrowthPct.toFixed(1)}%`, d: `Q1FY27 CC +${Q1.ccYoYPct}% YoY` },
      { k: 'EBIT margin, Q1FY27', v: `${Q1.ebitMarginPct}%`, d: 'FY25 14.5%' },
      { k: 'Other income FY27E', v: `₹${n0(OI_BUILD[0].total)} cr`, d: 'FY26 ₹1,094 cr; hedge losses' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `median since merger ${n1(FA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels: growth in volume and price, before currency moves.'],
      ['Order inflow', 'The value of contracts LTM signed in a period (new and renewals), over their life.'],
      ['Book-to-bill', 'Order inflow divided by revenue in the same period.'],
      ['Vendor consolidation', 'A client cutting its number of IT suppliers and giving the work to fewer firms; the winner often takes over the loser\'s staff and contracts.'],
      ['Productivity pass-through / AI deflation', 'Giving clients part of the efficiency gain from AI or automation as lower prices, usually when a contract is renewed.'],
      ['Subcontracting', 'Work done for LTM by outside contractors; rises when LTM takes over work faster than it can hire.'],
      ['EBIT margin', 'Operating profit after depreciation, before other income, as % of revenue. EBITDA (Screener basis) adds back depreciation.'],
      ['Cash-flow hedge / hedge reserve', 'Forward and option contracts that fix the rupee value of future dollar revenue. Gains or losses wait in an equity reserve and move to the P&L (for LTM, other income) when the revenue is billed.'],
      ['Labour Codes', 'Four Indian labour laws notified in Nov-2025 that changed how gratuity and leave are calculated; a one-time charge for most IT firms.'],
      ['Lakshya 2031', 'LTM\'s plan (Investor Day, Jun-2026): roughly double revenue between FY26 and FY31 and add ~200 bp to EBIT margin.'],
      ['New Horizons / Fit for Future', 'LTM\'s cost and margin programmes (FY27 and FY26).'],
      ['Randstad 360', 'The deal agreed in Jul-2026 to acquire a Randstad IT business (US$500 m+ revenue) together with a five-year services contract.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the IT peers\' trailing P/E from their own median over a window to the as-of date; applied to LTM\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.2% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'LTI alone (pre-merger): USD growth slowed in the Covid year.',
  'sales@FY22': '+111%: restated for the LTI-Mindtree merger (combined company); FY21 and earlier are LTI alone.',
  'eps@FY22': 'Not comparable: combined profit divided by LTI\'s pre-merger ~17.5 cr shares.',
  'sales@FY23': '+27%: USD +17.2%, plus a weaker rupee; merger effective 14-Nov-2022.',
  'ebitdaMargin@FY23': '−170bp to 18.4%: wage inflation and integration costs.',
  'sales@FY24': '+7%: USD +4.4%; discretionary cuts at clients.',
  'ebitdaMargin@FY25': '17.1%, the low point: pricing at the largest clients, wage hikes, investments.',
  'sales@FY26': '+11.3%: USD +6.0%, CC +5.3%; rupee 88.8 vs 84.6.',
  'ebitdaMargin@FY26': '+80bp to 17.9% (EBIT 15.4%): Fit for Future programme and the rupee.',
  'otherIncome@FY26': 'Rs566 cr = Rs1,094 cr of other income less the Rs528 cr Labour Codes charge (exceptional, netted in by Screener).',
  'pat@FY26': '+9% reported; Rs5,404 cr before the Labour Codes charge (EPS Rs182.3 vs Rs169.3).',
  'otherIncome@Q3FY26': 'Negative: Rs590 cr Labour Codes charge netted in.',
  'otherIncome@Q4FY26': 'Includes a Rs62 cr reversal of the Labour Codes charge.',
  'otherIncome@Q1FY27': 'Rs255 cr = Rs522 cr gross incl. a Rs198 cr Voicing.AI gain, less a Rs266 cr FX loss (cash-flow hedges).',
  'opm@Q1FY27': 'EBIT 15.5% (+40bp QoQ): wage hike ~−100bp offset by the rupee; New Horizons +40bp.',
  'pat@Q1FY27': 'Rs1,466 cr attributable, incl. the Rs198 cr Voicing.AI gain (~Rs1,320 cr without it).',
  'sales@FY27E': 'GAM: USD +5.5% organic (Randstad excluded) and rupee +7.5% (95.4 vs 88.8).',
  'ebitdaMargin@FY27E': 'GAM: EBIT 15.8%.',
  'otherIncome@FY27E': 'GAM: ~Rs950 cr of hedge losses; the Voicing.AI gain excluded.',
  'pat@FY27E': 'GAM: +3% on FY26 before one-offs; hedge losses absorb the rupee\'s EBIT gain.',
  'sales@FY28E': 'GAM: USD +6.7%; rupee +1.5%.',
  'otherIncome@FY28E': 'GAM: hedge losses fall to ~Rs500 cr as contracts roll to rates near spot.',
};

module.exports = { risks, glossary, statementNotes };
