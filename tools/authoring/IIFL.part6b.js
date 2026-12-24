// IIFL Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./IIFL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, price, pbMult, bvSep28, fwdPbNow, trailPb, PB21, rating, buyBelow, sellAbove, cc10, sotpPs, sotpMult } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating}: the recovery is real, and the price already reflects most of it`,
  blocks: [
    { callout: `**What you are buying:** a ₹1.16 lakh crore lender that rebuilt its gold book from ₹21,022 cr to ₹58,406 cr in fifteen months after the RBI lifted its 2024 order, with ROE back at ~19.5% (Q1FY27 annualised), a housing subsidiary with 42% CRAR and a microfinance arm coming out of a two-year downturn. What you are also buying is a parent short of capital, a gold book run at a 70% LTV, and a regulatory record the market has not forgotten.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x FY26 book, ${n1(fwdPbNow)}x our FY28E book and ${n1(price / F.eps[1])}x FY28E EPS. The stock's median forward P/B since 2021 is ${PB21.med.toFixed(1)}x; lenders as a group trade a little below their five-year medians. Our ${pbMult}x on Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}) and a ${rating}. The street's sum of the parts (~${n1(sotpMult)}x, ₹${n0(sotpPs)} on our book) is the upside if the "IIFL discount" closes; that needs a clean capital solution and a longer clean record, not just more growth.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A capital solution at the parent that does not dilute much (Samasta stake sale, perpetual debt) or a QIP well above book', 'Medium', 'Board announcements; standalone CRAR in Q2-Q3FY27'],
      ['Credit cost falls toward the 1.0-1.2% (of loans) FY28-29 target', 'Medium', 'HFC micro-LAP and BLC books; Samasta collections'],
      ['Housing and MSME books start growing again (guide: home AUM +17-18%)', 'Medium', 'Quarterly product AUM'],
      ['Fitch upgrade; cheaper foreign funding', 'Low-Medium', 'Rating actions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A second regulatory action on gold loans (assaying, LTV, auctions, cash)', 'Low', 'Growth stops for months; the 2024 order took FY25 profit down 71%'],
      ['Gold price falls 15-20%', 'Low-Medium', 'At a 70% book LTV, larger loans approach the 75-85% caps; slower growth, more auctions'],
      ['Gold-loan rate war with banks and new NBFCs', 'Medium', `Each 10bp of yield on AUM ≈ ${n1(cc10)}% of FY28E profit`],
      ['Dilutive equity raise below book-accretive levels', 'Medium', 'Lower ROE; EPS dilution'],
      ['Microfinance or micro-LAP stress returns', 'Medium', `Each 10bp of credit cost on AUM ≈ ${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Co-lending or assignment rules tightened', 'Low-Medium', '35% of AUM is off-book; off-book income was 37% of FY26 net total income'],
      ['₹475 cr income-tax demand goes against the company', 'Low-Medium', '~₹11 a share if fully paid'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** At 1.5x Sep-28E book (the 75th percentile since 2021, roughly the street's SOTP) the target would be ~₹${n0(Math.round(1.5 * bvSep28 / 10) * 10)}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS) and how parent capital is fixed.`,
      '**Portfolio fit:** a recovery lender for investors who want gold-loan exposure with a discount to Muthoot and Manappuram; size it for the bear case ({{scen.bear.tp|inr}}).',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gold-loan AUM, Mar-25 → Jun-26', v: '2.8x', d: '₹21,022 cr → ₹58,406 cr' },
      { k: 'Standalone CRAR, Jun-26', v: '17.1%', d: '15% minimum; MD "open" to equity' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: '12.6% in FY26 (our basis)' },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since 2021: ${PB21.med.toFixed(1)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC / HFC / NBFC-MFI', 'Non-bank lender regulated by the RBI; housing finance company (IIFL Home Finance); microfinance lender (IIFL Samasta).'],
      ['AUM', 'Assets under management: all loans IIFL originated and manages, including those sold to or co-lent with banks (off-book).'],
      ['Direct assignment (DA)', 'Selling a pool of loans to a bank; IIFL keeps servicing them and books a gain.'],
      ['Co-lending', 'A bank funds most of each loan (typically 80%) and IIFL the rest; IIFL originates and services.'],
      ['LTV (loan-to-value)', 'Loan ÷ value of the gold pledged; RBI caps of 75-85% depending on loan size.'],
      ['Gold-loan embargo', 'The RBI\'s order of 4-Mar-2024 stopping IIFL from sanctioning, disbursing, assigning or selling gold loans; lifted Sep-2024.'],
      ['Yield, NII, NIM', 'Interest income ÷ average AUM; interest earned − interest paid; NII ÷ average AUM (on total AUM in our model).'],
      ['Credit cost', 'Impairment on financial instruments ÷ average AUM (our basis) or ÷ average loans (company basis).'],
      ['Gross / net NPA, PCR', 'Loans 90+ days overdue, before / after provisions; provisions ÷ gross NPA.'],
      ['CRAR, CET1, Tier 1', 'Capital ÷ risk-weighted assets (15% minimum for NBFCs); CET1 and Tier 1 are the core equity parts.'],
      ['ROA, ROE', 'Profit ÷ average assets; attributable profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share; (ROE − g) ÷ (cost of equity − g).'],
      ['SOTP', 'Sum of the parts: each entity valued separately and added up per share.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Micro-LAP, BLC', 'Small-ticket loans against property; the housing arm\'s BLC book (as named on the Q1FY27 call), both under stress.'],
      ['Security receipts (SR)', 'Paper received when bad loans are sold to an asset reconstruction company; worth what the ARC recovers.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY23': '+26%: pre-embargo growth.', 'aum@FY24': '+22%.',
  'aum@FY25': '−1%: RBI gold-loan embargo Mar-Sep 2024; gold book down to ₹21,022 cr by Mar-25.',
  'aum@FY26': '+38%: gold book rebuilt (₹52,581 cr at Mar-26) into a rising gold price.',
  'pat@FY25': '−71%: embargo, microfinance stress and a ₹586.5 cr exceptional loss.',
  'pat@FY26': 'Record ₹1,817 cr (₹1,661 cr attributable).',
  'provisions@FY26': '₹1,738 cr: microfinance (Samasta ₹566 cr) and discontinued unsecured books.',
  'creditCost@FY26': '1.9% of average total AUM; higher on on-book loans.',
  'roe@FY25': 'Trough: embargo year.',
  'aum@FY27E': 'GAM: +22% (Q1 +7% QoQ); guidance ~25%.',
  'provisions@FY27E': 'GAM: 1.10% of average AUM (~1.7% of loans; guide 1.5-1.7%).',
  'pat@FY27E': 'GAM: Q1 ₹713 cr pre-minority; ~₹760 cr a quarter (pre-minority) needed for Q2-Q4.',
  'pat@Q1FY27': '₹713 cr: +160% YoY; credit cost ~1.05% of AUM annualised.',
};

module.exports = { risks, glossary, statementNotes };
