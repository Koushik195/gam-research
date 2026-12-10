// Escorts Kubota report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ESCORTS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, eh, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, epsSep, fwdNow, A26, T26, netCashSh } = X;
const r10 = v => Math.round(v / 10) * 10;
const e26 = eh('FY26').exEps;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cyclical at a cyclical low multiple; ${rating} at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** India's #4 tractor maker (~${n0(A26.tractors)} tractors a year, ~11% share, strong in the north), the crane leader, a 54% Japanese parent with product and an export channel, a 13% EBITDA margin at the top of the cycle, and ~₹${n0(T26.net)} cr of net cash (~₹${n0(netCashSh)} a share).` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(fwdNow)}x FY28E EPS (~${n1(price / e26)}x FY26 EPS before one-offs). The stock's own forward median since 2021 (EPS before one-offs) is ${n1(OWN.med)}x and auto peers trade ${Math.abs(X.sectorDr).toFixed(1)}% below their five-year medians. On the house rule the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The DCF (₹${n0(X.mv('dcf').value)}) is below the price, so the call is a bet that the market will again pay a normal multiple once FY27's cost and monsoon worries pass; it is not a deep-value call.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Commodity costs reverse from Q4FY27 and price increases stick', 'Medium', 'Material cost % of revenue (72.7% in Q1FY27 vs 69.6% in FY26)'],
      ['Share gains continue (south, 4WD, captive finance)', 'Medium', 'Quarterly share (10.5% in Q1FY27)'],
      ['Exports through Kubota take off (North America)', 'Low-Medium', 'Export volumes (−11.6% Apr-Aug 2026)'],
      ['Cash returned (higher payout, special dividends, buyback)', 'Low-Medium', 'Dividend policy; promoter alignment'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The deficient monsoon turns the cycle (as in FY24)', 'Medium', 'Tractor volumes down in FY28; operating deleverage'],
      ['Commodity inflation persists (West Asia, rupee)', 'Medium', `Each 1pp of EBITDA margin ≈ ₹${n0(F.sales[1] * 0.01 * 0.76 / X.shares)} of FY28E EPS`],
      ['Further share loss to M&M, Sonalika, TAFE, John Deere', 'Medium', 'Lower volumes and pricing power'],
      ['Transfer pricing with Kubota (purchases up to ₹1,500 cr, royalty up to ₹20 cr)', 'Low-Medium', 'Margin leakage to the parent'],
      ['Cash stays idle; greenfield capex earns little for years', 'High', 'ROE stuck at ~11%; caps the multiple'],
      ['Interest rates fall', 'Medium', 'Lower treasury income (~30% of pre-tax profit)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers the rating would move to HOLD above ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)}.`,
      `**This is a multiple call more than an earnings call.** Our FY28E EPS (₹${n0(F.eps[1])}) is in line with the street; the stock trades at ${n1(fwdNow)}x FY28E, near the bottom quartile of its own history, after a 24% fall in a year. The post-Q1 street median (₹${n0(medTp)}) is ${n1(medTp / epsSep.base)}x our Sep-28E EPS.`,
      `**Biggest swing factor:** the multiple. Each 1x on the P/E is ~₹${n0(r10(epsSep.base))} a share; the bear multiple (${MULT.bear}x) on bear earnings gives {{scen.bear.tp|inr}}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Tractors sold, FY26', v: n0(A26.tractors), d: 'record; domestic share 10.9% (11.8% in FY25)' },
      { k: 'EBITDA margin', v: '13.0%', d: 'FY26; Q1FY27 11.1%' },
      { k: 'EPS before one-offs, FY26', v: `₹${n0(e26)}`, d: 'reported ₹218 incl. the railway gain' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own forward median since 2021 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HP, 4WD', 'Horsepower; four-wheel drive. Indian tractors range from ~20HP to 75HP+; >40HP tractors sell for more.'],
      ['Pick-and-carry crane', 'A mobile crane that can move with a load; Escorts pioneered it in India.'],
      ['BHL', 'Backhoe loader (a digger with a loader bucket).'],
      ['Served industry', 'The construction-equipment categories Escorts sells in (cranes, BHL, mini-excavators, compactors).'],
      ['Monsoon % of LPA', 'June-September rainfall as a share of the long-period average; 87% in 2026 is "deficient".'],
      ['Rabi / kharif', 'The winter and monsoon crop seasons; tractor demand follows farm incomes from both.'],
      ['Discontinued operations', 'A business being sold or closed, shown separately in the accounts (here railway equipment).'],
      ['Exceptional items', 'Large, unusual gains or charges shown separately (land sale gain, Labour Code charge, JV loss).'],
      ['Welfare-trust shares', 'Escorts shares held by the company\'s own trust (treasury shares); excluded from EPS and cancelled in FY24.'],
      ['EPS before one-offs', 'Earnings per share excluding exceptional items, the railway-sale gain and one-off tax items, on the company\'s share count.'],
      ['Related-party transactions', 'Dealings with the parent (Kubota) or promoter companies.'],
      ['P/E, EV/EBITDA', 'Share price ÷ EPS; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Forward P/E', 'Price ÷ the next full fiscal year\'s EPS (actual for past dates, our estimates for recent dates).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector de-rating', 'How far comparable stocks trade from their own five-year median P/E on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return (here the cost of equity, as Escorts has net cash).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+21%: Covid-year rural boom.',
  'ebitdaMargin@FY21': '16.1%: peak volumes, low steel prices.',
  'pat@FY22': '₹736 cr; Kubota\'s ₹1,873 cr preferential allotment (Feb-2022).',
  'ebitdaMargin@FY23': '9.1%: steel and commodity inflation; volumes +10%.',
  'pat@FY23': 'Includes a ₹53 cr loss on the Tadano JV stake.',
  'sales@FY24': 'Restated: Kubota JVs merged from Apr-2023; railway excluded.',
  'pat@FY24': 'Includes ₹134 cr from the railway business (discontinued).',
  'pat@FY25': 'Incl. ₹141 cr railway profit and ~₹91 cr tax one-offs.',
  'otherIncome@FY26': 'Screener adds the railway-sale and land gains (₹566 cr in the accounts).',
  'pat@FY26': '₹2,394 cr incl. ₹1,004 cr railway-sale gain, ₹65 cr land gain, −₹39 cr Labour Code: ~₹1,364 cr before one-offs.',
  'pat@Q1FY26': 'Includes the railway-sale gain (₹1,004 cr) and land gain (₹65 cr).',
  'otherIncome@Q1FY26': 'Includes the railway and land gains (Screener).',
  'opm@Q1FY27': '11.1%: material cost 72.7% of revenue (+358bp).',
  'sales@FY27E': 'GAM: tractors +5% (Apr-Aug +20.5%), realisation +3%, CE +14%.',
  'ebitdaMargin@FY27E': 'GAM: 12.0% after Q1\'s 11.1%.',
  'pat@FY27E': 'GAM: no one-offs; ~flat on FY26 before one-offs.',
};

module.exports = { risks, glossary, statementNotes };
