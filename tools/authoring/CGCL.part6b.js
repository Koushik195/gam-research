// Capri Global Capital report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CGCL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, PBN, rating, buyBelow, sellAbove, mv, Q1, cc10, SENS, tpAt } = X;
const cof10 = F.avgBorrowings[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp cost of funds, % of FY28E PAT

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run growth lender at a fair price; HOLD',
  blocks: [
    { callout: '**What you are buying:** a founder-run, fully secured lender that built a ₹19,000 cr gold-loan franchise in four years with 0.3% gross NPA, earns a 17% yield and a 7.8% spread, and has pushed cost-to-income from 67% to 44% as its branches matured. ROE is now above the cost of equity (16.5% in FY26, 19% in Q1FY27), with fee desks (car loans, insurance, co-lending) on top.' },
    { callout: `**What you are paying:** ${n1(trailPb)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book. On the street's P/B method, at ${pbMult}x Sep-28E book (its own share-issue-neutral median of ${PBN.med.toFixed(2)}x, adjusted for the lenders' move), the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}) and the house rule gives a ${rating}. Residual income (₹${n0(mv('ri').value)}) and justified P/B (₹${n0(mv('jpb').value)}) say the same: the price already capitalises an ROE of ~{{dcf.impliedRoe|pct0}}, about what we forecast for FY28E.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gold Stage 2 falls back after the Q1 margin calls, with no rise in auctions or losses', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['The ~400 new branches reach break-even quickly; cost-to-income holds at 44-45%', 'Medium', 'Quarterly opex and AUM per branch'],
      ['Co-lending income recovers after the CLM-1 migration', 'Medium', 'Co-lending AUM and income lines'],
      ['A cheaper funding mix (GMTN bonds, rating upgrade)', 'Low-Medium', 'Cost of borrowings below 9%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A sharp, lasting fall in the gold price', 'Medium', 'Slower gold growth, margin calls and auctions; bear case: EPS FY28E ₹{{scen.bear.eps.1|n2}}, target {{scen.bear.tp|inr}}'],
      ['Seasoning of the 2024-26 MSME, micro-LAP, housing and construction books', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit`],
      ['Equity raise near book, or a large one, to fund the ₹1.25 lakh cr ambition', 'Medium', 'Dilution of ROE and book per share; not in our base case'],
      ['Funding costs rise (bond yields, bank appetite for NBFCs)', 'Low-Medium', `Each 10bp of cost of funds is ~${n1(cof10)}% of FY28E profit; no deposit cushion`],
      ['Key-person risk: founder-led, no CEO; senior control functions moved in 2026', 'Low-Medium', 'Execution and governance'],
      ['Regulation of gold lending or co-lending', 'Low-Medium', 'Lower LTVs or slower co-lending; fees ~23% of net income'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would be buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating sits just under the BUY line: on the unadjusted P/B history (${SENS.rule}x) the target would be ~₹${n0(tpAt(SENS.rule))}, a BUY; on the small-business peers' de-rating (${SENS.small}x) ~₹${n0(tpAt(SENS.small))}, a SELL.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(bvSep28 * 0.1)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the gold price. For a long-term holder the seasoning of the fast-grown books matters more than any of them.`,
      '**Portfolio fit:** a mid-cap financials position for investors who want gold-loan growth with a diversified secured book and accept founder concentration. Size it for the bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gold AUM, Jun-2026', v: '₹19,179 cr', d: '+111% YoY; gross NPA 0.3%' },
      { k: 'Cost-to-income, Q1FY27', v: '44.2%', d: 'from 66.7% in FY24 (company basis)' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `issue-neutral median ${PBN.med.toFixed(2)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research; Q1FY27 presentation' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that cannot take public deposits (Capri is in the "middle layer").'],
      ['Headline AUM vs on-book loans', 'Headline AUM includes loans co-lent with or sold to banks; on-book loans are those on Capri\'s balance sheet (our model\'s AUM).'],
      ['Co-lending, CLM-1, DA', 'Co-lending: a bank funds most of a loan Capri originates; CLM-1 is the RBI model in which the bank takes its share upfront. DA (direct assignment): selling a pool of loans to a bank.'],
      ['LTV', 'Loan-to-value: the loan as a % of the gold\'s market value. A falling gold price raises LTV; above the cap the borrower must top up or the gold can be auctioned.'],
      ['LAP, micro-LAP', 'Loan against property; small-ticket loans against property to self-employed borrowers.'],
      ['Construction finance, DCCO', 'Loans to developers to build projects; DCCO is the date of commencement of commercial operations, which the rules allow to be extended without classing the loan as non-performing.'],
      ['NII, NIM, spread', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average loans (our basis). Spread = yield on loans − cost of borrowings.'],
      ['Net total income, cost-to-income', 'NII plus fees; operating expenses ÷ net total income.'],
      ['Credit cost', 'ECL provisions plus write-offs, ÷ average loans (company quotes it on average total assets).'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, non-performing (90+ days); ECL = expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing (Stage 3) loans as % of loans; provision coverage = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['CRAR, Tier 2', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs); Tier 2 is subordinated debt that counts as capital.'],
      ['GMTN', 'Global medium-term note programme: a shelf for issuing bonds abroad.'],
      ['ROA, ROE (RoAA, RoAE)', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Share-issue-neutral P/B', 'P/B history with each later equity raise added to market value (and to book where needed), so that past points are on today\'s capital base.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['QIP, rights issue', 'New shares sold to institutions / offered to existing shareholders in proportion to their holdings.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY23': '+51%: gold loans launched (2022); construction and housing grow.',
  'aum@FY24': '+42%: gold and housing scale up.',
  'aum@FY25': '+36%: gold AUM ~₹8,000 cr (headline).',
  'aum@FY26': '+54% on book (headline +60%): gold +111% to ₹16,965 cr.',
  'aum@FY27E': 'GAM: +40% on book; headline guidance ~₹50,000 cr.',
  'netWorth@FY23': '+₹1,440 cr rights issue (Mar-2023).',
  'netWorth@FY26': '+₹2,000 cr QIP (12-Jun-2025).',
  'opex@FY23': 'Build-out: branches, people and technology for gold and car loans.',
  'opex@FY24': 'Peak cost-to-income (66.7%, company basis).',
  'provisions@FY26': '₹164 cr ECL + ₹26 cr write-offs; FY25 ₹64 + ₹37 cr.',
  'pat@FY23': 'Flat at ₹204 cr during the build-out.',
  'pat@FY26': '+98%: operating leverage; ROE 16.5% despite the QIP.',
  'pat@FY27E': `GAM: ₹${n0(F.pat[0])} cr vs ₹${Q1.pat} cr in Q1 (×4 = ₹${n0(Q1.pat * 4)} cr); May guidance ~₹1,300 cr.`,
  'roe@FY23': 'Rights issue nearly doubled equity; build-out costs.',
  'roe@FY24': 'Opex at its peak.',
  'roe@FY26': 'QIP equity in the denominator for 9.5 months.',
  'nim@FY24': 'Yield up with gold; cost of funds up with rates.',
  'pat@Q1FY27': '₹353 cr, RoAA 4.1%: cost-to-income 44.2%.',
  'expenses@Q1FY27': 'Opex flat QoQ; provisions ₹62 cr.',
  'sales@Q1FY27': '+57% YoY on headline AUM +62%.',
  'pat@Q4FY26': '₹283 cr: provisions incl. ₹16 cr management overlay (ICICI Securities).',
  'pat@Q1FY26': '₹175 cr: provisions ₹82 cr (1.5% of assets).',
};

module.exports = { risks, glossary, statementNotes };
