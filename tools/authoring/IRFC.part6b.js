// IRFC report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./IRFC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, trailPb, rating, buyBelow, sellAbove, mv, Q1, bp10, taxTp, OW } = X;
const Y = X.X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a safe business at a price that its returns do not justify; a BUY only by the rule',
  blocks: [
    { callout: `**What you are buying:** the Railways' financing arm, with ₹4.8 lakh cr of sovereign-backed leases, no bad loans, almost no costs and no tax. It earns a 1.5% margin and a 12-13% ROE, pays 39% of profit as dividends, and is trying to grow by lending to other state-owned companies at ~1% spreads because the Railways stopped borrowing through it in FY24.` },
    { callout: `**What you are paying:** ${n2(trailPb)}x trailing book and ${n2(fwdPbNow)}x our FY28E book for an ROE about equal to our ${n1(V.ke)}% cost of equity. On returns alone that is worth ~1x book (₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}). Our ${pbMult}x target rests on the stock's own five-year history, half of which was a retail-driven bubble.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['The MoR or the high-speed-rail / freight-corridor programmes borrow through IRFC again', 'Low-Medium', 'FY28 Union Budget (Feb-2027): EBR allocation and the funding plan for the seven HSR corridors'],
      ['New-loan margins hold at 100-120bp and H2FY27 disbursements beat FY26', 'Medium', 'Q2-Q4FY27 disbursements and NIM (1.48% in Q1)'],
      ['The government finishes its stake sales', 'Medium (12-18 months)', 'OFS announcements; the end of the overhang removes a cap on the price'],
      [`A price below ~₹${n0(buyBelow)} (our buy-below level on today's numbers)`, 'Now', `The 30-Sep close of ₹${n2(price)} is just below it`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['Further OFSs at a discount (7.9% still to sell for 25% public shareholding)', 'High', 'Supply of ~₹8,000 cr at today\'s price; each OFS floor so far was 7-9% below the previous week\'s close'],
      ['Refinancing competition from banks, PFC and REC pushes new-loan margins below 100bp', 'Medium', `Each 10bp of NIM ≈ ${n1(bp10)}% of FY28E profit; bear case`],
      ['A large state-PSU borrower (fertiliser or state generator) defaults', 'Low', 'A 30% loss on a ₹12,000 cr exposure would cost ~half a year\'s profit'],
      ['The tax shield ends sooner than "5-7 years"', 'Low-Medium', `EPS −25%; target ~₹${n0(taxTp)} on our P/B method, far lower on earnings`],
      ['The MoR renegotiates or delays (moratorium extensions, lease timing)', 'Low', 'Cash and growth timing, not losses'],
      ['Retail sentiment keeps falling: the stock reverts to its pre-2023 0.6-0.7x forward book', 'Medium', `Bear case {{scen.bear.tp|inr}} ({{scen.bear.upside|chg}})`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**A low-conviction BUY.** It clears the +15% line by about a rupee; the house-rounded median, the government-financier factor and IRFC's own de-rating each give HOLD (Valuation). We would treat it as a HOLD with a BUY label until the NIM moves toward 1.65%.`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** Each 0.1x on the multiple is ~₹${n0(bvSep28 * 0.1)} a share.`,
      '**Portfolio fit:** a sovereign-risk, dividend-paying holding for investors who accept that the price is driven by retail flows and government stake sales, not by earnings; not a growth stock.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'NIM, Q1FY27', v: `${Q1.nim}%`, d: 'management: 1.65% by Q4FY27' },
      { k: 'MoR share of AUM', v: `${Q1.morSharePct}%`, d: 'target 60% in 3-5 years' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%; tax nil` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `5-yr median ${n2(Y.HPB.med)}x; pre-2023 ${n2(Y.HPB_PRE.med)}x` },
      { k: 'Government stake', v: `${OW.promoter}%`, d: '75% needed: ~7.9% more to sell' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MoR', 'Ministry of Railways (Railway Board): IRFC\'s owner\'s ministry and its main customer.'],
      ['Rolling stock', 'Locomotives, coaches, wagons and multiple units.'],
      ['Finance lease, lease receivable', 'IRFC buys or funds an asset and the MoR pays rent that repays it with interest; the outstanding amount is a lease receivable.'],
      ['Cost-plus margin', 'Lease rate = IRFC\'s average cost of that year\'s new borrowing + a fixed margin (35bp projects, 40bp rolling stock).'],
      ['EBR, GBS', 'Extra-budgetary resources (money the Railways raise outside the budget, mostly via IRFC); gross budgetary support (money from the Union budget).'],
      ['EBR-IF, moratorium', 'Extra-budgetary funding of railway infrastructure projects (since Oct-2015); IRFC capitalises interest for a 5-year construction period before the lease starts.'],
      ['Pre-commencement lease interest', 'Income IRFC books on project money during the moratorium; matched by capitalised interest cost.'],
      ['Variation clause', 'Lease terms that pass changes in floating-rate and foreign-currency costs back to the MoR each year.'],
      ['IRFC 2.0, non-MoR lending', 'Loans since Apr-2025 to other companies with a link to railways (power, fertilisers, freight corridors, metros).'],
      ['54EC bonds', 'Five-year bonds that let sellers of long-term assets defer capital-gains tax (up to ₹50 lakh a year).'],
      ['ECB, FCNR loan', 'External commercial borrowing (foreign-currency loans from abroad); foreign-currency loans from Indian banks.'],
      ['NII, NIM', 'Net interest income; NII ÷ average AUM (our basis) or as the company reports it.'],
      ['Credit cost, ECL', 'Provisions ÷ average AUM; expected-credit-loss provisions under Ind AS 109 (0.4% on standard non-MoR loans).'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); MoR exposure carries no risk weight.'],
      ['OFS, MPS', 'Offer for sale (the government selling existing shares on the exchange); minimum public shareholding (25%).'],
      ['Section 115BAA', 'The lower corporate-tax option (22% + surcharge) with no minimum alternate tax.'],
      ['P/B, justified P/B, residual income', 'Price ÷ book value; (ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY19': '+31%: ₹52,532 cr lent to the MoR.', 'aum@FY20': '+33%: ₹71,392 cr lent to the MoR.', 'aum@FY21': '+36%: record ₹1,04,369 cr lent in the Covid year.',
  'pat@FY18': 'Lower tax charge (~21% of PBT vs ~56% in FY17); pre-IPO year, not analysed.', 'pat@FY20': 'Section 115BAA: no tax from FY20.', 'pat@FY21': 'AUM +36%.',
  'netWorth@FY16': 'MoR equity infusion (capital ₹3,584 cr → ₹4,526 cr).', 'netWorth@FY18': 'Retained profit.', 'netWorth@FY19': 'MoR equity infusion ₹2,854 cr; reserves +₹8,246 cr vs ₹2,255 cr of profit (pre-IPO restatement, not analysed).',
  'netWorth@FY20': 'MoR equity infusion ₹2,500 cr.', 'netWorth@FY21': 'IPO fresh issue ₹3,089 cr (Jan-2021).',
  'costOfFunds@FY18': 'Interest capitalised on projects in moratorium starts to lower the reported ratio.', 'costOfFunds@FY21': 'Covid rate cuts; more interest capitalised.', 'costOfFunds@FY24': 'RBI rate hikes of 2022-23 feed through.',
  'nim@FY23': 'Interest cost +24% vs income +18% as rates rose; the company does not explain the gap.', 'roe@FY18': 'Lower tax.', 'roe@FY19': 'Equity infusion.', 'roe@FY21': 'Growth; no tax.',
  'aum@FY22': '+17%: tail of the FY21 Covid-year funding burst.', 'aum@FY23': '+9%: last year of MoR funding (₹32,393 cr).',
  'aum@FY24': 'Flat: no MoR disbursement from FY24.', 'aum@FY25': '−1%: NIL MoR target; first ₹732 cr of non-MoR loans.',
  'aum@FY26': '+5%: ₹35,067 cr of non-MoR loans.', 'aum@FY27E': 'GAM: ~₹5 lakh cr, in line with management.',
  'sales@FY27E': 'Jumps with lease income after ₹1.65 lakh cr of projects started leases (24-Mar-2026).', 'interest@FY27E': 'Less interest capitalised (₹7,690 cr in FY26 → ~₹4,250 cr).',
  'interest@FY26': 'After ₹7,690 cr capitalised; ₹19,092 cr of costly loans prepaid.',
  'provisions@FY26': '0.4% standard provision on new non-MoR loans.', 'provisions@FY23': 'Write-back.', 'provisions@FY24': 'Write-back.',
  'otherIncome@FY26': '~₹50 cr interest on an income-tax refund (one-off).', 'otherIncome@FY27E': 'Excludes the ₹130 cr Q1FY27 FX gain (one-off).',
  'opex@FY26': 'CSR ₹142 cr (71% of costs).', 'feeIncome@FY26': 'Fees on new loans and sale of old locomotives.',
  'pat@FY22': '+38%: FY21 funding starts earning.', 'pat@FY24': '+1%: book flat.', 'pat@FY25': '+1%.', 'pat@FY26': '+8%: new lending; refund interest.',
  'pat@FY27E': 'GAM: +5%; no FX gain.', 'netWorth@FY26': 'Retained profit only; no equity raised since the IPO.',
  'nim@FY26': 'Company 1.50% (1.42% FY25).', 'roe@FY22': 'Peak.', 'roe@FY26': 'Company 12.81%.',
  'pat@Q4FY26': 'CSR top-up; ₹7 cr FX loss; no refund interest.', 'pat@Q1FY27': '+10.4% YoY incl. ₹130 cr FX gain (+3% without).',
  'otherIncome@Q1FY27': 'FX gain on yen borrowed for a metro loan.', 'otherIncome@Q3FY26': 'Interest on an income-tax refund.',
  'sales@Q1FY27': '+19% YoY: project leases started on 24-Mar-2026.', 'interest@Q1FY27': '+25% YoY: less interest capitalised.',
};

module.exports = { risks, glossary, statementNotes };
