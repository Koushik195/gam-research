// Honeywell Automation India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./HONAUT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: cheap against its own past, not against its cash flows',
  blocks: [
    { callout: `**What you are buying:** Honeywell's Indian automation arm, 75% owned by a parent that is now a pure automation company; debt-free with ₹3,806 cr of deposits (~13% of market value); a ₹3,514 cr external order book; a captive export business; and a margin that has fallen from 19-20% to 13-14% because of project losses that look to be easing.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year, after six years of almost none. That is near the bottom of HAIL's five-year range (low ${n1(OWN.min)}x in Mar-2026), but still well above what the cash flows justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Loss-contract provisions fall well below ₹100 cr a year; EBITDA margin 15%+', 'Medium', 'Quarterly margins; FY27 AR note on cost-to-complete provisions'],
      ['Revenue growth back to double digits as the order book converts', 'Medium', 'Quarterly revenue; order book in the FY27 AR'],
      ['Honeywell Technologies shifts more engineering and manufacturing to India', 'Low-medium', 'Export growth; FY28 related-party limits'],
      ['Higher payout or a special dividend from the cash pile', 'Low', 'Board dividend decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Project losses continue (provisions ₹100 cr+ a year)', 'Medium', `Each point of EBITDA margin ≈ ${Math.round(F.sales[1] / 100 * 0.742 / X.shares / F.eps[1] * 100)}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['The market never pays the old multiple again', 'Medium-high', `Last-12-month window gives ₹${n0(altTp.last12)}; street multiples (45-50x) give ₹${n0(altTp.street45)}-${n0(altTp.street50)}`],
      ['Honeywell moves export work elsewhere or raises overhead charges', 'Low-medium', 'A third of revenue; margin dilution not visible in disclosures'],
      ['Private capex slows (PMI 53.9 in Mar-2026, Middle East conflict)', 'Medium', 'Domestic order intake'],
      ['Deposit rates fall further', 'Medium', 'Every 1 point lower yield ≈ ₹40 cr of pre-tax income (~4% of EPS)'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with a clear flag. HAIL is a decent franchise in a margin trough, priced near its lowest multiple in five years. The rule's ${n1(OWN.med)}x median, however, includes FY22-23 when the market paid 70-90x; on the post-Apr-2024 window the value is ₹${n0(altTp.postBreak)} and on the last 12 months ₹${n0(altTp.last12)}, about the street's median (₹${n0(medTp)}). Our upside therefore needs both the margin recovery and a partial return of the old multiple. We would sell above ₹${n0(sellAbove)} and buy below ₹${n0(buyBelow)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['DCS / process control', 'Distributed control system: the computers and software that run a refinery, chemical plant or power plant.'],
      ['System integrator', 'A company that designs, supplies, installs and commissions a complete automation system built from one or more vendors\' products.'],
      ['BMS / building automation', 'Building management systems that control heating, cooling, lighting, fire and security in a building.'],
      ['Contract manufacturing / engineering services (exports)', 'Products made and engineering work done in India for Honeywell affiliates abroad.'],
      ['Order book', 'Value of orders received but not yet billed (external customers).'],
      ['Remaining performance obligations', 'Contracted revenue not yet recognised on contracts longer than a year (accounting disclosure).'],
      ['Provision for cost to complete', 'An expected loss on a contract, booked in full as soon as costs are expected to exceed revenue.'],
      ['Corporate overhead allocation', 'A charge from the Honeywell group for shared corporate services.'],
      ['Related-party transaction (RPT)', 'A transaction with a group company; large ones need shareholder approval each year.'],
      ['Honeywell Technologies', 'The name of Honeywell International after the Aerospace spin-off (29-Jun-2026): a pure automation company.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
      ['Regime break / de-rating', 'A lasting change in how the market values a stock, which makes a long historical median less representative.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY22': '14.8% from 19.5%: chip and component shortages, project cost inflation.',
  'pat@FY22': '-26%: margin fall on -3% revenue.',
  'sales@FY23': '+17%: domestic +10%, exports +29% (AR FY23).',
  'sales@FY24': '+18%: domestic +21%, exports +15%; cost of goods 57% of sales (53% in FY23).',
  'sales@FY25': '+3%: reimbursements netted from revenue from FY25; exports down on the restated basis.',
  'ebitdaMargin@FY25': '14.1%: ₹101.5 cr of provisions for loss-making contracts; cost of goods 60.8% of sales.',
  'ebitdaMargin@FY26': '13.1%: ₹110.1 cr more loss-contract provisions; cost of goods 61.5%; warranty cost up to ₹14.4 cr.',
  'otherIncome@FY26': 'Deposit interest ₹178.5 cr, net of the ₹12.3 cr labour-code exceptional charge (Screener nets it here).',
  'otherIncome@Q3FY26': '₹34 cr: after the ₹12.3 cr labour-code exceptional charge.',
  'opm@Q2FY26': '11.5%: gross margin 37.1% on legacy domestic projects (JM).',
  'opm@Q4FY26': '15.7%: margins "turned the corner" (JM); fewer loss provisions.',
  'pat@Q1FY27': '+21%: margin 14.3% vs 12.0%; revenue only +1.8%.',
};

module.exports = { risks, glossary, statementNotes };
