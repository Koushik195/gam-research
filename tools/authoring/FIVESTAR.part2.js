// Five-Star Business Finance report, part 2: what the company does, history and corporate actions, industry,
// tailwind test.
const X = require('./FIVESTAR.ctx');
const { C, SG, n0, Q1 } = X;
const TK = SG.ticket;

const business = {
  id: 'business', nav: 'What Five-Star does', kicker: 'Company', title: 'One product, done by hand: a ₹3-5 lakh business loan secured on the borrower\'s house',
  blocks: [
    { p: 'Five-Star lends to people that banks cannot score: shop owners, tailors, small traders and service providers who have a steady cash business and a house, but no salary slip, audited accounts or credit history. Household incomes are ₹25,000-40,000 a month. The loan (average ₹3-5 lakh, several years) funds the business, a home improvement or a family need, and every loan is secured by a registered mortgage on the borrower\'s property, usually the house the family lives in. That last point carries the economics: a borrower will cut almost any other spending before risking the family home.' },
    { p: `Everything is done in-house and on foot. A branch officer sources and visits the business and home; an independent field-credit officer re-visits and estimates the cash flow from proxies (stock, lifestyle, neighbour and trade checks); internal and external lawyers check the title; only the credit team can approve. The branch that lends also collects. In Jun-2026 Five-Star had ${Q1.branches} branches, ${n0(Q1.liveLoans)} live loans and ${n0(Q1.employees)} employees in 11 states/UTs; most branches are in tier-3 to tier-6 towns (population under 10 lakh).` },
    { exhibit: { type: 'table', title: 'The loan book at a glance (Jun-2026)', head: ['Item', 'Value', 'So what'], wide: [2], rows: [
      ['AUM', `₹${n0(Q1.aum)} cr`, '+10% YoY, +3.8% QoQ'],
      ['Ticket size mix', TK.rows.map(r => `${r[0]} ${r[3]}%`).join('; '), `Moving up on purpose: ${TK.target.toLowerCase()}`],
      ['Collateral', 'Registered mortgage on property, mostly self-occupied houses', 'Low loss given default; strong incentive to pay'],
      ['Yield (company)', `${Q1.yieldCo}%`, 'New loans ~22.5% (range 21.5-23%)'],
      ['Geography', 'AP 36%, TN 28%, Telangana 19%, MP 9%, Karnataka 5%, others 4%', 'Concentrated; expansion into MP, Maharashtra, UP, Chhattisgarh, Rajasthan, Gujarat'],
      ['Funding', `Borrowings ₹${n0(Q1.borrowings)} cr; cost ${Q1.cofCo}%; ratings AA-`, 'Debt only 1.03x equity'],
    ], source: 'Q1FY27 presentation p6, p10-11, p17, p27; Q1FY27 press release; Q1FY27 call' } },
    { callout: '**So what:** this is close to a single-product, single-region company. That focus built a 20-year underwriting skill that is hard to copy, and it also means one regional shock (as in FY26) hits the whole book at once. Management has said it will add "one more product" within months; it has not named it.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Chennai finance company (1984) to a PE-backed IPO (2022) and a stress year (FY26)',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1984-2010', 'Incorporated in Chennai; Lakshmipathy Deenadayalan builds the secured small-business model; MD from 2012', 'AUM ₹26 cr in 2010'],
      ['2014-2021', 'Private equity rounds: Matrix, Morgan Stanley, Norwest, Sequoia (Peak XV), TPG, KKR', 'Equity-funded growth: AUM ₹101 cr (FY14) to ₹4,445 cr (FY21); CRAR 59-75%'],
      ['FY21-FY22', 'Covid: growth slows (AUM +14%, +14%), collections hold', 'ROE 16.9% / 13.9%; GNPA ~1%'],
      ['Nov-2022', 'IPO: offer for sale only (3.35 cr shares at ₹474, ₹1,588.5 cr) by TPG, Matrix, SCI (Sequoia) and Norwest; listed 21-Nov-2022', 'No new money; PE investors begin to exit'],
      ['FY23-FY25', 'Fast branch-led growth (373 → 748 branches)', 'AUM +36% / +39% / +23%; ROE up to 18.7%'],
      ['Oct-2024', 'Lending rates cut', 'Yield 24.03% (FY25) → 22.46% (Q1FY27)'],
      ['FY26', 'Borrower over-leverage (microfinance and unsecured lenders) spills into the book; growth cut; JMD & CEO resigns (Aug-2025); Matrix and Peak XV reclassified out of the promoter group', 'AUM +11%; credit cost 1.7%; GNPA 3.37%; PAT +2.5%'],
      ['Q1FY27', 'Record disbursements; separate collections vertical; new product planned', 'AUM +3.8% QoQ; credit cost 1.85%'],
    ], source: 'Q1FY27 presentation p7, p22; Annual Reports FY2022-23 and FY2025-26; Q1FY27 call' } },
    { callout: '**Read this right:** the IPO raised no money for the company, so the low leverage is not IPO cash: it is retained profit plus pre-IPO private equity. The share count has barely moved since listing (29.1 cr → 29.5 cr), so EPS growth equals profit growth.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry: micro-LAP', kicker: 'Industry', title: 'Small-business loans against property: a huge, under-served market that went through a borrower-leverage cycle',
  blocks: [
    { p: 'India has tens of millions of self-employed micro-entrepreneurs who borrow mostly from informal sources. Lenders that can underwrite them profitably sit in a narrow band: above microfinance (small unsecured loans) and below banks and large NBFCs (documented income, larger tickets). Five-Star competes for the same households with affordable-housing financiers that also make small loans against property (Aptus, Home First, Aavas), MSME and gold lenders (Capri Global, gold-loan NBFCs) and microfinance lenders (CreditAccess Grameen), and for staff with all of them.' },
    { p: 'In FY25-FY26 the segment went through a credit cycle that started in unsecured lending. Microfinance and personal-loan lenders over-lent to the same households, then cut back and wrote off; borrowers who had juggled several loans stopped paying the weakest-secured lenders first. Management says it then "peeped into the secured lenders like Five-Star". MFIN\'s guardrails (no more than three lenders per borrower) cut the share of Five-Star customers who also have a microfinance loan from ~20-21% to ~16-17%. Gold loans grew fast with gold prices and were used by some borrowers to refinance.' },
    { callout: '**So what:** the segment\'s growth is not in doubt; its risk is borrower leverage built by other lenders. Five-Star\'s collateral protected loss given default (credit cost 1.7% of AUM in FY26 with GNPA at 3.4%), but not the delinquency rate.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Five-Star?', title: 'Tailwind test: formalisation and microfinance guardrails help; rates, competition for staff and concentration do not',
  blocks: [
    { verdicts: [
      ['Formal credit for micro-entrepreneurs', 'Yes', 'Large unserved pool; Five-Star is adding customers again (Q1 call), with record disbursements.', 'Supports ~20% growth for years if underwriting holds.'],
      ['Microfinance guardrails', 'Yes', 'Overlap with microfinance down to ~16-17%; x-bucket collections 99.2%, 30+ DPD down 31bp in Q1FY27.', 'Lowers the chance of a repeat of FY26.'],
      ['Lower funding costs (2025 rate cuts)', 'Partly', 'Book cost of funds 9.54% (Q1FY26) → 8.80% (Q1FY27); but management asks to assume 8.5% on new debt; a hike was expected in late Sep-2026.', 'Spread flat at best from here.'],
      ['Competition', 'No', 'Pay rises to retain staff as rivals hire (opex +21% YoY); yields cut in Oct-2024.', 'Operating leverage deferred to FY28.'],
      ['Expansion beyond the South', 'Partly', 'MP 9% and Maharashtra 3% of AUM; 185 of 856 branches outside the four southern states.', 'Diversifies slowly; new states are unproven through a cycle.'],
    ], head: ['Trend', 'Helps?', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q1FY27 and Q4FY26 presentations and calls; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
