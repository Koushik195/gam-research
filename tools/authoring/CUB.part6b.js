// City Union Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CUB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, MX, rating, buyBelow, sellAbove, mv, cc10, postMult, postTp, postUp, noFactorTp, tpMed } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating} by a small margin, and only because mid-size bank multiples have re-rated`,
  blocks: [
    { callout: `**What you are buying:** a 122-year-old Tamil Nadu bank lending to small businesses, traders and farmers, a third of it against gold, with net NPAs back to 0.6% and ROE of ~14%. After growing 4-14% a year in FY20-FY25, advances rose 26% in FY26 (Q1FY27 +25% YoY) and we forecast EPS growth of ~16% a year (FY26-29E).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n2x(fwdPbNow)} our FY28E book and ${n1(price / F.eps[1])}x FY28E EPS, well above CUB's own ${MX.house}x median forward P/B since 2021. The house rule (${pbMult}x Sep-28E book) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); CUB's own post-Apr-2025 history gives ₹${n0(postTp)} (${pc(postUp)}, a HOLD); the street median is ₹${n0(tpMed)}. On intrinsic value the stock is not cheap: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}, and the price implies a ~{{dcf.impliedRoe|pct0}} ROE for ever.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Loan growth holds near 20% without a rise in SMA or slippages', 'Medium', 'SMA-1/2 (2.85% Jun-2026); quarterly slippages'],
      ['CASA ratio recovers toward 30%', 'Low-Medium', 'CASA 26.6% in Jun-2026, down from 32.6% in FY22'],
      ['Operating leverage from the new branches and digital lending', 'Medium', 'Cost to income below 45%'],
      ['ECL transition charge turns out small', 'Medium', 'Disclosure before Apr-2027'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['MSME stress returns (SMA book was 10.8% of loans in Sep-2024, 2.85% now)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; the bear case (+40bp) cuts FY28E EPS to ₹{{scen.bear.eps.1|n2}}`],
      ['Gold price falls sharply or RBI tightens gold-loan rules further', 'Medium', 'A third of loans; LTV 62% gives a cushion but growth would slow'],
      ['Deposit competition; CASA keeps sliding', 'Medium-High', 'Cost of funds up; NIM (3.78% Q1FY27) under pressure'],
      ['ECL transition charge and higher steady-state provisions', 'High (Apr-2027)', 'Book value hit not modelled'],
      ['New CEO (from 1-May-2026) changes risk appetite', 'Low-Medium', 'Track record of the incoming team still short'],
      ['Mid-size bank multiples reverse their 2025-26 re-rating', 'Medium', `Base multiple falls toward ${MX.sens[6].mult}x (no sector factor: ₹${n0(noFactorTp)}) or ${MX.sens[4].mult}x (large-four move)`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The value we would underwrite is lower: ₹${n0(postTp)} (${postMult}x Sep-28E book, ${pc(postUp)}), a HOLD.** The rule-as-written target needs CUB to keep a multiple it has held only since 2025; we publish it because the house method requires it and flag that it rests on the mid-size banks' re-rating.`,
      `**On the rule-based target we would stay buyers below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.**`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and gold prices.`,
      '**Portfolio fit:** a steady, low-leverage regional bank (CRAR ~22%) for investors who want MSME and gold exposure; not a deep-value idea at this price. Size positions for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross advances, Jun-2026', v: '₹67,645 cr', d: '+25% YoY; 31% gold' },
      { k: 'Net NPA, Jun-2026', v: '0.61%', d: 'GNPA 1.73%' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: 'Q1FY27 14.4%' },
      { k: 'Price ÷ FY28E book', v: n2x(fwdPbNow), d: `own median since 2021: ${MX.house}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ₹${n0(postTp)} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};
function n2x(v) { return `${v.toFixed(2)}x`; }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Old private bank', 'A private-sector bank licensed before 1993 (CUB, Karur Vysya, Federal, South Indian), usually regional, with no promoter group.'],
      ['Net / gross advances', 'Loans on the balance sheet after / before provisions.'],
      ['MSME, LBE', 'Micro, small and medium enterprises; large borrowers (CUB\'s large business enterprises segment).'],
      ['Gold loan, LTV', 'A loan secured on jewellery; loan-to-value = loan ÷ value of the gold pledged.'],
      ['CASA', 'Current and savings account deposits, the cheapest funding a bank has.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds', 'Interest paid ÷ average deposits and borrowings.'],
      ['Cost to income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost, slippages, SMA', 'Provisions ÷ average advances; new loans turning bad; special-mention accounts (1-90 days overdue).'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue); provision coverage ratio = provisions ÷ GNPA.'],
      ['ECL', 'Expected-credit-loss provisioning: provisions on expected, not incurred, losses; RBI applies it to banks from 1-Apr-2027.'],
      ['CRAR, Tier-I, RWA', 'Capital ÷ risk-weighted assets; Tier-I is core capital; RWA weights loans by risk.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book per share; price ÷ book less net NPAs; (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY20': '+4%: slowdown, then Covid at year-end.',
  'aum@FY21': '+7%.', 'aum@FY22': '+12%.',
  'aum@FY23': '+7%.', 'aum@FY24': '+6%.',
  'aum@FY25': '+14%.', 'aum@FY26': '+26%: gold and MSME.',
  'provisions@FY20': '+140%: Covid and stressed-account provisions.',
  
  'provisions@FY24': '−55% after three years of elevated provisions.',
  
  'aum@FY27E': 'GAM: +19% (guided 2-3 points above industry growth).',
  'provisions@FY27E': 'GAM: 0.5% of average advances.',
  'pat@FY27E': 'GAM: faster loan growth, stable credit cost.',
  'pat@Q1FY27': '+25% YoY: NII +31%, provisions ₹78 cr; ROA 1.57%.',
};

module.exports = { risks, glossary, statementNotes };
