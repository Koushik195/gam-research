// REC Ltd report, part 6b: honest summary and risks, glossary, statement notes.
const X = require('./RECLTD.ctx');
const { F, V, AS, n0, n1, n2, price, trailPbJun, fwdPbNow, fwdPeNow, rating, buyBelow, sellAbove, Q1 } = X;
const bp10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100; // 10bp of margin or credit cost, % of FY28E profit
const dy = F.dps[0] / price * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap, safe, ex-growth lender whose future is being decided by its owner',
  blocks: [
    { callout: `**What you are buying:** India's second-largest power financier, AAA-funded, with an ROE of ~18% in FY27E falling to ~16%, a clean book (Stage 3 0.23%), CRAR of ${Q1.crar}% and a 30% payout (~${n1(dy)}% yield at today's price). Its borrowers are mostly state utilities whose payment discipline the LPS rules now enforce.` },
    { callout: `**What you are paying:** ${n2(trailPbJun)}x Jun-2026 book, ${n2(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS. The street's method at our derived multiple gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; BUY holds below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. **What you are not getting:** growth (EPS ~flat to FY28E), pricing power, or a say in the merger. The BUY rests on REC's own valuation history; on the government-financier factor it would be a HOLD.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Repayments normalise and disbursements convert: loan growth back to 11-12%', 'Medium', 'Q2FY27 (late Oct-2026) and H2 disbursements; the ₹2.5 lakh cr committed pipeline'],
      ['Merger terms that do not dilute REC minorities (government capital at or above market, or none needed)', 'Medium', 'Scheme documents, NCLT-convened meetings, any preference-share or equity issue to the government'],
      ['Spread stabilises at ~2.6% (company basis) as bond costs reset lower', 'Low-Medium', 'Quarterly yield and cost of funds; new bond pricing'],
      ['A higher payout (REC has more capital than its growth needs)', 'Low', 'Dividend declarations; DIPAM guidelines'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Directed pricing: the centre asks REC and PFC to cut rates for discoms (e.g. in a debt-restructuring package)', 'Medium', `Each 10bp of NIM is ~${n1(bp10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Prepayments continue as banks lend to states below REC\'s cost', 'Medium-High', 'Loan growth of 3-5% instead of 7-10%; EPS flat to FY29E'],
      ['Merger dilution or delay: the government\'s control route dilutes the merged company, or the deal stalls', 'Medium', 'REC is tied to PFC at 0.88; a cheap capital issue to the government would cut value per share'],
      ['A large state utility defaults or is privatised and refinances away (UP discom privatisation was discussed on the Oct-2025 call)', 'Low', 'Stage 2 is ₹10,956 cr of state loans; privatised discoms borrow elsewhere'],
      ['Rupee breaks past ~₹100/USD, beyond the option hedges', 'Low-Medium', 'Exchange losses like Q1FY27\'s ₹910 cr in a quarter cost ~4-5% of annual profit each time'],
      ['Under-construction renewable and infrastructure loans go wrong (the new private book)', 'Low-Medium', `Each 10bp of credit cost is ~${n1(bp10)}% of FY28E profit`],
      ['Governance: leadership rotation, a board short of independents, policy-first decisions', 'Ongoing', 'Execution risk on any plan; no change to our numbers'],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC / NBFC-IFC', 'Non-banking financial company: an RBI-regulated lender that cannot take deposits like a bank. REC is registered as an infrastructure finance company.'],
      ['CPSE / Maharatna', 'Central public-sector enterprise; Maharatna is the top category, with more freedom to invest without ministry approval.'],
      ['Discom / genco', 'State-owned electricity distribution company / generation company.'],
      ['RDSS', 'Revamped Distribution Sector Scheme (2021): ₹3.04 lakh cr programme of central grants for discoms that cut losses and install smart meters.'],
      ['LPS Rules', 'Electricity (Late Payment Surcharge and Related Matters) Rules, 2022: forced discoms to clear old dues to generators in instalments and pay new bills on time.'],
      ['RBPF', 'Revolving bill-payment facility: short-term loans that let discoms pay generators on time; repaid and redrawn within months.'],
      ['AT&C loss / ACS-ARR gap', 'Share of power that is lost or not paid for / the gap between a discom\'s cost of supply and its revenue per unit.'],
      ['Stage 1 / 2 / 3', 'Ind AS loan stages: performing; significantly more risky (31-90 days overdue, restructured, unrated); credit-impaired (90+ days, i.e. NPA).'],
      ['ECL', 'Expected credit loss: the provision held against each stage.'],
      ['Yield / cost of funds / spread / NIM', 'Interest earned on loans; interest paid on borrowings; the difference; net interest income as % of the loan book (higher than the spread because equity funds part of the book).'],
      ['54EC bonds', 'Capital-gains bonds (now section 85 of the Income Tax Act, 2025): investors defer capital-gains tax by investing up to ₹50 lakh for five years; cheap funding for REC.'],
      ['ECB / FCNR(B)', 'External commercial borrowing (foreign-currency loans and bonds) / bank loans funded from non-residents\' foreign-currency deposits.'],
      ['Seagull hedge', 'An options structure that protects against a currency fall up to a set level at a lower premium than a full forward cover.'],
      ['OCI / cash-flow hedge reserve', 'Other comprehensive income: gains and losses (here, on hedges) that go straight to book value instead of profit.'],
      ['CRAR / Tier 1', 'Capital to risk-weighted assets ratio (minimum 15%) / its core-equity part (minimum 10%).'],
      ['P/B, forward P/B', 'Price ÷ book value per share; forward = on next full fiscal year\'s book.'],
      ['Justified P/B', '(ROE − g) ÷ (Ke − g): the P/B a company deserves if it earns ROE forever and grows at g, given a cost of equity Ke.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Swap ratio', 'Shares of the acquirer given per share of the target in a merger: here 0.88 PFC shares per REC share.'],
      ['Appointed date', 'The date from which a merger takes effect in the accounts (1-Apr-2027 here), set in the scheme.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '+17%: Covid liquidity package lending to discoms.',
  'aum@FY22': '+2%: repayments matched disbursements.',
  'aum@FY23': '+13%: LPS-rule lending begins.',
  'aum@FY24': '+17%: record sanctions (₹3.59 lakh cr).',
  'aum@FY25': '+11%.',
  'aum@FY26': '+3%: ₹1.91 lakh cr repaid (Kaleshwaram, AP/Telangana discoms, RBPF).',
  'provisions@FY21': '₹2,420 cr: legacy private thermal stress.', 'provisions@FY22': '₹3,473 cr: peak provisioning.',
  'provisions@FY24': 'Net write-back of ₹1,358 cr as stressed loans were resolved.', 'provisions@FY26': '₹231 cr only: nine stressed assets resolved.',
  'provisions@FY27E': 'Includes Q1FY27 write-back of ₹962 cr.',
  'opex@FY23': 'Includes ₹1,110 cr exchange loss.', 'opex@FY26': 'Includes ₹273 cr exchange loss and ₹962 cr fair-value loss.',
  'opex@FY27E': 'Includes Q1FY27 exchange loss ₹910 cr and fair-value loss ₹300 cr.',
  'feeIncome@FY26': 'Fees and commission ₹1,265 cr (FY25 ₹394 cr): prepayment and processing fees.',
  'pat@FY24': '+27%: write-backs.', 'pat@FY26': '+2.7%: growth stall.',
  'pat@Q1FY27': '−6% YoY; ₹962 cr write-back offset ₹1,210 cr of FX and fair-value losses.',
  'roe@FY29E': 'Falls as equity builds faster than the book.',
  'opex@FY21': 'Exchange losses shrank after FY20, when the rupee slide of Mar-2020 swelled costs to ₹3,103 cr.', 'opex@FY22': 'Includes an exchange loss of ~₹800 cr.',
  'provisions@FY25': 'From a net write-back in FY24 to a ₹1,022 cr charge.',
  'pat@FY18': 'PBT −34%: provisions on stressed private thermal loans.', 'pat@FY19': 'PBT +36% as provisions fell.', 'pat@FY21': 'FY20 was hit by exchange losses and a 29% tax rate; FY21 added Covid liquidity-package lending and a 22% tax rate.',
  'netWorth@FY21': 'Record profit of ₹8,378 cr added to book.',
  'creditCost@FY23': 'Impairment fell to ₹115 cr from ₹3,473 cr as stressed loans were resolved or already covered.', 'creditCost@FY25': 'From a net write-back in FY24 to a ₹1,022 cr charge.',
  'roe@FY18': 'Provisions on stressed thermal loans.', 'roe@FY19': 'Provisions fell.', 'roe@FY20': 'Exchange losses and a 29% tax rate.', 'roe@FY21': 'Liquidity-package growth, lower exchange losses, 22% tax.',
  'sales@Q2FY25': 'Loan book growth (+11-17% YoY through FY25).', 'sales@Q3FY25': 'Loan book growth.', 'sales@Q4FY25': 'Loan book growth.', 'sales@Q1FY26': 'Loan growth slowing; prepayment fees.', 'sales@Q2FY26': 'Loan growth slowing; prepayment fees.',
  'expenses@Q2FY25': 'Small or negative base (write-backs exceeded costs a year earlier): % change not meaningful.', 'expenses@Q4FY25': 'Small or negative base: % change not meaningful.',
  'expenses@Q1FY26': 'Write-back of ₹617 cr (Motilal Oswal).', 'expenses@Q2FY26': 'Provisions ₹135 cr plus exchange and fair-value losses.', 'expenses@Q3FY26': 'Provisions ₹111 cr plus exchange and fair-value losses.',
  'expenses@Q1FY27': 'Exchange loss ₹910 cr and fair-value loss ₹300 cr, partly offset by a ₹962 cr write-back.',
  'pat@Q3FY25': 'Loan growth; low costs (₹263 cr).', 'pat@Q1FY26': 'Write-back of ₹617 cr.', 'pat@Q4FY26': 'Provisions ₹572 cr and a lower yield (9.59% vs 9.91% in Q3).',
};

module.exports = { risks, glossary, statementNotes };
