// Prime Focus report, part 2: what the company does, its history, the industry.
const X = require('./PFOCUS.ctx');
const { C, n0, n1, FY26, BAL } = X;
const RM = C.revenueMix, G = RM.geoFY26, G5 = RM.geoFY25, K = C.kpis, ST = C.structure;
const DECK = 'Investor presentation (29-Sep-2026)';

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'Prime Focus is DNEG: a visual-effects contractor to Hollywood, with a small software arm and a growing habit of investing in the films it works on',
  blocks: [
    { p: `Prime Focus Ltd is a holding company. Almost all of its business sits in **DNEG**, a London-based group that makes visual effects (VFX: the computer-made images in films such as Dune, Interstellar and Inception) and animated films for Hollywood studios and streaming platforms. Prime Focus owns ${ST.dnegStakePct}% of DNEG after options; United Al Saqer Group of Abu Dhabi owns ${ST.uasgPct}% and DNEG's option holders ${ST.dnegEsopPct}%. The group employs ${n0(K.employees.FY26)}+ people in ${K.locations} locations, about ${K.indiaStaffPct}% of them in India, and earns about ${K.outsideIndiaRevPct}% of its revenue outside India. It reports one segment, so profit by business is not published.` },
    { exhibit: { type: 'table', title: 'The three businesses', head: ['Business', 'What it does', 'How it earns', 'Size'], wide: [1, 2], rows: [
      ['**DNEG (creative services)**', 'Visual effects, animation, 2D-to-3D conversion and colour grading for feature films and series. ReDefine is its lower-cost brand for Asian and regional work.', 'Fixed-price contracts per film or series, won project by project; revenue is booked as work is done and billed at milestones.', `₹${n0(RM.FY26.vfx)} cr of FY26 revenue (${Math.round(RM.FY26.vfx / RM.FY26.total * 100)}%)`],
      ['**Brahma AI (technology)**', 'Software to store, search and manage video libraries (the older CLEAR product), plus AI tools for digital humans and voice dubbing, built around Metaphysic, bought in February 2025.', 'Subscriptions and service fees from media companies.', `₹${n0(RM.FY26.tech)} cr (${Math.round(RM.FY26.tech / RM.FY26.total * 100)}%), down from ₹${n0(RM.FY25.tech)} cr`],
      ['**Prime Focus Studios (content)**', 'Puts money into films and takes a share of their income, usually alongside a contract to do the VFX or animation: The Garfield Movie, Ramayana (in production), The Angry Birds Movie 3.', 'A share of film income after release; "line production" fees for running a shoot.', `Other production services ₹${n0(RM.FY26.otherProduction)} cr; ₹${n0(BAL.FY26.filmAdvancesNonCurrent + BAL.FY26.filmAdvancesCurrent)} cr advanced to productions at Mar-2026`],
    ], source: `AR FY26 (revenue note, PDF p346; balance sheet); ${DECK}` } },
    { pair: [
      { type: 'stacked', title: 'VFX and animation are 87% of revenue', unit: 'Revenue by line (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'VFX and animation', values: [RM.FY25.vfx, RM.FY26.vfx].map(Math.round), fmt: 'num' }, { name: 'Technology', values: [RM.FY25.tech, RM.FY26.tech].map(Math.round), fmt: 'num' }, { name: 'Other production', values: [RM.FY25.otherProduction, RM.FY26.otherProduction].map(Math.round), fmt: 'num' }, { name: 'Government incentives', values: [RM.FY25.incentives, RM.FY26.incentives].map(Math.round), fmt: 'num' }], source: 'AR FY26 (PDF p346)' },
      { type: 'hbar', title: 'Customers are billed from Canada, the UK and Australia', unit: 'FY26 revenue by customer location (₹ crore)', x: ['Canada', 'UK', 'Australia', 'India', 'Other', 'US'], series: [{ name: 'FY26', values: [G.Canada, G.UK, G.Australia, G.India, G.Other, G.US].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 (PDF p351). Hollywood productions contract through local companies in places that give tax credits' },
    ] },
    { p: `**How a VFX contract works.** A studio splits the effects work on a film among several vendors and awards each a fixed price for a set of shots. The vendor's cost is almost entirely people: staff costs were ${C.q1fy27.employeeCost ? Math.round(C.q1fy27.employeeCost / C.q1fy27.revenue * 100) : 59}% of revenue in Q1FY27. If the director changes the shots, or the film is delayed, the vendor carries idle or extra staff. Governments in Canada, the UK and Australia pay tax credits on the work done there; DNEG books its own share as revenue (₹${n0(RM.FY26.incentives)} cr in FY26) and its customers choose where to place work partly on these credits. That explains the geography: revenue billed in the UK rose from ₹${n0(G5.UK)} cr to ₹${n0(G.UK)} cr in a year, and India fell from ₹${n0(G5.India)} cr to ₹${n0(G.India)} cr.` },
    { p: `**Concentration.** One production contract gave ${RM.topContractPctFY26}% of FY26 revenue. The company says it has worked with some studios for more than 25 years and names directors who return (Christopher Nolan, Denis Villeneuve). That is a real asset, but each film is still a separate award.` },
    { callout: '**In one line:** a people business with fixed-price contracts, a handful of very large customers and little say over when they start or stop filming. The India cost base is the advantage; the film investments and the AI arm are where management wants to take it.' },
  ],
};

const history = {
  id: 'history', nav: 'How it got here', kicker: 'History', title: 'From a Mumbai studio to one of Hollywood\'s main effects contractors, paid for with debt and with shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['Year', 'Event'], wide: [1], rows: [
      ['1997', 'Namit Malhotra founds Prime Focus in Mumbai.'], ['2006', 'Shares list on the BSE and NSE.'],
      ['2014', 'Prime Focus merges its effects business with London\'s Double Negative to form DNEG. In the same year it signs a business transfer agreement with Reliance MediaWorks; a dispute from that deal ends only in July 2026 with a ₹408 cr payment (see Governance).'],
      ['2021', 'Novator Capital invests about $127 million in DNEG.'], ['2023', 'Prime Focus Studios makes its first film investment, The Garfield Movie. Hollywood writers and actors strike.'],
      ['2024', 'United Al Saqer Group agrees to invest in DNEG at an enterprise value above $2 billion (DNEG\'s release of 2-Jul-2024 says $200 million; the company\'s 2026 presentation says about $100 million, to fund film investments and the setup of Brahma AI).'],
      ['2025', 'Brahma AI buys Metaphysic for ₹1,111 cr in its own shares (February). In September, DNEG\'s outside shareholders swap about a third of DNEG for 43.0 cr new Prime Focus shares at ₹120, and another 3.25 cr shares are sold for cash: the share count goes from 30 cr to 77.6 cr, and Prime Focus\'s stake in DNEG from 58.7% to 92.2%.'],
      ['2026', 'A tribunal admits Prime Focus to insolvency on 6-May and the order is set aside on 10-Jul after a settlement. Debt is refinanced for three years. On 23-Sep, Multiples agrees to lead a $150 million investment in Brahma AI at a $2 billion valuation, after which Prime Focus will no longer control Brahma.'],
    ], source: `${DECK}, slide 7; AR FY26; exchange filings; DNEG press release (2-Jul-2024)` } },
    { p: 'Two things stand out. First, growth has been bought: each step added debt or shares, and the number of shares has risen two and a half times in a year. Second, the structure is layered. Shareholders of Prime Focus own a share of DNEG in Luxembourg, which owns operating companies in the UK, Canada, Australia and India, and (after the September 2026 deal completes) a non-controlling 65.67% economic interest in Brahma AI in Jersey. Cash earned in DNEG has to pass through these layers, and outside holders stand beside Prime Focus at two of them.' },
  ],
};

