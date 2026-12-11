// Kirloskar Brothers report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./KIRLOSBROS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.265) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good franchise priced for its best years; SPP UK and the family feud are the swing factors',
  blocks: [
    { callout: `**What you are buying:** India's broadest pump maker, from farm pumps sold for cash to nuclear and concrete volute pumps, with pending orders up 21% to ₹4,062 cr, a margin that went from ~7% to 12-14% in three years, net cash of ~₹900 cr, and a global fire and building-pump arm (SPP) whose UK half is in a slump and US half is growing with data centres.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year. That is above the stock's five-year median (${n1(OWN.med)}x, which includes the 6-13x years before the FY23 earnings jump), close to its ${n1(OWNB.med)}x median since Apr-2023, and far above what the cash flows alone justify (DCF ₹${n0(dcfR)}).med)}x) but far above its pre-turnaround history and what the cash flows alone justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['SPP UK service income returns and the international margin heads back to FY25\'s ~12%', 'Medium', 'KBIBV tables each quarter from Q2FY27'],
      ['Domestic dispatches catch up with the order book (double-digit standalone growth)', 'Medium-high', 'Standalone revenue and inventory'],
      ['Nuclear fleet-mode orders and US data-centre framework contracts', 'Medium', 'Order announcements'],
      ['A settlement of the family dispute or a final trademark win', 'Low', 'Court orders; KIL\'s stake'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margin stays at FY26-Q1FY27 levels (~11-12%)', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Jal Jeevan Mission funding and a weak monsoon hit water and farm pumps', 'Medium', 'Small pumps are ~45-50% of standalone revenue'],
      ['SPP UK stays loss-making; goodwill impairment', 'Medium', 'International was ₹149 cr of FY26 EBITDA (company basis)'],
      ['Adverse trademark ruling or escalation of the family litigation', 'Low-medium', 'Brand use and legal costs; a governance discount'],
      ['The market keeps paying the post-FY23 multiple (the risk to our SELL)', 'Medium', `₹${n0(altTp.postApr23)} at ${ALT.postApr23}x (since Apr-2023)`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}. The business is better than it was before FY23 and the order book is the largest it has been, but the price assumes the market keeps paying the 30x-plus multiple of FY25-26 for a company whose FY26 showed how fragile the margin can be; our rule-based multiple averages the whole five years. If the post-FY23 multiple holds, the target would be ₹${n0(altTp.postApr23)}, so this is a SELL with a real window risk. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target. The one standing broker target is ₹${n0(medTp)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Centrifugal pump', 'A pump in which a spinning impeller flings the fluid outward, turning motion into pressure and flow.'],
      ['Concrete volute pump', 'A very large pump whose casing (volute) is cast in concrete at site; used for power-station cooling water and irrigation lift schemes.'],
      ['Made to stock / made to order / engineered to order', 'Standard pumps built for inventory and sold through dealers; standard designs built per order; pumps designed for a specific project.'],
      ['EPC', 'Engineering, procurement and construction: turnkey project work, now ~3% of KBL\'s revenue.'],
      ['Primary / secondary circuit pumps', 'Pumps that move coolant through a nuclear reactor (primary) and through the steam side (secondary).'],
      ['UL/FM approval', 'US fire-safety certifications needed to sell fire pumps into most building codes.'],
      ['Jal Jeevan Mission (JJM)', 'The government programme to bring piped water to every rural home.'],
      ['KBIBV', 'Kirloskar Brothers International BV, the Dutch holding company for the overseas units (SPP UK, SPP USA and others).'],
      ['Company EBITDA vs Screener EBITDA', 'The company\'s EBITDA includes other income; Screener\'s (used in our model) excludes it.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Turnaround rule', 'GAM Research house rule: when EPS breaks upward from a loss or near-zero level inside the window, start the own-multiple window at the break. It does not apply here: FY22 EPS (₹11.9) was a dip, not near zero.'],
      ['Regime-break rule', 'GAM Research house rule: when a stock re-rates inside its window, value it on the rule as written and show the post-break window as a flagged sensitivity.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the same window.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-13%: COVID year.',
  'ebitdaMargin@FY22': '6.7%: steel and casting costs; project losses.',
  'ebitdaMargin@FY23': '10.7% from 6.7%: price increases, mix away from projects, overseas units profitable.',
  'pat@FY23': '+150%: the margin turnaround.',
  'ebitdaMargin@FY24': '13.0%: engineered pumps and international growth.',
  'pat@FY25': 'Record ₹415 cr (owners); SPP UK EBITDA ₹95 cr.',
  'sales@FY26': '+1%: standalone -2.5% (JJM payments, monsoon, foundry ERP); international +7%.',
  'ebitdaMargin@FY26': '12.0%: SPP UK EBITDA ₹95 cr → ₹58 cr; elimination swing.',
  'otherIncome@FY26': 'Net of the ₹38.9 cr exceptional charge (labour codes) on Screener\'s basis; company other income ₹77 cr.',
  'pat@FY26': 'After the labour-code charge; helped by an ₹18 cr prior-year tax credit.',
  'pat@Q4FY26': 'After a ₹25.8 cr labour-code charge.',
  'sales@Q1FY27': '+13%: standalone +9%, international +19%.',
  'pat@Q1FY27': 'Flat: SPP UK loss; 30% tax rate.',
};

module.exports = { risks, glossary, statementNotes };
