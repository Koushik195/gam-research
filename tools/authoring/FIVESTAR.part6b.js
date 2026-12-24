// Five-Star Business Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./FIVESTAR.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, trailPb, PBW, rating, buyBelow, sellAbove, mv, Q1, SENS, bp10 } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an exceptional niche lender recovering from a real break, priced for the break to last',
  blocks: [
    { callout: `**What you are buying:** a lender that makes ~8% a year after tax on every rupee it lends, secured on its borrowers' homes, with 52% CRAR, AA- funding and no need for capital for years. Growth is back (record disbursements, guidance ~20%) and delinquency flows have turned. But GNPA is still rising (${Q1.gnpa}%), cover has been run down, the CEO left in 2025 and four southern states are 88% of the book.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x trailing book, ${n1(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS, for an ROE of ~${n1(F.roe[1])}% against a ${n1(V.ke)}% cost of equity. The house rule gives ${pbMult.toFixed(1)}x Sep-28E book and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The rule leans on 2023-24 multiples; post-break it gives ${SENS[4].x.toFixed(1)}x (₹${n0(SENS[4].tp)}). Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) are both above the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['GNPA falls below 3% with slippage under 0.6% a quarter, as guided', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27'],
      ['AUM growth of ~20% in FY27 without a rise in 30+ DPD', 'Medium', 'Monthly disbursements of ₹600-670 cr; 30+ DPD below 12%'],
      ['Leverage rises faster (new product, buyback or higher payout)', 'Low-Medium', 'Product launch details; capital allocation commentary'],
      [`A price at or below ~₹${n0(buyBelow)}`, 'Already there', `The 30-Sep price ₹${n0(price)} is below our buy-below level`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A second round of borrower over-leverage in the South (microfinance, gold, unsecured)', 'Medium', `Each 10bp of credit cost is ~${n1(bp10)}% of FY28E profit; bear case (+70bp) target {{scen.bear.tp|inr}}`],
      ['Yields fall further as tickets rise and rivals compete', 'Medium', `Each 10bp of yield is ~${n1(bp10)}% of FY28E profit; bear case −30bp`],
      ['Repo hike: bank borrowings reprice before the loan book', 'Medium-High (expected by many in late Sep-2026)', 'Bear case adds 25bp to funding cost'],
      ['Key-person and staff risk (CMD-led after the CEO exit; rivals poaching staff)', 'Medium', 'Opex already +21%; underwriting quality depends on people'],
      ['State-level intervention in lending (as in Karnataka, 2025)', 'Low-Medium', 'Collections in the affected state; Karnataka is 5% of AUM'],
      ['The new product carries more risk than micro-LAP', 'Unknown', 'Not in our numbers; details expected within months of Jul-2026'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The 30-Sep price (₹${n0(price)}) is below the buy line. The rating is sensitive to the window: on the post-break multiple (${SENS[4].x.toFixed(1)}x) the target is ~₹${n0(SENS[4].tp)} (HOLD), on the last-12-month multiple (${SENS[5].x.toFixed(1)}x) ~₹${n0(SENS[5].tp)}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), loan losses and yield (10bp of either ≈ ${n1(bp10)}% of FY28E profit), and growth.`,
      '**Portfolio fit:** a recovery position in a high-quality niche lender, for investors who can wait two quarters for proof; size it for the possibility that FY26 was a preview rather than a one-off.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ROA on AUM, Q1FY27', v: `${Q1.roaAum}%`, d: 'FY25: 9.96%' },
      { k: 'Gross NPA, Jun-2026', v: `${Q1.gnpa}%`, d: 'guided below 3%' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since Mar-23 ${n2(PBW.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that cannot take current or savings deposits. Five-Star is a non-deposit-taking, systemically important NBFC.'],
      ['Micro-LAP / small business loan', 'A small loan against property: here ₹3-5 lakh on average, secured on the borrower\'s (usually self-occupied) house.'],
      ['AUM', 'Assets under management: principal outstanding on all loans, including securitised ones.'],
      ['Disbursements', 'New loans paid out in a period.'],
      ['Yield, cost of funds, spread', 'Interest earned ÷ average loans; interest paid ÷ average borrowings; the difference. Company figures use monthly-average AUM; ours use (opening + closing) ÷ 2.'],
      ['NII, NIM', 'Net interest income; NII ÷ average AUM (the company includes fees and treasury income in its NIM).'],
      ['Opex, cost-to-income', 'Operating expenses incl. depreciation; opex ÷ net income before provisions.'],
      ['Credit cost', 'Loan losses and provisions ÷ average AUM.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 31-90 days overdue, 90+ days overdue (non-performing). ECL = expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net Stage 3 loans as % of AUM; provision cover = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['30+ DPD, x-bucket', 'Loans 30 or more days past due (% of AUM); x-bucket collections = collections from customers who were current at the start of the month.'],
      ['Slippage ratio', 'New NPAs plus write-offs in a quarter ÷ opening standard AUM (company definition, not annualised).'],
      ['Write-off', 'Removing a bad loan from the books after providing for it; recoveries later go to other income.'],
      ['CRAR', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs).'],
      ['MFIN guardrails', 'Microfinance industry rules (2024-25) limiting the number of lenders and total debt per borrower.'],
      ['Leverage', 'Total assets ÷ net worth.'],
      ['ROA, ROE', 'Profit ÷ average total assets (or AUM, where stated); profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Regime break', 'A lasting change in how the market values a stock (here, the FY26 asset-quality break); we show multiples before and after it.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '+14%: Covid year; collections held.', 'aum@FY22': '+14%.', 'aum@FY23': '+36%: post-IPO branch expansion (373 branches).',
  'aum@FY24': '+39%: 520 branches.', 'aum@FY25': '+23%: 748 branches; Oct-2024 rate cut.', 'aum@FY26': '+11%: growth cut while collections were fixed.',
  'provisions@FY23': '−56%: lowest loss year (0.3% of AUM).', 'provisions@FY25': '+61%: GNPA 1.79%.', 'provisions@FY26': '+143%: borrower over-leverage; GNPA 3.37%; write-offs ~₹160 cr.',
  'pat@FY23': '+33%.', 'pat@FY24': '+38%.', 'pat@FY25': '+28%: ROE peak 18.7%.', 'pat@FY26': '+2.5%: credit cost 1.7%, yield −0.9pp.',
  'netWorth@FY22': '+60%: share issue before the IPO (share capital ₹26 cr → ₹29 cr) plus profit.',
  'nim@FY26': 'Yield down after the Oct-2024 rate cut; cost of funds down less.', 'roe@FY25': 'Peak.', 'roe@FY26': 'Credit cost doubles.',
  'creditCost@FY23': 'Cycle low.', 'creditCost@FY26': 'Stress year.',
  'aum@FY27E': 'GAM: +18% (guidance ~20%; Q1FY27 +3.8% QoQ).', 'provisions@FY27E': 'GAM: 1.80% of AUM (guided 1.7-1.9%).', 'pat@FY27E': 'GAM: +8%.',
  'pat@Q1FY26': '−5% QoQ: GNPA 2.46%; credit cost 1.58%.', 'pat@Q3FY26': '+1% YoY: GNPA 3.18%.', 'pat@Q4FY26': '−4% YoY: credit cost 1.88%.',
  'pat@Q1FY27': '+2% YoY: record disbursements; credit cost 1.85%.', 'expenses@Q1FY27': '+23% YoY: opex +21%, credit cost +29%.',
};

module.exports = { risks, glossary, statementNotes };
