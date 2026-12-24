// Tata Capital report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./TATACAP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, trailPb, PBW, rating, buyBelow, sellAbove, mv, Q1 } = X;
const bp10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of margin or credit cost, % of FY28E profit

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a high-quality lender at a full price',
  blocks: [
    { callout: `**What you are buying:** the Tata group's lending platform: ₹2.9 lakh cr of mostly prime, diversified loans, AAA funding, Stage 3 ${Q1.gs3Pct}%, credit cost ~1%, a housing subsidiary earning 18% ROE, and growth of 22-28%. Profit grows ~34% in FY27 and ~24% a year after in our model; ROE rises from 12.3% to ~15.5% by FY29E, mostly from leverage and lower costs.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x FY26 book, ${n1(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS for a 14-15% ROE against a ${n1(V.ke)}% cost of equity. The street's method at our derived multiple gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) are 20-30% below the price. The market is already paying for management's 17-18% ROE.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM rises 20-25bp as high-margin products grow (management\'s plan)', 'Medium', 'Q2FY27 results (due by mid-November 2026); high-margin AUM growth catching up with disbursements (+38%)'],
      ['Cost-to-income reaches 33-34% by FY28', 'Medium', 'Quarterly cost ratio (36.4% in Q1FY27)'],
      ['Motor Finance starts growing at a ~2% ROA', 'Medium', 'Net AUM after Jun-2026 (₹24,445 cr)'],
      [`A price at or below ~₹${n0(buyBelow)} (our buy-below level)`, 'Medium', 'The stock traded at ₹298-383 in its first year'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A credit cycle reaches the young, fast-grown book (unsecured retail, microfinance, SME, CVs)', 'Medium', `Each 10bp of credit cost is ~${n1(bp10)}% of FY28E profit; bear case (+50bp) target {{scen.bear.tp|inr}}`],
      ['Funding costs keep rising faster than loans reprice', 'Medium', `Each 10bp of NIM is ~${n1(bp10)}% of FY28E profit`],
      ['Promoter sell-down to 75% (an offer for sale or new shares)', 'High (timing unknown)', '~10% of the company to be placed; a supply overhang'],
      ['Capital raise below book in FY29', 'Low', 'Management says capital lasts till mid-2028 at guided growth'],
      ['IRDAI caps on insurance commissions; RBI revolving-credit rules', 'Medium', 'Fee income ~1.2% of AUM; insurance share not disclosed'],
      ['Corporate book (15% of AUM, +47% YoY) produces a large single-name loss', 'Low-Medium', 'Average corporate ticket ₹41-165 cr'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The 30-Sep price (₹${n0(price)}) sits in the band. The rating moves with the multiple: at the own median with no sector move (${n2(PBW.med)}x) the target would be ~₹${n0(Math.round(PBW.med * bvSep28 / 5) * 5)} (BUY); at 2.0x (justified P/B) ~₹${n0(Math.round(2.0 * bvSep28 / 5) * 5)} (SELL).`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), margin and losses (10bp of either ≈ ${n1(bp10)}% of FY28E profit), and growth.`,
      '**Portfolio fit:** a core, lower-risk financials holding for investors who want diversified retail and SME credit with a strong parent; not cheap enough to be a value idea, and the ROE has to rise for the price to work.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'AUM growth, Q1FY27', v: `${Q1.aumGrowthYoY}%`, d: `${Q1.aumGrowthExMotorYoY}% excluding Motor Finance` },
      { k: 'Credit cost, Q1FY27', v: `${Q1.creditCostPct}%`, d: 'guidance <1% by FY28' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%; guidance 17-18%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since Nov-2025 ${n2(PBW.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that cannot take current or savings deposits.'],
      ['Upper-layer NBFC', 'The largest non-bank lenders under the RBI\'s scale-based regulation; they face bank-like rules and must be listed.'],
      ['AUM (net)', 'Assets under management: all loans the company manages, net of provisions as the company reports it (₹2,90,502 cr, Jun-2026).'],
      ['TCHFL', 'Tata Capital Housing Finance: the housing-loan subsidiary (home loans, LAP, developer finance).'],
      ['TMFL / Motor Finance', 'Tata Motors Finance, merged into Tata Capital in May-2025; its vehicle-loan book is reported as Motor Finance.'],
      ['LAP, SME, CV, ILMSCV', 'Loan against property; small and medium enterprises; commercial vehicle; intermediate, light, medium and small commercial vehicles.'],
      ['NII, NIM', 'Net interest income; net interest margin (our model: NII ÷ average AUM).'],
      ['Cost of funds / borrowings', 'Interest expense ÷ average borrowings.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + fees and other income).'],
      ['Credit cost', 'Loan losses and provisions ÷ average loans (company) or AUM (our model).'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, 90+ days overdue (non-performing). ECL = expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing (Stage 3) loans as % of loans; provision cover = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['CRAR, Tier 1, CET1', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); Tier 1 and common equity Tier 1 are the core-equity parts.'],
      ['Rights issue', 'New shares offered to existing shareholders in proportion to their holdings.'],
      ['Minimum public shareholding', 'The rule that at least 25% of a listed company\'s shares must be held by the public.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g): the multiple a steady ROE and growth rate support.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY22': '+22%: post-Covid recovery.', 'aum@FY23': '+29%.', 'aum@FY24': '+35%.',
  'aum@FY25': '+46%: includes ₹33,513 cr of Tata Motors Finance (merged with effect from 1-Apr-2024); +25% without it.',
  'aum@FY26': '+20% (+28% excluding Motor Finance, which shrank to ₹25,390 cr).',
  'provisions@FY21': 'Covid: 2.0% of loans.', 'provisions@FY23': 'Cycle low: 0.6%.', 'provisions@FY24': '0.4% of loans.',
  'provisions@FY25': '+366%: TMFL vehicle book and unsecured stress; ex-TMFL ₹1,530 cr.', 'provisions@FY26': '+8%: 1.2% of loans; Motor Finance and unsecured improving.',
  'pat@FY23': '+84%: credit cost at the cycle low; ₹712 cr one-off gain (investment sale).', 'pat@FY25': '+16%: TMFL losses inside; ₹123 cr non-recurring gain.', 'pat@FY26': '+32% attributable; ₹33 cr net one-off charge (labour codes).',
  'patAttrib@FY23': 'Includes ₹712 cr one-off gain.', 'patAttrib@FY26': 'Attributable to owners ₹4,846 cr.',
  'netWorth@FY26': '+39%: rights issue ₹1,752 cr (Jul-2025), IPO ₹6,846 cr (Oct-2025); TMFL shares already counted at Mar-2025.',
  'netWorth@FY25': '+41%: TMFL merger (shares pending issue, ₹4,163 cr) and a ₹1,489 cr rights issue.',
  'nim@FY25': 'TMFL\'s higher-yield, higher-cost book.', 'roe@FY23': 'Peak, helped by a one-off gain.', 'roe@FY26': 'Equity raises dilute ROE.',
  'aum@FY27E': 'GAM: +22% (guidance 23-25%).', 'provisions@FY27E': 'GAM: 1.0% of AUM (guidance <1%).', 'pat@FY27E': 'GAM: ~5% below Motilal Oswal.',
  'creditCost@FY25': 'TMFL year.', 'creditCost@FY26': 'Improving.',
  'pat@Q3FY26': 'Includes a labour-codes exceptional charge (₹32 cr after tax).', 'pat@Q1FY27': '+56% YoY (attributable ₹1,547 cr); credit cost 1.0%.',
  'sales@Q1FY27': '+15% YoY.',
};

module.exports = { risks, glossary, statementNotes };
