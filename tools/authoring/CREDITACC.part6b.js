// CreditAccess Grameen report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CREDITACC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPbNow, pbAll, pbPost, rating, buyBelow, sellAbove, mv, Q1, cc10, underwrite, tpMed, SG } = X;
const cof10 = F.avgBorrowings[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp cost of funds, % of FY28E PAT
const ka = SG.states.rows.find(r => /Karnataka/.test(r[0]))[1];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the best operator in a cyclical business, priced about right',
  blocks: [
    { callout: `**What you are buying:** India's largest microfinance institution on its own description (₹${n0(Q1.aum)} cr of AUM), with one of the industry's lowest cost bases, profitable through Covid and the FY25 stress, now back to a ${Q1.roeCo}% ROE quarter and growing retail finance to ~25% of AUM. Capital is ample (CRAR ${Q1.crar}%) and no equity is needed for the plan.` },
    { callout: `**What you are paying:** ${n1(trailPbNow)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against a ${pbAll}x forward median since 2021 and ${pbPost}x since the stress began. The house rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}; on the post-stress window we would underwrite ~₹${n0(underwrite.tp)}, also a HOLD. The cross-checks agree (P/E ₹${n0(mv('pe').value)}, justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}); the street (median ₹${n0(tpMed)}) is well above all of them.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Credit cost holding below 3% through the price cuts', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27: PAR 15+ accretion, X-bucket collection efficiency'],
      ['Promoter sale resolved with a strategic buyer on fair terms for minorities', 'Uncertain', 'Stock-exchange disclosures; any open offer'],
      ['Retail finance growing with credit cost near microfinance levels', 'Medium', 'Retail-finance PAR and Stage 2/3 as the book seasons'],
      ['Multiple back toward the pre-stress ~2.4x', 'Low-Medium', 'Bull case: {{scen.bull.tp|inr}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A new state-level shock (ordinance, loan-waiver campaign, natural disaster) in a core state', 'Medium over three years', `Karnataka is ${ka}% of AUM; a FY25-type year takes credit cost to 6-7%. Bear case: target {{scen.bear.tp|inr}}`],
      ['Over-lending as industry guardrails loosen and competitors return', 'Medium', 'The FY25 stress followed the industry\'s fastest growth; watch borrowers with 3+ lenders (2.6% of CreditAccess\'s)'],
      ['Promoter exit: repeated block sales or a sale that changes strategy', 'Medium', 'Supply overhang; possible change in pricing, funding or dividend policy'],
      ['Price cuts larger or faster than planned (regulatory or political pressure)', 'Low-Medium', 'NIM −50bp ≈ −8% of FY28E profit (our arithmetic)'],
      ['Funding costs rise; rating action', 'Low', `Each 10bp of cost of funds is ~${n1(cof10)}% of FY28E profit`],
      ['Income-tax demand (₹122.63 cr) crystallises', 'Low (company: remote)', '~1.5% of FY26 net worth; one-off'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The value we would underwrite (~₹${n0(underwrite.tp)}) sits at the top of that range: below it, the stock is fair-to-cheap for a business earning ~18% through the cycle.`,
      `**Biggest swing factors:** credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share). The peer set matters as much as either: the ten-lender set gives ₹1,590 (BUY).`,
      '**Portfolio fit:** a cyclical financial with a strong operator: own it for through-cycle returns, sized for a bear case near {{scen.bear.tp|inr}}. We would rather add after a shock than after a record quarter.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ROE, Q1FY27', v: `${Q1.roeCo}%`, d: 'from 3.4% a year earlier; guidance 16-20% for FY27' },
      { k: 'Credit cost, Q1FY27', v: `${Q1.creditCostPctNonAnn}%`, d: 'for the quarter, from 2.23% a year earlier' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `forward median ${pbAll}x since 2021, ${pbPost}x since Oct-2024` },
      { k: 'Target (house rule)', v: '{{dcf.tp|inr}}', d: `we would underwrite ~₹${n0(underwrite.tp)} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC-MFI', 'A non-banking financial company that the RBI classifies as a microfinance institution: most of its loans must be collateral-free loans to low-income households.'],
      ['Microfinance / group loan (JLG)', 'Small collateral-free loans to women in groups that meet weekly or fortnightly; group members know and vouch for each other.'],
      ['Retail finance', 'CreditAccess\'s individual loans: business loans, secured business loans, housing loans, two-wheeler loans.'],
      ['AUM', 'Assets under management: all loans the company manages, incl. pools sold to banks.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average AUM (our basis; the company divides by average total assets).'],
      ['Cost-to-income, opex/AUM', 'Operating expenses ÷ net total income; operating expenses ÷ average AUM.'],
      ['Credit cost', 'Impairment on loans (new provisions plus write-offs net of provisions released) ÷ average AUM.'],
      ['PAR 0+ / 15+ / 90+', 'Portfolio at risk: loans with any payment overdue by more than 0, 15 or 90 days, as % of loans.'],
      ['X-bucket collection efficiency', 'Collections from borrowers who were not overdue at the start of the month: the cleanest read on new stress.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, under-performing and non-performing loans. CreditAccess moves group loans to Stage 2 after 15 days and Stage 3 after 60. ECL = expected credit loss provisions.'],
      ['GNPA / NNPA', 'Gross / net non-performing (Stage 3) loans as % of loans.'],
      ['Write-off', 'Removing a loan judged uncollectable from the books (it may still be pursued).'],
      ['MFIN guardrails', 'Self-regulatory limits the microfinance industry association set in 2024-25 on how many lenders and how much debt a borrower may have.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); Tier 1 is the core equity part.'],
      ['ROA, ROE', 'Profit ÷ average assets (or AUM); profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Set move', 'How far the peer lenders\' P/B at the 30-Sep-2026 close is above or below each one\'s own five-year median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Covid year: provisions ₹771 cr (credit cost ~6.7% on the company basis); still profitable.',
  'pat@FY23': 'Recovery: credit cost 2.4%, AUM +27%.', 'pat@FY24': 'Peak: ROE 24.9%, credit cost 2.1% (company basis).',
  'pat@FY25': '−63%: microfinance stress; credit cost 7.7%; Karnataka ordinance in Q4.', 'pat@FY26': '+46%: credit cost 6.74% incl. 0.64pp from a new ECL model; profit rebuilt quarter by quarter.',
  'provisions@FY21': 'Covid.', 'provisions@FY25': 'Industry-wide stress (borrower over-indebtedness); ₹1,930 cr (4.3x FY24).', 'provisions@FY26': 'Incl. ₹39 cr West Asia overlay (Q4) and the new ECL model.',
  'aum@FY25': '−3%: lending tightened during the industry stress (our reading).', 'aum@FY26': '+14%: retail finance 18% of AUM by Mar-26.',
  'aum@FY27E': 'GAM: +21%, within the 20-25% guidance.', 'provisions@FY27E': 'GAM: 3.3% of average AUM vs 3-4% guidance and ~2.8% annualised in Q1FY27.',
  'pat@FY27E': `GAM: ~₹${n0(X.rest27)} cr a quarter needed for Q2-Q4 vs ₹${Q1.pat} cr in Q1 (price cuts, credit cost normalising).`,
  'pat@Q3FY25': 'Loss: credit cost peaked as industry stress spread.', 'pat@Q4FY25': '₹47 cr: Karnataka ordinance disrupted collections.',
  'pat@Q1FY26': '₹60 cr: credit cost 2.23% for the quarter.', 'pat@Q2FY26': '₹126 cr: write-offs ₹683 cr.', 'pat@Q3FY26': '₹252 cr.', 'pat@Q4FY26': '₹340 cr: new ECL model; ₹39 cr overlay.',
  'pat@Q1FY27': `₹${Q1.pat} cr: record; ROA ${Q1.roaCo}%, ROE ${Q1.roeCo}%.`,
  'roe@FY21': 'Covid year.', 'roe@FY25': 'Stress year; still positive.', 'roe@FY26': 'Recovery; 10.7% on the company basis.',
};

module.exports = { risks, glossary, statementNotes };
