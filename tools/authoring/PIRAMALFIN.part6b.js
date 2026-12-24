// Piramal Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./PIRAMALFIN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, PB, rating, buyBelow, sellAbove, mv, Q1, cc10, cof10, NORAISE, SENS, SOTP, tpMed } = X;
const noSector = SENS.find(s => /No sector/.test(s.label));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good transformation at a full price; ${rating} at the margin`,
  blocks: [
    { callout: `**What you are buying:** a former wholesale lender that has turned itself into a retail one (85% of AUM), run its legacy book down to 2%, won an AA+ rating and, in Q1FY27, earned ₹${Q1.pat} cr without one-offs. It has more equity than it needs on paper, a tax shield to ~2032, and stakes in insurance and fund management.` },
    { callout: `**What you are paying:** ${n2(V.currentPb)}x Mar-26 book and ${n2(fwdPbNow)}x our FY28E book, for an ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}} in FY27-29E, untaxed and below a ${n1(V.ke)}% cost of equity. The stock trades near its own ${PB.med.toFixed(2)}x median since listing while listed lenders de-rated. On the house rule the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Without the sector factor it would be ₹${n0(noSector.tp)}; with Motilal Oswal's stake values on top ₹${n0(SOTP.tp)}. **We would underwrite ₹${n0(V.tp)}-${n0(noSector.tp)}**: the price is at the top of that range, so we see no upside, but the downside on our base case is modest. The street median is ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth-business ROA at 2.3-2.5% by Q4FY27 with credit cost ≤1.6%', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27'],
      ['Stake sales (Shriram General Insurance) that free deducted capital', 'Low-Medium', 'Board announcements'],
      ['Funding cost falling ≥50bp after the AA+ upgrades', 'Medium', 'Quarterly cost of borrowing'],
      ['A price nearer ₹' + n0(buyBelow) + ' (BUY level on our numbers)', '–', 'Share price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Mortgage stress among salaried borrowers spreads (early bounces in IT-sector borrowers in the south)', 'Low-Medium', `Each 10bp of credit cost ≈ ${n1(cc10)}% of FY28E profit; cover only ~${Q1.pcr}%`],
      ['Growth in unsecured loans (+45% YoY) runs ahead of underwriting', 'Medium', 'Bear case: credit cost +0.75pt, target {{scen.bear.tp|inr}}'],
      ['Promoter warrants not converted (25% forfeited)', 'Low', `Book per share lower; without QIP or warrants the base target would be ~₹${n0(NORAISE.tp)}`],
      ['Funding costs do not fall', 'Medium', `Each 10bp ≈ ${n1(cof10)}% of FY28E profit`],
      ['Legacy or AIF surprises', 'Low', 'Legacy ₹2,450 cr left; Q4FY26 showed provisions can be large'],
      ['Regulation (capital deductions, insurance commissions)', 'Low-Medium', 'More capital needed; lower fee income'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and stay sellers above ~₹${n0(sellAbove)}.** At ${SENS[1].mult}x (the five-year sector move) the target is ₹${n0(SENS[1].tp)}, a HOLD; the SELL depends on the same-window sector move.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost and how fast the new equity is put to work.`,
      '**Portfolio fit:** for holders, a hold-and-watch: the transformation is real and the downside to our base is small. For new money, we would wait for a lower price: the BUY level on our numbers is ~₹' + n0(buyBelow) + '.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Retail share of AUM', v: `${n0(Q1.retailAum / Q1.aum * 100)}%`, d: '11% in FY21' },
      { k: 'PAT, Q1FY27', v: `₹${Q1.pat} cr`, d: 'no exceptional items' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `untaxed; cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `median since listing ${PB.med.toFixed(2)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI. Piramal Finance does not take public deposits.'],
      ['PEL, PCHFL, DHFL', 'Piramal Enterprises (the old listed parent, merged in 2025); Piramal Capital & Housing Finance (its lending subsidiary, now Piramal Finance); Dewan Housing Finance (bought out of insolvency in 2021).'],
      ['AUM', 'Assets under management: all loans the company manages, incl. pools sold to banks.'],
      ['Growth business, Wholesale 2.0, legacy', 'Retail plus new wholesale loans (since 2022); new real-estate and mid-market loans; the pre-2022 real-estate book in run-off.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average AUM (our basis, excl. fees; the company\'s figure includes fees).'],
      ['Opex/AUM, cost-to-income', 'Operating expenses ÷ average AUM; operating expenses ÷ net total income (NII plus fees).'],
      ['Credit cost', 'Provisions and write-offs ÷ average AUM.'],
      ['Stage 3, GNPA / NNPA, PCR', 'Loans 90+ days overdue, gross and net of provisions (% of loans); provision coverage = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['Bounce', 'A missed EMI debit, often paid later: an early warning of stress.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); Tier 1 is the core equity part, after deductions such as investments in insurance companies.'],
      ['AIF', 'Alternative investment fund; the RBI\'s Dec-2023 circular forced provisions on lenders\' AIF units linked to their borrowers.'],
      ['Direct assignment (DA), co-lending', 'Selling pools of loans to banks; lending jointly with a bank. Both can book income upfront.'],
      ['Exceptional items', 'One-off gains or losses outside normal business, e.g. the Q4FY26 Imaging and Shriram Life gains.'],
      ['ROA, ROE', 'Profit ÷ average assets (or AUM); profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding them.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Turnaround rule', 'House rule: after a loss year the stock\'s own valuation window starts after the first full profit year.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY26': '+25%: growth book +31%; legacy book down to ₹2,807 cr.',
  'aum@FY27E': 'GAM: +25%, in line with guidance (Q1FY27 +25% YoY).',
  'aum@FY28E': 'GAM: +21%; management targets ₹1.5 lakh cr for FY28.',
  'pat@FY25': '₹485 cr: first year on the merged basis; ROE ~1.8% (Emkay).',
  'pat@FY26': '₹1,506 cr incl. ₹1,326 cr Q4 exceptional gains; about nil before exceptional items (Motilal Oswal).',
  'pat@FY27E': 'GAM: first clean year; needs ~₹608 cr a quarter for Q2-Q4 vs ₹461 cr in Q1.',
  'pat@FY28E': 'GAM: untaxed (tax losses); shares incl. the QIP and converted warrants.',
  'provisions@FY25': '₹1,074 cr; wholesale book ₹16,037 cr incl. ~₹9,100 cr Wholesale 2.0.',
  'provisions@FY26': '₹2,608 cr incl. ~₹1,168 cr legacy provisions in Q4, paid for by the exceptional gains.',
  'provisions@FY27E': 'GAM: 1.7% of average AUM vs 1.8% in Q1FY27 (growth business 1.6%).',
  'feeIncome@FY25': '₹1,466 cr (company).',
  'feeIncome@FY26': '₹782 cr (company); we model 1% of AUM from FY27E.',
  'otherIncome@FY26': '₹1,563 cr incl. the Q4 exceptional gains (₹1,326 cr).',
  'netWorth@FY28E': 'Incl. the ₹1,750 cr promoter warrants at ₹2,110, assumed fully converted.',
  'roe@FY26': '5.4% on profit that was almost all one-off.',
  'creditCost@FY26': '2.9% incl. legacy provisions; growth business 1.5% in Q4FY26.',
  'nim@FY26': 'Our basis (excl. fees, on total AUM); the company reports 6.5% for Q4FY26.',
  'dep@FY26': 'Incl. ₹590 cr investment-property write-off (Motilal Oswal).',
  'tax@FY26': 'Tax credit; tax losses shield profit until ~2032.',
  'pat@Q1FY26': '₹276 cr: growth business ROA ~1.6%.',
  'pat@Q4FY26': '₹502 cr after ₹1,326 cr exceptional gains and ~₹1,168 cr legacy provisions.',
  'pat@Q1FY27': '₹461 cr, no exceptional items; +67% YoY.',
  'expenses@Q4FY26': 'Incl. ~₹1,168 cr legacy provisions.',
  'otherIncome@Q4FY26': 'Incl. ₹1,326 cr exceptional gains (Imaging deferred consideration, Shriram Life stake sale).',
};

module.exports = { risks, glossary, statementNotes };
