// Bharat Electronics report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./BEL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, pc, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a fine business priced for a multiple it held only since 2024`,
  blocks: [
    { callout: `**What you are buying:** India's defence-electronics champion: debt-free, ~₹9,400 cr of cash, a ₹${n0(C.orderBook.history.at(-1)[1])} cr order book (2.6x revenue), a ${Math.round(A.roe[b])}% ROE, a 30%+ dividend payout, and first claim on air-defence programmes worth several times today's revenue (QRSAM, Kusha).` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for ~${Math.round(epsCagr)}% EPS growth a year, with margins already at a record and cash conversion weak. That price needs the post-2024 multiple (~40x forward) to be permanent. On the house method (own median since 2021 × the sector move) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. On the post-2024 window alone it would be ₹${n0(altTp.postBreak)}, a HOLD.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', 'Share price (₹388 on 30-Sep-2026; 52-week high ₹473 on 6-Mar-2026)'],
      ['QRSAM plus two or more platform orders signed in FY27, lifting the order book toward ₹1 lakh crore', 'Medium', 'CCS approvals; BEL order announcements'],
      ['Customer advances on new orders back toward pre-FY25 levels, lifting cash conversion', 'Medium', 'H1FY27 balance sheet (with the Q2FY27 results)'],
      ['Exports reach ~8-10% of revenue sooner than management\'s 4-5 years', 'Low-Medium', 'Export order wins vs the ~US$300 mn FY27 target'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['De-rating of defence stocks toward pre-2024 multiples', 'Medium', `At the bear multiple (${MULT.bear}x) on our base EPS the stock would be worth ~₹${n0(Math.round(MULT.bear * epsSep.base / 5) * 5)}`],
      ['QRSAM and naval orders slip again; FY27 inflow well below ₹55,000 cr', 'Medium', 'Order book shrinks for a third year; FY29+ growth at risk'],
      ['Margin normalises (wage revision from Jan-2027, R&D toward 8%, price benchmarking, competition)', 'Medium', 'Each 1pp of FY28E margin is ~₹{{F.sales.1|num}} cr × 1% × 74.5% ≈ 3.5% of EPS'],
      ['Private competition takes system-integration roles (as with Netra Mk2)', 'Medium', 'Lower share of new programmes; more subcontracting'],
      ['Government offer for sale or other share supply', 'Low', 'At 51.14% only ~1% can be sold without losing control'],
      ['Supply chain: imported semiconductors (17-19% of material cost), Middle-East components', 'Low-Medium', 'Delays of 1-2 months (Q4FY26); cost pass-through limited'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stay sellers above ~₹${n0(sellAbove)} on today's numbers. QRSAM alone does not change our target much (revenue starts ~2 years after signing), but a sustained post-2024 multiple would: ${ALT.postBreak}x gives ₹${n0(altTp.postBreak)}.`,
      `**Biggest swing factor:** the multiple. Each 5x on Sep-28E EPS (₹${n1(epsSep.base)}) is ~₹${n0(Math.round(5 * epsSep.base / 5) * 5)} a share; the gap between our ${peMult}x and the street's ~${X.stMult}x is worth ~₹${n0(Math.round((X.stMult - peMult) * epsSep.base / 5) * 5)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, 1-Jul-2026', v: `₹${n0(C.orderBook.history.at(-1)[1])} cr`, d: '2.6x FY26 revenue; flat since Apr-2024' },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: 'from ~22% in FY20-23' },
      { k: 'Cash from operations ÷ profit, FY25-26', v: `${Math.round((A.cfo[b] + A.cfo[b - 1]) / (A.pat[b] + A.pat[b - 1]) * 100)}%`, d: 'advances down, receivables up' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / CPSE / Navratna', 'Public-sector (government-owned) company; Navratna is a status that gives larger PSUs more financial autonomy.'],
      ['MoD, DRDO, CCS, DAC', 'Ministry of Defence; Defence Research and Development Organisation (designs many systems BEL builds); Cabinet Committee on Security (final approval for large contracts); Defence Acquisition Council (approves the need to buy).'],
      ['QRSAM, LRSAM, MRSAM, Akash', 'Surface-to-air missile systems: quick-reaction (short range, Army/Air Force), long-range (Navy, with Israel), medium-range, and India\'s Akash. BEL supplies radars, fire control, launchers\' electronics and integration.'],
      ['Project Kusha', 'DRDO\'s long-range air-defence programme; BEL is its largest development partner.'],
      ['EW, LRU, TR module', 'Electronic warfare (detecting and jamming enemy signals); line-replaceable unit (a box of electronics swapped as a whole); transmit-receive module (the building block of an AESA radar).'],
      ['FOPM', 'First-of-production model: the first units built and tested before bulk production.'],
      ['DCPP', 'Development-cum-production partner chosen by DRDO to develop and then produce a system.'],
      ['D4 / DEW', 'Drone detect-deter-destroy systems; directed-energy weapons (laser or microwave) that disable drones.'],
      ['Order book / order inflow', 'Value of signed orders not yet delivered and billed; value of new orders won in a period.'],
      ['Customer advances', 'Cash paid by customers before delivery; it funds working capital.'],
      ['Liquidated damages', 'Contractual penalties for late delivery, provided for as costs.'],
      ['OFS', 'Offer for sale: the government selling part of its stake through the exchanges.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-24 re-rating); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow valuation: future free cash flows discounted at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+15%; order book ₹60,690 cr at 1-Apr-2023 (₹57,570 cr a year earlier).',
  'ebitdaMargin@FY24': '+190bp: material cost down to 52% of revenue (indigenisation, mix).',
  'pat@FY24': '+33%: margin, and other income up to ₹670 cr (₹281 cr in FY23) on larger cash balances.',
  'ebitdaMargin@FY25': '+390bp to 28.8%: material cost 51%, employee cost 12% of revenue.',
  'pat@FY25': '+34%: margin expansion.',
  'cfo@FY25': '₹564 cr, 11% of profit: customer advances fell ₹2,000 cr, receivables and inventory rose ₹3,400 cr.',
  'sales@FY26': '+16% (standalone +16%); Middle-East supply delays held back some Q4 deliveries (management).',
  'pat@FY26': '+14%: other income fell (₹566 cr vs ₹742 cr) and a ₹102 cr labour-code gratuity charge.',
  'cfo@FY26': '₹1,541 cr, 25% of profit: receivables rose ₹3,760 cr (176 days at Mar-26, company).',
  'sales@Q1FY27': '+25%: LRSAM, Arudhra, Lynx U2, Akash, fuzes.',
  'opm@Q1FY27': '25%: product mix (material cost ~54%), per management.',
  'sales@FY27E': 'GAM: +16.5% (guidance >15%).',
  'ebitdaMargin@FY27E': 'GAM: 27.8% Screener basis (~28.5% company basis); wage revision from Jan-2027.',
  'capex@FY27E': 'GAM: guidance >₹1,200 cr.',
};

module.exports = { risks, glossary, statementNotes };
