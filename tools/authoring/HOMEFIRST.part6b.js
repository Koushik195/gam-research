// Home First Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./HOMEFIRST.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc1, price, pbMult, bvSep28, fwdPbNow, trailPb, rating, buyBelow, sellAbove, mv, ruleTp, ruleUp, ownMed, factor, Q1 } = X;
const nti5 = F.avgAum[1] * 0.0005 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 5bp of margin as % of FY28E profit
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run lender at about fair value; the rule says SELL because the whole group de-rated',
  blocks: [
    { callout: `**What you are buying:** a focused affordable-housing lender with a ~4% ROA, a 5%+ spread held through the rate cycle, Stage 3 loans steady at ~1.8%, ~25% AUM growth, AA funding, an independent board and an institutional register. Profit compounds at ~20% a year in our model and book at ~14-15%.` },
    { callout: `**What you are paying:** ${n2(trailPb)}x trailing book and ${n2(fwdPbNow)}x our FY28E book for a ${n1(F.roe[0])}-${n1(F.roe[2])}% ROE against a ${n1(V.ke)}% cost of equity. Our rule (QIP-neutral own median ${n2(ownMed)}x × sector ${pc1(factor)}) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; the cross-checks (₹${n0(mv('ri').value)}-${n0(mv('pe').value)}) say the price is close to fair value; the street (2.6x FY28E) says 25%+ upside. We side with the cross-checks on what the business is worth and with the rule on the rating.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A sector re-rating: HFC P/B multiples recover toward their five-year medians', 'Medium', 'Peers\' P/B each quarter; the rule\'s sector factor'],
      ['ROE back above 16% as leverage rebuilds (faster growth, higher payout or a buyback)', 'Medium', 'CRAR, leverage and payout'],
      ['Opex falls to the bottom of the 2.6-2.7% band while growth holds at 25%', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      [`A price fall to ~₹${n0(buyBelow)} or below (our buy-below level)`, 'Low-Medium', 'Price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Income stress among informal and self-employed borrowers (32% of AUM); a Covid-like shock', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case (+35bp) {{scen.bear.tp|inr}}`],
      ['Banks move down-market: BT-out of the best borrowers and pressure on yields', 'Medium', `Each 5bp of margin is ~${n1(nti5)}% of FY28E profit`],
      ['Growth slows below 20% as ticket sizes and competition rise', 'Medium', 'Lower EPS growth; ROE rebuild takes longer'],
      ['Co-lending and assignment appetite of banks falls (21% of funding)', 'Low-Medium', 'More on-book funding; higher leverage sooner'],
      ['Key-person risk: CFO change; founder-CEO dependence', 'Low-Medium', 'Execution and investor confidence'],
      ['Gujarat-specific stress (29% of AUM)', 'Low', 'Concentrated credit losses'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers the rule says buy below ~₹${n0(buyBelow)} and sell above ~₹${n0(sellAbove)}.** The 30-Sep price (₹${n0(price)}) is ~${n0((price / sellAbove - 1) * 100)}% above the sell line. Without the QIP adjustment the target would be ₹${n0(ruleTp)} (${pc1(ruleUp)}, HOLD).`,
      `**The value we would underwrite is ~₹1,050-1,100** (justified P/B and P/E cross-checks), i.e. about the price: a hold for owners, not a buy, and a sale only for those who want to follow the sector de-rating rule strictly.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share) and the sector factor. Earnings risk is lower: our FY27-28E EPS is within 2% of the street.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ROA, Q1FY27', v: `${Q1.roa}%`, d: 'company basis, on own assets' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'CRAR, Jun-2026', v: `${Q1.crar}%`, d: 'after the ₹1,250 cr QIP' },
      { k: 'HFC P/B vs 5-yr median', v: pc1(factor), d: 'median of five peers' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender specialising in property loans, regulated by the RBI and supervised by the National Housing Bank (NHB).'],
      ['Affordable housing finance', 'Small home loans (here ~₹12 lakh) to lower- and middle-income families, often with informal income.'],
      ['AUM', 'Assets under management: all loans HomeFirst manages, including those sold to banks (assignment) or co-lent, which it still services.'],
      ['Direct assignment (DA), co-lending', 'Selling a pool of loans to a bank while continuing to service them; lending jointly with a bank, which funds most of each loan.'],
      ['LAP', 'Loan against property: a loan secured on a home or shop for other purposes.'],
      ['BT-out', 'Balance transfer: a borrower refinances with another lender at a lower rate.'],
      ['PLR', 'Prime lending rate: HomeFirst\'s reference rate for its floating-rate loans.'],
      ['Spread, NIM', 'Portfolio yield minus cost of borrowing; net interest margin = net interest income ÷ average loans (company) or AUM (our model).'],
      ['Credit cost', 'Loan losses and provisions ÷ average assets (company) or AUM (our model).'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, non-performing (90+ days). ECL = expected credit loss provisions.'],
      ['DPD', 'Days past due: 30+ DPD is the share of loans more than 30 days overdue.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs); Tier 1 is the core equity part.'],
      ['QIP', 'Qualified institutions placement: new shares sold to institutional investors.'],
      ['QIP-neutral P/B', 'Our adjustment: for dates before the Apr-2025 QIP, the ₹1,250 cr raised is added to market value (and to book where the book was pre-issue), so old and new P/B readings are on the same capital base.'],
      ['Leverage', 'Total assets ÷ net worth.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '+14%: Covid year; disbursements fell to ₹1,097 cr.',
  'aum@FY22': '+30%: post-Covid rebound.', 'aum@FY23': '+34%: branch expansion (80 → 111).', 'aum@FY24': '+35%.', 'aum@FY25': '+31%.',
  'aum@FY27E': 'GAM: +25%, in line with guidance.',
  'nii@FY22': '+38%: funding costs fell while loans repriced slowly.', 'nii@FY23': '+45%: PLR raised 125bp in 2022-23.', 'nii@FY26': '+38%: QIP equity funds loans interest-free; cost of funds down.',
  'provisions@FY20': 'Covid provisions begin.', 'provisions@FY21': '+95%: Covid; 0.8% of assets.', 'provisions@FY22': '−22%: Covid losses fading.',
  'provisions@FY26': '+98%: Stage 3 cover raised to 24% and overlays kept; 0.4% of assets, top of guidance.',
  'pat@FY22': '+86%: includes a one-time deferred-tax reversal (adjusted PAT ₹174 cr).', 'pat@FY26': '+41%: QIP capital and a wider spread.',
  'netWorth@FY26': '+73%: ₹1,250 cr QIP (Apr-2025) plus retained profit.',
  'roe@FY21': 'Covid.', 'roe@FY26': 'Diluted by the QIP.', 'roe@FY27E': 'GAM: first full year on the enlarged equity.',
  'creditCost@FY21': 'Covid.', 'creditCost@FY26': 'Stage 3 cover raised; overlays.',
  'sales@Q1FY25': 'AUM growth of ~30%.',
  'pat@Q1FY27': '+34.5%: AUM +25.7%; credit cost 40bp.',
};

module.exports = { risks, glossary, statementNotes };
