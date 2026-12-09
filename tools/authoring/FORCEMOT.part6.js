// Force Motors report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./FORCEMOT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, EX, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, epsSep, fwdNow, A26 } = X;
const r10 = v => Math.round(v / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good business at a price that leaves no room for error; ${rating} at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** India's dominant passenger-van maker (Traveller 70%+ share, Urbania growing fast), a steady contract-manufacturing business for Mercedes-Benz and BMW, a 16% EBITDA margin, no debt, ~₹1,650 cr of net cash after the Veera Tanneries purchase, and ${n0(A26.units)} vehicles a year growing in the mid-teens.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(fwdNow)}x FY28E EPS, ~${n1(price / EX.FY26.exEps)}x recurring FY26 EPS. The stock's own forward median since the Apr-2024 break (EPS before one-offs) is ${n1(OWN.med)}x and auto peers trade ${Math.abs(X.sectorDr).toFixed(1)}% below their own medians over the same window. On the house rule the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. EV/EBITDA gives ₹${n0(X.mv('ev').value)} and the DCF ₹${n0(X.mv('dcf').value)}, below the price: there is no margin of safety if the multiple slips back toward the since-2021 median (${n1(X.OWN21.med)}x).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}%`],
      ['Volumes keep growing 15%+ beyond the GST base (from Oct-2026)', 'Medium', 'Monthly business updates; Urbania and Gurkha mix'],
      ['MP incentive confirmed as recurring with a known life', 'Medium', 'Sanction of the FY26 entitlement; scheme terms in the AR'],
      ['Exports or defence become material (20-30% of volume target)', 'Low-Medium', 'Export units (1,082 in FY26); Army orders'],
      ['Better disclosure (volumes by model, capacity, calls) or a higher payout', 'Low', 'Investor presentations; dividend policy'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The GST step-up fades; volumes return to FY25-like growth', 'Medium', 'Operating deleverage; FY28E EPS 15-25% below ours'],
      ['Margins revert to 13-14% (commodities, Labour Codes, competition)', 'Medium', `Each 1pp of EBITDA margin ≈ ₹${n0(F.sales[1] * 0.01 * 0.742 / X.shares)} of FY28E EPS`],
      ['Engine contracts shrink (Mercedes/BMW volumes, EV shift, re-sourcing)', 'Medium', 'A quarter of revenue; fell ~14% in FY26'],
      ['New entrants in vans and electric buses', 'Low-Medium', 'Share and price pressure on the Traveller'],
      ['Related-party and capital-allocation choices (cash piles up; unexplained acquisitions)', 'Medium', 'Lower ROE; minority holders gain little from the cash'],
      ['Thin float and coverage: sharp moves both ways', 'High', 'The stock fell from ~₹25,800 (Feb-2026) to ₹17,054 by 30-Sep-2026'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our Sep-28E EPS (₹${n0(epsSep.base)}) assumes good growth. The market pays ${n1(fwdNow)}x FY28E; the street median target (₹${n0(medTp)}) is ${n1(medTp / epsSep.base)}x our Sep-28E EPS. Our ${MULT.base}x is close to what the market pays; the risk is the multiple, not the earnings: if volumes slow after the GST base or margins slip, a stock with a ${n1(X.OWN21.med)}x since-2021 median can de-rate fast.`,
      `**Biggest swing factor:** the multiple. Each 1x on the P/E is ~₹${n0(r10(epsSep.base))} a share; the since-2021 median (${X.SENS.since2021}x) would give ~₹${n0(r10(X.SENS.since2021 * epsSep.base))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Van segment share (Traveller)', v: '70%+', d: 'company claim; not independently sourced' },
      { k: 'EBITDA margin, FY26', v: '16.4%', d: 'FY25 13.6%; Q1FY27 13.4%' },
      { k: 'Recurring EPS, FY26', v: `₹${n0(EX.FY26.exEps)}`, d: 'reported ₹920 incl. one-offs' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own forward median since Apr-2024 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LCV, UV', 'Light commercial vehicle (vans, small buses); utility vehicle (Trax, Gurkha).'],
      ['Monocoque', 'A body that is also the structure (no separate chassis), as in the Urbania and Monobus.'],
      ['Contract manufacturing', 'Making parts (here engines and axles) to another company\'s design for its vehicles.'],
      ['Wholesales', 'Factory dispatches to dealers: what Force reports each month.'],
      ['BRSR', 'Business Responsibility and Sustainability Report, part of the annual report; it gives the share of turnover by product.'],
      ['Exceptional items', 'Large, unusual gains or charges shown separately in the accounts (here state incentives and a Labour Code charge).'],
      ['MP incentive', 'Investment-promotion assistance from the Madhya Pradesh government under its 2010 scheme, sanctioned a year or more after it is earned.'],
      ['New tax regime (s.115BAA)', 'An optional 25.17% corporate tax rate without most exemptions; Force moved to it from FY26.'],
      ['Recurring EPS', 'Earnings per share before exceptional items and one-off tax credits.'],
      ['Related-party transactions', 'Deals with companies controlled by the same promoters (here Jaya Hind Industries, Pinnacle Industries).'],
      ['P/E, EV/EBITDA', 'Share price ÷ EPS; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Forward P/E', 'Price ÷ the next full fiscal year\'s EPS (actual for past dates, our estimates for recent dates).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector de-rating', 'How far comparable stocks trade from their own median P/E over the same window as the stock’s own history, on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return (here the cost of equity, as Force has net cash).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−35%: Covid shut tour, school and staff transport.',
  'pat@FY21': 'Loss of ₹124 cr.',
  'pat@FY22': 'Loss of ₹91 cr; borrowings peaked at ₹1,069 cr.',
  'sales@FY23': '+55%: recovery in travel and schools.',
  'pat@FY23': '₹134 cr, incl. ₹208 cr of exceptional items; a small loss before them.',
  'sales@FY24': '+39%: volumes 32,991; prices and mix.',
  'ebitdaMargin@FY24': '12.8%: operating leverage at Pithampur.',
  'pat@FY25': '+106% to ₹801 cr, incl. ₹395 cr MP incentive for FY23-24 (~₹544 cr before it).',
  'sales@FY26': '+12%: vehicles 37,619 (+17%), realisation +10%; engines ~−14%.',
  'ebitdaMargin@FY26': '16.4%: Urbania mix, GST-led volumes in H2.',
  'pat@FY26': '₹1,212 cr incl. ₹211 cr net exceptional and ₹85 cr tax credit; ~₹968 cr recurring.',
  'pat@Q4FY25': 'Includes the ₹395 cr MP incentive (exceptional).',
  'pat@Q2FY26': 'Includes the ₹91 cr deferred-tax reversal (new tax regime).',
  'pat@Q3FY26': 'Includes the ₹289 cr MP incentive less the ₹77 cr Labour Code charge.',
  'opm@Q1FY27': '13.4%: April-May volumes fell (supply chain, labour); employee costs up.',
  'sales@FY27E': 'GAM: vehicles +14% (Apr-Aug +17%), engines flat.',
  'ebitdaMargin@FY27E': 'GAM: 15.8% after Q1\'s 13.4%.',
  'pat@FY27E': 'GAM: below reported FY26 (no one-offs), +11% on recurring FY26.',
};

module.exports = { risks, glossary, statementNotes };
