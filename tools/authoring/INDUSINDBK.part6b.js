// IndusInd Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./INDUSINDBK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPbNow, pbAll, pbPost, rating, buyBelow, sellAbove, mv, tpAt, underwrite, tpMed, eclHit } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap bank on paper, but the cheapness is the price of a broken record',
  blocks: [
    { callout: `**What you are buying:** a ₹3.16 lakh cr loan book (net, Mar-26), a third of it vehicle loans, 4.2 crore customers, CRAR of 17.2% (Jun-26) and a new CEO under whom the micro-loan book shrank 43% in the year to Jun-26. Profit is recovering from FY26's ₹889 cr: our EPS goes ₹${n1(X.eps26)} → ₹${n1(F.eps[0])} (FY27E) → ₹${n1(F.eps[1])} (FY28E), but ROE only reaches {{F.roe.2|pct}} by FY29E, below a ${n1(X.V.ke)}% cost of equity.` },
    { callout: `**What you are paying:** ${n2x(trailPbNow)} Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against ${pbAll}x median since 2021 and ${pbPost}x since the March-2025 disclosure. The house rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. We flag it: justified P/B (₹${n0(mv('jpb').value)}), residual income (₹${n0(mv('ri').value)}), the street median (₹${n0(tpMed)}) and the post-disclosure multiple (₹${n0(underwrite)}) put fair value between roughly the current price and ₹1,100.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['ROA reaching ~1% in Q4FY27, as guided (60% from lower credit cost, 40% from margins and costs)', 'Medium', 'Quarterly ROA (0.78% reported, 0.63% normalised in Q1FY27)'],
      ['Credit cost settling near 1.3-1.5% with micro-loans stabilising', 'Medium', 'Slippages (₹1,660 cr in Q1FY27), micro-loan book, CGFMU cover'],
      ['Deposits growing faster than the system with CASA back above 32%', 'Low-Medium', 'CASA ratio (29.4% Jun-26), cost of deposits'],
      ['Clean audit and regulatory outcomes (SFIO, SEBI)', 'Unclear', 'Final orders; the FY27 audit report'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further accounting or control findings (the FY26 audit report still has an emphasis of matter and a key audit matter on management override of controls)', 'Low-Medium', 'Another restatement would hit book and the multiple'],
      ['Vehicle or micro-loan stress (vehicle loans are 31% of advances, Jun-26)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case cuts FY28E EPS to ₹{{scen.bear.eps.1|n2}}`],
      ['Expected-credit-loss rules from 1-Apr-2027 (1-1.5% of loans, management\'s estimate)', 'High (timing)', `₹${n0(eclHit[0])}-${n0(eclHit[1])} a share off book after tax, if taken through equity`],
      ['Margin pressure as deposit costs lag rate cuts and the loan mix shifts to wholesale', 'Medium-High', 'NIM guided under pressure in Q2FY27'],
      ['Regulatory action from the SFIO or SEBI proceedings', 'Unclear', 'Penalties, and more management time spent on the past'],
      ['The market keeps valuing IndusInd at ~1x book', 'High', `At 1.0x Sep-28E book, ~₹${n0(tpAt(1.0))}; bear {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}), by the house rule.** ${ruleText}`,
      `**What we would underwrite: ~₹${n0(underwrite)} (${pc((underwrite / price - 1) * 100)}).** On the rule, buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}; on our own judgement the stock is a modest BUY at today's price, and only for investors who accept that the books were wrong once.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share) and credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS).`,
      '**Portfolio fit:** a recovery and governance-repair trade, not a compounder. Size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net advances, Mar-2026', v: '₹3.16 lakh cr', d: '−8.4% YoY; micro-loans −43% in the year to Jun-26' },
      { k: 'Credit cost, Q1FY27', v: '1.74%', d: '3.24% in Q2FY26' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `vs ${n1(X.V.ke)}% cost of equity` },
      { k: 'Price ÷ Mar-26 book', v: n2x(trailPbNow), d: `forward median ${pbAll}x since 2021, ${pbPost}x since Mar-2025` },
      { k: 'Target (house rule)', v: '{{dcf.tp|inr}}', d: `we would underwrite ~₹${n0(underwrite)}` },
    ], source: 'GAM Research' } },
  ],
};
function n2x(v) { return `${(Math.round(v * 100) / 100).toFixed(2)}x`; }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Derivatives (internal hedges)', 'Trades between the treasury and another desk of the same bank to hedge foreign-currency deposits and borrowings. IndusInd booked notional gains on these that had no outside counterparty; the reversal was ₹1,960 cr before tax in FY25.'],
      ['BFIL', 'Bharat Financial Inclusion Ltd: IndusInd\'s subsidiary that sources and services its micro-loans.'],
      ['Micro-finance', 'Small unsecured loans to low-income women, usually through joint-liability groups.'],
      ['CGFMU', 'Credit Guarantee Fund for Micro Units: a government guarantee scheme for micro-loans.'],
      ['Advances, net', 'Loans after NPA provisions. Our model forecasts net advances (the engine\'s "AUM").'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average interest-earning assets (bank basis) or ÷ average net advances (our basis, higher).'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits. CASA ratio = CASA ÷ total deposits.'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue) as % of advances; PCR = provisions ÷ gross NPA.'],
      ['ECL', 'Expected credit loss: provisioning on expected rather than incurred losses, required for Indian banks from 1-Apr-2027.'],
      ['CRAR, CET1, LCR', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. LCR = liquid assets ÷ 30-day stressed outflows.'],
      ['Emphasis of matter, key audit matter', 'An auditor\'s note drawing attention to an issue without qualifying the opinion; a matter the auditor judged most significant in the audit.'],
      ['SFIO', 'Serious Fraud Investigation Office, under the Ministry of Corporate Affairs.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book value per share; P/ABV uses book less net NPAs. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'Recovery after Covid; provisions ₹6,665 cr.', 'pat@FY24': 'Peak reported profit (₹8,977 cr), later shown to include derivative gains that did not exist.',
  'otherIncome@FY25': 'Net of the ₹1,960 cr pre-tax reversal of internal-derivative gains and other accounting corrections.',
  'pat@FY25': '−71%: derivative reversal, micro-loan stress and higher provisions; Q4FY25 a loss.', 'provisions@FY25': '+84%: micro-loan stress and accounting corrections.',
  'pat@FY26': '−65% to ₹889 cr; Q2FY26 a loss (₹437 cr).', 'aum@FY26': '−8.4%: micro-loans and other retail shrinking as the bank de-risked.', 'provisions@FY26': 'Credit cost ~2.4%, mostly micro-loans.',
  'aum@FY27E': 'GAM: +12% (guidance: in line with the market).', 'provisions@FY27E': 'GAM: 1.6% of average advances (1.74% in Q1FY27).',
  'pat@FY27E': 'GAM: recovery on lower provisions; guidance is ~1% ROA by Q4FY27.', 'otherIncome@FY27E': 'GAM: fees recovering; no derivative gains assumed.',
  'pat@Q1FY27': '₹1,037 cr incl. ~₹284 cr one-off interest (income-tax refund); provisions ₹1,384 cr.', 'pat@Q2FY26': 'Loss of ₹437 cr: provisions ₹2,631 cr (credit cost 3.24%).',
};

module.exports = { risks, glossary, statementNotes };
