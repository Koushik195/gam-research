// Tata Power report, part 2: what it does (four clusters, how each earns), history and corporate actions, the industry
// and the Power peers at the 30-Sep-2026 close.
const X = require('./TATAPOWER.ctx');
const { C, D, A25, A26, n0, n1, PEERS, P, SET, shortName, OWNMV, price } = X;
const B = C.business, K = X.SG.kpi;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Four businesses under one roof: regulated wires and plants, a fast-growing renewables arm, a solar factory, and Mundra',
  blocks: [
    { p: `${B.what} ${B.regulated}` },
    { exhibit: { type: 'table', title: 'The four clusters, FY26 (company basis: EBITDA incl. other income; PAT before minorities)', head: ['Cluster', 'What is in it', 'How it earns', 'Revenue', 'EBITDA', 'PAT'], wide: [1, 2], rows: [
      ['Thermal generation, coal & hydro', 'Mundra 4,000 MW (imported coal), Maithon 1,050 MW (74%), Mumbai thermal and hydro, Jojobera; PPGCL (20%) and IEL (74%) below EBITDA; coal-mine holding companies and ships', 'Regulated return on equity (Mumbai, Maithon, Jojobera); Mundra on the SPPA (fuel cost and normative fixed cost, no return on equity)', n0(A26.thRev), n0(A26.thEbitda), n0(A26.thPat)],
      ['Renewables (TPREL, 88.57%)', `${n0(K.reCapacityMwJun26)} MW of solar and wind (Jun-2026); TP Solar's 4.3 GW cell and module plant; rooftop solar (India's largest installer); EV charging`, '25-year PPAs at ₹2.5-4.5 a unit; module and cell sales; rooftop installation margins', n0(A26.reRev), n0(A26.reEbitda), n0(A26.rePat)],
      ['Transmission & distribution', 'Mumbai transmission and distribution; TPDDL (north Delhi, 51%); four Odisha discoms (51%); bid-won lines (TBCB); trading', 'Regulated return on equity (15.5% post-tax norm) plus incentives for beating loss targets; TBCB lines on fixed 35-year tariffs', n0(A26.tdRev), n0(A26.tdEbitda), n0(A26.tdPat)],
      ['Others', 'Tata Projects (EPC, associate), Nelco, dividend income; less inter-cluster eliminations', '—', n0(A26.othRev + A26.icRev), n0(A26.othNetEbitda), n0(A26.pat - A26.thPat - A26.rePat - A26.tdPat)],
      { hl: true, cells: ['**Consolidated**', '', '', `**${n0(A26.revenue)}**`, `**${n0(A26.ebitda)}**`, `**${n0(A26.pat)}**`] },
    ], source: 'Q4FY26 presentation (cluster-wise performance). PAT of Others is after inter-cluster eliminations.' } },
    { pair: [
      { type: 'hbar', title: 'FY26 EBITDA by cluster: T&D is the largest', unit: '₹ crore (company basis)', x: ['T&D', 'Renewables', 'Thermal, coal & hydro', 'Others net of eliminations'], series: [{ name: 'EBITDA', values: [A26.tdEbitda, A26.reEbitda, A26.thEbitda, A26.othNetEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
      { type: 'column', title: 'Regulated equity: ₹13,697 cr (Jun-25) to ₹15,178 cr (Jun-26)', unit: '₹ crore (100% basis)', x: ['Mumbai gen.', 'Jojobera', 'Maithon', 'IEL', 'Mumbai trans.', 'Powerlinks', 'Mumbai dist.', 'TPDDL', 'Odisha (4)'], series: [{ name: 'Regulated equity, Jun-2026', values: [1740, 674, 1663, 792, 2646, 468, 1292, 2224, 3679], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, p. 51' },
    ] },
    { callout: '**So what:** on our FY27E, about half of EBITDA comes from regulated assets whose returns are set by regulators, over a third from renewables and the solar factory, and about a tenth from Mundra. The regulated half is dull and dependable; the growth, and most of the risk, is in renewables, the factory and Mundra.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Tata Hydro (1910) to a renewables pivot: Mundra\'s long fight over tariffs, Odisha, and outside money in the RE arm',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters now'], wide: [1, 2], rows: [
      ['1910-1927', 'Tata Hydroelectric Power Supply Co.; Khopoli (1915), Bhivpuri (1922), Bhira (1927) hydro plants', 'Bhivpuri is also the site of the 1,000 MW pumped-storage project'],
      ['2007-2013', 'Mundra 4,000 MW ultra-mega plant built on Indonesian coal; 30% KPC and 26% BSSR coal-mine stakes', 'The mines hedge Mundra: when coal is dear Mundra suffers and the mines earn'],
      ['2014-2020', 'Coal price shock; Mundra loses money on its fixed tariff for years; Arutmin stake sold ($401 mn); three ships sold ($213 mn)', 'Mundra\'s losses shaped the balance sheet for a decade'],
      ['2020-2021', 'Odisha discoms taken over (51%, with GRIDCO 49%); Tata Sons\' ₹2,600 cr preferential issue lifts the promoter stake to ~47%', 'Odisha is now ₹2,909 cr of EBITDA and the biggest loss-reduction story'],
      ['2022-2023', 'BlackRock and Mubadala (GreenForest) invest ₹4,000 cr in TPREL; Mundra merged into the parent (CGPL)', '₹4,000 cr for 11.43% valued TPREL at ~₹35,000 cr; GreenForest is now a minority partner'],
      ['2024-2026', '4.3 GW cell and module plant ramps up; rooftop becomes a ₹5,000 cr business', 'TP Solar EBITDA ₹1,744 cr in FY26; rooftop revenue ~₹5,050 cr'],
      ['Jul-2025 to Mar-2026', 'Mundra shut for overhaul; SPPA with Gujarat signed Mar-2026; running again from 1-Apr-2026', 'FY26 Mundra cluster PAT −₹912 cr; FY27 the first full year under the SPPA'],
      ['2026', 'SECI LoA for 324 MW of Bhivpuri PSP; Khorlochhu (Bhutan) PPA with UPPCL; Dorjilung financing ($515 mn, World Bank)', 'Long-dated hydro growth from CY29'],
    ], source: 'Q4FY26 presentation (company history); Q1FY27 presentation and call; GAM Research' } },
    { p: 'Two corporate habits run through the history. First, Tata Power has repeatedly used outside capital at the subsidiary level (GRIDCO in Odisha, the Delhi government in TPDDL, DVC in Maithon, GreenForest in TPREL) rather than at the parent; the result is that a quarter of profit belongs to minorities. Second, it has paid for growth with debt and asset sales rather than new parent equity since 2021: no parent equity has been raised since Tata Sons\' issue.' },
  ],
};

const tbl = PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n1(p.pe), n1(p.evEbitda), n1(p.ebitdaMargin), n1(p.roe)]);
const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Power demand growing ~5-6% a year; capital is flowing to renewables, storage and grids; the listed power set trades near its own five-year EV/EBITDA medians',
  blocks: [
    { p: 'India\'s peak demand and energy use have grown 5-7% a year since FY22; the government targets 500 GW of non-fossil capacity by 2030, which needs transmission (₹9.2 lakh cr of capex anticipated nationally, per Tata Power\'s presentation) and storage to firm solar. That is the opportunity Tata Power is chasing: RE generation (mostly utility-scale and group-captive), pumped storage and bid-won transmission. The constraints are just as real: solar curtailment (~5% at Tata Power), falling module and cell prices as domestic capacity floods in, and the finances of state discoms, which still owe generators and run losses.' },
    { exhibit: { type: 'table', title: 'The Power peer set at the 30-Sep-2026 close (trailing multiples)', head: ['Company', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)', 'EBITDA margin (%)', 'ROE (%)'], rows: [
      ...tbl,
      { hl: true, cells: ['**Tata Power**', `**${n0(OWNMV.cur.mcapCr)}**`, `**${n1(OWNMV.cur.pe)}**`, `**${n1(OWNMV.cur.evEbitda)}**`, `**${n1(OWNMV.cur.ebitdaMargin)}**`, `**${n1(OWNMV.cur.roe)}**`] },
    ], source: 'Screener.in at the NSE close of 30-Sep-2026 (tools/authoring/asof-peers.js); trailing FY26 / TTM figures. Power peer set per PLAYBOOK §7c.' } },
    { callout: `**Where Tata Power sits:** at ₹${n0(price)} it trades at ${n1(OWNMV.cur.pe)}x trailing earnings, more than twice NTPC's ${n1(P.NTPC.pe)}x and CESC's ${n1(P.CESC.pe)}x, but at ${n1(OWNMV.cur.evEbitda)}x EV/EBITDA, close to Power Grid (${n1(P.POWERGRID.evEbitda)}x) and NTPC (${n1(P.NTPC.evEbitda)}x). The gap between the two tells the story: high debt and a quarter of profit going to minorities make the P/E look expensive; on enterprise value the market prices Tata Power much like a regulated utility with a growth option. Its five-year median trailing EV/EBITDA is ${n1(OWNMV.evMed)}x (P/E ${n1(OWNMV.peMed)}x).` },
  ],
};

module.exports = { business, history, industry };
