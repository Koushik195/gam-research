// Canara Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CANBK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPbNow, PB21, PBpost, rating, buyBelow, sellAbove, mv, tpAt, sens, tpMed, sotpAdd } = X;
const underwrite = sens[2].tp;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cleaned-up bank at a fair price, with returns that peak in FY26',
  blocks: [
    { callout: `**What you are buying:** a large PSU bank with ₹12.9 lakh cr of gross advances and ₹16.1 lakh cr of deposits at Jun-2026, gross NPA down from 7.5% (Mar-22) to 1.57%, PCR ~95%, CET1 12.9%, and listed stakes in an AMC, a life insurer and a housing lender. But the thinnest margins of the large PSU banks (NIM 2.52%), CASA under 30%, and an FY26 profit in which treasury gains and written-off recoveries were over half of pre-tax profit. Our EPS is flat (₹${n1(X.eps26)} FY26 → ₹${n1(F.eps[2])} FY29E) as ECL provisioning starts and one-offs fade; ROE falls to {{F.roe.2|pct}}.` },
    { callout: `**What you are paying:** ${n2x(trailPbNow)} Mar-26 book and ${n2x(fwdPbNow)} our FY28E book, against ${n2x(PB21.med)} median forward P/B since 2021 and ${n2x(PBpost.med)} since Apr-2024. The house rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. We flag it: the post-2024 multiple (₹${n0(underwrite)}), the street median (₹${n0(tpMed)}), justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) all say the stock is roughly fairly priced or cheap; only the P/E cross-check (₹${n0(mv('pe').value)}) agrees with the rule.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM recovering toward 2.6%+ as bulk deposits reprice', 'Medium', 'Q2FY27 results (due by mid-November 2026); cost of deposits (5.27% in Q1FY27)'],
      ['CASA back above 31-32% (guidance 30-32% by Mar-27)', 'Low-Medium', 'Quarterly CASA ratio'],
      ['ECL transition below the ₹12,000 cr management estimate, or spread over five years', 'Medium', 'RBI final rules; management updates'],
      ['Core fees growing fast enough to replace treasury gains', 'Low-Medium', 'Fee income vs treasury and recoveries each quarter'],
    ], source: 'GAM Research; Q1FY27 presentation and call' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Rate cuts squeeze NIM further (loans reprice faster than term deposits)', 'Medium', 'Bear case: yield −25bp, funding +10bp'],
      ['Credit cost rising from cyclical lows (0.49% in Q1FY27)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case cuts FY28E EPS to ₹{{scen.bear.eps.1|n2}}`],
      ['ECL and growth need equity: CET1 falls toward ~11% by FY29E on our rough arithmetic', 'Medium', 'A QIP or government-approved issue at or below book dilutes holders'],
      ['Bond yields rising again (Q4FY26 mark-to-market loss ~₹800 cr per management)', 'Medium', 'Treasury income swings; other income below our ₹24,100 cr FY27E'],
      ['Policy-driven lending, wage settlements or dividend demands from the government', 'Low-Medium', 'Opex and capital outside management\'s control'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}), by the house rule.** ${ruleText}`,
      `**What we would underwrite: ~₹${n0(underwrite)}** (${pc((underwrite / price - 1) * 100)}). On the rule, buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}; on our own judgement the stock is a HOLD near today's price: cheap on today's ROE, fair on the ~13% we forecast for FY29E.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS) and the listed stakes (~₹${n0(sotpAdd)} a share net).`,
      '**Portfolio fit:** a value and dividend name in the PSU-bank basket, not a compounder. Size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross advances, Jun-2026', v: '₹12.9 lakh cr', d: '+18.0% YoY; retail +35.9%' },
      { k: 'NIM, Q1FY27', v: '2.52%', d: 'guidance 2.50-2.60%' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: 'FY26 19.6%; cost of equity 13.7%' },
      { k: 'Price ÷ Mar-26 book', v: n2x(trailPbNow), d: `forward median ${n2x(PB21.med)} since 2021, ${n2x(PBpost.med)} since 2024` },
      { k: 'Target (house rule)', v: '{{dcf.tp|inr}}', d: `we would underwrite ~₹${n0(underwrite)}` },
    ], source: 'Company; GAM Research' } },
  ],
};
function n2x(v) { return `${(Math.round(v * 100) / 100).toFixed(2)}x`; }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU bank', 'Public-sector bank: a bank majority-owned by the Government of India.'],
      ['RAM', 'Retail, agriculture and MSME (small business) loans: Canara\'s name for its non-corporate book.'],
      ['PSLC', 'Priority-sector lending certificate: banks with surplus priority-sector loans sell certificates to banks with a shortfall; the fee is other income.'],
      ['Advances, gross / net', 'Loans; gross before NPA provisions, net after. Our model forecasts net advances (the engine\'s "AUM").'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average interest-earning assets (bank basis) or ÷ average net advances (our basis, higher).'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits. CASA ratio = CASA ÷ total deposits.'],
      ['Bulk deposits, CDs', 'Large fixed deposits and certificates of deposit: costlier, rate-sensitive funding.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue) as % of advances; PCR = provisions ÷ gross NPA (Canara\'s figure includes technical write-offs).'],
      ['Written-off recoveries', 'Cash recovered on loans already written off; booked as other income.'],
      ['Treasury income, MTM', 'Gains on selling bonds and shares; mark-to-market = change in the value of bonds held.'],
      ['ECL', 'Expected credit loss: RBI rules from 1-Apr-2027 that make banks provide for expected losses on all loans, not only those already overdue.'],
      ['CRAR, CET1', 'Capital ÷ risk-weighted assets; CET1 is the core equity part.'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book value per share; P/ABV uses book less net NPAs. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['SOTP', 'Sum of the parts: the core bank plus the market value of listed stakes.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'Clean-up year: provisions ₹12,774 cr; GNPA 7.51%.', 'provisions@FY22': '~1.8% of year-end advances.',
  'pat@FY23': '+87% as provisions stayed high but NII rose; written-off recoveries ₹5,110 cr.', 'provisions@FY24': '−28%: GNPA down to 4.23%.',
  'pat@FY25': '+17%; written-off recoveries ₹6,828 cr and PSLC fees ₹3,150 cr in other income.', 'otherIncome@FY26': 'Includes the ₹1,930 cr IPO gain (Q3), treasury ₹6,904 cr and recoveries ₹6,537 cr.',
  'pat@FY26': '+13% with help from the IPO gain; Q4 hit by ~₹800 cr bond and equity MTM.', 'aum@FY26': '+16%; retail fastest (gold, housing, vehicles).',
  'aum@FY27E': 'GAM: +14% (guidance 11-12%; Q1 +18%).', 'provisions@FY28E': 'GAM: includes the start of ECL provisioning (~10bp); the transition charge itself goes through reserves.',
  'pat@FY27E': 'GAM: −6% on lower treasury gains and no IPO gain.', 'otherIncome@FY27E': 'GAM: ₹24,100 cr; core fees up, treasury and recoveries down.',
  'pat@Q1FY27': '+2%: NII +13%, provisions lower; other income flat.',
};

module.exports = { risks, glossary, statementNotes };
