// TECHNOE report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./TECHNOE.ctx');
const { C, D, A, ROOT, n0, n1, pc, rup, b, ix, Q1, FY26, BL, T0 } = X;
const P = C.profile, SM = C.smartMeters, DC = C.dataCentres;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return { rev: (q.rows.Sales[i] / q.rows.Sales[j] - 1) * 100, opm: q.rows['Operating Profit'][i] / q.rows.Sales[i] * 100, opm0: q.rows['Operating Profit'][j] / q.rows.Sales[j] * 100 }; };
const PG = ['TECHNOE', 'KEC', 'KPIL', 'LT', 'CGPOWER', 'THERMAX'];
const NM = { TECHNOE: 'Techno Electric', KEC: 'KEC International', KPIL: 'Kalpataru Projects', LT: 'Larsen & Toubro', CGPOWER: 'CG Power', THERMAX: 'Thermax' };

const business = {
  id: 'business', nav: 'What Techno does', kicker: 'The business', title: 'One engineering skill, four uses: substations, smart meters, transmission assets and data centres',
  blocks: [
    { p: `Techno Electric & Engineering (Kolkata; promoter the P.P. Gupta family) is a power-sector **EPC** contractor: a utility or a power producer gives it a fixed-price contract to design, buy equipment for and build a substation, a transmission link or a pollution-control (FGD) unit. Its niche is extra-high-voltage substations up to 765 kV and, lately, digital substations. Around that core it has added businesses that use its engineering but keep capital on its own balance sheet: **smart meters** (it installs 2.24 million meters for four state utilities and is paid over ten years), **transmission assets** it wins in tariff-based bids, builds and sells to IndiGrid, and **data centres**, which it builds and rents out. The company reports one segment; the business split below is ours, from the revenue note and the presentations.` },
    { exhibit: { type: 'table', title: 'Four businesses, FY26 (₹ crore)', head: ['Business', 'FY26 revenue', 'Order book Jun-26', 'How it earns', 'Capital it needs'], wide: [3, 4], rows: [
      ['EPC: transmission, substations, FGD, distribution', n0(BL.FY26.epc), `₹${n0(Q1.bookMix[0][1] + Q1.bookMix[2][1] + Q1.bookMix[3][1])} cr`, 'Fixed-price contracts, milestone billing, 13-15% EBITDA margin', 'Low: working capital and bank guarantees'],
      ['Smart meters (AMI, DBFOOT)', `in EPC line + ${n0(BL.FY26.meterIncome)} financing income`, `₹${n0(Q1.bookMix[1][1])} cr`, `Install over ${SM.installMonths} months, then a monthly fee per meter for ${SM.omMonths} months`, 'High: the company funds the meters (about ₹650 cr)'],
      ['Transmission assets (TBCB)', 'in EPC line', `₹${n0(Q1.bookMix[4][1])} cr`, 'Build, then sell the project company to IndiGrid', 'Temporary: capital returns on sale'],
      ['Data centres (Techno Digital)', 'not disclosed ("not very significant")', '–', 'Rent for power and space, cloud services', `Very high: ₹${n0(FY26.dcCapexCumulative)} cr so far, ₹1,000 cr planned for FY27`],
      ['Wind power (legacy)', n0(BL.FY26.power), '–', 'Sale of power from turbines not sold in FY23', 'None'],
    ], source: 'AR FY26 revenue note (EPC ₹3,149.96 cr, power ₹9.85 cr, other operating revenue ₹91.83 cr); Q1FY27 presentation (order book by vertical); ICICI Direct (29-May-2026)' } },
    { exhibit: { type: 'table', title: 'How the EPC business makes money', head: ['Step', 'What happens', 'Where Techno stands'], wide: [1, 2], rows: [
      ['Win the order', 'Lowest qualified bid wins; Techno bids selectively', `Orders won ₹${n0(Q1.intakeYtd)} cr in FY27 by mid-August; L1 ₹${n0(Q1.l1)} cr`],
      ['Buy and build', 'Transformers, reactors, switchgear and steel are bought after the bid', 'Transformer and CRGO steel costs pulled the standalone margin from 15.4% to 13.9% in Q1FY27'],
      ['Get paid', 'Milestone billing; retention held to completion', `Receivables ₹${n0(FY26.balance.tradeReceivables)} cr, contract assets ₹${n0(FY26.balance.contractAssets)} cr at Mar-2026`],
      ['Fund the gap', 'Own cash, not loans; bank guarantees against deposits', `Borrowings ₹${n0(FY26.balance.borrowings)} cr; net treasury ₹${n0(T0)} cr; finance costs ₹${n1(FY26.financeCosts)} cr, mostly guarantee commission`],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM Research' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Record', 'About 350 of the ~500 substations of 400 kV and above built in India over three decades (company claim); 450+ projects'],
      ['People', rup(P.employees)], ['Rating', rup(P.creditRating)],
      ['Data centres', DC.facilities.map(f => `${f[0]}: ${f[1]}`).join('; ')],
      ['Smart meters', `${SM.meters} mn meters, project value ₹${n0(SM.projectValue)} cr, in ${SM.states}`],
    ], source: 'Q1FY27 presentation (12-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A contractor that builds assets and sells them: wind farms, transmission lines, and now data centres',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.corporateActions.map(r => r.map(rup)), source: 'AR FY19, FY22, FY23, FY25, FY26; company presentations' } },
    { callout: `**Why history matters for the valuation.** Techno's reported profit has repeatedly included gains from selling what it built: the wind farms (₹67.9 cr before tax in FY23) and late-payment surcharges on their old receivables (₹59.9 cr in FY25, ₹33.6 cr in FY26). These are real cash, but they do not recur, so we strip them from the history we use to set the multiple (the valuation chapter shows the effect). The same pattern is now promised again: management expects gains from selling the Ishanagar and Dhule transmission assets and the smart-meter companies. We forecast none.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Transmission is in a multi-year upcycle; smart meters peak this year; data centres are booming but crowded',
  blocks: [
    { exhibit: { type: 'table', title: 'The themes that matter', head: ['Theme', 'Direction', 'Evidence'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { p: 'The sector picture is clear for transmission: renewables have to be connected and inter-state corridors built, and the government expects spending of about ₹9 lakh cr over FY27-32. The bottleneck has moved from orders to equipment (large transformers, reactors) and to right-of-way. For Techno, whose work is substations rather than long lines, equipment supply decides both timing and margin. Smart meters are a one-off build-out for Techno: it chose not to bid aggressively in the later tenders, so this book shrinks after FY27. Data centres are a fast-growing market dominated by large specialist operators; Techno\'s pitch is that power delivery, its core skill, is now the scarce input.' },
  ],
};

const rows = PG.map(s => { const g = q1g(s); return [NM[s], pc(g.rev), `${n1(g.opm0)}% → ${n1(g.opm)}%`]; });
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Techno?', title: 'Yes for revenue, partly for profit: the cycle lifts orders, but equipment costs and spending on data centres absorb it',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 against peers (consolidated, Screener)', head: ['Company', 'Revenue growth, Q1FY27', 'EBITDA margin Q1FY26 → Q1FY27'], rows, source: 'Screener.in quarterly results (Jun-2025 and Jun-2026 quarters)' } },
    { bullets: [
      `**Revenue: yes.** Revenue rose from ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[b])} cr (FY26) and Q1FY27 grew 20% (standalone 25%).`,
      '**Margin: partly.** Techno\'s margin is higher than other contractors\' but has slipped (standalone 13.8% in FY26 against the 15-16% management guided in May-2025) as equipment costs rose; management now guides 13-14%.',
      `**Profit per share: not yet.** Consolidated Q1FY27 EPS fell to ₹${Q1.eps} from ₹${Q1.epsPrev}: other income ₹${n1(Q1.otherIncome)} cr against ₹${n1(Q1.otherIncomePrev)} cr and depreciation ₹${n1(Q1.depreciation)} cr against ₹${n1(Q1.depreciationPrev)} cr. The cycle reaches the EPC line; the data-centre build costs it at the profit line for now.`,
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };
