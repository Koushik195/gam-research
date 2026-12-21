// HUDCO report, part 2: the business (what it lends, to whom, how it earns) and history.
const X = require('./HUDCO.ctx');
const { C, SG, F, fin, fi, n0, n1, Q1, F26 } = X;
const LB = SG.loanBook, li = l => LB.labels.indexOf(l);
const avg26 = (160724 + 124828) / 2, per100 = v => n2x(v / avg26 * 100);
function n2x(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const business = {
  id: 'business', nav: 'The business', kicker: 'The business', title: 'What HUDCO does: borrows like the government, lends to the states, and keeps ~2% in between',
  blocks: [
    { p: `Housing & Urban Development Corporation (HUDCO) was set up by the central government in April 1970 to finance housing. Today it is mainly a lender for urban infrastructure: state governments and their agencies (water boards, development authorities, road and metro corporations, power distribution companies, industrial-park developers, state housing boards) borrow from HUDCO to build projects, usually backed by a state guarantee or a budget allocation. In Jun-2026 the loan book was ₹${n0(Q1.loanBook)} cr: ${(Q1.uiBook / Q1.loanBook * 100).toFixed(1)}% urban infrastructure, ${(Q1.housingBook / Q1.loanBook * 100).toFixed(1)}% housing, and ${(Q1.govBook / Q1.loanBook * 100).toFixed(2)}% to government entities. ₹20,000 cr of it is a special case: money HUDCO raised in FY19 through bonds serviced by the Centre and lent to BMTPC for the PMAY-Urban housing scheme. It earns almost nothing (we estimate a ~0.3% spread) and both sides go away in FY29.` },
    { exhibit: { type: 'tiles', title: 'HUDCO in six numbers', tiles: [
      { k: 'Loan book, Jun-2026', v: `₹${n0(Q1.loanBook)} cr`, d: '+29% YoY; ₹1,53,123 cr excl. the GoI-serviced loan' },
      { k: 'To government entities', v: `${(Q1.govBook / Q1.loanBook * 100).toFixed(1)}%`, d: `Private book ₹${n0(Q1.privateBook)} cr, mostly old NPAs` },
      { k: 'Sanctions, FY26', v: '₹1,64,758 cr', d: 'Q1FY27 ₹65,485 cr (+91%)' },
      { k: 'Employees', v: '622', d: '₹278 cr of loans per employee' },
      { k: 'Credit rating', v: 'AAA', d: 'Domestic (ICRA, CARE, India Ratings); BBB− / Baa3 abroad' },
      { k: 'Owner', v: '75% GoI', d: 'Ministry of Housing & Urban Affairs; Navratna CPSE since Apr-2024' },
    ], source: 'Q1FY27 presentation; AR FY2025-26; rating agencies' } },
    { h: 'How it earns: ₹100 of loans, FY26' },
    { exhibit: { type: 'table', title: 'The economics of ₹100 of average loans, FY26 (₹)', head: ['Line', '₹ per ₹100 of loans', 'Comment'], wide: [2], rows: [
      ['Interest earned', per100(13096), 'Average yield incl. interest received on NPA settlements; state loans at HUDCO\'s floating benchmark'],
      ['− Interest paid', per100(8931), 'Bank loans 44%, bonds 43%, foreign loans 9%, refinance 4% (Mar-26)'],
      ['= Net interest income', per100(13096 - 8931), 'Company NIM 2.91% on interest-earning assets'],
      ['− Operating costs', per100(430), '622 people; salaries ₹268 cr; CSR; no branch network'],
      ['+ Provisions written back', per100(192), 'Recoveries on old private NPAs; this is ending'],
      ['+ Other income, FY26 FX loss and fees', per100(54 + 177 - 937), 'Incl. the ₹937 cr loss on currency hedges (one-off) and a ₹114 cr tax-refund interest (one-off)'],
      ['= Profit before tax', per100(3221), ''],
      ['− Tax (net of the DTL write-back)', per100(-813), 'Effective rate ~20.6% from FY27'],
      ['= Profit after tax (reported)', per100(4034), `Before the two one-offs: ₹${per100(X.fy26Core)}`],
    ], source: 'Company (Q1FY27 deck, AR FY26 notes 26-32), Screener.in; GAM Research. Average loan book ₹1,42,776 cr.' } },
    { pair: [
      { type: 'stacked', title: 'Government entities: 95.5% of loans in FY19, 99.0% now', unit: 'Loan book by borrower (₹ \'000 crore)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Government', values: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'].map(l => +(LB.government[li(l)] / 1000).toFixed(1)), fmt: 'num' }, { name: 'Private', values: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'].map(l => +(LB.private[li(l)] / 1000).toFixed(1)), fmt: 'num' }], minLabel: 12, source: 'Company presentations' },
      { type: 'hbar', title: 'Largest sanctions on record (FY26 annual report)', unit: '₹ crore sanctioned', x: SG.majorProjects.slice(0, 8).map(p => p[0]), series: [{ name: 'Sanctioned', values: SG.majorProjects.slice(0, 8).map(p => p[1]), fmt: 'num' }], labels: 'all', source: 'AR FY2025-26, directors\' report' },
    ] },
    { callout: `**So what:** HUDCO is a wholesale lender with almost no operating cost (0.26-0.30% of loans) and, on its government book, almost no credit loss. It does not need a high spread to earn a decent return, but it does need a lot of leverage: ~2.2% ROA × ~7.5x = ~16% ROE. Its edge is access: decades of relationships with state housing and urban departments, a central-government owner, and an AAA rating. Its weakness is that the borrowers know they can get the same money from banks, NABARD or NaBFID, so pricing is competitive.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: a housing financier that became a state-infrastructure lender in 2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1970', 'Set up by the central government (25-Apr-1970) to finance housing and urban development', 'Fifty years of relationships with state housing boards and urban bodies'],
      ['2000s-2010s', 'Lent to private infrastructure and real-estate projects alongside banks', 'The source of today\'s NPAs: consortium loans in NCLT, all fully provided'],
      ['May-2017', 'IPO: the government sold 10.19%; 200.19 crore shares of ₹10', 'No new shares issued since'],
      ['FY19', '₹20,000 cr of GoI fully serviced bonds raised and lent to BMTPC for PMAY-Urban', 'Inflates the book and leverage; repaid Nov-2028 to Mar-2029'],
      ['FY20-FY23', 'Book flat at ₹73,000-81,000 cr; NPA clean-up; profit flat at ~₹1,700 cr', 'The stock traded at ~0.5x book'],
      ['Jul-2021, Oct-2023', 'OFS of 8% (₹45 floor) and ~7% (₹79 floor); government to 75%', 'Public float now at the 25% minimum; government could sell down to 51%'],
      ['Oct-2023', 'Sanjay Kulshrestha (ex-REC) becomes CMD; growth push begins', 'Sanctions 3.4x in FY24; ex-REC Director (Finance) from Aug-2024'],
      ['Apr / Aug-2024', 'Navratna status (18-Apr); RBI re-registers HUDCO from a housing finance company to an NBFC-IFC (23-Aug)', 'Freed from the housing-share rule: can lend to any infrastructure, incl. power, roads, irrigation'],
      ['FY26', 'Book +29% to ₹1.61 lakh cr; first perpetual bonds (₹1,442 cr, 7.87%), 54EC bonds, KfW loan; ₹955 cr FX loss on FCNR hedges; DTL write-back', 'Funding broadened; reported profit distorted both ways'],
      ['Jun-Sep 2026', 'MoUs of ₹1 lakh cr each with Gujarat and Bihar; MoRD\'s 20.73% moved to MoHUA (23-Sep)', 'Pipeline; single administrative ministry'],
    ], source: 'AR FY2025-26 (note 1, directors\' report); company presentations; exchange filings; Screener.in shareholding' } },
    { callout: '**The turning point was regulatory, not cyclical.** As a housing finance company HUDCO had to keep most of its book in housing. Re-registration as an infrastructure finance company in Aug-2024, plus a CMD and finance director recruited from REC (which grew the same way in power), let it lend to the big-ticket state projects that the 2024-26 capital-spending cycle produced. That is why sanctions went from ₹24,572 cr (FY23) to ₹1,64,758 cr (FY26), and why the housing book itself has shrunk.' },
  ],
};

module.exports = { business, history, ...require('./HUDCO.part2b') };
