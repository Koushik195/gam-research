// Aptus report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./APTUS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, PBL, PB12, SENS, rating, buyBelow, sellAbove, mv, Q1 } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost as % of FY28E profit
const MU = AS.valuation.blend.methods[0].multiple;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a top-quartile lender at a bottom-quartile multiple; the price assumes returns will fall',
  blocks: [
    { callout: `**What you are buying:** one of India's most profitable lenders (ROA ~7.9%, ROE ~20%) with a proven way of lending to informal-income borrowers, low leverage, AA funding and a founder still in charge. Profit compounds at ~16-18% a year and book value at ~16%.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x trailing book and ${n1(fwdPbNow)}x our FY28E book, ~9x forward earnings. That is the bottom of its own range since listing (median ${PBL.med}x forward book) and below the affordable-housing peers on P/E. The street's method at our derived multiple gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The cross-checks agree (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}). The price implies a long-run ROE of ~{{dcf.impliedRoe|pct}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NBFC collections recover and gross NPA turns down from 1.70%', 'Medium', 'Q2FY27 results (due by mid-November 2026); the new separate HFC/NBFC disclosure'],
      ['AUM growth reaches the 22-24% guidance as new branches mature', 'Medium', 'Quarterly AUM and disbursement growth (Q2 guided +25-30%)'],
      ['Capital returned (higher payout or buyback) to lift ROE above 20%', 'Low', 'Board decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Asset quality keeps deteriorating in small-business loans (NBFC credit cost 1.4% in Q1)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case (+35bp) target {{scen.bear.tp|inr}}`],
      ['Competition in Tamil Nadu and Andhra Pradesh: staff poaching, more rate cuts', 'Medium', 'Slower growth and a lower yield (bear: −30bp)'],
      ['New products in the NBFC go wrong', 'Low-Medium', 'Higher credit cost; loss of focus'],
      ['Assignment gains fall faster than we model', 'Medium', 'Fee income is ~1.6% of AUM; each 0.2pp is ~3% of profit'],
      ['Rate rise', 'Low-Medium', '66% of borrowings floating; management estimates ~6bp of cost per repo hike'],
      ['De-rating continues (the 12-month window gives ' + SENS[1].mult + 'x)', 'Medium', `At ${SENS[1].mult}x Sep-28E book: ~₹${n0(SENS[1].tp)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The rating is robust to the window: even the flagged 12-month case (${SENS[1].mult}x, ₹${n0(SENS[1].tp)}) is a HOLD at the top of its range, and our bear case ({{scen.bear.tp|inr}}) is about the price.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share) and credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit).`,
      '**What we would underwrite:** a value nearer ₹300 than ₹340 until gross NPA stops rising, i.e. the since-Apr-2024 case. We publish the rule-based target and flag that the recent de-rating, if it is permanent, cuts it by ~10-20%.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ROE, FY26', v: '20.1%', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Gross NPA, Jun-2026', v: `${Q1.gnpa}%`, d: 'from 1.19% in Mar-2025' },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since listing ${PBL.med}x` },
      { k: 'Borrowings ÷ equity', v: '1.6x', d: 'CRAR 71%' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC / NBFC', 'Housing-finance company (regulated by the RBI, supervised by the National Housing Bank) / non-banking financial company. Aptus runs one of each.'],
      ['Affordable housing', 'Home loans of roughly ₹5-25 lakh to lower-income families, often self-employed with undocumented income.'],
      ['Quasi-home loan', 'Aptus\'s term for a loan against the borrower\'s own house used partly for business or other needs.'],
      ['SBL', 'Small-business loan, secured on property, made by the NBFC subsidiary.'],
      ['AUM', 'Assets under management: all loans Aptus manages, including those sold to banks that it still collects.'],
      ['Direct assignment (DA)', 'Selling a pool of loans to a bank; Aptus keeps collecting and books the present value of the extra interest as a "gain on derecognition".'],
      ['PTC / securitisation', 'Pass-through certificates: loans packaged into securities sold to investors; a funding source.'],
      ['NII, NIM, spread', 'Net interest income; net interest margin (our model: NII ÷ average AUM; company "net income margin" adds fees); spread = portfolio yield − cost of borrowing.'],
      ['Credit cost', 'Loan losses, provisions and write-offs ÷ average AUM.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, non-performing (90+ days). ECL = expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing loans as % of loans; provision coverage = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['30+ DPD', 'Loans more than 30 days past due (Stage 2 + Stage 3).'],
      ['Collection efficiency', 'Instalments collected ÷ instalments due in the period.'],
      ['CRAR', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs).'],
      ['Connector', 'A local agent who refers customers for a fee.'],
      ['ROA, ROE', 'Profit ÷ average assets (company: average AUM); profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY27E': 'GAM: +22%, bottom of the 22-24% guidance (Q1FY27 +21%).',
  'provisions@FY27E': 'GAM: 0.58% of AUM, inside the 0.5% ± 0.1% guidance (Q1: ~0.64%).',
  'pat@FY27E': 'GAM: ~1% below Emkay (₹1,124 cr).',
  'nim@FY27E': 'GAM: assigned loans rising in AUM and calibrated rate cuts; partly offset in fees.',
  'provisions@FY22': '+467% from a very low FY21 (₹6 cr): credit cost 0.7-0.8% of AUM in FY22-FY23, the highest in the period (FY22 included the second Covid wave).',
  'provisions@FY24': '−45%: benign credit; 0.3% of AUM.',
  'provisions@FY26': '+121%: NBFC (small-business) slippages; write-offs; 0.5% of AUM.',
  'creditCost@FY22': 'Highest in the period (second Covid wave year).', 'creditCost@FY24': 'Benign credit.', 'creditCost@FY26': 'NBFC slippages; write-offs past ~500 days.',
  'pat@FY20': '+88%: scale and lower tax (27% vs 34%).',
  'netWorth@FY20': '+145%: pre-IPO equity raised (equity capital ₹79 cr → ₹95 cr).',
  'netWorth@FY22': '+47%: IPO fresh issue (Aug-2021) plus profit.',
  'roe@FY19': '+533bp: equity raised in FY17 put to work; leverage up.',
  'roe@FY21': '−305bp: the FY20 pre-IPO equity raise diluted returns in a Covid year.',
  'aum@FY20': '+41%: company history chart (₹2,247 cr → ₹3,179 cr); fast early-stage growth.',
  'pat@FY17': '+106%: early-stage growth from a small base (₹18 cr → ₹37 cr).',
  'pat@FY18': '+81%: early-stage growth.',
  'pat@FY19': '+67%: early-stage growth; tax 34%.',
  'netWorth@FY17': '+146%: equity raised from private-equity investors (equity capital ₹62 cr → ₹79 cr).',
  'expenses@Q3FY26': '+48%: provisions rose with NBFC slippages (credit cost ~0.56% vs ~0.3% a year earlier) and opex grew with branches.',
  'roe@FY26': 'Leverage up and a ₹122 cr assignment gain.',
  'sales@Q1FY26': '+32%: AUM growth plus assignment income.',
  'pat@Q4FY26': '+26%: AUM +21%, lower tax (20%) and assignment income.',
  'expenses@Q2FY26': 'Credit cost up to 0.63% of AUM (NBFC).',
  'expenses@Q1FY27': '+33%: credit cost ~0.64% (NBFC collections slipped in June) and 33 new branches.',
};

module.exports = { risks, glossary, statementNotes };
