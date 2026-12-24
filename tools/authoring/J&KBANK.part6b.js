// J&K Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./J&KBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, PB21, rating, buyBelow, sellAbove, mv, tpAt, sensRows, Q1, ecl } = X;
const cc10 = F.avgAum[1] * 0.001 * 0.74 / F.pat[1] * 100;
const post23 = sensRows[2][1], midPvt = sensRows[5][1];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a much better bank than in 2020, at a price that already reflects it',
  blocks: [
    { callout: `**What you are buying:** a ₹1.28 lakh crore bank that is the government's banker in J&K and Ladakh and gathers cheap deposits there, 2.4% gross NPAs with 90% coverage, CET1 of 13.9% and five years of rising profit. Against that: profit fell 12.5% in Q1FY27, NIM is down ~60bp from its FY25 level, growth has moved to corporate loans outside J&K, and ECL ends three years of near-zero provisions. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} and ROE of ~13% for FY27-29E.` },
    { callout: `**What you are paying:** ${n2(fwdPbNow)}x our FY28E book (after ECL), against ${n2(PB21.med)}x since Apr-2021 and ~0.3-0.5x in 2021-22. Our rule-based ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. Two honest caveats. First, the window includes 2021-22, when ROE was ~7%; from Apr-2023 the rule still gives only ${n2(post23)}x (₹${n0(tpAt(post23))}), also a SELL. Second, the returns-based checks are higher (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) and J&K trades below PSU banks of similar ROE. The value we would underwrite is ~₹${n0(tpAt(post23))}-${n0(mv('jpb').value)}: the stock is fully priced, not deeply overvalued, and the rule's ₹{{dcf.tp|num}} assumes the market goes back to paying what it paid for a lower-return bank.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM back to ~3.5% as term deposits reprice', 'Medium', 'Quarterly NIM (3.28% in Q1FY27), cost of deposits'],
      ['Rest-of-India growth with stable asset quality and better CASA', 'Low-Medium', 'Regional slippages, CASA outside J&K (12.2% as reported)'],
      ['ECL impact well below ₹1,500 cr, or recoveries continuing', 'Medium', 'Management\'s final ECL number; recoveries from written-off accounts'],
      ['A Tier-I raise at or above book, or Kotak buying a stake', 'Low-Medium', 'QIP pricing; shareholding pattern'],
      [`A fall in the share price toward ~₹${n0(buyBelow)}`, '–', 'The rule turns BUY below that level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Security events or a tourism slump in the Valley', 'Medium', 'Slower J&K growth, retail and MSME slippages; 62% of loans and 83% of deposits are there'],
      ['Corporate loans outside J&K go bad', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Margin keeps falling with rate cuts and term-deposit competition', 'Medium', 'NII ÷ advances below 4.8%'],
      ['Capital raise below book; policy lending at the government\'s request', 'Low-Medium', 'Book-per-share dilution; governance flag'],
      ['The market re-prices J&K to its own history', 'Medium', `${pbMult}x Sep-28E book: {{dcf.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating hangs on the multiple: at 0.75x the target is ~₹${n0(tpAt(0.75))}; at the mid-size private set's move (${n2(midPvt)}x) ~₹${n0(tpAt(midPvt))}; at Anand Rathi's 1.1x ~₹${n0(tpAt(1.1))}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the ECL charge (each ₹500 cr ≈ ₹${n1(500 / X.shares26)} of book per share).`,
      '**Portfolio fit:** a regional, government-controlled bank whose re-rating is done; we would wait for the Q2-Q3FY27 margin and the ECL number, or a lower price. Holders should size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Loans in J&K and Ladakh', v: '62%', d: '83% of deposits' },
      { k: 'NIM, Q1FY27', v: '3.28%', d: '3.92% in FY25' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `median since Apr-2021: ${n2(PB21.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['CD ratio', 'Credit-to-deposit ratio: advances ÷ deposits.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions, as % of advances; provision coverage = provisions ÷ gross NPAs (incl. technical write-offs as the bank reports it).'],
      ['Slippages, upgrades, recoveries', 'Loans newly classified as NPA; NPAs returned to standard; cash recovered from NPAs or written-off loans.'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['ECL', 'Expected Credit Loss: the RBI\'s new provisioning rules (from 1-Apr-2027) that require provisions for expected, not only incurred, losses, with a one-time transition charge.'],
      ['CRAR, CET1, Tier-I', 'Capital ÷ risk-weighted assets; CET1 is the core equity part; Tier-I adds perpetual bonds. Not modelled by our engine; cited from the company.'],
      ['NAV, ABV, P/ABV', 'The bank\'s net worth per share excluding revaluation reserves; adjusted book = book − net NPAs; price ÷ adjusted book. Screener\'s book (used in our model) includes revaluation reserves.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['QIP, preferential issue, ESPS', 'Qualified institutional placement; new shares sold to a named investor; employee share purchase scheme.'],
      ['UTLBC', 'Union Territory Level Bankers\' Committee, which coordinates banks\' lending under government schemes; J&K Bank convenes it.'],
      ['Old private-sector bank', 'Private banks that existed before the 1990s licensing of new private banks and were not nationalised.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY17': 'Loss (consolidated −₹1,633 cr).', 'pat@FY19': 'Profit ₹464 cr (not a loss year).', 'pat@FY20': 'Loss (consolidated −₹1,183 cr; standalone −₹1,139 cr); board overhaul in 2019.',
  'provisions@FY20': '₹2,625 cr; NPA provisions ₹2,523 cr (standalone).', 'provisions@FY24': 'Net write-back: recoveries and upgrades exceeded new provisions.', 'provisions@FY25': 'About zero: recoveries.',
  'aum@FY23': '+17%: recovery.', 'aum@FY26': '+18%: rest-of-India corporate loans.', 'netWorth@FY22': 'Includes ₹650 cr from the Sep-2021 preferential issue and ESPS.', 'netWorth@FY24': 'Includes the ₹750 cr QIP (Dec-2023).',
  'aum@FY27E': 'GAM: +17% (Q1FY27 +26.6% YoY; guidance 12%).', 'provisions@FY27E': 'GAM: 0.30% of average advances (Q1 annualised ~0.27%).', 'netWorth@FY28E': `GAM: after a ~₹${n0(ecl)} cr ECL transition charge to reserves.`,
  'nim@FY27E': 'GAM: yield down after rate cuts; bank NIM ~3.3-3.4%.', 'pat@Q1FY27': `Standalone ₹${n0(Q1.pat)} cr (−12.5% YoY); NIM 3.28%.`, 'pat@Q4FY26': 'Standalone ₹798 cr: highest quarter.',
};

module.exports = { risks, glossary, statementNotes };
