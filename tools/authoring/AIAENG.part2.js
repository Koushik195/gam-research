// AIA Engineering report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AIAENG.ctx');
const { C, D, A, n0, n1, b, A26, FY26 } = X;
const HSRC = C.src;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One product family, two customer worlds: mines (62% of tonnes) and cement and power plants (38%)',
  blocks: [
    { p: `AIA makes **high-chrome mill internals**: grinding media (cast balls and cylpebs that tumble inside a rotating mill and crush the ore), mill liners (the replaceable armour inside the mill shell) and diaphragms and discharge parts. All of them wear away and are bought again and again for as long as the mill runs. AIA reports a single segment (AR FY26). In FY26 it sold ${n0(A26.vol)} t: ${n0(A26.miningVol)} t to **mining** (copper, gold, iron ore) and ${n0(A26.otherVol)} t to **cement, thermal power and aggregates**. Management describes the product mix as roughly three-quarters grinding media and one-quarter castings such as liners (an illustration given on the Q1FY27 call).` },
    { p: `Manufacturing is in Gujarat (including Moraiya, 260,000 t, and the Kerala GIDC plant; AR FY26) with 436,000 t a year of capacity and 37 MW of captive wind and solar (AR FY26). Selling, warehousing and on-site service abroad run through wholly owned Vega subsidiaries in the UAE, UK, US, Chile, Peru, Australia and Indonesia, Vega Steel Industries in South Africa (74.6%), and a 70% joint venture in Australian liner maker Vega MPS. Welcast Steels (74.85%, listed) is a small castings subsidiary. FY26 revenue was ₹${n0(FY26.revenue)} cr, ${Math.round(FY26.exportRevenue / FY26.revenue * 100)}% from outside India (AR FY26 note 33).` },
    { exhibit: { type: 'table', title: 'AIA in numbers (FY26, consolidated)', head: ['Item', 'Value', 'Source'], rows: [
      ['Sales volume', `${n0(A26.vol)} t (mining ${n0(A26.miningVol)} t, others ${n0(A26.otherVol)} t)`, 'Q4FY26 presentation'],
      ['Product sales / realisation', `₹${n0(FY26.productSales)} cr / ₹${n1(A26.realisation)} per kg`, 'Q4FY26 presentation'],
      ['Revenue from operations', `₹${n0(FY26.revenue)} cr (India ₹${n0(FY26.indiaRevenue)} cr, outside India ₹${n0(FY26.exportRevenue)} cr)`, 'AR FY26 note 33'],
      ['EBITDA (Screener basis, excl. other income)', `₹${n0(A.ebitda[b])} cr (${A.ebitdaMargin[b].toFixed(1)}%)`, 'Screener.in'],
      ['Other income', `₹${n0(FY26.otherIncomeCompany)} cr: treasury ₹${n0(FY26.treasuryIncome)} cr, FX ₹${n0(FY26.fxGain)} cr`, 'AR FY26 note 34'],
      ['Net profit / EPS', `₹${n0(FY26.pat)} cr / ₹${n1(A.eps[b])}`, 'AR FY26'],
      ['Capacity / utilisation', '436,000 t / ~59%', 'Q4FY26 presentation'],
      ['Net treasury (Mar-2026)', '~₹4,650 cr, no borrowings', 'AR FY26 notes 15-18'],
    ], source: 'Company filings as cited' } },
    { callout: '**So what:** this is a single-product, export-led consumables business. Volume and price per kilo explain almost everything in the P&L; treasury income explains most of the rest.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From cement-mill castings in Ahmedabad to a global mining supplier; the last five years spent fighting trade barriers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${HSRC[s]?.what || s} (${HSRC[s]?.published || ''})`]), source: 'Company filings as cited' } },
    { p: `**Impact on the numbers.** The Aug-2024 buyback cut the share count from 9.43 cr to 9.33 cr (1.1%), so FY25-26 EPS grew slightly faster than profit. Exceptional items are small (Screener puts ₹26-31 cr a year after tax in FY19-21 and under ₹10 cr since), and the forward-P/E median is the same with or without them (${n1(X.OWN.med)}x vs ${n1(X.OWNC.med)}x). Minorities are negligible (−₹1.2 cr in FY26). The Vega MPS stake rose to 70% in Dec-2025 but stays equity-accounted, so its revenue is not in AIA's.` },
    { callout: '**Why it matters for valuation:** FY23 was a step change: realisation jumped from ₹135/kg to ₹166/kg and EPS from ₹66 to ₹112. Measured on that later EPS, the stock\'s forward P/E in FY22 was only 14-19x; since Apr-2023 the median is about 29x. Our base uses the whole post-Apr-2021 history as the rule requires; the post-Apr-2023 window is a flagged sensitivity.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A large, under-converted mining market; a mature cement market; and rising walls around both',
  blocks: [
    { p: rup(D.industry.market) },
    { p: rup(D.industry.cement) },
    { p: rup(D.industry.competition) },
    { p: rup(D.industry.barriers) },
    { p: rup(D.industry.cost) },
    { callout: '**Our read:** the opportunity is not in doubt; the pace is. Mines are conservative, a trial can take two years, and protectionism has taken away as much volume as new mines added over FY19-26. AIA\'s answer is to sell a package (media, liners and the discharge system) on mill throughput and metal recovery rather than on price per tonne.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach AIA?', title: 'Copper and gold demand: indirectly; falling ore grades: yes, that is the sales pitch; Indian cement and power: modestly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches AIA', 'Verdict'], wide: [1], rows: [
      ['Copper and gold prices / mine output', 'Mining tonnes fell from 203,677 t (FY24) to 159,813 t (FY26) despite strong metal prices; demand follows tonnes milled and conversions, not metal prices', '**Weak link**'],
      ['Falling ore grades and harder ore', 'NGDS pitch is throughput and recovery at mines whose output is falling; one successful large-mine trial and a second mill order (Q4FY26 call)', '**Emerging**'],
      ['High-chrome conversion in South America', 'Chilean order of ₹300 cr, 3,000-3,500 t a quarter; South America "can become a 300,000, 400,000-ton market for us" (Q1FY27 call)', '**Early**'],
      ['Indian cement and thermal power', 'Non-mining tonnes +10% in FY26 (98,189 t) and +7% in Q1FY27; AR FY26 cites infrastructure and data-centre power demand', '**Positive, small**'],
      ['Weaker rupee', 'FX gain ₹170 cr in FY26; realisation ₹178/kg in Q1FY27 partly on currency (Q1FY27 call)', '**Positive, not durable**'],
    ], source: 'Investor presentations and calls FY26-Q1FY27; AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
