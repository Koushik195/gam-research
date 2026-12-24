// Rubicon Research report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./RUBICON.ctx');
const { n0, n1, pc, price, mv, MULT, HB, HB_brk, k, SECTOR, epsU, epsSep28, fwdNow, trailPe, rating, ruleText, buyBelow, sellAbove, Q1, FY26, gNeeded, brk, SENS } = X;
const { ptEps } = require('./RUBICON.part4');
const at = m => n0(Math.round(m * epsSep28 / 10) * 10);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run, fast-growing specialty-generics company whose share price has run ahead of the evidence; SELL on the rule, HOLD on the post-June multiple',
  blocks: [
    { callout: '**What you are buying:** a formulation developer with a record of picking and launching hard-to-copy US products (86 approvals, 88% launched, prices up while the market fell), revenue up ~5.6x in five years, an operating EBITDA margin of 24% and rising, a pre-tax return on capital of 36% and two new plants coming. **What you are not buying:** diversification or cash: 99% of revenue is from the US, five buyers take 72%, chargebacks and rebates take half the list price, and operating cash flow has trailed profit.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x trailing EPS and ${n1(fwdNow)}x our FY28E. On the street's method (P/E), Rubicon's own ${n1(HB.med)}x median since January lifted by the sector's ${SECTOR}% gives ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under the house rule. The stock has traded at ~${Math.round(HB_brk.med)}x since June; even on that multiple the value (₹${n0(brk.tp)}) is only ${pc(brk.up)} above the price. The DCF (₹${n0(mv('dcf').value)}) says the price assumes ~${Math.round(gNeeded)}% a year growth for 15 years. This is a good business at a price that leaves no room for a slip.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['FY27 revenue growth well above our ~33% with the margin above 24%', 'Medium', 'Q2FY27 results (due by mid-November 2026); USD revenue per quarter'],
      ['Pithampur cleared and ramping on time (Q1CY27)', 'Medium-high', 'FDA closure of the Jul-2026 Form 483; gross margin as outsourcing falls'],
      ['Specialty share of gross profit above 40% with new nasal or 505(b)(2) launches', 'Medium', 'Quarterly specialty disclosure; approvals from the 24 filings'],
      ['Cash conversion improves (operating cash flow ≥ profit)', 'Low-medium', 'Q2FY27 cash flow after the GST refunds'],
      ['General Atlantic exits in an orderly way at a lower price', 'Medium', 'Block deals; a price nearer ₹1,050 would be a BUY on the rule'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['US tariffs or a price shock on a 99%-US revenue base', 'Medium', 'Margin −3-5pp; bear case {{scen.bear.tp|inr}}'],
      ['A top-five customer moves volume to a rival', 'Medium', '11-19% of revenue each; price concessions on renewal'],
      ['A warning letter or import alert at Ambernath', 'Low', 'Most of own manufacturing; launches delayed'],
      ['Specialty products face new competitors sooner', 'Medium', 'Specialty prices fall towards generic levels'],
      ['General Atlantic sells its remaining 27.45%', 'High (timing unknown)', 'Supply overhang until it is done'],
      ['The re-rating reverses towards the Jan-May ~36x', 'Medium', `At 36x Sep-28E the value is ~₹${at(36)}; each 1x ≈ ₹${n0(epsSep28)} a share`],
      ['Working capital keeps rising faster than revenue', 'Medium', 'Net debt instead of net cash; more borrowing'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives SELL above ~₹${n0(sellAbove)}**, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and BUY below ~₹${n0(buyBelow)}, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep28)} a share; each 1pp of FY28-29E EBITDA margin is ~₹${n1(ptEps)} of Sep-28E EPS (~₹${n0(ptEps * MULT.base)} a share at ${MULT.base}x). At the post-June ${brk.mult}x the value is ₹${n0(brk.tp)}; at MOFSL's 70x it is ₹${at(70)}.`,
      '**We are not negative on the business.** The SELL is about the price: the share has run from ~36x to ~68x forward in four months on two good quarters. We would revisit if the price fell towards the BUY line or if Q2-Q4FY27 showed earnings rising fast enough to carry the post-June multiple.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US share of revenue, FY26', v: '99.0%', d: 'Top five customers 72%' },
      { k: 'Specialty share of gross profit', v: `${Q1.specialtyGpSharePct}%`, d: 'Q1FY27; 13% in FY23' },
      { k: 'Operating EBITDA margin, Q1FY27', v: `${Q1.opEbitdaPct}%`, d: 'Guided ≥23% for FY27' },
      { k: 'Forward P/E', v: `${n1(fwdNow)}x`, d: `FY28E; median since Jan-2026 ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Generic / ANDA', 'A copy of an off-patent medicine; in the US it is approved through an Abbreviated New Drug Application'],
      ['NDA / 505(b)(2)', 'A New Drug Application; the 505(b)(2) route lets a company file a changed version of a known drug (new form, strength or delivery) using published data'],
      ['Specialty product (Rubicon)', 'A product with no more than one competitor for at least a year after launch (company definition, based on competition, not complexity)'],
      ['Drug-device combination / nasal spray', 'A medicine delivered by a device; nasal sprays need matched devices and testing, so few companies make them'],
      ['Modified release', 'Tablets that release the drug slowly or at a set time; harder to copy than plain tablets'],
      ['AB-rated generic', 'A generic the FDA rates as substitutable for a brand at the pharmacy; a brand without one keeps its prescriptions'],
      ['Wholesalers / buying groups', 'The few US companies that buy and distribute most generics; they negotiate prices across suppliers'],
      ['Gross-to-net, chargebacks, rebates', 'Deductions from the list (contracted) price paid to wholesalers, pharmacies and payers; revenue is booked net of estimates of them'],
      ['Loss of exclusivity', 'When a brand\'s patents or exclusivity end and generics can launch'],
      ['Form 483 / VAI / NAI / warning letter', 'USFDA inspection outcomes: a 483 lists observations; VAI = voluntary action indicated; NAI = no action indicated; a warning letter is a formal finding that can block approvals'],
      ['CMO / contract manufacturing', 'A third party that makes products for the company'],
      ['Operating EBITDA (company)', 'Earnings before interest, tax, depreciation and amortisation, after R&D and before other income; equal to Screener\'s operating profit'],
      ['R&D productivity (company)', 'Revenue added three years after a base year ÷ R&D spent in the nine quarters before'],
      ['ROACE', 'Pre-tax return on average capital employed, excluding cash (company measure)'],
      ['Offer for sale (OFS) / lock-in', 'An IPO sale by existing shareholders (the company receives nothing); a lock-in bars some holders from selling for a set period'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sector factor', 'How far the nine pharma peers\' P/E at the 30-Sep-2026 close sits above their own medians since 1-Jan-2026 (+7.6%)'],
      ['Regime break', 'A lasting step change in how the market values a stock; here, Rubicon\'s forward P/E from ~36x to ~60-68x after Jun-2026'],
      ['DCF / WACC', 'Discounted cash flow value; WACC is the cost of capital used to discount (12.5% here)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'Flat: own US front end (AdvaGen) replaces third-party distributors.',
  'ebitdaMargin@FY22': 'Negative: R&D and US build-out costs ahead of revenue.',
  'pat@FY22': 'Loss of ₹67 cr in the investment phase.',
  'sales@FY24': '+117%: own products launch at scale; Validus brands added.',
  'pat@FY24': 'Tax 12% on past losses.',
  'sales@FY25': '+50%: 12 approvals; specialty share rising.',
  'cfo@FY24': '₹21 cr: inventory and receivables absorb cash.',
  'sales@FY26': '+37%: 99% US; top five customers 72%.',
  'ebitdaMargin@FY26': '22.8%: R&D 11.0%; gross margin down on outsourced supply.',
  'interest@FY26': 'IPO proceeds repaid ₹276 cr of borrowings.',
  'pat@FY26': '+84%: operating leverage and tax 23% (31% in FY25).',
  'capex@FY26': 'Includes Pithampur (bought from Alkem, ₹149 cr).',
  'sales@Q1FY26': '−2% QoQ: the only quarterly dip since Q2FY25.',
  'sales@Q1FY27': '+52%: USD55 mn (+32%); Arinna ₹12.8 cr.',
  'otherIncome@Q1FY27': 'Includes a ₹3.6 cr insurance claim (one-off).',
  'sales@FY27E': 'GAM: US +29.5%, India and other ₹88 cr (Arinna).',
  'capex@FY27E': 'Includes Arinna ₹176 cr and New Jersey ~₹25 cr (no acquisition line in the engine).',
  'otherIncome@FY27E': 'Q1 actual plus 6.5% on unspent IPO money; no one-offs.',
  'eps@FY29E': `₹${n1(epsU[2])}; Pithampur and New Jersey contribute.`,
};

module.exports = { risks, glossary, statementNotes };
