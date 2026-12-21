// HUDCO report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./HUDCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, price, pbMult, fwdPbNow, trailPb, PB21, PBpre, PBpost, rating, buyBelow, sellAbove, eps26Core } = X;
const bp10 = F.avgAum[1] * 0.001 * (1 - 0.206) / F.pat[1] * 100;
const stateHit = 5000 * 0.3 * (1 - 0.206) / F.pat[1] * 100; // 30% loss on a ₹5,000 cr state exposure

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating}: good growth at a fair price, with the multiple the main uncertainty`,
  blocks: [
    { callout: `**What you are buying:** the central government's urban-infrastructure lender to the states: a ₹1.73 lakh cr book, 99% to government entities, growing ~20-25% a year on a ₹2.5 lakh cr sanctioned queue; operating costs of ~0.26% of loans; a ~2% spread; ROE ~16-17% on 8-9x leverage; old private NPAs fully provided; a 75% government owner that pays out 30% of profit. What you are also buying: a margin set by competition, a book concentrated in a few states (74% with 20 borrowers), rising Stage 2 in state housing agencies, and a stock that trades on PSU sentiment.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x FY26 common book and ${n1(fwdPbNow)}x our FY28E book, ${n1(price / F.eps[1])}x FY28E EPS, after an 18% fall since the Q1 results and a halving from the Jul-2024 peak. Our ${pbMult}x on Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}) and a ${rating}. ${ruleText.replace("12−month", "12-month")} We would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}. Read honestly, the multiple is the whole debate: the same rule on the pre-2023 window gives ${(PBpre.med * 0.955).toFixed(2)}x, on the post-2023 window ${X.pbPost}x. Our base sits between, as do the cross-checks (₹163-192).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Spread back to ~2% (company basis) while the book grows 25%+', 'Medium', 'Q2-Q3FY27 margins'],
      ['NCLT resolutions write back ~₹1,000 cr of provisions', 'Low-Medium', 'The four consortium accounts (₹1,060 cr)'],
      ['Cheaper foreign funding scaled up via the RBI swap window', 'Medium', 'ECB share of borrowings; all-in cost'],
      ['Stage 2 in state housing agencies falls', 'Medium', 'AR FY27 note on staging; MoU overdue ratio'],
      ['Government-lender group re-rates with rates or capex', 'Unknowable', 'PFC, REC, IRFC multiples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Price competition from banks, NABARD, NaBFID, PFC/REC', 'High', `Each 10bp of yield ≈ ${n1(bp10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['A state (or its agencies) delays payment for several quarters', 'Low-Medium', `Stage 2 → Stage 3; a 30% loss on ₹5,000 cr of exposure ≈ ${n1(stateHit)}% of FY28E profit; concentration not disclosed`],
      ['Disbursements lag sanctions (land, approvals, state budgets)', 'Medium', 'Book growth below our 26% / 18%; slower EPS'],
      ['FX losses return as foreign borrowing doubles', 'Low-Medium', 'FY26 precedent: ₹955 cr pre-tax'],
      ['Government stake sale (down to 51%)', 'Medium', 'Share overhang: each 1% sold is ~₹330 cr of stock at the 30-Sep price'],
      ['Policy use of the balance sheet (scheme lending at thin spreads)', 'Medium', 'Lower margins; e.g. the ₹20,000 cr EBR loan'],
      ['Interest rates rise', 'Low-Medium', 'Bank loans (47% of borrowings) reprice quickly; HUDCO resets its own lending benchmark with a lag'],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['NBFC-IFC', 'Non-bank finance company registered by the RBI as an Infrastructure Finance Company (HUDCO since 23-Aug-2024; earlier a housing finance company).'],
      ['Sanction / disbursement', 'A loan approved by the board / money actually released to the borrower (in tranches as the project is built).'],
      ['EBR (GoI fully serviced bonds)', '₹20,000 cr of bonds HUDCO issued in FY19 whose interest and principal are paid by the central government; the money was lent to BMTPC for PMAY-Urban. Redeems Nov-2028 to Mar-2029.'],
      ['Perpetual Tier I bonds', 'Bonds with no maturity, callable after 10 years; equity under Ind AS and Tier 1 capital. We treat HUDCO\'s ₹1,442 cr (7.87%) as debt.'],
      ['Yield, cost of funds, spread', 'Interest income ÷ average loans; interest expense ÷ average borrowings; the difference.'],
      ['NIM', 'Net interest income ÷ average loans (our basis) or ÷ average interest-earning assets (company basis).'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 31-90 days overdue, 90+ days overdue (NPA); ECL = expected credit loss provision.'],
      ['NCLT, DRT', 'National Company Law Tribunal (insolvency cases); Debt Recovery Tribunal.'],
      ['CRAR, risk weight', 'Capital ÷ risk-weighted assets (NBFC-IFC minimum 15%). State-guaranteed loans carry a 20% risk weight, so they need little capital.'],
      ['DTL on special reserve', 'Deferred tax that HUDCO used to book on profits set aside under section 36(1)(viii) of the Income Tax Act; stopped in FY26, reversing ₹1,800 cr.'],
      ['FCNR(B), ECB, ODA', 'Foreign-currency loans from Indian banks; external commercial borrowings; official development assistance (e.g. JICA, KfW).'],
      ['DIPAM', 'Department of Investment and Public Asset Management: sets dividend rules and runs government stake sales (OFS).'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '−1%: book flat; private loans run down.',
  'aum@FY24': '+15%: growth push under the new CMD; sanctions ₹82,387 cr.',
  'aum@FY25': '+35%: NBFC-IFC licence (Aug-2024); disbursements ₹40,038 cr.',
  'aum@FY26': '+29%: disbursements ₹51,194 cr; UI 74% of the book.',
  'nii@FY25': '+28%: book +35%, spread 2.06%.',
  'nii@FY26': '+21%: spread down to 1.96%.',
  'provisions@FY22': 'Write-back ₹246 cr: NPA recoveries.',
  'provisions@FY25': 'Write-back ₹411 cr: recoveries and resolutions.',
  'provisions@FY26': 'Write-back ₹192 cr: 11 accounts resolved (₹403 cr), ₹349 cr from government agencies.',
  'otherIncome@FY26': 'Net of the ₹937 cr FX/derivative loss (moved from opex); incl. ₹114 cr tax-refund interest.',
  'pat@FY20': '+45%: PBT +17%; tax rate 21% vs 37% in FY19 after the Sep-2019 corporate tax cut.',
  'roe@FY20': 'Lower tax rate (21%) after the Sep-2019 corporate tax cut.',
  'creditCost@FY21': 'Write-back ₹74 cr (FY20: ₹156 cr charge): recoveries on old private NPAs.',
  'creditCost@FY22': 'Write-back ₹246 cr: NPA recoveries.',
  'creditCost@FY23': 'Smaller write-back (₹74 cr vs ₹246 cr).',
  'creditCost@FY26': 'Smaller write-back (₹192 cr vs ₹411 cr) on a larger book.',
  'pat@Q2FY25': '+52% YoY: impairment write-back (Screener expenses −₹138 cr) and book growth.',
  'pat@Q3FY25': '+42% YoY: revenue +37% on book growth.',
  'pat@FY23': 'Flat: book flat; ROE 11%.',
  'pat@FY25': '+28%: book growth plus ₹411 cr write-back.',
  'pat@FY26': `+49% reported; incl. ₹1,533 cr DTL write-back and a ₹955 cr FX loss. ~₹3,202 cr (EPS ₹${n1(eps26Core)}) before both.`,
  'roe@FY26': 'Flattered by the DTL write-back; ~16.6% before one-offs.',
  'nim@FY26': 'Spread compression and higher leverage.',
  'aum@FY27E': 'GAM: 95% of the ₹65,000 cr disbursement plan less ₹20,000 cr of repayments.',
  'aum@FY29E': 'GAM: +17% underlying, less the ₹20,000 cr EBR loan repaid.',
  'nim@FY27E': 'GAM: yield 8.85%, cost of funds 6.90% (incl. the perpetual coupon).',
  'pat@FY27E': 'GAM: down on reported FY26 (tax write-back), +10% on FY26 before one-offs.',
  'pat@Q4FY26': 'Incl. the ₹1,533 cr DTL write-back (tax −219%).',
  'expenses@Q4FY26': 'Incl. most of the FY26 FX/derivative loss.',
  'pat@Q1FY27': '+35% YoY: tax rate 20.2%; no new NPA.',
};

module.exports = { risks, glossary, statementNotes };
