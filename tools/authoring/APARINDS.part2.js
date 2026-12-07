// Apar Industries report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./APARINDS.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const fy26 = SA.at(-1), PR = C.profile, gross = fy26.cdRev + fy26.oilRev + fy26.cbRev + fy26.othRev;
const sh = v => Math.round(v / gross * 100) + '%';
const m = (e, r) => n1(e / r * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Three metal- and oil-conversion businesses that all feed the power grid',
  blocks: [
    { p: `Apar buys aluminium, copper and base oil and turns them into products the power system needs. **Conductors** (${sh(fy26.cdRev)} of FY26 gross segment revenue): bare overhead wires for transmission and distribution lines, from standard aluminium (ACSR/AAAC) to premium high-temperature low-sag (HTLS) reconductoring, AL59 alloy, copper transposed conductors (CTC) for transformers, busbars, railway contact wire and optical-ground-wire (OPGW). **Transformer & speciality oils** (${sh(fy26.oilRev)}): transformer oil (largest in India, third in the world), white oils, and automotive and industrial lubricants under a licensed Eni brand. **Cables** (${sh(fy26.cbRev)}): elastomeric, e-beam, solar, wind, railway, defence, power and optical-fibre cables, plus a young house-wire business. Others (${sh(fy26.othRev)}) are polymer compounds. Customers are EPC contractors and utilities (KEC, Kalpataru, L&T, BHEL, state utilities), transformer makers, railways and renewable developers; the top ten were ~${PR.top10CustomersPct}% of FY26 sales. Exports were ~30% (₹${n0(PR.outsideIndiaFy26)} cr) to ${PR.countries} countries. Plants: ${PR.plants}.` },
    { pair: [
      { type: 'hbar', title: 'Conductors are half of gross segment revenue', unit: 'FY26 segment revenue incl. inter-segment (₹ crore)', x: ['Conductors', 'Cables', 'Oils', 'Others'], series: [{ name: 'Revenue', values: [fy26.cdRev, fy26.cbRev, fy26.oilRev, fy26.othRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 segment note' },
      { type: 'stacked', title: 'Quarterly division revenue: oils jumped in Q1FY27 on price', unit: 'Division revenue (₹ crore)', x: QL, series: [{ name: 'Conductors', values: SQ.map(q => q.cdRev), fmt: 'num' }, { name: 'Oils', values: SQ.map(q => q.oilRev), fmt: 'num' }, { name: 'Cables', values: SQ.map(q => q.cbRev), fmt: 'num' }], minLabel: 900, source: 'Company earnings-call updates' },
    ] },
    { exhibit: { type: 'table', title: 'Divisions at a glance (FY26, consolidated)', head: ['Division', 'Products', 'Revenue (₹ cr)', 'EBITDA margin', 'Volume / capacity', 'What drives it'], wide: [1, 5], rows: [
      ['Conductors', 'ACSR/AAAC, HTLS, AL59, CTC, busbars, OPGW, railway wire', n0(fy26.cdRev), m(fy26.cdEbitda, fy26.cdRev), `${n0(fy26.cdVol)} MT; capacity ${n0(PR.capacity.conductorsMt)} MT`, 'Transmission capex in India, US and Europe; premium mix; aluminium and copper (hedged at order booking)'],
      ['Transformer & speciality oils', 'Transformer oils, white oils, Eni-licensed lubricants', n0(fy26.oilRev), m(fy26.oilEbitda, fy26.oilRev), `${n0(fy26.oilVol)} KL; capacity ${n0(PR.capacity.oilsKl)} KL`, 'Transformer production (incl. HVDC); base-oil prices vs contract lags; auto and industrial demand'],
      ['Cables', 'Elastomeric, solar, wind, railway, defence, power, OFC cables; house wires', n0(fy26.cbRev), m(fy26.cbEbitda, fy26.cbRev), `capacity ${n0(PR.capacity.cablesKm)} km`, 'Renewables, railways, defence, data centres (India and US), exports'],
    ], source: 'AR FY26 segment note; Q4FY26 earnings-call update; CARE Ratings (9-Sep-2026) for capacities' } },
    { callout: `**So what:** Apar is a converter with a spread, not a brand. Metal and base oil are ~80% of revenue (raw materials ₹18,091 cr of ₹22,902 cr in FY26), so the EBITDA margin is thin (${m(fy26.ebitdaCo, fy26.rev)} on the company's definition) and the value is in the spread per tonne or kilolitre, the premium mix and working-capital discipline. Conductors earn half the division EBITDA (₹${n0(fy26.cdEbitda)} cr), cables a third (₹${n0(fy26.cbEbitda)} cr), oils a sixth (₹${n0(fy26.oilEbitda)} cr) in a normal year.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a 1958 conductor maker to a grid supplier in 140 countries; two QIPs in three years',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'Company filings, CARE, NSE/BSE as cited in the research file' } },
    { callout: `**Corporate actions:** no bonus, split or buyback in the period; face value ₹10. Shares rose from 3.83 cr to 4.02 cr with the Nov-2023 QIP (18,99,696 shares at ₹5,264) and to 4.19 cr with the Aug-2026 QIP (${n0(C.qip2026.shares)} shares at ₹${n0(C.qip2026.price)}; ₹2,500 cr gross, ₹${n0(C.qip2026.net)} cr net: ₹${n0(C.qip2026.workingCapital)} cr for working capital, ₹${C.qip2026.gcp} cr general corporate purposes). Our EPS forecasts and the FY26 base are on 4.19 cr shares (reported FY26 EPS ₹243.21; ₹233.38 pro forma). Dividends: ₹51 (FY25) and ₹60 (FY26) a share.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a long grid build-out in India and the US, with tariffs and China in the way',
  blocks: [
    { p: D.industry.demand },
    { p: `**Trade:** ${D.industry.tariffs}` },
    { pair: [
      { type: 'column', title: 'Conductor order book: ₹7,671 cr (Mar-26) to ₹10,190 cr (Jun-26)', unit: '₹ crore', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Order book', values: [7671, 10190], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 earnings-call updates' },
      { type: 'line', title: 'Conductor EBITDA per MT: ₹29.6k (Q3FY25) to ₹53.4k (Q1FY27)', unit: '₹ per MT', x: QL, series: [{ name: 'EBITDA per MT', values: SQ.map(q => Math.round(q.cdEbitda * 1e7 / q.cdVol)), fmt: 'num' }], labels: 'all', source: 'Company earnings-call updates' },
    ] },
    { exhibit: { type: 'table', title: 'Competition', head: ['Who', 'What'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'Q2FY25, Q4FY26 and Q1FY27 calls and updates (BSE)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the grid tailwind reach Apar? Yes in revenue; profit depends on spreads it does not control',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Indian transmission build-out (incl. HVDC, 765kV)', 'Yes', 'Yes', 'Domestic conductor revenue +38% in FY26; HTLS reconductoring record; HVDC conductor and oil orders expected FY27-FY28 (Q4FY26 call)'],
      ['US and European grid spending', 'Yes', 'Partly', `₹2,800 cr+ utility orders (Q1FY27); but 50% Section 232 duty and ~70% of US conductor demand reserved for local makers; US conductor revenue -34% in Q1FY27`],
      ['Renewables, railways, defence', 'Yes', 'Yes', 'Elastomeric and solar cables; domestic cable revenue +60% in Q1FY27'],
      ['Data centres', 'Starting', 'Too early', 'US approvals via contractors for Meta, Microsoft, Google; a medium US data centre needs ~$25-30 mn of cable (Q4FY26 call)'],
      ['Metal and oil price inflation', 'Yes', 'Mixed', 'Oil: windfall in Q1FY27 (₹329 cr), reversal risk later; conductors: customers deferred clearances when aluminium spiked'],
    ], source: 'Company calls and updates (May and Jul-2026); GAM Research' } },
    { callout: '**Verdict:** the tailwinds are real and long, and Apar is one of the few suppliers with global approvals in conductors and transformer oil. But the profit Apar keeps depends on spreads (per-MT conductor premium, base-oil contract lags, cable pricing) that swing with metal, oil, tariffs and Chinese competition. FY23-FY26 show it: revenue +60%, division EBITDA +60%, reported EPS +46%.' },
  ],
};

module.exports = { business, history, industry, tailwind };
