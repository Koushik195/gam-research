// Suzlon report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./SUZLON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, n2, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1, mv, epsPre } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a market leader at a fair-to-cheap price, with execution and cash as the tests',
  blocks: [
    { callout: `**What you are buying:** India's largest wind-turbine maker and service provider, now debt-free with ₹${n0(Q1.netCash)} cr of net cash (about half under lien to banks), a ${(Q1.orderBookJulMw / 1000).toFixed(1)} GW order book, a 16 GW O&M annuity earning 35-40%, and an industry that management expects to grow from 6 GW to ~10 GW of installations a year by FY28. You also buy a cyclical, working-capital-hungry turbine business whose margin just fell to 15.6%, a family that owns under 12%, and reported profits inflated by tax credits.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26's ₹${n2(epsPre[2026])} before one-offs. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n2(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['H2FY27 deliveries of ~1,900 MW+ and margin back to 17-18%', 'Medium', 'Q2-Q3FY27 deliveries and EBITDA margin vs 15.5% in Q1'],
      ['Commissioning catches up (1,257 MW erected at Jun-2026) and receivable days fall from 137', 'Medium', 'Commissioned MW; CFO/EBITDA above 60%'],
      ['Order inflow of 3-4 GW a year incl. DevCo EPC, repowering and S175', 'Medium', 'Quarterly order announcements; order book above 6 GW'],
      ['Policy: ALMM for C&I wind (Dec-2026), FDRE/RTC tenders', 'Medium-high', 'Tender pipeline; Chinese imports'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margin stays near Q1FY27 (15-16%) on EPC mix and Suzlon 2.0 costs', 'Medium', `Each point of margin ≈ ${n1(F.sales[1] / 100 * 0.748 / F.shares / F.eps[1] * 100)}% of FY28E EPS; bear case {{scen.bear.tp|inr}}`],
      ['Receivables keep rising (PSU contracts), squeezing cash and raising guarantee costs', 'Medium', 'Net cash stalls; finance cost rises; the market pays less for low-quality growth'],
      ['Commissioning bottlenecks (land, grid, customer readiness) slow deliveries', 'Medium', 'Deliveries below 3 GW in FY27; revenue shifts right'],
      ['Price competition from Chinese 5 MW+ platforms and other OEMs; DSM tightening for wind', 'Low-medium', 'Lower WTG margin; slower ordering by C&I buyers'],
      ['Suzlon 2.0 diversification (solar, BESS, exports) destroys capital', 'Low-medium', 'Higher fixed costs and working capital without returns'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** BUY at ₹${n2(price)}. The turnaround from near-insolvency is complete on the balance sheet, demand for wind is rising and Suzlon has the largest share of it. The stock has fallen from ₹83 (Sep-2024) to ₹${n2(price)} and trades at ${n1(price / F.eps[1])}x our FY28E EPS against a ${n1(OWN.med)}x median since earnings broke out. The rule gives ${peMult}x and {{dcf.tp|inr}}; the street's median target is ₹${n0(medTp)}. Our conviction is moderated by three things: the DCF supports only about today's price (₹${Math.round(mv('dcf').value)}), the renewable-equipment peers have de-rated far more than capital goods (₹${n0(altTp.reSub)} on that sub-set), and the next two quarters must show margins and cash recovering. We would stay positive below ₹${n0(buyBelow)} and turn neutral above it; we would turn negative above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['WTG', 'Wind turbine generator: nacelle (the generator housing), hub, three blades and a tower.'],
      ['MW / GW', 'Megawatt / gigawatt (1,000 MW) of turbine capacity; Suzlon reports orders and deliveries in MW.'],
      ['Delivery / erection / commissioning', 'Turbine parts shipped to site (revenue is booked) / turbine assembled on its tower / turbine connected and producing power (COD).'],
      ['EPC', 'Engineering, procurement and construction: Suzlon builds the whole project (land, foundations, electrical works), not just supplies turbines.'],
      ['DevCo', 'Suzlon\'s development arm: it acquires land and grid connectivity for wind sites and sells them to customers with turbines and EPC.'],
      ['O&M / OMS', 'Operation and maintenance services for turbines over their 20-25-year life.'],
      ['C&I', 'Commercial and industrial customers buying wind power for their own use (captive or open access).'],
      ['FDRE / RTC', 'Firm and dispatchable renewable energy / round-the-clock power tenders, which need wind, solar and storage together.'],
      ['ALMM', 'Approved List of Models and Manufacturers: a government list that restricts eligible turbines to approved, largely local makers.'],
      ['DSM', 'Deviation settlement mechanism: penalties when a wind farm\'s output differs from its forecast.'],
      ['Repowering', 'Replacing old, small turbines at good sites with fewer, larger ones.'],
      ['DTA', 'Deferred-tax asset: future tax savings from past losses, recognised on the balance sheet when future profits are reasonably certain; recognition is a non-cash credit to profit.'],
      ['EPS before one-offs', 'EPS excluding deferred-tax recognition credits and exceptional items.'],
      ['OCD / FCCB / QIP', 'Optionally convertible debentures / foreign currency convertible bonds / qualified institutions placement (a share sale to institutions).'],
      ['Non-fund-based limits', 'Bank guarantees and letters of credit: the banks\' promise to pay, for a fee, rather than a loan.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY15': 'Loss ₹9,133 cr; borrowings ₹17,811 cr and interest ₹2,065 cr in the year.',
  'sales@FY18': '−36% (₹12,714 cr to ₹8,116 cr); revenue then fell to ₹2,973 cr by FY20.',
  'pat@FY20': 'Loss ₹2,692 cr; net worth −₹10,983 cr: the low point before the 2020 restructuring.',
  'otherIncome@FY21': 'Includes an ₹803 cr exceptional gain from the debt restructuring.',
  'pat@FY21': '₹104 cr profit only because of the ₹803 cr restructuring gain (−₹695 cr before it).',
  'otherIncome@FY23': 'Includes a ₹2,719 cr exceptional gain on the REC/IREDA refinancing.',
  'pat@FY23': '₹2,887 cr, of which ₹2,715 cr after-tax exceptional gain; ₹172 cr before it.',
  'pat@FY24': '₹660 cr: the first clean profit; debt repaid from the Aug-2023 QIP.',
  'pat@FY25': 'Includes ₹639 cr of net deferred-tax credits (₹1,433 cr before them).',
  'sales@FY25': '+67% on 1,550 MW delivered (710 MW in FY24).',
  'sales@FY26': '+54% on a record 2,456 MW delivered.',
  'pat@FY26': 'Includes ₹749 cr net DTA credit (₹999 cr recognised in Q2/Q4) and a ₹70 cr arbitration gain.',
  'eps@FY26': 'Pro forma on 1,371.55 cr shares outstanding; reported basic EPS ₹2.33 (weighted shares).',
  'cfo@FY26': '₹1,202 cr, 40% of EBITDA: receivables +₹2,620 cr on PSU contracts.',
  'pat@FY27E': 'Lower than FY26 reported: a 23% book (deferred) tax charge replaces FY26\'s tax credit.',
  'pat@Q4FY25': 'Includes a ~₹630 cr deferred-tax credit.',
  'pat@Q2FY26': 'Includes a ₹718 cr deferred-tax credit.',
  'pat@Q4FY26': 'Includes a ₹281 cr deferred-tax credit and a ₹70 cr exceptional gain.',
  'opm@Q1FY27': '15.5%: richer EPC mix, Suzlon 2.0 costs, 10-20% of deliveries deferred.',
};

module.exports = { risks, glossary, statementNotes };
