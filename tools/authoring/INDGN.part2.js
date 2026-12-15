// INDGN report, part 2: the business (segments, clients, pricing, delivery, platforms) and history (milestones, IPO, deals).
// As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { C, SG, Y26, Q1, n0, n1 } = X;
const SA = SG.annual, SQ = SG.quarterly, PR = C.profile, seg = (k, i) => SA.result[k][i] / SA.revenue[k][i] * 100;

const business = {
  id: 'business', nav: 'The business', kicker: 'What it does', title: 'An outsourced commercial and medical back office for the world\'s large drug makers, sold more and more on output, not headcount',
  blocks: [
    { p: `Indegene helps drug makers launch and sell medicines and meet medical and regulatory duties around them. **Enterprise Commercial Solutions** (ECS, ${Q1.mix.ECS}% of Q1FY27 revenue) creates and reviews promotional content at scale, runs omnichannel campaigns to doctors (email, web, rep-triggered messages), supports field forces and analyses what works. **Enterprise Medical Solutions** (EMS, ${Q1.mix.EMS}%) does medical writing (study reports, regulatory submissions), pharmacovigilance (adverse-event case processing), medical information and labelling. **Others** (${Q1.mix.Others}%) is mainly omnichannel activation for smaller clients and consulting. The work is done mostly in Bengaluru by ${n0(PR.employees.jun26)} people (${n0(PR.employees.deliveryJun26)} in delivery; more than 29% from a healthcare background, per the Q1FY27 call), with front-end teams in the US and Europe. North America was 75.1% of Q1FY27 revenue and Europe 22.2%.` },
    { p: `**How it gets paid.** About 60% of revenue is on output or outcome contracts (price per asset, per case, per campaign, or a share of the client's sales uplift) rather than per person (Q1FY27 call). Clients sign 1-3-year master agreements with work orders under them; budgets renew on a calendar-year cycle. The largest new deal, an omnichannel engagement worth more than US$10 m a year with a top-10 drug maker, is purely outcome-based: costs started in Q4FY26, revenue is recognised only from Q3FY27 once the client accepts the measured outcomes.` },
    { exhibit: { type: 'table', title: 'Segments (₹ crore)', head: ['Segment', 'What it does', 'Revenue FY25', 'Revenue FY26', 'Growth', 'Segment result FY26', 'Result margin FY25 → FY26'], wide: [1], rows: [
      ['Enterprise Commercial Solutions (ECS)', 'Content at scale, omnichannel marketing, launch support, analytics; BioPharm and Cake sit here (AR goodwill allocation; Warn & Co in Others)', n0(SA.revenue.ECS[0]), n0(SA.revenue.ECS[1]), `+${n1((SA.revenue.ECS[1] / SA.revenue.ECS[0] - 1) * 100)}%`, n0(SA.result.ECS[1]), `${n1(seg('ECS', 0))}% → ${n1(seg('ECS', 1))}%`],
      ['Enterprise Medical Solutions (EMS)', 'Medical writing, pharmacovigilance, regulatory, medical information', n0(SA.revenue.EMS[0]), n0(SA.revenue.EMS[1]), `+${n1((SA.revenue.EMS[1] / SA.revenue.EMS[0] - 1) * 100)}%`, n0(SA.result.EMS[1]), `${n1(seg('EMS', 0))}% → ${n1(seg('EMS', 1))}%`],
      ['Others', 'Omnichannel activation for emerging biotechs, consulting', n0(SA.revenue.Others[0]), n0(SA.revenue.Others[1]), `+${n1((SA.revenue.Others[1] / SA.revenue.Others[0] - 1) * 100)}%`, n0(SA.result.Others[1]), `${n1(seg('Others', 0))}% → ${n1(seg('Others', 1))}%`],
    ], source: 'AR FY26 segment note. Segment result is before unallocable costs (−₹41 cr in FY26), other income, interest and tax.' } },
    { pair: [
      { type: 'column', title: `Clients above US$1 m a year: ${SQ.clientsAbove1m[0]} → ${SQ.clientsAbove1m.at(-1)} in a year`, unit: 'Number of clients', x: SQ.q, series: [{ name: 'US$1 m+ clients', values: SQ.clientsAbove1m, fmt: 'num' }], labels: 'all', source: 'Indegene fact sheets. Jun-26: 3 above US$25 m, 9 at US$10-25 m, 42 at US$1-10 m.' },
      { type: 'column', title: `Employees: ${n0(SQ.employees[0])} → ${n0(SQ.employees.at(-1))}`, unit: 'People', x: SQ.q, series: [{ name: 'Employees', values: SQ.employees, fmt: 'num' }], labels: 'all', source: 'Indegene fact sheets; attrition 15.7% (Jun-26, annualised)' },
    ] },
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Domain and regulatory know-how', '27 years in life sciences; regulated, judgment-heavy work (medical-legal-regulatory review, safety reporting) that clients cannot hand to a generalist', 'Strong'],
      ['Embedded relationships', `Works for all top-20 drug makers; net revenue retention ${Y26.nrrPct}% (FY26); management says it has never lost a major enterprise renewal`, 'Strong'],
      ['Scale vs agencies', 'One integrated offshore delivery model vs brand-by-brand local agencies; content is produced and reviewed at volume', 'Medium-strong'],
      ['Technology', 'Own GenAI platforms (Cortex, Tectonic, Agentic AOR) embedded in delivery; revenue per employee US$77k', 'Medium: the large IT firms and agencies have the same models'],
      ['Switching costs', 'Content libraries, compliance workflows and data inside the client; 1-3-year contracts', 'Medium'],
    ], source: 'AR FY26; Q1FY27 call; GAM' } },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a Bengaluru medical-information start-up (1998) to a ₹3,500 cr listed company, mostly through organic growth plus ~16 bolt-on deals',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: [
      ['1998', 'Founded in Bengaluru; medical education services for Indian drug makers (Manish Gupta, now Chairman and CEO, on the board since Feb-2000)'],
      ['2000s', 'US subsidiaries; Nadathur Investments invests; acquisitions of Medsn (pharma sales training) and MedCases (medical e-learning) in the US'],
      ['2010-2017', 'Operations in China and Europe; analytics, regulatory and safety services launched; acquisitions of TTM, Skura, SmartCare, Encima, Wincere and Aptilon'],
      ['2019-2022', 'DT Associates (digital and CX consulting, UK), Medical Marketing Economics (pricing and market access) and Cult Health (US healthcare agency) (Axis)'],
      ['May-2024', `IPO at ₹${C.ipo.issuePrice}: ₹${n0(C.ipo.sizeCr)} cr (fresh ₹${n1(C.ipo.freshCr)} cr, offer for sale ₹${n0(C.ipo.ofsCr)} cr), subscribed ~${C.ipo.subscriptionX}x; listed on 13-May-2024 at ₹${C.ipo.listingNse} on NSE`],
      ['Dec-2024 / Jun-2025', 'Carlyle\'s CA Dawn sells its stake through block deals (4.3-4.7%, then the remaining 10.2%)'],
      ['Mar-2025 to Jan-2026', 'MJL (UK medical communications), BioPharm Communications (US, up to US$104 m), Warn & Co (UK consulting), Cake (DACH agency): ₹725 cr of acquisition cash in FY26'],
      ['Aug-2026', 'Brighton Park sells its 8.73% at ~₹525 (press, 7-Aug-2026)'],
    ], source: 'AR FY26 ("Our Journey"); Axis initiation (23-Sep-2026, Exhibit 12); exchange notices and press' } },
    { callout: `**Why it matters:** Indegene has always grown by buying capabilities and then selling them across its client base. The FY26 deals were bigger and closer together than before (BioPharm alone ~₹${n0(Y26.revenueCr - Y26.exBioPharmCr)} cr of FY26 revenue in six months). BioPharm and Cake sit in ECS (AR FY26), whose segment margin (${n1(seg('ECS', 1))}%) is below EMS's (${n1(seg('EMS', 1))}%), and the group margin fell while they were absorbed. The record says the company integrates well; FY27 is where that shows up in margins or does not.` },
  ],
};

module.exports = { business, history };
