// Power Finance Corporation report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./PFC.ctx');
const { F, V, S, SB, MERGER, MULT, n0, n1, n2, price, rating, buyBelow, sellAbove, ruleText, recMktPs, Q1 } = X;
const core05 = SB.core * 0.05 / X.SH, cc10 = F.avgAum[1] * 0.001 * (1 - 0.195) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good lender past its best year, fairly priced, so a ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest power financier, with AAA quasi-sovereign funding, ₹5.70 lakh cr of loans mostly to state utilities that now pay on time, Stage 3 of 1.1% with 86% cover, ROE of ~16% after the write-backs end, a ~5% dividend yield, and 52.63% of REC worth ₹${n0(recMktPs)} a share after our discount.` },
    { callout: `**What you are paying:** ₹${n1(price)} = ${n2(MULT.now.exRec)}x forward book for core PFC after taking out the REC stake (median since 2021: ${n2(MULT.exRec.med)}x; 0.25x at the 2022 low, 1.28x at the 2024 high). Our sum of the parts gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). The intrinsic checks say more (₹${n0(X.CROSS[0].value)}-${n0(X.CROSS[2].value)}), the government-financier de-rating says less (₹${n0(X.SENS[2].v)}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Disbursements recover in 2HFY27 and the book grows ~10% again', 'Medium', 'Q2FY27 and Q3FY27 loan book and disbursements'],
      ['The merger completes with a clear 51% Government holding and no rise in funding costs', 'Medium', 'Shareholder/NCLT approvals; any Government capital or legal change'],
      ['More legacy recoveries (Shiga Energy, NCLT cases in liquidation)', 'Medium', 'Quarterly Stage 3 and write-backs'],
      ['A further fall in the price at unchanged fundamentals', 'Medium', `Below ~₹${n0(buyBelow)} we would be buyers`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Refinancing by banks keeps loan growth at 3-5%', 'Medium', 'Bear case: core earnings flat for three years'],
      ['Spread compression beyond guidance as rate cuts reset loans', 'Medium', `10bp of spread ≈ ₹600 cr pre-tax (~2.6% of FY27E profit)`],
      ['The merged company falls below 51% Government ownership without a clear backstop', 'Low-Medium', 'Higher funding costs: +10bp ≈ ₹500 cr a year'],
      ['A large state utility or private renewable/infra borrower defaults', 'Low', `10bp of credit cost ≈ ${n1(cc10)}% of FY28E profit`],
      ['Policy: directed lending, lower dividends or a special dividend demand', 'Low-Medium', 'Book and ROE; dividends follow DIPAM rules'],
      ['REC\'s share price falls (REC is a third of our value)', 'Medium', `₹10 on REC ≈ ₹${n1(S.rec.shares * 10 * 0.8 / X.SH)} a PFC share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The 30-Sep price of ₹${n1(price)} sits inside the band.`,
      `**Biggest swing factors:** the core multiple (0.05x ≈ ₹${n0(core05)} a share), REC's price and discount, and whether the merger completes without hurting funding costs (merged value ~₹${n0(MERGER.perShare)}).`,
      '**Portfolio fit:** an income stock (~5% yield) with a cheap valuation and clean books; not a growth story until disbursements recover. Size positions for a bear case near {{scen.bear.tp|inr}}, where core PFC would be back at its 2021-22 multiples.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Loans, Jun-2026', v: `₹${n2(Q1.loanBook / 100000)} lakh cr`, d: `+${n1(Q1.loanGrowthYoY)}% YoY; ${n1(Q1.loanGrowthQoQ)}% QoQ` },
      { k: 'Gross Stage 3', v: `${n2(Q1.gnpa)}%`, d: '86% covered' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'REC stake (after 20%)', v: `₹${n0(recMktPs)} / share`, d: `${n0(recMktPs / price * 100)}% of the price` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Standalone vs consolidated', 'Standalone = PFC alone, with REC and its other subsidiaries at cost. Consolidated = the group, with 100% of REC and REC\'s outside shareholders shown as minority interest.'],
      ['SOTP, holding discount', 'Sum of the parts: each piece valued separately and added up. Holding discount: the cut applied to a listed stake because the parent\'s shareholders cannot sell it directly (house rule 20%).'],
      ['DISCOM, genco, transco', 'State distribution, generation and transmission companies.'],
      ['LPS Rules 2022', 'Late Payment Surcharge Rules: froze DISCOMs\' overdue bills to generators in June 2022 and let states pay them in up to 48 monthly instalments, with penalties for new delays.'],
      ['RDSS', 'Revamped Distribution Sector Scheme: Government grants to DISCOMs linked to cutting losses; PFC and REC are nodal agencies.'],
      ['AT&C losses, ACS-ARR gap', 'Aggregate technical and commercial losses (power not billed or not paid for); average cost of supply minus average revenue per unit.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS buckets for performing, under-watch (30-90 days overdue) and impaired (90+ days) loans; expected credit loss provisions.'],
      ['IRACP NPA', 'Non-performing assets under the RBI\'s income-recognition rules; can differ from Stage 3.'],
      ['NCLT, SARFAESI', 'National Company Law Tribunal (insolvency court); the law letting lenders enforce security without a court.'],
      ['Yield, cost of funds, spread, NIM', 'Interest earned ÷ loans; interest paid ÷ borrowings; the difference; net interest income ÷ loans (company basis: on earning assets, FX costs in cost of funds).'],
      ['54EC / Section 85 bonds', 'Capital-gains bonds: individuals who invest property-sale gains in them defer tax; a cheap, small funding source.'],
      ['CRAR, Tier 1', 'Total and core capital ÷ risk-weighted assets (minimums 15% and 10% for NBFCs).'],
      ['DIPAM', 'The Government department that manages its shareholdings and sets dividend rules for state-owned companies.'],
      ['Justified P/B, residual income', 'P/B = (ROE − g) ÷ (cost of equity − g); value = book + present value of profits above the cost of equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'provisions@FY26': 'Net release of ₹1,816 cr: ~₹800 cr on resolving Sinnar Thermal (NCLT) and TRN Energy (restructured), ~₹1,000 cr from DISCOM rating upgrades (14th Integrated Rating, Jan-2026).',
  'opex@FY26': 'Includes the net FX translation loss of ₹1,588 cr (FY25 ₹467 cr) and CSR of ₹311 cr; running costs (staff, other, depreciation) were only ~₹470 cr.',
  'opex@FY24': 'FY24 had a net FX translation gain of ₹213 cr, which lowered operating costs.',
  'opex@FY23': 'Includes a net FX translation loss of ₹1,975 cr (rupee fell ~8% against the dollar).',
  'sales@FY26': 'Includes dividends of ₹2,952 cr (REC ₹2,717 cr, PFC Consulting ₹146 cr) and fees of ₹478 cr.',
  'pat@FY26': 'Record profit, helped by ~₹1,460 cr (after tax) of provision releases; ~₹18,580 cr without them.',
  'aum@FY26': 'Loans +6.8% (vs 10-11% guided): ₹1.28 lakh cr of repayments as banks refinanced projects and DISCOMs repaid short-term loans.',
  'eps@FY24': 'All years on 330.01 cr shares (1:4 bonus in Sep-2024).',
  'aum@FY27E': 'Q1FY27 book ₹5,70,045 cr (−1.7% QoQ); FY27E needs +8% in the last nine months.',
  'nii@FY25': 'Loans +12.8% and a wider spread: yield on loans 9.74% (9.66% in FY24) while the cost of borrowings fell to 6.84% (7.12%).',
  'nim@FY25': 'See NII: loan yield up, borrowing cost down.',
  'creditCost@FY26': 'Net release of ₹1,816 cr (Sinnar Thermal and TRN Energy resolutions; DISCOM rating upgrades).',
  'pat@FY17': 'Heavy provisions on stressed private thermal projects as PFC moved to the RBI\'s prudential norms: Screener expenses (mostly provisions) ₹5,470 cr vs ₹2,012 cr in FY16.',
  'pat@FY18': 'Provisions fell back (expenses ₹3,172 cr).',
  'pat@FY19': 'First year under Ind AS (expected-credit-loss provisioning); expenses including impairment near nil.',
  'pat@FY21': 'Lower tax rate (17% vs 31% in FY20); provisions still high (expenses ₹4,517 cr).',
  'pat@FY24': 'NII +9% plus a ₹171 cr net release of provisions and a ₹213 cr FX gain.',
  'pat@FY25': 'NII +24% (see above); provisions ₹457 cr.',
  'roe@FY17': 'Provisions on stressed private power projects (see net profit).',
  'roe@FY18': 'Recovery from FY17\'s provisions.',
  'roe@FY19': 'First Ind AS year; low provisions.',
  'roe@FY20': 'Provisions of ~₹3,300 cr (inside expenses) and a 31% tax rate.',
  'roe@FY21': 'Lower tax rate and higher profit (see net profit).',
  'sales@Q4FY25': 'Loan growth (+13% YoY) plus dividend income received in the quarter (FY25 dividends ₹2,992 cr, mostly REC).',
  'sales@Q1FY26': 'Loan growth plus dividend income received in the quarter.',
};

module.exports = { risks, glossary, statementNotes };
