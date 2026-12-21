// Engineers India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ENGINERSIN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, BL, MB, n0, n1, n2, price, CO, COP, MULT, SOTP, ALT, altTp, rating, ratingAt, buyBelow, sellAbove, b, medTp, Q1, FY26, coreSepNow, sepNow, trailPe, stakePs, shares, coreF, yr } = X;
const tx = 1 - AS.taxRate[1] / 100, BAL = FY26.balance;
const consPt = (BL.FY28E.cons + BL.FY29E.cons) / 2 * 0.01 * tx / shares; // 1pp of consultancy margin, Sep-28E EPS
const rev10 = (F.sales[1] + F.sales[2]) / 2 * 0.10 * F.ebitdaMargin[1] / 100 * tx / shares;
const rfcl50 = 50 / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good business at a price that already assumes the next refinery wave',
  blocks: [
    { callout: `**What you are buying:** India's leading refinery engineer, government-owned, with a record ₹${n0(Q1.orderBook)} cr order book, no debt, ₹${n0(BAL.cashAndBank)} cr of cash, a consultancy business earning 22-30% segment margins, a growing overseas franchise (Nigeria, Abu Dhabi) and stakes in Numaligarh and Ramagundam worth ₹${n1(stakePs)} a share at book. Also: a turnkey business with thin margins and a shrinking book, profit that has relied on provision releases and change orders, a Middle East pause, and a board short of independent directors.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(trailPe)}x the last four quarters' reported EPS, ${n1(price / F.eps[0])}x our FY27E and ${n1(sepNow)}x Sep-28E EPS. Take out the stakes at book and the core business is on ${n1(coreSepNow)}x Sep-28E core EPS, against a ${n1(CO.med)}x median since 2021 and ${n1(COP.med)}x since the 2023 re-rating. The stock has risen 54% in a year and is above every broker target.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Middle East awards stay on hold and domestic refinery decisions slip', 'Medium', `Inflow below ₹8,000 cr; each 10% of revenue is ~₹${n2(rev10)} of Sep-28E EPS. Our bear case gives {{scen.bear.tp|inr}}`],
      ['Consultancy margin falls back toward 20%', 'Medium', `Each 1pp is ~₹${n2(consPt)} of Sep-28E EPS, ₹${n0(consPt * MULT.base)} a share at ${MULT.base}x`],
      ['Turnkey losses or cost overruns', 'Low-Medium', `Fixed-price jobs; contractual provisions ₹${n0(BAL.provisionContractual)} cr; claims not acknowledged ₹${n0(BAL.claimsNotAcknowledged)} cr`],
      ['Ramagundam stoppages', 'Medium', `₹50 cr less share of profit is ~₹${n2(rfcl50)} of EPS (not in core EPS, so it does not change our target unless book value is impaired)`],
      ['Change orders not accepted (HRRL)', 'Low-Medium', '₹86 cr booked in FY25 against a ₹99 cr claim; a reversal would hit one year\'s profit'],
      ['A public-sector pay revision', 'Low (not yet)', `Employee costs were ₹${n0(FY26.costs.employees)} cr in FY26; management says public-sector pay "will come later"`],
      ['Cash put into non-core investments', 'Low-Medium', '"Other investment plans are also under consideration" (August call)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Revenue reaches the ₹5,000 cr FY28 target with consultancy at 24-25%', 'Low-Medium', 'Quarterly consultancy revenue; turnkey wins. Our bull case gives {{scen.bull.tp|inr}}'],
      ['BPCL Andhra and IOCL Paradip phase 2 award large PMC and turnkey work in FY27', 'Medium', 'Client board approvals and tenders'],
      ['Middle East reopens and Aramco orders scale up', 'Possible', 'Order announcements'],
      ['The market keeps paying the post-2023 multiples or more', 'Possible', `Post-2023 window ₹${n0(altTp.post)}; PL's multiples ₹${n0(altTp.pl)}; ICICI Direct's 22x ₹${n0(altTp.icici)}`],
      ['Numaligarh is worth far more than its book value', 'Possible', `At 1.5x its book the target rises to ₹${n0(altTp.nrl15)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** SELL while the price is above ~₹${n0(sellAbove)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, BUY below ~₹${n0(buyBelow)} on today's numbers. The price is ₹${n2(price)}.`,
      `**What we would underwrite:** ₹${n0(V.tp)} on the full window; ₹${n0(altTp.post)} if the 2023 re-rating is permanent. Both are below the price.`,
      `**Biggest swing factors:** core multiple (one turn = ₹${n1(SOTP.base.coreEps)} a share), consultancy margin (1pp = ~₹${n2(consPt)} of EPS), revenue (10% = ~₹${n2(rev10)}), and the value of the stakes.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book Jun-26', v: `₹${n0(Q1.orderBook)} cr`, d: `${Math.round(Q1.orderBookConsultancy / Q1.orderBook * 100)}% consultancy` },
      { k: 'Core EPS FY26 / FY29E', v: `₹${yr('FY26').coreEpsBefore.toFixed(2)} / ₹${n2(coreF[2])}`, d: `reported FY26 ₹${A.eps[b].toFixed(2)}` },
      { k: 'Stakes at book', v: `₹${n1(stakePs)} a share`, d: 'Numaligarh + Ramagundam' },
      { k: 'Core P/E: median / today', v: `${n1(CO.med)}x / ${n1(coreSepNow)}x`, d: 'Sep-28E core EPS' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Consultancy and engineering', 'Studies, process design, detailed engineering and project management for a fee; the client buys equipment and hires builders.'],
      ['PMC / EPCM', 'Project management consultancy / engineering, procurement and construction management: running a client\'s project on its behalf for a fee.'],
      ['Turnkey / LSTK', 'Lump-sum turnkey: delivering a working plant for a fixed price, carrying the cost and delay risk.'],
      ['Order book / business secured', 'Work won but not yet billed / new orders won in a period.'],
      ['Variable consideration', 'Revenue that depends on future events, such as a change-order claim, booked when management judges it highly probable.'],
      ['Contractual provisions', 'Amounts set aside on fixed-price jobs for expected penalties and costs; released when the job finishes without them.'],
      ['Core EPS', 'Our measure: consolidated EPS less the share of Ramagundam\'s profit and the Numaligarh dividend, before lumpy contract items.'],
      ['SOTP', 'Sum of the parts: each part valued separately and added up.'],
      ['Equity-accounted / fair value', 'Ramagundam is carried at cost plus EIL\'s share of its profits; Numaligarh at an estimate of what the shares are worth.'],
      ['Navratna / PSU', 'A status for large government companies giving the board more freedom / public-sector undertaking.'],
      ['Sector move', 'How far the peer set\'s P/E today stands from each peer\'s own five-year median; we apply the median move to EIL\'s own multiple.'],
      ['Regime break', 'A lasting shift in how the market values a stock (here, public-sector stocks from July 2023).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the earnings the market will look at in September 2027.'],
      ['P/E, DCF', `Price ÷ EPS; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Includes a ₹155 cr provident-fund trust charge.',
  'pat@FY22': '₹140 cr: ₹203 cr share of Ramagundam\'s start-up loss.',
  'ebitdaMargin@FY24': '9.1%: low point; big jobs finishing.',
  'ebitdaMargin@FY25': 'Includes ₹112 cr of change-order profit.',
  'sales@FY26': '+27%; includes the ₹227 cr turnkey price adjustment.',
  'pat@FY26': 'Includes ₹214 cr turnkey release before tax.',
  'cfo@FY25': '₹117 cr: receivables and unbilled work up.',
  'opm@Q4FY25': 'Change orders booked.',
  'opm@Q3FY26': '29%: the turnkey release.',
  'otherIncome@Q1FY27': 'Includes ₹43 cr share of Ramagundam.',
  'sales@Q1FY27': '−6%: turnkey −33%, consultancy +23%.',
  'sales@FY27E': 'GAM +3% (management: at least +10%).',
  'ebitdaMargin@FY27E': 'No write-backs assumed.',
};

module.exports = { risks, glossary, statementNotes };
