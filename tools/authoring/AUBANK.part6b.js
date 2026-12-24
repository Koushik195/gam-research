// AU SFB report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./AUBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, MX, rating, buyBelow, sellAbove, mv, cc10, postMult, postTp, postUp, tpMed } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating} either way; the size of the upside depends on which multiple you believe`,
  blocks: [
    { callout: `**What you are buying:** India's largest small finance bank, close to a universal licence, growing loans and deposits ~1.5x as fast as private banks, with two-thirds of the book in secured retail loans it has underwritten for 25 years. Returns are recovering (ROE 15.6% in Q1FY27 vs 13-14% in FY24-26) as microfinance losses fade, and we forecast EPS growth of ~25% a year to FY29E.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPbNow)}x our FY28E book and ${n1(price / F.eps[1])}x FY28E EPS, below AU's own ${MX.house}x median forward P/B since 2021 but the highest P/B among mid-size banks. The house rule (${pbMult}x Sep-28E book) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the post-2024 rule gives ₹${n0(postTp)} (${pc(postUp)}); the street median is ₹${n0(tpMed)}. On intrinsic value the stock is not cheap: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}, and the price implies a ~{{dcf.impliedRoe|pct0}} ROE for ever.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Final universal-bank licence', 'Medium (timing unknown)', 'RBI decision on the Mar-2026 application'],
      ['Cost of funds falls toward mid-size banks (~6.25%)', 'Low-Medium', 'Quarterly cost of funds; CASA ratio back above 30%'],
      ['Cost to assets below 4% for a full year', 'Medium', 'Opex growth vs ~100 new branches a year'],
      ['ECL impact turns out small', 'Medium', 'Disclosure before Apr-2027'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Microfinance, card or vehicle losses return (FY25 credit cost 2.0% of advances)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; the bear case (+50bp) cuts FY28E EPS to ₹{{scen.bear.eps.1|n2}}`],
      ['Deposit competition in tight liquidity; rates rise', 'Medium-High', 'Cost of funds stays ~6.5%; NIM drifts down'],
      ['ECL transition charge and higher steady-state provisions', 'High (Apr-2027)', 'Book value hit not modelled; +10bp already in our FY28E credit cost'],
      ['Licence delayed or comes with conditions', 'Medium', 'Removes the bull case; multiple toward the post-2024 level'],
      ['Equity raise to fund growth', 'Medium', 'Dilution; Tier-I ~15% by FY29E on our numbers'],
      ['Mid-size bank multiples reverse their 2025-26 re-rating', 'Medium', `Base multiple falls toward ${MX.sens[6].mult}x (no sector factor) or ${MX.sens[4].mult}x (large-four move)`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The value we would underwrite is ₹${n0(postTp)} (${postMult}x Sep-28E book, ${pc(postUp)}), also a BUY.** The rule-as-written target needs AU to trade at a multiple it has not seen since 2021; we show it because the house method requires it and flag that it rests on three old private banks' re-rating.`,
      `**On the rule-based target we would stay buyers below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.**`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS) and the licence.`,
      '**Portfolio fit:** a growth bank for investors who accept mid-teens ROE today for the chance of a cheaper-funded universal bank tomorrow; size positions for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross loans, Jun-2026', v: '₹1.44 lakh cr', d: '+23% YoY; 89% secured' },
      { k: 'Cost of funds, Q1FY27', v: '6.48%', d: '−60bp YoY; CASA 29%' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: 'Q1FY27 15.6%' },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `own median since 2021: ${MX.house}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ₹${n0(postTp)} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Small finance bank (SFB) / universal bank', 'An SFB is a bank licensed (from 2015) to serve smaller borrowers, with priority-sector and loan-size rules. A universal bank is a full commercial bank without those limits.'],
      ['Net advances / GLP / gross advances', 'Loans on the balance sheet after provisions; gross loan portfolio adds assigned (sold but serviced) loans; gross advances are before provisions.'],
      ['Wheels, MBL, EEFI, REG', 'Vehicle loans; micro-business loans (secured on property); emerging-enterprise finance; real-estate group lending.'],
      ['MFI, CGFMU', 'Microfinance (small group loans to women borrowers); Credit Guarantee Fund for Micro Units, a government guarantee that covers 96% of AU\'s MFI book.'],
      ['CASA', 'Current and savings account deposits, the cheapest funding a bank has.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds', 'Interest paid ÷ average deposits and borrowings.'],
      ['Cost to assets, cost-to-income', 'Operating expenses ÷ average total assets; operating expenses ÷ (NII + other income).'],
      ['Credit cost, slippages', 'Provisions ÷ average advances (ours) or assets (company); new loans turning bad in the period.'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue); provision coverage ratio = provisions ÷ GNPA.'],
      ['ECL', 'Expected-credit-loss provisioning: provisions on expected, not incurred, losses; RBI applies it to banks from 1-Apr-2027.'],
      ['CRAR, Tier-I, RWA', 'Capital ÷ risk-weighted assets (minimum 15% for SFBs); Tier-I is core capital; RWA weights loans by risk.'],
      ['LCR, CD ratio', 'Liquid assets ÷ 30-day outflows; loans ÷ deposits.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book per share; price ÷ book less net NPAs; (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY19': 'Deposit-led growth in the second banking year.',
  'aum@FY21': '+28%: disbursements picked up in H2FY21.',
  'aum@FY22': '+33%.', 'aum@FY23': '+27%.', 'aum@FY24': '+25%.',
  'aum@FY25': '+46%: Fincare SFB merged in from 1-Apr-2024.',
  'aum@FY26': '+25%: wheels, commercial banking and gold.',
  'otherIncome@FY21': 'Incl. ₹651 cr gain on the Aavas stake sale.',
  'otherIncome@FY24': 'Restated: bad-debt recovery moved to provisions.',
  'otherIncome@FY26': 'Incl. ₹389 cr treasury (₹300 cr in Q1FY26 from RBI liquidity operations).',
  'provisions@FY21': 'Covid provisions (₹140 cr) incl.; restated basis.',
  'provisions@FY23': 'Cycle low (0.3% of advances).',
  'provisions@FY25': '+360%: MFI and card stress; Fincare book.',
  'provisions@FY26': '−10%: unsecured stress normalising.',
  'pat@FY21': 'Incl. Aavas stake-sale gain.', 'pat@FY24': '+7%: funding costs up 84bp; ₹57 cr merger costs.', 'pat@FY25': '+37%: Fincare added; MFI losses.', 'pat@FY26': '+25%: lower credit cost and cost of funds.',
  'nim@FY25': 'Distorted: Fincare in closing, not opening, advances.',
  'roe@FY23': 'Diluted by the ₹2,000 cr equity raise.',
  'aum@FY27E': 'GAM: +23% (2-2.5x nominal GDP guidance).',
  'provisions@FY27E': 'GAM: 1.15% of average advances (guided below FY26).',
  'provisions@FY28E': 'GAM: 1.25% incl. ~10bp for ECL from 1-Apr-2027.',
  'pat@FY27E': 'GAM: lower credit cost, operating leverage.',
  'pat@Q4FY26': '+65% YoY: seasonally strong quarter; ROA 1.8%.',
  'pat@Q1FY27': '+37% YoY: provisions −30%, NII +32%; treasury ₹9 cr.',
};

module.exports = { risks, glossary, statementNotes };
