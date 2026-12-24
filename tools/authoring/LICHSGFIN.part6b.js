// LIC Housing Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./LICHSGFIN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, price, pbMult, fwdPbNow, trailPb, rating, buyBelow, sellAbove, under, streetAtOurBook, tpMed, HPB, PB5 } = X;
const bp10 = F.avgAum[1] * 0.001 * (1 - 0.215) / F.pat[1] * 100; // 10bp of yield or credit cost on FY28E profit
const devHit = 9687 * 0.1 * (1 - 0.215) / F.pat[1] * 100; // 10% of the developer book lost

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating} by the house rule on a stock whose fundamentals look fair at today's price`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest HFC: a ₹3.22 lakh cr book, 84% prime home loans to salaried buyers, run at ~0.45% cost, backed by LIC, with home-loan bad debts near 1% and 25% capital. What you are also buying: a book growing at half the market\'s pace, a margin that keeps repricing down to bank rates, a developer book that is 1-in-5 bad, a profit line flattered by recoveries in FY27, and an ROE that falls below its cost of equity in our forecasts.' },
    { callout: `**What you are paying:** ${n2(trailPb)}x FY26 book, ${n2(fwdPbNow)}x our FY28E book, ${n1(price / F.eps[1])}x FY28E EPS. The house rule (own median ${n2(HPB.med)}x × the five HFCs' ${n1(PB5.f).replace('-', '−')}% move) gives ${pbMult}x Sep-28E book, {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. ${ruleText.replace('12−month', '12-month')} We would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}. **We flag the target as harsh:** it carries the de-rating of HFCs that traded at 3.5-4x book in 2021-22, which LICHFL never did. On the last 12 months the rule gives ₹${n0(under)}; the street's 0.6x on our book gives ₹${n0(streetAtOurBook)} (street median ₹${n0(tpMed)}); justified P/B gives ₹${n0(X.mv('jpb').value)}. **The value we would underwrite is ~₹${n0(under)}-${n0(streetAtOurBook)}: a HOLD around today's price, not a stock to buy for growth.**` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Book growth of 8-10% on falling balance-transfers', 'Low-Medium', 'Quarterly book growth vs disbursements; net BT-out'],
      ['NIM holds at ~2.6% as LAP and developer loans grow', 'Medium', 'Incremental yield vs book yield (8.25% vs 9.12% in Q1)'],
      ['A higher payout or buy-back using surplus capital', 'Low-Medium', 'Board decision on the dividend; CRAR'],
      ['Large recoveries from the ₹3,000 cr written-off pool', 'Medium', '₹500-600 cr guided for FY27; NCLT/DRT outcomes'],
      ['HFC valuations recover toward their history', 'Unknowable', 'PNB Housing, Can Fin, Aavas, Home First, Aptus multiples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Banks keep taking prime borrowers (balance transfers)', 'High', 'Book growth stays at 4-5%; bear case {{scen.bear.tp|inr}}'],
      ['Margin compression continues', 'High', `Each 10bp of yield ≈ ${n1(bp10)}% of FY28E profit`],
      ['Developer and LAP books relapse as they grow', 'Medium', `A 10% loss on the ₹9,687 cr project book ≈ ${n1(devHit)}% of FY28E profit`],
      ['Rate cuts: banks pass them on first', 'Medium', 'Another round of BT-out and repricing'],
      ['Management churn / strategy reset', 'Medium', 'MD & CEO is an LIC officer on a fixed term'],
      ['Recoveries and provision releases do not repeat', 'High (by FY28)', `Our FY28E credit cost is only 0.12%; each extra 10bp ≈ ${n1(bp10)}% of FY28E profit`],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender registered with the RBI (supervised by the National Housing Bank) that mainly makes home loans.'],
      ['IHL, LAP, LRD', 'Individual home loans; loans against property (secured on a home or shop, any purpose); lease-rental discounting (loans against rent receivable).'],
      ['Project (developer) loans', 'Construction finance to real-estate developers, drawn as the building rises.'],
      ['Balance transfer (BT-out)', 'A borrower moving a home loan to another lender at a lower rate.'],
      ['Yield, cost of funds, spread', 'Interest income ÷ average loans; interest expense ÷ average borrowings; the difference.'],
      ['NIM', 'Net interest income ÷ average loans (our basis) or ÷ average interest-earning assets (company basis).'],
      ['Stage 1 / 2 / 3, ECL, PCR', 'Ind AS 109 buckets: performing, 31-90 days overdue, 90+ days overdue (NPA); ECL = expected credit loss provision; PCR = provisions ÷ Stage 3 loans.'],
      ['Written-off pool', 'Loans removed from the balance sheet (fully provided) but still pursued; recoveries now reduce the impairment charge.'],
      ['NARCL, ARC', 'National Asset Reconstruction Company; asset reconstruction companies buy bad loans for cash and security receipts.'],
      ['CRAR', 'Capital ÷ risk-weighted assets; HFC minimum 15%.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book = book less net Stage 3 loans.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a stock deserves for its returns and growth.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Share-issue-neutral', 'For dates before a share issue, P/B on market value plus the issue proceeds, so the history is not distorted by new capital.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '+10%: last double-digit year.',
  'aum@FY24': '+4%: disbursements fell to ₹58,937 cr.',
  'aum@FY26': '+4%: ~₹34,000 cr of balance-transfers to banks in Q2-Q4.',
  'nii@FY24': '+35%: lending rates raised faster than funding costs.',
  'nii@FY25': '−6%: margin gave back part of the FY24 gain.',
  'provisions@FY22': '₹1,988 cr: Covid-era and developer-book provisions; Stage 3 4.64%.',
  'provisions@FY25': '₹261 cr: recoveries and lower slippage.',
  'provisions@FY26': '₹554 cr: incl. ARC sale (₹70 cr cash in Q4); Stage 3 2.15%.',
  'pat@FY22': '−17%: provisions up; shares +9% after the Sep-2021 issue to LIC.',
  'eps@FY22': '−23%: 4.54 crore new shares issued to LIC (Sep-2021).',
  'netWorth@FY22': '+₹2,336 cr preferential issue to LIC.',
  'pat@FY24': '+65%: NIM 3.09% (our basis).',
  'pat@FY26': '+3%: NIM down, provisions up.',
  'roe@FY24': 'Peak margin; leverage ~9x.',
  'feeIncome@FY26': 'Incl. recoveries from written-off loans (moved to impairment from Q1FY27).',
  'aum@FY27E': 'GAM: +7% vs guidance 8-10%; Q1 +0.4% QoQ.',
  'nim@FY27E': 'GAM: yield 8.76%, cost of funds 7.15%.',
  'provisions@FY27E': 'GAM: recoveries offset new provisions (Q1 write-back ₹164 cr).',
  'pat@Q1FY27': '+10% YoY: impairment write-back ₹164 cr (standalone).',
  'expenses@Q1FY27': 'Impairment −₹164 cr incl. written-off recoveries (reclassified).',
};

module.exports = { risks, glossary, statementNotes };
