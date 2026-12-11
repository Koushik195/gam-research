// Zen Technologies report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ZENTEC.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, MULT, epsSep, rating, buyBelow, sellAbove, b, epsCagr, stMult, stEps28, tpAt, trailPe, Q1, FY26 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good niche business at a fair price, if the orders keep coming',
  blocks: [
    { callout: `**What you are buying:** India's leading maker of military training simulators and a battle-tested counter-drone system, 35-40% EBITDA margins at volume, no debt and ~₹${n0(FY26.cashAndBank)} cr of cash and deposits (~${Math.round(FY26.cashAndBank / (price * X.shares) * 100)}% of the market value), an order book rebuilt to ~₹1,400 cr, and a set of options (interceptor drones, hard-kill, Air Force simulators, exports) that fit what the forces are buying.` },
    { callout: `**What you are paying:** ${n1(trailPe)}x trailing and ${n1(price / F.eps[1])}x our FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year to FY29E from a depressed FY26 base. On the house method (own forward median since the 2023 earnings break × the sector move) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. Our EPS is ~20% below the street's; the upside comes from the stock's own valuation history, not from management's ₹4,000 cr revenue target, which we do not model.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The ₹700-800 cr of simulator orders signed in FY27', 'Medium', 'Order announcements; Q2-Q3FY27 presentations'],
      ['Counter-drone fast-track tenders worth ₹1,000 cr+ won', 'Medium', 'MoD tenders; competition from BEL, Adani, start-ups'],
      ['A Mar-27 order book near ₹2,500 cr (management goal)', 'Low-Medium', 'Would put FY28E revenue near the street\'s ₹1,700 cr'],
      ['Working capital back to 140-150 days and cash conversion above 80%', 'Medium', 'H1FY27 cash flow'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another order drought like FY25 (₹221 cr of inflows)', 'Medium', 'FY28E revenue and EPS 30-40% lower; bear case'],
      ['Margins stay near Q4FY26-Q1FY27 levels (27-29%) as R&D and staff costs rise', 'Medium', 'Each 1pp of FY28E margin ≈ ₹{{F.sales.1|num}} cr × 1% × 72.5% ≈ 2.5% of EPS'],
      ['Counter-drone competition and fast technology change', 'Medium-High', 'Lower win rates and prices; warranty costs (already raised twice)'],
      ['A large, expensive acquisition with the QIP cash', 'Medium', 'Dilutes returns; integration risk; goodwill'],
      ['De-rating of defence stocks to the bear multiple', 'Low-Medium', `${MULT.bear}x on our base EPS ≈ ₹${n0(tpAt(MULT.bear))}`],
      ['Customer concentration and government payment delays', 'Low-Medium', 'Receivables and working capital (257 days at Jun-26)'],
      ['Key-person risk around the founders', 'Low', 'Strategy, customer relationships'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would stay buyers below ~₹${n0(buyBelow)}** and turn sellers above ~₹${n0(sellAbove)} on today's numbers; signed orders that lift our FY28E EPS toward the street's (₹${n1(stEps28)} implied) would raise the target.`,
      `**Biggest swing factor:** orders, then the multiple. Each ₹5 of Sep-28E EPS (₹${n1(epsSep.base)} in our base) is ~₹${n0(Math.round(5 * peMult / 5) * 5)} a share at ${peMult}x; each 5x of multiple is ~₹${n0(Math.round(5 * epsSep.base / 5) * 5)}. The street's ${stMult}x on our EPS would give ₹${n0(tpAt(stMult))}: the multiple debate is real.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book incl. July order', v: `~₹${n0(Q1.orderBookEnd + Q1.julyOrder)} cr`, d: `FY25 inflows ₹221 cr; FY26 ₹${n0(FY26.ordersWon)} cr` },
      { k: 'Operational EBITDA margin', v: `${FY26.opEbitdaMarginPct}%`, d: `FY26; Q1FY27 ${Q1.opEbitdaMarginPct}%` },
      { k: 'Cash and deposits, Mar-26', v: `₹${n0(FY26.cashAndBank)} cr`, d: 'debt-free' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median forward P/E since Apr-2023: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MoD, DAP, IDDM', 'Ministry of Defence; Defence Acquisition Procedure (procurement rules; a 2026 draft is out); Indigenously Designed, Developed and Manufactured (the top Buy-Indian category).'],
      ['Fast-track procurement (FTP)', 'An accelerated route for urgent buys, typically with ~12-month delivery.'],
      ['Simulator', 'A machine that reproduces a weapon, vehicle or ship so crews can train without live ammunition or fuel.'],
      ['Counter-drone (anti-drone)', 'Systems that detect drones (radar, RF sensors, cameras) and stop them: soft-kill (jamming, GNSS spoofing) or hard-kill (guns, interceptors, lasers).'],
      ['Interceptor drone', 'A fast drone that flies into an incoming drone to destroy it (Zen\'s HyperStrike).'],
      ['UGV, CIWS, RCWS', 'Unmanned ground vehicle; close-in weapon system; remote-controlled weapon station.'],
      ['AMC', 'Annual maintenance contract: multi-year service revenue billed as the service is delivered.'],
      ['Operational EBITDA', 'Zen\'s EBITDA excluding other income (the company\'s headline "EBITDA" includes it).'],
      ['Minorities (NCI)', 'The share of subsidiaries\' profit that belongs to their other owners; deducted to get profit for Zen\'s shareholders.'],
      ['QIP, CCD', 'Qualified institutional placement (Zen, Aug-2024, ₹1,000 cr); compulsorily convertible debentures (Nov-2021 preferential issue).'],
      ['Turnaround rule', 'House rule: when earnings break up from near zero inside the window, the own-history window starts at the break and is paired with the peers\' move over the same window.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow valuation: future free cash flows discounted at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '+62%: large simulator deliveries; margin 42%.',
  'sales@FY21': '−63%: few orders from the forces.',
  'pat@FY22': '₹2 cr: near-zero profit; the trough before the break.',
  'sales@FY23': '+214%: first counter-drone and simulator orders.',
  'pat@FY24': '₹128 cr: EPS ₹15.2; margin 41%.',
  'sales@FY25': '+121%: record execution incl. a large export order.',
  'otherIncome@FY25': '₹58 cr: interest on the ₹1,000 cr QIP (Aug-2024).',
  'cfo@FY25': '₹31 cr vs ₹280 cr profit: receivables more than doubled.',
  'sales@FY26': '−29%: FY25 inflows only ₹221 cr.',
  'cfo@FY26': '₹245 cr: receivables collected (DSO 119 days).',
  'opm@Q4FY26': '28%: warranty, incentives, R&D, low revenue.',
  'opm@Q1FY27': '27%: fixed costs on a small quarter.',
  'sales@FY27E': 'GAM: +40% on the rebuilt order book.',
  'sales@FY28E': 'GAM: needs ~₹1,700-2,000 cr of FY27 inflows.',
  'ebitdaMargin@FY27E': 'GAM: 33% vs "mid-30s" guided.',
};

module.exports = { risks, glossary, statementNotes };
