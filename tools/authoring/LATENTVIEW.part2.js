// LATENTVIEW report, part 2: the business (what it sells, clients, contracts, people, moat) and history (milestones, IPO,
// Decision Point). As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { C, SG, Y26, Q1, DP, n0, n1 } = X;
const PR = C.profile, SQ = SG.quarterly, MXQ = SG.mixQ1Fy27, CB = MXQ.clientBands, CO = PR.concentration;
const hc = SQ.headcount.map((v, i) => [SQ.q[i], v, SQ.utilisationPct[i]]).filter(r => r[1] != null);

const business = {
  id: 'business', nav: 'The business', kicker: 'What it does', title: 'An outsourced analytics team for a handful of very large US companies',
  blocks: [
    { p: `Latent View does the data work that large companies need before they can decide anything from their data. It builds and runs the pipelines that collect and clean data (data engineering), produces the dashboards and analyses that business teams use (business analytics), builds forecasting and optimisation models (advanced analytics), and now builds AI assistants and agents on top of that data. Typical questions are a marketing team's (which campaigns worked, which customers will leave), a finance or risk team's, or a supply-chain team's. Most of the work is done from Chennai and Bengaluru by about ${n0(PR.employees.jun26)} people (${PR.employees.note.split('Jun-26: ')[1].split(' (')[0]}), with client-facing staff in the US. North America is ${PR.geographyQ1Fy27.northAmerica}% of revenue.` },
    { p: `**Who pays.** Technology companies are ${PR.verticalQ1Fy27.technology}% of revenue, financial services ${PR.verticalQ1Fy27.financialServices}%, retail and consumer goods ${PR.verticalQ1Fy27.retailCpg}% and industrials and others ${PR.verticalQ1Fy27.industrialsOthers}% (Q1FY27). The client list is short and deep: ${PR.clients.split(';')[0]}, and ${CB['Over Rs50 cr'][0]} clients that each pay more than ₹50 cr a year bring ${CB['Over Rs50 cr'][1]}% of revenue. The top five were ${CO.top5PctFy26}% of FY26 revenue (${CO.top5PctFy25}% in FY25) and ${CO.above10PctClients} clients were each above 10% (AR FY26). ${PR.tenure.split(' (')[0]}.` },
    { p: `**How it gets paid.** ${PR.contracts.split(' (CFO')[0]} (CFO, Q1FY27 call). Managed services means a standing team renewed each year and billed largely by people and seniority; that is steady, but it also means that when AI lets the same team do more, the client keeps most of the saving. Decision Point, bought in 2024 for its consumer-goods clients, works the other way: fixed-fee projects with no automatic renewal, which is why its revenue dropped by about a third in Q1FY27 when Q4's projects were not followed by new ones. ${PR.databricks}` },
    { exhibit: { type: 'table', title: 'Clients by size (12 months to Jun-2026)', head: ['Yearly revenue from the client', 'Number of clients', '% of revenue'], rows: Object.entries(CB).map(([k, v]) => [k.replace('Rs', '₹'), n0(v[0]), `${v[1]}%`]).concat([{ hl: true, cells: ['**Total**', `**${n0(Object.values(CB).reduce((s, v) => s + v[0], 0))}**`, '**100%**'] }]), source: 'Latent View Q1FY27 presentation, p.19 (our reading of the chart labels; FY26: 5 / 13 / 10 / 66 clients and 59% / 24% / 7% / 10%).' } },
    { pair: [
      { type: 'column', title: `Headcount: ${n0(hc[0][1])} to ${n0(hc.at(-1)[1])}; it fell in Q1FY27`, unit: 'Full-time employees', x: hc.map(r => r[0]), series: [{ name: 'Employees', values: hc.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Prabhudas Lilladher KPI table (3-Aug-2026), from company data' },
      { type: 'line', title: `Utilisation: ${hc[0][2]}% to ${Q1.kpis.utilisationQ4Pct}% in Q4FY26, ${Q1.kpis.utilisationPct}% in Q1FY27`, unit: 'Utilisation (%)', x: hc.map(r => r[0]), series: [{ name: 'Utilisation', values: hc.map(r => r[2]), fmt: 'pct0' }], labels: 'all', min: 70, max: 95, source: 'Prabhudas Lilladher KPI table (3-Aug-2026), from company data. Voluntary attrition 23% (Jun-26).' },
    ] },
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Embedded relationships', `${PR.tenure.split(',')[0]}; teams sit inside clients' marketing, finance and product groups`, 'Medium-strong'],
      ['Analytics depth', 'Twenty years of pure analytics work; recognised by ISG, Forrester and AIM in 2025-26 (company presentation); 35% of revenue already AI solutions', 'Medium'],
      ['Switching costs', 'Real for running pipelines and dashboards, but 2026 showed their limit: one new executive at the largest technology client took US$7-9 m of work in-house within months', 'Weak-medium'],
      ['Scale', `US$${Y26.usdRevenueM} m of revenue and ~${n0(PR.employees.jun26)} people against IT companies many times larger that sell the same services`, 'Weak'],
      ['Partnerships', 'Databricks (work on its platform ~US$7.8 m a quarter), plus partner status with Anthropic and OpenAI (Q1FY27 call); every large competitor has the same partners', 'Weak-medium'],
      ['Pricing power', 'A US$0.4 m one-time volume discount to a fast-growing financial-services client in Q1FY27; AI gains passed to clients under managed services', 'Weak'],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM' } },
    { callout: '**Honest verdict: a narrow moat.** Latent View is good at what it does and its clients stay for years, which is worth something. But it has no product, no scale advantage and little pricing power, and its fortunes turn on decisions taken inside three or four client companies. That is a business to own at a sensible price, not at the 40-70x trailing earnings it commanded from 2022 to 2025.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'Twenty years: a Chennai start-up, a 326-times-subscribed IPO, one acquisition and now a new chief executive',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: [
      ['2006', 'Founded in Chennai by A.V. Venkatraman (Venkat Viswanathan) and Pramadwathi Jandhyala'],
      ['2007-2014', 'First projects and a partnership with Microsoft; Technology Fast 500 Asia Pacific 2009 and Fast 50 India 2012 (company presentation)'],
      ['2015-2020', 'Industry verticals built; Rajan Sethuraman becomes CEO in 2019'],
      ['Aug-2021', C.ipo.bonus],
      ['Nov-2021', `IPO at ₹${C.ipo.issuePrice}: ₹${n0(C.ipo.sizeCr)} cr (fresh issue of 2.41 cr shares, offer for sale of 0.64 cr), subscribed ${n0(C.ipo.subscriptionX)} times; listed on 23-Nov-2021 at ₹${C.ipo.listingOpen}, ${C.ipo.listingPremiumPct}% above the issue price`],
      ['FY23-FY24', `Revenue US$${SG.annual.usdRevenueM[0]} m and US$${SG.annual.usdRevenueM[1]} m; margin falls to 21% as wages rise`],
      ...DP.timeline.map(([d, w]) => [X.sd(d), `Decision Point: ${w}`]),
      ['FY26', `Revenue crosses ₹1,000 cr (US$${Y26.usdRevenueM} m); financial services +${Y26.verticalCr.financialServicesGrowthPct}%`],
      ['Jan-2026', 'The largest technology client begins taking work in-house after a change of leadership there'],
      ['1-Apr-26', C.healtheon.what + ` (US$${C.healtheon.usdM} m)`],
      ['15-Jul-26', 'Sonal Ramrakhiani (ex-Wipro) becomes CEO; Rajan Sethuraman stays as adviser for up to six months'],
    ], source: 'AR FY26; Q1FY27 presentation ("Our journey"); press (IPO, CEO appointment); Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What Decision Point did to the numbers (₹ crore)', head: ['Item', 'Amount', 'Effect'], wide: [2], rows: [
      ['Cash paid for 70% (1-Jul-2024)', n1(DP.paid70Cr), 'Treasury that earned ~₹17 cr a year at 5% now earns nothing'],
      ['Goodwill', n1(DP.goodwillCr), 'Not amortised; tested yearly (a key audit matter)'],
      ['Acquired intangibles (customer relationships ₹' + n1(DP.customerRelationshipsCr) + ' cr over ' + DP.customerRelationshipLifeYears + ' years, others)', n1(DP.intangiblesAcquiredCr), `D&A rose from ₹${n0(X.A.dep[X.ai('FY24')])} cr (FY24) to ₹${n0(X.A.dep[X.ai('FY26')])} cr (FY26)`],
      ['Liability for the last 20% (Mar-26)', n1(DP.redemptionLiabilityMar26Cr), `Interest of ₹4.0 cr unwound through finance cost in FY26; sellers claim ₹${n1(DP.dispute.claimCr)} cr`],
      ['Minority share of profit, FY26', n1(DP.nciProfitFy26Cr), 'Company "PAT" ₹202.1 cr; owners\' profit, the basis of EPS, ₹198.1 cr'],
      ['Transaction-related costs, FY25-Q1FY27', n1(5.5 + Y26.transactionCostCr + Q1.transactionCostCr), 'Added back in the company\'s "adjusted EBITDA"; ended in Q1FY27'],
    ], source: 'AR FY26 notes 6, 11.4, 19, 30a-30b; Q4FY26 and Q1FY27 presentations; GAM arithmetic on the lost interest' } },
    { callout: `**Why it matters:** until 2024 Latent View grew on its own and simply banked the cash. Decision Point was the first real use of the IPO money. It gave the company consumer-goods clients and Latin American delivery, and FY25-26 growth owes a good deal to it; it also brought lumpy project revenue, amortisation, a minority interest and a dispute over the final payment. Management wants another deal. The record so far is one acquisition, still being digested.` },
  ],
};

module.exports = { business, history };
