// Garden Reach Shipbuilders report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./GRSE.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, mv, netCashPs27 } = X;
const peMult = MULT.base, obEnd = C.orderBook.history.at(-1)[1];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good yard priced for a pipeline it has not yet signed',
  blocks: [
    { callout: `**What you are buying:** a proven Navy surface-ship builder (100+ warships, P-17A frigates delivered early); a customer-funded balance sheet (₹${n0(A.cash[b])} cr of cash, no debt, ~₹${n0(netCashPs27)} a share of net cash in Mar-2027E, mostly advances); a ${Math.round(A.roe[b])}% ROE and a 30% payout; first claim on ~₹33,000 cr of corvettes once signed, and a seat in every naval surface-ship tender.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for EPS we expect to fall after FY27 (${n1(epsCagr)}% a year FY26-29E) as the two big programmes end and the NGC books slowly. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The price makes sense only on the street's FY28E EPS (₹81-88) at the street's 35-40x, which needs flat-to-higher revenue in FY28 that management itself would not promise.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `Share price (₹${n0(price)} on 30-Sep-2026; 52-week range ₹${n0(X.M.price.low52)}-${n0(X.M.price.high52)})`],
      ['NGC signed with a large advance and a faster design phase than 3-5% a year', 'High (signing) / Medium (pace)', 'MoD contract; advance in the balance sheet'],
      ['A share of P-17B (₹70,000 cr AoN)', 'Medium (12-24 months)', 'Bid outcome'],
      ['Margins hold at FY26\'s 11% on new orders', 'Low-Medium', 'Quarterly EBITDA margin after the P-17A/ASW completions'],
      ['Commercial orders through partner yards', 'Medium', 'MR tanker, VLGC tenders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['NGC slips again (already more than a year since GRSE became L1)', 'Medium', 'FY28E revenue −₹1,500 cr; the bear case'],
      ['Government OFS (23.5% above the 51% floor; peers sold in 2024-26)', 'Medium-High', 'Supply at a discount; thin institutional base'],
      ['Margins revert to FY24-25 levels (6.5-8.3%) plus the wage revision', 'Medium', 'Every 1 point of margin is ~₹4.4 of FY28E EPS (~₹90 a share at 20x)'],
      ['Defence stocks de-rate further', 'Medium', `On the shipyard peers' move (${ALT.shipyards}x) our EPS gives ₹${n0(altTp.shipyards)}`],
      ['Deposit rates fall or advances shrink', 'Medium', 'Every ₹1,000 cr less cash is ~₹4 of EPS'],
      ['Greenfield yards overrun or earn little', 'Medium', '~₹4,200 cr of capex against a ₹2,627 cr net worth'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stop being sellers above ~₹${n0(sellAbove)} on today's numbers. No window or peer subset we show flips the call: the post-2024 window gives ₹${n0(altTp.postBreak)}, the street's ${X.stMult}x on our EPS ₹${n0(X.tpAt(X.stMult))}.`,
      `**Biggest swing factor:** earnings. Every ₹10 of Sep-28E EPS is ₹${n0(peMult * 10)} a share at ${peMult}x; our ₹${n1(epsSep.base)} is ~40% below what the street implies for FY28E. If the NGC and P-17B both land quickly, the street's earnings are reachable and the multiple question becomes the only one.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jun-2026', v: `₹${n0(obEnd)} cr`, d: '1.8x revenue; NGC (~₹33,000 cr) unsigned' },
      { k: 'Due in FY27 (P-17A, ASW, SVL)', v: '₹6,559 cr', d: 'the peak year of this cycle' },
      { k: 'Other income ÷ pre-tax profit, FY26', v: `${Math.round(A.otherIncomeShare[b])}%`, d: 'interest on customer money' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `forward median since 2021: ${n1(OWN.med)}x; since 2024: ${n1(OWNB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / CPSE / Navratna', 'Public-sector (government-owned) company; Navratna (GRSE since Jun-2026) gives more freedom to invest and form joint ventures.'],
      ['P-17A, P-17B', 'The Navy\'s stealth-frigate programmes: P-17A (seven ships, three at GRSE, four at Mazagon Dock); P-17B the next one (AoN ₹70,000 cr).'],
      ['NGC', 'Next Generation Corvettes: eight ships split between two yards; GRSE was the lowest bidder for five (~₹33,000 cr).'],
      ['ASW SWC, SVL, NGOPV', 'Anti-submarine-warfare shallow-water craft; Survey Vessel (Large); next-generation offshore patrol vessel.'],
      ['MCMV, LPD, FIC, FAC', 'Mine countermeasure vessel; Landing Platform Dock; fast interceptor craft; fast attack craft.'],
      ['AoN, DAC, RFP, L1, LoI', 'Acceptance of necessity (the Defence Acquisition Council\'s approval to start buying); request for proposal; lowest bidder; letter of intent.'],
      ['Order book / contract liabilities', 'Signed contracts not yet recognised as revenue; cash received from customers ahead of the work.'],
      ['Input method', 'Revenue booked in proportion to costs incurred against total expected costs; re-estimates move profit (AR note 48).'],
      ['OFS', 'Offer for sale: the government selling part of its stake through the exchanges.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Trough year', 'House rule: a year whose EPS is below half the highest of the previous three years; GRSE has none in the window.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2024 re-rating); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA, DCF', `Share price ÷ EPS; enterprise value (market value less net cash) ÷ EBITDA; discounted cash flow (here at a ${n1(V.ke)}% cost of equity).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY17': '−44%: gap between programmes; EBITDA loss.',
  'sales@FY22': '+54%: P-17A and ASW craft enter heavy build.',
  'sales@FY24': '+40%: P-17A, ASW craft, SVL in peak build.',
  'pat@FY25': '+48%: revenue +41%, margin 8.3%.',
  'ebitdaMargin@FY26': '11.4%: incl. ₹62.6 cr contract re-estimate (note 48), after a ₹156 cr guarantee provision.',
  'cfo@FY26': '−₹290 cr: three ships handed over on 31-Mar; receivables ₹1,221 cr.',
  'otherIncome@FY26': '₹274 cr: interest ₹246 cr on ~₹3,560 cr average cash.',
  'opm@Q4FY26': '17%: three deliveries in the quarter.',
  'sales@Q1FY27': '+39%: last P-17A frigate and ASW craft.',
  'sales@FY27E': 'GAM: +14%, the last year of P-17A/ASW.',
  'sales@FY28E': 'GAM: −16%; NGC in its design phase.',
  'pat@FY29E': 'GAM: EPS falls with revenue and other income.',
};

module.exports = { risks, glossary, statementNotes };
if (Math.abs(mv('pe').value - V.tp) > 20) console.warn('GRSE pe value vs tp', mv('pe').value, V.tp);
