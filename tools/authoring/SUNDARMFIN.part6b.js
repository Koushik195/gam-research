// Sundaram Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./SUNDARMFIN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, pc, price, bvSep28, fwdPbNow, trailPb, CORE21, coreMult, coreNow, subsNet, tpAt, rating, buyBelow, sellAbove, tpMed, Q1 } = X;
const cc25 = F.avgAum[1] * 0.0025 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a high-quality compounder at a fair price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a seventy-year-old, AAA-rated vehicle lender with ₹${n0(Q1.aum)} cr of AUM, the lowest credit costs among large vehicle financiers, a ~7% cost of funds and a decade of 14-17% ROE, plus stakes in a mutual-fund manager, a home-finance company and half a general insurer. Profit should grow ~14-16% a year with ROE ~16%. What you do not get is fast growth: the company has been losing share in trucks and does not chase it.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPb)}x Mar-2026 standalone book and ${n1(fwdPbNow)}x our FY28E book. Net of the subsidiaries (₹${n0(subsNet)} a share after a 20% discount) the lender is on ${n1(coreNow)}x forward book, against a ${n1(CORE21.med)}x median since 2021. Our SOTP gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), close to the street median of ₹${n0(tpMed)}: a ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['CV disbursements growing with the market again, without higher credit cost', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['A price below ~₹' + n0(buyBelow) + ' with the same fundamentals', 'Medium', 'The rule turns BUY at +15%'],
      ['Value crystallised in a subsidiary (AMC or insurer listing, stake sale)', 'Low', 'Board announcements; none known at 30-Sep-2026'],
      ['Royal Sundaram underwriting profitably (combined ratio below 100%)', 'Low-Medium', 'Quarterly releases'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Freight or rural downturn (weak monsoon, diesel prices)', 'Medium', `Slower AUM growth and higher credit cost: bear case {{scen.bear.tp|inr}}; each +25bp of credit cost ≈ ${n1(cc25)}% of FY28E profit`],
      ['Competition from banks and captives in cars and prime CV', 'Medium', 'Yields fall faster than the cost of funds; NIM below our ~5%'],
      ['Equity-market fall', 'Medium', 'The AMC (₹697 a share on the street\'s value) is the biggest subsidiary and moves with markets'],
      ['Diversification into newer products (commercial lending +44%) goes wrong', 'Low-Medium', 'Higher losses outside the core where the company has less history'],
      ['Holding discount widens', 'Low-Medium', `At 30% instead of 20% the target falls ~₹${n0(tpAt(coreMult) - tpAt(coreMult, X.subsGross * 0.7))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating sits close to the BUY line; it depends mostly on the lender multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share) and on the value of the subsidiaries.`,
      '**Portfolio fit:** a defensive financial for investors who want vehicle-finance exposure with low credit risk. It will lag in a strong credit up-cycle and hold up better in a downturn.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross Stage 3, Jun-2026', v: `${Q1.gs3}%`, d: 'net 0.88%; PCR 49%' },
      { k: 'ROE, FY27E (standalone)', v: '{{F.roe.0|pct}}', d: '14-17% for a decade' },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `core lender ${n1(coreNow)}x vs ${n1(CORE21.med)}x median` },
      { k: 'Subsidiaries', v: `₹${n0(subsNet)}`, d: 'a share, after a 20% discount' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI. Some, like Sundaram Finance, may take fixed deposits from the public.'],
      ['AUM', 'Assets under management: the principal of all loans outstanding (₹ crore). For the AMC, the money it manages for investors.'],
      ['CV, MHCV, CE', 'Commercial vehicles; medium and heavy commercial vehicles; construction equipment.'],
      ['Disbursements', 'New loans paid out in the period.'],
      ['Yield, NII, NIM', 'Interest income ÷ average AUM; net interest income = interest earned − interest paid; NIM = NII ÷ average AUM.'],
      ['Cost of funds', 'Interest expense ÷ average borrowings.'],
      ['Credit cost', 'Impairment (loan-loss provisions and write-offs) ÷ average AUM.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, 90+ days overdue; ECL = expected credit loss provisions.'],
      ['GNPA, NNPA', 'Gross and net non-performing assets under RBI rules (net = after provisions).'],
      ['PCR', 'Provision coverage: provisions ÷ Stage 3 loans.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); Tier 1 is the equity part.'],
      ['ROA, ROE', 'Profit ÷ average assets (or AUM where stated); profit ÷ average shareholders\' equity.'],
      ['Combined ratio', 'An insurer\'s claims plus expenses ÷ premiums earned; above 100% means an underwriting loss.'],
      ['SOTP', 'Sum of the parts: each business valued separately and added up.'],
      ['Holding discount', 'A deduction from the value of stakes in other companies, because holders receive that value only through dividends.'],
      ['Core lender P/B', 'Our measure: (price − subsidiaries\' value per share) ÷ standalone book per share.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book value per share; ABV = book less net NPAs; justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': '+100%: gain on selling 25.9% of Royal Sundaram to Ageas (other income ₹611 cr).',
  'pat@FY20': '−36%: no stake-sale gain this year.',
  'pat@FY24': '+34%: includes an exceptional gain (₹1,334 cr before it).',
  'pat@FY26': '+19%: higher dividends from subsidiaries; after a ₹75 cr Labour Code charge.',
  'aum@FY24': '+27%.', 'aum@FY25': '+17%.', 'aum@FY26': '+16%.',
  'provisions@FY26': '+89%: Q1FY26 alone ₹157 cr.',
  'creditCost@FY26': '0.82% vs 0.51%.',
  'roe@FY19': 'Stake-sale gain.',
  'aum@FY27E': 'GAM: +17% (Q1 +17% YoY).',
  'provisions@FY27E': 'GAM: 0.75% of average AUM (Q1 0.71%).',
  'pat@FY27E': 'GAM: +16%; no exceptional items.',
  'pat@Q1FY26': 'Provisions ₹157 cr (credit cost 1.2%).',
  'pat@Q4FY26': '+11% YoY; dividend income.',
  'pat@Q1FY27': '+22% YoY; provisions ₹109 cr.',
};

module.exports = { risks, glossary, statementNotes };