const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'The industry: a $7-8 billion market that depends on a few studios\' budgets; the 2023 strikes showed how quickly work can stop',
  blocks: [
    { p: 'The company\'s presentation puts spending on feature films and series at about $50-52 billion in 2025, of which VFX and animation take about $7-8 billion; the large-budget films and series that DNEG serves account for about $3.5-4 billion of that. We have no independent series for these numbers. On them, DNEG\'s creative-services revenue of about ₹4,100 cr (somewhat under $500 million) would be about 6% of all VFX and animation spending and a larger share of the premium part.' },
    { bullets: [
      '**Demand comes from very few buyers.** The big Hollywood studios and a few streaming platforms decide how many effects-heavy films are made. The presentation itself notes that studios are "becoming more selective in commissioning".',
      '**The 2023 strikes.** Writers and actors stopped work for several months. Prime Focus\'s revenue fell 15% in FY24 and 9% in FY25, and EBITDA fell from ₹975 cr to ₹253 cr in FY24, because staff could not be cut as fast as the work stopped. The company lost ₹405 cr and ₹377 cr for shareholders in those two years.',
      '**Tax credits move the work.** Canada, the UK and Australia pay producers to do effects work locally. A vendor needs studios in each; this is why DNEG has 24 locations and why its billing shifts between countries.',
      '**AI cuts both ways.** Tools that generate images could lower the cost of each shot, which helps a vendor on a fixed price, or could let studios do more work in-house and pay less per shot. Brahma AI is the company\'s attempt to own the tools. We do not know which effect will be larger and nobody else does either.',
      '**Competitors are mostly private** or owned by studios, so there is no listed company of similar size to compare margins with. The presentation calls DNEG the leading independent provider of both VFX and animation at scale; we could not test that claim.',
    ] },
    { callout: '**What this means for valuation:** this is cyclical project revenue with high fixed costs, not a subscription. A multiple taken from one very good year (FY26) or one very bad year (FY24) will mislead; that is why our history leaves out the strike year and uses the median of the rest.' },
  ],
};

module.exports = { business, history, industry };
